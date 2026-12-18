"""Unit 6, lessons 6.5 and 6.6."""
from ec.dia import *

def _handshake():
    o = label(110, 22, "Client (your device)", INK, 12.5, "middle", 700) + label(530, 22, "Server", INK, 12.5, "middle", 700)
    o += line(110, 34, 110, 196, SOFT, 2) + line(530, 34, 530, 196, SOFT, 2)
    o += arrow(112, 62, 528, 86, ACC) + label(320, 66, "SYN: 'can we talk? my numbers start at x'", ACC, 11.5, "middle", 700)
    o += arrow(528, 108, 112, 132, OK) + label(320, 112, "SYN-ACK: 'yes; mine start at y; I got x'", OK, 11.5, "middle", 700)
    o += arrow(112, 150, 528, 174, AMB) + label(320, 154, "ACK: 'got y; here is my first data'", AMB, 11.5, "middle", 700)
    o += label(40, 128, "one", SOFT, 10.5, "middle", 400) + label(40, 142, "round", SOFT, 10.5, "middle", 400) + label(40, 156, "trip", SOFT, 10.5, "middle", 400)
    return panel(640, 212, "the TCP three-way handshake: SYN, SYN-ACK, ACK", o)

def _mesh():
    pts = {"hub": (320, 110), "a": (130, 52), "b": (130, 170), "c": (320, 40), "d": (320, 182), "e": (510, 52), "f": (510, 170)}
    links = [("hub", "a"), ("hub", "c"), ("hub", "d"), ("a", "b"), ("b", "d"), ("c", "e"), ("d", "f"), ("e", "f")]
    o = ""
    for p, q in links:
        dash = (p, q) == ("hub", "c")
        o += line(pts[p][0], pts[p][1], pts[q][0], pts[q][1], RED if dash else SOFT, 2, dash)
    o += line(pts["hub"][0], pts["hub"][1], pts["d"][0], pts["d"][1], OK, 3.5) + line(pts["d"][0], pts["d"][1], pts["f"][0], pts["f"][1], OK, 3.5) + line(pts["f"][0], pts["f"][1], pts["e"][0], pts["e"][1], OK, 3.5)
    for k, (x, y) in pts.items():
        col = AMB if k == "hub" else (RED if k == "c" else ACC)
        o += f'<circle cx="{x}" cy="{y}" r="16" fill="#151A24" stroke="{col}" stroke-width="2.5"/>' + label(x, y + 4, "hub" if k == "hub" else k.upper(), INK, 11, "middle", 700)
    o += label(320, 20, "node C fails", RED, 11.5, "middle", 700) + label(420, 150, "traffic re-routes", OK, 11.5, "start", 700) + label(420, 166, "hub &rarr; D &rarr; F &rarr; E", OK, 11, "start", 400)
    return panel(640, 208, "a mesh network in which node C has failed and traffic from the hub to node E goes around it through D and F", o)

LESSON_65 = {
    "title": "TCP, UDP, Ports and HTTPS",
    "deck": "Some conversations must be reliable, such as a payment. Others need to be fast, such as a live video call. TCP and UDP are the two transport protocols that make those choices, ports say which program a packet is for, and HTTPS keeps the conversation private.",
    "sections": [
        {"h": "Ports: which program is it for?", "b": [
            ["p", "An IP address finds a <i>device</i>. A <b>port</b> (a 16-bit number, 0 to 65,535) finds the <i>program</i> on it. The pair, such as <code>203.0.113.5:443</code>, is a <b>socket</b>. A server listens on a well-known port, and the client picks a random <b>ephemeral</b> port (49,152 to 65,535 in the IANA recommendation) for its own end."],
            ["table", ["Port", "Protocol", "Used for"], [["22", "TCP", "SSH, secure remote login"], ["53", "UDP, TCP", "DNS"], ["80", "TCP", "HTTP, web pages with no encryption"], ["123", "UDP", "NTP, setting the clock"], ["443", "TCP", "HTTPS, encrypted web and APIs"], ["1883", "TCP", "MQTT, device messaging"], ["8883", "TCP", "MQTT over TLS"], ["5683", "UDP", "CoAP, lightweight device messaging"]]],
            ["predict", {"q": "A web server and a mail server run on the same computer with one IP address. How does an arriving packet reach the right program?", "opts": ["By the destination port number", "By the MAC address", "By the TTL"], "ans": 0, "why": "The IP address finds the computer, and the port number selects the program."}]
        ]},
        {"h": "TCP: a reliable stream", "b": [
            ["p", "<b>TCP</b> gives a program the illusion of a reliable, ordered stream of bytes. It first sets up a connection with a <b>three-way handshake</b>, numbers every byte, has the receiver acknowledge what arrived, re-sends anything not acknowledged in time, and slows down if the receiver or the network cannot keep up."],
            ["svg", _handshake()],
            ["p", "That reliability has costs. The handshake takes <b>one round-trip time (RTT)</b> before any data can flow. The header is at least 20 bytes. And a lost packet makes everything behind it wait for the re-send. <b>Worked example.</b> With an RTT of 40 ms, TCP spends 40 ms on the handshake. Adding TLS 1.3 for HTTPS needs one more round trip to agree on keys, so the first request can leave after about <b>2 &times; 40 = 80 ms</b>, and the first byte of the answer cannot arrive before about 3 &times; 40 = <b>120 ms</b>, plus the server's own time."],
            ["slider", {"label": "Round-trip time to the server", "min": 5, "max": 300, "step": 5, "val": 40, "unit": " ms", "f": "function(x){return 'TCP handshake: ' + x + ' ms.  TCP plus TLS 1.3 setup: ' + (2 * x) + ' ms before the first request can be sent.';}"}],
            ["predict", {"q": "TCP with TLS 1.3 needs about two round trips of setup. With an RTT of 100 ms, how long before the first request can be sent?", "opts": ["About 100 ms", "About 200 ms", "About 400 ms"], "ans": 1, "why": "One round trip for the TCP handshake and one for TLS makes about 2 x 100 = 200 ms."}]
        ]},
        {"h": "UDP: fast, simple, no promises", "b": [
            ["p", "<b>UDP</b> adds only ports and a checksum to IP, in an <b>8-byte header</b>. There is no handshake, no acknowledgement, no ordering and no re-send. It is the right choice when speed matters more than perfection, or when the application will handle loss itself in a way that suits it: a lost video frame is better skipped than waited for, a DNS lookup is one small question that can simply be asked again, and a sensor that sends its newest reading every second does not need the old one re-sent."],
            ["table", ["", "TCP", "UDP"], [["Setup", "Three-way handshake", "None"], ["Delivery", "Guaranteed and ordered", "Best effort"], ["Header", "20 bytes or more", "8 bytes"], ["Typical use", "Web, email, file transfer, payments", "DNS, voice and video, games, some sensor data"]]],
            ["predict", {"q": "A weather sensor sends a fresh temperature every second, and an old reading is useless once a new one is due. Which transport fits?", "opts": ["UDP, because a lost reading is not worth re-sending", "TCP, because every byte must arrive in order", "Neither, because ports are not allowed"], "ans": 0, "why": "When stale data has no value, UDP avoids the delay of recovering it."}]
        ]},
        {"h": "HTTPS and TLS: what the padlock does and does not do", "b": [
            ["p", "<b>HTTPS</b> is HTTP carried inside a <b>TLS</b> (Transport Layer Security) session. TLS provides three things. <b>Confidentiality</b>: the data is encrypted, so an eavesdropper sees scrambled bytes. <b>Integrity</b>: any change in transit is detected. <b>Authentication</b>: the server proves who it is with a <b>certificate</b> signed by a certificate authority that the client already trusts, so a stranger cannot pose as your bank."],
            ["p", "What it does <i>not</i> hide: the server's IP address, the length and timing of the traffic, and (usually) the name of the site, which is visible during the handshake and in the DNS lookup. It also does not make the server trustworthy: a criminal can obtain a valid certificate for a look-alike name. And it depends on the device knowing the correct time, since a certificate has dates, so a device with a wrong clock may reject a perfectly good certificate or accept an expired one."],
            ["p", "For a microcontroller, TLS is expensive. It needs memory for the buffers and certificates (typically tens of kilobytes of RAM), time for the public-key mathematics, and a way to update the list of trusted authorities for years. That is the real reason that many cheap devices still send data unprotected, and why a device that does protect its traffic deserves credit."],
            ["predict", {"q": "Which of these does HTTPS NOT hide from someone watching the network?", "opts": ["The content of the page you requested", "Which server's IP address you connected to", "The password you typed into a form"], "ans": 1, "why": "The IP address must be visible for the packets to be routed, so HTTPS cannot hide it."}]
        ]},
        {"h": "Protocols built for devices", "b": [
            ["table", ["Protocol", "Transport", "Pattern", "Minimum overhead"], [
                ["HTTP / HTTPS", "TCP", "A client requests, a server answers", "Hundreds of bytes of text headers is typical"],
                ["MQTT", "TCP (port 1883, or 8883 with TLS)", "Publish and subscribe through a broker", "2 bytes of fixed header"],
                ["CoAP", "UDP (port 5683)", "A lightweight request and response, like HTTP", "4 bytes of header"]]],
            ["p", "<b>Worked example.</b> A sensor reports the temperature <code>21.5</code>. As an MQTT publish to the topic <code>home/temp</code>, the message is 2 bytes of fixed header, 2 bytes for the topic length, the 9-byte topic and the 4-byte payload: <b>2 + 2 + 9 + 4 = 17 bytes</b>. As the smallest practical HTTP POST (request line, a Host header, a Content-Length header, a blank line and the body) it is <b>64 bytes</b>, about 3.8 times as much, and a typical real request with more headers would be several times larger again. On a battery-powered radio, every byte sent costs energy, so the smaller message is a longer-lasting device."],
            ["code", "py", "from umqtt.simple import MQTTClient       # a small MQTT library for MicroPython\n\nclient = MQTTClient('pico-kitchen', 'broker.example.com')\nclient.connect()\nclient.publish(b'home/temp', b'21.5')       # 17 bytes of MQTT\nclient.disconnect()"],
            ["predict", {"q": "Which device protocol runs over UDP?", "opts": ["MQTT", "CoAP", "SSH"], "ans": 1, "why": "CoAP is built on UDP (port 5683). MQTT and SSH use TCP."}]
        ]},
        {"h": "Check yourself", "b": [
            ["hint", "1. Describe the three steps of the TCP handshake and what each side learns from it."],
            ["hint", "2. A smart plug sends a 4-byte on/off state. Compare the bytes on the wire for MQTT and the smallest HTTP request, and say which saves more battery."],
            ["hint", "3. Explain why a device with its clock set to 1970 may fail to connect to an HTTPS server, even though the server is working."],
            ["hint", "4. Choose TCP or UDP for each: file download, a doorbell video stream, a DNS lookup, a firmware update. Give one reason each."]
        ]}
    ]
}

LESSON_66 = {
    "title": "Wired and Wireless Networks",
    "deck": "Devices connect by cable or by radio, and each choice trades speed, range, power and cost. A smart home uses several at once, so engineers choose by the requirement, not by the brand.",
    "sections": [
        {"h": "Wired links", "b": [
            ["p", "<b>Ethernet</b> over twisted-pair cable is the most reliable link: fast, low in interference and needing no battery. Common cable (Cat5e, Cat6) carries 1 Gb/s up to <b>100 m</b>. <b>Power over Ethernet (PoE)</b> sends power down the same cable (IEEE 802.3af supplies up to 15.4 W from the switch, about 12.95 W at the device; newer standards supply more), so a camera or access point needs only one cable. The costs are the cable run and the lack of mobility."]
        ]},
        {"h": "Radio: frequency, wavelength and loss", "b": [
            ["p", "Radio signals weaken with distance. In free space the loss is the <b>free-space path loss</b>: <b>FSPL (dB) = 20 log<sub>10</sub>(d<sub>km</sub>) + 20 log<sub>10</sub>(f<sub>MHz</sub>) + 32.44</b>. <b>Worked example.</b> For Wi-Fi at 2,400 MHz: at 10 m (0.01 km) the loss is &minus;40 + 67.6 + 32.44 = <b>60 dB</b>; at 100 m it is <b>80 dB</b>. Every tenfold increase in distance costs 20 dB, which is 100 times less power, and every <b>doubling</b> costs 6 dB. Real buildings are far worse, because walls, floors and people absorb the signal."],
            ["slider", {"label": "Distance at 2.4 GHz (free space)", "min": 1, "max": 200, "step": 1, "val": 10, "unit": " m", "f": "function(x){var l = 20 * Math.log10(x / 1000) + 20 * Math.log10(2400) + 32.44; return 'Free-space loss: ' + l.toFixed(1) + ' dB, so the signal arrives with ' + Math.pow(10, -l / 10).toExponential(1) + ' of the transmitted power. (Real buildings are worse.)';}"}],
            ["p", "Frequency matters too: the same distance costs 66.4 dB at 5 GHz against 60.0 dB at 2.4 GHz, and only 51.5 dB at 900 MHz. Lower frequencies travel farther and pass through walls better, but carry less data. That one trade-off explains most of the table below."]
        ]},
        {"h": "Choosing a wireless technology", "b": [
            ["table", ["Technology", "Band", "Typical range", "Data rate", "Power use", "Topology and use"], [
                ["Wi-Fi", "2.4, 5, 6 GHz", "tens of meters", "tens to hundreds of Mb/s", "High", "Star around a router: cameras, speakers, TVs"],
                ["Bluetooth Low Energy", "2.4 GHz", "10 to 50 m", "about 1 Mb/s raw", "Very low", "Phone to wearable, beacons, sensors"],
                ["Zigbee / Thread", "2.4 GHz (IEEE 802.15.4)", "10 to 30 m per hop", "250 kb/s", "Low", "Mesh: lights, sensors, switches"],
                ["Z-Wave", "About 900 MHz (908 MHz in the US)", "30 m or more per hop", "about 100 kb/s", "Low", "Mesh: locks, sensors; avoids the crowded 2.4 GHz band"],
                ["LoRa (LoRaWAN)", "Sub-GHz", "kilometers", "about 0.3 to 50 kb/s", "Very low", "Remote sensors reporting a few bytes occasionally"],
                ["Cellular (LTE-M, NB-IoT)", "Licensed bands", "miles", "up to hundreds of kb/s", "Medium", "Trackers, meters, vehicles"]]],
            ["p", "<b>Worked example: time to send data.</b> A 1 MB firmware image is 8 megabits. At 250 kb/s it needs 8 &divide; 0.25 = <b>32 s</b> even in the ideal case, and in a mesh with overhead and retries, minutes. A 1 KB message over LoRa at 5 kb/s takes 8,000 &divide; 5,000 = <b>1.6 s</b>, so a device that does that once a minute spends under 3% of its time transmitting, but cannot stream anything."],
            ["p", "Wi-Fi in the 2.4 GHz band has only three channels that do not overlap (1, 6 and 11 in the US), and Bluetooth, Zigbee and microwave ovens share the band, so a crowded building slows everything down."],
            ["predict", {"q": "Which technology best suits a soil-moisture sensor in a field 3 km from the farmhouse that sends 10 bytes every 15 minutes on a battery?", "opts": ["Wi-Fi", "LoRa", "Ethernet"], "ans": 1, "why": "LoRa gives kilometers of range at very low power, and 10 bytes every 15 minutes needs almost no data rate."}],
            ["predict", {"q": "By how many dB does free-space loss increase when the distance doubles?", "opts": ["About 3 dB", "About 6 dB", "About 20 dB"], "ans": 1, "why": "20 log10(2) = 6.02 dB for every doubling of distance."}]
        ]},
        {"h": "Mesh networks", "b": [
            ["p", "In a <b>mesh network</b> each device relays messages for its neighbors, so the network's range grows with the number of devices and there is no single path that can fail. If one node is removed, messages find another route. The price is complexity, extra delay at each hop, and the fact that mains-powered nodes must stay awake to relay, while battery nodes can sleep."],
            ["svg", _mesh()],
            ["predict", {"q": "What is the main advantage of a mesh over a star network for a house with thick walls?", "opts": ["Devices relay for each other, so range grows and one failure does not cut off the rest", "Mesh uses no power", "Mesh needs no radios"], "ans": 0, "why": "Relaying extends coverage and gives alternate routes around failed nodes."}]
        ]},
        {"h": "Check yourself", "b": [
            ["hint", "1. Calculate the free-space loss at 2.4 GHz for 30 m. How much more is it than at 15 m?"],
            ["hint", "2. A camera needs 4 Mb/s continuously and mains power. Compare Wi-Fi, Zigbee and BLE for it and choose one."],
            ["hint", "3. A door lock must run for two years on batteries and be reachable through a hub. Which link do you choose and why?"],
            ["hint", "4. Explain why a smart home hub often supports three or four different radios."]
        ]}
    ]
}

NOTES = {"6.5": LESSON_65, "6.6": LESSON_66}
