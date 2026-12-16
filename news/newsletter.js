/* Weekly class newsletters for parents. Used by news/index.html and news/issue.html.

   Each class's plan is the same plan the class pages already show:
   IST and Embedded read their pacing-guide page; AP CSP reads the live calendar.
   There is one newsletter per week, from the first week of school through the
   current week, so the list grows by itself every Monday.

   Update SCHOOL_START_YEAR each August (the year the fall term starts). */
(function () {
  "use strict";

  const SCHOOL_START_YEAR = 2026; /* August to December */
  const SCHOOL_END_YEAR = 2027;   /* January to July */
  const MONTHS = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };

  /* Plain-English summaries. The first keyword found in a week's text picks the summary. */
  const TOPICS = [
    ["digital footprint", "how much information you leave online, how to protect it, and how to tell a strong password from a weak one"],
    ["karel", "writing programs that move Karel the Dog: sequences, loops, decisions, and breaking big problems into functions"],
    ["pair-programming", "working with a partner to build a drawing program, and explaining your code to someone else"],
    ["python", "writing Python programs: variables, strings, math, and keeping code clean and easy to read"],
    ["web design", "building web pages with HTML: text, colors, images, links, and lists"],
    ["css", "styling web pages with CSS: boxes, layout, and reusable styles"],
    ["bootstrap", "using the Bootstrap framework to build good-looking pages from ready-made parts"],
    ["website project", "planning, building, and presenting a complete website from start to finish"],
    ["computing basics", "how a computer works inside: hardware, software, and keeping files organized"],
    ["operating systems", "what an operating system does, and how Windows, macOS, and Linux compare"],
    ["networking", "how the internet reaches your home, and how addresses, routers, and DNS make it work"],
    ["embedded system", "what an embedded system is, and how tiny computers show up in everyday devices"],
    ["arduino", "building circuits with an Arduino and writing the code that controls them"],
    ["outputs", "making lights, sound, and motion happen with RGB LEDs, buzzers, servos, and motors"],
    ["sensors", "reading the world with sensors, and turning raw readings into useful numbers"],
    ["motors", "controlling motors safely, including speed control and why motors need their own power"],
    ["how devices talk", "how devices send data to each other, by wire or wireless, and how networks are chosen"],
    ["cloud", "where data goes once a device sends it, and how privacy and security protect it"],
    ["state machine", "programs that move between states, and the words programmers use to describe them"],
    ["fixing problems", "finding and fixing bugs in code, like frozen loops and race conditions"],
    ["final project", "designing, building, and presenting a device of their own"],
    ["create performance", "planning, building, and documenting a project for the AP Create Performance Task"],
    ["ap exam", "reviewing for the AP exam with practice questions and past problems"],
    ["impacts", "how computing affects people, jobs, privacy, and society"],
    ["copyright", "who owns digital work, and how to use other people's work fairly"],
    ["internet", "how data travels across the internet, and how it stays secure"],
    ["data", "collecting, visualizing, and interpreting data, and the limits of what it can show"],
    ["booleans", "true and false values, comparisons, and making decisions with if statements"],
    ["conditional", "making decisions with if, elif, and else statements"],
    ["functions", "writing reusable functions with parameters, and planning code for the AP Create Task"],
    ["lists", "storing collections of data in lists and looping through them"],
    ["digital information", "how computers store text, pictures, sound, and other information as numbers"],
    ["pixel", "how pictures are stored as pixels and colors, and how images get edited"],
    ["encoding", "how text and numbers are turned into binary, and how data gets compressed"]
  ];

  const CLASSES = [
    {
      id: "ist", name: "Intro to Software Technology", short: "IST",
      pacing: "../ist/pacing-guide.html", home: "../ist/index.html",
      tips: [
        "Ask your student to show you a website they built and explain one thing they changed.",
        "Talk about online safety: what personal information should never be posted publicly?",
        "Encourage them to write down the question they got stuck on, so it is easy to bring to class.",
        "Celebrate persistence. Finding a bug that took twenty minutes to fix is real problem solving.",
        "Ask how they would explain their project to someone who has never written code."
      ]
    },
    {
      id: "apcsp", name: "AP Computer Science Principles", short: "AP CSP",
      pacing: null, home: "../apcsp/index.html",
      tips: [
        "Ask your student to explain what one of their programs does and how they tested it.",
        "Ask how they know a program works. Testing is a skill the AP exam rewards.",
        "Encourage practice on the Python assignments. Solving the same problem two different ways helps most.",
        "Ask about the project idea they are considering for the Create Performance Task. Good projects start with a question the student cares about.",
        "Talk about a computing topic in the news and what it means for the people who use it."
      ]
    },
    {
      id: "ec", name: "Embedded Computing", short: "Embedded",
      pacing: "../ec/pacing-guide.html", home: "../ec/index.html",
      tips: [
        "Ask your student to explain how one sensor or circuit they built works, in their own words.",
        "Look for embedded systems around the house, like a thermostat or a microwave, and talk about the sensors and code inside.",
        "Encourage them to take a photo of a circuit when it works. It helps when they need to rebuild it.",
        "Ask what problem they would like a device of their own to solve.",
        "Talk about the difference between a device that is always on and one that reacts to what it senses."
      ]
    }
  ];

  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const clean = (s) => String(s || "").replace(/ /g, " ").replace(/\s+/g, " ").trim();
  const pad = (n) => (n < 10 ? "0" : "") + n;

  function yearFor(mon) { return MONTHS[mon] >= 7 ? SCHOOL_START_YEAR : SCHOOL_END_YEAR; }

  /* "Sep 21" -> Date in the school year */
  function parseMD(text) {
    const m = /([A-Za-z]{3})\w*\s+(\d{1,2})/.exec(String(text || "").trim());
    if (!m) return null;
    const k = m[1][0].toUpperCase() + m[1].slice(1, 3).toLowerCase();
    if (!(k in MONTHS)) return null;
    return new Date(yearFor(k), MONTHS[k], parseInt(m[2], 10));
  }

  function iso(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function fmtLong(d) { return d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }); }
  function fmtShort(d) { return d.toLocaleDateString("en-US", { month: "short", day: "numeric" }); }
  function monthYear(d) { return d.toLocaleDateString("en-US", { month: "long", year: "numeric" }); }

  function kindOf(text) {
    const t = String(text || "");
    if (/\bbreak\b/i.test(t)) return "break";
    if (/\bexam\b/i.test(t)) return "exam";
    if (/\btest\b|pretest/i.test(t)) return "test";
    if (/study guide|\breview\b/i.test(t)) return "review";
    return "class";
  }

  /* a break's name, e.g. "Fall Break" from "Fall Break Break Semester 2" */
  function breakTitle(text) {
    const t = clean(String(text || "").replace(/-+/g, " "));
    const m = /^(.*?\bBreak)\b/i.exec(t);
    return m ? m[1] : (t || "No school");
  }

  /* IST and Embedded: one pacing row, "Unit 3: Web Design - HTML 3.1 Intro 3.2 ..." */
  function staticWeek(date, text) {
    const t = clean(text);
    const kind = kindOf(t);
    if (kind === "break") return { date, kind, title: breakTitle(t), headline: "", items: [] };
    /* the unit name comes before the first lesson number; the lessons follow it */
    const first = /\s\d+\.\d+/.exec(t);
    const headline = clean(first ? t.slice(0, first.index) : t);
    const rest = first ? t.slice(first.index) : "";
    /* split before each lesson number that is followed by a capitalized lesson name */
    const raw = rest.split(/\s(?=\d+\.\d+[A-Z]?\s[A-Z(])/).map(clean).filter(Boolean);
    const parts = [];
    raw.forEach((p) => {
      /* a piece ending in "+", "and" or "&" joins the next piece, e.g. "2.1 + 2.2 Intro..." */
      if (parts.length && /(\+|\band|&)$/.test(parts[parts.length - 1])) parts[parts.length - 1] += " " + p;
      else parts.push(p);
    });
    return { date, kind, title: "", headline, items: parts };
  }

  /* AP CSP: one calendar week { label, month, tag, lines } */
  function apiWeek(w) {
    const date = parseMD(w.label);
    const lines = (w.lines || []).map(clean).filter(Boolean);
    const tag = clean(w.tag);
    if (/break/i.test(tag) || (lines.length === 1 && /^-+.*-+$/.test(lines[0]))) {
      return { date, kind: "break", title: breakTitle(lines[0] || tag), headline: "", items: [] };
    }
    const kind = kindOf(tag + " " + lines.join(" "));
    const headline = lines.find((l) => /^Unit \d/.test(l)) || "";
    return { date, kind, title: "", headline, items: lines.filter((l) => l !== headline) };
  }

  /* the plain-English summary for a week, or "" if none of the topics match */
  function topicOf(w) {
    const text = (w.headline + " " + w.items.join(" ")).toLowerCase();
    const hit = TOPICS.find((t) => text.indexOf(t[0]) > -1);
    return hit ? hit[1] : "";
  }

  async function loadWeeks(cls) {
    if (cls.pacing) {
      const res = await fetch(cls.pacing, { cache: "no-store" });
      if (!res.ok) throw new Error("Could not load the " + cls.short + " plan");
      const doc = new DOMParser().parseFromString(await res.text(), "text/html");
      return Array.from(doc.querySelectorAll(".pace-row")).map((row) => {
        const hint = row.querySelector(".pace-weeks .hint");
        if (!hint) return null;
        const date = parseMD(hint.textContent);
        if (!date) return null;
        return staticWeek(date, row.children[1] ? row.children[1].textContent : "");
      }).filter(Boolean).sort((a, b) => a.date - b.date);
    }
    const res = await fetch("/api/announcements?action=calendar&course=" + encodeURIComponent(cls.id), { cache: "no-store" });
    if (!res.ok) throw new Error("Could not load the AP CSP calendar");
    const data = await res.json();
    return (data.weeks || []).map(apiWeek).filter((w) => w.date).sort((a, b) => a.date - b.date);
  }

  /* every issue up to today, newest first. A class that fails to load is named in failed, not hidden. */
  async function allIssues(includeFuture) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const results = await Promise.allSettled(CLASSES.map((c) => loadWeeks(c)));
    const issues = [];
    const failed = [];
    results.forEach((r, ci) => {
      const cls = CLASSES[ci];
      if (r.status !== "fulfilled") { failed.push(cls.name); return; }
      const weeks = r.value;
      weeks.forEach((w, i) => { if (includeFuture || w.date <= today) issues.push({ cls, weeks, index: i, week: w }); });
    });
    issues.sort((a, b) => (b.week.date - a.week.date) || (CLASSES.indexOf(a.cls) - CLASSES.indexOf(b.cls)));
    return { issues, failed };
  }

  async function findIssue(clsId, dateKey) {
    const { issues, failed } = await allIssues();
    const hit = issues.find((x) => x.cls.id === clsId && iso(x.week.date) === dateKey);
    return { issue: hit || null, failed };
  }

  const KIND_LABEL = { break: "No school", test: "Test", exam: "Exam", review: "Review" };

  function keyLabel(w) {
    if (w.kind === "break") return "No school: " + w.title;
    const what = w.headline || w.items[0] || "";
    if (w.kind === "test") return "Test: " + what;
    if (w.kind === "exam") return "Exam: " + what;
    if (w.kind === "review") return "Review: " + what;
    return what;
  }

  function weekBody(w) {
    if (w.kind === "break") return '<p class="nl-break">No school: <b>' + esc(w.title) + "</b>.</p>";
    const head = w.headline ? '<p class="nl-head">' + esc(w.headline) + "</p>" : "";
    const items = w.items.length ? '<ul class="nl-list">' + w.items.map((i) => "<li>" + esc(i) + "</li>").join("") + "</ul>" : "";
    return head + items;
  }

  function issueHTML(issue) {
    const { cls, weeks, index } = issue;
    const w = weeks[index];
    const next = weeks[index + 1] || null;
    const upcoming = weeks.slice(index + 1, index + 6).filter((x) => x.kind !== "class");
    const topic = topicOf(w);
    const tips = [0, 1, 2].map((k) => cls.tips[(index + k) % cls.tips.length]);
    const badge = KIND_LABEL[w.kind] ? '<span class="nl-badge nl-' + w.kind + '">' + KIND_LABEL[w.kind] + "</span>" : "";
    let lead;
    if (w.kind === "break") lead = "No class this week. Here is a look at the weeks ahead.";
    else if (topic) lead = "This week your student is learning " + topic + ".";
    else lead = "Here is what your student is working on this week, what comes next, and how you can help at home.";
    const nextHTML = !next
      ? '<p class="nl-break">The school year is nearly over. The next newsletter will show what comes after this week.</p>'
      : (next.kind === "break"
        ? '<p class="nl-break">No school next week: <b>' + esc(next.title) + "</b>.</p>"
        : weekBody(next));
    const keyHTML = upcoming.length
      ? '<ul class="nl-keys">' + upcoming.map((x) => "<li><b>Week of " + esc(fmtShort(x.date)) + "</b> &middot; " + esc(keyLabel(x)) + "</li>").join("") + "</ul>"
      : '<p class="nl-muted">No tests, exams, or breaks in the next few weeks.</p>';
    return `
<article class="nl">
  <header class="nl-mast">
    <p class="nl-kicker">Social Circle High School &middot; Computer Science</p>
    <h1>${esc(cls.name)}</h1>
    <p class="nl-date">Weekly newsletter &middot; Week of ${esc(fmtLong(w.date))} ${badge}</p>
  </header>
  <p class="nl-lead">${esc(lead)}</p>
  <section class="nl-sec">
    <h2>This week in class</h2>
    ${w.kind === "break" ? '<p class="nl-break">No school: <b>' + esc(w.title) + "</b>.</p>" : weekBody(w)}
  </section>
  <section class="nl-sec">
    <h2>Coming up next week</h2>
    ${nextHTML}
  </section>
  <section class="nl-sec">
    <h2>Key dates ahead</h2>
    ${keyHTML}
  </section>
  <section class="nl-sec nl-help">
    <h2>How you can help at home</h2>
    <ul class="nl-list">${tips.map((t) => "<li>" + esc(t) + "</li>").join("")}</ul>
  </section>
  <footer class="nl-foot">
    <p>Questions? Your student can use the <b>Ask Mr. Norman</b> button on the class website, or reach out to Mr. Norman at school.</p>
    <p><a href="${esc(cls.home)}">Visit the ${esc(cls.short)} class page</a></p>
    <p class="nl-sign">Thank you for supporting your student.<br>&mdash; Mr. Norman</p>
  </footer>
</article>`;
  }

  /* ---- weekly details typed in by the teacher (netlify/functions/newsdata.js) ---- */
  function weekKey(clsId, date) { return clsId + "|" + iso(date); }

  async function loadWeekData() {
    try {
      const res = await fetch("/api/newsdata", { cache: "no-store" });
      if (!res.ok) return {};
      const j = await res.json();
      return j && j.weeks ? j.weeks : {};
    } catch (err) {
      return {};
    }
  }

  function stripNum(s) { return clean(String(s || "").replace(/^\d+\.\d+[A-Z]?\s+/, "")); }

  function dueText(s) {
    const t = String(s || "");
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t);
    if (!m) return t;
    return fmtLong(new Date(parseInt(m[1], 10), parseInt(m[2], 10) - 1, parseInt(m[3], 10)));
  }

  /* The printable report: concepts across in columns, bullets down; then the optional sections. */
  function reportHTML(issue, data) {
    const cls = issue.cls, w = issue.week;
    const d = (data && data[weekKey(cls.id, w.date)]) || {};
    const concepts = (d.concepts && d.concepts.length)
      ? d.concepts
      : (w.items || []).map(function (name) { return { name: stripNum(name), bullets: [] }; });
    const sec = function (title, body) { return '<section class="rp-sec"><h3>' + title + "</h3>" + body + "</section>"; };
    const list = function (arr) { return '<ul class="rp-list">' + arr.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>"; };
    let html = '<article class="rp" id="rp">';
    html += '<header class="rp-mast"><p class="rp-school">Social Circle High School &middot; Computer Science</p>'
      + "<h1>" + esc(cls.name) + "</h1>"
      + '<p class="rp-week">The week of <b>' + esc(fmtLong(w.date)) + "</b></p></header>";
    if (w.kind === "break") {
      html += '<p class="rp-note">No school this week: <b>' + esc(w.title) + "</b>.</p>";
    }
    if (concepts.length) {
      html += '<section class="rp-sec"><h3>Concepts we are covering</h3><div class="rp-concepts">'
        + concepts.map(function (c) {
          return '<div class="rp-concept"><h4>' + esc(c.name) + "</h4>"
            + (c.bullets && c.bullets.length ? '<ul>' + c.bullets.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + "</ul>" : "")
            + "</div>";
        }).join("")
        + "</div></section>";
    }
    if (d.assignments && d.assignments.length) {
      html += sec("Assignments we are working on",
        '<table class="rp-tbl"><thead><tr><th>Assignment</th><th>Points</th><th>Due</th></tr></thead><tbody>'
        + d.assignments.map(function (a) {
          return "<tr><td>" + esc(a.name) + "</td><td>" + esc(a.points || "-") + "</td><td>" + esc(dueText(a.due) || "-") + "</td></tr>";
        }).join("") + "</tbody></table>");
    }
    if (d.extraCredit && d.extraCredit.length) html += sec("Extra credit this week", list(d.extraCredit));
    if (d.bankPoints && d.bankPoints.length) html += sec("Bank point opportunities", list(d.bankPoints));
    if (d.links && d.links.length) {
      html += sec("Helpful links", '<ul class="rp-list">' + d.links.map(function (l) {
        return '<li><a href="' + esc(l.url) + '">' + esc(l.label) + "</a></li>";
      }).join("") + "</ul>");
    }
    if (d.realWorld) html += sec("How we use this in the real world", "<p>" + esc(d.realWorld) + "</p>");
    if (d.aiImpact) html += sec("How AI will affect these ideas", "<p>" + esc(d.aiImpact) + "</p>");
    html += '<footer class="rp-foot">Questions? Visit the ' + esc(cls.short) + ' class page or reach out to Mr. Norman. &mdash; Mr. Norman</footer>';
    html += "</article>";
    return html;
  }

  window.Newsletters = {
    CLASSES, allIssues, findIssue, issueHTML, topicOf, keyLabel, iso, fmtLong, fmtShort, monthYear, esc, KIND_LABEL,
    weekKey, loadWeekData, reportHTML, stripNum
  };
})();
