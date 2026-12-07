import { getStore } from "@netlify/blobs";
import "../../tools/tag-storm/packs.js";
import "../../tools/tag-storm/examples.js";

// TAG STORM backend (tools/tag-storm/). An HTML & CSS arcade game for the IST classes.
//   - Students sign in with their school Google account (same setup as Packet Quest and the Python editor).
//   - Every finished run (win or lose) is recorded under the student: score, level reached, time, accuracy, difficulty.
//   - The teacher page (tools/tag-storm/teacher.html; teacher Google account or ADMIN_PIN) tracks each class (3A, 3B, 4A)
//     and sets the game options, for all classes or for one class.
// Keys in the "tag-storm" store:
//   config    { all: settings, classes: { "3A": settings, ... }, topics: [the teacher's saved topics], updated }   (a class without its own entry uses "all")
//   p:EMAIL   { email, name, period, runs: [ ...last 60 runs... ], live: the run in progress (level, score, per-level server timestamps), created, updated }

const JSON_HEADERS = { "Content-Type": "application/json" };
const GOOGLE_CLIENT_ID = "735895076358-adequmqdfpmis3vnvvfksepf19oj5nut.apps.googleusercontent.com";
const SCHOOL_EMAIL_DOMAIN = "socialcircleschools.org";
const PERIODS = ["3A", "3B", "4A"];   /* the IST classes (same as IST_PERIODS in code.js) */
const DIFFS = ["freshman", "deans", "insane"];
export const TEACHER_EMAILS = ["randy.norman@socialcircleschools.org"];
const isTeacher = (user) => !!user && TEACHER_EMAILS.indexOf(user.email) > -1;

const store = () => getStore({ name: "tag-storm", consistency: "strong" });
const enc = (s) => encodeURIComponent(s);
const now = () => new Date().toISOString();
const isAdmin = (body) => body && body.pin === (process.env.ADMIN_PIN || "1234");
const cleanPeriod = (p) => { const s = String(p || "").toUpperCase().replace(/[^0-9A-Z]/g, "").slice(0, 4); return PERIODS.indexOf(s) > -1 ? s : ""; };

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

async function roster() {
  try { return (await getStore({ name: "bank-points", consistency: "strong" }).get("students", { type: "json" })) || []; } catch (e) { return []; }
}
async function rosterEntry(email) { return (await roster()).find((s) => String(s.email || "").toLowerCase() === email) || null; }

function blankPlayer(user) { return { email: user.email, name: user.name, period: "", runs: [], created: now(), updated: now() }; }
async function readPlayer(user) {
  const r = await store().getWithMetadata("p:" + enc(user.email), { type: "json" });
  return r ? { doc: r.data, etag: r.etag } : { doc: blankPlayer(user), etag: null };
}
async function updatePlayer(user, fn) {
  for (let i = 0; i < 5; i++) {
    const { doc, etag } = await readPlayer(user);
    const out = fn(doc);
    doc.name = user.name || doc.name; doc.updated = now();
    const res = etag ? await store().setJSON("p:" + enc(user.email), doc, { onlyIfMatch: etag }) : await store().setJSON("p:" + enc(user.email), doc, { onlyIfNew: true });
    if (res && res.modified) return { doc, out };
  }
  throw new Error("Busy, please try again");
}
async function periodFor(user, doc) {
  const r = await rosterEntry(user.email);
  const rp = r ? cleanPeriod(r.period) : "";
  return { period: rp || cleanPeriod(doc.period), fromRoster: !!rp };
}

/* ---------------- game settings ---------------- */
const T = () => globalThis.TAGSTORM;
async function readConfig() {
  const c = (await store().get("config", { type: "json" })) || {};
  return { all: Object.assign(T().defaults(), c.all || {}), classes: c.classes || {}, topics: c.topics || [], own: c.own || [], updated: c.updated || "" };
}
/* the saved topics a settings entry has turned on, with their snippets */
const withTopics = (cfg, all) => Object.assign({}, cfg, {
  topicData: (cfg.topics || []).map((id) => all.topics.find((t) => t.id === id)).filter(Boolean),
  ownData: all.own.filter((e) => (cfg.picked || []).indexOf(e.code) > -1)
});
async function configFor(period) {
  const c = await readConfig();
  return withTopics(period && c.classes[period] ? Object.assign(T().defaults(), c.classes[period]) : c.all, c);
}
/* keep only known settings, with sensible limits */
function cleanConfig(x, own) {
  const d = T().defaults(); x = x && typeof x === "object" ? x : {};
  const str = (v, n) => String(v == null ? "" : v).replace(/[\u0000-\u001f]/g, " ").trim().slice(0, n);
  const list = (v, n) => (Array.isArray(v) ? v : []).slice(0, n);
  const num = (v, lo, hi, def) => (Number.isFinite(Number(v)) ? Math.max(lo, Math.min(hi, Number(v))) : def);
  const modes = x.modes || {};
  return {
    open: x.open !== false,
    title: str(x.title, 40) || d.title,
    message: str(x.message, 200),
    packs: list(x.packs, 20).filter((k) => T().PACKS[k]),
    off: list(x.off, 300).map((v) => str(v, 120)).filter(Boolean),
    offTags: list(x.offTags, 100).map((v) => str(v, 30).toLowerCase()).filter((v) => /^[a-z][a-z0-9-]*$/.test(v)),
    useTags: list(x.useTags, 300).map((v) => str(v, 30).toLowerCase()).filter((v) => /^[a-z][a-z0-9-]*$/.test(v)),
    useAttrs: list(x.useAttrs, 100).map((v) => str(v, 30).toLowerCase()).filter((v) => /^[a-z][a-z0-9-]*$/.test(v)),
    useProps: list(x.useProps, 200).map((v) => str(v, 40).toLowerCase()).filter((v) => /^[a-z][a-z0-9-]*$/.test(v)),
    useValues: list(x.useValues, 300).map((v) => str(v, 40).toLowerCase()).filter((v) => v && !/[<>"]/.test(v)),
    offAttrs: list(x.offAttrs, 100).map((v) => str(v, 30).toLowerCase()).filter((v) => /^[a-z][a-z0-9-]*$/.test(v)),
    offProps: list(x.offProps, 100).map((v) => str(v, 40).toLowerCase()).filter((v) => /^[a-z][a-z0-9-]*$/.test(v)),
    offValues: list(x.offValues, 100).map((v) => str(v, 40).toLowerCase()).filter((v) => v && !/[<>"]/.test(v)),
    customValid: list(x.customValid, 80).map((v) => ({ code: str(v && v.code, 60), cat: str(v && v.cat, 30) || "Custom" })).filter((v) => v.code),
    customBroken: list(x.customBroken, 80).map((v) => ({ code: str(v && v.code, 60), reason: str(v && v.reason, 160) || "Syntax error in this snippet." })).filter((v) => v.code),
    customOnly: x.customOnly === true,
    picked: list(x.picked, 3000).map((v) => String(v)).filter((v) => T().example(v) || (own || []).some((e) => e.code === v)),
    topics: list(x.topics, 60).map((v) => str(v, 20)).filter((v) => /^[a-z0-9]+$/.test(v)),
    modes: { VALID: modes.VALID !== false, CATEGORY: modes.CATEGORY !== false, BUILD: modes.BUILD !== false, BOSS: modes.BOSS !== false },
    theme: T().THEMES[x.theme] ? x.theme : d.theme,
    speedMult: Math.round(num(x.speedMult, 0.6, 1.5, 1) * 10) / 10,
    diffLock: DIFFS.indexOf(x.diffLock) > -1 ? x.diffLock : "unlock",
    ecEnabled: x.ecEnabled !== false,
    ecFreshmanMax: Math.round(num(x.ecFreshmanMax, 1, 100, 5)),
    ecDeansMax: Math.round(num(x.ecDeansMax, 1, 100, 10)),
    ecInsaneMax: Math.round(num(x.ecInsaneMax, 1, 100, 15))
  };
}
const ecMax = (cfg, diff) => (!cfg.ecEnabled ? 0 : diff === "freshman" ? cfg.ecFreshmanMax : diff === "deans" ? cfg.ecDeansMax : cfg.ecInsaneMax);

/* ---------------- student actions ---------------- */
async function me(user) {
  const { doc } = await readPlayer(user);
  const { period, fromRoster } = await periodFor(user, doc);
  return { ok: true, name: user.name, email: user.email, period, fromRoster, periods: PERIODS, runs: (doc.runs || []).length, teacher: isTeacher(user), config: await configFor(period) };
}
async function setPeriod(body, user) {
  const p = cleanPeriod(body.period);
  if (!p) return { error: "Pick your class." };
  const r = await rosterEntry(user.email);
  if (r && cleanPeriod(r.period)) return { ok: true, period: cleanPeriod(r.period), config: await configFor(cleanPeriod(r.period)) };   /* the roster wins */
  await updatePlayer(user, (d) => { d.period = p; });
  return { ok: true, period: p, config: await configFor(p) };
}
/* A run is timed by the SERVER: "start" opens it, "level" logs each cleared level, "run" finishes it.
   A win only counts (verified, EC points) if all of levels 1-9 were logged in order with realistic gaps,
   the server clock shows enough real time passed, and the claimed time is not faster than the server saw. */
const MIN_LEVEL_GAP = 4, MIN_WIN_SECS = 45;
async function start(body, user) {
  const diff = DIFFS.indexOf(body.diff) > -1 ? body.diff : "deans";
  const id = Math.random().toString(36).slice(2, 12);
  const { doc } = await readPlayer(user);
  const { period } = await periodFor(user, doc);
  const cfg = await configFor(period);
  if (!isTeacher(user)) {
    if (!cfg.open) return { error: "Tag Storm is closed for your class right now." };
    if (cfg.diffLock !== "unlock" && diff !== cfg.diffLock) return { error: "Your teacher has locked the difficulty. Go back to the lobby and start again." };
  }
  const max = ecMax(cfg, diff);
  await updatePlayer(user, (d) => { if (period && !d.period) d.period = period; d.live = { id, diff, ecMax: max, t0: now(), levels: [], level: 1, score: 0, at: now() }; });
  return { ok: true, id };
}
async function level(body, user) {
  const l = Math.round(Number(body.level) || 0), score = Math.max(0, Math.min(10000000, Math.round(Number(body.score) || 0)));
  const { out } = await updatePlayer(user, (d) => {
    const lv = d.live;
    if (!lv || lv.id !== String(body.id || "")) return false;
    if (l !== lv.levels.length + 1 || l > 9) return false;   /* in order only */
    lv.levels.push({ l, at: now(), score });
    lv.level = l + 1; lv.score = score; lv.at = now();
    return true;
  });
  return { ok: !!out };
}
function verifyWin(live, secs) {
  if (!live || live.levels.length < 9) return false;
  let prev = new Date(live.t0).getTime();
  for (let i = 0; i < 9; i++) {
    const t = new Date(live.levels[i].at).getTime();
    if (live.levels[i].l !== i + 1 || t - prev < MIN_LEVEL_GAP * 1000) return false;
    prev = t;
  }
  const elapsed = (Date.now() - new Date(live.t0).getTime()) / 1000;
  return elapsed >= MIN_WIN_SECS && secs <= elapsed + 3;
}
/* correct and wrong clicks per topic */
function cleanTally(by) {
  const out = {}, keys = Object.keys(T().PACKS).concat("custom", "build");
  if (by && typeof by === "object") keys.forEach((k) => { if (Array.isArray(by[k])) out[k] = [0, 1].map((i) => Math.max(0, Math.min(2000, Math.round(Number(by[k][i]) || 0)))); });
  return out;
}
async function run(body, user) {
  const { doc } = await readPlayer(user);
  const { period } = await periodFor(user, doc);
  const num = (v, lo, hi) => Math.max(lo, Math.min(hi, Math.round(Number(v) || 0)));
  const won = body.won === true;
  const live = doc.live && doc.live.id === String(body.id || "") ? doc.live : null;
  const secs = num(body.secs, 0, 36000);
  const verified = !!live && (won ? verifyWin(live, secs) : true);
  const rec = {
    at: now(),
    diff: DIFFS.indexOf(body.diff) > -1 ? body.diff : "deans",
    score: num(body.score, 0, 10000000),
    level: num(body.level, 1, 10),
    won: won && verified,
    claimedWin: won,
    verified,
    secs,
    acc: num(body.acc, 0, 100),
    ec: won && verified ? num(body.ec, 0, live && live.ecMax != null ? live.ecMax : 100) : 0,
    miss: (Array.isArray(body.miss) ? body.miss : []).slice(0, 40).map((v) => String(v).slice(0, 120)),
    by: cleanTally(body.by)
  };
  if (!won && live) rec.level = Math.min(rec.level, live.levels.length + 1);   /* can't claim a level the server never saw */
  await updatePlayer(user, (d) => { if (period && !d.period) d.period = period; d.runs = (d.runs || []).concat(rec).slice(-60); if (d.live && live && d.live.id === live.id) d.live = null; });
  return { ok: true, run: rec };
}

/* ---------------- teacher actions ---------------- */
async function adminAll() {
  const res = await store().list({ prefix: "p:" });
  const players = (await Promise.all((res.blobs || []).map((b) => store().get(b.key, { type: "json" })))).filter((p) => p && !isTeacher(p));   /* the teacher's own test runs stay out of the class numbers */
  const r = (await roster()).filter((s) => PERIODS.indexOf(cleanPeriod(s.period)) > -1).map((s) => ({ name: s.name, email: String(s.email || "").toLowerCase(), period: cleanPeriod(s.period) }));
  const byEmail = {}; r.forEach((s) => { if (s.email) byEmail[s.email] = s; });
  players.forEach((p) => { const s = byEmail[p.email]; if (s) { p.period = s.period; p.rosterName = s.name; } });
  return { ok: true, players, roster: r.filter((s) => !isTeacher(s)), periods: PERIODS, config: await readConfig() };
}
/* save settings for every class ("all") or for one class; { remove: true } puts a class back on the shared settings */
async function adminSaveConfig(body) {
  const target = body.target === "all" ? "all" : cleanPeriod(body.target);
  if (!target) return { error: "Unknown class" };
  const cfg = await readConfig();
  if (body.remove === true && target !== "all") delete cfg.classes[target];
  else {
    const next = cleanConfig(body.config, cfg.own), bank = T().bank(withTopics(next, cfg));
    if (bank.valid.length < T().MIN_VALID || bank.broken.length < T().MIN_BROKEN) return { error: "Not enough code is chosen. The game needs at least " + T().MIN_VALID + " correct and " + T().MIN_BROKEN + " broken snippets." };
    if (target === "all") cfg.all = next; else cfg.classes[target] = next;
  }
  cfg.updated = now();
  await store().setJSON("config", cfg);
  return { ok: true, config: cfg };
}
/* the teacher's topic library: saved once, then turned on or off in any class's settings */
function cleanTopic(x) {
  const str = (v, n) => String(v == null ? "" : v).replace(/[\u0000-\u001f]/g, " ").trim().slice(0, n);
  const list = (v) => (Array.isArray(v) ? v : []).slice(0, 80);
  return {
    id: /^[a-z0-9]{1,20}$/.test(String((x && x.id) || "")) ? x.id : "",
    name: str(x && x.name, 30),
    valid: list(x && x.valid).map((v) => str(v, 60)).filter(Boolean),
    broken: list(x && x.broken).map((b) => ({ code: str(b && b.code, 60), reason: str(b && b.reason, 160) || "Syntax error in this snippet." })).filter((b) => b.code)
  };
}
async function adminSaveTopic(body) {
  const t = cleanTopic(body.topic);
  if (!t.name) return { error: "Give the topic a name." };
  if (!t.valid.length && !t.broken.length) return { error: "Add at least one line of code." };
  const cfg = await readConfig(), i = cfg.topics.findIndex((x) => x.id === t.id);
  if (cfg.topics.some((x) => x.id !== t.id && x.name.toLowerCase() === t.name.toLowerCase())) return { error: "You already have a topic with that name." };
  if (i > -1) cfg.topics[i] = t;
  else {
    if (cfg.topics.length >= 60) return { error: "You have 60 topics. Delete one first." };
    t.id = Math.random().toString(36).slice(2, 10); cfg.topics.push(t);
  }
  cfg.updated = now();
  await store().setJSON("config", cfg);
  return { ok: true, id: t.id, config: cfg };
}
async function adminDeleteTopic(body) {
  const cfg = await readConfig(), id = String(body.id || "");
  cfg.topics = cfg.topics.filter((t) => t.id !== id);
  [cfg.all].concat(Object.values(cfg.classes)).forEach((c) => { if (c.topics) c.topics = c.topics.filter((v) => v !== id); });
  cfg.updated = now();
  await store().setJSON("config", cfg);
  return { ok: true, config: cfg };
}
/* single examples the teacher types under an item; saved right away, chosen per class like the built-in ones */
async function adminAddOwn(body) {
  const str = (v, n) => String(v == null ? "" : v).replace(/[\u0000-\u001f]/g, " ").trim().slice(0, n);
  const key = str(body.key, 50), code = String(body.code || "").replace(/[\u0000-\u001f]/g, " ").trim(), ok = body.ok === true;
  if (!/^(tag|attr|prop|value):\S+$/.test(key)) return { error: "Unknown item" };
  if (!code) return { error: "Type some code first." };
  if (code.length > 120) return { error: "That example is too long (120 characters at most)." };
  const cfg = await readConfig();
  if (T().example(code) || cfg.own.some((e) => e.code === code)) return { error: "That example is already in the game." };
  if (cfg.own.length >= 400) return { error: "You have 400 examples of your own. Delete some first." };
  cfg.own.push({ key, code, ok, reason: ok ? "" : str(body.reason, 160) || "Syntax error in this snippet.", cat: T().topicOf(code), keys: [key] });
  cfg.updated = now();
  await store().setJSON("config", cfg);
  return { ok: true, config: cfg };
}
async function adminDeleteOwn(body) {
  const cfg = await readConfig(), code = String(body.code || "");
  cfg.own = cfg.own.filter((e) => e.code !== code);
  [cfg.all].concat(Object.values(cfg.classes)).forEach((c) => { if (c.picked) c.picked = c.picked.filter((v) => v !== code); });
  cfg.updated = now();
  await store().setJSON("config", cfg);
  return { ok: true, config: cfg };
}
async function adminReset(body) {
  const email = String(body.email || "").toLowerCase();
  if (!email) return { error: "No student" };
  await store().delete("p:" + enc(email));
  return { ok: true };
}

export default async (req) => {
  const ok = (obj) => new Response(JSON.stringify(obj), { status: 200, headers: JSON_HEADERS });
  try {
    if (req.method === "GET") return ok({ ok: true, service: "tagstorm" });
    if (req.method !== "POST") return ok({ error: "Unsupported method" });
    let body;
    try { body = await req.json(); } catch (e) { return ok({ error: "Malformed request" }); }
    const action = body.action;
    if (["adminAll", "adminReset", "adminSaveConfig", "adminSaveTopic", "adminDeleteTopic", "adminAddOwn", "adminDeleteOwn"].indexOf(action) > -1) {
      if (!(body.pin ? isAdmin(body) : isTeacher(await verifyGoogleToken(body.credential)))) return ok({ error: body.pin ? "Invalid PIN" : "Sign in with the teacher account.", needLogin: true });
      if (action === "adminSaveConfig") return ok(await adminSaveConfig(body));
      if (action === "adminSaveTopic") return ok(await adminSaveTopic(body));
      if (action === "adminDeleteTopic") return ok(await adminDeleteTopic(body));
      if (action === "adminAddOwn") return ok(await adminAddOwn(body));
      if (action === "adminDeleteOwn") return ok(await adminDeleteOwn(body));
      return ok(action === "adminAll" ? await adminAll() : await adminReset(body));
    }
    const user = await verifyGoogleToken(body.credential);
    if (!user) return ok({ error: "Please sign in with your school Google account.", needLogin: true });
    if (action === "me") return ok(await me(user));
    if (action === "setPeriod") return ok(await setPeriod(body, user));
    if (action === "start") return ok(await start(body, user));
    if (action === "level") return ok(await level(body, user));
    if (action === "run") return ok(await run(body, user));
    return ok({ error: "Unknown action" });
  } catch (err) {
    return new Response(JSON.stringify({ error: "Server error: " + err.message }), { status: 500, headers: JSON_HEADERS });
  }
};
