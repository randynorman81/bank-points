/* Notes for the v6 course, Unit 6: Networking and Communication. Rendered by ../../notes-engine.js */
(function () {
  var D = (window.NOTES_DATA = window.NOTES_DATA || {});

  var OSI_SVG = '<svg viewBox="0 0 520 300" role="img" aria-label="OSI model: seven layers from Application at the top to Physical at the bottom"><g font-size="13"><rect x="60" y="8" width="400" height="34" rx="6" fill="#151A24" stroke="#5FD8DF" stroke-width="2"/><text x="260" y="30" fill="#EAEFF6" text-anchor="middle">7 Application: apps (web, email)</text><rect x="60" y="48" width="400" height="34" rx="6" fill="#151A24" stroke="#5FD8DF" stroke-width="2"/><text x="260" y="70" fill="#EAEFF6" text-anchor="middle">6 Presentation: format, encryption</text><rect x="60" y="88" width="400" height="34" rx="6" fill="#151A24" stroke="#5FD8DF" stroke-width="2"/><text x="260" y="110" fill="#EAEFF6" text-anchor="middle">5 Session: open and close a conversation</text><rect x="60" y="128" width="400" height="34" rx="6" fill="#151A24" stroke="#FDD877" stroke-width="2"/><text x="260" y="150" fill="#EAEFF6" text-anchor="middle">4 Transport: TCP, UDP, ports</text><rect x="60" y="168" width="400" height="34" rx="6" fill="#151A24" stroke="#FDD877" stroke-width="2"/><text x="260" y="190" fill="#EAEFF6" text-anchor="middle">3 Network: IP addresses, routing</text><rect x="60" y="208" width="400" height="34" rx="6" fill="#151A24" stroke="#FCA5A5" stroke-width="2"/><text x="260" y="230" fill="#EAEFF6" text-anchor="middle">2 Data Link: MAC addresses, frames</text><rect x="60" y="248" width="400" height="34" rx="6" fill="#151A24" stroke="#FCA5A5" stroke-width="2"/><text x="260" y="270" fill="#EAEFF6" text-anchor="middle">1 Physical: wire, light, radio</text></g></svg>';

  var PACKET_SVG = '<svg viewBox="0 0 520 120" role="img" aria-label="A packet: header with source and destination addresses, then the data"><rect x="10" y="20" width="200" height="60" rx="6" fill="#151A24" stroke="#5FD8DF" stroke-width="2"/><text x="110" y="46" font-size="13" fill="#EAEFF6" text-anchor="middle">Header</text><text x="110" y="66" font-size="11" fill="#B7C3D4" text-anchor="middle">from, to, length</text><rect x="210" y="20" width="300" height="60" rx="6" fill="#151A24" stroke="#FDD877" stroke-width="2"/><text x="360" y="46" font-size="13" fill="#EAEFF6" text-anchor="middle">Data</text><text x="360" y="66" font-size="11" fill="#B7C3D4" text-anchor="middle">the message piece</text></svg>';

  var HANDSHAKE_SVG = '<svg viewBox="0 0 520 210" role="img" aria-label="TCP three-way handshake: SYN, SYN-ACK, ACK, then data"><text x="60" y="18" font-size="13" fill="#EAEFF6" text-anchor="middle">Client</text><text x="460" y="18" font-size="13" fill="#EAEFF6" text-anchor="middle">Server</text><path d="M60 30 V200 M460 30 V200" stroke="#3A4658" stroke-width="2" stroke-dasharray="4 4"/><path d="M60 55 H460" stroke="#5FD8DF" stroke-width="2.5"/><text x="260" y="48" font-size="12" fill="#B7C3D4" text-anchor="middle">1. SYN (I want to connect)</text><path d="M460 90 H60" stroke="#FDD877" stroke-width="2.5"/><text x="260" y="84" font-size="12" fill="#B7C3D4" text-anchor="middle">2. SYN-ACK (ok, I agree)</text><path d="M60 125 H460" stroke="#5FD8DF" stroke-width="2.5"/><text x="260" y="118" font-size="12" fill="#B7C3D4" text-anchor="middle">3. ACK (connected)</text><text x="260" y="170" font-size="12" fill="#34D399" text-anchor="middle">data can now flow both ways</text></svg>';

  var BUS_SVG = '<svg viewBox="0 0 520 190" role="img" aria-label="I2C: one master and two slaves share SDA and SCL wires, each slave has its own address"><rect x="20" y="70" width="130" height="60" rx="8" fill="#151A24" stroke="#5FD8DF" stroke-width="2"/><text x="85" y="96" font-size="13" fill="#EAEFF6" text-anchor="middle">Master (Pico)</text><text x="85" y="116" font-size="11" fill="#B7C3D4" text-anchor="middle">starts every message</text><rect x="350" y="20" width="150" height="50" rx="8" fill="#151A24" stroke="#FDD877" stroke-width="2"/><text x="425" y="50" font-size="13" fill="#EAEFF6" text-anchor="middle">Slave, address 0x3C</text><rect x="350" y="120" width="150" height="50" rx="8" fill="#151A24" stroke="#FDD877" stroke-width="2"/><text x="425" y="150" font-size="13" fill="#EAEFF6" text-anchor="middle">Slave, address 0x68</text><path d="M150 85 H350" stroke="#8B9AAE" stroke-width="2.5"/><text x="250" y="78" font-size="11" fill="#B7C3D4" text-anchor="middle">SDA (data)</text><path d="M150 105 H350" stroke="#8B9AAE" stroke-width="2.5" stroke-dasharray="6 4"/><text x="250" y="124" font-size="11" fill="#B7C3D4" text-anchor="middle">SCL (clock)</text></svg>';

  D["6.1"] = {
    id: "6.1", lessonFile: "6-1.html", codehs: "Unit 6: Networking and Communication",
    title: "Addresses: MAC, IP, Private and Public", tags: ["Lesson 6.1"],
    deck: "Every device on a network has at least two addresses. One is burned in at the factory. The other is assigned by the network. Knowing which is which explains a lot about how data finds its way.",
    sections: [
      { h: "The case", b: [
        ["p", "Albert Gonzalez led a ring that stole huge numbers of payment card records from retailers, including TJX. Part of the method was driving around looking for weakly protected store Wi-Fi. Gonzalez was sentenced to 20 years in federal prison in 2010."],
        ["p", "Every device that joins a network can be found by its addresses. The first lesson of this unit is how those addresses work."]
      ]},
      { h: "MAC address", b: [
        ["p", "A MAC address is a 48-bit address that the manufacturer gives a network interface. It is written as six pairs of hex digits, such as 3C:22:FB:9A:01:7E. It identifies the device on its local network segment."],
        ["p", "A MAC address stays with the hardware. It does not change when you move to another building, which is why it is used to find a device on the same local network."]
      ]},
      { h: "IP address", b: [
        ["p", "An IPv4 address is 32 bits, written as four numbers from 0 to 255, such as 192.168.1.20. It identifies where a device is on a network, and it can change when the device moves."],
        ["p", "A subnet mask such as 255.255.255.0 splits the address into a network part and a device part. Devices with the same network part can talk directly."],
        ["svg", '<svg viewBox="0 0 520 130" role="img" aria-label="IPv4 address split into network and host parts with a subnet mask"><rect x="20" y="30" width="480" height="40" rx="6" fill="#151A24" stroke="#5FD8DF" stroke-width="2"/><text x="20" y="22" font-size="12" fill="#B7C3D4">IP address   192 . 168 . 1 . 20</text><rect x="20" y="78" width="360" height="30" rx="6" fill="#151A24" stroke="#FDD877" stroke-width="2"/><text x="200" y="98" font-size="12" fill="#EAEFF6" text-anchor="middle">network part (192.168.1)</text><rect x="380" y="78" width="120" height="30" rx="6" fill="#151A24" stroke="#FCA5A5" stroke-width="2"/><text x="440" y="98" font-size="12" fill="#EAEFF6" text-anchor="middle">device (20)</text></svg>', "With mask 255.255.255.0, the first three numbers name the network and the last number names the device."]
      ]},
      { h: "Private and public", b: [
        ["p", "Some IP ranges are private. They are used inside homes and schools and are not routed on the public internet: 10.0.0.0 to 10.255.255.255, 172.16.0.0 to 172.31.255.255, and 192.168.0.0 to 192.168.255.255."],
        ["p", "Every other address is public and can be reached from anywhere. Your home router has one public address that the whole house shares. Lesson 6.4 explains how."],
        ["predict", { q: "Which address is private?", code: "A: 8.8.8.8\nB: 192.168.1.20\nC: 142.250.72.14", lang: "py", opts: ["A", "B", "C"], ans: 1, why: "192.168.x.x is a private range. The others are public addresses on the internet." }],
        ["hint", "Look up your own device's IP address on your home Wi-Fi. Is it private? What range is it in?"]
      ]}
    ]
  };

  D["6.2"] = {
    id: "6.2", lessonFile: "6-2.html", codehs: "Unit 6: Networking and Communication",
    title: "The OSI Model", tags: ["Lesson 6.2"],
    deck: "Network communication is split into seven layers. Each layer does one job and trusts the layers below it. The model gives engineers a shared vocabulary for finding problems.",
    sections: [
      { h: "Seven layers", b: [
        ["svg", OSI_SVG, "The OSI model, from the top (Application) to the bottom (Physical). Data goes down the stack on the sending device and up the stack on the receiving device."],
        ["p", "Layer 1 is the wire or radio. Layer 2 moves frames between devices on the same network using MAC addresses. Layer 3 routes packets between networks using IP addresses. Layer 4 sets up the conversation and the port."],
        ["p", "Memory aid, from the bottom up: Please Do Not Throw Sausage Pizza Away. Or from the top down: All People Seem To Need Data Processing."]
      ]},
      { h: "Order it", b: [
        ["order", { q: "Put the layers in order from the bottom (1) to the top (7).", lines: ["Physical", "Data Link", "Network", "Transport", "Session", "Presentation", "Application"], why: "The bottom layer carries the bits. The top layer is what the app sees.", hint: "The physical wire is the bottom layer. The app that you use is the top layer." }]
      ]},
      { h: "Layers at work", b: [
        ["table", ["Layer", "Job", "Example"], [["7 Application", "the app", "a web browser"], ["4 Transport", "port and reliability", "TCP port 443"], ["3 Network", "routing", "IP 192.168.1.20"], ["2 Data Link", "local delivery", "MAC address"], ["1 Physical", "bits on the medium", "Wi-Fi radio"]]],
        ["hint", "When a web page fails to load, which layer is the first you would check? Give a reason from the table."]
      ]}
    ]
  };

  D["6.3"] = {
    id: "6.3", lessonFile: "6-3.html", codehs: "Unit 6: Networking and Communication",
    title: "DNS: From Names to Addresses", tags: ["Lesson 6.3"],
    deck: "People remember names. Computers route by numbers. DNS, the Domain Name System, translates one into the other.",
    sections: [
      { h: "What DNS does", b: [
        ["p", "When you type a web address, your device asks a DNS server for the IP address that goes with the name. The server answers, and then your device connects to that IP address."],
        ["p", "DNS uses port 53. A query is a short message asking for a name, and the reply holds the IP address and how long to keep it in a cache."],
        ["p", "Many devices in your home and school use the DNS cache, so a repeated lookup is fast."]
      ]},
      { h: "The lookup", b: [
        ["order", { q: "Put these steps in the order a DNS lookup happens.", lines: ["Your device asks a DNS server for the name", "The DNS server returns an IP address", "Your device connects to that IP address", "Your browser loads the page"], why: "The name must become an address before the connection can happen.", hint: "Nothing can connect to an address until the device knows it." }]
      ]},
      { h: "Why it matters", b: [
        ["p", "A smart device in a home usually connects to a cloud server by name. If DNS fails, the device cannot find its server even if the internet is working. Many outages come from DNS, not from the network itself."],
        ["predict", { q: "A device can reach 8.8.8.8 but not www.example.com. Where is the most likely problem?", code: "", lang: "py", opts: ["The wire is broken", "DNS is failing", "The MAC address changed"], ans: 1, why: "The device reaches the IP address, so the network works. The name lookup is what fails." }]
      ]}
    ]
  };

  D["6.4"] = {
    id: "6.4", lessonFile: "6-4.html", codehs: "Unit 6: Networking and Communication",
    title: "Packets, Routers and NAT", tags: ["Lesson 6.4"],
    deck: "Data crosses the internet as packets. Routers pass each packet toward its destination, and NAT lets a whole home share one public address.",
    sections: [
      { h: "Packets", b: [
        ["p", "A message is cut into packets. Each packet has a header with the source address, the destination address, and its length, followed by a piece of the data."],
        ["svg", PACKET_SVG, "A packet: the header tells the network where it is going. The data is the piece of the message."],
        ["p", "Packets can take different paths and arrive out of order. The receiving device puts them back together."]
      ]},
      { h: "Routers", b: [
        ["p", "A router connects networks. It reads the destination IP address and forwards the packet to the next router that is closer to that address. Each router decides only the next step."],
        ["p", "A switch works inside one local network and sends frames by MAC address. A router works between networks and uses IP addresses."]
      ]},
      { h: "NAT", b: [
        ["p", "Network Address Translation (NAT) lets many private devices share one public IP address. The router keeps a table that maps each device and port to a public port, so replies come back to the right device."],
        ["order", { q: "Put these steps in order for a laptop at home loading a web page through NAT.", lines: ["The laptop sends a packet from its private IP", "The router changes the source to its public IP and a new port", "The packet reaches the web server", "The server replies to the router's public IP and port", "The router maps the reply back to the laptop"], why: "NAT rewrites the address on the way out and reverses it on the way back.", hint: "Replies always return to the router first, because it holds the public address." }],
        ["hint", "Why can a home router not just send a reply to a private address like 192.168.1.20 directly from the internet?"]
      ]}
    ]
  };

  D["6.5"] = {
    id: "6.5", lessonFile: "6-5.html", codehs: "Unit 6: Networking and Communication",
    title: "TCP, UDP, Ports and HTTPS", tags: ["Lesson 6.5"],
    deck: "Some conversations must be reliable, such as a payment. Others need to be fast, such as a live video. TCP and UDP are the two transport choices, and ports say which app gets the data.",
    sections: [
      { h: "TCP", b: [
        ["p", "TCP is connection-based and reliable. It sets up a connection with a three-way handshake, puts packets in order, and resends any that are lost."],
        ["svg", HANDSHAKE_SVG, "The TCP three-way handshake: SYN, SYN-ACK, ACK. Data can only flow after these three messages."],
        ["p", "TCP is used for web pages, email, and file transfer, where every byte must arrive."]
      ]},
      { h: "UDP", b: [
        ["p", "UDP sends packets with no handshake and no guarantee of delivery or order. It is faster and has less overhead."],
        ["p", "UDP is used for live video, voice calls, games, and DNS lookups. A lost packet of video is better skipped than waited for."]
      ]},
      { h: "Ports and HTTPS", b: [
        ["table", ["Port", "Service", "Protocol"], [["53", "DNS", "UDP or TCP"], ["80", "HTTP (plain web)", "TCP"], ["443", "HTTPS (secure web)", "TCP"], ["22", "SSH (remote login)", "TCP"]]],
        ["p", "HTTPS is HTTP with TLS encryption on top. The server proves who it is with a certificate, and the traffic cannot be read by anyone in between."],
        ["predict", { q: "A smart lock sends its open or closed status to a server every second, and a late packet is useless. Which transport fits best?", code: "", lang: "py", opts: ["TCP", "UDP"], ans: 1, why: "A stale status is not worth waiting for, so UDP's lack of retransmission is acceptable." }],
        ["hint", "For a bank payment, which transport would you pick, and why?"]
      ]}
    ]
  };

  D["6.6"] = {
    id: "6.6", lessonFile: "6-6.html", codehs: "Unit 6: Networking and Communication",
    title: "Wired and Wireless Networks", tags: ["Lesson 6.6"],
    deck: "Devices connect by cable or by radio. Each choice trades speed, range, power, and cost. Smart homes use several at once.",
    sections: [
      { h: "Wired", b: [
        ["p", "Ethernet cable is the most reliable link. It is fast, low-interference, and needs no battery, but it needs a wire to every device."]
      ]},
      { h: "Wireless choices", b: [
        ["table", ["Technology", "Range", "Power use", "Typical use"], [["Wi-Fi", "tens of meters", "high", "laptops, phones, video"], ["Bluetooth Low Energy (BLE)", "about 10 to 50 meters", "very low", "fitness trackers, beacons, locks"], ["Zigbee", "about 10 to 100 meters, mesh", "low", "smart home sensors and bulbs"], ["Z-Wave", "about 30 meters, mesh (around 900 MHz in the US)", "low", "smart home locks and switches"]]],
        ["p", "Wi-Fi is fast but uses a lot of power. BLE trades speed for long battery life. Zigbee and Z-Wave are built for many small devices sharing a home."],
        ["warn", "Ranges in the table are typical, not guaranteed. Walls, metal, and other devices reduce range."]
      ]},
      { h: "Mesh", b: [
        ["p", "In a mesh network, each device relays messages for its neighbors. If one device is removed, messages find another path. Zigbee and Z-Wave use this design, which extends range without a bigger router."],
        ["match", [["Wi-Fi", "fast radio for laptops and video"], ["BLE", "low-power radio that works on a small battery"], ["Mesh", "devices relay messages for each other"], ["Zigbee", "low-power, mesh, for smart home devices"]]]
      ]}
    ]
  };

  D["6.7"] = {
    id: "6.7", lessonFile: "6-7.html", codehs: "Unit 6: Networking and Communication",
    title: "Device Buses: Serial, I2C and SPI", tags: ["Lesson 6.7"],
    deck: "Chips inside a device talk over short buses. Some send one bit at a time; some use a shared clock. A master device starts every message.",
    sections: [
      { h: "Serial links", b: [
        ["p", "RS-232 is a single-ended serial link between two devices. It is simple but short, usually under about 15 meters."],
        ["p", "RS-422 uses two wires per signal, called differential, so it resists noise and reaches farther. It connects one sender to many receivers."],
        ["p", "RS-485 is also differential, but lets many devices share two wires in half-duplex. Industrial sensors often use RS-485 because it can run hundreds of meters and connect dozens of devices."],
        ["table", ["Standard", "Wires", "Devices", "Distance"], [["RS-232", "single-ended", "2", "about 15 m"], ["RS-422", "differential", "1 sender, many receivers", "about 1,200 m"], ["RS-485", "differential, shared", "many devices", "about 1,200 m"]]]
      ]},
      { h: "I2C", b: [
        ["p", "I2C uses two wires: SDA carries data and SCL carries the clock. The master device sends the clock and starts every message. Each slave has its own address, so many slaves share the same two wires."],
        ["svg", BUS_SVG, "I2C: one master and two slaves. Both slaves share SDA and SCL, and each answers to its own address."]
      ]},
      { h: "SPI", b: [
        ["p", "SPI uses four wires: a clock (SCLK), data out (MOSI), data in (MISO), and a chip select (CS) for each slave. It is fast and full-duplex, but needs more wires."],
        ["match", [["Master", "the device that starts every message and sends the clock"], ["Slave", "the device that answers when addressed"], ["SDA", "the I2C data wire"], ["CS", "the SPI wire that picks one slave"]]],
        ["hint", "Which is faster for a screen full of pixels: I2C or SPI? Which one needs fewer wires?"]
      ]}
    ]
  };

  D["6.8"] = {
    id: "6.8", lessonFile: "6-8.html", codehs: "Unit 6: Networking and Communication",
    title: "Unit Check: Troubleshooting a Connection", tags: ["Unit check"],
    deck: "This unit ends with a problem to solve. A device cannot reach its cloud server. Use the layers, addresses, and ports to find the cause.",
    sections: [
      { h: "The problem", b: [
        ["p", "A smart thermostat shows that it is offline, but the router's lights are on and a laptop on the same Wi-Fi reaches the internet."],
        ["p", "Work from the bottom up. Check the radio, then the IP address, then the name lookup, then the port. Record each check and its result."],
        ["order", { q: "Put the troubleshooting checks in a sensible order, from the bottom layer up.", lines: ["Check the Wi-Fi connection and signal", "Check the thermostat has a private IP address on the network", "Check DNS resolves the cloud server name", "Check the server is reachable on port 443"], why: "A problem at a lower layer breaks every layer above it.", hint: "Do not check a port before you know the device has an address and can resolve names." }],
        ["hint", "Your report should name the layer where the problem is, the test that proved it, and the fix."]
      ]},
      { h: "Check yourself", b: [
        ["match", [["OSI layer 3", "routing with IP addresses"], ["DNS", "turns names into IP addresses"], ["TCP", "reliable, connection-based transport"], ["NAT", "lets many private devices share one public IP"]]],
        ["p", "Explain, in your own words, why a device with a working Wi-Fi link can still fail to reach a server."]
      ]}
    ]
  };

  /* End-of-lesson text and quiz, built from each lesson's predict blocks. */
  Object.keys(D).forEach(function (k) {
    var L = D[k];
    if (!L.end) L.end = ["Lesson complete", "Submit your answers in Google Classroom."];
    if (!L.quiz) {
      L.quiz = [];
      L.sections.forEach(function (s) {
        s.b.forEach(function (b) {
          if (b[0] === "predict") {
            var p = b[1], q = p.q;
            if (p.code) q += "<br><code>" + p.code.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\n/g, "<br>") + "</code>";
            L.quiz.push([q, p.opts, p.ans, p.why]);
          }
        });
      });
    }
  });
})();
