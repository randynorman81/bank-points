// Lesson 9.2: Windows vs. macOS vs. Linux.  Notes: ist/unit-4/os-compare-notes.html
const N = { label: "Open the Windows vs. macOS vs. Linux notes", href: "../unit-4/os-compare-notes.html" };
export default {
  id: "9.2", title: "Windows vs. macOS vs. Linux", back: "../unit-4/index.html",
  w: { pts: 50,
    intro: "You will go through the Windows vs. macOS vs. Linux notes one part at a time. You need 100% to open the assignment, and you can check as many times as you like.",
    steps: [
      { h: "Three philosophies", links: [N], read: "<p>Open the notes and read <b>00: Three Philosophies</b>.</p>",
        items: [
          { t: "match", q: "Match each OS to its maker.", pairs: [["Windows", "Microsoft"], ["macOS", "Apple"], ["Linux", "A worldwide community"]], hint: "The three cards." },
          { t: "num", q: "In what year was Windows first released, according to the notes?", a: 1985, hint: "The Windows card." },
          { t: "text", q: "What was the first name of the Finnish student who wrote Linux in 1991?", a: ["linus"], hint: "The first paragraph of part 00.", ph: "First name" },
          { t: "mc", q: "What is macOS's tradeoff?", c: "You have to buy Apple hardware", w: ["It cannot run any software", "It is the most common target for viruses", "It is free but unreliable"], hint: "The macOS card." },
          { t: "mc", q: "Which fact about Linux does the notes give?", c: "It runs every one of the world's top 500 supercomputers", w: ["It is only used on phones and on a few small tablets", "It is made by Apple", "It cannot be changed"], hint: "The Linux card." }
        ] },
      { h: "Side by side", links: [N], read: "<p>Read <b>01: Side by Side</b> and the distro box.</p>",
        items: [
          { t: "match", q: "Match each OS to its source code.", pairs: [["Windows", "Closed (secret)"], ["macOS", "Mostly closed"], ["Linux", "Open (public)"]], hint: "The Source code row." },
          { t: "mc", q: "What is a distro?", c: "The Linux kernel bundled with a desktop", w: ["A kind of virus", "A distributor of Windows", "A type of hard drive that is used in Linux computers"], hint: "The What's a distro box." },
          { t: "multi", q: "Which are Linux distributions named in the notes?", c: ["Ubuntu", "Linux Mint", "Fedora"], w: ["Windows 11", "Photoshop"], hint: "The distro box." }
        ] },
      { h: "You are the IT consultant", links: [N], read: "<p>Read <b>02: You're the IT Consultant</b> and tap each answer.</p>",
        items: [
          { t: "match", q: "Match each client to the best-fit OS.", pairs: [["A hospital billing program that only exists for Windows", "Windows"], ["A startup running a website for millions on a tight budget", "Linux"], ["A YouTuber editing 4K video who owns an iPhone", "macOS"], ["A school wanting cheap, easy-to-manage browser laptops", "ChromeOS"]], hint: "Six clients; four are listed here." },
          { t: "mc", q: "In the hospital example, what drives the choice?", c: "Software compatibility", w: ["The color of the case", "The price of the mouse", "The brand of the monitor"], hint: "Windows reveal." },
          { t: "write", q: "In your own words, explain why the notes say no OS is best. (2 to 3 sentences)", min: 25, kw: [["fit", "needs", "depends", "right one"], ["software", "budget", "people", "client"], ["best", "favorite", "recommend"]], need: 3, hint: "The right one fits the software, the budget and the people." }
        ] }
    ] },
  a: { pts: 100, company: "Dell Technologies", color: "#007DB8",
    tagline: "You are a consulting intern. Customers describe their needs and you recommend an operating system.",
    from: "Priya Rao, Solutions Consulting", subject: "Five clients, five recommendations",
    email: "<p>Hi, recommend the best-fit OS for each client and explain why. Use what you know, and recommend from the client's needs, not personal favorites. This is a classroom simulation, so the clients are made up.</p>",
    steps: [
      { h: "Recommend", read: "<p>Choose Windows, macOS, Linux or ChromeOS.</p>",
        items: [
          { t: "match", q: "Match each client to the best fit.", pairs: [["A gamer who wants the widest choice of games and graphics upgrades", "Windows"], ["A cybersecurity student who wants to read and modify the OS", "Linux"], ["A designer who wants tightly matched hardware and software", "macOS"], ["A school that wants cheap laptops for browser-based work", "ChromeOS"]], why: "Windows has the games, Linux is open source, macOS is a matched set, ChromeOS is cheap and browser-first." },
          { t: "mc", q: "A client asks which is \"the best\" OS. What is the best reply?", c: "None is best; it depends on the client's needs", w: ["Windows, because it is the oldest of the three systems", "Linux, because it is free", "macOS, because it is built on Unix"], why: "Recommend from the client's needs." }
        ] },
      { h: "Compare", read: "<p>Fill in the facts.</p>",
        items: [
          { t: "match", q: "Match each OS to its typical users.", pairs: [["Windows", "Businesses, schools and gamers"], ["macOS", "Creatives, students and developers"], ["Linux", "Servers, developers and hobbyists"]], why: "These are the typical users from the side-by-side table." }
        ] },
      { h: "Write the recommendation", read: "<p>A startup wants a website for millions of visitors on a tight budget.</p>",
        items: [{ t: "write", q: "Write two or three sentences recommending an OS for the startup and why.", min: 30, kw: [["linux"], ["free", "budget", "no license", "cost", "cheap"], ["server", "servers", "web", "stable"]], need: 3, why: "Linux is free, stable and already runs most web servers." }] }
    ] }
};
