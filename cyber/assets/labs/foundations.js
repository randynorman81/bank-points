/* Lab: Security Foundations */
CYBER.register({
  render: function (el, api) {
    var scen = [
      { t: "A school report card is readable only by the student and the parents.", a: "C" },
      { t: "A downloaded installer comes with a checksum, and the checksum no longer matches after the download.", a: "I" },
      { t: "The class website stays online during registration week, even when many people visit it.", a: "A" },
      { t: "A bank sends each statement only over an encrypted connection to the account holder.", a: "C" },
      { t: "A grade change by a student is caught by an audit log that records who changed what.", a: "I" }
    ];
    var picks = scen.map(function () { return null; });
    var names = { C: "Confidentiality", I: "Integrity", A: "Availability" };

    el.innerHTML =
      '<h2>Security Foundations</h2>' +
      '<p class="cy-lead">Security is about protecting information and systems. Almost every security idea traces back to three goals, called the <strong>CIA triad</strong>.</p>' +
      '<div class="cy-grid">' +
        '<div class="cy-panel"><h3 style="margin-top:0">C: Confidentiality</h3><p>Only the right people can read the information. Encryption and access controls protect it.</p></div>' +
        '<div class="cy-panel"><h3 style="margin-top:0">I: Integrity</h3><p>The information is accurate and unchanged unless an authorized person changed it. Checksums, signatures, and audit logs protect it.</p></div>' +
        '<div class="cy-panel"><h3 style="margin-top:0">A: Availability</h3><p>The system works when people need it. Backups, redundancy, and protection from floods of traffic protect it.</p></div>' +
      '</div>' +

      '<h3>Who attacks systems, and why</h3>' +
      '<table class="cy-table"><tr><th>Attacker</th><th>Typical motive</th><th>Example</th></tr>' +
        '<tr><td>Curious hobbyist</td><td>Learning, bragging rights</td><td>Trying default passwords on their own router</td></tr>' +
        '<tr><td>Criminal group</td><td>Money</td><td>Ransomware, stolen card numbers</td></tr>' +
        '<tr><td>Insider</td><td>Anger, money, or carelessness</td><td>Copying student records to a USB drive</td></tr>' +
        '<tr><td>Nation-state</td><td>Espionage, disruption</td><td>Long, quiet access to government networks</td></tr>' +
      '</table>' +

      '<h3>Defense in depth</h3>' +
      '<p>No single control is enough. Good security stacks several layers, so one failure does not give the attacker everything. Start the layers from the outside in:</p>' +
      '<ol class="cy-steps">' +
        '<li><strong>People and policy:</strong> training, rules for passwords and data, who can approve access.</li>' +
        '<li><strong>Network:</strong> firewalls and segments that limit which systems can talk.</li>' +
        '<li><strong>Host:</strong> updates, antivirus, and locked-down accounts on each computer.</li>' +
        '<li><strong>Application:</strong> safe code, input checks, and secure logins.</li>' +
        '<li><strong>Data:</strong> encryption, backups, and limits on who can read it.</li>' +
      '</ol>' +

      '<h3>Lab 1: Match the goal</h3>' +
      '<p class="cy-note">For each situation, pick the CIA goal it protects. Then check your answers.</p>' +
      '<div id="fx-scen"></div>' +
      '<div class="cy-row" style="margin-top:8px"><button class="cy-btn go" type="button" id="fx-check">Check matches</button><span class="cy-note" id="fx-score"></span></div>' +

      '<h3>Lab 2: Quiz</h3>' +
      '<div id="fx-quiz"></div>';

    var box = document.getElementById("fx-scen");
    box.innerHTML = scen.map(function (s, i) {
      return '<div class="cy-panel" style="padding:14px"><p style="margin:0 0 10px;color:#e6edf5">' + (i + 1) + ". " + api.esc(s.t) + "</p>" +
        '<div class="cy-row">' + ["C", "I", "A"].map(function (k) {
          return '<button class="cy-btn" type="button" data-i="' + i + '" data-k="' + k + '">' + names[k] + "</button>";
        }).join("") + '<span class="cy-mark" data-m="' + i + '">no pick</span></div></div>';
    }).join("");

    box.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-k]");
      if (!b) return;
      var i = Number(b.getAttribute("data-i"));
      picks[i] = b.getAttribute("data-k");
      box.querySelectorAll('button[data-i="' + i + '"]').forEach(function (x) { x.classList.toggle("sel", x === b); x.style.borderColor = x === b ? "#5ee6a8" : ""; });
      box.querySelector('[data-m="' + i + '"]').textContent = names[picks[i]];
    });

    document.getElementById("fx-check").addEventListener("click", function () {
      var right = scen.filter(function (s, i) { return picks[i] === s.a; }).length;
      var score = document.getElementById("fx-score");
      score.innerHTML = right + " of " + scen.length + " correct. " + (right === scen.length
        ? '<span class="cy-ok">All matched. The CIA goal each situation protects is the one that would be harmed if it failed.</span>'
        : '<span class="cy-warn">Look again at which goal would be lost if the situation went wrong.</span>');
      if (right === scen.length) api.done("cia");
    });

    api.quiz(document.getElementById("fx-quiz"), [
      { q: "A hacker floods a website with traffic until it goes offline. Which goal is attacked?", choices: ["Confidentiality", "Integrity", "Availability"], answer: 2, why: "Denial-of-service attacks target availability: the service stops working." },
      { q: "Which control best protects integrity of a downloaded file?", choices: ["Encryption of the connection", "A checksum or digital signature", "A strong password on the server"], answer: 1, why: "A checksum or signature shows that the file changed. Encryption of the connection protects confidentiality, not the file itself." },
      { q: "Why is defense in depth better than one strong firewall?", choices: ["Firewalls are not needed", "If one layer fails, others still protect the system", "It is cheaper to use many layers"], answer: 1, why: "Layers reduce the damage from any single failure, such as a stolen password or an unpatched program." }
    ], function () { api.done("quiz"); });
  }
});
