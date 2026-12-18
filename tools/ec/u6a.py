"""Unit 6, lessons 6.1 and 6.2."""
from ec.dia import *
from ec.trace import auto_trace

def _ipbits():
    ip = [192, 168, 1, 20]
    o = label(320, 18, "192.168.1.20 with the mask 255.255.255.0 (written /24)", INK, 13, "middle", 700)
    x0, w = 24, 18
    for oc in range(4):
        v = ip[oc]; bits = format(v, "08b")
        o += label(x0 + oc * 8 * w + 4 * w, 44, str(v), INK, 14, "middle", 700)
        for i, b in enumerate(bits):
            x = x0 + (oc * 8 + i) * w; net = oc < 3
            o += rect(x + 1, 54, w - 2, 28, ACC if net else AMB, "#1C2A33" if net else "#3D3517", 3, 1.5) + label(x + w / 2, 73, b, INK, 12, "middle", 700)
    o += wire([(x0 + 2, 96), (x0 + 24 * w - 2, 96)], ACC, 3) + label(x0 + 12 * w, 116, "network part: 24 bits", ACC, 12.5, "middle", 700) + label(x0 + 12 * w, 131, "the same for every device on this network", SOFT, 10.5, "middle", 400)
    o += wire([(x0 + 24 * w + 2, 96), (x0 + 32 * w - 2, 96)], AMB, 3) + label(x0 + 28 * w, 118, "host part: 8 bits", AMB, 12, "middle", 700)
    o += label(320, 156, "all host bits 0 = the network (192.168.1.0);  all host bits 1 = broadcast (192.168.1.255)", SOFT, 11.5, "middle", 400)
    return panel(640, 172, "the 32 bits of an IPv4 address, split into a 24-bit network part and an 8-bit host part", o)

def _encap():
    o = label(320, 18, "each layer wraps the data from the layer above in its own header", INK, 12.5, "middle", 700)
    o += rect(20, 32, 600, 138, "#7DD3DC", "#10141C", 8, 1.5) + label(50, 50, "Ethernet", "#7DD3DC", 11, "start", 700) + label(590, 50, "14 B header + 4 B trailer", "#7DD3DC", 11, "end", 400)
    o += rect(46, 58, 548, 100, AMB, "#14110A", 6, 1.5) + label(70, 76, "IPv4", AMB, 11, "start", 700) + label(568, 76, "20 B header", AMB, 11, "end", 400)
    o += rect(72, 84, 496, 62, OK, "#0A1710", 6, 1.5) + label(96, 102, "TCP", OK, 11, "start", 700) + label(542, 102, "20 B header", OK, 11, "end", 400)
    o += rect(98, 108, 444, 30, INK, "#151A24", 4, 1.5) + label(320, 128, "your data: up to 1,460 bytes", INK, 13, "middle", 700)
    return panel(640, 186, "an Ethernet frame containing an IP packet containing a TCP segment containing application data", o)

def _hdr_trace():
    return auto_trace("ip = [192, 168, 1, 20]\nmask = [255, 255, 255, 0]\nnetwork = []\nfor i in range(4):\n    network.append(ip[i] & mask[i])\nprint(network)",
        lambda ln, v, out: {0: "The device's address, as four numbers.", 1: "The subnet mask: 255 means 'this whole number belongs to the network part'.", 2: "An empty list for the network address.", 3: "Do each of the four numbers in turn.", 4: "The bitwise AND keeps a bit only if the mask bit is 1. 192 AND 255 is 192, but 20 AND 0 is 0: the host part is wiped out.", 5: "The network address is 192.168.1.0."}.get(ln, ""))

LESSON_61 = {
    "title": "Addresses: MAC, IP, Private and Public",
    "deck": "Every device on a network has at least two addresses. One is burned in at the factory. The other is assigned by the network and can change. Understanding both, and the arithmetic that splits an IP address, is the foundation for every other lesson in this unit.",
    "sections": [
        {"h": "The case", "b": [
            ["p", "Albert Gonzalez led a ring that stole huge numbers of payment card records from retailers, including TJX. Part of the method was driving around looking for weakly protected store Wi-Fi. Gonzalez was sentenced to 20 years in federal prison in 2010."],
            ["p", "The technical lesson is that a wireless network extends beyond the walls of the building, so anyone within radio range can listen to it and try to join. Reports on the TJX breach said that the store networks used WEP, an early Wi-Fi encryption method with known flaws that can be broken in minutes. Once on a local network, an attacker can see devices' addresses, find the systems worth attacking, and look for traffic that is not protected. This lesson explains the addresses; the rest of the unit explains the layers, names, packets and protocols that sit on top of them."]
        ]},
        {"h": "MAC addresses: the hardware's name", "b": [
            ["p", "A <b>MAC address</b> is a 48-bit address that the manufacturer assigns to a network interface. It is written as six pairs of hexadecimal digits, such as <code>3C:22:FB:9A:01:7E</code>. There are 2<sup>48</sup> = <b>281,474,976,710,656</b> of them, about 281 trillion."],
            ["p", "The address has structure. The first 24 bits are the <b>OUI</b> (organizationally unique identifier), registered to the manufacturer, so anyone can look up who made a device from the first half of its MAC. The last 24 bits are assigned by the manufacturer to make each device unique. A MAC address identifies an interface on its <b>local</b> network segment, and it is used only for delivery within that segment: a router replaces the MAC addresses at each hop."],
            ["p", "Two practical points. First, a MAC address can be changed in software, so a <b>MAC filter</b> that lets only listed devices join a network is a speed bump, not a lock: anyone who has observed an allowed MAC can copy it. Second, to stop tracking, modern phones use a <b>randomized MAC</b> for each Wi-Fi network, so the address a router sees may not be the one printed on the device."],
            ["predict", {"q": "How many bits are in a MAC address?", "opts": ["32", "48", "128"], "ans": 1, "why": "A MAC address is 48 bits, written as six pairs of hex digits."}],
            ["predict", {"q": "Why is a MAC address filter on a Wi-Fi router weak protection?", "opts": ["A MAC address can be observed on the air and copied in software", "MAC addresses are too long to filter", "Routers cannot read MAC addresses"], "ans": 0, "why": "MAC addresses are sent in the clear and can be set in software, so an attacker can impersonate an allowed device."}]
        ]},
        {"h": "IPv4 addresses and the subnet mask", "b": [
            ["p", "An <b>IPv4 address</b> has 32 bits, written as four numbers from 0 to 255 (each number is one byte, or <i>octet</i>). That gives 2<sup>32</sup> = <b>4,294,967,296</b> addresses, which turned out not to be enough for a world of phones and sensors. <b>IPv6</b> uses 128 bits, 2<sup>128</sup> &asymp; 3.4 &times; 10<sup>38</sup> addresses, and is written in hexadecimal, such as <code>2001:db8::1</code>."],
            ["p", "An IP address says <i>where</i> a device is, so it changes when the device moves to another network. The address has two parts: a <b>network part</b> shared by every device on the same network, and a <b>host part</b> that identifies the device. A <b>subnet mask</b> says where the split is. The mask 255.255.255.0 means the first 24 bits are the network part, which is also written <b>/24</b> (CIDR notation)."],
            ["svg", _ipbits()],
            ["p", "To find the network address, <b>AND</b> the address with the mask, bit by bit. Run it on the example:"],
            ["trace", _hdr_trace()],
            ["slider", {"label": "Prefix length (the number after the slash)", "min": 8, "max": 30, "step": 1, "val": 24, "unit": "", "f": "function(x){var n = Math.pow(2, 32 - x); return '/' + x + ' gives ' + n.toLocaleString() + ' addresses, of which ' + (n - 2).toLocaleString() + ' can be given to devices (the network and broadcast addresses are reserved).';}"}],
            ["p", "<b>Worked example: choosing a mask.</b> A building needs 50 devices on one network. A /26 has 2<sup>6</sup> = 64 addresses, so 64 &minus; 2 = <b>62 usable</b>, which fits. A /27 has 30 usable, which does not. Devices on the same network talk directly. For a device in 192.168.1.0/24 to reach 192.168.2.5, which has a different network part, it must send the traffic to the router."],
            ["predict", {"q": "How many usable host addresses are in a /26 network?", "opts": ["26", "62", "64"], "ans": 1, "why": "A /26 leaves 6 host bits: 2^6 = 64 addresses, minus the network and broadcast addresses, is 62."}],
            ["predict", {"q": "What is the network address of 10.1.2.77 with the mask 255.255.255.0?", "opts": ["10.1.2.0", "10.1.0.0", "10.0.0.0"], "ans": 0, "why": "The mask keeps the first three numbers and clears the last one, giving 10.1.2.0."}]
        ]},
        {"h": "Private, public and special addresses", "b": [
            ["table", ["Range", "Size", "Use"], [
                ["10.0.0.0 to 10.255.255.255 (10.0.0.0/8)", "16.8 million", "Private: large organizations"],
                ["172.16.0.0 to 172.31.255.255 (172.16.0.0/12)", "1 million", "Private"],
                ["192.168.0.0 to 192.168.255.255 (192.168.0.0/16)", "65,536", "Private: homes and schools"],
                ["127.0.0.0/8 (usually 127.0.0.1)", "", "Loopback: 'this device', never leaves it"],
                ["169.254.0.0/16", "", "Link-local: a device gives itself this when it asked for an address and got no answer"],
                ["100.64.0.0/10", "", "Shared address space used by carriers (carrier-grade NAT)"]]],
            ["p", "Private addresses are not routed on the public internet, so every home can use 192.168.1.x without conflict. Every other address is public. Your router has one public address that the whole house shares (lesson 6.4). Seeing <b>169.254.x.x</b> on a device is a useful clue: it means the device could not get an address from the network's DHCP server."],
            ["predict", {"q": "A device has the address 169.254.33.8. What is the most likely problem?", "opts": ["It could not get an address from DHCP", "It is a public server", "It is using IPv6"], "ans": 0, "why": "169.254.x.x is the link-local range a device assigns itself when no DHCP server answers."}],
            ["predict", {"q": "Which of these is a private address?", "opts": ["172.20.5.9", "172.40.5.9", "11.20.5.9"], "ans": 0, "why": "The private range 172.16.0.0 to 172.31.255.255 includes 172.20.5.9. 172.40 is outside it."}]
        ]},
        {"h": "How a device gets an address, and finds a neighbor", "b": [
            ["p", "Most devices get an address from <b>DHCP</b> (Dynamic Host Configuration Protocol) in four steps, remembered as <b>DORA</b>: the device broadcasts a <i>Discover</i>, a server answers with an <i>Offer</i>, the device sends a <i>Request</i> for that address, and the server sends an <i>Acknowledgement</i>. The address comes with a <b>lease</b> (for example 24 hours) and the addresses of the router and DNS server. A device that must always be found at the same address, such as a printer or a camera, is given a <b>reservation</b> or a static address."],
            ["p", "Inside a network, packets are delivered by MAC address, so a device that knows only an IP address has to find the MAC. <b>ARP</b> (Address Resolution Protocol) does it: the device broadcasts to the address FF:FF:FF:FF:FF:FF, 'who has 192.168.1.1?', and the owner replies with its MAC. The answer is cached for a short time. ARP has no authentication, so a device on the network can lie in its replies, a fact that many local-network attacks rely on."],
            ["predict", {"q": "What does the 'D' in DORA stand for in DHCP?", "opts": ["Discover, the first broadcast from the device", "Deliver", "Domain"], "ans": 0, "why": "The sequence is Discover, Offer, Request, Acknowledge."}]
        ]},
        {"h": "Check yourself", "b": [
            ["hint", "1. Convert 192.168.1.20 to binary, octet by octet (192 = 128 + 64). Then find its network address and broadcast address with the mask /24."],
            ["hint", "2. A school lab needs 100 devices on one network. Choose a prefix length and show how many usable addresses it gives."],
            ["hint", "3. Explain why a laptop moved from home to school keeps its MAC address but changes its IP address."],
            ["hint", "4. Read the case again. Name two things an attacker who has joined a local network can learn without breaking into any device."]
        ]}
    ]
}

LESSON_62 = {
    "title": "The OSI Model",
    "deck": "Network communication is split into seven layers. Each layer does one job and trusts the layers below it. The model gives engineers a shared vocabulary and a systematic way to find where a connection is broken.",
    "sections": [
        {"h": "Seven layers, seven jobs", "b": [
            ["table", ["#", "Layer", "Job", "Unit of data", "Examples"], [
                ["7", "Application", "What the user's program wants to say", "message", "HTTP, DNS, MQTT"],
                ["6", "Presentation", "Format, encoding, encryption", "message", "TLS, JSON, character sets"],
                ["5", "Session", "Starting, keeping and ending a conversation", "message", "login sessions"],
                ["4", "Transport", "Ports and reliability between programs", "segment / datagram", "TCP, UDP"],
                ["3", "Network", "Addresses and routing between networks", "packet", "IP, ICMP"],
                ["2", "Data link", "Delivery between neighbors on one network (MAC addresses)", "frame", "Ethernet, Wi-Fi, CAN"],
                ["1", "Physical", "Bits as voltages, light or radio", "bits", "cable, radio, connector"]]],
            ["p", "The usual memory aid, from the bottom up, is <i>Please Do Not Throw Sausage Pizza Away</i>. The model is a teaching tool, and real protocols do not always fit it neatly (TLS spans several layers). The internet itself uses a simpler four-layer <b>TCP/IP model</b>: link, internet (IP), transport (TCP/UDP) and application. What matters is the idea: each layer does one job, hides its details from the layers above, and can be replaced without disturbing the others. That is why the same web page works over Ethernet, Wi-Fi or a cellular link."]
        ]},
        {"h": "Encapsulation: layers wrap data", "b": [
            ["p", "When a program sends data, each layer adds its own <b>header</b> (and sometimes a trailer) around what it was given. The receiving device removes them in reverse order. This wrapping is <b>encapsulation</b>."],
            ["svg", _encap()],
            ["p", "The headers have real sizes, and they cost something. An Ethernet frame carries at most 1,500 bytes of payload (the <b>MTU</b>). Inside it, an IPv4 header takes at least 20 bytes and a TCP header at least 20, leaving <b>1,500 &minus; 20 &minus; 20 = 1,460 bytes</b> of application data per packet (the <b>MSS</b>). Add the 14-byte Ethernet header and the 4-byte check trailer, and the frame is 1,518 bytes."],
            ["p", "<b>Worked example: efficiency.</b> A full packet carries 1,460 bytes of data in 1,518 bytes on the wire: 1,460 &divide; 1,518 = <b>96.2%</b> efficient. A sensor sends a 100-byte reading: 100 &divide; (100 + 20 + 20 + 14 + 4) = 100 &divide; 158 = <b>63.3%</b>. A one-byte reading is 1 &divide; 59 = <b>1.7%</b>. For tiny messages the headers are almost all of the traffic, which is why constrained devices use compact protocols, as lesson 6.5 shows."],
            ["slider", {"label": "Application data in one packet", "min": 1, "max": 1460, "step": 1, "val": 100, "unit": " bytes", "f": "function(x){var total = x + 58; return x + ' bytes of data in a ' + total + '-byte frame: ' + (x / total * 100).toFixed(1) + '% of what is sent is your data, ' + (58 / total * 100).toFixed(1) + '% is headers.';}"}],
            ["predict", {"q": "A 100-byte sensor reading is sent in one frame with 58 bytes of headers and trailer. What fraction of the frame is data?", "opts": ["About 63%", "About 96%", "About 37%"], "ans": 0, "why": "100 / (100 + 58) = 0.633, so about 63%."}],
            ["predict", {"q": "What is the largest TCP payload in a standard 1,500-byte Ethernet packet with 20-byte IP and TCP headers?", "opts": ["1,460 bytes", "1,500 bytes", "1,480 bytes"], "ans": 0, "why": "1,500 - 20 (IP) - 20 (TCP) = 1,460 bytes."}]
        ]},
        {"h": "Troubleshooting by layer", "b": [
            ["p", "The model is most useful when something breaks. Work from the <b>bottom up</b>, because a fault low in the stack looks like a fault everywhere above it."],
            ["table", ["Symptom", "Likely layer", "First test"], [
                ["No lights on the port, or no Wi-Fi signal", "1 Physical", "Check the cable, the radio, the power"],
                ["Connected, but the device shows 169.254.x.x", "2 to 3: addressing", "Check that a DHCP server is reachable"],
                ["Has an address, cannot reach anything beyond the local network", "3 Network", "Ping the router, then an outside address"],
                ["Can ping 8.8.8.8 but not a website name", "7 Application: DNS", "Check the DNS server setting"],
                ["Name resolves but the page never loads", "4 Transport", "Is the port blocked by a firewall?"],
                ["Page loads but the browser warns about the certificate", "6 Presentation: TLS", "Check the certificate and the device clock"]]],
            ["p", "Notice the last row. A device whose clock is wrong can reject a perfectly good certificate, because the certificate appears to be expired or not yet valid. Embedded devices without a battery-backed clock are the usual victims."],
            ["predict", {"q": "A device can ping an outside address by number but cannot open a website by name. Which layer's service has failed?", "opts": ["Physical", "DNS, at the application layer", "Data link"], "ans": 1, "why": "Reaching a number but not a name points at the service that turns names into numbers, DNS."}]
        ]},
        {"h": "Where embedded protocols fit", "b": [
            ["table", ["Protocol", "Layers it covers", "Note"], [
                ["Ethernet, Wi-Fi", "1 and 2", "Local delivery of frames"],
                ["Bluetooth Low Energy, Zigbee, Z-Wave", "1 and 2, with their own higher layers", "Designed for low power"],
                ["CAN, I<sup>2</sup>C, SPI, UART", "1 and 2 (on a board or in a vehicle)", "Lessons 6.7 and 8.2"],
                ["IP", "3", "Used by Wi-Fi, Ethernet and Thread"],
                ["TCP, UDP", "4", "Lesson 6.5"],
                ["HTTP, MQTT, CoAP", "7", "How a sensor reports to a server"]]],
            ["p", "A key engineering habit follows: when you choose a protocol, ask which layers it covers and which you must supply. Choosing I<sup>2</sup>C gives you a way to move bytes between two chips, but no names, no routing and no security."]
        ]},
        {"h": "Check yourself", "b": [
            ["hint", "1. Describe what each of the seven layers does when your phone loads a web page, with one example for each layer."],
            ["hint", "2. A 20-byte sensor reading is sent over TCP/IP on Ethernet. Calculate the frame size and the percent of it that is data."],
            ["hint", "3. A smart plug shows a solid Wi-Fi signal, has a 192.168.1.x address, and the app says 'offline'. List the layers you would test in order and one test for each."],
            ["hint", "4. Explain why the same web server can serve a laptop on Ethernet and a phone on cellular without changing, in terms of layers."]
        ]}
    ]
}

NOTES = {"6.1": LESSON_61, "6.2": LESSON_62}
