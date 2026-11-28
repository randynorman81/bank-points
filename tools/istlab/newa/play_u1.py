PAGES = [
dict(dir="unit-1", file="play-profile-jordan.html", title="Profile Jordan: Five Posts, Zero Hacking", lesson="1.2",
  deck="Jordan has never been hacked. Open Jordan's five public posts one at a time and watch a stranger's dossier fill up, then decide how to close each leak.",
  notes=[("1-2-osint-guide.html", "Notes: OSINT")],
  css=""".posts{display:grid;gap:10px;margin:12px 0}.post{text-align:left;background:var(--card);border:2px solid var(--rule);border-radius:12px;padding:12px 14px;color:var(--ink);cursor:pointer;font:600 15px Manrope}.post.on{border-color:var(--warn)}.post .learn{display:none;margin-top:8px;color:var(--warn);font-weight:700}.post.on .learn{display:block}
.dos{background:var(--card);border:1px dashed #3a4658;border-radius:12px;padding:12px 16px;margin-top:12px}.dos li{margin:4px 0}""",
  panes=[("dos", "1. Build the dossier", '<div class="say"><small>The mission</small>Open each of Jordan&#39;s five posts. Every post costs a stranger about four minutes of looking.</div><div class="hud"><span class="pill">Minutes spent <b id="mins">0</b></span><span class="pill">Posts opened <b id="pn">0</b> / 5</span></div><div class="posts" id="posts"></div><div class="dos"><b>The dossier</b><ul id="dossier"><li class="note">Nothing yet.</li></ul></div><div class="fb" id="dfb"></div>'),
         ("fix", "2. Close the leaks", '<div id="fix"></div>')],
  js="""
  var PO = [["\\"Friday night lights with my @SocialCircleHS Redskins!\\"", "Jordan's school, which day they have games, and a face-tagged photo of their friend group."], ["A dog photo with a street sign visible: \\"Walking Buddy on a beautiful morning\\"", "The dog's name (often used in passwords), the neighborhood, and, if the original file is shared, the exact GPS coordinates hidden in its EXIF data."], ["A \\"happy birthday Mom!\\" post", "Mom's name, her face, and her birthday: one of the most common bank security questions."], ["A car selfie", "The make, model, color and partial plate of the family car. With the street sign, it can be located."], ["\\"UGH I have a Java test 3rd period Tuesday\\" (shared in a story)", "Jordan's daily routine, what time they are where, and what classes they take."]], seen = {};
  P.$("#posts").innerHTML = PO.map(function (p, i) { return '<button class="post" data-i="' + i + '">' + (i + 1) + '. ' + P.esc(p[0]) + '<span class="learn">A stranger learns: ' + P.esc(p[1]) + '</span></button>'; }).join("");
  P.$("#posts").addEventListener("click", function (e) { var b = e.target.closest(".post"); if (!b) return; var i = +b.getAttribute("data-i"); b.classList.add("on");
    if (!seen[i]) { seen[i] = 1; var d = P.$("#dossier"); if (Object.keys(seen).length === 1) d.innerHTML = ""; d.insertAdjacentHTML("beforeend", "<li>" + P.esc(PO[i][1]) + "</li>"); }
    var n = Object.keys(seen).length; P.$("#pn").textContent = n; P.$("#mins").textContent = n * 4;
    if (n === 5) { P.$("#dfb").className = "fb no"; P.$("#dfb").textContent = "About twenty minutes, zero hacking. A stranger now knows Jordan's name, school, neighborhood, family, schedule, car and common password material. None of it was stolen. All of it was given away."; T.mark("dos"); } });
  var F = ["Keep the school, schedule and friend tags off public posts", "Strip location data and do not share the original photo file", "Keep birthdays and full names off public posts, and never use them as security answers", "Hide the plate and street sign before posting", "Share schedules only with close friends, never publicly"];
  P.rounds(P.$("#fix"), PO.map(function (p, i) { var opts = [F[i]]; F.forEach(function (f, k) { if (k !== i && opts.length < 4) opts.push(f); }); return { who: "Post " + (i + 1), prompt: "Which change closes the leak in <b>" + P.esc(p[0]) + "</b>?", options: opts, answer: 0, why: "Five posts that each look harmless add up to a complete profile." }; })
    .concat([{ who: "Goal", prompt: "What is the goal of OSINT hygiene?", options: ["Making sure what is out there is what you chose", "Deleting every account", "Hiding from the internet completely", "Making every post public"], answer: 0, why: "The goal is control, not disappearing." }]), { onDone: function () { T.mark("fix"); } });
"""),
dict(dir="unit-1", file="play-evidence-board.html", title="The Evidence Board", lesson="1.4",
  deck="Your phone records three kinds of things. Sort the data into location, habits and hidden data, match each famous case to the data that mattered, and put one case in order.",
  notes=[("caught-by-their-data.html", "Notes: Caught by Their Data")],
  panes=[("sort", "1. Three buckets", '<div id="sort"></div>'), ("cases", "2. Match the case", '<div id="cases"></div>'), ("time", "3. One case in order", '<div class="say"><small>The floppy disk</small>Put the BTK investigation in order. The clue was hidden data in a file.</div><div id="tl"></div>')],
  js="""
  var B = ["Location", "Habits", "Hidden data"];
  P.rounds(P.$("#sort"), [
    { who: "Which bucket?", prompt: "The cell towers your phone connected to last night.", options: B, answer: 0, why: "Where the phone was." },
    { who: "Which bucket?", prompt: "Which apps you open, and at what times.", options: B, answer: 1, why: "What you do, and when." },
    { who: "Which bucket?", prompt: "The name of the person who last saved a document, stored inside the file.", options: B, answer: 2, why: "That is metadata: data about the data." },
    { who: "Which bucket?", prompt: "A gap in the phone's log from 3 a.m. to 5 a.m.", options: B, answer: 0, why: "\\"An absence is also data.\\" A phone that stops connecting leaves a gap." },
    { who: "Which bucket?", prompt: "Tiny printer dots that encode the printer's serial number and the date and time.", options: B, answer: 2, why: "Hidden data, as in the Reality Winner case." },
    { who: "Which bucket?", prompt: "Which songs and videos you play late at night.", options: B, answer: 1, why: "Habits." },
    { who: "Which bucket?", prompt: "GPS coordinates stored inside a photo file.", options: B, answer: 2, why: "Hidden data inside the file." },
    { who: "Which bucket?", prompt: "Where your phone sits every weekday at noon.", options: B, answer: 0, why: "Location." }
  ], { onDone: function () { T.mark("sort"); } });
  var D = ["Hidden file properties on a floppy disk", "Cell-tower records: a gap and a pattern", "A cousin's DNA on a genealogy site", "Data that cleared an innocent person"];
  P.rounds(P.$("#cases"), [
    { who: "Which case?", prompt: "BTK (Dennis Rader): what mattered most?", options: D, answer: 0, why: "A church name sat in the file's hidden properties." },
    { who: "Which case?", prompt: "Bryan Kohberger: what mattered most?", options: D, answer: 1, why: "His phone stopped connecting for two hours, and it fit with the car, the DNA and earlier visits." },
    { who: "Which case?", prompt: "Golden State Killer: what mattered most?", options: D, answer: 2, why: "A relative's choice to use a genealogy site pointed to him." },
    { who: "Which case?", prompt: "Rodney Bradford: what mattered most?", options: D, answer: 3, why: "Digital trails can protect the innocent too." },
    { who: "Think", prompt: "What did the phone data do on its own in the Kohberger case?", options: ["It fit together with the car, the DNA and earlier visits", "It proved everything by itself", "It was thrown out of the case", "It showed nothing at all"], answer: 0, why: "Data is strongest when it fits with other evidence." }
  ], { onDone: function () { T.mark("cases"); } });
  P.order(P.$("#tl"), ["He asks whether a floppy disk can be traced", "The purple floppy disk arrives", "Investigators read the file's hidden properties", "A church website shows the council president is Dennis Rader"], { win: "Hidden file properties pointed to a church, and the church pointed to him.", onDone: function () { T.mark("time"); } });
"""),
dict(dir="unit-1", file="play-crack-lab.html", title="The Crack Lab", lesson="1.5",
  deck="Type a made-up password and see how an attacker would treat it. Then match each attack to the defense that stops it.",
  notes=[("1-5-notes.html", "Notes: How Strong Is Your Password?")],
  css=""".pw{width:100%;font:600 20px "JetBrains Mono",monospace;background:var(--bg);color:var(--ink);border:2px solid #2c3646;border-radius:10px;padding:14px;margin:8px 0}.try{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}.try button{font:700 13px "JetBrains Mono",monospace;background:var(--card);color:var(--ink);border:1px solid #2c3646;border-radius:8px;padding:6px 10px;cursor:pointer}""",
  panes=[("lab", "1. Crack lab", '<div class="say"><small>Use made-up passwords only</small>Never type a real password into any page. Try the examples or invent your own.</div><input class="pw" id="pw" placeholder="type a made-up password" autocomplete="off" spellcheck="false"><div class="try" id="try"></div><div class="mono2" id="bits"></div><div class="bar" id="bar"><i style="width:0"></i></div><div class="fb" id="pfb"></div>'),
         ("def", "2. Attack or defense?", '<div id="def"></div>')],
  js="""
  var COMMON = ["password", "123456", "qwerty", "letmein", "iloveyou", "admin", "welcome", "monkey", "dragon", "football", "sunshine"], did = {};
  function norm(s) { return s.toLowerCase().replace(/@/g, "a").replace(/0/g, "o").replace(/1/g, "l").replace(/3/g, "e").replace(/\\$/g, "s").replace(/5/g, "s").replace(/!/g, "").replace(/[0-9]+$/, ""); }
  function analyze(p) {
    if (!p) return { bits: 0, msg: "Type something.", cls: "" };
    var n = norm(p); if (COMMON.some(function (c) { return n.indexOf(c) > -1; })) return { bits: 8, msg: "Cracked instantly: a common word with simple tricks. Cracking tools check these swaps automatically.", cls: "bad" };
    var words = p.split(/[-\\s]+/).filter(Boolean);
    if (words.length >= 3 && words.every(function (w) { return /^[a-z]{3,}$/i.test(w); })) { var b = words.length * 13; return { bits: b, msg: "A passphrase of " + words.length + " unrelated words: about " + b + " bits. Four random words are about as strong as 8 random characters.", cls: b >= 50 ? "ok" : "" }; }
    var pool = 0; if (/[a-z]/.test(p)) pool += 26; if (/[A-Z]/.test(p)) pool += 26; if (/[0-9]/.test(p)) pool += 10; if (/[^A-Za-z0-9]/.test(p)) pool += 32;
    var bits = Math.ceil(p.length * Math.log(pool || 1) / Math.log(2));
    return { bits: bits, msg: bits >= 50 ? "About " + bits + " bits if every character is random. That is hard to guess, but a keylogger would still read it." : "About " + bits + " bits at best. Short passwords run out of guesses quickly.", cls: bits >= 50 ? "ok" : "bad" };
  }
  function upd() { var r = analyze(P.$("#pw").value), b = P.$("#bar"); P.$("#bits").textContent = P.$("#pw").value ? "Entropy estimate: " + r.bits + " bits" : ""; b.className = "bar " + r.cls; P.$("i", b).style.width = Math.min(100, r.bits / 70 * 100) + "%"; P.$("#pfb").className = "fb " + (r.cls === "ok" ? "ok" : r.cls === "bad" ? "no" : ""); P.$("#pfb").textContent = r.msg;
    var v = P.$("#pw").value; if (v) { if (r.bits <= 8) did.weak = 1; if (/ok/.test(r.cls) && v.split(/[-\\s]+/).length >= 3) did.pass = 1; if (/ok/.test(r.cls)) did.strong = 1; if (did.weak && did.pass) T.mark("lab"); } }
  var EX = ["P@ssw0rd!", "Qx7#vLm2", "river-comet-anchor-maple", "abc123"];
  P.$("#try").innerHTML = EX.map(function (x) { return '<button data-v="' + P.esc(x) + '">' + P.esc(x) + '</button>'; }).join("");
  P.$("#try").addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; P.$("#pw").value = b.getAttribute("data-v"); upd(); });
  P.$("#pw").oninput = upd; upd();
  P.rounds(P.$("#def"), [
    { who: "Attack", prompt: "An attacker tries a leaked password from one site on many other sites.", options: ["Credential stuffing", "Brute force", "Keylogger", "Dictionary attack"], answer: 0, why: "The fix is a different password for every site: a password manager." },
    { who: "Attack", prompt: "Malware records every key you press.", options: ["Keylogger", "Brute force", "Dictionary attack", "Credential stuffing"], answer: 0, why: "No password is strong enough: the attacker never has to guess." },
    { who: "Defense", prompt: "Which defense solves the reuse problem that makes credential stuffing possible?", options: ["A password manager", "A longer username", "Leetspeak swaps", "Changing the password weekly"], answer: 0, why: "It creates and remembers a different password for every site." },
    { who: "Defense", prompt: "Someone has your stolen password. Which defense still stops them from logging in?", options: ["MFA: a second proof beyond the password", "A passphrase", "Hashing", "A password hint"], answer: 0, why: "MFA asks for a code on your phone or key." },
    { who: "Defense", prompt: "What do sites store instead of your actual password?", options: ["A scrambled version called a hash", "Nothing at all", "An encrypted copy anyone can read", "The first letter only"], answer: 0, why: "A hash is a scrambled version of your password." },
    { who: "Think", prompt: "What beats trying to out-clever any single attack?", options: ["Layering a passphrase, a password manager and MFA", "One very long password reused everywhere", "Adding more symbols", "Hiding the sticky note"], answer: 0, why: "Layers beat cleverness." }
  ], { onDone: function () { T.mark("def"); } });
"""),
dict(dir="unit-1", file="play-ad-auction.html", title="The Ad Auction", lesson="1.6",
  deck="Open one app and watch your location get sold to eight companies in a fraction of a second. Then match sensors to what they reveal, and the settings that shut each leak.",
  notes=[("whos-watching-you.html", "Notes: Who's Watching You?")],
  css=""".bids{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin:12px 0}.bid{background:var(--card);border:2px solid var(--rule);border-radius:10px;padding:9px 12px;font:700 14px Manrope}.bid.win{border-color:var(--ok);color:var(--ok)}.bid small{display:block;color:var(--soft);font-weight:600}@media(max-width:560px){.bids{grid-template-columns:1fr}}""",
  panes=[("auc", "1. The auction", '<div class="say"><small>The experiment</small>You open a free app that shows ads. Press the button and watch what happens to your data before the ad appears.</div><div class="opts"><button class="btn" id="open">Open the app</button></div><div class="bids" id="bids"></div><div class="fb" id="afb"></div>'),
         ("sens", "2. Sensors and settings", '<div id="sens"></div>')],
  js="""
  var BID = ["ShopSignal", "AdWave", "PulseMedia", "TargetLoop", "BrightClick", "DataHarbor", "NorthStar Ads", "QuickBid"], done = false;
  P.$("#open").onclick = function () {
    P.$("#bids").innerHTML = BID.map(function (b, i) { return '<div class="bid" id="b' + i + '">' + b + '<small>received your location and ad ID</small></div>'; }).join("");
    P.$("#afb").className = "fb no"; P.$("#afb").innerHTML = "<b>8 companies</b> just received your location and ad ID. One of them wins the slot.";
    setTimeout(function () { P.$("#b0").classList.add("win"); P.$("#b0").querySelector("small").textContent = "won the ad slot"; P.$("#afb").innerHTML = "<b>ShopSignal</b> won. The 7 losing bidders may <b>keep the data</b> they received. That is how your data spreads. A 2022 study estimated a typical American's data is exposed this way about <b>747</b> times a day."; if (!done) { done = true; T.mark("auc"); } }, 900); };
  P.rounds(P.$("#sens"), [
    { who: "Sensor", prompt: "Scans the 3D layout and furniture of your bedroom.", options: ["LiDAR scanner", "Barometer", "TrueDepth camera", "Accelerometer"], answer: 0, why: "LiDAR measures the 3D layout around you." },
    { who: "Sensor", prompt: "Tells 911 what floor you are on, and could estimate your family's income from the floor you live on.", options: ["Barometer", "LiDAR scanner", "TrueDepth camera", "Accelerometer"], answer: 0, why: "It is in the phone for emergencies, but the data can be used other ways." },
    { who: "Sensor", prompt: "Lets a researcher identify a specific person from their walking pattern.", options: ["Accelerometer", "Barometer", "LiDAR scanner", "TrueDepth camera"], answer: 0, why: "Your walk is a fingerprint." },
    { who: "Setting", prompt: "Which setting keeps apps from learning your exact room?", options: ["Precise Location off for social apps", "Motion and Fitness off", "Allow Apps to Request to Track off", "Airplane mode only at night"], answer: 0, why: "Precise location is what narrows you down to a room." },
    { who: "Setting", prompt: "Which setting shuts down identifying you by your walk?", options: ["Motion and Fitness off for social apps", "Precise Location off", "Allow Apps to Request to Track off", "Dark mode"], answer: 0, why: "It blocks the accelerometer data." },
    { who: "Think", prompt: "What was Incognito mode built to hide?", options: ["Your history from other people using your computer", "Everything from every website", "Your location from your ISP", "Your IP address"], answer: 0, why: "It hides history from anyone else on the same device, not from the sites you visit." },
    { who: "Think", prompt: "\\"If the app is free, the price is the map of your life.\\" What does that mean?", options: ["Free apps earn money by selling data about you", "Free apps never collect anything", "Paid apps always collect more", "Maps are always free"], answer: 0, why: "Your data is the product." }
  ], { onDone: function () { T.mark("sens"); } });
"""),
dict(dir="unit-1", file="play-fair-use-judge.html", title="Fair Use Judge", lesson="1.7",
  deck="Be the judge. Rule on real kinds of posts using the four fair use factors, then pick the right license for each situation.",
  notes=[("copyright-case-file.html", "Notes: Copyright Case File")],
  panes=[("fair", "1. Fair use rulings", '<div class="say"><small>The four factors</small>1. Why are you using it? 2. What kind of work is it? 3. How much did you use? 4. Does it hurt sales of the original? (Factor 4 is the heaviest.)</div><div id="fair"></div>'), ("lic", "2. Pick the license", '<div id="lic"></div>')],
  js="""
  var V = ["Usually fair use", "Usually not fair use", "A grey area, usually tolerated"];
  P.rounds(P.$("#fair"), [
    { who: "The post", prompt: "A review with a few short clips and your own analysis.", options: V, answer: 0, why: "Short clips plus your own commentary are transformative." },
    { who: "The post", prompt: "A reaction video that plays almost an entire 20-minute video.", options: V, answer: 1, why: "Using nearly the whole work fails factor 3 and can hurt the original's sales." },
    { who: "The post", prompt: "A cropped movie screenshot with a joke caption.", options: V, answer: 2, why: "A grey area: usually tolerated, not guaranteed." },
    { who: "The post", prompt: "A full song, unedited, as background music in a public video.", options: V, answer: 1, why: "The whole thing, and a stand-in for buying the song." },
    { who: "The post", prompt: "A short parody over a few clips with your own jokes.", options: V, answer: 0, why: "Transformative and small." },
    { who: "The post", prompt: "Posting someone else's whole video and calling it your own.", options: V, answer: 1, why: "That is copyright infringement and plagiarism at the same time." },
    { who: "Think", prompt: "Which fair use factor do courts and platforms weigh the heaviest?", options: ["Factor 4: does it hurt sales?", "Factor 1: why you used it", "Factor 2: what kind of work", "Factor 3: how much you used"], answer: 0, why: "The last sentence of factor 4 in the notes says it is weighed the heaviest." }
  ], { onDone: function () { T.mark("fair"); } });
  var L = ["CC BY", "CC BY-SA", "CC BY-NC", "CC0", "Public domain (U.S. government work)"];
  P.rounds(P.$("#lic"), [
    { who: "The need", prompt: "Use it, even in a paid ad, if you credit the creator.", options: L, answer: 0, why: "CC BY: credit the creator by name." },
    { who: "The need", prompt: "Credit the creator and share your remix under the same license.", options: L, answer: 1, why: "SA means share-alike." },
    { who: "The need", prompt: "Free for a school video, but not for a paid ad.", options: L, answer: 2, why: "NC means non-commercial." },
    { who: "The need", prompt: "The creator gave up every right, on purpose.", options: L, answer: 3, why: "CC0: use it however you want." },
    { who: "The need", prompt: "A photo made by a NASA employee as part of their job.", options: L, answer: 4, why: "U.S. federal government work is public domain." },
    { who: "Think", prompt: "A stock site says \\"royalty-free.\\" What does that usually mean?", options: ["You pay once instead of every time", "It is free for any use", "It is in the public domain", "The creator can never be paid"], answer: 0, why: "Read the actual license." }
  ], { onDone: function () { T.mark("lic"); } });
"""),
dict(dir="unit-1", file="play-access-color.html", title="Green, Amber or Red?", lesson="1.8",
  deck="The same computer skill can be a paid job or a federal crime. Decide the color of each situation, then sort the hats. The only question that matters is permission.",
  notes=[("hacking-ethics-briefing.html", "Notes: Hacking Ethics")],
  panes=[("col", "1. What color is the access?", '<div class="say"><small>The rule</small><b>Green</b> somebody said yes in writing first. <b>Amber</b> nobody meant harm but nobody said yes. <b>Red</b> nobody said yes, whatever the reason.</div><div id="col"></div>'), ("hat", "2. Which hat?", '<div id="hat"></div>')],
  js="""
  var C = ["Green: authorized", "Amber: grey area", "Red: unauthorized"];
  P.rounds(P.$("#col"), [
    { who: "Situation", prompt: "A company signs a contract that lets you test its website for weak spots and report them.", options: C, answer: 0, why: "Somebody with authority said yes in writing first." },
    { who: "Situation", prompt: "You guess a friend's password \\"just to look around.\\"", options: C, answer: 2, why: "Nobody said yes. Guessing a password is unauthorized access, whatever your reason." },
    { who: "Situation", prompt: "You find a way into your school's website by accident and email the school afterward to tell them.", options: C, answer: 1, why: "Nobody meant harm, but nobody officially said yes first." },
    { who: "Situation", prompt: "A bug bounty program invites anyone to test its site under its published rules.", options: C, answer: 0, why: "The invitation is the permission." },
    { who: "Situation", prompt: "You get into someone's account to steal money.", options: C, answer: 2, why: "No permission, and harmful intent." },
    { who: "Situation", prompt: "You open a classmate's unlocked laptop and read their messages \\"because you were curious.\\"", options: C, answer: 2, why: "Curiosity is not permission." }
  ], { onDone: function () { T.mark("col"); } });
  var H = ["White hat", "Grey hat", "Black hat"];
  P.rounds(P.$("#hat"), [
    { who: "Which hat?", prompt: "Hired or invited to find weak spots, and reports them.", options: H, answer: 0, why: "Permission makes it a job." },
    { who: "Which hat?", prompt: "Breaks in without asking but says they meant well.", options: H, answer: 1, why: "Good intentions do not replace permission." },
    { who: "Which hat?", prompt: "Breaks in to steal, damage, spy or make illegal money.", options: H, answer: 2, why: "Harm plus no permission." },
    { who: "Think", prompt: "What single question does the color of the hat answer?", options: ["Did they have permission?", "Were they good at it?", "Did they get caught?", "Was it a big company?"], answer: 0, why: "Permission is the whole line." },
    { who: "Think", prompt: "Why can a well-meaning grey hat and a harmful black hat be charged under the same law?", options: ["The law cares about permission, not how good your reason was", "They always do the same damage", "Intent never matters to anyone", "Grey hats work for black hats"], answer: 0, why: "Same law, same question: was there permission?" }
  ], { onDone: function () { T.mark("hat"); } });
"""),
dict(dir="unit-1", file="play-inspect-building.html", title="Inspect the Building", lesson="1.9",
  deck="A website is a building with four locks. Decide which lock is missing, working or under attack in each scene, then rank the 2FA options and try changing a number in an address.",
  notes=[("the-front-door.html", "Notes: The Front Door")],
  css=""".idf{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:10px 0}.idf input{font:600 16px "JetBrains Mono",monospace;background:var(--bg);color:var(--ink);border:2px solid #2c3646;border-radius:8px;padding:10px 12px;width:150px}.idf label{display:flex;gap:6px;align-items:center}""",
  panes=[("locks", "1. Which lock?", '<div id="locks"></div>'), ("rank", "2. Rank the 2FA", '<div class="say"><small>Weakest to strongest</small>Put these ways to prove it is you in order.</div><div id="rank"></div>'),
         ("demo", "3. Change one number", '<div class="say"><small>The experiment</small>You are viewing order <b>5001</b>. Change the number at the end of the address and see whose order appears. Then turn the access check on.</div><div class="idf"><span class="mono">/order/</span><input id="oid" value="5001" inputmode="numeric"><button class="btn" id="go">Open</button><label><input type="checkbox" id="chk" style="width:18px;height:18px;accent-color:#38BDF8"> Site checks who is asking</label></div><div class="fb" id="ofb"></div>')],
  js="""
  var K = ["HTTPS", "CAPTCHA", "2FA", "OWASP"];
  P.rounds(P.$("#locks"), [
    { who: "Scene", prompt: "The checkout page uses http:// and asks for a credit card number.", options: K, answer: 0, why: "Plain HTTP sends everything you type as readable text, like a postcard." },
    { who: "Scene", prompt: "A script tries ten thousand password guesses in a second with no slowdown.", options: K, answer: 1, why: "CAPTCHA is the doorman that slows down programs pretending to be a person." },
    { who: "Scene", prompt: "A leaked password cannot log in because the account also asks for a phone code.", options: K, answer: 2, why: "2FA stops someone logging in with only your stolen password." },
    { who: "Scene", prompt: "A search box runs whatever commands visitors type into it.", options: K, answer: 3, why: "That is injection, one of the OWASP Top 10." },
    { who: "Scene", prompt: "A fan changes the number at the end of an order address and sees a stranger's tickets.", options: K, answer: 3, why: "Broken access control, #1 on the OWASP Top 10." },
    { who: "Scene", prompt: "A page shows a padlock and https://, but the address is a near-perfect misspelling of a real ticket seller.", options: ["HTTPS is present but the site can still be fake", "The padlock proves the site is honest", "CAPTCHA is missing", "2FA is broken"], answer: 0, why: "The padlock only proves nobody in the middle can read the connection." }
  ], { onDone: function () { T.mark("locks"); } });
  P.order(P.$("#rank"), ["SMS text code", "Email verification code", "Authenticator app", "Push notification approval", "Security key or fingerprint"], { win: "SMS can be stolen with SIM-swapping. Security keys are extremely hard to steal remotely.", onDone: function () { T.mark("rank"); } });
  var got = {};
  P.$("#go").onclick = function () { var n = P.$("#oid").value.trim(), chk = P.$("#chk").checked, f = P.$("#ofb");
    if (n === "5001") { f.className = "fb ok"; f.textContent = "Order 5001: your own tickets."; return; }
    if (chk) { f.className = "fb ok"; f.textContent = "403 Not allowed. The site checked that order " + n + " is not yours."; got.on = 1; } else { f.className = "fb no"; f.textContent = "Order " + n + ": a stranger's tickets just appeared. Nothing checked who was asking. That is broken access control."; got.off = 1; }
    if (got.on && got.off) T.mark("demo"); };
""")
]
