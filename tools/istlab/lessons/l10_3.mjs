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
     { "label": "Open the Public vs. Private IP and NAT notes", "href": "../unit-13/ip-nat-notes.html" }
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
     { "label": "Open the Public vs. Private IP and NAT notes", "href": "../unit-13/ip-nat-notes.html" }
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
     { "label": "Open the Public vs. Private IP and NAT notes", "href": "../unit-13/ip-nat-notes.html" }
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
  "color": "#049FD9",
  "tagline": "You are a network-design intern. Your lead designs small-office networks and needs the addressing explained.",
  "from": "Maya Shah, Network Design",
  "subject": "Four addressing questions",
  "email": "<p>Hi, answer the addressing questions for a new small office. This is a classroom simulation, so the office is made up.</p>",
  "steps": [
   {
    "h": "Public or private?",
    "read": "<p>Classify the addresses.</p>",
    "items": [
     {
      "t": "match",
      "q": "Match each address to public or private.",
      "pairs": [
       [
        "192.168.1.20",
        "Private"
       ],
       [
        "10.0.0.7",
        "Private"
       ],
       [
        "203.0.113.9 (an example address)",
        "Public"
       ]
      ],
      "why": "192.168.x.x and 10.x.x.x are private ranges. The one public address is what the internet sees."
     }
    ]
   },
   {
    "h": "Trace NAT",
    "read": "<p>Follow a request.</p>",
    "items": [
     {
      "t": "order",
      "q": "Put these NAT steps in order for a laptop that loads a page.",
      "items": [
       "The laptop sends a request from its private IP",
       "The router swaps in its public IP and logs the request",
       "The reply comes back to the public IP",
       "The router forwards the reply to the laptop"
      ],
      "why": "Out, remember, back, deliver."
     },
     {
      "t": "mc",
      "q": "Two offices both use 192.168.1.5. Is there a conflict?",
      "c": "No, because the internet only sees each office's public IP",
      "w": [
       "Yes, the internet will confuse them",
       "Yes, but only at night",
       "Yes, because private addresses must be unique worldwide"
      ],
      "why": "Private addresses repeat in every network."
     }
    ]
   },
   {
    "h": "Explain it",
    "read": "<p>Write a short note.</p>",
    "items": [
     {
      "t": "write",
      "q": "Explain why the office needs NAT, in two or three sentences.",
      "min": 30,
      "kw": [
       [
        "public"
       ],
       [
        "private"
       ],
       [
        "share",
        "one",
        "many",
        "translate",
        "translation",
        "table"
       ]
      ],
      "need": 3,
      "why": "NAT lets many private devices share one public address and sends replies to the right device."
     }
    ]
   }
  ]
 }
};
