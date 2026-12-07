// Teacher-only data for data-powerpoint.html and data-powerpoint-report.html.
// This repo is public, so NOTHING private lives here: the links, test questions and results are
// stored in the database (store "datappt") and are only sent back after the PIN is checked.
import { getStore } from "@netlify/blobs";

const HEADERS = { "Content-Type": "application/json", "Cache-Control": "no-store" };
const reply = (obj, status) => new Response(JSON.stringify(obj), { status: status || 200, headers: HEADERS });
const MAX_FAILS = 10, WINDOW = 60 * 60 * 1000;

export default async (req) => {
  if (req.method !== "POST") return reply({ error: "Method not allowed" }, 405);
  let body;
  try { body = await req.json(); } catch (e) { return reply({ error: "Malformed request" }); }

  const store = getStore({ name: "datappt", consistency: "strong" });
  const failKey = "fail:" + (req.headers.get("cf-connecting-ip") || "unknown");
  let fails = await store.get(failKey, { type: "json" });
  if (fails && Date.now() - fails.since > WINDOW) fails = null;
  if (fails && fails.n >= MAX_FAILS) return reply({ error: "Too many wrong PINs. Try again in an hour." });

  const pin = process.env.ADMIN_PIN;
  if (!pin || !body || String(body.pin) !== pin) {
    await store.setJSON(failKey, { n: fails ? fails.n + 1 : 1, since: fails ? fails.since : Date.now() });
    return reply({ error: "Wrong PIN" });
  }
  if (fails) await store.delete(failKey);

  const meta = await store.get("meta", { type: "json" });
  if (!meta) return reply({ error: "No data has been loaded yet." });
  const tests = {};
  const list = await store.list({ prefix: "test:" });
  for (const b of list.blobs) tests[b.key.slice(5)] = await store.get(b.key, { type: "json" });
  return reply({ meta, tests });
};
