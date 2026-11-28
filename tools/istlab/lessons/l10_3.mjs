// Lesson 10.3: Public vs. Private IP Addresses and NAT.  Notes: ist/unit-13/ip-nat-notes.html
export default {
 "id": "10.3",
 "title": "Public vs. Private IP Addresses and NAT",
 "back": "../unit-13/index.html",
 "w": {
  "pts": 50,
  "intro": "You will go through the notes one part at a time. You need 100% to open the assignment, and you can check as many times as you like.",
  "steps": [
   {
    "h": "One building address",
    "links": [
     {
      "label": "Open the Public vs. Private IP and NAT notes",
      "href": "../unit-13/ip-nat-notes.html"
     }
    ],
    "read": "<p>Open the notes and read <b>01: One Building Address, Many Apartments</b> and click each device.</p>",
    "items": [
     {
      "t": "match",
      "q": "Match each address type to who can see it.",
      "pairs": [
       [
        "Public IP",
        "The entire internet"
       ],
       [
        "Private IP",
        "Only your own network"
       ]
      ],
      "hint": "The vocabulary table."
     },
     {
      "t": "text",
      "q": "What public IP does the demo show the internet seeing?",
      "a": [
       "203.0.113.9"
      ],
      "hint": "The line under the devices.",
      "ph": "An IP address"
     },
     {
      "t": "mc",
      "q": "Why does the notes compare a home to an apartment building?",
      "c": "One street address for the building",
      "w": [
       "Because homes have many floors",
       "Because each device has its own street address",
       "Because routers live in apartments"
      ],
      "hint": "The first paragraph."
     }
    ]
   },
   {
    "h": "NAT",
    "links": [
     {
      "label": "Open the Public vs. Private IP and NAT notes",
      "href": "../unit-13/ip-nat-notes.html"
     }
    ],
    "read": "<p>Read <b>02: NAT: the Router's Translation Table</b>.</p>",
    "items": [
     {
      "t": "order",
      "q": "Put the four NAT steps in order.",
      "items": [
       "The request goes out and the router swaps the private IP for its public IP",
       "The router logs the request in its translation table",
       "The response comes back to the router's public IP",
       "The router forwards the response to the correct private device"
      ],
      "hint": "Steps 1 to 4."
     },
     {
      "t": "mc",
      "q": "What else does the router use to tell requests apart?",
      "c": "Port numbers",
      "w": [
       "Wi-Fi names",
       "Passwords",
       "Cable colors"
      ],
      "hint": "Step 2."
     },
     {
      "t": "mc",
      "q": "Why can 192.168.1.5 exist in every house without a conflict?",
      "c": "The outside internet never sees private addresses",
      "w": [
       "Because each house has its own separate copy of the internet",
       "Because routers erase private addresses",
       "Because private addresses are random"
      ],
      "hint": "The highlighted box."
     }
    ]
   },
   {
    "h": "Vocabulary",
    "links": [
     {
      "label": "Open the Public vs. Private IP and NAT notes",
      "href": "../unit-13/ip-nat-notes.html"
     }
    ],
    "read": "<p>Read <b>03: Vocab You Need</b>.</p>",
    "items": [
     {
      "t": "multi",
      "q": "Which are reserved private ranges named in the notes?",
      "c": [
       "192.168.x.x",
       "10.x.x.x"
      ],
      "w": [
       "203.0.x.x",
       "8.8.x.x"
      ],
      "hint": "The Private IP row."
     },
     {
      "t": "match",
      "q": "Match each term to its meaning.",
      "pairs": [
       [
        "IP address",
        "A device's numerical address on a network"
       ],
       [
        "Public IP",
        "The one address your ISP assigns to your router"
       ],
       [
        "NAT",
        "How your router lets many private IPs share one public IP"
       ]
      ],
      "hint": "The vocabulary table."
     },
     {
      "t": "write",
      "q": "In your own words, explain \"one public face, many private rooms.\" (2 to 3 sentences)",
      "min": 25,
      "kw": [
       [
        "public"
       ],
       [
        "private"
       ],
       [
        "router",
        "nat",
        "share",
        "one",
        "many"
       ]
      ],
      "need": 3,
      "hint": "All devices share one public address."
     }
    ]
   }
  ]
 },
 "a": {
  "pts": 100,
  "company": "Cisco",
  "color": "#1BA0D7",
  "tagline": "You are a Cisco network designer. A hotel has four hundred rooms and exactly one public address, and every room needs the internet.",
  "from": "Imani Okoro, Network Architect",
  "subject": "One address, four hundred rooms: how NAT saves the day",
  "email": "<p>A new hotel has one public IP address and hundreds of devices. If every device needed its own public address we would have run out years ago. NAT is the trick that makes it work.</p><p>Walk through the trick and prove you understand it. This is a classroom simulation, so the hotel is made up.</p>",
  "steps": [
   {
    "h": "Public or private?",
    "read": "<p>Start with the two kinds of address.</p>",
    "items": [
     {
      "t": "match",
      "q": "Match each fact to the kind of address.",
      "pairs": [
       [
        "Seen by the entire internet",
        "Public IP"
       ],
       [
        "Only seen on your own network",
        "Private IP"
       ],
       [
        "One per house, given to the router by the ISP",
        "Public IP"
       ],
       [
        "One per device inside the house",
        "Private IP"
       ]
      ],
      "why": "A public IP is the one address your ISP gives your router. Private IPs are handed out to each device inside."
     },
     {
      "t": "mc",
      "q": "Which of these is a private IP address?",
      "c": "192.168.1.5",
      "w": [
       "203.0.113.9",
       "8.8.8.8",
       "142.250.80.46"
      ],
      "why": "Private addresses come from reserved ranges such as 192.168.x.x and 10.x.x.x."
     }
    ]
   },
   {
    "h": "Follow a request through NAT",
    "read": "<p>A guest loads a video in room 214.</p>",
    "items": [
     {
      "t": "order",
      "q": "Put NAT's four steps in order.",
      "items": [
       "The device sends a request and the router swaps the private IP for its own public IP",
       "The router logs the request in its translation table",
       "The reply comes back addressed to the router's public IP",
       "The router checks its table and forwards the reply to the right device"
      ],
      "why": "The router remembers which private device asked, so the reply reaches the right one."
     },
     {
      "t": "mc",
      "q": "Why can 192.168.1.5 exist in every house on the planet without a conflict?",
      "c": "The outside internet only ever sees each house's one public IP",
      "w": [
       "Every ISP assigns different private addresses to each house",
       "Private addresses are unique across every network on Earth",
       "Public addresses are reused by every house for every device"
      ],
      "why": "The internet never sees the private addresses, so they can repeat in every house."
     }
    ]
   },
   {
    "h": "The hotel problem",
    "read": "<p>Imani has two last questions.</p>",
    "items": [
     {
      "t": "text",
      "q": "What do the letters NAT stand for? Type the first word.",
      "a": [
       "network"
      ],
      "ph": "First word",
      "why": "Network Address Translation."
     },
     {
      "t": "write",
      "q": "Explain NAT to a hotel manager using the apartment-building comparison. Say what the router remembers, and why that lets four hundred rooms share one public address.",
      "min": 55,
      "kw": [
       [
        "nat",
        "translate",
        "translation",
        "swap"
       ],
       [
        "table",
        "remember",
        "remembers",
        "log"
       ],
       [
        "share",
        "one public",
        "one address",
        "apartment",
        "building",
        "front desk"
       ]
      ],
      "need": 3,
      "why": "A strong answer says the router swaps private for public addresses, remembers who asked in a table, and uses that to deliver replies to the right room."
     }
    ]
   }
  ]
 }
};
