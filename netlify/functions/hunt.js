import { getStore } from "@netlify/blobs";
import { HUNTS } from "./hunt-bank.js";
import { HAND } from "./hunt-questions.js";
import "../../ist/final-cards.js";      // sets IST_FINAL
import "../../apcsp/midterm-cards.js";  // sets APCSP_MID
import "../../ec/final-cards.js";       // sets EC_FINAL

// DAILY SCAVENGER HUNT backend (tools/hunt/ and assets/hunt.js).
//   Every day each course (IST, AP CSP, Embedded Computing) has its own hunt: a golden chip hides on one notes page.
//   A student finds it, then presses Start and answers 3 questions, ONE AT A TIME, 15 seconds each. The questions come from
//   everything taught in that course so far (hand-written application questions + questions made from the study-guide cards).
//   The first 3 students per course per day to get all 3 right earn 10 bank points each (an ordinary EARNED transaction).
//   The server holds the questions and times every answer, so a question cannot be read ahead of time or answered late.
// Keys in the "hunt" store:
//   config            { pinned: { "2026-12-09:ist": "hunt-id" }, custom: [ hunt, ... ] }
//   day:DATE:COURSE   { date, course, huntId, token, salt, claims: [ { email, name, studentId, place, at, times } ] }
//   f:DATE:COURSE:EMAIL   { at }                       the student found the chip today
//   a:DATE:COURSE:EMAIL   { fails, runs, lastFailAt }  failed-run bookkeeping
//   r:DATE:COURSE:EMAIL   the run in progress (the 3 questions, which one is showing, when it appeared)

const JSON_HEADERS = { "Content-Type": "application/json" };
const GOOGLE_CLIENT_ID = "735895076358-adequmqdfpmis3vnvvfksepf19oj5nut.apps.googleusercontent.com";
const SCHOOL_EMAIL_DOMAIN = "socialcircleschools.org";
const TEACHER_EMAILS = ["randy.norman@socialcircleschools.org"];
const COURSES = ["ist", "apcsp", "ec"];
const COURSE_NAMES = { ist: "IST", apcsp: "AP CSP", ec: "Embedded Computing" };
const PRIZE_POINTS = 10, PRIZES_PER_COURSE = 3, LOCKOUT_SECONDS = 45;
const QUESTION_SECONDS = 15, GRACE_SECONDS = 3, QUESTIONS_PER_RUN = 3, MAX_RUNS_PER_DAY = 3;

const store = () => getStore({ name: "hunt", consistency: "strong" });
const bank = () => getStore({ name: "bank-points", consistency: "strong" });
const enc = (s) => encodeURIComponent(s);
const nowIso = () => new Date().toISOString();
const today = () => new Date().toLocaleDateString("en-CA", { timeZone: "America/New_York" });
const isTeacher = (u) => !!u && TEACHER_EMAILS.indexOf(u.email) > -1;
const rid = () => Math.random().toString(36).slice(2, 10) + Math.random().toString(36).slice(2, 10);
const isAdmin = (body) => body && body.pin && body.pin === (process.env.ADMIN_PIN || "1234");
const goodCourse = (c) => COURSES.indexOf(c) > -1;

async function verifyGoogleToken(credential) {
  if (!credential) return null;
  const res = await fetch("https://oauth2.googleapis.com/tokeninfo?id_token=" + encodeURIComponent(credential));
  if (!res.ok) return null;
  const p = await res.json();
  if (p.aud !== GOOGLE_CLIENT_ID) return null;
  if (p.email_verified !== "true" && p.email_verified !== true) return null;
  if ((p.hd || "").toLowerCase() !== SCHOOL_EMAIL_DOMAIN) return null;
  return { email: (p.email || "").toLowerCase(), name: String(p.name || "").slice(0, 80) };
}

async function update(s, key, fallback, fn) {
  for (let i = 0; i < 8; i++) {
    const cur = await s.getWithMetadata(key, { type: "json" });
    const next = fn(cur ? JSON.parse(JSON.stringify(cur.data)) : fallback);
    if (next === undefined) return null;
    const r = await s.setJSON(key, next, cur ? { onlyIfMatch: cur.etag } : { onlyIfNew: true });
    if (r.modified) return next;
  }
  throw new Error("busy: " + key);
}

/* ---------------- choosing today's hunts ---------------- */
const readConfig = async () => Object.assign({ pinned: {}, custom: [] }, (await store().get("config", { type: "json" })) || {});
const allHunts = (cfg) => HUNTS.concat((cfg.custom || []).map((h) => Object.assign({ from: "2026-08-01" }, h)));
function hash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function chooseHunt(cfg, date, course) {
  const all = allHunts(cfg), byId = (id) => all.find((h) => h.id === id);
  const pin = cfg.pinned && cfg.pinned[date + ":" + course];
  if (pin && byId(pin) && byId(pin).course === course) return byId(pin);
  let pool = all.filter((h) => h.course === course && (h.from || "2026-08-01") <= date);   // only lessons already taught
  if (!pool.length) pool = all.filter((h) => h.course === course);
  const dayNum = Math.floor(Date.parse(date + "T12:00:00Z") / 86400000);
  return pool[(dayNum + COURSES.indexOf(course) * 3) % pool.length];
}
/* each course's record for the day is made the first time anyone asks, and then stays fixed */
async function dayDoc(date, course) {
  const key = "day:" + date + ":" + course;
  const got = await store().get(key, { type: "json" });
  if (got) return got;
  const hunt = chooseHunt(await readConfig(), date, course);
  const doc = { date, course, huntId: hunt.id, token: rid(), salt: rid(), claims: [], created: nowIso() };
  await store().setJSON(key, doc, { onlyIfNew: true });
  return (await store().get(key, { type: "json" })) || doc;
}
async function huntFor(doc) { const h = allHunts(await readConfig()).find((x) => x.id === doc.huntId); return h || HUNTS.find((x) => x.course === doc.course) || HUNTS[0]; }

const normPath = (p) => { let s = String(p || "").split("?")[0].split("#")[0]; try { s = decodeURIComponent(s); } catch (e) {} s = s.replace(/\/index\.html$/, "/").replace(/\.html$/, ""); if (s.length > 1) s = s.replace(/\/$/, ""); return s; };
const pathHash = (doc, path) => String(hash(doc.date + "|" + doc.salt + "|" + normPath(path)));
const shortName = (n) => { const p = String(n || "").trim().split(/\s+/); return p.length > 1 ? p[0] + " " + p[p.length - 1][0] + "." : p[0] || "Student"; };
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pickOne = (a) => a[Math.floor(Math.random() * a.length)];
const placeName = (n) => (n === 1 ? "1st" : n === 2 ? "2nd" : "3rd");

/* ---------------- the question pool: everything taught so far ---------------- */
const CARD_SETS = { ist: () => globalThis.IST_FINAL, apcsp: () => globalThis.APCSP_MID, ec: () => globalThis.EC_FINAL };
const cardsFor = (course) => ((CARD_SETS[course]() || {}).cards) || [];
function handFor(cfg, course, date) {
  const built = HAND.filter((r) => r[0] === course && r[1] <= date).map((r) => ({ q: r[2], code: r[3] || "", a: r[4], w: r[5] }));
  const mine = [];
  (cfg.custom || []).filter((h) => h.course === course).forEach((h) => (h.qs || []).forEach((q) => mine.push({ q: q.q, code: q.code || "", a: q.a, w: q.w })));
  return built.concat(mine);
}
/* a question made from a study-guide card: pick the idea for an example, the idea for a meaning, or the meaning of an idea */
function cardQuestion(course, card, kind) {
  const cards = cardsFor(course);
  let others = shuffle(cards.filter((c) => c.group === card.group && c.id !== card.id && c.term !== card.term));
  if (others.length < 3) others = others.concat(shuffle(cards.filter((c) => c.lesson === card.lesson && c.group !== card.group && c.term !== card.term)));
  others = others.slice(0, 3);
  if (others.length < 3) return null;
  if (kind === "real" && card.real) return { q: "Which idea does this example or analogy show? “" + card.real + "”", code: "", a: card.term, w: others.map((c) => c.term), group: card.group };
  if (kind === "mean") return { q: "Which one is being described? " + card.mean, code: "", a: card.term, w: others.map((c) => c.term), group: card.group };
  return { q: "What does \"" + card.term + "\" mean or do?", code: "", a: card.mean, w: others.map((c) => c.mean), group: card.group };
}
function drawRun(cfg, course, date, seen) {
  seen = seen || [];
  const hand = handFor(cfg, course, date), cards = cardsFor(course);
  const bold = cards.filter((c) => c.bold), usedGroups = new Set(), usedText = new Set(), out = [];
  let guard = 0;
  while (out.length < QUESTIONS_PER_RUN && guard++ < 80) {
    let q = null;
    if (hand.length && Math.random() < 0.55) q = pickOne(hand);
    else if (cards.length) {
      const pool = bold.length && Math.random() < 0.7 ? bold : cards;
      const kind = pickOne(["real", "real", "mean", "term"]);
      q = cardQuestion(course, pickOne(pool), kind);
      if (q && usedGroups.has(q.group)) q = null;
    }
    if (!q || usedText.has(q.q + "|" + q.code)) continue;
    if (guard < 60 && seen.indexOf(q.q + "|" + q.code) > -1) continue;   // never repeat a question this student already saw today (unless the pool is nearly used up)
    usedText.add(q.q + "|" + q.code); if (q.group) usedGroups.add(q.group);
    out.push({ q: q.q, code: q.code || "", a: q.a, choices: shuffle([q.a].concat(q.w)) });
  }
  return out;
}

/* ---------------- who is asking ---------------- */
async function rosterEntry(email) {
  const roster = (await bank().get("students", { type: "json" })) || [];
  return roster.find((s) => String(s.email || "").toLowerCase() === email) || null;
}
async function who(body) {
  const user = await verifyGoogleToken(body.credential);
  if (!user) return { error: "Please sign in with your school Google account.", needLogin: true };
  const student = await rosterEntry(user.email);
  return { user, student, teacher: isTeacher(user) };
}

/* ---------------- public ---------------- */
const publicHunt = (h) => ({ id: h.id, course: h.course, unit: h.unit, lesson: h.lesson, title: h.title, clue: h.clue });
const winnersOf = (doc) => doc.claims.map((c) => ({ place: c.place, name: shortName(c.name) }));
const kF = (date, course, email) => "f:" + date + ":" + course + ":" + enc(email);
const kA = (date, course, email) => "a:" + date + ":" + course + ":" + enc(email);
const kR = (date, course, email) => "r:" + date + ":" + course + ":" + enc(email);
const waitLeft = (rec) => (rec && rec.lastFailAt ? Math.max(0, LOCKOUT_SECONDS - Math.floor((Date.now() - Date.parse(rec.lastFailAt)) / 1000)) : 0);

async function info(body) {
  const date = today(), out = { ok: true, date, prizes: PRIZES_PER_COURSE, points: PRIZE_POINTS, seconds: QUESTION_SECONDS, questions: QUESTIONS_PER_RUN, maxRuns: MAX_RUNS_PER_DAY, tracks: {} };
  const w = body.credential ? await who(body) : null;
  if (w && !w.error) out.signedIn = { name: w.user.name, email: w.user.email, onRoster: !!w.student, teacher: w.teacher };
  else if (body.credential) out.signedOut = true;
  for (const course of COURSES) {
    const doc = await dayDoc(date, course), hunt = await huntFor(doc);
    const t = { course, name: COURSE_NAMES[course], hunt: publicHunt(hunt), left: Math.max(0, PRIZES_PER_COURSE - doc.claims.length), winners: winnersOf(doc), target: pathHash(doc, hunt.page), salt: doc.salt };
    if (out.signedIn) {
      const email = out.signedIn.email;
      t.found = !!(await store().get(kF(date, course, email), { type: "json" }));
      const mine = doc.claims.find((c) => c.email === email);
      if (mine) t.myPlace = mine.place;
      const a = await store().get(kA(date, course, email), { type: "json" });
      t.wait = out.signedIn.teacher ? 0 : waitLeft(a); t.runsLeft = out.signedIn.teacher ? 99 : Math.max(0, MAX_RUNS_PER_DAY - ((a && a.runs) || 0));
      if (out.signedIn.teacher) delete t.myPlace;
    }
    out.tracks[course] = t;
  }
  return out;
}
/* the page script asks this (with its own path) to learn if a course's chip lives on this page; only the right page gets a token */
async function chip(body) {
  const date = today();
  for (const course of COURSES) {
    const doc = await dayDoc(date, course), hunt = await huntFor(doc);
    if (normPath(body.path) === normPath(hunt.page)) return { ok: true, here: true, course, token: doc.token, seed: hash(doc.date + doc.salt + course) };
  }
  return { ok: true, here: false };
}

/* ---------------- students ---------------- */
async function found(body) {
  const w = await who(body); if (w.error) return w;
  if (!w.student && !w.teacher) return { error: "You are not on the class list yet, so you cannot earn points. Tell Mr. Norman." };
  const date = today();
  for (const course of COURSES) {
    const doc = await dayDoc(date, course);
    if (body.token === doc.token) {
      await store().setJSON(kF(date, course, w.user.email), { at: nowIso() });
      return { ok: true, found: true, course };
    }
  }
  return { error: "That chip is not today's. Check the clue and try again." };
}
const shownQuestion = (run) => { const q = run.qs[run.i]; return { n: run.i + 1, of: run.qs.length, seconds: QUESTION_SECONDS, q: q.q, code: q.code, choices: q.choices }; };
async function failRun(date, course, email, reason, extra, teacher) {
  if (teacher) { await store().delete(kR(date, course, email)); return Object.assign({ ok: true, correct: false, reason, wait: 0, runsLeft: 99 }, extra || {}); }   // the teacher tests without any lockout
  const akey = kA(date, course, email), rec = (await store().get(akey, { type: "json" })) || { fails: 0, runs: 0 };
  await store().setJSON(akey, { fails: (rec.fails || 0) + 1, runs: (rec.runs || 0) + 1, lastFailAt: nowIso(), seen: rec.seen || [] });
  await store().delete(kR(date, course, email));
  return Object.assign({ ok: true, correct: false, reason, wait: LOCKOUT_SECONDS, runsLeft: Math.max(0, MAX_RUNS_PER_DAY - ((rec.runs || 0) + 1)) }, extra || {});
}
async function start(body) {
  const w = await who(body); if (w.error) return w;
  const course = body.course; if (!goodCourse(course)) return { error: "Pick a class." };
  if (!w.student && !w.teacher) return { error: "You are not on the class list yet, so you cannot earn points. Tell Mr. Norman." };
  const date = today(), email = w.user.email, doc = await dayDoc(date, course);
  if (!(await store().get(kF(date, course, email), { type: "json" }))) return { error: "Find today's golden chip for this class first.", locked: true };
  if (!w.teacher && doc.claims.find((c) => c.email === email)) return { ok: true, already: true, place: doc.claims.find((c) => c.email === email).place };
  const run = await store().get(kR(date, course, email), { type: "json" });
  if (run) {
    const elapsed = Date.now() - Date.parse(run.shownAt);
    if (elapsed <= (QUESTION_SECONDS + GRACE_SECONDS) * 1000) {   // a question is already showing (page was reloaded): the clock keeps running
      const s = shownQuestion(run); s.seconds = Math.max(1, QUESTION_SECONDS - Math.floor(elapsed / 1000));
      return { ok: true, resumed: true, question: s };
    }
    return failRun(date, course, email, "time", null, w.teacher);
  }
  const rec = (await store().get(kA(date, course, email), { type: "json" })) || { runs: 0 };
  if (!w.teacher && (rec.runs || 0) >= MAX_RUNS_PER_DAY) return { error: "You have used all " + MAX_RUNS_PER_DAY + " tries for this class today. Come back tomorrow." };
  const wait = w.teacher ? 0 : waitLeft(rec); if (wait > 0) return { error: "Take a moment and study the notes. You can try again in " + wait + " seconds.", wait };
  const qs = drawRun(await readConfig(), course, date, rec.seen);
  if (qs.length < QUESTIONS_PER_RUN) return { error: "Not enough questions for this class yet. Tell Mr. Norman." };
  if (!w.teacher) await store().setJSON(kA(date, course, email), Object.assign({}, rec, { seen: (rec.seen || []).concat(qs.map((x) => x.q + "|" + x.code)) }));
  const fresh = { qs, i: 0, shownAt: nowIso(), times: [] };
  await store().setJSON(kR(date, course, email), fresh);
  return { ok: true, question: shownQuestion(fresh) };
}
async function reply(body) {
  const w = await who(body); if (w.error) return w;
  const course = body.course; if (!goodCourse(course)) return { error: "Pick a class." };
  const date = today(), email = w.user.email;
  if (!w.student && !w.teacher) return { error: "You are not on the class list yet, so you cannot earn points. Tell Mr. Norman." };
  const run = await store().get(kR(date, course, email), { type: "json" });
  if (!run) return { error: "No question is showing. Press Start.", stale: true };
  const elapsed = Date.now() - Date.parse(run.shownAt);
  if (elapsed > (QUESTION_SECONDS + GRACE_SECONDS) * 1000) return failRun(date, course, email, "time", { n: run.i + 1 }, w.teacher);
  const cur = run.qs[run.i];
  if (String(body.answer) !== cur.a) return failRun(date, course, email, "wrong", { n: run.i + 1 }, w.teacher);
  run.times.push(elapsed);
  if (run.i + 1 < run.qs.length) {
    run.i++; run.shownAt = nowIso();
    await store().setJSON(kR(date, course, email), run);
    return { ok: true, correct: true, next: shownQuestion(run) };
  }
  if (w.teacher) { await store().delete(kR(date, course, email)); return { ok: true, correct: true, done: true, test: true, place: 0 }; }   // teacher test: no prize taken, no points
  /* all 3 right: take a place if one is left (the update runs on a fresh copy, so two students can never take the same place) */
  await store().delete(kR(date, course, email));
  const dkey = "day:" + date + ":" + course, doc = await dayDoc(date, course);
  let place = 0;
  await update(store(), dkey, doc, (d) => {
    place = 0;
    const mine = d.claims.find((c) => c.email === email);
    if (mine) { place = mine.place; return undefined; }
    if (d.claims.length >= PRIZES_PER_COURSE) return undefined;
    place = d.claims.length + 1;
    d.claims.push({ email, name: w.user.name || w.student.name, studentId: w.student.id, place, at: nowIso(), times: run.times });
    return d;
  });
  if (!place) return { ok: true, correct: true, done: true, place: 0, late: true, winners: winnersOf(await dayDoc(date, course)) };
  const award = "hunt:" + date + ":" + course;
  await update(bank(), "transactions", [], (tx) => {
    if (tx.some((t) => t.award === award && t.studentId === w.student.id)) return undefined;
    tx.push({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8), studentId: w.student.id, type: "EARNED", amount: PRIZE_POINTS, description: "Daily Scavenger Hunt (" + COURSE_NAMES[course] + "): " + placeName(place) + " place", timestamp: nowIso(), award });
    return tx;
  });
  return { ok: true, correct: true, done: true, place, points: PRIZE_POINTS };
}

/* ---------------- teacher ---------------- */
function cleanCustom(h) {
  const t = (s, n) => String(s || "").trim().slice(0, n);
  const hunt = { id: "custom-" + rid().slice(0, 8), course: goodCourse(h.course) ? h.course : "ist", unit: t(h.unit, 60), lesson: t(h.lesson, 80), title: t(h.title, 80), page: t(h.page, 200), clue: t(h.clue, 400),
    qs: (Array.isArray(h.qs) ? h.qs : []).slice(0, 12).map((q) => ({ q: t(q.q, 300), code: t(q.code, 600), a: t(q.a, 200), w: (Array.isArray(q.w) ? q.w : []).slice(0, 3).map((x) => t(x, 200)) })) };
  if (!hunt.title) return { error: "Give the hunt a title." };
  if (!hunt.page || hunt.page[0] !== "/") return { error: "The page must start with a slash, like /ist/unit-6/links-notes.html" };
  if (!hunt.clue) return { error: "Write a clue that tells students where to look." };
  if (hunt.qs.some((q) => !q.q || !q.a || q.w.length !== 3 || q.w.some((x) => !x))) return { error: "Each question needs the question, the right answer, and exactly three wrong answers." };
  return { hunt };
}
async function teacherState() {
  const cfg = await readConfig(), date = today(), tracks = {};
  for (const course of COURSES) {
    const doc = await dayDoc(date, course), hunt = await huntFor(doc);
    tracks[course] = { name: COURSE_NAMES[course], hunt: publicHunt(hunt), tokenPage: hunt.page, claims: doc.claims.map((c) => ({ name: c.name, place: c.place, times: c.times || [] })), pinned: !!(cfg.pinned && cfg.pinned[date + ":" + course]),
      handQuestions: handFor(cfg, course, date).length, cardQuestions: cardsFor(course).length };
  }
  const lib = (h, custom) => ({ id: h.id, course: h.course, title: h.title, unit: h.unit, lesson: h.lesson, page: h.page, from: h.from || "", custom: !!custom });
  return { ok: true, date, seconds: QUESTION_SECONDS, points: PRIZE_POINTS, tracks, library: HUNTS.map((h) => lib(h)).concat((cfg.custom || []).map((h) => lib(h, true))), custom: cfg.custom || [] };
}
async function teacherAction(body) {
  const a = body.action;
  if (a === "tState") return teacherState();
  if (a === "tPin") {
    const date = today(), hunt = allHunts(await readConfig()).find((h) => h.id === body.id);
    if (!hunt) return { error: "No such hunt" };
    const target = String(body.date || date);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(target) || target < date) return { error: "Pick today or a later date." };
    const doc = await dayDoc(date, hunt.course);
    if (target === date && doc.claims.length) return { error: "Someone has already won a prize in " + COURSE_NAMES[hunt.course] + " today, so that hunt can't be changed. Pick a later day instead." };
    await update(store(), "config", {}, (c) => { c.pinned = c.pinned || {}; c.pinned[target + ":" + hunt.course] = hunt.id; return c; });
    if (target === date) { await update(store(), "day:" + date + ":" + hunt.course, doc, (d) => { d.huntId = hunt.id; d.token = rid(); d.salt = rid(); return d; }); await clearFound(date, hunt.course); }
    return teacherState();
  }
  if (a === "tSaveCustom") { const c = cleanCustom(body.hunt || {}); if (c.error) return c; await update(store(), "config", {}, (cfg) => { cfg.custom = (cfg.custom || []).concat([c.hunt]).slice(-60); return cfg; }); return teacherState(); }
  if (a === "tDeleteCustom") { await update(store(), "config", {}, (cfg) => { cfg.custom = (cfg.custom || []).filter((h) => h.id !== body.id); return cfg; }); return teacherState(); }
  return { error: "Unknown action" };
}
async function clearFound(date, course) {
  const res = await store().list({ prefix: "f:" + date + ":" + course + ":" });
  for (const b of res.blobs || []) await store().delete(b.key);
}

export default async (req) => {
  const ok = (obj) => new Response(JSON.stringify(obj), { status: 200, headers: JSON_HEADERS });
  try {
    if (req.method === "GET") return ok({ ok: true, service: "hunt" });
    if (req.method !== "POST") return ok({ error: "Unsupported method" });
    let body; try { body = await req.json(); } catch (e) { return ok({ error: "Malformed request" }); }
    const a = body.action;
    if (a === "info") return ok(await info(body));
    if (a === "chip") return ok(await chip(body));
    if (a === "found") return ok(await found(body));
    if (a === "start") return ok(await start(body));
    if (a === "reply") return ok(await reply(body));
    if (/^t[A-Z]/.test(a || "")) {
      const okAuth = body.pin ? isAdmin(body) : isTeacher(await verifyGoogleToken(body.credential));
      if (!okAuth) return ok({ error: "Sign in with the teacher account.", needLogin: true });
      return ok(await teacherAction(body));
    }
    return ok({ error: "Unknown action" });
  } catch (err) {
    return new Response(JSON.stringify({ error: "Server error: " + err.message }), { status: 500, headers: JSON_HEADERS });
  }
};
