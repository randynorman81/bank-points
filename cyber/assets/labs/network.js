/* Lab: Networks & Firewalls. The "scanner" only reads a list in this page. It does not contact any network. */
CYBER.register({
  render: function (el, api) {
    // Simulated lab target 10.0.0.25 (a private, made-up address). These are the services it runs.
    var TARGET = { ip: "10.0.0.25", name: "lab-target", services: { 22: "SSH (remote login)", 80: "HTTP (web)", 3306: "MySQL (database)", 8080: "HTTP alternate (web app)" } };
    var OPEN = Object.keys(TARGET.services).map(Number).sort(function (a, b) { return a - b; });

    var RULES = [
      { n: 1, act: "ALLOW", src: "any", port: 443, note: "Secure web (HTTPS) for everyone" },
      { n: 2, act: "ALLOW", src: "10.0.0.0/24", port: 22, note: "Admin SSH from inside the school network" },
      { n: 3, act: "DENY", src: "any", port: 22, note: "Block SSH from anywhere else" },
      { n: 4, act: "ALLOW", src: "any", port: 80, note: "Plain web (HTTP) for everyone" },
      { n: 5, act: "DENY", src: "any", port: "any", note: "Default: deny everything not allowed above" }
    ];
    // Each packet: source, protocol, destination port, and the correct decision (found by the first matching rule).
    var PACKETS = [
      { src: "203.0.113.7", proto: "tcp", port: 443, want: "ALLOW" },
      { src: "203.0.113.7", proto: "tcp", port: 22, want: "DENY" },
      { src: "10.0.0.9", proto: "tcp", port: 22, want: "ALLOW" },
      { src: "198.51.100.4", proto: "udp", port: 53, want: "DENY" },
      { src: "10.0.0.9", proto: "tcp", port: 3306, want: "DENY" }
    ];
    var guesses = PACKETS.map(function () { return null; });

    function inside(src) { return /^10\.0\.0\./.test(src); }
    function decide(p) {
      for (var i = 0; i < RULES.length; i++) {
        var r = RULES[i];
        var srcOk = r.src === "any" || (r.src === "10.0.0.0/24" && inside(p.src));
        var portOk = r.port === "any" || r.port === p.port;
        if (srcOk && portOk) return { act: r.act, rule: r.n };
      }
      return { act: "DENY", rule: "none" };
    }

    el.innerHTML =
      '<h2>Networks &amp; Firewalls</h2>' +
      '<p class="cy-lead">Computers talk to each other through <strong>ports</strong>. A service listens on a port number. A <strong>firewall</strong> decides which traffic may reach each port. Attackers first find the open services, then look for weak ones.</p>' +

      '<h3>Common ports to know</h3>' +
      '<table class="cy-table"><tr><th>Port</th><th>Service</th><th>What it does</th></tr>' +
        '<tr><td>22</td><td>SSH</td><td>Secure remote login to a computer</td></tr>' +
        '<tr><td>23</td><td>Telnet</td><td>Remote login with no encryption (rarely safe)</td></tr>' +
        '<tr><td>53</td><td>DNS</td><td>Turns names into addresses</td></tr>' +
        '<tr><td>80</td><td>HTTP</td><td>Web pages, not encrypted</td></tr>' +
        '<tr><td>443</td><td>HTTPS</td><td>Web pages, encrypted</td></tr>' +
        '<tr><td>3306</td><td>MySQL</td><td>A database. Should rarely be open to the internet</td></tr>' +
        '<tr><td>3389</td><td>RDP</td><td>Windows remote desktop. A frequent attack target</td></tr></table>' +

      '<h3>Lab 1: Scan the lab target</h3>' +
      '<p>The target is <code class="cy-code">' + TARGET.ip + '</code> (a made-up lab machine). A scanner tries port numbers and reports which ones answer. Run the scan, then type every open port you find, separated by commas.</p>' +
      '<div class="cy-panel"><div class="cy-row"><button class="cy-btn go" type="button" id="ns-scan">Scan ports 1 to 10000</button><span class="cy-note" id="ns-status">Not scanned yet.</span></div>' +
      '<div class="cy-pre" id="ns-out" style="margin-top:12px">Results will appear here.</div>' +
      '<div class="cy-row" style="margin-top:10px"><input class="cy-in" id="ns-ans" placeholder="Open ports, e.g. 22, 80" autocomplete="off"><button class="cy-btn" type="button" id="ns-check">Check my list</button><span class="cy-note" id="ns-res"></span></div></div>' +
      '<p class="cy-note">Think about it: which of these open services should the whole internet be able to reach? A database like MySQL should be reachable only from the app that uses it.</p>' +

      '<h3>Lab 2: Predict the firewall</h3>' +
      '<p>Firewall rules are checked <strong>from the top down</strong>. The first rule that matches decides, and the rest are skipped. Use the table, then predict each packet.</p>' +
      '<table class="cy-table"><tr><th>#</th><th>Action</th><th>From</th><th>Port</th><th>Meaning</th></tr>' +
        RULES.map(function (r) { return "<tr><td>" + r.n + '</td><td><span class="cy-badge ' + (r.act === "ALLOW" ? "allow" : "deny") + '">' + r.act + "</span></td><td><code>" + r.src + "</code></td><td><code>" + r.port + "</code></td><td>" + api.esc(r.note) + "</td></tr>"; }).join("") +
      '</table>' +
      '<div id="fw-list" style="margin-top:12px"></div>' +
      '<div class="cy-row" style="margin-top:10px"><button class="cy-btn go" type="button" id="fw-reveal">Check predictions</button><span class="cy-note" id="fw-score"></span></div>' +

      '<h3>Why this matters</h3>' +
      '<p>A firewall rule that is too broad (for example, allowing all traffic to port 3306) exposes a service to the whole internet. The fix is the principle of <strong>least privilege</strong>: open only the ports people really need, and only to the people who need them.</p>';

    // Scanner: reads TARGET.services only. Nothing leaves this page.
    document.getElementById("ns-scan").addEventListener("click", function () {
      var lines = [];
      for (var p = 1; p <= 10000; p++) {
        if (TARGET.services[p]) lines.push("port " + p + "/tcp  OPEN    " + TARGET.services[p]);
      }
      document.getElementById("ns-out").textContent = "Scanning " + TARGET.ip + " (1-10000)...\n" + lines.join("\n") + "\n\nScan complete. " + OPEN.length + " open ports.";
      document.getElementById("ns-status").textContent = "Scan finished.";
    });
    document.getElementById("ns-check").addEventListener("click", function () {
      var got = document.getElementById("ns-ans").value.split(/[ ,]+/).filter(Boolean).map(Number).sort(function (a, b) { return a - b; });
      var res = document.getElementById("ns-res");
      if (document.getElementById("ns-status").textContent !== "Scan finished.") { res.innerHTML = '<span class="cy-warn">Run the scan first.</span>'; return; }
      var ok = got.length === OPEN.length && got.every(function (v, i) { return v === OPEN[i]; });
      if (ok) {
        res.innerHTML = '<span class="cy-ok">Correct. ' + OPEN.length + " open services found. Port 3306 (MySQL) should not be open to the internet.</span>";
        api.done("scan");
      } else res.innerHTML = '<span class="cy-bad">Not quite.</span> Scan again and check every port in the list.';
    });

    // Firewall predictions.
    var fw = document.getElementById("fw-list");
    function drawFw(showAnswers) {
      fw.innerHTML = PACKETS.map(function (p, i) {
        var d = decide(p);
        var picked = guesses[i];
        var reveal = showAnswers ? ' <span class="' + (picked === d.act ? "cy-ok" : "cy-bad") + '">' + (picked === d.act ? "Correct" : "Wrong") + " (rule " + d.rule + ")</span>" : "";
        return '<div class="cy-panel" style="padding:12px"><div class="cy-row"><code class="cy-code">' + p.src + " " + p.proto + " to port " + p.port + "</code>" +
          '<button class="cy-choice" type="button" data-i="' + i + '" data-v="ALLOW" style="width:auto;min-width:110px;' + (picked === "ALLOW" ? "border-color:#5ee6a8;background:#12392a" : "") + '">ALLOW</button>' +
          '<button class="cy-choice" type="button" data-i="' + i + '" data-v="DENY" style="width:auto;min-width:110px;' + (picked === "DENY" ? "border-color:#5ee6a8;background:#12392a" : "") + '">DENY</button>' + reveal + "</div></div>";
      }).join("");
    }
    drawFw(false);
    fw.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-v]");
      if (!b) return;
      guesses[Number(b.getAttribute("data-i"))] = b.getAttribute("data-v");
      drawFw(false);
    });
    document.getElementById("fw-reveal").addEventListener("click", function () {
      if (guesses.some(function (g) { return g === null; })) { document.getElementById("fw-score").innerHTML = '<span class="cy-warn">Predict every packet first.</span>'; return; }
      drawFw(true);
      var right = PACKETS.filter(function (p, i) { return decide(p).act === guesses[i]; }).length;
      document.getElementById("fw-score").innerHTML = right + " of " + PACKETS.length + " correct. " + (right === PACKETS.length
        ? '<span class="cy-ok">Every decision matched the first rule that applies.</span>' : '<span class="cy-warn">Check which rule matches first for each packet.</span>');
      if (right === PACKETS.length) api.done("firewall");
    });
  }
});
