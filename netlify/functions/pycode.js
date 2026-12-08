import { getStore } from "@netlify/blobs";
import { withPySettings, repoSlots, OPEN_EVERYTHING } from "../../teacher-settings/python-editor.js";
const guestOk = (body) => OPEN_EVERYTHING === true && !!body && body.guest === true;   /* a guest plays games as a preview: nothing is saved */
import { GAMES, hasGame, makeQuestion, checkAnswer, roundsOf, strikesOf, isAdventure, challengeQ } from "./gamebank.js";

// Python editor backend (python/editor.html).
//   - Students sign in with their school Google account (same setup as the HTML editor).
//   - Drafts and submissions are stored as blobs. Code is only stored, never run on the server.
//   - Teacher actions need the ADMIN_PIN (same one the bank and the HTML editor use).
// Work is kept per "slot": "free" for practice, or "a1".."a30" for numbered assignments.

const JSON_HEADERS = { "Content-Type": "application/json" };
const GOOGLE_CLIENT_ID = "735895076358-adequmqdfpmis3vnvvfksepf19oj5nut.apps.googleusercontent.com";
const SCHOOL_EMAIL_DOMAIN = "socialcircleschools.org";
/* the teacher account sees every assignment open (published or not), with no 80-point gate */
const TEACHER_EMAILS = ["randy.norman@socialcircleschools.org"];
function isTeacherUser(user) { return !!user && TEACHER_EMAILS.indexOf(user.email) > -1; }
const SLOTS = ["free"].concat(Array.from({ length: 300 }, (_, i) => "a" + (i + 1)));   /* a1 to a40 are the first walkthroughs; a101 and up hold the Walkthrough + Mission pairs */
const MAX_CODE = 60000;
const MAX_WORLD = 20000;

function store() { return getStore({ name: "python-code", consistency: "strong" }); }
async function readJSON(key, fallback) {
  const v = await store().get(key, { type: "json" });
  return v == null ? fallback : v;
}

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

function isAdmin(body) { return body && body.pin === (process.env.ADMIN_PIN || "1234"); }
const enc = (s) => encodeURIComponent(s);
const goodSlot = (l) => SLOTS.indexOf(l) > -1;
const now = () => new Date().toISOString();
const cleanPeriod = (p) => String(p || "").slice(0, 12).replace(/[^A-Za-z0-9 ]/g, "");
const cleanMode = (m) => (m === "karel" ? "karel" : "python");
// Which instruction checkboxes the student ticked (ids like "i0", "i1"...). Clamped so it can't be abused.
const cleanTicks = (t) => {
  if (!t || typeof t !== "object") return null;
  const ids = (Array.isArray(t.ids) ? t.ids : []).filter((x) => /^i\d{1,3}$/.test(String(x))).slice(0, 300);
  return { ids, total: Math.max(0, Math.min(300, Number(t.total) || 0)) };
};
/* the instruction checkbox(es) a check belongs to: a box number or a short list of them */
const cleanBox = (b) => { const l = (Array.isArray(b) ? b : [b]).map(Number).filter((n) => Number.isInteger(n) && n >= 0 && n < 400).slice(0, 14); return l.length ? (l.length === 1 ? l[0] : l) : undefined; };
const cleanChecks = (c) => (Array.isArray(c) ? c : []).slice(0, 300).map((x) => ({
  label: String((x && x.label) || "").slice(0, 140), re: String((x && x.re) || "").slice(0, 1200), flags: /^[gimsu]{0,4}$/.test(String((x && x.flags) || "")) ? String(x.flags || "") : "",
  min: Math.max(1, Math.min(200, Number(x && x.min) || 1)), pts: Math.max(1, Math.min(50, Number(x && x.pts) || 1)), where: ["code", "comments", "raw", "notes", "output"].indexOf(x && x.where) > -1 ? x.where : "code",
  box: cleanBox(x && x.box), unc: x && x.unc === true ? true : undefined, bonus: x && x.bonus === true ? true : undefined
})).filter((x) => x.label && x.re);
/* autoRun: [{ answers: [[prompt pattern, answer], ...] }]. At most 3 runs. The editor answers the program's input() questions from this list, so the grade does not depend on the numbers a student typed. */
const cleanAutoRun = (r) => (Array.isArray(r) ? r : []).slice(0, 3).map((run) => ({ answers: (run && Array.isArray(run.answers) ? run.answers : []).slice(0, 10).map((a) => [String((a && a[0]) || "").slice(0, 80), String((a && a[1]) == null ? "" : a[1]).slice(0, 60)]) })).filter((run) => run.answers.length);
const cleanTips = (t) => {
  const out = {}; if (!t || typeof t !== "object") return out;
  const str = (v, n) => String(v == null ? "" : v).slice(0, n);
  Object.keys(t).slice(0, 100).forEach((id) => {
    if (!/^[a-z0-9_-]{1,40}$/.test(id) || !t[id]) return;
    out[id] = { title: str(t[id].title, 140), sections: (Array.isArray(t[id].sections) ? t[id].sections : []).slice(0, 14).map((x) => {
      const o = {}; if (x.h) o.h = str(x.h, 140); if (x.p) o.p = str(x.p, 1800); if (x.good) o.good = str(x.good, 900); if (x.warn) o.warn = str(x.warn, 900);
      ["steps", "list"].forEach((f) => { if (Array.isArray(x[f])) o[f] = x[f].slice(0, 14).map((v) => str(v, 500)); });
      if (Array.isArray(x.ex)) o.ex = x.ex.slice(0, 16).map((v) => str(v, 220));
      if (Array.isArray(x.rows)) o.rows = x.rows.slice(0, 14).map((r) => [str(r[0], 160), str(r[1], 160), str(r[2], 400)]);
      if (Array.isArray(x.quiz)) o.quiz = x.quiz.slice(0, 10).map((r) => [str(r[0], 240), str(r[1], 500)]);
      return o;
    }) };
  });
  return out;
};
const cleanWorld = (w) => { const s = typeof w === "string" ? w : ""; return s.length > MAX_WORLD ? "" : s; };

/* ---------------- student actions ---------------- */
async function mine(body, user) {
  const out = { ok: true, name: user.name, email: user.email };
  if (goodSlot(body.slot)) {
    out.submission = await readJSON("sub:" + body.slot + ":" + enc(user.email), null);
    if (out.submission && out.submission.attempts) { out.submission = Object.assign({}, out.submission); delete out.submission.attempts; }
    out.draft = await readJSON("draft:" + body.slot + ":" + enc(user.email), null);
    if (out.submission && out.submission.mcScore) { const asg = withPySettings(body.slot, await readJSON("assign:" + body.slot, null)); if (!isTeacherUser(user) && !(asg && (asg.mcReleased || (asg.passMin !== undefined && asg.passMin !== null && !asg.mcInGrade)))) { out.submission = Object.assign({}, out.submission); delete out.submission.mcScore; } }
  }
  return out;
}

/* only the slots that really have an assignment saved (there are 300 possible ids, but about 100 are used), so a page load does not make hundreds of useless lookups */
async function existingSlots() { const have = new Set((await listPrefix("assign:")).map((k) => k.slice(7))); repoSlots().forEach((x) => have.add(x)); return SLOTS.filter((l) => l === "free" || have.has(l)); }
async function mySlots(user) {
  const e = enc(user.email);
  const has = await Promise.all((await existingSlots()).map(async (l) => {
    const [s, d] = await Promise.all([store().getMetadata("sub:" + l + ":" + e), store().getMetadata("draft:" + l + ":" + e)]);
    return { slot: l, submitted: !!s, saved: !!d };
  }));
  return { ok: true, slots: has.filter((x) => x.submitted || x.saved) };
}

const hashOf = (t) => { let h = 5381; for (let i = 0; i < t.length; i++) h = ((h << 5) + h + t.charCodeAt(i)) | 0; return h; };
async function logActivity(slot, email, code, period, submitted) {
  try {
    const key = "act:" + slot + ":" + enc(email), log = await readJSON(key, []), h = hashOf(code), last = log[log.length - 1];
    if (!submitted && last && last.h === h) return;
    let pct = null; const rec = variantFor(withPySettings(slot, await readJSON("assign:" + slot, null)), period);
    if (rec && Array.isArray(rec.checks) && rec.checks.length && code.length <= 15000) pct = scoreCode(rec.checks, code).pct;
    log.push({ t: now(), lines: code.split("\n").length, pct, h, sub: submitted ? 1 : 0 });
    await store().setJSON(key, log.slice(-300));
  } catch (e) { console.error("activity log failed", e); }
}
/* Quiz mode: the editor reports every time a student leaves the quiz page (another tab or window, minimizing, or leaving fullscreen). Only for assignments whose title starts with "Quiz". */
async function quizLeave(body, user) {
  if (!goodSlot(body.slot) || body.slot === "free") return { error: "Unknown assignment" };
  const rec = withPySettings(body.slot, await readJSON("assign:" + body.slot, null));
  if (!rec || rec.quizFree === true || !/^Quiz\b/i.test(String(rec.title || ""))) return { ok: true };
  const key = "leave:" + body.slot + ":" + enc(user.email), log = await readJSON(key, []);
  const kind = ["hidden", "blur", "fullscreen", "start"].indexOf(body.kind) > -1 ? body.kind : "hidden";
  log.push({ t: now(), kind, ms: Math.max(0, Math.min(36000000, Number(body.ms) || 0)) });
  await store().setJSON(key, log.slice(-200));
  return { ok: true };
}
async function adminActivity(body) {
  if (!goodSlot(body.slot)) return { error: "Unknown assignment" };
  return { ok: true, log: await readJSON("act:" + body.slot + ":" + enc(String(body.email || "").toLowerCase()), []), leaves: await readJSON("leave:" + body.slot + ":" + enc(String(body.email || "").toLowerCase()), []) };
}
/* who has been working lately, across every published assignment */
async function adminRecent(body) {
  const hours = Math.max(1, Math.min(72, Number(body.hours) || 12)), since = Date.now() - hours * 3600 * 1000, out = [];
  const all = (await publicAssignments(true)).assignments;
  for (const slot of Object.keys(all)) {
    if (all[slot].live === false && !body.drafts) continue;
    const subs = await Promise.all((await listPrefix("sub:" + slot + ":")).map((k) => store().get(k, { type: "json" })));
    const drafts = await Promise.all((await listPrefix("draft:" + slot + ":")).map((k) => store().get(k, { type: "json" })));
    const by = {};
    subs.forEach((x) => { if (x) by[x.email] = { sub: x }; });
    drafts.forEach((x) => { if (x) (by[x.email] = by[x.email] || {}).draft = x; });
    for (const e of Object.keys(by)) {
      const d = by[e].draft, sb = by[e].sub, tD = d ? Date.parse(d.savedAt) : 0, tS = sb ? Date.parse(sb.submittedAt) : 0, at = Math.max(tD || 0, tS || 0);
      if (!at || at < since) continue;
      const code = tD >= tS ? d.code : sb.code, rec = variantFor(all[slot], (d || sb).period); let pct = null;
      if (rec && Array.isArray(rec.checks) && rec.checks.length && String(code || "").length <= 15000) pct = scoreCode(rec.checks, String(code || "")).pct;
      out.push({ email: e, name: (d || sb).name, period: (d || sb).period, slot, num: all[slot].num || Number(slot.slice(1)), at: new Date(at).toISOString(), submitted: !!sb, submittedAt: sb ? sb.submittedAt : null, lines: String(code || "").split("\n").length, pct });
    }
  }
  out.sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
  return { ok: true, hours, rows: out };
}
/* a closed (not live) assignment can not be saved to or submitted by a student, however well they did on the others; only the teacher account can */
async function closedToStudent(slot, user) { if (slot === "free" || isTeacherUser(user)) return false; const a = withPySettings(slot, await readJSON("assign:" + slot, null)); return !!a && a.live === false; }
/* multiple-choice section of a quiz: the student's picks are saved with the draft and the submission; the answer key never leaves the server, and the score is hidden from the student until the teacher releases it */
const cleanMcPicks = (a) => (Array.isArray(a) ? a.slice(0, 30).map((x) => { const n = Number(x); return Number.isInteger(n) && n >= -1 && n <= 7 ? n : -1; }) : null);
function mcScoreOf(key, picks) {
  if (!Array.isArray(key) || !key.length) return null;
  const p = picks || [], wrong = [];
  let correct = 0;
  key.forEach((k, i) => { if (p[i] === k) correct++; else wrong.push({ q: i + 1, picked: p[i] === undefined ? -1 : p[i] }); });
  return { correct, total: key.length, wrong };
}
/* version history: before a draft is overwritten, the old code is kept (at most one every 3 minutes, or right away when the new code is much shorter, like after a big delete). The last 25 are kept so a student can get lost work back. */
const HIST_MAX = 25, HIST_GAP_MS = 180000;
async function keepHistory(slot, email, code) {
  try {
    const prev = await readJSON("draft:" + slot + ":" + enc(email), null);
    if (!prev || !prev.code || prev.code.trim().length < 20 || prev.code === code) return;
    const key = "hist:" + slot + ":" + enc(email), list = await readJSON(key, []), last = list[list.length - 1];
    if (last && last.code === prev.code) return;
    const shrank = code.length < prev.code.length * 0.6;
    if (last && !shrank && Date.now() - Date.parse(last.t) < HIST_GAP_MS) return;
    list.push({ t: prev.savedAt || now(), code: prev.code });
    await store().setJSON(key, list.slice(-HIST_MAX));
  } catch (e) { console.error("history failed", e); }
}
async function myHistory(body, user) {
  if (!goodSlot(body.slot)) return { error: "Unknown assignment" };
  const list = await readJSON("hist:" + body.slot + ":" + enc(user.email), []);
  return { ok: true, versions: list.slice().reverse() };
}
async function saveDraft(body, user) {
  if (!goodSlot(body.slot)) return { error: "Unknown assignment" };
  if (await closedToStudent(body.slot, user)) return { error: "That assignment is not open yet." };
  const code = String(body.code == null ? "" : body.code);
  if (code.length > MAX_CODE) return { error: "That file is too big to save." };
  await keepHistory(body.slot, user.email, code);
  await store().setJSON("draft:" + body.slot + ":" + enc(user.email), {
    email: user.email, name: user.name, period: cleanPeriod(body.period), slot: body.slot, mode: cleanMode(body.mode), code, world: cleanWorld(body.world), ticks: cleanTicks(body.ticks), mc: cleanMcPicks(body.mc), savedAt: now()
  });
  await logActivity(body.slot, user.email, code, cleanPeriod(body.period), false);
  return { ok: true };
}

/* automatic grade: the percent the assignment's checks give. Returns the new teacher record, or null to keep what is there (a grade the teacher saved by hand is never replaced). */
const PASS = 0;   // submitting an assignment at ANY score opens the next one (was 80 until 2 Nov 2026); the score is still the grade
/* an assignment can carry a different version for one class period (variants: { "1A": { blocks, checks, tips } }) */
function variantFor(rec, period) {
  if (rec && rec.variants && period && rec.variants[period]) { const v = rec.variants[period]; return Object.assign({}, rec, { blocks: v.blocks, checks: v.checks, tips: v.tips }); }
  return rec;
}
/* UNLOCK: every assignment (not quizzes) needs this score before the NEXT new assignment opens (since 12 Nov 2026).
   An assignment can still set its own passMin to override it. Students can submit at any score; the score is the grade. */
const UNLOCK = 90, UNLOCK_FROM_UNIT = 4;   /* the 90 rule starts with Unit 4; Unit 3 walkthroughs open the next one on any submitted score */
function passMinOf(a) { if (!a) return null; if (a.passMin !== undefined && a.passMin !== null && a.passMin !== "") return Number(a.passMin); if (!inChain(a)) return null; const um = /Unit\s*(\d+)/i.exec(String(a.unit || "")); return um && Number(um[1]) >= UNLOCK_FROM_UNIT ? UNLOCK : null; }
/* needBoth assignments: has the student (a) got every multiple-choice question right on some try and (b) reached passMin on the code they turned in */
function bothParts(asgP, sub) {
  const key = asgP.mcKey, ms = mcScoreOf(key, sub.mc), pm = passMinOf(asgP);
  const mcOk = !!ms && (ms.correct === ms.total || (Array.isArray(sub.attempts) && sub.attempts.some((a) => a && a.total && a.correct === a.total)));
  const rc = variantFor(asgP, sub.period); let codePct = null;
  if (rc && Array.isArray(rc.checks) && rc.checks.length) { const r0 = scoreCode(rc.checks, sub.code || "", sub.gradeOutput != null ? sub.gradeOutput : sub.output); codePct = r0.pct; }
  return { mcOk, codePct, codeOk: codePct !== null && codePct >= (pm === null || isNaN(pm) ? 0 : pm) };
}
/* did this student pass the assignment: the teacher's saved or automatic grade, or (if none) what the checks give now */
async function subPassed(slot, email, pre) {   /* pre: { sub, asg } already read by the caller (the assignments list reads them all at once, so it does not wait on one slot at a time) */
  const sub = pre ? pre.sub : await readJSON("sub:" + slot + ":" + enc(email), null); if (!sub) return false;
  /* passMin: this assignment needs that percent (for example 90) before the next one opens. A score the teacher types in by hand (90 or more) also unlocks it. */
  const asgP = pre ? pre.asg : withPySettings(slot, await readJSON("assign:" + slot, null)), pm = passMinOf(asgP);
  if (pm !== null && !isNaN(pm)) {
    const tt = sub.teacher; if (tt && !tt.auto && tt.score !== null && tt.score !== undefined && tt.score !== "" && !isNaN(Number(tt.score)) && Number(tt.score) >= pm) return true;
    const ms = Array.isArray(asgP.mcKey) && asgP.mcKey.length ? mcScoreOf(asgP.mcKey, sub.mc) : null;
    if (ms && asgP.needBoth === true) { const bp = bothParts(asgP, sub); return bp.mcOk && bp.codeOk; }   /* needBoth: the code must reach passMin AND every multiple-choice question must be right (students retry freely) */
    if (ms) { const best = Math.max(Math.round(ms.correct / ms.total * 100), ...(Array.isArray(sub.attempts) ? sub.attempts.map((a) => a.pct || 0) : [0])); return best >= pm; }
    const rc = variantFor(asgP, sub.period); if (rc && Array.isArray(rc.checks) && rc.checks.length) { const r0 = scoreCode(rc.checks, sub.code || "", sub.gradeOutput != null ? sub.gradeOutput : sub.output); return r0.pct !== null && r0.pct >= pm; }
    return false;
  }
  const t = sub.teacher; if (t && t.score !== null && t.score !== undefined && t.score !== "" && !isNaN(Number(t.score))) return Number(t.score) >= PASS;
  const rec = variantFor(pre ? pre.asg : withPySettings(slot, await readJSON("assign:" + slot, null)), sub.period);
  if (!rec || !Array.isArray(rec.checks) || !rec.checks.length) return true;
  const r = scoreCode(rec.checks, sub.code || "", sub.gradeOutput != null ? sub.gradeOutput : sub.output); return r.pct === null || r.pct >= PASS;
}
async function autoGradeFor(slot, code, current, period, output, mcScore) {
  if (current && current.score !== null && current.score !== undefined && !current.auto) return null;
  const as = variantFor(withPySettings(slot, await readJSON("assign:" + slot, null)), period);
  if (!as || !Array.isArray(as.checks) || !as.checks.length) return null;
  const r = scoreCode(as.checks, code, output);
  if (r.pct === null) return null;
  const extra = r.pct >= 100 && r.bonus ? r.bonus.earned : 0;   /* stretch points only count once the regular work is complete */
  /* mcInGrade: the code and the multiple choice that follows it are ONE assignment, so the grade is the average of the code percent and the multiple-choice percent (no multiple choice answered counts as 0) */
  let base = r.pct, mcPct;
  if (as.mcInGrade === true && Array.isArray(as.mcKey) && as.mcKey.length) { mcPct = mcScore && mcScore.total ? Math.round(mcScore.correct / mcScore.total * 100) : 0; base = Math.round((r.pct + mcPct) / 2); }
  return { score: base + extra, mcPct, codePct: mcPct === undefined ? undefined : r.pct, bonus: extra || undefined, comment: current && current.comment ? current.comment : "", gradedAt: now(), auto: true, detail: { done: r.doneBoxes, total: r.totalBoxes, notDone: r.notDone.slice(0, 80) } };
}
/* ---------------- quizzes: grade as many times as needed, submit only at 100% ----------------
   A quiz (title starts with "Quiz") is graded with the "Grade my quiz" button (action gradeQuiz). That shows the
   score and WHICH questions are wrong (never the right answers). Every grade is saved as a try, so the teacher sees
   how the answers changed. Submit is refused until the quiz grades at 100%. */
function quizResult(asg, period, picks, code, gradeOutput) {
  const mc = mcScoreOf(asg && asg.mcKey, picks);
  const v = variantFor(asg, period);
  const cr = Array.isArray(v.checks) && v.checks.length ? scoreCode(v.checks, code, String(gradeOutput || "").slice(0, 8000)) : null;
  const mcPct = mc && mc.total ? Math.round(mc.correct / mc.total * 100) : null, codePct = cr && cr.pct !== null ? cr.pct : null;
  const parts = [mcPct, codePct].filter((x) => x !== null), pct = parts.length ? Math.round(parts.reduce((a, b) => a + b, 0) / parts.length) : 0;
  const perfect = parts.length > 0 && (mcPct === null || mc.correct === mc.total) && (codePct === null || codePct === 100);
  return { pct: perfect ? 100 : Math.min(pct, 99), perfect, mc: mc ? { correct: mc.correct, total: mc.total, pct: mcPct, wrong: mc.wrong.map((w) => w.q) } : null, code: cr ? { pct: codePct, missing: (cr.missing || []).slice(0, 20) } : null, mcScore: mc };
}
async function gradeQuiz(body, user) {
  if (!goodSlot(body.slot) || body.slot === "free") return { error: "Unknown assignment" };
  if (await closedToStudent(body.slot, user)) return { error: "That quiz is not open yet." };
  const asg = withPySettings(body.slot, await readJSON("assign:" + body.slot, null));
  if (!asg || slotPart(asg) !== "quiz") return { error: "That is not a quiz." };
  const period = cleanPeriod(body.period);
  if (asg.live !== false && !isTeacherUser(user)) { const open = await gatedAssignments(user, period); if (!open.assignments[body.slot]) return { error: "That quiz is not open for you yet." }; }
  const picks = cleanMcPicks(body.mc), code = String(body.code == null ? "" : body.code).slice(0, MAX_CODE);
  const r = quizResult(asg, period, picks, code, body.gradeOutput != null ? body.gradeOutput : body.output);
  const key = "qtry:" + body.slot + ":" + enc(user.email), list = await readJSON(key, []);
  list.push({ n: list.length + 1, at: now(), graded: true, correct: r.mcScore ? r.mcScore.correct : 0, total: r.mcScore ? r.mcScore.total : 0, pct: r.pct, picks: picks || [], wrong: r.mcScore ? r.mcScore.wrong : [], codePct: r.code ? r.code.pct : null });
  await store().setJSON(key, list.slice(-60));
  return { ok: true, pct: r.pct, perfect: r.perfect, mc: r.mc, code: r.code, tries: list.length };
}
const cleanComment = (c) => String(c == null ? "" : c).replace(/\r/g, "").trim().slice(0, 1000);   /* the optional note a student sends with a submission */
async function submit(body, user) {
  if (!goodSlot(body.slot)) return { error: "Unknown assignment" };
  if (await closedToStudent(body.slot, user)) return { error: "That assignment is not open yet." };
  const code = String(body.code == null ? "" : body.code);
  /* a multiple-choice-only assignment (mcOnly) has no code to write: answering at least one question is enough */
  const picks0 = cleanMcPicks(body.mc), asg0 = withPySettings(body.slot, await readJSON("assign:" + body.slot, null));
  const mcOnlyOk = !!(asg0 && asg0.mcOnly && Array.isArray(picks0) && picks0.some((x) => x >= 0));
  if (!code.trim() && !mcOnlyOk) return { error: "Your code is empty. Write something first!" };
  if (code.length > MAX_CODE) return { error: "That file is too big to submit." };
  const period = cleanPeriod(body.period);
  const asg = withPySettings(body.slot, await readJSON("assign:" + body.slot, null));
  if (asg && slotPart(asg) === "quiz" && !isTeacherUser(user)) {
    const qr = quizResult(asg, period, cleanMcPicks(body.mc), code, body.gradeOutput != null ? body.gradeOutput : body.output);
    if (!qr.perfect) return { error: "Your quiz grades at " + qr.pct + "%. You need 100% to submit. Click \"Grade my quiz\", fix the questions it lists, and grade again until you get 100%.", pct: qr.pct, need: 100, quiz: true };
  }
  if (asg && asg.live !== false && body.slot !== "free" && !isTeacherUser(user)) {
    const open = await gatedAssignments(user, period);
    if (!open.assignments[body.slot]) { const L = open.locked.find((x) => x.id === body.slot); return { error: L && L.held ? L.name + " is not open yet. Your teacher will open it when it is time." : L ? L.name + " is locked. " + (L.needPass ? "Score " + L.needPass + "% or higher on " + L.needName + " first." : "Submit " + L.needName + " first.") : "That assignment is not open yet." }; }
    const v = variantFor(asg, period);
    if (Array.isArray(v.checks) && v.checks.length) { const r = scoreCode(v.checks, code, String(body.gradeOutput != null ? body.gradeOutput : body.output || "").slice(0, 8000)); if (r.pct !== null && r.pct < PASS && v.submitAny !== true) return { error: "Your score is " + r.pct + " out of 100. You need at least " + PASS + " to submit. Open the \"still missing\" list, fix those parts so they match the steps exactly, and submit again.", pct: r.pct, need: PASS }; }
  }
  const key = "sub:" + body.slot + ":" + enc(user.email);
  const prev = await readJSON(key, null);
  const rec = {
    email: user.email, name: user.name, period, slot: body.slot, mode: cleanMode(body.mode), code, studentComment: cleanComment(body.comment), world: cleanWorld(body.world), ticks: cleanTicks(body.ticks),
    output: String(body.output || "").slice(0, 4000), gradeOutput: body.gradeOutput == null ? undefined : String(body.gradeOutput).slice(0, 8000),
    submittedAt: now(), firstSubmittedAt: (prev && (prev.firstSubmittedAt || prev.submittedAt)) || now(), count: (prev && prev.count ? prev.count : 0) + 1,
    teacher: prev && prev.teacher ? prev.teacher : null,
    mc: cleanMcPicks(body.mc), mcScore: mcScoreOf(asg && asg.mcKey, cleanMcPicks(body.mc))
  };
  /* tries: each submit of a multiple-choice assignment is kept (what the student picked, what was wrong), so the teacher can see how answers changed from try to try */
  const mkTry = (s, n) => ({ n, at: s.submittedAt, correct: s.mcScore.correct, total: s.mcScore.total, pct: s.mcScore.total ? Math.round(s.mcScore.correct / s.mcScore.total * 100) : 0, picks: s.mc || [], wrong: s.mcScore.wrong || [] });
  let tries = prev && Array.isArray(prev.attempts) ? prev.attempts.slice() : (prev && prev.mcScore ? [mkTry(prev, prev.count || 1)] : []);
  if (asg && slotPart(asg) === "quiz") { const graded = await readJSON("qtry:" + body.slot + ":" + enc(user.email), []); if (graded.length) tries = graded.slice(); }   /* a quiz: every "Grade my quiz" try is the history */
  if (rec.mcScore) tries.push(mkTry(rec, tries.length + 1));
  if (tries.length) rec.attempts = tries.slice(-60);
  try { const g = await autoGradeFor(body.slot, code, rec.teacher, period, rec.gradeOutput != null ? rec.gradeOutput : rec.output, rec.mcScore); if (g) rec.teacher = g; } catch (e) { console.error("autograde failed", e); }
  await store().setJSON(key, rec);
  await logActivity(body.slot, user.email, code, period, true);
  const res = { ok: true, submittedAt: rec.submittedAt, count: rec.count }; if (asg && inChain(asg)) { res.unlock = { need: passMinOf(asg), passed: await subPassed(body.slot, user.email) }; if (asg.needBoth === true && asg.mcKey && asg.mcKey.length) { const bp = bothParts(asg, Object.assign({}, rec, { attempts: rec.attempts })); res.unlock.both = true; res.unlock.mcOk = bp.mcOk; res.unlock.codePct = bp.codePct; res.unlock.codeOk = bp.codeOk; } }
  const pmv = asg && asg.passMin !== undefined && asg.passMin !== null ? Number(asg.passMin) : null;
  if (rec.mcScore && rec.mcScore.total && ((pmv !== null && !(asg && asg.mcInGrade)) || (asg && asg.mcReleased) || isTeacherUser(user))) res.mc = { correct: rec.mcScore.correct, total: rec.mcScore.total, pct: Math.round(rec.mcScore.correct / rec.mcScore.total * 100), need: pmv, wrong: (rec.mcScore.wrong || []).map((w) => w.q) };
  return res;
}

/* ---------------- teacher actions ---------------- */
async function listPrefix(prefix) {
  const out = [];
  const res = await store().list({ prefix });
  for (const b of res.blobs || []) out.push(b.key);
  return out;
}

async function adminList(body) {
  if (!goodSlot(body.slot)) return { error: "Unknown assignment" };
  const subs = await Promise.all((await listPrefix("sub:" + body.slot + ":")).map((k) => store().get(k, { type: "json" })));
  const drafts = await Promise.all((await listPrefix("draft:" + body.slot + ":")).map((k) => store().get(k, { type: "json" })));
  const byEmail = {};
  subs.forEach((s) => { if (s) byEmail[s.email] = { email: s.email, name: s.name, period: s.period, submission: s, draft: null }; });
  drafts.forEach((d) => {
    if (!d) return;
    if (!byEmail[d.email]) byEmail[d.email] = { email: d.email, name: d.name, period: d.period, submission: null, draft: d };
    else byEmail[d.email].draft = d;
  });
  // The Bank roster is the source of truth for periods.
  let roster = [];
  try { roster = (await getStore({ name: "bank-points", consistency: "strong" }).get("students", { type: "json" })) || []; } catch (e) { roster = []; }
  roster.forEach((s) => {
    const email = String(s.email || "").toLowerCase();
    if (email && byEmail[email]) { byEmail[email].period = s.period || byEmail[email].period; byEmail[email].rosterName = s.name; }
    // every student in a Python class (1A, 2B) is listed, even before they have saved anything
    else if (email && ["1A", "2B"].indexOf(String(s.period || "").toUpperCase()) > -1) byEmail[email] = { email, name: s.name, rosterName: s.name, period: s.period, submission: null, draft: null };
  });
  return { ok: true, slot: body.slot, students: Object.values(byEmail) };
}

async function adminCounts() {
  const counts = {};
  for (const l of await existingSlots()) counts[l] = (await listPrefix("sub:" + l + ":")).length;
  return { ok: true, counts };
}

async function adminSetLive(body) {
  if (!goodSlot(body.slot) || body.slot === "free") return { error: "Unknown assignment" };
  const rec = await readJSON("assign:" + body.slot, null);
  if (!rec) return { error: "That assignment has not been uploaded yet" };
  rec.live = body.live === true || body.live === "true";
  if (body.ungated !== undefined) rec.ungated = body.ungated === true || body.ungated === "true";
  if (body.hold !== undefined) rec.hold = body.hold === true || body.hold === "true";
  if (body.fresh !== undefined) rec.fresh = body.fresh === true || body.fresh === "true";   /* hold: published and listed, but LOCKED for students until the teacher opens it */
  if (body.commentsCount !== undefined) { const on = body.commentsCount === true || body.commentsCount === "true", mark = (arr) => (Array.isArray(arr) ? arr : []).forEach((c) => { if (on) c.unc = true; else delete c.unc; }); mark(rec.checks); Object.keys(rec.variants || {}).forEach((p) => mark(rec.variants[p].checks)); }
  if (body.submitAny !== undefined) rec.submitAny = body.submitAny === true || body.submitAny === "true";   /* submitAny: students can submit whatever score they earn (no 80 needed) */
  if (body.passMin !== undefined) { if (body.passMin === null || body.passMin === "") delete rec.passMin; else { const pn = Number(body.passMin); if (pn >= 0 && pn <= 100) rec.passMin = pn; } }   /* passMin: percent needed before the next assignment opens */
  if (body.quizFree !== undefined) rec.quizFree = body.quizFree === true || body.quizFree === "true";   /* quizFree: a Quiz that does NOT run in fullscreen or record leaving the page */
  if (body.seq !== undefined) { if (body.seq === null || body.seq === "") delete rec.seq; else if (!isNaN(Number(body.seq))) rec.seq = Number(body.seq); }   /* seq: where it sits in the unit's timeline (8.5 = right after Walkthrough 8) */
  if (body.optional !== undefined) { if (body.optional === true || body.optional === "true") rec.optional = true; else delete rec.optional; }   /* optional: a bonus item (the lesson games). It never blocks the next walkthrough or assignment. */
  if (body.part !== undefined) { if (["assignment", "project", "mission", "quiz", "test"].indexOf(body.part) > -1) rec.part = body.part; else delete rec.part; }
  if (body.points !== undefined && !isNaN(Number(body.points))) rec.points = Math.max(0, Math.min(1000, Number(body.points)));
  await store().setJSON("assign:" + body.slot, rec);
  return { ok: true, slot: body.slot, live: rec.live, hold: rec.hold === true, ungated: rec.ungated === true, quizFree: rec.quizFree === true, submitAny: rec.submitAny === true, passMin: rec.passMin !== undefined ? rec.passMin : null, fresh: rec.fresh === true };
}
async function adminAutograde(body) {
  if (!goodSlot(body.slot)) return { error: "Unknown assignment" };
  const as = await readJSON("assign:" + body.slot, null);
  if (!as || !Array.isArray(as.checks) || !as.checks.length) return { error: "This assignment has no checks to grade with" };
  let graded = 0, keptByHand = 0;
  for (const k of await listPrefix("sub:" + body.slot + ":")) {
    const sub = await store().get(k, { type: "json" }); if (!sub) continue;
    const g = await autoGradeFor(body.slot, sub.code || "", sub.teacher, sub.period, sub.gradeOutput != null ? sub.gradeOutput : sub.output, sub.mcScore);
    if (!g) { if (sub.teacher && sub.teacher.score !== null && sub.teacher.score !== undefined && !sub.teacher.auto) keptByHand++; continue; }
    sub.teacher = g; await store().setJSON(k, sub); graded++;
  }
  return { ok: true, graded, keptByHand };
}
async function adminGrade(body) {
  if (!goodSlot(body.slot)) return { error: "Unknown assignment" };
  const key = "sub:" + body.slot + ":" + enc(String(body.email || "").toLowerCase());
  const rec = await readJSON(key, null);
  if (!rec) return { error: "No submission found" };
  const score = body.score === "" || body.score == null ? null : Number(body.score);
  if (score !== null && (isNaN(score) || score < 0 || score > 1000)) return { error: "Score must be a number" };
  rec.teacher = { score, comment: String(body.comment || "").slice(0, 2000), gradedAt: now() };
  await store().setJSON(key, rec);
  return { ok: true, teacher: rec.teacher };
}

// Teacher-published assignment instructions (drafts live outside the repo; the publish script uploads them).
async function adminSetAssignment(body) {
  if (!goodSlot(body.slot) || body.slot === "free") return { error: "Unknown assignment" };
  const title = String(body.title || "").slice(0, 120), unit = String(body.unit || "").slice(0, 80), num = Math.max(0, Math.min(99, Number(body.num) || 0));
  if (!title || !Array.isArray(body.blocks) || !body.blocks.length) return { error: "Needs a title and blocks" };
  const variants = {};
  if (body.variants && typeof body.variants === "object") Object.keys(body.variants).forEach((p) => { const v = body.variants[p]; if (cleanPeriod(p) && v && Array.isArray(v.blocks)) variants[cleanPeriod(p)] = { blocks: v.blocks, checks: cleanChecks(v.checks), tips: cleanTips(v.tips) }; });
  const mc = Array.isArray(body.mc) ? body.mc.slice(0, 30).map((q) => ({ q: String(q.q || "").slice(0, 600), code: q.code ? String(q.code).slice(0, 1200) : "", choices: (Array.isArray(q.choices) ? q.choices : []).slice(0, 8).map((c) => String(c).slice(0, 300)) })) : null;
  const mcKey = Array.isArray(body.mcKey) ? body.mcKey.slice(0, 30).map((x) => Number(x) | 0) : null;
  const prevAsg = await readJSON("assign:" + body.slot, null);
  const points = Math.max(0, Math.min(1000, Number(body.points) || 0));
  const text = JSON.stringify({ title, unit, num, points, game: hasGame(body.game) ? body.game : undefined, mc, mcKey, mcReleased: !!(prevAsg && prevAsg.mcReleased), autoRun: cleanAutoRun(body.autoRun !== undefined ? body.autoRun : (prevAsg && prevAsg.autoRun)), passMin: prevAsg && prevAsg.passMin !== undefined && prevAsg.passMin !== null ? prevAsg.passMin : undefined, mcOnly: !!body.mcOnly, blocks: body.blocks, checks: cleanChecks(body.checks), tips: cleanTips(body.tips), variants, live: body.live !== false, publishedAt: now() });
  const keep = JSON.parse(text); ["ungated", "quizFree", "submitAny", "seq", "part", "hold", "fresh", "optional"].forEach((k) => { if (prevAsg && prevAsg[k] !== undefined && keep[k] === undefined) keep[k] = prevAsg[k]; });
  if (text.length > 400000) return { error: "That assignment is too big" };
  await store().setJSON("assign:" + body.slot, keep);
  return { ok: true, slot: body.slot, title };
}
async function adminSetMcRelease(body) {
  if (!goodSlot(body.slot)) return { error: "Unknown assignment" };
  const rec = await readJSON("assign:" + body.slot, null);
  if (!rec) return { error: "That assignment is not published" };
  rec.mcReleased = !!body.released;
  await store().setJSON("assign:" + body.slot, rec);
  return { ok: true, slot: body.slot, released: rec.mcReleased };
}
async function adminDeleteAssignment(body) {
  if (!goodSlot(body.slot)) return { error: "Unknown assignment" };
  await store().delete("assign:" + body.slot);
  return { ok: true };
}
/* each student sees an assignment only after submitting the one before it (the first one is open to everyone); the teacher still controls which are published */
/* What kind of item this is. "assignment" is shown to students as a WALKTHROUGH (it walks them through a concept).
   "project" (title starts with Project), "quiz" (title starts with Quiz), "test" (Test or Exam in the title).
   An item can set part: "assignment" | "project" | "quiz" | "test" to override the title rule. */
function slotPart(a) { if (!a) return "assignment"; if (a.part) return a.part; const t = String(a.title || ""); return /^Quiz\b/i.test(t) ? "quiz" : /^Mission\b/i.test(t) ? "mission" : /^(Project|Performance Activity)\b/i.test(t) ? "project" : /\b(Test|Exam)\b/i.test(t) ? "test" : "assignment"; }
const inChain = (a) => { if (a && a.optional === true) return false; const p = slotPart(a); return p === "assignment" || p === "project" || p === "mission"; };   /* a Mission is the game assignment that follows a walkthrough: it opens when the walkthrough reaches its passMin (100) */   /* walkthroughs and projects need 90 to open the next one; quizzes and tests open only when the teacher opens them */
const KIND_NAME = { assignment: "Walkthrough", project: "Project", mission: "Mission", quiz: "Quiz", test: "Test" };
function itemName(id, a) { return slotPart(a) === "assignment" ? "Walkthrough " + (a.num || Number(id.slice(1))) : (String(a.title || "").match(/^(Quiz|Project|Mission|Test|Exam)\s*[\d.]*/i) || [KIND_NAME[slotPart(a)] || "Item"])[0].trim(); }
/* Chronological order inside the dropdown and for unlocking: units in order (Unit 3 before Unit 4), then
   seq if the teacher set one, else a walkthrough's number, else a range in the title ("Quiz 1: 1-8" goes right after Walkthrough 8). */
function orderKey(id, a) {
  const um = /Unit\s*(\d+)/i.exec(String(a.unit || "")), unit = um ? Number(um[1]) : 99, t = String(a.title || "");
  if (a.seq !== undefined && a.seq !== null && a.seq !== "" && !isNaN(Number(a.seq))) return unit * 1000 + Number(a.seq);
  if (slotPart(a) === "assignment") return unit * 1000 + (Number(a.num) || Number(id.slice(1)));
  const r = /(\d+)\s*(?:-|to)\s*(\d+)/i.exec(t.replace(/^\D*\d+\s*:/, "")), own = /(\d+)/.exec(t);
  const rank = { project: 0, mission: 0, quiz: 1, test: 2 }[slotPart(a)] || 0;   /* after the same walkthrough: projects (performance activities) always come before quizzes, then tests */
  return unit * 1000 + (r ? Number(r[2]) + 0.5 : 900) + rank * 0.01 + (own ? Number(own[1]) / 1000 : 0);
}
async function gatedAssignments(user, period) {
  const all = (await publicAssignments(true)).assignments, order = Object.keys(all).sort((a, b) => orderKey(a, all[a]) - orderKey(b, all[b]) || parseInt(a.slice(1), 10) - parseInt(b.slice(1), 10));
  const out = {}, locked = []; const show = (id) => { const v = Object.assign({}, variantFor(all[id], period)); delete v.checks; delete v.variants; delete v.mcKey; v.ord = orderKey(id, all[id]); out[id] = v; };
  if (isTeacherUser(user)) { for (const id of order) show(id); return { ok: true, assignments: out, locked }; }
  /* A NEW walkthrough or project opens only when EVERY earlier one (in chronological order) has passed (90 or more, see UNLOCK).
     One the student has already submitted stays open, so they can keep working on it or go back and raise an earlier score.
     Quizzes are not part of this chain: they open only when the teacher opens them (ungated). */
  let firstFail = null;
  const subs = {}; if (user) await Promise.all(order.map(async (id) => { if (all[id].live !== false && inChain(all[id])) subs[id] = await readJSON("sub:" + id + ":" + enc(user.email), null); }));   /* every submission is read at once, not one slot at a time */
  for (const id of order) {
    const a = all[id]; if (a.live === false) continue;
    if (a.fresh === true) firstFail = null;   /* fresh: a new starting point (e.g. the first walkthrough of a unit opens for everyone, whatever is left in earlier units) */
    const chain = inChain(a);
    const hasSub = chain && firstFail !== null && user ? !!subs[id] : false;
    const held = a.hold === true, open = !held && (a.ungated === true || firstFail === null || hasSub);
    if (open) show(id);
    else if (held && firstFail === null) locked.push({ id, held: true, unit: a.unit || "", part: slotPart(a), ord: orderKey(id, a), title: slotPart(a) === "assignment" ? "" : String(a.title || ""), concept: String(a.title || ""), name: itemName(id, a), num: a.num || Number(id.slice(1)) });
    else { const f = all[firstFail]; locked.push({ id, need: firstFail, unit: a.unit || "", part: slotPart(a), ord: orderKey(id, a), title: slotPart(a) === "assignment" ? "" : String(a.title || ""), concept: String(a.title || ""), name: itemName(id, a), needName: itemName(firstFail, f), needName2: slotPart(f) === "assignment" ? "" : itemName(firstFail, f), num: a.num || Number(id.slice(1)), needNum: f.num || Number(firstFail.slice(1)), needPass: passMinOf(f), held }); }
    if (chain && firstFail === null && !(user && (await subPassed(id, user.email, { sub: subs[id], asg: a })))) firstFail = id;
  }
  return { ok: true, assignments: out, locked };
}
async function publicAssignments(all) {
  const out = {};
  const slots = new Set((await listPrefix("assign:")).map((k) => k.slice(7))); repoSlots().forEach((x) => slots.add(x));
  const got = await Promise.all([...slots].map(async (slot) => [slot, withPySettings(slot, await store().get("assign:" + slot, { type: "json" }))]));   /* all the records are read at once */
  for (const [slot, v] of got) { if (v && (all || v.live !== false)) { if (!all) { delete v.checks; delete v.mcKey; } out[slot] = v; } }
  return { ok: true, assignments: out };
}

async function adminDelete(body) {
  if (!goodSlot(body.slot)) return { error: "Unknown assignment" };
  const email = enc(String(body.email || "").toLowerCase());
  if (!email) return { error: "Missing email" };
  const subKey = "sub:" + body.slot + ":" + email, draftKey = "draft:" + body.slot + ":" + email;
  const hadSub = !!(await readJSON(subKey, null)), hadDraft = !!(await readJSON(draftKey, null));
  if (hadSub) await store().delete(subKey);
  if (body.draft && hadDraft) await store().delete(draftKey);
  if (!hadSub && !(body.draft && hadDraft)) return { error: "Nothing to delete" };
  return { ok: true };
}


/* ---------- automatic score (same rules the grading page uses; the rules never leave the server) ---------- */
function splitCode(code) {
  const comments = [], codeOnly = [], notes = [];
  const PROSE = /(?:^|\s)(?:the|is|are|was|a|an|to|of|it|that|this|so|because|when|means|makes|stores|asks|checks|says|gives|shows|changed|different)(?=[\s,.:;!?]|$)/i;
  const codeLike = (t) => !PROSE.test(t) && /^\s*([A-Za-z_]\w*(\[[^\]]*\])?\s*([-+*\/%]?=[^=]|\()|[A-Za-z_]\w*\.\w+\(|(if|elif|for|while|def|return|import|from|else|try|except|print|input)\b)/.test(t);
  String(code || "").split("\n").forEach((line) => {
    let q = "", cut = -1;
    for (let i = 0; i < line.length; i++) { const ch = line.charAt(i); if (q) { if (ch === "\\") i++; else if (ch === q) q = ""; } else if (ch === '"' || ch === "'") q = ch; else if (ch === "#") { cut = i; break; } }
    if (cut < 0) codeOnly.push(line);
    else {
      codeOnly.push(line.slice(0, cut)); const ctext = line.slice(cut + 1); comments.push(ctext);
      ctext.split("#").forEach((p, pi) => { if (p.trim() && !(pi === 0 && codeLike(p))) notes.push(p); });
    }
  });
  return { comments, notes, code: codeOnly.join("\n") };
}

/* where in the student's code a missing check belongs (sent with the "still missing" list so the editor can highlight it).
   Placement checks (note above / below / at the end of a line) are found from the shape of their pattern; the rest point to
   the spot just after the last line of the nearest earlier check that is already met. */
const ABOVE_SEP = "[ \\t]*\\S[^\\n]*\\n(?:[ \\t]*\\n)*[ \\t#]*", BELOW_SEP = "[^\\n]*\\n(?:[ \\t]*\\n)*[ \\t]*#(?:(?!", EOL_SUF = "[^\\n#]*#[ \\t]*\\S", EOL2_SUF = "[ \\t]*#[ \\t]*\\S";
function lineAt(text, idx) { let n = 1; for (let i = 0; i < idx && i < text.length; i++) if (text.charCodeAt(i) === 10) n++; return n; }
function matchLines(re, flags, text) {
  const out = []; let m; const rx = new RegExp(re, "g" + flags.replace(/g/g, ""));
  while ((m = rx.exec(text)) && out.length < 200) { out.push({ start: lineAt(text, m.index), end: lineAt(text, m.index + Math.max(0, m[0].length - 1)) }); if (m[0].length === 0) rx.lastIndex++; }
  return out;
}
function placementOf(c) {
  const re = String(c.re || ""); let kind = "", code = "";
  if (re.indexOf("^[ \\t]*#(?:(?!") === 0 && re.lastIndexOf(ABOVE_SEP) > 0) { kind = "above"; code = re.slice(re.lastIndexOf(ABOVE_SEP) + ABOVE_SEP.length); }
  else if (re.indexOf(BELOW_SEP) > 0 && /\\S\[\^\\n\]\*$/.test(re)) { kind = "below"; code = re.slice(0, re.indexOf(BELOW_SEP)); }
  else if (re.slice(-EOL_SUF.length) === EOL_SUF) { kind = "eol"; code = re.slice(0, -EOL_SUF.length); }
  else if (re.slice(-EOL2_SUF.length) === EOL2_SUF) { kind = "eol"; code = re.slice(0, -EOL2_SUF.length); }
  return kind && code ? { kind, code } : null;
}
const stepOf = (c) => { const m = /^(?:Step|Trace) (\d+)/.exec((c && c.label) || ""); return m ? +m[1] : 0; };
const isTitleCheck = (c) => /title" comment$/.test((c && c.label) || "");
/* ctx = { st: the step of this check, steps: { n: { first, last } } = where each step's code sits, lastMet } */
function hintFor(c, code, flags, ctx, n) {
  const pl = placementOf(c), st = ctx.st;
  try {
    if (pl && c.where !== "comments" && c.where !== "notes") {
      const anchors = matchLines(pl.code, flags, code).map((x) => (pl.kind === "below" ? x.start : x.end));
      if (!anchors.length) return { k: "need" };
      const done = {}; matchLines(c.re, flags, code).forEach((x) => { done[pl.kind === "above" ? x.end : x.start] = 1; });
      const lines = anchors.filter((a, i) => !done[a] && anchors.indexOf(a) === i).slice(0, 8);
      if (lines.length) return { k: pl.kind, lines };
    }
    if (st && isTitleCheck(c)) {
      // the step comment exists but is missing its title (or is not written the way the box asks): point at that line
      const half = matchLines("^[ \\t]*#[ \\t]*(?:step|trace)[ \\t]*" + st + "\\b[^\\n]*", "mi", code);
      if (half.length) return { k: "fix", lines: half.map((x) => x.start).slice(0, 3) };
      const r = ctx.steps[st];
      if (r) return { k: "add", after: Math.max(0, r.first - 1) };           // just above the first line of this step's code
      let prev = 0; Object.keys(ctx.steps).forEach((k2) => { if (+k2 < st) prev = Math.max(prev, ctx.steps[k2].last); });
      return { k: "add", after: prev };
    }
    if (n > 0 && c.where !== "comments" && c.where !== "notes") { const own = matchLines(c.re, flags, code); if (own.length) return { k: "add", after: own[own.length - 1].end }; }
    if (st) {
      const r = ctx.steps[st];
      if (r) return { k: "add", after: r.last };                              // after the last line of this step's code so far
      let prev = 0; Object.keys(ctx.steps).forEach((k2) => { if (+k2 < st) prev = Math.max(prev, ctx.steps[k2].last); });
      return { k: "add", after: prev };                                       // else after the previous step's code
    }
  } catch (e) {}
  return { k: "add", after: ctx.lastMet };
}
const NOTE_RE = "(?:(?![ \\t]*(?:print\\(|[A-Za-z_]\\w*(?:\\[[^\\]]*\\])?[ \\t]*[-+*/%]?=[^=]|[A-Za-z_][\\w.]*\\([^)\\n]*\\)[ \\t]*$|if |for |while ))|(?=[^\\n]*[ \\t](?:the|is|are|was|a|an|to|of|it|that|this|so|because|when|means|makes|stores|asks|checks|says|gives|shows|changed|different)(?=[ \\t,.:;!?]|$)))";
/* A comment counts when it is on the line it belongs to, or within two lines above or below it (students put the same comment in different places). */
function placementCount(c, flags, text) {
  const pl = placementOf(c); if (!pl || c.where === "comments" || c.where === "notes") return 0;
  const alt = [
    "^[ \\t]*#" + NOTE_RE + "[ \\t]*\\S[^\\n]*\\n(?:[^\\n]*\\n){0,2}[ \\t#]*" + pl.code,
    pl.code + "[^\\n]*\\n(?:[^\\n]*\\n){0,2}[ \\t]*#" + NOTE_RE + "[ \\t]*\\S[^\\n]*",
    pl.code + "[^\\n#]*#[ \\t]*\\S"
  ];
  let best = 0;
  alt.forEach((re) => { try { const m = text.match(new RegExp(re, "g" + flags.replace(/[mM]/g, "") + "m")); best = Math.max(best, m ? m.length : 0); } catch (e) {} });
  return best;
}
/* Grade = how many of the steps (instruction checkboxes) were completed. Every checkbox that has checks counts the same; a checkbox's credit is the average of its checks' credit. */
function tidySpaces(code) { return String(code || "").replace(/\r/g, "").replace(/\([ \t]+/g, "(").replace(/[ \t]+\)/g, ")"); }
/* Stretch (extra credit) checks have bonus: true. They never change the percent (that is only the regular checks); they add up to a bonus of points that counts once the regular work is 100%. */
function scoreCode(checks, code, output) {
  const list = Array.isArray(checks) ? checks : [], bonus = list.filter((c) => c && c.bonus);
  if (!bonus.length) return scoreCore(list, code, output);
  const r = scoreCore(list.filter((c) => !(c && c.bonus)), code, output), b = scoreCore(bonus.map((c) => Object.assign({}, c, { bonus: undefined })), code, output);
  const max = bonus.reduce((t, c) => t + (c.pts || 1), 0), lost = b.missing.reduce((t, m) => t + (m.pts || 1), 0);
  r.boxes = Object.assign({}, b.boxes, r.boxes);   /* the stretch steps show their progress badges too */
  r.bonus = { earned: Math.max(0, max - lost), max, missing: b.missing };
  return r;
}
/* A block of triple quotes that starts its own line (""" ... """) is a comment too: rewrite it as # lines so every check reads it that way.
   A string that is part of code (msg = """...) and a block that is never closed are left alone. The number of lines does not change. */
function quotesToComments(code) {
  const lines = code.split("\n");
  const mark = (t) => (!t.trim() ? "" : t.trim().charAt(0) === "#" ? t : "# " + t);   // the same shape Ctrl + / makes
  let inString = "";   // inside a multi-line string that is part of the code
  for (let i = 0; i < lines.length; i++) {
    const open = inString ? null : /^([ \t]*)("""|''')(.*)$/.exec(lines[i]);
    if (!open) {
      const tokens = lines[i].match(/\\.|"""|'''|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|#|[^]/g) || [];
      for (const t of tokens) {
        if (inString) { if (t === inString) inString = ""; }
        else if (t === '"""' || t === "'''") inString = t;
        else if (t === "#") break;
      }
      continue;
    }
    const q = open[2];
    let j = i, tail = open[3], end = tail.indexOf(q);
    while (end < 0 && j + 1 < lines.length) { tail = lines[++j]; end = tail.indexOf(q); }
    if (end < 0) break;
    if (!/^[ \t]*(#.*)?$/.test(tail.slice(end + 3))) { i = j; continue; }
    for (let k = i; k <= j; k++) {
      let t = lines[k];
      if (k === i) t = open[1] + t.slice(open[1].length + 3).replace(/^[ \t]+/, "");
      if (k === j) { const at = t.indexOf(q); t = t.slice(0, at) + t.slice(at + 3); }
      lines[k] = mark(t.replace(/[ \t]+$/, ""));
    }
    i = j;
  }
  return lines.join("\n");
}
/* The exam symbols count the same as the typed ones in a comment line (pasted pseudocode). In real code they stay as typed: Python cannot run them. */
const examSymbols = (code) => code.replace(/^[ 	]*#.*$/gm, (l) => l.replace(/≥/g, ">=").replace(/≤/g, "<=").replace(/≠/g, "!=").replace(/←/g, "<-"));
function scoreCore(checks, code, output) {
  code = examSymbols(quotesToComments(tidySpaces(code)));
  /* unc: this assignment lets students comment out finished work, so a commented-out line of code still counts. Checks about code are scored on a copy with the comment marks stripped; checks about comments (their pattern has a #, or where is comments/notes) see the text as typed */
  const sp0 = splitCode(code), text0 = String(code || "");
  const uncOn = checks.some((c) => c.unc), codeU = uncOn ? code.split("\n").map((l) => l.replace(/^([ \t]*)#+[ \t]?/, "$1")).join("\n") : code;
  const spU = uncOn ? splitCode(codeU) : sp0, textU = String(codeU || "");
  const sp = sp0, text = text0; let passed = 0, credit = 0, possible = 0; const missing = []; let lastMet = 0; const boxes = {};
  // pass 1: how many times each check is found, and (for met checks) the lines it matched
  const pre = checks.map((c) => {
    let n = 0, ml = []; const flags = String(c.flags || "").replace(/g/g, "");
    const useU = !!c.unc && c.where !== "comments" && c.where !== "notes" && String(c.re || "").indexOf("#") < 0, sp = useU ? spU : sp0, text = useU ? textU : text0;
    try {
      if (c.where === "comments" || c.where === "notes") { const re = new RegExp(c.re, flags); (c.where === "notes" ? sp.notes : sp.comments).forEach((l) => { if (re.test(l)) n++; }); }
      else if (/^A # (Step|Trace) N/.test(c.label || "") && Array.isArray(c.box)) {
        /* the "# Step N" heading comments: a heading that sits on two lines in a row (like "# Step 6: Tip calculator" then "# Tip calculator") counts once, so a stray extra line cannot fill in for a step that has no comment yet */
        const re = new RegExp(c.re, flags.replace(/m/g, "")); let prev = false;
        text.split(String.fromCharCode(10)).forEach((ln) => { if (!ln.trim()) return; const hit = re.test(ln); if (hit && !prev) n++; prev = hit; });
      }
      else if (c.where === "output") { const m = String(output || "").match(new RegExp(c.re, "g" + flags)); n = m ? m.length : 0; }   /* what the program printed on its last run */
      else { const m = (c.where === "code" ? sp.code : text).match(new RegExp(c.re, "g" + flags)); n = m ? m.length : 0; }
      if (n >= c.min && c.where !== "comments" && c.where !== "notes" && c.where !== "output") ml = matchLines(c.re, flags, text);
    } catch (e) { n = 0; }
    return { c, n, ml, flags };
  });
  // where each step's code sits: the first and last line matched by any met check of that step (not counting the step comment itself)
  const steps = {};
  pre.forEach((p) => { const st = stepOf(p.c); if (!st || !p.ml.length || isTitleCheck(p.c)) return; const r = steps[st] || (steps[st] = { first: 1e9, last: 0 }); p.ml.forEach((x) => { r.first = Math.min(r.first, x.start); r.last = Math.max(r.last, x.end); }); });
  pre.forEach((p) => { if (p.ml.length) lastMet = Math.max(lastMet, p.ml[p.ml.length - 1].end); });
  // pass 2: per-checkbox credit (each check counts the same inside its checkbox), and the missing list with hints
  pre.forEach((p) => {
    const c = p.c, n = p.n, w = c.pts || 1, frac = Math.min(1, n / c.min), housekeeping = /^Earlier work kept/i.test(c.label || "");
    if (!housekeeping) { possible += w; credit += w * frac; }
    if (!housekeeping && c.box !== undefined && c.box !== null) { const bl = Array.isArray(c.box) ? c.box : [c.box]; bl.forEach((bx, j) => { /* a check shared by several checkboxes (one per step) is split up: the first box needs its share of the matches, the second box twice that, and so on */ const need = bl.length > 1 ? Math.max(1, Math.ceil(c.min * (j + 1) / bl.length)) : c.min, fj = Math.min(1, n / need); const o = boxes[bx] || (boxes[bx] = { t: 0, m: 0, e: 0, p: 0, f: 0 }); o.t++; o.p += w; o.e += w * fj; o.f += fj; if (n >= need) o.m++; }); }
    if (n >= c.min) passed++;
    else if (!housekeeping) missing.push({ label: c.label, box: c.box, have: Math.min(n, c.min - 1), need: c.min, pts: w, hint: hintFor(c, text, p.flags, { st: stepOf(c), steps, lastMet }, n) });
  });
  const ids = Object.keys(boxes).map(Number).sort((x, y) => x - y);
  let sum = 0, done = 0; const notDone = [];
  ids.forEach((id) => { const v = boxes[id].f / boxes[id].t; sum += v; if (v >= 0.999) done++; else notDone.push(id); });
  let pct = ids.length ? Math.round(sum * 100 / ids.length) : (possible ? Math.round(credit * 100 / possible) : null);
  if (pct !== null && pct >= 100 && missing.length) pct = 99;   // 100 means every check is met, never just rounded up
  return { passed, total: checks.length, missing, boxes, pct, doneBoxes: done, totalBoxes: ids.length, notDone };
}
async function liveScore(body) {
  if (!goodSlot(body.slot) || body.slot === "free") return { ok: true, pct: null };
  const code = String(body.code == null ? "" : body.code);
  if (code.length > 15000) return { ok: true, pct: null, tooLong: true };
  const rec = variantFor(withPySettings(body.slot, await readJSON("assign:" + body.slot, null)), cleanPeriod(body.period));
  if (!rec || !Array.isArray(rec.checks) || !rec.checks.length) return { ok: true, pct: null };
  if (rec.live === false && !isAdmin(body) && !(body.credential && isTeacherUser(await verifyGoogleToken(body.credential)))) return { ok: true, pct: null };
  const r = scoreCode(rec.checks, code, String(body.output == null ? "" : body.output).slice(-8000));
  return { ok: true, need: rec.submitAny === true ? 0 : PASS, unlock: passMinOf(rec), pct: r.pct, passed: r.passed, total: r.total, missing: r.missing, boxes: r.boxes, bonus: r.bonus };
}

/* ---------------- Mission games (python/games/play.html) ----------------
   A Mission can be a GAME instead of code: the record has game: "bomb" | "dns" | "storm" | "packets" | "cast".
   The questions are made here from a random seed (netlify/functions/gamebank.js) and the answers are checked here, so the student's browser never has the answers.
   A run is 10 rounds; 3 wrong answers end it. Score = right / 10 x 100. The best run is saved as the student's score on the mission, so passMin (90) opens the next walkthrough. */
const GAME_RUN_MS = 3 * 3600 * 1000;
const publicQ = (x, preview, mode) => { const q = mode === "challenge" ? challengeQ(x.q) : x.q; return preview ? Object.assign({}, q, { sol: { answer: x.a, why: x.why } }) : q; };   /* only the teacher preview sees the solution */
async function gameAccess(body, user) {
  const slot = body.slot;
  if (!goodSlot(slot) || slot === "free") return { error: "Unknown mission" };
  const asg = withPySettings(slot, await readJSON("assign:" + slot, null));
  if (!asg || !asg.game || !hasGame(asg.game)) return { error: "That mission is not a game." };
  if (isAdmin(body) || isTeacherUser(user)) return { asg, preview: true };   /* the teacher can play any game; nothing is saved */
  if (!user && guestOk(body)) { if (asg.live === false || asg.hold === true) return { error: "That mission is not open yet. Your teacher will open it when it is time." }; return { asg, preview: true, guest: true }; }   /* a guest can play any OPEN game; a game the teacher has locked stays locked for guests too. Nothing is saved */
  if (!user) return { error: "Please sign in with your school Google account.", needLogin: true };
  if (await closedToStudent(slot, user)) return { error: "That mission is not open yet. Your teacher will open it when it is time." };
  const open = await gatedAssignments(user, cleanPeriod(body.period));
  if (!open.assignments[slot]) { const L = open.locked.find((x) => x.id === slot); return { error: L && L.needName ? "This mission is locked. Finish " + L.needName + " first." : "This mission is locked." }; }
  return { asg, preview: false };
}
async function gameBest(slot, email) { const sub = await readJSON("sub:" + slot + ":" + enc(email), null); return sub && sub.game ? { best: sub.game.best, runs: sub.game.runs, last: sub.game.last, bestLearn: sub.game.bestLearn === undefined ? null : sub.game.bestLearn, bestChallenge: sub.game.bestChallenge === undefined ? null : sub.game.bestChallenge } : { best: null, runs: 0, last: null, bestLearn: null, bestChallenge: null }; }
async function gameStart(body, user) {
  const acc = await gameAccess(body, user); if (acc.error) return acc;
  const seed = crypto.getRandomValues(new Uint32Array(1))[0] >>> 0, id = crypto.randomUUID().replace(/-/g, "");
  const mode = isAdventure(acc.asg.game) ? (body.mode === "learn" ? "learn" : "challenge") : "";   /* adventures only: "learn" teaches as you play, "challenge" gives no help */
  const run = { id, slot: body.slot, email: user ? user.email : "preview", name: user ? user.name : (acc.guest ? "Guest" : "Teacher preview"), period: cleanPeriod(body.period), game: acc.asg.game, seed, mode, n: 0, correct: 0, strikes: 0, done: false, over: false, preview: acc.preview, guest: !!acc.guest, startedAt: now() };
  await store().setJSON("grun:" + id, run);
  return Object.assign({ ok: true, runId: id, game: run.game, title: GAMES[run.game].title, rounds: roundsOf(run.game), strikes: strikesOf(run.game, mode), mode, n: 0, preview: acc.preview, guest: !!acc.guest, question: publicQ(makeQuestion(run.game, seed, 0), acc.preview && !acc.guest, mode) }, acc.preview ? {} : await gameBest(body.slot, user.email));
}
async function gameFinish(run) {
  const pct = Math.round(run.correct / roundsOf(run.game) * 100);
  if (run.preview) return { pct, best: null, saved: false };
  const key = "sub:" + run.slot + ":" + enc(run.email), prev = await readJSON(key, null);
  const g = Object.assign({ runs: 0, best: 0 }, prev && prev.game);
  g.runs++; g.last = pct; g.best = Math.max(g.best, pct); g.lastAt = now();
  if (run.mode) { const k = run.mode === "learn" ? "bestLearn" : "bestChallenge"; g[k] = Math.max(g[k] || 0, pct); g.lastMode = run.mode; }
  const handGraded = prev && prev.teacher && !prev.teacher.game && prev.teacher.score !== null && prev.teacher.score !== undefined && prev.teacher.score !== "";   /* a score the teacher typed in by hand is never replaced */
  const rec = Object.assign({}, prev || {}, {
    email: run.email, name: run.name, period: run.period || (prev && prev.period) || "", slot: run.slot, mode: "python", code: (prev && prev.code) || "", output: "",
    submittedAt: now(), firstSubmittedAt: (prev && (prev.firstSubmittedAt || prev.submittedAt)) || now(), count: (prev && prev.count ? prev.count : 0) + 1, game: g,
    teacher: handGraded ? prev.teacher : { score: g.best, comment: "Mission game: best " + g.best + "% in " + g.runs + " run" + (g.runs > 1 ? "s" : "") + (g.bestLearn !== undefined || g.bestChallenge !== undefined ? " (learn mode best " + (g.bestLearn === undefined ? "none" : g.bestLearn + "%") + ", challenge mode best " + (g.bestChallenge === undefined ? "none" : g.bestChallenge + "%") + ")" : ""), gradedAt: now(), game: true }
  });
  await store().setJSON(key, rec);
  return { pct, best: g.best, runs: g.runs, saved: true };
}
async function gameAnswer(body, user) {
  const runId = String(body.runId || "").replace(/[^a-f0-9]/g, "");
  const run = runId ? await readJSON("grun:" + runId, null) : null;
  if (!run) return { error: "That game was not found. Start a new one." };
  if (run.preview ? !(isAdmin(body) || isTeacherUser(user) || guestOk(body)) : !user || user.email !== run.email) return { error: "That is not your game." };
  if (run.done) return { error: "That game is already over." };
  if (Number(body.n) !== run.n) return { error: "That answer is out of order.", n: run.n };
  if (Date.now() - Date.parse(run.startedAt) > GAME_RUN_MS) return { error: "That game ran too long. Start a new one." };
  const cur = makeQuestion(run.game, run.seed, run.n), right = checkAnswer(run.game, cur.a, body.answer);
  if (right) run.correct++; else run.strikes++;
  run.n++; run.over = run.strikes >= strikesOf(run.game, run.mode); run.done = run.over || run.n >= roundsOf(run.game);
  await store().setJSON("grun:" + run.id, run);
  const out = { ok: true, correct: right, why: cur.why, n: run.n, correctCount: run.correct, strikes: run.strikes, over: run.over, done: run.done };
  if (run.done) out.final = await gameFinish(run); else out.next = publicQ(makeQuestion(run.game, run.seed, run.n), run.preview && !run.guest, run.mode);
  return out;
}

/* ---------------- request handler ---------------- */
export default async (req) => {
  const ok = (obj) => new Response(JSON.stringify(obj), { status: 200, headers: JSON_HEADERS });
  try {
    if (req.method === "GET") return ok({ ok: true, service: "pycode" });
    if (req.method !== "POST") return ok({ error: "Unsupported method" });
    let body;
    try { body = await req.json(); } catch (e) { return ok({ error: "Malformed request" }); }
    const action = body.action;

    if (["adminList", "adminCounts", "adminGrade", "adminDelete", "adminSetAssignment", "adminSetMcRelease", "adminDeleteAssignment", "adminAssignments", "adminAutograde", "adminSetLive", "adminActivity", "adminRecent"].indexOf(action) > -1) {
      if (!isAdmin(body)) return ok({ error: "Invalid PIN" });
      if (action === "adminList") return ok(await adminList(body));
      if (action === "adminCounts") return ok(await adminCounts());
      if (action === "adminDelete") return ok(await adminDelete(body));
      if (action === "adminAssignments") return ok(await publicAssignments(true));
      if (action === "adminSetAssignment") return ok(await adminSetAssignment(body));
      if (action === "adminSetMcRelease") return ok(await adminSetMcRelease(body));
      if (action === "adminDeleteAssignment") return ok(await adminDeleteAssignment(body));
      if (action === "adminAutograde") return ok(await adminAutograde(body));
      if (action === "adminSetLive") return ok(await adminSetLive(body));
      if (action === "adminActivity") return ok(await adminActivity(body));
      if (action === "adminRecent") return ok(await adminRecent(body));
      return ok(await adminGrade(body));
    }

    if (action === "assignments") return ok(await gatedAssignments(body.credential ? await verifyGoogleToken(body.credential) : null, cleanPeriod(body.period)));
    if (action === "score") return ok(await liveScore(body));
    if (action === "gameStart" || action === "gameAnswer" || action === "gameState") {
      const gu = body.credential ? await verifyGoogleToken(body.credential) : null;
      if (!gu && !isAdmin(body) && !guestOk(body)) return ok({ error: "Please sign in with your school Google account.", needLogin: true });
      if (action === "gameStart") return ok(await gameStart(body, gu));
      if (action === "gameAnswer") return ok(await gameAnswer(body, gu));
      const acc = await gameAccess(body, gu); if (acc.error) return ok(acc);
      return ok(Object.assign({ ok: true, game: acc.asg.game, title: acc.asg.title, preview: acc.preview, guest: !!acc.guest }, gu && !acc.preview ? await gameBest(body.slot, gu.email) : {}));
    }
    const user = await verifyGoogleToken(body.credential);
    if (!user) return ok({ error: "Please sign in with your school Google account.", needLogin: true });
    if (action === "mine") return ok(await mine(body, user));
    if (action === "mySlots") return ok(await mySlots(user));
    if (action === "saveDraft") return ok(await saveDraft(body, user));
    if (action === "history") return ok(await myHistory(body, user));
    if (action === "submit") return ok(await submit(body, user));
    if (action === "gradeQuiz") return ok(await gradeQuiz(body, user));
    if (action === "quizLeave") return ok(await quizLeave(body, user));
    return ok({ error: "Unknown action" });
  } catch (err) {
    return new Response(JSON.stringify({ error: "Server error: " + err.message }), { status: 500, headers: JSON_HEADERS });
  }
};
