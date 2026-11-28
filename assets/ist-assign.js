/* Puts a "Your assignment" card at the top of an IST notes page, like the Python notes pages.
   The notes page needs:  <div class="wrap"><div class="ist-assign-root" data-lesson="8.1"></div></div>
   and, near the end of the page:  <script src="../../assets/ist-assign-data.js"></script><script src="../../assets/ist-assign.js"></script>
   The card shows the lesson's assignment, the walkthrough and assignment buttons (they stay greyed out until the teacher opens them), and the lesson's own interactive. */
(function () {
  var root = document.querySelector(".ist-assign-root");
  if (!root || !window.ISTASSIGN) return;
  var d = window.ISTASSIGN[root.getAttribute("data-lesson")];
  if (!d) { root.style.display = "none"; return; }
  var css = document.createElement("style");
  css.textContent =
    ".ia{background:linear-gradient(120deg,var(--acc-tint,rgba(56,189,248,.14)),var(--card,#151A24) 65%);border:2px solid var(--acc,#38BDF8);border-radius:12px;padding:20px 24px;margin:26px 0 6px}" +
    ".ia .lb{font-family:'JetBrains Mono',monospace;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--acc-ink,#9FE0FB)}" +
    ".ia h3{font-family:'Fraunces',Georgia,serif;font-size:26px;font-weight:600;color:#fff;margin:4px 0 6px}" +
    ".ia .co{display:inline-block;font:800 12px Manrope,sans-serif;background:rgba(0,0,0,.3);border:1px solid var(--rule,#232B38);border-radius:100px;padding:2px 10px;margin-left:8px;vertical-align:middle;color:#DDE6F2}" +
    ".ia p{margin:0 0 10px;font-size:15.5px;color:#C4CDD8;max-width:760px}" +
    ".ia .row{display:flex;gap:10px;flex-wrap:wrap;margin-top:12px}" +
    ".ia a.b,.ia span.b{display:inline-block;font:800 15px Manrope,sans-serif;text-decoration:none;border-radius:9px;padding:11px 16px;background:var(--acc,#38BDF8);color:#082F49}" +
    ".ia a.b.alt{background:rgba(0,0,0,.28);color:#fff;border:1px solid var(--rule,#2c3646)}" +
    ".ia a.b.fun{background:#FBBF24;color:#3b2a00}" +
    ".ia span.b.off{background:rgba(0,0,0,.25);color:#8B9AAE;border:1px dashed #3A4658}" +
    ".ia .why{font-size:13.5px;color:#8B9AAE;margin-top:12px}";
  document.head.appendChild(css);
  function esc(t) { return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  var base = "../lab/lab.html?lab=";
  function btn(id, label, cls) { return id ? '<a class="b ' + cls + '" data-lab="' + id + '" data-href="' + base + id + '"><span class="t">' + label + "</span></a>" : ""; }
  var h = '<div class="ia"><div class="lb">Your assignment</div><h3>' + esc(d.title) + '<span class="co">' + esc(d.company) + "</span></h3><p>" + esc(d.blurb) + "</p>";
  h += '<div class="row">' + btn(d.w, "1. Start the walkthrough", "") + btn(d.a, (d.w ? "2. " : "1. ") + "Open the assignment", d.w ? "alt" : "") +
    (d.play ? '<a class="b fun" href="' + esc(d.play.href) + '">&#127918; Play: ' + esc(d.play.title) + "</a>" : "") + "</div>";
  h += '<div class="why">' + (d.w ? "Read these notes, do the walkthrough (it checks you really read them; 100% opens the assignment), then take on the assignment. " : "Read these notes, then take on the assignment. ") + (d.play ? esc(d.play.blurb) : "") + "</div></div>";
  root.innerHTML = h;
  var labs = [].slice.call(root.querySelectorAll("a[data-lab]"));
  labs.forEach(function (a) { var s = document.createElement("span"); s.className = "b off " + a.className.replace(/\bb\b/, "").trim(); s.setAttribute("data-lab", a.getAttribute("data-lab")); s.setAttribute("data-href", a.getAttribute("data-href")); s.innerHTML = a.innerHTML + " (opens soon)"; a.parentNode.replaceChild(s, a); });
  fetch("/api/istlab", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "open" }) }).then(function (r) { return r.json(); }).then(function (o) {
    var open = (o && o.open) || [];
    [].slice.call(root.querySelectorAll("span[data-lab]")).forEach(function (s) {
      if (open.indexOf(s.getAttribute("data-lab")) < 0) return;
      var a = document.createElement("a"); a.className = s.className.replace("off", "").replace(/\s+/g, " ").trim(); a.setAttribute("href", s.getAttribute("data-href")); a.innerHTML = s.innerHTML.replace(" (opens soon)", ""); s.parentNode.replaceChild(a, s);
    });
  }).catch(function () {});
})();
