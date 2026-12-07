import { getStore } from "@netlify/blobs";
import { TEACHER_EMAILS } from "./tagstorm.js";

// VISIT COUNTER backend (assets/hunt.js sends one "hit" per browser session; tools/visitors/ shows the numbers).
// Privacy: no IP address, name, email or browser id is ever stored. Only counters are kept: how many visits, how many
// new browsers, and a count per country / state / city (Cloudflare tells the Worker roughly where a request came from).
// Key "stats" in the "visits" store:
//   { since, visits, visitors, byCountry:{US:12}, byRegion:{"US|Georgia":9}, byCity:{"US|Georgia|Social Circle":5}, byPath:{"/ist/":4}, days:{"2026-12-07":{visits,visitors}} }
//   visits = a browser opened the site (once per session);  visitors = a browser seen for the first time

const JSON_HEADERS = { "Content-Type": "application/json" };
const GOOGLE_CLIENT_ID = "735895076358-adequmqdfpmis3vnvvfksepf19oj5nut.apps.googleusercontent.com";
const BOT = /bot|crawl|spider|slurp|preview|headless|lighthouse|curl|wget|python-requests|monitor|uptime|facebookexternalhit|bingpreview/i;
const HIDDEN = ["CN"];   // countries that are neither counted nor shown
const FILTER_FROM = "2026-12-07";   // day the filter started: older hidden visits are taken out of this day and before
const MAX_CITIES = 400, MAX_PATHS = 200, KEEP_DAYS = 120;

const store = () => getStore({ name: "visits", consistency: "strong" });
const today = () => new Date().toLocaleDateString("en-CA", { timeZone: "America/New_York" });
const bump = (o, k, n) => { o[k] = (o[k] || 0) + (n || 1); };
const clean = (s, n) => String(s || "").replace(/[|\u0000-\u001f]/g, "").trim().slice(0, n || 60);
const blank = () => ({ since: new Date().toISOString(), visits: 0, visitors: 0, byCountry: {}, byRegion: {}, byCity: {}, byPath: {}, days: {} });

async function verifyOwner(credential) {
  if (!credential) return false;
  const res = await fetch("https://oauth2.googleapis.com/tokeninfo?id_token=" + encodeURIComponent(credential));
  if (!res.ok) return false;
  const p = await res.json();
  return p.aud === GOOGLE_CLIENT_ID && (p.email_verified === "true" || p.email_verified === true) && TEACHER_EMAILS.indexOf(String(p.email || "").toLowerCase()) > -1;
}
function prune(map, max) {
  const keys = Object.keys(map);
  if (keys.length <= max) return;
  keys.sort((a, b) => map[a] - map[b]).slice(0, keys.length - max).forEach((k) => delete map[k]);
}

async function hit(req, body) {
  if (BOT.test(req.headers.get("user-agent") || "")) return { ok: true, skipped: "bot" };
  const cf = req.cf || {};
  const country = clean(cf.country, 2).toUpperCase() || "??", region = clean(cf.region, 60), city = clean(cf.city, 60);
  if (HIDDEN.includes(country)) return { ok: true, skipped: "country" };
  const path = clean(String(body.path || "/").split("?")[0], 120) || "/", date = today();
  for (let i = 0; i < 8; i++) {
    const cur = await store().getWithMetadata("stats", { type: "json" });
    const s = cur ? cur.data : blank();
    s.visits++; if (body.newVisitor) s.visitors++;
    bump(s.byCountry, country);
    if (region) bump(s.byRegion, country + "|" + region);
    if (city) bump(s.byCity, country + "|" + region + "|" + city);
    bump(s.byPath, path);
    const d = s.days[date] || (s.days[date] = { visits: 0, visitors: 0 });
    d.visits++; if (body.newDay) d.visitors++;
    prune(s.byCity, MAX_CITIES); prune(s.byPath, MAX_PATHS);
    const dayKeys = Object.keys(s.days).sort(); while (dayKeys.length > KEEP_DAYS) delete s.days[dayKeys.shift()];
    const r = await store().setJSON("stats", s, cur ? { onlyIfMatch: cur.etag } : { onlyIfNew: true });
    if (r.modified) return { ok: true };
  }
  return { ok: false };
}

async function summary(detail) {
  const s = (await store().get("stats", { type: "json" })) || blank(), date = today();
  const shown = (k) => !HIDDEN.includes(k.split("|")[0]);
  const hidden = HIDDEN.reduce((a, c) => a + (s.byCountry[c] || 0), 0);   // counted before the filter existed
  const top = (m, n) => Object.keys(m).filter(shown).map((k) => [k, m[k]]).sort((a, b) => b[1] - a[1]).slice(0, n);
  let rest = hidden;
  Object.keys(s.days).sort().reverse().filter((d) => d <= FILTER_FROM).forEach((d) => {
    const day = s.days[d], cut = Math.min(rest, day.visits); rest -= cut;
    s.days[d] = { visits: day.visits - cut, visitors: Math.max(0, day.visitors - cut) };
  });
  const days = Object.keys(s.days).sort().slice(-30).map((d) => ({ date: d, visits: s.days[d].visits, visitors: s.days[d].visitors }));
  const out = { ok: true, since: s.since, visits: s.visits - hidden, visitors: Math.max(0, s.visitors - hidden), today: s.days[date] || { visits: 0, visitors: 0 }, countries: top(s.byCountry, 60), regions: top(s.byRegion, 80), days };
  if (detail) { out.cities = top(s.byCity, 150); out.paths = Object.keys(s.byPath).map((k) => [k, s.byPath[k]]).sort((a, b) => b[1] - a[1]).slice(0, 40); }
  return out;
}

export default async (req) => {
  const ok = (obj, extra) => new Response(JSON.stringify(obj), { status: 200, headers: Object.assign({}, JSON_HEADERS, extra || {}) });
  try {
    if (req.method === "GET") return ok(await summary(false), { "Cache-Control": "public, max-age=60" });
    if (req.method !== "POST") return ok({ error: "Unsupported method" });
    let body; try { body = await req.json(); } catch (e) { return ok({ error: "Malformed request" }); }
    if (body.action === "hit") return ok(await hit(req, body));
    if (body.action === "summary") return ok(await summary(false));
    if (body.action === "detail") { if (!(await verifyOwner(body.credential))) return ok({ error: "Sign in with the owner account to see cities and pages.", needLogin: true }); return ok(await summary(true)); }
    return ok({ error: "Unknown action" });
  } catch (err) {
    return new Response(JSON.stringify({ error: "Server error: " + err.message }), { status: 500, headers: JSON_HEADERS });
  }
};
