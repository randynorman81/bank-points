import { getStore } from "@netlify/blobs";
import { HUNTS } from "./hunt-bank.js";

// DAILY SCAVENGER HUNT backend (tools/hunt/ and assets/hunt.js).
//   Every day one hunt is chosen. A golden chip hides on one page of the site (the page that teaches the topic).
//   A student finds it, then answers 3 questions about the topic. The first 3 students each day to get all 3 right
//   earn 100 bank points (added to the bank as an ordinary EARNED transaction, once per student per day).
// Keys in the "hunt" store:
//   config        { focus: "all"|"ist"|"apcsp"|"ec", pinned: { "2026-12-07": "hunt-id" }, custom: [ hunt, ... ] }
//   day:DATE      { date, huntId, token, salt, claims: [ { email, name, studentId, place, at } ] }
//   f:DATE:EMAIL  { at }                       the student found the chip today
//   a:DATE:EMAIL  { fails, lastFailAt }        wrong-answer lockout bookkeeping

const JSON_HEADERS = { "Content-Type": "application/json" };
const GOOGLE_CLIENT_ID = "735895076358-adequmqdfpmis3vnvvfksepf19oj5nut.apps.googleusercontent.com";
const SCHOOL_EMAIL_DOMAIN = "socialcircleschools.org";
const TEACHER_EMAILS = ["randy.norman@socialcircleschools.org"];
const PRIZE_POINTS = 100, PRIZES_PER_DAY = 3, LOCKOUT_SECONDS = 45;
const FOCUSES = ["all", "ist", "apcsp", "ec"];

const store = () => getStore({ name: "hunt", consistency: "strong" });
const bank = () => getStore({ name: "bank-points", consistency: "strong" });
const enc = (s) => encodeURIComponent(s);
const nowIso = () => new Date().toISOString();
const today = () => new Date().toLocaleDateString("en-CA", { timeZone: "America/New_York" });
const isTeacher = (u) => !!u && TEACHER_EMAILS.indexOf(u.email) > -1;
const rid = () => Math.random().toString(36).slice(2, 10) + Math.random().toString(36).slice(2, 10);
const isAdmin = (body) => body && body.pin && body.pin === (process.env.ADMIN_PIN || "1234");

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

/* ---------------- choosing today's hunt ---------------- */
const readConfig = async () => Object.assign({ focus: "all", pinned: {}, custom: [] }, (await store().get("config", { type: "json" })) || {});
const allHunts = (cfg) => HUNTS.concat(cfg.custom || []);
function hash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function chooseHunt(cfg, date) {
  const all = allHunts(cfg), byId = (id) => all.find((h) => h.id === id);
  if (cfg.pinned && cfg.pinned[date] && byId(cfg.pinned[date])) return byId(cfg.pinned[date]);
  let pool = all.filter((h) => cfg.focus === "all" || h.course === cfg.focus);
  if (!pool.length) pool = all;
  const dayNum = Math.floor(Date.parse(date + "T12:00:00Z") / 86400000);
  return pool[dayNum % pool.length];
}
/* the day's record is made the first time anyone asks, and then stays fixed (so changing settings mid-day never changes it) */
async function dayDoc(date) {
  const got = await store().get("day:" + date, { type: "json" });
  if (got) return got;
  const hunt = chooseHunt(await readConfig(), date);
  const doc = { date, huntId: hunt.id, token: rid(), salt: rid(), claims: [], created: nowIso() };
  await store().setJSON("day:" + date, doc, { onlyIfNew: true });
  return (await store().get("day:" + date, { type: "json" })) || doc;
}
async function huntFor(doc) { const h = allHunts(await readConfig()).find((x) => x.id === doc.huntId); return h || HUNTS.find((x) => x.id === doc.huntId) || HUNTS[0]; }

const normPath = (p) => { let s = String(p || "").split("?")[0].split("#")[0]; try { s = decodeURIComponent(s); } catch (e) {} s = s.replace(/\/index\.html$/, "/").replace(/\.html$/, ""); if (s.length > 1) s = s.replace(/\/$/, ""); return s.toLowerCase(); };
const pathHash = (doc, path) => String(hash(doc.date + "|" + doc.salt + "|" + normPath(path)));
const shortName = (n) => { const p = String(n || "").trim().split(/\s+/); return p.length > 1 ? p[0] + " " + p[p.length - 1][0] + "." : p[0] || "Student"; };
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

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
const publicHunt = (h) => ({ id: h.id, course: h.course, unit: h.unit, lesson: h.lesson, title: h.title, clue: h.clue, brief: h.brief });
async function info(body) {
  const date = today(), doc = await dayDoc(date), hunt = await huntFor(doc);
  const out = { ok: true, date, hunt: publicHunt(hunt), prizes: PRIZES_PER_DAY, points: PRIZE_POINTS, left: Math.max(0, PRIZES_PER_DAY - doc.claims.length), winners: doc.claims.map((c) => ({ place: c.place, name: shortName(c.name) })), target: pathHash(doc, hunt.page), salt: doc.salt };
  if (body.credential) {
    const w = await who(body);
    if (!w.error) {
      out.signedIn = { name: w.user.name, email: w.user.email, onRoster: !!w.student, teacher: w.teacher };
      const f = await store().get("f:" + date + ":" + enc(w.user.email), { type: "json" });
      out.found = !!f;
      const mine = doc.claims.find((c) => c.email === w.user.email);
      if (mine) out.myPlace = mine.place;
      const a = await store().get("a:" + date + ":" + enc(w.user.email), { type: "json" });
      if (a && a.lastFailAt) out.wait = Math.max(0, LOCKOUT_SECONDS - Math.floor((Date.now() - Date.parse(a.lastFailAt)) / 1000));
    } else out.signedOut = true;
  }
  return out;
}
/* the page script asks this (with its own path) to learn if today's chip lives on this page; only the right page gets the token */
async function chip(body) {
  const doc = await dayDoc(today()), hunt = await huntFor(doc);
  if (normPath(body.path) !== normPath(hunt.page)) return { ok: true, here: false };
  return { ok: true, here: true, token: doc.token, seed: hash(doc.date + doc.salt) };
}

/* ---------------- students ---------------- */
async function found(body) {
  const w = await who(body); if (w.error) return w;
  if (!w.student && !w.teacher) return { error: "You are not on the class list yet, so you cannot earn points. Tell Mr. Norman." };
  const doc = await dayDoc(today());
  if (body.token !== doc.token) return { error: "That chip is not today's. Check the clue and try again." };
  await store().setJSON("f:" + doc.date + ":" + enc(w.user.email), { at: nowIso() });
  return { ok: true, found: true };
}
async function questions(body) {
  const w = await who(body); if (w.error) return w;
  const doc = await dayDoc(today()), hunt = await huntFor(doc);
  if (!(await store().get("f:" + doc.date + ":" + enc(w.user.email), { type: "json" })) && !w.teacher) return { error: "Find today's golden chip first. Then the questions unlock.", locked: true };
  return { ok: true, questions: hunt.qs.map((q) => ({ q: q.q, code: q.code || "", choices: shuffle([q.a].concat(q.w)) })) };
}
async function answer(body) {
  const w = await who(body); if (w.error) return w;
  const date = today(), doc = await dayDoc(date), hunt = await huntFor(doc), email = w.user.email;
  if (!w.student) return { error: "You are not on the class list yet, so you cannot earn points. Tell Mr. Norman." };
  if (!(await store().get("f:" + date + ":" + enc(email), { type: "json" }))) return { error: "Find today's golden chip first.", locked: true };
  const mine = doc.claims.find((c) => c.email === email);
  if (mine) return { ok: true, correct: true, place: mine.place, already: true };
  const akey = "a:" + date + ":" + enc(email), rec = (await store().get(akey, { type: "json" })) || { fails: 0 };
  if (rec.lastFailAt) { const wait = LOCKOUT_SECONDS - Math.floor((Date.now() - Date.parse(rec.lastFailAt)) / 1000); if (wait > 0) return { error: "Take a moment and re-read the lesson. You can try again in " + wait + " seconds.", wait }; }
  const given = Array.isArray(body.answers) ? body.answers : [];
  const right = hunt.qs.reduce((n, q, i) => n + (String(given[i]) === q.a ? 1 : 0), 0);
  if (right < hunt.qs.length) {
    await store().setJSON(akey, { fails: (rec.fails || 0) + 1, lastFailAt: nowIso() });
    return { ok: true, correct: false, right, of: hunt.qs.length, wait: LOCKOUT_SECONDS };
  }
  /* all right: take a place if one is left (the update runs on a fresh copy, so two students can never take the same place) */
  let place = 0;
  const updated = await update(store(), "day:" + date, doc, (d) => {
    place = 0;
    if (d.claims.find((c) => c.email === email)) { place = d.claims.find((c) => c.email === email).place; return undefined; }
    if (d.claims.length >= PRIZES_PER_DAY) return undefined;
    place = d.claims.length + 1;
    d.claims.push({ email, name: w.user.name || w.student.name, studentId: w.student.id, place, at: nowIso() });
    return d;
  });
  if (!place) return { ok: true, correct: true, place: 0, late: true, winners: (await dayDoc(date)).claims.map((c) => ({ place: c.place, name: shortName(c.name) })) };
  const award = "hunt:" + date;
  await update(bank(), "transactions", [], (tx) => {
    if (tx.some((t) => t.award === award && t.studentId === w.student.id)) return undefined;
    tx.push({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8), studentId: w.student.id, type: "EARNED", amount: PRIZE_POINTS, description: "Daily Scavenger Hunt: " + (place === 1 ? "1st" : place === 2 ? "2nd" : "3rd") + " place", timestamp: nowIso(), award });
    return tx;
  });
  return { ok: true, correct: true, place, points: PRIZE_POINTS };
}

/* ---------------- teacher ---------------- */
function cleanCustom(h) {
  const t = (s, n) => String(s || "").trim().slice(0, n);
  const hunt = { id: "custom-" + rid().slice(0, 8), course: ["ist", "apcsp", "ec"].indexOf(h.course) > -1 ? h.course : "ist", unit: t(h.unit, 60), lesson: t(h.lesson, 80), title: t(h.title, 80), page: t(h.page, 200), clue: t(h.clue, 400),
    brief: (Array.isArray(h.brief) ? h.brief : []).slice(0, 6).map((b) => ({ h: t(b.h, 80), p: t(b.p, 600), code: t(b.code, 600) })).filter((b) => b.h || b.p),
    qs: (Array.isArray(h.qs) ? h.qs : []).slice(0, 5).map((q) => ({ q: t(q.q, 300), code: t(q.code, 600), a: t(q.a, 200), w: (Array.isArray(q.w) ? q.w : []).slice(0, 3).map((x) => t(x, 200)) })) };
  if (!hunt.title) return { error: "Give the hunt a title." };
  if (!hunt.page || hunt.page[0] !== "/") return { error: "The page must start with a slash, like /ist/unit-6/links-notes.html" };
  if (!hunt.clue) return { error: "Write a clue that tells students where to look." };
  if (!hunt.brief.length) return { error: "Add at least one mini-lesson card." };
  if (hunt.qs.length < 1 || hunt.qs.some((q) => !q.q || !q.a || q.w.length !== 3 || q.w.some((x) => !x))) return { error: "Each question needs the question, the right answer, and exactly three wrong answers." };
  return { hunt };
}
async function teacherState() {
  const cfg = await readConfig(), date = today(), doc = await dayDoc(date), hunt = await huntFor(doc);
  return { ok: true, date, focus: cfg.focus, today: { hunt, claims: doc.claims, pinned: !!(cfg.pinned && cfg.pinned[date]), tokenPage: hunt.page },
    library: HUNTS.map((h) => ({ id: h.id, course: h.course, title: h.title, unit: h.unit, lesson: h.lesson, page: h.page })).concat((cfg.custom || []).map((h) => ({ id: h.id, course: h.course, title: h.title, unit: h.unit, lesson: h.lesson, page: h.page, custom: true }))), custom: cfg.custom || [] };
}
async function teacherAction(body) {
  const a = body.action;
  if (a === "tState") return teacherState();
  if (a === "tFocus") { if (FOCUSES.indexOf(body.focus) < 0) return { error: "Bad focus" }; await update(store(), "config", {}, (c) => { c.focus = body.focus; return c; }); return teacherState(); }
  if (a === "tPin") {
    const date = today(), doc = await dayDoc(date);
    const target = String(body.date || date);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(target) || target < date) return { error: "Pick today or a later date." };
    if (target === date && doc.claims.length) return { error: "Someone has already claimed a prize today, so today's hunt can't be changed. Pick a later day instead." };
    if (!allHunts(await readConfig()).find((h) => h.id === body.id)) return { error: "No such hunt" };
    await update(store(), "config", {}, (c) => { c.pinned = c.pinned || {}; c.pinned[target] = body.id; return c; });
    if (target === date) { await update(store(), "day:" + date, doc, (d) => { d.huntId = body.id; d.token = rid(); d.salt = rid(); return d; }); await clearFound(date); }
    return teacherState();
  }
  if (a === "tSaveCustom") { const c = cleanCustom(body.hunt || {}); if (c.error) return c; await update(store(), "config", {}, (cfg) => { cfg.custom = (cfg.custom || []).concat([c.hunt]).slice(-60); return cfg; }); return teacherState(); }
  if (a === "tDeleteCustom") { await update(store(), "config", {}, (cfg) => { cfg.custom = (cfg.custom || []).filter((h) => h.id !== body.id); return cfg; }); return teacherState(); }
  return { error: "Unknown action" };
}
async function clearFound(date) {
  const res = await store().list({ prefix: "f:" + date + ":" });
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
    if (a === "questions") return ok(await questions(body));
    if (a === "answer") return ok(await answer(body));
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
