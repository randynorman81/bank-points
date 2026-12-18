"""Unit 6, lessons 6.7 and 6.8."""
from ec.dia import *
from ec.trace import auto_trace

def _uart():
    byte = 0x41; bits = [(byte >> i) & 1 for i in range(8)]
    x0, w, y_hi, y_lo = 66, 44, 50, 100
    seq = [("idle", 1), ("start", 0)] + [("d%d" % i, b) for i, b in enumerate(bits)] + [("stop", 1), ("idle", 1)]
    pts = []; x = x0
    for name, v in seq:
        y = y_hi if v else y_lo
        if pts and pts[-1][1] != y: pts.append((x, pts[-1][1]))
        pts.append((x, y)); x += w; pts.append((x, y))
    o = wire([(round(a, 1), b) for a, b in pts], ACC, 3)
    x = x0
    for name, v in seq:
        col = AMB if name in ("start", "stop") else (INK if name.startswith("d") else SOFT)
        o += label(x + w / 2, 128, name if not name.startswith("d") else str(v), col, 12, "middle", 700) + line(x, 36, x, 112, LINE, 1, True)
        x += w
    o += label(30, 56, "1", SOFT, 11, "middle", 400) + label(30, 106, "0", SOFT, 11, "middle", 400)
    o += label(320, 18, "0x41 ('A') sent least significant bit first at 9,600 baud (104 &micro;s per bit)", INK, 12, "middle", 700)
    o += label(320, 152, "10 bit-times for 8 bits of data: start, eight data bits, stop", SOFT, 11.5, "middle", 400)
    return panel(640, 168, "a UART frame carrying the letter A: idle high, a low start bit, eight data bits least significant first, a high stop bit", o)

BITS_TRACE = auto_trace("byte = 0x41\nbits = []\nfor i in range(8):\n    bits.append((byte >> i) & 1)\nprint(bits)",
    lambda ln, v, out: {0: "0x41 is 65 in decimal, which is 01000001 in binary: the letter 'A'.", 1: "A list to collect the bits as they would be sent.", 2: "A UART sends the least significant bit first, so start at bit 0.", 3: "Shift the byte right by i places and keep only the lowest bit.", 4: "Eight bits, lowest first: 1, 0, 0, 0, 0, 0, 1, 0."}.get(ln, ""))

DIAG_TRACE = auto_trace("results = {'link': True, 'ip': True, 'router': True, 'internet': True, 'dns': False, 'port': True}\norder = ['link', 'ip', 'router', 'internet', 'dns', 'port']\nfor test in order:\n    if not results[test]:\n        print('first failure:', test)\n        break",
    lambda ln, v, out: {0: "The results of six tests, run from the bottom of the stack upward. Only the DNS test failed.", 1: "Always test in this order: a failure low down hides everything above it.", 2: "Take the tests one at a time.", 3: "Did this test fail?", 4: "Report the first failure.", 5: "Stop. Fix this layer before looking at anything above it."}.get(ln, ""))

LESSON_67 = {
    "title": "Device Buses: Serial, I2C and SPI",
    "deck": "Inside a device, chips talk over short buses. Some send one bit at a time asynchronously, some share a clock, and some let many devices share two wires. Choosing a bus means trading pins, speed, distance and the number of devices.",
    "sections": [
        {"h": "Serial (UART): two wires, agreed timing", "b": [
            ["p", "A <b>UART</b> sends bytes one bit at a time on a single wire per direction (TX and RX), with <b>no shared clock</b>. Both ends agree in advance on the speed, the <b>baud rate</b> (bits per second), such as 9,600 or 115,200. The line idles HIGH. A byte begins with a low <b>start bit</b>, then eight data bits, <b>least significant first</b>, then a high <b>stop bit</b>. That is the common <b>8N1</b> format (8 data bits, no parity, 1 stop bit), which takes <b>10 bit-times for 8 bits of data</b>."],
            ["svg", _uart()],
            ["trace", BITS_TRACE],
            ["p", "<b>Worked example.</b> At 9,600 baud one bit lasts 1 &divide; 9,600 = 104 &micro;s. Sending 16 bytes takes 16 &times; 10 &divide; 9,600 = <b>16.7 ms</b>. The throughput is only 960 bytes per second, because 20% of the bits are framing. If the two ends are set to different baud rates, the receiver samples at the wrong moments and sees garbage, the commonest serial bug of all."],
            ["code", "py", "from machine import UART, Pin\n\nuart = UART(0, baudrate=9600, tx=Pin(0), rx=Pin(1))   # 8N1 by default\nuart.write(b'A')                                       # sends 0x41\nif uart.any():                                         # bytes waiting?\n    data = uart.read()"],
            ["predict", {"q": "How long does it take to send 100 bytes at 115,200 baud in 8N1 format?", "opts": ["About 8.7 ms", "About 87 ms", "About 870 ms"], "ans": 0, "why": "100 bytes x 10 bits = 1,000 bits, and 1,000 / 115,200 = 8.7 ms."}]
        ]},
        {"h": "RS-232, RS-422 and RS-485: the same bits, different wires", "b": [
            ["table", ["Standard", "Signalling", "Typical reach", "Devices", "Use"], [
                ["RS-232", "Single-ended, about &plusmn;3 to &plusmn;15 V", "about 15 m", "2 (point to point)", "Older PC ports, test equipment, some modems"],
                ["RS-422", "Differential (a pair per signal)", "about 1,200 m", "1 sender, up to 10 receivers", "Long one-way links"],
                ["RS-485", "Differential, two wires shared", "about 1,200 m at 100 kb/s; faster when shorter", "Up to 32 standard loads, more with newer parts", "Industrial sensors and controllers, building automation"]]],
            ["p", "<b>Differential signaling</b> sends the signal as the <i>difference</i> between two wires. Noise from a motor or a long cable reaches both wires almost equally, so the difference is unchanged. That is why RS-485 reaches a kilometer in a noisy factory where a single-ended line gives up at 15 m, and why the CAN bus in a car (lesson 8.2) works the same way. Protocols such as <b>Modbus RTU</b> run on top of RS-485 to give each device an address."]
        ]},
        {"h": "I<sup>2</sup>C: two wires, many devices", "b": [
            ["p", "<b>I<sup>2</sup>C</b> (Inter-Integrated Circuit) connects many chips with just two wires: <b>SDA</b> (data) and <b>SCL</b> (clock). One <b>controller</b> (master) drives the clock; each <b>target</b> (slave) has a 7-bit <b>address</b>. Both lines are <b>open-drain</b>: a device can only pull a line low, and <b>pull-up resistors</b> (commonly 4.7 k&Omega;) pull it high. Every byte is followed by an <b>acknowledge</b> bit, so a byte takes 9 clock pulses. Standard speed is 100 kHz, fast mode 400 kHz."],
            ["p", "<b>Worked example: time.</b> Reading 16 bytes from a device at 100 kHz means one address byte plus 16 data bytes, 17 bytes at 9 clocks each: 17 &times; 9 = 153 clocks = <b>about 1.53 ms</b>, plus the start and stop conditions. <b>Worked example: pull-up size.</b> The line rises through the pull-up resistor and the wiring's capacitance, with a rise time of about 0.85 &times; R &times; C. With 4.7 k&Omega; and 100 pF of wiring, it is 0.85 &times; 4,700 &times; 100 &times; 10<sup>&minus;12</sup> = <b>398 ns</b>, which is inside the 1,000 ns limit for 100 kHz but <i>over</i> the 300 ns limit for 400 kHz. For fast mode use a smaller pull-up, 2.2 k&Omega; gives 186 ns. The standard limits a bus to 400 pF in total."],
            ["code", "py", "from machine import I2C, Pin\n\ni2c = I2C(0, sda=Pin(0), scl=Pin(1), freq=400000)\nprint([hex(a) for a in i2c.scan()])         # addresses that answered, e.g. ['0x76']\n\ndata = i2c.readfrom_mem(0x76, 0xD0, 1)      # read 1 byte from register 0xD0 of the device at 0x76"],
            ["predict", {"q": "Two I2C chips on the same bus both have the fixed address 0x68. What happens?", "opts": ["They conflict, because every device on a bus needs a unique address", "They work normally", "The faster one wins"], "ans": 0, "why": "I2C addressing is by address only, so two devices with the same address answer at the same time and corrupt each other."}],
            ["predict", {"q": "Why does an I2C bus need pull-up resistors?", "opts": ["Devices can only pull the lines low, so something must pull them high", "To slow the clock", "To provide the address"], "ans": 0, "why": "The lines are open-drain, so the HIGH level comes from the pull-up resistors."}]
        ]},
        {"h": "SPI: four wires, speed", "b": [
            ["p", "<b>SPI</b> (Serial Peripheral Interface) trades wires for speed. A controller drives a clock (<b>SCK</b>) and sends data on <b>MOSI</b> while receiving on <b>MISO</b> at the same moment (full duplex), and each target has its own <b>chip-select</b> (CS) line, pulled low to talk to it. There are no addresses and no acknowledgements. Clock speeds of 1 to tens of MHz are routine, so 16 bytes at 1 MHz take 16 &times; 8 &divide; 1,000,000 = <b>128 &micro;s</b>, twelve times faster than I<sup>2</sup>C at 100 kHz. The cost is one extra CS pin per device."],
            ["code", "py", "from machine import SPI, Pin\n\nspi = SPI(0, baudrate=1_000_000, sck=Pin(2), mosi=Pin(3), miso=Pin(4))\ncs = Pin(5, Pin.OUT, value=1)\n\ncs.value(0)                      # select the device\nspi.write(b'\\x9f')               # send a command\nid = spi.read(3)                 # read 3 bytes back\ncs.value(1)                      # deselect"],
            ["table", ["", "UART", "I<sup>2</sup>C", "SPI"], [
                ["Wires", "2 (TX, RX), plus ground", "2 (SDA, SCL), shared by all", "3 shared + 1 CS per device"],
                ["Clock", "none (agreed baud rate)", "from the controller", "from the controller"],
                ["Devices", "2", "many, by address (limited by addresses and capacitance)", "many, one CS pin each"],
                ["Typical speed", "9.6 to 115 kb/s", "100 to 400 kb/s (up to 3.4 Mb/s)", "1 to 50 Mb/s or more"],
                ["16 bytes takes", "16.7 ms at 9,600 baud", "1.53 ms at 100 kHz", "128 &micro;s at 1 MHz"],
                ["Distance", "meters (RS-485: 1 km)", "centimeters to a meter", "centimeters"],
                ["Best for", "Two devices, GPS, consoles", "Many slow sensors on few pins", "Displays, flash memory, fast sensors"]]],
            ["predict", {"q": "You must connect a fast display and a flash memory chip with the highest throughput. Which bus?", "opts": ["SPI", "I2C at 100 kHz", "RS-232"], "ans": 0, "why": "SPI offers the highest speed of these, and the extra chip-select pin is a small cost."}]
        ]},
        {"h": "Check yourself", "b": [
            ["hint", "1. Draw the UART frame for the byte 0x55 (01010101) and state how long it lasts at 19,200 baud."],
            ["hint", "2. Calculate the I<sup>2</sup>C rise time for a 10 k&Omega; pull-up and 200 pF, and say whether it is allowed at 100 kHz and at 400 kHz."],
            ["hint", "3. A board has one I<sup>2</sup>C temperature sensor, an SPI display, and a GPS on a UART. How many pins does it need, at least?"],
            ["hint", "4. Explain why RS-485 works over a kilometer of cable beside a factory motor and RS-232 does not."]
        ]}
    ]
}

# ---------------------------------------------------------------- 6.8
GLOSSARY = [
    ["MAC address", "A 48-bit hardware address for local delivery."], ["IPv4 / IPv6", "32-bit and 128-bit network addresses."], ["Subnet mask / CIDR", "Says which bits of an IP address are the network part; /24 means 24 bits."],
    ["Private address", "An IP in 10/8, 172.16/12 or 192.168/16, not routed on the public internet."], ["DHCP", "Hands a device an address, router and DNS server on a lease (DORA)."], ["ARP", "Finds the MAC for an IP address on the local network."],
    ["OSI model", "Seven layers from physical to application; encapsulation wraps data in headers."], ["MTU / MSS", "Largest frame payload (1,500 B) / largest TCP data per packet (1,460 B)."],
    ["DNS / TTL", "Turns names into addresses; TTL is how long an answer may be cached."], ["Router / routing table", "Forwards packets by longest matching prefix."], ["NAT", "Shares one public address among private devices by rewriting ports."],
    ["TTL (IP)", "A hop counter that stops loops; used by traceroute."], ["Port / socket", "A number that selects a program; an IP and port pair."], ["TCP / UDP", "Reliable ordered stream versus simple best-effort datagrams."],
    ["Handshake", "The SYN, SYN-ACK, ACK exchange that opens a TCP connection."], ["TLS / HTTPS", "Encryption, integrity and server authentication around HTTP."], ["MQTT / CoAP", "Lightweight device protocols (TCP publish-subscribe; UDP request-response)."],
    ["Mesh network", "Devices relay for each other, so range grows and routes can change."], ["Free-space path loss", "Signal loss with distance and frequency; 6 dB per doubling of distance."], ["UART / baud", "Asynchronous serial link; baud is bits per second."],
    ["Differential signaling", "Sending a signal as the difference between two wires to reject noise."], ["I2C / SPI", "A two-wire addressed bus; a four-wire fast bus with chip selects."]
]
FORMULAS = [
    ["Addresses in a prefix", "2<sup>(32 &minus; prefix)</sup>, usable = that &minus; 2", "/26 &rarr; 64 addresses, 62 usable"],
    ["Network address", "address AND mask", "192.168.1.20 / 24 &rarr; 192.168.1.0"],
    ["TCP payload", "MTU &minus; IP header &minus; TCP header", "1,500 &minus; 20 &minus; 20 = 1,460"],
    ["Frame efficiency", "data &divide; (data + headers)", "100 &divide; 158 = 63%"],
    ["Fiber delay", "distance &divide; 200,000 km/s", "4,000 km &rarr; 20 ms one way"],
    ["Free-space path loss", "20 log10(d km) + 20 log10(f MHz) + 32.44", "10 m at 2,400 MHz &rarr; 60 dB"],
    ["UART time", "bytes &times; 10 &divide; baud", "16 B at 9,600 &rarr; 16.7 ms"],
    ["I2C time", "bytes &times; 9 &divide; clock", "17 B at 100 kHz &rarr; 1.53 ms"],
    ["I2C rise time", "0.85 &times; R &times; C", "4.7 k&Omega;, 100 pF &rarr; 398 ns"]
]
REVIEW_CARDS = [
    ["Problem 1. A network needs 28 devices. What is the smallest prefix, and how many usable addresses does it give?", "A /27 has 2<sup>5</sup> = 32 addresses, 30 usable, which fits 28. A /28 has only 14 usable. Answer: <b>/27</b>, 30 usable."],
    ["Problem 2. A 30-byte reading goes in a TCP/IP/Ethernet frame (58 bytes of overhead). What percent is data?", "30 &divide; (30 + 58) = 30 &divide; 88 = <b>34%</b>."],
    ["Problem 3. What is the minimum round-trip time for 2,000 km of fiber?", "One way: 2,000 &divide; 200,000 = 10 ms. Round trip: <b>20 ms</b>."],
    ["Problem 4. Free-space path loss at 2,400 MHz is 60 dB at 10 m. What is it at 40 m?", "Quadrupling the distance is two doublings: 60 + 6 + 6 = <b>72 dB</b>."],
    ["Problem 5. How long to send 64 bytes at 57,600 baud (8N1)?", "64 &times; 10 &divide; 57,600 = <b>11.1 ms</b>."],
    ["Problem 6. A device pings 8.8.8.8 successfully but cannot open any website by name. Which test next, and why?", "The link, IP and routing work, so test <b>DNS</b>: look up a name and check the resolver setting."]
]

LESSON_68 = {
    "title": "Unit Check: Troubleshooting a Connection",
    "deck": "This unit ends with a problem to solve. A device cannot reach its cloud server. Use the layers, addresses and ports to find the fault, and write it up so that someone else could repeat your test.",
    "tags": ["Unit check"],
    "sections": [
        {"h": "The method: bottom-up, one test at a time", "b": [
            ["p", "A smart thermostat shows <b>offline</b>, but the router's lights are on and a laptop on the same Wi-Fi reaches the internet. Where is the fault? Guessing wastes hours. A professional works from the physical layer upward, <b>changing nothing until a test says what is wrong</b>, because a fault low in the stack makes everything above it fail, and because every guess-fix that does not help hides the evidence. Record each test, what you expected, and what you saw."],
            ["table", ["#", "Test", "If it passes", "If it fails"], [
                ["1", "Is the radio or cable connected? (signal bars, link light)", "Go on", "Physical: fix power, signal strength, band (a 2.4 GHz-only device on a 5 GHz-only network)"],
                ["2", "Does the device have a sensible IP address, not 169.254.x.x or 0.0.0.0?", "Go on", "DHCP: pool full, MAC filter, captive portal, wrong password"],
                ["3", "Can it reach the router (the default gateway)?", "Go on", "Local network or IP conflict"],
                ["4", "Can it reach an outside address by number (ping 8.8.8.8)?", "Go on", "Routing, NAT, or the provider"],
                ["5", "Can it turn a name into an address?", "Go on", "DNS: wrong resolver, filtered, down"],
                ["6", "Can it open a connection to the server's port (443 or 8883)?", "Go on", "A firewall blocks that port"],
                ["7", "Does TLS succeed (certificate, clock)?", "Go on", "Wrong clock, expired or untrusted certificate"],
                ["8", "Does the application log in?", "Working", "Account, API key or server-side fault"]]],
            ["trace", DIAG_TRACE]
        ]},
        {"h": "A worked investigation", "b": [
            ["p", "Back to the thermostat. The investigator records:"],
            ["table", ["Test", "Result", "Conclusion"], [
                ["Signal and link", "Strong; connected to the right network", "Layer 1 and 2 fine"],
                ["IP address", "192.168.1.52 from the router", "DHCP fine"],
                ["Ping the router 192.168.1.1", "2 ms, no loss", "Local network fine"],
                ["Ping 8.8.8.8", "22 ms, no loss", "Routing and NAT fine"],
                ["Look up api.thermostat.example", "Fails: no answer", "<b>DNS is the first failure</b>"],
                ["Resolver setting", "Set to 10.0.0.9, an address that does not exist on this network", "Cause found: a stale static DNS entry"]]],
            ["p", "<b>One change:</b> set the resolver to the router's address (or to DHCP), then repeat from the failed test upward. The lookup succeeds, the connection to port 8883 opens, and the thermostat comes online. Notice that the investigator did not reboot anything, change the password, or move the thermostat. Each of those is a plausible guess that would have changed several things at once and taught nothing."],
            ["p", "<b>Other causes that fool people, especially with devices:</b> a <b>captive portal</b> (a school, hotel or airport network that needs a login in a browser, which a thermostat cannot do); a device with a wrong clock that rejects the server's certificate; a router that blocks outbound port 8883 or filters DNS; a NAT table that forgets an idle connection after a minute or so, so a device that sends a keep-alive only every five minutes drops offline between messages; and an address conflict when two devices have the same static IP."],
            ["predict", {"q": "A device connects to Wi-Fi, gets 192.168.1.52, pings the router and 8.8.8.8, but cannot reach its server by name. What do you test next?", "opts": ["DNS: can it look up the server's name?", "The Wi-Fi password", "The cable"], "ans": 0, "why": "The layers below DNS all work, so the next step is the name lookup."}],
            ["predict", {"q": "A hotel Wi-Fi shows a login page in a browser. Why can a smart plug not join it?", "opts": ["A captive portal needs a person to log in through a browser", "Smart plugs cannot use Wi-Fi", "The hotel uses IPv6 only"], "ans": 0, "why": "The network blocks traffic until a web login completes, which a device with no browser cannot do."}]
        ]},
        {"h": "Writing it up", "b": [
            ["p", "A good report lets a colleague repeat your work. Give: the symptom, the environment (device, network, time), each test with its exact command or action and result, the first failing test, the cause, the single change you made, and the evidence that it fixed the problem. The report in the table above is a model, and your assignment asks for one of your own."]
        ]},
        {"h": "Glossary", "b": [["table", ["Term", "Definition"], GLOSSARY]]},
        {"h": "Formula sheet", "b": [["table", ["Quantity", "Formula", "Example"], FORMULAS]]},
        {"h": "Review problems with worked answers", "b": [["p", "Try each on paper first, then click the card."], ["cards", REVIEW_CARDS]]},
        {"h": "Unit 6 quiz", "b": [
            ["predict", {"q": "How many addresses are in a /30 network?", "opts": ["2", "4", "30"], "ans": 1, "why": "2^(32-30) = 4 addresses, 2 usable."}],
            ["predict", {"q": "At which OSI layer does a router make its forwarding decision?", "opts": ["Layer 2", "Layer 3", "Layer 7"], "ans": 1, "why": "Routers read IP addresses, which are layer 3."}],
            ["predict", {"q": "A DNS record's TTL is 120 s. How often can a resolver ask the authoritative server for it at most?", "opts": ["Once every 120 s", "Once a day", "Every request"], "ans": 0, "why": "Within the TTL the cached answer is used."}],
            ["predict", {"q": "Which protocol would you choose for a live voice call?", "opts": ["UDP", "TCP", "FTP"], "ans": 0, "why": "Voice cannot wait for re-sent packets, so UDP-based protocols are used."}],
            ["predict", {"q": "Free-space loss rises by how much when the distance is multiplied by 10?", "opts": ["6 dB", "20 dB", "100 dB"], "ans": 1, "why": "20 log10(10) = 20 dB."}],
            ["predict", {"q": "Which bus gives each device its own chip-select line and the highest speed?", "opts": ["SPI", "I2C", "RS-232"], "ans": 0, "why": "SPI uses a chip-select per device and clocks at several MHz."}],
            ["predict", {"q": "A tool shows the first failing test is the one for the TCP port. What is the likely cause?", "opts": ["A firewall blocking that port", "A bad cable", "A wrong IP address"], "ans": 0, "why": "Everything below worked, so the problem is a specific port."}],
            ["predict", {"q": "Why test from the bottom up?", "opts": ["A low-layer fault makes every higher test fail, so it must be found first", "It is faster to type", "Higher layers do not matter"], "ans": 0, "why": "Each layer depends on the ones below it."}]
        ]}
    ]
}

NOTES = {"6.7": LESSON_67, "6.8": LESSON_68}
