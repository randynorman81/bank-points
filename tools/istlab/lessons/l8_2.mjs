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
    pts: 100, company: "Apple", color: "#555555",
    tagline: "You are a first-day Genius at the Apple Store. The drawer of mystery cables is your whole world.",
    from: "Priya Natarajan, Genius Bar Manager", subject: "The cable drawer and the five weirdest questions of the day",
    email: "<p>Welcome to the Genius Bar. A box of cables fell off a shelf and now nobody knows what is what. While you sort them, customers will keep asking you questions about ports and wireless.</p><p>I need you to be quick and right. If a customer pays with a phone and it fails, the line behind them gets angry. This is a classroom simulation, so the customers are made up.</p>",
    steps: [
      { h: "Sort the cable drawer",
        read: "<p>Match the right plug to the right device.</p>",
        items: [
          { t: "match", q: "Match each device to the port it uses.", pairs: [["A new iPhone 15", "USB-C"], ["A PS4 controller", "Micro-USB"], ["A laptop connecting to a TV", "HDMI"], ["An older office printer", "USB-B"]], why: "USB-C is the small reversible oval. Micro-USB is older. HDMI is for video to a screen. USB-B is the chunky plug for big stationary devices." },
          { t: "mc", q: "A customer says: \"This cheap tablet charges slowly and will not show video, but it has a USB-C port.\" What is going on?", c: "Not every USB-C port supports every feature", w: ["USB-C ports can only ever carry power", "The tablet's port is the wrong shape for the plug", "HDMI is the only cable that charges devices"], why: "The shape is the same on every device, but cheaper ports may only charge. The cable fits, yet the port does not do every trick." }
        ] },
      { h: "Wireless or cable?",
        read: "<p>Customers ask which wireless technology to use.</p>",
        items: [
          { t: "match", q: "Match each situation to the best technology.", pairs: [["Wireless earbuds for a workout", "Bluetooth"], ["Pay for lunch by tapping a phone", "NFC"], ["Stream a movie on a phone", "Wi-Fi"], ["Link a wireless keyboard to a laptop", "Bluetooth"]], why: "Bluetooth links nearby devices at low power. NFC only works within a few inches. Wi-Fi reaches the internet at high speed." },
          { t: "mc", q: "A customer says: \"My Bluetooth speaker is fine in my room, but it cuts out in the next room.\" What is the best explanation?", c: "Bluetooth has a short range of roughly thirty feet", w: ["Bluetooth must connect to the internet to work", "Speakers can only ever work in one room", "Wi-Fi is the only wireless that passes through walls"], why: "Bluetooth has a short range and does not pass well through walls and bodies. It is built for nearby devices." }
        ] },
      { h: "The tap that worries people",
        read: "<p>A nervous customer asks about tap to pay.</p>",
        items: [
          { t: "order", q: "Put a tap to pay in order, from first to last.", items: ["You hold the phone near the terminal", "The phone confirms it is really you", "A one-time token is sent, not your card number", "The terminal approves the payment"], why: "Face ID or a passcode comes first, and the token means even the store never sees your real number." },
          { t: "num", q: "About how many inches is the range of NFC?", a: 4, tol: 0, why: "NFC works within about 4 inches, which is part of why it is hard to snoop on." },
          { t: "write", q: "A customer worries that tapping a phone is less safe than swiping a card. Write a short answer for them. Use two reasons from the notes.", min: 45, kw: [["token", "one-time", "not your card number", "card number"], ["range", "close", "inches", "short", "nobody can read"], ["face id", "touch id", "passcode", "confirms", "you"]], need: 3, why: "Strong answers mention the one-time token, the very short range, and that the phone confirms it is you first." }
        ] }
    ]
  }
};
