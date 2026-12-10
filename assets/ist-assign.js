/* Puts a "Your assignment" card at the top of an IST notes page, like the Python notes pages.
   The notes page needs:  <div class="wrap"><div class="ist-assign-root" data-lesson="8.1"></div></div>
   and, near the end of the page:  <script src="../../assets/ist-assign-data.js"></script><script src="../../assets/ist-assign.js"></script>
   The card is self-contained (its own dark colors and prefixed class names) so it looks the same on every notes page, light or dark.
   It shows the lesson's assignment, the walkthrough and assignment buttons (greyed out until the teacher opens them), and the lesson's own interactive. */
(function () {
  var roots = [].slice.call(document.querySelectorAll(".ist-assign-root"));
  if (!roots.length || !window.ISTASSIGN) return;
  /* data-lesson may hold more than one lesson id ("2.4 2.5") when one notes page serves two lessons: one card each */
  roots.forEach(function (r) { var ids = (r.getAttribute("data-lesson") || "").split(/\s+/).filter(Boolean), any = false; ids.forEach(function (id) { if (!window.ISTASSIGN[id]) return; var host = document.createElement("div"); r.appendChild(host); build(host, id); any = true; }); if (!any) r.style.display = "none"; });
  function build(root, id) {
  var d = window.ISTASSIGN[id];
  var css = document.createElement("style");
  css.textContent =
    ".ist-assign-root{max-width:1080px;margin:0 auto;padding:0}" +
    ".ia{background:#fff;border:1px solid #d9dee5;border-top:4px solid #9b1c2c;border-radius:16px;box-shadow:0 2px 10px #16202e0d;padding:20px 24px;margin:26px 0 12px;color:#2f3a48;text-align:left;font-family:Manrope,system-ui,sans-serif;line-height:1.5}" +
    ".ia .ia-lb{font-family:'JetBrains Mono',monospace;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#9b1c2c}" +
    ".ia h3{font-family:'Plus Jakarta Sans',system-ui,sans-serif;font-size:26px;font-weight:800;color:#16202e;margin:4px 0 6px;line-height:1.2}" +
    ".ia .ia-co{display:inline-block;font:800 12px Manrope,sans-serif;background:#eef1f4;border:1px solid #d9dee5;border-radius:100px;padding:2px 10px;margin-left:8px;vertical-align:middle;color:#2f3a48}" +
    ".ia p{margin:0 0 10px;font-size:15.5px;color:#2f3a48;max-width:760px}" +
    ".ia .ia-row{display:flex;gap:10px;flex-wrap:wrap;margin-top:12px}" +
    ".ia .ia-b{display:inline-block;font:800 15px Manrope,sans-serif;text-decoration:none;border-radius:9px;padding:11px 16px;background:#9b1c2c;color:#fff;border:1px solid #9b1c2c}" +
    ".ia .ia-b.ia-alt{background:#fff;color:#16202e;border:1px solid #9aa5b4}" +
    ".ia .ia-b.ia-fun{background:#FBBF24;color:#3b2a00;border-color:#FBBF24}" +
    ".ia .ia-b.ia-off{background:#f3f5f8;color:#6b7686;border:1px dashed #9aa5b4}" +
    ".ia .ia-why{font-size:13.5px;color:#56616f;margin-top:12px;max-width:760px;background:none;padding:0;border:0}";
  if (!document.getElementById("ia-css")) { css.id = "ia-css"; document.head.appendChild(css); }
  function esc(t) { return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  var base = "../lab/lab.html?lab=";
  if (d.links) {   /* projects handed in elsewhere (the capstone): plain buttons */
    var hl = '<div class="ia"><div class="ia-lb">Your project</div><h3>' + esc(d.title) + '<span class="ia-co">' + esc(d.company) + "</span></h3><p>" + esc(d.blurb) + "</p><div class=\"ia-row\">" +
      d.links.map(function (l, i) { return '<a class="ia-b ' + (i ? "ia-alt" : "") + '" href="' + esc(l.href) + '">' + esc(l.label) + "</a>"; }).join("") + (d.play ? '<a class="ia-b ia-fun" href="' + esc(d.play.href) + '">&#127918; Play: ' + esc(d.play.title) + "</a>" : "") + "</div>" +
      '<div class="ia-why">' + (d.play ? esc(d.play.blurb) : "") + "</div></div>";
    root.innerHTML = hl; return;
  }
  if (d.ed) {   /* web-editor lessons (Units 3 to 6): the walkthrough and assignment open in the Web Editor; Unit 3 rows follow live.js, Units 4 to 6 are always open */
    var E = d.ed;
    function edbtn(id, label, cls) { return '<a class="ia-b ' + cls + '" data-edid="' + id + '" href="' + esc(E.base + id) + '" target="_blank" rel="noopener">' + label + "</a>"; }
    var h2 = '<div class="ia"><div class="ia-lb">Your assignment</div><h3>' + esc(d.title) + '<span class="ia-co">' + esc(d.company) + "</span></h3><p>" + esc(d.blurb) + "</p>" +
      '<div class="ia-row">' + edbtn(E.a, "Open the assignment", "") + (d.play ? '<a class="ia-b ia-fun" href="' + esc(d.play.href) + '">&#127918; Play: ' + esc(d.play.title) + "</a>" : "") + (E.w ? edbtn(E.w, "Optional: guided walkthrough", "ia-alt") : "") + "</div>" +
      '<div class="ia-why">Read these notes, then build your page in the Web Editor. The Assignment tab lists every tag you must use, and how many times. ' + (d.play ? esc(d.play.blurb) : "") + "</div></div>";
    root.innerHTML = h2;
    var sc = document.createElement("script"); sc.src = E.live;
    sc.onload = function () { var live = window.U7_LIVE || []; [].slice.call(root.querySelectorAll("a[data-edid]")).forEach(function (a) { var id = a.getAttribute("data-edid").replace(/[wa]$/, ""); if (/^6\./.test(id) && live.indexOf(id) < 0) { a.removeAttribute("href"); a.removeAttribute("target"); a.classList.add("ia-off"); a.textContent += " (opens soon)"; } }); };
    document.head.appendChild(sc); return;
  }
  function btn(id, label, cls) { return id ? '<a class="ia-b ' + cls + '" data-lab="' + id + '" data-href="' + base + id + '">' + label + "</a>" : ""; }
  var h = '<div class="ia"><div class="ia-lb">Your assignment</div><h3>' + esc(d.title) + '<span class="ia-co">' + esc(d.company) + "</span></h3><p>" + esc(d.blurb) + "</p>";
  h += '<div class="ia-row">' + btn(d.w, "1. Start the walkthrough", "") + btn(d.a, (d.w ? "2. " : "1. ") + "Open the assignment", d.w ? "ia-alt" : "") +
    (d.play ? '<a class="ia-b ia-fun" href="' + esc(d.play.href) + '">&#127918; Play: ' + esc(d.play.title) + "</a>" : "") + "</div>";
  h += '<div class="ia-why">' + (d.w ? "Read these notes, do the walkthrough (it checks you really read them; 100% opens the assignment), then take on the assignment. " : "Read these notes, then take on the assignment. ") + (d.play ? esc(d.play.blurb) : "") + "</div></div>";
  root.innerHTML = h;
  /* the lab buttons stay greyed out until the teacher opens that lab */
  [].slice.call(root.querySelectorAll("a[data-lab]")).forEach(function (a) { a.removeAttribute("href"); a.classList.add("ia-off"); a.textContent += " (opens soon)"; });
  fetch("/api/istlab", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "open" }) }).then(function (r) { return r.json(); }).then(function (o) {
    var open = (o && o.open) || [];
    [].slice.call(root.querySelectorAll("a[data-lab]")).forEach(function (a) {
      if (open.indexOf(a.getAttribute("data-lab")) < 0) return;
      a.setAttribute("href", a.getAttribute("data-href")); a.classList.remove("ia-off"); a.textContent = a.textContent.replace(" (opens soon)", "");
    });
  }).catch(function () {});
  }
})();
