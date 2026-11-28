// Lesson 10.5: DHCP.  Notes: ist/unit-13/dhcp-notes.html
export default {
 "id": "10.5",
 "title": "DHCP",
 "back": "../unit-13/index.html",
 "w": {
  "pts": 50,
  "intro": "You will go through the notes one part at a time. You need 100% to open the assignment, and you can check as many times as you like.",
  "steps": [
   {
    "h": "Automatic and temporary",
    "links": [
     { "label": "Open the DHCP notes", "href": "../unit-13/dhcp-notes.html" }
    ],
    "read": "<p>Open the notes and read <b>01: Automatic, and Temporary</b> and join a few devices in the demo.</p>",
    "items": [
     {
      "t": "mc",
      "q": "What does DHCP do?",
      "c": "Automatically assigns private IP addresses to devices joining a network",
      "w": [
       "Translates names into IP addresses",
       "Hides your public IP address from every website",
       "Speeds up the modem"
      ],
      "hint": "The top of the page."
     },
     {
      "t": "mc",
      "q": "Why does the notes compare DHCP to a hotel?",
      "c": "A room is given for the length of the stay and taken back",
      "w": [
       "Hotels have routers in every room that guests use",
       "Guests keep keys forever",
       "Hotels give every guest the same key"
      ],
      "hint": "The first paragraph."
     },
     {
      "t": "mc",
      "q": "Is the lease time in the demo realistic?",
      "c": "No, it is sped up; real leases usually last hours or days",
      "w": [
       "Yes, exactly",
       "No, real leases last seconds",
       "No, real leases are permanent"
      ],
      "hint": "The line above the demo."
     }
    ]
   },
   {
    "h": "Why leases matter",
    "links": [
     { "label": "Open the DHCP notes", "href": "../unit-13/dhcp-notes.html" }
    ],
    "read": "<p>Read <b>02: Why Leases Matter</b>.</p>",
    "items": [
     {
      "t": "match",
      "q": "Match each reason to its explanation.",
      "pairs": [
       [
        "No manual setup",
        "Nobody types in an IP address for each new device"
       ],
       [
        "No address runs out",
        "Expired leases return addresses to the pool"
       ],
       [
        "Addresses can change",
        "Your phone may get a different address when it reconnects"
       ]
      ],
      "hint": "The three reason cards."
     },
     {
      "t": "mc",
      "q": "How can a coffee shop serve hundreds of laptops a day without running out of addresses?",
      "c": "Each laptop's lease expires after it leaves",
      "w": [
       "Each laptop gets a permanent address of its own",
       "The shop buys more addresses every hour",
       "The laptops share one address"
      ],
      "hint": "The highlighted box."
     }
    ]
   },
   {
    "h": "Vocabulary",
    "links": [
     { "label": "Open the DHCP notes", "href": "../unit-13/dhcp-notes.html" }
    ],
    "read": "<p>Read <b>03: Vocab You Need</b>.</p>",
    "items": [
     {
      "t": "match",
      "q": "Match each term to its meaning.",
      "pairs": [
       [
        "DHCP",
        "Automatically assigns private IP addresses"
       ],
       [
        "Lease",
        "The temporary time a device may use an address"
       ],
       [
        "DHCP server",
        "Usually your router, which hands out and tracks leases"
       ]
      ],
      "hint": "The vocabulary table."
     },
     {
      "t": "write",
      "q": "In your own words, explain \"automatic now, returned to the pool later.\" (2 to 3 sentences)",
      "min": 25,
      "kw": [
       [
        "automatic",
        "automatically"
       ],
       [
        "lease",
        "temporary",
        "expire",
        "expires"
       ],
       [
        "pool",
        "reuse",
        "returned",
        "next"
       ]
      ],
      "need": 3,
      "hint": "Addresses are handed out, then taken back when the lease ends."
     }
    ]
   }
  ]
 },
 "a": {
  "pts": 100,
  "company": "Hilton",
  "color": "#104C97",
  "tagline": "You are a hotel Wi-Fi intern. Hundreds of guests join the network every day, and you explain how addresses are handled.",
  "from": "Alex Romero, Guest Wi-Fi Team",
  "subject": "Three questions about guest Wi-Fi addresses",
  "email": "<p>Hi, answer these questions about how guest devices get addresses. This is a classroom simulation, so the hotel is made up.</p>",
  "steps": [
   {
    "h": "Trace a guest",
    "read": "<p>Order the steps.</p>",
    "items": [
     {
      "t": "order",
      "q": "Put the steps in order for a guest's phone.",
      "items": [
       "The phone joins the network and asks for an address",
       "The router (DHCP server) leases one from the pool",
       "The phone uses the address for the lease time",
       "The lease expires after the guest leaves",
       "The address goes back into the pool"
      ],
      "why": "Ask, lease, use, expire, return."
     }
    ]
   },
   {
    "h": "Answer the questions",
    "read": "<p>Pick the best answers.</p>",
    "items": [
     {
      "t": "mc",
      "q": "A guest asks why their phone's address changed when they came back. What is the best answer?",
      "c": "It may get a different address after reconnecting",
      "w": [
       "Someone has hacked into the phone to change it",
       "The hotel made a mistake",
       "Phones never change addresses"
      ],
      "why": "Leases are temporary, so addresses can change."
     },
     {
      "t": "mc",
      "q": "A manager asks whether the hotel could run out of addresses. What is the best answer?",
      "c": "Not as long as expired leases return addresses to the pool",
      "w": [
       "Yes, after exactly one hundred guests have joined",
       "Yes, because leases never expire",
       "No, because every guest keeps their address forever"
      ],
      "why": "Leases return addresses for reuse."
     }
    ]
   },
   {
    "h": "Explain it",
    "read": "<p>Write a short note.</p>",
    "items": [
     {
      "t": "write",
      "q": "Explain why the hotel uses DHCP instead of typing an address into each guest's phone. (2 to 3 sentences)",
      "min": 30,
      "kw": [
       [
        "automatic",
        "automatically",
        "no manual",
        "type"
       ],
       [
        "lease",
        "pool",
        "expire",
        "reuse"
       ],
       [
        "guests",
        "devices",
        "hundreds",
        "setup"
       ]
      ],
      "need": 3,
      "why": "DHCP assigns addresses automatically and recycles them as leases expire."
     }
    ]
   }
  ]
 }
};
