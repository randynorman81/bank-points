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
