// Replaces the assignment (a) of lessons with the new ones in a newa/uN.mjs module.   node tools/istlab/newa/apply.mjs u9 u10
import fs from "fs"; import path from "path"; import { fileURLToPath, pathToFileURL } from "url";
const HERE = path.dirname(fileURLToPath(import.meta.url)), L = path.join(HERE, "..", "lessons");
for (const m of process.argv.slice(2)) {
  const NEW = (await import(pathToFileURL(path.join(HERE, m + ".mjs")).href)).default;
  for (const [id, a] of Object.entries(NEW)) {
    const f = path.join(L, "l" + id.replace(".", "_") + ".mjs");
    if (!fs.existsSync(f)) { console.log("missing", f); continue; }
    const spec = (await import(pathToFileURL(f).href + "?t=" + Date.now())).default; spec.a = a;
    const first = fs.readFileSync(f, "utf8").split("\n")[0];
    fs.writeFileSync(f, (first.startsWith("//") ? first : "// Lesson " + id + ": " + spec.title) + "\nexport default " + JSON.stringify(spec, null, 1) + ";\n");
    console.log("updated", id);
  }
}
