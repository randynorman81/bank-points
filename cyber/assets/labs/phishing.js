/* Lab: Phishing Inbox. All senders, organizations, and addresses are made up for practice. */
CYBER.register({
  render: function (el, api) {
    var mails = [
      { from: "IT Helpdesk <helpdesk@schoolmail.example>", subj: "Reminder: your school password expires in 14 days",
        body: "Change your password from the student portal at portal.schoolmail.example. Your current password keeps working until then. Questions? Visit the help desk in room 12.",
        phish: false, why: "The sender matches the school's own domain, the request is routine, and it sends you to the normal portal. It does not ask for your current password." },
      { from: "Greenfield Credit Union <alerts@greenfield-cu-secure.example>", subj: "URGENT: account locked. Verify within 2 hours",
        body: "We detected unusual activity. Your account will be closed unless you verify it now. Enter your login password, debit card number, and PIN at the link below.",
        phish: true, why: "Red flags: it creates urgency, asks for a password, card number, and PIN (a bank never needs those by email), and the domain is a lookalike, not the bank's real domain." },
      { from: "Lakeside Parcel <tracking@lakeside-parcel.example>", subj: "Your package is on hold. Pay a $1.99 fee",
        body: "A delivery could not be completed. Pay the small redelivery fee within 24 hours to keep your package: pay-now.example/fee",
        phish: true, why: "Red flags: you were not expecting a package, the message asks for a payment through an unfamiliar link, and the urgency pushes you to act before you think." },
      { from: "Computer Science Teacher <teacher@schoolmail.example>", subj: "Unit 3 quiz moved to Thursday",
        body: "The Unit 3 quiz is now on Thursday, same room. Bring a pencil and your notes. Nothing else changed.",
        phish: false, why: "It comes from the school's domain and asks for nothing sensitive. Routine class news like this is normal." },
      { from: "IT Helpdesk <support@riverbend-it.example.net>", subj: "Your mailbox is full. Log in to keep receiving mail",
        body: "Your mailbox is full and new mail will bounce. Log in at the link below to free up space.",
        phish: true, why: "Red flags: the display name says Helpdesk for one organization, but the address belongs to another domain (riverbend-it.example.net). Click-to-login messages like this are a classic phishing lure." },
      { from: "Class Portal <notify@classportal.example>", subj: "New assignment posted: 3.2 Lab Report",
        body: "Your teacher posted an assignment. Open the class portal from your bookmarks to see the due date and instructions.",
        phish: false, why: "It tells you to use your bookmark, not a link in the email. It does not threaten you or ask for anything." }
    ];
    var picks = mails.map(function () { return null; });

    el.innerHTML =
      '<h2>Phishing Inbox</h2>' +
      '<p class="cy-lead">Phishing is a message that pretends to be someone you trust, so that you click a link, open a file, or give up a password. Your job is to sort each message.</p>' +
      '<h3>Check these before you act</h3>' +
      '<ul><li><strong>The sender address</strong>, not just the display name. Look at the domain after the @.</li>' +
      '<li><strong>Urgency or threats</strong> such as "act within 2 hours" or "account closed."</li>' +
      '<li><strong>Requests for secrets</strong>: passwords, PINs, card numbers, codes sent to you.</li>' +
      '<li><strong>Links</strong>: hover over them, or go to the site yourself using a bookmark.</li></ul>' +
      '<h3>Sort the six emails</h3>' +
      '<div id="ph-list"></div>' +
      '<div class="cy-row" style="margin-top:12px"><button class="cy-btn go" type="button" id="ph-check">Check my sorting</button><button class="cy-btn" type="button" id="ph-reset">Start over</button><span class="cy-note" id="ph-score"></span></div>';

    var list = document.getElementById("ph-list");
    function draw() {
      list.innerHTML = mails.map(function (m, i) {
        return '<div class="cy-panel" data-i="' + i + '">' +
          '<div class="cy-note" style="margin-bottom:4px">From: <span style="color:#cfe3f7">' + api.esc(m.from) + "</span></div>" +
          '<div style="font-weight:700;margin-bottom:8px">' + api.esc(m.subj) + "</div>" +
          '<p style="margin:0 0 12px;color:#cfdbe8">' + api.esc(m.body) + "</p>" +
          '<div class="cy-row"><button class="cy-choice" type="button" data-p="1" data-i="' + i + '" style="width:auto;min-width:150px">' + (picks[i] === true ? "\u2713 " : "") + "Phishing</button>" +
          '<button class="cy-choice" type="button" data-p="0" data-i="' + i + '" style="width:auto;min-width:150px">' + (picks[i] === false ? "\u2713 " : "") + "Legitimate</button>" +
          '<span class="cy-note" data-f="' + i + '"></span></div></div>';
      }).join("");
    }
    draw();

    list.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-p]");
      if (!b) return;
      picks[Number(b.getAttribute("data-i"))] = b.getAttribute("data-p") === "1";
      draw();
    });

    document.getElementById("ph-check").addEventListener("click", function () {
      var score = document.getElementById("ph-score");
      if (picks.some(function (p) { return p === null; })) { score.innerHTML = '<span class="cy-warn">Sort every email first.</span>'; return; }
      var right = 0;
      list.querySelectorAll(".cy-fb").forEach(function (n) { n.remove(); });
      mails.forEach(function (m, i) {
        var ok = picks[i] === m.phish;
        if (ok) right++;
        var panel = list.querySelector('[data-i="' + i + '"]');
        panel.insertAdjacentHTML("beforeend", '<p class="cy-fb" style="margin:10px 0 0;font-size:14px">' +
          (ok ? '<span class="cy-ok">Correct.</span> ' : '<span class="cy-bad">Not quite.</span> ') + api.esc(m.why) + "</p>");
      });
      score.innerHTML = right + " of " + mails.length + " correct. " + (right === mails.length
        ? '<span class="cy-ok">Every email sorted correctly.</span>' : '<span class="cy-warn">Read the explanations and try again with the same mail.</span>');
      if (right === mails.length) api.done("triage");
    });

    document.getElementById("ph-reset").addEventListener("click", function () {
      picks = mails.map(function () { return null; });
      document.getElementById("ph-score").textContent = "";
      draw();
    });
  }
});
