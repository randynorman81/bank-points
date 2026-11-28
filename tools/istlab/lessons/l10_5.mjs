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
     {
      "label": "Open the DHCP notes",
      "href": "../unit-13/dhcp-notes.html"
     }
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
     {
      "label": "Open the DHCP notes",
      "href": "../unit-13/dhcp-notes.html"
     }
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
     {
      "label": "Open the DHCP notes",
      "href": "../unit-13/dhcp-notes.html"
     }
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
  "tagline": "You manage the Wi-Fi at a Hilton hotel. Five hundred guests, three hundred addresses, and a convention just checked in.",
  "from": "Camille Rousseau, Hotel Technology Manager",
  "subject": "Five hundred phones and only three hundred addresses?",
  "email": "<p>A convention checked in this morning and every guest brought two or three devices. Our router only has a limited number of private addresses to hand out. If addresses never came back, we would run out by lunch.</p><p>DHCP is what saves us. Help me understand how. This is a classroom simulation, so the hotel is made up.</p>",
  "steps": [
   {
    "h": "Automatic and temporary",
    "read": "<p>Nobody types an IP address by hand.</p>",
    "items": [
     {
      "t": "mc",
      "q": "What does DHCP do?",
      "c": "Automatically assigns private IP addresses to devices that join",
      "w": [
       "Translates domain names into IP addresses",
       "Swaps private addresses for the public one",
       "Measures how fast your internet connection is"
      ],
      "why": "DHCP is the router quietly handing out an address the moment a device joins."
     },
     {
      "t": "text",
      "q": "What is the word for the temporary length of time a device may keep an address before it must renew? Type one word.",
      "a": [
       "lease"
      ],
      "ph": "One word",
      "why": "An address is leased, like a hotel room for the length of the stay."
     }
    ]
   },
   {
    "h": "The room-key comparison",
    "read": "<p>Camille uses the hotel-room-key idea to explain it.</p>",
    "items": [
     {
      "t": "mc",
      "q": "In the hotel comparison, what would happen if every guest kept a key forever, even after checkout?",
      "c": "There would be no rooms left to give out",
      "w": [
       "Every guest would get a faster connection",
       "The hotel would never need a front desk",
       "The keys would automatically stop working"
      ],
      "why": "That is exactly the problem a lease solves. Addresses return to the pool when a lease ends."
     },
     {
      "t": "order",
      "q": "Put a device's DHCP story in order.",
      "items": [
       "A phone joins the Wi-Fi",
       "The router offers it a private address on a lease",
       "The phone uses the address while it stays",
       "The lease expires or the phone leaves and the address returns to the pool"
      ],
      "why": "Join, lease, use, return to the pool."
     }
    ]
   },
   {
    "h": "Why leases matter",
    "read": "<p>Camille wants three reasons for leases.</p>",
    "items": [
     {
      "t": "multi",
      "q": "Which of these are real reasons leases matter? Pick all that apply.",
      "c": [
       "Nobody has to type a private address for each new device",
       "Addresses return to the pool so they do not run out",
       "A device may get a different address when it reconnects"
      ],
      "w": [
       "Every device keeps the same address forever",
       "Leases make the connection faster than the plan allows"
      ],
      "why": "Leases give automatic setup, stop addresses from running out, and let addresses change, which is completely normal."
     },
     {
      "t": "write",
      "q": "Explain to a hotel manager how a coffee shop or hotel can serve hundreds of laptops a day without running out of addresses. Use the word lease.",
      "min": 50,
      "kw": [
       [
        "lease",
        "leased"
       ],
       [
        "expire",
        "expires",
        "leave",
        "leaves",
        "return",
        "returns",
        "free",
        "frees",
        "pool"
       ],
       [
        "address",
        "addresses",
        "ip",
        "next",
        "new"
       ]
      ],
      "need": 3,
      "why": "A strong answer says that each laptop leases an address, and when it leaves or the lease expires the address returns to the pool for the next customer."
     }
    ]
   }
  ]
 }
};
