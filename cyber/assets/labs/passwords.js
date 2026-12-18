/* Lab: Passwords & Hashing. The strength meter runs only in this browser; nothing you type is sent anywhere. */
CYBER.register({
  render: function (el, api) {
    var COMMON = ["password", "123456", "qwerty", "letmein", "welcome", "dragon", "monkey", "sunshine", "football", "iloveyou", "admin"];
    // SHA-256 hashes of five weak passwords. Each hint describes the password; the plain text is not in this file.
    var HASHES = [
      { h: "a941a4c4fd0c01cddef61b8be963bf4c1e2b0811c037ce3f1835fddf6ef6c223", hint: "A common word for a bright, warm day. Lowercase, no numbers." },
      { h: "6382deaf1f5dc6e792b76db4a4a7bf2ba468884e000b25e7928e621e27fb23cb", hint: "A sport played with a round ball. Lowercase, no numbers." },
      { h: "6ae33e19abfb79f1d268051b9c812ff8a5916a67674375468d361e227e3373fe", hint: "A common word followed by two digits." },
      { h: "fcc3a23fc7232cc89c7cb0f23d8774fefb73d7dc2ab22e6a1b6b8b202b4dcc91", hint: "A greeting followed by a single digit. Lowercase." },
      { h: "a9c43be948c5cabd56ef2bacffb77cdaa5eec49dd5eb0cc4129cf3eda5f0e74c", hint: "A fantasy creature. Lowercase, no numbers." }
    ];
    var cracked = HASHES.map(function () { return false; });

    el.innerHTML =
      '<h2>Passwords &amp; Hashing</h2>' +
      '<p class="cy-lead">A password is only as strong as it is hard to guess. Attackers try common passwords first, because most people choose them.</p>' +
      '<h3>How strength is measured</h3>' +
      '<ul><li><strong>Length</strong> matters most. Each extra character multiplies the number of guesses an attacker needs.</li>' +
      '<li><strong>Common words</strong> are guessed first. A strong password is not a famous word with a digit at the end.</li>' +
      '<li><strong>Reuse</strong> is dangerous. If one site leaks a password, attackers try it everywhere.</li></ul>' +

      '<h3>Lab 1: Password strength meter</h3>' +
      '<div class="cy-panel"><div class="cy-row"><input class="cy-in" id="pw-in" type="text" autocomplete="off" placeholder="Type a practice password (do not use a real one)"></div>' +
      '<p id="pw-out" class="cy-note" style="margin-top:12px">Type something to see its estimate.</p>' +
      '<div class="cy-bar"><i id="pw-bar" style="width:0"></i></div></div>' +
      '<p class="cy-note">Try a long phrase of four or more words. Length beats complexity: a 16-character phrase is much harder to guess than a short string with symbols.</p>' +

      '<h3>Lab 2: Crack the hashed passwords</h3>' +
      '<p>A website should store a <em>hash</em> of each password, never the password itself. A hash is a one-way fingerprint. The lab stores five hashes of weak passwords. Your job is to guess each password. Attackers do this by hashing guesses until one matches.</p>' +
      '<div id="pw-list"></div>' +
      '<p class="cy-note">Hint: check the common-word list above first.</p>';

    // Estimate: character classes and length, plus a check for common words.
    function estimate(p) {
      var pool = 0;
      if (/[a-z]/.test(p)) pool += 26;
      if (/[A-Z]/.test(p)) pool += 26;
      if (/[0-9]/.test(p)) pool += 10;
      if (/[^a-zA-Z0-9]/.test(p)) pool += 33;
      var bits = pool ? p.length * Math.log2(pool) : 0;
      var lower = p.toLowerCase();
      var common = COMMON.some(function (w) { return lower.indexOf(w) !== -1; });
      if (common) bits = Math.min(bits, 20);
      return { bits: bits, common: common };
    }
    document.getElementById("pw-in").addEventListener("input", function (e) {
      var p = e.target.value;
      var out = document.getElementById("pw-out");
      var bar = document.getElementById("pw-bar");
      if (!p) { out.textContent = "Type something to see its estimate."; bar.style.width = "0"; return; }
      var r = estimate(p);
      var label, color;
      if (r.common) { label = "Weak: contains a common word, which attackers guess first."; color = "#ff6b6b"; }
      else if (r.bits < 40) { label = "Weak: short or simple. Make it longer."; color = "#ffc857"; }
      else if (r.bits < 60) { label = "Fair: better, but a longer phrase would be stronger."; color = "#ffc857"; }
      else { label = "Strong: long and varied. Use a unique password for each site."; color = "#5ee6a8"; }
      out.innerHTML = '<span style="color:' + color + '">' + api.esc(label) + "</span> (about " + Math.round(r.bits) + " bits; length " + p.length + ")";
      bar.style.width = Math.min(100, Math.round(r.bits / 80 * 100)) + "%";
      bar.style.background = color;
      if (p.length >= 12) api.done("meter");
    });

    var list = document.getElementById("pw-list");
    list.innerHTML = HASHES.map(function (x, i) {
      return '<div class="cy-panel" data-i="' + i + '"><p style="margin:0 0 6px"><strong>Hash ' + (i + 1) + '</strong></p>' +
        '<div class="cy-pre" style="margin:6px 0">' + x.h + "</div>" +
        '<p class="cy-note" style="margin:0 0 10px">Hint: ' + api.esc(x.hint) + '</p>' +
        '<div class="cy-row"><input class="cy-in" type="text" autocomplete="off" placeholder="Your guess" data-guess="' + i + '"' + (cracked[i] ? " disabled" : "") + '>' +
        '<button class="cy-btn go" type="button" data-try="' + i + '">Try guess</button><span class="cy-note" data-res="' + i + '"></span></div></div>';
    }).join("");

    function tryGuess(i) {
      var input = list.querySelector('input[data-guess="' + i + '"]');
      var res = list.querySelector('[data-res="' + i + '"]');
      var g = input.value.trim();
      if (!g || cracked[i]) return;
      api.sha256(g).then(function (h) {
        if (h === HASHES[i].h) {
          cracked[i] = true;
          res.innerHTML = '<span class="cy-ok">Match! The password is <code class="cy-code">' + api.esc(g) + "</code>.</span>";
          input.disabled = true;
          var done = cracked.filter(Boolean).length;
          if (done === HASHES.length) {
            api.done("crack");
            document.getElementById("pw-list").insertAdjacentHTML("beforeend", '<p class="cy-ok">All five cracked. Each one was a common password, so the hash did not protect it. Long, unique passphrases defeat this attack.</p>');
          }
        } else {
          res.innerHTML = '<span class="cy-bad">No match.</span> Hash the guess and compare. Try another.';
        }
      });
    }
    list.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-try]");
      if (b) tryGuess(Number(b.getAttribute("data-try")));
    });
    list.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && e.target.matches("input[data-guess]")) tryGuess(Number(e.target.getAttribute("data-guess")));
    });

    el.insertAdjacentHTML("beforeend",
      '<h3>Why a salt matters</h3>' +
      '<p>Two users with the same password get the same hash. Attackers build tables of hashes for common passwords and look them up. A <strong>salt</strong> is a random value added to each password before hashing, so each hash is unique and the tables stop working. Real systems also use slow hashes (such as bcrypt or Argon2) to make guessing expensive.</p>');
  }
});
