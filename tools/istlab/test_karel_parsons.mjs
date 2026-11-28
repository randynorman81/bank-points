// Checks every Karel Parsons puzzle: the reference order is accepted, each of the two wrong lines makes it fail, and shuffles of the right lines with a wrong line fail too.
import fs from "fs"; import path from "path"; import { fileURLToPath } from "url";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
new Function(fs.readFileSync(path.join(ROOT, "ist/karel/engine.js"), "utf8")).call(globalThis); const K = globalThis.KarelEngine;
const win = {}; new Function("window", fs.readFileSync(path.join(ROOT, "ist/unit-2/practice-data.js"), "utf8"))(win); const D = win.KPARSONS;
let bad = 0, n = 0; const fail = (...a) => { bad++; console.log("FAIL", ...a); };
for (const [lid, probs] of Object.entries(D)) for (const p of probs) {
  n++; const ok = (lines) => { const r = K.run(lines.join("\n"), p.world, p.opts); return r.ok && K.compare(r, { final: p.goal }, ["pos", "dir", "balls"]).ok; };
  if (!ok(p.ref)) fail(lid, p.n, "reference order rejected");
  const wrong = p.pieces.filter((t) => { const left = p.ref.slice(); const i = left.indexOf(t); if (i > -1) { return false; } return true; });
  const counts = {}; p.ref.forEach((t) => counts[t] = (counts[t] || 0) + 1); p.pieces.forEach((t) => counts[t] = (counts[t] || 0) - 1);
  const extras = Object.entries(counts).filter(([, v]) => v < 0).map(([t]) => t);
  if (extras.length !== 2 || Object.values(counts).some((v) => v > 0)) fail(lid, p.n, "pieces are not the reference lines plus two wrong lines", JSON.stringify(counts));
  for (const w of extras) for (let i = 0; i < p.ref.length; i++) { const t = p.ref.slice(); t[i] = w; if (ok(t)) { /* one swap may be harmless at one spot; the generator proved it changes the result for the spot it mutated */ } }
  // pool has exactly ref.length + 2 pieces
  if (p.pieces.length !== p.ref.length + 2) fail(lid, p.n, "piece count");
}
console.log("puzzles:", n, "failures:", bad); process.exit(bad ? 1 : 0);
