// Lesson 9.3: Operating Systems Beyond the Desktop.  Notes: ist/unit-4/mobile-os-notes.html
const N = { label: "Open the OS Beyond the Desktop notes", href: "../unit-4/mobile-os-notes.html" };
export default {
  id: "9.3", title: "Operating Systems Beyond the Desktop", back: "../unit-4/index.html",
  w: { pts: 50,
    intro: "You will go through the Operating Systems Beyond the Desktop notes one part at a time. You need 100% to open the assignment, and you can check as many times as you like.",
    steps: [
      { h: "The OS moved to your pocket", links: [N], read: "<p>Open the notes and read <b>00: The OS Moved to Your Pocket</b>.</p>",
        items: [
          { t: "order", q: "Put these events in order.", items: ["iPhone and iOS (2007)", "The first Android phone (2008)", "The first Chromebooks (2011)"], hint: "The timeline." },
          { t: "match", q: "Match each OS to what it is built on or runs on.", pairs: [["iOS", "iPhone only, with Unix roots like macOS"], ["Android", "Many brands, on the Linux kernel"], ["ChromeOS", "Chromebooks, on the Linux kernel"]], hint: "The comparison table." },
          { t: "mc", q: "About how many of every 10 smartphones worldwide run Android?", c: "Roughly 7", w: ["Roughly 2", "Roughly 5", "Roughly 10"], hint: "The paragraph under the table." },
          { t: "mc", q: "Why do many American students think iPhones are the default?", c: "In the U.S. the split is close to even", w: ["iPhones run on every network", "Android is not sold in the U.S.", "iPhones were invented first everywhere"], hint: "Same paragraph." }
        ] },
      { h: "What OS is hiding in there?", links: [N], read: "<p>Read <b>01: What OS Is Hiding in There?</b> and tap each device.</p>",
        items: [
          { t: "match", q: "Match each device to its OS.", pairs: [["Apple Watch", "watchOS"], ["Samsung smart TV", "Tizen"], ["Nintendo Switch", "Horizon OS"], ["PlayStation 5", "A FreeBSD-based system"], ["A Tesla's touchscreen", "A custom Linux-based system"]], hint: "The six cards." },
          { t: "mc", q: "What does the notes call game consoles?", c: "Computers wearing a costume", w: ["Phones that have very large screens and keyboards", "Calculators", "Televisions"], hint: "The Nintendo Switch card." }
        ] },
      { h: "Where OSes are headed", links: [N], read: "<p>Read <b>02: Where Operating Systems Are Headed</b>.</p>",
        items: [
          { t: "match", q: "Match each trend to what it means.", pairs: [["Cloud-first", "The OS becomes a doorway, not a warehouse"], ["AI built in", "Assistants like Copilot and Gemini move into the OS"], ["Everything gets one", "Wearables, cars and TVs run purpose-built operating systems"], ["Updates over the air", "Devices improve after you buy them, so update security matters"]], hint: "The four trend cards." },
          { t: "write", q: "In your own words, explain the closing idea: \"The OS didn't disappear, it multiplied.\" (2 to 3 sentences)", min: 25, kw: [["os", "operating system"], ["everywhere", "everything", "phone", "watch", "car", "tv", "devices"], ["chip", "manage", "six jobs", "same jobs", "multiplied"]], need: 3, hint: "Wherever there is a chip that needs managing, an OS manages it." }
        ] }
    ] },
  a: { pts: 100, company: "Roku", color: "#6F1AB1",
    tagline: "You are a platform-team intern. Your team builds software for streaming devices and needs to know what runs inside everyday products.",
    from: "Kai Nakamura, Platform Team", subject: "Name the OS inside these five devices",
    email: "<p>Hi, any device with a screen, a chip and updates has an operating system. Identify what runs in each device below. This is a classroom simulation, so the questions are practice.</p>",
    steps: [
      { h: "Identify the OS", read: "<p>Match each device to its OS.</p>",
        items: [
          { t: "match", q: "Match each device to its OS.", pairs: [["The school Chromebook", "ChromeOS"], ["An Apple Watch", "watchOS"], ["A Samsung smart TV", "Tizen"], ["A Nintendo Switch", "Horizon OS"]], why: "Each device has its own operating system." },
          { t: "mc", q: "Which is built on the Linux kernel?", c: "Android", w: ["iOS", "watchOS", "Horizon OS"], why: "Android and ChromeOS use the Linux kernel; iOS has Unix roots like macOS." }
        ] },
      { h: "Trends", read: "<p>Pick the trend each example shows.</p>",
        items: [
          { t: "match", q: "Match each example to the trend.", pairs: [["A car gets new features overnight through the internet", "Updates over the air"], ["Windows ships with Copilot", "AI built in"], ["A whole desktop streams from a server to any screen", "Cloud-first"]], why: "Each is one of the four trends in the notes." }
        ] },
      { h: "Explain it", read: "<p>Write a short note for the team.</p>",
        items: [{ t: "write", q: "Explain why Android and ChromeOS both feel different from desktop Linux even though they share the Linux kernel. (2 to 3 sentences)", min: 30, kw: [["kernel", "linux"], ["different", "own", "apps", "interface", "built on", "system"], ["android", "chromeos", "chrome"]], need: 3, why: "Same kernel, different system on top: different apps, interface and goals." }] }
    ] }
};
