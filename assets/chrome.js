/* Puts the site's top bar (logo, search, Ask Mr. Norman, section pills, Daily Hunt) on the lesson, notes, study-guide and unit pages
   that were built with their own styles and so had no site menu. The Worker adds this script to every page; pages that already
   show the bar, and the full-screen tools (editors, games, graders), are left alone. */
(function () {
  "use strict";
  try { if (window.top !== window.self) return; } catch (e) { return; }
  var built = document.querySelector(".ch-top[data-ssr]");   /* the server built the header already: just load the script that wires the search and the "Now in" pill */
  if (built) {
    var wire = function () {
      if (typeof renderHeader === "function") { renderHeader(); return; }
      var s = document.createElement("script"); s.src = "/assets/nav.js?v=4";
      s.onload = function () { if (typeof renderHeader === "function") renderHeader(); };
      document.head.appendChild(s);
    };
    if (document.readyState === "complete") wire(); else window.addEventListener("load", wire);
    return;
  }
  if (document.getElementById("site-header-root") || document.querySelector(".ch-top")) return;
  var p = location.pathname.replace(/\.html$/, "");
  /* only the three course folders (notes, unit hubs, study guides, practice tests) */
  if (!/^\/(ist|apcsp|ec)\//.test(p)) return;
  /* never on full-screen tools: editors, games, graders, teacher dashboards, labs and quizzes */
  if (/(^|[\/-])(editor|game|games|grade|grader|teacher|dashboard|arena|play|quest|lab|report|admin|final-games|midterm-games|packet-quest|simulator)([\/-]|$)/.test(p)) return;
  if (/\/(python|arduino|tools|quiz)\//.test(p)) return;
  function go() {
    if (document.getElementById("site-header-root")) return;
    var root = document.createElement("div"); root.id = "site-header-root";
    document.body.insertBefore(root, document.body.firstChild);
    if (typeof renderHeader === "function") { renderHeader(); return; }
    var s = document.createElement("script"); s.src = "/assets/nav.js?v=3";
    s.onload = function () { if (typeof renderHeader === "function") renderHeader(); };
    document.head.appendChild(s);
  }
  if (document.body) go(); else document.addEventListener("DOMContentLoaded", go);
})();
