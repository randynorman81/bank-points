// Lesson 8.1: Internal Components.  Notes: ist/unit-3/internal-components-notes.html
const N = { label: "Open the Internal Components notes", href: "../unit-3/internal-components-notes.html" };
export default {
  id: "8.1", title: "Internal Components", back: "../unit-3/index.html",
  w: {
    pts: 50,
    intro: "You will go through the Internal Components notes one part at a time. Each step names the part to open, then asks questions that only someone who read it can answer. You need 100% to open the assignment, and you can check as many times as you like.",
    steps: [
      { h: "Eight parts, eight jobs", links: [N],
        read: "<p>Open the notes and read the top of the page and <b>00: Definition</b>.</p>",
        items: [
          { t: "match", q: "Match each part to its job.", pairs: [["Motherboard", "The circuit board everything else plugs into"], ["BIOS", "The self-test that runs the instant you hit power"], ["CPU", "Executes instructions one at a time, extremely fast"], ["RAM", "Temporary, ultra-fast memory for what is happening right now"], ["Storage", "Permanent memory that keeps files with the power off"], ["Cooling system", "Keeps every other part from overheating"]], hint: "The eight cards in part 00." },
          { t: "mc", q: "What is the GPU built to do, according to the notes?", c: "Thousands of simple calculations at once", w: ["One complicated task after another", "Keep the computer cool", "Store your files permanently when the power is off"], hint: "The GPU card." },
          { t: "mc", q: "What happens to RAM when the power turns off?", c: "It is wiped clean", w: ["It is saved to the CPU", "It is moved to the GPU", "It stays exactly as it was"], hint: "The RAM card." }
        ] },
      { h: "CPU and GPU", links: [N],
        read: "<p>Read <b>Two brains, working together</b> in part 01.</p>",
        items: [
          { t: "mc", q: "A computer with only a CPU could still draw a screen. How does the notes say it would do it?", c: "Painfully slowly, one pixel at a time", w: ["Perfectly well, with no difference at all", "Only in black and white, never in color", "It could not draw anything on the screen"], hint: "The paragraph under the CPU and GPU cards." },
          { t: "mc", q: "Why could a computer with only a GPU not work?", c: "It cannot run the OS's step-by-step logic", w: ["It has absolutely no memory at all", "It cannot show any kind of pictures", "It cannot be plugged into the wall"], hint: "Same paragraph." }
        ] },
      { h: "RAM, storage and the journey", links: [N],
        read: "<p>Read <b>RAM: your computer's kitchen counter</b>, <b>Storage: HDD vs. SSD</b> and <b>The complete journey</b>.</p>",
        items: [
          { t: "order", q: "Put the journey of an app and a file in order.", items: ["The app lives in storage (the pantry)", "You open it and it is copied into RAM (the table)", "You work, and your edits exist only in RAM", "You hit Save and it is copied back to storage", "You close the app and it is cleared off the table"], hint: "Steps 1 to 6 under The complete journey." },
          { t: "match", q: "Match each drive to how it stores data.", pairs: [["HDD", "A spinning disk read by a moving arm with a read/write head"], ["SSD", "Electronically, with no moving parts"]], hint: "The two cards under Storage." },
          { t: "mc", q: "The power goes out while you have an unsaved paragraph. What happens to it?", c: "It disappears, because it was only in RAM", w: ["It is saved automatically to the SSD", "It is saved on the motherboard", "It waits until the power comes back"], hint: "The red box after the journey." },
          { t: "mc", q: "What does \"running slow because too many tabs are open\" mean in terms of the table?", c: "The table (RAM) is full and things must be cleared to make room", w: ["The pantry has run out of the food that the counter needs", "The CPU is too cold", "The BIOS failed"], hint: "The paragraph under the table sizes." }
        ] },
      { h: "BIOS", links: [N],
        read: "<p>Read <b>BIOS: the test that runs before anything else</b>.</p>",
        items: [
          { t: "text", q: "What do the letters in POST stand for? Type the first word only.", a: ["power-on", "power on"], re: "power", hint: "The first paragraph of the BIOS section.", ph: "First word" },
          { t: "text", q: "What is the modern version of the BIOS called?", a: ["uefi"], hint: "The second paragraph.", ph: "Four letters" },
          { t: "mc", q: "The notes say not every boot problem comes from the self-test. What else can stop a computer from starting?", c: "A damaged operating system or a failing drive", w: ["Too many browser tabs that were left open overnight", "A full RAM table", "A cooler fan"], hint: "End of the BIOS section." }
        ] },
      { h: "Symptoms, spec sheets and misconceptions", links: [N],
        read: "<p>Read <b>02: Common Misconceptions</b>, <b>03: Reading a Real Spec Sheet</b> and <b>04: Everyday Examples</b>.</p>",
        items: [
          { t: "match", q: "Match each symptom to the part behind it.", pairs: [["Fans loud and laptop hot during a game", "Cooling system"], ["An old laptop takes 3 minutes to boot", "Storage (an HDD)"], ["A game looks choppy but the CPU seems fine", "GPU"], ["Closing browser tabs makes everything faster", "RAM"]], hint: "The five Everyday Examples." },
          { t: "mc", q: "In the Facebook Marketplace listing, what is <code>1tb hdd + 256gb ssd</code>?", c: "Two storage drives: an HDD and an SSD", w: ["One single very large SSD drive", "A CPU and a GPU working together as a pair of brains", "A network card for the Wi-Fi signal"], hint: "The Marketplace listing breakdown." },
          { t: "mc", q: "Why does the notes say \"more RAM always makes it faster\" is a misconception?", c: "It only helps if RAM was the bottleneck", w: ["More RAM always makes the computer slower", "RAM does nothing for how fast it runs", "Only the SSD matters for how fast it runs"], hint: "First misconception." },
          { t: "write", q: "In your own words, explain the difference between RAM and storage using the counter and the pantry. (2 to 3 sentences)", min: 25, kw: [["ram", "counter", "table"], ["storage", "pantry", "ssd", "hdd"], ["temporary", "wiped", "permanent", "power", "save"]], need: 3, hint: "RAM is temporary working space; storage keeps things when the power is off." }
        ] }
    ]
  },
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
