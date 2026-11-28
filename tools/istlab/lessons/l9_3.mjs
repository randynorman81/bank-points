// Lesson 9.3: Operating Systems Beyond the Desktop.  Notes: ist/unit-4/mobile-os-notes.html
export default {
 "id": "9.3",
 "title": "Operating Systems Beyond the Desktop",
 "back": "../unit-4/index.html",
 "w": {
  "pts": 50,
  "intro": "You will go through the Operating Systems Beyond the Desktop notes one part at a time. You need 100% to open the assignment, and you can check as many times as you like.",
  "steps": [
   {
    "h": "The OS moved to your pocket",
    "links": [
     {
      "label": "Open the OS Beyond the Desktop notes",
      "href": "../unit-4/mobile-os-notes.html"
     }
    ],
    "read": "<p>Open the notes and read <b>00: The OS Moved to Your Pocket</b>.</p>",
    "items": [
     {
      "t": "order",
      "q": "Put these events in order.",
      "items": [
       "iPhone and iOS (2007)",
       "The first Android phone (2008)",
       "The first Chromebooks (2011)"
      ],
      "hint": "The timeline."
     },
     {
      "t": "match",
      "q": "Match each OS to what it is built on or runs on.",
      "pairs": [
       [
        "iOS",
        "iPhone only, with Unix roots like macOS"
       ],
       [
        "Android",
        "Many brands, on the Linux kernel"
       ],
       [
        "ChromeOS",
        "Chromebooks, on the Linux kernel"
       ]
      ],
      "hint": "The comparison table."
     },
     {
      "t": "mc",
      "q": "About how many of every 10 smartphones worldwide run Android?",
      "c": "Roughly 7",
      "w": [
       "Roughly 2",
       "Roughly 5",
       "Roughly 10"
      ],
      "hint": "The paragraph under the table."
     },
     {
      "t": "mc",
      "q": "Why do many American students think iPhones are the default?",
      "c": "In the U.S. the split is close to even",
      "w": [
       "iPhones run on every network",
       "Android is not sold in the U.S.",
       "iPhones were invented first everywhere"
      ],
      "hint": "Same paragraph."
     }
    ]
   },
   {
    "h": "What OS is hiding in there?",
    "links": [
     {
      "label": "Open the OS Beyond the Desktop notes",
      "href": "../unit-4/mobile-os-notes.html"
     }
    ],
    "read": "<p>Read <b>01: What OS Is Hiding in There?</b> and tap each device.</p>",
    "items": [
     {
      "t": "match",
      "q": "Match each device to its OS.",
      "pairs": [
       [
        "Apple Watch",
        "watchOS"
       ],
       [
        "Samsung smart TV",
        "Tizen"
       ],
       [
        "Nintendo Switch",
        "Horizon OS"
       ],
       [
        "PlayStation 5",
        "A FreeBSD-based system"
       ],
       [
        "A Tesla's touchscreen",
        "A custom Linux-based system"
       ]
      ],
      "hint": "The six cards."
     },
     {
      "t": "mc",
      "q": "What does the notes call game consoles?",
      "c": "Computers wearing a costume",
      "w": [
       "Phones that have very large screens and keyboards",
       "Calculators",
       "Televisions"
      ],
      "hint": "The Nintendo Switch card."
     }
    ]
   },
   {
    "h": "Where OSes are headed",
    "links": [
     {
      "label": "Open the OS Beyond the Desktop notes",
      "href": "../unit-4/mobile-os-notes.html"
     }
    ],
    "read": "<p>Read <b>02: Where Operating Systems Are Headed</b>.</p>",
    "items": [
     {
      "t": "match",
      "q": "Match each trend to what it means.",
      "pairs": [
       [
        "Cloud-first",
        "The OS becomes a doorway, not a warehouse"
       ],
       [
        "AI built in",
        "Assistants like Copilot and Gemini move into the OS"
       ],
       [
        "Everything gets one",
        "Wearables, cars and TVs run purpose-built operating systems"
       ],
       [
        "Updates over the air",
        "Devices improve after you buy them, so update security matters"
       ]
      ],
      "hint": "The four trend cards."
     },
     {
      "t": "write",
      "q": "In your own words, explain the closing idea: \"The OS didn't disappear, it multiplied.\" (2 to 3 sentences)",
      "min": 25,
      "kw": [
       [
        "os",
        "operating system"
       ],
       [
        "everywhere",
        "everything",
        "phone",
        "watch",
        "car",
        "tv",
        "devices"
       ],
       [
        "chip",
        "manage",
        "six jobs",
        "same jobs",
        "multiplied"
       ]
      ],
      "need": 3,
      "hint": "Wherever there is a chip that needs managing, an OS manages it."
     }
    ]
   }
  ]
 },
 "a": {
  "pts": 100,
  "company": "Roku",
  "color": "#6C3C97",
  "tagline": "You are on the Roku platform team. Every screen in the house runs an operating system, and today you are naming them all.",
  "from": "Jamal Reyes, Platform Engineer",
  "subject": "What is running inside all this stuff? A scavenger hunt",
  "email": "<p>The family living room has a TV, a console, a watch, two phones and a car outside. Nobody thinks about the operating systems inside them. Today you will.</p><p>If it has a screen, a chip and updates, it almost certainly has an OS. This is a classroom simulation, so the family and the gadgets are made up.</p>",
  "steps": [
   {
    "h": "Name the OS",
    "read": "<p>Match each gadget to what runs inside it.</p>",
    "items": [
     {
      "t": "match",
      "q": "Match each device to its operating system.",
      "pairs": [
       [
        "An iPhone",
        "iOS"
       ],
       [
        "A Samsung phone",
        "Android"
       ],
       [
        "The school Chromebook",
        "ChromeOS"
       ],
       [
        "An Apple Watch",
        "watchOS"
       ],
       [
        "A Nintendo Switch",
        "Horizon OS"
       ]
      ],
      "why": "Phones, watches, consoles and laptops each run an OS built for the job."
     },
     {
      "t": "mc",
      "q": "Which two big phone systems are built on a Linux kernel?",
      "c": "Android and ChromeOS",
      "w": [
       "iOS and Android",
       "iOS and watchOS",
       "ChromeOS and iOS"
      ],
      "why": "Android and ChromeOS are built on the Linux kernel. iOS has Unix roots like macOS."
     }
    ]
   },
   {
    "h": "Phones: the big picture",
    "read": "<p>A customer asks Jamal about the two big phone systems.</p>",
    "items": [
     {
      "t": "match",
      "q": "Match each phone OS to its big idea.",
      "pairs": [
       [
        "iOS",
        "A controlled, consistent experience"
       ],
       [
        "Android",
        "Choice and customization"
       ],
       [
        "ChromeOS",
        "Cheap, fast and browser-first"
       ]
      ],
      "why": "Apple controls the experience, Google's Android runs on many brands, and ChromeOS is the browser promoted to run the computer."
     },
     {
      "t": "mc",
      "q": "Worldwide, roughly how many smartphones run Android?",
      "c": "About 7 out of every 10",
      "w": [
       "About 1 out of every 10",
       "About half, split evenly with iPhone",
       "Nearly all of them"
      ],
      "why": "Worldwide, about 7 in 10 smartphones run Android. In the U.S. the split is much closer to even, with iPhones slightly ahead."
     }
    ]
   },
   {
    "h": "Where it is all heading",
    "read": "<p>Jamal wants your take on the future.</p>",
    "items": [
     {
      "t": "order",
      "q": "Put these OS milestones in order, oldest first.",
      "items": [
       "2007: iPhone and iOS",
       "2008: the first Android phone",
       "2011: the first Chromebooks"
      ],
      "why": "iOS came in 2007, the first Android phone in 2008 and the first Chromebooks in 2011."
     },
     {
      "t": "write",
      "q": "Pick one trend from the notes (cloud-first, AI built in, everything gets an OS, or updates over the air). Explain it in two or three sentences, and say one good thing and one worry about it.",
      "min": 50,
      "kw": [
       [
        "cloud",
        "ai",
        "assistant",
        "over the air",
        "update",
        "everything",
        "every device"
       ],
       [
        "good",
        "great",
        "benefit",
        "improve",
        "better",
        "helps"
       ],
       [
        "worry",
        "risk",
        "security",
        "problem",
        "concern",
        "danger",
        "privacy"
       ]
      ],
      "need": 3,
      "why": "A strong answer names the trend, one benefit, and one concern such as update security or privacy."
     }
    ]
   }
  ]
 }
};
