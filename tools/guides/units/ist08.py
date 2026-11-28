"""IST Unit 8 (Computing Basics) study guide: lessons 8.1 - 8.6. Content follows the corrected notes in ist/unit-3."""
import os, sys
from ist_lib import *
from units.ist_conc import make_more, brand, TRACE_INTRO
from units.ist_q_conc import QS
M = "bank"
# =============================================================================== 8.1
C81 = L("8.1", "Name the eight main parts inside a computer, say what each one does, and match a symptom to the part that causes it.",
  [("motherboard", "the circuit board everything else plugs into"), ("BIOS", "the self-test (POST) that runs the moment you press power; UEFI is the modern version"), ("CPU", "the general-purpose brain that runs instructions one after another, very fast"), ("GPU", "a chip with thousands of small cores for doing simple math at once"),
   ("RAM", "temporary, fast memory for what the computer is working on right now; wiped when power is off"), ("storage", "permanent memory (HDD or SSD) that keeps files when the power is off"), ("HDD", "storage on a spinning disk read by a moving arm"), ("SSD", "storage with no moving parts: faster and tougher against bumps")],
  [("Eight parts, eight jobs", """A computer is not one thing. It is several specialized parts wired together through one central board, each with a different job. Take one out and the machine stops or works badly.

| Part | Its job |
| Motherboard | The circuit board that every other part plugs into |
| BIOS | The self-test that runs when you hit power and checks every other part before anything else starts |
| CPU | Executes instructions one at a time, extremely fast: the general-purpose brain |
| GPU | Does thousands of simple calculations at once: graphics, video editing, gaming and AI |
| RAM | Temporary, ultra-fast memory for what you are working on right now; wiped when the power goes off |
| Storage (HDD or SSD) | Permanent memory that keeps your files, programs and operating system with the power off |
| Cooling system | Fans, heatsinks and sometimes liquid that keep every part from overheating |
| Network or wireless card | Connects the computer to Wi-Fi, Bluetooth or an Ethernet cable |

!key: Symptoms point to components. If you can name the part's job, you can name the part that is failing."""),
   ("Two brains: CPU and GPU", """The CPU and GPU are not rivals. A working computer needs both at the same time.

| | CPU | GPU |
| Cores | A handful of powerful cores | Thousands of small, simpler cores |
| Good at | One complicated task after another: running the operating system, opening apps, logic | The same basic math over and over in parallel: millions of pixels, AI math |
| Alone | Could draw a screen, but painfully slowly | Could not run the operating system at all |"""),
   ("RAM and storage: the counter and the pantry", """RAM is the counter you cook on. Storage is the pantry. Every app and file takes the same trip:

1. The app lives in the **pantry** (storage), safe even with the power off.
2. When you open it, the computer copies it onto the **counter** (RAM) so it can be used.
3. Everything you type or edit exists only on the counter for now.
4. A bigger counter lets you keep several apps out at once.
5. When you hit **Save**, the counter version is copied back to the pantry.
6. When you close the app it is cleared off the counter, but the saved version stays in the pantry.

!warn: If the power goes out, everything still on the counter (RAM) disappears instantly. RAM does not save as you go. Only what you saved to storage survives."""),
   ("HDD or SSD?", """| | HDD (Hard Disk Drive) | SSD (Solid State Drive) |
| How it stores | On a spinning physical disk, read by a moving arm with a tiny read/write head | Electronically, with no moving parts |
| Speed | Slower: the arm must swing to the spot | Faster to read and write |
| Durability | Real moving parts, so a hard knock can break it | Far more durable against drops and bumps |
| Cost | Cheaper per gigabyte | More per gigabyte |

Either way the job is identical: hold your files for the long term, powered or not. SSDs can still fail: each memory cell can be rewritten only a limited number of times before it wears out."""),
   ("BIOS: the test before everything", """BIOS runs a self-test called **POST** (Power-On Self-Test) the instant you press power. It checks that the CPU, RAM, storage and other parts are present and working. Only if everything passes does it hand control to the operating system. Newer computers use a modern version called **UEFI**, with the same job.

A problem found by the self-test stops the computer before the operating system ever starts. Not every boot problem comes from the self-test, though: a damaged operating system or a failing drive can also stop a computer from starting."""),
   ("Reading a spec sheet", """Every term in a listing is one of the parts above in marketing language.

| Listing says | It is the |
| Core i7-1355U, Ryzen 9, i5 9600k | CPU |
| 32GB RAM, 16GB Memory, 16gb ram | RAM |
| 1TB SSD, 1tb hdd + 256gb ssd | Storage (two drives in the last one: an HDD and an SSD) |
| NVIDIA GeForce RTX 5060, gtx 1660 | GPU (a dedicated GPU line is the clue it is built for gaming) |
| HDMI | A port on the motherboard |
| Wi-Fi 6 | The network card |

Amazon and Best Buy organize the specs for you. A casual seller will not, so you need the vocabulary to find them."""),
  ],
  [tbl(["Symptom", "Likely part", "Why"], [
       ["Fans loud and laptop hot during a game", "Cooling system", "It is working overtime to keep the CPU and GPU from overheating"],
       ["An old laptop takes 3 minutes to boot", "Storage (probably an HDD)", "It is one of the most noticeable HDD-versus-SSD differences"],
       ["A completely blank screen at power-on, not even a logo", "BIOS or motherboard (also RAM, GPU, power supply or a loose monitor cable)", "Something failed at the start, before the operating system could load"],
       ["A game looks choppy but the CPU seems fine", "GPU", "The GPU is the likely bottleneck, so check its usage, not just the processor's"],
       ["Closing browser tabs makes everything faster", "RAM", "The counter was full; every open tab was taking up room"]])],
  [tbl(["Step", "What you do", "Where the file is", "What is lost if the power fails"], [
        ["1", "A document sits in your Documents folder", "Storage (pantry)", "Nothing; it is saved"],
        ["2", "You open it", "Copied into RAM (counter)", "Nothing yet; the saved copy is still in storage"],
        ["3", "You type three new paragraphs", "Only in RAM", "All three paragraphs, if you lose power now"],
        ["4", "You press Ctrl+S", "Written back to storage", "Nothing; the new version is saved"]])],
  [("More RAM always makes it faster", "Only if RAM was the bottleneck. If the CPU or storage is slow, a bigger counter does not help.", "Find which part is actually the slow one."),
   ("A better GPU speeds up everything", "Only tasks built for the GPU (games, video rendering, AI) benefit. A spreadsheet leans on the CPU.", "Match the part to the task."),
   ("SSDs cannot fail", "They fail differently: each cell wears out after many rewrites.", "Back up important files on any drive."),
   ("The CPU does all the thinking", "The CPU and GPU are two brains working at once, and AI increasingly leans on the GPU.", "Name which job needs which brain."),
   ("RAM is where my files are stored", "RAM is temporary and is wiped when the power goes off.", "Save to storage with Ctrl+S.")],
  [], QS(M, 28), title="Internal Components", kick="Eight parts, eight jobs: learn what each one does and you can diagnose most computer problems from the symptoms.",
  site="<b>Notes:</b> Internal Components &nbsp;·&nbsp; <b>Walkthrough:</b> 8.1 &nbsp;·&nbsp; <b>Assignment:</b> Geek Squad: Saturday Rush &nbsp;·&nbsp; <b>Interactive:</b> Break It, Fix It &nbsp;·&nbsp; <b>Quiz game:</b> 8.1", noonline=True)

# =============================================================================== 8.2
C82 = L("8.2", "Tell USB-A, USB-B, USB-C and HDMI apart, and compare Bluetooth, NFC and Wi-Fi by range, speed and job.",
  [("port", "a socket on a device where a cable plugs in"), ("USB", "Universal Serial Bus: the all-purpose cable for power and data"), ("HDMI", "High-Definition Multimedia Interface: video and audio to a screen"), ("Bluetooth", "short-range wireless that links nearby devices to each other"),
   ("NFC", "Near Field Communication: wireless that works only within about 4 inches"), ("pairing", "the one-time setup that lets two Bluetooth devices remember each other"), ("token", "a throwaway stand-in number used instead of your real card number")],
  [("What cables do", """Every cable does one of two jobs, usually a mix: it moves **power** (so a device can run or charge) and it moves **data** (files, video, audio, button presses). There are many plug shapes because cables were invented at different times, for different jobs, by different companies.

| | USB | HDMI |
| Job | Power and data: charging, keyboards, file transfer | One job: video and audio from a source to a display |
| Shapes | Three main: USB-A, USB-B, USB-C | Basically one: a flat, six-sided trapezoid |
| Carries power | Yes, a big part of what it does | Not really |
| Carries video | Sometimes: USB-C can; USB-A and B usually do not | Always, up to 8K |
| Found on | Phones, laptops, keyboards, mice, controllers, printers | TVs, consoles, streaming boxes, monitors, projectors |

Simplest memory: USB is the everyday all-purpose cable. HDMI is the cable that connects to a screen."""),
   ("Four shapes, four jobs", """| Cable | Shape | Main job | Where you see it |
| USB-A | Flat rectangle, fits one way | All-purpose data and charging (introduced in 1996) | Computers, wall chargers, flash drives |
| USB-B | Chunky, almost square, like a tiny house | Connecting big stationary devices | Printers, scanners, audio gear |
| USB-C | Small oval, reversible | Modern do-everything port | Phones, laptops, tablets, controllers |
| HDMI | Flat trapezoid | Video and audio to a screen | TVs, monitors, consoles, projectors |

USB-C has a catch: the shape is the same on every device, but not every USB-C port does every trick. One port may charge and carry video while a cheaper one only trickle-charges."""),
   ("Which port does that device use?", """| Device | Port |
| iPhone 15 and later (2023+) | USB-C |
| Older iPhones (2012 to 2023) | Lightning (Apple's own port) |
| Most modern Android phones | USB-C |
| PS5 and Xbox Series X/S controllers | USB-C |
| PS4 and Xbox One controllers | Micro-USB |
| Any console, laptop or streaming box to a TV | HDMI |
| Most printers and scanners | USB-B (or USB-C on newer models) |"""),
   ("Bluetooth", """In 1996 and 1997 Intel, Ericsson and Nokia could not agree on one wireless standard. An Intel engineer, Jim Kardach, who was reading about Vikings, suggested a temporary code name, **Bluetooth**, after King Harald "Bluetooth" Gormsson, a 10th-century king who united Danish tribes. The placeholder stuck. The logo is a bind-rune of Harald's initials: the runes Hagall (H) and Bjarkan (B) merged. The horned Viking helmet is a myth.

| Bluetooth can | Bluetooth cannot |
| Connect over short-to-medium range: about 30 feet (newer versions much more) | Connect to the internet by itself |
| Stream audio to earbuds, headphones and car speakers | Stream HD video: not enough bandwidth |
| Stay paired: devices remember each other | Pass well through walls and bodies |
| Connect keyboards, mice, controllers and trackers | Connect more than about 7 to 8 active devices |
| Run for hours on a small battery | Transfer large files quickly: Wi-Fi is often 100 times faster |"""),
   ("Bluetooth is not Wi-Fi", """| | Bluetooth | Wi-Fi |
| Main purpose | Connect two nearby devices to each other | Connect devices to the internet |
| Range | About 30 feet | About 150 feet indoors, more outdoors |
| Speed | Slow: about 2 to 3 Mbps | Fast: 100+ Mbps is common |
| Power use | Very low | High: drains your battery |
| Needs a router? | No: devices talk directly | Yes |
| Good for | Earbuds, mice, trackers, car audio | Streaming, browsing, video calls |"""),
   ("NFC and tap to pay", """**NFC** only works when devices are extremely close, usually within about 4 inches (10 cm). It is the technology behind tap to pay. It was developed in 2002 by Sony and Philips on older RFID technology, and Apple Pay in 2014 made it everyday.

What happens in the half-second tap: your phone checks it is really you (Face ID, Touch ID or passcode); your real card number is never sent, because Apple Pay swaps in a one-time **token**; and the short range is part of the security, since nobody can read the token from across a room.

| NFC can | NFC cannot |
| Connect instantly with no pairing or password | Work at any real distance |
| Run without a battery (passive tags are powered by the tap) | Transfer large files (about 0.4 Mbps) |
| Handle payments, read smart tags, work as ID and access cards | Stay connected, or stream audio or video |

| Feature | Bluetooth | NFC |
| Range | Up to about 30 feet | Under 4 inches |
| Speed | About 2 to 3 Mbps | About 0.4 Mbps |
| Setup | Pair once | Instant: just tap |"""),
  ],
  [tbl(["Need", "Best choice", "Why"], [
       ["Charge a modern phone and move files", "USB-C", "Power and data in one reversible port"],
       ["Connect a laptop to a TV", "HDMI", "Video and audio to a screen"],
       ["Connect an older printer", "USB-B", "The chunky plug for stationary devices"],
       ["Wireless earbuds", "Bluetooth", "Low power, audio, a few feet"],
       ["Pay at a checkout with a phone", "NFC", "Instant, very short range, token instead of card number"],
       ["Watch a video on a phone", "Wi-Fi", "Needs the internet and lots of speed"]])],
  [tbl(["Step", "What happens in a tap to pay", "Security idea"], [
        ["1", "You hold the phone near the terminal", "The very short range limits who can read it"],
        ["2", "The phone confirms it is you", "Face ID, Touch ID or passcode first"],
        ["3", "A one-time token is sent, not your card number", "Even the store never sees your real number"],
        ["4", "The terminal approves the payment", "A stolen token is useless on its own"]])],
  [("Forcing a plug in upside down", "The pins bend easily.", "If it will not fit, flip it. Do not push harder."),
   ("Assuming all USB-C is equal", "One port may charge and carry video; a cheaper one may only trickle-charge.", "Check what the port supports."),
   ("Trying to charge with HDMI", "HDMI carries video, not meaningful power.", "Use USB or a charger."),
   ("Mixing up USB-B and USB-C", "Both are \"not USB-A\" but are completely different shapes.", "B is big and chunky for printers; C is small and oval for modern devices."),
   ("Thinking Bluetooth is just Wi-Fi", "Bluetooth links two devices; Wi-Fi reaches the internet.", "Ask: is this device-to-device or device-to-internet?")],
  [], QS(M, 29), title="Peripheral Devices: Ports, Bluetooth and NFC", kick="How devices actually connect: by cable, and over the air.",
  site="<b>Notes:</b> Ports, Bluetooth and NFC &nbsp;·&nbsp; <b>Walkthrough:</b> 8.2 &nbsp;·&nbsp; <b>Assignment:</b> The Genius Bar Cable Drawer &nbsp;·&nbsp; <b>Interactive:</b> Cable Drawer and Signal Meter &nbsp;·&nbsp; <b>Quiz game:</b> 8.2", noonline=True)

# =============================================================================== 8.3
C83 = L("8.3", "Tell hardware from software with four quick tests, and explain why neither one works alone.",
  [("hardware", "the physical parts of a computer system; if you can drop it on your foot, it is hardware"), ("software", "instructions (code) that tell the hardware what to do; you can only see what it does"), ("firmware", "software stored on a chip inside a device, like the BIOS"), ("operating system", "the main software that manages the hardware and runs your apps"), ("the cloud", "software running on someone else's hardware in a data center")],
  [("A guitar alone makes no music", """Put a guitar in an empty room: nothing happens. Put sheet music in an empty room with no instrument: nothing happens. Neither alone is a song.

That is hardware and software. **Hardware** is the physical stuff, the instruments. **Software** is the instructions, the sheet music. A computer needs both, together, every time you use it.

| | Examples |
| Hardware | CPU, RAM stick, hard drive, monitor, keyboard, mouse, motherboard, GPU, USB cable, speakers, the chip inside your phone |
| Software | Chrome, Windows 11, iOS, Spotify, Minecraft, a Python script you wrote, the firmware in your microwave, Google Docs |"""),
   ("Side by side", """| Feature | Hardware | Software |
| Physical form | Yes: you can touch it | No: it is data and code |
| How you fix it | Repair or replace the part | Update, reinstall or rewrite |
| How it wears out | Breaks down physically over time | Does not wear out, but gets outdated |
| How you upgrade it | Buy and install new parts | Download an update or a new version |
| Can it work alone? | No: it needs software to do anything | No: it needs hardware to run on |
| Cost to copy | Expensive: each one must be manufactured | Nearly free: copy the file |

| Analogy | Hardware | Software |
| A car | Engine, wheels, body, seats | The driver's decisions |
| A band | Guitars, drums, microphones, amps | The sheet music and the songs |
| A pizza kitchen | Oven, pans, knives, mixer | The recipe |
| A smartphone | Screen, battery, camera lens, speaker | iOS or Android and every app |"""),
   ("The four-question test", """Run the questions in order and stop at the first clear answer.

| Test | The question | Answer |
| 1. Touch | Can I physically pick it up, point at it or unplug it? | Yes: hardware. No: probably software |
| 2. Power-off | If I unplug the computer, can I still point to this thing as a physical object? | Yes: hardware. No, it is only code or data: software |
| 3. Fix-it | Would I fix it with a screwdriver or a download? | Screwdriver or a replacement part: hardware. Download, update or reinstall: software |
| 4. Copy | Can I make an identical copy just by clicking copy or downloading again? | Yes: software. No, I would have to manufacture another: hardware |"""),
   ("Tricky ones", """| Item | Answer | Why |
| A USB flash drive | Hardware | It holds software (files), but the drive is a physical object |
| The files on that drive | Software and data | They are patterns of 1s and 0s |
| An operating system | Software | It came pre-installed so it feels built in, but it is code |
| Firmware (such as the BIOS) | Software | It lives on a chip, but it is instructions stored on hardware |
| A website like YouTube | Software | It runs on servers (hardware) somewhere, but what you use is code |
| The cloud | Both | Software running on someone else's hardware in a data center |"""),
   ("What each one cannot do", """| Hardware limits | Software limits |
| Cannot be changed once built | Can only do what the hardware can run |
| Has a maximum capacity: RAM size, storage size, processor speed | Has bugs, crashes and security holes |
| Wears out: moving parts fail, batteries die, chips overheat | Becomes outdated as new versions release |
| Costs money and shipping time to upgrade | Needs a compatible operating system |
| Useless without software | Useless without hardware |

!key: If you can touch it, it is hardware. If you can only see what it does, it is software. When in doubt ask: would I fix this with a screwdriver or with a download?"""),
  ],
  [tbl(["Item", "Touch", "Fix-it", "Copy", "Verdict"], [
       ["A keyboard", "Yes", "Screwdriver or replace", "Cannot copy", "Hardware"],
       ["Microsoft Word", "No", "Update or reinstall", "Can copy", "Software"],
       ["A graphics card", "Yes", "Replace", "Must buy another", "Hardware"],
       ["A Python file", "No", "Edit it", "Copy infinitely", "Software"],
       ["The BIOS", "Not the instructions", "Update it", "Can copy the file", "Software, stored on a chip"],
       ["A flash drive", "Yes", "Replace", "Cannot copy", "Hardware (its files are software)"]])],
  [tbl(["Step", "What happens", "Hardware doing it", "Software doing it"], [
        ["1", "You press the power button", "The button and power supply", "The BIOS starts the self-test"],
        ["2", "The screen shows a login", "The monitor and GPU", "The operating system"],
        ["3", "You open a browser", "CPU, RAM, storage", "Chrome"],
        ["4", "You watch a video", "Screen, speakers, network card", "The video website and player"]])],
  [("Saying firmware is hardware because it is on a chip", "It is instructions, so it is software stored on hardware.", "Ask what it is made of: code or materials."),
   ("Saying a flash drive is software because it stores files", "The drive is a physical object you can hold.", "The drive is hardware; the files on it are software."),
   ("Saying an operating system is built in so it is hardware", "It feels built in but it is code.", "Run the copy test: you can copy it."),
   ("Saying a website is hardware", "It runs on servers, but you interact with code.", "The servers are hardware; the site is software."),
   ("Thinking software wears out like hardware", "Software does not wear out, but it becomes outdated.", "Update it; hardware gets repaired or replaced.")],
  [], QS(M, 30), title="Software vs. Hardware", kick="Two completely different things, permanently stuck together: physical parts that cannot think, and instructions that cannot touch anything.",
  site="<b>Notes:</b> Hardware vs. Software &nbsp;·&nbsp; <b>Walkthrough:</b> 8.3 &nbsp;·&nbsp; <b>Assignment:</b> Support Desk Showdown &nbsp;·&nbsp; <b>Interactive:</b> Hardware or Software? &nbsp;·&nbsp; <b>Quiz game:</b> 8.3", noonline=True)

# =============================================================================== 8.4
C84 = L("8.4", "Read a file path, explain what the computer does when you create, open, save and delete a file, and name and organize files well.",
  [("root", "the single starting point of the folder tree"), ("folder (directory)", "a labeled container for files and other folders"), ("file path", "the full directions from the root to one exact file"), ("extension", "the part of a file name after the dot; it tells the OS which app opens the file"), ("base name", "the descriptive part of a file name that you choose"),
   ("recoverable", "data still on the drive that forensic software can find after a delete")],
  [("Everything starts at the root", """Picture your storage as an upside-down tree. The trunk at the top is one starting point, the **root**. Every folder branches from it and every file hangs off a folder. **Folders** (also called **directories**) are labeled buckets. A **file path** is the full directions from the root to one file, like a street address.

| Operating system | What root looks like | Example path |
| Windows | Each drive has its own root: a letter and a backslash, like `C:\\` or `D:\\`. C:\\ is usually where Windows lives | `C:\\Users\\Randy\\Documents\\report.docx` |
| macOS and Linux | One root for everything, a single forward slash `/` | `/Users/randy/Documents/report.docx` (Linux: `/home/randy/...`) |

The path is the address: start at the C: drive, go into Users, then Randy, then Documents, and there is the file."""),
   ("The four things computers do with files", """| Action | What happens behind the scenes | How you do it |
| CREATE | The OS reserves a spot on the drive, writes the data and adds an entry to the file system index, like a library catalog | Save a new doc, take a photo, download something |
| USE (open) | The OS looks up the file in the index, finds where it is on disk and loads its contents into RAM | Double-click an icon, open a project |
| STORE (save) | Changes held in RAM are written back to the disk. Until you save, edits live only in temporary memory | Ctrl+S or Cmd+S |
| DELETE | Most systems only remove the index entry and mark the space available. The data often stays until something new overwrites it | Drag to the Trash, then empty it |

Save feels instant because it works like the pantry and the counter from 8.1: opening copies the file from storage onto the RAM counter, editing changes only the counter, and saving copies it back. An HDD is slower because a moving arm has to swing a read/write head across a spinning disk; an SSD has no moving parts."""),
   ("The deletion mystery: ghost files", """When you delete a file the drive does not erase the data. It marks that space available for reuse. The old file is physically still there, recoverable with the right software, until something new overwrites it. You cannot choose which new file overwrites it, so there is no way to be sure.

Forensic computing has tools that find these ghost files. A person's digital trail is almost always longer than they think, and this exact mistake is how some real investigations succeed."""),
   ("The anatomy of a file name", """A name such as `project_proposal_v2.docx` has two parts split by a dot.

| Part | What it is |
| Base name (`project_proposal_v2`) | The descriptive part you choose; it says what the file contains |
| Extension (`.docx`) | Tells the operating system the type of file, so it knows which app should open it |

| Do | Do not |
| Be descriptive but short | Use spaces, or the symbols / \\ : * ? " < > | (the OS reserves them) |
| Use underscores or hyphens instead of spaces | Use vague names like doc1.docx or final_FINAL_v3.docx |
| Write dates as YYYY-MM-DD so files sort correctly | Change the extension by hand: renaming .docx to .pdf does not convert it |
| Use version numbers: _v1, _v2, _final | Make names too long: most systems cap a name at 255 characters, and Windows paths at about 260 |
| Stay consistent and group files into folders | Dump everything on the desktop |"""),
   ("Extensions you will see", """When you double-click a file the OS reads its extension to decide which program opens it. That is why Windows sometimes asks "what app do you want to use?": the extension was missing or unfamiliar.

| Kind | Examples |
| Documents | `.txt` plain text, `.docx` Word, `.pdf` locked layout that looks identical everywhere, `.xlsx` Excel |
| Images | `.jpg`, `.png`, `.gif` |
| Audio and video | `.mp3`, `.mp4` |
| Web and code | `.html`, `.css`, `.js`, `.py` |"""),
   ("Folders like a filing cabinet", """Group files by subject (School\\CS_Principles\\Unit4\\) or by type (Photos, Videos, Documents), whichever helps you find things later. A good name, a good folder and a consistent style are what make a file findable a year from now."""),
  ],
  [tbl(["File path", "Root", "Folders", "File"], [
       [r"C:\Users\Randy\Documents\essay_draft.docx", "C:\\", "Users, Randy, Documents", "essay_draft.docx"],
       [r"D:\Photos\Trip\beach_01.jpg", "D:\\", "Photos, Trip", "beach_01.jpg"],
       ["/Users/randy/Music/song.mp3", "/", "Users, randy, Music", "song.mp3"],
       ["/home/randy/code/app.py", "/", "home, randy, code", "app.py"]])],
  [tbl(["Step", "What you do", "What the computer does", "Where the data is"], [
        ["1", "Create a new doc and save it", "Reserves space, writes data, adds an index entry", "Storage"],
        ["2", "Open it", "Looks it up in the index and loads it into RAM", "Storage and RAM"],
        ["3", "Edit it", "Changes only the RAM copy", "RAM (edits not yet saved)"],
        ["4", "Press Save", "Writes the RAM copy back over the old one", "Storage updated"],
        ["5", "Delete and empty the Trash", "Removes the index entry; the space is marked available", "Data may remain until overwritten"]])],
  [("Renaming .docx to .pdf to convert it", "Renaming does not convert the file; it just confuses the OS.", "Use Save As or Export."),
   ("Thinking delete erases the data", "The data stays until something overwrites it.", "Remember it can be recovered."),
   ("Spaces and special symbols in names", "The OS reserves / \\ : * ? \" < > |.", "Use underscores or hyphens."),
   ("Vague names like doc1.docx", "You cannot find the file later.", "Name it so it answers what is this at a glance."),
   ("Everything on the desktop", "Files become impossible to find.", "Build folders.")],
  [], QS(M, 31), title="File and Folder Management", kick="Every file has an exact address: how it is created, found, saved and, not really, deleted.",
  site="<b>Notes:</b> File and Folder Management &nbsp;·&nbsp; <b>Walkthrough:</b> 8.4 &nbsp;·&nbsp; <b>Assignment:</b> Rescue the Missing Files &nbsp;·&nbsp; <b>Interactive:</b> File Explorer Rescue &nbsp;·&nbsp; <b>Quiz game:</b> 8.4", noonline=True)

# =============================================================================== 8.5
C85 = L("8.5", "Explain how Tim Berners-Lee built the Web and gave it away, and tell the surface web, deep web and dark web apart.",
  [("World Wide Web", "pages and sites linked together and delivered over the Internet"), ("HTML", "the language that gives a web page its structure"), ("HTTP", "the protocol that moves a page from a server to your browser"), ("URL", "the address that names one specific page"),
   ("surface web", "the part of the web search engines can crawl and index"), ("deep web", "everything a standard search engine does not index, such as your email and bank account"), ("dark web", "a small, intentionally hidden part of the deep web that needs special software like Tor"),
   ("crawler", "an automated program that discovers and indexes pages by following links"), ("Tor", "The Onion Router: it passes your traffic through at least three volunteer relays")],
  [("Before the Web: the mess", """In the 1980s at CERN, one of the world's biggest physics labs, the internet already existed, but it did not work the way you would expect. It was like a library where every book is in a different language and locked in a different room.

| Problem | What it meant |
| Data silos | Information was trapped on different computers that could not talk to each other |
| Physical barrier | To see a colleague's work you had to learn their computer's commands or walk to their desk |
| No connections | There was no way to click from one paper to a related one |

Tim Berners-Lee was a scientist at CERN, and he was only trying to solve his own team's information problem. He wanted two things: a system to browse research and notes across different computers as if they were one giant document, and one that worked on any computer, whatever its brand."""),
   ("The three pillars he built", """Working on a NeXT computer, he created the three technologies that let you read a web page today.

| Pillar | Picture | Job |
| HTML | The skeleton | The language that builds the structure of a page |
| HTTP | The delivery truck | The protocol that moves data from a server to your browser |
| URLs | The address | The unique name that says exactly where one page is |"""),
   ("The world-changing decision", """In 1993 he and CERN released the source code for the World Wide Web into the public domain, for free. He could have patented it and charged money. Instead anyone could build a website without asking permission or paying a cent. That one decision is why the Web exploded from a lab tool into something billions of people use. If it had been patented, every site might have owed a license fee, small creators could not have afforded to build anything, and growth would have been slow and controlled by whoever held the patent."""),
   ("The three parts of the internet", """Everything you can Google is a small sliver of what is out there.

| Part | The idea | What it is |
| Surface web | Public | Content a search engine can crawl and index. The creator does not care who sees it |
| Deep web | Private | Content that is not indexed and is shared only with specific people when needed |
| Dark web | Secret | Content that is actively hidden, reachable only with special software |

A 2003 study (Lyman and Varian, UC Berkeley) estimated the surface web at about 167 terabytes and the deep web at about 92,000 terabytes: roughly 550 times bigger. Those numbers are old and the Web is far bigger now, but the pattern holds: the part you can search is a small fraction of the whole. Most estimates say the surface web is under 10% of the content, and the deep web is over 90%."""),
   ("The surface web and crawlers", """Search engines such as Google and Bing use automated programs called crawlers or spiders. A crawler starts with known URLs, follows links, builds a search index, and repeats forever, finding new pages through links on pages it already knows. Google's index was estimated at roughly 14.8 billion pages in 2015, and it is far larger now.

A website can use a file called **robots.txt** to ask crawlers to stay away from certain pages. Well-behaved search engines follow it, but it is a request, not a lock.

The surface web includes news sites, online stores, public social media, public blogs and forums, and company and government sites. Nuance: the **login page** for your email or bank is on the surface web, but the content inside your account after you log in is not."""),
   ("The deep web: access, not secrecy", """The deep web is by far the largest part, and almost none of it is scary. Content is not indexed for ordinary reasons.

| Reason | Example |
| Access control | Behind a password or paywall: your email, a Netflix account |
| Dynamic content | Pages built from a database in response to a query: flight search results |
| Unlinked content | No indexed page links to it, so a crawler has no path |
| Technical barriers | A robots.txt file asks crawlers to stay out |

You use it every day: personal email and private messages, banking portals, medical records in patient portals, private company intranets and cloud storage. It also holds scholarly databases such as JSTOR and PubMed search results, government archives like census data and patent libraries, and legal and financial databases."""),
   ("The dark web", """The dark web is a small, intentionally hidden subset of the deep web, not a separate internet. It is designed for maximum anonymity, cannot be reached with an ordinary browser, and is a tiny fraction of the deep web.

The most common tool is **Tor**, "The Onion Router." It routes your traffic through at least three volunteer-run relays. Each relay is encrypted and knows only the relay right before it and right after it, never the whole path from you to the destination, which is what makes the original user hard to trace. Tor sites use the special domain `.onion`.

| Legitimate uses | Illicit uses |
| Journalists talking to sources in dangerous places | Underground marketplaces for illegal goods |
| Activists in oppressive countries (used during the Arab Spring) | Forums for stolen data and malware |
| Whistleblowers (WikiLeaks has a presence) | Ransomware-as-a-service hubs |
| People who want protection from surveillance | |

The technology is neutral. The person using it decides whether it is legal."""),
  ],
  [tbl(["Page or content", "Part", "Why"], [
       ["A public BBC News article", "Surface", "A search engine indexes it"],
       ["The login page of your bank", "Surface", "It is public and crawlable"],
       ["Your account balance after you log in", "Deep", "It is behind a login and not indexed"],
       ["Flight search results", "Deep", "Built from a database when you search"],
       ["A .onion marketplace", "Dark", "Hidden on purpose and reachable only with Tor"],
       ["A page no other site links to", "Deep", "A crawler has no path to find it"]])],
  [tbl(["Step", "What a Tor user's message does", "What each stop knows"], [
        ["1", "You send a request through the Tor browser", "You know the destination"],
        ["2", "Relay 1 receives it", "It knows you, and relay 2, but not the destination"],
        ["3", "Relay 2 receives it", "It knows relays 1 and 3, not you and not the destination"],
        ["4", "Relay 3 sends it to the .onion site", "It knows relay 2 and the site, not you"]])],
  [("Thinking the deep web is the dark web", "Most of the deep web is ordinary: your email and bank.", "Deep means not indexed; dark means hidden on purpose."),
   ("Thinking the dark web is a separate internet", "It is a small corner of the deep web.", "It needs special software like Tor."),
   ("Believing the old 2003 sizes are current", "The Web is far bigger today.", "Use them for the pattern, not the exact numbers."),
   ("Thinking the dark web is only for crime", "Journalists, activists and whistleblowers use it too.", "The tool is neutral; the use decides."),
   ("Thinking robots.txt locks a page", "It is a request that well-behaved crawlers follow.", "Use real access control for private pages.")],
  [], QS(M, 32), title="The Birth of the Internet", kick="How one scientist gave the Web away, and the three parts of the internet.",
  site="<b>Notes:</b> Tim Berners-Lee, The 3 Parts of the Internet, The Surface, Deep and Dark Web &nbsp;·&nbsp; <b>Walkthrough:</b> 8.5 &nbsp;·&nbsp; <b>Assignment:</b> What Can the Crawler See? &nbsp;·&nbsp; <b>Interactive:</b> Send the Crawler &nbsp;·&nbsp; <b>Quiz game:</b> 8.5", noonline=True)

# =============================================================================== 8.6
C86 = L("8.6", "Review the unit, and plan how to use an AI mentor so that your own questions and thinking are what get graded.",
  [("AI mentor", "an AI chat you ask questions about a career or a topic"), ("critical thinking", "checking whether an answer makes sense instead of just accepting it"), ("prompt", "the question or instruction you give an AI")],
  [("What this lesson is", """There are no new machines or terms in 8.6. It is the unit review, plus a guided chat with an AI career mentor. Your teacher grades **your own questions and thinking**, not the AI's answers. That matters most for a question about your own future, where a copied answer is worth nothing."""),
   ("Asking good questions", """| A weak question | A stronger question |
| "What should I do with my life?" | "I like building things and solving puzzles. Which computing jobs fit that, and what do they do all day?" |
| "Will AI take my job?" | "In the job I want, which tasks could AI do, which would still need a person, and how could I get good at those?" |
| "Tell me about computers" | "I know the eight parts of a computer. Which part matters most for a video editor and why?" |

Say what you already know, ask one thing at a time, and follow up on anything you did not understand."""),
   ("Checking what you are told", """An AI can be wrong or out of date, especially about the future. Treat its answers as clues to check, not facts. Notice when a claim is a prediction, and ask what evidence supports it. Predictions about computing change fast, so plan around skills that last: understanding how the parts of a computer, software, files and networks fit together, which is what this unit teaches."""),
   ("Unit 8 at a glance", """| Lesson | The big idea |
| 8.1 Internal components | Eight parts, eight jobs; symptoms point to components |
| 8.2 Peripheral devices | USB and HDMI cables; Bluetooth, NFC and Wi-Fi each have a job |
| 8.3 Software vs. hardware | Touch, power-off, fix-it and copy tests; neither works alone |
| 8.4 File and folder management | Root, path, extension; delete does not erase |
| 8.5 The birth of the internet | HTML, HTTP and URLs given away free; surface, deep and dark web |"""),
  ],
  [tbl(["Question you might ask", "What it shows you understand"], [
       ["Which computer part would help a video editor most, and why?", "Different parts do different jobs (CPU, GPU, RAM, storage)"],
       ["How does tap to pay keep my card number safe?", "NFC range and one-time tokens"],
       ["Is this thing hardware or software?", "The four-question test"],
       ["Could a deleted file be found later?", "Delete marks space available; data can remain"],
       ["Is the dark web all criminal?", "The technology is neutral; use decides"]])],
  [tbl(["Step", "What you do in the chat", "Why"], [
        ["1", "Say your interests and what you already know", "The mentor can answer at your level"],
        ["2", "Ask one specific question", "You get a specific answer"],
        ["3", "Ask why or what evidence", "You test the answer instead of accepting it"],
        ["4", "Write down what you learned in your own words", "Your thinking is what is graded"]])],
  [("Pasting the AI's answer as your own", "Your teacher grades your questions and thinking, not the AI's answer.", "Write in your own words."),
   ("Asking a huge vague question", "You get a vague answer.", "Ask one specific question at a time."),
   ("Believing predictions as facts", "Nobody can predict computing's future exactly.", "Ask what evidence supports it."),
   ("Never following up", "You miss the best part of a conversation.", "Ask why, how and what if.")],
  [], [], title="Future of Computing", kick="A guided chat with an AI mentor: you are graded on your own questions and thinking.",
  site="<b>Notes:</b> Future of Computing &nbsp;·&nbsp; <b>Assignment:</b> Career Day with an AI Mentor &nbsp;·&nbsp; <b>Interactive:</b> Fact-Check the AI", noonline=True)

CHECK = {
 "8.1": ["Name the eight parts of a computer and each part's job", "Explain CPU versus GPU", "Explain RAM versus storage, and what is lost when the power fails", "Compare HDD and SSD", "Say what BIOS and POST do", "Match a symptom to the part that causes it", "Read a spec sheet"],
 "8.2": ["Tell USB-A, USB-B, USB-C and HDMI apart", "Say which port common devices use", "Compare Bluetooth and Wi-Fi", "Explain how tap to pay works and why it is secure", "Compare Bluetooth and NFC by range and speed"],
 "8.3": ["Define hardware and software", "Use the four-question test", "Sort the tricky items: flash drive, files, OS, firmware, website, the cloud", "Say what each one cannot do"],
 "8.4": ["Read a Windows and a macOS file path", "Explain create, open, save and delete", "Explain why a deleted file may be recoverable", "Name a file well", "Say what an extension does"],
 "8.5": ["Tell the story of how the Web was built and given away", "Name HTML, HTTP and URLs and their jobs", "Tell surface, deep and dark web apart", "Explain how crawlers and robots.txt work", "Explain how Tor hides a user and why the tool is neutral"],
 "8.6": ["Ask a specific, well-framed question", "Check an AI answer instead of accepting it", "Write what I learned in my own words"],
}
CHS = [C81, C82, C83, C84, C85, C86]
for _c in CHS: _c["more"] = make_more(_c["id"], CHECK[_c["id"]], has_lab=(_c["id"] != "8.6")); _c["noonline"] = True; _c["trace_intro"] = TRACE_INTRO
if os.environ.get("ISTC_ONLY"): CHS = [c for c in CHS if c["id"] in os.environ["ISTC_ONLY"].split(",")]
UNIT = Unit(8, "Computing Basics", "What is inside a computer, how devices connect, hardware and software, files and folders, and how the Internet and the Web came to be.",
    "Unit 8: Computing Basics", "#0369A1", "#075985", "#7DD3FC", "#E0F2FE", "network",
    ["Name the eight main parts of a computer and match symptoms to parts", "Tell ports apart and compare Bluetooth, NFC and Wi-Fi", "Tell hardware from software", "Read file paths and manage files well", "Explain how the Web was built and the three parts of the internet", "Use an AI mentor with your own questions and thinking"],
    CHS, glossary=[], brand=brand("Best Buy, Apple, Microsoft, Dropbox, Google, Amazon and Netflix"), seed=41)
