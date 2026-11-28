"""IST Unit 9 (Operating Systems and Software) study guide: lessons 9.1 - 9.4. Content follows the corrected notes in ist/unit-4."""
import os
from ist_lib import *
from units.ist_conc import make_more, brand, TRACE_INTRO
from units.ist_q_conc import QS
M = "bank9"
C91 = L("9.1", "Say what an operating system is, name its six jobs, and follow what happens in the half-second after you open an app.",
  [("operating system (OS)", "software that manages the hardware and gives every other program a safe, fair way to use it"), ("kernel", "the core of the OS: the part that talks directly to the hardware"), ("process", "a program that is currently running"), ("multitasking", "switching between processes so fast that many seem to run at once"),
   ("driver", "a small program that lets the OS control one specific piece of hardware"), ("GUI", "graphical user interface: windows, icons and a mouse or touch"), ("CLI", "command-line interface: typed commands"), ("virtual memory", "moving the least-used data from full RAM to storage")],
  [("The middle manager nobody sees", """Imagine a company where every employee (your apps) wants a desk, a phone line, some cash and a key. None of them may just grab it. Everything goes through one manager who decides who gets what, and when. That manager is the **operating system**.

An **operating system (OS)** is the software that manages a computer's hardware and gives every other program a safe, fair way to use it. Apps never talk to the hardware directly. They ask the OS.

| Layer | Examples |
| Apps | Chrome, Spotify, Minecraft, Google Docs |
| Operating system | Windows, macOS, Linux, Android, iOS |
| Hardware | CPU, RAM, storage, screen, keyboard |

!key: Apps ask, the OS decides. That one rule is the whole unit."""),
   ("The six jobs of every OS", """| Job | What the OS does | Example |
| 1. Processes and CPU | A **process** is a running program. A CPU core runs one thing at a time, so the OS switches between processes thousands of times a second: **multitasking** | Music playing while you type a paper while a download runs |
| 2. Memory (RAM) | Gives each program its own slice of RAM and stops programs reading or overwriting each other. When RAM fills up it moves the least-used data to storage: **virtual memory** | A computer with too many tabs gets slow |
| 3. Files | Keeps the index of every file and folder, remembers where each lives on the drive and controls who may open, edit or delete it | You met this in Unit 8 |
| 4. Devices | Every keyboard, mouse, printer and screen speaks its own language. Small programs called **drivers** translate | An app says "print this" without knowing the printer brand |
| 5. User interface | A **GUI** uses windows, icons and a mouse or touch. A **CLI** uses typed commands | Most people use the GUI; most IT professionals also use the CLI |
| 6. Security and permissions | User accounts, passwords, admin versus standard users and permission prompts all come from the OS | "This app wants your camera" |"""),
   ("What happens when you open an app", """Between double-clicking Spotify and hearing music:

1. **Click.** The mouse driver reports the click. The OS works out which icon it was and which program it belongs to.
2. **Load (files and memory).** The OS finds Spotify's files in storage, copies them into a free chunk of RAM and hands the chunk to a new process.
3. **Schedule (processes).** The OS adds Spotify to the CPU's schedule, giving it tiny time slices between everything else.
4. **Permission (security).** When Spotify asks for the internet or your speakers, the OS checks its permissions first. If denied, the request simply fails.
5. **Draw (interface and devices).** The OS draws the window and sends sound through the audio driver to the speakers. The whole thing takes well under a second."""),
   ("Vocabulary", """| Term | Plain English |
| Operating system | Software that manages hardware and runs every other program |
| Kernel | The core of the OS: the part that talks directly to hardware |
| Process | A program that is currently running |
| Multitasking | Rapidly switching between processes so many seem to run at once |
| Driver | A translator that lets the OS control one specific piece of hardware |
| GUI / CLI | Graphical interface (click) versus command-line interface (type) |

The OS is why a program you have never seen can run on hardware its author never touched."""),
  ],
  [tbl(["Situation", "OS job", "Why"], [
       ["Music, a download and a paper at the same time", "Processes (multitasking)", "The OS switches between them thousands of times a second"],
       ["Too many tabs and the computer slows down", "Memory (virtual memory)", "RAM is full, so data moves to slower storage"],
       ["Print from any printer brand", "Devices (drivers)", "A driver translates for that printer"],
       ["A pop-up asks for your camera", "Security and permissions", "The OS is the gatekeeper"],
       ["Typing `ls` instead of clicking a folder", "User interface (CLI)", "Typed commands instead of windows and icons"],
       ["Where is report.docx stored?", "Files", "The OS keeps the index of where everything lives"]])],
  [tbl(["Step", "What the OS does", "Job"], [
        ["1", "Reads the mouse click and finds the icon", "Devices and interface"],
        ["2", "Copies Spotify from storage into a free chunk of RAM", "Files and memory"],
        ["3", "Gives the new process time slices on the CPU", "Processes"],
        ["4", "Checks whether Spotify may use the internet and speakers", "Security"],
        ["5", "Draws the window and sends sound to the speakers", "Interface and devices"]])],
  [("Thinking apps talk to the hardware directly", "They ask the OS, which decides.", "Remember: apps ask, the OS decides."),
   ("Thinking multitasking means the CPU runs everything at once", "A core runs one thing at a time; the OS switches very fast.", "Think time slices."),
   ("Mixing up the kernel and the whole OS", "The kernel is the core part that talks to hardware.", "The OS is the kernel plus the rest."),
   ("Confusing a driver with an app", "A driver translates for one piece of hardware.", "Ask: is it controlling hardware?"),
   ("Thinking permission prompts come from the app", "They come from the OS.", "The OS is the gatekeeper.")],
  [], QS(M, 33), title="What Does an Operating System Do?", kick="One manager, six jobs: apps ask and the OS decides.",
  site="<b>Notes:</b> What Does an Operating System Actually Do? &nbsp;·&nbsp; <b>Walkthrough:</b> 9.1 &nbsp;·&nbsp; <b>Assignment:</b> Launch Week: The OS Is the Referee &nbsp;·&nbsp; <b>Interactive:</b> Be the Referee: Inside an Operating System &nbsp;·&nbsp; <b>Quiz game:</b> 9.1", noonline=True)

C92 = L("9.2", "Compare Windows, macOS and Linux by maker, strengths and tradeoffs, and recommend the best fit for a client.",
  [("Windows", "Microsoft's OS (first released 1985); runs on almost any brand of PC"), ("macOS", "Apple's OS; runs only on Apple's own computers"), ("Linux", "a free, open-source kernel built by a worldwide community"), ("open source", "the source code is public: anyone can read, change and share it"),
   ("distribution (distro)", "the Linux kernel bundled with a desktop, apps and an installer"), ("ChromeOS", "a lightweight, browser-first OS built on Linux")],
  [("Three philosophies", """In the 1980s three bets were placed on the question "who is this OS for?" Microsoft: let our OS run on every company's hardware. Apple: make the hardware and software together so they fit perfectly. And in 1991 a Finnish student, Linus Torvalds: I will write one and give the code away.

| | Windows | macOS | Linux |
| Made by | Microsoft (first released 1985); current version Windows 11 | Apple | A worldwide community |
| Superpower | Runs on almost any brand of PC; the biggest library of software and games; most business software is built for it first | Apple controls hardware and software so they work smoothly; popular for video, music and design; built on Unix | Free, customizable and rock-solid; runs most of the web's servers and all of the world's top 500 supercomputers; Android is built on the Linux kernel |
| Tradeoff | The most common target for viruses; the most driver headaches | You must buy Apple hardware; less choice and less gaming | Fewer mainstream apps and games; expects you to troubleshoot |"""),
   ("Side by side", """| | Windows | macOS | Linux |
| Cost | Usually included in the price of the PC | Included with the Apple computer | Free |
| Source code | Closed (secret) | Mostly closed | Open (public) |
| Runs on | Almost any brand | Apple hardware only | Almost anything |
| Software library | Largest: best for games and business | Large: strong in creative apps | Smaller for consumers; huge for servers and developers |
| Typical users | Businesses, schools, gamers | Creatives, students, developers | Servers, developers, hobbyists |

**What is a distro?** Linux itself is just the kernel. A distribution bundles it with a desktop, apps and an installer. Popular ones: Ubuntu (beginner-friendly), Linux Mint (looks like Windows), Fedora and Debian. Same core, different flavors."""),
   ("You are the IT consultant", """| Client | Best fit | Why |
| A hospital billing department that uses one program that only exists for Windows | Windows | Software compatibility drives the choice: the app decides the OS |
| A startup running a website for millions of visitors on a tight budget | Linux | Free, stable and already what most web servers run |
| A YouTuber editing 4K video who owns an iPhone and AirPods | macOS | Strong creative software and tight integration with Apple devices |
| A gamer who wants the widest choice of games and graphics-card upgrades | Windows | Most PC games target Windows first, and PCs are easy to upgrade |
| A cybersecurity student who wants to inspect and modify the OS | Linux | Open source means every line is readable and changeable |
| A school wanting cheap, easy-to-manage laptops for browser work | ChromeOS | Lightweight, cheap and centrally managed |

!key: No OS is best. The right one fits the software, the budget and the people. A good IT professional recommends from the client's needs, not personal favorites."""),
  ],
  [tbl(["Question", "Windows", "macOS", "Linux"], [
       ["Who can run it on any hardware?", "Yes, almost any PC", "No: Apple only", "Yes, almost anything"],
       ["Is the code public?", "No", "Mostly no", "Yes"],
       ["Which has the most games?", "Yes", "Less", "Less"],
       ["Which runs the most web servers?", "No", "No", "Yes"],
       ["Which is free?", "No: included with the PC", "No: included with the Mac", "Yes"]])],
  [tbl(["Step", "Client need", "Decision"], [
        ["1", "A small business uses accounting software that runs only on Windows", "Windows: the app decides"],
        ["2", "A developer wants a free system to modify", "Linux: open source"],
        ["3", "A designer wants matched hardware and software", "macOS: built as a set"],
        ["4", "A school needs cheap, managed laptops for the browser", "ChromeOS"]])],
  [("Saying one OS is the best", "Each was built for a different answer to who it is for.", "Recommend from the client's needs."),
   ("Thinking Linux is one product", "Linux is the kernel; distros bundle it differently.", "Name the distro."),
   ("Thinking macOS runs on any PC", "It runs only on Apple's own computers.", "Ask about the hardware."),
   ("Thinking free means open source", "Free is a price; open source means public code.", "They are different questions."),
   ("Forgetting ChromeOS", "It is a fourth option built on Linux.", "Consider browser-based needs.")],
  [], QS(M, 34), title="Windows vs. macOS vs. Linux", kick="Three operating systems, one job, and three answers to who it is for.",
  site="<b>Notes:</b> Windows vs. macOS vs. Linux &nbsp;·&nbsp; <b>Walkthrough:</b> 9.2 &nbsp;·&nbsp; <b>Assignment:</b> The Consultant's Showdown &nbsp;·&nbsp; <b>Interactive:</b> The Consultant's Desk &nbsp;·&nbsp; <b>Quiz game:</b> 9.2", noonline=True)

C93 = L("9.3", "Name the operating systems on phones, tablets, consoles and other devices, and describe where operating systems are headed.",
  [("iOS", "Apple's phone OS, on iPhone only, with the same Unix roots as macOS"), ("Android", "Google's phone OS: an open-source core on the Linux kernel, on many brands"), ("ChromeOS", "Google's browser-first OS on Chromebooks, built on the Linux kernel"), ("watchOS", "a trimmed-down cousin of iOS for the Apple Watch"),
   ("real-time OS", "a small OS that reacts in milliseconds, used in tiny devices"), ("over-the-air update", "an update sent to a device through the internet")],
  [("The OS moved to your pocket", """In January 2007 Steve Jobs held up a phone with no keyboard and no stylus. In 2008 the first Android phone shipped. Within a decade more people used phone operating systems than desktop ones.

| Year | Event |
| 2007 | iPhone and iOS |
| 2008 | The first Android phone |
| 2011 | The first Chromebooks |
| Today | An OS inside everything |

| | iOS | Android | ChromeOS |
| Made by | Apple | Google (open-source core) | Google |
| Runs on | iPhone only | Many brands: Samsung, Pixel, Motorola | Chromebooks |
| Apps from | App Store (strictly reviewed) | Google Play (plus other sources) | Web apps, Android apps and Linux apps |
| Built on | Same Unix roots as macOS | The Linux kernel | The Linux kernel |
| Big idea | Controlled, consistent experience | Choice and customization | Cheap, fast, browser-first, easy to manage |

Worldwide, roughly 7 out of every 10 smartphones run Android. In the U.S. the split is much closer to even, with iPhones slightly ahead, which is why many American students think iPhones are the default."""),
   ("What OS is hiding in there?", """If it has a screen, a chip and updates, it almost certainly has an operating system.

| Device | Its OS |
| Apple Watch | watchOS: a trimmed-down cousin of iOS for tiny screens and batteries |
| Samsung smart TV | Tizen: Samsung's own Linux-based TV OS (LG uses webOS; others use Android TV or Roku) |
| Nintendo Switch | Horizon OS: a custom console OS |
| PlayStation 5 | Built on FreeBSD, a Unix-family open-source system |
| A Tesla's touchscreen | A custom Linux-based system with over-the-air updates |
| The school Chromebook | ChromeOS: the Chrome browser promoted to run the whole computer |"""),
   ("Where operating systems are headed", """| Trend | What it means |
| Cloud-first | Docs, files and even whole desktops live on servers and stream to any screen. The OS becomes a doorway, not a warehouse |
| AI built in | Assistants move into the OS itself: Copilot in Windows, Apple Intelligence on iPhone, Gemini on Android |
| Everything gets one | Wearables, cars, TVs and smart-home gear each run a purpose-built OS. Tiny devices often run a real-time OS that reacts in milliseconds, or no OS at all |
| Updates over the air | Devices improve after you buy them, which is great for features and makes update security a big deal |

!key: Wherever a chip needs managing, an OS is managing it. Learn the six jobs once and you can recognize them in a phone, a watch or a car."""),
  ],
  [tbl(["Device", "OS", "Family or note"], [
       ["iPhone", "iOS", "Unix roots, like macOS"],
       ["Samsung phone", "Android", "Linux kernel"],
       ["School Chromebook", "ChromeOS", "Linux kernel, browser-first"],
       ["Apple Watch", "watchOS", "Cousin of iOS"],
       ["Nintendo Switch", "Horizon OS", "Custom console OS"],
       ["PlayStation 5", "FreeBSD-based", "Unix-family open source"]])],
  [tbl(["Step", "What happens", "Idea"], [
        ["1", "A carmaker finds a bug in the touchscreen software", "Cars run real operating systems"],
        ["2", "It sends a fix to every car over the internet", "Over-the-air updates"],
        ["3", "The car installs it overnight", "Devices improve after purchase"],
        ["4", "Security teams check the update came from the maker", "Update security matters"]])],
  [("Thinking Windows is the most used OS", "Phone operating systems outnumber desktop ones.", "Android alone runs about 7 in 10 smartphones worldwide."),
   ("Thinking iPhones are the default everywhere", "In the U.S. they are slightly ahead, but worldwide Android leads.", "Say which place you mean."),
   ("Thinking consoles and cars have no OS", "They are computers wearing a costume.", "If it has a chip and updates, it has an OS."),
   ("Mixing up Android and Linux", "Android is built on the Linux kernel but is its own OS.", "Same kernel, different system."),
   ("Thinking the OS disappeared with the cloud", "It multiplied.", "The OS is a doorway to cloud services.")],
  [], QS(M, 35), title="Operating Systems Beyond the Desktop", kick="The most-used operating system on Earth is the one in your pocket.",
  site="<b>Notes:</b> Operating Systems Beyond the Desktop &nbsp;·&nbsp; <b>Walkthrough:</b> 9.3 &nbsp;·&nbsp; <b>Assignment:</b> What Is Running in There? &nbsp;·&nbsp; <b>Interactive:</b> What Is Running in There? &nbsp;·&nbsp; <b>Quiz game:</b> 9.3", noonline=True)

C94 = L("9.4", "Explain what a software license is, sort licenses from proprietary to public domain, and judge whether a use is allowed.",
  [("software license", "the rulebook that says who may use software, on how many devices, for how long and what they may do"), ("proprietary", "you pay for the right to use it; the source code is secret"), ("shareware / freemium", "free to try, then pay to keep using it or unlock more"), ("freeware", "costs nothing but the code is owned and closed"),
   ("open source", "the source code is public: you can read, change and share it under the license's conditions"), ("public domain", "no owner and no rules"), ("piracy", "using, copying or distributing software without permission"), ("plagiarism", "passing off someone else's code or work as your own")],
  [("You bought a permission slip", """When you click "I Agree" you have signed a contract. Software is protected by copyright the moment it is written, and the owner decides the rules. A **software license** is that rulebook: who can use it, on how many devices, for how long and what they can do with it.

Buying a book is different from buying software. You own the physical book and can lend or resell it. With software you own a license to use it. The company still owns the software."""),
   ("The license spectrum", """| License | The rules | Examples |
| Proprietary (commercial) | You pay for the right to use it. The source code is secret. You cannot copy or modify it | Microsoft Office, Adobe Photoshop, most console games |
| Shareware or freemium | Free to try, then pay to keep using it or to unlock the good stuff | A 30-day trial; a free game with paid upgrades |
| Freeware | Costs nothing, but the code is owned and closed. You may use it, not change or resell it | Adobe Acrobat Reader, Google Chrome, many small utilities |
| Open source | The source code is public. You can read, change and share it under the license's conditions (MIT and GPL are two famous ones) | Linux, Firefox, Python, VS Code's core |
| Public domain | No owner, no rules. Anyone can do anything. The rarest category for modern software | |

Open source is free as in freedom, not always free as in price."""),
   ("Piracy has consequences", """**Software piracy** is using, copying or distributing software without permission. It is a form of copyright infringement, and the risks are bigger than a fine.

| Risk | What happens |
| Legal | Civil damages and, at scale, criminal charges; businesses get audited |
| Malware | Cracked installers are a favorite hiding place for trojans and ransomware |
| No updates | Pirated copies cannot safely receive patches |
| Real people | Indie developers and small studios live on those sales |

**Not piracy:** free trials, student licenses, open-source downloads and legitimate free tiers. **Plagiarism** is a cousin problem: passing off someone else's code or work as your own."""),
   ("Legal or not?", """| Situation | Verdict | Why |
| Installing your one-device license on five friends' computers | Not OK | Violates the license terms: licensing infringement |
| Downloading Linux and giving copies to your whole class | OK | Open source explicitly allows sharing |
| Using a cracked copy of Photoshop "just for school" | Not OK | Still piracy; free alternatives exist (GIMP, Photopea, student plans) |
| Copying open-source code and keeping the credit line | Depends on the license | MIT allows it if you keep the notice; GPL requires your project to stay open too. Read it |
| Using a 30-day trial and then uninstalling it | OK | That is what a trial is for |
| Submitting a classmate's code as your own | Not OK | Plagiarism |

Laws about software keep changing: AI training data, right to repair, app store rules. Being able to explain both sides of a debate like "should software be repairable?" is part of being tech-literate."""),
  ],
  [tbl(["License type", "Pay?", "See the code?", "Change and share?"], [
       ["Proprietary", "Yes", "No", "No"],
       ["Shareware or freemium", "Trial, then pay", "No", "No"],
       ["Freeware", "No", "No", "No"],
       ["Open source", "Not necessarily", "Yes", "Yes, under the license's conditions"],
       ["Public domain", "No", "Yes", "Yes, no rules"]])],
  [tbl(["Step", "Scenario", "Verdict"], [
        ["1", "A student downloads a cracked paid editor", "Piracy: legal, malware and no-update risks"],
        ["2", "She switches to a free open-source editor", "Allowed: open source can be used and shared"],
        ["3", "She copies code from it into her project and keeps the notice", "Allowed under MIT; read the license"],
        ["4", "A friend hands in her code as his own", "Plagiarism"]])],
  [("Thinking you own software when you buy it", "You own a license to use it.", "Read what the license allows."),
   ("Thinking open source means free of rules", "Licenses like MIT and GPL set conditions.", "Read the license."),
   ("Thinking freeware is open source", "Freeware is free but closed.", "Ask whether the code is public."),
   ("Thinking a cracked copy is harmless", "It risks malware, no updates and legal trouble.", "Use trials, student plans or free alternatives."),
   ("Mixing up piracy and plagiarism", "Piracy is unlicensed use; plagiarism is claiming someone else's work.", "They are cousins, both inappropriate use.")],
  [], QS(M, 36), title="Software Licenses and Piracy", kick="You never buy most software. You buy permission, and the fine print decides.",
  site="<b>Notes:</b> Who Owns Software? Licenses, Piracy and Open Source &nbsp;·&nbsp; <b>Walkthrough:</b> 9.4 &nbsp;·&nbsp; <b>Assignment:</b> Software Court Is in Session &nbsp;·&nbsp; <b>Interactive:</b> Software Court &nbsp;·&nbsp; <b>Quiz game:</b> 9.4", noonline=True)

CHECK = {
 "9.1": ["Define an operating system and say apps ask while the OS decides", "Name the six jobs of every OS", "Explain multitasking, virtual memory and drivers", "Tell GUI from CLI", "Follow what happens when I open an app"],
 "9.2": ["Name who made Windows, macOS and Linux and when", "Give each one's superpower and tradeoff", "Say what a distro is", "Recommend an OS for a client and explain why"],
 "9.3": ["Name iOS, Android and ChromeOS and what each is built on", "Name the OS on a watch, a TV, a console and a car", "Name four trends in operating systems"],
 "9.4": ["Explain what a software license is", "Sort licenses from proprietary to public domain", "Name the four risks of piracy", "Tell piracy from plagiarism", "Decide whether a use is allowed"],
}
CHS = [C91, C92, C93, C94]
for _c in CHS: _c["more"] = make_more(_c["id"], CHECK[_c["id"]]); _c["noonline"] = True; _c["trace_intro"] = TRACE_INTRO
if os.environ.get("ISTC_ONLY"): CHS = [c for c in CHS if c["id"] in os.environ["ISTC_ONLY"].split(",")]
UNIT = Unit(9, "Operating Systems and Software", "What an operating system does, how Windows, macOS, Linux and mobile systems differ, and who owns software.",
    "Unit 9: Operating Systems and Software", "#7C2D12", "#9A3412", "#FDBA74", "#FFEDD5", "binary",
    ["Name the six jobs of an operating system", "Compare Windows, macOS and Linux and recommend one", "Recognize the OS in phones, consoles, TVs and cars", "Sort software licenses and judge piracy and plagiarism cases"],
    CHS, glossary=[], brand=brand("Samsung, Dell, Roku, Adobe, Microsoft, Apple, Google and Tesla"), seed=43)
