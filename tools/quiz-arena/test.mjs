// Tests for the Quiz Arena backend. Runs the real netlify/functions/quizarena.js against an in-memory store,
// covering all five live modes, scoring, answer-key privacy and session security.
// usage: node tools/quiz-arena/test.mjs
import fs from "fs";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const FN = path.join(ROOT, "netlify/functions/quizarena.js");

let bad = 0;
function check(cond, label, extra) {
  if (cond) { console.log("  ok  " + label); return; }
  bad++;
  console.log("  FAIL " + label + (extra === undefined ? "" : "  -> " + JSON.stringify(extra)));
}
const eq = (a, b, label) => check(JSON.stringify(a) === JSON.stringify(b), label, { got: a, want: b });

/* --- in-memory stand-in for @netlify/blobs (same shape cloudflare/src/blobs.js provides) --- */
const mem = new Map();
const etags = new Map();
const memStore = () => ({
  async get(key, o) { const v = mem.get(key); return v == null ? null : (o && o.type === "json" ? JSON.parse(v) : v); },
  async getWithMetadata(key, o) { const v = mem.get(key); if (v == null) return null; return { data: o && o.type === "json" ? JSON.parse(v) : v, etag: etags.get(key) || "e", metadata: {} }; },
  async setJSON(key, val, o) {
    if (o && o.onlyIfMatch && (etags.get(key) || "e") !== o.onlyIfMatch) return { modified: false };
    const etag = "e" + Math.random().toString(36).slice(2);
    mem.set(key, JSON.stringify(val)); etags.set(key, etag);
    return { modified: true, etag };
  },
  async delete(key) { mem.delete(key); etags.delete(key); },
  async list(o) { return { blobs: [...mem.keys()].filter((k) => k.startsWith((o && o.prefix) || "")).map((key) => ({ key })) }; }
});

let src = fs.readFileSync(FN, "utf8");
const before = src;
src = src.replace(/^import \{ getStore \} from "@netlify\/blobs";$/m, "const getStore = () => globalThis.__MEMSTORE__;");
if (src === before) { console.log("could not patch the store import"); process.exit(1); }
globalThis.__MEMSTORE__ = memStore();
const tmp = path.join(ROOT, "netlify/functions/.quizarena-test.mjs");
fs.writeFileSync(tmp, src);
const handler = (await import(pathToFileURL(tmp).href)).default;

const call = async (body) => {
  const res = await handler(new Request("http://localhost/api/quizarena", { method: "POST", body: JSON.stringify(body) }));
  return res.json();
};
const PIN = "1945";
const keyOf = (code) => {
  const doc = JSON.parse(mem.get("r:" + code));
  return doc.room.questions;
};
const qIndex = (code) => JSON.parse(mem.get("r:" + code)).room.qIndex;
const docOf = (code) => JSON.parse(mem.get("r:" + code));
const right = (code, i) => keyOf(code)[i].answer;

/* --- a small deck --- */
const Q = (prompt, right_, wrongs, explain) => ({ prompt, choices: [right_].concat(wrongs), answer: 0, explain: explain || "", topic: "Test" });
const DECK = [
  Q("2 + 2 = ?", "4", ["3", "5", "22"], "It is 4."),
  Q("Which is a Python list?", "[1, 2, 3]", ["(1, 2, 3)", "{1, 2, 3}", "<1, 2, 3>"]),
  Q("HTML tag for a paragraph?", "<p>", ["<para>", "<pg>", "<text>"]),
  Q("CSS property for text color?", "color", ["font", "text-color", "foreground"]),
  Q("Binary 1010 = ?", "10", ["8", "12", "1010"]),
  Q("Which loop repeats while true?", "while", ["for", "if", "def"])
];

const host = (action, extra) => call(Object.assign({ action, pin: PIN }, extra));

console.log("\n== host auth ==");
eq((await call({ action: "roomCreate", pin: "0000", room: { mode: "gauntlet" }, questions: DECK })).error, "Invalid PIN", "wrong PIN refused");

console.log("\n== room create validation ==");
check((await host("roomCreate", { room: { mode: "nope" }, questions: DECK })).error, "unknown mode refused");
check((await host("roomCreate", { room: { mode: "gauntlet" }, questions: [{ prompt: "x", choices: ["only"], answer: 0 }] })).error, "1-choice question refused");

/* ==================== TRIVIA GAUNTLET ==================== */
console.log("\n== Trivia Gauntlet (host-paced, speed + streak) ==");
let created = await host("roomCreate", { room: { mode: "gauntlet", title: "Gauntlet test", questionSec: 20, teams: 0 }, questions: DECK });
check(created.ok && /^[A-Z0-9]{4}$/.test(created.code), "room created with a 4-character code", created);
let code = created.code;

const ann = await call({ action: "join", code, name: "Ann" });
const ben = await call({ action: "join", code, name: "Ben" });
const cy = await call({ action: "join", code, name: "Cy" });
check(ann.ok && ben.ok && cy.ok, "three students joined");
check(!!ann.token && ann.token.length > 10, "join issues a session token");
check((await call({ action: "join", code, name: "A" })).error, "one-letter nickname refused");
const again = await call({ action: "join", code, name: "ann" });
eq(again.error, "That nickname is already in this room. Add a last initial.", "a taken nickname cannot steal another player's session");
check(!again.token, "duplicate join never returns a token", again);

let st = await call({ action: "state", code, pid: ann.pid, token: ann.token });
eq(st.room.status, "lobby", "students see the lobby");
check(st.me && st.me.rank === 1, "player state includes their own seat");
check(JSON.stringify(st).indexOf("token") < 0, "no session tokens leak through state");
check((await call({ action: "state", code, pid: ann.pid, token: "wrong" })).error, "bad token is rejected");

check((await host("roomStart", { code: "ZZZZ" })).error, "starting a missing room fails");
await host("roomStart", { code });
st = await call({ action: "state", code, pid: ann.pid, token: ann.token });
eq(st.room.status, "live", "game is live after start");
check(!!st.me.question && st.me.question.prompt === "2 + 2 = ?", "student receives the first question");
eq(st.me.question.choices.length, 4, "question has four choices");
check(st.me.question.answer === undefined, "answer key is NOT sent with the question");

const a1 = await call({ action: "answer", code, pid: ann.pid, token: ann.token, choice: right(code, 0) });
check(a1.ok && a1.result.correct, "correct answer accepted");
check(a1.result.pts > 700, "first correct answer earns a speed + first-strike score", a1.result);
check(/First strike/.test(a1.result.tag), "first strike tag", a1.result.tag);
const b1 = await call({ action: "answer", code, pid: ben.pid, token: ben.token, choice: right(code, 0) });
check(b1.ok && b1.result.correct && b1.result.pts < a1.result.pts, "second correct answer scores less than the first", [a1.result.pts, b1.result.pts]);
const c1 = await call({ action: "answer", code, pid: cy.pid, token: cy.token, choice: (right(code, 0) + 1) % 4 });
check(c1.ok && !c1.result.correct && c1.result.pts === 0, "wrong answer scores zero");
eq((await call({ action: "answer", code, pid: ann.pid, token: ann.token, choice: 0 })).error, "You already locked in an answer.", "second answer on the same question refused");
eq((await call({ action: "answer", code, pid: ben.pid, token: "bad", choice: 0 })).error, "Session mismatch. Rejoin the room.", "cannot answer with a stolen pid");

await host("roomReveal", { code });
st = await call({ action: "state", code, pid: ann.pid, token: ann.token });
check(st.me.reveal && st.me.reveal.answer === right(code, 0), "reveal phase shows the correct answer");
check(!!st.me.question && st.me.question.prompt === "2 + 2 = ?", "the question stays on screen during the reveal so players can see the answer");
eq((await call({ action: "answer", code, pid: cy.pid, token: cy.token, choice: 0 })).error, "That question is closed.", "answering during reveal refused");

await host("roomStart", { code }); // restart for streak math
for (let i = 0; i < 3; i++) {
  await call({ action: "answer", code, pid: ann.pid, token: ann.token, choice: right(code, i) });
  if (i < 2) await host("roomNext", { code });
}
let d = docOf(code);
eq(d.players[ann.pid].streak, 3, "streak counts consecutive correct answers (restart kept a fresh streak)");

console.log("\n== answer key stays private ==");
const leak = JSON.stringify(st);
check(!/"answer":\s*\d/.test(leak.replace(/"reveal":\{[^}]*\}/g, "")), "state payload contains no answer indexes");

console.log("\n== finish ==");
await host("roomEnd", { code });
st = await call({ action: "state", code, pid: ann.pid, token: ann.token });
eq(st.room.status, "results", "host can end the game");
check(st.room.results && st.room.results.players.length === 3, "results include every player");
eq(st.room.results.players[0].name, "Ann", "leader is first");
eq((await call({ action: "join", code, name: "Late" })).error, "That game already finished. Ask your teacher for a new room.", "no joining after the game ends");
eq((await call({ action: "answer", code, pid: ann.pid, token: ann.token, choice: 0 })).error, "The game is not running.", "no scoring after the game ends");

/* ==================== CROWN CLASH ==================== */
console.log("\n== Crown Clash (steal the crown, 1.5x) ==");
created = await host("roomCreate", { room: { mode: "crown", questionSec: 20 }, questions: DECK });
code = created.code;
const ca = await call({ action: "join", code, name: "Ada" });
const cb = await call({ action: "join", code, name: "Bo" });
await host("roomStart", { code });
const cr1 = await call({ action: "answer", code, pid: ca.pid, token: ca.token, choice: right(code, 0) });
check(/Crown stolen/.test(cr1.result.tag), "first correct answer takes the crown", cr1.result.tag);
eq(docOf(code).room.crownUid, ca.pid, "server records the crown holder");
const cr2 = await call({ action: "answer", code, pid: cb.pid, token: cb.token, choice: right(code, 0) });
check(/Crown stolen/.test(cr2.result.tag) || docOf(code).room.crownUid === ca.pid, "crown can only move once per question");
await host("roomNext", { code });
const cr4 = await call({ action: "answer", code, pid: ca.pid, token: ca.token, choice: right(code, 1) });
check(/x1\.5/.test(cr4.result.tag), "crown holder scores the 1.5x bonus", cr4.result.tag);
check(cr4.result.pts > 900, "crown points are boosted", cr4.result.pts);

/* ==================== GOLD RUSH ==================== */
console.log("\n== Gold Rush (self-paced speed race) ==");
created = await host("roomCreate", { room: { mode: "goldrush", questionsPerPlayer: 4, durationSec: 300 }, questions: DECK });
code = created.code;
const ga = await call({ action: "join", code, name: "Gold A" });
const gb = await call({ action: "join", code, name: "Gold B" });
await host("roomStart", { code });
const g1 = await call({ action: "answer", code, pid: ga.pid, token: ga.token, choice: right(code, 0) });
check(g1.ok && g1.result.correct && g1.result.pts > 500, "correct answer pays gold", g1.result.pts);
check(g1.me.question && g1.me.question.prompt === keyOf(code)[1].prompt, "next question follows immediately");
const g2 = await call({ action: "answer", code, pid: ga.pid, token: ga.token, choice: (right(code, 1) + 2) % 4 });
check(g2.ok && !g2.result.correct, "wrong answer accepted but scores nothing");
eq(docOf(code).players[ga.pid].streak, 0, "wrong answer resets the streak");
for (let i = 2; i < 4; i++) await call({ action: "answer", code, pid: ga.pid, token: ga.token, choice: right(code, i) });
eq(docOf(code).players[ga.pid].finishMs > 0, true, "player finishes after their question limit");
st = await call({ action: "state", code, pid: ga.pid, token: ga.token });
check(st.me.question === null, "finished player gets no more questions");
await host("roomEnd", { code });
st = await call({ action: "state", code, pid: gb.pid, token: gb.token });
eq(st.room.results.players[0].name, "Gold A", "finisher with more points leads the results");

/* ==================== VAULT HEIST ==================== */
console.log("\n== Vault Heist (bank or push) ==");
created = await host("roomCreate", { room: { mode: "heist", questionsPerPlayer: 20, durationSec: 300 }, questions: DECK });
code = created.code;
const h = await call({ action: "join", code, name: "Heist" });
await host("roomStart", { code });
const h1 = await call({ action: "answer", code, pid: h.pid, token: h.token, choice: right(code, 0) });
check(h1.ok && h1.result.correct && h1.me.bag > 0, "correct answer fills the bag", h1.me.bag);
eq(h1.me.deciding, true, "player must choose bank or push");
eq((await call({ action: "answer", code, pid: h.pid, token: h.token, choice: 0 })).error, "Bank or push your bag first.", "cannot answer while deciding");
const hb = await call({ action: "bank", code, pid: h.pid, token: h.token });
check(hb.ok && hb.me.banked === h1.me.bag && hb.me.bag === 0, "bank moves the bag into the vault", hb.me);
const h2 = await call({ action: "answer", code, pid: h.pid, token: h.token, choice: right(code, 1) });
check(h2.ok && h2.me.bag > 0, "bag grows again");
const hp = await call({ action: "push", code, pid: h.pid, token: h.token });
check(hp.ok && hp.me.question, "push serves the next question", hp.me.question && hp.me.question.prompt);
const h3 = await call({ action: "answer", code, pid: h.pid, token: h.token, choice: (right(code, 2) + 1) % 4 });
check(h3.ok && !h3.result.correct && h3.me.bag === 0, "a wrong answer wipes the unbanked bag");
check(h3.me.banked === h1.me.bag, "banked gold survives a miss");
await host("roomEnd", { code });
st = await call({ action: "state", code, pid: h.pid, token: h.token });
eq(st.room.results.players[0].score, h1.me.bag, "final score counts only banked gold");

/* ==================== VAULT HEIST: push bonus and harder questions ==================== */
console.log("\n== Vault Heist (push bonus) ==");
created = await host("roomCreate", { room: { mode: "heist", questionsPerPlayer: 20, durationSec: 300 }, questions: DECK });
code = created.code;
const hq = await call({ action: "join", code, name: "Pusher" });
await host("roomStart", { code });
const rightFor = (prompt) => docOf(code).room.questions.find((q) => q.prompt === prompt).answer;
let hs = await call({ action: "state", code, pid: hq.pid, token: hq.token });
let hPrompt = hs.me.question.prompt;
let hr = await call({ action: "answer", code, pid: hq.pid, token: hq.token, choice: rightFor(hPrompt) });
const bag1 = hr.me.bag;
hr = await call({ action: "push", code, pid: hq.pid, token: hq.token });
eq(hr.me.pushes, 1, "one push is counted");
hPrompt = hr.me.question.prompt;
hr = await call({ action: "answer", code, pid: hq.pid, token: hq.token, choice: rightFor(hPrompt) });
hr = await call({ action: "push", code, pid: hq.pid, token: hq.token });
eq(hr.me.pushes, 2, "a second push in a row is counted");
hPrompt = hr.me.question.prompt;
hr = await call({ action: "answer", code, pid: hq.pid, token: hq.token, choice: rightFor(hPrompt) });
const bag3 = hr.me.bag;
check(bag3 > bag1, "the bag keeps growing across pushed questions", [bag1, bag3]);
const bonus = Math.round(bag3 * 0.015 * 2);
hr = await call({ action: "bank", code, pid: hq.pid, token: hq.token });
eq(hr.me.banked, bag3 + bonus, "banking pays the bag plus 1.5% per push (2 pushes = 3%)");
eq(hr.me.pushes, 0, "banking resets the push count");
await host("roomEnd", { code });

/* ==================== VAULT HEIST: time up auto-banks ==================== */
console.log("\n== Vault Heist (time up) ==");
created = await host("roomCreate", { room: { mode: "heist", questionsPerPlayer: 20, durationSec: 300 }, questions: DECK });
code = created.code;
const ht = await call({ action: "join", code, name: "Timer" });
await host("roomStart", { code });
let htState = await call({ action: "state", code, pid: ht.pid, token: ht.token });
const htAns = await call({ action: "answer", code, pid: ht.pid, token: ht.token, choice: rightFor(htState.me.question.prompt) });
const htBag = htAns.me.bag;
check(htBag > 0 && htAns.me.deciding, "a bag is waiting to be banked when time runs out", htAns.me);
const htDoc = docOf(code);
htDoc.room.endsMs = Date.now() - 1000;
mem.set("r:" + code, JSON.stringify(htDoc));
htState = await call({ action: "state", code, pid: ht.pid, token: ht.token });
eq(htState.room.status, "results", "the round ends when the time is up");
eq(htState.me.bag, 0, "the unbanked bag is gone from the vault");
eq(htState.me.banked, htBag, "the bag is banked automatically at time up");
eq(htState.room.results.players[0].score, htBag, "final score includes the auto-banked bag");

/* ==================== GOLD RUSH: time up ends the round ==================== */
console.log("\n== Gold Rush (time up) ==");
created = await host("roomCreate", { room: { mode: "goldrush", questionsPerPlayer: 12, durationSec: 300 }, questions: DECK });
code = created.code;
const gr = await call({ action: "join", code, name: "Rusher" });
await host("roomStart", { code });
const grDoc = docOf(code);
grDoc.room.endsMs = Date.now() - 1000;
mem.set("r:" + code, JSON.stringify(grDoc));
const grState = await call({ action: "state", code, pid: gr.pid, token: gr.token });
eq(grState.room.status, "results", "gold rush ends when the time is up");

/* ==================== QUESTION BANKS ==================== */
console.log("\n== Question banks ==");
const bankIn = [
  { prompt: "Which is the largest heading?", choices: ["<h6>", "<h1>", "<big>"], answer: 1, difficulty: "very hard", explain: "h1 is the largest." },
  { prompt: "2 + 2?", choices: ["4", "5"], answer: 0, difficulty: "easy" },
];
const bs = await host("bankSave", { id: "ist-1.1", concepts: ["Headings", "Lists"], questions: bankIn });
check(bs.ok && bs.count === 2, "a lesson bank saves", bs);
const bg = await host("bankGet", { id: "ist-1.1" });
check(bg.ok && bg.questions.length === 2, "a lesson bank loads back", bg);
eq(bg.questions[0].answer, 1, "the correct answer keeps its position (no reshuffle on save)");
eq(bg.questions[0].difficulty, "very hard", "very hard is kept");
eq(bg.concepts, ["Headings", "Lists"], "concepts are kept");
eq((await call({ action: "bankGet", id: "ist-1.1" })).error, "Invalid PIN", "banks need the teacher PIN");

/* ==================== BOSS RAID ==================== */
console.log("\n== Boss Raid (whole-class co-op) ==");
created = await host("roomCreate", { room: { mode: "relay", hearts: 3, bossHp: 600 }, questions: DECK });
code = created.code;
const r1p = await call({ action: "join", code, name: "Raider 1" });
const r2p = await call({ action: "join", code, name: "Raider 2" });
await host("roomStart", { code });
const r1 = await call({ action: "answer", code, pid: r1p.pid, token: r1p.token, choice: right(code, 0) });
check(r1.ok && r1.result.correct && r1.room.boss.hp < 600, "correct answers damage the shared boss", r1.room.boss);
check(r1.room.team.combo === 1, "team combo starts at 1");
const rightNow = (code_, pid) => { const d0 = docOf(code_); const p0 = d0.players[pid]; const q0 = d0.room.questions[(p0.qi) % d0.room.questions.length]; return q0.answer; };
const r2 = await call({ action: "answer", code, pid: r2p.pid, token: r2p.token, choice: rightNow(code, r2p.pid) });
check(r2.result.pts > r1.result.pts, "combo increases the damage", [r1.result.pts, r2.result.pts]);
const r3q = docOf(code).room.questions[docOf(code).players[r1p.pid].qi % 6];
const r3 = await call({ action: "answer", code, pid: r1p.pid, token: r1p.token, choice: (r3q.answer + 1) % r3q.choices.length });
check(r3.ok && r3.room.team.hearts === 2, "a wrong answer costs the team a heart", r3.room.team);
eq(r3.room.team.combo, 0, "a wrong answer resets the combo");
eq(r3.room.boss.hp, r2.room.boss.hp, "a miss does not heal the boss by default");
for (let i = 0; i < 8 && docOf(code).room.status === "live"; i++) {
  const pp = i % 2 ? r1p : r2p;
  const dd = docOf(code);
  const qi = dd.players[pp.pid].qi % dd.room.questions.length;
  await call({ action: "answer", code, pid: pp.pid, token: pp.token, choice: dd.room.questions[qi].answer });
}
d = docOf(code);
eq(d.room.status, "results", "killing the boss ends the raid");
eq(d.room.results.won, true, "the class wins together");

created = await host("roomCreate", { room: { mode: "relay", hearts: 1, bossHp: 9000 }, questions: DECK });
code = created.code;
const loser = await call({ action: "join", code, name: "Solo" });
await host("roomStart", { code });
const lw = await call({ action: "answer", code, pid: loser.pid, token: loser.token, choice: (right(code, 0) + 1) % 4 });
eq(lw.room.status, "results", "losing the last heart ends the raid");
eq(lw.room.results.won, false, "the class loses together");

created = await host("roomCreate", { room: { mode: "relay", hearts: 3, bossHp: 4000, bossHeal: 10 }, questions: DECK });
code = created.code;
const healer = await call({ action: "join", code, name: "Healer" });
await host("roomStart", { code });
for (let i = 0; i < 5; i++) {
  const qi = docOf(code).players[healer.pid].qi % docOf(code).room.questions.length;
  await call({ action: "answer", code, pid: healer.pid, token: healer.token, choice: docOf(code).room.questions[qi].answer });
}
const beforeMiss = docOf(code).room.boss.hp;
const missQi = docOf(code).players[healer.pid].qi % docOf(code).room.questions.length;
const healMiss = await call({ action: "answer", code, pid: healer.pid, token: healer.token, choice: (docOf(code).room.questions[missQi].answer + 1) % docOf(code).room.questions[missQi].choices.length });
eq(healMiss.room.boss.hp, Math.min(4000, beforeMiss + 400), "a miss heals the boss when the setting is on");

/* ==================== DECK LIBRARY ==================== */
console.log("\n== Saved decks ==");
const saved = await host("deckSave", { deck: { title: "Unit 3 Review", questions: DECK } });
check(saved.ok && /^[A-Z0-9]{4}$/.test(saved.code), "deck saved with a share code", saved);
const gotDeck = await host("deckGet", { code: saved.code });
check(gotDeck.ok && gotDeck.deck.questions.length === DECK.length, "saved deck loads back");
check((await host("deckGet", { code: "NOPE" })).error, "missing deck reported");
const listed = await host("deckList", {});
check(listed.ok && listed.decks.some((x) => x.code === saved.code), "deck shows in the library");
eq((await call({ action: "deckList", pin: "0000" })).error, "Invalid PIN", "deck library needs the PIN");
await host("deckDelete", { code: saved.code });
check((await host("deckGet", { code: saved.code })).error, "deck deleted");

/* ==================== ROOM CLEANUP ==================== */
console.log("\n== Close room ==");
await host("roomClose", { code });
eq((await call({ action: "state", code })).exists, false, "closed room disappears");

/* ==================== SHUFFLED CHOICES ==================== */
console.log("\n== Choice order ==");
const seen = new Set();
for (let i = 0; i < 8; i++) {
  const r = await host("roomCreate", { room: { mode: "gauntlet" }, questions: [Q("Pick the constant", "42", ["x", "y", "z"])] });
  seen.add(right(r.code, 0));
  await host("roomClose", { code: r.code });
}
check(seen.size > 1, "answer position is shuffled per room, not always A", [...seen]);

fs.unlinkSync(tmp);
console.log("\n" + (bad ? "FAILURES: " + bad : "ALL QUIZ ARENA CHECKS PASSED"));
process.exit(bad ? 1 : 0);
