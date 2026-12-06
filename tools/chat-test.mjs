// Run: node tools/chat-test.mjs  (mocks the database and Google token check)
import fs from "fs"; import path from "path"; import { fileURLToPath, pathToFileURL } from "url";
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const OWNER = fs.readFileSync(path.join(root, "netlify/functions/hunt.js"), "utf8").match(/TEACHER_EMAILS = \["([^"]+)"/)[1];
const CLIENT = fs.readFileSync(path.join(root, "netlify/functions/chat.js"), "utf8").match(/GOOGLE_CLIENT_ID = "([^"]+)"/)[1];
const m = new Map(); let v = 0;
globalThis.__s = { async get(k, o) { const x = m.get(k); return x == null ? null : JSON.parse(x.val); }, async getWithMetadata(k) { const x = m.get(k); return x ? { data: JSON.parse(x.val), etag: x.etag } : null; },
  async setJSON(k, val, o) { const c = m.get(k); if (o && o.onlyIfNew && c) return { modified: false }; if (o && o.onlyIfMatch && (!c || c.etag !== o.onlyIfMatch)) return { modified: false }; m.set(k, { val: JSON.stringify(val), etag: String(++v) }); return { modified: true }; },
  async delete(k) { m.delete(k); }, async list(o) { return { blobs: [...m.keys()].filter(k => k.startsWith(o.prefix)).map(key => ({ key })) }; } };
let src = fs.readFileSync(path.join(root, "netlify/functions/chat.js"), "utf8").replace('import { getStore } from "@netlify/blobs";', "const getStore = () => globalThis.__s;").replace(/import \{ TEACHER_EMAILS \} from "\.\/tagstorm\.js";/, "const TEACHER_EMAILS = [" + JSON.stringify(OWNER) + "];");
const tmp = path.join(root, "netlify/functions/.t-chat.mjs"); fs.writeFileSync(tmp, src); const chat = (await import(pathToFileURL(tmp).href)).default; fs.unlinkSync(tmp);
const D = "socialcircleschools.org", users = { t: OWNER, a: "ann@" + D, b: "bo@" + D, out: "x@gmail.com" };
globalThis.fetch = async url => { const t = decodeURIComponent(String(url).split("id_token=")[1]); if (!users[t]) return { ok: false }; return { ok: true, json: async () => ({ aud: CLIENT, email_verified: "true", hd: t === "out" ? "gmail.com" : D, email: users[t], name: t + " Name" }) }; };
const call = (who, body) => chat(new Request("http://x/api/chat", { method: "POST", body: JSON.stringify(Object.assign({ credential: who }, body)) })).then(r => r.json());
let fails = 0; const check = (n, c) => { if (!c) { fails++; console.log("FAIL", n); } else console.log("ok  ", n); };
check("no login rejected", (await call("zzz", { action: "me" })).needLogin);
check("non-school account rejected", (await call("out", { action: "me" })).needLogin);
check("empty thread for new student", (await call("a", { action: "me" })).thread.messages.length === 0);
check("empty message refused", !!(await call("a", { action: "send", text: "   " })).error);
const s1 = await call("a", { action: "send", text: "How do I fix my loop?" });
check("student sends", s1.ok && s1.thread.messages.length === 1 && s1.thread.unreadT === 1);
check("fast second send throttled", !!(await call("a", { action: "send", text: "again" })).error);
check("teacher inbox shows 1 unread", (await call("t", { action: "tInbox" })).unread === 1);
check("student cannot see inbox", !!(await call("a", { action: "tInbox" })).error);
check("student cannot reply as teacher", !!(await call("a", { action: "tReply", email: users.a, text: "x" })).error);
check("other student sees nothing of a's", (await call("b", { action: "me" })).thread.messages.length === 0);
const o = await call("t", { action: "tOpen", email: users.a }); check("teacher opens and marks read", o.ok && o.thread.messages.length === 1 && (await call("t", { action: "tInbox" })).unread === 0);
const r = await call("t", { action: "tReply", email: users.a, text: "Check your indentation." }); check("teacher replies", r.ok && r.thread.unreadS === 1);
const mine = await call("a", { action: "me" }); check("student sees reply as unread", mine.thread.messages.length === 2 && mine.thread.messages[1].from === "t" && mine.thread.unreadS === 1);
check("student read clears unread", (await call("a", { action: "read" })).thread.unreadS === 0);
check("html stays text (stored raw, rendered with textContent)", (await call("b", { action: "send", text: "<img src=x onerror=alert(1)>" })).thread.messages[0].text.startsWith("<img"));
check("long message truncated to 600", (await call("t", { action: "tReply", email: users.b, text: "z".repeat(900) })).thread.messages[1].text.length === 600);
check("teacher deletes a thread", (await call("t", { action: "tDelete", email: users.b })).threads.length === 1);
console.log(fails ? fails + " FAILED" : "all passed"); process.exit(fails ? 1 : 0);
