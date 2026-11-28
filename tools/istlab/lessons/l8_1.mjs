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
    tagline: "You are a Geek Squad intern. Customers describe symptoms and you name the part that is most likely behind them.",
    from: "Dana Whitfield, Geek Squad Lead", subject: "Five customers, five symptoms",
    email: "<p>Hi, customers bring in computers and tell us what is wrong. For each one I need the most likely part, and I need you to read a couple of spec sheets. This is a classroom simulation, so the customers and listings are made up.</p>",
    steps: [
      { h: "Name the part", read: "<p>Match each symptom to the part most likely behind it.</p>",
        items: [
          { t: "match", q: "Match each customer's complaint to the part.", pairs: [["\"My gaming laptop sounds like a jet and is burning hot.\"", "Cooling system"], ["\"My old laptop takes three minutes just to start.\"", "Storage, probably an HDD"], ["\"The game is choppy but the processor barely works.\"", "GPU"], ["\"Everything is faster after I close my tabs.\"", "RAM"]], why: "Each symptom points to the job of one part." },
          { t: "mc", q: "A customer's screen stays completely blank at power-on, with not even a logo. What does it mean?", c: "Something failed at the start, before the OS loaded", w: ["The operating system is simply too new for it", "The SSD in the computer is much too fast", "The GPU in the computer is far too powerful for the screen to use"], why: "Blank at power-on points at the start of the boot: BIOS, RAM, GPU, power supply, motherboard or a loose cable." }
        ] },
      { h: "Read the spec sheet", read: "<p>A seller lists: \"Selling my old gaming pc. i5 9600k, 16gb ram, 1tb hdd + 256gb ssd, gtx 1660.\"</p>",
        items: [
          { t: "match", q: "Match each piece of the listing to the part.", pairs: [["i5 9600k", "CPU"], ["16gb ram", "RAM"], ["1tb hdd + 256gb ssd", "Storage (two drives)"], ["gtx 1660", "GPU"]], why: "The vocabulary is what lets you find the specs inside a casual sentence." }
        ] },
      { h: "Explain it to the customer", read: "<p>A customer lost an unsaved essay in a power cut. Write the explanation.</p>",
        items: [
          { t: "mc", q: "Where was the unsaved essay when the power failed?", c: "Only in RAM, which is wiped when power is off", w: ["In the SSD, which is wiped when power is off", "In the BIOS", "In the cooling system, which is cleared when the fans stop"], why: "RAM is temporary; only what you saved to storage survives." },
          { t: "write", q: "Write two or three sentences for the customer: where unsaved work lives, why it was lost, and one habit that prevents it.", min: 30, kw: [["ram", "memory", "counter", "table"], ["lost", "wiped", "disappear", "temporary", "power"], ["save", "ctrl+s", "storage"]], need: 3, why: "A good answer says unsaved work lives only in RAM, power loss wipes it, and saving writes it to storage." }
        ] }
    ]
  }
};
