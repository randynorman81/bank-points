/* Lab: SSH Wire Levels. A simulated remote host named wire.lab. Nothing here connects to a real server, and ssh to any other host is refused. */
CYBER.register({
  render: function (el, api) {
    var HOST = "wire.lab";
    // PASS[n] is the password for user wireN. Each password is found in the level before it (PASS[0] is given on the page).
    var PASS = ["start", "Rb7kQe2Lm9", "vT4nWq8Zc3", "Hx6pDs1Yfa", "Kj2mQw9Nt5", "Ld8gRa3Vbe", "Mp5tXc7Hwo", "Zq1eUk6Sgi", "Fy9wBn4Jdu", "Ta3oEr8Lpc", "Gn7hCv2Mxk"];
    var KEY_TEXT = "-----BEGIN SIM KEY-----\nwire11-key-7731\n-----END SIM KEY-----\n";
    var WORDS = ["alpha", "bravo", "cedar", "delta", "ember", "fjord", "gravel", "harbor", "iris", "juniper", "kettle", "lumen", "meadow", "nickel", "orbit", "pebble", "quartz", "river", "sable", "tundra"];
    var LEVEL_INFO = [
      ["wire1", "Read the readme in your home folder.", "cat"],
      ["wire2", "The password is in a file named with a single dash.", "special file names (./-)"],
      ["wire3", "The file name has spaces in it.", "quoting file names"],
      ["wire4", "The file is hidden. Plain ls will not show it.", "ls -a"],
      ["wire5", "One readable file is hidden among many binary ones.", "file and * wildcards"],
      ["wire6", "Somewhere in your home folder, one file is exactly 33 bytes. Search by size.", "find -size"],
      ["wire7", "This file is somewhere on the server, not in your home.", "find / (search the whole server)"],
      ["wire8", "One line in a big data file is marked by a word.", "grep"],
      ["wire9", "The password is the one line that appears only once.", "sort and uniq -u"],
      ["wire10", "The password is inside binary data. Find the readable runs.", "strings and grep, pipes"],
      ["wire11", "No password: log in with the private key in your home folder.", "ssh -i, chmod 600"]
    ];

    function word(i) { return WORDS[i % WORDS.length] + ((i * 7) % 97); }
    function f(text, mode) { return { type: "file", content: text, mode: mode || "644" }; }
    function d(children) { return { type: "dir", children: children, mode: "755" }; }
    // Pads text with spaces so the whole file (including its final newline) is exactly n bytes.
    function sized(text, n) { return text + " ".repeat(Math.max(0, n - 1 - text.length)) + "\n"; }
    function lineOfLength(i, n) { var s = word(i); while (s.length < n - 1) s += "."; return s.slice(0, n - 1) + "\n"; }

    function inhereWire4() {
      var c = {};
      for (var i = 0; i < 10; i++) {
        c["file0" + i] = i === 7 ? f("The password for wire5 is " + PASS[5] + "\n") : f("\x00\x01\x7f" + word(i) + "\x03\x04\x02");
      }
      return c;
    }
    function inhereWire5() {
      var c = {}, lens = [12, 18, 21, 40, 44, 47, 9, 14, 25, 36, 50, 17];
      for (var i = 0; i < 12; i++) {
        var name = "file" + (i < 10 ? "0" : "") + i;
        c[name] = f(i === 5 ? sized("Password for wire6: " + PASS[6], 33) : lineOfLength(i, lens[i]));
      }
      return c;
    }
    function linesWire7() {
      var out = [];
      for (var i = 0; i < 30; i++) out.push(i === 14 ? "millionth " + PASS[8] : word(i) + " " + ((i * 3) % 50));
      return out.join("\n") + "\n";
    }
    function linesWire8() {
      var tokens = [];
      for (var i = 0; i < 20; i++) tokens.push("x" + word(i));
      var all = tokens.concat(tokens, [PASS[9]]);
      // Shuffle with a fixed permutation so the unique line is not at the top or bottom.
      return all.map(function (v, i) { return { v: v, k: (i * 37) % all.length }; })
        .sort(function (a, b) { return a.k - b.k; }).map(function (o) { return o.v; }).join("\n") + "\n";
    }
    function binWire9() {
      return "\x00\x01ab\x02\x03=== " + PASS[10] + "\x04\x05zz\x06kl\x07\x01\x02xyz\x03\x00";
    }

    var ROOT = d({
      home: d({
        wire0: d({ readme: f("Welcome to wire.lab.\nThe password for wire1 is " + PASS[1] + "\n") }),
        wire1: d({ "-": f("The password for wire2 is " + PASS[2] + "\n") }),
        wire2: d({ "spaces in this filename": f("The password for wire3 is " + PASS[3] + "\n") }),
        wire3: d({ ".hidden": f("The password for wire4 is " + PASS[4] + "\n"), notes: f("Nothing interesting here.\n") }),
        wire4: d({ inhere: d(inhereWire4()) }),
        wire5: d({ inhere: d(inhereWire5()) }),
        wire6: d({ readme: f("Nothing to read here. The next password is somewhere on this server.\n") }),
        wire7: d({ "data.txt": f(linesWire7()) }),
        wire8: d({ "data.txt": f(linesWire8()) }),
        wire9: d({ "data.bin": f(binWire9()) }),
        wire10: d({
          readme: f("Log in as wire11 with the key in this folder. SSH refuses a private key that other users can read.\n"),
          "sshkey.private": f(KEY_TEXT, "644")
        }),
        wire11: d({ congrats: f("Well done. Flag: SCS{ssh_key_login_works}\n") })
      }),
      srv: d({ store: d({ "notes.txt": f(sized("Password for wire7: " + PASS[7], 46)), "log.txt": f("service started\nservice stopped\n") }) }),
      var: d({ tmp: d({ readme: f("x\n") }) })
    });

    // ---------- paths ----------
    function norm(S, p) {
      var parts;
      if (p === "~" || p.indexOf("~/") === 0) { parts = ["home", S.user]; p = p.slice(1); }
      else parts = p.charAt(0) === "/" ? [] : S.cwd.slice();
      p.split("/").forEach(function (seg) {
        if (!seg || seg === ".") return;
        if (seg === "..") parts.pop(); else parts.push(seg);
      });
      return parts;
    }
    function nodeAt(parts) {
      var n = ROOT;
      for (var i = 0; i < parts.length; i++) {
        if (!n.children || !n.children[parts[i]]) return null;
        n = n.children[parts[i]];
      }
      return n;
    }
    function ownerOf(parts) { return parts[0] === "home" && parts[1] ? parts[1] : "root"; }
    function modeStr(m, isDir) {
      var s = isDir ? "d" : "-";
      for (var i = 0; i < 3; i++) {
        var v = Number(m.charAt(i));
        s += (v & 4 ? "r" : "-") + (v & 2 ? "w" : "-") + (v & 1 ? "x" : "-");
      }
      return s;
    }

    // ---------- the shell ----------
    var sessions = [];   // logins stacked on top of each other: {user, cwd}
    var pending = null;  // {user, n} while waiting for a password
    function cur() { return sessions.length ? sessions[sessions.length - 1] : null; }
    function promptText() {
      var S = cur();
      if (!S) return "student@local:~$ ";
      var shown = S.cwd.join("/") === "home/" + S.user ? "~" : "/" + S.cwd.join("/");
      return S.user + "@" + HOST + ":" + shown + "$ ";
    }

    // Splits "a b | c d" into ["a b ", " c d"], ignoring | inside quotes.
    function splitPipes(line) {
      var parts = [], cur2 = "", q = null;
      for (var i = 0; i < line.length; i++) {
        var c = line.charAt(i);
        if (q) { if (c === q) q = null; cur2 += c; continue; }
        if (c === '"' || c === "'") { q = c; cur2 += c; continue; }
        if (c === "|") { parts.push(cur2); cur2 = ""; continue; }
        cur2 += c;
      }
      parts.push(cur2);
      return parts;
    }
    // Splits one command into words. Handles "quoted words" and escaped spaces.
    function words(s) {
      var out = [], cur2 = "", q = null, has = false;
      for (var i = 0; i < s.length; i++) {
        var c = s.charAt(i);
        if (q) {
          if (c === q) q = null;
          else if (c === "\\" && q === '"' && i + 1 < s.length) cur2 += s.charAt(++i);
          else cur2 += c;
          has = true; continue;
        }
        if (c === '"' || c === "'") { q = c; has = true; continue; }
        if (c === "\\" && i + 1 < s.length) { cur2 += s.charAt(++i); has = true; continue; }
        if (/\s/.test(c)) { if (has) { out.push(cur2); cur2 = ""; has = false; } continue; }
        cur2 += c; has = true;
      }
      if (has) out.push(cur2);
      return out;
    }
    // Expands * in a word against the files in its folder. Hidden files only match a pattern that starts with a dot.
    function expandGlobs(S, args) {
      var out = [];
      args.forEach(function (a) {
        if (a.indexOf("*") < 0) { out.push(a); return; }
        var slash = a.lastIndexOf("/");
        var dirStr = slash >= 0 ? (a.slice(0, slash) || "/") : ".";
        var pat = slash >= 0 ? a.slice(slash + 1) : a;
        var node = nodeAt(norm(S, dirStr));
        if (!node || node.type !== "dir") { out.push(a); return; }
        var re = new RegExp("^" + pat.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*") + "$");
        var names = Object.keys(node.children).filter(function (n) {
          return re.test(n) && (n.charAt(0) !== "." || pat.charAt(0) === ".");
        }).sort();
        if (!names.length) { out.push(a); return; }
        names.forEach(function (n) { out.push(slash >= 0 ? (dirStr === "/" ? "/" : dirStr + "/") + n : n); });
      });
      return out;
    }
    // Text from the named files, or from the pipe input when no file is named.
    function textFrom(S, files, input) {
      if (!files.length) return { text: input || "" };
      var txt = "";
      for (var i = 0; i < files.length; i++) {
        if (files[i] === "-") { txt += input || ""; continue; }
        var node = nodeAt(norm(S, files[i]));
        if (!node) return { err: "cannot open '" + files[i] + "': No such file or directory" };
        if (node.type !== "file") return { err: files[i] + ": Is a directory" };
        txt += node.content;
      }
      return { text: txt };
    }
    function lines(text) { var a = text.split("\n"); if (a.length && a[a.length - 1] === "") a.pop(); return a; }

    var COMMANDS = {
      help: function () {
        return { out: "Commands: help, pwd, cd, ls [-a] [-l], cat, file, find, grep, sort, uniq -u, strings, chmod, echo, whoami, ssh, exit, clear" };
      },
      pwd: function (a, input, S) { return { out: "/" + S.cwd.join("/") }; },
      whoami: function (a, input, S) { return { out: S.user }; },
      echo: function (a) { return { out: a.join(" ") }; },
      cd: function (a, input, S) {
        var target = a[0] || "~";
        var parts = norm(S, target), node = nodeAt(parts);
        if (!node) return { err: "cd: " + target + ": No such file or directory" };
        if (node.type !== "dir") return { err: "cd: " + target + ": Not a directory" };
        S.cwd = parts;
        return { out: "" };
      },
      ls: function (a, input, S) {
        var all = a.indexOf("-a") >= 0, long = a.indexOf("-l") >= 0;
        var targets = a.filter(function (x) { return x.charAt(0) !== "-"; });
        var target = targets[0] || ".";
        var parts = norm(S, target), node = nodeAt(parts);
        if (!node) return { err: "ls: cannot access '" + target + "': No such file or directory" };
        function line(name, child, childParts) {
          if (!long) return name;
          var isDir = child.type === "dir";
          return modeStr(child.mode || "644", isDir) + " 1 " + ownerOf(childParts) + " " + ownerOf(childParts) + " " +
            (isDir ? 4096 : child.content.length) + " " + name;
        }
        if (node.type === "file") return { out: line(target, node, parts) };
        var names = Object.keys(node.children).filter(function (n) { return all || n.charAt(0) !== "."; }).sort();
        return { out: names.map(function (n) { return line(n, node.children[n], parts.concat([n])); }).join("\n") };
      },
      cat: function (a, input, S) {
        var files = a.filter(function (x) { return x !== "-" || input !== null; });
        var r = textFrom(S, files.length ? files : [], input);
        if (!files.length && input === null) return { out: "" };
        return r.err ? { err: "cat: " + r.err } : { out: r.text };
      },
      file: function (a, input, S) {
        if (!a.length) return { err: "file: missing file operand" };
        var res = [];
        for (var i = 0; i < a.length; i++) {
          var node = nodeAt(norm(S, a[i]));
          if (!node) return { err: "file: " + a[i] + ": No such file or directory" };
          if (node.type === "dir") { res.push(a[i] + ": directory"); continue; }
          var binary = /[\x00-\x08\x0e-\x1f\x7f-\uffff]/.test(node.content);
          res.push(a[i] + ": " + (binary ? "data" : "ASCII text"));
        }
        return { out: res.join("\n") };
      },
      find: function (a, input, S) {
        var root = ".", sizeWant = null, namePat = null;
        for (var i = 0; i < a.length; i++) {
          if (a[i] === "-size") { sizeWant = Number(String(a[++i]).replace(/c$/, "")); }
          else if (a[i] === "-name") { namePat = a[++i]; }
          else root = a[i];
        }
        var rootNode = nodeAt(norm(S, root));
        if (!rootNode) return { err: "find: '" + root + "': No such file or directory" };
        var re = namePat ? new RegExp("^" + namePat.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*") + "$") : null;
        var hits = [];
        (function walk(node, shown, parts) {
          var name = parts.length ? parts[parts.length - 1] : "";
          var ok = true;
          if (parts.length) {
            if (re && !re.test(name)) ok = false;
            if (sizeWant !== null && (node.type !== "file" || node.content.length !== sizeWant)) ok = false;
          }
          if (ok && (parts.length || (sizeWant === null && !re))) hits.push(shown);
          if (node.type === "dir") {
            Object.keys(node.children).sort().forEach(function (n) {
              var childShown = shown === "/" ? "/" + n : (shown.slice(-1) === "/" ? shown + n : shown + "/" + n);
              walk(node.children[n], childShown, parts.concat([n]));
            });
          }
        })(rootNode, root, norm(S, root));
        return { out: hits.join("\n") };
      },
      grep: function (a, input, S) {
        var pat = null, files = [];
        a.forEach(function (x) { if (x.charAt(0) === "-" && x.length > 1) return; if (pat === null) pat = x; else files.push(x); });
        if (pat === null) return { err: "grep: no pattern given" };
        var t = textFrom(S, files, input);
        if (t.err) return { err: "grep: " + t.err };
        return { out: lines(t.text).filter(function (l) { return l.indexOf(pat) >= 0; }).join("\n") };
      },
      sort: function (a, input, S) {
        var files = a.filter(function (x) { return x.charAt(0) !== "-"; });
        var t = textFrom(S, files, input);
        if (t.err) return { err: "sort: " + t.err };
        return { out: lines(t.text).sort().join("\n") };
      },
      uniq: function (a, input, S) {
        var files = a.filter(function (x) { return x.charAt(0) !== "-"; });
        var t = textFrom(S, files, input);
        if (t.err) return { err: "uniq: " + t.err };
        var ls = lines(t.text), count = {};
        ls.forEach(function (l) { count[l] = (count[l] || 0) + 1; });
        var onlyOnce = a.indexOf("-u") >= 0;
        var keep = [];
        ls.forEach(function (l, i) {
          if (i > 0 && ls[i - 1] === l) return;      // only the first of each run
          if (onlyOnce ? count[l] === 1 : true) keep.push(l);
        });
        return { out: keep.join("\n") };
      },
      strings: function (a, input, S) {
        var files = a.filter(function (x) { return x.charAt(0) !== "-"; });
        var t = textFrom(S, files, input);
        if (t.err) return { err: "strings: " + t.err };
        var runs = t.text.match(/[\x20-\x7e]{4,}/g) || [];
        return { out: runs.join("\n") };
      },
      chmod: function (a, input, S) {
        if (a.length < 2 || !/^[0-7]{3}$/.test(a[0])) return { err: "chmod: usage: chmod 600 FILE" };
        var parts = norm(S, a[1]), node = nodeAt(parts);
        if (!node) return { err: "chmod: cannot access '" + a[1] + "': No such file or directory" };
        if (ownerOf(parts) !== S.user) return { err: "chmod: changing permissions of '" + a[1] + "': Operation not permitted" };
        node.mode = a[0];
        return { out: "" };
      }
    };

    // ---------- logins ----------
    function pushLogin(user) {
      var n = Number(user.slice(4));
      sessions.push({ user: user, cwd: ["home", user] });
      if (n >= 1) { api.done("w" + n); paint(); }
      return "Welcome to " + HOST + ". You are logged in as " + user + ". Type help for commands. Type exit to go back one level.";
    }
    function sshCmd(args) {
      var keyPath = null, target = null;
      for (var i = 0; i < args.length; i++) {
        if (args[i] === "-i") keyPath = args[++i];
        else target = args[i];
      }
      if (!target || target.indexOf("@") < 0) return "usage: ssh [-i keyfile] user@" + HOST;
      var bits = target.split("@"), user = bits[0], host = bits[1];
      if (host !== HOST) return "ssh: Could not resolve hostname " + host + ": Name or service not known. (This lab only reaches " + HOST + ".)";
      var m = /^wire(\d+)$/.exec(user);
      if (!m || Number(m[1]) > 11) return user + "@" + HOST + ": Permission denied (publickey,password).";
      var n = Number(m[1]);
      var S = cur(), msg = "";
      if (keyPath) {
        var kn = S ? nodeAt(norm(S, keyPath)) : null;
        if (!kn || kn.type !== "file") {
          msg += "Warning: Identity file " + keyPath + " not accessible: No such file or directory.\n";
        } else if (kn.mode !== "600" && kn.mode !== "400") {
          msg += "@         WARNING: UNPROTECTED PRIVATE KEY FILE!          @\n" +
            "Permissions " + kn.mode + " for '" + keyPath + "' are too open.\n" +
            "It is required that your private key files are NOT accessible by others.\n" +
            "This private key will be ignored.\n";
        } else if (user === "wire11" && kn.content.indexOf("wire11-key-7731") >= 0) {
          return msg + pushLogin(user);
        } else {
          return msg + "Permission denied (publickey).";
        }
      }
      pending = { user: user, n: n };
      return msg.replace(/\n$/, "");   // the password prompt itself shows in the prompt line below the terminal
    }

    // ---------- the page ----------
    el.innerHTML =
      '<h2>SSH Wire Levels</h2>' +
      '<p class="cy-lead">SSH is how people log in to a remote computer. Attackers use the same skills: find a password somewhere on the server, log in, and keep going. Wargame sites such as OverTheWire use this idea, with one password per level. This lab does the same on a simulated host called <code class="cy-code">wire.lab</code>. It never connects to any real server.</p>' +
      '<h3>Start here</h3>' +
      '<ol class="cy-steps"><li>In the terminal below, type <code class="cy-code">ssh wire0@wire.lab</code> and press Enter.</li>' +
        '<li>At the password prompt, type <code class="cy-code">start</code> and press Enter. (Passwords do not show on screen.)</li>' +
        '<li>Find the password for wire1 and log in as it: <code class="cy-code">ssh wire1@wire.lab</code>. Each login stacks on top of the last one. Type <code class="cy-code">exit</code> to go back a level.</li></ol>' +
      '<h3>SSH basics</h3>' +
      '<table class="cy-table"><tr><th>Command</th><th>What it does</th></tr>' +
        '<tr><td><code>ssh user@host</code></td><td>Log in to a computer as a user. It asks for that user\'s password.</td></tr>' +
        '<tr><td><code>ssh -i keyfile user@host</code></td><td>Log in with a private key file instead of a password.</td></tr>' +
        '<tr><td><code>chmod 600 file</code></td><td>Set who can read or write a file. SSH refuses a private key that other users can read, so keys need 600.</td></tr>' +
        '<tr><td><code>exit</code></td><td>Close this login and go back one level.</td></tr></table>' +
      '<h3>Levels</h3>' +
      '<table class="cy-table" id="ssh-levels"><tr><th>Login</th><th>Hint</th><th>Skill</th><th></th></tr>' +
        LEVEL_INFO.map(function (r, i) {
          return '<tr data-lv="' + (i + 1) + '"><td><code>' + r[0] + '</code></td><td>' + api.esc(r[1]) + '</td><td>' + api.esc(r[2]) + '</td><td class="lv-st"></td></tr>';
        }).join("") +
      '</table>' +
      '<h3>Terminal</h3>' +
      '<div class="cy-panel dark" style="padding:0;overflow:hidden">' +
        '<div id="sh-out" style="height:360px;overflow:auto;padding:14px;color:#bfe9d6;font:14px/1.5 var(--mono);white-space:pre-wrap"></div>' +
        '<div style="display:flex;gap:8px;align-items:center;padding:10px 14px;border-top:1px solid #2b3f57;font:15px var(--mono)">' +
          '<span id="sh-prompt" style="color:#5ee6a8;white-space:nowrap"></span>' +
          '<input id="sh-in" autocomplete="off" spellcheck="false" style="flex:1;background:transparent;border:0;color:#e6edf5;font:15px var(--mono);outline:none" placeholder="type a command, then Enter">' +
        '</div></div>' +
      '<p class="cy-note">Stuck on a level? Use <code class="cy-code">ls -a</code> and <code class="cy-code">cat</code> on every file you see. Type <code class="cy-code">help</code> after you log in to see the commands.</p>';

    function paint() {
      document.querySelectorAll("#ssh-levels tr[data-lv]").forEach(function (tr) {
        var n = Number(tr.getAttribute("data-lv"));
        tr.querySelector(".lv-st").innerHTML = api.isDone("w" + n) ? '<span class="cy-ok">done</span>' : "";
      });
    }
    paint();

    var out = document.getElementById("sh-out");
    var input = document.getElementById("sh-in");
    var prompt = document.getElementById("sh-prompt");
    function say(t) { if (!t) return; out.textContent += t + "\n"; out.scrollTop = out.scrollHeight; }
    function setPrompt() { prompt.textContent = pending ? pending.user + "@" + HOST + "'s password:" : promptText(); }
    say("student@local: practice machine. Type help. Then: ssh wire0@wire.lab");
    setPrompt();

    function runLine(line) {
      if (!line.trim()) return;
      var S = cur();
      var stages = splitPipes(line);
      if (stages.length === 1) {
        var w0 = words(stages[0]), first = w0[0];
        if (first === "ssh") { say(sshCmd(w0.slice(1))); return; }
        if (first === "exit" || first === "logout") {
          if (!sessions.length) { say("You are on the local practice machine. Nothing to exit."); return; }
          sessions.pop(); say("Connection to " + HOST + " closed."); return;
        }
        if (first === "clear") { out.textContent = ""; return; }
        if (!S) {
          if (first === "help" || first === "whoami" || first === "echo" || first === "") {
            if (first === "whoami") say("student");
            else if (first === "help") say("Local commands: ssh user@wire.lab, help, whoami, echo, clear, exit");
            else if (first === "echo") say(w0.slice(1).join(" "));
            return;
          }
          say(first + ": command not found on the local machine. Log in with ssh first.");
          return;
        }
      } else if (!S) { say("Log in with ssh first to use pipes."); return; }
      if (!S) return;
      var result = null;
      for (var k = 0; k < stages.length; k++) {
        var args = expandGlobs(S, words(stages[k]));
        var cmd = args[0] || "";
        if (!cmd) return;
        var fn = COMMANDS[cmd];
        if (!fn) { say(cmd + ": command not found. Type help for the list."); return; }
        var res = fn(args.slice(1), result, S);
        if (res.err) { say(res.err); return; }
        result = res.out;
      }
      if (result) say(result.replace(/\n$/, ""));
    }

    input.addEventListener("keydown", function (e) {
      if (e.key !== "Enter") return;
      var line = input.value;
      input.value = "";
      if (pending) {
        var p = pending;
        pending = null;
        say(p.user + "@" + HOST + "'s password: " + "*".repeat(line.length));
        if (line.trim() === PASS[p.n]) say(pushLogin(p.user));
        else say("Permission denied, please try again.");
        setPrompt();
        return;
      }
      say(promptText() + line);
      runLine(line);
      setPrompt();
    });
    input.focus();
  }
});
