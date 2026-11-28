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
    tagline: "You work the Microsoft support desk, and today every ticket has the same question hiding inside it: is that hardware or software?",
    from: "Jordan Ellis, Support Desk Lead", subject: "Escalations: nobody agrees what is hardware and what is software",
    email: "<p>The ticket queue is on fire, and half the arguments come down to one question. Customers swear that their operating system is hardware, or that a website is a gadget. I need you to settle them.</p><p>Use the four-question test: touch it, power it off, fix it, copy it. This is a classroom simulation, so the customers are made up.</p>",
    steps: [
      { h: "Settle the arguments",
        read: "<p>Tickets with confident customers and wrong answers.</p>",
        items: [
          { t: "match", q: "Match each item to its true category.", pairs: [["A USB flash drive", "Hardware"], ["The files stored on that flash drive", "Software"], ["The BIOS on the motherboard chip", "Software"], ["A graphics card", "Hardware"]], why: "The drive is a physical object. The files and the BIOS are instructions or data, and the BIOS only lives on a chip." },
          { t: "mc", q: "A customer insists: \"Windows came with my laptop, so it must be hardware.\" What is your answer?", c: "It is software, because you can copy it like any file", w: ["It is hardware, because it was installed at the factory", "It is both, because it came in the box", "It is neither one, since it is only an update"], why: "An operating system feels built in, but it is code. Run the copy test: you can copy it, so it is software." },
          { t: "mc", q: "A customer says: \"YouTube is hardware because I use it on my phone.\" What is the best correction?", c: "What you use is code; the servers behind it are hardware", w: ["YouTube is a physical thing stored inside the phone", "YouTube is hardware because it plays real sound", "YouTube is the same thing as the screen on the phone"], why: "The website runs on servers, which are hardware somewhere, but the site you interact with is software." }
        ] },
      { h: "Run the four questions",
        read: "<p>The four-question test works best in order.</p>",
        items: [
          { t: "order", q: "Put the four-question test in the order the notes uses.", items: ["Touch: can I physically pick it up or unplug it?", "Power-off: can I still point to it if the computer is unplugged?", "Fix-it: would I use a screwdriver or a download?", "Copy: can I duplicate it just by clicking copy?"], why: "Run them in order and stop at the first clear answer." },
          { t: "mc", q: "A cracked laptop screen needs a screwdriver and a replacement part. Which test answers that?", c: "The fix-it test: a screwdriver means hardware", w: ["The copy test, because a screen can be copied", "The power-off test, because screens turn off", "The touch test, which says screens are software"], why: "A screwdriver or a replacement part points to hardware. A download or update points to software." }
        ] },
      { h: "The Monday meeting",
        read: "<p>Jordan wants a one-minute explanation for the team.</p>",
        items: [
          { t: "write", q: "Explain why neither hardware nor software works alone. Use the guitar and sheet music idea, or one example of your own.", min: 45, kw: [["hardware", "guitar", "instrument", "physical"], ["software", "sheet music", "instructions", "code"], ["both", "together", "neither", "alone", "need"]], need: 3, why: "A strong answer says hardware without software does nothing, software without hardware has nowhere to run, and a computer needs both together." }
        ] }
    ]
  }
};
