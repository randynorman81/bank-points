// Lesson 1.5: How Strong Is Your Password?  Notes: ist/unit-1/1-5-notes.html (ten terms plus the password lab)
export default {
 "id": "1.5",
 "title": "How Strong Is Your Password?",
 "w": {
  "pts": 50,
  "intro": "You will go through the 1.5 password notes: seven attack terms, three defenses and the password lab at the bottom of the page. The lab questions need you to actually type into it. You need 100% to open the assignment, and you can check as many times as you like.",
  "steps": [
   {
    "h": "The attacks",
    "links": [
     {
      "label": "Open the 1.5 notes",
      "href": "../unit-1/1-5-notes.html"
     }
    ],
    "read": "<p>Open the notes and read the left side, <b>How Attackers Crack Passwords</b>. Read every card.</p>",
    "items": [
     {
      "t": "match",
      "q": "Match each attack term to what the notes says it is.",
      "pairs": [
       [
        "Brute-force attack",
        "Trying every possible combination, one by one, until one works"
       ],
       [
        "Dictionary attack",
        "Starting from real words and leaked lists, then adding predictable tweaks"
       ],
       [
        "Credential stuffing",
        "Trying one site's leaked username and password on many other sites"
       ],
       [
        "Keylogger",
        "Software that secretly records every key you press"
       ],
       [
        "Hash and rainbow table",
        "A lookup chart of pre-computed scrambled versions of common passwords"
       ]
      ],
      "hint": "Each of the five has its own card on the left side."
     },
     {
      "t": "mc",
      "q": "According to the notes, what actually decides how many guesses an attacker needs?",
      "c": "Entropy: how unpredictable the password is",
      "w": [
       "How complicated the password looks to a person",
       "How many symbols the password happens to have",
       "How long ago the password was last changed"
      ],
      "hint": "The Entropy card says it is not about looking complicated."
     },
     {
      "t": "mc",
      "q": "Why does leetspeak (P@ssw0rd!) barely slow an attacker down?",
      "c": "Cracking tools check those swaps automatically",
      "w": [
       "Attackers cannot type symbols into login pages",
       "Sites reject passwords that contain an at-sign",
       "Hashes ignore any characters that are not letters"
      ],
      "hint": "Leetspeak Substitution card."
     },
     {
      "t": "mc",
      "q": "Why is no password \"strong enough\" to beat a keylogger?",
      "c": "The attacker never has to guess; they read what you typed",
      "w": [
       "Keyloggers can only be used on short passwords",
       "Keyloggers only work when a site has no hashing",
       "A strong password is blocked by the keylogger"
      ],
      "hint": "Keylogger card."
     },
     {
      "t": "text",
      "q": "Sites do not store your actual password. They store a scrambled version called a what?",
      "a": [
       "hash",
       "a hash",
       "password hash"
      ],
      "hint": "Hash and Rainbow Table card.",
      "ph": "One word"
     }
    ]
   },
   {
    "h": "The defenses",
    "links": [
     {
      "label": "Open the 1.5 notes",
      "href": "../unit-1/1-5-notes.html"
     }
    ],
    "read": "<p>Read the right side, <b>What Actually Defends You</b>, and the closing line about \"7 ways in, 3 ways to actually stop them.\"</p>",
    "items": [
     {
      "t": "match",
      "q": "Match each defense to what the notes says it does.",
      "pairs": [
       [
        "MFA",
        "A second proof of identity beyond the password, such as a code on your phone"
       ],
       [
        "Passphrase",
        "A string of random, unrelated words instead of one word with substitutions"
       ],
       [
        "Password manager",
        "Makes and remembers a unique random password for every site"
       ]
      ],
      "hint": "Three cards on the right side."
     },
     {
      "t": "mc",
      "q": "Which attack does a password manager solve, according to the notes?",
      "c": "The reuse problem that makes credential stuffing possible",
      "w": [
       "The problem of keyloggers that record every key you press",
       "The problem of rainbow tables being published on the internet",
       "The problem of sites that keep no passwords on file at all"
      ],
      "hint": "Password Manager card."
     },
     {
      "t": "mc",
      "q": "The notes count how many ways in and how many ways to stop them. What are the counts?",
      "c": "7 ways in and 3 ways to stop them",
      "w": [
       "3 ways in and 7 ways to stop them",
       "5 ways in and 5 ways to stop them",
       "10 ways in and 1 way to stop them"
      ],
      "hint": "The line under the cards starts with the numbers."
     },
     {
      "t": "mc",
      "q": "What does the notes say beats trying to out-clever any single attack?",
      "c": "Layering a passphrase, a password manager and MFA together",
      "w": [
       "Picking one very long and complex password for every site",
       "Changing your one password every single week of the year",
       "Hiding your username on every single site that you use"
      ],
      "hint": "End of the paragraph about the imbalance."
     }
    ]
   },
   {
    "h": "The password lab",
    "links": [
     {
      "label": "Open the 1.5 notes",
      "href": "../unit-1/1-5-notes.html"
     }
    ],
    "read": "<p>Scroll to <b>Try it: crack your own made-up password</b>. Use made-up passwords only, never a real one. Type each test password into the lab and read what it says.</p>",
    "items": [
     {
      "t": "mc",
      "q": "Type <code>P@ssw0rd!</code> into the lab. What does it say?",
      "c": "Cracked instantly: a common word with simple tricks",
      "w": [
       "It needs about 4 days of nonstop guessing to crack",
       "It needs more than a billion years of guessing to crack",
       "It cannot be tested at all because it contains a symbol"
      ],
      "hint": "Type it exactly and read the red box."
     },
     {
      "t": "num",
      "q": "Type <code>Qx7#vLm2</code> into the lab. About how many bits does it report?",
      "a": 53,
      "ph": "A whole number",
      "hint": "Read the number that comes right after the word About."
     },
     {
      "t": "num",
      "q": "Type <code>river-comet-anchor-maple</code> (four random words) into the lab. About how many bits does it report?",
      "a": 52,
      "ph": "A whole number",
      "hint": "Words separated by dashes are counted as words."
     },
     {
      "t": "mc",
      "q": "What does comparing those two results show?",
      "c": "Four random words are about as strong as 8 random characters",
      "w": [
       "Symbols are always better than a string of random words",
       "Short passwords are always better than any long passwords",
       "Words can never be as strong as a group of symbols"
      ],
      "hint": "Compare the two bit numbers you just found."
     },
     {
      "t": "write",
      "q": "In your own words, explain why layering a passphrase, a password manager and MFA beats trying to make one clever password. (2 to 3 sentences)",
      "min": 25,
      "kw": [
       [
        "layer",
        "together",
        "all three",
        "each",
        "more than one",
        "combine"
       ],
       [
        "passphrase",
        "password manager",
        "mfa",
        "multi-factor",
        "second"
       ],
       [
        "reuse",
        "stuffing",
        "stolen",
        "leak",
        "breach",
        "guess",
        "keylogger"
       ]
      ],
      "need": 3,
      "hint": "Say that each defense stops a different attack and name at least one attack."
     }
    ]
   }
  ]
 },
 "a": {
  "pts": 100,
  "company": "Netflix",
  "color": "#E50914",
  "tagline": "You are on the Netflix account security team. Millions of accounts have weak passwords, and an attacker has a list of leaked ones.",
  "from": "Theo Nakamura, Account Security",
  "subject": "Why your password is probably weaker than you think",
  "email": "<p>When one site gets breached, attackers try the same email and password on every other site. They do not need to be clever. They need people to reuse passwords. Today you will see what makes a password strong, and what actually beats attackers.</p><p>This is a classroom simulation, so the accounts are made up.</p>",
  "steps": [
   {
    "h": "How attackers get in",
    "read": "<p>Seven ways in, three ways to stop them.</p>",
    "items": [
     {
      "t": "match",
      "q": "Match each attack to what it is.",
      "pairs": [
       [
        "Brute force",
        "Trying every possible combination until one works"
       ],
       [
        "Dictionary attack",
        "Starting from real words and leaked lists, then adding predictable tweaks"
       ],
       [
        "Credential stuffing",
        "Trying a leaked password from one site on many other sites"
       ],
       [
        "Keylogger",
        "Reading what you type, so no guessing is needed"
       ]
      ],
      "why": "Different attacks defeat different mistakes."
     },
     {
      "t": "mc",
      "q": "Why does a password like P@ssw0rd! barely slow an attacker down?",
      "c": "Cracking tools check those swaps automatically",
      "w": [
       "Special characters are not allowed by most sites",
       "Attackers never try passwords with symbols",
       "The exclamation mark is easy for tools to skip"
      ],
      "why": "Leetspeak swaps are predictable, so the entropy is low."
     }
    ]
   },
   {
    "h": "What actually works",
    "read": "<p>Theo wants the defenses.</p>",
    "items": [
     {
      "t": "match",
      "q": "Match each defense to what it does.",
      "pairs": [
       [
        "MFA",
        "A second proof of identity beyond the password"
       ],
       [
        "Passphrase",
        "A string of random, unrelated words"
       ],
       [
        "Password manager",
        "Creates and remembers a different password for every site"
       ]
      ],
      "why": "A password manager solves the reuse problem that makes credential stuffing possible."
     },
     {
      "t": "text",
      "q": "Sites do not store your actual password. They store a scrambled version called a what? Type one word.",
      "a": [
       "hash"
      ],
      "ph": "One word",
      "why": "A hash is a scrambled version of your password."
     }
    ]
   },
   {
    "h": "The recommendation",
    "read": "<p>Theo needs a short recommendation for new users.</p>",
    "items": [
     {
      "t": "mc",
      "q": "What does the notes say beats trying to out-clever any single attack?",
      "c": "Layering a passphrase, a password manager and MFA together",
      "w": [
       "Making one very long password and reusing it",
       "Changing your password every week",
       "Adding more symbols to your current password"
      ],
      "why": "Layers beat cleverness."
     },
     {
      "t": "write",
      "q": "Write a recommendation for a new Netflix user. Name three layers of defense and say what each one does in one short phrase.",
      "min": 50,
      "kw": [
       [
        "passphrase",
        "random words",
        "long"
       ],
       [
        "password manager",
        "manager"
       ],
       [
        "mfa",
        "2fa",
        "second",
        "two-factor",
        "code"
       ]
      ],
      "need": 3,
      "why": "A strong recommendation names a passphrase, a password manager and MFA, and says what each does."
     }
    ]
   }
  ]
 }
};
