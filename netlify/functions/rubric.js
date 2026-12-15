import { getStore } from "@netlify/blobs";
import "../../tools/rubric-scanner/merge.js";

// Rubric Scanner backend (tools/rubric-scanner/): saves a teacher's rubrics, roster and scanned scores.
//   - Only the teacher accounts listed below can sign in. This data includes student names, IDs and grades.
//   - The Google sign-in is exchanged for a session key that lasts 30 days, so a grading session
//     isn't interrupted when Google's one-hour token expires.
//   - Photos are never sent here. Only the data read from them.

const JSON_HEADERS = { "Content-Type": "application/json", "Cache-Control": "no-store" };
const GOOGLE_CLIENT_ID = "735895076358-adequmqdfpmis3vnvvfksepf19oj5nut.apps.googleusercontent.com";
const SCHOOL_EMAIL_DOMAIN = "socialcircleschools.org";
const TEACHER_EMAILS = ["randy.norman@socialcircleschools.org"];
const SESSION_MS = 30 * 24 * 60 * 60 * 1000;
const MAX_BODY = 8000000;
const MAX_ITEM = 1800000;   /* one stored row */
const MAX_RUBRICS = 1023;

function store() { return getStore({ name: "rubric-scanner", consistency: "strong" }); }
const enc = (s) => encodeURIComponent(s);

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

/* only a fingerprint of the session key is stored */
async function sessionKey(token) {
  const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(String(token)));
  return "sess:" + [...new Uint8Array(h)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
async function login(body) {
  const user = await verifyGoogleToken(body.credential);
  if (!user) return { error: "Please sign in with your school Google account." };
  if (TEACHER_EMAILS.indexOf(user.email) < 0) return { error: "Only a teacher account can sign in to the Rubric Scanner." };
  const token = crypto.randomUUID() + crypto.randomUUID();
  await store().setJSON(await sessionKey(token), { email: user.email, name: user.name, exp: Date.now() + SESSION_MS });
  return { ok: true, token, email: user.email, name: user.name };
}
async function session(token) {
  if (!token) return null;
  const key = await sessionKey(token), s = await store().get(key, { type: "json" });
  if (!s) return null;
  if (s.exp < Date.now() || TEACHER_EMAILS.indexOf(s.email) < 0) { await store().delete(key); return null; }
  return s;
}

const isObj = (v) => !!v && typeof v === "object" && !Array.isArray(v);
const goodId = (id) => typeof id === "string" && /^[A-Za-z0-9_-]{1,40}$/.test(id);
const goodRubric = (a) => isObj(a) && goodId(a.id) && Number.isInteger(a.code) && Array.isArray(a.criteria) && a.criteria.length <= (a.kind === "test" ? 100 : 20) && Array.isArray(a.levels) && a.levels.length <= 8 && isObj(a.results || {});

/* read, combine, write; tries again if another device wrote in between */
async function update(key, combine) {
  for (let i = 0; i < 6; i++) {
    const cur = await store().getWithMetadata(key, { type: "json" });
    const next = combine(cur ? cur.data : null);
    const text = JSON.stringify(next);
    if (cur && text === JSON.stringify(cur.data)) return next;
    if (text.length > MAX_ITEM) throw new Error("That is too much data to save in one rubric.");
    const r = await store().setJSON(key, next, cur ? { onlyIfMatch: cur.etag } : { onlyIfNew: true });
    if (r.modified) return next;
  }
  throw new Error("Busy saving from another device. Try again.");
}

async function sync(body, user) {
  const d = body.data;
  if (!isObj(d) || !Array.isArray(d.assignments) || !Array.isArray(d.roster)) return { error: "Nothing to save." };
  if (d.assignments.length > MAX_RUBRICS || !d.assignments.every(goodRubric)) return { error: "One of the rubrics looks damaged and could not be saved." };
  const M = globalThis.RSMerge, who = enc(user.email), prefix = "a:" + who + ":";
  const incoming = { roster: d.roster, rosterAt: d.rosterAt, rosterGone: isObj(d.rosterGone) ? d.rosterGone : {}, settings: isObj(d.settings) ? d.settings : {}, settingsAt: d.settingsAt, deleted: isObj(d.deleted) ? d.deleted : {}, renumbers: Array.isArray(d.renumbers) ? d.renumbers.slice(-100) : [] };
  const core = await update("core:" + who, (cur) => (cur ? M.core(incoming, cur) : M.core(incoming, {})));
  const mine = new Map(d.assignments.map((a) => [a.id, a]));
  const stored = ((await store().list({ prefix })).blobs || []).map((b) => b.key.slice(prefix.length));
  const ids = [...new Set(stored.concat([...mine.keys()]))];
  const assignments = [];
  for (const id of ids) {
    const key = prefix + id, local = mine.get(id) || null;
    const cur = await store().get(key, { type: "json" });
    if (!cur && !local) continue;
    if (M.isDeleted(M.assignment(local, cur), core.deleted)) { if (cur) await store().delete(key); continue; }
    assignments.push(await update(key, (now) => M.assignment(local, now)));
  }
  return { ok: true, data: Object.assign({}, core, { assignments }), savedAt: Date.now() };
}

export default async (req) => {
  const ok = (obj, status) => new Response(JSON.stringify(obj), { status: status || 200, headers: JSON_HEADERS });
  try {
    if (req.method === "GET") return ok({ ok: true, service: "rubric" });
    if (req.method !== "POST") return ok({ error: "Unsupported method" });
    const text = await req.text();
    if (text.length > MAX_BODY) return ok({ error: "That is too much data to save at once." });
    let body; try { body = JSON.parse(text); } catch (e) { return ok({ error: "Malformed request" }); }
    if (body.action === "login") return ok(await login(body));
    if (body.action === "logout") { if (body.token) await store().delete(await sessionKey(body.token)); return ok({ ok: true }); }
    const user = await session(body.token);
    if (!user) return ok({ error: "Your sign-in has ended. Sign in with Google again.", needLogin: true });
    if (body.action === "sync") return ok(await sync(body, user));
    return ok({ error: "Unknown action" });
  } catch (err) {
    return ok({ error: "Server error: " + err.message }, 500);
  }
};
