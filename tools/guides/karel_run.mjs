// Runs Karel code with the lab engine and prints the events as JSON (used by the study-guide builder).  stdin: {code, world, options}
import fs from "fs"; import path from "path"; import { fileURLToPath } from "url";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
new Function(fs.readFileSync(path.join(ROOT, "ist/karel/engine.js"), "utf8")).call(globalThis);
const inp = JSON.parse(fs.readFileSync(0, "utf8")); const r = globalThis.KarelEngine.run(inp.code, inp.world, inp.options || {});
console.log(JSON.stringify({ ok: r.ok, error: r.error, events: r.events, final: r.final, commands: r.commands }));
