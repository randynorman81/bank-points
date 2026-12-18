/* Lab: Cryptography. Ciphers and encodings run only in this browser. */
CYBER.register({
  render: function (el, api) {
    var CAESAR_CIPHER = "HQFUBSWLRQNHHSVVHFUHWV";
    var CAESAR_ANSWER = "f1d49bbb2c6254da2ad5f4a2baa069fe5800b40661744facd14bc89e31e454ec"; // SHA-256 of ENCRYPTIONKEEPSSECRETS
    var B64_TEXT = "QkFTRTY0IElTIE5PVCBFTkNSWVBUSU9O";
    var B64_ANSWER = "9bd68b2d485818c1dfbcd12d2c922cc3ee510edab857ae62673fb8a5269699bd"; // SHA-256 of BASE64 IS NOT ENCRYPTION

    function shift(s, k) {
      return s.replace(/[A-Za-z]/g, function (ch) {
        var b = ch <= "Z" ? 65 : 97;
        return String.fromCharCode(((ch.charCodeAt(0) - b - k) % 26 + 26) % 26 + b);
      });
    }

    el.innerHTML =
      '<h2>Cryptography</h2>' +
      '<p class="cy-lead">Many people mix up encoding, encryption, and hashing. They do different jobs, and only encryption keeps a secret.</p>' +
      '<table class="cy-table"><tr><th>Idea</th><th>Purpose</th><th>Has a secret key?</th><th>Can be reversed?</th><th>Example</th></tr>' +
        '<tr><td><strong>Encoding</strong></td><td>Change format so systems can carry it</td><td>No</td><td>Yes, by anyone</td><td>Base64</td></tr>' +
        '<tr><td><strong>Encryption</strong></td><td>Keep data secret</td><td>Yes</td><td>Yes, only with the key</td><td>AES</td></tr>' +
        '<tr><td><strong>Hashing</strong></td><td>Check that data is unchanged, or store passwords</td><td>No</td><td>No (one-way)</td><td>SHA-256</td></tr></table>' +
      '<p class="cy-note">Base64 is <strong>not</strong> encryption. Anyone can decode it. Never rely on it to hide a secret.</p>' +

      '<h3>Lab 1: Break a Caesar cipher</h3>' +
      '<p>A Caesar cipher shifts each letter a fixed number of places in the alphabet. The message below was made with one shift. Look at all 25 shifts in the table, find the one that makes readable words, then type the message in the box. Spaces and capitals do not matter.</p>' +
      '<div class="cy-panel"><div class="cy-pre" style="font-size:17px">' + CAESAR_CIPHER + '</div>' +
      '<div class="cy-row" style="margin-top:10px"><input class="cy-in" id="cr-in" placeholder="Type the decrypted message" autocomplete="off"><button class="cy-btn go" type="button" id="cr-check">Check answer</button><span class="cy-note" id="cr-res"></span></div></div>' +
      '<div class="cy-panel" style="padding:0;overflow:auto"><table class="cy-table" id="cr-table"></table></div>' +
      '<p class="cy-note">Tip: a cipher that uses only a shift has just 25 possible keys. Computers try all of them in a blink. This is why real systems use keys that are far too large to try.</p>' +

      '<h3>Lab 2: Decode Base64</h3>' +
      '<p>Decode this Base64 text to read the message. Remember, decoding needs no key, so this is only a format change.</p>' +
      '<div class="cy-panel"><div class="cy-pre">' + B64_TEXT + '</div>' +
      '<div class="cy-row" style="margin-top:10px"><input class="cy-in" id="b6-in" placeholder="Type the decoded message" autocomplete="off"><button class="cy-btn go" type="button" id="b6-check">Check answer</button><span class="cy-note" id="b6-res"></span></div></div>' +
      '<p class="cy-note">Try it in reverse too: type any word in the box below to see its Base64.</p>' +
      '<div class="cy-row"><input class="cy-in" id="b6-enc" placeholder="Type any text to encode" autocomplete="off"></div><div class="cy-pre" id="b6-out"></div>' +

      '<h3>Lab 3: Quiz</h3>' +
      '<div id="cr-quiz"></div>';

    // Table of all 25 shifts for the ciphertext.
    var rows = "";
    for (var k = 1; k <= 25; k++) rows += "<tr><td>" + k + "</td><td><code>" + shift(CAESAR_CIPHER, k) + "</code></td></tr>";
    document.getElementById("cr-table").innerHTML = "<tr><th>Shift</th><th>Result</th></tr>" + rows;

    function normal(s) { return s.toUpperCase().replace(/[^A-Z]/g, ""); }
    document.getElementById("cr-check").addEventListener("click", function () {
      var v = normal(document.getElementById("cr-in").value);
      var res = document.getElementById("cr-res");
      if (!v) { res.innerHTML = '<span class="cy-warn">Type your answer first.</span>'; return; }
      api.sha256(v).then(function (h) {
        if (h === CAESAR_ANSWER) { res.innerHTML = '<span class="cy-ok">Correct! The shift was 3. A Caesar cipher is easy to break once you try every shift.</span>'; api.done("caesar"); }
        else res.innerHTML = '<span class="cy-bad">Not yet.</span> Check the table for a shift with readable words.';
      });
    });

    document.getElementById("b6-check").addEventListener("click", function () {
      var v = document.getElementById("b6-in").value.toUpperCase().replace(/\s+/g, " ").trim();
      var res = document.getElementById("b6-res");
      if (!v) { res.innerHTML = '<span class="cy-warn">Type your answer first.</span>'; return; }
      api.sha256(v).then(function (h) {
        if (h === B64_ANSWER) { res.innerHTML = '<span class="cy-ok">Correct. Base64 turns text into letters and digits, and anyone can turn it back.</span>'; api.done("base64"); }
        else res.innerHTML = '<span class="cy-bad">Not quite.</span> Decode it with the Base64 rules, then check your spelling.';
      });
    });

    document.getElementById("b6-enc").addEventListener("input", function (e) {
      var s = e.target.value;
      var bytes = new TextEncoder().encode(s);
      var bin = "";
      bytes.forEach(function (b) { bin += String.fromCharCode(b); });
      document.getElementById("b6-out").textContent = s ? btoa(bin) : "";
    });

    api.quiz(document.getElementById("cr-quiz"), [
      { q: "Which of these is encryption, not just encoding?", choices: ["Base64", "Hex dumps", "AES with a secret key"], answer: 2, why: "AES uses a secret key. Base64 and hex are formats that anyone can reverse." },
      { q: "Why do websites store password hashes instead of passwords?", choices: ["Hashes are easier to read", "If the database leaks, the attacker does not get the passwords directly", "Hashes make the login faster"], answer: 1, why: "A hash is one-way, so a leaked database does not reveal the passwords directly (though weak passwords can still be guessed)." },
      { q: "A Caesar cipher with shift 3 can be broken by:", choices: ["Only a supercomputer", "Trying all 25 shifts", "Guessing a 128-bit key"], answer: 1, why: "There are only 25 shifts, so trying each one is fast. This is why modern ciphers use very large keys." }
    ], function () { api.done("quiz"); });
  }
});
