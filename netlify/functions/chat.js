import { getStore } from "@netlify/blobs";
import { TEACHER_EMAILS } from "./tagstorm.js";

// ASK MR. NORMAN chat backend (tools/ask/). A student signs in with their school Google account and keeps one private
// conversation with the teacher. Only that student and the teacher can ever see it.
// Keys in the "chat" store:
//   t:EMAIL   { email, name, messages: [ { from: "s"|"t", text, at } ], unreadT: n (teacher has not read), unreadS: n (student has not read), updated, started }

const JSON_HEADERS = { "Content-Type": "application/json" };
const GOOGLE_CLIENT_ID = "735895076358-adequmqdfpmis3vnvvfksepf19oj5nut.apps.googleusercontent.com";
const SCHOOL_EMAIL_DOMAIN = "socialcircleschools.org";
const MAX_LEN = 600, MAX_MESSAGES = 400, DAILY_LIMIT = 40, MIN_GAP_MS = 1500;

const store = () => getStore({ name: "chat", consistency: "strong" });
const enc = (s) => encodeURIComponent(s);
const nowIso = () => new Date().toISOString();
const isTeacher = (u) => !!u && TEACHER_EMAILS.indexOf(u.email) > -1;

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
async function update(key, fallback, fn) {
  for (let i = 0; i < 8; i++) {
    const cur = await store().getWithMetadata(key, { type: "json" });
    const next = fn(cur ? cur.data : fallback);
    if (next === undefined) return null;
    const r = await store().setJSON(key, next, cur ? { onlyIfMatch: cur.etag } : { onlyIfNew: true });
    if (r.modified) return next;
  }
  throw new Error("busy");
}
const blankThread = (email, name) => ({ email, name, messages: [], unreadT: 0, unreadS: 0, started: nowIso(), updated: nowIso() });
const clean = (t) => String(t || "").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").trim().slice(0, MAX_LEN);
const view = (t, since) => ({ name: t.name, email: t.email, messages: t.messages.slice(-200), unreadS: t.unreadS, unreadT: t.unreadT, updated: t.updated });

/* ---------------- student ---------------- */
async function me(user) {
  const t = (await store().get("t:" + enc(user.email), { type: "json" })) || blankThread(user.email, user.name);
  return { ok: true, name: user.name, email: user.email, teacher: isTeacher(user), thread: view(t) };
}
async function read(user) {
  const t = await update("t:" + enc(user.email), blankThread(user.email, user.name), (x) => { if (!x.unreadS) return undefined; x.unreadS = 0; return x; });
  return { ok: true, thread: view(t || (await store().get("t:" + enc(user.email), { type: "json" })) || blankThread(user.email, user.name)) };
}
async function send(user, body) {
  const text = clean(body.text);
  if (!text) return { error: "Type a message first." };
  let problem = "";
  const t = await update("t:" + enc(user.email), blankThread(user.email, user.name), (x) => {
    problem = "";
    const last = x.messages[x.messages.length - 1], day = nowIso().slice(0, 10);
    if (last && last.from === "s" && Date.now() - Date.parse(last.at) < MIN_GAP_MS) { problem = "Slow down a little."; return undefined; }
    if (x.messages.filter((m) => m.from === "s" && m.at.slice(0, 10) === day).length >= DAILY_LIMIT) { problem = "That is the most messages for one day. Try again tomorrow."; return undefined; }
    x.name = user.name || x.name;
    x.messages.push({ from: "s", text, at: nowIso() });
    if (x.messages.length > MAX_MESSAGES) x.messages = x.messages.slice(-MAX_MESSAGES);
    x.unreadT = (x.unreadT || 0) + 1; x.updated = nowIso();
    return x;
  });
  if (problem) return { error: problem };
  return { ok: true, thread: view(t) };
}

/* ---------------- teacher ---------------- */
async function inbox() {
  const res = await store().list({ prefix: "t:" });
  const threads = (await Promise.all((res.blobs || []).map((b) => store().get(b.key, { type: "json" })))).filter((t) => t && t.messages && t.messages.length);
  threads.sort((a, b) => String(b.updated).localeCompare(String(a.updated)));
  return { ok: true, unread: threads.reduce((n, t) => n + (t.unreadT ? 1 : 0), 0), threads: threads.map((t) => ({ email: t.email, name: t.name, unreadT: t.unreadT || 0, updated: t.updated, last: t.messages[t.messages.length - 1] })) };
}
async function openThread(email) {
  const key = "t:" + enc(String(email || "").toLowerCase());
  const t = await update(key, null, (x) => { if (!x) return undefined; if (!x.unreadT) return undefined; x.unreadT = 0; return x; });
  const cur = t || (await store().get(key, { type: "json" }));
  return cur ? { ok: true, thread: view(cur) } : { error: "No such conversation." };
}
async function reply(body) {
  const text = clean(body.text); if (!text) return { error: "Type a reply first." };
  const key = "t:" + enc(String(body.email || "").toLowerCase());
  const t = await update(key, null, (x) => { if (!x) return undefined; x.messages.push({ from: "t", text, at: nowIso() }); if (x.messages.length > MAX_MESSAGES) x.messages = x.messages.slice(-MAX_MESSAGES); x.unreadS = (x.unreadS || 0) + 1; x.updated = nowIso(); return x; });
  return t ? { ok: true, thread: view(t) } : { error: "No such conversation." };
}
async function remove(body) { await store().delete("t:" + enc(String(body.email || "").toLowerCase())); return inbox(); }

export default async (req) => {
  const ok = (obj) => new Response(JSON.stringify(obj), { status: 200, headers: JSON_HEADERS });
  try {
    if (req.method === "GET") return ok({ ok: true, service: "chat" });
    if (req.method !== "POST") return ok({ error: "Unsupported method" });
    let body; try { body = await req.json(); } catch (e) { return ok({ error: "Malformed request" }); }
    /* the teacher can open the inbox with the admin PIN instead of a Google sign-in */
    const pinTeacher = body.pin && body.pin === (process.env.ADMIN_PIN || "1234");
    const user = pinTeacher ? { email: TEACHER_EMAILS[0], name: "Mr. Norman" } : await verifyGoogleToken(body.credential);
    if (body.pin && !pinTeacher) return ok({ error: "That PIN is not right.", badPin: true });
    if (!user) return ok({ error: "Please sign in with your school Google account.", needLogin: true });
    const a = body.action;
    if (a === "me") return ok(await me(user));
    if (a === "read") return ok(await read(user));
    if (a === "send") return ok(await send(user, body));
    if (/^t[A-Z]/.test(a || "")) {
      if (!isTeacher(user)) return ok({ error: "Teacher only." });
      if (a === "tInbox") return ok(await inbox());
      if (a === "tUnread") return ok({ ok: true, unread: (await inbox()).unread });
      if (a === "tOpen") return ok(await openThread(body.email));
      if (a === "tReply") return ok(await reply(body));
      if (a === "tDelete") return ok(await remove(body));
    }
    return ok({ error: "Unknown action" });
  } catch (err) {
    return new Response(JSON.stringify({ error: "Server error: " + err.message }), { status: 500, headers: JSON_HEADERS });
  }
};
