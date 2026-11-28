NOTES = lambda *a: list(a)
PAGES = [
dict(dir="unit-4", file="play-os-referee.html", title="Be the Referee: Inside an Operating System", lesson="9.1",
  deck="Every app wants the CPU, the memory, the camera and the internet at once. Name the OS job behind each problem, follow one tap, then fill up RAM and watch virtual memory kick in.",
  notes=[("os-job-notes.html", "Notes: What an OS Does")],
  css=""".ramgrid{display:grid;grid-template-columns:repeat(8,1fr);gap:6px;margin:10px 0}.cell{height:46px;border-radius:8px;border:2px dashed #2c3646;display:flex;align-items:center;justify-content:center;font:700 12px "JetBrains Mono",monospace;color:#082F49}.cell.on{border:2px solid #0b1d2c}
.app{font:700 14px Manrope;background:var(--card);color:var(--ink);border:1px solid #2c3646;border-radius:9px;padding:8px 12px;cursor:pointer}.app.in{border-color:var(--ok)}.app.out{border-style:dashed;color:var(--soft)}
.goal{list-style:none;padding:0;margin:14px 0 0;display:grid;gap:6px}.goal li{background:var(--card);border:1px solid var(--rule);border-radius:8px;padding:8px 12px;font-size:15px}.goal li.did{border-color:var(--ok);color:var(--ok)}""",
  panes=[("jobs", "1. Name the job", '<div id="jobs"></div>'), ("tap", "2. Follow one tap", '<div class="say"><small>The half-second</small>Put what the OS does after a tap on an app icon in order.</div><div id="tapgame"></div>'),
         ("ram", "3. RAM fills up", """<div class="say"><small>The mission</small>Open apps and watch RAM. The computer has 8 blocks of RAM. Do all three things on the list.</div><div class="opts" id="apps"></div>
<div class="ramgrid" id="grid"></div><div class="mono2">Speed</div><div class="bar" id="spd"><i style="width:100%"></i></div><div class="fb" id="rfb"></div><p class="note">In storage (slower): <b id="stolist">nothing</b></p>
<ul class="goal" id="goals"><li data-g="fill">1. Fill RAM completely (all 8 blocks).</li><li data-g="swap">2. Open one more app and watch the OS move the least-used app to storage (virtual memory).</li><li data-g="back">3. Click an app that was moved to storage and see what it costs.</li></ul>""")],
  js="""
  var J = ["Processes and CPU", "Memory (RAM)", "Files", "Devices (drivers)", "User interface", "Security and permissions"];
  P.rounds(P.$("#jobs"), [
    { who: "Bug report", prompt: "Music, a download and a game all run at the same time without freezing.", options: J, answer: 0, why: "A core runs one process at a time. The OS switches thousands of times a second: multitasking." },
    { who: "Bug report", prompt: "Too many tabs are open and RAM is full, so the computer slows down.", options: J, answer: 1, why: "The OS manages memory. When RAM fills it moves the least-used data to storage: virtual memory." },
    { who: "Bug report", prompt: "A pop-up asks: \\"Allow this app to use your camera?\\"", options: J, answer: 5, why: "Permissions and accounts come from the OS. It is the gatekeeper." },
    { who: "Bug report", prompt: "You plug in a printer from a brand the OS has never seen, and printing just works.", options: J, answer: 3, why: "A driver translates for that one piece of hardware." },
    { who: "Bug report", prompt: "Where did I save report.docx, and who is allowed to delete it?", options: J, answer: 2, why: "The OS keeps the index of every file and folder and controls who may open or delete it." },
    { who: "Bug report", prompt: "An IT pro types <code>ls</code> instead of clicking a folder.", options: J, answer: 4, why: "That is a command-line interface (CLI). Most people use the GUI." },
    { who: "Bug report", prompt: "Each app gets its own slice of RAM and cannot read another app's memory.", options: J, answer: 1, why: "Giving each program its own memory slice is part of the memory job." },
    { who: "Bug report", prompt: "Admin accounts, passwords and standard users.", options: J, answer: 5, why: "Security and permissions: user accounts and passwords come from the OS." }
  ], { onDone: function () { T.mark("jobs"); } });
  P.order(P.$("#tapgame"), ["The OS reads the tap and works out which icon it was", "It copies the app from storage into a free chunk of RAM", "It gives the new process time slices on the CPU", "It checks whether the app may use the internet and speakers", "It draws the window and sends sound to the speakers"], { win: "Click, load, schedule, permission, draw. Apps ask, the OS decides.", onDone: function () { T.mark("tap"); } });
  var APPS = [["Spotify", 2, "#38BDF8"], ["Chrome", 3, "#FBBF24"], ["Game", 4, "#F87171"], ["Docs", 1, "#34D399"], ["Zoom", 2, "#A78BFA"], ["Photos", 3, "#FB923C"]], CAP = 8, ram = [], sto = [], tick = 0, did = {}, swapped = 0;
  P.$("#apps").innerHTML = APPS.map(function (a) { return '<button class="app" data-n="' + a[0] + '">' + a[0] + ' (' + a[1] + ' blocks)</button>'; }).join("");
  function used() { return ram.reduce(function (s, a) { return s + a.size; }, 0); }
  function mk(g) { did[g] = true; P.$('#goals li[data-g="' + g + '"]').classList.add("did"); if (did.fill && did.swap && did.back) T.mark("ram"); }
  function draw(msg, cls) {
    var cells = []; ram.forEach(function (a) { for (var i = 0; i < a.size; i++) cells.push(a); });
    P.$("#grid").innerHTML = Array.apply(null, Array(CAP)).map(function (_, i) { var a = cells[i]; return a ? '<div class="cell on" style="background:' + a.col + '">' + a.n.slice(0, 3) + '</div>' : '<div class="cell"></div>'; }).join("");
    P.$("#stolist").textContent = sto.length ? sto.map(function (a) { return a.n; }).join(", ") : "nothing";
    var s = Math.max(20, 100 - sto.length * 25), b = P.$("#spd"); b.className = "bar " + (s > 70 ? "ok" : s > 45 ? "" : "bad"); P.$("i", b).style.width = s + "%";
    P.$$(".app").forEach(function (b2) { var n = b2.getAttribute("data-n"); b2.className = "app" + (ram.some(function (a) { return a.n === n; }) ? " in" : sto.some(function (a) { return a.n === n; }) ? " out" : ""); });
    var f = P.$("#rfb"); f.className = "fb " + (cls || ""); f.innerHTML = msg || "";
    if (used() === CAP) mk("fill");
  }
  P.$("#apps").addEventListener("click", function (e) {
    var b = e.target.closest(".app"); if (!b) return; var n = b.getAttribute("data-n"), def = APPS.filter(function (a) { return a[0] === n; })[0], msg = "", cls = "";
    var cur = ram.filter(function (a) { return a.n === n; })[0]; if (cur) { cur.use = ++tick; draw(n + " is already open. Using it again makes it the most recently used.", ""); return; }
    var wasStored = sto.some(function (a) { return a.n === n; }); sto = sto.filter(function (a) { return a.n !== n; });
    var moved = [];
    while (used() + def[1] > CAP && ram.length) { var lru = ram.reduce(function (m, a) { return a.use < m.use ? a : m; }, ram[0]); ram.splice(ram.indexOf(lru), 1); sto.push(lru); moved.push(lru.n); }
    ram.push({ n: n, size: def[1], col: def[2], use: ++tick });
    if (moved.length) { mk("swap"); msg = "RAM was full, so the OS moved the least-used app (" + moved.join(", ") + ") to storage. That is <b>virtual memory</b>, and it makes everything slower."; cls = "no"; }
    if (wasStored) { mk("back"); msg = (msg ? msg + " " : "") + n + " had to be copied back from storage, which is slow. That is why a computer with too many apps crawls."; cls = "no"; }
    draw(msg || "Opened " + n + ". Plenty of RAM left.", cls || "ok");
  });
  draw("Open some apps.", "");
"""),
dict(dir="unit-4", file="play-os-consultant.html", title="The Consultant's Desk", lesson="9.2",
  deck="Tick the things a client needs and see which operating systems fit. Then take eight client calls and recommend the right one.",
  notes=[("os-compare-notes.html", "Notes: Windows vs. macOS vs. Linux")],
  css=""".req{display:grid;gap:8px;margin:12px 0}.req label{background:var(--card);border:1px solid var(--rule);border-radius:9px;padding:10px 12px;display:flex;gap:10px;align-items:center;cursor:pointer}.req input{width:18px;height:18px;accent-color:#38BDF8}
.osrow{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:14px 0}.osc{border:2px solid var(--rule);border-radius:12px;padding:14px;text-align:center;background:var(--card);transition:all .2s}.osc h3{font-size:20px}.osc.on{border-color:var(--ok);background:rgba(52,211,153,.12)}.osc.off{opacity:.4}
@media(max-width:640px){.osrow{grid-template-columns:repeat(2,1fr)}}""",
  panes=[("filter", "1. What fits?", """<div class="say"><small>Tick what the client needs</small>Only the operating systems that satisfy every ticked box stay lit.</div><div class="req" id="req"></div><div class="osrow" id="osrow"></div><div class="fb" id="ffb"></div>"""),
         ("calls", "2. Client calls", '<div id="calls"></div>')],
  js="""
  var OS = ["Windows", "macOS", "Linux", "ChromeOS"];
  var REQ = [["Free to download and use", [0, 0, 1, 0]], ["Source code is public (open source)", [0, 0, 1, 0]], ["Runs on almost any brand of computer", [1, 0, 1, 0]], ["The biggest library of games and business software", [1, 0, 0, 0]], ["Runs most of the web's servers", [0, 0, 1, 0]], ["Hardware and software made together by one company", [0, 1, 0, 0]], ["Lightweight, cheap and centrally managed for browser work", [0, 0, 0, 1]]];
  P.$("#req").innerHTML = REQ.map(function (r, i) { return '<label><input type="checkbox" data-i="' + i + '"> ' + P.esc(r[0]) + '</label>'; }).join("");
  P.$("#osrow").innerHTML = OS.map(function (o, i) { return '<div class="osc" id="os' + i + '"><h3>' + o + '</h3></div>'; }).join("");
  var seen = {};
  function upd() {
    var on = P.$$("#req input:checked").map(function (c) { return +c.getAttribute("data-i"); });
    OS.forEach(function (o, i) { var ok = on.every(function (r) { return REQ[r][1][i]; }); var el = P.$("#os" + i); el.className = "osc " + (on.length ? (ok ? "on" : "off") : ""); });
    var fits = OS.filter(function (o, i) { return on.every(function (r) { return REQ[r][1][i]; }); }), fb = P.$("#ffb");
    if (!on.length) fb.textContent = "Tick a few boxes."; else if (!fits.length) { fb.className = "fb no"; fb.textContent = "No single OS has everything. That is the point: every OS is a tradeoff."; }
    else { fb.className = "fb ok"; fb.textContent = "Fits: " + fits.join(", ") + "."; }
    on.forEach(function (r) { seen[r] = true; }); if (Object.keys(seen).length >= 4) T.mark("filter");
  }
  P.$("#req").addEventListener("change", upd); upd();
  P.rounds(P.$("#calls"), [
    { who: "Client call", prompt: "A hospital billing office runs one program that only exists for Windows.", options: OS, answer: 0, why: "The app decides the OS." },
    { who: "Client call", prompt: "A startup runs a website for millions of visitors on a tiny budget.", options: OS, answer: 2, why: "Free, stable and already what most web servers run." },
    { who: "Client call", prompt: "A YouTuber edits 4K video and owns an iPhone and AirPods.", options: OS, answer: 1, why: "Strong creative software and tight integration with Apple devices." },
    { who: "Client call", prompt: "A gamer wants the widest choice of games and easy graphics-card upgrades.", options: OS, answer: 0, why: "Most PC games target Windows first, and PCs are easy to upgrade." },
    { who: "Client call", prompt: "A cybersecurity student wants to read and change the operating system itself.", options: OS, answer: 2, why: "Open source means every line is readable and changeable." },
    { who: "Client call", prompt: "A school wants cheap, easy-to-manage laptops for browser work.", options: OS, answer: 3, why: "ChromeOS is lightweight, cheap and centrally managed." },
    { who: "Client call", prompt: "A client says: \\"Just tell me which one is the best.\\" What is the honest answer?", options: ["Windows, it is the most common", "macOS, it is the smoothest", "Linux, it is free", "None: it depends on the software, budget and people"], answer: 3, why: "A good IT professional recommends from the client's needs, not personal favorites." },
    { who: "Client call", prompt: "A small business uses accounting software that runs only on Windows.", options: OS, answer: 0, why: "Software compatibility drives the choice." }
  ], { onDone: function () { T.mark("calls"); } });
"""),
dict(dir="unit-4", file="play-os-everywhere.html", title="What Is Running in There?", lesson="9.3",
  deck="If it has a screen, a chip and updates, it has an operating system. Scan the family's gadgets, test yourself, then put the history of phone operating systems in order.",
  notes=[("mobile-os-notes.html", "Notes: OS Beyond the Desktop")],
  css=""".scan{background:var(--card);border:2px solid var(--rule);border-radius:12px;padding:12px;text-align:left;color:var(--ink);cursor:pointer;font:700 15px Manrope}.scan.on{border-color:var(--ok)}.scan .r{display:none;margin-top:8px;font-weight:600;font-size:13.5px;color:var(--soft)}.scan.on .r{display:block}.scan b.os{color:var(--ok);display:block;font-size:17px}""",
  panes=[("scan", "1. Scan the gadgets", '<div class="say"><small>The mission</small>Tap each device to scan it. Find all eight.</div><div class="dev2" id="devs"></div><div class="fb" id="sfb"></div>'),
         ("quiz", "2. Which OS?", '<div id="quiz"></div>'), ("time", "3. The timeline", '<div class="say"><small>Oldest first</small>Put the story of phone operating systems in order.</div><div id="tl"></div>')],
  js="""
  var D = [["An Apple Watch", "watchOS", "A trimmed-down cousin of iOS for tiny screens and batteries."], ["A Samsung smart TV", "Tizen", "Samsung's own Linux-based TV operating system."], ["A Nintendo Switch", "Horizon OS", "A custom console operating system."], ["A PlayStation 5", "FreeBSD-based", "Built on FreeBSD, a Unix-family open-source system."],
    ["A Tesla touchscreen", "Linux-based", "A custom Linux-based system that updates over the air."], ["A school Chromebook", "ChromeOS", "The Chrome browser promoted to run the whole computer, built on the Linux kernel."], ["An iPhone", "iOS", "Apple's phone OS, with the same Unix roots as macOS."], ["A Samsung phone", "Android", "Google's OS with an open-source core, built on the Linux kernel, on many brands."]], found = {};
  P.$("#devs").innerHTML = D.map(function (d, i) { return '<button class="scan" data-i="' + i + '">' + P.esc(d[0]) + '<div class="r"><b class="os">' + P.esc(d[1]) + '</b>' + P.esc(d[2]) + '</div></button>'; }).join("");
  P.$("#devs").addEventListener("click", function (e) { var b = e.target.closest(".scan"); if (!b) return; b.classList.add("on"); found[b.getAttribute("data-i")] = 1; var n = Object.keys(found).length; P.$("#sfb").className = "fb ok"; P.$("#sfb").textContent = n + " of 8 scanned."; if (n === 8) { P.$("#sfb").textContent = "All eight scanned. Wherever a chip needs managing, an OS is managing it."; T.mark("scan"); } });
  var OSL = ["iOS", "Android", "ChromeOS", "watchOS", "Horizon OS"];
  P.rounds(P.$("#quiz"), [
    { who: "Which OS?", prompt: "Runs on iPhone only, with the same Unix roots as macOS.", options: OSL, answer: 0, why: "Apple's phone OS." },
    { who: "Which OS?", prompt: "Open-source core, built on the Linux kernel, on Samsung, Pixel and Motorola phones.", options: OSL, answer: 1, why: "Choice and customization." },
    { who: "Which OS?", prompt: "Browser-first, cheap and fast, built on the Linux kernel.", options: OSL, answer: 2, why: "The Chrome browser promoted to run the whole computer." },
    { who: "Which OS?", prompt: "Runs on a watch with a tiny screen and a tiny battery.", options: OSL, answer: 3, why: "A trimmed-down cousin of iOS." },
    { who: "Which OS?", prompt: "The custom operating system inside a Nintendo Switch.", options: OSL, answer: 4, why: "A custom console OS." },
    { who: "Which two are built on the Linux kernel?", prompt: "Pick the pair.", options: ["iOS and watchOS", "Android and ChromeOS", "iOS and Android", "Horizon OS and iOS"], answer: 1, why: "Android and ChromeOS are built on the Linux kernel." }
  ], { onDone: function () { T.mark("quiz"); } });
  P.order(P.$("#tl"), ["2007: iPhone and iOS", "2008: the first Android phone", "2011: the first Chromebooks", "Today: an OS inside almost everything"], { win: "In under ten years more people used phone operating systems than desktop ones.", onDone: function () { T.mark("time"); } });
"""),
dict(dir="unit-4", file="play-software-court.html", title="Software Court", lesson="9.4",
  deck="Rule on real software cases, slide along the license spectrum from locked-down to free for all, and find out what a license really lets you do.",
  notes=[("licenses-notes.html", "Notes: Who Owns Software?")],
  css=""".spec{width:100%;accent-color:#38BDF8;margin:10px 0}.tkz{display:flex;justify-content:space-between;font:600 11.5px "JetBrains Mono",monospace;color:var(--soft);text-align:center}""",
  panes=[("court", "1. The court", '<div id="court"></div>'), ("spec", "2. License spectrum", """<div class="say"><small>Slide it</small>Slide from the most restricted license to the least restricted. Watch what you are allowed to do.</div><input type="range" class="spec" id="sp" min="0" max="4" step="1" value="0"><div class="tkz"><span>Proprietary</span><span>Freemium</span><span>Freeware</span><span>Open source</span><span>Public domain</span></div><div id="sptab"></div><div class="fb" id="spfb"></div>""")],
  js="""
  var V = ["Legal / OK", "Not OK", "It depends on the license"];
  P.rounds(P.$("#court"), [
    { who: "The case", prompt: "Installing your one-device license on five friends' computers.", options: V, answer: 1, why: "It violates the license terms: licensing infringement." },
    { who: "The case", prompt: "Downloading Linux and giving copies to your whole class.", options: V, answer: 0, why: "Open source explicitly allows sharing." },
    { who: "The case", prompt: "Using a cracked copy of Photoshop \\"just for school.\\"", options: V, answer: 1, why: "Still piracy. Free alternatives exist (GIMP, Photopea, student plans)." },
    { who: "The case", prompt: "Copying open-source code into your project and keeping the credit line.", options: V, answer: 2, why: "MIT allows it if you keep the notice. GPL requires your project to stay open too. Read the license." },
    { who: "The case", prompt: "Using a 30-day free trial and then uninstalling it.", options: V, answer: 0, why: "That is exactly what a trial is for." },
    { who: "The case", prompt: "Submitting a classmate's code as your own.", options: V, answer: 1, why: "That is plagiarism, a cousin of piracy." },
    { who: "The case", prompt: "A customer says: \\"I bought it, so I own the software.\\" True?", options: ["Yes, they own the code", "No, they own a license to use it", "Only if they paid in full", "Only for the first year"], answer: 1, why: "With software you own a license, not the software." }
  ], { onDone: function () { T.mark("court"); } });
  var L = [["Proprietary", "Pay for the right to use it", "No", "No", "No", "Microsoft Office, Adobe Photoshop"], ["Shareware / freemium", "Free to try, then pay", "No", "No", "No", "A 30-day trial, a free game with paid upgrades"], ["Freeware", "Costs nothing", "No", "No", "No (cannot resell)", "Adobe Acrobat Reader, Google Chrome"], ["Open source", "Usually free", "Yes", "Yes, under the license's conditions", "Yes, under the license's conditions", "Linux, Firefox, Python (MIT and GPL are two famous licenses)"], ["Public domain", "No owner", "Yes", "Yes", "Yes, no rules", "The rarest category for modern software"]], visited = {};
  function sp() { var i = +P.$("#sp").value, r = L[i]; visited[i] = 1;
    P.$("#sptab").innerHTML = '<table class="t"><tr><th>License</th><th>Cost</th><th>See the code?</th><th>Change it?</th><th>Share it?</th></tr><tr><td><b>' + r[0] + '</b></td><td>' + r[1] + '</td><td class="' + (r[2] === "Yes" ? "y" : "n") + '">' + r[2] + '</td><td class="' + (r[3].indexOf("Yes") === 0 ? "y" : "n") + '">' + r[3] + '</td><td class="' + (r[4].indexOf("Yes") === 0 ? "y" : "n") + '">' + r[4] + '</td></tr></table><p class="note">Examples: ' + r[5] + '</p>';
    P.$("#spfb").textContent = i === 3 ? "Open source is free as in freedom, not always free as in price." : ""; if (Object.keys(visited).length === 5) T.mark("spec"); }
  P.$("#sp").oninput = sp; sp();
""")
]
