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
    { id: "ssh", title: "SSH Wire Levels", icon: "\u{1F5A7}", level: "Hands-on",
      blurb: "Wargame levels in the style of OverTheWire. Log in over SSH, find each password on the server, and log in as the next user.",
      checks: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (n) { return { id: "w" + n, label: "Log in as wire" + n }; }) },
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
    scheduleSync();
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

  // ---- Save to the teacher (optional). Students sign in with their school Google account; the saved list is
  // ---- sent to /api/cyberprogress, which checks the sign-in and the school domain. Without signing in, progress
  // ---- stays in this browser only.
  var API = "/api/cyberprogress";
  var CLIENT_ID = "735895076358-adequmqdfpmis3vnvvfksepf19oj5nut.apps.googleusercontent.com";
  var CRED_KEY = "cyber:cred";
  var SCHOOL = "socialcircleschools.org";
  var who = { cred: null, name: "", email: "", msg: "", bad: false, syncTimer: null };

  function decodeJwt(t) {
    try { var p = t.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"); return JSON.parse(decodeURIComponent(escape(atob(p)))); } catch (e) { return {}; }
  }
  function credLeft(t) { return (decodeJwt(t).exp || 0) - Math.floor(Date.now() / 1000); }
  function signedIn() { return !!who.cred; }
  function setIdentity(cred) {
    var p = decodeJwt(cred);
    who.cred = cred; who.name = p.name || ""; who.email = (p.email || "").toLowerCase();
  }
  function paintSignIn(box) {
    var text = box.querySelector(".cy-si-text"), btn = box.querySelector(".cy-si-btn"), out = box.querySelector(".cy-si-out");
    var note = who.msg ? '<br><span class="' + (who.bad ? "cy-warn" : "cy-ok") + '">' + esc(who.msg) + "</span>" : "";
    if (who.cred) {
      text.innerHTML = 'Signed in as <strong>' + esc(who.name || who.email) + '</strong>. Your progress saves to your teacher automatically.' + note;
      btn.style.display = "none"; out.style.display = "";
    } else {
      text.innerHTML = 'Sign in with your school Google account to save your progress for your teacher. Without signing in, progress stays in this browser only.' + note;
      btn.style.display = ""; out.style.display = "none";
      if (window.google && google.accounts && google.accounts.id && !btn.hasChildNodes()) {
        google.accounts.id.renderButton(btn, { theme: "filled_blue", size: "large", text: "signin_with", shape: "rectangular" });
      }
    }
  }
  function refreshSignIn() {
    document.querySelectorAll("[data-cy-signin]").forEach(paintSignIn);
    window.dispatchEvent(new Event("cyber:signin"));
  }
  function setMsg(msg, bad) { who.msg = msg; who.bad = !!bad; refreshSignIn(); }
  function expire() {
    who.cred = null; localStorage.removeItem(CRED_KEY);
    setMsg("Your sign-in expired. Sign in again to keep saving.", true);
  }
  function signOut() {
    who.cred = null; who.name = ""; who.email = ""; localStorage.removeItem(CRED_KEY);
    setMsg("Signed out. Progress is saved in this browser only.");
  }
  function onCredential(resp) {
    var p = decodeJwt(resp.credential);
    if ((p.hd || "").toLowerCase() !== SCHOOL) { setMsg("Please sign in with your school account (@" + SCHOOL + ").", true); return; }
    setIdentity(resp.credential);
    localStorage.setItem(CRED_KEY, resp.credential);
    setMsg("Signed in. Saving your progress...");
    scheduleSync(0);
  }
  // Sends one request to the progress API with the student's sign-in attached.
  function post(body) {
    if (!who.cred) return Promise.resolve({ ok: false, needLogin: true, error: "Sign in first." });
    body.credential = who.cred;
    return fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().catch(function () { return { ok: false, error: "The server sent an unreadable reply." }; }); })
      .then(function (j) { if (j && j.needLogin) expire(); return j; });
  }
  function scheduleSync(delay) {
    if (!who.cred) return;
    clearTimeout(who.syncTimer);
    who.syncTimer = setTimeout(doSync, delay == null ? 800 : delay);
  }
  // Sends this browser's checkpoints, then takes back the full saved list (so a second browser catches up too).
  function doSync() {
    if (!who.cred) return;
    var done = {};
    Object.keys(load().done).forEach(function (k) { done[k] = true; });
    post({ action: "sync", done: done, gen: load().gen || 0 }).then(function (j) {
      if (!j || j.needLogin) return;
      if (!j.ok) { setMsg(j.error || "Could not save yet. Your progress is still kept in this browser.", true); return; }
      var s = load();
      if (j.reset) s.done = {};   // the teacher cleared this student's progress: start fresh
      Object.keys(j.done || {}).forEach(function (k) { s.done[k] = true; });
      s.gen = j.gen || 0;
      save(s);
      who.name = j.name || who.name;
      setMsg(j.reset
        ? "Your teacher restarted your Cyber Lab progress. You are starting fresh."
        : "Saved for your teacher at " + new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) + ".", !!j.reset);
      window.dispatchEvent(new Event("cyber:progress"));
    }).catch(function () {
      setMsg("You seem to be offline. Progress will save to your teacher when you reconnect.", true);
    });
  }
  function initSignIn() {
    var kept = localStorage.getItem(CRED_KEY) || "";
    if (kept && credLeft(kept) > 120) setIdentity(kept);
    else if (kept) localStorage.removeItem(CRED_KEY);
    document.addEventListener("click", function (e) {
      if (e.target.closest && e.target.closest(".cy-si-out")) signOut();
    });
    refreshSignIn();
    var tries = 0;
    (function wait() {
      if (window.google && google.accounts && google.accounts.id) {
        google.accounts.id.initialize({ client_id: CLIENT_ID, callback: onCredential, hd: SCHOOL });
        refreshSignIn();
        if (who.cred) scheduleSync(300);
        setInterval(function () { if (who.cred && credLeft(who.cred) < 600) { try { google.accounts.id.prompt(); } catch (e) {} } }, 60000);
        return;
      }
      if (++tries < 40) setTimeout(wait, 250);
      else setMsg("Google sign-in could not load here. Progress is still kept in this browser.", true);
    })();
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
    // A save from the teacher sync can finish checkpoints in another tab or on another device: refresh the menus.
    window.addEventListener("cyber:progress", function () { renderNav(); renderChecklist(mod, side); });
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
    side.insertAdjacentHTML("afterend", '<a class="cy-study" href="study/' + mod.id + '.html">📖 Study guide for this lab →</a>');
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
    resetProgress: function () { save({ done: {}, gen: load().gen || 0 }); },
    signedIn: signedIn,
    who: function () { return { name: who.name, email: who.email }; },
    post: post,
    signOut: signOut,
    boot: boot
  };
  window.CYBER_ESC = esc;
  function ready(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
    else fn();
  }
  ready(function () { boot(); initSignIn(); });
})();
