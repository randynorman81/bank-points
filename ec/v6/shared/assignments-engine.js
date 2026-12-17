/* Embedded Computing (v6) assignments.
   Reads window.V6_ASSIGN, which each unit's assignments-data.js sets:
   { unit: "1", title: "Unit 1: ...", lessons: { "1.1": { title, points, goal, tasks: [], yours: [], submit, check } } }
   Assignments are submitted in Google Classroom and graded by the teacher. */
(function () {
  var D = window.V6_ASSIGN || { unit: "?", title: "Assignments", lessons: {} };
  var app = document.getElementById("app");
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function list(items, tag) {
    return "<" + tag + ">" + items.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</" + tag + ">";
  }
  var ids = Object.keys(D.lessons);
  var toc = '<div class="toc">' + ids.map(function (id) {
    return '<a href="#a' + id.replace(".", "-") + '">' + esc(id) + " " + esc(D.lessons[id].title) + "</a>";
  }).join("") + "</div>";
  var cards = ids.map(function (id) {
    var A = D.lessons[id];
    return '<section class="a" id="a' + id.replace(".", "-") + '">' +
      '<div class="top"><div><span class="tag">' + esc(id) + '</span> <span class="tag red">' + esc(A.points) + ' pts</span></div>' +
      '<small>' + esc(A.submit || "Submit in Google Classroom") + '</small></div>' +
      "<h2>" + esc(A.title) + "</h2>" +
      "<p>" + esc(A.goal) + "</p>" +
      "<h3>What to do</h3>" + list(A.tasks, "ol") +
      '<h3>Only you can supply</h3><div class="only">' + list(A.yours, "ul") + "</div>" +
      (A.check ? '<h3>In-class check</h3><div class="check">' + esc(A.check) + "</div>" : "") +
      "</section>";
  }).join("");
  document.title = D.title + " Assignments | Embedded Computing";
  app.innerHTML =
    '<div class="crumb"><a href="index.html">' + esc(D.title) + "</a> / Assignments</div>" +
    "<h1>Assignments</h1>" +
    '<p class="lede">Each lesson has one assignment. Your work has to come from your own setup, your own measurements, and your own observations. Your teacher may ask you to explain your work in person.</p>' +
    toc + cards;
})();
