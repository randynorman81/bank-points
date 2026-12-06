import { getStore } from "@netlify/blobs";

// QR CODE STUDIO backend (tools/qr-creator/). Lets a signed-in teacher keep their own list of saved QR codes.
//   - Sign-in is Google (same client as the other tools). Only the OWNER and teachers the owner has approved can save.
//     Any Google account works for an approved teacher, so teachers outside the school can be added.
//   - Nobody can see anyone else's codes: every key is under the signed-in email.
// Keys in the "qrcodes" store:
//   teachers          { emails: ["a@b.org", ...], updated }          (the approved list; the owner is always allowed)
//   c:EMAIL:ID        { id, name, type, vals, style, created, updated }   one saved code

const JSON_HEADERS = { "Content-Type": "application/json" };
const GOOGLE_CLIENT_ID = "735895076358-adequmqdfpmis3vnvvfksepf19oj5nut.apps.googleusercontent.com";
const OWNER = "randy.norman@socialcircleschools.org";
const MAX_CODES = 100;            /* per teacher */
const MAX_BYTES = 400000;         /* per saved code (a logo picture is the big part) */

const store = () => getStore({ name: "qrcodes", consistency: "strong" });
const enc = (s) => encodeURIComponent(s);
const now = () => new Date().toISOString();
const cleanEmail = (e) => String(e || "").trim().toLowerCase();
const validEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) && e.length <= 120;

async function verifyGoogleToken(credential) {
  if (!credential) return null;
  const res = await fetch("https://oauth2.googleapis.com/tokeninfo?id_token=" + encodeURIComponent(credential));
  if (!res.ok) return null;
  const p = await res.json();
  if (p.aud !== GOOGLE_CLIENT_ID) return null;
  if (p.email_verified !== "true" && p.email_verified !== true) return null;
  return { email: cleanEmail(p.email), name: String(p.name || "").slice(0, 80) };
}

async function approved() {
  const t = await store().get("teachers", { type: "json" });
  return (t && t.emails) || [];
}
const isOwner = (user) => user.email === OWNER;
async function isAllowed(user) { return isOwner(user) || (await approved()).indexOf(user.email) > -1; }

const prefix = (user) => "c:" + enc(user.email) + ":";
async function listCodes(user) {
  const res = await store().list({ prefix: prefix(user) });
  const docs = await Promise.all((res.blobs || []).map((b) => store().get(b.key, { type: "json" })));
  return docs.filter(Boolean).sort((a, b) => String(b.updated).localeCompare(String(a.updated)));
}

async function me(user) {
  const allowed = await isAllowed(user);
  if (!allowed) return { ok: true, name: user.name, email: user.email, allowed: false };
  return { ok: true, name: user.name, email: user.email, allowed: true, owner: isOwner(user), max: MAX_CODES, codes: await listCodes(user) };
}

function cleanCode(body) {
  const name = String(body.name || "").trim().slice(0, 80) || "Untitled code";
  if (typeof body.style !== "object" || !body.style) return { error: "Missing design" };
  const doc = { name, type: String(body.type || "url").slice(0, 20), vals: body.vals && typeof body.vals === "object" ? body.vals : {}, style: body.style };
  if (JSON.stringify(doc).length > MAX_BYTES) return { error: "That code is too big to save (the logo picture is probably large). Use a smaller picture." };
  return { doc };
}

async function save(body, user) {
  const c = cleanCode(body); if (c.error) return c;
  const id = body.id && /^[a-z0-9]{6,20}$/.test(body.id) ? body.id : null;
  if (id) {
    const old = await store().get(prefix(user) + id, { type: "json" });
    if (!old) return { error: "That saved code no longer exists." };
    const doc = Object.assign({ id, created: old.created }, c.doc, { updated: now() });
    await store().setJSON(prefix(user) + id, doc);
    return { ok: true, id, codes: await listCodes(user) };
  }
  const existing = await listCodes(user);
  if (existing.length >= MAX_CODES) return { error: "You have " + MAX_CODES + " saved codes, the most allowed. Delete some first." };
  const nid = Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
  await store().setJSON(prefix(user) + nid, Object.assign({ id: nid, created: now(), updated: now() }, c.doc));
  return { ok: true, id: nid, codes: await listCodes(user) };
}

async function remove(body, user) {
  const id = String(body.id || "");
  if (!/^[a-z0-9]{6,20}$/.test(id)) return { error: "Bad id" };
  await store().delete(prefix(user) + id);
  return { ok: true, codes: await listCodes(user) };
}

/* the owner's teacher list */
async function teachers() { return { ok: true, emails: await approved() }; }
async function addTeacher(body) {
  const e = cleanEmail(body.email); if (!validEmail(e)) return { error: "That does not look like an email address." };
  const list = await approved(); if (list.indexOf(e) < 0) list.push(e);
  await store().setJSON("teachers", { emails: list, updated: now() });
  return { ok: true, emails: list };
}
async function removeTeacher(body) {
  const e = cleanEmail(body.email);
  const list = (await approved()).filter((x) => x !== e);
  await store().setJSON("teachers", { emails: list, updated: now() });
  return { ok: true, emails: list };
}

export default async (req) => {
  const ok = (obj) => new Response(JSON.stringify(obj), { status: 200, headers: JSON_HEADERS });
  try {
    if (req.method === "GET") return ok({ ok: true, service: "qrcodes" });
    if (req.method !== "POST") return ok({ error: "Unsupported method" });
    let body;
    try { body = await req.json(); } catch (e) { return ok({ error: "Malformed request" }); }
    const user = await verifyGoogleToken(body.credential);
    if (!user) return ok({ error: "Please sign in with Google.", needLogin: true });
    const action = body.action;
    if (action === "me") return ok(await me(user));
    if (!(await isAllowed(user))) return ok({ error: "This Google account is not on the teacher list. Ask Mr. Norman to add " + user.email + ".", notAllowed: true });
    if (action === "save") return ok(await save(body, user));
    if (action === "delete") return ok(await remove(body, user));
    if (["teachers", "addTeacher", "removeTeacher"].indexOf(action) > -1) {
      if (!isOwner(user)) return ok({ error: "Only the site owner can change the teacher list." });
      return ok(action === "teachers" ? await teachers() : action === "addTeacher" ? await addTeacher(body) : await removeTeacher(body));
    }
    return ok({ error: "Unknown action" });
  } catch (err) {
    return new Response(JSON.stringify({ error: "Server error: " + err.message }), { status: 500, headers: JSON_HEADERS });
  }
};
