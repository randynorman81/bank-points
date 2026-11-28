  a: {
    pts: 100, company: "Best Buy", color: "#0046BE",
    tagline: "Saturday, 11 a.m. The Geek Squad line is out the door and your manager just handed you a name tag.",
    from: "Dana Whitfield, Geek Squad Lead", subject: "URGENT: five customers, one very long Saturday",
    email: "<p>You are on the counter today, and three of my techs just called out. Five customers are waiting. Each one describes a symptom, and you decide what is most likely wrong. Do not guess: every symptom points at the job of one part.</p><p>One more thing. Customer number four is going to cry. Be kind. This is a classroom simulation, so the customers and listings are made up.</p>",
    steps: [
      { h: "Triage the line",
        read: "<p>Customers one to five, all talking at once. Send each one to the right part.</p>",
        items: [
          { t: "match", q: "Match each customer's complaint to the part most likely behind it.", pairs: [["\"My laptop shuts itself off mid-game, and the bottom is burning hot.\"", "Cooling system"], ["\"It takes five minutes to turn on, but then it works fine.\"", "Storage, probably an old HDD"], ["\"The game looks like a slideshow, yet my processor is barely working.\"", "GPU"], ["\"Photo editing freezes the moment I open a second app.\"", "RAM"], ["\"My Wi-Fi never shows up, but a cable works fine.\"", "Network card"]], why: "Every symptom is the job of one part failing. If you can say what a part does, you can say which one is the suspect." },
          { t: "mc", q: "Customer six says: \"I pressed power and the screen stayed totally black. Not even a logo.\" What does that tell you?", c: "The trouble began early in the boot, before the OS loaded", w: ["The operating system is too old and slow to load", "The SSD is far too fast for the screen to show", "The GPU is too strong, so the screen switched itself off"], why: "A blank screen with no logo means the self-test or a core part failed at the very start, before any software had a chance to run." }
        ] },
      { h: "The upgrade trap",
        read: "<p>A dad wants to fix his son's slow gaming PC.</p>",
        items: [
          { t: "mc", q: "A dad says: \"Just sell me $200 of extra RAM. It boots slowly, so more RAM will fix it.\" The PC still has an old HDD. What do you say?", c: "RAM only helps if it was the bottleneck; an SSD is likelier", w: ["More RAM always helps, so go ahead and buy it", "The CPU is always the cause of every slow start", "Slow boots are fixed by closing apps on the screen"], why: "More RAM is a misconception when RAM is not the bottleneck. A slow boot on an old HDD is mostly about how fast storage can read." }
        ] },
      { h: "Decode the listing",
        read: "<p>Your cousin sends you a listing and asks, \"Is this a good deal?\"</p>",
        items: [
          { t: "match", q: "The listing says: \"i7-12700, 32gb ram, 1tb ssd + 2tb hdd, rtx 3060\". Match each piece to the part.", pairs: [["i7-12700", "CPU"], ["32gb ram", "RAM"], ["1tb ssd + 2tb hdd", "Storage (two drives)"], ["rtx 3060", "GPU"]], why: "A casual sentence hides the same four parts every time. Finding them is the skill." },
          { t: "num", q: "How many separate storage drives does that listing have?", a: 2, tol: 0, why: "One SSD and one HDD makes two drives. The plus sign is the clue." }
        ] },
      { h: "Power cut disaster",
        read: "<p>Customer four is Maya. She is crying. A storm knocked out the power while she typed her essay.</p>",
        items: [
          { t: "order", q: "Put Maya's night in order, from the first thing to the last.", items: ["Her essay is saved in storage, the pantry", "She opens it, and it is copied into RAM, the counter", "She types two new pages, which exist only in RAM", "The power cuts out and RAM is wiped", "She reopens it and finds only the last saved version"], why: "The two new pages lived only on the counter, so they vanished with the power. Only what reached the pantry survived." },
          { t: "write", q: "Write the message you would say to Maya. Say where her two lost pages were living, why they disappeared, and one habit that stops it next time.", min: 45, kw: [["ram", "memory", "counter", "table", "temporary"], ["lost", "wiped", "disappear", "gone", "power", "erased"], ["save", "ctrl+s", "storage", "often", "autosave"]], need: 3, why: "A kind, clear answer says unsaved work lives only in RAM, that RAM is wiped when power fails, and that saving copies it to storage." }
        ] }
    ]
  }
};
