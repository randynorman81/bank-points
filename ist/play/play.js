/* Tiny helpers shared by the IST lesson interactives. */
window.Play = (function () {
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  /* tabs: [{id, label}], onShow(id) */
  function tabs(root, list, onShow) {
    root.innerHTML = list.map(function (t, i) { return '<button class="tab' + (i ? "" : " on") + '" data-t="' + t.id + '">' + esc(t.label) + '<span class="chk"></span></button>'; }).join("");
    function show(id) { $$(".tab", root).forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-t") === id); }); $$("[data-pane]").forEach(function (p) { p.style.display = p.getAttribute("data-pane") === id ? "" : "none"; }); if (onShow) onShow(id); }
    root.addEventListener("click", function (e) { var b = e.target.closest(".tab"); if (b) show(b.getAttribute("data-t")); });
    show(list[0].id);
    return { show: show, mark: function (id) { var b = $('.tab[data-t="' + id + '"] .chk', root); if (b) b.textContent = "✓"; } };
  }
  /* a multiple-choice round engine: items = [{who, prompt, options:[..], answer:index, why, miss}] */
  function rounds(root, items, o) {
    o = o || {}; var i = 0, score = 0, streak = 0, best = 0, order = shuffle(items.map(function (_, k) { return k; }));
    function draw() {
      if (i >= order.length) {
        root.innerHTML = '<div class="done"><h2>' + (score === order.length ? "Flawless." : score >= order.length * 0.7 ? "Nice work." : "Good start.") + '</h2><p>' + score + ' of ' + order.length + ' on the first try. Best streak: ' + best + '.</p><button class="btn" id="pr_again">Play again</button></div>';
        $("#pr_again", root).onclick = function () { i = 0; score = 0; streak = 0; order = shuffle(order); draw(); };
        if (o.onDone) o.onDone(score, order.length);
        return;
      }
      var it = items[order[i]], opts = shuffle(it.options.map(function (t, k) { return { t: t, k: k }; })), tried = false;
      root.innerHTML = '<div class="hud"><span class="pill">Round <b>' + (i + 1) + '</b> / ' + order.length + '</span><span class="pill">Score <b>' + score + '</b></span><span class="pill">Streak <b>' + streak + '</b></span></div>' +
        '<div class="say"><small>' + esc(it.who || "Question") + '</small>' + it.prompt + '</div><div class="opts">' + opts.map(function (x) { return '<button class="opt" data-k="' + x.k + '">' + esc(x.t) + '</button>'; }).join("") + '</div><div class="fb"></div><div id="pr_next"></div>';
      $$(".opt", root).forEach(function (b) {
        b.onclick = function () {
          if (b.classList.contains("ok")) return;
          var k = +b.getAttribute("data-k"), fb = $(".fb", root);
          if (k === it.answer) {
            b.classList.add("ok"); $$(".opt", root).forEach(function (x) { x.disabled = true; });
            if (!tried) { score++; streak++; best = Math.max(best, streak); }
            fb.className = "fb ok"; fb.innerHTML = "Right. " + (it.why || "");
            $("#pr_next", root).innerHTML = '<button class="btn" id="pr_go">' + (i + 1 >= order.length ? "See results" : "Next") + '</button>';
            $("#pr_go", root).onclick = function () { i++; draw(); };
          } else {
            tried = true; streak = 0; b.classList.add("no"); b.disabled = true; fb.className = "fb no"; fb.innerHTML = "Not quite. " + (it.miss || "Think about what the notes say, then try again.");
          }
        };
      });
    }
    draw();
  }
  /* put-in-order: items = correct order of strings; arrows to move; o.onDone() when right */
  function order(root, items, o) {
    o = o || {}; var cur = shuffle(items), done = false;
    function draw(res) {
      root.innerHTML = '<ul class="tl">' + cur.map(function (t, i) { return '<li class="' + (res ? (items.indexOf(t) === i ? "ok" : "bad") : "") + '"><b>' + (i + 1) + '</b><span>' + esc(t) + '</span><button data-d="-1" data-i="' + i + '">&#9650;</button><button data-d="1" data-i="' + i + '">&#9660;</button></li>'; }).join("") + '</ul><div class="opts"><button class="btn" id="po_chk">Check my order</button></div><div class="fb" id="po_fb"></div>';
    }
    root.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      if (b.id === "po_chk") {
        var right = cur.filter(function (t, i) { return items.indexOf(t) === i; }).length, fb = $("#po_fb", root); draw(true);
        fb = $("#po_fb", root); if (right === items.length) { fb.className = "fb ok"; fb.textContent = o.win || "Perfect order."; if (!done) { done = true; if (o.onDone) o.onDone(); } } else { fb.className = "fb no"; fb.textContent = right + " of " + items.length + " are in the right place. Green are right, red are not. Fix the red ones and check again."; }
        return;
      }
      var i = +b.getAttribute("data-i"), j = i + +b.getAttribute("data-d"); if (isNaN(i) || j < 0 || j >= cur.length) return;
      var t = cur[i]; cur[i] = cur[j]; cur[j] = t; draw(false);
    });
    draw(false);
  }
  /* a live code lab: cfg = { html, css (string or null), full (bool: the HTML box is a whole page), bootstrap (bool), tasks:[{t, test(d, w, src)}], onDone } */
  /* the HTML editor's highlighter (ist/unit-6/syntax-colors.js), loaded once; labs still work without it */
  var HL_BASE = "../unit-6/";
  function loadOnce(src, cb) {
    var s = document.createElement("script");
    s.src = src; s.onload = cb; s.onerror = cb;
    document.head.appendChild(s);
  }
  function loadHL(cb) {
    if (window.SYNTAX) return cb();
    var next = function () { loadOnce(HL_BASE + "syntax-colors.js", function () { cb(); }); };
    if (window.HTMLCheck) next(); else loadOnce(HL_BASE + "html-check.js", next);
  }
  /* put a colored copy under a code box; the box itself stays a normal, editable textarea */
  function wrapHL(ta, kind) {
    var wrap = document.createElement("div"); wrap.className = "hlbox";
    var pre = document.createElement("pre"); pre.className = "hlpre"; pre.setAttribute("aria-hidden", "true");
    ta.parentNode.insertBefore(wrap, ta); wrap.appendChild(pre); wrap.appendChild(ta);
    ta.classList.add("hlta");
    function paint() {
      var S = window.SYNTAX; if (!S) return;
      pre.innerHTML = (kind === "css" ? S.css : S.html)(ta.value) + "\n ";
      pre.scrollTop = ta.scrollTop; pre.scrollLeft = ta.scrollLeft;
    }
    ta.addEventListener("scroll", function () { pre.scrollTop = ta.scrollTop; pre.scrollLeft = ta.scrollLeft; });
    ta.addEventListener("input", paint);
    return paint;
  }

  function codeLab(root, cfg) {
    var hasCss = cfg.css != null, done = false, timer = null;
    root.innerHTML = '<div class="lab2"><div class="ed"><label class="edl">' + (cfg.full ? "Your page (HTML)" : "HTML") + '</label><textarea class="ta" id="cl_html" spellcheck="false"></textarea>' + (hasCss ? '<label class="edl">CSS</label><textarea class="ta" id="cl_css" spellcheck="false"></textarea>' : "") + '<div class="opts"><button class="btn alt" id="cl_reset">Reset the code</button></div></div><div class="pv"><label class="edl">Live preview</label><iframe id="cl_fr" title="Preview" sandbox="allow-same-origin"></iframe></div></div><ul class="goal" id="cl_goals">' + cfg.tasks.map(function (t, i) { return '<li data-i="' + i + '">' + (i + 1) + '. ' + t.t + '</li>'; }).join("") + '</ul><div class="fb" id="cl_fb"></div>';
    var th = $("#cl_html", root), tc = $("#cl_css", root), fr = $("#cl_fr", root);
    th.value = cfg.html; if (hasCss) tc.value = cfg.css;
    function doc() {
      var h = th.value, c = hasCss ? tc.value : "", bs = cfg.bootstrap ? '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">' : "";
      if (cfg.full) { var d = h; if (bs && d.indexOf("bootstrap") < 0) d = d; if (c) d = d.replace("</head>", "<style>" + c + "</style></head>"); return d; }
      return "<!DOCTYPE html><html><head><meta charset=\"utf-8\">" + bs + "<style>body{font-family:Georgia,serif;margin:14px;color:#111;background:#fff}" + "</style><style>" + c + "</style></head><body>" + h + "</body></html>";
    }
    function run() {
      fr.onload = function () {
        var d = fr.contentDocument, w = fr.contentWindow, src = { html: th.value, css: hasCss ? tc.value : "" }, all = true;
        cfg.tasks.forEach(function (t, i) { var ok = false; try { ok = !!t.test(d, w, src); } catch (e) { ok = false; } $('#cl_goals li[data-i="' + i + '"]', root).classList.toggle("did", ok); if (!ok) all = false; });
        var fb = $("#cl_fb", root); if (all) { fb.className = "fb ok"; fb.textContent = cfg.win || "Every task is done. Nice work."; if (!done) { done = true; if (cfg.onDone) cfg.onDone(); } } else { fb.className = "fb"; fb.textContent = ""; }
      };
      fr.srcdoc = doc();
    }
    function later() { clearTimeout(timer); timer = setTimeout(run, 250); }
    th.addEventListener("input", later); if (hasCss) tc.addEventListener("input", later);
    var paints = [];
    loadHL(function () {
      paints.push(wrapHL(th, "html"));
      if (hasCss) paints.push(wrapHL(tc, "css"));
      paints.forEach(function (p) { p(); });
    });
    $("#cl_reset", root).onclick = function () { th.value = cfg.html; if (hasCss) tc.value = cfg.css; paints.forEach(function (p) { p(); }); run(); };
    run();
  }
  /* a Karel puzzle (needs ../karel/engine.js and ui.js): cfg = { world, starter, solution, hidden:[worlds], kopts, req:[html], rules:{mustUse:[], mustDefine:[], minComments:n, indent:true}, onDone } */
  function karel(root, cfg) {
    var K = window.KarelEngine, opts = Object.assign({ requireMain: true, maxSteps: 60000, maxCommands: 3000 }, cfg.kopts || {}), saved = cfg.starter, done = false;
    var worlds = [cfg.world].concat(cfg.hidden || []), refs = worlds.map(function (w) { return K.run(cfg.solution, w, opts); });
    if (refs.some(function (r) { return !r.ok; })) { root.innerHTML = '<div class="fb no">The reference solution failed: ' + esc(JSON.stringify(refs[0].error)) + '</div>'; return; }
    var item = { world: cfg.world, starter: cfg.starter, goal: refs[0].final, req: cfg.req || [], kopts: opts };
    root.innerHTML = '<div id="kmount"></div><div class="opts"><button class="btn" id="kcheck">Check my program</button></div><ul class="goal" id="kres"></ul><div class="fb" id="kfb"></div>';
    window.KarelUI.mount($("#kmount", root), item, { get: function () { return saved; }, set: function (c) { saved = c; } });
    function indentOk(code) { var depth = 0, unit = 0, ok = true; code.split("\n").forEach(function (l) { var t = l.trim(); if (!t) return; var lead = /^ */.exec(l)[0].length, d = depth - (/^\}/.test(t) ? 1 : 0); if (d > 0) { if (!unit) unit = lead / d; if (lead !== d * unit || (unit !== 2 && unit !== 4)) ok = false; } else if (lead !== 0) ok = false; depth += (t.match(/\{/g) || []).length - (t.match(/\}/g) || []).length; }); return ok; }
    $("#kcheck", root).onclick = function () {
      var code = $(".kta", root).value, rows = [], rules = cfg.rules || {};
      worlds.forEach(function (w, i) { var r = K.run(code, w, opts), c = K.compare(r, refs[i]); rows.push([(worlds.length > 1 ? (i ? "Hidden world " + i : "The world above") : "Karel ends the way the goal shows"), c.ok, c.ok ? "" : c.why]); });
      (rules.mustUse || []).forEach(function (u) { rows.push(["Uses " + (u === "for" ? "a for loop" : u === "while" ? "a while loop" : u === "if" ? "an if statement" : u === "else" ? "an else" : u), new RegExp("\\b" + u + "\\b").test(code.replace(/\/\/.*$/gm, "")), ""]); });
      (rules.mustDefine || []).forEach(function (n) { rows.push(["Defines a function called " + n, new RegExp("function\\s+" + n + "\\s*\\(").test(code) && new RegExp("\\b" + n + "\\s*\\(\\s*\\)\\s*;").test(code), "Define it AND call it"]); });
      if (rules.minComments) rows.push(["At least " + rules.minComments + " comments (//)", (code.match(/\/\//g) || []).length >= rules.minComments, ""]);
      if (rules.indent) rows.push(["Indented correctly (2 or 4 spaces per level, closing braces lined up)", indentOk(code), "Each line inside { } is indented one more level, and a } lines up with the line that opened it"]);
      $("#kres", root).innerHTML = rows.map(function (r) { return '<li class="' + (r[1] ? "did" : "") + '">' + esc(r[0]) + (r[1] || !r[2] ? "" : ' <span class="note">&mdash; ' + esc(r[2]) + "</span>") + "</li>"; }).join("");
      var all = rows.every(function (r) { return r[1]; }), fb = $("#kfb", root); fb.className = "fb " + (all ? "ok" : "no"); fb.textContent = all ? (cfg.win || "Solved. Karel does exactly what the goal shows.") : "Not yet. Fix the red lines and check again.";
      if (all && !done) { done = true; if (cfg.onDone) cfg.onDone(); }
    };
  }
  return { karel: karel, codeLab: codeLab, order: order, $: $, $$: $$, shuffle: shuffle, esc: esc, tabs: tabs, rounds: rounds };
})();
