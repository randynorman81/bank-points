// Shared site header + top nav for the SCHS Computer Science site.
// To add a course: add one object to COURSES below (menu updates everywhere automatically).
// To add a unit to a course's dropdown: add one object to that course's `units` array.
//   - migrated: true  -> links to a page we've rebuilt on this site
//   - migrated: false -> links out to the original Google Site (until that unit is migrated)

const SCHOOL_NAME = "Social Circle High School";

// Every path below is written relative to the CS site's root folder itself
// (no leading slash). NAV_ROOT (computed below from nav.js's own <script src>) gets
// prepended at render time, so the same data works no matter how deep the
// current page is nested — and works when a page is opened directly as a
// file, not just through a web server.
const NAV_ROOT = (function () {
  const script = document.currentScript;
  const src = script ? script.getAttribute("src") || "" : "";
  return src.replace(/assets\/nav\.js(\?.*)?$/, "");
})();

const LOGO_SRC = NAV_ROOT + "assets/logo.png";

const COURSES = [
  {
    id: "ist",
    shortName: "IST",
    name: "Intro to Software Technology",
    home: "ist/index.html",
    classDocs: "ist/class-docs.html",
    googleSite: "https://sites.google.com/socialcircleschools.org/introtosoftwaretech/home",
    // Listed and labeled in 2026-27 teaching order (see ist/pacing-guide.html).
    // `n` and `path` keep the original folder numbers (ist/unit-6 is Unit 3, etc.).
    units: [
      { n: 1, label: "Unit 1 · Aug–Sep", title: "Digital Footprint", migrated: true, path: "ist/unit-1/index.html" },
      { n: 2, label: "Unit 2 · Sep–Oct", title: "Intro to Programming (Karel)", migrated: true, path: "ist/unit-2/index.html" },
      { n: 6, label: "Unit 3 · Oct–Dec", title: "Web Design - HTML", migrated: true, path: "ist/unit-6/index.html" },
      { n: 7, label: "Unit 4 · Jan", title: "Advanced HTML", migrated: true, path: "ist/unit-7/index.html" },
      { n: 8, label: "Unit 5 · Jan", title: "Intro to CSS + Layout", migrated: true, path: "ist/unit-8/index.html" },
      { n: 9, label: "Unit 6 · Jan–Feb", title: "Bootstrap", migrated: true, path: "ist/unit-9/index.html" },
      { n: 10, label: "Unit 7 · Feb–Mar", title: "Complete Website Project", migrated: true, path: "ist/unit-10/index.html" },
      { n: 3, label: "Unit 8 · Mar", title: "Computing Basics", migrated: true, path: "ist/unit-3/index.html" },
      { n: 4, label: "Unit 9 · Mar–Apr", title: "Operating Systems and Software", migrated: true, path: "ist/unit-4/index.html" },
      { n: 13, label: "Unit 10 · Apr–May", title: "Networking", migrated: true, path: "ist/unit-13/index.html" }
      // Units 5 (IT Professional), 11 (JavaScript), and 12 (Web Dev) aren't taught
      // this year; their pages still exist under ist/unit-5, unit-11, unit-12.
    ]
  },
  {
    id: "apcsp",
    shortName: "AP CSP",
    name: "AP Computer Science Principles",
    home: "apcsp/index.html",
    classDocs: "apcsp/class-docs.html",
    googleSite: "https://sites.google.com/socialcircleschools.org/apcsp/home",
    units: [
      // Titles below match the live CodeHS course ("Norman AP Computer Science
      // Principles in Python (Refreshed 2026) 2026") exactly, verified lesson
      // by lesson against the teacher's own CodeHS section on 2026-09-08 --
      // this is the authoritative curriculum, not the older Google Site
      // (whose unit titles had already drifted, e.g. "Data Structures" vs
      // CodeHS's actual "Basic Data Structures"). Units 1-2 have real pages
      // built on this site; 3-21 are taught directly in CodeHS (see
      // apcsp-lives-on-codehs), so they link out to CodeHS itself with a
      // "CodeHS" badge instead of "Google Sites".
      { n: 0, label: "Pretest", title: "Computer Science Principles Pretest", migrated: true, path: "apcsp/pretest.html", badge: "PRETEST" },
      { n: 1, title: "Introduction to Programming", migrated: true, path: "apcsp/unit-1/index.html" },
      { n: 2, title: "Practice PT: Pair-Programming Paint!", migrated: true, path: "apcsp/unit-2/index.html" },
      { n: 3, title: "Programming with Python", migrated: true, path: "apcsp/unit-3/index.html", badge: "PYTHON COMPILER" },
      { n: 4, title: "Python Control Structures", migrated: true, path: "apcsp/unit-4/index.html", badge: "PYTHON COMPILER" },
      { n: 5, title: "Functions and Parameters", migrated: true, path: "apcsp/unit-5/index.html", badge: "PYTHON COMPILER" },
      { n: 6, title: "Practice PT: Create Task", migrated: true, path: "apcsp/unit-6/index.html", badge: "PYTHON COMPILER" },
      { n: 7, title: "Basic Data Structures", migrated: true, path: "apcsp/unit-7/index.html", badge: "PYTHON COMPILER" },
      { n: 8, title: "Digital Information", migrated: true, path: "apcsp/unit-8/index.html", badge: "PYTHON COMPILER" },
      { n: 9, title: "Practice PT: The Shopping List", migrated: true, path: "apcsp/unit-9/index.html", badge: "PYTHON COMPILER" },
      { n: 10, title: "The Internet", migrated: true, path: "apcsp/unit-10/index.html", badge: "PYTHON COMPILER" },
      { n: 11, title: "Data", migrated: true, path: "apcsp/unit-12/index.html", badge: "PYTHON COMPILER" },
      { n: 12, title: "Practice PT: Personal Data Tracker", migrated: true, path: "apcsp/unit-15/index.html", badge: "PYTHON COMPILER" },
      { n: 13, title: "Create Performance Task", migrated: true, path: "apcsp/unit-17/index.html", badge: "NOTES" },
      { n: 14, title: "AP Exam Review", migrated: true, path: "apcsp/unit-18/index.html", badge: "NOTES" },
      { n: 15, title: "Final", migrated: true, path: "apcsp/unit-18/index.html", badge: "NOTES" },
      { label: "Calendar", title: "Pacing Calendar", migrated: true, path: "apcsp/calendar.html" },
      { label: "Vocab", title: "Vocabulary", migrated: true, path: "apcsp/vocab.html" },
      { label: "Study Guides", title: "Study Guides & Books", migrated: true, path: "apcsp/study-guides.html" }
    ]
  },
  {
    id: "ec",
    shortName: "Embedded Computing",
    name: "Embedded Computing",
    home: "ec/index.html",
    classDocs: "ec/class-docs.html",
    googleSite: "https://sites.google.com/socialcircleschools.org/webdev/home",
    units: [
      { n: 1, title: "What Embedded Systems Are", migrated: true, path: "ec/v6/unit-1/index.html", badge: "Google Classroom" },
      { n: 2, title: "Electrical Foundations", migrated: true, path: "ec/v6/unit-2/index.html", badge: "Google Classroom" },
      { n: 3, title: "Signals and Sensors", migrated: true, path: "ec/v6/unit-3/index.html", badge: "Google Classroom" },
      { n: 4, title: "Python I", migrated: true, path: "ec/v6/unit-4/index.html", badge: "Google Classroom" },
      { n: 5, title: "Python II", migrated: true, path: "ec/v6/unit-5/index.html", badge: "Google Classroom" },
      { n: 6, title: "Networking and Communication", migrated: true, path: "ec/v6/unit-6/index.html", badge: "Google Classroom" },
      { n: 7, title: "Home and Consumer Electronics", migrated: true, path: "ec/v6/unit-7/index.html", badge: "Google Classroom" },
      { n: 8, title: "On the Road and at the Intersection", migrated: true, path: "ec/v6/unit-8/index.html", badge: "Google Classroom" },
      { n: 9, title: "Payments and Security", migrated: true, path: "ec/v6/unit-9/index.html", badge: "Google Classroom" },
      { n: 10, title: "When Systems Fail", migrated: true, path: "ec/v6/unit-10/index.html", badge: "Google Classroom" },
      { n: 11, title: "Crime and Justice", migrated: true, path: "ec/v6/unit-11/index.html", badge: "Google Classroom" },
      { n: 12, title: "Around the World and in the USA", migrated: true, path: "ec/v6/unit-12/index.html", badge: "Google Classroom" },
      { n: 13, title: "Artificial Intelligence in Embedded Systems", migrated: true, path: "ec/v6/unit-13/index.html", badge: "Google Classroom" },
      { n: 14, title: "Careers and the Application Project", migrated: true, path: "ec/v6/unit-14/index.html", badge: "Google Classroom" }
    ]
  }
];

// Standalone class tools that live on their own separate sites (not part of
// this repo/deploy). Shows up in a "Class Tools" dropdown on every page, plus
// a card on the homepage. To add one: add one object here. Leave `url` as
// null for a tool that's still being built -- it'll show as "coming soon"
// instead of a link.
const TOOLS = [
  { id: "bank", name: "Bank Points", url: NAV_ROOT + "bank/index.html", description: "Sign in with your school Google account to see your own extra credit points, or request to use some on an assignment." },
  { id: "arcade", game: true, name: "Extra Credit Arcade", url: NAV_ROOT + "tools/arcade/", description: "Play classic NES games in your browser and earn Bank Points for how far you get, verified by your teacher." },
  { id: "latework", name: "Late Work", url: NAV_ROOT + "late-work.html", description: "List every assignment you've turned in late, so it's ready to grade at the end of the unit." },
  { id: "extracredit", name: "Extra Credit", url: NAV_ROOT + "extra-credit.html", description: "Every extra credit opportunity for your class in one place, with due dates and where to find the directions." },
  { id: "tag-storm", game: true, name: "Tag Storm", url: NAV_ROOT + "tools/tag-storm/index.html", description: "An HTML & CSS arcade game: catch the right tags and selectors before time runs out." },
  { id: "stereo-madness", game: true, name: "Flying Grandma's Code Chase", url: NAV_ROOT + "tools/stereo-madness/index.html", description: "Fly a jet, a baseball or Flying Grandma: catch correct tags and attributes, grab power-ups, dodge the bugs." },
  { id: "lava-dash", game: true, name: "Lava Dash", url: NAV_ROOT + "tools/lava-dash/index.html", description: "Jump your box over lava, spikes and saws to the beat, across five levels with ship, ball and wave sections." },
  { id: "py-dash", game: true, name: "Py Dash", url: NAV_ROOT + "tools/py-dash/index.html", description: "A Geometry Dash-style Python runner for AP CSP: jump the spikes, then answer the code gate by gliding under A or jumping into B. A wrong answer ends the run and explains why." },
  { id: "py-sprint", game: true, name: "Py Sprint", url: NAV_ROOT + "tools/py-sprint/index.html", description: "A live Python coding race: your whole class gets the same APCSP challenge at the same time. Write real Python, pass the tests fastest, and climb the leaderboard." },
  { id: "py-storm", game: true, name: "Py Storm", url: NAV_ROOT + "tools/py-storm/index.html", description: "A Python syntax arcade game: click the valid code, dodge the bugs, and race the clock." },
  { id: "quiz-arena", game: true, name: "Quiz Arena", url: NAV_ROOT + "tools/quiz-arena/", description: "Live classroom games for any content: Trivia Gauntlet, Crown Clash, Gold Rush, Vault Heist, a whole-class Boss Raid, and a solo route. The host picks the questions, students join with a 4-letter code." },
  { id: "daily-hunt", game: true, name: "Daily Hunt", url: NAV_ROOT + "tools/hunt/index.html", description: "A golden chip hides in the notes for each class every day. Find it, then answer 3 timed questions from everything we have learned. The first 3 students per class win 10 bank points each." },
  { id: "trivia", game: true, name: "Clark After Dark Trivia", url: NAV_ROOT + "tools/trivia/index.html", description: "1,000 ready-to-run pub trivia games, a searchable 5,000-question bank, a set builder, printable team answer sheets with host bonus points, and PDF / Google Sheets downloads." }
];

// Games that are listed only in the "Games" menu (not as class tools elsewhere).
// TOOLS entries marked game: true show up there too.
const EXTRA_GAMES = [
  { name: "Packet Quest", url: NAV_ROOT + "apcsp/packet-quest/index.html" }
];

// Tools for teachers (not students). Shows up in a "Teacher Tools" dropdown
// on every page. To add one: add one object here.
const TEACHER_TOOLS = [
  { id: "class-data", name: "Class Data", url: NAV_ROOT + "data-powerpoint.html", description: "Unit blueprints, test data and team links. Opens with the teacher PIN." },
  { id: "rubric-scanner", group: "Test Resources", name: "Rubric Scanner", url: NAV_ROOT + "tools/rubric-scanner/index.html", description: "Print bubble-sheet rubrics, grade by hand, then photograph or scan the stack to get scores and class analytics. Everything stays in your browser." },
  { id: "google-converter", group: "Converters", name: "Google Doc Converter", url: NAV_ROOT + "tools/google-converter/index.html", description: "Turn a Google Docs, Sheets, Slides or Drive link into a student view, forced copy, slideshow or PDF link." },
  { id: "dok-analyzer", group: "Test Resources", name: "DOK Test Analyzer", url: NAV_ROOT + "tools/dok/index.html", description: "Upload a test (PDF, Word, CSV or text) or paste a Google Doc link to see each question's Depth of Knowledge level, why, and the DOK percentages for the whole test. Your file stays on your computer." },
  { id: "qr-creator", group: "Converters", name: "QR Code Studio", url: NAV_ROOT + "tools/qr-creator/index.html", description: "Make unlimited custom QR codes: colors, shapes, a logo or emoji inside, captions, Wi-Fi, contact and event codes, batch sheets and ZIP downloads." },
  { id: "webp-converter", group: "Converters", name: "WebP Converter", url: NAV_ROOT + "tools/webp-converter/index.html", description: "Convert WebP images to PNG right in your browser." },
  { id: "ist-final-games-teacher", inGames: true, name: "IST Review Games Progress", url: NAV_ROOT + "ist/final-games-teacher.html", description: "See who has and has not used the IST final review games, with time, answers, missed facts and decks." },
  { id: "apcsp-midterm-games-teacher", inGames: true, name: "AP CSP Review Games Progress", url: NAV_ROOT + "apcsp/midterm-games-teacher.html", description: "See who has and has not used the AP CSP midterm review games, with time, answers, missed facts and decks." },
  { id: "ec-final-games-teacher", inGames: true, name: "EC Review Games Progress", url: NAV_ROOT + "ec/final-games-teacher.html", description: "See who has and has not used the Embedded Computing final review games, with time, answers, missed facts and decks." },
  { id: "tag-storm-teacher", inGames: true, name: "Tag Storm Progress", url: NAV_ROOT + "tools/tag-storm/teacher.html", description: "See which IST students played Tag Storm, by class: best level, score, time and accuracy." },
  { id: "quiz-arena-host", inGames: true, name: "Quiz Arena (Host a Game)", url: NAV_ROOT + "tools/quiz-arena/?host=1", description: "Start a live classroom game from any question set: pick a starter deck, paste a unit review, or load a saved deck, then project the join code." },
  { id: "py-sprint-host", inGames: true, name: "Py Sprint (Host a Race)", url: NAV_ROOT + "tools/py-sprint/index.html", description: "Host a live Python coding race for a class: pick challenges, share the room code, project the live race track, and export results." },
  { id: "py-storm-teacher", inGames: true, name: "Py Storm Progress", url: NAV_ROOT + "tools/py-storm/teacher.html", description: "See which AP CSP students played Py Storm, by class: best level, score, time and accuracy." },
  { id: "packet-quest-teacher", inGames: true, name: "Packet Quest Dashboard", url: NAV_ROOT + "apcsp/packet-quest/teacher.html", description: "Open Packet Quest missions for each AP CSP period and see completion grades and mastery by Big Idea and CED topic." }
];

// Site search: a client-side index of everything a search box on this site
// can find. Built once from COURSES/TOOLS above.
function buildStaticSearchIndex() {
  const entries = [
    { title: "Home", url: NAV_ROOT + "index.html", category: "Site" },
    { title: "Presentations", url: NAV_ROOT + "presentations/index.html", category: "Site" },
    { title: "Game On: The Raspberry Pi in the CS Classroom (RetroPie extra credit arcade)", url: NAV_ROOT + "presentations/raspberry-pi-retropie.html", category: "Presentations" },
    { title: "Claude Code in the Classroom", url: NAV_ROOT + "presentations/claude-code-classroom.html", category: "Presentations" }
  ];
  COURSES.forEach((course) => {
    entries.push({ title: course.name + " announcements", url: NAV_ROOT + "announcements.html?course=" + course.id, category: course.shortName });
  });
  COURSES.forEach((course) => {
    entries.push({ title: course.name + " — course home", url: NAV_ROOT + course.home, category: course.shortName });
    entries.push({ title: course.name + " — class docs / syllabus", url: NAV_ROOT + course.classDocs, category: course.shortName });
    course.units.forEach((u) => {
      if (u.comingSoon) return;
      const url = u.migrated ? NAV_ROOT + u.path : u.googleSite;
      const label = u.label || ("Unit " + u.n);
      entries.push({ title: label + ": " + u.title, url, category: course.shortName });
    });
  });
  TEACHER_TOOLS.forEach((t) => {
    entries.push({ title: t.name, url: t.url, category: "Teacher Tool" });
  });
  TOOLS.forEach((t) => {
    if (t.url) entries.push({ title: t.name, url: t.url, category: "Tool" });
    if (t.courseLinks) {
      COURSES.forEach((course) => {
        const link = t.courseLinks[course.id];
        if (link) entries.push({ title: t.name + " — " + course.shortName, url: link, category: course.shortName });
      });
    }
  });
  return entries;
}

let SEARCH_INDEX = buildStaticSearchIndex();

function escapeHtmlNav(str) {
  const div = document.createElement("div");
  div.textContent = str == null ? "" : String(str);
  return div.innerHTML;
}

const PLACEHOLDER_LOGO_SVG = `
<svg viewBox="0 0 48 48" width="48" height="48" xmlns="http://www.w3.org/2000/svg">
  <path d="M24 3 L44 11 V22 C44 33 36 41 24 45 C12 41 4 33 4 22 V11 Z" fill="#ffffff" stroke="#0a0a0a" stroke-width="2.5"/>
  <text x="24" y="30" text-anchor="middle" font-family="Georgia, serif" font-size="18" font-weight="700" fill="#0a0a0a">SC</text>
</svg>`;

window.__placeholderLogo = function () {
  return `<span class="school-logo">${PLACEHOLDER_LOGO_SVG}</span>`;
};

function announcementsDropdownMarkup() {
  const courseLinks = COURSES.map(c =>
    `<a href="${NAV_ROOT}announcements.html?course=${c.id}">${escapeHtmlNav(c.name)}</a>`
  ).join("");

  return `
    <div class="nav-item" data-course="announcements">
      <button type="button" class="nav-link" aria-haspopup="true" aria-expanded="false">Announcements &#9662;</button>
      <div class="dropdown-panel">
        <div class="dropdown-heading">Choose a class</div>
        ${courseLinks}
      </div>
    </div>
  `;
}

function toolsDropdownMarkup() {
  const toolLinks = TOOLS.filter(t => !t.game).map(t => {
    if (t.courseLinks) {
      // A tool with a separate page per course (right now, just Quizzes) --
      // list it as a heading followed by one link per class, the same
      // "pick your class" pattern the Announcements dropdown uses below.
      const perCourse = COURSES.map(course => {
        const link = t.courseLinks[course.id];
        return link ? `<a class="external" href="${link}" target="_blank" rel="noopener">${escapeHtmlNav(t.name)} &mdash; ${escapeHtmlNav(course.shortName)}</a>` : "";
      }).join("");
      return `<div class="dropdown-heading">${escapeHtmlNav(t.name)}</div>${perCourse}<hr>`;
    }
    if (t.url) {
      return `<a class="external" href="${t.url}" target="_blank" rel="noopener">${escapeHtmlNav(t.name)}</a>`;
    }
    return `<span class="dropdown-disabled">${escapeHtmlNav(t.name)} <span class="badge">coming soon</span></span>`;
  }).join("");

  return `
    <div class="nav-item" data-course="tools">
      <button type="button" class="nav-link" aria-haspopup="true" aria-expanded="false">Class Tools &#9662;</button>
      <div class="dropdown-panel">
        ${toolLinks}
      </div>
    </div>
  `;
}

function gamesDropdownMarkup() {
  const links = TOOLS.filter(t => t.game).concat(EXTRA_GAMES).map(t =>
    `<a class="external" href="${t.url}" target="_blank" rel="noopener">${escapeHtmlNav(t.name)}</a>`
  ).join("");

  return `
    <div class="nav-item" data-course="games">
      <button type="button" class="nav-link" aria-haspopup="true" aria-expanded="false">Games &#9662;</button>
      <div class="dropdown-panel" style="max-height:min(70vh,520px);overflow-y:auto">
        ${links}
        <hr><div class="dropdown-heading">For the teacher</div>
        ${TEACHER_TOOLS.filter(t => t.inGames).map(t => `<a href="${t.url}">${escapeHtmlNav(t.name)}</a>`).join("")}
      </div>
    </div>
  `;
}

function teacherToolsDropdownMarkup() {
  const link = t => `<a href="${t.url}">${escapeHtmlNav(t.name)}</a>`;
  const mine = TEACHER_TOOLS.filter(t => !t.inGames);
  const links = mine.filter(t => !t.group).map(link).join("") + ["Test Resources", "Converters"].map(g =>
    `<hr><div class="dropdown-heading">${g}</div>` + mine.filter(t => t.group === g).map(link).join("")
  ).join("");

  return `
    <div class="nav-item" data-course="teacher-tools">
      <button type="button" class="nav-link" aria-haspopup="true" aria-expanded="false">Teacher Tools &#9662;</button>
      <div class="dropdown-panel">
        ${links}
      </div>
    </div>
  `;
}

// The same top bar as the home and course pages: logo, search, Ask Mr. Norman, section pills and the Daily Hunt.
// Styles live in assets/site-header.css (every rule is scoped under .ch-top so no page's own styles change).
function renderHeader(opts) {
  opts = opts || {};
  const root = document.getElementById("site-header-root");
  if (!root) return;

  if (!document.getElementById("ch-css")) {
    const l = document.createElement("link"); l.id = "ch-css"; l.rel = "stylesheet"; l.href = NAV_ROOT + "assets/site-header.css?v=22"; root.style.visibility = "hidden"; const show = function () { root.style.visibility = ""; }; l.onload = show; l.onerror = show; setTimeout(show, 1500); document.head.appendChild(l);
    if (!/Plus\+Jakarta/.test(document.head.innerHTML)) { const f = document.createElement("link"); f.rel = "stylesheet"; f.href = "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"; document.head.appendChild(f); }
  }
  const path = location.pathname.replace(/\/index\.html$/, "/");
  const sect = /^\/ist(\/|$)/.test(path) ? "ist" : /^\/apcsp(\/|$)/.test(path) ? "apcsp" : /^\/ec(\/|$)/.test(path) ? "ec" : /^\/games(\/|$)/.test(path) ? "games"
    : /^\/class-tools(\/|$)/.test(path) || /^\/tools\//.test(path) ? "tools" : /^\/videos(\/|$)/.test(path) ? "videos" : /^\/news(\/|$)/.test(path) ? "news" : /^\/student-resources(\/|$)/.test(path) ? "studentres" : /^\/norman(\/|$)/.test(path) ? "norman" : /^\/teachers(\/|$)/.test(path) ? "teachers" : /^\/cyber(\/|$)/.test(path) ? "cyber" : path === "/" ? "home" : "";
  const P = [["home", "Home", "index.html", "\u{1F3E0}"], ["games", "Games", "games/index.html", "\u{1F3AE}"], ["tools", "Tools", "class-tools/index.html", "\u{1F9F0}"], ["videos", "Videos", "videos/index.html", "\u{1F3AC}"], ["news", "News", "news/index.html", "\u{1F4F0}"], ["studentres", "Student Resources", "student-resources/index.html", "\u{1F4DA}"], ["cyber", "Cyber Lab", "cyber/index.html", "\u{1F510}"], ["teachers", "Teachers", "teachers/index.html", "\u{1F6E1}\uFE0F"],["norman", "Norman", "norman/index.html", "\u{1F9D1}\u200D\u{1F3EB}"]];
  if (root.querySelector(".ch-top[data-ssr]")) { setupSiteSearch(root); renderLessonBanner(sect); return; }   /* the server already built this header: just wire the search and the "Now in" pill */
  root.innerHTML = `
    <div class="ch-top">
      <div class="ch-in ch-bar">
        <a class="ch-logo" href="${NAV_ROOT}index.html"><img src="${LOGO_SRC}" alt="${escapeHtmlNav(SCHOOL_NAME)} logo" width="23" height="30" style="height:30px;width:auto;max-width:60px"><span>Social Circle<small>Computer Science</small></span></a>
        <div class="ch-search search-box"><input id="site-search-input" placeholder="Search lessons, games, tools..." aria-label="Search the site" autocomplete="off"><span aria-hidden="true">&#128269;</span><div class="ch-res" id="site-search-results" hidden></div></div>
        <a class="ch-ask" href="${NAV_ROOT}tools/ask/index.html">&#128172; Ask Mr. Norman</a>
      </div>
      <nav class="ch-in ch-pills">
        ${P.map(p => `<a class="ch-p${p[0] === sect ? " on" : ""}" href="${NAV_ROOT}${p[2]}"><i>${p[3]}</i>${p[1]}</a>`).join("")}
        <a class="ch-hunt" href="${NAV_ROOT}tools/hunt/index.html" title="Find the golden chip, answer 3 timed questions, win 10 bank points"><i>&#11088;</i>Daily Hunt</a>
      </nav>
    </div>`;
  setupSiteSearch(root);
  renderLessonBanner(sect);
}

// "What lesson are we on" for the class: shown just under the top bar, only on that class's own pages (IST pages show the IST lesson, and so on).
// The teacher sets it from lesson-admin.html.
async function renderLessonBanner(sect) {
  const holder = document.querySelector("#site-header-root .ch-top");
  const course = COURSES.find(c => c.id === sect);
  if (!holder || !course) return;
  try {
    const res = await fetch("/api/announcements?action=currentLessons");
    const data = await res.json();
    const text = (data.lessons || {})[course.id];
    if (!text) return;
    const old = holder.querySelector(".ch-now"); if (old) old.remove();
    const hunt = holder.querySelector(".ch-hunt"); if (!hunt) return;
    hunt.insertAdjacentHTML("beforebegin", `<span class="ch-now" title="${escapeHtmlNav(text)}"><b>Now in ${escapeHtmlNav(course.shortName)}:</b> ${escapeHtmlNav(text)}</span>`);
  } catch (err) { /* no banner */ }
}

// Wires the header's search box to SEARCH_INDEX: filters as you type (by
// title, case-insensitive substring match), shows up to 8 results grouped
// with their category, and jumps to the top result on Enter.
function setupSiteSearch(root) {
  const input = root.querySelector("#site-search-input");
  const results = root.querySelector("#site-search-results");
  if (!input || !results) return;

  function render(matches) {
    if (matches.length === 0) {
      results.innerHTML = '<div class="r-empty">No matches.</div>';
      return;
    }
    results.innerHTML = matches.slice(0, 8).map(m => `
      <a href="${m.url}"${/^https?:\/\//.test(m.url) && m.url.indexOf(location.origin) !== 0 ? ' target="_blank" rel="noopener"' : ""}>
        <span class="r-title">${escapeHtmlNav(m.title)}</span><span class="r-cat">${escapeHtmlNav(m.category)}</span>
      </a>
    `).join("");
  }

  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    if (!q) { results.hidden = true; return; }
    const matches = SEARCH_INDEX.filter(e => e.title.toLowerCase().includes(q));
    render(matches);
    results.hidden = false;
  });

  input.addEventListener("focus", () => {
    if (input.value.trim()) results.hidden = false;
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const first = results.querySelector("a");
      if (first) { location.href = first.getAttribute("href"); }
    } else if (e.key === "Escape") {
      results.hidden = true;
      input.blur();
    }
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-box")) results.hidden = true;
  });
}

// Renders a grid of unit cards for one course (used on each course's home page).
// Pulls straight from COURSES above, so a course's home page and its nav dropdown
// always agree — flip `migrated` to true and add `path` once a unit is built.
function renderUnitGrid(courseId, containerId) {
  const container = document.getElementById(containerId || "unit-grid-root");
  const course = COURSES.find(c => c.id === courseId);
  if (!container || !course) return;

  container.innerHTML = course.units.map(u => {
    const label = u.label || ("Unit " + u.n);
    if (u.comingSoon) {
      return `
        <div class="unit-card locked">
          <div class="unit-label"><span>${escapeHtmlNav(label)}</span><span class="badge">Coming soon</span></div>
          <h3>${escapeHtmlNav(u.title)}</h3>
        </div>`;
    }
    if (u.migrated) {
      const badge = [].concat(u.badge || []).map(b => `<span class="badge">${escapeHtmlNav(b)}</span>`).join("");
      const badges = badge ? `<span style="display:flex;flex-wrap:wrap;gap:4px;justify-content:flex-end;">${badge}</span>` : "";
      return `
        <a class="unit-card" href="${NAV_ROOT}${u.path}">
          <div class="unit-label"><span>${escapeHtmlNav(label)}</span>${badges}</div>
          <h3>${escapeHtmlNav(u.title)}</h3>
        </a>`;
    }
    const badgeText = u.badge || "Google Sites";
    return `
      <a class="unit-card" href="${u.googleSite}" target="_blank" rel="noopener">
        <div class="unit-label"><span>${escapeHtmlNav(label)}</span><span class="badge on-site">${escapeHtmlNav(badgeText)}</span></div>
        <h3>${escapeHtmlNav(u.title)}</h3>
      </a>`;
  }).join("");
}

// Renders cards for the standalone TOOLS list (used on the homepage).
function renderToolsGrid(containerId) {
  const container = document.getElementById(containerId || "tools-grid-root");
  if (!container) return;

  container.innerHTML = TOOLS.filter(t => !t.game).map(t => {
    if (t.courseLinks) {
      const perCourse = COURSES.map(course => {
        const link = t.courseLinks[course.id];
        return link ? `<a class="tool-card-course-link" href="${link}" target="_blank" rel="noopener">${escapeHtmlNav(course.shortName)} &#8599;</a>` : "";
      }).join("");
      return `
        <div class="tool-card">
          <h3>${escapeHtmlNav(t.name)}</h3>
          <p>${escapeHtmlNav(t.description)}</p>
          <div class="tool-card-courses">${perCourse}</div>
        </div>`;
    }
    if (t.url) {
      return `
        <a class="tool-card" href="${t.url}" target="_blank" rel="noopener">
          <h3>${escapeHtmlNav(t.name)} &#8599;</h3>
          <p>${escapeHtmlNav(t.description)}</p>
        </a>`;
    }
    return `
      <div class="tool-card locked">
        <h3>${escapeHtmlNav(t.name)} <span class="badge">coming soon</span></h3>
        <p>${escapeHtmlNav(t.description)}</p>
      </div>`;
  }).join("");
}


// Homepage course cards: quick links, then every unit with its games and practice links (data from assets/course-links.js, built by tools/site/mk_course_links.py).
function renderCourseLinks() {
  const data = window.COURSE_LINKS || {};
  Object.keys(data).forEach(cid => {
    const root = document.getElementById("cl-" + cid); if (!root) return;
    const d = data[cid], a = (l, cls) => `<a${cls ? ' class="' + cls + '"' : ""} href="${NAV_ROOT}${l.u}">${escapeHtmlNav(l.t)}</a>`;
    root.innerHTML = '<div class="cl-cols">' + d.units.map(u => `<div class="cl-unit"><a href="${NAV_ROOT}${u.u}">${escapeHtmlNav(u.l ? u.l + ": " + u.t : u.t)}</a></div>`).join("") + "</div>";
  });
}
window.renderCourseLinks = renderCourseLinks;

window.renderHeader = renderHeader;
window.renderLessonBanner = renderLessonBanner;
window.renderUnitGrid = renderUnitGrid;
window.renderToolsGrid = renderToolsGrid;
window.COURSES = COURSES;
window.TOOLS = TOOLS;
window.TEACHER_TOOLS = TEACHER_TOOLS;

/* IST unit pages (/ist/unit-N/): every lesson, assignment, and tool card opens in a new tab, so students keep the unit page open */
(function () {
  if (!/^\/ist\/unit-\d+\/?(index(\.html)?)?$/.test(location.pathname)) return;
  function openCardsInNewTab() { document.querySelectorAll("a.unit-card").forEach(function (a) { a.target = "_blank"; a.rel = "noopener"; }); }
  openCardsInNewTab();
  window.addEventListener("load", openCardsInNewTab);
})();

/* the search is a magnifying glass in the header: it opens the search box (same behavior as the home page) */
(function () {
  if (window.__srchTog) return; window.__srchTog = 1;
  document.addEventListener("click", function (e) {
    const s = e.target.closest(".ch-search, .search"), ic = e.target.closest(".ch-search>span, .search>span");
    document.querySelectorAll(".ch-search.open, .search.open").forEach(function (x) { if (x !== s) x.classList.remove("open"); });
    if (ic) { s.classList.toggle("open"); if (s.classList.contains("open")) s.querySelector("input").focus(); }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") document.querySelectorAll(".ch-search.open, .search.open").forEach(function (x) { x.classList.remove("open"); });
    if ((e.key === "Enter" || e.key === " ") && e.target.matches && e.target.matches(".ch-search>span, .search>span")) { e.preventDefault(); e.target.click(); }
  });
  function marks() { document.querySelectorAll(".ch-search>span, .search>span").forEach(function (i) { i.setAttribute("role", "button"); i.setAttribute("tabindex", "0"); i.setAttribute("aria-label", "Search"); }); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", marks); else marks();
  window.addEventListener("load", marks);
})();
