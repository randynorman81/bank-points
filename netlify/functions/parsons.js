import { getStore } from "@netlify/blobs";
// Parsons problem progress (Unit 3 HTML practice, ist/unit-6/practice.html).
//   - A student signs in with their school Google account and each problem they solve is saved once: the first solve,
//     with when it was solved, how long it took (seconds, from first opening the problem), tries and points.
//   - Only the solve is stored, never the code the student dragged around.
//   - The teacher report needs the ADMIN_PIN environment variable (same one the bank uses).

const JSON_HEADERS = { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "Content-Type", "Access-Control-Allow-Methods": "POST, GET, OPTIONS" };
const GOOGLE_CLIENT_ID = "735895076358-adequmqdfpmis3vnvvfksepf19oj5nut.apps.googleusercontent.com";
const SCHOOL_EMAIL_DOMAIN = "socialcircleschools.org";

const store = () => getStore({ name: "parsons-progress", consistency: "strong" });
const ok = (obj) => new Response(JSON.stringify(obj), { status: 200, headers: JSON_HEADERS });
// the report and the practice page can also run from a file on a computer (origin null), so every answer allows cross-origin calls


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

const num = (v, max) => { const n = Number(v); return Number.isFinite(n) && n >= 0 ? Math.min(n, max) : 0; };
const str = (v, max) => String(v == null ? "" : v).slice(0, max);
// the time the student solved it (sent by the page, so a solve made before signing in keeps its real time)
const solvedAtOf = (v) => { const t = Date.parse(String(v || "")); return Number.isFinite(t) ? new Date(Math.min(t, Date.now())).toISOString() : new Date().toISOString(); };
const itemKey = (lesson, problem) => lesson + "|" + problem;

async function loadRecord(email) {
  try { return (await store().get("s:" + email, { type: "json" })) || null; } catch (e) { return null; }
}

// Keeps the first solve of each problem; a later solve of the same problem does not change the record.
async function save(body, user) {
  const lesson = str(body.lesson, 12), problem = Math.floor(num(body.problem, 999));
  if (!lesson || !/^\d+\.\d+$/.test(lesson)) return { error: "Unknown lesson" };
  const key = itemKey(lesson, problem);
  const rec = (await loadRecord(user.email)) || { email: user.email, name: user.name, items: {} };
  rec.name = user.name;
  if (!rec.items[key]) {
    rec.items[key] = {
      lesson, lessonNum: str(body.lessonNum, 12), lessonTitle: str(body.lessonTitle, 120),
      problem, title: str(body.title, 160),
      solvedAt: solvedAtOf(body.solvedAt),
      startedAt: body.startedAt ? solvedAtOf(body.startedAt) : null,
      seconds: Math.round(num(body.seconds, 60 * 60 * 24)),
      tries: Math.max(1, Math.round(num(body.tries, 999))),
      points: Math.round(num(body.points, 100)),
    };
    await store().setJSON("s:" + user.email, rec);
    return { ok: true, saved: true };
  }
  return { ok: true, saved: false, solvedAt: rec.items[key].solvedAt };
}

async function mine(user) {
  const rec = await loadRecord(user.email);
  return { ok: true, items: rec ? Object.values(rec.items) : [] };
}

async function report() {
  const out = [];
  const res = await store().list({ prefix: "s:" });
  for (const b of res.blobs || []) {
    try {
      const rec = await store().get(b.key, { type: "json" });
      if (rec) out.push({ email: rec.email, name: rec.name, items: Object.values(rec.items || {}) });
    } catch (e) { /* skip a record that cannot be read */ }
  }
  out.sort((a, b) => String(a.name || a.email).localeCompare(String(b.name || b.email)));
  return { ok: true, students: out };
}

export default async (req) => {
  try {
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: JSON_HEADERS });
    if (req.method === "GET") return ok({ ok: true, service: "parsons-progress" });
    if (req.method !== "POST") return ok({ error: "Unsupported method" });
    let body;
    try { body = await req.json(); } catch (e) { return ok({ error: "Malformed request" }); }

    if (body.action === "report") {
      if (!(body && body.pin === (process.env.ADMIN_PIN || "1234"))) return ok({ error: "Invalid PIN" });
      return ok(await report());
    }

    const user = await verifyGoogleToken(body.credential);
    if (!user) return ok({ error: "Please sign in with your school Google account.", needLogin: true });
    if (body.action === "save") return ok(await save(body, user));
    if (body.action === "mine") return ok(await mine(user));
    return ok({ error: "Unknown action" });
  } catch (err) {
    return new Response(JSON.stringify({ error: "Server error: " + err.message }), { status: 500, headers: JSON_HEADERS });
  }
};
