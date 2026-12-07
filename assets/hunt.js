/* Runs on every page of the site (the Worker adds it). Two small jobs:
   1. Visit counter: once per browser session it tells /api/visits "someone opened the site". Nothing personal is sent or kept.
   2. Daily scavenger hunt: if today's golden chip lives on THIS page, a small coin is hidden somewhere in the text. Clicking it
      takes the student to /tools/hunt/ to answer the questions. It also fills the homepage counter and hunt banner. */
(function () {
  "use strict";
  try { if (window.top !== window.self) return; } catch (e) { return; }
  if (location.protocol === "file:") return;
  var G = (function () { try { return sessionStorage; } catch (e) { return null; } })();
  var L = (function () { try { return localStorage; } catch (e) { return null; } })();
  var get = function (s, k) { try { return s && s.getItem(k); } catch (e) { return null; } };
  var set = function (s, k, v) { try { s && s.setItem(k, v); } catch (e) {} };
  var today = new Date().toLocaleDateString("en-CA", { timeZone: "America/New_York" });
  function post(body) { return fetch("/api/hunt", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).then(function (r) { return r.json(); }); }

  /* ---- 1. visit counter ---- */
  if (!get(G, "schsVisit")) {
    set(G, "schsVisit", "1");
    var payload = JSON.stringify({ action: "hit", path: location.pathname, newVisitor: !get(L, "schsSeen"), newDay: get(L, "schsDay") !== today });
    set(L, "schsSeen", "1"); set(L, "schsDay", today);
    try { fetch("/api/visits", { method: "POST", headers: { "Content-Type": "application/json" }, body: payload, keepalive: true }).catch(function () {}); } catch (e) {}
  }

  /* ---- homepage extras ---- */
  var counter = document.getElementById("visit-count"), banner = document.getElementById("hunt-banner");
  if (counter) fetch("/api/visits").then(function (r) { return r.json(); }).then(function (j) {
    if (!j || !j.visits) return;
    var c = (j.countries || []).filter(function (x) { return x[0] !== "??"; }).length;
    /* 1980s seven-segment readout */
    var ON = ["abcdef", "bc", "abged", "abgcd", "fgbc", "afgcd", "afgedc", "abc", "abcdefg", "abfgcd"];
    var SEG = { a: "8,2 32,2 28,8 12,8", b: "34,4 34,31 28,28 28,10", c: "34,37 34,64 28,58 28,40", d: "8,66 32,66 28,60 12,60", e: "6,37 12,40 12,58 6,64", f: "6,4 12,10 12,28 6,31", g: "8,34 12,31 28,31 32,34 28,37 12,37" };
    var digits = ("000000" + j.visits).slice(-Math.max(6, String(j.visits).length)).split("").map(function (d) {
      return "<svg viewBox=\"0 0 40 68\" aria-hidden=\"true\">" + "abcdefg".split("").map(function (s) { return "<polygon class=\"" + (ON[+d].indexOf(s) > -1 ? "on" : "off") + "\" points=\"" + SEG[s] + "\"/>"; }).join("") + "</svg>";
    }).join("");
    counter.innerHTML = "<a href=\"/tools/visitors/\" aria-label=\"" + j.visits + " visits. See the visitor map.\"><span class=\"rc-title\">&#9733; YOU ARE VISITOR &#9733;</span><span class=\"rc-screen\">" + digits + "</span><span class=\"rc-sub\">" + j.today.visits.toLocaleString() + " TODAY" + (c > 1 ? " &middot; " + c + " COUNTRIES" : "") + "</span><span class=\"rc-go\">PRESS HERE FOR THE MAP &#9654;</span></a>";
  }).catch(function () {});

  /* ---- 2. the hunt ---- */
  function hash(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function norm(p) { var s = String(p || "").split("?")[0].split("#")[0]; try { s = decodeURIComponent(s); } catch (e) {} s = s.replace(/\/index\.html$/, "/").replace(/\.html$/, ""); if (s.length > 1) s = s.replace(/\/$/, ""); return s.toLowerCase(); }

  function showBanner(info) {
    if (!banner || !info || !info.hunt) return;
    var left = info.left;
    banner.hidden = false;
    banner.innerHTML = "<a href=\"/tools/hunt/\"><span class=\"hb-coin\">&#9733;</span> <b>Daily Hunt:</b> " + (left > 0 ? left + " of " + info.prizes + " prizes left today &middot; win " + info.points + " bank points" : "all " + info.prizes + " prizes are taken today. Come back tomorrow!") + " <span class=\"hb-go\">Play &rarr;</span></a>";
  }

  var cache = null;
  try { cache = JSON.parse(get(G, "schsHunt") || "null"); } catch (e) {}
  function withInfo(cb) {
    if (cache && cache.date === today && Date.now() - (cache.ts || 0) < 300000) return cb(cache);
    post({ action: "info" }).then(function (j) { if (j && j.ok) { cache = { ts: Date.now(), date: j.date, target: j.target, salt: j.salt, left: j.left, prizes: j.prizes, points: j.points, hunt: { title: j.hunt.title } }; set(G, "schsHunt", JSON.stringify(cache)); cb(cache); } }).catch(function () {});
  }
  withInfo(function (info) {
    showBanner(info);
    if (location.pathname.indexOf("/tools/hunt") === 0) return;
    /* the server sends a one-way fingerprint of the chip's page; only that page asks for the real chip */
    if (info.target && String(hash(info.date + "|" + info.salt + "|" + norm(location.pathname))) === info.target) {
      post({ action: "chip", path: location.pathname }).then(function (j) { if (j && j.here) placeChip(j); }).catch(function () {});
    }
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
