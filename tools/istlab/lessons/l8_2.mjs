// Lesson 8.2: Peripheral Devices.  Notes: ist/unit-3/ports-bluetooth-nfc-notes.html
const N = { label: "Open the Ports, Bluetooth and NFC notes", href: "../unit-3/ports-bluetooth-nfc-notes.html" };
export default {
  id: "8.2", title: "Peripheral Devices", back: "../unit-3/index.html",
  w: {
    pts: 50,
    intro: "You will go through the Ports, Bluetooth and NFC notes one part at a time. You need 100% to open the assignment, and you can check as many times as you like.",
    steps: [
      { h: "What cables do", links: [N],
        read: "<p>Open the notes and read <b>00: What Cables Actually Do</b>.</p>",
        items: [
          { t: "multi", q: "Which two jobs does every cable do, according to the notes?", c: ["Move power", "Move data"], w: ["Cool the device", "Store files"], hint: "The second paragraph of part 00." },
          { t: "match", q: "Match each cable to its job.", pairs: [["USB", "The all-purpose cable: power and data"], ["HDMI", "One job: video and audio from a source to a screen"]], hint: "The two cards at the top." },
          { t: "mc", q: "Which can carry meaningful power?", c: "USB, a huge part of what it does", w: ["HDMI, which is mainly a charger", "Both equally", "Neither"], hint: "The USB and HDMI comparison table." }
        ] },
      { h: "Four shapes, four jobs", links: [N],
        read: "<p>Read <b>01: Four Shapes, Four Jobs</b> and <b>02: The Big Picture and Real Devices</b>.</p>",
        items: [
          { t: "match", q: "Match each plug to its description.", pairs: [["USB-A", "The flat rectangle that fits only one way"], ["USB-B", "The chunky, almost square plug for printers"], ["USB-C", "The small, reversible oval"], ["HDMI", "A flat, six-sided trapezoid for screens"]], hint: "Part 01." },
          { t: "num", q: "In what year was the original USB-A plug invented, according to the notes?", a: 1996, hint: "The USB-A card." },
          { t: "match", q: "Match each device to the port it uses.", pairs: [["iPhone 15 and later", "USB-C"], ["Older iPhones (2012 to 2023)", "Lightning"], ["PS4 and Xbox One controllers", "Micro-USB"], ["A console to a TV", "HDMI"]], hint: "The real-devices table." },
          { t: "mc", q: "What is the catch with USB-C?", c: "Same shape everywhere, but not every port does every trick", w: ["It only works when it is plugged in one way up", "It cannot charge a phone or a laptop, and it is only for data", "It only carries video and never any other data"], hint: "The USB-C card." }
        ] },
      { h: "Bluetooth", links: [N],
        read: "<p>Read <b>03: Bluetooth: The Story Behind the Name</b> through the Bluetooth versus Wi-Fi table.</p>",
        items: [
          { t: "mc", q: "Who was Bluetooth named after?", c: "King Harald \"Bluetooth\" Gormsson, a Viking king", w: ["A tooth-whitening company from the 1990s", "An engineer who was named Blue at Intel", "A Norse god who was said to watch over all wires and cables"], hint: "The Why Bluetooth box." },
          { t: "mc", q: "What does the Bluetooth logo combine?", c: "Two Nordic runes for H and B, the king's initials", w: ["A blue tooth shape joined to a plug shape", "The two letters B and T put together", "A Viking helmet with two curved horns on it, drawn as the logo"], hint: "The logo section." },
          { t: "match", q: "Match each feature to Bluetooth or Wi-Fi.", pairs: [["Connects two nearby devices to each other", "Bluetooth"], ["Connects devices to the internet", "Wi-Fi"], ["Very low power use", "Bluetooth"].slice(0, 1) && ["Needs a router", "Wi-Fi"]], hint: "The Bluetooth versus Wi-Fi table." }
        ].slice(0, 2).concat([
          { t: "mc", q: "Which can Bluetooth NOT do?", c: "Stream HD video or reach the internet itself", w: ["Stream audio to a pair of earbuds", "Connect a keyboard to a computer", "Stay paired with a device it knows"], hint: "The What Bluetooth CAN'T Do list." }
        ]) },
      { h: "NFC", links: [N],
        read: "<p>Read <b>04: NFC</b> and <b>05: Bluetooth vs. NFC</b>.</p>",
        items: [
          { t: "num", q: "NFC works only within about how many inches?", a: 4, hint: "The first paragraph of part 04." },
          { t: "mc", q: "What does Apple Pay send instead of your real card number?", c: "A one-time token", w: ["Your phone number", "A photo of your card", "Your passcode"], hint: "The three bullets under Apple Pay." },
          { t: "mc", q: "Why is the short range part of NFC's security?", c: "Nobody can read the token from across a room", w: ["It uses an extremely long secret password that changes at every tap", "It only works at night when it is dark", "It is encrypted by the Wi-Fi network nearby"], hint: "Third bullet." },
          { t: "match", q: "Match each technology to its range.", pairs: [["Bluetooth", "Up to about 30 feet"], ["NFC", "Under 4 inches"]], hint: "The head-to-head table." },
          { t: "write", q: "In your own words, explain why Bluetooth and NFC are not competitors. (2 to 3 sentences)", min: 25, kw: [["bluetooth"], ["nfc"], ["different", "problem", "job", "range", "together"]], need: 3, hint: "Say they solve different problems and often work together." }
        ] }
    ]
  },
  a: {
    pts: 100, company: "Apple", color: "#1d1d1f",
    tagline: "You are a Genius Bar intern. Customers ask which cable or wireless technology they need.",
    from: "Maya Chen, Genius Bar Lead", subject: "Five customer questions about connecting things",
    email: "<p>Hi, customers keep asking what to plug in or which wireless technology to use. Answer from what you know. This is a classroom simulation, so the customers are made up.</p>",
    steps: [
      { h: "Which port?", read: "<p>Pick the right port or cable for each need.</p>",
        items: [
          { t: "match", q: "Match each need to the best choice.", pairs: [["Connect a laptop to a TV", "HDMI"], ["Connect an older printer", "USB-B"], ["Charge a modern phone and move files", "USB-C"], ["Plug in a flash drive on a desktop", "USB-A"]], why: "HDMI is for screens, USB-B for stationary devices like printers, USB-C is the modern do-everything port, USB-A the classic rectangle." },
          { t: "mc", q: "A customer tries to charge a phone with an HDMI cable. What do you tell them?", c: "HDMI carries video, not meaningful power", w: ["HDMI charges a phone faster than a USB cable does", "HDMI only charges Apple phones", "It will work if you flip it"], why: "HDMI is a video cable, not a charger." }
        ] },
      { h: "Which wireless?", read: "<p>Choose Bluetooth, NFC or Wi-Fi.</p>",
        items: [
          { t: "match", q: "Match each situation to the right technology.", pairs: [["Streaming a movie on a phone", "Wi-Fi"], ["Connecting wireless earbuds", "Bluetooth"], ["Paying at a checkout by holding the phone close", "NFC"]], why: "Wi-Fi reaches the internet, Bluetooth links nearby devices, NFC needs a tap." },
          { t: "mc", q: "A customer worries that tap to pay shares their card number. What is the best answer?", c: "A one-time token is sent instead, and the short range limits who can read it", w: ["Your card number is sent in plain text", "Your card number is sent only over Bluetooth to the terminal", "Tap to pay never uses the phone"], why: "Apple Pay swaps the card number for a one-time token and the range is about 4 inches." }
        ] },
      { h: "Write the answer", read: "<p>Write the reply to a customer who asks, \"Isn't Bluetooth just Wi-Fi?\"</p>",
        items: [{ t: "write", q: "Write two or three sentences comparing Bluetooth and Wi-Fi by job, range and speed.", min: 30, kw: [["bluetooth"], ["wi-fi", "wifi", "internet", "router"], ["range", "feet", "speed", "slow", "fast", "power", "nearby"]], need: 3, why: "Bluetooth links two nearby devices at low speed and low power; Wi-Fi reaches the internet through a router, faster and farther." }] }
    ]
  }
};
