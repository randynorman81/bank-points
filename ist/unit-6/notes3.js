/* Shared behavior for the Unit 3 notes pages (lessons 3.1 to 3.10). Plain JavaScript, no network calls.
   1. Tap a part of a figure (g.hot) to read its caption under the figure.
   2. Sorters (.n3-sort .si): tap the right answer; wrong answers can be tried again.
   3. Quizzes: a <script class="n3quiz" type="application/json"> block becomes a quiz right after it. */
(function () {
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  /* 1. figures */
  document.querySelectorAll(".n3-fig g.hot").forEach(function (g) {
    g.setAttribute("tabindex", "0");
    g.setAttribute("role", "button");
    function show() {
      var fig = g.closest(".n3-fig"), out = fig && fig.querySelector(".n3-cap");
      fig.querySelectorAll("g.hot").forEach(function (x) { x.classList.remove("on"); });
      g.classList.add("on");
      if (out) out.innerHTML = "<b>" + esc(g.getAttribute("data-title")) + ".</b> " + esc(g.getAttribute("data-cap"));
    }
    g.addEventListener("click", show);
    g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(); } });
  });

  /* 2. sorters */
  document.querySelectorAll(".n3-sort .si").forEach(function (row) {
    var ans = row.getAttribute("data-ans"), fb = row.querySelector(".fb");
    row.querySelectorAll("button[data-v]").forEach(function (b) {
      b.addEventListener("click", function () {
        if (b.getAttribute("data-v") === ans) {
          fb.className = "fb ok";
          fb.textContent = "Right. " + (row.getAttribute("data-why") || "");
        } else {
          fb.className = "fb no";
          fb.textContent = "Not quite. " + (row.getAttribute("data-hint") || "Try another choice.");
        }
      });
    });
  });

  /* 3. quizzes */
  document.querySelectorAll("script.n3quiz").forEach(function (s) {
    var qs = [];
    try { qs = JSON.parse(s.textContent); } catch (e) { return; }
    var wrap = document.createElement("div");
    wrap.className = "n3-quiz";
    var got = 0, seen = 0;
    var score = document.createElement("div");
    score.className = "score";
    score.textContent = "0 of " + qs.length + " correct";
    qs.forEach(function (q) {
      var box = document.createElement("div");
      box.className = "q";
      box.innerHTML = "<p>" + esc(q.q) + "</p><div class=\"opts\"></div><div class=\"why\"></div>";
      var opts = box.querySelector(".opts"), why = box.querySelector(".why"), done = false;
      q.choices.forEach(function (c, i) {
        var b = document.createElement("button");
        b.type = "button";
        b.textContent = c;
        b.addEventListener("click", function () {
          if (done) return;
          done = true;
          seen++;
          var ok = i === q.answer;
          if (ok) got++;
          opts.querySelectorAll("button").forEach(function (x, j) {
            x.disabled = true;
            if (j === q.answer) x.classList.add("right");
          });
          if (!ok) b.classList.add("wrong");
          why.textContent = (ok ? "Correct. " : "Not this one. ") + (q.why || "");
          score.textContent = got + " of " + qs.length + " correct" + (seen === qs.length ? " \u2014 done" : "");
        });
        opts.appendChild(b);
      });
      wrap.appendChild(box);
    });
    wrap.insertBefore(score, wrap.firstChild);
    s.parentNode.insertBefore(wrap, s.nextSibling);
  });
})();
