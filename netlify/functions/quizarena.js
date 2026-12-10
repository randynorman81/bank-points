import { getStore } from "@netlify/blobs";

// QUIZ ARENA backend (tools/quiz-arena/). A live classroom game platform: the teacher hosts a room,
// students join with a code and a nickname, and the SERVER owns the clock, the answer key and every point.
// Modes:
//   gauntlet  Trivia Gauntlet - host-paced, everyone on the same question, speed + streak scoring
//   crown     Crown Clash     - host-paced, first correct answer steals the crown and scores 1.5x
//   goldrush  Gold Rush       - self-paced speed race, wrong answers reset the streak
//   heist     Vault Heist     - self-paced risk/reward: bank the bag or push for more
//   relay     Boss Raid       - whole class co-op: everyone's correct answers damage the boss
// Keys in the "quiz-arena" store:
//   r:CODE  { room:{...}, players:{ PID:{...} }, updated }
//   d:CODE  { code, title, questions:[...], updated }
//   decks   [ { code, title, count, updated } ]
// Players authenticate with a random token issued on join, so nobody can answer as someone else.

const JSON_HEADERS = { "Content-Type": "application/json" };
const MODES = ["gauntlet", "crown", "goldrush", "heist", "relay"];
const HOST_PACED = { gauntlet: 1, crown: 1 };
const CODE_RE = /^[A-Z0-9]{3,8}$/;
const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const MAX_PLAYERS = 60;
const MAX_QUESTIONS = 120;
const MAX_CHOICES = 6;
const MAX_DECKS = 60;
const TEAM_NAMES = ["Crimson", "Cobalt", "Golden", "Violet"];

const store = () => getStore({ name: "quiz-arena", consistency: "strong" });
const ok = (obj) => new Response(JSON.stringify(obj), { status: 200, headers: JSON_HEADERS });
/* The teacher PIN for this tool. Set QUIZ_ARENA_PIN as a Worker secret to change it without touching code. */
const TEACHER_PIN = process.env.QUIZ_ARENA_PIN || "1945";
const isAdmin = (body) => !!body && String(body.pin) === TEACHER_PIN;
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, Number(v) || 0));
const text = (v, n) => String(v == null ? "" : v).replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, n);
const cleanCode = (c) => String(c || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 8);
const rand = (n) => {
  const bytes = crypto.getRandomValues(new Uint8Array(n));
  return Array.from(bytes, (b) => CODE_ALPHABET[b % CODE_ALPHABET.length]).join("");
};
const randomCode = () => rand(4);

async function mutate(code, fn) {
  const key = "r:" + code;
  for (let i = 0; i < 10; i++) {
    const r = await store().getWithMetadata(key, { type: "json" });
    if (!r) return { error: "That room does not exist. Check the code.", gone: true };
    const doc = r.data;
    const out = fn(doc);
    if (out && out.error) return out;
    doc.updated = Date.now();
    const res = await store().setJSON(key, doc, { onlyIfMatch: r.etag });
    if (res && res.modified) return { ok: true, doc, out };
  }
  return { error: "The room is busy right now. Try again." };
}

/* ---------------- deck + room shaping ---------------- */

function cleanQuestions(list) {
  if (!Array.isArray(list)) return [];
  const out = [];
  for (const q of list.slice(0, MAX_QUESTIONS)) {
    if (!q) continue;
    const prompt = text(q.prompt, 600);
    const raw = Array.isArray(q.choices) ? q.choices : [];
    const choices = raw.map((c) => text(c, 180)).filter(Boolean).slice(0, MAX_CHOICES);
    if (!prompt || choices.length < 2) continue;
    const answer = Math.round(Number(q.answer));
    if (!(answer >= 0 && answer < choices.length)) continue;
    out.push({
      prompt,
      choices,
      answer,
      topic: text(q.topic, 40) || "General",
      explain: text(q.explain, 300),
      difficulty: text(q.difficulty, 12) || ""
    });
  }
  // shuffle the choices once, server-side, so the correct letter is never in a predictable place
  out.forEach((q) => {
    const tagged = q.choices.map((c, i) => ({ c, right: i === q.answer }));
    for (let i = tagged.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = tagged[i];
      tagged[i] = tagged[j];
      tagged[j] = t;
    }
    q.choices = tagged.map((t) => t.c);
    q.answer = tagged.findIndex((t) => t.right);
  });
  return out.map((q, i) => Object.assign({ id: "q" + i }, q));
}

function cleanDeck(raw) {
  const r = raw || {};
  return {
    title: text(r.title, 90) || "Untitled deck",
    questions: cleanQuestions(r.questions)
  };
}

function newPlayer(pid, name, team) {
  return {
    pid,
    token: rand(20),
    name,
    team: team || "",
    joinedMs: Date.now(),
    lastSeen: Date.now(),
    score: 0,
    streak: 0,
    bestStreak: 0,
    correct: 0,
    wrong: 0,
    qi: 0,
    bag: 0,
    banked: 0,
    deciding: false,
    damage: 0,
    answeredQ: -1,
    lastAnswer: null,
    finishMs: 0,
    statusText: ""
  };
}

function teamFor(doc, count) {
  const n = clamp(count, 0, 4);
  if (!n) return "";
  const taken = Object.keys(doc.players).reduce((acc, k) => {
    acc[doc.players[k].team] = (acc[doc.players[k].team] || 0) + 1;
    return acc;
  }, {});
  let best = TEAM_NAMES[0];
  let bestN = Infinity;
  TEAM_NAMES.slice(0, n).forEach((t) => {
    const v = taken[t] || 0;
    if (v < bestN) { best = t; bestN = v; }
  });
  return best;
}

/* score with the point/label intact, minus the answer key */
function publicQuestion(room, list, idx) {
  const q = list[idx];
  if (!q) return null;
  return { id: q.id, prompt: q.prompt, choices: q.choices, topic: q.topic, difficulty: q.difficulty };
}

/* Vault Heist: every push adds 1.5% to the bank payout (per consecutive push), and each push
   moves the player to a harder pool of questions. Difficulty comes from the question's
   difficulty field (easy / medium / hard, or 1 / 2 / 3) when a teacher set it, otherwise from
   how long the question is compared with the rest of the deck. */
const HEIST_PUSH_STEP = 0.015;
function questionRanks(all) {
  const words = { easy: 1, medium: 2, difficult: 3, hard: 3, "very hard": 4, "1": 1, "2": 2, "3": 3, "4": 4 };
  const lens = all.map((q) => String(q.prompt || "").length + (q.choices || []).join(" ").length);
  const sorted = lens.slice().sort((a, b) => a - b);
  const t1 = sorted[Math.floor(sorted.length / 3)], t2 = sorted[Math.floor((2 * sorted.length) / 3)];
  return all.map((q, i) => {
    const w = words[String(q.difficulty || "").trim().toLowerCase()];
    if (w) return w;
    if (t2 > t1 && lens[i] >= t2) return 3;
    if (lens[i] > t1) return 2;
    return 1;
  });
}
/* the question a self-paced player sees next, and the list it came from (grading uses the same pick) */
function selfPacedPick(room, p) {
  const all = room.questions || [];
  if (room.mode !== "heist" || !all.length) return { list: all, idx: (p.qi || 0) % Math.max(1, all.length) };
  const target = Math.min(4, 1 + Math.floor((p.pushes || 0) / 2));
  const ranks = questionRanks(all);
  let pool = all.filter((_, i) => ranks[i] >= target);
  if (!pool.length) { const top = Math.max(...ranks); pool = all.filter((_, i) => ranks[i] === top); }
  return { list: pool, idx: (p.qi || 0) % pool.length };
}

/* Moves a player's bag into their banked total, including the push bonus. Returns the amount banked. */
function bankBag(p) {
  const bonus = Math.round((p.bag || 0) * HEIST_PUSH_STEP * (p.pushes || 0));
  const amount = (p.bag || 0) + bonus;
  p.banked = (p.banked || 0) + amount;
  p.score = p.banked;
  p.bag = 0;
  p.pushes = 0;
  p.deciding = false;
  return { amount, bonus };
}

function sortedPlayers(doc) {
  return Object.values(doc.players).sort((a, b) => {
    const sa = doc.room.mode === "heist" ? a.banked + a.bag * 0.001 : a.score;
    const sb = doc.room.mode === "heist" ? b.banked + b.bag * 0.001 : b.score;
    if (sb !== sa) return sb - sa;
    return a.joinedMs - b.joinedMs;
  });
}

function rankOf(doc, pid) {
  const list = sortedPlayers(doc);
  const i = list.findIndex((p) => p.pid === pid);
  return i < 0 ? 0 : i + 1;
}

function playerView(doc, p) {
  const room = doc.room;
  const hostPaced = !!HOST_PACED[room.mode];
  let question = null;
  let reveal = null;
  let answered = false;

  if (room.status === "live" && (room.phase === "question" || (hostPaced && room.phase === "reveal"))) {
    if (hostPaced) {
      answered = p.answeredQ === room.qIndex;
      question = publicQuestion(room, room.questions, room.qIndex);
    } else if (!p.finishMs && !p.deciding) {
      const pick = selfPacedPick(room, p);
      question = publicQuestion(room, pick.list, pick.idx);
    }
  }
  if (hostPaced && room.status === "live" && room.phase === "reveal") {
    const q = room.questions[room.qIndex];
    if (q) reveal = { answer: q.answer, explain: q.explain, prompt: q.prompt, choices: q.choices };
  }

  return {
    pid: p.pid,
    name: p.name,
    team: p.team,
    score: p.score,
    streak: p.streak,
    bestStreak: p.bestStreak,
    correct: p.correct,
    wrong: p.wrong,
    bag: p.bag,
    banked: p.banked,
    deciding: !!p.deciding,
    pushes: p.pushes || 0,
    damage: p.damage,
    qi: p.qi,
    answered,
    finishMs: p.finishMs,
    rank: rankOf(doc, p.pid),
    statusText: p.statusText,
    lastAnswer: p.lastAnswer,
    question,
    reveal
  };
}

function roomView(doc) {
  const room = doc.room;
  const now = Date.now();
  return {
    code: room.code,
    title: room.title,
    mode: room.mode,
    deckTitle: room.deckTitle,
    status: room.status,
    phase: room.phase,
    qIndex: room.qIndex,
    questionCount: room.questions.length,
    questionSec: room.questionSec,
    durationSec: room.durationSec,
    endsMs: room.endsMs,
    qStartMs: room.qStartMs,
    remainingMs: room.endsMs ? Math.max(0, room.endsMs - now) : 0,
    settings: room.settings,
    crownUid: room.crownUid || "",
    boss: room.boss,
    team: room.team,
    results: room.status === "results" || room.status === "closed" ? room.results || [] : null
  };
}

function board(doc) {
  return sortedPlayers(doc).slice(0, MAX_PLAYERS).map((p, i) => ({
    rank: i + 1,
    pid: p.pid,
    name: p.name,
    team: p.team,
    score: p.score,
    bag: p.bag,
    banked: p.banked,
    streak: p.streak,
    damage: p.damage,
    correct: p.correct,
    wrong: p.wrong,
    finishMs: p.finishMs,
    qi: p.qi || 0,
    answered: p.answeredQ === doc.room.qIndex,
    choice: p.lastAnswer && p.lastAnswer.qIndex === doc.room.qIndex ? p.lastAnswer.choice : -1,
    connected: Date.now() - (p.lastSeen || 0) < 20000
  }));
}

function stateFor(doc, pid) {
  const p = pid ? doc.players[pid] : null;
  const view = {
    exists: true,
    room: roomView(doc),
    players: board(doc),
    serverNow: Date.now()
  };
  if (p) view.me = playerView(doc, p);
  return view;
}

/* ---------------- scoring ---------------- */

function gradeHostPaced(doc, p, chosen, now) {
  const room = doc.room;
  if (room.status !== "live" || room.phase !== "question") return { error: "That question is closed." };
  if (p.answeredQ === room.qIndex) return { error: "You already locked in an answer." };
  const q = room.questions[room.qIndex];
  if (!q) return { error: "No question is showing." };

  const limit = Math.max(6000, room.questionSec * 1000);
  const ms = clamp(now - (room.qStartMs || now), 0, limit);
  const correct = chosen === q.answer;
  p.answeredQ = room.qIndex;
  let pts = 0;
  let tag = "";

  if (correct) {
    const base = room.mode === "crown" ? 500 : 600;
    const speed = Math.round(320 * (1 - ms / limit));
    const streakAfter = (p.streak || 0) + 1;
    const streakBonus = Math.min(320, Math.max(0, streakAfter - 1) * 60);
    pts = base + speed + streakBonus;

    const someoneFirst = Object.values(doc.players).some(
      (x) => x.pid !== p.pid && x.answeredQ === room.qIndex && x.lastAnswer && x.lastAnswer.correct
    );
    if (!someoneFirst) {
      pts += 150;
      tag = room.mode === "crown" ? "Crown stolen +150" : "First strike +150";
      if (room.mode === "crown") room.crownUid = p.pid;
    }
    if (room.mode === "crown" && room.crownUid === p.pid) {
      const bonus = Math.round(pts * 0.5);
      pts += bonus;
      tag = tag ? tag + " | crown x1.5" : "Crown x1.5 +" + bonus;
    }
    p.streak = streakAfter;
    p.bestStreak = Math.max(p.bestStreak || 0, streakAfter);
    p.correct = (p.correct || 0) + 1;
    p.score = (p.score || 0) + pts;
    p.statusText = "Correct +" + pts;
  } else {
    p.streak = 0;
    p.wrong = (p.wrong || 0) + 1;
    p.statusText = "Missed it";
  }
  p.lastAnswer = { qIndex: room.qIndex, choice: chosen, correct, pts, ms: Math.round(ms), tag };
  return { ok: true, correct, pts, answer: q.answer, explain: q.explain, tag, streak: p.streak };
}

function gradeSelfPaced(doc, p, chosen, now) {
  const room = doc.room;
  if (room.status !== "live") return { error: "The game is not running." };
  if (room.endsMs && now > room.endsMs + 1500) return { error: "Time is up." };
  if (p.finishMs) return { error: "You already finished." };
  if (p.deciding) return { error: "Bank or push your bag first." };
  const pick = selfPacedPick(room, p);
  const idx = pick.idx;
  const q = pick.list[idx];
  if (!q) return { error: "No question available." };

  const started = p.qStartMs || room.startedMs || now;
  const ms = clamp(now - started, 0, 60000);
  const correct = chosen === q.answer;
  let pts = 0;
  let tag = "";
  let gain = 0;

  if (room.mode === "goldrush") {
    if (correct) {
      const speed = Math.round(320 * (1 - Math.min(1, ms / 12000)));
      const streakAfter = (p.streak || 0) + 1;
      pts = 480 + speed + Math.min(360, Math.max(0, streakAfter - 1) * 70);
      p.streak = streakAfter;
      p.bestStreak = Math.max(p.bestStreak || 0, streakAfter);
      p.correct = (p.correct || 0) + 1;
      p.score = (p.score || 0) + pts;
      p.statusText = "Gold +" + pts;
    } else {
      p.streak = 0;
      p.wrong = (p.wrong || 0) + 1;
      p.score = Math.max(0, (p.score || 0) - 80);
      p.statusText = "Wrong -80 gold";
    }
    p.qi = (p.qi || 0) + 1;
    p.qStartMs = now;
    if (p.qi >= room.settings.questionsPerPlayer) {
      p.finishMs = now;
      p.statusText = "Finished";
    }
  } else if (room.mode === "heist") {
    if (correct) {
      const mult = 1 + Math.min(6, p.streak || 0) * 0.3;
      const speed = 1 + 0.4 * (1 - Math.min(1, ms / 12000));
      gain = Math.round(140 * mult * speed);
      p.bag = (p.bag || 0) + gain;
      p.streak = (p.streak || 0) + 1;
      p.bestStreak = Math.max(p.bestStreak || 0, p.streak);
      p.correct = (p.correct || 0) + 1;
      p.deciding = true;
      p.qi = (p.qi || 0) + 1;
      pts = gain;
      tag = "In the bag +" + gain;
      p.statusText = "Bag: " + p.bag;
    } else {
      const lost = p.bag || 0;
      p.bag = 0;
      p.pushes = 0;
      p.streak = 0;
      p.wrong = (p.wrong || 0) + 1;
      p.deciding = false;
      p.qi = (p.qi || 0) + 1;
      p.qStartMs = now;
      p.statusText = lost ? "Bag lost (-" + lost + ")" : "Missed it";
      tag = lost ? "Bag lost -" + lost : "Missed it";
    }
  } else if (room.mode === "relay") {
    const t = room.team;
    if (correct) {
      const combo = t.combo || 0;
      const mult = 1 + Math.min(12, combo) * 0.1;
      const base = Math.round(120 * mult);
      t.combo = combo + 1;
      t.bestCombo = Math.max(t.bestCombo || 0, t.combo);
      t.damage = (t.damage || 0) + base;
      t.solved = (t.solved || 0) + 1;
      room.boss.hp = Math.max(0, room.boss.hp - base);
      p.damage = (p.damage || 0) + base;
      p.score = (p.score || 0) + base;
      p.streak = (p.streak || 0) + 1;
      p.bestStreak = Math.max(p.bestStreak || 0, p.streak);
      p.correct = (p.correct || 0) + 1;
      pts = base;
      tag = "Hit for " + base + " | combo x" + t.combo;
      p.statusText = "Hit for " + base;
    } else {
      t.hearts = Math.max(0, (t.hearts || 0) - 1);
      t.combo = 0;
      t.missed = (t.missed || 0) + 1;
      p.streak = 0;
      p.wrong = (p.wrong || 0) + 1;
      /* optional: a miss feeds the boss back a slice of its max HP */
      const healPct = room.settings.bossHeal || 0;
      const heal = healPct ? Math.round(room.boss.maxHp * healPct / 100) : 0;
      if (heal) room.boss.hp = Math.min(room.boss.maxHp, room.boss.hp + heal);
      p.statusText = heal ? "Team lost a heart · boss healed " + heal : "Team lost a heart";
      tag = heal ? "Team lost a heart · boss +" + heal + " HP" : "Team lost a heart";
    }
    p.qi = (p.qi || 0) + 1;
    p.qStartMs = now;
    if (room.boss.hp <= 0) {
      room.status = "results";
      room.phase = "done";
      room.results = finishResults(doc, true);
    } else if (t.hearts <= 0) {
      room.status = "results";
      room.phase = "done";
      room.results = finishResults(doc, false);
    }
  } else {
    return { error: "Unknown game mode." };
  }

  p.lastAnswer = { qIndex: idx, choice: chosen, correct, pts, ms: Math.round(ms), tag };
  return { ok: true, correct, pts, answer: q.answer, explain: q.explain, tag, gain, streak: p.streak };
}

function finishResults(doc, won) {
  const room = doc.room;
  if (room.mode === "heist") Object.values(doc.players).forEach((p) => { if (p.bag > 0 || p.deciding) bankBag(p); });
  const rows = sortedPlayers(doc).map((p, i) => ({
    rank: i + 1,
    name: p.name,
    team: p.team,
    score: room.mode === "heist" ? p.banked : p.score,
    bag: p.bag,
    banked: p.banked,
    correct: p.correct,
    wrong: p.wrong,
    damage: p.damage,
    bestStreak: p.bestStreak,
    finishMs: p.finishMs
  }));
  return { players: rows, won: won === true, mode: room.mode, endedMs: Date.now() };
}

/* ---------------- host actions ---------------- */

async function roomCreate(body) {
  const deck = cleanDeck({ title: (body.room || {}).deckTitle, questions: body.questions });
  if (!deck.questions.length) return { error: "Add at least one question with two or more answers." };
  const mode = String((body.room || {}).mode || "gauntlet");
  if (MODES.indexOf(mode) < 0) return { error: "Unknown game mode." };
  const r = body.room || {};
  const code = cleanCode(r.code) || randomCode();
  if (!CODE_RE.test(code)) return { error: "Bad room code." };

  const existing = await store().get("r:" + code, { type: "json" });
  if (existing && Date.now() - (existing.updated || 0) < 8 * 3600 * 1000) {
    return { error: "That room code is already in use. Launch again for a fresh code." };
  }

  const teams = clamp(r.teams, 0, 4) || 0;
  const room = {
    code,
    title: text(r.title, 80) || deck.title,
    deckTitle: deck.title,
    mode,
    hostUid: "host",
    status: "lobby",
    phase: "question",
    qIndex: 0,
    qStartMs: 0,
    questionSec: clamp(r.questionSec, 8, 120) || (mode === "gauntlet" || mode === "crown" ? 25 : 30),
    durationSec: clamp(r.durationSec, 60, 1800) || 360,
    endsMs: 0,
    startedMs: 0,
    showExplain: false,
    settings: {
      questionsPerPlayer: clamp(r.questionsPerPlayer, 3, 60) || (mode === "goldrush" || mode === "heist" ? 12 : 20),
      teams,
      hearts: clamp(r.hearts, 1, 9) || 3,
      bossHp: clamp(r.bossHp, 500, 20000) || 3000,
      bossHeal: clamp(r.bossHeal, 0, 50)
    },
    questions: deck.questions,
    crownUid: "",
    boss: { hp: clamp(r.bossHp, 500, 20000) || 3000, maxHp: clamp(r.bossHp, 500, 20000) || 3000 },
    team: { hearts: clamp(r.hearts, 1, 9) || 3, maxHearts: clamp(r.hearts, 1, 9) || 3, damage: 0, combo: 0, bestCombo: 0, solved: 0, missed: 0 },
    results: null,
    createdAt: Date.now()
  };
  await store().setJSON("r:" + code, { room, players: {}, updated: Date.now() });
  return { ok: true, code, questionCount: deck.questions.length };
}

async function roomStart(body) {
  return mutate(cleanCode(body.code), (doc) => {
    const room = doc.room;
    if (room.status === "live") return { error: "This game is already running." };
    const now = Date.now();
    room.status = "live";
    room.phase = "question";
    room.qIndex = 0;
    room.qStartMs = now;
    room.startedMs = now;
    room.endsMs = now + room.durationSec * 1000;
    room.crownUid = "";
    room.showExplain = false;
    room.results = null;
    room.boss = { hp: room.settings.bossHp, maxHp: room.settings.bossHp };
    room.team = { hearts: room.settings.hearts, maxHearts: room.settings.hearts, damage: 0, combo: 0, bestCombo: 0, solved: 0, missed: 0 };
    Object.values(doc.players).forEach((p) => {
      Object.assign(p, {
        score: 0, streak: 0, bestStreak: 0, correct: 0, wrong: 0, qi: 0, bag: 0, banked: 0,
        deciding: false, damage: 0, answeredQ: -1, lastAnswer: null, finishMs: 0, qStartMs: now, statusText: "Playing"
      });
    });
  });
}

async function roomNext(body) {
  return mutate(cleanCode(body.code), (doc) => {
    const room = doc.room;
    if (!HOST_PACED[room.mode]) return { error: "This mode runs on its own pace." };
    if (room.status !== "live") return { error: "Start the game first." };
    if (room.qIndex + 1 >= room.questions.length) {
      room.status = "results";
      room.phase = "done";
      room.showExplain = true;
      room.results = finishResults(doc);
      return;
    }
    room.qIndex += 1;
    room.phase = "question";
    room.qStartMs = Date.now();
    room.showExplain = false;
  });
}

async function roomReveal(body) {
  return mutate(cleanCode(body.code), (doc) => {
    const room = doc.room;
    if (!HOST_PACED[room.mode]) return { error: "This mode has no reveal step." };
    if (room.status !== "live") return { error: "Start the game first." };
    room.phase = "reveal";
    room.showExplain = !!body.show;
  });
}

async function roomEnd(body) {
  return mutate(cleanCode(body.code), (doc) => {
    const room = doc.room;
    if (room.status === "closed") return { error: "This room is closed." };
    room.status = "results";
    room.phase = "done";
    room.results = finishResults(doc);
  });
}

async function roomClose(body) {
  const code = cleanCode(body.code);
  await store().delete("r:" + code);
  return { ok: true };
}

/* ---------------- player actions ---------------- */

async function join(body) {
  const code = cleanCode(body.code);
  if (!CODE_RE.test(code)) return { error: "Enter the room code from the board." };
  const name = text(body.name, 24);
  if (name.length < 2) return { error: "Pick a nickname with at least 2 letters." };

  let out = null;
  const res = await mutate(code, (doc) => {
    const room = doc.room;
    if (room.status === "results") return { error: "That game already finished. Ask your teacher for a new room." };
    if (room.status === "closed") return { error: "That room is closed." };
    const existing = Object.keys(doc.players).find((k) => doc.players[k].name.toLowerCase() === name.toLowerCase());
    if (existing) {
      const old = doc.players[existing];
      // Never hand a live player's session to someone typing their nickname: that would let a classmate
      // answer as them. A seat that has not polled in two minutes is treated as abandoned and freed.
      if (Date.now() - (old.lastSeen || 0) < 120000) {
        return { error: "That nickname is already in this room. Add a last initial." };
      }
      delete doc.players[existing];
    }
    if (Object.keys(doc.players).length >= MAX_PLAYERS) return { error: "That room is full." };
    const pid = "p_" + rand(8);
    const p = newPlayer(pid, name, teamFor(doc, room.settings.teams));
    p.qStartMs = Date.now();
    doc.players[pid] = p;
    out = { pid, token: p.token };
  });
  if (res.error) return res;
  return { ok: true, pid: out.pid, token: out.token, rejoined: !!out.rejoined, code };
}

function playerFrom(body) {
  const code = cleanCode(body.code);
  const pid = String(body.pid || "");
  const token = String(body.token || "");
  if (!pid || !token) return { error: "Join the room first." };
  return { code, pid, token };
}

/* Self-paced modes end on their own when the round time is up. Vault Heist banks any unbanked bags
   (finishResults does that); Boss Raid is a loss unless the boss already fell. */
const TIMED_SELF_PACED = { goldrush: 1, heist: 1, relay: 1 };
async function expireTimedRound(code) {
  const doc = await store().get("r:" + code, { type: "json" });
  if (!doc || !TIMED_SELF_PACED[doc.room.mode] || doc.room.status !== "live" || !doc.room.endsMs || Date.now() <= doc.room.endsMs) return;
  await mutate(code, (d) => {
    if (d.room.status !== "live" || !d.room.endsMs || Date.now() <= d.room.endsMs) return;
    d.room.status = "results";
    d.room.phase = "done";
    d.room.results = finishResults(d, d.room.mode === "relay" ? d.room.boss.hp <= 0 : false);
  });
}

async function stateAction(body) {
  const code = cleanCode(body.code);
  if (!CODE_RE.test(code)) return { exists: false, error: "Enter a room code." };
  await expireTimedRound(code);
  const doc = await store().get("r:" + code, { type: "json" });
  if (!doc) return { exists: false };
  doc.room.questions = doc.room.questions || [];
  if (isAdmin(body)) {
    const view = stateFor(doc, null);
    view.host = true;
    return view;
  }
  const p = doc.players[String(body.pid || "")];
  if (!p) return { exists: true, room: roomView(doc), players: board(doc), serverNow: Date.now(), me: null };
  if (p.token !== String(body.token || "")) return { exists: true, error: "Session mismatch. Rejoin the room.", me: null };
  p.lastSeen = Date.now();
  return stateFor(doc, p.pid);
}

async function answerAction(body) {
  const who = playerFrom(body);
  if (who.error) return who;
  const chosen = Math.round(Number(body.choice));
  if (!(chosen >= 0 && chosen < MAX_CHOICES)) return { error: "Pick an answer." };
  let out = null;
  let pstate = null;
  const res = await mutate(who.code, (doc) => {
    const p = doc.players[who.pid];
    if (!p) return { error: "You are not in this room." };
    if (p.token !== who.token) return { error: "Session mismatch. Rejoin the room." };
    if (doc.room.status !== "live") return { error: "The game is not running." };
    p.lastSeen = Date.now();
    const now = Date.now();
    const r = HOST_PACED[doc.room.mode] ? gradeHostPaced(doc, p, chosen, now) : gradeSelfPaced(doc, p, chosen, now);
    if (r.error) return r;
    out = r;
    pstate = playerView(doc, p);
  });
  if (res.error) return res;
  return { ok: true, result: out, me: pstate, room: roomView(res.doc), players: board(res.doc), serverNow: Date.now() };
}

async function bankAction(body) {
  const who = playerFrom(body);
  if (who.error) return who;
  let pstate = null;
  const res = await mutate(who.code, (doc) => {
    const p = doc.players[who.pid];
    if (!p) return { error: "You are not in this room." };
    if (p.token !== who.token) return { error: "Session mismatch. Rejoin the room." };
    if (doc.room.mode !== "heist") return { error: "This mode has no vault." };
    if (!p.deciding) return { error: "Nothing to bank yet." };
    const { amount, bonus } = bankBag(p);
    p.qStartMs = Date.now();
    p.statusText = "Banked " + amount;
    p.lastAnswer = { qIndex: p.qi - 1, choice: -1, correct: true, pts: amount, tag: "Banked +" + amount + (bonus ? " (push bonus +" + bonus + ")" : "") };
    pstate = playerView(doc, p);
  });
  if (res.error) return res;
  return { ok: true, me: pstate, players: board(res.doc), room: roomView(res.doc) };
}

async function pushAction(body) {
  const who = playerFrom(body);
  if (who.error) return who;
  let pstate = null;
  const res = await mutate(who.code, (doc) => {
    const p = doc.players[who.pid];
    if (!p) return { error: "You are not in this room." };
    if (p.token !== who.token) return { error: "Session mismatch. Rejoin the room." };
    if (doc.room.mode !== "heist") return { error: "This mode has no vault." };
    if (!p.deciding) return { error: "Nothing to push yet." };
    p.deciding = false;
    p.pushes = (p.pushes || 0) + 1;
    p.qStartMs = Date.now();
    p.statusText = "Pushing: " + p.bag + " at risk, +" + Math.round(p.pushes * HEIST_PUSH_STEP * 1000) / 10 + "% bonus";
    pstate = playerView(doc, p);
  });
  if (res.error) return res;
  return { ok: true, me: pstate, players: board(res.doc), room: roomView(res.doc) };
}

async function leaveAction(body) {
  const who = playerFrom(body);
  if (who.code) {
    await mutate(who.code, (doc) => {
      const p = doc.players[who.pid];
      if (p && p.token === who.token) delete doc.players[who.pid];
    });
  }
  return { ok: true };
}

/* the projector needs the prompt and the correct index; the PIN gates this route */
async function hostQuestion(body) {
  const doc = await store().get("r:" + cleanCode(body.code), { type: "json" });
  if (!doc) return { error: "Room not found" };
  const idx = Math.round(Number(body.index));
  const q = doc.room.questions[idx];
  if (!q) return { error: "No question at that position" };
  return { ok: true, question: q };
}

/* ---------------- saved decks (teacher) ---------------- */

async function deckSave(body) {
  const deck = cleanDeck(body.deck);
  if (!deck.questions.length) return { error: "Nothing to save: add questions first." };
  const list = (await store().get("decks", { type: "json" })) || [];
  const code = cleanCode(body.code) || randomCode();
  const entry = { code, title: deck.title, count: deck.questions.length, updated: Date.now() };
  const i = list.findIndex((d) => d.code === code);
  if (i >= 0) list[i] = entry;
  else {
    if (list.length >= MAX_DECKS) return { error: "Too many saved decks. Delete one first." };
    list.unshift(entry);
  }
  await store().setJSON("d:" + code, { code, title: deck.title, questions: deck.questions, updated: Date.now() });
  await store().setJSON("decks", list);
  return { ok: true, code };
}

async function deckGet(body) {
  const code = cleanCode(body.code);
  const deck = await store().get("d:" + code, { type: "json" });
  if (!deck) return { error: "Deck not found." };
  return { ok: true, deck };
}

/* Question banks: one per lesson (ist-1.1, apcsp-3.2, ...). Questions keep their order and their answer
   position, so an edit is saved exactly as the teacher left it. */
const BANK_MAX = 300;
function bankId(v) { return String(v || "").replace(/[^A-Za-z0-9._-]/g, "").slice(0, 40); }
function cleanBankQuestions(list) {
  if (!Array.isArray(list)) return [];
  const out = [];
  for (const q of list.slice(0, BANK_MAX)) {
    if (!q) continue;
    const prompt = text(q.prompt, 600);
    const choices = (Array.isArray(q.choices) ? q.choices : []).map((c) => text(c, 180)).filter(Boolean).slice(0, MAX_CHOICES);
    if (!prompt || choices.length < 2) continue;
    const answer = Math.round(Number(q.answer));
    if (!(answer >= 0 && answer < choices.length)) continue;
    out.push({ id: text(q.id, 24) || "b" + Math.random().toString(36).slice(2, 10), prompt, choices, answer,
      topic: text(q.topic, 40) || "", explain: text(q.explain, 300),
      difficulty: ["easy", "medium", "difficult", "very hard"].includes(q.difficulty) ? q.difficulty : "medium" });
  }
  return out;
}
async function bankGet(body) {
  const id = bankId(body.id);
  if (!id) return { error: "Pick a lesson." };
  const bank = await store().get("b:" + id, { type: "json" });
  return { ok: true, id, questions: bank ? bank.questions : [], concepts: bank ? bank.concepts : [] };
}
async function bankSave(body) {
  const id = bankId(body.id);
  if (!id) return { error: "Pick a lesson." };
  const concepts = (Array.isArray(body.concepts) ? body.concepts : []).map((c) => text(c, 120)).filter(Boolean).slice(0, 30);
  const questions = cleanBankQuestions(body.questions);
  await store().setJSON("b:" + id, { id, concepts, questions, updated: Date.now() });
  return { ok: true, id, count: questions.length };
}

async function deckList() {
  const list = (await store().get("decks", { type: "json" })) || [];
  return { ok: true, decks: list };
}

async function deckDelete(body) {
  const code = cleanCode(body.code);
  const list = ((await store().get("decks", { type: "json" })) || []).filter((d) => d.code !== code);
  await store().setJSON("decks", list);
  await store().delete("d:" + code);
  return { ok: true };
}

/* ---------------- router ---------------- */

const HOST_ACTIONS = {
  roomCreate, roomStart, roomNext, roomReveal, roomEnd, roomClose
};

export default async (req) => {
  try {
    if (req.method === "GET") return ok({ ok: true, service: "quizarena", modes: MODES });
    if (req.method !== "POST") return ok({ error: "Unsupported method" });
    let body;
    try { body = await req.json(); } catch (e) { return ok({ error: "Malformed request" }); }
    const a = String(body.action || "");

    if (a === "state") return ok(await stateAction(body));
    if (a === "join") return ok(await join(body));
    if (a === "answer") return ok(await answerAction(body));
    if (a === "bank") return ok(await bankAction(body));
    if (a === "push") return ok(await pushAction(body));
    if (a === "leave") return ok(await leaveAction(body));
    if (a === "deckList") { if (!isAdmin(body)) return ok({ error: "Invalid PIN" }); return ok(await deckList()); }
    if (a === "bankGet" || a === "bankSave") {
      if (!isAdmin(body)) return ok({ error: "Invalid PIN" });
      return ok(a === "bankGet" ? await bankGet(body) : await bankSave(body));
    }
    if (a === "hostQuestion") { if (!isAdmin(body)) return ok({ error: "Invalid PIN" }); return ok(await hostQuestion(body)); }

    if (HOST_ACTIONS[a] || a === "checkPin" || a === "deckSave" || a === "deckGet" || a === "deckDelete") {
      if (!isAdmin(body)) return ok({ error: "Invalid PIN" });
      if (a === "checkPin") return ok({ ok: true });
      if (a === "deckSave") return ok(await deckSave(body));
      if (a === "deckGet") return ok(await deckGet(body));
      if (a === "deckDelete") return ok(await deckDelete(body));
      const r = await HOST_ACTIONS[a](body);
      if (r && r.doc) return ok({ ok: true, room: roomView(r.doc), players: board(r.doc), serverNow: Date.now() });
      return ok(r);
    }
    return ok({ error: "Unknown action" });
  } catch (err) {
    return new Response(JSON.stringify({ error: "Server error: " + (err && err.message) }), { status: 500, headers: JSON_HEADERS });
  }
};

export { cleanQuestions, publicQuestion, MODES };
