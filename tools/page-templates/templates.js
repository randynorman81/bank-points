/* 25 home page designs for the SCHS Computer Science site.
   Every design shows the same real content (courses, units, class tools, current lessons); only the look and layout change.
   css() builds the whole style sheet; page() builds the markup. */
(function (root) {
  "use strict";
  const esc = s => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  const ABOUT = {
    ist: "Digital citizenship, computing basics, and your first steps into programming and web design.",
    apcsp: "Programming with Karel and Python, data, the internet, and the Create Performance Task.",
    ec: "Arduino circuits, sensors, lights and the hardware hiding in everyday things."
  };

  /* ---------------- the parts every design shares ---------------- */
  const BASE = `
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 var(--body);min-height:100vh}
a{color:inherit}
a:focus-visible,summary:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
.skip{position:absolute;left:-999px;top:0;background:#fff;color:#000;padding:10px 14px;z-index:20}
.skip:focus{left:8px;top:8px}
.page{max-width:1140px;margin:0 auto;padding:20px;display:flex;flex-direction:column;gap:28px;position:relative}
h1,h2,h3{font-family:var(--head);line-height:1.15;margin:0}
.top{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
.logo{width:52px;height:52px;object-fit:contain;background:#fff;border-radius:12px;padding:4px;flex:none}
.brand{margin-right:auto}
.school{margin:0;font-size:.82rem;color:var(--soft);letter-spacing:.04em}
.title{font-size:1.35rem}
.menu{display:flex;gap:6px;flex-wrap:wrap}
.menu a{text-decoration:none;padding:9px 14px;border-radius:var(--radius);font-weight:600;font-size:.92rem}
.menu a:hover{background:var(--card);color:var(--accent)}
.hero{padding:34px 0}
.kicker{margin:0 0 8px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;font-size:.78rem;color:var(--accent)}
.headline{font-size:clamp(2rem,6vw,3.9rem);max-width:18ch}
.sub{max-width:56ch;color:var(--soft);font-size:1.08rem}
.actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:18px}
.btn{display:inline-block;text-decoration:none;font-weight:700;padding:13px 22px;border-radius:var(--radius);background:var(--accent);color:var(--on);border:2px solid var(--accent)}
.btn.alt{background:transparent;color:var(--ink);border-color:var(--line)}
.today{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:16px 18px}
.today h2{font-size:.8rem;text-transform:uppercase;letter-spacing:.12em;color:var(--accent);margin-bottom:10px}
.lessons{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin:0;padding:0;list-style:none}
.lessons li{border-left:4px solid var(--accent2);padding:2px 0 2px 10px}
.lessons b{display:block;font-size:.8rem;color:var(--soft)}
.courses{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:18px;align-items:start}
.course{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:20px;display:flex;flex-direction:column;gap:10px;min-width:0}
.badge{font:800 1.5rem var(--head);color:var(--accent);margin:0}
.course h3{font-size:1.25rem}
.course p{margin:0;color:var(--soft)}
.go{align-self:flex-start;text-decoration:none;font-weight:700;padding:9px 16px;border-radius:var(--radius);background:var(--accent);color:var(--on)}
details summary{cursor:pointer;font-weight:700;padding:6px 0}
.units{margin:4px 0 0;padding:0;list-style:none}
.units a{display:block;text-decoration:none;padding:7px 8px;border-radius:6px;font-size:.93rem;border-bottom:1px solid var(--line)}
.units a:hover{color:var(--accent);text-decoration:underline}
.units small{color:var(--soft);margin-right:6px}
.tools>h2{font-size:1.6rem;margin-bottom:14px}
.toolgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}
.tool{display:flex;gap:12px;align-items:flex-start;text-decoration:none;background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:14px;transition:transform .15s,border-color .15s}
.tool:hover{transform:translateY(-3px);border-color:var(--accent)}
.ico{flex:none;width:40px;height:40px;border-radius:10px;display:grid;place-items:center;background:var(--accent);color:var(--on);font:800 .95rem var(--head)}
.tool b{display:block;font-family:var(--head)}
.tool span.d{display:block;font-size:.85rem;color:var(--soft);line-height:1.4}
.foot{color:var(--soft);font-size:.85rem;border-top:1px solid var(--line);padding:18px 0;text-align:center}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important;scroll-behavior:auto}}
`;

  /* ---------------- layouts ---------------- */
  const LAYOUT = {
    stack: "",
    center: `.hero{text-align:center}.headline,.sub{margin-left:auto;margin-right:auto}.actions{justify-content:center}`,
    sidebar: `
@media(min-width:900px){.page{max-width:1320px;display:grid;grid-template-columns:230px minmax(0,1fr);column-gap:30px;align-content:start}
.top{grid-column:1;grid-row:1/span 6;align-self:start;position:sticky;top:16px;flex-direction:column;align-items:flex-start;background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:20px}
.brand{margin:0}.menu{flex-direction:column;width:100%}.page>:not(.top):not(.skip){grid-column:2}}`,
    split: `
@media(min-width:960px){.page{max-width:1280px;display:grid;grid-template-columns:1fr 1.05fr;column-gap:34px}
.top,.tools,.foot{grid-column:1/-1}.hero{grid-column:1;align-self:center}.courses{grid-column:2;grid-row:2/span 2;grid-template-columns:1fr}.today{grid-column:1}
.headline{font-size:clamp(2rem,4vw,3.4rem)}}`,
    bento: `
@media(min-width:960px){.page{display:grid;grid-template-columns:repeat(6,1fr);gap:16px}
.top,.tools,.foot{grid-column:1/-1}.hero{grid-column:1/5;background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:34px}
.today{grid-column:5/7}.today .lessons{grid-template-columns:1fr}.courses{grid-column:1/-1;grid-template-columns:repeat(3,1fr)}
.headline{font-size:2.9rem}}`,
    rows: `
.courses{grid-template-columns:1fr}
@media(min-width:760px){.course{display:grid;grid-template-columns:170px 1fr auto;column-gap:22px;align-items:center}
.course .badge{grid-row:1/span 3;font-size:2.2rem;text-align:center}.course h3,.course p{grid-column:2}.course .go{grid-column:3;grid-row:1/span 2}.course details{grid-column:2/-1}
.units{columns:2}}`,
    magazine: `
.top{border-bottom:4px double var(--ink);padding-bottom:12px;justify-content:center;text-align:center}.brand{margin:0}.title{font-size:clamp(1.8rem,5vw,3.4rem)}.menu{width:100%;justify-content:center;border-top:1px solid var(--line);padding-top:8px}
.courses{gap:0;grid-template-columns:repeat(auto-fit,minmax(270px,1fr))}.course{background:none;border:0;border-left:1px solid var(--line);border-radius:0}`,
    poster: `
.headline{font-size:clamp(2.8rem,10vw,7rem);max-width:12ch;line-height:.95;text-transform:uppercase}
.courses{gap:0}.course{border-radius:0;min-height:300px}.badge{font-size:3.4rem;line-height:1}`,
    dash: `
.hero{padding:6px 0}.headline{font-size:clamp(1.6rem,3.5vw,2.4rem);max-width:30ch}.today{order:-0}
.toolgrid{grid-template-columns:repeat(auto-fill,minmax(130px,1fr))}.tool{flex-direction:column;align-items:center;text-align:center}.tool span.d{display:none}.ico{width:60px;height:60px;border-radius:18px;font-size:1.3rem}
@media(min-width:960px){.page{display:grid;grid-template-columns:1fr 1fr 1fr;gap:18px}.top,.hero,.today,.courses,.tools,.foot{grid-column:1/-1}.courses{grid-template-columns:repeat(3,1fr)}}`,
    path: `
.courses{grid-template-columns:1fr;position:relative;padding-left:44px;max-width:820px}
.courses:before{content:"";position:absolute;left:15px;top:0;bottom:0;width:4px;background:var(--accent2);border-radius:2px}
.course{position:relative}.course:before{content:"";position:absolute;left:-39px;top:24px;width:16px;height:16px;border-radius:50%;background:var(--accent);border:4px solid var(--bg)}`,
    windows: `
.course,.today{padding-top:50px;position:relative}
.course:before,.today:before{content:"\\25CF \\25CF \\25CF";position:absolute;left:0;right:0;top:0;padding:6px 14px;background:var(--line);color:var(--accent);letter-spacing:3px;font-size:.8rem;border-radius:var(--radius) var(--radius) 0 0}`
  };

  /* ---------------- the 25 designs ---------------- */
  const F = {
    inter: ["Inter:wght@400;600;800", "'Inter',system-ui,sans-serif"],
    grotesk: ["Space+Grotesk:wght@400;600;700", "'Space Grotesk',system-ui,sans-serif"],
    mono: ["JetBrains+Mono:wght@400;700;800", "'JetBrains Mono',Consolas,monospace"],
    poppins: ["Poppins:wght@400;600;800", "'Poppins',system-ui,sans-serif"],
    nunito: ["Nunito:wght@400;700;900", "'Nunito',system-ui,sans-serif"],
    pixel: ["Press+Start+2P", "'Press Start 2P',monospace"],
    serif: ["Playfair+Display:wght@600;800", "'Playfair Display',Georgia,serif"],
    source: ["Source+Serif+4:wght@400;600", "'Source Serif 4',Georgia,serif"],
    bebas: ["Bebas+Neue", "'Bebas Neue',Impact,sans-serif"],
    orbit: ["Orbitron:wght@600;800", "'Orbitron',system-ui,sans-serif"],
    marker: ["Permanent+Marker", "'Permanent Marker',cursive"],
    hand: ["Patrick+Hand", "'Patrick Hand',cursive"],
    fredoka: ["Fredoka:wght@400;600;700", "'Fredoka',system-ui,sans-serif"],
    type: ["Special+Elite", "'Special Elite',monospace"],
    archivo: ["Archivo+Black", "'Archivo Black',sans-serif"]
  };
  const colors = (bg, ink, soft, card, line, accent, on, accent2, radius) => ({ bg, ink, soft, card, line, accent, on, accent2, radius });
  const T = (id, name, group, about, layout, head, body, c, kicker, headline, sub, css) => ({ id, name, group, about, layout, head: F[head], body: F[body], c, kicker, headline, sub, css: css || "" });

  const LIST = [
    T("tribe", "Home Team", "School spirit", "School black and red with a bold banner.", "stack", "type", "inter",
      colors("#f6f4f2", "#141414", "#55504c", "#ffffff", "#e3ddd7", "#b3121f", "#ffffff", "#141414", "10px"),
      "Social Circle High School", "Our school. Our code.", "Your courses, your tools and this week's lesson, all in one place.",
      `.hero{background:#141414;color:#fff;border-radius:14px;padding:44px 32px;border-bottom:10px solid var(--accent)}.hero .sub{color:#d9d4cf}.hero .kicker{color:#ff8a8a}.hero .btn.alt{color:#fff;border-color:#fff}.course{border-top:8px solid var(--accent)}`),
    T("terminal", "Terminal", "Dark", "A green-on-black command line for future developers.", "windows", "mono", "mono",
      colors("#050b07", "#c9ffd6", "#7fbf92", "#0b150e", "#1f4a2d", "#3dff7a", "#03210d", "#ffd23f", "4px"),
      "student@schs:~$", "Run your first program._", "Pick a course, open a unit, and start typing. Errors are just clues.",
      `.headline:before{content:"> ";color:var(--accent)}.badge:before{content:"./"}body{background-image:repeating-linear-gradient(0deg,rgba(61,255,122,.035) 0 2px,transparent 2px 4px)}`),
    T("neon", "Neon Arcade", "Dark", "Glowing pink and blue, like an arcade after dark.", "center", "orbit", "grotesk",
      colors("#0d0221", "#f6eaff", "#b9a4e6", "#190a38", "#43207a", "#ff2e97", "#ffffff", "#22e4ff", "16px"),
      "Player 1 ready", "Level up your skills", "Three courses, a stack of games and tools, and one goal: build cool things.",
      `body{background:radial-gradient(circle at 15% 0,#3a0f6b,transparent 45%),radial-gradient(circle at 90% 20%,#06356b,transparent 45%),var(--bg)}.headline{text-shadow:0 0 12px #ff2e97,0 0 38px #ff2e97;text-transform:uppercase}.course{box-shadow:0 0 0 1px #22e4ff55,0 0 26px #22e4ff33}.badge{color:#22e4ff;text-shadow:0 0 14px #22e4ff}.btn,.go{box-shadow:0 0 22px #ff2e9799}`),
    T("pixel", "8-Bit Quest", "Retro", "Chunky pixel game menus with a quest feel.", "stack", "pixel", "mono",
      colors("#1b1e3c", "#fdf6e3", "#b8bde0", "#2b2f5e", "#fdf6e3", "#ffcc00", "#1b1e3c", "#4ade80", "0px"),
      "New game", "Choose your quest", "Each course is a world. Each unit is a level. Save often.",
      `.headline{font-size:clamp(1.3rem,4vw,2.4rem);line-height:1.6;color:#ffcc00;text-shadow:4px 4px 0 #000}.title{font-size:1rem}.course h3,.tools>h2{font-size:.92rem;line-height:1.7}.badge{font-size:1.5rem}.tool b{font-size:.68rem;line-height:1.7}.course,.tool,.today,.btn,.go{border:4px solid var(--ink);box-shadow:6px 6px 0 #000}.ico{border-radius:0}`),
    T("swiss", "Clean Slate", "Clean", "Lots of white space, strong type, nothing extra.", "stack", "inter", "inter",
      colors("#ffffff", "#0f172a", "#5b6475", "#ffffff", "#e5e7eb", "#1d4ed8", "#ffffff", "#0f172a", "6px"),
      "Computer Science", "Everything you need for class.", "No clutter. Find your course, open your unit, get to work.",
      `.hero{padding:60px 0;border-bottom:1px solid var(--line)}.course{border:0;border-top:3px solid var(--ink);border-radius:0;padding:18px 0}`),
    T("bento", "Bento Box", "Clean", "Rounded tiles that fit together on one screen.", "bento", "grotesk", "inter",
      colors("#eef0f4", "#161a23", "#5a6272", "#ffffff", "#e2e5ec", "#5b4bdb", "#ffffff", "#ff7a59", "24px"),
      "This week", "Build something today.", "Your lesson, your courses and your tools in neat little boxes.",
      `.course:nth-child(1){background:#e9e6ff}.course:nth-child(2){background:#ffe9e2}.course:nth-child(3){background:#ddf5ea}.hero{background:#161a23;color:#fff}.hero .sub{color:#c3c9d8}.hero .kicker{color:#a99cff}.hero .btn.alt{color:#fff}`),
    T("glass", "Glass", "Colorful", "Frosted glass cards over a soft color wash.", "center", "poppins", "poppins",
      colors("#241b4b", "#ffffff", "#ddd7ff", "rgba(255,255,255,.12)", "rgba(255,255,255,.28)", "#ffffff", "#2d1f66", "#ffb86b", "22px"),
      "Welcome back", "Curious minds build here.", "Programming, web design and electronics for every kind of thinker.",
      `body{background:linear-gradient(135deg,#4c1d95,#be185d 55%,#ea580c) fixed}.course,.today,.tool{backdrop-filter:blur(14px)}.ico{background:#fff;color:#7e22ce}`),
    T("newspaper", "The Code Times", "Retro", "A school newspaper front page.", "magazine", "serif", "source",
      colors("#f7f1e3", "#1c1a16", "#5d574b", "#fbf7ec", "#cfc5ad", "#7a1f12", "#fbf7ec", "#1c1a16", "2px"),
      "Late edition", "Local students discover they can code", "Reporters confirm: three courses are open, tools are online, and the lesson of the week is posted below.",
      `.hero{text-align:center;border-bottom:1px solid var(--ink)}.headline,.sub{margin-left:auto;margin-right:auto}.actions{justify-content:center}.sub{font-style:italic}.course p:first-of-type:first-letter{font-size:2.4em;float:left;line-height:.9;padding-right:6px}`),
    T("blueprint", "Blueprint", "Technical", "Engineering drawing paper for makers.", "stack", "grotesk", "mono",
      colors("#0b3d91", "#eaf3ff", "#b5ccf2", "rgba(255,255,255,.06)", "rgba(255,255,255,.45)", "#ffd166", "#0b2a63", "#7ee0ff", "0px"),
      "Drawing no. CS-01", "Design it. Wire it. Ship it.", "Plans for programmers, web builders and circuit makers.",
      `body{background-image:linear-gradient(rgba(255,255,255,.09) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.09) 1px,transparent 1px);background-size:28px 28px}.course,.tool,.today{border-style:dashed}.badge{border:2px solid var(--accent);align-self:flex-start;padding:2px 12px}`),
    T("circuit", "Circuit Board", "Technical", "Copper traces on green, made for hardware fans.", "rows", "orbit", "inter",
      colors("#052e24", "#ecfdf5", "#9fd8c4", "#0a4435", "#1f7a60", "#f5b942", "#1f1503", "#34d399", "8px"),
      "Power on", "Plug into computer science.", "From your first line of code to blinking your first LED.",
      `body{background-image:radial-gradient(#f5b94233 2px,transparent 2.5px);background-size:34px 34px}.course{border-left:10px solid var(--accent)}.badge{font-size:1.7rem}`),
    T("space", "Mission Control", "Dark", "A star field and a flight dashboard.", "dash", "orbit", "grotesk",
      colors("#060914", "#e7ecff", "#93a0c9", "#10162b", "#27315a", "#6ea8ff", "#04112b", "#ff9f43", "14px"),
      "Mission control", "All systems are go.", "Check today's mission, then launch a course or a tool.",
      `body{background-image:radial-gradient(1.5px 1.5px at 20px 30px,#fff,transparent),radial-gradient(1px 1px at 120px 90px,#fff9,transparent),radial-gradient(1px 1px at 70px 160px,#fff6,transparent);background-size:190px 190px}.ico{border-radius:50%}`),
    T("sunset", "Golden Hour", "Colorful", "Warm sunset colors and friendly rounded shapes.", "split", "fredoka", "nunito",
      colors("#fff6ee", "#3b1d2a", "#7a5566", "#ffffff", "#f4dccd", "#e4572e", "#ffffff", "#f3a712", "26px"),
      "Hello, coder", "Make something you're proud of.", "Start where you are. Every project here begins with one small step.",
      `.hero{background:linear-gradient(160deg,#ffcf7d,#ff8a65 55%,#c2527a);border-radius:32px;padding:46px 34px;color:#2a0f1a}.hero .sub,.hero .kicker{color:#3b1020}.hero .btn{background:#2a0f1a;border-color:#2a0f1a}.hero .btn.alt{background:#fff8;color:#2a0f1a;border-color:transparent}`),
    T("poster", "Big Type", "Bold", "Giant headline and color-block courses.", "poster", "bebas", "inter",
      colors("#111111", "#fafafa", "#bdbdbd", "#1c1c1c", "#333333", "#d9ff3f", "#111111", "#ff4d8d", "0px"),
      "No experience needed", "Start building now", "You do not have to be a computer person. You just have to try.",
      `.headline{color:var(--accent)}.course{color:#111}.course p{color:#222}.course .badge{color:#111}.course .go{background:#111;color:#fff}.course:nth-child(1){background:#d9ff3f}.course:nth-child(2){background:#ff8ab4}.course:nth-child(3){background:#7ad7ff}.course .units a{border-color:#0003}.course .units small{color:#222}.course summary:hover,.course .units a:hover{color:#000}`),
    T("brutal", "Brutalist", "Bold", "Thick black borders and hard shadows.", "stack", "archivo", "grotesk",
      colors("#ffe94e", "#000000", "#2b2b2b", "#ffffff", "#000000", "#2b59ff", "#ffffff", "#ff4f4f", "0px"),
      "Open 24/7", "Learn it by doing it.", "Real code, real mistakes, real fixes. That is how this class works.",
      `.top,.course,.tool,.today{border:3px solid #000;box-shadow:8px 8px 0 #000}.top{background:#fff;padding:14px}.btn,.go{border:3px solid #000;box-shadow:4px 4px 0 #000}.tool:hover{transform:translate(-3px,-3px);box-shadow:11px 11px 0 #000}.course:nth-child(2){background:#ffd6e8}.course:nth-child(3){background:#c9f7d9}`),
    T("notebook", "Notebook", "Playful", "Lined paper, sticky notes and handwriting.", "stack", "marker", "hand",
      colors("#fdfcf7", "#22304a", "#55607a", "#fff8b8", "#e6dc8a", "#2563eb", "#ffffff", "#ef4444", "4px"),
      "Today's page", "Ideas welcome here.", "Sketch it, code it, test it, and try again.",
      `body{font-size:19px;background-image:linear-gradient(90deg,transparent 46px,#f3a3a3 46px,#f3a3a3 48px,transparent 48px),repeating-linear-gradient(var(--bg) 0 31px,#cfe0f5 31px 32px)}.page{padding-left:62px}.course,.tool,.today{box-shadow:3px 6px 14px #0002;border:0}.course:nth-child(1){transform:rotate(-1.2deg)}.course:nth-child(2){transform:rotate(.9deg);background:#d7f0ff}.course:nth-child(3){transform:rotate(-.6deg);background:#ffdce8}`),
    T("chalk", "Chalkboard", "Playful", "A green chalkboard with chalk writing.", "center", "marker", "hand",
      colors("#26463a", "#f4f4ec", "#c9d8cf", "rgba(255,255,255,.05)", "rgba(244,244,236,.5)", "#ffe08a", "#26463a", "#9fd6ff", "12px"),
      "Class is in session", "Ask questions. Break things.", "The best programmers got stuck a thousand times first.",
      `body{font-size:19px;border:14px solid #8a5a33}.course,.tool,.today{border:2px dashed var(--line)}.headline{transform:rotate(-1.5deg)}`),
    T("desktop", "Retro Desktop", "Retro", "Old-school computer windows on a teal screen.", "windows", "mono", "inter",
      colors("#0e7c7b", "#111111", "#3d3d3d", "#d6d3ce", "#00007f", "#00007f", "#ffffff", "#c2410c", "0px"),
      "C:\\SCHS\\CS", "Double-click to begin.", "Your courses are open in their own windows.",
      `.top,.hero,.foot,.course,.tool,.today{background:var(--card);border:3px solid;border-color:#fff #555 #555 #fff;color:var(--ink)}.hero{padding:24px}.foot{padding:10px}.tools>h2{color:#fff}.course:before,.today:before{color:#fff}.btn,.go{border:3px solid;border-color:#9999ff #000033 #000033 #9999ff}`),
    T("magazine", "Feature Story", "Clean", "An elegant magazine spread.", "split", "serif", "inter",
      colors("#faf8f5", "#1f1d2b", "#6a6676", "#ffffff", "#e8e3da", "#8b5e34", "#ffffff", "#1f1d2b", "3px"),
      "The computer science issue", "The future is built by the curious.", "Explore three courses designed to take you from first click to finished project.",
      `.headline{font-style:italic}.course{box-shadow:0 20px 40px -26px #0005;border:0}.course .badge{font-style:italic;border-bottom:1px solid var(--line);padding-bottom:6px}`),
    T("roadmap", "Roadmap", "Clean", "A path that walks students from course to course.", "path", "poppins", "inter",
      colors("#f3f8ff", "#10243f", "#52667f", "#ffffff", "#d6e4f5", "#0f766e", "#ffffff", "#99d5cc", "14px"),
      "Your path", "One unit at a time.", "See where you are headed and jump straight to the stop you need.",
      `.page{max-width:900px}`),
    T("sports", "Game Day", "School spirit", "A stadium scoreboard look.", "poster", "bebas", "inter",
      colors("#0c0c0c", "#ffffff", "#bcbcbc", "#181818", "#3a3a3a", "#e11d2e", "#ffffff", "#ffd23f", "4px"),
      "Game day", "Bring your A game", "Warm up with a tool, then take the field in your course.",
      `body{background-image:repeating-linear-gradient(115deg,transparent 0 60px,rgba(225,29,46,.08) 60px 120px)}.headline{font-style:italic}.course{border-bottom:8px solid var(--accent);margin:0 6px;min-height:0}.badge{color:var(--accent2);font-style:italic}.today{border:3px solid var(--accent2)}`),
    T("candy", "Bubblegum", "Playful", "Soft pastels and big bubbly buttons.", "center", "fredoka", "nunito",
      colors("#fdf2ff", "#3d2a5c", "#6f5b8f", "#ffffff", "#ecd9f7", "#a21caf", "#ffffff", "#2dd4bf", "30px"),
      "Hey there", "Coding is a superpower.", "Pick your favorite color of adventure below.",
      `.course{border:4px solid #f0abfc;box-shadow:0 10px 0 #f5d0fe}.course:nth-child(2){border-color:#93c5fd;box-shadow:0 10px 0 #bfdbfe}.course:nth-child(3){border-color:#5eead4;box-shadow:0 10px 0 #99f6e4}.btn,.go{border-radius:99px}.ico{border-radius:50%}`),
    T("studio", "Dev Studio", "Dark", "A code editor with a file sidebar.", "sidebar", "mono", "inter",
      colors("#1e1e2e", "#e4e6f1", "#9aa0bd", "#262637", "#3b3c54", "#89b4fa", "#11131f", "#a6e3a1", "8px"),
      "// welcome.html", "<h1>Hello, SCHS</h1>", "Open a course from the explorer and start building.",
      `.headline{color:var(--accent2);font-size:clamp(1.8rem,4vw,3rem)}.menu a:before{content:"\\25B8  ";color:var(--accent)}.course h3:before{content:"{ ";color:#f9e2af}.course h3:after{content:" }";color:#f9e2af}`),
    T("campus", "Student Portal", "Clean", "A tidy portal with a sidebar and app icons.", "sidebar", "inter", "inter",
      colors("#f1f5f9", "#0f172a", "#55627a", "#ffffff", "#dbe3ee", "#0369a1", "#ffffff", "#f59e0b", "12px"),
      "Student portal", "Good to see you.", "Today's lesson is first. Everything else is one click away.",
      `.hero{padding:8px 0}.headline{font-size:2.2rem}.today{border-left:8px solid var(--accent2)}`),
    T("aurora", "Northern Lights", "Dark", "Slow-moving colored light behind calm cards.", "split", "grotesk", "inter",
      colors("#071a2b", "#eafcff", "#a7c6d4", "rgba(10,36,54,.75)", "rgba(125,211,252,.25)", "#5eead4", "#05221f", "#c084fc", "18px"),
      "Explore", "Where will your code take you?", "Software, hardware and the web, all starting from this page.",
      `body{background:linear-gradient(120deg,#071a2b,#0f4c5c,#3b1d6e,#071a2b) fixed;background-size:300% 300%;animation:drift 18s ease infinite}@keyframes drift{50%{background-position:100% 50%}}`),
    T("access", "Easy Read", "Accessible", "Extra large text, very high contrast, big targets.", "rows", "inter", "inter",
      colors("#ffffff", "#000000", "#1f1f1f", "#ffffff", "#000000", "#003f9e", "#ffffff", "#b35c00", "8px"),
      "Computer Science", "Find your class.", "Large buttons and clear words. Choose a course below.",
      `body{font-size:20px;line-height:1.7}.menu a{border:2px solid #000;font-size:1.05rem}.course,.tool,.today{border-width:3px}.btn,.go{font-size:1.15rem;padding:16px 26px}.units a{font-size:1.05rem;padding:12px 8px;text-decoration:underline}.toolgrid{grid-template-columns:repeat(auto-fill,minmax(300px,1fr))}.tool span.d{font-size:1rem}`)
  ];

  function css(t) {
    const c = t.c;
    return `:root{--bg:${c.bg};--ink:${c.ink};--soft:${c.soft};--card:${c.card};--line:${c.line};--accent:${c.accent};--on:${c.on};--accent2:${c.accent2};--radius:${c.radius};--head:${t.head[1]};--body:${t.body[1]}}\n${BASE}\n${LAYOUT[t.layout]}\n${t.css}`;
  }
  const fontLink = t => "https://fonts.googleapis.com/css2?" + Array.from(new Set([t.head[0], t.body[0]])).map(f => "family=" + f).join("&") + "&display=swap";

  /* data = { logo, home, courses:[{id,shortName,name,url,units:[{label,title,url}]}], tools:[{name,description,url}], lessons:[{course,text}] } */
  function page(t, data) {
    const initials = n => n.replace(/[^A-Za-z0-9 ]/g, "").split(" ").filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join("");
    const lessons = data.lessons.length ? data.lessons : data.courses.map(c => ({ course: c.shortName, text: "This week's lesson shows here" }));
    return `<a class="skip" href="#courses">Skip to courses</a>
<div class="page">
<header class="top"><img class="logo" src="${esc(data.logo)}" alt="Social Circle High School logo"><div class="brand"><p class="school">Social Circle High School</p><h1 class="title">Computer Science</h1></div>
<nav class="menu" aria-label="Main">${data.courses.map(c => `<a href="${esc(c.url)}">${esc(c.shortName)}</a>`).join("")}<a href="#tools">Class Tools</a><a href="${esc(data.home)}">Main site</a></nav></header>
<section class="hero"><p class="kicker">${esc(t.kicker)}</p><h2 class="headline">${esc(t.headline)}</h2><p class="sub">${esc(t.sub)}</p><div class="actions"><a class="btn" href="#courses">Go to my course</a><a class="btn alt" href="#tools">Class tools</a></div></section>
<section class="today" aria-label="Current lessons"><h2>Current lesson</h2><ul class="lessons">${lessons.map(l => `<li><b>${esc(l.course)}</b>${esc(l.text)}</li>`).join("")}</ul></section>
<main class="courses" id="courses">${data.courses.map(c => `<article class="course"><p class="badge">${esc(c.shortName)}</p><h3>${esc(c.name)}</h3><p>${esc(ABOUT[c.id] || "")}</p><a class="go" href="${esc(c.url)}">Open course &rarr;</a>
<details><summary>All units (${c.units.length})</summary><ul class="units">${c.units.map(u => `<li><a href="${esc(u.url)}">${u.label ? `<small>${esc(u.label)}</small>` : ""}${esc(u.title)}</a></li>`).join("")}</ul></details></article>`).join("")}</main>
<section class="tools" id="tools"><h2>Class Tools</h2><div class="toolgrid">${data.tools.map(x => `<a class="tool" href="${esc(x.url)}"><span class="ico" aria-hidden="true">${esc(initials(x.name))}</span><span><b>${esc(x.name)}</b><span class="d">${esc(x.description)}</span></span></a>`).join("")}</div></section>
<footer class="foot">Social Circle High School &middot; Computer Science</footer>
</div>`;
  }

  /* gathers the live course and tool lists from the site's own menu data */
  function siteData(base) {
    const full = u => new URL(u, base).href;
    return {
      logo: full("assets/logo.png"), home: full("index.html"), lessons: [],
      courses: root.COURSES.map(c => ({ id: c.id, shortName: c.shortName, name: c.name, url: full(c.home), units: c.units.filter(u => !u.comingSoon).map(u => ({ label: u.label ? u.label.split("·")[0].trim() : "Unit " + u.n, title: u.title, url: u.migrated && u.path ? full(u.path) : u.googleSite || full(c.home) })) })),
      tools: root.TOOLS.filter(x => x.url).map(x => ({ name: x.name, description: x.description, url: new URL(x.url, location.href).href }))
    };
  }
  function standalone(t, data) {
    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Social Circle High School | Computer Science</title>
<link rel="stylesheet" href="${esc(fontLink(t))}">
<style>
${css(t)}
</style>
</head>
<body>
${page(t, data)}
</body>
</html>
`;
  }

  root.PAGE_TEMPLATES = { LIST, css, fontLink, page, siteData, standalone };
})(typeof window !== "undefined" ? window : globalThis);
