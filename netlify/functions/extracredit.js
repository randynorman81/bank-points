import { getStore } from "@netlify/blobs";

// Extra credit list. The teacher stores every extra credit item here (extra-credit-admin.html),
// and checks "Show to students" on the ones that should appear on extra-credit.html.
// GET returns only the items that are shown; POST (PIN required) manages the stored list.

const JSON_HEADERS = { "Content-Type": "application/json" };
const CLASSES = ["all", "ist", "apcsp", "ec"];

function store() {
  return getStore({ name: "extracredit", consistency: "strong" });
}

// Read-modify-write that retries on a concurrent change, so two saves never wipe each other out.
async function updateItems(updater) {
  for (let attempt = 0; attempt < 8; attempt++) {
    const existing = await store().getWithMetadata("items", { type: "json" });
    const current = existing && Array.isArray(existing.data) ? existing.data : [];
    const updated = updater(current.slice());
    const writeOpts = existing ? { onlyIfMatch: existing.etag } : { onlyIfNew: true };
    const result = await store().setJSON("items", updated, writeOpts);
    if (result.modified) return updated;
  }
  throw new Error('Too much contention writing the extra credit list -- try again');
}

async function readItems() {
  const val = await store().get("items", { type: "json" });
  return Array.isArray(val) ? val : [];
}

function newId() {
  return "ec-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8);
}

function text(v, max) {
  return String(v == null ? "" : v).trim().slice(0, max);
}

// Keeps only the fields the page uses, and only safe values (a web link must start with http or https).
function cleanItem(raw) {
  const link = text(raw.link, 500);
  return {
    cls: CLASSES.includes(raw.cls) ? raw.cls : "all",
    title: text(raw.title, 200),
    due: /^\d{4}-\d{2}-\d{2}$/.test(raw.due || "") ? raw.due : "",
    where: text(raw.where, 300),
    link: /^https?:\/\//i.test(link) ? link : "",
    notes: text(raw.notes, 600)
  };
}

function sortItems(list) {
  const order = { all: 0, ist: 1, apcsp: 2, ec: 3 };
  return list.slice().sort((a, b) => (order[a.cls] - order[b.cls]) || (a.due || "9999").localeCompare(b.due || "9999") || a.title.localeCompare(b.title));
}

export default async (req) => {
  function ok(obj) {
    return new Response(JSON.stringify(obj), { status: 200, headers: JSON_HEADERS });
  }

  try {
    if (req.method === "GET") {
      // Students: only the items the teacher has pushed. Nothing else is returned.
      const shown = (await readItems()).filter((x) => x.live === true).map(({ live, createdAt, updatedAt, ...rest }) => rest);
      return ok({ items: sortItems(shown) });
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

      const now = new Date().toISOString();

      switch (body.action) {
        case "verifyPin":
          return ok({ ok: true });

        case "list":
          return ok({ items: sortItems(await readItems()) });

        case "save": {
          const data = cleanItem(body.item || {});
          if (!data.title) return ok({ error: "Give the extra credit a title." });
          const items = await updateItems((list) => {
            const idx = body.item && body.item.id ? list.findIndex((x) => x.id === body.item.id) : -1;
            if (idx >= 0) {
              list[idx] = Object.assign({}, list[idx], data, { updatedAt: now });
            } else {
              list.push(Object.assign({ id: newId(), live: false, createdAt: now, updatedAt: now }, data));
            }
            return list;
          });
          return ok({ ok: true, items: sortItems(items) });
        }

        case "setLive": {
          const items = await updateItems((list) => {
            const idx = list.findIndex((x) => x.id === body.id);
            if (idx >= 0) list[idx] = Object.assign({}, list[idx], { live: body.live === true, updatedAt: now });
            return list;
          });
          return ok({ ok: true, items: sortItems(items) });
        }

        case "remove": {
          const items = await updateItems((list) => list.filter((x) => x.id !== body.id));
          return ok({ ok: true, items: sortItems(items) });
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
