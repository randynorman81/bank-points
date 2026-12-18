/* Cyber Lab engine: module list, progress (saved in this browser), checks, and the lab loader.
   Every lab runs inside the browser only. Nothing here sends traffic to any real system. */
(function () {
  var KEY = "cyber:v1";

  // The modules. Each check is one thing a student completes. Labs call api.done(checkId).
  var MODULES = [
    { id: "foundations", title: "Security Foundations", icon: "\u{1F6E1}\uFE0F", level: "Start here",
      blurb: "The CIA triad, who attacks systems and why, and defense in depth.",
      checks: [{ id: "cia", label: "Match each goal to CIA" }, { id: "quiz", label: "Pass the foundations quiz" }] },
    { id: "passwords", title: "Passwords & Hashing", icon: "\u{1F511}", level: "Core",
      blurb: "Test password strength, then crack five hashed passwords the way attackers do.",
      checks: [{ id: "meter", label: "Test a password of 12+ characters" }, { id: "crack", label: "Crack all five hashes" }] },
    { id: "phishing", title: "Phishing Inbox", icon: "\u{1F4E7}", level: "Core",
      blurb: "Sort six emails into phishing or legitimate, and find the red flags.",
      checks: [{ id: "triage", label: "Classify all six emails correctly" }] },
    { id: "web", title: "Web Attacks", icon: "\u{1F578}\uFE0F", level: "Core",
      blurb: "SQL injection and cross-site scripting against simulated apps, then the fixes.",
      checks: [{ id: "sqli-tautology", label: "Bypass a login with an always-true condition" }, { id: "sqli-comment", label: "Bypass a login with a comment" }, { id: "sqli-fixed", label: "See parameterized queries stop the attack" }, { id: "xss-encode", label: "Compare raw and encoded output" }] },
    { id: "crypto", title: "Cryptography", icon: "\u{1F510}", level: "Core",
      blurb: "Caesar ciphers, Base64 versus encryption, and hashing versus encrypting.",
      checks: [{ id: "caesar", label: "Crack a Caesar cipher" }, { id: "base64", label: "Decode a Base64 message" }, { id: "quiz", label: "Pass the crypto quiz" }] },
    { id: "network", title: "Networks & Firewalls", icon: "\u{1F310}", level: "Core",
      blurb: "Ports and services, a simulated port scan of a lab target, and first-match firewall rules.",
      checks: [{ id: "scan", label: "Find the open services on the lab target" }, { id: "firewall", label: "Predict five firewall decisions" }] },
    { id: "logs", title: "Log Analysis", icon: "\u{1F4DC}", level: "Core",
      blurb: "Read an authentication log, count failed logins, and follow one attacker.",
      checks: [{ id: "logs", label: "Answer all three log questions" }] },
    { id: "terminal", title: "Linux Terminal", icon: "\u{1F4BB}", level: "Hands-on",
      blurb: "A simulated Linux shell. Use ls, cd, cat, grep, and base64 to find three flags.",
      checks: [{ id: "flag1", label: "Find flag 1 (hidden files)" }, { id: "flag2", label: "Find flag 2 (grep)" }, { id: "flag3", label: "Find flag 3 (decode)" }] },
    { id: "ctf", title: "Capture the Flag", icon: "\u{1F3F4}", level: "Challenge",
      blurb: "Five puzzles that use encodings and hashes. Submit each flag in the format SCS{...}.",
      checks: [{ id: "c1", label: "Challenge 1: Base64" }, { id: "c2", label: "Challenge 2: Hex" }, { id: "c3", label: "Challenge 3: URL encoding" }, { id: "c4", label: "Challenge 4: ROT13" }, { id: "c5", label: "Challenge 5: Crack a hash" }] }
  ];

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || { done: {} }; } catch (e) { return { done: {} }; }
  }
  function save(state) { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* private mode: progress just won't save */ } }
  function isDone(mod, check) { return !!load().done[mod + "/" + check]; }
  function markDone(mod, check) {
    var s = load(); s.done[mod + "/" + check] = true; save(s);
  }
  function progressOf(m) {
    var n = m.checks.filter(function (c) { return isDone(m.id, c.id); }).length;
    return { n: n, total: m.checks.length };
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  }
  function sha256(text) {
    var data = new TextEncoder().encode(text);
    return crypto.subtle.digest("SHA-256", data).then(function (buf) {
      return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ("0" + b.toString(16)).slice(-2); }).join("");
    });
  }
  // Checks an answer against a stored SHA-256 hex digest. The answer is trimmed and compared exactly.
  function matchesHash(answer, hex) {
    return sha256(String(answer).trim()).then(function (h) { return h === hex; });
  }
  function toast(msg) {
    var t = document.getElementById("cy-toast");
    if (!t) { t = document.createElement("div"); t.id = "cy-toast"; t.className = "cy-toast"; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("on");
    clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.remove("on"); }, 2600);
  }

  // Lab pages: the lab file calls CYBER.register(...). The loader mounts it once the file has run.
  var pending = null;
  function register(def) { pending = def; }

  function moduleById(id) { return MODULES.filter(function (m) { return m.id === id; })[0]; }

  function renderChecklist(mod, box) {
    box.innerHTML = mod.checks.map(function (c) {
      var ok = isDone(mod.id, c.id);
      return '<li class="' + (ok ? "ok" : "") + '"><span class="tick">' + (ok ? "\u2713" : "") + '</span>' + esc(c.label) + "</li>";
    }).join("");
  }

  function mountLab(mod, def) {
    var main = document.getElementById("cy-main");
    var side = document.getElementById("cy-checks");
    var nav = document.getElementById("cy-mods");
    document.title = mod.title + " | Cyber Lab";
    function renderNav() {
      nav.innerHTML = MODULES.map(function (m) {
        var p = progressOf(m);
        return '<a href="lab.html?m=' + m.id + '" class="' + (m.id === mod.id ? "on" : "") + '">' + m.icon + " " + esc(m.title) +
          ' <small>' + p.n + "/" + p.total + "</small></a>";
      }).join("");
    }
    renderNav();
    var api = {
      el: main,
      done: function (check) {
        if (isDone(mod.id, check)) return;
        markDone(mod.id, check);
        var c = mod.checks.filter(function (x) { return x.id === check; })[0];
        toast("Checkpoint complete: " + (c ? c.label : check));
        renderChecklist(mod, side);
        renderNav();
        var p = progressOf(mod);
        if (p.n === p.total) toast("Module complete: " + mod.title + "!");
      },
      isDone: function (check) { return isDone(mod.id, check); },
      // Multiple-choice quiz. qs = [{q, choices[], answer (index), why}]. Calls onPass when every answer is right.
      quiz: function (box, qs, onPass) {
        var html = qs.map(function (x, i) {
          return '<div class="cy-quiz" data-i="' + i + '"><p class="q">' + (i + 1) + ". " + esc(x.q) + "</p>" +
            x.choices.map(function (c, j) {
              return '<label><input type="radio" name="q' + i + '" value="' + j + '"> ' + esc(c) + "</label>";
            }).join("") + '<div class="cy-fb" aria-live="polite"></div></div>';
        }).join("") + '<div class="cy-row"><button class="cy-btn go" type="button" data-check>Check answers</button><span class="cy-note" data-score></span></div>';
        box.innerHTML = html;
        box.querySelector("[data-check]").addEventListener("click", function () {
          var right = 0;
          qs.forEach(function (x, i) {
            var card = box.querySelector('[data-i="' + i + '"]');
            var pick = card.querySelector('input[name="q' + i + '"]:checked');
            var fb = card.querySelector(".cy-fb");
            if (!pick) { fb.innerHTML = '<span class="cy-warn">Pick an answer first.</span>'; return; }
            if (Number(pick.value) === x.answer) { right++; fb.innerHTML = '<span class="cy-ok">Correct.</span> ' + esc(x.why); }
            else { fb.innerHTML = '<span class="cy-bad">Not quite.</span> ' + esc(x.why); }
          });
          box.querySelector("[data-score]").textContent = right + " of " + qs.length + " correct";
          if (right === qs.length) onPass();
        });
      },
      sha256: sha256,
      matchesHash: matchesHash,
      esc: esc,
      toast: toast
    };
    main.innerHTML = '<p class="cy-loading">Loading lab...</p>';
    def.render(main, api);
    renderChecklist(mod, side);
  }

  function boot() {
    var root = document.getElementById("cy-app");
    if (!root) return;
    var params = new URLSearchParams(location.search);
    var mod = moduleById(params.get("m"));
    if (!mod) { location.replace("index.html"); return; }
    var s = document.createElement("script");
    s.src = "assets/labs/" + mod.id + ".js";
    s.onload = function () {
      if (pending) mountLab(mod, pending);
      pending = null;
    };
    s.onerror = function () { document.getElementById("cy-main").innerHTML = "<p>This lab could not be loaded.</p>"; };
    document.body.appendChild(s);
  }

  window.CYBER = {
    MODULES: MODULES,
    register: register,
    progressOf: progressOf,
    isDone: isDone,
    resetProgress: function () { save({ done: {} }); },
    boot: boot
  };
  window.CYBER_ESC = esc;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
