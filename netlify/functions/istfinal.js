import { getStore } from "@netlify/blobs";

// IST FINAL REVIEW GAMES backend (ist/final-games.html, dashboard ist/final-games-teacher.html).
//   - Students sign in once with their school Google account; the server then hands out its own 12 hour key,
//     so a long study session is not cut off when the Google sign-in expires.
//   - Only study activity is recorded: sign-ins, games played, active time, answers, card ratings and their own decks.
// Keys in the "ist-final" store:  p:EMAIL { email, name, period, keys, signins:[], secs, days:{}, sessions:[], cards:{}, decks:[] }

const JSON_HEADERS = { "Content-Type": "application/json" };
const GOOGLE_CLIENT_ID = "735895076358-adequmqdfpmis3vnvvfksepf19oj5nut.apps.googleusercontent.com";
const SCHOOL_EMAIL_DOMAIN = "socialcircleschools.org";
const TEACHER_EMAILS = ["randy.norman@socialcircleschools.org"];
const PERIODS = ["3A", "3B", "4A"];
const GAMES = ["flash", "memory", "speed", "quiz", "real"];
const KEY_HOURS = 12;
const store = () => getStore({ name: "ist-final", consistency: "strong" });
const enc = (s) => encodeURIComponent(s);
const now = () => new Date().toISOString();
const today = () => new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(new Date());
const isAdmin = (body) => body && body.pin === (process.env.ADMIN_PIN || "1234");
const cleanPeriod = (p) => { const s = String(p || "").toUpperCase().replace(/[^0-9A-Z]/g, "").slice(0, 4); return PERIODS.indexOf(s) > -1 ? s : ""; };
const text = (v, n) => String(v == null ? "" : v).slice(0, n);
const int = (v, max) => Math.max(0, Math.min(max, Math.round(Number(v) || 0)));
const cardId = (v) => (/^[a-z0-9.\-]{1,24}$/.test(String(v)) ? String(v) : "");

async function verifyGoogleToken(credential) {
  if (!credential) return null;
  const res = await fetch("https://oauth2.googleapis.com/tokeninfo?id_token=" + encodeURIComponent(credential));
  if (!res.ok) return null;
  const p = await res.json();
  if (p.aud !== GOOGLE_CLIENT_ID) return null;
  if (p.email_verified !== "true" && p.email_verified !== true) return null;
  if ((p.hd || "").toLowerCase() !== SCHOOL_EMAIL_DOMAIN) return null;
  return { email: (p.email || "").toLowerCase(), name: text(p.name, 80) };
}
async function roster() { try { return (await getStore({ name: "bank-points", consistency: "strong" }).get("students", { type: "json" })) || []; } catch (e) { return []; } }
async function rosterPeriod(email) {
  const rows = (await roster()).filter((s) => String(s.email || "").toLowerCase() === email);
  for (const r of rows) if (cleanPeriod(r.period)) return cleanPeriod(r.period);
  return "";
}

const blank = (email) => ({ email, name: "", period: "", keys: [], signins: [], signinCount: 0, secs: 0, days: {}, sessions: [], cards: {}, decks: [], created: now() });
async function update(email, fn) {
  for (let i = 0; i < 8; i++) {
    const r = await store().getWithMetadata("p:" + enc(email), { type: "json" });
    const doc = r ? r.data : blank(email);
    const out = fn(doc);
    if (out && out.stop) return { doc, out };
    doc.updated = now();
    const res = await store().setJSON("p:" + enc(email), doc, r ? { onlyIfMatch: r.etag } : { onlyIfNew: true });
    if (res && res.modified) return { doc, out };
  }
  throw new Error("Busy, please try again");
}
const publicState = (doc) => ({ ok: true, email: doc.email, name: doc.name, period: doc.period, periods: PERIODS, cards: doc.cards, decks: doc.decks });

async function login(body) {
  const user = await verifyGoogleToken(body.credential);
  if (!user) return { error: "Please sign in with your school Google account.", needLogin: true };
  const fromRoster = await rosterPeriod(user.email);
  const key = crypto.randomUUID();
  const { doc } = await update(user.email, (d) => {
    d.name = user.name || d.name;
    if (fromRoster) d.period = fromRoster;
    d.keys = (d.keys || []).filter((k) => k.until > Date.now()).slice(-4).concat({ key, until: Date.now() + KEY_HOURS * 3600e3 });
    d.signins = (d.signins || []).concat(now()).slice(-100);
    d.signinCount = (d.signinCount || 0) + 1;
  });
  return Object.assign(publicState(doc), { key, teacher: TEACHER_EMAILS.indexOf(user.email) > -1 });
}

// Every other student action carries email + key.
async function withKey(body, fn) {
  const email = String(body.email || "").toLowerCase();
  if (!email || !body.key) return { error: "Please sign in again.", needLogin: true };
  const { doc, out } = await update(email, (d) => {
    if (!(d.keys || []).some((k) => k.key === body.key && k.until > Date.now())) return { stop: true, denied: true };
    return fn(d);
  });
  if (out && out.denied) return { error: "Please sign in again.", needLogin: true };
  return out && out.reply ? out.reply(doc) : { ok: true };
}

const me = (body) => withKey(body, () => ({ stop: true, reply: publicState }));
const setPeriod = (body) => withKey(body, (d) => {
  const p = cleanPeriod(body.period);
  if (p && !d.period) d.period = p;
  return { reply: publicState };
});

// A batch of play: { session:{id,game,topic,score,done}, secs, events:[[cardId, 1|0]], batch }
const log = (body) => withKey(body, (d) => {
  const s = body.session || {};
  const id = text(s.id, 40), game = GAMES.indexOf(s.game) > -1 ? s.game : "";
  if (!id || !game) return { stop: true };
  let row = d.sessions.find((x) => x.id === id);
  if (!row) { row = { id, game, topic: text(s.topic, 60), at: now(), secs: 0, right: 0, wrong: 0, score: null, done: false, batch: 0 }; d.sessions = d.sessions.concat(row).slice(-400); }
  const batch = int(body.batch, 1e6);
  if ((row.seen || []).indexOf(batch) > -1) return { stop: true };   // a repeat of a batch already saved
  row.seen = (row.seen || []).concat(batch).slice(-30);
  const newest = batch > row.batch;   // batches can arrive out of order
  row.batch = Math.max(row.batch, batch); row.end = now();
  const secs = int(body.secs, 120);
  const day = d.days[today()] || (d.days[today()] = { secs: 0, right: 0, wrong: 0, rounds: 0 });
  if (batch === 1) day.rounds++;
  row.secs += secs; d.secs += secs; day.secs += secs;
  for (const ev of (Array.isArray(body.events) ? body.events : []).slice(0, 200)) {
    const c = cardId(ev && ev[0]); if (!c) continue;
    if (!d.cards[c] && Object.keys(d.cards).length >= 600) continue;
    const ok = ev[1] ? 1 : 0, rec = d.cards[c] || (d.cards[c] = { r: 0, w: 0, g: {} });
    rec[ok ? "r" : "w"]++; rec.g[game] = (rec.g[game] || 0) + 1; rec.last = ok; rec.at = now();
    row[ok ? "right" : "wrong"]++; day[ok ? "right" : "wrong"]++;
  }
  if (newest && typeof s.score === "number") row.score = int(s.score, 1e7);
  if (s.done) row.done = true;
  const keep = Object.keys(d.days).sort().slice(-200);
  d.days = Object.fromEntries(keep.map((k) => [k, d.days[k]]));
});

const saveDecks = (body) => withKey(body, (d) => {
  d.decks = (Array.isArray(body.decks) ? body.decks : []).slice(0, 20).map((k) => ({
    id: text(k.id, 40), name: text(k.name, 40) || "My deck",
    cards: (Array.isArray(k.cards) ? k.cards : []).map(cardId).filter(Boolean).slice(0, 400),
    own: (Array.isArray(k.own) ? k.own : []).slice(0, 60).map((p) => [text(p && p[0], 120), text(p && p[1], 240)]).filter((p) => p[0] && p[1])
  }));
  d.decksAt = now();
  return { reply: publicState };
});

async function adminAll() {
  const res = await store().list({ prefix: "p:" });
  const docs = (await Promise.all((res.blobs || []).map((b) => store().get(b.key, { type: "json" })))).filter(Boolean);
  const r = (await roster()).filter((s) => cleanPeriod(s.period)).map((s) => ({ name: s.name, email: String(s.email || "").toLowerCase(), period: cleanPeriod(s.period) }));
  const players = docs.map((d) => {
    const s = r.find((x) => x.email === d.email);
    const { keys, ...rest } = d;
    rest.sessions = rest.sessions.map(({ seen, ...x }) => x);   // sign-in keys never leave the server
    return Object.assign(rest, { name: s ? s.name : d.name, period: s ? s.period : d.period, teacher: TEACHER_EMAILS.indexOf(d.email) > -1 });
  });
  return { ok: true, players, roster: r, periods: PERIODS };
}

export default async (req) => {
  const ok = (obj) => new Response(JSON.stringify(obj), { status: 200, headers: JSON_HEADERS });
  try {
    if (req.method === "GET") return ok({ ok: true, service: "istfinal" });
    if (req.method !== "POST") return ok({ error: "Unsupported method" });
    let body; try { body = await req.json(); } catch (e) { return ok({ error: "Malformed request" }); }
    if (body.action === "adminAll") return ok(isAdmin(body) ? await adminAll() : { error: "Invalid PIN" });
    const run = { login, me, setPeriod, log, saveDecks }[body.action];
    return ok(run ? await run(body) : { error: "Unknown action" });
  } catch (err) { return new Response(JSON.stringify({ error: "Server error: " + err.message }), { status: 500, headers: JSON_HEADERS }); }
};
