/* Touch ID for every teacher PIN box on the site (the Worker adds this script to every page).
   First time: type the PIN, then press "Set up Touch ID" under the box. After that, "Use Touch ID" fills the PIN and presses Unlock for you.
   The PIN stays on THIS computer only. When the browser supports it, it is locked with a key that only your fingerprint can produce
   (WebAuthn "prf"); otherwise it is kept in this browser and only released after a fingerprint check. */
(function () {
  "use strict";
  try { if (window.top !== window.self && location.origin !== window.top.location.origin) return; } catch (e) { return; }
  if (location.protocol === "file:" || !window.PublicKeyCredential || !navigator.credentials) return;
  if (/^\/(ist\/unit-1\/1-5-demobank|tools\/cipherlab|dok-analyzer)/.test(location.pathname)) return;
  var KEY = "schsTid", SALT = new TextEncoder().encode("schs-teacher-pin-v1");
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} return null; }
  function b64(buf) { var s = ""; new Uint8Array(buf).forEach(function (c) { s += String.fromCharCode(c); }); return btoa(s); }
  function unb64(s) { var b = atob(s), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  function rec() { try { return JSON.parse(ls(KEY) || "null"); } catch (e) { return null; } }
  function rnd(n) { return crypto.getRandomValues(new Uint8Array(n)); }

  var ok = null;
  function available() { if (ok === null) ok = PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable ? PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable().catch(function () { return false; }) : Promise.resolve(false); return ok; }

  function aesKey(prf) { return crypto.subtle.importKey("raw", prf, "AES-GCM", false, ["encrypt", "decrypt"]); }
  /* ask for the fingerprint; resolves with the saved PIN, or rejects */
  function unlock() {
    var r = rec(); if (!r) return Promise.reject(new Error("not set up"));
    return navigator.credentials.get({ publicKey: { challenge: rnd(32), rpId: location.hostname, allowCredentials: [{ type: "public-key", id: unb64(r.id), transports: ["internal"] }], userVerification: "required", timeout: 60000, extensions: { prf: { eval: { first: SALT } } } } }).then(function (cred) {
      if (r.enc) {
        var ext = cred.getClientExtensionResults(), out = ext && ext.prf && ext.prf.results && ext.prf.results.first;
        if (!out) throw new Error("This browser did not give back the fingerprint key.");
        return aesKey(out).then(function (k) { return crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(r.iv) }, k, unb64(r.enc)); }).then(function (p) { return new TextDecoder().decode(p); });
      }
      return r.pin;
    });
  }
  function enroll(pin) {
    return navigator.credentials.create({ publicKey: { challenge: rnd(32), rp: { name: "Social Circle Computer Science", id: location.hostname }, user: { id: rnd(16), name: "teacher", displayName: "Teacher" },
      pubKeyCredParams: [{ type: "public-key", alg: -7 }, { type: "public-key", alg: -257 }], authenticatorSelection: { authenticatorAttachment: "platform", userVerification: "required", residentKey: "preferred" }, timeout: 60000, extensions: { prf: {} } } }).then(function (cred) {
      var id = b64(cred.rawId), ext = cred.getClientExtensionResults(), r = { id: id };
      function plain() { r.pin = pin; ls(KEY, JSON.stringify(r)); }
      if (!(ext && ext.prf && ext.prf.enabled)) { plain(); return; }
      /* the key is only produced during a fingerprint check, so check once more to lock the PIN with it */
      return navigator.credentials.get({ publicKey: { challenge: rnd(32), rpId: location.hostname, allowCredentials: [{ type: "public-key", id: cred.rawId, transports: ["internal"] }], userVerification: "required", extensions: { prf: { eval: { first: SALT } } } } }).then(function (g) {
        var o = g.getClientExtensionResults(), out = o && o.prf && o.prf.results && o.prf.results.first;
        if (!out) { plain(); return; }
        var iv = rnd(12);
        return aesKey(out).then(function (k) { return crypto.subtle.encrypt({ name: "AES-GCM", iv: iv }, k, new TextEncoder().encode(pin)); }).then(function (c) { r.iv = b64(iv); r.enc = b64(c); ls(KEY, JSON.stringify(r)); });
      });
    });
  }

  /* ---- finding the PIN boxes ---- */
  function isPin(el) {
    if (!el || el.tagName !== "INPUT" || (el.type || "").toLowerCase() !== "password") return false;
    var t = [el.id, el.name, el.placeholder, el.getAttribute("aria-label")].join(" ");
    if (/pin/i.test(t)) return true;
    var lab = el.id && document.querySelector('label[for="' + el.id.replace(/"/g, "") + '"]');
    if (lab && /pin/i.test(lab.textContent)) return true;
    var p = el.parentElement; return !!(p && /\bpin\b/i.test((p.textContent || "").slice(0, 120)));
  }
  function setVal(el, v) {
    var d = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value"); d.set.call(el, v);
    el.dispatchEvent(new Event("input", { bubbles: true })); el.dispatchEvent(new Event("change", { bubbles: true }));
  }
  function submit(el) {
    var node = el, btn = null, re = /unlock|enter|sign|log ?in|open|go\b|submit|ok\b|check|continue|view|load|start|host|verify|send|save/i;
    for (var up = 0; up < 4 && node && !btn; up++, node = node.parentElement) {
      var c = node.querySelectorAll("button, input[type=submit], input[type=button]");
      for (var i = 0; i < c.length; i++) { var b = c[i], tx = (b.textContent || b.value || ""); if (b.closest(".tid-wrap") || b.disabled || !b.offsetParent) continue; if (re.test(tx) && !/cancel|close|clear|forgot/i.test(tx)) { btn = b; break; } }
      if (!btn && up === 0 && el.form) { var s = el.form.querySelector("button:not([type=button]), input[type=submit]"); if (s && s.offsetParent) btn = s; }
    }
    if (btn) { btn.click(); return; }
    ["keydown", "keypress", "keyup"].forEach(function (t) { el.dispatchEvent(new KeyboardEvent(t, { key: "Enter", code: "Enter", keyCode: 13, which: 13, bubbles: true })); });
  }

  var CSS = ".tid-wrap{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:8px 0 0;font:600 13px/1.3 system-ui,-apple-system,sans-serif;text-align:left}.tid-wrap button{font:inherit;font-weight:700;padding:7px 13px;border-radius:99px;border:1px solid #c9d1db;background:#fff;color:#16202e;cursor:pointer;display:inline-flex;align-items:center;gap:6px}.tid-wrap button:hover{border-color:#16202e}.tid-wrap button.tid-go{background:#131c29;border-color:#131c29;color:#fff}.tid-wrap .tid-msg{color:#5b6573;font-weight:500}.tid-wrap .tid-bad{color:#b4232f}.tid-wrap .tid-fp{width:15px;height:15px}";
  var FP = '<svg class="tid-fp" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 11v3.5a6 6 0 0 1-1 3.3"/><path d="M8.5 18.5A9 9 0 0 0 9 14v-2a3 3 0 0 1 6 0v2.5c0 1.3.2 2.5.6 3.6"/><path d="M5.6 17.5A15 15 0 0 0 6 14v-2a6 6 0 0 1 12 0v2c0 1 .1 2 .4 3"/><path d="M3.5 9.5A9 9 0 0 1 12 3a9 9 0 0 1 8.5 6.5"/><path d="M12 14v1.5c0 1.5.3 3 .9 4.3"/></svg>';
  function addCss() { if (document.getElementById("tid-css")) return; var s = document.createElement("style"); s.id = "tid-css"; s.textContent = CSS; document.head.appendChild(s); }

  function wire(el) {
    if (el.__tid) return; el.__tid = 1;
    available().then(function (yes) {
      if (!yes || !el.isConnected) return;
      addCss();
      var w = document.createElement("div"); w.className = "tid-wrap";
      var go = document.createElement("button"); go.type = "button"; go.className = "tid-go"; go.innerHTML = FP + "Use Touch ID";
      var set = document.createElement("button"); set.type = "button"; set.innerHTML = FP + "Set up Touch ID";
      var off = document.createElement("button"); off.type = "button"; off.textContent = "Forget it";
      var msg = document.createElement("span"); msg.className = "tid-msg"; msg.setAttribute("aria-live", "polite");
      w.appendChild(go); w.appendChild(set); w.appendChild(off); w.appendChild(msg);
      function sync() { var on = !!rec(); go.hidden = !on; off.hidden = !on; set.hidden = on || !el.value; if (!on && !el.value) msg.textContent = "Type your PIN once, then set up Touch ID."; else if (!on) msg.textContent = ""; }
      go.onclick = function () { msg.className = "tid-msg"; msg.textContent = "Waiting for your fingerprint…"; unlock().then(function (pin) { msg.textContent = ""; setVal(el, pin); submit(el); }).catch(function (e) { msg.className = "tid-msg tid-bad"; msg.textContent = e && e.name === "NotAllowedError" ? "Cancelled. Type the PIN instead." : "Touch ID did not work. Type the PIN instead."; }); };
      set.onclick = function () { if (!el.value) return; msg.className = "tid-msg"; msg.textContent = "Touch the sensor to save…"; enroll(el.value).then(function () { msg.textContent = "Touch ID is ready on this computer."; sync(); }).catch(function (e) { msg.className = "tid-msg tid-bad"; msg.textContent = e && e.name === "NotAllowedError" ? "Cancelled." : "Could not set up Touch ID here."; }); };
      off.onclick = function () { ls(KEY, null); msg.className = "tid-msg"; msg.textContent = "Removed from this computer."; sync(); };
      el.addEventListener("input", sync);
      var host = el.closest("form") ? el.parentElement : el.parentElement;
      host.insertBefore(w, el.nextSibling);
      sync();
      /* a teacher link opens the page: ask for the fingerprint right away and go in, once per page */
      if (rec() && !window.__tidAuto && el.offsetParent !== null && !el.value) { window.__tidAuto = 1; setTimeout(function () { if (el.isConnected && el.offsetParent !== null && !el.value) go.onclick(); }, 350); }
    });
  }
  function scan(root) { var l = (root || document).querySelectorAll ? (root || document).querySelectorAll("input[type=password]") : []; for (var i = 0; i < l.length; i++) if (isPin(l[i])) wire(l[i]); }

  function start() { scan(); try { new MutationObserver(function (ms) { for (var i = 0; i < ms.length; i++) for (var j = 0; j < ms[i].addedNodes.length; j++) { var n = ms[i].addedNodes[j]; if (n.nodeType === 1) scan(n.matches && n.matches("input") ? n.parentNode : n); } }).observe(document.documentElement, { childList: true, subtree: true }); } catch (e) {} }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
