// Builds ec/v6/pacing.html from the lesson list in each unit's notes-data.js.
// Schedule: 90-minute classes, one lesson per class. Weeks alternate:
// odd weeks have 2 classes, even weeks have 3 classes (5 classes every 2 weeks).
// Run: node scripts/ec-v6-pacing.js
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
const lessons = [];
for (let u = 1; u <= 14; u++) {
  const src = fs.readFileSync(path.join(root, "ec", "v6", "unit-" + u, "notes-data.js"), "utf8");
  const ctx = { window: {} };
  vm.runInNewContext(src, ctx);
  const D = ctx.window.NOTES_DATA || {};
  Object.keys(D).forEach(function (id) {
    lessons.push({ unit: u, id: id, title: D[id].title });
  });
}
lessons.sort(function (a, b) {
  if (a.unit !== b.unit) return a.unit - b.unit;
  return parseInt(a.id.split(".")[1], 10) - parseInt(b.id.split(".")[1], 10);
});

// Build class slots, two weeks at a time (2 classes, then 3 classes).
const slots = [];
let week = 1;
while (slots.length < lessons.length + 1) {
  const count = week % 2 === 1 ? 2 : 3;
  for (let c = 1; c <= count; c++) slots.push({ week: week, cls: c });
  week++;
}
// The last slot is a reserve class; lessons fill the rest in order.
const rows = slots.map(function (s, i) {
  return Object.assign({}, s, { lesson: lessons[i] || null });
});
const lastWeek = rows[rows.length - 1].week;
const meetings = rows.length;

function esc(t) {
  return String(t).replace(/[&<>"]/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
  });
}

let body = "";
let lastUnit = 0;
rows.forEach(function (r) {
  if (r.lesson && r.lesson.unit !== lastUnit) {
    lastUnit = r.lesson.unit;
    body += '<tr class="unit-row"><td colspan="4">Unit ' + lastUnit + "</td></tr>";
  }
  if (!r.lesson) {
    body += '<tr class="reserve"><td>' + r.week + "</td><td>" + r.cls + "</td><td colspan=\"2\">Reserve class: use for a catch-up, a review, or a retest</td></tr>";
    return;
  }
  const isCheck = /Unit Check/.test(r.lesson.title);
  const href = "unit-" + r.lesson.unit + "/" + r.lesson.id.replace(".", "-") + ".html";
  body += "<tr" + (isCheck ? ' class="check"' : "") + "><td>" + r.week + "</td><td>" + r.cls +
    '</td><td><a href="' + href + '">' + esc(r.lesson.id + " " + r.lesson.title) + "</a></td><td>" +
    (isCheck ? "Unit check" : "Lesson") + "</td></tr>";
});

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Pacing | Embedded Computing (v6)</title>
<meta name="robots" content="noindex">
<link rel="icon" href="../../assets/logo.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap">
<link rel="stylesheet" href="../../assets/style.css">
<link rel="stylesheet" href="shared/practice.css">
<style>
.pace table{width:100%;border-collapse:collapse;background:#fff;border:1px solid #d9dee5;border-radius:14px;overflow:hidden}
.pace th,.pace td{padding:9px 12px;border-bottom:1px solid #eef1f4;text-align:left;font-size:14.5px}
.pace th{background:#173b2e;color:#fff;font-size:13px;letter-spacing:.04em;text-transform:uppercase}
.pace tr.unit-row td{background:#eef5f0;font-weight:800;color:#173b2e}
.pace tr.check td{background:#fff7e6}
.pace tr.reserve td{color:#56616f;font-style:italic}
.pace a{color:#173b2e;font-weight:600}
.pace .facts{display:flex;flex-wrap:wrap;gap:10px;margin:14px 0 22px}
.pace .facts span{background:#fff;border:1px solid #d9dee5;border-radius:99px;padding:6px 14px;font-size:14px;font-weight:600}
</style>
</head>
<body>
<div id="site-header-root"></div>
<main class="asg pace" id="app">
<div class="crumb"><a href="index.html">Embedded Computing (v6)</a> / Pacing</div>
<h1>Pacing: 90-Minute Classes</h1>
<p class="lede">Every class is 90 minutes and covers one lesson: the notes, the Parsons puzzles, and the assignment. Weeks alternate between 2 classes and 3 classes, so the pattern repeats every two weeks.</p>
<div class="facts">
<span>${lessons.length} lessons</span>
<span>${meetings} class meetings</span>
<span>${lastWeek} weeks</span>
<span>1 reserve class</span>
</div>
<table>
<thead><tr><th>Week</th><th>Class</th><th>Lesson</th><th>Type</th></tr></thead>
<tbody>
${body}
</tbody>
</table>
</main>
<script src="../../assets/nav.js"></script>
<script>if (typeof renderHeader === "function") renderHeader();</script>
</body>
</html>
`;

fs.writeFileSync(path.join(root, "ec", "v6", "pacing.html"), html);
console.log("lessons", lessons.length, "meetings", meetings, "weeks", lastWeek);
