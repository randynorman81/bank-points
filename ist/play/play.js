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
  return { order: order, $: $, $$: $$, shuffle: shuffle, esc: esc, tabs: tabs, rounds: rounds };
})();
