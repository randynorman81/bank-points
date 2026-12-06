// Local play server for Quiz Arena: serves the site and runs the real netlify/functions/quizarena.js
// against an in-memory store, so a host and several players can play on one machine.
// usage: node tools/quiz-arena/devserver.mjs [port]   (default 8155)
import http from "http";
import fs from "fs";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const mem = new Map();
const etags = new Map();

globalThis.__MEMSTORE__ = {
  async get(k, o) { const v = mem.get(k); return v == null ? null : (o && o.type === "json" ? JSON.parse(v) : v); },
  async getWithMetadata(k, o) { const v = mem.get(k); if (v == null) return null; return { data: o && o.type === "json" ? JSON.parse(v) : v, etag: etags.get(k) || "e", metadata: {} }; },
  async setJSON(k, val, o) {
    if (o && o.onlyIfMatch && (etags.get(k) || "e") !== o.onlyIfMatch) return { modified: false };
    const tag = "e" + Math.random().toString(36).slice(2);
    mem.set(k, JSON.stringify(val)); etags.set(k, tag);
    return { modified: true, etag: tag };
  },
  async delete(k) { mem.delete(k); etags.delete(k); },
  async list(o) { return { blobs: [...mem.keys()].filter((k) => k.startsWith((o && o.prefix) || "")).map((key) => ({ key })) }; }
};

let src = fs.readFileSync(path.join(ROOT, "netlify/functions/quizarena.js"), "utf8");
src = src.replace(/^import \{ getStore \} from "@netlify\/blobs";$/m, "const getStore = () => globalThis.__MEMSTORE__;");
const tmp = path.join(ROOT, "netlify/functions/.quizarena-dev.mjs");
fs.writeFileSync(tmp, src);
const handler = (await import(pathToFileURL(tmp).href)).default;

const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".json": "application/json", ".woff2": "font/woff2" };

const server = http.createServer(async (req, res) => {
  try {
    if (req.url.startsWith("/api/quizarena")) {
      const chunks = [];
      for await (const c of req) chunks.push(c);
      const r = await handler(new Request("http://localhost" + req.url, {
        method: req.method,
        headers: { "content-type": "application/json" },
        body: req.method === "POST" ? Buffer.concat(chunks) : undefined
      }));
      res.writeHead(r.status, { "Content-Type": "application/json" });
      res.end(await r.text());
      return;
    }
    let p = decodeURIComponent(req.url.split("?")[0]);
    /* the same short links the Worker serves in production (redirects keep relative assets working) */
    if (p === "/quiz" || p === "/quiz/") { res.writeHead(302, { Location: "/tools/quiz-arena/" }); res.end(); return; }
    const short = p.match(/^\/quiz\/([A-Za-z0-9]{3,8})\/?$/);
    if (short) { res.writeHead(302, { Location: "/tools/quiz-arena/?code=" + short[1].toUpperCase() }); res.end(); return; }
    if (p.endsWith("/")) p += "index.html";
    const f = path.join(ROOT, p);
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end("not found"); return; }
    res.writeHead(200, { "Content-Type": MIME[path.extname(f)] || "application/octet-stream", "Cache-Control": "no-store" });
    res.end(fs.readFileSync(f));
  } catch (e) {
    res.writeHead(500, { "Content-Type": "text/plain" });
    res.end(String(e.stack || e));
  }
});

const port = Number(process.argv[2]) || 8155;
server.listen(port, "127.0.0.1", () => console.log("Quiz Arena dev server on http://127.0.0.1:" + port + "/tools/quiz-arena/"));
