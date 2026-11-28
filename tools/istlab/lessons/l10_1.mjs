// Lesson 10.1: How the Internet Reaches Your House.  Notes: ist/unit-13/internet-path-notes.html
export default {
 "id": "10.1",
 "title": "How the Internet Reaches Your House",
 "back": "../unit-13/index.html",
 "w": {
  "pts": 50,
  "intro": "You will go through the notes one part at a time. You need 100% to open the assignment, and you can check as many times as you like.",
  "steps": [
   {
    "h": "The whole path",
    "links": [
     {
      "label": "Open the How the Internet Reaches Your House notes",
      "href": "../unit-13/internet-path-notes.html"
     }
    ],
    "read": "<p>Open the notes and read <b>01: The Whole Path, Click Each Stop</b>.</p>",
    "items": [
     {
      "t": "mc",
      "q": "Why does the notes compare the internet to a city's water system?",
      "c": "Data moves through a huge main line",
      "w": [
       "Because the internet is made of water",
       "Because every site has its own pipe to your house",
       "Because water is faster than data"
      ],
      "hint": "The first paragraph of part 01."
     },
     {
      "t": "mc",
      "q": "What kind of path does a website's data travel?",
      "c": "A real, physical path of undersea cables, regional networks and a final wire or signal",
      "w": [
       "It teleports straight to your phone",
       "It only travels through the air, like radio waves between towers",
       "It travels only inside your router"
      ],
      "hint": "The top of the page."
     }
    ]
   },
   {
    "h": "The last mile",
    "links": [
     {
      "label": "Open the How the Internet Reaches Your House notes",
      "href": "../unit-13/internet-path-notes.html"
     }
    ],
    "read": "<p>Read <b>02: The Last Mile</b>.</p>",
    "items": [
     {
      "t": "mc",
      "q": "What is the last mile?",
      "c": "The final stretch of cable or signal between the ISP's nearby equipment and your house",
      "w": [
       "The last mile of undersea cable",
       "The distance between two routers",
       "The speed limit that applies to the backbone cables"
      ],
      "hint": "First paragraph."
     },
     {
      "t": "match",
      "q": "Match each connection type to how it works.",
      "pairs": [
       [
        "Fiber",
        "Pulses of light through glass cable"
       ],
       [
        "Cable",
        "Shares the coaxial line used for cable TV"
       ],
       [
        "DSL",
        "Uses existing telephone lines"
       ],
       [
        "Satellite",
        "Signal bounces to and from a satellite in orbit"
       ]
      ],
      "hint": "The table in part 02."
     },
     {
      "t": "mc",
      "q": "Why does satellite have higher latency?",
      "c": "The signal has to travel to space and back",
      "w": [
       "It uses glass cable that sends pulses of light",
       "It uses telephone lines",
       "It shares a line with neighbors"
      ],
      "hint": "The Satellite row."
     },
     {
      "t": "mc",
      "q": "Why does the notes say a neighbor can have fiber while you have DSL?",
      "c": "The last mile is built to each address",
      "w": [
       "Fiber only works in the morning",
       "DSL is faster than fiber",
       "The backbone is different for each street"
      ],
      "hint": "The highlighted box."
     }
    ]
   },
   {
    "h": "Vocabulary",
    "links": [
     {
      "label": "Open the How the Internet Reaches Your House notes",
      "href": "../unit-13/internet-path-notes.html"
     }
    ],
    "read": "<p>Read <b>03: Vocab You Need</b>.</p>",
    "items": [
     {
      "t": "match",
      "q": "Match each term to its meaning.",
      "pairs": [
       [
        "ISP",
        "The company that connects your house to the wider internet"
       ],
       [
        "Backbone",
        "The massive connections, including undersea cables, between regions and countries"
       ],
       [
        "Last mile",
        "The final stretch of cable or signal to your house"
       ],
       [
        "Latency",
        "The delay between sending a request and getting a response"
       ]
      ],
      "hint": "The vocabulary table."
     },
     {
      "t": "write",
      "q": "In your own words, explain why the notes say \"the internet is a physical place before it is ever a Wi-Fi symbol.\" (2 to 3 sentences)",
      "min": 25,
      "kw": [
       [
        "cable",
        "cables",
        "wire",
        "fiber",
        "undersea"
       ],
       [
        "physical",
        "real",
        "path",
        "travel"
       ],
       [
        "wi-fi",
        "wifi",
        "house",
        "last mile",
        "backbone"
       ]
      ],
      "need": 3,
      "hint": "Data travels through real cables before it reaches your Wi-Fi."
     }
    ]
   }
  ]
 },
 "a": {
  "pts": 100,
  "company": "Verizon",
  "color": "#CD040B",
  "tagline": "You work for Verizon network planning. Today you decide how a whole neighborhood gets online, one house at a time.",
  "from": "Terrence Walsh, Network Planner",
  "subject": "Four houses, four wires: the last-mile puzzle",
  "email": "<p>A new neighborhood needs internet, and the problem is not the big pipes. It is the last stretch to each house. That is the part that costs the most and takes the longest.</p><p>Your job is to pick the right connection for each house, and to explain why. This is a classroom simulation, so the houses are made up.</p>",
  "steps": [
   {
    "h": "Follow the path",
    "read": "<p>Before you plan the last mile, make sure you know the whole route a web page takes.</p>",
    "items": [
     {
      "t": "order",
      "q": "Put the path from a website to a house in order.",
      "items": [
       "The website's servers",
       "The backbone, including undersea cables",
       "The regional network and your ISP",
       "The last mile",
       "Your home"
      ],
      "why": "Data travels a real, physical path from the servers, across the shared backbone and regional network, down the last mile to your home."
     },
     {
      "t": "mc",
      "q": "Why is the last mile the hardest and most expensive part?",
      "c": "It must be built individually to every building",
      "w": [
       "It travels the longest distance of the entire path",
       "It is the only part that crosses an ocean",
       "It is the only part that is not made of cable"
      ],
      "why": "The backbone and regional network are shared. The last mile has to be built to each building, which is why rural areas so often get slower service."
     }
    ]
   },
   {
    "h": "Pick the wire",
    "read": "<p>Four houses, four different situations.</p>",
    "items": [
     {
      "t": "match",
      "q": "Match each house to the best connection.",
      "pairs": [
       [
        "A city apartment that wants the fastest, most reliable service",
        "Fiber"
       ],
       [
        "A suburban house that shares a line with cable TV",
        "Cable"
       ],
       [
        "An older house that only has a phone line",
        "DSL"
       ],
       [
        "A remote cabin far from any cable",
        "Satellite"
       ]
      ],
      "why": "Fiber is fastest, cable shares the TV line, DSL uses phone lines, and satellite reaches almost anywhere."
     },
     {
      "t": "mc",
      "q": "The cabin owner asks why a satellite connection feels laggy. What is the best explanation?",
      "c": "It has high latency because the signal travels to space and back",
      "w": [
       "Satellite has the lowest bandwidth of any connection ever",
       "Satellite signals are blocked by the cabin's walls",
       "Satellite shares a phone line with the neighbors"
      ],
      "why": "Latency is the delay between a request and a response. Satellite has high latency because of the distance to orbit."
     }
    ]
   },
   {
    "h": "Cable and the neighbors",
    "read": "<p>A customer says the internet slows at 7 p.m.</p>",
    "items": [
     {
      "t": "mc",
      "q": "A cable customer says the connection gets slow when the whole street streams in the evening. Why?",
      "c": "Cable shares one line with the neighbors",
      "w": [
       "Fiber is faster only after dark every day",
       "The modem forgets its settings every night",
       "The backbone shuts off at certain hours"
      ],
      "why": "Cable is fast and widely available, but it shares the same coaxial line, so it can slow when many neighbors use it at once."
     },
     {
      "t": "write",
      "q": "Write a short note to the rural family who only has satellite or DSL. Explain in plain words why the last mile makes rural internet slower and more expensive.",
      "min": 50,
      "kw": [
       [
        "last mile",
        "final",
        "each building",
        "every house",
        "individually"
       ],
       [
        "expensive",
        "cost",
        "build",
        "wire",
        "cable"
       ],
       [
        "rural",
        "far",
        "distance",
        "spread",
        "fewer",
        "slower"
       ]
      ],
      "need": 3,
      "why": "A strong note says the last mile has to be built to each building, and in rural areas the buildings are far apart, so it costs more."
     }
    ]
   }
  ]
 }
};
