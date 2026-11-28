// Builds the Karel Parsons puzzles (ist/unit-2/practice-data.js) from the lab solutions. A puzzle = the lines of a verified solution, shuffled, plus 2 wrong lines;
// the student orders N lines; the answer is right when the program, run in Karel's world, ends exactly like the reference. Every wrong line is checked to change the result.
import fs from "fs"; import path from "path"; import { fileURLToPath, pathToFileURL } from "url";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
new Function(fs.readFileSync(path.join(ROOT, "ist/karel/engine.js"), "utf8")).call(globalThis); const K = globalThis.KarelEngine;
const KEY = (await import(pathToFileURL(path.join(ROOT, "netlify/functions/istlab-key.js")).href)).default;
const rng = (seed) => { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; };
const opts = (R) => ({ superKarel: !!R.superKarel, allowLoose: !!R.allowLoose, maxSteps: 30000, maxCommands: 3000 });
const MUT = [[/turnLeft\(\);/, "move();"], [/move\(\);/, "turnLeft();"], [/putBall\(\);/, "takeBall();"], [/takeBall\(\);/, "putBall();"], [/i < (\d+)/, (m) => "i <= " + m[1]], [/frontIsClear\(\)/, "frontIsBlocked()"], [/ballsPresent\(\)/, "noBallsPresent()"], [/noBallsPresent\(\)/, "ballsPresent()"], [/i < (\d+)/, (m) => "i < " + (+m[1] + 1)]];
const out = {}; let total = 0; const EXTRA = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools/istlab/_karel_programs.json'), 'utf8'));
for (const [lid, L] of Object.entries(KEY.lessons)) {
  if (!/^2\./.test(lid)) continue; const probs = [];
  for (const kind of ["w", "a"]) for (const it of (L[kind] || { items: [] }).items) {
    if (it.type !== "karel") continue;
    const lines = it.solution.split("\n").map((l) => l.trim()).filter((l) => l && !/^\/\//.test(l));
    if (lines.length < 4 || lines.length > 24) continue;
    const w = it.worlds[0].world, R = it.rules || {}, ref = K.run(it.solution, w, opts(R)); if (!ref.ok) continue;
    const r = rng(lid.length * 131 + lines.length * 17 + probs.length); const wrong = [];
    for (let tries = 0; tries < 60 && wrong.length < 2; tries++) {
      const i = Math.floor(r() * lines.length), [re, rep] = MUT[Math.floor(r() * MUT.length)]; const m = re.exec(lines[i]); if (!m) continue;
      const nl = lines[i].replace(re, typeof rep === "function" ? rep(m) : rep); if (nl === lines[i] || wrong.indexOf(nl) > -1 ) continue;
      const swapped = lines.slice(); swapped[i] = nl; const res = K.run(swapped.join("\n"), w, opts(R)); const same = res.ok && K.compare(res, ref, ["pos", "dir", "balls"]).ok;
      if (!same) wrong.push(nl);
    }
    if (wrong.length < 2) continue;
    const pieces = lines.concat(wrong).map((t, k) => ({ t, k })); for (let i = pieces.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [pieces[i], pieces[j]] = [pieces[j], pieces[i]]; }
    const q = (L[kind].items.indexOf(it), String(it.q || "")).replace(/<[^>]+>/g, "");
    probs.push({ n: probs.length + 1, ref: lines, pieces: pieces.map((p) => p.t), world: w, opts: opts(R), goal: ref.final, story: it.story || "" , id: kind + it.id });
  }
  const extra = (EXTRA[lid] || []);
  for (const ex of extra) {
    if (probs.length >= 10) break;
    const lines = ex.code.split("\n").map((l) => l.trim()).filter((l) => l && !/^\/\//.test(l) && !/^\d+\s/.test(l)); if (lines.length < 4 || lines.length > 16) continue;
    const w = ex.world, o = Object.assign({ maxSteps: 30000, maxCommands: 3000 }, ex.opts || {}), ref = K.run(lines.join("\n"), w, o); if (!ref.ok) continue;
    const r = rng(lid.length * 977 + probs.length * 31 + lines.length); const wrong = [];
    for (let tries = 0; tries < 80 && wrong.length < 2; tries++) {
      const i = Math.floor(r() * lines.length), [re, rep] = MUT[Math.floor(r() * MUT.length)]; const m = re.exec(lines[i]); if (!m) continue;
      const nl = lines[i].replace(re, typeof rep === "function" ? rep(m) : rep); if (nl === lines[i] || wrong.indexOf(nl) > -1) continue;
      const sw = lines.slice(); sw[i] = nl; const res = K.run(sw.join("\n"), w, o); if (!(res.ok && K.compare(res, ref, ["pos", "dir", "balls"]).ok)) wrong.push(nl);
    }
    if (wrong.length < 2) continue;
    const pieces = lines.concat(wrong); for (let i = pieces.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [pieces[i], pieces[j]] = [pieces[j], pieces[i]]; }
    probs.push({ n: probs.length + 1, ref: lines, pieces, world: w, opts: o, goal: ref.final, story: "Put the lines in order so that Karel ends exactly where the goal picture shows. Two of the lines do not belong.", title: "Problem " + (probs.length + 1), extra: true });
  }
  out[lid] = probs; total += probs.length;
}
// the story text lives in the public lab data (the question text of the same item)
const win = {}; new Function("window", fs.readFileSync(path.join(ROOT, "ist/lab/data.js"), "utf8"))(win);
for (const [lid, probs] of Object.entries(out)) for (const p of probs) { if (p.extra) { delete p.extra; continue; } const kind = p.id[0], id = p.id.slice(1); const item = win.ISTLAB.lessons[lid][kind].steps.flatMap((s) => s.items).find((x) => x.id === id); p.story = item.q; p.title = "Problem " + p.n; delete p.id; }
fs.writeFileSync(path.join(ROOT, "ist/unit-2/practice-data.js"), "/* GENERATED by tools/istlab/gen_karel_parsons.mjs: Karel Parsons puzzles. */\nwindow.KPARSONS = " + JSON.stringify(out) + ";\n");
console.log("puzzles:", total, Object.entries(out).map(([k, v]) => k + ":" + v.length).join(" "));
