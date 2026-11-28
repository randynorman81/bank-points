// New fun assignments for Unit 9 (lessons 9.1 to 9.4). Applied by tools/istlab/newa/apply.mjs
export default {
"9.1": { pts: 100, company: "Samsung", color: "#1428A0",
  tagline: "You are an intern on the Galaxy launch team. A new phone is about to ship, and the operating system has to keep three hundred apps from fighting each other.",
  from: "Min-jun Park, Galaxy Software Lead", subject: "Launch week: the OS is the referee. Prove you know its six jobs.",
  email: "<p>In three days a new Galaxy phone goes on sale. Every app on it will want the screen, the memory, the camera, the speakers and the internet all at once. The operating system is the referee that stops the chaos.</p><p>I need you to show me you understand what the referee actually does. This is a classroom simulation, so the phone and the problems are made up.</p>",
  steps: [
    { h: "Name the referee's job",
      read: "<p>Each bug report comes from a different job the operating system does.</p>",
      items: [
        { t: "match", q: "Match each bug report to the OS job it belongs to.", pairs: [["Music, a download and a game all run at once without freezing", "Processes (multitasking)"], ["Too many apps open and the phone slows down badly", "Memory (virtual memory)"], ["An app asks to use the camera and a pop-up appears first", "Security and permissions"], ["Any brand of Bluetooth earbuds works with no special app", "Devices (drivers)"], ["Typing commands instead of tapping icons", "User interface (CLI)"]], why: "The six jobs are processes, memory, files, devices, interface and security. Every bug report fits one of them." },
        { t: "mc", q: "A developer says: \"My app can just talk to the camera hardware directly, no need to ask anyone.\" What is wrong with that?", c: "Apps ask the OS, and the OS decides who gets the camera", w: ["The camera is too slow for an app to ever use at all", "Only the kernel is allowed to take photos on a phone", "Apps must ask the CPU first, and the CPU decides"], why: "Apps never talk to hardware directly. They ask the operating system, which decides." }
      ] },
    { h: "Follow one tap",
      read: "<p>Min-jun wants the team to understand the half-second after someone taps an app icon.</p>",
      items: [
        { t: "order", q: "Put what the OS does after a tap in order.", items: ["The OS reads the tap and works out which icon it was", "It copies the app from storage into a free chunk of RAM", "It gives the new process time slices on the CPU", "It checks whether the app may use the internet and speakers", "It draws the window and sends sound to the speakers"], why: "Click, load, schedule, permission, draw. The whole thing takes well under a second." },
        { t: "mc", q: "Multitasking looks like the CPU runs everything at once. What is really happening?", c: "A core runs one thing at a time and the OS switches very fast", w: ["Every app gets its own private CPU that runs all day", "The apps take turns only when you switch between them", "The GPU runs the extra apps while the CPU rests"], why: "A CPU core runs one process at a time. The OS switches thousands of times a second, so it only looks simultaneous." }
      ] },
    { h: "Fix the slow phone",
      read: "<p>A beta tester says the phone gets slow after they open many apps.</p>",
      items: [
        { t: "num", q: "How many main jobs does an operating system have, according to the notes?", a: 6, tol: 0, why: "Processes and CPU, memory, files, devices, user interface, and security and permissions." },
        { t: "write", q: "Write a short reply to the beta tester. Explain what the OS does when RAM fills up (virtual memory), and why the phone slows down.", min: 45, kw: [["ram", "memory"], ["storage", "slower", "move", "least-used", "least used", "swap", "virtual"], ["slow", "full", "fills"]], need: 3, why: "A good reply says that when RAM is full the OS moves the least-used data to slower storage, which makes things slow." }
      ] }
  ] },
"9.2": { pts: 100, company: "Dell", color: "#007DB8",
  tagline: "You are a junior IT consultant at Dell. Five clients, five different needs, and no such thing as the best operating system.",
  from: "Aaliyah Brooks, Senior Consultant", subject: "Recommend the right OS for five clients, and defend it",
  email: "<p>Welcome to consulting. A client does not want your favorite operating system. They want the one that fits their software, their budget and their people.</p><p>Read each client carefully. If you recommend your personal favorite instead of what the client needs, you will lose the account. This is a classroom simulation, so the clients are made up.</p>",
  steps: [
    { h: "Match the client",
      read: "<p>Each client has one fact that decides everything.</p>",
      items: [
        { t: "match", q: "Match each client to the best-fit operating system.", pairs: [["A hospital billing office that runs one program that only exists for Windows", "Windows"], ["A startup serving millions of website visitors on a tiny budget", "Linux"], ["A YouTuber who edits 4K video and owns an iPhone and AirPods", "macOS"], ["A school that wants cheap, easy-to-manage laptops for browser work", "ChromeOS"]], why: "The software and the budget drive the choice. The best OS depends on the client, not on the consultant." },
        { t: "mc", q: "A client says: \"Which OS is simply the best one?\" What should a good consultant answer?", c: "None is best; it depends on the software, budget and people", w: ["Windows, because more people use it than any other", "macOS, because Apple controls the hardware and software", "Linux, because it is free and open to everyone"], why: "No operating system is best. A good professional recommends from the client's needs, not personal favorites." }
      ] },
    { h: "Three philosophies",
      read: "<p>Aaliyah wants you to know the story behind each choice.</p>",
      items: [
        { t: "match", q: "Match each OS to its big bet.", pairs: [["Windows", "Run on every company's hardware"], ["macOS", "Make the hardware and software together"], ["Linux", "Write one and give the code away"]], why: "Microsoft bet on every brand of PC, Apple on tight control, and a Finnish student named Linus Torvalds on open source." },
        { t: "text", q: "Linux is only the kernel. What do you call a Linux kernel bundled with a desktop, apps and an installer, such as Ubuntu? Type one word.", a: ["distro", "distribution"], ph: "One word", why: "A distribution, or distro, bundles the kernel with a desktop, apps and an installer. Ubuntu, Mint, Fedora and Debian are distros." }
      ] },
    { h: "The side-by-side",
      read: "<p>A client wants the facts in a table.</p>",
      items: [
        { t: "multi", q: "Which of these are true of Linux? Pick all that apply.", c: ["The source code is public", "It runs most of the web's servers", "It is free"], w: ["It only runs on Apple hardware", "Most PC games are built for it first"], why: "Linux is free and open source and dominates servers. Windows is where most PC games land first." },
        { t: "write", q: "Pick one of the five clients and write your recommendation in two or three sentences. Name the OS, and give two reasons that come from the client's needs.", min: 45, kw: [["windows", "macos", "linux", "chromeos", "mac"], ["because", "since", "need", "client"], ["software", "budget", "cost", "free", "games", "apps", "hardware", "servers", "browser"]], need: 3, why: "A strong recommendation names an OS and ties two reasons to the client's software, budget or hardware." }
      ] }
  ] },
"9.3": { pts: 100, company: "Roku", color: "#6C3C97",
  tagline: "You are on the Roku platform team. Every screen in the house runs an operating system, and today you are naming them all.",
  from: "Jamal Reyes, Platform Engineer", subject: "What is running inside all this stuff? A scavenger hunt",
  email: "<p>The family living room has a TV, a console, a watch, two phones and a car outside. Nobody thinks about the operating systems inside them. Today you will.</p><p>If it has a screen, a chip and updates, it almost certainly has an OS. This is a classroom simulation, so the family and the gadgets are made up.</p>",
  steps: [
    { h: "Name the OS",
      read: "<p>Match each gadget to what runs inside it.</p>",
      items: [
        { t: "match", q: "Match each device to its operating system.", pairs: [["An iPhone", "iOS"], ["A Samsung phone", "Android"], ["The school Chromebook", "ChromeOS"], ["An Apple Watch", "watchOS"], ["A Nintendo Switch", "Horizon OS"]], why: "Phones, watches, consoles and laptops each run an OS built for the job." },
        { t: "mc", q: "Which two big phone systems are built on a Linux kernel?", c: "Android and ChromeOS", w: ["iOS and Android", "iOS and watchOS", "ChromeOS and iOS"], why: "Android and ChromeOS are built on the Linux kernel. iOS has Unix roots like macOS." }
      ] },
    { h: "Phones: the big picture",
      read: "<p>A customer asks Jamal about the two big phone systems.</p>",
      items: [
        { t: "match", q: "Match each phone OS to its big idea.", pairs: [["iOS", "A controlled, consistent experience"], ["Android", "Choice and customization"], ["ChromeOS", "Cheap, fast and browser-first"]], why: "Apple controls the experience, Google's Android runs on many brands, and ChromeOS is the browser promoted to run the computer." },
        { t: "mc", q: "Worldwide, roughly how many smartphones run Android?", c: "About 7 out of every 10", w: ["About 1 out of every 10", "About half, split evenly with iPhone", "Nearly all of them"], why: "Worldwide, about 7 in 10 smartphones run Android. In the U.S. the split is much closer to even, with iPhones slightly ahead." }
      ] },
    { h: "Where it is all heading",
      read: "<p>Jamal wants your take on the future.</p>",
      items: [
        { t: "order", q: "Put these OS milestones in order, oldest first.", items: ["2007: iPhone and iOS", "2008: the first Android phone", "2011: the first Chromebooks"], why: "iOS came in 2007, the first Android phone in 2008 and the first Chromebooks in 2011." },
        { t: "write", q: "Pick one trend from the notes (cloud-first, AI built in, everything gets an OS, or updates over the air). Explain it in two or three sentences, and say one good thing and one worry about it.", min: 50, kw: [["cloud", "ai", "assistant", "over the air", "update", "everything", "every device"], ["good", "great", "benefit", "improve", "better", "helps"], ["worry", "risk", "security", "problem", "concern", "danger", "privacy"]], need: 3, why: "A strong answer names the trend, one benefit, and one concern such as update security or privacy." }
      ] }
  ] },
"9.4": { pts: 100, company: "Adobe", color: "#FA0F00",
  tagline: "You are a licensing analyst at Adobe. Your job is to decide who is allowed to do what with a piece of software.",
  from: "Rhea Kapoor, Licensing & Compliance", subject: "Software court is in session: legal, or not?",
  email: "<p>Every day we get questions from students, freelancers and small businesses. \"Can I install it on my friend's laptop?\" \"Is this crack safe?\" Your job is to answer correctly, because a wrong answer can cost someone a lot of money.</p><p>This is a classroom simulation, so the people and the cases are made up.</p>",
  steps: [
    { h: "What did they actually buy?",
      read: "<p>When you click I Agree, you sign a contract.</p>",
      items: [
        { t: "mc", q: "A customer says: \"I bought the software, so I own it and can do anything I like.\" What is the truth?", c: "They bought a license to use it; the company still owns it", w: ["They own the code once they pay the full price", "They own a copy that they can resell without limits", "They own it for the first year, then it expires"], why: "With software you own a license to use it, not the software itself. The license is the rulebook." },
        { t: "order", q: "Put the license types in order from most restricted to least restricted.", items: ["Proprietary", "Shareware or freemium", "Freeware", "Open source", "Public domain"], why: "From a secret, paid-for program to no owner and no rules." }
      ] },
    { h: "Legal or not?",
      read: "<p>Rhea sends over five cases.</p>",
      items: [
        { t: "match", q: "Match each case to the verdict.", pairs: [["Installing a one-device license on five friends' computers", "Not OK"], ["Downloading Linux and giving copies to the whole class", "OK"], ["Using a 30-day free trial, then uninstalling it", "OK"], ["Submitting a classmate's code as your own", "Not OK, it is plagiarism"], ["Using a cracked copy of Photoshop just for school", "Not OK, it is piracy"]], why: "Open source allows sharing and trials are meant to be used. Piracy and plagiarism are not allowed." },
        { t: "mc", q: "Why are cracked installers risky beyond the legal trouble?", c: "They are a favorite hiding place for trojans and ransomware", w: ["They always run slower than the real version", "They cannot be installed on any modern computer", "They automatically delete the licensed copy"], why: "Cracked installers often carry malware, and pirated copies cannot safely receive security updates." }
      ] },
    { h: "Open source is not always free",
      read: "<p>A freelancer asks about copying some open-source code.</p>",
      items: [
        { t: "text", q: "Name one famous open-source license mentioned in the notes. Type its short name.", a: ["mit", "gpl"], ph: "Three letters", why: "MIT and GPL are two famous open-source licenses." },
        { t: "write", q: "Write the reply to the freelancer who wants to copy open-source code into a client project. Say what to check first, and why \"free to look at\" does not mean \"free to do anything.\"", min: 50, kw: [["license", "mit", "gpl", "terms"], ["read", "check", "notice", "credit", "keep"], ["open", "free", "freedom", "conditions", "rules", "stay open"]], need: 3, why: "A strong reply says to read the license first, because open source comes with conditions such as keeping a notice or keeping your project open." }
      ] }
  ] }
};
