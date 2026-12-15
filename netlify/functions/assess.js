import { getStore } from "@netlify/blobs";
import { verifyGoogleToken } from "./ecfinal.js";

// ONLINE ASSESSMENTS (tools/assessment-creator): teachers publish a test made in the Assessment Creator,
// students sign in with their school Google account, answer it, and the server grades it.
//   Store "assessments":
//     a:ID                       the published test, including the answer key (never sent to students)
//     s:ID:EMAIL                 one student's answers, submission and manual points
//     u:EMAIL                    sign-in keys (12 hours), same idea as the EC final
// Teacher actions need the admin PIN. Student actions need email + key from login.

const JSON_HEADERS = { "Content-Type": "application/json" };
const KEY_HOURS = 12;
const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const MAX_BYTES = 14 * 1024 * 1024;
const store = () => getStore({ name: "assessments", consistency: "strong" });
const now = () => new Date().toISOString();
const enc = (s) => encodeURIComponent(s);
const isAdmin = (body) => body && body.pin === (process.env.ADMIN_PIN || "1234");
const idOk = (v) => /^[a-z0-9]{4,20}$/i.test(String(v || ""));
const text = (v, n) => String(v == null ? "" : v).slice(0, n);
const blanksIn = (s) => (String(s).match(/___/g) || []).length;
const norm = (s) => String(s == null ? "" : s).trim().replace(/\s+/g, " ").toLowerCase();
const round1 = (n) => Math.round(n * 10) / 10;
const TYPES = ["mc", "multi", "tf", "order", "match", "fill", "sort", "hotspot", "predict", "alpha"];

// The same seeded shuffle as the Assessment Creator, on the server, so a student's order is stable.
function seeded(n, seed) {
  let h = 2166136261;
  for (const c of String(seed)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  const r = () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return (h >>> 0) / 4294967296; };
  const a = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  if (n > 1 && a.every((v, i) => v === i)) [a[0], a[1]] = [a[1], a[0]];
  return a;
}

// What a student receives: the question and its options, never the answer.
function publicQuestion(q, email) {
  const seed = email + "|" + q.id;
  const base = { id: q.id, type: q.type, prompt: q.prompt || "", points: Number(q.points) || 0 };
  switch (q.type) {
    case "mc": case "multi": return Object.assign(base, { choices: q.choices || [] });
    case "tf": return base;
    case "order": return Object.assign(base, { items: seeded(q.items.length, seed).map((k) => ({ id: k, text: q.items[k] })) });
    case "match": return Object.assign(base, {
      lefts: q.pairs.map((p) => p.l),
      rights: seeded(q.pairs.length, seed + "r").map((p) => ({ id: p, text: q.pairs[p].r }))
    });
    case "fill": {
      const bank = String(q.bank || "").split(",").map((s) => s.trim()).filter(Boolean);
      return Object.assign(base, { blanks: blanksIn(q.prompt), bank: seeded(bank.length, seed + "b").map((k) => bank[k]) });
    }
    case "sort": return Object.assign(base, {
      groups: q.groups,
      items: seeded(q.items.length, seed).map((k) => ({ id: k, text: q.items[k].text }))
    });
    case "hotspot": return Object.assign(base, { img: q.img, zones: (q.zones || []).map((z) => ({ id: z.id, x: z.x, y: z.y, w: z.w, h: z.h })) });
    case "predict": return Object.assign(base, { code: q.code || "" });
    case "alpha": return Object.assign(base, { stem: q.stem || "", letters: q.boxes.map((b) => b.letter) });
  }
  return base;
}

// Auto grading. true / false when the server can check it; null when a teacher grades it by hand.
function gradeQ(q, a) {
  switch (q.type) {
    case "mc": return a === q.answer;
    case "multi": {
      if (!Array.isArray(a)) return false;
      const want = [...q.answers].sort((x, y) => x - y).join(",");
      return [...new Set(a)].sort((x, y) => x - y).join(",") === want && want !== "";
    }
    case "tf": return a === q.answer;
    case "order": return Array.isArray(a) && a.length === q.items.length && a.every((v, i) => v === i);
    case "match": return q.pairs.every((p, k) => a && a[k] !== null && a[k] !== undefined && a[k] !== "" && Number(a[k]) === k);
    case "fill": {
      const n = blanksIn(q.prompt);
      if (!n) return false;
      for (let k = 0; k < n; k++) {
        if (!norm(a && a[k]) || norm(a[k]) !== norm(q.answers[k])) return false;
      }
      return true;
    }
    case "sort": return q.items.every((it, i) => a && a[i] !== null && a[i] !== undefined && Number(a[i]) === it.group);
    case "hotspot": return q.answer != null && a === q.answer;
    case "predict": case "alpha": return null;
  }
  return null;
}

function scoreOf(test, sub) {
  let auto = 0, manualMax = 0, manual = 0, pending = 0;
  const per = {};
  test.questions.forEach((q) => {
    const pts = Number(q.points) || 0;
    const r = gradeQ(q, (sub.answers || {})[q.id]);
    per[q.id] = r;
    if (r === null) {
      manualMax += pts;
      const m = (sub.manual || {})[q.id];
      if (typeof m === "number") manual += m; else pending++;
    } else if (r) auto += pts;
  });
  return { auto: round1(auto), manual: round1(manual), total: round1(auto + manual), manualMax: round1(manualMax), pending, per };
}

async function roster() { try { return (await getStore({ name: "bank-points", consistency: "strong" }).get("students", { type: "json" })) || []; } catch (e) { return []; } }
const cleanPeriod = (p) => String(p || "").toUpperCase().replace(/[^0-9A-Z]/g, "").slice(0, 4);

async function login(body) {
  const user = await verifyGoogleToken(body.credential);
  if (!user) return { error: "Please sign in with your school Google account.", needLogin: true };
  const r = (await roster()).find((s) => String(s.email || "").toLowerCase() === user.email);
  const key = crypto.randomUUID();
  const uKey = "u:" + enc(user.email);
  const doc = (await store().get(uKey, { type: "json" })) || { email: user.email };
  doc.name = user.name || doc.name || "";
  doc.period = r ? cleanPeriod(r.period) : (doc.period || "");
  doc.keys = (doc.keys || []).filter((k) => k.until > Date.now()).slice(-4).concat({ key, until: Date.now() + KEY_HOURS * 3600e3 });
  await store().setJSON(uKey, doc);
  return { ok: true, email: user.email, name: doc.name, period: doc.period, key };
}

async function withUser(body, fn) {
  const email = String(body.email || "").toLowerCase();
  const u = email && body.key ? await store().get("u:" + enc(email), { type: "json" }) : null;
  if (!u || !(u.keys || []).some((k) => k.key === body.key && k.until > Date.now())) return { error: "Please sign in again.", needLogin: true };
  return fn(email, u);
}

async function testDoc(id) { return id ? store().get("a:" + id, { type: "json" }) : null; }
const subKey = (id, email) => "s:" + id + ":" + enc(email);

async function take(body) {
  return withUser(body, async (email, u) => {
    const doc = await testDoc(body.id);
    if (!doc) return { error: "This assessment is not available. Check the link with your teacher." };
    if (!doc.open) return { error: "This assessment is closed right now. Ask your teacher to open it again.", closed: true };
    const sub = await store().get(subKey(doc.id, email), { type: "json" });
    return {
      ok: true, id: doc.id, title: doc.title, course: doc.course, teacher: doc.teacher, date: doc.date, instructions: doc.instructions,
      name: u.name, email, period: u.period,
      questions: doc.questions.map((q) => publicQuestion(q, email)),
      answers: (sub && sub.answers) || {}, submitted: !!(sub && sub.submitted), submittedAt: sub && sub.submittedAt
    };
  });
}

function keepAnswers(doc, answers) {
  const clean = {};
  if (!answers || typeof answers !== "object") return clean;
  doc.questions.forEach((q) => { if (answers[q.id] !== undefined) clean[q.id] = answers[q.id]; });
  return clean;
}

async function draft(body) {
  return withUser(body, async (email, u) => {
    const doc = await testDoc(body.id);
    if (!doc || !doc.open) return { error: "This assessment is closed right now." };
    if (JSON.stringify(body.answers || {}).length > MAX_BYTES / 4) return { error: "Answers are too large." };
    const key = subKey(doc.id, email);
    const sub = (await store().get(key, { type: "json" })) || { email, name: u.name, period: u.period, manual: {} };
    if (sub.submitted) return { error: "You already submitted this assessment.", submitted: true };
    sub.answers = keepAnswers(doc, body.answers);
    sub.updated = now();
    await store().setJSON(key, sub);
    return { ok: true };
  });
}

async function submit(body) {
  return withUser(body, async (email, u) => {
    const doc = await testDoc(body.id);
    if (!doc || !doc.open) return { error: "This assessment is closed right now." };
    const key = subKey(doc.id, email);
    const sub = (await store().get(key, { type: "json" })) || { email, name: u.name, period: u.period, manual: {} };
    if (sub.submitted) return { error: "You already submitted this assessment.", submitted: true };
    sub.answers = keepAnswers(doc, body.answers);
    sub.submitted = true;
    sub.submittedAt = now();
    sub.name = u.name; sub.period = u.period;
    await store().setJSON(key, sub);
    return { ok: true, submittedAt: sub.submittedAt };
  });
}

// ---- teacher ----
function validTest(t) {
  if (!t || !idOk(t.id) || !Array.isArray(t.questions)) return "That is not an assessment this tool can publish.";
  if (!t.questions.length) return "Add at least one question before publishing.";
  if (t.questions.length > 200) return "Too many questions (200 at most).";
  for (const q of t.questions) {
    if (!q || !TYPES.includes(q.type) || typeof q.id !== "string" || q.id.length > 20) return "A question is not in a form this tool accepts.";
  }
  return "";
}

async function publish(body) {
  const err = validTest(body.test);
  if (err) return { error: err };
  if (JSON.stringify(body.test).length > MAX_BYTES) return { error: "This assessment is too large to publish. Remove some pictures." };
  const t = body.test;
  const old = await testDoc(t.id);
  const doc = {
    id: t.id, title: text(t.title, 200), course: text(t.course, 200), teacher: text(t.teacher, 200), date: text(t.date, 20),
    instructions: text(t.instructions, 4000), questions: t.questions,
    open: old ? old.open : true, published: old ? old.published : now(), updated: now()
  };
  await store().setJSON("a:" + t.id, doc);
  return { ok: true, id: doc.id, open: doc.open };
}

async function setOpen(body) {
  const doc = await testDoc(body.id);
  if (!doc) return { error: "Not found." };
  doc.open = !!body.open;
  await store().setJSON("a:" + doc.id, doc);
  return { ok: true, open: doc.open };
}

async function list() {
  const res = await store().list({ prefix: "a:" });
  const tests = (await Promise.all((res.blobs || []).map((b) => store().get(b.key, { type: "json" })))).filter(Boolean);
  const out = [];
  for (const d of tests) {
    const subs = await store().list({ prefix: "s:" + d.id + ":" });
    out.push({ id: d.id, title: d.title, course: d.course, teacher: d.teacher, date: d.date, open: d.open, published: d.published, updated: d.updated,
      questions: d.questions.length, students: (subs.blobs || []).length });
  }
  out.sort((a, b) => String(b.updated).localeCompare(String(a.updated)));
  return { ok: true, tests: out };
}

async function results(body) {
  const doc = await testDoc(body.id);
  if (!doc) return { error: "Not found." };
  const res = await store().list({ prefix: "s:" + doc.id + ":" });
  const subs = (await Promise.all((res.blobs || []).map((b) => store().get(b.key, { type: "json" })))).filter(Boolean);
  const rows = subs.map((s) => {
    const sc = scoreOf(doc, s);
    return { email: s.email, name: s.name || "", period: s.period || "", status: s.submitted ? "Submitted" : "In progress",
      submittedAt: s.submittedAt || "", auto: sc.auto, manual: sc.manual, total: sc.total, manualMax: sc.manualMax, pending: sc.pending,
      per: sc.per, answers: s.answers || {}, manualPts: s.manual || {} };
  });
  rows.sort((a, b) => a.name.localeCompare(b.name));
  return { ok: true, test: doc, rows };
}

async function grade(body) {
  const doc = await testDoc(body.id);
  if (!doc) return { error: "Not found." };
  const key = subKey(doc.id, body.email);
  const sub = await store().get(key, { type: "json" });
  if (!sub) return { error: "No submission found for that student." };
  const q = doc.questions.find((x) => x.id === body.qid);
  if (!q) return { error: "Question not found." };
  const pts = Math.max(0, Math.min(Number(q.points) || 0, Number(body.points) || 0));
  sub.manual = sub.manual || {};
  sub.manual[q.id] = round1(pts);
  await store().setJSON(key, sub);
  return { ok: true };
}

export default async (req) => {
  const ok = (obj) => new Response(JSON.stringify(obj), { status: 200, headers: JSON_HEADERS });
  try {
    if (req.method === "GET") return ok({ ok: true, service: "assess" });
    if (req.method !== "POST") return ok({ error: "Unsupported method" });
    let body; try { body = await req.json(); } catch (e) { return ok({ error: "Malformed request" }); }
    const teacher = { list, publish, setOpen, results, grade };
    if (teacher[body.action]) return ok(isAdmin(body) ? await teacher[body.action](body) : { error: "Invalid PIN" });
    const student = { login, take, draft, submit };
    if (student[body.action]) return ok(await student[body.action](body));
    return ok({ error: "Unknown action" });
  } catch (err) { return new Response(JSON.stringify({ error: "Server error: " + err.message }), { status: 500, headers: JSON_HEADERS }); }
};
