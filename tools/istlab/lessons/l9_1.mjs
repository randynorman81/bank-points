// Lesson 9.1: What Does an Operating System Do?  Notes: ist/unit-4/os-job-notes.html
export default {
 "id": "9.1",
 "title": "What Does an Operating System Do?",
 "back": "../unit-4/index.html",
 "w": {
  "pts": 50,
  "intro": "You will go through the OS Job notes one part at a time. You need 100% to open the assignment, and you can check as many times as you like.",
  "steps": [
   {
    "h": "The middle manager",
    "links": [
     {
      "label": "Open the OS Job notes",
      "href": "../unit-4/os-job-notes.html"
     }
    ],
    "read": "<p>Open the notes and read the top of the page and <b>00: The Middle Manager Nobody Sees</b>.</p>",
    "items": [
     {
      "t": "mc",
      "q": "What is an operating system, according to the notes?",
      "c": "Software that manages the hardware for every other program",
      "w": [
       "A kind of hardware inside the CPU",
       "An app that opens files",
       "A website that runs programs for you from the internet"
      ],
      "hint": "The second paragraph of part 00."
     },
     {
      "t": "mc",
      "q": "How do apps use the hardware?",
      "c": "They ask the OS; they never talk to hardware directly",
      "w": [
       "They talk straight to the hardware without asking anyone",
       "They ask each other",
       "They use the BIOS only"
      ],
      "hint": "Same paragraph."
     },
     {
      "t": "order",
      "q": "Put the layers in order from top to bottom.",
      "items": [
       "Apps",
       "Operating system",
       "Hardware"
      ],
      "hint": "The three bars in the diagram."
     }
    ]
   },
   {
    "h": "The six jobs",
    "links": [
     {
      "label": "Open the OS Job notes",
      "href": "../unit-4/os-job-notes.html"
     }
    ],
    "read": "<p>Read <b>01: The Six Jobs of Every OS</b>. Click through each of the six tabs.</p>",
    "items": [
     {
      "t": "match",
      "q": "Match each job to what the OS does.",
      "pairs": [
       [
        "Processes",
        "Switches between running programs thousands of times a second"
       ],
       [
        "Memory",
        "Gives each program its own slice of RAM and keeps them apart"
       ],
       [
        "Files",
        "Keeps the index of every file and who may open it"
       ],
       [
        "Devices",
        "Uses drivers as translators for each piece of hardware"
       ],
       [
        "Interface",
        "Lets you talk to the computer with a GUI or a CLI"
       ],
       [
        "Security",
        "Handles accounts, passwords and permission prompts"
       ]
      ],
      "hint": "The six tabs."
     },
     {
      "t": "text",
      "q": "What word does the notes use for switching between processes so fast that they look simultaneous?",
      "a": [
       "multitasking"
      ],
      "hint": "Process and CPU management tab.",
      "ph": "One word"
     },
     {
      "t": "text",
      "q": "What name do the notes give to moving the least-used data from RAM to storage?",
      "a": [
       "virtual memory"
      ],
      "hint": "Memory management tab.",
      "ph": "Two words"
     },
     {
      "t": "mc",
      "q": "What is a driver?",
      "c": "A small program that translates for one device",
      "w": [
       "A person who installs updates",
       "A part of the CPU that sends signals to the screen",
       "A type of file"
      ],
      "hint": "Device management tab."
     }
    ]
   },
   {
    "h": "Opening an app",
    "links": [
     {
      "label": "Open the OS Job notes",
      "href": "../unit-4/os-job-notes.html"
     }
    ],
    "read": "<p>Read <b>02: What Happens When You Open an App</b> and step through the five parts.</p>",
    "items": [
     {
      "t": "order",
      "q": "Put the steps of opening Spotify in order.",
      "items": [
       "Click: the mouse driver reports the click",
       "Load: files are copied from storage into RAM",
       "Schedule: the process gets time slices on the CPU",
       "Permission: the OS checks what Spotify may use",
       "Draw: the window is drawn and sound is sent out"
      ],
      "hint": "The five numbered steps."
     },
     {
      "t": "mc",
      "q": "What happens if the OS denies Spotify permission to use the internet?",
      "c": "The request simply fails",
      "w": [
       "Spotify crashes the computer",
       "The OS asks Spotify again forever",
       "The CPU gives it permission anyway"
      ],
      "hint": "Step 4."
     }
    ]
   },
   {
    "h": "Vocabulary",
    "links": [
     {
      "label": "Open the OS Job notes",
      "href": "../unit-4/os-job-notes.html"
     }
    ],
    "read": "<p>Read <b>03: Vocab You Need</b> and the closing lines.</p>",
    "items": [
     {
      "t": "match",
      "q": "Match each term to its meaning.",
      "pairs": [
       [
        "Kernel",
        "The core of the OS that talks directly to hardware"
       ],
       [
        "Process",
        "A program that is currently running"
       ],
       [
        "GUI",
        "A graphical interface you click"
       ],
       [
        "CLI",
        "A command-line interface you type into"
       ]
      ],
      "hint": "The vocabulary table."
     },
     {
      "t": "write",
      "q": "In your own words, explain what \"apps ask, the OS decides\" means. (2 to 3 sentences)",
      "min": 25,
      "kw": [
       [
        "app",
        "apps",
        "program"
       ],
       [
        "os",
        "operating system"
       ],
       [
        "ask",
        "request",
        "decides",
        "manager",
        "permission",
        "hardware"
       ]
      ],
      "need": 3,
      "hint": "Use the middle-manager picture."
     }
    ]
   }
  ]
 },
 "a": {
  "pts": 100,
  "company": "Samsung",
  "color": "#1428A0",
  "tagline": "You are an intern on the Galaxy launch team. A new phone is about to ship, and the operating system has to keep three hundred apps from fighting each other.",
  "from": "Min-jun Park, Galaxy Software Lead",
  "subject": "Launch week: the OS is the referee. Prove you know its six jobs.",
  "email": "<p>In three days a new Galaxy phone goes on sale. Every app on it will want the screen, the memory, the camera, the speakers and the internet all at once. The operating system is the referee that stops the chaos.</p><p>I need you to show me you understand what the referee actually does. This is a classroom simulation, so the phone and the problems are made up.</p>",
  "steps": [
   {
    "h": "Name the referee's job",
    "read": "<p>Each bug report comes from a different job the operating system does.</p>",
    "items": [
     {
      "t": "match",
      "q": "Match each bug report to the OS job it belongs to.",
      "pairs": [
       [
        "Music, a download and a game all run at once without freezing",
        "Processes (multitasking)"
       ],
       [
        "Too many apps open and the phone slows down badly",
        "Memory (virtual memory)"
       ],
       [
        "An app asks to use the camera and a pop-up appears first",
        "Security and permissions"
       ],
       [
        "Any brand of Bluetooth earbuds works with no special app",
        "Devices (drivers)"
       ],
       [
        "Typing commands instead of tapping icons",
        "User interface (CLI)"
       ]
      ],
      "why": "The six jobs are processes, memory, files, devices, interface and security. Every bug report fits one of them."
     },
     {
      "t": "mc",
      "q": "A developer says: \"My app can just talk to the camera hardware directly, no need to ask anyone.\" What is wrong with that?",
      "c": "Apps ask the OS, and the OS decides who gets the camera",
      "w": [
       "The camera is too slow for an app to ever use at all",
       "Only the kernel is allowed to take photos on a phone",
       "Apps must ask the CPU first, and the CPU decides"
      ],
      "why": "Apps never talk to hardware directly. They ask the operating system, which decides."
     }
    ]
   },
   {
    "h": "Follow one tap",
    "read": "<p>Min-jun wants the team to understand the half-second after someone taps an app icon.</p>",
    "items": [
     {
      "t": "order",
      "q": "Put what the OS does after a tap in order.",
      "items": [
       "The OS reads the tap and works out which icon it was",
       "It copies the app from storage into a free chunk of RAM",
       "It gives the new process time slices on the CPU",
       "It checks whether the app may use the internet and speakers",
       "It draws the window and sends sound to the speakers"
      ],
      "why": "Click, load, schedule, permission, draw. The whole thing takes well under a second."
     },
     {
      "t": "mc",
      "q": "Multitasking looks like the CPU runs everything at once. What is really happening?",
      "c": "A core runs one thing at a time and the OS switches very fast",
      "w": [
       "Every app gets its own private CPU that runs all day",
       "The apps take turns only when you switch between them",
       "The GPU runs the extra apps while the CPU rests"
      ],
      "why": "A CPU core runs one process at a time. The OS switches thousands of times a second, so it only looks simultaneous."
     }
    ]
   },
   {
    "h": "Fix the slow phone",
    "read": "<p>A beta tester says the phone gets slow after they open many apps.</p>",
    "items": [
     {
      "t": "num",
      "q": "How many main jobs does an operating system have, according to the notes?",
      "a": 6,
      "tol": 0,
      "why": "Processes and CPU, memory, files, devices, user interface, and security and permissions."
     },
     {
      "t": "write",
      "q": "Write a short reply to the beta tester. Explain what the OS does when RAM fills up (virtual memory), and why the phone slows down.",
      "min": 45,
      "kw": [
       [
        "ram",
        "memory"
       ],
       [
        "storage",
        "slower",
        "move",
        "least-used",
        "least used",
        "swap",
        "virtual"
       ],
       [
        "slow",
        "full",
        "fills"
       ]
      ],
      "need": 3,
      "why": "A good reply says that when RAM is full the OS moves the least-used data to slower storage, which makes things slow."
     }
    ]
   }
  ]
 }
};
