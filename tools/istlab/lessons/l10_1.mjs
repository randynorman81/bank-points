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
     { "label": "Open the How the Internet Reaches Your House notes", "href": "../unit-13/internet-path-notes.html" }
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
     { "label": "Open the How the Internet Reaches Your House notes", "href": "../unit-13/internet-path-notes.html" }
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
     { "label": "Open the How the Internet Reaches Your House notes", "href": "../unit-13/internet-path-notes.html" }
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
  "tagline": "You are a network-planning intern. Your team decides how to bring service to new neighborhoods.",
  "from": "Taylor Brooks, Network Planning",
  "subject": "Pick the connection for four addresses",
  "email": "<p>Hi, for each address choose the best last-mile connection and explain the tradeoff. This is a classroom simulation, so the addresses are made up.</p>",
  "steps": [
   {
    "h": "Choose the connection",
    "read": "<p>Match each address to the best fit.</p>",
    "items": [
     {
      "t": "match",
      "q": "Match each address to the best connection.",
      "pairs": [
       [
        "A new city apartment building that wants the fastest, most reliable service",
        "Fiber"
       ],
       [
        "A suburb that already has cable TV lines",
        "Cable"
       ],
       [
        "An older house with only a phone line",
        "DSL"
       ],
       [
        "A remote cabin far from any cable",
        "Satellite"
       ]
      ],
      "why": "Each connection has a tradeoff: fiber is fast but costly to install, cable can slow with many neighbors, DSL is slower, satellite has high latency."
     },
     {
      "t": "mc",
      "q": "A rural customer asks why service is slower than in town. What is the best explanation?",
      "c": "The last mile must be built to each building",
      "w": [
       "Rural areas have no backbone at all",
       "The internet is slower the farther from a city",
       "Fiber is illegal in rural areas"
      ],
      "why": "The last mile is the hardest and most expensive part."
     }
    ]
   },
   {
    "h": "Explain it",
    "read": "<p>Write a short note.</p>",
    "items": [
     {
      "t": "write",
      "q": "Explain why the backbone is shared but the last mile is not. (2 to 3 sentences)",
      "min": 30,
      "kw": [
       [
        "backbone",
        "shared",
        "everyone"
       ],
       [
        "last mile",
        "each",
        "every house",
        "address",
        "individual"
       ],
       [
        "built",
        "cost",
        "expensive",
        "one house"
       ]
      ],
      "need": 3,
      "why": "The backbone carries traffic for everyone; the last mile has to be built to each building."
     }
    ]
   }
  ]
 }
};
