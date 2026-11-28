// Lesson 1.6: How Hackers Track You Online.  Notes: ist/unit-1/whos-watching-you.html (sections 1-5 plus the ad auction demo)
export default {
 "id": "1.6",
 "title": "How Hackers Track You Online",
 "w": {
  "pts": 50,
  "intro": "You will go through the 1.6 notes, \"Who's Watching You,\" one section at a time. One step needs you to run the ad auction demo on the page. You need 100% to open the assignment, and you can check as many times as you like.",
  "steps": [
   {
    "h": "The three layers",
    "links": [
     {
      "label": "Open the 1.6 notes",
      "href": "../unit-1/whos-watching-you.html"
     }
    ],
    "read": "<p>Open the notes and read the top of the page down to <b>1: The hardware</b>. The page splits tracking into three layers.</p>",
    "items": [
     {
      "t": "match",
      "q": "Match each layer to what the notes says it is.",
      "pairs": [
       [
        "Layer 1: Hardware",
        "Built-in sensors that are always on"
       ],
       [
        "Layer 2: Software",
        "The apps you install and the permissions you give them"
       ],
       [
        "Layer 3: The market",
        "Brokers who buy and resell data about you"
       ]
      ],
      "hint": "Three cards at the top of the page."
     },
     {
      "t": "mc",
      "q": "Which layer does the page say most people only think about?",
      "c": "The middle one, the apps and their permissions",
      "w": [
       "The first one, the phone's sensors",
       "The last one, the data market",
       "None of them, since people never think about it"
      ],
      "hint": "The line after the three cards."
     }
    ]
   },
   {
    "h": "1: The hardware",
    "links": [
     {
      "label": "Open the 1.6 notes",
      "href": "../unit-1/whos-watching-you.html"
     }
    ],
    "read": "<p>Read section <b>1: The hardware</b>. Every sensor card has \"Why it's there\" and \"What it can do to you.\"</p>",
    "items": [
     {
      "t": "match",
      "q": "Match each sensor to what the page says it can do to you.",
      "pairs": [
       [
        "LiDAR scanner",
        "Scans the 3D layout and furniture of your bedroom"
       ],
       [
        "Barometer",
        "Estimates your family's income from the floor you live on"
       ],
       [
        "TrueDepth camera",
        "Reads micro-expressions to see whether an ad made you happy"
       ],
       [
        "Ambient light sensor",
        "Tells an app whether you are in bed or outside"
       ],
       [
        "Accelerometer",
        "Identifies you by the rhythm of your walk"
       ]
      ],
      "hint": "Read the second half of each sensor card."
     },
     {
      "t": "mc",
      "q": "What reason does the page give for the barometer being in the phone?",
      "c": "It tells 911 what floor you are on inside a tall building",
      "w": [
       "It measures how fast your phone is moving through the air",
       "It checks that your charger is a genuine one",
       "It helps your phone find free Wi-Fi inside a building"
      ],
      "hint": "Barometer card, Why it's there."
     },
     {
      "t": "mc",
      "q": "According to the notes, what does the accelerometer data let a researcher do?",
      "c": "Identify a specific person from their walking pattern",
      "w": [
       "Read the private messages that the person sends each day",
       "Tell exactly which apps the person has installed on it",
       "Find the password that the person types in at login"
      ],
      "hint": "The paragraph under the sensors cites peer-reviewed studies."
     }
    ]
   },
   {
    "h": "2: The apps",
    "links": [
     {
      "label": "Open the 1.6 notes",
      "href": "../unit-1/whos-watching-you.html"
     }
    ],
    "read": "<p>Read section <b>2: The apps</b>. Notice what the page says the policy says, and what it admits the policy does not say.</p>",
    "items": [
     {
      "t": "mc",
      "q": "What does the notes say TikTok's U.S. privacy policy says it may collect from the videos you make?",
      "c": "Biometric identifiers such as faceprints and voiceprints",
      "w": [
       "Your bank account number and your card number",
       "Your exact password for every one of your other apps",
       "Your contacts' private text messages and photos"
      ],
      "hint": "First paragraph under TikTok."
     },
     {
      "t": "mc",
      "q": "What does the page tell you to do before you hand an app your face and voice?",
      "c": "Read the app's privacy policy",
      "w": [
       "Delete your account first",
       "Turn on airplane mode first",
       "Ask a friend to try it first"
      ],
      "hint": "Last sentence of the first TikTok paragraph."
     },
     {
      "t": "text",
      "q": "What does the page say you should check on Instagram's map feature, because it is easy to leave on? Type one word.",
      "a": [
       "setting",
       "settings",
       "the setting",
       "location"
      ],
      "hint": "Instagram section, last paragraph before the Why does it matter box.",
      "ph": "One word"
     }
    ]
   },
   {
    "h": "3: The market",
    "links": [
     {
      "label": "Open the 1.6 notes",
      "href": "../unit-1/whos-watching-you.html"
     }
    ],
    "read": "<p>Read section <b>3: The market</b>. Then scroll down to <b>Try it: watch an ad auction</b>, press the button and read the result.</p>",
    "items": [
     {
      "t": "num",
      "q": "The page says a 2022 study estimated a typical American's data is exposed in ad auctions about how many times a day?",
      "a": 747,
      "hint": "First paragraph of section 3."
     },
     {
      "t": "num",
      "q": "In the ad auction demo, how many companies receive your location and ad ID?",
      "a": 8,
      "hint": "Press the button and count the rows."
     },
     {
      "t": "text",
      "q": "In the demo, which company wins the ad slot?",
      "a": [
       "shopsignal",
       "shop signal"
      ],
      "hint": "The row that turns highlighted and the line under the list.",
      "ph": "Company name"
     },
     {
      "t": "mc",
      "q": "In the pharmacy example, what happens to the bidders who lose the auction?",
      "c": "They may keep the data they received",
      "w": [
       "They have to delete the data at once",
       "They are fined by the government",
       "They are told whether they lost"
      ],
      "hint": "\"Everyone else lost, and may have kept everything.\""
     },
     {
      "t": "order",
      "q": "Put the warrant loophole in order.",
      "items": [
       "Your app sells your location data to a broker",
       "The government buys the data from the broker",
       "No warrant was ever required"
      ],
      "hint": "Three boxes with arrows between them."
     }
    ]
   },
   {
    "h": "4 and 5: Lock it down and see it yourself",
    "links": [
     {
      "label": "Open the 1.6 notes",
      "href": "../unit-1/whos-watching-you.html"
     }
    ],
    "read": "<p>Read section <b>4: Lock it down</b>, then <b>5: See it yourself</b>, including the Incognito myth.</p>",
    "items": [
     {
      "t": "match",
      "q": "Match each setting to what it switches off or limits.",
      "pairs": [
       [
        "Precise Location off for social apps",
        "Keeps apps from learning your exact room"
       ],
       [
        "Motion and Fitness off for social apps",
        "Shuts down identifying you by your walk"
       ],
       [
        "Allow Apps to Request to Track off",
        "Kills the advertising ID that feeds the auction"
       ],
       [
        "Audit every permission",
        "Removes access an app does not need to work"
       ]
      ],
      "hint": "Section 4 lists five settings. Each says what it does."
     },
     {
      "t": "mc",
      "q": "According to the notes, what was Incognito mode built to hide?",
      "c": "Your history from other people using your computer",
      "w": [
       "Your exact location from every website you visit",
       "Your identity from every one of the ad networks",
       "Your browser fingerprint from the trackers on a site"
      ],
      "hint": "The Incognito myth paragraph."
     },
     {
      "t": "mc",
      "q": "Why does the page warn you to use the exact CreepJS address and no other?",
      "c": "Copycat sites run modified code to capture your fingerprint",
      "w": [
       "The real address is the only one that loads fast",
       "Other addresses are blocked by every school",
       "The developer charges a fee at other addresses"
      ],
      "hint": "Last paragraph of the Go deeper box."
     },
     {
      "t": "write",
      "q": "In your own words, explain the idea behind \"If the app is free, the price is the map of your life.\" Use one example from the page. (2 to 3 sentences)",
      "min": 25,
      "kw": [
       [
        "free",
        "price",
        "pay",
        "sell",
        "auction",
        "bid"
       ],
       [
        "location",
        "data",
        "map",
        "where you are",
        "ad id",
        "advertising"
       ],
       [
        "ad",
        "broker",
        "company",
        "companies",
        "app",
        "advertis"
       ]
      ],
      "need": 3,
      "hint": "Say that you pay with your data and give one example, such as the ad auction."
     }
    ]
   }
  ]
 },
 "a": {
  "pts": 100,
  "company": "Instagram",
  "color": "#C13584",
  "tagline": "You are on Instagram's privacy team. The map feature, the ad auction and your phone's sensors all want to know where you are.",
  "from": "Camila Ortiz, Privacy Product Manager",
  "subject": "Three layers of tracking. Where does your data actually go?",
  "email": "<p>Tracking happens in three layers: the hardware in your phone, the apps you install, and the market that buys and resells your data. Most people only think about the middle one.</p><p>Walk the layers with me and tell me which settings matter. This is a classroom simulation, so the people are made up.</p>",
  "steps": [
   {
    "h": "Three layers",
    "read": "<p>Start with the big picture.</p>",
    "items": [
     {
      "t": "match",
      "q": "Match each layer to what it is.",
      "pairs": [
       [
        "Layer 1: Hardware",
        "Built-in sensors that are always on"
       ],
       [
        "Layer 2: Apps",
        "The apps you install and the permissions you give them"
       ],
       [
        "Layer 3: The market",
        "Brokers who buy and resell data about you"
       ]
      ],
      "why": "Tracking starts at the sensors and ends in a market."
     },
     {
      "t": "mc",
      "q": "Which layer does the page say most people only think about?",
      "c": "The middle one, the apps and their permissions",
      "w": [
       "The first one, the hardware",
       "The last one, the market",
       "None of them, since nobody thinks about tracking"
      ],
      "why": "People think about apps, but the hardware and market layers matter too."
     }
    ]
   },
   {
    "h": "The ad auction",
    "read": "<p>Camila wants you to understand the market layer.</p>",
    "items": [
     {
      "t": "order",
      "q": "Put the warrant loophole in order.",
      "items": [
       "Your app sells your location data to a broker",
       "The government buys the data from the broker",
       "No warrant was ever required"
      ],
      "why": "That is the loophole: buying data avoids the warrant."
     },
     {
      "t": "mc",
      "q": "In a pharmacy ad auction example, what happens to the bidders who lose?",
      "c": "They may keep the data they received",
      "w": [
       "They are required to delete it immediately",
       "They pay a fine for losing",
       "They are sent the winner's data"
      ],
      "why": "Losing bidders can keep what they saw, which is why auctions spread your data."
     }
    ]
   },
   {
    "h": "Lock it down",
    "read": "<p>Camila wants three settings you would change.</p>",
    "items": [
     {
      "t": "match",
      "q": "Match each setting to what it limits.",
      "pairs": [
       [
        "Precise Location off for social apps",
        "Keeps apps from learning your exact room"
       ],
       [
        "Motion and Fitness off for social apps",
        "Shuts down identifying you by your walk"
       ],
       [
        "Allow Apps to Request to Track off",
        "Stops apps from following you across other apps"
       ]
      ],
      "why": "Each setting closes one tracking layer."
     },
     {
      "t": "write",
      "q": "Explain the saying \"If the app is free, the price is the map of your life.\" Use one example from the notes.",
      "min": 50,
      "kw": [
       [
        "free",
        "price",
        "paid",
        "you are the product",
        "product"
       ],
       [
        "data",
        "location",
        "map",
        "track",
        "auction",
        "broker",
        "sell"
       ],
       [
        "example",
        "instagram",
        "tiktok",
        "ads",
        "advertis",
        "barometer",
        "map"
       ]
      ],
      "need": 3,
      "why": "A strong answer says free apps earn money from data, and gives a real example such as ad auctions or location sold to brokers."
     }
    ]
   }
  ]
 }
};
