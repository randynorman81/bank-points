// Lesson 1.2: OSINT.  Notes: ist/unit-1/1-2-osint-guide.html (parts 00-07)
export default {
 "id": "1.2",
 "title": "OSINT: Open Source Intelligence",
 "w": {
  "pts": 50,
  "intro": "You will go through the OSINT guide one part at a time. Every step names the part to open, then asks questions that only someone who read it can answer. You need 100% to open the assignment, and you can check as many times as you like.",
  "steps": [
   {
    "h": "Part 00: What is OSINT?",
    "links": [
     {
      "label": "Open the 1.2 OSINT guide",
      "href": "../unit-1/1-2-osint-guide.html"
     }
    ],
    "read": "<p>Open the guide and read <b>00: What Is OSINT?</b> from the first paragraph to the end of the section, including \"The definition\" and \"What open source means.\"</p>",
    "items": [
     {
      "t": "mc",
      "q": "What does OSINT stand for?",
      "c": "Open Source Intelligence",
      "w": [
       "Online Security Intelligence",
       "Open Systems Investigation",
       "Official Source Information"
      ],
      "hint": "It is the first line under \"The definition.\""
     },
     {
      "t": "mc",
      "q": "What does \"open source\" mean in this guide?",
      "c": "Available to anyone who knows where to look",
      "w": [
       "Leaked from a company's private servers",
       "Hacked by a person with special tools",
       "Free to copy without any credit at all"
      ],
      "hint": "The guide says open source does not mean leaked or hacked."
     },
     {
      "t": "mc",
      "q": "What do hackers almost always do before they try to break into a system?",
      "c": "OSINT, to learn about their target first",
      "w": [
       "Delete the logs from the target system",
       "Buy a new computer and a new account",
       "Ask the target for permission to test it"
      ],
      "hint": "Last paragraph of Part 00."
     }
    ]
   },
   {
    "h": "Part 01: The five main sources",
    "links": [
     {
      "label": "Open the 1.2 OSINT guide",
      "href": "../unit-1/1-2-osint-guide.html"
     }
    ],
    "read": "<p>Read <b>01: The Five Main Sources</b>. Notice the example sites named in each box.</p>",
    "items": [
     {
      "t": "match",
      "q": "Match each source to the example the guide gives for it.",
      "pairs": [
       [
        "Search engines and the open web",
        "Shodan, which searches internet-connected devices"
       ],
       [
        "Public records and government databases",
        "Court records, property deeds and voter rolls"
       ],
       [
        "News, blogs and archives",
        "Old pages saved on the Wayback Machine"
       ],
       [
        "Data aggregators and people-search sites",
        "FastPeopleSearch, Spokeo and BeenVerified"
       ]
      ],
      "hint": "Each of the five boxes lists its own examples."
     },
     {
      "t": "mc",
      "q": "According to \"The combined effect,\" how long can it take a stranger to build a frighteningly complete picture of you?",
      "c": "Under an hour, without hacking anything",
      "w": [
       "About a week of careful, patient research work",
       "A full month of work using paid tools only",
       "It cannot be done without a large data breach"
      ],
      "hint": "It is the last paragraph of Part 01."
     }
    ]
   },
   {
    "h": "Part 02: Who uses OSINT?",
    "links": [
     {
      "label": "Open the 1.2 OSINT guide",
      "href": "../unit-1/1-2-osint-guide.html"
     }
    ],
    "read": "<p>Read <b>02: Who Uses OSINT?</b>. It sorts people into three groups: the good guys, everyday users, and the concerning side.</p>",
    "items": [
     {
      "t": "match",
      "q": "Match each user to what the guide says they do with OSINT.",
      "pairs": [
       [
        "Journalists",
        "Verify stories and uncover things people in power hide"
       ],
       [
        "Cybersecurity professionals",
        "Find what an attacker would see first, then fix it"
       ],
       [
        "Scammers",
        "Learn names and schedules to write a fake email that looks real"
       ],
       [
        "Stalkers and doxxers",
        "Find a home address, school and family"
       ]
      ],
      "hint": "Look at the three groups of boxes in Part 02."
     },
     {
      "t": "text",
      "q": "What is it called when a scammer uses OSINT to write a fake email that looks shockingly real to one specific person?",
      "a": [
       "spear phishing",
       "spearphishing",
       "spear-phishing"
      ],
      "hint": "It is named in the Scammers and Social Engineers box.",
      "ph": "Two words"
     },
     {
      "t": "mc",
      "q": "The guide says OSINT is like a kitchen knife. What changes between a journalist and a stalker?",
      "c": "The intent, because the information is identical",
      "w": [
       "The information, because the sources differ",
       "The law, because stalking is always legal",
       "The tools, because only experts own them"
      ],
      "hint": "First paragraph of Part 02."
     }
    ]
   },
   {
    "h": "Part 03: Five public posts",
    "links": [
     {
      "label": "Open the 1.2 OSINT guide",
      "href": "../unit-1/1-2-osint-guide.html"
     }
    ],
    "read": "<p>Read <b>03: A Real Example</b> about Jordan's five public Instagram posts. For each post, notice what a stranger learns.</p>",
    "items": [
     {
      "t": "mc",
      "q": "Why does the guide say a dog's name in a photo caption matters?",
      "c": "Dog names are often used in passwords",
      "w": [
       "The dog's name proves who owns the account",
       "Dogs have to be registered with the police",
       "Strangers can then see the dog's home address"
      ],
      "hint": "Look at post 2."
     },
     {
      "t": "mc",
      "q": "Why does a \"happy birthday Mom!\" post give away useful information?",
      "c": "Mom's name and birthday are common security questions",
      "w": [
       "Birthdays are always listed in public court records",
       "It shows exactly when the whole family is on vacation",
       "Instagram sells the birthday to the school district"
      ],
      "hint": "Post 3."
     },
     {
      "t": "text",
      "q": "The hidden data inside a photo file that can include the exact GPS coordinates has a four-letter name. What is it?",
      "a": [
       "exif",
       "exif data"
      ],
      "hint": "It is mentioned in post 2.",
      "ph": "Four letters"
     },
     {
      "t": "num",
      "q": "The guide says that with zero hacking a stranger learns all of this in under how many minutes?",
      "a": 20,
      "hint": "It is the last paragraph of Part 03."
     }
    ]
   },
   {
    "h": "Part 04: OSINT and the CIA Triad",
    "links": [
     {
      "label": "Open the 1.2 OSINT guide",
      "href": "../unit-1/1-2-osint-guide.html"
     }
    ],
    "read": "<p>Read <b>04: OSINT and the CIA Triad</b>. Each pillar has a real example.</p>",
    "items": [
     {
      "t": "match",
      "q": "Match each pillar to the real example the guide gives for how OSINT strains it.",
      "pairs": [
       [
        "Confidentiality",
        "A private thought you posted at 14 is still Googleable at 25"
       ],
       [
        "Integrity",
        "A typo in a public arrest record names the wrong person"
       ],
       [
        "Availability",
        "You delete a tweet but it was already screenshotted and archived"
       ]
      ],
      "hint": "The three boxes of Part 04 each end with a Real example line."
     },
     {
      "t": "mc",
      "q": "In Part 04, why is availability a problem for privacy?",
      "c": "Public data is too available: it is copied everywhere",
      "w": [
       "Public data is never available when you need it most",
       "Sites go offline so often that nobody can rely on them",
       "Only the owner can ever reach the data again later"
      ],
      "hint": "Third box of Part 04."
     }
    ]
   },
   {
    "h": "Part 05: Registries, blotters and aggregators",
    "links": [
     {
      "label": "Open the 1.2 OSINT guide",
      "href": "../unit-1/1-2-osint-guide.html"
     }
    ],
    "read": "<p>Read <b>05: Case Study: Registries and Blotters</b>, including the three \"Where Each Pillar Breaks\" boxes and the table.</p>",
    "items": [
     {
      "t": "mc",
      "q": "What is a police blotter, according to the guide?",
      "c": "A daily news feed of arrests and calls for service",
      "w": [
       "A private file that is kept only by police detectives",
       "A national list of every person ever convicted of a crime",
       "A tool that quietly deletes old arrest records for you"
      ],
      "hint": "First box under the case study."
     },
     {
      "t": "multi",
      "q": "Which are the three ways data aggregators get your data?",
      "c": [
       "Public records",
       "Social media scraping",
       "Buying and selling data"
      ],
      "w": [
       "Guessing your password",
       "Reading your private texts"
      ],
      "hint": "Read the box titled How Do They Get Your Data?"
     },
     {
      "t": "mc",
      "q": "The guide says a typo on a blotter lists the wrong name for an arrest. Which pillar failed?",
      "c": "Integrity, because the data must be true to be fair",
      "w": [
       "Confidentiality, because the arrest was secret",
       "Availability, because the blotter went offline",
       "None, because the data was public anyway"
      ],
      "hint": "See the Integrity Conflict box and the table."
     },
     {
      "t": "mc",
      "q": "Why might someone proven innocent still find their mugshot hard to remove?",
      "c": "Some sites charge a fee, and archives keep copies",
      "w": [
       "Courts are not allowed to delete any record at all",
       "Mugshots are protected by strict copyright law",
       "Search engines do not accept any removal requests"
      ],
      "hint": "Availability Conflict box."
     }
    ]
   },
   {
    "h": "Part 07: Defend yourself",
    "links": [
     {
      "label": "Open the 1.2 OSINT guide",
      "href": "../unit-1/1-2-osint-guide.html"
     }
    ],
    "read": "<p>Read <b>07: Defend Yourself</b> and the closing paragraph about hygiene.</p>",
    "items": [
     {
      "t": "mc",
      "q": "What is the goal of OSINT hygiene, according to the guide?",
      "c": "Making sure what is out there is what you chose",
      "w": [
       "Becoming completely invisible on the whole internet",
       "Deleting every account that you have ever made",
       "Hiding from every single person who might search you"
      ],
      "hint": "The guide says you cannot become invisible."
     },
     {
      "t": "write",
      "q": "In your own words, explain how five posts that each look harmless can still be risky. Use Jordan as your example. (2 to 3 sentences)",
      "min": 25,
      "kw": [
       [
        "combine",
        "together",
        "add up",
        "all five",
        "piece"
       ],
       [
        "school",
        "address",
        "neighborhood",
        "schedule",
        "birthday",
        "password",
        "dog",
        "car"
       ],
       [
        "stranger",
        "someone",
        "scammer",
        "stalker",
        "anyone"
       ]
      ],
      "need": 3,
      "hint": "Say that the posts add up, name something a stranger learns, and say who could use it."
     }
    ]
   }
  ]
 },
 "a": {
  "pts": 100,
  "company": "Zillow",
  "color": "#006AFF",
  "tagline": "You are a privacy analyst at Zillow. A homeowner wants to know what a stranger can learn about them in twenty minutes, and the answer is a lot.",
  "from": "Priya Desai, Privacy & Data Team",
  "subject": "What can a stranger learn about Jordan in under an hour?",
  "email": "<p>Jordan is a made-up teen who has never been hacked. Their posts, property records and photos are all public, though, and that is enough. Your job is to show what an outsider can piece together without breaking into anything.</p><p>This is a classroom simulation, so Jordan and the posts are made up.</p>",
  "steps": [
   {
    "h": "Where the data comes from",
    "read": "<p>OSINT means open source intelligence: information anyone can find.</p>",
    "items": [
     {
      "t": "mc",
      "q": "What does \"open source\" mean when we say OSINT?",
      "c": "Available to anyone who knows where to look",
      "w": [
       "Code that anyone may copy and change",
       "Information leaked from a hacked database",
       "Data that only the police are allowed to see"
      ],
      "why": "OSINT is information that is technically public, no hacking required."
     },
     {
      "t": "match",
      "q": "Match each user of OSINT to what they do with it.",
      "pairs": [
       [
        "Journalists",
        "Verify stories and uncover what powerful people hide"
       ],
       [
        "Cybersecurity professionals",
        "Find what an attacker would see first, then fix it"
       ],
       [
        "Scammers",
        "Learn names and schedules to make a convincing trick"
       ]
      ],
      "why": "OSINT is like a kitchen knife. What changes is the intent, not the information."
     }
    ]
   },
   {
    "h": "Jordan's five posts",
    "read": "<p>Each post looks harmless on its own.</p>",
    "items": [
     {
      "t": "match",
      "q": "Match each harmless-looking post to what it gives away.",
      "pairs": [
       [
        "A photo caption with the dog's name",
        "Dog names are often used in passwords"
       ],
       [
        "\"Happy birthday Mom!\"",
        "Her name and birthday are common security questions"
       ],
       [
        "A photo posted straight from a phone",
        "Hidden EXIF data can include GPS coordinates"
       ]
      ],
      "why": "Five posts that each look harmless can add up to a complete picture."
     },
     {
      "t": "text",
      "q": "What do scammers call a fake email, built from OSINT, that is aimed at one specific person? Type two words.",
      "a": [
       "spear phishing",
       "spear-phishing",
       "spearphishing"
      ],
      "ph": "Two words",
      "why": "Spear phishing uses personal details to look shockingly real."
     }
    ]
   },
   {
    "h": "Clean it up",
    "read": "<p>Priya wants Jordan's family to have a plan.</p>",
    "items": [
     {
      "t": "mc",
      "q": "What is the goal of OSINT hygiene?",
      "c": "Making sure what is out there is what you chose",
      "w": [
       "Deleting every account you have ever made",
       "Making every post private forever",
       "Hiding from the internet completely"
      ],
      "why": "The goal is control, not disappearing."
     },
     {
      "t": "write",
      "q": "Write a short note to Jordan. Explain how five harmless posts can add up to a risk, and give two things Jordan can do about it.",
      "min": 55,
      "kw": [
       [
        "together",
        "add up",
        "combine",
        "piece",
        "picture",
        "five"
       ],
       [
        "password",
        "security question",
        "gps",
        "exif",
        "birthday",
        "dog",
        "location"
       ],
       [
        "private",
        "delete",
        "turn off",
        "check",
        "settings",
        "remove",
        "limit"
       ]
      ],
      "need": 3,
      "why": "A strong note says the posts combine into a profile, names the specific risks, and gives concrete fixes like privacy settings or removing location data."
     }
    ]
   }
  ]
 }
};
