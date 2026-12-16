import { getStore } from "@netlify/blobs";

// Weekly newsletter details the teacher types in (news/weekly-admin.html): concepts with bullets,
// assignments, extra credit, bank point chances, links, real-world uses and AI impact.
// Keyed by "<class id>|<YYYY-MM-DD>". GET is public (the newsletter is for parents); POST needs the admin PIN.

const JSON_HEADERS = { "Content-Type": "application/json" };
const CLASSES = ["ist", "apcsp", "ec"];

function store() {
  return getStore({ name: "newsdata", consistency: "strong" });
}

async function updateWeeks(updater) {
  for (let attempt = 0; attempt < 8; attempt++) {
    const existing = await store().getWithMetadata("weeks", { type: "json" });
    const current = existing && existing.data && typeof existing.data === "object" ? existing.data : {};
    const updated = updater(Object.assign({}, current));
    const writeOpts = existing ? { onlyIfMatch: existing.etag } : { onlyIfNew: true };
    const result = await store().setJSON("weeks", updated, writeOpts);
    if (result.modified) return updated;
  }
  throw new Error("Too much contention saving the newsletter details -- try again");
}

async function readWeeks() {
  const val = await store().get("weeks", { type: "json" });
  return val && typeof val === "object" ? val : {};
}

function text(v, max) {
  return String(v == null ? "" : v).trim().slice(0, max);
}

function cleanWeek(raw) {
  const concepts = (Array.isArray(raw.concepts) ? raw.concepts : []).slice(0, 12).map((c) => ({
    name: text(c && c.name, 200),
    bullets: (Array.isArray(c && c.bullets) ? c.bullets : []).slice(0, 6).map((b) => text(b, 300)).filter(Boolean)
  })).filter((c) => c.name);
  const assignments = (Array.isArray(raw.assignments) ? raw.assignments : []).slice(0, 20).map((a) => ({
    name: text(a && a.name, 200),
    points: text(a && a.points, 40),
    due: text(a && a.due, 60)
  })).filter((a) => a.name);
  const links = (Array.isArray(raw.links) ? raw.links : []).slice(0, 10).map((l) => ({
    label: text(l && l.label, 120),
    url: /^https?:\/\//i.test(text(l && l.url, 500)) ? text(l.url, 500) : ""
  })).filter((l) => l.label && l.url);
  const list = (v) => (Array.isArray(v) ? v : []).slice(0, 20).map((x) => text(x, 300)).filter(Boolean);
  return {
    concepts,
    assignments,
    extraCredit: list(raw.extraCredit),
    bankPoints: list(raw.bankPoints),
    links,
    realWorld: text(raw.realWorld, 1500),
    aiImpact: text(raw.aiImpact, 1500),
    updatedAt: new Date().toISOString()
  };
}

export default async (req) => {
  function ok(obj) {
    return new Response(JSON.stringify(obj), { status: 200, headers: JSON_HEADERS });
  }

  try {
    if (req.method === "GET") {
      return ok({ weeks: await readWeeks() });
    }

    if (req.method === "POST") {
      let body;
      try {
        body = await req.json();
      } catch (err) {
        return ok({ error: "Malformed request" });
      }

      const adminPin = process.env.ADMIN_PIN || "1234";
      if (body.pin !== adminPin) {
        return ok({ error: "Invalid PIN" });
      }

      switch (body.action) {
        case "verifyPin":
          return ok({ ok: true });

        case "save": {
          const key = text(body.key, 80);
          const m = /^(ist|apcsp|ec)\|(\d{4}-\d{2}-\d{2})$/.exec(key);
          if (!m || !CLASSES.includes(m[1])) return ok({ error: "Unknown week" });
          const data = cleanWeek(body.data || {});
          const weeks = await updateWeeks((all) => {
            all[key] = data;
            return all;
          });
          return ok({ ok: true, week: weeks[key] });
        }

        default:
          return ok({ error: "Unknown action" });
      }
    }

    return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405, headers: JSON_HEADERS });
  } catch (err) {
    return new Response(JSON.stringify({ error: "Server error" }), { status: 500, headers: JSON_HEADERS });
  }
};
