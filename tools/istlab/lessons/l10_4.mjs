// Lesson 10.4: DNS (Domain Name System).  Notes: ist/unit-13/dns-notes.html
export default {
 "id": "10.4",
 "title": "DNS (Domain Name System)",
 "back": "../unit-13/index.html",
 "w": {
  "pts": 50,
  "intro": "You will go through the notes one part at a time. You need 100% to open the assignment, and you can check as many times as you like.",
  "steps": [
   {
    "h": "The phonebook",
    "links": [
     { "label": "Open the DNS notes", "href": "../unit-13/dns-notes.html" }
    ],
    "read": "<p>Open the notes and read <b>01: The Internet's Phonebook</b> and run a lookup.</p>",
    "items": [
     {
      "t": "mc",
      "q": "What does DNS do?",
      "c": "Translates a name like google.com into an IP address",
      "w": [
       "Stores copies of web pages on your device",
       "Creates Wi-Fi",
       "Blocks viruses"
      ],
      "hint": "The top of the page."
     },
     {
      "t": "mc",
      "q": "Why does the notes compare DNS to an old phonebook?",
      "c": "You look up a name to find the number and never memorize the number",
      "w": [
       "Phonebooks stored websites",
       "Phonebooks were an early kind of router for calls",
       "DNS lists every phone number"
      ],
      "hint": "The first paragraph."
     },
     {
      "t": "mc",
      "q": "The notes warn that the IP addresses in the demo may differ. Why?",
      "c": "The numbers you get can differ by location and change over time",
      "w": [
       "They are made up",
       "They are always the same",
       "They are secret"
      ],
      "hint": "The line above the demo."
     }
    ]
   },
   {
    "h": "Caching",
    "links": [
     { "label": "Open the DNS notes", "href": "../unit-13/dns-notes.html" }
    ],
    "read": "<p>Read <b>02: Why the Second Visit Is Faster</b>.</p>",
    "items": [
     {
      "t": "mc",
      "q": "What is caching?",
      "c": "Temporarily remembering a recent lookup",
      "w": [
       "Deleting a lookup",
       "Blocking a lookup",
       "Encrypting a lookup so nobody can read it"
      ],
      "hint": "The first paragraph."
     },
     {
      "t": "multi",
      "q": "Which keep a short-term memory of recent lookups? Pick all that apply.",
      "c": [
       "Your device",
       "Your router",
       "Your ISP"
      ],
      "w": [
       "The website's logo",
       "Your monitor"
      ],
      "hint": "First paragraph."
     },
     {
      "t": "mc",
      "q": "If DNS goes down, why can the whole internet feel broken?",
      "c": "Nobody can look up the IP address behind a name",
      "w": [
       "All servers are turned off",
       "The cables under the street are all cut",
       "Browsers stop working"
      ],
      "hint": "The highlighted box."
     }
    ]
   },
   {
    "h": "Vocabulary",
    "links": [
     { "label": "Open the DNS notes", "href": "../unit-13/dns-notes.html" }
    ],
    "read": "<p>Read <b>03: Vocab You Need</b>.</p>",
    "items": [
     {
      "t": "match",
      "q": "Match each term to its meaning.",
      "pairs": [
       [
        "DNS",
        "Translates domain names into IP addresses"
       ],
       [
        "Domain name",
        "The human-readable website name, like google.com"
       ],
       [
        "DNS lookup",
        "Asking what IP address goes with a name"
       ],
       [
        "Caching",
        "Remembering a recent answer for a while"
       ]
      ],
      "hint": "The vocabulary table."
     },
     {
      "t": "write",
      "q": "In your own words, explain \"you type words, DNS finds the numbers.\" (2 to 3 sentences)",
      "min": 25,
      "kw": [
       [
        "name",
        "words",
        "domain"
       ],
       [
        "ip",
        "number",
        "address"
       ],
       [
        "dns",
        "lookup",
        "translate",
        "finds"
       ]
      ],
      "need": 3,
      "hint": "Names for people, numbers for computers."
     }
    ]
   }
  ]
 },
 "a": {
  "pts": 100,
  "company": "Cloudflare",
  "color": "#F38020",
  "tagline": "You are a support intern. Customers cannot reach their sites and you decide whether DNS is the problem.",
  "from": "Sam Ito, Customer Support",
  "subject": "Three tickets about names and numbers",
  "email": "<p>Hi, answer these customer tickets about DNS. This is a classroom simulation, so the customers are made up.</p>",
  "steps": [
   {
    "h": "Trace a lookup",
    "read": "<p>Order the steps.</p>",
    "items": [
     {
      "t": "order",
      "q": "Put the steps of loading a site by name in order.",
      "items": [
       "You type the web address",
       "Your device checks its cache and finds nothing",
       "It asks DNS for the IP address",
       "DNS answers and the answer is cached",
       "The request goes to that IP address"
      ],
      "why": "Type, cache check, lookup, answer and cache, request."
     }
    ]
   },
   {
    "h": "Diagnose",
    "read": "<p>Answer the tickets.</p>",
    "items": [
     {
      "t": "mc",
      "q": "A customer says the second visit to a site is much faster. What is the best reason?",
      "c": "The DNS answer was cached",
      "w": [
       "The site was deleted and rebuilt",
       "The router got faster",
       "The cable got shorter"
      ],
      "why": "Caching skips the lookup for as long as the record allows."
     },
     {
      "t": "mc",
      "q": "A customer says \"every site is down but my videos on an app still play.\" What does that suggest?",
      "c": "Name lookups may be failing while some connections still work",
      "w": [
       "The whole internet is gone",
       "The modem has exploded and stopped working",
       "Wi-Fi is turned off"
      ],
      "why": "DNS trouble can make the internet feel broken while servers are fine."
     }
    ]
   },
   {
    "h": "Explain it",
    "read": "<p>Write a short reply.</p>",
    "items": [
     {
      "t": "write",
      "q": "Explain to a customer what DNS is and why caching helps, in two or three sentences.",
      "min": 30,
      "kw": [
       [
        "name",
        "domain",
        "phonebook"
       ],
       [
        "ip",
        "number",
        "address"
       ],
       [
        "cache",
        "remember",
        "faster",
        "skip"
       ]
      ],
      "need": 3,
      "why": "DNS turns names into IP addresses; caching remembers recent answers."
     }
    ]
   }
  ]
 }
};
