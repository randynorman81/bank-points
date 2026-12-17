/* Unit 9 assignments (MicroPython in Wokwi, plus paper work). Edit the text here, then reload the page.
   yours = the parts only the student can supply. check = the in-class question the teacher can ask. */
window.V6_ASSIGN = {
  unit: "9",
  title: "Unit 9: Payments and Security",
  lessons: {
    "9.1": {
      title: "PIN Lock with Your Own Lockout Time",
      points: 10,
      goal: "Build a PIN lock in Wokwi that locks after three wrong tries, and change the lockout time to a value you choose and justify.",
      tasks: [
        "Open the Wokwi PIN lock project your teacher shares. Use the test PIN 2580 only. Never use a real PIN in the simulator.",
        "Change the lockout time from 30 seconds to a value you choose. Write the value and your reason for it.",
        "Test your lock: 3 wrong tries, a wait, then a correct PIN. Record the result of each step.",
        "Explain in one sentence why a lockout protects against guessing."
      ],
      yours: [
        "Your Wokwi link, showing the lock with your lockout time.",
        "Your lockout time and your own reason for it.",
        "Your test record with the result of each step."
      ],
      submit: "Submit the Wokwi link, the lockout reason, the test record, and the sentence in Google Classroom.",
      check: "Be ready to explain what a lockout does to someone guessing 10,000 PINs."
    },
    "9.2": {
      title: "Trace a Tap-to-Pay Transaction",
      points: 10,
      goal: "Trace one card payment from the tap to the approval, and explain what a stolen token does and does not reveal.",
      tasks: [
        "Choose a card or phone payment you made (or one your teacher describes). Write the steps in order from the tap to the approval.",
        "For each step, write what travels: the handshake, the token, or the approval message.",
        "Explain why a stolen token is less useful than a stolen card number.",
        "Write one fraud protection you would turn on, and why."
      ],
      yours: [
        "Your ordered steps from a payment you made, with the time you made it.",
        "Your description of what travels at each step, in your own words.",
        "Your fraud protection choice and reason."
      ],
      submit: "Submit the steps, the descriptions, the explanation, and the protection in Google Classroom. Do not include any card number.",
      check: "Your teacher may ask what a merchant can see from a token and what it cannot see."
    },
    "9.3": {
      title: "Vending Machine with Change",
      points: 10,
      goal: "Build a vending machine in Wokwi that accepts coins, dispenses when paid, and makes change.",
      tasks: [
        "Open the Wokwi vending machine project your teacher shares. Set the price to a value you choose, between 40 and 75 cents.",
        "Test three sales: an exact payment, an overpayment, and an underpayment. Record the output for each.",
        "Explain how your machine makes change for your overpayment test, step by step.",
        "Save your Wokwi link."
      ],
      yours: [
        "Your chosen price and your reason for it.",
        "Your three test records from your own runs.",
        "Your change explanation, in your own words, and your Wokwi link."
      ],
      submit: "Submit the price, the test records, the explanation, and the link in Google Classroom.",
      check: "Your teacher may enter a new coin in the simulator and ask you to predict the change before it prints."
    },
    "9.4": {
      title: "Unit Check: Fix a Broken Machine",
      points: 20,
      goal: "Find and fix a bug in a broken vending machine, and write a repair log that proves the fix works.",
      tasks: [
        "Open the broken Wokwi machine your teacher provides. Test the sale that should fail, and record what it does.",
        "Find the bug by printing the total and the price at each step. Write the line that caused the bug.",
        "Fix the bug. Re-run the failing sale and the three normal tests from lesson 9.3, and record the results.",
        "Write a repair log with the symptom, the test that showed the bug, the line you changed, and the test that shows the fix."
      ],
      yours: [
        "Your record of the failing sale from your own run.",
        "The line you found and changed, with your own description of why it was wrong.",
        "Your repair log and the results of your re-tests."
      ],
      submit: "Submit the repair log and the Wokwi link in Google Classroom.",
      check: "Your teacher may introduce a second bug and ask you to find it in class."
    }
  }
};
