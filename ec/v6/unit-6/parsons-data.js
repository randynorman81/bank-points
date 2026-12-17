/* Unit 6 Parsons puzzles. Edit the steps here, then reload the page. steps = the right order. decoys = pieces that do not belong. */
window.V6_PARSONS = {
  unit: "6",
  title: "Unit 6: Networking and Communication",
  lessons: {
    "6.1": {
      title: "Addresses: MAC, IP, Private and Public",
      problems: [
        {
          title: "Two addresses for one device",
          story: "Put the steps of a laptop sending a message to a web server, using both addresses, in order.",
          steps: [
            "The laptop knows the server's IP address",
            "The laptop sends the packet to its router using the router's MAC address",
            "The router forwards the packet toward the server's network",
            "The server replies to the router's public IP address, and the router passes the reply to the laptop"
          ],
          decoys: ["The laptop changes its screen color first"],
          why: "The MAC address moves the packet across one local link. The IP address names the destination across networks."
        },
        {
          title: "Private or public?",
          story: "Put these addresses in order, from the one that only works inside a home network to the one that works across the internet.",
          steps: [
            "192.168.1.20 (private, inside the home)",
            "203.0.113.7 (public, on the internet)"
          ],
          decoys: [],
          why: "192.168 addresses are private and reused in many homes. Public addresses are routable across the internet."
        },
        {
          title: "Where a MAC address comes from",
          story: "Put the steps of a network card getting its MAC address into a message, in order.",
          steps: [
            "The network card has a MAC address set by its maker",
            "The operating system uses the card for a local connection",
            "The MAC address is placed in the frame header",
            "The frame goes out on the local link"
          ],
          decoys: [],
          why: "A MAC address stays on one local link. It is placed in each frame that leaves the device."
        },
        {
          title: "Get an address",
          story: "Put the steps of a device getting an IP address from a home router, in order.",
          steps: [
            "The device joins the Wi-Fi network",
            "The device asks the router for an address (DHCP)",
            "The router gives the device a private IP address",
            "The device uses that address until the lease ends"
          ],
          decoys: ["The device asks the router for a new paint color"],
          why: "DHCP is how most home devices get their addresses automatically."
        }
      ]
    },
    "6.2": {
      title: "The OSI Model",
      problems: [
        {
          title: "Layers from the top",
          story: "Put the seven OSI layers in order, from the top (application) to the bottom (physical).",
          steps: [
            "Application",
            "Presentation",
            "Session",
            "Transport",
            "Network",
            "Data Link",
            "Physical"
          ],
          decoys: [],
          why: "The seven layers are the standard model. Each layer does one job and passes its data down to the next layer."
        },
        {
          title: "Sending a web page request",
          story: "Put the layers that handle a web page request as it goes down the stack, in order.",
          steps: [
            "Application: the browser asks for a web page",
            "Transport: TCP adds a port number and a sequence number",
            "Network: IP adds the source and destination IP addresses",
            "Data Link: the frame gets the MAC addresses",
            "Physical: the signal travels over the cable or Wi-Fi"
          ],
          decoys: [],
          why: "Each layer adds its own header as the message goes down. The receiver removes the headers going up."
        },
        {
          title: "Find the broken layer",
          story: "Put the steps of finding the lowest working layer when a web page will not load, in order.",
          steps: [
            "Ping the router to check the Physical and Data Link layers",
            "Ping an IP address on the internet to check the Network layer",
            "Look up a name to check DNS in the Application layer",
            "Open the page to check the Application layer"
          ],
          decoys: ["Restart the printer"],
          why: "Test from the bottom up. The first layer that fails is the one to fix."
        },
        {
          title: "Headers in order",
          story: "Put the steps of a message being unwrapped by the receiver, in order.",
          steps: [
            "The physical layer receives the bits",
            "The data link layer removes the frame header",
            "The network layer removes the IP header",
            "The transport layer removes the TCP header and passes the data up"
          ],
          decoys: [],
          why: "The receiver removes headers in the reverse order the sender added them."
        }
      ]
    },
    "6.3": {
      title: "DNS: From Names to Addresses",
      problems: [
        {
          title: "Look up a name",
          story: "Put the steps of looking up a website name in DNS, in order.",
          steps: [
            "The browser asks the local resolver for the IP address of the name",
            "The resolver asks a DNS server",
            "The DNS server returns the IP address",
            "The browser connects to that IP address"
          ],
          decoys: ["The browser asks the name to introduce itself"],
          why: "DNS turns a name into an IP address. The browser then uses that address to connect."
        },
        {
          title: "A cached answer",
          story: "Put the steps of a DNS answer being reused, in order.",
          steps: [
            "The resolver receives an answer with a time to live",
            "The resolver stores the answer for that time",
            "Another request for the same name is answered from the stored copy",
            "After the time expires, the resolver asks again"
          ],
          decoys: [],
          why: "Caching speeds up DNS, and the time to live limits how old an answer can be."
        },
        {
          title: "Name hierarchy",
          story: "Put the parts of the name www.example.edu in order, from the most general to the most specific.",
          steps: [
            "edu (top-level domain)",
            "example (the organization)",
            "www (the host)"
          ],
          decoys: [],
          why: "Names are read from the right: the top-level domain comes first, then the organization, then the host."
        },
        {
          title: "Why the page is not found",
          story: "Put the steps of checking why a name does not resolve, in order.",
          steps: [
            "Check the spelling of the name",
            "Try the IP address directly",
            "Try a different DNS server",
            "If the IP address works and the name does not, the DNS answer is the problem"
          ],
          decoys: ["Turn the monitor off and on"],
          why: "Testing the IP address separates a DNS problem from a network problem."
        }
      ]
    },
    "6.4": {
      title: "Packets, Routers and NAT",
      problems: [
        {
          title: "A packet's trip",
          story: "Put the steps of a packet traveling from your home to a server, in order.",
          steps: [
            "Your device sends the packet to your home router",
            "The home router rewrites the private source address to its public address (NAT)",
            "The packet crosses the internet, with each router passing it on",
            "The server replies to the public address and the router sends it to your device"
          ],
          decoys: [],
          why: "NAT lets many private devices share one public address. The router keeps track of which device each reply belongs to."
        },
        {
          title: "What a router reads",
          story: "Put the steps of a router choosing where to send a packet, in order.",
          steps: [
            "Read the destination IP address in the packet header",
            "Look up the best matching route in the routing table",
            "Send the packet out the matching interface"
          ],
          decoys: ["Read the color of the cable"],
          why: "A router uses the destination IP and its routing table to choose the next hop."
        },
        {
          title: "Split a message",
          story: "Put the steps of splitting a file into packets and reassembling it, in order.",
          steps: [
            "The sender splits the file into numbered pieces",
            "Each piece is sent as its own packet",
            "Packets may arrive out of order",
            "The receiver puts the pieces back in order using the numbers"
          ],
          decoys: [],
          why: "Packets can take different routes. The numbers let the receiver rebuild the file."
        },
        {
          title: "A lost packet",
          story: "Put the steps of what happens when one packet is lost, in order.",
          steps: [
            "The receiver notices a missing number",
            "The receiver asks the sender to send that piece again",
            "The sender resends the missing packet",
            "The receiver rebuilds the complete file"
          ],
          decoys: [],
          why: "Reliable protocols detect missing pieces and resend them."
        }
      ]
    },
    "6.5": {
      title: "TCP, UDP, Ports and HTTPS",
      problems: [
        {
          title: "TCP handshake",
          story: "Put the steps of a TCP connection being opened, in order.",
          steps: [
            "The client sends a SYN packet",
            "The server replies with SYN-ACK",
            "The client sends an ACK",
            "The connection is open and data can flow"
          ],
          decoys: ["The server replies with a song"],
          why: "The three-way handshake confirms both sides are ready before data is sent."
        },
        {
          title: "Pick the protocol",
          story: "Put these choices in order, from the one that fits a live sensor stream to the one that fits a file download.",
          steps: [
            "A live sensor stream that can lose a few readings: UDP",
            "A file download that must arrive complete: TCP"
          ],
          decoys: [],
          why: "UDP is fast and does not resend lost data. TCP checks that every piece arrives."
        },
        {
          title: "Port and program",
          story: "Put the steps of a web server answering a request on port 443, in order.",
          steps: [
            "A request arrives at the server's address on port 443",
            "The operating system passes it to the web server program listening on 443",
            "The web server sends back the page"
          ],
          decoys: [],
          why: "A port number tells the operating system which program should receive the data."
        },
        {
          title: "HTTPS setup",
          story: "Put the steps of an HTTPS connection being secured, in order.",
          steps: [
            "The browser connects to the server over TCP",
            "The server sends its certificate",
            "The browser checks the certificate",
            "The browser and server agree on keys and encrypt the data"
          ],
          decoys: [],
          why: "The certificate proves the server's identity, and the keys protect the data."
        }
      ]
    },
    "6.6": {
      title: "Wired and Wireless Networks",
      problems: [
        {
          title: "Wi-Fi join",
          story: "Put the steps of a device joining a Wi-Fi network, in order.",
          steps: [
            "The device scans for networks",
            "The user selects the network and enters the password",
            "The device and the access point complete the security handshake",
            "The device gets an IP address"
          ],
          decoys: ["The device changes its wallpaper"],
          why: "Joining needs a shared password, a security handshake, and an address."
        },
        {
          title: "Why wireless is slower",
          story: "Put the steps of why a wireless link slows down when many devices share it, in order.",
          steps: [
            "Each device must wait for the radio channel to be free",
            "More devices means more waiting",
            "The total speed is shared among all the devices"
          ],
          decoys: [],
          why: "A wireless channel is shared. More devices means each one gets a smaller share."
        },
        {
          title: "Pick a link",
          story: "Put the steps of choosing between wired and wireless for a classroom sensor, in order.",
          steps: [
            "Decide how much data the sensor sends and how often",
            "Decide if the sensor can be near a cable",
            "Choose wired for a fixed device that needs a steady link",
            "Choose wireless for a device that must move"
          ],
          decoys: [],
          why: "Choose the link from the data, the location, and whether the device must move."
        },
        {
          title: "Short range protocols",
          story: "Put these short-range wireless choices in order, from the shortest range to the longest.",
          steps: [
            "Bluetooth Low Energy (about tens of meters)",
            "Zigbee or Z-Wave mesh (a home-wide network through relays)",
            "Wi-Fi (about a home or building)"
          ],
          decoys: [],
          why: "Each protocol trades range, speed, and power use. Mesh networks extend range by relaying through other devices."
        }
      ]
    },
    "6.7": {
      title: "Device Buses: Serial, I2C and SPI",
      problems: [
        {
          title: "A serial message",
          story: "Put the steps of sending one byte over a serial line, in order.",
          steps: [
            "The sender sends a start bit",
            "The sender sends the eight data bits, one at a time",
            "The sender sends a stop bit",
            "The receiver reads the bits at the agreed speed"
          ],
          decoys: [],
          why: "Serial sends one bit at a time over one wire, with start and stop bits to mark each byte."
        },
        {
          title: "I2C address",
          story: "Put the steps of a microcontroller reading a sensor over I2C, in order.",
          steps: [
            "The microcontroller sends a start condition",
            "It sends the sensor's address",
            "The sensor acknowledges",
            "The microcontroller sends or reads the data"
          ],
          decoys: ["It sends the sensor a cup of tea"],
          why: "I2C uses an address on a shared two-wire bus, so the microcontroller can talk to one device at a time."
        },
        {
          title: "SPI wiring",
          story: "Put the steps of a microcontroller talking to a device over SPI, in order.",
          steps: [
            "Select the device with its chip select line",
            "Send bits on the MOSI line, synchronized to the clock",
            "Receive bits on the MISO line",
            "Deselect the device when done"
          ],
          decoys: [],
          why: "SPI uses a clock and separate data lines, plus a chip select to choose the device."
        },
        {
          title: "Pick a bus",
          story: "Put the questions for choosing a bus for a sensor, in order.",
          steps: [
            "How fast must the data move?",
            "How many devices share the bus?",
            "How many wires can the project use?",
            "Pick the simplest bus that meets all three answers"
          ],
          decoys: ["How tall is the device?"],
          why: "Speed, number of devices, and wire count decide the bus. Choose the simplest one that works."
        }
      ]
    },
    "6.8": {
      title: "Unit Check: Troubleshooting a Connection",
      problems: [
        {
          title: "Troubleshooting order",
          story: "Put the steps of troubleshooting a connection that will not work, in order.",
          steps: [
            "Check the physical link: cable or Wi-Fi light",
            "Check the IP address the device received",
            "Ping the router",
            "Ping a public IP address",
            "Look up a name"
          ],
          decoys: ["Replace the keyboard"],
          why: "Work from the bottom layers up, and test one layer at a time."
        },
        {
          title: "Read the symptoms",
          story: "Put the steps of matching a symptom to its layer, in order.",
          steps: [
            "No link light: the Physical layer",
            "An address starting 169.254: no address from DHCP",
            "Ping works but a name fails: DNS",
            "The page loads but is slow: check bandwidth and congestion"
          ],
          decoys: [],
          why: "Each symptom points to one layer. Matching the symptom saves time."
        },
        {
          title: "Log the test",
          story: "Put the steps of recording a network test, in order.",
          steps: [
            "Write the test you ran",
            "Write the result you saw",
            "Write the layer the result points to",
            "Write the next test to run"
          ],
          decoys: [],
          why: "A test log tells you what you have ruled out and what to try next."
        },
        {
          title: "Fix one thing",
          story: "Put the steps of fixing a network problem safely, in order.",
          steps: [
            "Write down the current setting",
            "Change one setting",
            "Test again",
            "Keep the change only if the test passes"
          ],
          decoys: [],
          why: "Changing one thing at a time tells you which change fixed the problem."
        }
      ]
    }
  }
};
