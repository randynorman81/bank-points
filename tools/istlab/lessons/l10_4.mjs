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
     {
      "label": "Open the DNS notes",
      "href": "../unit-13/dns-notes.html"
     }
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
     {
      "label": "Open the DNS notes",
      "href": "../unit-13/dns-notes.html"
     }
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
     {
      "label": "Open the DNS notes",
      "href": "../unit-13/dns-notes.html"
     }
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
  "color": "#F6821F",
  "tagline": "You are on call at Cloudflare. A DNS outage just made half the internet look broken, and every server is actually fine.",
  "from": "Kofi Mensah, Site Reliability Engineer",
  "subject": "INCIDENT: nobody can reach anything. The servers are fine. Why?",
  "email": "<p>The dashboard is green. Every server is running. And yet customers are flooding support, saying websites will not load. What is going on? DNS is the internet's phonebook. If nothing can look up a name, nobody can find anything.</p><p>Help me explain this to the executives. This is a classroom simulation, so the incident is made up.</p>",
  "steps": [
   {
    "h": "The phonebook",
    "read": "<p>Start with what DNS actually does.</p>",
    "items": [
     {
      "t": "mc",
      "q": "What does DNS do?",
      "c": "Translates a domain name into an IP address",
      "w": [
       "Stores copies of every website on the internet",
       "Gives your router its public IP address",
       "Scrambles your data so nobody can read it"
      ],
      "why": "Computers only understand numbers. DNS looks up the IP address behind a name like google.com."
     },
     {
      "t": "match",
      "q": "Match each piece to what it is.",
      "pairs": [
       [
        "google.com",
        "A domain name"
       ],
       [
        "142.250.80.46",
        "An IP address"
       ],
       [
        "DNS",
        "The phonebook that connects the two"
       ]
      ],
      "why": "You type a name. DNS finds the number."
     }
    ]
   },
   {
    "h": "Follow a lookup",
    "read": "<p>Kofi wants to see the steps of a lookup, with and without caching.</p>",
    "items": [
     {
      "t": "order",
      "q": "Put a first-time lookup in order.",
      "items": [
       "You type a web address",
       "Your device asks DNS for the IP address behind the name",
       "DNS answers with the IP address",
       "Your device connects to that IP address and loads the page"
      ],
      "why": "Name in, number out, then your device connects to the number."
     },
     {
      "t": "mc",
      "q": "Why is the second visit to a site usually faster?",
      "c": "Your device, router or ISP cached the lookup",
      "w": [
       "The website gets smaller after your first visit",
       "DNS deletes the old address to save space",
       "The page is stored inside the router's Wi-Fi chip"
      ],
      "why": "Caching keeps a short-term memory of recent lookups, so your device can skip the lookup for as long as the DNS record allows."
     }
    ]
   },
   {
    "h": "Explain the outage",
    "read": "<p>The executives are on the phone.</p>",
    "items": [
     {
      "t": "mc",
      "q": "Every server is up, but DNS is down. What do users experience?",
      "c": "The internet feels broken because names cannot be looked up",
      "w": [
       "Every website is permanently deleted until DNS returns",
       "Only websites with long names stop working",
       "Pages load, but without any pictures on them"
      ],
      "why": "Servers can be running perfectly, but if nothing can look up the address behind a name, nobody can reach anything by typing a normal address."
     },
     {
      "t": "write",
      "q": "Write a two or three sentence message for the executives. Explain what DNS is, why the servers can be fine while users cannot reach anything, and why caching can make some people notice the outage later.",
      "min": 55,
      "kw": [
       [
        "dns",
        "phonebook",
        "phone book",
        "name",
        "translate"
       ],
       [
        "ip",
        "number",
        "address",
        "lookup"
       ],
       [
        "cache",
        "caching",
        "remember",
        "recent",
        "later"
       ]
      ],
      "need": 3,
      "why": "A strong message explains DNS as a lookup from names to IP addresses, and that cached answers can hide the outage for a while."
     }
    ]
   }
  ]
 }
};
