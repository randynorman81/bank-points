/* Embedded Computing (v6) Parsons puzzles.
   Reads window.V6_PARSONS, which each unit's parsons-data.js sets:
   { unit: "1", title: "Unit 1: ...", lessons: { "1.1": { title, problems: [ { title, story, steps, decoys, why } ] } } }
   Practice only: nothing here is graded. Progress is saved in this browser. */
(function () {
  var D = window.V6_PARSONS || { unit: "?", title: "Parsons Problems", lessons: {} };
  var app = document.getElementById("app");
  var Q = new URLSearchParams(location.search);
  var KEY = "v6:parsons:" + D.unit + ":";
  var NOTE = '<span class="note">Practice only. Not graded. Drag the pieces into order, then press Check.</span>';

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function load(id) {
    try { return JSON.parse(localStorage.getItem(KEY + id) || "{}"); } catch (e) { return {}; }
  }
  function save(id, v) {
    try { localStorage.setItem(KEY + id, JSON.stringify(v)); } catch (e) {}
  }
  function doneCount(id) {
    var s = load(id);
    return D.lessons[id].problems.filter(function (p, i) { return s[i]; }).length;
  }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = a[i];
      a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function hub() {
    document.title = "Parsons Problems | " + D.title;
    var ids = Object.keys(D.lessons);
    app.innerHTML =
      '<div class="crumb"><a href="index.html">' + esc(D.title) + '</a> / Parsons Problems</div>' +
      '<h1>Parsons Problems</h1>' +
      '<p class="lede">Each puzzle gives you the steps in the wrong order, and sometimes a piece that does not belong. Put the pieces in order, then press Check. Your answer is always checked against the order that makes the system work.</p>' +
      NOTE +
      '<div class="grid">' + ids.map(function (id) {
        var n = doneCount(id), total = D.lessons[id].problems.length;
        return '<a class="card" href="?l=' + id + '"><span class="n">' + esc(id) + '</span><h3>' + esc(D.lessons[id].title) +
          '</h3><div class="bar"><i style="width:' + Math.round(100 * n / total) + '%"></i></div><small>' +
          n + ' of ' + total + ' solved</small></a>';
      }).join("") + "</div>";
  }

  function lesson(id) {
    var L = D.lessons[id], s = load(id);
    document.title = id + " Parsons Problems | " + D.title;
    app.innerHTML =
      '<div class="crumb"><a href="index.html">' + esc(D.title) + '</a> / <a href="?">Parsons Problems</a> / ' + esc(id) + '</div>' +
      '<h1>' + esc(id) + " " + esc(L.title) + "</h1>" + NOTE +
      '<div class="plist">' + L.problems.map(function (p, i) {
        return '<a class="' + (s[i] ? "done" : "") + '" href="?l=' + id + "&p=" + (i + 1) + '"><b>' +
          (s[i] ? "&#10003;" : i + 1) + "</b>" + esc(p.title) + "</a>";
      }).join("") + "</div>";
  }

  function problem(id, pi) {
    var L = D.lessons[id], P = L.problems[pi];
    document.title = id + "." + (pi + 1) + " " + P.title + " | Parsons Problems";
    var pieces = P.steps.concat(P.decoys || []), order;
    do { order = shuffle(pieces); }
    while (order.length > 1 && order.slice(0, P.steps.length).join("|") === P.steps.join("|"));
    var last = pi + 1 >= L.problems.length;
    var next = last ? "?l=" + id : "?l=" + id + "&p=" + (pi + 2);
    app.innerHTML =
      '<div class="crumb"><a href="index.html">' + esc(D.title) + '</a> / <a href="?">Parsons</a> / <a href="?l=' + id + '">' + esc(id) + " " + esc(L.title) + "</a></div>" +
      '<div class="prob"><h2>' + esc(id) + "." + (pi + 1) + " " + esc(P.title) + "</h2>" + NOTE +
      '<div class="story">' + esc(P.story) + ((P.decoys && P.decoys.length) ? " <b>One piece does not belong. Leave it out.</b>" : "") + "</div>" +
      '<div class="zones"><div class="zone"><h4>Pieces</h4><div class="drop" id="bank"></div></div>' +
      '<div class="zone"><h4>Your answer: first step at the top</h4><div class="drop ans" id="ans"></div></div></div>' +
      '<div class="acts"><button class="btn go" id="chk">Check</button><button class="btn" id="rst">Start over</button>' +
      '<a class="btn" id="nxt" href="' + next + '" hidden>' + (last ? "Back to the list" : "Next puzzle") + "</a></div>" +
      '<div id="out" aria-live="polite"></div></div>';

    var bank = document.getElementById("bank"), ans = document.getElementById("ans"), out = document.getElementById("out");

    // Code lines keep their spaces (indentation matters) and use a monospace font.
    function looksLikeCode(t) {
      return /^\s/.test(t) || /:$/.test(t) || /\(.*\)/.test(t) || /==|!=|>=|<=|\s=\s/.test(t) || /^(from|import)\s/.test(t);
    }
    function piece(t) {
      var d = document.createElement("div");
      d.className = "piece" + (looksLikeCode(t) ? " code" : "");
      d.setAttribute("data-t", t);
      d.innerHTML = '<span class="num"></span><span class="txt">' + esc(t) + "</span>";
      return d;
    }
    function numbers() {
      [].forEach.call(ans.children, function (c, i) {
        c.querySelector(".num").textContent = (i + 1) + ".";
        c.classList.remove("good", "bad");
      });
    }
    function fill() {
      bank.innerHTML = ""; ans.innerHTML = "";
      order.forEach(function (t) { bank.appendChild(piece(t)); });
      numbers(); out.innerHTML = "";
      document.getElementById("nxt").hidden = true;
    }
    var opts = { group: "pz", animation: 150, onSort: numbers, onAdd: numbers, onRemove: numbers };
    if (window.Sortable) { new Sortable(bank, opts); new Sortable(ans, opts); }
    else { out.innerHTML = '<div class="msg no">The drag tool did not load. Check your connection and refresh the page.</div>'; }
    fill();

    document.getElementById("rst").onclick = fill;
    document.getElementById("chk").onclick = function () {
      var got = [].map.call(ans.children, function (c) { return c.getAttribute("data-t"); });
      var want = P.steps;
      numbers();
      if (!got.length) {
        out.innerHTML = '<div class="msg no"><b>Nothing in your answer yet.</b> Drag the pieces to the right side.</div>';
        return;
      }
      var decoys = P.decoys || [];
      var extra = got.filter(function (t) { return decoys.indexOf(t) >= 0; });
      if (extra.length) {
        out.innerHTML = '<div class="msg no"><b>One of your pieces does not belong.</b> Take out the piece that is not a step of this system, then check again.</div>';
        return;
      }
      if (got.length !== want.length) {
        out.innerHTML = '<div class="msg no"><b>Not yet.</b> Your answer has ' + got.length + " pieces. The answer has " + want.length + ". Check that every step is there.</div>";
        return;
      }
      var wrong = -1;
      for (var i = 0; i < want.length; i++) { if (got[i] !== want[i]) { wrong = i; break; } }
      if (wrong >= 0) {
        [].forEach.call(ans.children, function (c, i) { c.classList.add(got[i] === want[i] ? "good" : "bad"); });
        out.innerHTML = '<div class="msg no"><b>Not quite.</b> Step ' + (wrong + 1) + " is in the wrong place. Look at what has to happen first, and try again.</div>";
        return;
      }
      [].forEach.call(ans.children, function (c) { c.classList.add("good"); });
      var s = load(id); s[pi] = true; save(id, s);
      out.innerHTML = '<div class="msg ok"><b>Correct!</b> ' + esc(P.why || "") + "</div>";
      document.getElementById("nxt").hidden = false;
    };
  }

  function route() {
    var id = Q.get("l"), p = Q.get("p");
    if (!id || !D.lessons[id]) return hub();
    if (!p) return lesson(id);
    var pi = parseInt(p, 10) - 1;
    if (isNaN(pi) || pi < 0 || pi >= D.lessons[id].problems.length) return lesson(id);
    return problem(id, pi);
  }

  if (typeof renderHeader === "function") renderHeader();
  route();
})();
