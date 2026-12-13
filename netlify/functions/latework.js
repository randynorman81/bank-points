import { getStore } from "@netlify/blobs";

const JSON_HEADERS = { "Content-Type": "application/json" };
const VALID_COURSES = ["ist", "apcsp", "ec"];

function store() {
  // Strong consistency: a student should see their own entry the moment
  // they add it, not after Blobs' default eventual-consistency window.
  return getStore({ name: "latework", consistency: "strong" });
}

async function readJSON(key, fallback) {
  const val = await store().get(key, { type: "json" });
  return val || fallback;
}

// Safely applies a read-modify-write to a blob under concurrent calls --
// without this, two overlapping writes race and the one that finishes last
// silently wipes out the other's change.
async function updateJSON(key, fallback, updater) {
  for (let attempt = 0; attempt < 8; attempt++) {
    const existing = await store().getWithMetadata(key, { type: "json" });
    const current = existing ? existing.data : fallback;
    const updated = updater(current == null ? fallback : current);
    const writeOpts = existing ? { onlyIfMatch: existing.etag } : { onlyIfNew: true };
    const result = await store().setJSON(key, updated, writeOpts);
    if (result.modified) return updated;
  }
  throw new Error(`Too much contention writing "${key}" -- try again`);
}

const GOOGLE_CLIENT_ID = "735895076358-adequmqdfpmis3vnvvfksepf19oj5nut.apps.googleusercontent.com";
const SCHOOL_EMAIL_DOMAIN = "socialcircleschools.org";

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

// Name and period come from the class roster (the bank's student list) so students cannot type someone else's.
async function rosterFor(email) {
  try {
    const students = (await getStore({ name: "bank-points", consistency: "strong" }).get("students", { type: "json" })) || [];
    return students.filter((s) => (s.email || "").toLowerCase() === email).map((s) => ({ name: s.name, period: s.period }));
  } catch (e) { return []; }
}

function newId() {
  return "id-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
}

// ---- public (student) actions ----

async function listEntries(course) {
  const all = await readJSON("entries", []);
  const forCourse = course ? all.filter((e) => e.course === course) : all;
  return { entries: forCourse };
}

async function myEntries(user) {
  const all = await readJSON("entries", []);
  const roster = await rosterFor(user.email);
  return { ok: true, name: (roster[0] && roster[0].name) || user.name, period: roster[0] ? roster[0].period : "", periods: roster.map((r) => r.period), entries: all.filter((e) => e.studentEmail === user.email) };
}

async function addEntry(body, user) {
  const course = (body.course || "").trim();
  const roster = await rosterFor(user.email);
  const studentName = ((roster[0] && roster[0].name) || user.name || "").trim();
  const period = ((roster.find((r) => r.period === body.period) || roster[0] || {}).period || String(body.period || "")).trim().slice(0, 20);
  const studentEmail = user.email;
  const assignmentTitle = String(body.assignmentTitle || "").trim().slice(0, 120);
  const dueDate = /^\d{4}-\d{2}-\d{2}$/.test(body.dueDate || "") ? body.dueDate : "";
  const dupe = (await readJSON("entries", [])).some((e) => e.studentEmail === studentEmail && e.course === course && !e.graded && e.assignmentTitle.toLowerCase() === assignmentTitle.toLowerCase());
  if (dupe) return { error: "That assignment is already on your list for this class." };

  if (!VALID_COURSES.includes(course)) return { error: "Invalid class" };
  if (!studentName) return { error: "Name is required" };
  if (!period) return { error: "Period is required" };
  if (!assignmentTitle) return { error: "Assignment name is required" };

  const entry = {
    id: newId(), course, studentName, period, studentEmail, assignmentTitle,
    dueDate, submittedAt: new Date().toISOString(), graded: false, gradedAt: null
  };
  await updateJSON("entries", [], (list) => {
    list.push(entry);
    return list;
  });
  return { ok: true, id: entry.id };
}

// A student can only remove their own not-yet-graded entry -- the email
// they currently have typed has to match what's stored on the entry. This
// isn't real authentication, just enough to stop an easy typo/accident from
// wiping out a classmate's row; nothing here is sensitive or grade-bearing
// on its own, the teacher still checks Classroom before grading anything.
async function deleteOwnEntry(body, user) {
  const studentEmail = user.email;
  let result = "not_found";
  await updateJSON("entries", [], (list) => {
    const entry = list.find((e) => e.id === body.id);
    if (!entry) { result = "not_found"; return list; }
    if (entry.graded) { result = "already_graded"; return list; }
    if (entry.studentEmail !== studentEmail) { result = "email_mismatch"; return list; }
    result = "ok";
    return list.filter((e) => e.id !== body.id);
  });
  if (result === "not_found") return { error: "Entry not found" };
  if (result === "already_graded") return { error: "This has already been graded and can't be removed" };
  if (result === "email_mismatch") return { error: "That email doesn't match this entry" };
  return { ok: true };
}

// ---- admin (PIN-gated) actions ----

async function markGraded(body) {
  const ids = Array.isArray(body.ids) ? body.ids : [];
  if (ids.length === 0) return { error: "No entries selected" };
  const idSet = new Set(ids);
  const now = new Date().toISOString();
  await updateJSON("entries", [], (list) => {
    list.forEach((e) => {
      if (idSet.has(e.id)) { e.graded = true; e.gradedAt = now; }
    });
    return list;
  });
  return { ok: true };
}

async function unmarkGraded(body) {
  const ids = Array.isArray(body.ids) ? body.ids : [];
  if (ids.length === 0) return { error: "No entries selected" };
  const idSet = new Set(ids);
  await updateJSON("entries", [], (list) => {
    list.forEach((e) => {
      if (idSet.has(e.id)) { e.graded = false; e.gradedAt = null; }
    });
    return list;
  });
  return { ok: true };
}

async function deleteEntryAdmin(body) {
  let found = false;
  await updateJSON("entries", [], (list) => {
    const remaining = list.filter((e) => e.id !== body.id);
    if (remaining.length !== list.length) found = true;
    return remaining;
  });
  if (!found) return { error: "Entry not found" };
  return { ok: true };
}

export default async (req) => {
  function ok(obj) {
    return new Response(JSON.stringify(obj), { status: 200, headers: JSON_HEADERS });
  }

  try {
    if (req.method === "GET") {
      const url = new URL(req.url);
      const action = url.searchParams.get("action") || "list";
      return ok({ error: "Unknown action" });
    }

    if (req.method === "POST") {
      let body;
      try {
        body = await req.json();
      } catch (err) {
        return ok({ error: "Malformed request" });
      }

      const action = body.action;

      // Public, student-facing actions -- no PIN needed.
      // Student actions need a verified school Google sign-in.
      if (action === "mine" || action === "addEntry" || action === "deleteOwnEntry") {
        const user = await verifyGoogleToken(body.credential);
        if (!user) return ok({ error: "Please sign in with your school Google account.", needLogin: true });
        if (action === "mine") return ok(await myEntries(user));
        if (action === "addEntry") return ok(await addEntry(body, user));
        return ok(await deleteOwnEntry(body, user));
      }

      // Everything past here is teacher-only.
      const adminPin = process.env.ADMIN_PIN || "1234";
      if (body.pin !== adminPin) {
        return ok({ error: "Invalid PIN" });
      }

      switch (action) {
        case "list":
          return ok(await listEntries(body.course || ""));
        case "verifyPin":
          return ok({ ok: true });
        case "markGraded":
          return ok(await markGraded(body));
        case "unmarkGraded":
          return ok(await unmarkGraded(body));
        case "deleteEntryAdmin":
          return ok(await deleteEntryAdmin(body));
        default:
          return ok({ error: "Unknown action" });
      }
    }

    return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405, headers: JSON_HEADERS });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: "Server error" }), { status: 500, headers: JSON_HEADERS });
  }
};
