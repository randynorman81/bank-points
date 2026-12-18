/* Lab: Log Analysis. The log below is made up, and every answer is computed from it. */
CYBER.register({
  render: function (el, api) {
    // Build a small SSH authentication log: normal student logins, then a password-guessing attack.
    var ATTACKER = "203.0.113.50";
    var guesses = ["root", "admin", "test", "guest", "oracle", "ubuntu", "pi", "user", "support", "backup"];
    var rows = [];
    function add(sec, text) { rows.push({ t: sec, text: text }); }
    var clock = 8 * 3600 + 55 * 60;
    function stamp(s) {
      var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), ss = s % 60;
      return "Oct 14 " + String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0") + ":" + String(ss).padStart(2, "0");
    }
    add(clock, "sshd[2101]: Accepted password for student01 from 198.51.100.10 port 50122 ssh2");
    clock += 90; add(clock, "sshd[2119]: Accepted password for student02 from 198.51.100.22 port 50188 ssh2");
    clock += 300; add(clock, "sshd[2140]: Failed password for student02 from 198.51.100.22 port 50190 ssh2");
    clock += 20; add(clock, "sshd[2141]: Accepted password for student02 from 198.51.100.22 port 50191 ssh2");
    clock = 9 * 3600 + 1 * 60 + 13;
    guesses.forEach(function (u, i) {
      add(clock + i * 2, "sshd[" + (2144 + i) + "]: Failed password for " + u + " from " + ATTACKER + " port " + (40112 + i) + " ssh2");
    });
    clock += guesses.length * 2 + 4;
    add(clock, "sshd[2160]: Accepted password for backup from " + ATTACKER + " port 40150 ssh2");
    clock += 600; add(clock, "sshd[2190]: Accepted password for student01 from 198.51.100.10 port 50230 ssh2");
    clock += 900; add(clock, "sshd[2201]: pam_unix(sshd:session): session closed for user student01");
    rows.sort(function (a, b) { return a.t - b.t; });
    var lines = rows.map(function (r) { return stamp(r.t) + " lab-target " + r.text; });

    // Answers, computed from the same lines.
    var failedFromAttacker = lines.filter(function (l) { return /Failed password/.test(l) && l.indexOf(ATTACKER) !== -1; }).length;
    var acceptedFromAttacker = lines.filter(function (l) { return /Accepted password/.test(l) && l.indexOf(ATTACKER) !== -1; })
      .map(function (l) { return l.match(/for (\S+) from/)[1]; })[0];
    var byIp = {};
    lines.forEach(function (l) {
      var m = l.match(/Failed password for (\S+) from (\S+)/);
      if (m) { byIp[m[2]] = byIp[m[2]] || {}; byIp[m[2]][m[1]] = true; }
    });
    var mostUsers = Object.keys(byIp).sort(function (a, b) { return Object.keys(byIp[b]).length - Object.keys(byIp[a]).length; })[0];

    el.innerHTML =
      '<h2>Log Analysis</h2>' +
      '<p class="cy-lead">Logs are the record of what happened. A defender reads them to find attacks that already started. Most attacks leave a pattern: many failures, then a single success.</p>' +
      '<h3>What to look for</h3>' +
      '<ul><li>Many <strong>Failed password</strong> lines from one address, especially with different usernames: that looks like guessing.</li>' +
      '<li>A <strong>success</strong> from the same address shortly after the failures: the guessing worked.</li>' +
      '<li>Accounts that normally never log in from outside the school network.</li></ul>' +

      '<h3>Lab: Read the log</h3>' +
      '<p>Use the search box to filter lines. Type part of an address, a username, or a word like <code class="cy-code">Failed</code>.</p>' +
      '<div class="cy-panel"><div class="cy-row"><input class="cy-in" id="lg-q" placeholder="Filter the log (try: 203.0.113.50 or Accepted)" autocomplete="off"><span class="cy-note" id="lg-count"></span></div>' +
      '<div class="cy-pre" id="lg-out" style="max-height:340px;overflow:auto;margin-top:12px"></div></div>' +

      '<h3>Questions</h3>' +
      '<div class="cy-panel">' +
        '<p><strong>1.</strong> How many failed password attempts came from <code class="cy-code">' + ATTACKER + '</code>?</p>' +
        '<div class="cy-row"><input class="cy-in" id="lg-a1" placeholder="a number" autocomplete="off" inputmode="numeric"></div>' +
        '<p style="margin-top:16px"><strong>2.</strong> Which username did the attacker finally log in as?</p>' +
        '<div class="cy-row"><input class="cy-in" id="lg-a2" placeholder="username" autocomplete="off"></div>' +
        '<p style="margin-top:16px"><strong>3.</strong> Which address tried the most different usernames?</p>' +
        '<div class="cy-choices" id="lg-a3"></div>' +
        '<div class="cy-row" style="margin-top:12px"><button class="cy-btn go" type="button" id="lg-check">Check answers</button><span class="cy-note" id="lg-res"></span></div>' +
      '</div>' +
      '<h3>What the attacker did next</h3>' +
      '<p>Once the attacker found a valid account, the normal defenses should have stopped them. A fix would lock an address after a few failures, require multi-factor login, and alert a person when a guessing pattern appears. Write one of these in your own words for your notes.</p>';

    var out = document.getElementById("lg-out");
    // Highlights the first match of the filter text in one line. Plain substring search, no regex.
    function hl(raw, f) {
      var i = f ? raw.toLowerCase().indexOf(f) : -1;
      if (i < 0) return api.esc(raw);
      return api.esc(raw.slice(0, i)) + '<span class="cy-hit">' + api.esc(raw.slice(i, i + f.length)) + "</span>" + api.esc(raw.slice(i + f.length));
    }
    function draw(filter) {
      var f = (filter || "").toLowerCase();
      var shown = lines.filter(function (l) { return !f || l.toLowerCase().indexOf(f) !== -1; });
      out.innerHTML = shown.map(function (l) {
        return "<div>" + hl(l, f) + "</div>";
      }).join("") || "<div>No lines match.</div>";
      document.getElementById("lg-count").textContent = shown.length + " of " + lines.length + " lines";
    }
    draw("");
    document.getElementById("lg-q").addEventListener("input", function (e) { draw(e.target.value.trim()); });

    var pick3 = null;
    var ips = Object.keys(byIp);
    document.getElementById("lg-a3").innerHTML = ips.map(function (ip) {
      return '<button class="cy-choice" type="button" data-ip="' + ip + '">' + ip + "</button>";
    }).join("");
    document.getElementById("lg-a3").addEventListener("click", function (e) {
      var b = e.target.closest("button[data-ip]");
      if (!b) return;
      pick3 = b.getAttribute("data-ip");
      document.querySelectorAll("#lg-a3 button").forEach(function (x) { x.classList.toggle("sel", x === b); });
    });

    document.getElementById("lg-check").addEventListener("click", function () {
      var a1 = document.getElementById("lg-a1").value.trim();
      var a2 = document.getElementById("lg-a2").value.trim().toLowerCase();
      var res = document.getElementById("lg-res");
      var results = [
        Number(a1) === failedFromAttacker,
        a2 === acceptedFromAttacker,
        pick3 === mostUsers
      ];
      var right = results.filter(Boolean).length;
      if (right === 3) {
        res.innerHTML = '<span class="cy-ok">All three correct.</span> The attacker tried ' + failedFromAttacker + " usernames, got into " + acceptedFromAttacker + ", and came from " + mostUsers + ".";
        api.done("logs");
      } else {
        res.innerHTML = '<span class="cy-warn">' + right + " of 3 correct.</span> Use the search box to count the matching lines, then try again.";
      }
    });
  }
});
