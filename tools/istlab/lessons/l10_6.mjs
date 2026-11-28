// Lesson 10.6: Bandwidth.  Notes: ist/unit-13/bandwidth-notes.html
export default {
 "id": "10.6",
 "title": "Bandwidth",
 "back": "../unit-13/index.html",
 "w": {
  "pts": 50,
  "intro": "You will go through the notes one part at a time. You need 100% to open the assignment, and you can check as many times as you like.",
  "steps": [
   {
    "h": "The highway, not the car",
    "links": [
     { "label": "Open the Bandwidth notes", "href": "../unit-13/bandwidth-notes.html" }
    ],
    "read": "<p>Open the notes and read <b>01: The Highway, Not the Car</b> and use the device slider.</p>",
    "items": [
     {
      "t": "mc",
      "q": "What does your internet plan promise, according to the notes?",
      "c": "Total road space that everyone in the house shares",
      "w": [
       "A guaranteed top speed for each single device",
       "A faster phone",
       "More Wi-Fi names"
      ],
      "hint": "The top of the page."
     },
     {
      "t": "mc",
      "q": "With fifty cars on the same lanes, what happens?",
      "c": "Every car slows down",
      "w": [
       "The road widens",
       "Only some of the cars slow down a little",
       "Nothing changes"
      ],
      "hint": "The first paragraph."
     },
     {
      "t": "mc",
      "q": "In the demo, what happens when you add more devices?",
      "c": "Each device's speed drops",
      "w": [
       "Every device gets faster",
       "Only the first device slows",
       "The total bandwidth grows"
      ],
      "hint": "Move through 1, 2, 4 and 8 devices."
     }
    ]
   },
   {
    "h": "Bandwidth vs. speed",
    "links": [
     { "label": "Open the Bandwidth notes", "href": "../unit-13/bandwidth-notes.html" }
    ],
    "read": "<p>Read <b>02: Bandwidth vs. Speed</b>.</p>",
    "items": [
     {
      "t": "match",
      "q": "Match each term to its meaning.",
      "pairs": [
       [
        "Bandwidth",
        "The total capacity of your connection: the whole highway"
       ],
       [
        "Real-world speed",
        "What one device actually gets right now"
       ]
      ],
      "hint": "The two cards."
     },
     {
      "t": "num",
      "q": "How many Mbps are in 1 Gbps?",
      "a": 1000,
      "hint": "The Bandwidth card."
     },
     {
      "t": "num",
      "q": "How many megabits equal 1 megabyte?",
      "a": 8,
      "hint": "The Bandwidth card."
     },
     {
      "t": "mc",
      "q": "Does \"up to 500 Mbps\" mean one phone gets all 500?",
      "c": "No, it describes the whole household's shared road",
      "w": [
       "Yes, always",
       "Only late at night when few people are online",
       "Only on Wi-Fi 6"
      ],
      "hint": "The highlighted box."
     }
    ]
   },
   {
    "h": "Vocabulary",
    "links": [
     { "label": "Open the Bandwidth notes", "href": "../unit-13/bandwidth-notes.html" }
    ],
    "read": "<p>Read <b>03: Vocab You Need</b>.</p>",
    "items": [
     {
      "t": "match",
      "q": "Match each term to its meaning.",
      "pairs": [
       [
        "Bandwidth",
        "The total data a connection can carry at once"
       ],
       [
        "Mbps / Gbps",
        "Megabits or gigabits per second"
       ],
       [
        "Congestion",
        "Slowdown from too much traffic on the same connection"
       ]
      ],
      "hint": "The vocabulary table."
     },
     {
      "t": "write",
      "q": "In your own words, explain \"more cars, same road, slower for everyone.\" (2 to 3 sentences)",
      "min": 25,
      "kw": [
       [
        "devices",
        "cars",
        "traffic",
        "users"
       ],
       [
        "bandwidth",
        "road",
        "connection",
        "capacity"
       ],
       [
        "share",
        "shared",
        "slower",
        "congestion",
        "split"
       ]
      ],
      "need": 3,
      "hint": "The connection stays the same size while more devices share it."
     }
    ]
   }
  ]
 },
 "a": {
  "pts": 100,
  "company": "Zoom",
  "color": "#0B5CFF",
  "tagline": "You are a performance intern. Video calls lag when too many people use the same connection, and you explain why.",
  "from": "Noor Haddad, Performance Team",
  "subject": "Three bandwidth questions",
  "email": "<p>Hi, answer these customer questions about calls that lag. This is a classroom simulation, so the customers are made up.</p>",
  "steps": [
   {
    "h": "Bandwidth or speed?",
    "read": "<p>Sort the statements.</p>",
    "items": [
     {
      "t": "match",
      "q": "Match each statement to bandwidth or real-world speed.",
      "pairs": [
       [
        "A plan advertised as up to 500 Mbps",
        "Bandwidth"
       ],
       [
        "My laptop's call looks choppy while everyone streams",
        "Real-world speed"
       ]
      ],
      "why": "Bandwidth is the whole highway; speed is what one device gets now."
     },
     {
      "t": "num",
      "q": "A plan is 1 Gbps. How many Mbps is that?",
      "a": 1000,
      "why": "1 Gbps is 1,000 Mbps."
     }
    ]
   },
   {
    "h": "Explain the lag",
    "read": "<p>Answer the customers.</p>",
    "items": [
     {
      "t": "mc",
      "q": "A customer says \"my plan is 500 Mbps so my call should never lag.\" What is the best answer?",
      "c": "500 Mbps is shared by every active device",
      "w": [
       "They are right: it can never lag",
       "The call is lagging because of the cable color",
       "The plan is only for gaming"
      ],
      "why": "More cars, same road, slower for everyone."
     }
    ]
   },
   {
    "h": "Write the advice",
    "read": "<p>Write a short note.</p>",
    "items": [
     {
      "t": "write",
      "q": "Give a customer two ways to help a lagging call and explain why they work. (2 to 3 sentences)",
      "min": 30,
      "kw": [
       [
        "fewer",
        "stop",
        "pause",
        "close",
        "turn off",
        "reduce"
       ],
       [
        "devices",
        "streaming",
        "downloads",
        "traffic"
       ],
       [
        "bandwidth",
        "share",
        "shared",
        "congestion",
        "capacity"
       ]
      ],
      "need": 3,
      "why": "Fewer active devices leave more of the shared road for the call."
     }
    ]
   }
  ]
 }
};
