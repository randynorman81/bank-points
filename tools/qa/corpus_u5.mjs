// Writes tools/qa/_corpus_u5.json: every student-facing string of Unit 5 walkthroughs (a29-a34) and assignments (a151-a156).
// Walkthroughs come from the live list (QA_CACHE json, see mkcache_u34.mjs); assignments from teacher-settings/python-records.js.
import fs from "fs";
const root = "/Users/randynorman/bank-points/";
const mod = await import(root + "teacher-settings/python-editor.js");
const { PY_RECORDS } = await import(root + "teacher-settings/python-records.js");
const live = JSON.parse(fs.readFileSync(process.env.QA_CACHE || "/private/tmp/claude-501/assign_live4.json", "utf8")); const L = live.assignments || live;
const pub = JSON.parse(fs.readFileSync(root + "tools/guides/work/src/pub.json", "utf8")); const P = pub.assignments || pub;
const out = []; const add = (src, t) => { if (typeof t === "string" && t.trim()) out.push({ src, t }); };
const skip = new Set(["re", "flags", "label", "id", "game", "sol", "ex", "expect", "pieces", "valid", "checks", "mcKey", "slot", "ins", "autoRun", "refs", "unit", "title_"]);
function walk(o, src, inCode) {
  if (typeof o === "string") return add(src, o);
  if (Array.isArray(o)) return o.forEach((x) => walk(x, src));
  if (o && typeof o === "object") for (const [k, v] of Object.entries(o)) { if (skip.has(k)) continue; if (k === "code") { add(src + " [code]", String(v)); continue; } walk(v, src + (k === "p" || k === "make" || k === "h" ? "" : "." + k)); }
}
const wt = {}; for (const n of [29, 30, 31, 32, 33, 34]) wt["a" + n] = L["a" + n];
const rec = {}; for (const n of [151, 152, 153, 154, 155, 156]) rec["a" + n] = PY_RECORDS["a" + n];
for (const [s, r] of Object.entries(Object.assign({}, wt, rec))) { add(s + " title", r.title); (r.blocks || []).forEach((b, i) => walk(b, s + " block " + i)); for (const [tid, t] of Object.entries(r.tips || {})) { add(s + " tip " + tid + " title", t.title); walk(t.sections, s + " tip " + tid); } for (const q of r.mc || []) { add(s + " quiz", q.q); (q.choices || []).forEach((c) => add(s + " quiz choice", c)); } }
fs.writeFileSync(root + "tools/qa/_corpus_u5.json", JSON.stringify(out)); console.log("strings:", out.length, "| walkthroughs:", Object.keys(wt).length, "| assignments:", Object.keys(rec).length);
