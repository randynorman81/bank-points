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
  return { $: $, $$: $$, shuffle: shuffle, esc: esc, tabs: tabs, rounds: rounds };
})();
