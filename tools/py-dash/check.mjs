/* Py Dash checks. Run from anywhere:  node tools/py-dash/check.mjs
   1. Every question that shows code is run through python3, and the real output must match
      the answer marked correct.
   2. Every level is played by a search that tries jump / no-jump at each grounded step, and
      must reach the finish line. That proves the layout (and its gates) can be beaten. */
import fs from "node:fs";
import vm from "node:vm";
import { execFileSync } from "node:child_process";

const here = new URL(".", import.meta.url);
const read = (f) => fs.readFileSync(new URL(f, here), "utf8");
for (const f of ["engine.js", "questions.js", "levels.js"]) vm.runInThisContext(read(f), { filename: f });

const E = globalThis.PY_ENGINE;
const Q = globalThis.PY_QUESTIONS;
const LEVELS = globalThis.PY_LEVELS;
let bad = 0;

/* ---------- 1. the Python answers ---------- */
const py = (code, stdin) => {
  try {
    return { out: execFileSync("python3", ["-c", code], { encoding: "utf8", input: stdin || "" }).trim() };
  } catch (e) {
    return { err: String(e.stderr || e.message) };
  }
};
const norm = (s) => String(s).trim().split(/\s+/).join(" ");

let runCount = 0;
let proseChecked = 0;
for (const topic of Object.keys(Q)) {
  Q[topic].forEach((q, i) => {
    const tag = topic + "[" + i + "]";
    if (q.opts.length !== 2) { console.log("BAD", tag, "needs exactly 2 options"); bad++; }
    if (q.correct !== 0 && q.correct !== 1) { console.log("BAD", tag, "correct must be 0 or 1"); bad++; }
    if (!q.why || !q.prompt) { console.log("BAD", tag, "needs a prompt and a why"); bad++; }
    if (!q.run) return;
    runCount++;
    const res = py(q.run.code, q.run.stdin);
    if (q.run.out !== undefined) {
      const got = norm(res.out || "");
      const want = norm(q.run.out);
      if (got !== want) { console.log("WRONG OUTPUT", tag, JSON.stringify(got), "!=", JSON.stringify(want)); bad++; }
      /* match:false marks a question whose options are prose about the code, not its literal output */
      if (q.match === false) proseChecked++;
      else if (!norm(q.opts[q.correct]).includes(want)) { console.log("ANSWER MISMATCH", tag, "correct option is", JSON.stringify(q.opts[q.correct]), "but Python prints", JSON.stringify(want)); bad++; }
    } else if (q.run.err) {
      if (!res.err || !res.err.includes(q.run.err)) { console.log("EXPECTED", q.run.err, "for", tag, "got", res.err ? res.err.split("\n")[0] : "no error"); bad++; }
      if (q.match === false) proseChecked++;
      else if (!q.opts[q.correct].includes(q.run.err)) { console.log("ANSWER MISMATCH", tag, "correct option is", JSON.stringify(q.opts[q.correct])); bad++; }
    }
  });
}

/* ---------- 2. every level can be finished ---------- */
const MAX_STATES = 900;

function solve(level) {
  E.prepare(level);
  const steps = Math.ceil((level.length + 24) / (E.BASE * level.speed * E.DT));
  let states = [{ s: E.create(level) }];
  let best = { x: 0, why: "" };
  for (let i = 0; i < steps; i++) {
    const seen = new Map();
    for (const st of states) {
      for (const hold of [false, true]) {
        const c = E.copy(st.s);
        c.hold = hold;
        c.buffer = hold && !st.s.hold;
        E.step(level, c, []);
        if (c.x > best.x) best = { x: c.x, why: "wall" };
        if (c.won) return { ok: true, at: i };
        if (c.dead) {
          if (c.x >= best.x - 2) best = { x: c.x, why: c.why };
          continue;
        }
        const key = Math.round(c.y * 32) + "|" + (c.ground ? 1 : 0) + "|" + (c.vy > 0.5 ? 2 : c.vy < -0.5 ? -2 : 0) + "|" + (hold ? 1 : 0);
        if (!seen.has(key)) seen.set(key, c);
      }
    }
    states = [...seen.values()].slice(0, MAX_STATES).map((s) => ({ s }));
    if (!states.length) return { ok: false, at: best.x, why: best.why };
  }
  return { ok: false, at: best.x, why: best.why };
}

for (const level of LEVELS) {
  const t0 = Date.now();
  const res = solve(level);
  const ms = Date.now() - t0;
  const gems = level.objects.filter((o) => o.t === "gem").length;
  const line = res.ok ? "PASS" : "FAIL";
  console.log(line, level.name, "-", level.length, "blocks,", level.gates.length, "gates,", gems, "gems,", ms + "ms");
  if (!res.ok) { console.log("     could not finish: stuck around block", Math.round(res.at || 0), "by", res.why || "?"); bad++; }
  if (level.gates.length === 0) { console.log("     no gates"); bad++; }
  if (gems !== 3) { console.log("     expected 3 gems, found", gems); bad++; }
}

/* ---------- 3. the question bank is big enough for the gates ---------- */
const used = {};
for (const level of LEVELS) for (const g of level.gates) used[g.q.prompt + g.q.code] = (used[g.q.prompt + g.q.code] || 0) + 1;
for (const [k, n] of Object.entries(used)) if (n > 1) console.log("note: one question is used", n, "times across levels");

const optionSplit = { A: 0, B: 0 };
for (const topic of Object.keys(Q)) for (const q of Q[topic]) optionSplit[q.correct === 0 ? "A" : "B"]++;
console.log("questions:", Object.values(Q).reduce((n, a) => n + a.length, 0), "| answer split A/B:", optionSplit.A + "/" + optionSplit.B, "| python-checked:", runCount, "(" + proseChecked + " with prose options)");

console.log(bad === 0 ? "\nALL CHECKS PASSED" : "\n" + bad + " PROBLEM(S)");
process.exit(bad === 0 ? 0 : 1);
