/* Unit 9 Parsons puzzles (MicroPython in Wokwi). Edit the lines here, then reload. Keep the indentation in each piece. */
window.V6_PARSONS = {
  unit: "9",
  title: "Unit 9: Payments and Security",
  lessons: {
    "9.1": {
      title: "A PIN Lock with a Lockout",
      problems: [
        {
          title: "Check one guess",
          story: "Put the lines that check one PIN guess, in order.",
          steps: [
            "guess = input_pin()",
            "if guess == PIN:",
            "    unlock()",
            "else:",
            "    wrong_tries = wrong_tries + 1"
          ],
          decoys: ["    print('Hello')"],
          why: "The guess is read first, then compared with the stored PIN. A wrong guess adds one to the count."
        },
        {
          title: "Lock after three tries",
          story: "Put the lines that lock the keypad after three wrong tries, in order.",
          steps: [
            "if wrong_tries >= 3:",
            "    locked = True",
            "    lock_start = time.time()"
          ],
          decoys: [],
          why: "The lock is set when the count reaches three. The start time lets the program time the lockout."
        },
        {
          title: "Lockout ends",
          story: "Put the steps of the lockout ending after 30 seconds, in order.",
          steps: [
            "Check the time since lock_start",
            "If 30 seconds have passed, set locked to False",
            "Reset wrong_tries to 0",
            "Accept a new PIN guess"
          ],
          decoys: [],
          why: "The lockout ends by time, and the wrong-try count is reset so the user gets a fresh start."
        },
        {
          title: "Test PIN in Wokwi",
          story: "Put the steps of testing the PIN lock in Wokwi, in order.",
          steps: [
            "Enter the test PIN 2580 and confirm the lock opens",
            "Enter 3 wrong PINs and confirm the lock locks",
            "Wait 30 seconds and confirm the lock opens for a new guess",
            "Record each result in your log"
          ],
          decoys: ["Enter the teacher's real PIN"],
          why: "Test with the test PIN only, and check each rule in order: correct, wrong, lockout, and reset."
        }
      ]
    },
    "9.2": {
      title: "How a Card Pays",
      problems: [
        {
          title: "Tap to pay",
          story: "Put the steps of a contactless card payment, in order.",
          steps: [
            "The card and the reader exchange a secure handshake",
            "The card sends an encrypted payment token",
            "The reader sends the token to the payment network",
            "The network approves the payment and the reader shows approved"
          ],
          decoys: ["The reader plays a song"],
          why: "The card sends a token, not the card number itself, and the network approves or declines the payment."
        },
        {
          title: "The 2013 retail breach",
          story: "Put the steps of how stolen card data spread in the 2013 Target breach, in order, at a general level.",
          steps: [
            "Attackers got into the store's network through a vendor's access",
            "They installed software on the point-of-sale systems",
            "The software collected card data as payments were made",
            "About 40 million card accounts were exposed"
          ],
          decoys: [],
          why: "Breaches happen through weak links such as vendors, and malware on the payment systems collects the data."
        },
        {
          title: "Why tokens help",
          story: "Put the steps of why a stolen token is less useful than a stolen card number, in order.",
          steps: [
            "The token is tied to one transaction",
            "A thief who copies it cannot reuse it for another purchase",
            "The card number stays hidden from the merchant"
          ],
          decoys: [],
          why: "Tokens limit what a stolen copy is worth, so a breach is less damaging."
        },
        {
          title: "Protect the card",
          story: "Put the steps of a user protecting a card from fraud, in order.",
          steps: [
            "Turn on alerts for every purchase",
            "Check the statement each month",
            "Report any unknown charge right away",
            "Cancel the card if its number was exposed"
          ],
          decoys: ["Share the card number on a public post"],
          why: "Alerts catch fraud early, and quick reporting limits the loss."
        }
      ]
    },
    "9.3": {
      title: "The Vending Machine",
      problems: [
        {
          title: "Accept coins and total them",
          story: "Put the lines that add a coin to the total, in order.",
          steps: [
            "coin = read_coin()",
            "if coin in (5, 10, 25):",
            "    total = total + coin",
            "print('Total:', total)"
          ],
          decoys: ["total = coin * coin"],
          why: "The coin is read, checked against the valid coin values, then added to the total before printing."
        },
        {
          title: "Dispense when paid",
          story: "Put the lines that dispense an item only when the total is enough, in order.",
          steps: [
            "if total >= price:",
            "    dispense(item)",
            "    total = total - price",
            "else:",
            "    print('Insert', price - total, 'more')"
          ],
          decoys: [],
          why: "The price is checked first. The machine dispenses only when the total covers it, and shows what is still owed."
        },
        {
          title: "Make change",
          story: "Put the steps of making change for 35 cents owed, in order.",
          steps: [
            "Find the change owed: 35 cents",
            "Give the largest coin that fits: a 25 cent coin",
            "Repeat with the remaining 10 cents: give a 10 cent coin",
            "Return the change"
          ],
          decoys: [],
          why: "Making change works from the largest coin down, the same way you would count it by hand."
        },
        {
          title: "Trace a sale",
          story: "Put the steps of tracing a sale with two coins, in order.",
          steps: [
            "Start with total equal to 0",
            "Add the first coin of 25, so total is 25",
            "Add the second coin of 10, so total is 35",
            "Price is 30, so dispense the item and set total to 5"
          ],
          decoys: [],
          why: "Tracing the variables through each step shows exactly what the machine does."
        }
      ]
    },
    "9.4": {
      title: "Unit Check: Fixing a Broken Machine",
      problems: [
        {
          title: "Find the bug",
          story: "Put the steps of finding why the machine dispenses an item without enough money, in order.",
          steps: [
            "Print the total and the price each time a sale happens",
            "Check that the comparison uses >= and the right variables",
            "Check that the total is subtracted after dispensing",
            "Test with a sale that should fail, and confirm it does"
          ],
          decoys: ["Replace the coin slot with a bigger one"],
          why: "Print the values, check the comparison, then test a case that should fail."
        },
        {
          title: "Fix the comparison",
          story: "Put the lines of a fixed sale check in order.",
          steps: [
            "if total >= price:",
            "    dispense(item)",
            "    total = total - price"
          ],
          decoys: ["if total <= price:"],
          why: "The machine should dispense only when the total is greater than or equal to the price, so the comparison must be >=."
        },
        {
          title: "Security check",
          story: "Put the steps of checking the machine's PIN and payment code for safety, in order.",
          steps: [
            "Confirm the PIN is not printed to the screen",
            "Confirm the lockout runs after three wrong tries",
            "Confirm the payment code never stores full card numbers",
            "Write what you checked and what you changed"
          ],
          decoys: [],
          why: "Security checks confirm secrets stay secret, limits work, and sensitive data is not stored."
        },
        {
          title: "Write the repair log",
          story: "Put the parts of a repair log in order.",
          steps: [
            "The symptom you saw",
            "The test that showed the problem",
            "The line you changed",
            "The test that shows the fix works"
          ],
          decoys: ["A drawing of the machine's front panel"],
          why: "A repair log shows the symptom, the cause, the change, and the proof the fix worked."
        }
      ]
    }
  }
};
