/* Runs on every page of the site (the Worker adds it). Daily scavenger hunt: if today's golden chip lives on THIS page, a small coin is hidden
   somewhere in the text. Clicking it takes the student to /tools/hunt/ to answer the questions. It also fills the homepage hunt banner. */
(function () {
  "use strict";
  try { if (window.top !== window.self) return; } catch (e) { return; }
  if (location.protocol === "file:") return;
  var G = (function () { try { return sessionStorage; } catch (e) { return null; } })();
  var get = function (s, k) { try { return s && s.getItem(k); } catch (e) { return null; } };
  var set = function (s, k, v) { try { s && s.setItem(k, v); } catch (e) {} };
  var today = new Date().toLocaleDateString("en-CA", { timeZone: "America/New_York" });
  function post(body) { return fetch("/api/hunt", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).then(function (r) { return r.json(); }); }

  var banner = document.getElementById("hunt-banner");

  /* ---- the hunt ---- */
  function hash(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function norm(p) { var s = String(p || "").split("?")[0].split("#")[0]; try { s = decodeURIComponent(s); } catch (e) {} s = s.replace(/\/index\.html$/, "/").replace(/\.html$/, ""); if (s.length > 1) s = s.replace(/\/$/, ""); return s.toLowerCase(); }

  function showBanner(info) {
    if (!banner || !info || !info.tracks) return;
    var left = 0, names = { ist: "IST", apcsp: "AP CSP", ec: "EC" };
    Object.keys(info.tracks).forEach(function (c) { left += info.tracks[c].left; });
    banner.hidden = false;
    banner.innerHTML = "<a href=\"/tools/hunt/\"><span class=\"hb-coin\">&#9733;</span> <b>Daily Hunt:</b> " + (left > 0 ? info.prizes + " prizes in each class today (IST, AP CSP, EC) &middot; " + info.points + " bank points each" : "all prizes are taken today. Come back tomorrow!") + " <span class=\"hb-go\">Play &rarr;</span></a>";
  }

  var cache = null;
  try { cache = JSON.parse(get(G, "schsHunt2") || "null"); } catch (e) {}
  function withInfo(cb) {
    if (cache && cache.date === today && Date.now() - (cache.ts || 0) < 300000) return cb(cache);
    post({ action: "info" }).then(function (j) { if (j && j.ok) { cache = { ts: Date.now(), date: j.date, prizes: j.prizes, points: j.points, tracks: {} }; Object.keys(j.tracks).forEach(function (c) { var t = j.tracks[c]; cache.tracks[c] = { target: t.target, salt: t.salt, left: t.left }; }); set(G, "schsHunt2", JSON.stringify(cache)); cb(cache); } }).catch(function () {});
  }
  withInfo(function (info) {
    showBanner(info);
    if (location.pathname.indexOf("/tools/hunt") === 0) return;
    /* the server sends a one-way fingerprint of the chip's page; only that page asks for the real chip */
    var here = Object.keys(info.tracks || {}).some(function (c) { var t = info.tracks[c]; return t.target && String(hash(info.date + "|" + t.salt + "|" + norm(location.pathname))) === t.target; });
    if (here) post({ action: "chip", path: location.pathname }).then(function (j) { if (j && j.here) placeChip(j); }).catch(function () {});
  });

  function placeChip(j) {
    /* some pages build parts of themselves with scripts after loading, so wait for the page, and put the chip back if a script wipes it */
    var a = null, tries = 0, scheduled = false;
    function make() {
      a = document.createElement("a");
      a.href = "/tools/hunt/?chip=" + encodeURIComponent(j.token);
      a.setAttribute("aria-label", "A golden chip. Click to claim it for the daily hunt.");
      a.title = "You found the golden chip!";
      a.style.cssText = "display:inline-block;vertical-align:middle;width:18px;height:18px;margin:0 4px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff3b0,#f5b301 55%,#b07a00);color:#6b4a00;font:800 11px/18px system-ui,sans-serif;text-align:center;text-decoration:none;box-shadow:0 0 0 1px #b07a00,0 0 6px rgba(245,179,1,.7);opacity:.55;transition:opacity .2s,transform .2s;cursor:pointer;";
      a.textContent = "\u2605";
      a.onmouseenter = function () { a.style.opacity = "1"; a.style.transform = "scale(1.35)"; };
      a.onmouseleave = function () { a.style.opacity = ".55"; a.style.transform = ""; };
    }
    function put() {
      scheduled = false;
      if (a && a.isConnected) return;
      if (++tries > 8) return;
      /* skip parts of the page that scripts rebuild (assignment cards, menus) so the chip sits in the lesson text */
      var spots = [].slice.call(document.querySelectorAll("main p, main li, article p, .wrap p, .wrap li, p, li, h2, h3")).filter(function (el) {
        return el.textContent.trim().length > 25 && el.offsetParent !== null && !el.closest("[class*=assign], [class*=ia-], #site-header-root, nav, header, footer, script, pre, code");
      });
      var host = spots.length ? spots[j.seed % spots.length] : document.body;
      make(); host.appendChild(a);
    }
    function later() { if (!scheduled) { scheduled = true; setTimeout(put, 600); } }
    var go = function () { setTimeout(put, 900); try { new MutationObserver(function () { if (!a || !a.isConnected) later(); }).observe(document.body, { childList: true, subtree: true }); } catch (e) {} };
    if (document.readyState === "complete") go(); else window.addEventListener("load", go);
  }
})();

/* Teacher only: a red number on every "Ask Mr. Norman" button when students have sent questions. It works when the teacher opened the
   Ask page with the PIN and chose to remember it on this computer. Students never have this saved, so they see nothing. */
(function () {
  "use strict";
  try { if (window.top !== window.self) return; } catch (e) { return; }
  var pin = ""; try { pin = localStorage.getItem("schsAskPin") || ""; } catch (e) {}
  if (!pin || location.protocol === "file:") return;
  var count = 0;
  function paint() {
    var links = document.querySelectorAll("a[href*=\"tools/ask\"]");
    for (var i = 0; i < links.length; i++) {
      var a = links[i], b = a.querySelector(".ask-badge");
      if (!count) { if (b) b.remove(); continue; }
      if (!b) { b = document.createElement("span"); b.className = "ask-badge"; b.setAttribute("aria-label", "unread questions"); b.style.cssText = "display:inline-block;min-width:1.4em;padding:1px 6px;margin-left:8px;border-radius:99px;background:#e11d48;color:#fff;font:800 .8em/1.5 Arial,sans-serif;text-align:center;box-shadow:0 0 0 2px #fff,0 0 10px rgba(225,29,72,.7);animation:askpop 1.2s ease-in-out infinite alternate;vertical-align:middle"; a.appendChild(b); }
      if (b.textContent !== String(count)) b.textContent = count;
    }
    var base = document.title.replace(/^[(][0-9]+[)] +/, ""); var nt = count ? "(" + count + ") " + base : base; if (document.title !== nt) document.title = nt;
  }
  var st = document.createElement("style"); st.textContent = "@keyframes askpop{from{transform:scale(1)}to{transform:scale(1.2)}}"; document.head.appendChild(st);
  function check() {
    fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "tUnread", pin: pin }) })
      .then(function (r) { return r.json(); }).then(function (j) {
        if (j && j.badPin) { try { localStorage.removeItem("schsAskPin"); } catch (e) {} count = 0; paint(); return; }
        if (j && j.ok) { count = j.unread || 0; paint(); }
      }).catch(function () {});
  }
  function go() { check(); setTimeout(paint, 1500); setInterval(check, 60000); try { new MutationObserver(function () { if (count) paint(); }).observe(document.body, { childList: true, subtree: true }); } catch (e) {} }
  if (document.readyState === "complete") go(); else window.addEventListener("load", go);
})();
