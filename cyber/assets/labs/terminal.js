/* Lab: Linux Terminal. A simulated shell over a made-up filesystem. It runs only in this browser. */
CYBER.register({
  render: function (el, api) {
    var LOG = [];
    for (var i = 1; i <= 30; i++) {
      LOG.push("[INFO] request " + i + " served in " + (i * 7 % 13 + 4) + "ms");
      if (i === 17) LOG.push("[DEBUG] FLAG 2: SCS{grep_finds_the_needle}");
    }
    var FS = { type: "dir", children: {
      etc: { type: "dir", children: { motd: { type: "file", content: "Welcome to lab-target. Authorized practice only. Everything here is made up." } } },
      var: { type: "dir", children: { log: { type: "dir", children: { "app.log": { type: "file", content: LOG.join("\n") } } } } },
      home: { type: "dir", children: { student: { type: "dir", children: {
        notes: { type: "dir", children: { "todo.txt": { type: "file", content: "1. Finish the Unit 3 quiz.\n2. Ask about the lab report.\n3. Back up the project folder." } } },
        ".vault": { type: "dir", children: { "keep.txt": { type: "file", content: "Nice work. Flag 1: SCS{ls_dash_a_shows_hidden}" } } },
        "encoded.txt": { type: "file", content: "U0NTe2RlY29kZV9iZWZvcmVfeW91X2d1ZXNzfQ==" }
      } } } }
    } };
    // Hashes of the three flags, so the lab checks answers without storing them as plain text.
    var FLAGS = {
      flag1: { h: "895e750b832f50e406e896a4ce07045ef836cdea1538058d538033af75ae967f", label: "Flag 1 (hidden files)" },
      flag2: { h: "43813869d86dd7224307897da5a9770e5e74898e003660d6331cabc19f680c85", label: "Flag 2 (grep)" },
      flag3: { h: "db6bf4ae8e1a75cbe0c18bcd6370821bb405d99926e09bf1c6b80e9e10451c1e", label: "Flag 3 (decode)" }
    };
    var found = {};
    var cwd = ["home", "student"];

    function resolve(path) {
      var base;
      if (path === "~" || path.indexOf("~/") === 0) { base = ["home", "student"]; path = path.slice(1); }
      else base = path.charAt(0) === "/" ? [] : cwd.slice();
      path.split("/").forEach(function (seg) {
        if (!seg || seg === ".") return;
        if (seg === "..") base.pop(); else base.push(seg);
      });
      var node = FS;
      for (var k = 0; k < base.length; k++) {
        if (!node.children || !node.children[base[k]]) return null;
        node = node.children[base[k]];
      }
      return { node: node, parts: base };
    }
    function abs(parts) { return "/" + parts.join("/"); }
    function shownCwd() { return cwd.join("/") === "home/student" ? "~" : abs(cwd); }

    el.innerHTML =
      '<h2>Linux Terminal</h2>' +
      '<p class="cy-lead">Most servers run Linux, and most security work happens in a terminal. This is a simulated shell. You can type commands in it, but it does not run on any real computer.</p>' +
      '<h3>Commands you can use</h3>' +
      '<table class="cy-table"><tr><th>Command</th><th>What it does</th></tr>' +
        '<tr><td><code>help</code></td><td>List these commands</td></tr>' +
        '<tr><td><code>pwd</code></td><td>Show the folder you are in</td></tr>' +
        '<tr><td><code>ls</code> and <code>ls -a</code></td><td>List files. <code>-a</code> also shows hidden files (names that start with a dot)</td></tr>' +
        '<tr><td><code>cd folder</code></td><td>Change folder. <code>cd ..</code> goes up one level</td></tr>' +
        '<tr><td><code>cat file</code></td><td>Show a file</td></tr>' +
        '<tr><td><code>grep word file</code></td><td>Show only the lines that contain the word</td></tr>' +
        '<tr><td><code>base64 -d file</code></td><td>Decode a Base64 file</td></tr>' +
        '<tr><td><code>find name</code></td><td>Search for a file name from here</td></tr>' +
        '<tr><td><code>whoami</code></td><td>Show the user you are logged in as</td></tr>' +
        '<tr><td><code>submit SCS{...}</code></td><td>Submit a flag you found</td></tr>' +
        '<tr><td><code>clear</code></td><td>Clear the screen</td></tr></table>' +
      '<h3>Missions</h3>' +
      '<ol class="cy-steps"><li><strong>Flag 1:</strong> something is hiding in your home folder. Use <code>ls -a</code>, then look inside.</li>' +
        '<li><strong>Flag 2:</strong> the server log has one line that is not ordinary. Use <code>grep</code> with a word from the flag label, such as <code>grep FLAG /var/log/app.log</code>.</li>' +
        '<li><strong>Flag 3:</strong> <code>encoded.txt</code> is Base64. Decode it with <code>base64 -d encoded.txt</code>.</li></ol>' +
      '<div class="cy-panel dark" style="padding:0;overflow:hidden">' +
        '<div id="tm-out" style="height:330px;overflow:auto;padding:14px;color:#bfe9d6;font:14px/1.5 var(--mono);white-space:pre-wrap"></div>' +
        '<div style="display:flex;gap:8px;align-items:center;padding:10px 14px;border-top:1px solid #2b3f57;font:15px var(--mono)">' +
          '<span id="tm-prompt" style="color:#5ee6a8;white-space:nowrap"></span>' +
          '<input id="tm-in" autocomplete="off" spellcheck="false" style="flex:1;background:transparent;border:0;color:#e6edf5;font:15px var(--mono);outline:none" placeholder="type a command, then Enter">' +
        '</div></div>' +
      '<div class="cy-row" style="margin-top:12px"><span class="cy-note" id="tm-score"></span></div>';

    var out = document.getElementById("tm-out");
    var input = document.getElementById("tm-in");
    var prompt = document.getElementById("tm-prompt");
    function say(text) { out.textContent += text + "\n"; out.scrollTop = out.scrollHeight; }
    function setPrompt() { prompt.textContent = "student@lab-target:" + shownCwd() + "$"; }
    function score() {
      var n = Object.keys(found).length;
      document.getElementById("tm-score").textContent = n + " of 3 flags found.";
    }
    say("lab-target login: student (simulated). Type help to begin.");
    setPrompt();

    function list(dir, showAll) {
      return Object.keys(dir.children).filter(function (n) { return showAll || n.charAt(0) !== "."; }).sort()
        .map(function (n) { return dir.children[n].type === "dir" ? n + "/" : n; }).join("  ");
    }

    function run(line) {
      var parts = line.trim().split(/\s+/);
      var cmd = parts[0], args = parts.slice(1);
      if (!cmd) return;
      if (cmd === "help") return say("Commands: help, pwd, ls [-a] [folder], cd folder, cat file, grep word file, base64 -d file, find name, echo text, whoami, submit SCS{...}, clear");
      if (cmd === "clear") { out.textContent = ""; return; }
      if (cmd === "whoami") return say("student");
      if (cmd === "pwd") return say(abs(cwd));
      if (cmd === "echo") return say(args.join(" "));
      if (cmd === "ls") {
        var showAll = args.indexOf("-a") !== -1;
        var target = args.filter(function (a) { return a !== "-a"; })[0];
        var r = target ? resolve(target) : resolve(".");
        if (!r) return say("ls: cannot access '" + target + "': No such file or directory");
        if (r.node.type !== "dir") return say(target);
        return say(list(r.node, showAll) || "(empty)");
      }
      if (cmd === "cd") {
        var t = args[0] || "~";
        var rr = resolve(t);
        if (!rr) return say("cd: no such folder: " + t);
        if (rr.node.type !== "dir") return say("cd: not a folder: " + t);
        cwd = rr.parts; setPrompt(); return;
      }
      if (cmd === "cat") {
        if (!args[0]) return say("cat: missing file name");
        var cf = resolve(args[0]);
        if (!cf) return say("cat: " + args[0] + ": No such file or directory");
        if (cf.node.type !== "file") return say("cat: " + args[0] + ": is a directory");
        return say(cf.node.content);
      }
      if (cmd === "grep") {
        if (args.length < 2) return say("usage: grep word file");
        var word = args[0], gf = resolve(args[1]);
        if (!gf) return say("grep: " + args[1] + ": No such file or directory");
        if (gf.node.type !== "file") return say("grep: " + args[1] + ": is a directory");
        var hits = gf.node.content.split("\n").filter(function (l) { return l.indexOf(word) !== -1; });
        return say(hits.length ? hits.join("\n") : "(no matching lines)");
      }
      if (cmd === "base64") {
        if (args[0] !== "-d" || !args[1]) return say("usage: base64 -d file");
        var bf = resolve(args[1]);
        if (!bf) return say("base64: " + args[1] + ": No such file or directory");
        try { return say(atob(bf.node.content.trim())); } catch (e) { return say("base64: invalid input"); }
      }
      if (cmd === "find") {
        if (!args[0]) return say("usage: find name");
        var hitsF = [];
        (function walk(node, path) {
          if (!node.children) return;
          Object.keys(node.children).forEach(function (n) {
            var p = path + "/" + n;
            if (n.indexOf(args[0]) !== -1) hitsF.push(p);
            walk(node.children[n], p);
          });
        })(resolve(".").node, abs(cwd));
        return say(hitsF.length ? hitsF.join("\n") : "(nothing found)");
      }
      if (cmd === "submit") {
        var flag = args.join(" ").trim();
        if (!flag) return say("usage: submit SCS{...}");
        api.sha256(flag).then(function (h) {
          var key = Object.keys(FLAGS).filter(function (k) { return FLAGS[k].h === h; })[0];
          if (!key) { say("Not a valid flag. Keep looking."); return; }
          if (found[key]) { say(FLAGS[key].label + " was already submitted."); return; }
          found[key] = true;
          say("Accepted: " + FLAGS[key].label + ".");
          api.done(key);
          score();
        });
        return;
      }
      say(cmd + ": command not found. Type help for the list.");
    }

    input.addEventListener("keydown", function (e) {
      if (e.key !== "Enter") return;
      var line = input.value;
      say(prompt.textContent + " " + line);
      input.value = "";
      run(line);
    });
    input.focus();
    score();
  }
});
