// Makes AP CSP Unit 1's own copies of the IST Karel walkthroughs and assignments for the lessons that match (ids 101.N = AP CSP lesson 1.N, so grades stay separate from IST).
//   node tools/apcsp/clone_labs.mjs      then   node tools/istlab/build.mjs
import fs from "fs"; import path from "path"; import { fileURLToPath, pathToFileURL } from "url";
const HERE = path.dirname(fileURLToPath(import.meta.url)), L = path.join(HERE, "..", "istlab", "lessons");
// AP CSP lesson -> [IST lesson it copies, title]
const MAP = { 2: ["2.1", "Intro to Programming with Karel"], 4: ["2.3", "Karel Can't Turn Right"], 5: ["2.4", "Functions in Karel"], 6: ["2.6", "Top Down Design and Decomposition"], 7: ["2.7", "Commenting Your Code"],
  9: ["2.9", "Super Karel"], 10: ["2.10", "For Loops"], 11: ["2.11", "If Statements"], 13: ["2.13", "While Loops in Karel"], 14: ["2.16", "Control Structures Example"], 15: ["2.14", "Debugging Strategies"] };
for (const [n, [src, title]] of Object.entries(MAP)) {
  const spec = JSON.parse(JSON.stringify((await import(pathToFileURL(path.join(L, "l" + src.replace(".", "_") + ".mjs")).href)).default));
  spec.id = "101." + n; spec.title = title; spec.back = "../../apcsp/unit-1/index.html";
  fs.writeFileSync(path.join(L, "l101_" + n + ".mjs"), "// AP CSP lesson 1." + n + ": a copy of IST lesson " + src + " (made by tools/apcsp/clone_labs.mjs)\nexport default " + JSON.stringify(spec, null, 1) + ";\n");
  console.log("101." + n, "<-", src);
}
