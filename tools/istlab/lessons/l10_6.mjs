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
     {
      "label": "Open the Bandwidth notes",
      "href": "../unit-13/bandwidth-notes.html"
     }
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
     {
      "label": "Open the Bandwidth notes",
      "href": "../unit-13/bandwidth-notes.html"
     }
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
     {
      "label": "Open the Bandwidth notes",
      "href": "../unit-13/bandwidth-notes.html"
     }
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
  "color": "#2D8CFF",
  "tagline": "You are on the Zoom performance team. A family says their video calls freeze, and their internet plan says 500 Mbps.",
  "from": "Sofia Navarro, Performance Engineer",
  "subject": "\"I pay for 500 Mbps and my call still freezes.\" Explain it.",
  "email": "<p>This is our most common complaint. A family of five pays for a big internet plan and still gets frozen calls. The answer is almost never that they were cheated. It is that bandwidth and real-world speed are two different things.</p><p>Help me explain it. This is a classroom simulation, so the family is made up.</p>",
  "steps": [
   {
    "h": "The highway",
    "read": "<p>Start with the highway comparison.</p>",
    "items": [
     {
      "t": "mc",
      "q": "In the highway comparison, what is bandwidth?",
      "c": "The total number of lanes, the capacity of the whole road",
      "w": [
       "The speed of one single car on the road",
       "The number of cars the road has ever carried",
       "The distance from the house to the ISP"
      ],
      "why": "Your plan is a promise of total road space that the whole household shares."
     },
     {
      "t": "match",
      "q": "Match each term to its meaning.",
      "pairs": [
       [
        "Bandwidth",
        "The total capacity of your connection"
       ],
       [
        "Real-world speed",
        "What one device experiences right now"
       ],
       [
        "Mbps",
        "Megabits per second"
       ]
      ],
      "why": "Bandwidth is the size of the highway. Real-world speed is what one device gets at that moment."
     }
    ]
   },
   {
    "h": "Do the math",
    "read": "<p>Sofia wants numbers.</p>",
    "items": [
     {
      "t": "num",
      "q": "How many megabits per second equal 1 gigabit per second?",
      "a": 1000,
      "tol": 0,
      "why": "1 Gbps is 1,000 Mbps."
     },
     {
      "t": "num",
      "q": "A plan says 500 Mbps. Five devices are all streaming at the same moment and share it equally. About how many Mbps does each one get?",
      "a": 100,
      "tol": 0,
      "why": "500 divided by five devices is 100 Mbps each, and that is before any congestion."
     }
    ]
   },
   {
    "h": "Why the call froze",
    "read": "<p>Time to answer the family.</p>",
    "items": [
     {
      "t": "mc",
      "q": "\"Up to 500 Mbps\" was never a promise of what, exactly?",
      "c": "That one device would get all 500",
      "w": [
       "That the plan costs less than other plans",
       "That the connection would never go down",
       "That the router would use Wi-Fi 6"
      ],
      "why": "That number describes the whole household's shared road, not one device's speed."
     },
     {
      "t": "write",
      "q": "Write the reply to the family. Explain why their video call can freeze even though their plan is 500 Mbps. Use the highway comparison.",
      "min": 55,
      "kw": [
       [
        "bandwidth",
        "plan",
        "500",
        "highway",
        "road",
        "lanes"
       ],
       [
        "share",
        "shared",
        "split",
        "everyone",
        "devices",
        "households"
       ],
       [
        "slow",
        "freeze",
        "freezes",
        "congestion",
        "traffic",
        "less"
       ]
      ],
      "need": 3,
      "why": "A strong reply says the plan is the whole road, every active device shares it, and so one call can get less than the full amount when others are using it."
     }
    ]
   }
  ]
 }
};
