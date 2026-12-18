/* Unit 6 assignments. Generated from tools/ec/u6.py by tools/site/mk_ec_content.py: edit that file, not this one.
   yours = the parts only the student can supply. check = the in-class question the teacher can ask. */
window.V6_ASSIGN = {
  "unit": "6",
  "title": "Unit 6: Networking and Communication",
  "lessons": {
    "6.1": {
      "title": "Find Your Own Addresses",
      "points": 30,
      "goal": "Find the real addresses of a device and its network, do the binary subnet arithmetic by hand, and design a network from a requirement.",
      "tasks": [
        "On one device you own or use at school, find and record its MAC address, IPv4 address, subnet mask, default gateway and DNS server (Windows: ipconfig /all; macOS or Linux: ifconfig or the network settings; Chromebook, Android or iPhone: the network details screen). Include a screenshot with anything private blurred.",
        "Say whether the IP address is private or public and which private range it is in. Then find your public IP address from a 'what is my IP' site and explain why it is different from the device address.",
        "Look up the first three pairs of the MAC address in an OUI lookup (search for 'MAC address vendor lookup') and report the manufacturer. Say whether the address might be a randomized one and how you can tell.",
        "Write your IP address and subnet mask in binary, octet by octet, showing the powers of two for each octet. Then calculate the network address and the broadcast address by hand.",
        "Calculate for each prefix the number of addresses and usable hosts: /16, /24, /25, /27, /29, /30. Present them in a table.",
        "Design. A school wing needs four separate networks of at most 50 devices each, starting from 192.168.10.0/24. Choose the prefix length, list the four network addresses, the usable range of each and the broadcast address of each.",
        "Explain why 169.254.x.x is a clue about DHCP, and describe in your own words the four DHCP steps that normally happen when a device joins a network.",
        "Case file. In four or five sentences, explain how a weakly protected store Wi-Fi network helped the thieves in the TJX case, using what you learned about local networks and addresses."
      ],
      "yours": [
        "Your device's real addresses with a screenshot",
        "Your binary arithmetic and network and broadcast addresses",
        "Your four-subnet design",
        "Your case file explanation"
      ],
      "submit": "Submit in Google Classroom as one typed document with screenshots or pasted tool output where asked. Show every calculation with its formula, numbers and units. If a tool is blocked on your school device, use it on a device where you have permission, or tell your teacher before the due date.",
      "check": "Is 172.20.4.9 private or public, and how do you know?"
    },
    "6.2": {
      "title": "Trace a Request Through the OSI Layers",
      "points": 30,
      "goal": "Follow one real action through all seven layers, measure what a page load really does using browser tools, and calculate the overhead of headers.",
      "tasks": [
        "Choose one action: loading a web page, sending a message, or opening a video. Make a table with one row per OSI layer from 7 down to 1: what happens at that layer, which protocol is used, and the unit of data (message, segment, packet, frame, bits).",
        "Open the browser developer tools (F12 or Control-Shift-I), choose the Network tab, reload a page, and click the first request. Record the request headers and the response headers, and the time spent in each of: DNS lookup, initial connection, SSL, waiting for the first byte, and download. Include a screenshot.",
        "Label each of the five timed stages with the OSI layer or layers it belongs to, and say which stage was the slowest on your connection.",
        "Overhead. A standard frame has 14 bytes of Ethernet header, 4 of trailer, 20 of IP header and 20 of TCP header. Calculate the percent of the frame that is data for payloads of 1, 20, 100, 500 and 1,460 bytes. Graph or tabulate the result and state what it means for a sensor sending 20-byte readings.",
        "MTU. Calculate the TCP payload that fits in a 1,500-byte packet and in a 576-byte packet (an old minimum), and how many full packets are needed to send a 100,000-byte file in each case.",
        "Troubleshooting. For each of the six symptoms in the lesson table, write the layer, one test you would run, and what a failed result would tell you.",
        "Pick one embedded protocol (CAN, I2C, BLE, Zigbee, MQTT) and say which layers it covers and which layers you would need to provide yourself.",
        "In four or five sentences, explain the benefit of layering and give one example of a layer being replaced without changing the others."
      ],
      "yours": [
        "Your chosen action and layer table",
        "Your developer-tools screenshot and timings",
        "Your overhead calculations",
        "Your troubleshooting table"
      ],
      "submit": "Submit in Google Classroom as one typed document with screenshots or pasted tool output where asked. Show every calculation with its formula, numbers and units. If a tool is blocked on your school device, use it on a device where you have permission, or tell your teacher before the due date.",
      "check": "Which layer adds the destination IP address, and which adds the destination MAC address?"
    },
    "6.3": {
      "title": "DNS Lookup Investigation",
      "points": 30,
      "goal": "Investigate DNS with real tools: records, the hierarchy, caching and its timing, and the privacy and security consequences.",
      "tasks": [
        "Choose three websites. For each, look up its A record (and AAAA if it has one) using nslookup, dig, or an online DNS lookup site. Record the addresses and the TTL.",
        "For one domain, find its NS, MX and TXT records. Say what each tells you about how the domain is run.",
        "Write out, for one of your sites, the full path a resolver follows from the root: the root, the TLD servers, then the domain's authoritative server. Name the servers you can find.",
        "Caching experiment. In the browser Network tab, load a page for the first time after a hard refresh and record the DNS lookup time. Then reload it and record it again. Explain the difference using the cache and TTL.",
        "TTL calculation. A record has a TTL of 60 s and 1,000 devices each look it up once a minute through one shared resolver. How many upstream queries per hour reach the authoritative server? Repeat for a TTL of 3,600 s. State the trade-off.",
        "Find where your browser's DNS over HTTPS setting is, say whether it is on, and explain what it changes about who can see your lookups.",
        "Explain what DNS spoofing is, what an attacker gains, and what DNSSEC adds. Then explain why a smart TV's DNS lookups can reveal a household's habits even when all its video traffic is encrypted.",
        "A smart camera ignores your network's DNS setting and uses a built-in public resolver. Describe two consequences for someone trying to manage or filter that network."
      ],
      "yours": [
        "Your lookups with addresses and TTLs",
        "Your cache timings",
        "Your TTL calculations",
        "Your explanations"
      ],
      "submit": "Submit in Google Classroom as one typed document with screenshots or pasted tool output where asked. Show every calculation with its formula, numbers and units. If a tool is blocked on your school device, use it on a device where you have permission, or tell your teacher before the due date.",
      "check": "A record's TTL is 300 s. A device asks at 0 s and again at 250 s. Which answer comes from the cache?"
    },
    "6.4": {
      "title": "Trace the Route",
      "points": 30,
      "goal": "Measure a real path across the internet, compare it with the physical minimum, practice longest-prefix routing and NAT, and write a packet splitter.",
      "tasks": [
        "Run traceroute (tracert on Windows) to two destinations, one nearby and one on another continent, or use an online traceroute tool. Paste the output. Report the number of hops and the round-trip time at the last hop for each.",
        "Identify any hop that has a private address or that shows asterisks, and explain what each means. Identify where the path leaves your own network.",
        "Physics check. For each destination estimate the straight-line distance, calculate the minimum round-trip time for fiber at 200,000 km/s, and compare it with your measured time. Explain the gap.",
        "TTL. Explain how traceroute uses the IP TTL field to discover each router. If a packet starts with TTL 30 and crosses 12 routers, what is the TTL on arrival?",
        "Routing table. A router has these routes: 10.0.0.0/8 to A, 10.20.0.0/16 to B, 10.20.30.0/24 to C, and a default to D. Choose the next hop for each destination: 10.5.5.5, 10.20.7.7, 10.20.30.40, 11.1.1.1 and 10.20.31.1, showing which routes match.",
        "NAT. Three devices at 192.168.1.10, .11 and .12 all connect to the same server from source port 50000. Write the translation table a router with public address 203.0.113.5 might build, and explain how it routes a reply to the right device.",
        "Write a Python or MicroPython program that splits a message of your choice into packets of 8 characters, numbers each packet, shuffles them, and puts them back in order using the numbers. Include the code and the output.",
        "In four or five sentences, explain why a cloud controller far away cannot control something that needs a response in 10 ms, with a number."
      ],
      "yours": [
        "Your traceroute output and analysis",
        "Your routing and NAT answers",
        "Your packet program and its output",
        "Your latency explanation"
      ],
      "submit": "Submit in Google Classroom as one typed document with screenshots or pasted tool output where asked. Show every calculation with its formula, numbers and units. If a tool is blocked on your school device, use it on a device where you have permission, or tell your teacher before the due date.",
      "check": "Which route wins for 10.20.30.40, and why?"
    },
    "6.5": {
      "title": "Ports and a Secure Page",
      "points": 30,
      "goal": "Inspect a real HTTPS connection, measure its setup cost, choose protocols for devices with numbers, and explain what encryption does and does not protect.",
      "tasks": [
        "Open a secure website. Click the padlock and record the certificate details: who it was issued to, who issued it, the dates it is valid, and the key type if shown. Include a screenshot.",
        "In the developer-tools Network tab, record the timing for the connection: initial connection, SSL, and waiting for the first byte. Using the round-trip time to the site (ping or traceroute), explain how many round trips the setup took.",
        "Make a table of five applications or devices you use, and for each give the transport (TCP or UDP), a likely port, and whether it is encrypted. Justify two of your choices.",
        "Build both messages for a 4-byte reading '21.5' on the topic 'home/temp': an MQTT publish (show the byte count) and the smallest HTTP POST you can write (show the exact text and count). Calculate how many times larger the HTTP version is.",
        "A battery sensor sends the reading every minute. If each transmission costs 0.5 mJ per 100 bytes on a radio, compare the daily energy of the MQTT and HTTP messages.",
        "Choose TCP or UDP for each of: a firmware download, a game's player positions, a payment, a DNS lookup, a live camera, and a once-a-minute temperature reading. Give one reason for each.",
        "Explain, in your own words, three things TLS provides and three things it does not hide. Then explain how a wrong clock on a device can break an HTTPS connection.",
        "Describe the TCP handshake with a diagram, and calculate the time before the first request can be sent over TCP with TLS 1.3 when the round-trip time is 80 ms."
      ],
      "yours": [
        "Your certificate screenshot and timing record",
        "Your protocol table",
        "Your MQTT and HTTP byte counts",
        "Your TLS explanations"
      ],
      "submit": "Submit in Google Classroom as one typed document with screenshots or pasted tool output where asked. Show every calculation with its formula, numbers and units. If a tool is blocked on your school device, use it on a device where you have permission, or tell your teacher before the due date.",
      "check": "Which two things can a person watching the network still see when you use HTTPS?"
    },
    "6.6": {
      "title": "Wired or Wireless for a Project",
      "points": 30,
      "goal": "Choose connections for a real project using requirements and calculations, not preference.",
      "tasks": [
        "Scenario. A school wants sensors in a greenhouse 150 m from the main building: 20 soil sensors (a 10-byte reading every 10 minutes, on batteries), 2 cameras (4 Mb/s each, mains powered) and a controller that opens vents. Write the requirements for each device type as a table: data rate, range, power source, how often it transmits, and the cost of an outage.",
        "Choose a connection technology for each device type from the lesson table. Justify every choice with at least two numbers or facts.",
        "Free-space loss. Calculate the free-space path loss at 2.4 GHz for 10 m, 50 m and 150 m, and for 900 MHz at 150 m. Explain which would suit the sensors and why, remembering that walls and plants add more loss.",
        "Data time. Calculate how long 1 KB takes at 250 kb/s, at 5 kb/s and at 1 Mb/s. Then calculate the fraction of the time a LoRa sensor transmitting 10 bytes every 10 minutes at 5 kb/s spends on the air.",
        "Battery. A sensor draws 20 mA for 100 ms for each transmission, once every 10 minutes, and 10 microamps asleep. Calculate the average current and the life on a 2,000 mAh battery with 80% usable.",
        "Mesh. Draw a mesh of at least 8 nodes for the greenhouse and mark the route a message takes from the farthest sensor to the controller. Then remove one node and show the new route.",
        "Wi-Fi survey. Use a phone Wi-Fi analyzer (or your network settings) to list the networks near you with channel numbers. Say which of channels 1, 6 and 11 is least crowded and what that means for a new device.",
        "Write a one-page recommendation for the school, with a diagram, a bill of materials (types and counts, no prices needed), and one risk with a plan to reduce it."
      ],
      "yours": [
        "Your requirements and technology choices",
        "Your calculations",
        "Your mesh diagram",
        "Your recommendation"
      ],
      "submit": "Submit in Google Classroom as one typed document with screenshots or pasted tool output where asked. Show every calculation with its formula, numbers and units. If a tool is blocked on your school device, use it on a device where you have permission, or tell your teacher before the due date.",
      "check": "Why is a sub-GHz radio better than 2.4 GHz for a sensor far from the hub?"
    },
    "6.7": {
      "title": "Bus Choice for a Sensor Board",
      "points": 30,
      "goal": "Use real buses in the simulator, calculate their timing, and choose the right bus for a board.",
      "tasks": [
        "In Wokwi, create a Pico project with an I2C device (for example an OLED display, an MPU6050 or a DS1307 clock) wired to GP0 (SDA) and GP1 (SCL). Run an I2C scan and paste the address your device reported. Look up its datasheet address and compare.",
        "Read a value from the I2C device (a register, a temperature or an acceleration) and print it with a label. Paste your code and a screenshot.",
        "UART. Wire the Pico's UART0 TX to UART1 RX (a loopback) and send a message you choose at 9,600 and then 115,200 baud. Paste the code and the received text. Measure with ticks_ms how long it takes to send 100 bytes at each speed, and compare it with the calculation 100 x 10 / baud.",
        "Draw the UART frame for the first letter of your first name (use the ASCII table) and write its bit sequence, least significant bit first.",
        "I2C timing. Calculate how long reading 6 bytes from a device takes at 100 kHz and at 400 kHz, including the address byte. Calculate the pull-up rise time for 4.7 kilohms and 2.2 kilohms with 120 pF, and say which values are valid at 400 kHz (300 ns limit).",
        "SPI. A display receives a 128 x 64 monochrome frame (1,024 bytes) over SPI. Calculate the time at 1 MHz and at 10 MHz, and the maximum refresh rate at each.",
        "Choose a bus for each of these and justify with numbers: a GPS module sending a line of text every second, six temperature sensors on a board, a flash memory chip for a data logger, and a sensor 300 m away in a factory.",
        "Explain, in four or five sentences, why two I2C devices with the same address cannot share a bus, and give two ways to fix it."
      ],
      "yours": [
        "Your Wokwi project links and screenshots",
        "Your measured and calculated UART times",
        "Your I2C and SPI calculations",
        "Your bus choices"
      ],
      "submit": "Submit in Google Classroom as one typed document with screenshots or pasted tool output where asked. Show every calculation with its formula, numbers and units. If a tool is blocked on your school device, use it on a device where you have permission, or tell your teacher before the due date.",
      "check": "How many clock pulses does one I2C byte take, and why?"
    },
    "6.8": {
      "title": "Unit Check: Fix a Broken Connection",
      "points": 50,
      "goal": "Diagnose broken connections from test results, write a report someone else could repeat, and show mastery of the unit's calculations.",
      "tasks": [
        "PART A, three faults (30 points). For each scenario, write a troubleshooting report with: the symptom, a table of the tests you would run in order with the result given, the first failing test and its layer, the cause, the single change you would make, and how you would prove it worked. Scenario 1: a smart plug shows offline. Its link is good, it has the address 169.254.8.14, and it cannot ping 192.168.1.1. Other devices on the same Wi-Fi work. The router was restarted yesterday and its DHCP pool is set to 192.168.1.100 to 192.168.1.110, with 11 devices now on the network.",
        "Scenario 2: a thermostat shows offline. It has 192.168.1.52, pings the router in 3 ms, pings 8.8.8.8 in 24 ms, resolves its server's name to 198.51.100.20, but cannot open a connection to that address on port 8883. A laptop on the same Wi-Fi can open the same server on port 443. The router has a rule written by an administrator last week that blocks all outbound ports except 80 and 443.",
        "Scenario 3: a door sensor shows offline. It connects, gets 192.168.1.60, and can reach the server on port 8883, but the TLS step fails with a certificate error. It was in a drawer for six months and lost its clock, which now shows the year 2000. Other devices work. Explain the cause, the evidence, and two ways to prevent it.",
        "Write a general troubleshooting checklist of at least eight tests in order for any device that cannot reach its cloud server, with the layer each one tests and what a failure means.",
        "Design a better device. List five design features (in firmware or in the setup process) that would make the three faults above easier to diagnose or less likely, for example a status LED, an error message, retry logic, or a keep-alive.",
        "Choose one fault of your own that you have met, or one you can create safely on a test network, and write a full report for it, including a screenshot of one test.",
        "Check your work: for each report, confirm that you changed only one thing and say how you would show a colleague the result.",
        "PART B, review problems (20 points). Show each calculation. Review problem 1. A network needs 60 devices. Give the prefix length and the number of usable addresses.",
        "Review problem 2. A 50-byte reading is sent in a TCP/IP/Ethernet frame (58 bytes of overhead). What percent of the frame is data?",
        "Review problem 3. A server is 5,000 km away by fiber. What is the minimum round-trip time, and how long is the TCP plus TLS 1.3 setup if the real RTT is 70 ms?",
        "Review problem 4. Free-space loss at 2,400 MHz is 60 dB at 10 m. What is it at 80 m?",
        "Review problem 5. How long does it take to send 200 bytes at 115,200 baud 8N1, and over I2C at 400 kHz (include the address byte)?",
        "Review problem 6. A packet for 10.4.5.6 matches the routes 10.0.0.0/8, 10.4.0.0/16 and 0.0.0.0/0. Which does the router use?",
        "Review problem 7. A record has TTL 900 s and 3,000 requests arrive in an hour through one resolver. How many queries reach the authoritative server at most?",
        "Review problem 8. In your own words, define NAT, MAC address, TLS and differential signaling."
      ],
      "yours": [
        "Your three fault reports and checklist",
        "Your own fault report",
        "Your design features",
        "Your answers to the review problems"
      ],
      "submit": "Submit in Google Classroom as one typed document with screenshots or pasted tool output where asked. Show every calculation with its formula, numbers and units. If a tool is blocked on your school device, use it on a device where you have permission, or tell your teacher before the due date.",
      "check": "Why do you change only one thing at a time when troubleshooting?"
    }
  }
};
