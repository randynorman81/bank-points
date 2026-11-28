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
     {
      "label": "Open the Modems and Routers notes",
      "href": "../unit-13/modem-router-notes.html"
     }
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
     {
      "label": "Open the Modems and Routers notes",
      "href": "../unit-13/modem-router-notes.html"
     }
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
     {
      "label": "Open the Modems and Routers notes",
      "href": "../unit-13/modem-router-notes.html"
     }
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
  "color": "#6B2FA0",
  "tagline": "You are on the Netgear support line. The Wi-Fi is down at the Rivera house, and you are the only one who can figure out which box broke.",
  "from": "Dev Malhotra, Support Team Lead",
  "subject": "The Rivera house is offline. Modem or router?",
  "email": "<p>A family called in. Nobody can get online. They have one blinking box and a lot of opinions. The first question is always the same: which of the two jobs failed?</p><p>The modem talks to the ISP. The router talks to your devices. This is a classroom simulation, so the family is made up.</p>",
  "steps": [
   {
    "h": "Two jobs, one box",
    "read": "<p>Before you diagnose, be sure you know which box does what.</p>",
    "items": [
     {
      "t": "match",
      "q": "Match each device to its job.",
      "pairs": [
       [
        "Modem",
        "Translates the ISP's signal into data your home network understands"
       ],
       [
        "Router",
        "Creates your home network and directs traffic between devices"
       ],
       [
        "Gateway",
        "One box that combines the modem and the router"
       ]
      ],
      "why": "The modem is the translator, the router is the traffic director, and a gateway does both jobs in one box."
     },
     {
      "t": "mc",
      "q": "The family asks: \"We have just one box, so which job is it doing?\" What do you say?",
      "c": "Probably both: most ISPs supply a single gateway",
      "w": [
       "Only the modem job, because the box came from the ISP",
       "Only the router job, because the box has Wi-Fi",
       "Neither one, because it is only a power supply"
      ],
      "why": "Most ISPs now rent or sell a single gateway that combines both jobs."
     }
    ]
   },
   {
    "h": "Which one broke?",
    "read": "<p>Three calls come in, each with a different symptom.</p>",
    "items": [
     {
      "t": "match",
      "q": "Match each symptom to what most likely broke.",
      "pairs": [
       [
        "Devices can talk to each other, but nothing reaches the internet",
        "The modem"
       ],
       [
        "Devices cannot reach each other or the internet over Wi-Fi",
        "The router"
       ],
       [
        "Everything works and devices reach each other and the internet",
        "Nothing is broken"
       ]
      ],
      "why": "If the internet is gone but the home network works, nothing is translating the ISP's signal: the modem. If devices cannot even reach each other, nothing is creating the network: the router."
     },
     {
      "t": "mc",
      "q": "Which sentence best sums up the diagnosis rule?",
      "c": "Modem talks to the ISP; router talks to your devices",
      "w": [
       "Router talks to the ISP; modem talks to your devices",
       "Both of them talk only to your devices",
       "Both of them talk only to the ISP"
      ],
      "why": "If your modem fails the internet is gone. If your router fails your devices cannot even reach each other."
     }
    ]
   },
   {
    "h": "Buy one or buy two?",
    "read": "<p>The family wants to know whether to replace the box.</p>",
    "items": [
     {
      "t": "mc",
      "q": "Why might someone buy a separate modem and router instead of the ISP's gateway?",
      "c": "For better Wi-Fi coverage, or to avoid a monthly rental fee",
      "w": [
       "Because a separate modem is the only way to get fiber",
       "Because gateways cannot create a Wi-Fi network",
       "Because a router is required to translate the ISP's signal"
      ],
      "why": "Some people buy their own for better Wi-Fi coverage or to skip the rental fee."
     },
     {
      "t": "write",
      "q": "Write the reply to the Rivera family. Explain what the modem does, what the router does, and how they can tell which one failed if the internet goes out.",
      "min": 50,
      "kw": [
       [
        "modem",
        "isp",
        "signal",
        "translate"
       ],
       [
        "router",
        "wi-fi",
        "wifi",
        "devices",
        "network"
       ],
       [
        "internet",
        "gone",
        "reach each other",
        "talk to each other",
        "which"
       ]
      ],
      "need": 3,
      "why": "A strong reply says the modem talks to the ISP, the router talks to your devices, and uses the symptoms to tell which one failed."
     }
    ]
   }
  ]
 }
};
