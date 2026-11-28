PAGES = [
dict(dir="unit-13", file="play-follow-the-wire.html", title="Follow the Wire", lesson="10.1",
  deck="Trace a web page from a server across the world to your house, choose the right wire for four very different homes, then see why cable slows down at rush hour.",
  notes=[("internet-path-notes.html", "Notes: How the Internet Reaches Your House")],
  css=""".path{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin:12px 0}.stop{background:var(--card);border:2px solid var(--rule);border-radius:12px;padding:12px 6px;text-align:center;font:700 14px Manrope;color:var(--ink);cursor:pointer}.stop.on{border-color:var(--ok)}.stop small{display:block;color:var(--soft);font-weight:600;font-size:11.5px}
.row3{display:grid;gap:8px;margin:12px 0}.rb{display:grid;grid-template-columns:110px 1fr 60px;gap:10px;align-items:center}.rb .nm{font:700 14px Manrope}.rb .v{font:700 13px "JetBrains Mono",monospace;color:var(--soft)}
@media(max-width:640px){.path{grid-template-columns:1fr}}""",
  panes=[("path", "1. The whole path", '<div class="say"><small>The mission</small>Click each stop on the route to read what it is. Find all five.</div><div class="path" id="path"></div><div class="say" id="pinfo"><small>Click a stop</small>The internet is a physical place before it is ever a Wi-Fi symbol.</div>'),
         ("last", "2. Pick the wire", '<div id="last"></div>'),
         ("rush", "3. Rush hour", '<div class="say"><small>The experiment</small>Drag the slider to add neighbors who are streaming at the same time. Watch which connections slow down. (Bars are relative, not real speeds.)</div><input type="range" id="nb" min="0" max="10" value="0" style="width:100%;accent-color:#38BDF8"><div class="mono2" id="nbl">0 neighbors streaming</div><div class="row3" id="bars"></div><div class="fb" id="rfb"></div>')],
  js="""
  var S = [["Servers", "The website's servers", "Where the page lives."], ["Backbone", "Massive connections", "Massive, high-capacity connections between regions and countries, including undersea cables."], ["Regional + ISP", "Shared by an area", "Shared infrastructure that serves a whole area. The ISP is the company that connects your house to the wider internet."], ["Last mile", "The hard part", "The final cable or signal to your house. It must be built individually to every building, which is why rural areas so often get slower service."], ["Your home", "The device", "The device that receives the page."]], seen = {};
  P.$("#path").innerHTML = S.map(function (s, i) { return '<button class="stop" data-i="' + i + '">' + (i + 1) + '. ' + s[0] + '<small>' + s[1] + '</small></button>'; }).join("");
  P.$("#path").addEventListener("click", function (e) { var b = e.target.closest(".stop"); if (!b) return; var i = +b.getAttribute("data-i"); b.classList.add("on"); seen[i] = 1; P.$("#pinfo").innerHTML = '<small>' + P.esc(S[i][0]) + '</small>' + P.esc(S[i][2]); if (Object.keys(seen).length === 5) { P.$("#pinfo").innerHTML += '<br><b>Route complete.</b> Servers, backbone, regional network and ISP, last mile, home.'; T.mark("path"); } });
  var C = ["Fiber", "Cable", "DSL", "Satellite"];
  P.rounds(P.$("#last"), [
    { who: "House 1", prompt: "A city apartment that wants the fastest, most reliable service.", options: C, answer: 0, why: "Fiber: pulses of light through glass. Fastest and most reliable, but expensive to install everywhere." },
    { who: "House 2", prompt: "A suburban house that shares a line with cable TV.", options: C, answer: 1, why: "Cable shares the same coaxial line as cable TV, so it can slow when many neighbors use it at once." },
    { who: "House 3", prompt: "An older house that only has a phone line.", options: C, answer: 2, why: "DSL uses existing telephone lines. Slower, but it reaches almost anywhere a phone line exists." },
    { who: "House 4", prompt: "A remote cabin far from any cable.", options: C, answer: 3, why: "Satellite is available almost anywhere, but has higher latency because the signal travels to space and back." },
    { who: "Think", prompt: "Why is the last mile the hardest and most expensive part?", options: ["It must be built individually to every building", "It is the longest part of the path", "It crosses the ocean", "It is the only part that uses light"], answer: 0, why: "The backbone and regional network are shared. The last mile is built one house at a time." },
    { who: "Think", prompt: "The cabin owner finds that satellite feels laggy. What is the word for the delay between a request and a response?", options: ["Latency", "Bandwidth", "Backbone", "Lease"], answer: 0, why: "Latency. Satellite has high latency because of the distance to orbit." }
  ], { onDone: function () { T.mark("last"); } });
  var touched = {};
  function rush() { var n = +P.$("#nb").value; P.$("#nbl").textContent = n + " neighbor" + (n === 1 ? "" : "s") + " streaming";
    var rows = [["Fiber", 95, "constant"], ["Cable", Math.max(30, 90 - n * 6), "shared line"], ["DSL", 40, "constant"], ["Satellite", 55, "high latency"]];
    P.$("#bars").innerHTML = rows.map(function (r) { return '<div class="rb"><span class="nm">' + r[0] + '</span><div class="bar ' + (r[0] === "Cable" && n > 5 ? "bad" : "ok") + '"><i style="width:' + r[1] + '%"></i></div><span class="v">' + r[2] + '</span></div>'; }).join("");
    P.$("#rfb").textContent = n >= 6 ? "Cable shares one line with the neighbors, so it slows when many are online. Fiber does not." : "Slide toward 10 neighbors.";
    touched[n >= 6 ? "hi" : "lo"] = 1; if (touched.hi && touched.lo) T.mark("rush"); }
  P.$("#nb").oninput = rush; rush();
"""),
dict(dir="unit-13", file="play-modem-or-router.html", title="Which Box Broke?", lesson="10.2",
  deck="Break the modem. Break the router. Watch what stops working, then diagnose six service calls the same way a Netgear support rep would.",
  notes=[("modem-router-notes.html", "Notes: Modems and Routers")],
  css=""".net{display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;margin:14px 0}.nd{border:2px solid var(--rule);background:var(--card);border-radius:12px;padding:14px 16px;text-align:center;font:700 15px Manrope;min-width:120px}.nd small{display:block;color:var(--soft);font-weight:600;font-size:12px}.nd.bad{border-color:var(--bad);background:rgba(248,113,113,.12)}.nd.good{border-color:var(--ok)}.ar{font-size:22px;color:var(--soft)}.ar.cut{color:var(--bad)}
.st2{display:grid;grid-template-columns:1fr 1fr;gap:10px}.chip{border-radius:10px;padding:12px;font:700 15px Manrope;border:2px solid var(--rule);background:var(--card)}.chip.y{border-color:var(--ok);color:var(--ok)}.chip.n{border-color:var(--bad);color:var(--bad)}
.tg{display:flex;gap:10px;flex-wrap:wrap;margin:12px 0}.tg label{background:var(--card);border:1px solid var(--rule);border-radius:9px;padding:10px 14px;cursor:pointer;display:flex;gap:8px;align-items:center}.tg input{width:18px;height:18px;accent-color:#F87171}@media(max-width:560px){.st2{grid-template-columns:1fr}}""",
  panes=[("sim", "1. Break things", """<div class="say"><small>The experiment</small>Break one box at a time, then both. Write down what still works.</div><div class="net" id="net"></div><div class="tg"><label><input type="checkbox" id="bm"> Break the modem</label><label><input type="checkbox" id="br"> Break the router</label></div><div class="st2"><div class="chip" id="c1"></div><div class="chip" id="c2"></div></div><div class="fb" id="sfb"></div>"""),
         ("calls", "2. Service calls", '<div id="calls"></div>')],
  js="""
  var seen = {};
  function sim() {
    var m = P.$("#bm").checked, r = P.$("#br").checked, talk = !r, net = !m && !r;
    P.$("#net").innerHTML = '<div class="nd good">ISP<small>the outside world</small></div><span class="ar ' + (m ? "cut" : "") + '">&#10132;</span><div class="nd ' + (m ? "bad" : "good") + '">Modem<small>talks to the ISP</small></div><span class="ar ' + (r ? "cut" : "") + '">&#10132;</span><div class="nd ' + (r ? "bad" : "good") + '">Router<small>talks to your devices</small></div><span class="ar ' + (r ? "cut" : "") + '">&#10132;</span><div class="nd">Your devices<small>phone, laptop, TV</small></div>';
    var c1 = P.$("#c1"), c2 = P.$("#c2"); c1.className = "chip " + (talk ? "y" : "n"); c1.textContent = talk ? "Devices can reach each other: YES" : "Devices can reach each other: NO";
    c2.className = "chip " + (net ? "y" : "n"); c2.textContent = net ? "Devices can reach the internet: YES" : "Devices can reach the internet: NO";
    var fb = P.$("#sfb"); fb.className = "fb";
    fb.textContent = !m && !r ? "Everything works." : m && !r ? "Modem broken: the home network still works, but nothing is translating the ISP's signal, so the internet is gone." : !m && r ? "Router broken: nothing creates the network or directs traffic, so devices cannot even reach each other." : "Both broken: nothing works.";
    seen[(m ? "m" : "") + (r ? "r" : "")] = 1; if (seen.m && seen.r) T.mark("sim"); }
  P.$("#bm").onchange = sim; P.$("#br").onchange = sim; sim();
  var B = ["The modem", "The router", "Nothing is broken"];
  P.rounds(P.$("#calls"), [
    { who: "Service call", prompt: "\\"The internet is gone, but my laptop can still talk to my printer over the home network.\\"", options: B, answer: 0, why: "The home network works, so the router is fine. Nothing is translating the ISP's signal: the modem." },
    { who: "Service call", prompt: "\\"My phone, my laptop and my TV cannot reach each other or the internet over Wi-Fi.\\"", options: B, answer: 1, why: "Nothing is creating the network or directing traffic: the router." },
    { who: "Service call", prompt: "\\"Everything works, but my cousin says the box is 'broken' because it blinks.\\"", options: B, answer: 2, why: "If devices reach each other and the internet, nothing is broken." },
    { who: "Service call", prompt: "Which sentence is the rule?", options: ["Modem talks to the ISP; router talks to your devices", "Router talks to the ISP; modem talks to your devices", "Both only talk to your devices", "Both only talk to the ISP"], answer: 0, why: "If your modem fails the internet is gone. If your router fails your devices cannot even reach each other." },
    { who: "Service call", prompt: "\\"I only have one box from my ISP. Which job is it doing?\\"", options: ["Both: it is a gateway", "Only the modem job", "Only the router job", "Neither"], answer: 0, why: "Most ISPs rent or sell a single gateway that combines both jobs." },
    { who: "Service call", prompt: "Why might someone buy a separate modem and router?", options: ["Better Wi-Fi coverage, or to avoid the monthly rental fee", "A gateway cannot create Wi-Fi", "Only a router can translate the ISP's signal", "Separate boxes are required for fiber"], answer: 0, why: "Better coverage or skipping the rental are the two reasons from the notes." }
  ], { onDone: function () { T.mark("calls"); } });
"""),
dict(dir="unit-13", file="play-nat-translator.html", title="The NAT Translator", lesson="10.3",
  deck="Three devices, one public address. Send a request through the router, watch it swap addresses and write in its translation table, then sort addresses into public and private.",
  notes=[("ip-nat-notes.html", "Notes: Public vs. Private IP + NAT")],
  css=""".dv{display:flex;gap:10px;flex-wrap:wrap;margin:10px 0}.dv button{font:700 14px Manrope;background:var(--card);color:var(--ink);border:1px solid #2c3646;border-radius:10px;padding:10px 14px;cursor:pointer}.dv button.on{border-color:var(--acc)}
.logs{list-style:none;padding:0;margin:12px 0;display:grid;gap:8px}.logs li{background:var(--card);border:1px solid var(--rule);border-left:4px solid var(--rule);border-radius:9px;padding:9px 12px;font-size:15px}.logs li.now{border-left-color:var(--acc)}""",
  panes=[("nat", "1. Send a request", """<div class="say"><small>The house</small>Public IP (the whole house): <b class="mono">203.0.113.9</b>. Pick a device, then step through its request.</div><div class="dv" id="dv"></div><ul class="logs" id="logs"></ul><div class="opts"><button class="btn" id="nx" disabled>Next step</button></div><p class="mono2">Translation table</p><table class="t" id="tt"><tr><th>Private device</th><th>Asked for</th></tr></table><div class="fb" id="nfb"></div>"""),
         ("sort", "2. Public or private?", '<div id="sort"></div>')],
  js="""
  var DV = [["Laptop", "192.168.1.5", "videos.example"], ["Phone", "192.168.1.8", "music.example"], ["TV", "192.168.1.12", "movies.example"]], sel = null, step = 0, served = {};
  P.$("#dv").innerHTML = DV.map(function (d, i) { return '<button data-i="' + i + '">' + d[0] + ' <span class="mono2">' + d[1] + '</span></button>'; }).join("");
  function draw() {
    var d = DV[sel], L = [
      d[0] + " (" + d[1] + ") sends a request to " + d[2] + ". The router swaps the private address for its own public one: <b>203.0.113.9</b>.",
      "The router writes in its translation table: this request came from my " + d[0] + ".",
      "The reply arrives addressed to <b>203.0.113.9</b>, the only address the internet ever saw.",
      "The router checks its table and forwards the reply to the " + d[0] + " (" + d[1] + "), not to the other devices."];
    P.$("#logs").innerHTML = L.slice(0, step).map(function (t, i) { return '<li class="' + (i === step - 1 ? "now" : "") + '">' + (i + 1) + '. ' + t + '</li>'; }).join("");
    if (step >= 2) { var row = d[0] + " (" + d[1] + ")"; if (P.$("#tt").innerHTML.indexOf(row) < 0) P.$("#tt").insertAdjacentHTML("beforeend", '<tr><td>' + row + '</td><td>' + d[2] + '</td></tr>'); }
    P.$("#nx").disabled = step >= 4; if (step >= 4) { served[sel] = 1; P.$("#nfb").className = "fb ok"; P.$("#nfb").textContent = "Delivered to the right device. Try another one."; if (Object.keys(served).length >= 3) T.mark("nat"); } }
  P.$("#dv").addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; sel = +b.getAttribute("data-i"); step = 1; P.$$("#dv button").forEach(function (x) { x.classList.remove("on"); }); b.classList.add("on"); P.$("#nfb").textContent = ""; draw(); });
  P.$("#nx").onclick = function () { if (sel === null) return; step++; draw(); };
  P.$("#logs").innerHTML = '<li>Pick a device above to start.</li>';
  var PP = ["Public IP", "Private IP"];
  P.rounds(P.$("#sort"), [
    { who: "Which kind?", prompt: "<span class=\\"mono\\">192.168.1.5</span>", options: PP, answer: 1, why: "Private addresses come from reserved ranges such as 192.168.x.x." },
    { who: "Which kind?", prompt: "<span class=\\"mono\\">10.0.0.7</span>", options: PP, answer: 1, why: "10.x.x.x is another reserved private range." },
    { who: "Which kind?", prompt: "<span class=\\"mono\\">203.0.113.9</span> (the stand-in for the one address your ISP gives the router)", options: PP, answer: 0, why: "The one address your ISP assigns to your router, visible to the entire internet." },
    { who: "Which kind?", prompt: "The address your router gives each device inside your house.", options: PP, answer: 1, why: "Visible only on your own network." },
    { who: "Think", prompt: "Can your house and your neighbor's house both use 192.168.1.5 for a device?", options: ["Yes: the outside internet never sees either one", "No: every address on Earth must be unique", "Only if the ISP is the same", "Only on weekends"], answer: 0, why: "Private addresses can repeat in every house because the internet only ever sees each house's one public IP." },
    { who: "Think", prompt: "What does NAT stand for?", options: ["Network Address Translation", "Network Access Terminal", "New Address Table", "Nearby Access Tool"], answer: 0, why: "NAT lets many private IPs share one public IP." }
  ], { onDone: function () { T.mark("sort"); } });
"""),
dict(dir="unit-13", file="play-dns-lookup.html", title="The DNS Lookup Lab", lesson="10.4",
  deck="Look up a name, then look it up again and feel the cache save the trip. Then take DNS down and see why the whole internet feels broken while every server is fine.",
  notes=[("dns-notes.html", "Notes: DNS")],
  css=""".sel{display:flex;gap:10px;flex-wrap:wrap;margin:10px 0}.sel button{font:700 14px "JetBrains Mono",monospace;background:var(--card);color:var(--ink);border:1px solid #2c3646;border-radius:10px;padding:10px 14px;cursor:pointer}.sel button.on{border-color:var(--acc)}
.hops{display:grid;gap:8px;margin:12px 0}.hop{display:flex;gap:10px;align-items:center;background:var(--card);border:2px solid var(--rule);border-radius:10px;padding:10px 12px}.hop.hit{border-color:var(--ok)}.hop.miss{border-color:var(--bad)}.hop .t{margin-left:auto;font:700 13px "JetBrains Mono",monospace;color:var(--soft)}
.toggle{display:flex;gap:10px;align-items:center;margin:12px 0}""",
  panes=[("look", "1. Look it up", """<div class="say"><small>The mission</small>Look up a site. Then look up the same site again. Then clear the cache and try once more.</div><div class="sel" id="sites"></div><div class="opts"><button class="btn" id="go">Look it up</button><button class="btn alt" id="clr">Clear my cache</button></div><div class="hops" id="hops"></div><div class="fb" id="lfb"></div>"""),
         ("out", "2. DNS is down", """<div class="say"><small>Incident</small>Every web server is running perfectly. Flip DNS off and try to reach a site by name, then by number.</div><div class="toggle"><label><input type="checkbox" id="dns" checked style="width:18px;height:18px;accent-color:#38BDF8"> DNS is working</label></div><div class="opts"><button class="btn" id="byname">Visit videos.example</button><button class="btn alt" id="byip">Visit 198.51.100.7</button></div><div class="fb" id="ofb"></div>"""),
         ("q", "3. Check yourself", '<div id="q"></div>')],
  js="""
  var SITES = [["videos.example", "198.51.100.7"], ["music.example", "198.51.100.20"], ["news.example", "198.51.100.33"]], pick = 0, cache = {}, did = {};
  P.$("#sites").innerHTML = SITES.map(function (s, i) { return '<button data-i="' + i + '" class="' + (i ? "" : "on") + '">' + s[0] + '</button>'; }).join("");
  P.$("#sites").addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; pick = +b.getAttribute("data-i"); P.$$("#sites button").forEach(function (x) { x.classList.remove("on"); }); b.classList.add("on"); });
  P.$("#go").onclick = function () {
    var s = SITES[pick], hit = cache[s[0]], rows;
    if (hit) rows = [["Your device's cache", "hit", "instant"]]; else rows = [["Your device's cache", "miss", "checked"], ["Your router's cache", "miss", "checked"], ["Your ISP's cache", "miss", "checked"], ["The DNS servers", "hit", "long trip"]];
    P.$("#hops").innerHTML = rows.map(function (r) { return '<div class="hop ' + (r[1] === "hit" ? "hit" : "miss") + '"><b>' + r[0] + '</b>' + (r[1] === "hit" ? ' found the answer: ' + s[1] : ' does not know it') + '<span class="t">' + r[2] + '</span></div>'; }).join("");
    var f = P.$("#lfb"); f.className = "fb ok"; f.textContent = hit ? "Cached! The lookup was skipped, so the second visit is faster." : "First visit: the question went all the way to DNS and back. Now it is remembered (cached).";
    did[hit ? "cached" : "first"] = 1; cache[s[0]] = 1; if (did.cached && did.first && did.cleared) T.mark("look"); };
  P.$("#clr").onclick = function () { cache = {}; did.cleared = 1; P.$("#hops").innerHTML = ""; P.$("#lfb").className = "fb"; P.$("#lfb").textContent = "Cache cleared. The next lookup takes the long trip again."; if (did.cached && did.first && did.cleared) T.mark("look"); };
  var visited = false, od = {};
  function out(msg, c) { var f = P.$("#ofb"); f.className = "fb " + c; f.textContent = msg; if (od.name && od.ip) T.mark("out"); }
  P.$("#byname").onclick = function () { var up = P.$("#dns").checked; if (up) out("Works: DNS looked up the name and returned 198.51.100.7.", "ok"); else if (visited) { out("It still loads, because your device cached the answer earlier. That is why some people notice an outage later.", "ok"); } else { out("Failed: nothing can look up the address behind the name, so the site seems down. The servers are fine.", "no"); od.name = 1; } if (up) visited = true; };
  P.$("#byip").onclick = function () { out("Works: you skipped DNS by using the number. The servers were never the problem.", "ok"); od.ip = 1; };
  P.rounds(P.$("#q"), [
    { who: "Question", prompt: "What does DNS do?", options: ["Translates a domain name into an IP address", "Stores copies of every website", "Gives your router its public IP", "Scrambles your data"], answer: 0, why: "Computers only understand numbers. DNS is the phonebook." },
    { who: "Question", prompt: "Why is the second visit usually faster?", options: ["The lookup was cached", "The site got smaller", "DNS deleted the address", "The router upgraded itself"], answer: 0, why: "Your device, router and ISP keep a short-term memory of recent lookups: caching." },
    { who: "Question", prompt: "If DNS goes down but all the servers are fine, what do users see?", options: ["The internet feels broken because nothing can look up names", "Every website is deleted", "Only pictures stop loading", "Wi-Fi turns off"], answer: 0, why: "Nobody can reach anything by typing a normal web address." },
    { who: "Question", prompt: "Which is the domain name and which is the IP address in google.com and 142.250.80.46?", options: ["google.com is the name; 142.250.80.46 is the IP address", "142.250.80.46 is the name; google.com is the IP address", "Both are domain names", "Both are IP addresses"], answer: 0, why: "You type the name. DNS finds the number." }
  ], { onDone: function () { T.mark("q"); } });
"""),
dict(dir="unit-13", file="play-dhcp-pool.html", title="The DHCP Pool", lesson="10.5",
  deck="A hotel router has only six addresses to give out. Connect devices, let time pass, and watch leases expire so addresses return to the pool.",
  notes=[("dhcp-notes.html", "Notes: DHCP")],
  css=""".pool{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:12px 0}.ad{border:2px dashed #2c3646;border-radius:12px;padding:10px;text-align:center;min-height:78px;background:var(--card)}.ad.used{border:2px solid var(--acc)}.ad .ip{font:700 13px "JetBrains Mono",monospace;color:var(--soft)}.ad b{display:block}.dvb{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}.dvb button{font:700 14px Manrope;background:var(--card);color:var(--ink);border:1px solid #2c3646;border-radius:9px;padding:8px 12px;cursor:pointer}.dvb button:disabled{opacity:.35;cursor:default}
@media(max-width:560px){.pool{grid-template-columns:repeat(2,1fr)}}""",
  panes=[("pool", "1. The pool", """<div class="say"><small>The mission</small>Get all 8 devices online, one after another. The pool only has 6 addresses, and each lease lasts 3 hours. Use <b>Pass an hour</b> to let leases expire.</div><div class="hud"><span class="pill">Hour <b id="hr">0</b></span><span class="pill">Connected before <b id="srv">0</b> / 8</span></div><div class="dvb" id="dvb"></div><div class="opts"><button class="btn" id="hour">Pass an hour</button><button class="btn alt" id="rst">Start over</button></div><div class="pool" id="pool"></div><div class="fb" id="dfb"></div>"""),
         ("q", "2. Check yourself", '<div id="q"></div>')],
  js="""
  var NAMES = ["Phone", "Laptop", "TV", "Tablet", "Watch", "Speaker", "Console", "Second phone"], LEASE = 3, slots, hour, served, waiting;
  function reset() { slots = [1, 2, 3, 4, 5, 6].map(function (i) { return { ip: "192.168.1." + (9 + i), who: null, left: 0 }; }); hour = 0; served = {}; waiting = NAMES.slice(); draw("Press a device to connect it.", ""); }
  function draw(msg, cls) {
    P.$("#hr").textContent = hour; P.$("#srv").textContent = Object.keys(served).length;
    P.$("#pool").innerHTML = slots.map(function (s) { return '<div class="ad ' + (s.who ? "used" : "") + '"><span class="ip">' + s.ip + '</span>' + (s.who ? '<b>' + s.who + '</b><small>lease: ' + s.left + 'h left</small>' : '<small>free in the pool</small>') + '</div>'; }).join("");
    P.$("#dvb").innerHTML = NAMES.map(function (n) { var on = slots.some(function (s) { return s.who === n; }); return '<button data-n="' + n + '" ' + (on || served[n] ? "disabled" : "") + '>' + n + (served[n] ? " &#10003;" : "") + '</button>'; }).join("");
    var f = P.$("#dfb"); f.className = "fb " + (cls || ""); f.textContent = msg;
    if (Object.keys(served).length === 8) T.mark("pool"); }
  P.$("#dvb").addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b || b.disabled) return; var n = b.getAttribute("data-n"), free = slots.filter(function (s) { return !s.who; })[0];
    if (!free) { draw("No address available for " + n + ". The pool is full. Pass an hour so a lease can expire.", "no"); return; }
    free.who = n; free.left = LEASE; served[n] = 1; draw(n + " joined and the router leased it " + free.ip + " for " + LEASE + " hours.", "ok"); });
  P.$("#hour").onclick = function () { hour++; var freed = []; slots.forEach(function (s) { if (s.who) { s.left--; if (s.left <= 0) { freed.push(s.who); s.who = null; } } }); draw(freed.length ? "Lease expired for " + freed.join(", ") + ". Those addresses returned to the pool for the next device." : "An hour passed.", freed.length ? "ok" : ""); };
  P.$("#rst").onclick = reset; reset();
  P.rounds(P.$("#q"), [
    { who: "Question", prompt: "What does DHCP do?", options: ["Automatically assigns private IP addresses to devices joining a network", "Translates names into IP addresses", "Swaps private addresses for the public one", "Measures your bandwidth"], answer: 0, why: "Nobody types a private address by hand." },
    { who: "Question", prompt: "What is a lease?", options: ["The temporary time a device may use an address before it must renew or give it up", "A permanent address that never changes", "A fee paid to the ISP", "A type of router"], answer: 0, why: "Like a hotel room: yours for the length of the stay." },
    { who: "Question", prompt: "What happens to an address when a lease expires?", options: ["It returns to the pool for the next device", "It is deleted forever", "It stays reserved for the same device forever", "It becomes the public IP"], answer: 0, why: "That is how a coffee shop serves hundreds of laptops without running out." },
    { who: "Question", prompt: "Your phone reconnects after a day and has a different address than before. Is something wrong?", options: ["No, that is completely normal", "Yes, the router is broken", "Yes, the phone was hacked", "Only on Mondays"], answer: 0, why: "Addresses are leased, so they can change." }
  ], { onDone: function () { T.mark("q"); } });
"""),
dict(dir="unit-13", file="play-bandwidth-highway.html", title="The Bandwidth Highway", lesson="10.6",
  deck="Your plan is a whole highway, and every device shares it. Turn devices on and off, change the plan, and find out why a video call freezes when someone starts a huge download.",
  notes=[("bandwidth-notes.html", "Notes: Bandwidth")],
  css=""".plans{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}.plans button{font:800 14px Manrope;background:var(--card);color:var(--ink);border:1px solid #2c3646;border-radius:9px;padding:9px 14px;cursor:pointer}.plans button.on{background:var(--acc);color:#082F49;border-color:var(--acc)}
.dl{display:grid;gap:8px;margin:12px 0}.dr{display:grid;grid-template-columns:34px 170px 1fr 120px;gap:10px;align-items:center;background:var(--card);border:1px solid var(--rule);border-radius:10px;padding:8px 10px}.dr input{width:18px;height:18px;accent-color:#38BDF8}.dr .v{font:700 12.5px "JetBrains Mono",monospace;text-align:right}.dr.fr{border-color:var(--bad)}
.goal{list-style:none;padding:0;margin:14px 0 0;display:grid;gap:6px}.goal li{background:var(--card);border:1px solid var(--rule);border-radius:8px;padding:8px 12px;font-size:15px}.goal li.did{border-color:var(--ok);color:var(--ok)}
@media(max-width:640px){.dr{grid-template-columns:30px 1fr;}.dr .bar,.dr .v{grid-column:1 / -1}}""",
  panes=[("hw", "1. Shared road", """<div class="say"><small>The household</small>Pick a plan, then turn devices on. Each device asks for the speed it needs. If the whole house asks for more than the plan, everyone gets a smaller slice.</div><div class="plans" id="plans"></div><div class="mono2" id="tot"></div><div class="dl" id="dl"></div><div class="fb" id="hfb"></div><ul class="goal" id="goals"><li data-g="freeze">1. On the 500 Mbps plan, make the video call freeze.</li><li data-g="fix">2. Fix it without hanging up: raise the plan or turn something off.</li><li data-g="quiet">3. Turn on only the video call and one more device. Does it freeze?</li></ul>"""),
         ("q", "2. Do the math", '<div id="q"></div>')],
  js="""
  var DEV = [["Video call (Zoom)", 5], ["4K stream, TV", 25], ["4K stream, bedroom", 25], ["Online game", 15], ["Phone scrolling", 5], ["Huge download", 450]], PLANS = [100, 300, 500, 1000], plan = 500, on = [1, 0, 0, 0, 0, 0], did = {};
  function mk(g) { did[g] = true; P.$('#goals li[data-g="' + g + '"]').classList.add("did"); if (did.freeze && did.fix && did.quiet) T.mark("hw"); }
  P.$("#plans").innerHTML = PLANS.map(function (p) { return '<button data-p="' + p + '">' + p + ' Mbps</button>'; }).join("");
  P.$("#dl").innerHTML = DEV.map(function (d, i) { return '<div class="dr" id="r' + i + '"><input type="checkbox" data-i="' + i + '"' + (on[i] ? " checked" : "") + '><b>' + d[0] + '</b><div class="bar"><i style="width:0"></i></div><span class="v"></span></div>'; }).join("");
  var froze = false;
  function sim() {
    P.$$("#plans button").forEach(function (b) { b.classList.toggle("on", +b.getAttribute("data-p") === plan); });
    var demand = DEV.reduce(function (s, d, i) { return s + (on[i] ? d[1] : 0); }, 0), scale = demand > plan ? plan / demand : 1, callFroze = false;
    DEV.forEach(function (d, i) { var row = P.$("#r" + i), got = on[i] ? d[1] * scale : 0, bad = on[i] && got < d[1] - 0.001; if (i === 0 && bad) callFroze = true;
      row.className = "dr " + (bad ? "fr" : ""); P.$(".bar", row).className = "bar " + (on[i] ? (bad ? "bad" : "ok") : ""); P.$(".bar i", row).style.width = (on[i] ? Math.min(100, got / d[1] * 100) : 0) + "%"; P.$(".v", row).textContent = on[i] ? got.toFixed(1) + " of " + d[1] + " Mbps" : "off"; });
    P.$("#tot").textContent = "The house asks for " + demand + " Mbps. The plan is " + plan + " Mbps.";
    var f = P.$("#hfb"); f.className = "fb " + (demand > plan ? "no" : "ok"); f.textContent = demand > plan ? "The road is full: everyone gets less than they asked for. The call is" + (callFroze ? " <b>freezing</b>." : " struggling.") : "Everyone gets what they need.";
    f.innerHTML = f.textContent; if (callFroze && plan === 500) { did.freeze = true; froze = true; mk("freeze"); } if (froze && !callFroze && on[0]) mk("fix");
    var others = on.reduce(function (s, v, i) { return s + (i && v ? 1 : 0); }, 0); if (on[0] && others === 1 && !callFroze) mk("quiet"); }
  P.$("#plans").addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; plan = +b.getAttribute("data-p"); sim(); });
  P.$("#dl").addEventListener("change", function (e) { var c = e.target; if (c.type !== "checkbox") return; on[+c.getAttribute("data-i")] = c.checked ? 1 : 0; sim(); });
  sim();
  P.rounds(P.$("#q"), [
    { who: "Math", prompt: "How many Mbps equal 1 Gbps?", options: ["1,000", "100", "10", "8"], answer: 0, why: "1 Gbps is 1,000 Mbps." },
    { who: "Math", prompt: "How many megabits equal 1 megabyte?", options: ["8", "1,000", "10", "100"], answer: 0, why: "8 megabits equal 1 megabyte." },
    { who: "Think", prompt: "What is bandwidth?", options: ["The total capacity of your connection, the size of the whole highway", "The speed one device gets right now", "The delay between request and response", "The number of devices at home"], answer: 0, why: "It is what the ISP plan sells." },
    { who: "Think", prompt: "\\"Up to 500 Mbps\\" was never a promise that...", options: ["One device would get all 500", "The plan costs less than others", "The connection never goes down", "The router uses Wi-Fi 6"], answer: 0, why: "That number describes the whole household's shared road." },
    { who: "Math", prompt: "A 500 Mbps plan is shared equally by five devices that are all active. About how much does each get?", options: ["100 Mbps", "500 Mbps", "50 Mbps", "250 Mbps"], answer: 0, why: "500 divided by 5 is 100, before any congestion." }
  ], { onDone: function () { T.mark("q"); } });
""")
]
