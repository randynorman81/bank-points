PAGES = [
dict(dir="unit-10", file="play-7-1-site-planner.html", title="Plan Your Site", lesson="7.1",
  deck="A capstone goes better with a plan. Map your pages and links, track every requirement as you plan it, and catch the structure mistakes that cost points before you build.",
  notes=[("10-1-homepage-your-first-website.html", "Capstone brief"), ("project-check.html", "Project Requirements Checker")],
  css=""".pg{display:grid;grid-template-columns:1.3fr 1fr 1fr;gap:8px;align-items:center;background:var(--card);border:1px solid var(--rule);border-radius:10px;padding:8px 12px;margin:6px 0}.pg b{font-size:15px}.pg label{display:flex;gap:6px;align-items:center;font-size:14px;cursor:pointer}.pg input{width:17px;height:17px;accent-color:#38BDF8}
.req{display:grid;gap:6px;margin:8px 0}.req label,.cnt{background:var(--card);border:1px solid var(--rule);border-radius:9px;padding:9px 12px;display:flex;gap:10px;align-items:center;font-size:15px}.req input[type=checkbox]{width:18px;height:18px;accent-color:#38BDF8}.cnt{justify-content:space-between}.cnt .n{font:800 18px "JetBrains Mono",monospace;min-width:70px;text-align:center}.cnt button{font:800 16px Manrope;background:var(--panel);color:var(--ink);border:1px solid #2c3646;border-radius:8px;width:34px;height:34px;cursor:pointer}.cnt.ok{border-color:var(--ok)}.cnt.ok .n{color:var(--ok)}
.sec h3{font-size:18px;margin:16px 0 6px}.ck{margin:12px 0}
@media(max-width:640px){.pg{grid-template-columns:1fr}}""",
  panes=[("map", "1. Map the site", '<div class="say"><small>Structure checks</small>Add pages, then link every page to the homepage and the homepage to every page. Turn all the structure checks green.</div><div class="opts"><button class="btn" id="addpg">Add a page</button><button class="btn alt" id="rmpg">Remove the last page</button></div><div id="pages"></div><ul class="goal" id="sgoals"></ul><div class="fb" id="mfb"></div>'),
         ("track", "2. Requirements tracker", '<div class="say"><small>Plan it</small>Tick each minimum when your plan covers it, and count your pictures, links and cards. Everything green means your plan is complete.</div><div class="hud"><span class="pill">Done <b id="tdone">0</b> / <b id="ttot">0</b></span></div><div id="track"></div>'),
         ("q", "3. Check yourself", '<div id="q"></div>')],
  js="""
  /* ---- 1. map ---- */
  var NAMES = ["Home", "About", "Gallery", "Contact", "Shop", "Blog"], pgs = [{ n: "Home" }, { n: "About", from: false, back: false }, { n: "Gallery", from: false, back: false }], navSame = false, did = {};
  function checks() { var o = pgs.slice(1), hl = o.length > 0 && o.every(function (p) { return p.from; }), bl = o.length > 0 && o.every(function (p) { return p.back; });
    return [["At least 3 pages", pgs.length >= 3], ["The homepage links to every other page", hl], ["Every other page links back to the homepage", bl], ["Every page has the same navbar", navSame]]; }
  function drawMap() {
    P.$("#pages").innerHTML = '<div class="pg"><b>Home (index.html)</b><label><input type="checkbox" id="nav" ' + (navSame ? "checked" : "") + '> same navbar on every page</label><span class="note">the homepage introduces the site</span></div>' +
      pgs.slice(1).map(function (p, i) { return '<div class="pg"><b>' + p.n + '</b><label><input type="checkbox" data-i="' + i + '" data-k="from" ' + (p.from ? "checked" : "") + '> Home links to it</label><label><input type="checkbox" data-i="' + i + '" data-k="back" ' + (p.back ? "checked" : "") + '> it links back to Home</label></div>'; }).join("");
    var c = checks(); P.$("#sgoals").innerHTML = c.map(function (x) { return '<li class="' + (x[1] ? "did" : "") + '">' + x[0] + '</li>'; }).join("");
    var all = c.every(function (x) { return x[1]; }); P.$("#mfb").className = "fb " + (all ? "ok" : ""); P.$("#mfb").textContent = all ? "Structure complete. This is what the checker looks for: a homepage that links out, pages that link back, and one consistent look." : "";
    if (all && !did.map) { did.map = 1; T.mark("map"); } }
  P.$("#pages").addEventListener("change", function (e) { var c = e.target; if (c.id === "nav") { navSame = c.checked; } else { pgs[+c.getAttribute("data-i") + 1][c.getAttribute("data-k")] = c.checked; } drawMap(); });
  P.$("#addpg").onclick = function () { if (pgs.length < 6) { pgs.push({ n: NAMES[pgs.length], from: false, back: false }); drawMap(); } };
  P.$("#rmpg").onclick = function () { if (pgs.length > 1) { pgs.pop(); drawMap(); } };
  drawMap();
  /* ---- 2. tracker ---- */
  var GROUPS = [["Structure", ["Every page has a real title tag and a heading 1", "Every page links the same stylesheets (a consistent look)"]],
    ["HTML skills", ["Headings, paragraphs, bold and italic text", "At least one list", "A horizontal line (hr)", "A span that styles a few words", "At least one table with header cells and a data row", "Padding, border and margin used on purpose"]],
    ["CSS skills", ["All styling in an external style.css linked from every page", "At least one class rule and one id rule", "A hover effect with a smooth transition", "A section laid out with flexbox or grid"]],
    ["Bootstrap skills", ["The Bootstrap link in every page's head", "The same navbar on every page, with real working links", "Bootstrap's grid (container, row, columns) used at least once", "A form with at least 2 labeled fields and a submit button"]]];
  var COUNT = [["Pictures, each with real alt text and a set width", 6], ["Links to other websites (https://), each with real link text", 4], ["Bootstrap cards", 2]], cnt = [0, 0, 0], ticks = {};
  var tr = ""; GROUPS.forEach(function (g, gi) { tr += '<div class="sec"><h3>' + g[0] + '</h3><div class="req">' + g[1].map(function (t, i) { return '<label><input type="checkbox" data-g="' + gi + '" data-i="' + i + '"> ' + P.esc(t) + '</label>'; }).join("") + '</div></div>'; });
  tr += '<div class="sec"><h3>Count them</h3>' + COUNT.map(function (c, i) { return '<div class="cnt" id="c' + i + '"><span>' + P.esc(c[0]) + ' (at least ' + c[1] + ')</span><span><button data-i="' + i + '" data-d="-1">&minus;</button> <span class="n" id="n' + i + '">0 / ' + c[1] + '</span> <button data-i="' + i + '" data-d="1">+</button></span></div>'; }).join("") + '</div>';
  P.$("#track").innerHTML = tr; var total = GROUPS.reduce(function (s, g) { return s + g[1].length; }, 0) + COUNT.length; P.$("#ttot").textContent = total;
  function upd() { var d = P.$$("#track input:checked").length + COUNT.filter(function (c, i) { return cnt[i] >= c[1]; }).length; P.$("#tdone").textContent = d; if (d === total) T.mark("track"); }
  P.$("#track").addEventListener("change", upd);
  P.$("#track").addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; var i = +b.getAttribute("data-i"); cnt[i] = Math.max(0, Math.min(20, cnt[i] + +b.getAttribute("data-d"))); P.$("#n" + i).textContent = cnt[i] + " / " + COUNT[i][1]; P.$("#c" + i).classList.toggle("ok", cnt[i] >= COUNT[i][1]); upd(); });
  /* ---- 3. check yourself ---- */
  P.rounds(P.$("#q"), [
    { who: "Structure", prompt: "How many pages does the capstone need, at least?", options: ["3", "1", "2", "5"], answer: 0, why: "A homepage and at least 2 more pages, each linked from the homepage." },
    { who: "Structure", prompt: "Which pages must link back to the homepage?", options: ["Every other page", "Only the last page", "None: the navbar does it", "Only the About page"], answer: 0, why: "Every other page links back to the homepage." },
    { who: "CSS", prompt: "Where should your styling live?", options: ["In an external style.css linked from every page", "In style attributes on every tag", "In a style tag on each page", "Only in the Bootstrap file"], answer: 0, why: "No style attributes doing the heavy lifting: at most 3 per page, and no style tags." },
    { who: "CSS", prompt: "Which rule counts as a hover effect with a smooth transition?", options: ["a:hover with a transition on the link", "a:hover alone with no transition anywhere", "A bigger font on the link", "An id on the link"], answer: 0, why: "You need a :hover rule plus a transition on that element." },
    { who: "Bootstrap", prompt: "What must be in the head of every page?", options: ["The Bootstrap link", "The navbar", "The form", "The cards"], answer: 0, why: "The Bootstrap link goes in every page's head." },
    { who: "HTML", prompt: "How many pictures does the capstone need, and what does each need?", options: ["At least 6, each with real alt text and a set width", "At least 2, any size", "At least 6, no alt text", "One big picture"], answer: 0, why: "Six pictures, each with a real alt description and a set width." }
  ], { onDone: function () { T.mark("q"); } });
""")
]
