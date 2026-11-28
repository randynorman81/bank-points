// Lesson 8.3: Software vs. Hardware.  Notes: ist/unit-3/hardware-vs-software-notes.html
const N = { label: "Open the Hardware vs. Software notes", href: "../unit-3/hardware-vs-software-notes.html" };
export default {
  id: "8.3", title: "Software vs. Hardware", back: "../unit-3/index.html",
  w: {
    pts: 50,
    intro: "You will go through the Hardware vs. Software notes one part at a time. You need 100% to open the assignment, and you can check as many times as you like.",
    steps: [
      { h: "A guitar alone makes no music", links: [N],
        read: "<p>Open the notes and read the top of the page and <b>00: A Guitar Alone Makes No Music</b>.</p>",
        items: [
          { t: "mc", q: "In the guitar picture, what is the software?", c: "The sheet music", w: ["The guitar", "The empty room", "The microphone"], hint: "First paragraphs of part 00." },
          { t: "mc", q: "What is the notes' test for hardware in the first definition?", c: "If you can drop it on your foot, it is hardware", w: ["If it costs a lot of money, then it is hardware", "If it has a screen, it is hardware", "If it is new, it is hardware"], hint: "The Hardware card." },
          { t: "multi", q: "Which of these does the notes list as software examples?", c: ["Chrome", "Windows 11", "Google Docs"], w: ["A RAM stick", "A monitor"], hint: "The Software card." }
        ] },
      { h: "Side by side", links: [N],
        read: "<p>Read <b>01: Side by Side</b>.</p>",
        items: [
          { t: "match", q: "Match each feature to the right answer.", pairs: [["How hardware wears out", "It breaks down physically over time"], ["How software wears out", "It does not wear out, but it gets outdated"], ["Cost to copy software", "Nearly free: copy the file"], ["Cost to copy hardware", "Expensive: each one must be manufactured"]], hint: "The six-row table." },
          { t: "match", q: "Match each analogy to the software in it.", pairs: [["A car", "The driver's decisions"], ["A pizza kitchen", "The recipe"], ["A smartphone", "iOS or Android plus the apps"], ["A band", "The sheet music and the songs"]], hint: "The analogy table." }
        ] },
      { h: "The four-question test", links: [N],
        read: "<p>Read <b>02: The 4-Question Test</b> and the two lists of follow-up questions.</p>",
        items: [
          { t: "order", q: "Put the four tests in the order the notes gives them.", items: ["Touch test", "Power-off test", "Fix-it test", "Copy test"], hint: "Tests 1 to 4." },
          { t: "mc", q: "A cracked screen: screwdriver or download?", c: "A screwdriver, because it is hardware", w: ["A download, so it is software", "A download, so it is hardware", "Neither"], hint: "The fix-it test example." },
          { t: "mc", q: "You can copy a Python file infinitely. Which test is that, and what is it?", c: "The copy test: software", w: ["The touch test: hardware", "The power-off test: hardware", "The fix-it test: software"], hint: "The copy test example." }
        ] },
      { h: "Tricky ones and limits", links: [N],
        read: "<p>Read <b>03: Watch Out for These Tricky Ones</b> and <b>04: What Each One Can't Do</b>.</p>",
        items: [
          { t: "match", q: "Match each tricky item to its answer.", pairs: [["A USB flash drive", "Hardware"], ["The files on that drive", "Software and data"], ["An operating system", "Software"], ["Firmware such as the BIOS", "Software"], ["The cloud", "Both"]], hint: "The six tap-to-reveal cards." },
          { t: "mc", q: "Why is firmware software even though it lives on a chip?", c: "It is instructions, software stored on hardware", w: ["Because the chip is made of plastic", "Because the chip is very small in size", "Because you can touch the chip with your hand when it is out"], hint: "The firmware card." },
          { t: "write", q: "In your own words, explain why neither hardware nor software can work alone. (2 to 3 sentences)", min: 25, kw: [["hardware"], ["software"], ["needs", "need", "alone", "together", "both", "useless"]], need: 3, hint: "Use the guitar and sheet music picture." }
        ] }
    ]
  },
  a: {
    pts: 100, company: "Microsoft", color: "#00A4EF",
    tagline: "You are a support-desk intern. Callers ask whether a problem is hardware or software, and which fix to try.",
    from: "Lee Park, Support Desk", subject: "Sort five tickets: hardware or software?",
    email: "<p>Hi, every ticket we get is hardware or software, and the fix is different. Sort these using the four-question test. This is a classroom simulation, so the tickets are made up.</p>",
    steps: [
      { h: "Sort the items", read: "<p>Use the touch, power-off, fix-it and copy tests.</p>",
        items: [
          { t: "match", q: "Match each ticket item to hardware or software.", pairs: [["A cracked laptop screen", "Hardware"], ["An app that keeps crashing", "Software"], ["A flash drive that will not plug in", "Hardware"], ["A pre-installed operating system", "Software"], ["The BIOS firmware", "Software"]].map((p, i) => [p[0], p[1] + (i === 1 ? "" : "")]), why: "Hardware you can touch and fix with a part; software you fix with an update or reinstall. Firmware is software stored on a chip." }
        ].slice(0, 0).concat([
          { t: "multi", q: "Which of these tickets are about SOFTWARE? Pick all that apply.", c: ["An app that keeps crashing", "A pre-installed operating system that needs an update", "The firmware on a motherboard chip"], w: ["A cracked laptop screen", "A flash drive that will not plug in"], why: "Software is fixed with an update, reinstall or rewrite. Firmware is instructions stored on a chip." }
        ]) },
      { h: "Choose the fix", read: "<p>Pick the right kind of fix.</p>",
        items: [
          { t: "match", q: "Match each problem to the fix.", pairs: [["A cracked screen", "Replace the part (a screwdriver)"], ["An app that crashes", "Update or reinstall it"], ["A game needs more power than the laptop has", "Buy and install a better part"], ["A program is out of date", "Download the new version"]], why: "Hardware gets repaired or replaced. Software gets updated, reinstalled or rewritten." },
          { t: "mc", q: "A caller says \"I need to copy my graphics card to a friend's computer.\" What is wrong with that idea?", c: "Hardware cannot be copied; another must be made", w: ["Graphics cards are really a kind of software", "Graphics cards can be copied for free online", "Friends' computers always reject any copied graphics card"], why: "The copy test: software copies by clicking; hardware must be manufactured." }
        ] },
      { h: "Explain it", read: "<p>Write a short explanation.</p>",
        items: [{ t: "write", q: "Explain to a caller why the cloud is \"both\" hardware and software. (2 to 3 sentences)", min: 30, kw: [["software"], ["hardware", "servers", "data center", "computers"], ["someone else", "other company", "somewhere", "running", "runs"]], need: 3, why: "The cloud is software running on someone else's hardware in a data center." }] }
    ]
  }
};
