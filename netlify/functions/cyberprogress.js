import { getStore } from "@netlify/blobs";

// CYBER LAB progress (cyber/). Students sign in with their school Google account, and each checkpoint they finish is saved here.
//   POST { action: "whoami", credential }                 -> { ok, name, email, teacher }
//   POST { action: "sync", credential, done: {"web/sqli-comment": true, ...}, gen }
//        -> { ok, name, gen, reset, done: {key: savedAt, ...} }
//        Merges what was sent with what is saved and returns the full saved list. "gen" counts the teacher's clears: a browser
//        whose gen is older than the saved one was cleared, so it drops its old checkpoints (reset: true) instead of sending them back.
//   POST { action: "roster", credential }                 -> { ok, rows: [{email, name, done: [keys], updated}] }   teacher only
//   POST { action: "clear", credential, email }           -> { ok, gen }   teacher only: restart one student's progress
// Only checkpoint keys listed in CHECKS below are accepted, so nothing else can be written. Keep CHECKS in step with
// CYBER.MODULES in cyber/assets/cyber.js.
// Keys in the "cyber-progress" store: "p:EMAIL" -> { email, name, done: {key: savedAt}, updated }

const JSON_HEADERS = { "Content-Type": "application/json" };
const GOOGLE_CLIENT_ID = "735895076358-adequmqdfpmis3vnvvfksepf19oj5nut.apps.googleusercontent.com";
const SCHOOL_EMAIL_DOMAIN = "socialcircleschools.org";
const TEACHER_EMAILS = ["randy.norman@socialcircleschools.org"];   // same teacher list as Play saves and Packet Quest
const CHECKS = {
  foundations: ["cia", "quiz"],
  passwords: ["meter", "crack"],
  phishing: ["triage"],
  web: ["sqli-tautology", "sqli-comment", "sqli-fixed", "xss-encode"],
  crypto: ["caesar", "base64", "quiz"],
  network: ["scan", "firewall"],
  logs: ["logs"],
  terminal: ["flag1", "flag2", "flag3"],
  ssh: ["w1", "w2", "w3", "w4", "w5", "w6", "w7", "w8", "w9", "w10", "w11"],
  ctf: ["c1", "c2", "c3", "c4", "c5"]
};
const VALID = new Set(Object.keys(CHECKS).flatMap((m) => CHECKS[m].map((c) => m + "/" + c)));
const MAX_SEND = 60;

const store = () => getStore({ name: "cyber-progress", consistency: "strong" });
const now = () => new Date().toISOString();
const enc = (s) => encodeURIComponent(s);
const isTeacher = (user) => !!user && TEACHER_EMAILS.indexOf(user.email) > -1;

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

/* read-modify-write that never loses an update when two saves from the same student overlap */
async function update(user, fn) {
  const key = "p:" + enc(user.email);
  for (let i = 0; i < 5; i++) {
    const r = await store().getWithMetadata(key, { type: "json" });
    const doc = r && r.data ? r.data : { email: user.email, name: "", done: {}, updated: null };
    doc.done = doc.done || {};
    fn(doc);
    doc.name = user.name || doc.name;
    doc.updated = now();
    const res = r && r.etag
      ? await store().setJSON(key, doc, { onlyIfMatch: r.etag })
      : await store().setJSON(key, doc, { onlyIfNew: true });
    if (res && res.modified) return doc;
  }
  throw new Error("Busy, please try again");
}

export default async (req) => {
  const reply = (obj, status) => new Response(JSON.stringify(obj), { status: status || 200, headers: JSON_HEADERS });
  try {
    if (req.method === "GET") return reply({ ok: true, service: "cyberprogress", checkpoints: VALID.size });
    if (req.method !== "POST") return reply({ ok: false, error: "Use POST." }, 405);
    const body = await req.json().catch(() => ({}));
    const user = await verifyGoogleToken(body.credential);
    if (!user) return reply({ ok: false, needLogin: true, error: "Sign in with your school Google account." }, 401);

    if (body.action === "whoami") return reply({ ok: true, name: user.name, email: user.email, teacher: isTeacher(user) });

    if (body.action === "sync") {
      const sent = body.done && typeof body.done === "object" ? body.done : {};
      const keys = Object.keys(sent).slice(0, MAX_SEND).filter((k) => sent[k] && VALID.has(k));
      const clientGen = Number(body.gen) || 0;
      let reset = false;
      const doc = await update(user, (d) => {
        d.gen = d.gen || 0;
        if (clientGen < d.gen) { reset = true; return; }   // cleared by the teacher since this browser last synced
        keys.forEach((k) => { if (!d.done[k]) d.done[k] = now(); });
      });
      return reply({ ok: true, name: user.name, gen: doc.gen || 0, reset: reset, done: doc.done });
    }

    if (body.action === "roster") {
      if (!isTeacher(user)) return reply({ ok: false, error: "Only the teacher can see the class progress." }, 403);
      const listed = await store().list({ prefix: "p:" });
      const rows = [];
      for (const b of listed.blobs.slice(0, 1000)) {
        const rec = await store().get(b.key, { type: "json" });
        if (!rec) continue;
        rows.push({ email: rec.email || "", name: rec.name || "", done: Object.keys(rec.done || {}), updated: rec.updated || null });
      }
      rows.sort((a, b) => (a.name || a.email).localeCompare(b.name || b.email));
      return reply({ ok: true, rows: rows, checkpoints: [...VALID] });
    }

    if (body.action === "clear") {
      if (!isTeacher(user)) return reply({ ok: false, error: "Only the teacher can clear progress." }, 403);
      const email = String(body.email || "").toLowerCase().trim();
      if (!email) return reply({ ok: false, error: "No student was given." }, 400);
      const key = "p:" + enc(email);
      const cur = await store().get(key, { type: "json" });
      if (!cur) return reply({ ok: true, email: email, gen: 0, nothing: true });
      const gen = (cur.gen || 0) + 1;
      await store().setJSON(key, { email: cur.email || email, name: cur.name || "", done: {}, gen: gen, updated: now() });
      return reply({ ok: true, email: email, gen: gen });
    }

    return reply({ ok: false, error: "Unknown action." }, 400);
  } catch (e) {
    return reply({ ok: false, error: "The server could not finish that. Try again." }, 500);
  }
};
