// Prints every question with its correct answer, for a human fact-check.  node tools/istlab/dump_text.mjs 8 [a|w]
import fs from "fs"; import path from "path"; import { fileURLToPath, pathToFileURL } from "url";
const D = path.join(path.dirname(fileURLToPath(import.meta.url)), "lessons");
const unit = process.argv[2], only = process.argv[3];
const strip = (s) => String(s).replace(/<[^>]+>/g, "").replace(/&[a-z]+;/g, " ").replace(/\s+/g, " ").trim();
for (const f of fs.readdirSync(D).filter((x) => x.startsWith("l" + unit + "_")).sort((a, b) => parseInt(a.split("_")[1]) - parseInt(b.split("_")[1]))) {
  const L = (await import(pathToFileURL(path.join(D, f)).href)).default;
  console.log("\n######", L.id, L.title);
  if (L.blurb || L.story) console.log("BLURB:", strip(L.blurb || L.story));
  for (const kind of ["w", "a"]) { if (only && only !== kind || !L[kind]) continue;
    console.log("== " + kind + (L[kind].title ? " " + L[kind].title : ""));
    for (const s of L[kind].steps) { console.log("-- " + strip(s.h) + " | " + strip(s.read || s.intro || "").slice(0, 260));
      for (const it of s.items) { let a = "";
        if (it.t === "mc") a = "RIGHT: " + strip(it.c) + " || WRONG: " + it.w.map(strip).join(" / ");
        else if (it.t === "multi") a = "RIGHT: " + it.c.map(strip).join(" / ") + " || WRONG: " + it.w.map(strip).join(" / ");
        else if (it.t === "match") a = it.pairs.map((p) => strip(p[0]) + " = " + strip(p[1])).join(" ; ");
        else if (it.t === "order") a = "ORDER: " + (it.items || it.order || []).map(strip).join(" > ");
        else if (it.t === "text") a = "ANS: " + JSON.stringify(it.a || it.accept || it.re || "");
        else if (it.t === "num") a = "NUM: " + it.a + (it.tol ? " ±" + it.tol : "");
        else a = JSON.stringify(Object.fromEntries(Object.entries(it).filter(([k]) => !["q", "t", "hint", "why"].includes(k)))).slice(0, 300);
        console.log("  Q[" + it.t + "] " + strip(it.q) + "\n     " + a + (it.why ? "\n     WHY: " + strip(it.why) : "")); } } }
}
