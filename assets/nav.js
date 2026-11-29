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
      { n: 6, label: "Unit 3 · Oct–Nov", title: "Web Design - HTML", migrated: true, path: "ist/unit-6/index.html" },
      { n: 7, label: "Unit 4 · Nov", title: "Advanced HTML", migrated: true, path: "ist/unit-7/index.html" },
      { n: 8, label: "Unit 5 · Nov–Jan", title: "Intro to CSS + Layout", migrated: true, path: "ist/unit-8/index.html" },
      { n: 9, label: "Unit 6 · Jan", title: "Bootstrap", migrated: true, path: "ist/unit-9/index.html" },
      { n: 10, label: "Unit 7 · Feb", title: "Complete Website Project", migrated: true, path: "ist/unit-10/index.html" },
      { n: 3, label: "Unit 8 · Mar", title: "Computing Basics", migrated: true, path: "ist/unit-3/index.html" },
      { n: 4, label: "Unit 9 · Mar", title: "Operating Systems and Software", migrated: true, path: "ist/unit-4/index.html" },
      { n: 13, label: "Unit 10 · Apr", title: "Networking", migrated: true, path: "ist/unit-13/index.html" }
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
      { n: 11, title: "Project: The Effects of the Internet", migrated: true, path: "apcsp/unit-11/index.html", badge: "PYTHON COMPILER" },
      { n: 12, title: "Data", migrated: true, path: "apcsp/unit-12/index.html", badge: "PYTHON COMPILER" },
      { n: 13, title: "Project: Present a Data-Driven Insight", migrated: true, path: "apcsp/unit-13/index.html", badge: "PYTHON COMPILER" },
      { n: 14, title: "Strings", migrated: true, path: "apcsp/unit-14/index.html", badge: "PYTHON COMPILER" },
      { n: 15, title: "Practice PT: Personal Data Tracker", migrated: true, path: "apcsp/unit-15/index.html", badge: "PYTHON COMPILER" },
      { n: 16, title: "Project: The Impact of Computing", migrated: true, path: "apcsp/unit-16/index.html", badge: "PYTHON COMPILER" },
      { n: 17, title: "Create Performance Task", migrated: true, path: "apcsp/unit-17/index.html", badge: "NOTES" },
      { n: 18, title: "AP Exam Review", migrated: true, path: "apcsp/unit-18/index.html", badge: "NOTES" },
      { n: 19, title: "Creative Development", migrated: true, path: "apcsp/unit-19/index.html", badge: "PYTHON COMPILER" },
      { n: 20, title: "Final", migrated: false, googleSite: "https://codehs.com", badge: "CodeHS" },
      { n: 21, title: "Computer Science Principles Pretest", migrated: false, googleSite: "https://codehs.com", badge: "CodeHS" },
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
      { n: 1, title: "What Is an Embedded System?", migrated: true, path: "ec/unit-1/index.html", badge: "Google Classroom" },
      { n: 2, title: "Arduino Foundations", migrated: true, path: "ec/unit-2/index.html", badge: ["Circuit Editor", "Google Classroom"] },
      { n: 3, title: "Outputs: Light, Sound, and Motion", migrated: true, path: "ec/unit-3/index.html", badge: ["Circuit Editor", "Google Classroom"] },
      { n: 4, title: "Intro to C++", migrated: true, path: "ec/unit-4/index.html", badge: "Codecademy" },
      { n: 7, title: "Turtle Graphics", migrated: true, path: "ec/unit-7/index.html", badge: "CodeHS" },
      { n: 8, title: "Basic Python and Console Interaction", migrated: true, path: "ec/unit-8/index.html", badge: "CodeHS" },
      { n: 9, title: "Intro to Arduino", migrated: true, path: "ec/unit-9/index.html", badge: "CodeHS" },
      { n: 10, title: "Conditionals", migrated: true, path: "ec/unit-10/index.html", badge: "CodeHS" },
      { n: 11, title: "Looping", migrated: true, path: "ec/unit-11/index.html", badge: "CodeHS" },
      { n: 12, title: "Functions and Exceptions", migrated: true, path: "ec/unit-12/index.html", badge: "CodeHS" },
      { n: 13, title: "Sensors — Program Control with Arduino", migrated: true, path: "ec/unit-13/index.html", badge: "CodeHS" },
      { n: 14, title: "Strings", migrated: true, path: "ec/unit-14/index.html", badge: "CodeHS" },
      { n: 15, title: "Creating and Altering Data Structures", migrated: true, path: "ec/unit-15/index.html", badge: "CodeHS" },
      { n: 16, title: "Extending Data Structures", migrated: true, path: "ec/unit-16/index.html", badge: "CodeHS" },
      { n: 17, title: "Project: Guess the Word", migrated: true, path: "ec/unit-17/index.html", badge: "CodeHS" },
      { n: 18, title: "Advanced Arduino", migrated: true, path: "ec/unit-18/index.html", badge: "CodeHS" },
      { n: 19, title: "Final Exam", migrated: true, path: "ec/unit-19/index.html", badge: "CodeHS" }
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
  { id: "arcade", name: "Extra Credit Arcade", url: NAV_ROOT + "tools/arcade/", description: "Play classic NES games in your browser and earn Bank Points for how far you get, verified by your teacher." },
  { id: "submit-ec", name: "Submit Extra Credit", url: "https://docs.google.com/forms/d/e/1FAIpQLSde_IWMSrUn3FU485jZa0_1s7hFOkwK2ZMjBAS0KEVKrhRykw/viewform", description: "Upload proof of extra credit work. Mr. Norman grades it and adds points to your Bank if it's correct." },
  { id: "latework", name: "Late Work", url: NAV_ROOT + "late-work.html", description: "List every assignment you've turned in late, so it's ready to grade at the end of the unit." },
  { id: "tag-storm", name: "Tag Storm", url: NAV_ROOT + "tools/tag-storm/index.html", description: "An HTML & CSS arcade game: catch the right tags and selectors before time runs out." },
  { id: "py-sprint", name: "Py Sprint", url: NAV_ROOT + "tools/py-sprint/index.html", description: "A live Python coding race: your whole class gets the same APCSP challenge at the same time. Write real Python, pass the tests fastest, and climb the leaderboard." },
  { id: "py-storm", name: "Py Storm", url: NAV_ROOT + "tools/py-storm/index.html", description: "A Python syntax arcade game: click the valid code, dodge the bugs, and race the clock." },
  { id: "trivia", name: "Clark After Dark Trivia", url: NAV_ROOT + "tools/trivia/index.html", description: "1,000 ready-to-run pub trivia games, a searchable 5,000-question bank, a set builder, printable team answer sheets with host bonus points, and PDF / Google Sheets downloads." }
];

// Tools for teachers (not students). Shows up in a "Teacher Tools" dropdown
// on every page. To add one: add one object here.
const TEACHER_TOOLS = [
  { id: "rubric-scanner", name: "Rubric Scanner", url: NAV_ROOT + "tools/rubric-scanner/index.html", description: "Print bubble-sheet rubrics, grade by hand, then photograph or scan the stack to get scores and class analytics. Everything stays in your browser." },
  { id: "webp-converter", name: "WebP Converter", url: NAV_ROOT + "tools/webp-converter/index.html", description: "Convert WebP images to PNG right in your browser." },
  { id: "tag-storm-teacher", name: "Tag Storm Progress", url: NAV_ROOT + "tools/tag-storm/teacher.html", description: "See which IST students played Tag Storm, by class: best level, score, time and accuracy." },
  { id: "py-sprint-host", name: "Py Sprint (Host a Race)", url: NAV_ROOT + "tools/py-sprint/index.html", description: "Host a live Python coding race for a class: pick challenges, share the room code, project the live race track, and export results." },
  { id: "py-storm-teacher", name: "Py Storm Progress", url: NAV_ROOT + "tools/py-storm/teacher.html", description: "See which AP CSP students played Py Storm, by class: best level, score, time and accuracy." },
  { id: "packet-quest-teacher", name: "Packet Quest Dashboard", url: NAV_ROOT + "apcsp/packet-quest/teacher.html", description: "Open Packet Quest missions for each AP CSP period and see completion grades and mastery by Big Idea and CED topic." }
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
  const toolLinks = TOOLS.map(t => {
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

function teacherToolsDropdownMarkup() {
  const links = TEACHER_TOOLS.map(t =>
    `<a href="${t.url}">${escapeHtmlNav(t.name)}</a>`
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

function renderHeader(opts) {
  opts = opts || {};
  const root = document.getElementById("site-header-root");
  if (!root) return;

  const logoMarkup = `<img src="${LOGO_SRC}" alt="${escapeHtmlNav(SCHOOL_NAME)} logo" class="school-logo" onerror="this.outerHTML=window.__placeholderLogo();">`;

  const toolsDropdown = toolsDropdownMarkup();
  const announcementsDropdown = announcementsDropdownMarkup();

  root.innerHTML = `
    <header class="site-header">
      <div class="header-inner">
        <a href="${NAV_ROOT}index.html" class="brand">
          ${logoMarkup}
          <span class="brand-text">
            <p class="brand-eyebrow">${escapeHtmlNav(SCHOOL_NAME)}</p>
            <h1 class="brand-title">Computer Science</h1>
          </span>
        </a>
        <nav class="main-nav">
          ${toolsDropdown}
          ${teacherToolsDropdownMarkup()}
          ${announcementsDropdown}
          <div class="nav-item${opts.current === "presentations" ? " current" : ""}">
            <a class="nav-link" href="${NAV_ROOT}presentations/index.html">Presentations</a>
          </div>
        </nav>
      </div>
    </header>
  `;

  setupSiteSearch(root);

  root.querySelectorAll(".nav-item[data-course]").forEach(item => {
    const btn = item.querySelector("button.nav-link");
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = item.classList.contains("open");
      root.querySelectorAll(".nav-item.open").forEach(o => { o.classList.remove("open"); o.querySelector("button.nav-link")?.setAttribute("aria-expanded", "false"); });
      if (!isOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  document.addEventListener("click", () => {
    root.querySelectorAll(".nav-item.open").forEach(o => { o.classList.remove("open"); o.querySelector("button.nav-link")?.setAttribute("aria-expanded", "false"); });
  });

  renderLessonBanner();
}

// "What lesson are we on" per class -- one current value per course, set
// from lesson-admin.html. Shown as a banner right under the header on
// EVERY page (not just the homepage), so a student can see today's lesson
// for their class no matter what page of the site they're already on.
// Called automatically at the end of renderHeader() -- no per-page HTML
// changes needed; it creates its own container if the page doesn't have
// one already.
async function renderLessonBanner() {
  let bannerRoot = document.getElementById("lesson-banner-root");
  if (!bannerRoot) {
    bannerRoot = document.createElement("div");
    bannerRoot.id = "lesson-banner-root";
    const headerRoot = document.getElementById("site-header-root");
    if (headerRoot && headerRoot.parentNode) {
      headerRoot.parentNode.insertBefore(bannerRoot, headerRoot.nextSibling);
    } else {
      document.body.insertBefore(bannerRoot, document.body.firstChild);
    }
  }
  try {
    const res = await fetch("/api/announcements?action=currentLessons");
    const data = await res.json();
    const lessons = data.lessons || {};
    const items = COURSES
      .map(c => ({ course: c, text: lessons[c.id] }))
      .filter(x => x.text);
    if (items.length === 0) { bannerRoot.innerHTML = ""; return; }
    bannerRoot.innerHTML = `
      <div class="lesson-banner">
        <span class="site-banner-label">Current Lesson</span>
        ${items.map(x => `<span class="lesson-banner-item"><b>${escapeHtmlNav(x.course.shortName)}:</b> ${escapeHtmlNav(x.text)}</span>`).join("")}
      </div>
    `;
  } catch (err) {
    bannerRoot.innerHTML = "";
  }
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
    if (!q) { results.classList.remove("open"); return; }
    const matches = SEARCH_INDEX.filter(e => e.title.toLowerCase().includes(q));
    render(matches);
    results.classList.add("open");
  });

  input.addEventListener("focus", () => {
    if (input.value.trim()) results.classList.add("open");
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const first = results.querySelector("a");
      if (first) { location.href = first.getAttribute("href"); }
    } else if (e.key === "Escape") {
      results.classList.remove("open");
      input.blur();
    }
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-box")) results.classList.remove("open");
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

  container.innerHTML = TOOLS.map(t => {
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
    const isTest = l => /test/i.test(l.t);
    const uname = u => escapeHtmlNav(u.l ? u.l + ": " + u.t : u.t);
    /* one outline: unit > lesson > the games for that lesson; then the unit's practice puzzles */
    const tree = d.units.map(u => {
      const lessons = (u.ls || []).map(l => {
        const games = l.g.length ? `<ul class="cl-games">${l.g.map(g => `<li>&#127918;&nbsp;${a(g)}</li>`).join("")}</ul>` : "";
        return `<li class="cl-lesson"><a href="${NAV_ROOT}${l.u}"><b>${escapeHtmlNav(l.n)}</b> ${escapeHtmlNav(l.t)}</a>${games}</li>`;
      }).join("");
      const extra = u.g.concat(u.p.filter(l => !isTest(l)));
      const more = extra.length ? `<li class="cl-lesson cl-more"><span>More practice</span><ul class="cl-games">${extra.map(g => `<li>&#127918;&nbsp;${a(g)}</li>`).join("")}</ul></li>` : "";
      return `<details class="cl-unit"><summary>${uname(u)}</summary><ul class="cl-lessons"><li class="cl-uhome"><a href="${NAV_ROOT}${u.u}">Open the unit page &rarr;</a></li>${lessons}${more}</ul></details>`;
    }).join("");
    const tests = d.units.map(u => {
      const items = u.p.filter(isTest); if (!items.length) return "";
      return `<div class="cl-unit"><span class="cl-tu">${escapeHtmlNav(u.l || u.t)}</span> ${items.map(l => a(l)).join(" &middot; ")}</div>`;
    }).join("");
    root.innerHTML = `<div class="cl-quick">${d.quick.map(l => a(l)).join("")}</div>` +
      `<div class="cl-label">Lessons and games</div>${tree}` +
      `<div class="cl-label">Unit tests</div>${tests || '<div class="cl-unit">Coming soon</div>'}`;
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

