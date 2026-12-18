/* Study guide engine. Plain JavaScript, no framework.
   - [data-tabs] tab groups                 - .figure [data-cap] clickable diagram parts
   - .fc flip cards                          - .flagset "find the red flags" exercises
   - [data-reveal] show-the-answer boxes     - script[data-quiz] JSON quizzes
   - [data-tool] interactive tools (below)   Nothing here sends data anywhere. */
(function () {
  "use strict";
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  // ---------- small helpers used by tools ----------
  function ipToInt(ip) {
    var p = ip.split(".");
    if (p.length !== 4) return null;
    var n = 0;
    for (var i = 0; i < 4; i++) {
      if (!/^\d{1,3}$/.test(p[i]) || Number(p[i]) > 255) return null;
      n = (n * 256) + Number(p[i]);
    }
    return n >>> 0;
  }
  function intToIp(n) { return [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join("."); }
  function maskOf(prefix) { return prefix === 0 ? 0 : (0xFFFFFFFF << (32 - prefix)) >>> 0; }
  function inCidr(ip, cidr) {
    if (cidr === "any") return true;
    var parts = cidr.split("/"), a = ipToInt(ip), b = ipToInt(parts[0]);
    if (a === null || b === null) return false;
    var m = maskOf(Number(parts[1]));
    return ((a & m) >>> 0) === ((b & m) >>> 0);
  }
  function sha256Hex(text) {
    return crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)).then(function (buf) {
      return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ("0" + b.toString(16)).slice(-2); }).join("");
    });
  }
  function fmtTime(sec) {
    if (!isFinite(sec)) return "far longer than the age of the universe";
    if (sec < 1) return "less than a second";
    if (sec < 60) return Math.round(sec) + " seconds";
    if (sec < 3600) return Math.round(sec / 60) + " minutes";
    if (sec < 86400) return Math.round(sec / 3600) + " hours";
    if (sec < 86400 * 365) return Math.round(sec / 86400) + " days";
    var y = sec / (86400 * 365);
    if (y < 1e6) return Math.round(y).toLocaleString() + " years";
    return y.toExponential(1) + " years";
  }

  // ---------- tools ----------
  var TOOLS = {};

  TOOLS.caesar = function (el) {
    el.innerHTML =
      '<div class="tool"><label>Message (letters only are shifted)<textarea rows="2" class="tin">ATTACK AT DAWN</textarea></label>' +
      '<label>Shift: <b class="shv">3</b><input type="range" min="0" max="25" value="3" class="sh"></label>' +
      '<div class="out"></div><h4>Try every shift (what an attacker does)</h4><div class="grid"></div></div>';
    function shift(t, n) {
      return t.replace(/[A-Za-z]/g, function (c) {
        var base = c <= "Z" ? 65 : 97;
        return String.fromCharCode(((c.charCodeAt(0) - base + n) % 26 + 26) % 26 + base);
      });
    }
    var tin = $(".tin", el), sh = $(".sh", el), shv = $(".shv", el), out = $(".out", el), grid = $(".grid", el);
    function draw() {
      var n = Number(sh.value);
      shv.textContent = n;
      out.textContent = "Encrypted with shift " + n + ":\n" + shift(tin.value, n) + "\n\nDecrypt by shifting back " + (26 - n) + " (or " + n + " the other way).";
      var rows = "";
      for (var k = 0; k < 26; k++) rows += '<div class="stage"><b>shift ' + k + '</b><pre>' + esc(shift(tin.value, k)) + '</pre></div>';
      grid.innerHTML = rows;
    }
    tin.addEventListener("input", draw); sh.addEventListener("input", draw); draw();
  };

  TOOLS.encode = function (el) {
    el.innerHTML =
      '<div class="tool"><label>Text<textarea rows="3" class="tin">Hello, SCS students!</textarea></label>' +
      '<div class="btns"><button data-op="b64e">Base64 encode</button><button data-op="b64d">Base64 decode</button>' +
      '<button data-op="hexe">Hex encode</button><button data-op="hexd">Hex decode</button>' +
      '<button data-op="urle">URL encode</button><button data-op="urld">URL decode</button><button data-op="rot">ROT13</button></div>' +
      '<div class="out">Pick a button. Nothing here is secret: each operation is reversible by anyone.</div></div>';
    var tin = $(".tin", el), out = $(".out", el);
    function utf8bytes(s) { return new TextEncoder().encode(s); }
    var ops = {
      b64e: function (s) { var b = utf8bytes(s), t = ""; for (var i = 0; i < b.length; i++) t += String.fromCharCode(b[i]); return btoa(t); },
      b64d: function (s) {
        var bin = atob(s.trim()), b = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i++) b[i] = bin.charCodeAt(i);
        return new TextDecoder("utf-8", { fatal: true }).decode(b);
      },
      hexe: function (s) { return Array.prototype.map.call(utf8bytes(s), function (b) { return ("0" + b.toString(16)).slice(-2); }).join(" "); },
      hexd: function (s) {
        var hex = s.replace(/[^0-9a-fA-F]/g, "");
        if (hex.length % 2) throw new Error("Hex needs an even number of digits.");
        var b = new Uint8Array(hex.length / 2);
        for (var i = 0; i < b.length; i++) b[i] = parseInt(hex.substr(i * 2, 2), 16);
        return new TextDecoder().decode(b);
      },
      urle: function (s) { return encodeURIComponent(s); },
      urld: function (s) { return decodeURIComponent(s); },
      rot: function (s) { return s.replace(/[A-Za-z]/g, function (c) { var b = c <= "Z" ? 65 : 97; return String.fromCharCode((c.charCodeAt(0) - b + 13) % 26 + b); }); }
    };
    $$(".btns button", el).forEach(function (b) {
      b.addEventListener("click", function () {
        try { out.className = "out good"; out.textContent = ops[b.getAttribute("data-op")](tin.value); }
        catch (e) { out.className = "out bad"; out.textContent = "That input is not valid for this operation: " + e.message; }
      });
    });
  };

  TOOLS.hash = function (el) {
    el.innerHTML =
      '<div class="tool"><label>Password (try typing one letter at a time)<input type="text" class="pw" value="sunshine"></label>' +
      '<label>Salt (a random extra string stored next to the hash)<input type="text" class="salt" value="Qx7-LmP2"></label>' +
      '<h4>No salt: SHA-256 of the password</h4><div class="out no"></div>' +
      '<h4>With salt: SHA-256 of salt + password</h4><div class="out yes"></div>' +
      '<h4>Two students, same password, different salts</h4><div class="out two"></div>' +
      '<p class="cy-note">SHA-256 is a fast hash, so it is not safe for passwords on its own. Good password storage uses slow, salted functions (bcrypt, scrypt, Argon2, PBKDF2). The salt stops attackers from using one precomputed table for every account.</p></div>';
    var pw = $(".pw", el), salt = $(".salt", el), no = $(".no", el), yes = $(".yes", el), two = $(".two", el);
    var seq = 0;
    function draw() {
      var my = ++seq;
      Promise.all([sha256Hex(pw.value), sha256Hex(salt.value + pw.value), sha256Hex("Bpk9Vz1-" + pw.value)]).then(function (r) {
        if (my !== seq) return;
        no.textContent = r[0];
        yes.textContent = r[1];
        two.textContent = "Student A (salt " + salt.value + "): " + r[1] + "\nStudent B (salt Bpk9Vz1-): " + r[2] + "\n\nSame password, different stored values.";
      });
    }
    pw.addEventListener("input", draw); salt.addEventListener("input", draw); draw();
  };

  TOOLS.entropy = function (el) {
    el.innerHTML =
      '<div class="tool"><label>Type a password to test (nothing is sent anywhere)<input type="password" class="pw" value="">' +
      '</label><div class="out"></div><h4>Same length, different character sets</h4><div class="grid"></div>' +
      '<p class="cy-note">Assumption for the time estimate: an attacker tries 10 billion guesses per second against a fast hash, and finds the password after half the guesses on average. Real attacks vary, and so do real password rules.</p></div>';
    var pw = $(".pw", el), out = $(".out", el), grid = $(".grid", el);
    var COMMON = ["password", "123456", "qwerty", "letmein", "welcome", "monkey", "dragon", "sunshine", "football", "iloveyou", "admin", "baseball", "abc123", "111111", "password1", "passw0rd", "princess", "superman", "starwars", "shadow", "master", "trustno1", "welcome1", "1234567890", "qwerty123"];
    function bitsFor(len, n) { return n > 1 && len > 0 ? len * Math.log(n) / Math.LN2 : 0; }
    function timeFor(bits) { return fmtTime(Math.pow(2, bits) / (2 * 1e10)); }
    function draw() {
      var v = pw.value, n = 0, classes = [];
      if (/[a-z]/.test(v)) { n += 26; classes.push("lowercase"); }
      if (/[A-Z]/.test(v)) { n += 26; classes.push("uppercase"); }
      if (/[0-9]/.test(v)) { n += 10; classes.push("digits"); }
      if (/[^A-Za-z0-9]/.test(v)) { n += 33; classes.push("symbols"); }
      var bits = bitsFor(v.length, n);
      var level = bits < 28 ? "bad" : bits < 60 ? "warn" : "good";
      var lines = "Length: " + v.length + "    Character types used: " + (classes.join(", ") || "none") + "\n" +
        "Estimated strength: " + Math.round(bits) + " bits\n" +
        "Time to guess (with the assumption above): " + (v ? timeFor(bits) : "-");
      if (v && COMMON.indexOf(v.toLowerCase()) >= 0) lines += "\n\nWARNING: this is on every common-password list. Attackers try these first, so the math does not matter.";
      else if (v && /^[A-Za-z]+[0-9]{1,4}$/.test(v)) lines += "\n\nWARNING: a word plus a few digits is one of the most common patterns (Summer2026). Attackers try word-and-digit combinations automatically.";
      out.className = "out " + (level === "good" ? "good" : level === "warn" ? "warn" : "bad");
      out.textContent = lines;
      var rows = "<table><tr><th>length</th><th>lowercase</th><th>+ digits</th><th>all four types</th></tr>";
      [8, 12, 16].forEach(function (L) {
        rows += "<tr><td>" + L + "</td>" + [26, 36, 95].map(function (N) { return "<td>" + Math.round(bitsFor(L, N)) + " bits<br><span style='color:#9fb3c8'>" + timeFor(bitsFor(L, N)) + "</span></td>"; }).join("") + "</tr>";
      });
      grid.innerHTML = rows + "</table>";
    }
    pw.addEventListener("input", draw); draw();
  };

  TOOLS.chmod = function (el) {
    el.innerHTML =
      '<div class="tool"><table><tr><th></th><th>read (r=4)</th><th>write (w=2)</th><th>execute (x=1)</th></tr>' +
      ["owner", "group", "others"].map(function (who, i) {
        return "<tr><td>" + who + '</td>' + [4, 2, 1].map(function (v) { return '<td><input type="checkbox" data-w="' + i + '" data-v="' + v + '"' + (i === 0 && v !== 1 ? " checked" : "") + '></td>'; }).join("") + "</tr>";
      }).join("") + '</table><div class="out"></div>' +
      '<div class="btns"><button data-preset="600">600 (private key)</button><button data-preset="644">644 (default file)</button><button data-preset="755">755 (program)</button><button data-preset="000">000 (nobody)</button></div></div>';
    var out = $(".out", el);
    function read() {
      var nums = [0, 0, 0];
      $$("input[data-w]", el).forEach(function (c) { if (c.checked) nums[Number(c.getAttribute("data-w"))] += Number(c.getAttribute("data-v")); });
      return nums;
    }
    function sym(n) { return (n & 4 ? "r" : "-") + (n & 2 ? "w" : "-") + (n & 1 ? "x" : "-"); }
    function draw() {
      var nums = read(), code = nums.join("");
      var s = sym(nums[0]) + sym(nums[1]) + sym(nums[2]);
      var note;
      if (code === "600" || code === "400") note = "SSH accepts this private key: only you can read it.";
      else if (nums[1] || nums[2]) note = "SSH REFUSES a private key if group or others can read it. Use 600.";
      else note = "Owner-only access. Good for private files.";
      out.className = "out " + (code === "600" || code === "400" ? "good" : nums[1] || nums[2] ? "bad" : "warn");
      out.textContent = "Octal: " + code + "    Symbolic: " + s + "\n" + note;
    }
    $$("input[data-w]", el).forEach(function (c) { c.addEventListener("change", draw); });
    $$("[data-preset]", el).forEach(function (b) {
      b.addEventListener("click", function () {
        var p = b.getAttribute("data-preset");
        $$("input[data-w]", el).forEach(function (c) {
          var digit = Number(p.charAt(Number(c.getAttribute("data-w"))));
          c.checked = (digit & Number(c.getAttribute("data-v"))) !== 0;
        });
        draw();
      });
    });
    draw();
  };

  TOOLS.cidr = function (el) {
    el.innerHTML =
      '<div class="tool"><div class="row"><label style="flex:1;min-width:180px">IPv4 address<input type="text" class="ip" value="192.168.10.77"></label>' +
      '<label>Prefix (/n)<select class="pf">' + Array.from({ length: 25 }, function (_, i) { var p = i + 8; return '<option value="' + p + '"' + (p === 24 ? " selected" : "") + ">/" + p + "</option>"; }).join("") + '</select></label></div>' +
      '<div class="out"></div><h4>Binary view (1s are the network part)</h4><div class="bin out"></div></div>';
    var ip = $(".ip", el), pf = $(".pf", el), out = $(".out", el), bin = $(".bin", el);
    function bits(n) { var s = ""; for (var i = 31; i >= 0; i--) { s += (n >>> i) & 1; if (i % 8 === 0 && i) s += " "; } return s; }
    function draw() {
      var a = ipToInt(ip.value.trim()), p = Number(pf.value);
      if (a === null) { out.className = "out bad"; out.textContent = "Not a valid IPv4 address. Use four numbers from 0 to 255, like 10.1.2.3"; bin.textContent = ""; return; }
      var m = maskOf(p), net = (a & m) >>> 0, bc = (net | (~m >>> 0)) >>> 0;
      var usable = p >= 31 ? (p === 32 ? 1 : 2) : Math.pow(2, 32 - p) - 2;
      out.className = "out good";
      out.textContent =
        "Subnet mask:      " + intToIp(m) + "\n" +
        "Network address:  " + intToIp(net) + "\n" +
        "Broadcast:        " + intToIp(bc) + "\n" +
        "First host:       " + intToIp(p >= 31 ? net : net + 1) + "\n" +
        "Last host:        " + intToIp(p >= 31 ? bc : bc - 1) + "\n" +
        "Usable hosts:     " + usable.toLocaleString() + "\n" +
        "Addresses total:  " + Math.pow(2, 32 - p).toLocaleString();
      bin.textContent = "IP:   " + bits(a) + "\nMask: " + bits(m) + "\nNet:  " + bits(net);
    }
    ip.addEventListener("input", draw); pf.addEventListener("change", draw); draw();
  };

  TOOLS.firewall = function (el) {
    var RULES = [
      { n: 1, src: "10.0.0.0/8", port: [22], proto: "tcp", action: "allow", why: "Staff network may use SSH." },
      { n: 2, src: "any", port: [80, 443], proto: "tcp", action: "allow", why: "Anyone may browse the school website." },
      { n: 3, src: "any", port: [3389], proto: "tcp", action: "deny", why: "Remote Desktop is blocked from the internet." },
      { n: 4, src: "any", port: "any", proto: "any", action: "deny", why: "Default deny: anything not allowed above is blocked." }
    ];
    var PACKETS = [
      { label: "SSH from a staff PC (10.1.2.3 : 22)", src: "10.1.2.3", dport: 22, proto: "tcp" },
      { label: "SSH from the internet (203.0.113.9 : 22)", src: "203.0.113.9", dport: 22, proto: "tcp" },
      { label: "Web from the internet (203.0.113.9 : 443)", src: "203.0.113.9", dport: 443, proto: "tcp" },
      { label: "Remote Desktop from the internet (203.0.113.9 : 3389)", src: "203.0.113.9", dport: 3389, proto: "tcp" },
      { label: "Telnet from a staff PC (10.1.2.3 : 23)", src: "10.1.2.3", dport: 23, proto: "tcp" }
    ];
    el.innerHTML =
      '<div class="tool"><h4>Rules (read top to bottom; the FIRST match wins)</h4><table><tr><th>#</th><th>source</th><th>port</th><th>action</th><th>why</th></tr>' +
      RULES.map(function (r) { return '<tr data-r="' + r.n + '"><td>' + r.n + "</td><td>" + r.src + "</td><td>" + (r.port === "any" ? "any" : r.port.join(",")) + "</td><td>" + r.action + "</td><td style='font-family:inherit'>" + esc(r.why) + "</td></tr>"; }).join("") +
      '</table><h4>Send a packet through the firewall</h4><div class="btns">' + PACKETS.map(function (p, i) { return '<button data-p="' + i + '">' + esc(p.label) + "</button>"; }).join("") + '</div><div class="out">Pick a packet.</div></div>';
    var out = $(".out", el);
    $$("[data-p]", el).forEach(function (b) {
      b.addEventListener("click", function () {
        var p = PACKETS[Number(b.getAttribute("data-p"))], hit = null;
        $$("tr[data-r]", el).forEach(function (tr) { tr.classList.remove("hit"); });
        for (var i = 0; i < RULES.length && !hit; i++) {
          var r = RULES[i];
          var srcOk = inCidr(p.src, r.src);
          var portOk = r.port === "any" || r.port.indexOf(p.dport) >= 0;
          var protoOk = r.proto === "any" || r.proto === p.proto;
          if (srcOk && portOk && protoOk) hit = r;
        }
        $$('tr[data-r="' + hit.n + '"]', el).forEach(function (tr) { tr.classList.add("hit"); });
        out.className = "out " + (hit.action === "allow" ? "good" : "bad");
        out.textContent = p.label + "\nMatched rule " + hit.n + ": " + hit.action.toUpperCase() + ".\n" + (hit.n === RULES.length ? "No earlier rule matched, so the default deny applies." : hit.why);
      });
    });
  };

  TOOLS.logs = function (el) {
    var LOG = [
      "Dec 18 08:01:12 web01 sshd[2211]: Accepted password for mrivera from 10.1.4.22 port 52144 ssh2",
      "Dec 18 08:03:40 web01 sshd[2230]: Failed password for root from 203.0.113.50 port 40112 ssh2",
      "Dec 18 08:03:42 web01 sshd[2231]: Failed password for root from 203.0.113.50 port 40114 ssh2",
      "Dec 18 08:03:44 web01 sshd[2232]: Failed password for admin from 203.0.113.50 port 40116 ssh2",
      "Dec 18 08:03:46 web01 sshd[2233]: Failed password for admin from 203.0.113.50 port 40118 ssh2",
      "Dec 18 08:03:49 web01 sshd[2234]: Failed password for test from 203.0.113.50 port 40120 ssh2",
      "Dec 18 08:03:51 web01 sshd[2235]: Failed password for oracle from 203.0.113.50 port 40122 ssh2",
      "Dec 18 08:03:53 web01 sshd[2236]: Failed password for user from 203.0.113.50 port 40124 ssh2",
      "Dec 18 08:03:55 web01 sshd[2237]: Failed password for guest from 203.0.113.50 port 40126 ssh2",
      "Dec 18 08:04:10 web01 sshd[2240]: Failed password for jlopez from 198.51.100.7 port 51002 ssh2",
      "Dec 18 08:04:16 web01 sshd[2241]: Failed password for jlopez from 198.51.100.7 port 51004 ssh2",
      "Dec 18 08:04:30 web01 sshd[2245]: Accepted password for admin from 203.0.113.50 port 40130 ssh2",
      "Dec 18 08:06:02 web01 sshd[2260]: Accepted password for jlopez from 10.1.4.31 port 52210 ssh2",
      "Dec 18 08:09:17 web01 sudo: admin : TTY=pts/0 ; PWD=/root ; USER=root ; COMMAND=/bin/cat /etc/shadow"
    ];
    el.innerHTML =
      '<div class="tool"><div class="btns"><button data-m="all">All lines</button><button data-m="fail">Failed logins</button><button data-m="ok">Successful logins</button><button data-m="count">Count failures by IP</button><button data-m="alert">Find brute-force IPs (5+ failures)</button></div>' +
      '<div class="out"></div><p class="cy-note">The log is fictional. IP addresses use the documentation ranges 203.0.113.0/24 and 198.51.100.0/24, which are reserved for examples.</p></div>';
    var out = $(".out", el);
    function show(lines) { out.className = "out"; out.textContent = lines.join("\n") || "(no matching lines)"; }
    $$("[data-m]", el).forEach(function (b) {
      b.addEventListener("click", function () {
        var m = b.getAttribute("data-m");
        if (m === "all") return show(LOG);
        if (m === "fail") return show(LOG.filter(function (l) { return /Failed password/.test(l); }));
        if (m === "ok") return show(LOG.filter(function (l) { return /Accepted /.test(l); }));
        var counts = {};
        LOG.forEach(function (l) {
          var f = /Failed password for \S+ from (\S+)/.exec(l);
          if (f) counts[f[1]] = (counts[f[1]] || 0) + 1;
        });
        var rows = Object.keys(counts).sort(function (a, b2) { return counts[b2] - counts[a]; }).map(function (ip) {
          return ip + ": " + counts[ip] + " failed" + (counts[ip] >= 5 ? "   <-- possible brute force" : "");
        });
        if (m === "count") return show(rows.map(function (r) { return r.replace("   <-- possible brute force", ""); }));
        var alerts = Object.keys(counts).filter(function (ip) { return counts[ip] >= 5; });
        var lines = alerts.map(function (ip) {
          var success = LOG.filter(function (l) { return /Accepted /.test(l) && l.indexOf("from " + ip + " ") >= 0; });
          return ip + " had " + counts[ip] + " failures" + (success.length ? ", then a SUCCESSFUL login. Treat as a likely compromise." : ".");
        });
        out.className = "out warn";
        out.textContent = lines.join("\n") || "No IP reached 5 failures.";
      });
    });
  };

  TOOLS.sqli = function (el) {
    el.innerHTML =
      '<div class="tool"><p class="cy-note">A simulation only. Nothing is sent to a database. Try the classic inputs: <code>\' OR \'1\'=\'1</code> for the username, or <code>admin\'--</code>.</p>' +
      '<div class="row"><label style="flex:1;min-width:160px">Username<input type="text" class="u" value="alice"></label>' +
      '<label style="flex:1;min-width:160px">Password<input type="text" class="p" value="hunter2"></label></div>' +
      '<h4>Vulnerable: the input is pasted into the SQL text</h4><div class="out bad v"></div>' +
      '<h4>Safe: a parameterized query</h4><div class="out good s"></div>' +
      '<div class="btns"><button data-x="1">Load the classic bypass</button><button data-x="2">Load a comment bypass</button><button data-x="0">Reset</button></div></div>';
    var u = $(".u", el), p = $(".p", el), v = $(".v", el), s = $(".s", el);
    function draw() {
      var vq = "SELECT * FROM users WHERE username = '" + u.value + "' AND password = '" + p.value + "';";
      var bypass = /'\s*or\s+'?1'?\s*=\s*'?1|'\s*(--|#)/i.test(u.value + p.value);
      v.textContent = vq + "\n\n" + (bypass ? "Simulated result: the quote closed the text early and the WHERE check was changed or commented out. LOGIN BYPASSED." : "Simulated result: the query checks the password as intended.");
      s.textContent = "SELECT * FROM users WHERE username = ? AND password = ?;\nparameters: [" + JSON.stringify(u.value) + ", " + JSON.stringify(p.value) + "]\n\nSimulated result: the database treats every character of the input as plain text. The quote cannot end the query, so the input can never change its shape.";
    }
    u.addEventListener("input", draw); p.addEventListener("input", draw);
    $$("[data-x]", el).forEach(function (b) {
      b.addEventListener("click", function () {
        var x = b.getAttribute("data-x");
        if (x === "1") { u.value = "' OR '1'='1"; p.value = "anything"; }
        if (x === "2") { u.value = "admin'--"; p.value = "anything"; }
        if (x === "0") { u.value = "alice"; p.value = "hunter2"; }
        draw();
      });
    });
    draw();
  };

  TOOLS.escape = function (el) {
    el.innerHTML =
      '<div class="tool"><label>Something a user typed in a comment box<textarea rows="2" class="tin">&lt;script&gt;alert("hi")&lt;/script&gt;</textarea></label>' +
      '<div class="btns"><button data-s="1">Load a script attack</button><button data-s="2">Load a normal comment</button></div>' +
      '<h4>Unsafe page: the text is pasted into the HTML as-is</h4><div class="out bad a"></div>' +
      '<h4>Safe page: special characters are encoded first</h4><div class="out good b"></div>' +
      '<h4>What a reader sees on the safe page</h4><div class="out c"></div></div>';
    var tin = $(".tin", el), a = $(".a", el), b = $(".b", el), c = $(".c", el);
    function esc2(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;"); }
    function draw() {
      a.textContent = "<p>Comment: " + tin.value + "</p>\n\nThe browser reads the < and > as real HTML tags, so a <script> tag would run.";
      b.textContent = "<p>Comment: " + esc2(tin.value) + "</p>\n\nNow < and > are sent as &lt; and &gt;, which the browser shows as plain text.";
      c.textContent = "Comment: " + tin.value;
    }
    tin.addEventListener("input", draw);
    $$("[data-s]", el).forEach(function (bt) {
      bt.addEventListener("click", function () {
        tin.value = bt.getAttribute("data-s") === "1" ? '<img src="x" onerror="alert(1)">' : "Great lesson, thanks for the clear notes!";
        draw();
      });
    });
    draw();
  };

  TOOLS.pipe = function (el) {
    var DATA = ["alpha 3", "bravo 7", "needle 12", "charlie 3", "delta 9", "bravo 7", "echo 1", "needle 12", "foxtrot 5", "alpha 3"];
    var STAGES = {
      grep: { label: "grep needle", run: function (ls) { return ls.filter(function (l) { return l.indexOf("needle") >= 0; }); } },
      sort: { label: "sort", run: function (ls) { return ls.slice().sort(); } },
      uniq: { label: "uniq -u (keep lines that appear once)", run: function (ls) { var c = {}; ls.forEach(function (l) { c[l] = (c[l] || 0) + 1; }); return ls.filter(function (l) { return c[l] === 1; }); } },
      head: { label: "head -n 3", run: function (ls) { return ls.slice(0, 3); } },
      wc: { label: "wc -l (count lines)", run: function (ls) { return [String(ls.length)]; } }
    };
    el.innerHTML =
      '<div class="tool"><h4>Input file (data.txt)</h4><div class="out">' + DATA.join("\n") + '</div>' +
      '<h4>Build a pipeline: each stage takes the output of the one before it</h4><div class="btns">' +
      Object.keys(STAGES).map(function (k) { return '<button data-st="' + k + '">+ ' + esc(STAGES[k].label) + "</button>"; }).join("") +
      '<button data-st="clear">Clear</button></div><div class="pipeline"></div></div>';
    var pipe = [];
    function draw() {
      var box = $(".pipeline", el), lines = DATA.slice(), html = "";
      if (!pipe.length) html = '<p class="cy-note">No stages yet. Add one above.</p>';
      pipe.forEach(function (k, i) {
        lines = STAGES[k].run(lines);
        html += '<div class="stage"><b>stage ' + (i + 1) + ": " + esc(STAGES[k].label) + "</b><pre>" + esc(lines.join("\n") || "(nothing)") + "</pre></div>";
      });
      box.innerHTML = html;
    }
    $$("[data-st]", el).forEach(function (b) {
      b.addEventListener("click", function () {
        var k = b.getAttribute("data-st");
        if (k === "clear") pipe = []; else pipe.push(k);
        draw();
      });
    });
    draw();
  };

  TOOLS.ssh = function (el) {
    el.innerHTML =
      '<div class="tool"><div class="row"><label style="flex:1;min-width:140px">User<input type="text" class="us" value="wire0"></label>' +
      '<label style="flex:1;min-width:140px">Host<input type="text" class="ho" value="wire.lab"></label>' +
      '<label style="width:110px">Port<input type="number" class="po" value="22" min="1" max="65535"></label></div>' +
      '<label><input type="checkbox" class="ky"> Log in with a private key file</label>' +
      '<label class="kf" style="display:none">Key file name<input type="text" class="kn" value="sshkey.private"></label>' +
      '<div class="out"></div><h4>What each part does</h4><div class="parts"></div></div>';
    var us = $(".us", el), ho = $(".ho", el), po = $(".po", el), ky = $(".ky", el), kn = $(".kn", el), kf = $(".kf", el), out = $(".out", el), parts = $(".parts", el);
    function draw() {
      kf.style.display = ky.checked ? "block" : "none";
      var port = Number(po.value) || 22, cmd = "ssh ";
      var notes = [];
      if (port !== 22) { cmd += "-p " + port + " "; notes.push(["-p " + port, "Connect to port " + port + " instead of the default 22."]); }
      if (ky.checked) { cmd += "-i " + kn.value + " "; notes.push(["-i " + kn.value, "Use this private key instead of a password. Its public half must be in the server's authorized_keys."]); }
      cmd += us.value + "@" + ho.value;
      notes.push([us.value + "@" + ho.value, "Log in as user " + us.value + " on host " + ho.value + ". The server asks for that user's password unless a key works."]);
      out.className = "out good";
      out.textContent = cmd;
      var extra = ky.checked ? "\n\nBefore this works, run chmod 600 " + kn.value + ". SSH refuses a private key that others can read." : "";
      out.textContent += extra;
      parts.innerHTML = "<table><tr><th>part</th><th>meaning</th></tr>" + notes.map(function (n) { return "<tr><td>" + esc(n[0]) + "</td><td style='font-family:inherit'>" + esc(n[1]) + "</td></tr>"; }).join("") + "</table>";
    }
    [us, ho, po, kn].forEach(function (i) { i.addEventListener("input", draw); });
    ky.addEventListener("change", draw);
    draw();
  };

  TOOLS.ports = function (el) {
    var PORTS = [
      [20, "FTP data", "Moves files. Usually sent in clear text."], [21, "FTP control", "File transfer commands. Clear text, so prefer SFTP."],
      [22, "SSH", "Encrypted remote login and file transfer."], [23, "Telnet", "Remote login with NO encryption. Almost never safe."],
      [25, "SMTP", "Sends email between servers."], [53, "DNS", "Turns names like example.com into IP addresses."],
      [67, "DHCP server", "Hands out IP addresses to devices."], [80, "HTTP", "Web pages, without encryption."],
      [110, "POP3", "Downloads email (older, usually clear text)."], [123, "NTP", "Keeps clocks in sync. Matters for log timestamps."],
      [143, "IMAP", "Reads email on a server."], [161, "SNMP", "Monitors network devices. Weak defaults are a common target."],
      [389, "LDAP", "Directory lookups (user accounts)."], [443, "HTTPS", "Web pages, encrypted with TLS."],
      [445, "SMB", "Windows file and printer sharing. A frequent attack target."], [465, "SMTPS", "Sends email encrypted."],
      [3306, "MySQL", "Database. Should never face the internet."], [3389, "RDP", "Windows Remote Desktop. A frequent attack target."],
      [5432, "PostgreSQL", "Database. Should never face the internet."], [8080, "HTTP alternate", "Web apps and proxies, often for testing."]
    ];
    el.innerHTML =
      '<div class="tool"><label>Type a port number<input type="number" class="pn" value="22" min="0" max="65535"></label>' +
      '<div class="out"></div><h4>Common ports</h4><div class="tbl"></div><p class="cy-note">A port is a door number on a computer. Services listen on known ports, and a firewall decides which doors are open to whom.</p></div>';
    var pn = $(".pn", el), out = $(".out", el), tbl = $(".tbl", el);
    tbl.innerHTML = "<table><tr><th>port</th><th>service</th><th>what it is for</th></tr>" + PORTS.map(function (p) { return '<tr data-port="' + p[0] + '"><td>' + p[0] + "</td><td>" + esc(p[1]) + "</td><td style='font-family:inherit'>" + esc(p[2]) + "</td></tr>"; }).join("") + "</table>";
    function draw() {
      var n = Number(pn.value);
      $$("tr[data-port]", el).forEach(function (tr) { tr.classList.toggle("hit", Number(tr.getAttribute("data-port")) === n); });
      var hit = PORTS.filter(function (p) { return p[0] === n; })[0];
      out.className = "out " + (hit ? "good" : "warn");
      out.textContent = hit ? "Port " + n + " is usually " + hit[1] + ": " + hit[2] : "Not on this short list. Ports 0-1023 are the well-known ones; 1024-65535 are used by apps and for outgoing connections.";
    }
    pn.addEventListener("input", draw); draw();
  };

  // ---------- generic behaviour ----------
  function initTabs() {
    $$("[data-tabs]").forEach(function (box) {
      var btns = $$("[data-tab]", box), panels = $$("[data-panel]", box);
      function show(k) {
        btns.forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-tab") === k); });
        panels.forEach(function (p) { p.classList.toggle("on", p.getAttribute("data-panel") === k); });
      }
      btns.forEach(function (b) { b.addEventListener("click", function () { show(b.getAttribute("data-tab")); }); });
      if (btns.length) show(btns[0].getAttribute("data-tab"));
    });
  }

  function initQuizzes() {
    var n = 0;
    $$('script[type="application/json"][data-quiz]').forEach(function (s) {
      var qs = JSON.parse(s.textContent), set = document.createElement("div");
      set.className = "quizset";
      var id = "qz" + (++n);
      set.innerHTML = '<h3 style="margin-top:0">' + esc(s.getAttribute("data-quiz")) + '</h3>' + qs.map(function (x, i) {
        return '<div class="cy-quiz" data-i="' + i + '"><p class="q">' + (i + 1) + ". " + esc(x.q) + "</p>" +
          x.choices.map(function (c, j) { return '<label><input type="radio" name="' + id + "-" + i + '" value="' + j + '"> ' + esc(c) + "</label>"; }).join("") +
          '<div class="cy-fb" aria-live="polite"></div></div>';
      }).join("") + '<div class="cy-row"><button class="cy-btn go" type="button" data-check>Check my answers</button><button class="cy-btn" type="button" data-retry>Try again</button><span class="qscore"></span></div>';
      s.parentNode.insertBefore(set, s.nextSibling);
      s.parentNode.removeChild(s);
      $("[data-check]", set).addEventListener("click", function () {
        var right = 0;
        qs.forEach(function (x, i) {
          var card = $('[data-i="' + i + '"]', set), pick = $('input[name="' + id + "-" + i + '"]:checked', card), fb = $(".cy-fb", card);
          if (!pick) { fb.innerHTML = '<span class="cy-warn">Pick an answer first.</span>'; return; }
          if (Number(pick.value) === x.answer) { right++; fb.innerHTML = '<span class="cy-ok">Correct.</span> ' + esc(x.why); }
          else { fb.innerHTML = '<span class="cy-bad">Not quite.</span> Correct answer: <b>' + esc(x.choices[x.answer]) + "</b>. " + esc(x.why); }
        });
        $(".qscore", set).textContent = right + " of " + qs.length + " correct" + (right === qs.length ? " - well done!" : "");
      });
      $("[data-retry]", set).addEventListener("click", function () {
        $$("input[type=radio]", set).forEach(function (r) { r.checked = false; });
        $$(".cy-fb", set).forEach(function (f) { f.innerHTML = ""; });
        $(".qscore", set).textContent = "";
      });
    });
  }

  function initTools() {
    $$("[data-tool]").forEach(function (el) {
      var fn = TOOLS[el.getAttribute("data-tool")];
      if (fn) fn(el);
    });
  }

  function initFlagsets() {
    $$(".flagset").forEach(function (set) {
      var flags = $$(".flag", set), count = $(".flagcount", set), out = $(".flagout", set);
      function update() { if (count) count.textContent = "Red flags found: " + $$(".flag.found", set).length + " of " + flags.length; }
      flags.forEach(function (f) {
        f.addEventListener("click", function () {
          f.classList.add("found");
          if (out) out.innerHTML = "<b style='color:var(--amber)'>" + esc(f.textContent) + ":</b> " + esc(f.getAttribute("data-note"));
          update();
        });
      });
      update();
    });
  }

  document.addEventListener("click", function (e) {
    var t = e.target;
    // clickable diagram parts
    var hot = t.closest ? t.closest("[data-cap]") : null;
    if (hot) {
      var fig = hot.closest(".figure");
      if (fig) {
        $$("[data-cap].on", fig).forEach(function (x) { x.classList.remove("on"); });
        hot.classList.add("on");
        var live = $(".figcap-live", fig);
        if (live) live.innerHTML = "<b>" + esc(hot.getAttribute("data-title") || "") + "</b> " + esc(hot.getAttribute("data-cap"));
      }
      return;
    }
    // flip cards
    var fc = t.closest ? t.closest(".fc") : null;
    if (fc) { fc.classList.toggle("open"); return; }
    // reveal boxes
    var rb = t.closest ? t.closest("[data-reveal]") : null;
    if (rb) { rb.parentNode.classList.toggle("open"); return; }
  });

  function ready(fn) { if (document.readyState !== "loading") fn(); else document.addEventListener("DOMContentLoaded", fn); }
  ready(function () {
    initTabs();
    initQuizzes();
    initTools();
    initFlagsets();
  });
})();
