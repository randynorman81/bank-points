/* Records the walkthrough clips for one video set.
   Each clip is rendered frame by frame from stage.html (so the typing is smooth and the same
   every time), then encoded to H.264 MP4 for the site.
   usage: node tools/videos/record.mjs <links|text> [clip ...]   (no clips = all of them) */
import { spawn } from 'node:child_process';
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../..');
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const FPS = 30;
const WIDTH = 1440;
const HEIGHT = 810;

const SETS = {
  links: {
    out: 'ist/downloads/videos/html-links',
    slugs: {
      '1': '1-your-first-link',
      '2': '2-same-tab-or-new-tab',
      '3': '3-link-to-your-own-page',
      '4': '4-make-anything-a-link',
      '5': '5-make-a-picture-a-link',
      '6': '6-link-text-that-works'
    }
  }
};

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml'
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const run = (cmd, args) => new Promise((resolve, reject) => {
  const p = spawn(cmd, args, { stdio: ['ignore', 'ignore', 'pipe'] });
  let err = '';
  p.stderr.on('data', (d) => { err += d; });
  p.on('close', (code) => (code === 0 ? resolve() : reject(new Error(cmd + ' failed: ' + err.slice(-800)))));
});

/* a very small static server, so the stage and its pictures load over http like the real site */
function serve() {
  return new Promise((resolve) => {
    const server = http.createServer(async (req, res) => {
      const url = new URL(req.url, 'http://127.0.0.1');
      const file = path.join(ROOT, decodeURIComponent(url.pathname));
      if (!file.startsWith(ROOT)) { res.writeHead(403).end(); return; }
      try {
        const body = await fs.readFile(file);
        res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' });
        res.end(body);
      } catch {
        res.writeHead(404).end('not found');
      }
    });
    server.on('error', (e) => { throw e; });
    server.listen(0, '127.0.0.1', () => resolve(server));
  });
}

const slugify = (x) => x.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

async function main() {
  const flags = process.argv.slice(2).filter((a) => a.startsWith('--'));
  const argv = process.argv.slice(2).filter((a) => !a.startsWith('--'));
  const CHECK = flags.includes('--check');
  const MOTION = flags.includes('--motion');
  const META = flags.includes('--meta');
  const setKey = argv[0];
  if (!setKey && !META) throw new Error('usage: node tools/videos/record.mjs [--check|--meta] <set> [clip ...]');
  const server = await serve();
  const origin = `http://127.0.0.1:${server.address().port}`;

  const profile = await fs.mkdtemp(path.join(os.tmpdir(), 'qa-video-profile-'));
  const chrome = spawn(CHROME, [
    '--headless=new',
    '--remote-debugging-port=0',
    `--user-data-dir=${profile}`,
    '--no-first-run', '--no-default-browser-check', '--hide-scrollbars',
    '--force-device-scale-factor=1', '--disable-gpu', 'about:blank'
  ], { stdio: 'ignore' });

  let info, devPort;
  for (let i = 0; i < 150 && !info; i++) {
    try {
      if (!devPort) {
        const raw = await fs.readFile(path.join(profile, 'DevToolsActivePort'), 'utf8');
        devPort = raw.split('\n')[0].trim();
      }
      info = await (await fetch(`http://127.0.0.1:${devPort}/json/version`)).json();
    } catch { await sleep(100); }
  }
  if (!info) { chrome.kill(); server.close(); throw new Error('Chrome did not start'); }

  const ws = new WebSocket(info.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let seq = 0;
  const pending = new Map();
  ws.onmessage = (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) {
      const [res, rej] = pending.get(m.id);
      pending.delete(m.id);
      m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result);
    }
  };
  const send = (method, params = {}, sessionId) => new Promise((res, rej) => {
    const id = ++seq;
    pending.set(id, [res, rej]);
    ws.send(JSON.stringify({ id, method, params, sessionId }));
  });

  const created = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await send('Target.attachToTarget', { targetId: created.targetId, flatten: true });
  await send('Page.enable', {}, sessionId);
  await send('Runtime.enable', {}, sessionId);
  await send('Emulation.setDeviceMetricsOverride',
    { width: WIDTH, height: HEIGHT, deviceScaleFactor: 1, mobile: false }, sessionId);

  const evaluate = async (expression) => {
    const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }, sessionId);
    if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails).slice(0, 600));
    return r.result.value;
  };
  const shoot = async () => (await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false }, sessionId)).data;
  const waitFor = async (expr, ms = 15000) => {
    const started = Date.now();
    while (Date.now() - started < ms) {
      try { if (await evaluate(expr)) return true; } catch { /* page still loading */ }
      await sleep(80);
    }
    throw new Error('timed out waiting for ' + expr);
  };

  const summary = [];
  try {
    /* ask the stage which sets and clips exist (so new sets need no changes here) */
    await send('Page.navigate', { url: `${origin}/tools/videos/stage.html?set=${setKey || 'n31'}&clip=1` }, sessionId);
    await waitFor('window.__ready === true');
    const all = await evaluate('JSON.stringify(window.SETS)');
    const ALLSETS = JSON.parse(all);
    if (META) {
      await fs.writeFile(path.join(HERE, 'sets.json'), JSON.stringify(ALLSETS, null, 1));
      console.log('wrote sets.json (' + Object.keys(ALLSETS).length + ' sets)');
      return;
    }
    let set = SETS[setKey];
    if (!set) {
      const d = ALLSETS[setKey];
      if (!d) throw new Error('no such set ' + setKey);
      set = { out: d.out, max: d.max || 20000, slugs: {} };
      Object.keys(d.clips).forEach((k) => { set.slugs[k] = d.clips[k].slug || (k + '-' + slugify(d.clips[k].title)); });
    }
    const wanted = argv.slice(1).filter((a) => set.slugs[a]);
    const clips = wanted.length ? wanted : Object.keys(set.slugs);
    const OUT = path.join(ROOT, set.out);
    if (!CHECK) await fs.mkdir(OUT, { recursive: true });
    let over = 0;
    for (const id of clips) {
      const url = `${origin}/tools/videos/stage.html?set=${setKey}&clip=${id}`;
      await send('Page.navigate', { url }, sessionId);
      await waitFor('window.__ready === true && typeof window.renderAt === "function"');
      await evaluate('document.fonts.ready.then(function () { return true; })');
      await sleep(250);

      const duration = await evaluate('window.__duration');
      if (MOTION) {
        const r = await evaluate(`(function () {
          var box = document.getElementById('code'), prev = null, ups = [], jit = [], downs = 0, hs = {};
          var panes = document.querySelectorAll('.pane, main, footer, #code');
          for (var ms = 0; ms <= ${duration}; ms += 1000 / 30) {
            window.renderAt(ms);
            var rows = box.children, tops = [], txt = box.textContent;
            var bt = box.getBoundingClientRect().top;
            for (var i = 0; i < rows.length; i++) tops.push(Math.round(rows[i].getBoundingClientRect().top - bt));
            for (var q = 0; q < panes.length; q++) { var hh = Math.round(panes[q].getBoundingClientRect().height * 10) / 10, tt = Math.round(panes[q].getBoundingClientRect().top); var kk = q + ':' + (panes[q].id || panes[q].className || panes[q].tagName); (hs[kk] = hs[kk] || {}); hs[kk][hh + '@' + tt] = 1; }
            var st = box.scrollTop;
            if (prev) {
              if (st < prev.st - 0.5) ups.push([Math.round(ms), prev.st, st, prev.dbg, JSON.stringify(window.__dbg)]);
              if (st > prev.st + 0.5) downs++;
              if (txt === prev.txt && st === prev.st) {
                for (var j = 0; j < tops.length; j++) if (tops[j] !== prev.tops[j]) { jit.push([Math.round(ms), j, prev.tops[j], tops[j]]); break; }
              }
            }
            prev = { st: st, txt: txt, tops: tops, n: rows.length, dbg: JSON.stringify(window.__dbg) };
          }
          var lay = []; Object.keys(hs).forEach(function (k) { if (Object.keys(hs[k]).length > 1) lay.push(k + ' ' + Object.keys(hs[k]).join('|')); });
          return { ups: ups, jit: jit, downs: downs, lay: lay };
        })()`);
        console.log((r.ups.length || r.jit.length || r.lay.length ? 'BOUNCE ' : 'steady ') + setKey + ' clip ' + id + ' scrollUps=' + r.ups.length + ' jitter=' + r.jit.length + ' scrollDowns=' + r.downs + (r.ups.length ? ' ' + JSON.stringify(r.ups.slice(0, 3)) : '') + (r.jit.length ? ' ' + JSON.stringify(r.jit.slice(0, 3)) : '') + (r.lay.length ? ' LAYOUT ' + JSON.stringify(r.lay) : ''));
        continue;
      }
      if (CHECK) {
        const bad = set.max && duration > set.max;
        if (bad) over++;
        await evaluate('window.renderAt(' + (duration - 50) + ')');
        const w = await evaluate(`(function () { var box = document.getElementById('code'), widest = 0;
          Array.prototype.forEach.call(box.querySelectorAll('.src'), function (el) { widest = Math.max(widest, el.scrollWidth); });
          return { widest: widest, room: box.clientWidth - 70 }; })()`);
        if (w.widest > w.room) { console.log('WIDE  ' + setKey + ' clip ' + id + ': ' + w.widest + 'px in ' + w.room + 'px'); over++; }
        if (await evaluate("document.getElementById('code').classList.contains('wrapcode')")) console.log('WRAP  ' + setKey + ' ' + id + ' needs ' + (await evaluate('window.__fit')).toFixed(1) + 'px');
        console.log((bad ? 'OVER  ' : 'ok    ') + setKey + ' clip ' + id + ': ' + (duration / 1000).toFixed(1) + 's  ' + set.slugs[id]);
        continue;
      }
      const posterMs = await evaluate('window.__poster');
      const frames = Math.ceil((duration / 1000) * FPS);
      const tmp = await fs.mkdtemp(path.join(os.tmpdir(), 'qa-vid-'));
      let posterSaved = false;

      for (let f = 0; f < frames; f++) {
        const ms = (f / FPS) * 1000;
        const changed = await evaluate(`window.renderAt(${ms.toFixed(1)})`);
        if (changed) { await waitFor('window.__previewReady()'); await sleep(120); }
        const png = await shoot();
        const name = String(f).padStart(5, '0');
        await fs.writeFile(path.join(tmp, `f${name}.png`), Buffer.from(png, 'base64'));
        if (!posterSaved && ms >= posterMs) {
          posterSaved = true;
          await fs.writeFile(path.join(tmp, 'poster.png'), Buffer.from(png, 'base64'));
        }
      }

      const slug = set.slugs[id];
      const mp4 = path.join(OUT, slug + '.mp4');
      await run('ffmpeg', [
        '-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(tmp, 'f%05d.png'),
        '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p',
        '-movflags', '+faststart', mp4
      ]);
      await run('ffmpeg', [
        '-y', '-loglevel', 'error', '-i', path.join(tmp, 'poster.png'), '-q:v', '3',
        path.join(OUT, slug + '.jpg')
      ]);
      await fs.rm(tmp, { recursive: true, force: true });

      /* guard against a code line that runs off the right edge of the editor */
      const fit = await evaluate(`(function () {
        var box = document.getElementById('code');
        var widest = 0;
        Array.prototype.forEach.call(box.querySelectorAll('.src'), function (el) {
          widest = Math.max(widest, el.scrollWidth);
        });
        return { widest: widest, room: box.clientWidth - 70 };
      })()`);
      if (fit.widest > fit.room + 1) console.log('WARNING clip ' + id + ': code line ' + fit.widest + 'px in ' + fit.room + 'px');

      const chap = await evaluate('JSON.stringify(window.__chapters || [])');
      const cfile = path.join(OUT, 'chapters.json');
      let cj = {};
      try { cj = JSON.parse(await fs.readFile(cfile, 'utf8')); } catch { /* first clip of the set */ }
      if (JSON.parse(chap).length) cj[slug] = JSON.parse(chap); else delete cj[slug];
      await fs.writeFile(cfile, JSON.stringify(cj, null, 1));

      const { size } = await fs.stat(mp4);
      summary.push({ clip: id, file: slug + '.mp4', seconds: +(duration / 1000).toFixed(1), frames, mb: +(size / 1048576).toFixed(2) });
      console.log(JSON.stringify(summary[summary.length - 1]));
    }
  } finally {
    try { ws.close(); } catch { /* ignore */ }
    chrome.kill();
    server.close();
    for (let i = 0; i < 5; i++) {
      try { await fs.rm(profile, { recursive: true, force: true }); break; } catch { await sleep(200); }
    }
  }
  console.log(CHECK ? 'checked' : 'recorded ' + summary.length + ' clip(s)');
}

main().catch((e) => { console.error(e.message); process.exit(1); });
