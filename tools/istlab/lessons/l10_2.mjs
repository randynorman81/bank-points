// Lesson 10.2: Modems and Routers.  Notes: ist/unit-13/modem-router-notes.html
export default {
 "id": "10.2",
 "title": "Modems and Routers",
 "back": "../unit-13/index.html",
 "w": {
  "pts": 50,
  "intro": "You will go through the notes one part at a time. You need 100% to open the assignment, and you can check as many times as you like.",
  "steps": [
   {
    "h": "Two jobs, one box",
    "links": [
     { "label": "Open the Modems and Routers notes", "href": "../unit-13/modem-router-notes.html" }
    ],
    "read": "<p>Open the notes and read <b>01: Two Jobs, One Box</b> and use the toggle.</p>",
    "items": [
     {
      "t": "match",
      "q": "Match each device to its job.",
      "pairs": [
       [
        "Modem",
        "Translates the ISP's signal into data your home network understands, and back"
       ],
       [
        "Router",
        "Creates your home network and directs traffic between your devices and the modem"
       ]
      ],
      "hint": "The two job cards."
     },
     {
      "t": "mc",
      "q": "With fiber, the modem box is often called what?",
      "c": "An ONT",
      "w": [
       "A LAN",
       "A DNS",
       "A VPN"
      ],
      "hint": "The first paragraph."
     },
     {
      "t": "mc",
      "q": "In the toggle demo with the modem only and no router, what happens?",
      "c": "Nothing connects to the devices",
      "w": [
       "Everything works perfectly well on every device",
       "Only the TV works",
       "The ISP turns on a router"
      ],
      "hint": "Toggle the Modem only state."
     }
    ]
   },
   {
    "h": "Why one box",
    "links": [
     { "label": "Open the Modems and Routers notes", "href": "../unit-13/modem-router-notes.html" }
    ],
    "read": "<p>Read <b>02: Why They're Usually One Box Today</b>.</p>",
    "items": [
     {
      "t": "mc",
      "q": "What is a gateway?",
      "c": "A single device that combines a modem and a router",
      "w": [
       "A third kind of device",
       "A kind of cable",
       "The server that belongs to the ISP in your town"
      ],
      "hint": "The first paragraph."
     },
     {
      "t": "multi",
      "q": "Why might someone buy a separate modem and router? Pick all that apply.",
      "c": [
       "Better Wi-Fi coverage",
       "Avoid a monthly rental fee"
      ],
      "w": [
       "Because routers cannot make networks",
       "Because modems create Wi-Fi"
      ],
      "hint": "The first paragraph."
     },
     {
      "t": "mc",
      "q": "How many modems do you need?",
      "c": "Only one; it does not create a network by itself",
      "w": [
       "One for every device that you own at home",
       "Two",
       "None with Wi-Fi"
      ],
      "hint": "The Modem card."
     }
    ]
   },
   {
    "h": "Which one broke?",
    "links": [
     { "label": "Open the Modems and Routers notes", "href": "../unit-13/modem-router-notes.html" }
    ],
    "read": "<p>Read the highlighted box and <b>03: Vocab You Need</b>.</p>",
    "items": [
     {
      "t": "mc",
      "q": "If your modem fails, what is gone?",
      "c": "The internet itself",
      "w": [
       "Only Wi-Fi",
       "Only your printer and nothing else in the house",
       "Nothing"
      ],
      "hint": "The highlighted box."
     },
     {
      "t": "mc",
      "q": "If your router fails, what happens?",
      "c": "Your devices cannot even reach each other",
      "w": [
       "The ISP stops sending any signal to your house",
       "The modem disappears",
       "Only the TV stops, and the rest keep working"
      ],
      "hint": "Same box."
     },
     {
      "t": "match",
      "q": "Match each term to its meaning.",
      "pairs": [
       [
        "Gateway",
        "A device that combines a modem and a router"
       ],
       [
        "LAN",
        "The private network inside your own house"
       ]
      ],
      "hint": "The vocabulary table."
     },
     {
      "t": "write",
      "q": "In your own words, explain \"modem talks to the ISP, router talks to your devices.\" (2 to 3 sentences)",
      "min": 25,
      "kw": [
       [
        "modem"
       ],
       [
        "router"
       ],
       [
        "isp",
        "devices",
        "network",
        "translate",
        "directs"
       ]
      ],
      "need": 3,
      "hint": "One faces the ISP, the other faces your home."
     }
    ]
   }
  ]
 },
 "a": {
  "pts": 100,
  "company": "Netgear",
  "color": "#6F3C98",
  "tagline": "You are a support intern. Customers say Wi-Fi stopped working and you decide whether the modem or the router is at fault.",
  "from": "Jordan Wells, Customer Support",
  "subject": "Three Wi-Fi tickets",
  "email": "<p>Hi, for each ticket decide which device is most likely at fault. This is a classroom simulation, so the customers are made up.</p>",
  "steps": [
   {
    "h": "Which device?",
    "read": "<p>Match each symptom to the device.</p>",
    "items": [
     {
      "t": "match",
      "q": "Match each symptom to the most likely cause.",
      "pairs": [
       [
        "Nothing can reach the internet, but devices still see each other",
        "The modem or the ISP signal"
       ],
       [
        "Devices cannot even reach each other",
        "The router"
       ],
       [
        "The customer wants better Wi-Fi coverage",
        "A better router"
       ]
      ],
      "why": "The modem faces the ISP; the router faces your devices."
     },
     {
      "t": "mc",
      "q": "A customer asks what a gateway is. What is the best answer?",
      "c": "One box that does both the modem's and the router's jobs",
      "w": [
       "A third device that replaces both",
       "A kind of cable",
       "A password"
      ],
      "why": "Most ISPs rent a single gateway."
     }
    ]
   },
   {
    "h": "Explain it",
    "read": "<p>Write a short reply.</p>",
    "items": [
     {
      "t": "write",
      "q": "Write two or three sentences telling a customer how to tell whether the modem or the router broke.",
      "min": 30,
      "kw": [
       [
        "modem"
       ],
       [
        "router"
       ],
       [
        "internet",
        "devices",
        "reach",
        "gone"
       ]
      ],
      "need": 3,
      "why": "If the modem fails the internet is gone; if the router fails devices cannot reach each other."
     }
    ]
   }
  ]
 }
};
