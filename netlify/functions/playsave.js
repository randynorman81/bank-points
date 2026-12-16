import { getStore } from "@netlify/blobs";

// Cloud save states for the Play page (play/index.html).
//   A student signs in with their school Google account (same sign-in as the Daily Hunt).
//   POST { action: "get", credential, game }             -> { ok, data, savedAt }   (data is null when nothing is saved)
//   POST { action: "put", credential, game, data }       -> { ok, savedAt }
// Each student has one save per game. Keys in the "play-saves" store: "save:EMAIL:GAME".

const JSON_HEADERS = { "Content-Type": "application/json" };
const GOOGLE_CLIENT_ID = "735895076358-adequmqdfpmis3vnvvfksepf19oj5nut.apps.googleusercontent.com";
const SCHOOL_EMAIL_DOMAIN = "socialcircleschools.org";
const MAX_SAVE_CHARS = 900000;
const TEACHER_EMAILS = ["randy.norman@socialcircleschools.org"];   // same teacher list as the Daily Hunt (netlify/functions/hunt.js)

const store = () => getStore({ name: "play-saves", consistency: "strong" });

async function verifyGoogleToken(credential) {
  if (!credential) return null;
  const res = await fetch("https://oauth2.googleapis.com/tokeninfo?id_token=" + encodeURIComponent(credential));
  if (!res.ok) return null;
  const p = await res.json();
  if (p.aud !== GOOGLE_CLIENT_ID) return null;
  if (p.email_verified !== "true" && p.email_verified !== true) return null;
  if ((p.hd || "").toLowerCase() !== SCHOOL_EMAIL_DOMAIN) return null;
  return { email: (p.email || "").toLowerCase() };
}

const cleanGame = (s) => String(s || "").replace(/[^A-Za-z0-9._-]/g, "").slice(0, 120);

export default async (req) => {
  const reply = (obj, status) => new Response(JSON.stringify(obj), { status: status || 200, headers: JSON_HEADERS });
  try {
    if (req.method === "GET") {
      /* public: the renamed titles of site games, for the Play page (GET /api/playsave?titles=1) */
      if (new URL(req.url).searchParams.get("titles")) {
        const listed = await store().list({ prefix: "title:" });
        const titles = {};
        for (const b of listed.blobs.slice(0, 500)) {
          const rec = await store().get(b.key, { type: "json" });
          if (rec && rec.title) titles[b.key.slice("title:".length)] = rec.title;
        }
        return reply({ ok: true, titles: titles });
      }
      return reply({ ok: true, service: "playsave" });
    }
    if (req.method !== "POST") return reply({ ok: false, error: "Use POST." }, 405);
    const body = await req.json().catch(() => ({}));
    const user = await verifyGoogleToken(body.credential);
    if (!user) return reply({ ok: false, error: "Sign in with your school Google account first." }, 401);
    if (body.action === "list") {
      if (TEACHER_EMAILS.indexOf(user.email) < 0) return reply({ ok: false, error: "Only the teacher can see student saves." }, 403);
      const listed = await store().list({ prefix: "save:" });
      const rows = [];
      for (const b of listed.blobs.slice(0, 1000)) {
        const rec = await store().get(b.key, { type: "json" });
        const parts = b.key.split(":");
        rows.push({ email: parts[1] || "", game: parts.slice(2).join(":"), savedAt: rec ? rec.savedAt : null, size: rec && rec.data ? rec.data.length : 0 });
      }
      rows.sort((a, b) => (a.email + a.game).localeCompare(b.email + b.game));
      return reply({ ok: true, rows: rows });
    }
    /* the teacher's sign-in is checked here; students get "teacher": false */
    if (body.action === "whoami") return reply({ ok: true, teacher: TEACHER_EMAILS.indexOf(user.email) >= 0 });
    if (body.action === "settitle") {
      if (TEACHER_EMAILS.indexOf(user.email) < 0) return reply({ ok: false, error: "Only the teacher can rename games." }, 403);
      const file = String(body.file || "").replace(/[\/:\\]/g, "").slice(0, 200);
      const title = String(body.title || "").replace(/\s+/g, " ").trim().slice(0, 60);
      if (!file || !/\.nes$/i.test(file)) return reply({ ok: false, error: "No game was given." }, 400);
      if (!title) return reply({ ok: false, error: "Type a title." }, 400);
      await store().setJSON("title:" + file, { title: title, savedAt: new Date().toISOString() });
      return reply({ ok: true, file: file, title: title });
    }

    const game = cleanGame(body.game);
    if (!game) return reply({ ok: false, error: "No game was given." }, 400);
    const key = "save:" + user.email + ":" + game;

    if (body.action === "get") {
      const rec = await store().get(key, { type: "json" });
      return reply({ ok: true, data: rec ? rec.data : null, savedAt: rec ? rec.savedAt : null });
    }
    if (body.action === "put") {
      const text = typeof body.data === "string" ? body.data : JSON.stringify(body.data || null);
      if (!text || text === "null") return reply({ ok: false, error: "Nothing to save." }, 400);
      if (text.length > MAX_SAVE_CHARS) return reply({ ok: false, error: "This save is too large to store." }, 413);
      const savedAt = new Date().toISOString();
      await store().setJSON(key, { data: text, savedAt: savedAt });
      return reply({ ok: true, savedAt: savedAt });
    }
    return reply({ ok: false, error: "Unknown action." }, 400);
  } catch (e) {
    return reply({ ok: false, error: "The server could not finish that. Try again." }, 500);
  }
};
