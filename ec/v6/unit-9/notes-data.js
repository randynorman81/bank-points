/* Notes for the v6 course, Unit 9: Payments and Security. Rendered by ../../notes-engine.js */
(function () {
  var D = (window.NOTES_DATA = window.NOTES_DATA || {});

  var CARD_SVG = '<svg viewBox="0 0 520 150" role="img" aria-label="Three ways a card can send payment data: magnetic stripe copies the same number, chip makes a one-time code, tap sends a short-lived token"><g font-size="12" text-anchor="middle"><rect x="10" y="20" width="155" height="110" rx="8" fill="#151A24" stroke="#FCA5A5" stroke-width="2"/><text x="87" y="46" fill="#EAEFF6" font-weight="700">Magnetic stripe</text><text x="87" y="70" fill="#B7C3D4">same number every time</text><text x="87" y="92" fill="#FCA5A5">easy to copy</text><rect x="182" y="20" width="155" height="110" rx="8" fill="#151A24" stroke="#FDD877" stroke-width="2"/><text x="259" y="46" fill="#EAEFF6" font-weight="700">Chip</text><text x="259" y="70" fill="#B7C3D4">one-time code per purchase</text><text x="259" y="92" fill="#FDD877">copy is useless later</text><rect x="354" y="20" width="155" height="110" rx="8" fill="#151A24" stroke="#5FD8DF" stroke-width="2"/><text x="431" y="46" fill="#EAEFF6" font-weight="700">Tap or wallet</text><text x="431" y="70" fill="#B7C3D4">short-lived token</text><text x="431" y="92" fill="#5FD8DF">card number stays hidden</text></g></svg>';

  var VEND_SVG = '<svg viewBox="0 0 520 170" role="img" aria-label="Vending machine states: Waiting, Collecting coins, Vending, Returning change, back to Waiting"><g font-size="13" text-anchor="middle"><rect x="10" y="60" width="110" height="46" rx="8" fill="#151A24" stroke="#5FD8DF" stroke-width="2"/><text x="65" y="88" fill="#EAEFF6">Waiting</text><rect x="150" y="60" width="130" height="46" rx="8" fill="#151A24" stroke="#FDD877" stroke-width="2"/><text x="215" y="88" fill="#EAEFF6">Collecting</text><rect x="310" y="60" width="95" height="46" rx="8" fill="#151A24" stroke="#34D399" stroke-width="2"/><text x="357" y="88" fill="#EAEFF6">Vending</text><rect x="430" y="60" width="80" height="46" rx="8" fill="#151A24" stroke="#8B9AAE" stroke-width="2"/><text x="470" y="88" fill="#EAEFF6" font-size="12">Change</text></g><path d="M120 83 H150 M280 83 H310 M405 83 H430" stroke="#8B9AAE" stroke-width="2.5"/><text x="260" y="150" font-size="12" fill="#B7C3D4" text-anchor="middle">each coin adds to the credit; select vends only when credit covers the price</text></svg>';

  D["9.1"] = {
    id: "9.1", lessonFile: "9-1.html", codehs: "Unit 9: Payments and Security",
    title: "A PIN Lock with a Lockout", tags: ["Lesson 9.1"],
    deck: "A PIN lock is a state machine with a secret inside it. It has to answer wrong guesses in a way that protects the secret.",
    sections: [
      { h: "The secret and the check", b: [
        ["p", "The PIN is stored in the program. Each guess is compared to it. If they match, the lock opens. If not, the lock counts the wrong guess."],
        ["code", "py", "PIN = '2580'\n\ndef check(guess):\n    if guess == PIN:\n        return 'open'\n    return 'wrong'"],
        ["p", "Notice the test uses ==. A guess of '2580' matches. A guess of 2580 as a number does not match a string. Keep the PIN and the guesses the same type."],
        ["predict", { q: "What does check('2581') return?", code: "PIN = '2580'\ncheck('2581')", lang: "py", opts: ["open", "wrong"], ans: 1, why: "The guess does not match the stored PIN, so the function returns 'wrong'." }]
      ]},
      { h: "Lockout after three wrong guesses", b: [
        ["p", "A lock that accepts unlimited guesses can be broken by trying every 4-digit PIN, which is only 10,000 guesses. A lockout stops that by refusing guesses after a limit."],
        ["code", "py", "PIN = '2580'\nMAX_TRIES = 3\nwrong = 0\nlocked = False\n\ndef check(guess):\n    global wrong, locked\n    if locked:\n        return 'locked'\n    if guess == PIN:\n        wrong = 0\n        return 'open'\n    wrong = wrong + 1\n    if wrong >= MAX_TRIES:\n        locked = True\n        return 'locked'\n    return 'wrong'\n\nfor g in ['1111', '2222', '3333', '2580']:\n    print(g, check(g))"],
        ["trace", { lang: "py", code: ["wrong = 0", "check('1111')", "wrong = wrong + 1 (now 1)", "check('2222')", "wrong = wrong + 1 (now 2)", "check('3333')", "wrong = wrong + 1 (now 3)", "locked = True"], steps: [[0, { wrong: 0 }, "", "The counter starts at 0."], [2, { wrong: 1 }, "", "First wrong guess."], [4, { wrong: 2 }, "", "Second wrong guess."], [6, { wrong: 3 }, "", "Third wrong guess reaches MAX_TRIES."], [7, { wrong: 3, locked: "True" }, "", "The lock is now locked. Even the right PIN is refused."]] }],
        ["predict", { q: "After three wrong guesses, what does the program print for the right PIN '2580'?", code: "for g in ['1111', '2222', '3333', '2580']:\n    print(g, check(g))", lang: "py", opts: ["2580 open", "2580 locked", "2580 wrong"], ans: 1, why: "Once locked, every guess is refused, including the right PIN. That is the point of a lockout." }]
      ]},
      { h: "Why it matters", b: [
        ["warn", "Never print the PIN, and never store it in a message or log. A printed PIN is a stolen PIN."],
        ["hint", "Your code must include: a stored PIN, a wrong-guess counter, a locked state, and a check that refuses guesses while locked."]
      ]}
    ]
  };

  D["9.2"] = {
    id: "9.2", lessonFile: "9-2.html", codehs: "Unit 9: Payments and Security",
    title: "How a Card Pays", tags: ["Lesson 9.2"],
    deck: "A card is a small embedded system. How it sends payment data decides whether a copy of that data is worth anything to a thief.",
    sections: [
      { h: "The case", b: [
        ["p", "In late 2013, Target announced that malware on its point-of-sale terminals had captured card data from about 40 million cards during the holiday shopping season. The malware read the card information as it was swiped, before it was encrypted for the bank."],
        ["p", "The attack worked because the terminals held the card data in a form the malware could read. Newer payment systems were designed to remove that weakness."]
      ]},
      { h: "Three ways to pay", b: [
        ["svg", CARD_SVG, "Three card methods. The stripe sends the same number every time. A chip makes a one-time code. A tap or wallet sends a short-lived token."],
        ["table", ["Method", "What it sends", "Copy risk"], [["Magnetic stripe", "the same card number each swipe", "high"], ["Chip (EMV)", "a one-time code for this purchase", "low"], ["Tap or phone wallet", "a token that stands in for the card number", "low"]]],
        ["p", "A chip card has a small processor. For each purchase, it creates a code that works once. A thief who copies that code cannot reuse it."]
      ]},
      { h: "Check the method", b: [
        ["predict", { q: "A thief copies the data from a purchase made with a chip card. Can they use it to buy something new?", code: "", lang: "py", opts: ["Yes, for any amount", "No, the code only works for that purchase"], ans: 1, why: "A chip makes a one-time code. Reusing a copy does not work for a new purchase." }],
        ["match", [["Chip (EMV)", "a one-time code for each purchase"], ["Token", "a stand-in for the card number"], ["Point-of-sale terminal", "the device that reads a card at a store"], ["Malware", "software that reads data it should not"]]]
      ]}
    ]
  };

  D["9.3"] = {
    id: "9.3", lessonFile: "9-3.html", codehs: "Unit 9: Payments and Security",
    title: "The Vending Machine", tags: ["Lesson 9.3"],
    deck: "A vending machine takes money, holds credit, and vends only when the credit covers the price. It is a state machine with a money counter inside.",
    sections: [
      { h: "States", b: [
        ["p", "A vending machine moves through a few states: Waiting, Collecting coins, Vending, and Returning change. Each coin adds to the credit. A selection vends only when the credit covers the price."],
        ["svg", VEND_SVG, "The vending machine states. Coins build credit, and the select button vends only when the credit is enough."],
        ["p", "The credit is a number that changes. Money is kept in cents, as whole numbers, so 25 + 25 + 25 is exact."]
      ]},
      { h: "The events", b: [
        ["p", "The program reads a list of events. A coin event adds its value. A select event either vends (and clears the credit) or reports how much more is needed."],
        ["code", "py", "price = 75\ncredit = 0\nevents = ['coin 25', 'coin 25', 'coin 25', 'select A1', 'coin 10', 'select A1']\n\nfor e in events:\n    if e.startswith('coin'):\n        credit = credit + int(e.split()[1])\n        print('credit', credit)\n    elif e.startswith('select'):\n        if credit >= price:\n            print('vend, change', credit - price)\n            credit = 0\n        else:\n            print('need', price - credit, 'more')"],
        ["trace", { lang: "py", code: ["credit = 0", "credit = credit + 25", "credit = credit + 25", "credit = credit + 25", "vend, change 0", "credit = credit + 10", "need 65 more"], steps: [[0, { credit: 0 }, "", "The credit starts at zero."], [1, { credit: 25 }, "credit 25", "First coin."], [2, { credit: 50 }, "credit 50", "Second coin."], [3, { credit: 75 }, "credit 75", "Third coin. Now the credit equals the price."], [4, { credit: 0 }, "vend, change 0", "Select vends. Change is 0 and the credit resets."], [5, { credit: 10 }, "credit 10", "A dime is added."], [6, { credit: 10 }, "need 65 more", "10 is not enough for 75, so the machine reports the shortfall."]] }]
      ]},
      { h: "Predict and check", b: [
        ["predict", { q: "credit is 100 and price is 75. What does the select event print?", code: "if credit >= price:\n    print('vend, change', credit - price)", lang: "py", opts: ["vend, change 25", "need 25 more", "vend, change 100"], ans: 0, why: "100 is at least 75, so it vends. The change is 100 minus 75, which is 25." }],
        ["hint", "Your code must include: a price, a credit that adds coins, a select check that vends or reports the shortfall, and a reset to zero after a sale."]
      ]}
    ]
  };

  D["9.4"] = {
    id: "9.4", lessonFile: "9-4.html", codehs: "Unit 9: Payments and Security",
    title: "Unit Check: Fixing a Broken Machine", tags: ["Unit check"],
    deck: "This unit ends with a bug hunt. A vending machine that never vends has a bug somewhere in its state checks. Find it with a trace, not a guess.",
    sections: [
      { h: "The bug", b: [
        ["code", "py", "price = 75\ncredit = 75\nif credit > price:\n    print('vend')\nelse:\n    print('need more')"],
        ["predict", { q: "What does this program print?", code: "price = 75\ncredit = 75\nif credit > price:\n    print('vend')\nelse:\n    print('need more')", lang: "py", opts: ["vend", "need more", "nothing"], ans: 1, why: "75 is not greater than 75, so the else branch runs. The test should be >=." }],
        ["warn", "Exact-price bugs are common. A test with > instead of >= refuses a customer who paid exactly the price."]
      ]},
      { h: "Debugging steps", b: [
        ["order", { q: "Put the debugging steps in the order a careful programmer uses.", lines: ["Reproduce the problem with a known input", "Print or trace the values before the bad line", "Find the first line where a value is wrong", "Change one thing", "Test again with the same input and a new one"], why: "Reproduce first, then find where the value goes wrong. Change one thing at a time so you know what fixed it.", hint: "Changing five things at once hides which change mattered." }],
        ["hint", "Your report should name the input, the first wrong value, the line that caused it, and the one change that fixed it."]
      ]},
      { h: "Check yourself", b: [
        ["match", [["Reproduce", "make the problem happen again with a known input"], ["Trace", "step through the lines and watch the values"], ["Lockout", "refuses guesses after too many wrong tries"], ["Token", "a stand-in for a card number"]]],
        ["p", "Explain why the vending machine bug is a state or a test problem, and which line you would change."]
      ]}
    ]
  };

  /* End-of-lesson text and quiz, built from each lesson's predict blocks. */
  Object.keys(D).forEach(function (k) {
    var L = D[k];
    if (!L.end) L.end = ["Lesson complete", "Submit your answers in Google Classroom."];
    if (!L.quiz) {
      L.quiz = [];
      L.sections.forEach(function (s) {
        s.b.forEach(function (b) {
          if (b[0] === "predict") {
            var p = b[1], q = p.q;
            if (p.code) q += "<br><code>" + p.code.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\n/g, "<br>") + "</code>";
            L.quiz.push([q, p.opts, p.ans, p.why]);
          }
        });
      });
    }
  });
})();
