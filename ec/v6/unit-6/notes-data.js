/* Notes for the v6 course, Unit 6: Networking and Communication. Rendered by ../../notes-engine.js.
   Generated from tools/ec/u6.py by tools/site/mk_ec_content.py: edit that file, not this one. */
(function () {
  var D = (window.NOTES_DATA = window.NOTES_DATA || {});

  D["6.1"] = {
    "title": "Addresses: MAC, IP, Private and Public",
    "deck": "Every device on a network has at least two addresses. One is burned in at the factory. The other is assigned by the network and can change. Understanding both, and the arithmetic that splits an IP address, is the foundation for every other lesson in this unit.",
    "sections": [
      {
        "h": "The case",
        "b": [
          [
            "p",
            "Albert Gonzalez led a ring that stole huge numbers of payment card records from retailers, including TJX. Part of the method was driving around looking for weakly protected store Wi-Fi. Gonzalez was sentenced to 20 years in federal prison in 2010."
          ],
          [
            "p",
            "The technical lesson is that a wireless network extends beyond the walls of the building, so anyone within radio range can listen to it and try to join. Reports on the TJX breach said that the store networks used WEP, an early Wi-Fi encryption method with known flaws that can be broken in minutes. Once on a local network, an attacker can see devices' addresses, find the systems worth attacking, and look for traffic that is not protected. This lesson explains the addresses; the rest of the unit explains the layers, names, packets and protocols that sit on top of them."
          ]
        ]
      },
      {
        "h": "MAC addresses: the hardware's name",
        "b": [
          [
            "p",
            "A <b>MAC address</b> is a 48-bit address that the manufacturer assigns to a network interface. It is written as six pairs of hexadecimal digits, such as <code>3C:22:FB:9A:01:7E</code>. There are 2<sup>48</sup> = <b>281,474,976,710,656</b> of them, about 281 trillion."
          ],
          [
            "p",
            "The address has structure. The first 24 bits are the <b>OUI</b> (organizationally unique identifier), registered to the manufacturer, so anyone can look up who made a device from the first half of its MAC. The last 24 bits are assigned by the manufacturer to make each device unique. A MAC address identifies an interface on its <b>local</b> network segment, and it is used only for delivery within that segment: a router replaces the MAC addresses at each hop."
          ],
          [
            "p",
            "Two practical points. First, a MAC address can be changed in software, so a <b>MAC filter</b> that lets only listed devices join a network is a speed bump, not a lock: anyone who has observed an allowed MAC can copy it. Second, to stop tracking, modern phones use a <b>randomized MAC</b> for each Wi-Fi network, so the address a router sees may not be the one printed on the device."
          ],
          [
            "predict",
            {
              "q": "How many bits are in a MAC address?",
              "opts": [
                "32",
                "48",
                "128"
              ],
              "ans": 1,
              "why": "A MAC address is 48 bits, written as six pairs of hex digits."
            }
          ],
          [
            "predict",
            {
              "q": "Why is a MAC address filter on a Wi-Fi router weak protection?",
              "opts": [
                "A MAC address can be observed on the air and copied in software",
                "MAC addresses are too long to filter",
                "Routers cannot read MAC addresses"
              ],
              "ans": 0,
              "why": "MAC addresses are sent in the clear and can be set in software, so an attacker can impersonate an allowed device."
            }
          ]
        ]
      },
      {
        "h": "IPv4 addresses and the subnet mask",
        "b": [
          [
            "p",
            "An <b>IPv4 address</b> has 32 bits, written as four numbers from 0 to 255 (each number is one byte, or <i>octet</i>). That gives 2<sup>32</sup> = <b>4,294,967,296</b> addresses, which turned out not to be enough for a world of phones and sensors. <b>IPv6</b> uses 128 bits, 2<sup>128</sup> &asymp; 3.4 &times; 10<sup>38</sup> addresses, and is written in hexadecimal, such as <code>2001:db8::1</code>."
          ],
          [
            "p",
            "An IP address says <i>where</i> a device is, so it changes when the device moves to another network. The address has two parts: a <b>network part</b> shared by every device on the same network, and a <b>host part</b> that identifies the device. A <b>subnet mask</b> says where the split is. The mask 255.255.255.0 means the first 24 bits are the network part, which is also written <b>/24</b> (CIDR notation)."
          ],
          [
            "svg",
            "<svg viewBox=\"0 0 640 172\" role=\"img\" aria-label=\"the 32 bits of an IPv4 address, split into a 24-bit network part and an 8-bit host part\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"636\" height=\"168\" rx=\"10\" fill=\"#10141C\" stroke=\"#3A4658\" stroke-width=\"1.5\"/><text x=\"320\" y=\"18\" font-size=\"13\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">192.168.1.20 with the mask 255.255.255.0 (written /24)</text><text x=\"96\" y=\"44\" font-size=\"14\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">192</text><rect x=\"25\" y=\"54\" width=\"16\" height=\"28\" rx=\"3\" fill=\"#1C2A33\" stroke=\"#5FD8DF\" stroke-width=\"1.5\"/><text x=\"33.0\" y=\"73\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">1</text><rect x=\"43\" y=\"54\" width=\"16\" height=\"28\" rx=\"3\" fill=\"#1C2A33\" stroke=\"#5FD8DF\" stroke-width=\"1.5\"/><text x=\"51.0\" y=\"73\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">1</text><rect x=\"61\" y=\"54\" width=\"16\" height=\"28\" rx=\"3\" fill=\"#1C2A33\" stroke=\"#5FD8DF\" stroke-width=\"1.5\"/><text x=\"69.0\" y=\"73\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">0</text><rect x=\"79\" y=\"54\" width=\"16\" height=\"28\" rx=\"3\" fill=\"#1C2A33\" stroke=\"#5FD8DF\" stroke-width=\"1.5\"/><text x=\"87.0\" y=\"73\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">0</text><rect x=\"97\" y=\"54\" width=\"16\" height=\"28\" rx=\"3\" fill=\"#1C2A33\" stroke=\"#5FD8DF\" stroke-width=\"1.5\"/><text x=\"105.0\" y=\"73\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">0</text><rect x=\"115\" y=\"54\" width=\"16\" height=\"28\" rx=\"3\" fill=\"#1C2A33\" stroke=\"#5FD8DF\" stroke-width=\"1.5\"/><text x=\"123.0\" y=\"73\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">0</text><rect x=\"133\" y=\"54\" width=\"16\" height=\"28\" rx=\"3\" fill=\"#1C2A33\" stroke=\"#5FD8DF\" stroke-width=\"1.5\"/><text x=\"141.0\" y=\"73\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">0</text><rect x=\"151\" y=\"54\" width=\"16\" height=\"28\" rx=\"3\" fill=\"#1C2A33\" stroke=\"#5FD8DF\" stroke-width=\"1.5\"/><text x=\"159.0\" y=\"73\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">0</text><text x=\"240\" y=\"44\" font-size=\"14\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">168</text><rect x=\"169\" y=\"54\" width=\"16\" height=\"28\" rx=\"3\" fill=\"#1C2A33\" stroke=\"#5FD8DF\" stroke-width=\"1.5\"/><text x=\"177.0\" y=\"73\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">1</text><rect x=\"187\" y=\"54\" width=\"16\" height=\"28\" rx=\"3\" fill=\"#1C2A33\" stroke=\"#5FD8DF\" stroke-width=\"1.5\"/><text x=\"195.0\" y=\"73\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">0</text><rect x=\"205\" y=\"54\" width=\"16\" height=\"28\" rx=\"3\" fill=\"#1C2A33\" stroke=\"#5FD8DF\" stroke-width=\"1.5\"/><text x=\"213.0\" y=\"73\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">1</text><rect x=\"223\" y=\"54\" width=\"16\" height=\"28\" rx=\"3\" fill=\"#1C2A33\" stroke=\"#5FD8DF\" stroke-width=\"1.5\"/><text x=\"231.0\" y=\"73\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">0</text><rect x=\"241\" y=\"54\" width=\"16\" height=\"28\" rx=\"3\" fill=\"#1C2A33\" stroke=\"#5FD8DF\" stroke-width=\"1.5\"/><text x=\"249.0\" y=\"73\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">1</text><rect x=\"259\" y=\"54\" width=\"16\" height=\"28\" rx=\"3\" fill=\"#1C2A33\" stroke=\"#5FD8DF\" stroke-width=\"1.5\"/><text x=\"267.0\" y=\"73\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">0</text><rect x=\"277\" y=\"54\" width=\"16\" height=\"28\" rx=\"3\" fill=\"#1C2A33\" stroke=\"#5FD8DF\" stroke-width=\"1.5\"/><text x=\"285.0\" y=\"73\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">0</text><rect x=\"295\" y=\"54\" width=\"16\" height=\"28\" rx=\"3\" fill=\"#1C2A33\" stroke=\"#5FD8DF\" stroke-width=\"1.5\"/><text x=\"303.0\" y=\"73\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">0</text><text x=\"384\" y=\"44\" font-size=\"14\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">1</text><rect x=\"313\" y=\"54\" width=\"16\" height=\"28\" rx=\"3\" fill=\"#1C2A33\" stroke=\"#5FD8DF\" stroke-width=\"1.5\"/><text x=\"321.0\" y=\"73\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">0</text><rect x=\"331\" y=\"54\" width=\"16\" height=\"28\" rx=\"3\" fill=\"#1C2A33\" stroke=\"#5FD8DF\" stroke-width=\"1.5\"/><text x=\"339.0\" y=\"73\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">0</text><rect x=\"349\" y=\"54\" width=\"16\" height=\"28\" rx=\"3\" fill=\"#1C2A33\" stroke=\"#5FD8DF\" stroke-width=\"1.5\"/><text x=\"357.0\" y=\"73\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">0</text><rect x=\"367\" y=\"54\" width=\"16\" height=\"28\" rx=\"3\" fill=\"#1C2A33\" stroke=\"#5FD8DF\" stroke-width=\"1.5\"/><text x=\"375.0\" y=\"73\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">0</text><rect x=\"385\" y=\"54\" width=\"16\" height=\"28\" rx=\"3\" fill=\"#1C2A33\" stroke=\"#5FD8DF\" stroke-width=\"1.5\"/><text x=\"393.0\" y=\"73\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">0</text><rect x=\"403\" y=\"54\" width=\"16\" height=\"28\" rx=\"3\" fill=\"#1C2A33\" stroke=\"#5FD8DF\" stroke-width=\"1.5\"/><text x=\"411.0\" y=\"73\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">0</text><rect x=\"421\" y=\"54\" width=\"16\" height=\"28\" rx=\"3\" fill=\"#1C2A33\" stroke=\"#5FD8DF\" stroke-width=\"1.5\"/><text x=\"429.0\" y=\"73\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">0</text><rect x=\"439\" y=\"54\" width=\"16\" height=\"28\" rx=\"3\" fill=\"#1C2A33\" stroke=\"#5FD8DF\" stroke-width=\"1.5\"/><text x=\"447.0\" y=\"73\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">1</text><text x=\"528\" y=\"44\" font-size=\"14\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">20</text><rect x=\"457\" y=\"54\" width=\"16\" height=\"28\" rx=\"3\" fill=\"#3D3517\" stroke=\"#FDD877\" stroke-width=\"1.5\"/><text x=\"465.0\" y=\"73\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">0</text><rect x=\"475\" y=\"54\" width=\"16\" height=\"28\" rx=\"3\" fill=\"#3D3517\" stroke=\"#FDD877\" stroke-width=\"1.5\"/><text x=\"483.0\" y=\"73\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">0</text><rect x=\"493\" y=\"54\" width=\"16\" height=\"28\" rx=\"3\" fill=\"#3D3517\" stroke=\"#FDD877\" stroke-width=\"1.5\"/><text x=\"501.0\" y=\"73\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">0</text><rect x=\"511\" y=\"54\" width=\"16\" height=\"28\" rx=\"3\" fill=\"#3D3517\" stroke=\"#FDD877\" stroke-width=\"1.5\"/><text x=\"519.0\" y=\"73\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">1</text><rect x=\"529\" y=\"54\" width=\"16\" height=\"28\" rx=\"3\" fill=\"#3D3517\" stroke=\"#FDD877\" stroke-width=\"1.5\"/><text x=\"537.0\" y=\"73\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">0</text><rect x=\"547\" y=\"54\" width=\"16\" height=\"28\" rx=\"3\" fill=\"#3D3517\" stroke=\"#FDD877\" stroke-width=\"1.5\"/><text x=\"555.0\" y=\"73\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">1</text><rect x=\"565\" y=\"54\" width=\"16\" height=\"28\" rx=\"3\" fill=\"#3D3517\" stroke=\"#FDD877\" stroke-width=\"1.5\"/><text x=\"573.0\" y=\"73\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">0</text><rect x=\"583\" y=\"54\" width=\"16\" height=\"28\" rx=\"3\" fill=\"#3D3517\" stroke=\"#FDD877\" stroke-width=\"1.5\"/><text x=\"591.0\" y=\"73\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">0</text><polyline points=\"26,96 454,96\" fill=\"none\" stroke=\"#5FD8DF\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"240\" y=\"116\" font-size=\"12.5\" font-weight=\"700\" fill=\"#5FD8DF\" text-anchor=\"middle\">network part: 24 bits</text><text x=\"240\" y=\"131\" font-size=\"10.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">the same for every device on this network</text><polyline points=\"458,96 598,96\" fill=\"none\" stroke=\"#FDD877\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"528\" y=\"118\" font-size=\"12\" font-weight=\"700\" fill=\"#FDD877\" text-anchor=\"middle\">host part: 8 bits</text><text x=\"320\" y=\"156\" font-size=\"11.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">all host bits 0 = the network (192.168.1.0);  all host bits 1 = broadcast (192.168.1.255)</text></svg>"
          ],
          [
            "p",
            "To find the network address, <b>AND</b> the address with the mask, bit by bit. Run it on the example:"
          ],
          [
            "trace",
            {
              "lang": "py",
              "code": [
                "ip = [192, 168, 1, 20]",
                "mask = [255, 255, 255, 0]",
                "network = []",
                "for i in range(4):",
                "    network.append(ip[i] & mask[i])",
                "print(network)"
              ],
              "steps": [
                [
                  0,
                  {
                    "ip": "[192, 168, 1, 20]"
                  },
                  "",
                  "The device's address, as four numbers."
                ],
                [
                  1,
                  {
                    "ip": "[192, 168, 1, 20]",
                    "mask": "[255, 255, 255, 0]"
                  },
                  "",
                  "The subnet mask: 255 means 'this whole number belongs to the network part'."
                ],
                [
                  2,
                  {
                    "ip": "[192, 168, 1, 20]",
                    "mask": "[255, 255, 255, 0]",
                    "network": "[192, 168, 1, 0]"
                  },
                  "",
                  "An empty list for the network address."
                ],
                [
                  3,
                  {
                    "ip": "[192, 168, 1, 20]",
                    "mask": "[255, 255, 255, 0]",
                    "network": "[192, 168, 1, 0]",
                    "i": "0"
                  },
                  "",
                  "Do each of the four numbers in turn."
                ],
                [
                  4,
                  {
                    "ip": "[192, 168, 1, 20]",
                    "mask": "[255, 255, 255, 0]",
                    "network": "[192, 168, 1, 0]",
                    "i": "0"
                  },
                  "",
                  "The bitwise AND keeps a bit only if the mask bit is 1. 192 AND 255 is 192, but 20 AND 0 is 0: the host part is wiped out."
                ],
                [
                  3,
                  {
                    "ip": "[192, 168, 1, 20]",
                    "mask": "[255, 255, 255, 0]",
                    "network": "[192, 168, 1, 0]",
                    "i": "1"
                  },
                  "",
                  "Do each of the four numbers in turn."
                ],
                [
                  4,
                  {
                    "ip": "[192, 168, 1, 20]",
                    "mask": "[255, 255, 255, 0]",
                    "network": "[192, 168, 1, 0]",
                    "i": "1"
                  },
                  "",
                  "The bitwise AND keeps a bit only if the mask bit is 1. 192 AND 255 is 192, but 20 AND 0 is 0: the host part is wiped out."
                ],
                [
                  3,
                  {
                    "ip": "[192, 168, 1, 20]",
                    "mask": "[255, 255, 255, 0]",
                    "network": "[192, 168, 1, 0]",
                    "i": "2"
                  },
                  "",
                  "Do each of the four numbers in turn."
                ],
                [
                  4,
                  {
                    "ip": "[192, 168, 1, 20]",
                    "mask": "[255, 255, 255, 0]",
                    "network": "[192, 168, 1, 0]",
                    "i": "2"
                  },
                  "",
                  "The bitwise AND keeps a bit only if the mask bit is 1. 192 AND 255 is 192, but 20 AND 0 is 0: the host part is wiped out."
                ],
                [
                  3,
                  {
                    "ip": "[192, 168, 1, 20]",
                    "mask": "[255, 255, 255, 0]",
                    "network": "[192, 168, 1, 0]",
                    "i": "3"
                  },
                  "",
                  "Do each of the four numbers in turn."
                ],
                [
                  4,
                  {
                    "ip": "[192, 168, 1, 20]",
                    "mask": "[255, 255, 255, 0]",
                    "network": "[192, 168, 1, 0]",
                    "i": "3"
                  },
                  "",
                  "The bitwise AND keeps a bit only if the mask bit is 1. 192 AND 255 is 192, but 20 AND 0 is 0: the host part is wiped out."
                ],
                [
                  3,
                  {
                    "ip": "[192, 168, 1, 20]",
                    "mask": "[255, 255, 255, 0]",
                    "network": "[192, 168, 1, 0]",
                    "i": "3"
                  },
                  "",
                  "Do each of the four numbers in turn."
                ],
                [
                  5,
                  {
                    "ip": "[192, 168, 1, 20]",
                    "mask": "[255, 255, 255, 0]",
                    "network": "[192, 168, 1, 0]",
                    "i": "3"
                  },
                  "[192, 168, 1, 0]",
                  "The network address is 192.168.1.0."
                ]
              ]
            }
          ],
          [
            "slider",
            {
              "label": "Prefix length (the number after the slash)",
              "min": 8,
              "max": 30,
              "step": 1,
              "val": 24,
              "unit": "",
              "f": "function(x){var n = Math.pow(2, 32 - x); return '/' + x + ' gives ' + n.toLocaleString() + ' addresses, of which ' + (n - 2).toLocaleString() + ' can be given to devices (the network and broadcast addresses are reserved).';}"
            }
          ],
          [
            "p",
            "<b>Worked example: choosing a mask.</b> A building needs 50 devices on one network. A /26 has 2<sup>6</sup> = 64 addresses, so 64 &minus; 2 = <b>62 usable</b>, which fits. A /27 has 30 usable, which does not. Devices on the same network talk directly. For a device in 192.168.1.0/24 to reach 192.168.2.5, which has a different network part, it must send the traffic to the router."
          ],
          [
            "predict",
            {
              "q": "How many usable host addresses are in a /26 network?",
              "opts": [
                "26",
                "62",
                "64"
              ],
              "ans": 1,
              "why": "A /26 leaves 6 host bits: 2^6 = 64 addresses, minus the network and broadcast addresses, is 62."
            }
          ],
          [
            "predict",
            {
              "q": "What is the network address of 10.1.2.77 with the mask 255.255.255.0?",
              "opts": [
                "10.1.2.0",
                "10.1.0.0",
                "10.0.0.0"
              ],
              "ans": 0,
              "why": "The mask keeps the first three numbers and clears the last one, giving 10.1.2.0."
            }
          ]
        ]
      },
      {
        "h": "Private, public and special addresses",
        "b": [
          [
            "table",
            [
              "Range",
              "Size",
              "Use"
            ],
            [
              [
                "10.0.0.0 to 10.255.255.255 (10.0.0.0/8)",
                "16.8 million",
                "Private: large organizations"
              ],
              [
                "172.16.0.0 to 172.31.255.255 (172.16.0.0/12)",
                "1 million",
                "Private"
              ],
              [
                "192.168.0.0 to 192.168.255.255 (192.168.0.0/16)",
                "65,536",
                "Private: homes and schools"
              ],
              [
                "127.0.0.0/8 (usually 127.0.0.1)",
                "",
                "Loopback: 'this device', never leaves it"
              ],
              [
                "169.254.0.0/16",
                "",
                "Link-local: a device gives itself this when it asked for an address and got no answer"
              ],
              [
                "100.64.0.0/10",
                "",
                "Shared address space used by carriers (carrier-grade NAT)"
              ]
            ]
          ],
          [
            "p",
            "Private addresses are not routed on the public internet, so every home can use 192.168.1.x without conflict. Every other address is public. Your router has one public address that the whole house shares (lesson 6.4). Seeing <b>169.254.x.x</b> on a device is a useful clue: it means the device could not get an address from the network's DHCP server."
          ],
          [
            "predict",
            {
              "q": "A device has the address 169.254.33.8. What is the most likely problem?",
              "opts": [
                "It could not get an address from DHCP",
                "It is a public server",
                "It is using IPv6"
              ],
              "ans": 0,
              "why": "169.254.x.x is the link-local range a device assigns itself when no DHCP server answers."
            }
          ],
          [
            "predict",
            {
              "q": "Which of these is a private address?",
              "opts": [
                "172.20.5.9",
                "172.40.5.9",
                "11.20.5.9"
              ],
              "ans": 0,
              "why": "The private range 172.16.0.0 to 172.31.255.255 includes 172.20.5.9. 172.40 is outside it."
            }
          ]
        ]
      },
      {
        "h": "How a device gets an address, and finds a neighbor",
        "b": [
          [
            "p",
            "Most devices get an address from <b>DHCP</b> (Dynamic Host Configuration Protocol) in four steps, remembered as <b>DORA</b>: the device broadcasts a <i>Discover</i>, a server answers with an <i>Offer</i>, the device sends a <i>Request</i> for that address, and the server sends an <i>Acknowledgement</i>. The address comes with a <b>lease</b> (for example 24 hours) and the addresses of the router and DNS server. A device that must always be found at the same address, such as a printer or a camera, is given a <b>reservation</b> or a static address."
          ],
          [
            "p",
            "Inside a network, packets are delivered by MAC address, so a device that knows only an IP address has to find the MAC. <b>ARP</b> (Address Resolution Protocol) does it: the device broadcasts to the address FF:FF:FF:FF:FF:FF, 'who has 192.168.1.1?', and the owner replies with its MAC. The answer is cached for a short time. ARP has no authentication, so a device on the network can lie in its replies, a fact that many local-network attacks rely on."
          ],
          [
            "predict",
            {
              "q": "What does the 'D' in DORA stand for in DHCP?",
              "opts": [
                "Discover, the first broadcast from the device",
                "Deliver",
                "Domain"
              ],
              "ans": 0,
              "why": "The sequence is Discover, Offer, Request, Acknowledge."
            }
          ]
        ]
      },
      {
        "h": "Check yourself",
        "b": [
          [
            "hint",
            "1. Convert 192.168.1.20 to binary, octet by octet (192 = 128 + 64). Then find its network address and broadcast address with the mask /24."
          ],
          [
            "hint",
            "2. A school lab needs 100 devices on one network. Choose a prefix length and show how many usable addresses it gives."
          ],
          [
            "hint",
            "3. Explain why a laptop moved from home to school keeps its MAC address but changes its IP address."
          ],
          [
            "hint",
            "4. Read the case again. Name two things an attacker who has joined a local network can learn without breaking into any device."
          ]
        ]
      }
    ],
    "id": "6.1",
    "lessonFile": "6-1.html",
    "codehs": "Unit 6: Networking and Communication",
    "tags": [
      "Lesson 6.1"
    ]
  };

  D["6.2"] = {
    "title": "The OSI Model",
    "deck": "Network communication is split into seven layers. Each layer does one job and trusts the layers below it. The model gives engineers a shared vocabulary and a systematic way to find where a connection is broken.",
    "sections": [
      {
        "h": "Seven layers, seven jobs",
        "b": [
          [
            "table",
            [
              "#",
              "Layer",
              "Job",
              "Unit of data",
              "Examples"
            ],
            [
              [
                "7",
                "Application",
                "What the user's program wants to say",
                "message",
                "HTTP, DNS, MQTT"
              ],
              [
                "6",
                "Presentation",
                "Format, encoding, encryption",
                "message",
                "TLS, JSON, character sets"
              ],
              [
                "5",
                "Session",
                "Starting, keeping and ending a conversation",
                "message",
                "login sessions"
              ],
              [
                "4",
                "Transport",
                "Ports and reliability between programs",
                "segment / datagram",
                "TCP, UDP"
              ],
              [
                "3",
                "Network",
                "Addresses and routing between networks",
                "packet",
                "IP, ICMP"
              ],
              [
                "2",
                "Data link",
                "Delivery between neighbors on one network (MAC addresses)",
                "frame",
                "Ethernet, Wi-Fi, CAN"
              ],
              [
                "1",
                "Physical",
                "Bits as voltages, light or radio",
                "bits",
                "cable, radio, connector"
              ]
            ]
          ],
          [
            "p",
            "The usual memory aid, from the bottom up, is <i>Please Do Not Throw Sausage Pizza Away</i>. The model is a teaching tool, and real protocols do not always fit it neatly (TLS spans several layers). The internet itself uses a simpler four-layer <b>TCP/IP model</b>: link, internet (IP), transport (TCP/UDP) and application. What matters is the idea: each layer does one job, hides its details from the layers above, and can be replaced without disturbing the others. That is why the same web page works over Ethernet, Wi-Fi or a cellular link."
          ]
        ]
      },
      {
        "h": "Encapsulation: layers wrap data",
        "b": [
          [
            "p",
            "When a program sends data, each layer adds its own <b>header</b> (and sometimes a trailer) around what it was given. The receiving device removes them in reverse order. This wrapping is <b>encapsulation</b>."
          ],
          [
            "svg",
            "<svg viewBox=\"0 0 640 186\" role=\"img\" aria-label=\"an Ethernet frame containing an IP packet containing a TCP segment containing application data\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"636\" height=\"182\" rx=\"10\" fill=\"#10141C\" stroke=\"#3A4658\" stroke-width=\"1.5\"/><text x=\"320\" y=\"18\" font-size=\"12.5\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">each layer wraps the data from the layer above in its own header</text><rect x=\"20\" y=\"32\" width=\"600\" height=\"138\" rx=\"8\" fill=\"#10141C\" stroke=\"#7DD3DC\" stroke-width=\"1.5\"/><text x=\"50\" y=\"50\" font-size=\"11\" font-weight=\"700\" fill=\"#7DD3DC\" text-anchor=\"start\">Ethernet</text><text x=\"590\" y=\"50\" font-size=\"11\" font-weight=\"400\" fill=\"#7DD3DC\" text-anchor=\"end\">14 B header + 4 B trailer</text><rect x=\"46\" y=\"58\" width=\"548\" height=\"100\" rx=\"6\" fill=\"#14110A\" stroke=\"#FDD877\" stroke-width=\"1.5\"/><text x=\"70\" y=\"76\" font-size=\"11\" font-weight=\"700\" fill=\"#FDD877\" text-anchor=\"start\">IPv4</text><text x=\"568\" y=\"76\" font-size=\"11\" font-weight=\"400\" fill=\"#FDD877\" text-anchor=\"end\">20 B header</text><rect x=\"72\" y=\"84\" width=\"496\" height=\"62\" rx=\"6\" fill=\"#0A1710\" stroke=\"#34D399\" stroke-width=\"1.5\"/><text x=\"96\" y=\"102\" font-size=\"11\" font-weight=\"700\" fill=\"#34D399\" text-anchor=\"start\">TCP</text><text x=\"542\" y=\"102\" font-size=\"11\" font-weight=\"400\" fill=\"#34D399\" text-anchor=\"end\">20 B header</text><rect x=\"98\" y=\"108\" width=\"444\" height=\"30\" rx=\"4\" fill=\"#151A24\" stroke=\"#EAEFF6\" stroke-width=\"1.5\"/><text x=\"320\" y=\"128\" font-size=\"13\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">your data: up to 1,460 bytes</text></svg>"
          ],
          [
            "p",
            "The headers have real sizes, and they cost something. An Ethernet frame carries at most 1,500 bytes of payload (the <b>MTU</b>). Inside it, an IPv4 header takes at least 20 bytes and a TCP header at least 20, leaving <b>1,500 &minus; 20 &minus; 20 = 1,460 bytes</b> of application data per packet (the <b>MSS</b>). Add the 14-byte Ethernet header and the 4-byte check trailer, and the frame is 1,518 bytes."
          ],
          [
            "p",
            "<b>Worked example: efficiency.</b> A full packet carries 1,460 bytes of data in 1,518 bytes on the wire: 1,460 &divide; 1,518 = <b>96.2%</b> efficient. A sensor sends a 100-byte reading: 100 &divide; (100 + 20 + 20 + 14 + 4) = 100 &divide; 158 = <b>63.3%</b>. A one-byte reading is 1 &divide; 59 = <b>1.7%</b>. For tiny messages the headers are almost all of the traffic, which is why constrained devices use compact protocols, as lesson 6.5 shows."
          ],
          [
            "slider",
            {
              "label": "Application data in one packet",
              "min": 1,
              "max": 1460,
              "step": 1,
              "val": 100,
              "unit": " bytes",
              "f": "function(x){var total = x + 58; return x + ' bytes of data in a ' + total + '-byte frame: ' + (x / total * 100).toFixed(1) + '% of what is sent is your data, ' + (58 / total * 100).toFixed(1) + '% is headers.';}"
            }
          ],
          [
            "predict",
            {
              "q": "A 100-byte sensor reading is sent in one frame with 58 bytes of headers and trailer. What fraction of the frame is data?",
              "opts": [
                "About 63%",
                "About 96%",
                "About 37%"
              ],
              "ans": 0,
              "why": "100 / (100 + 58) = 0.633, so about 63%."
            }
          ],
          [
            "predict",
            {
              "q": "What is the largest TCP payload in a standard 1,500-byte Ethernet packet with 20-byte IP and TCP headers?",
              "opts": [
                "1,460 bytes",
                "1,500 bytes",
                "1,480 bytes"
              ],
              "ans": 0,
              "why": "1,500 - 20 (IP) - 20 (TCP) = 1,460 bytes."
            }
          ]
        ]
      },
      {
        "h": "Troubleshooting by layer",
        "b": [
          [
            "p",
            "The model is most useful when something breaks. Work from the <b>bottom up</b>, because a fault low in the stack looks like a fault everywhere above it."
          ],
          [
            "table",
            [
              "Symptom",
              "Likely layer",
              "First test"
            ],
            [
              [
                "No lights on the port, or no Wi-Fi signal",
                "1 Physical",
                "Check the cable, the radio, the power"
              ],
              [
                "Connected, but the device shows 169.254.x.x",
                "2 to 3: addressing",
                "Check that a DHCP server is reachable"
              ],
              [
                "Has an address, cannot reach anything beyond the local network",
                "3 Network",
                "Ping the router, then an outside address"
              ],
              [
                "Can ping 8.8.8.8 but not a website name",
                "7 Application: DNS",
                "Check the DNS server setting"
              ],
              [
                "Name resolves but the page never loads",
                "4 Transport",
                "Is the port blocked by a firewall?"
              ],
              [
                "Page loads but the browser warns about the certificate",
                "6 Presentation: TLS",
                "Check the certificate and the device clock"
              ]
            ]
          ],
          [
            "p",
            "Notice the last row. A device whose clock is wrong can reject a perfectly good certificate, because the certificate appears to be expired or not yet valid. Embedded devices without a battery-backed clock are the usual victims."
          ],
          [
            "predict",
            {
              "q": "A device can ping an outside address by number but cannot open a website by name. Which layer's service has failed?",
              "opts": [
                "Physical",
                "DNS, at the application layer",
                "Data link"
              ],
              "ans": 1,
              "why": "Reaching a number but not a name points at the service that turns names into numbers, DNS."
            }
          ]
        ]
      },
      {
        "h": "Where embedded protocols fit",
        "b": [
          [
            "table",
            [
              "Protocol",
              "Layers it covers",
              "Note"
            ],
            [
              [
                "Ethernet, Wi-Fi",
                "1 and 2",
                "Local delivery of frames"
              ],
              [
                "Bluetooth Low Energy, Zigbee, Z-Wave",
                "1 and 2, with their own higher layers",
                "Designed for low power"
              ],
              [
                "CAN, I<sup>2</sup>C, SPI, UART",
                "1 and 2 (on a board or in a vehicle)",
                "Lessons 6.7 and 8.2"
              ],
              [
                "IP",
                "3",
                "Used by Wi-Fi, Ethernet and Thread"
              ],
              [
                "TCP, UDP",
                "4",
                "Lesson 6.5"
              ],
              [
                "HTTP, MQTT, CoAP",
                "7",
                "How a sensor reports to a server"
              ]
            ]
          ],
          [
            "p",
            "A key engineering habit follows: when you choose a protocol, ask which layers it covers and which you must supply. Choosing I<sup>2</sup>C gives you a way to move bytes between two chips, but no names, no routing and no security."
          ]
        ]
      },
      {
        "h": "Check yourself",
        "b": [
          [
            "hint",
            "1. Describe what each of the seven layers does when your phone loads a web page, with one example for each layer."
          ],
          [
            "hint",
            "2. A 20-byte sensor reading is sent over TCP/IP on Ethernet. Calculate the frame size and the percent of it that is data."
          ],
          [
            "hint",
            "3. A smart plug shows a solid Wi-Fi signal, has a 192.168.1.x address, and the app says 'offline'. List the layers you would test in order and one test for each."
          ],
          [
            "hint",
            "4. Explain why the same web server can serve a laptop on Ethernet and a phone on cellular without changing, in terms of layers."
          ]
        ]
      }
    ],
    "id": "6.2",
    "lessonFile": "6-2.html",
    "codehs": "Unit 6: Networking and Communication",
    "tags": [
      "Lesson 6.2"
    ]
  };

  D["6.3"] = {
    "title": "DNS: From Names to Addresses",
    "deck": "People remember names. Computers route by numbers. DNS, the Domain Name System, translates one into the other, and because everything starts with a name lookup, a DNS failure looks like the whole internet is down.",
    "sections": [
      {
        "h": "A hierarchy of names",
        "b": [
          [
            "p",
            "A domain name is read <b>from right to left</b>. In <code>www.example.com</code>, the rightmost label <code>com</code> is the <b>top-level domain</b> (TLD), <code>example</code> is the domain registered under it, and <code>www</code> is a name the owner created within it. No single computer knows every name. The work is split across a hierarchy: 13 named <b>root servers</b> (each operated as hundreds of copies around the world) know who runs each TLD, the TLD servers know who runs each domain, and each domain has its own <b>authoritative servers</b> that hold the real answers."
          ],
          [
            "svg",
            "<svg viewBox=\"0 0 640 215\" role=\"img\" aria-label=\"a device asks a resolver, which asks the root, then the dot-com servers, then the site's own server, and returns the address\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"636\" height=\"211\" rx=\"10\" fill=\"#10141C\" stroke=\"#3A4658\" stroke-width=\"1.5\"/><rect x=\"14\" y=\"78\" width=\"110\" height=\"46\" rx=\"8\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2\"/><text x=\"69.0\" y=\"98\" font-size=\"12.5\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Your device</text><text x=\"69.0\" y=\"114\" font-size=\"10\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">asks the resolver</text><rect x=\"214\" y=\"78\" width=\"120\" height=\"46\" rx=\"8\" fill=\"#151A24\" stroke=\"#FDD877\" stroke-width=\"2\"/><text x=\"274.0\" y=\"98\" font-size=\"12.5\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Resolver</text><text x=\"274.0\" y=\"114\" font-size=\"10\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">(your ISP, 8.8.8.8, ...)</text><rect x=\"470\" y=\"18\" width=\"150\" height=\"46\" rx=\"8\" fill=\"#151A24\" stroke=\"#3A4658\" stroke-width=\"2\"/><text x=\"545.0\" y=\"38\" font-size=\"12.5\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Root servers</text><text x=\"545.0\" y=\"54\" font-size=\"10\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">know who runs .com</text><rect x=\"470\" y=\"78\" width=\"150\" height=\"46\" rx=\"8\" fill=\"#151A24\" stroke=\"#3A4658\" stroke-width=\"2\"/><text x=\"545.0\" y=\"98\" font-size=\"12.5\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">.com servers</text><text x=\"545.0\" y=\"114\" font-size=\"10\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">know example.com's servers</text><rect x=\"470\" y=\"138\" width=\"150\" height=\"46\" rx=\"8\" fill=\"#151A24\" stroke=\"#34D399\" stroke-width=\"2\"/><text x=\"545.0\" y=\"158\" font-size=\"12.5\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">example.com's server</text><text x=\"545.0\" y=\"174\" font-size=\"10\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">knows the real address</text><line x1=\"126\" y1=\"92\" x2=\"212\" y2=\"92\" stroke=\"#5FD8DF\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><text x=\"168\" y=\"80\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">1</text><line x1=\"336\" y1=\"86\" x2=\"468\" y2=\"40\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><text x=\"410\" y=\"56\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">2</text><line x1=\"336\" y1=\"101\" x2=\"468\" y2=\"101\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><text x=\"402\" y=\"94\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">3</text><line x1=\"336\" y1=\"116\" x2=\"468\" y2=\"158\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><text x=\"410\" y=\"146\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">4</text><line x1=\"212\" y1=\"112\" x2=\"126\" y2=\"112\" stroke=\"#34D399\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><text x=\"168\" y=\"128\" font-size=\"11\" font-weight=\"700\" fill=\"#34D399\" text-anchor=\"middle\">5: 192.0.2.10</text><text x=\"320\" y=\"198\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">the resolver remembers the answer for its TTL, so the next device gets it from the cache</text></svg>"
          ],
          [
            "p",
            "Your device does not walk the hierarchy itself. It asks one <b>recursive resolver</b> (provided by your network or a public service), which does the walk and returns the answer. That is why changing a device's DNS setting changes which resolver it trusts."
          ]
        ]
      },
      {
        "h": "Caching and time-to-live",
        "b": [
          [
            "p",
            "Every answer carries a <b>TTL</b> (time to live) in seconds: how long it may be remembered. During that time the resolver answers from its cache without asking anyone. Run it:"
          ],
          [
            "trace",
            {
              "lang": "py",
              "code": [
                "cache = {}",
                "",
                "def lookup(name, now):",
                "    if name in cache and cache[name][1] > now:",
                "        return cache[name][0], 'cache'",
                "    cache[name] = ('192.0.2.10', now + 300)",
                "    return cache[name][0], 'server'",
                "",
                "print(lookup('example.com', 0))",
                "print(lookup('example.com', 100))",
                "print(lookup('example.com', 400))"
              ],
              "steps": [
                [
                  0,
                  {
                    "cache": "{'example.com': ('192.0.2.10', 700)}"
                  },
                  "",
                  "Start with an empty cache."
                ],
                [
                  2,
                  {
                    "cache": "{'example.com': ('192.0.2.10', 700)}"
                  },
                  "",
                  "Define the lookup. It is not run yet."
                ],
                [
                  8,
                  {
                    "name": "example.com",
                    "now": "0"
                  },
                  "",
                  "Time 0: the first request. Nothing is cached."
                ],
                [
                  3,
                  {
                    "name": "example.com",
                    "now": "0"
                  },
                  "",
                  "Is the name cached, and has its time-to-live not yet run out?"
                ],
                [
                  5,
                  {
                    "name": "example.com",
                    "now": "0"
                  },
                  "",
                  "No: ask the real server and store the answer with an expiry time of now + 300 s."
                ],
                [
                  6,
                  {
                    "cache": "{'example.com': ('192.0.2.10', 700)}"
                  },
                  "('192.0.2.10', 'server')",
                  "The answer came from the server."
                ],
                [
                  9,
                  {
                    "name": "example.com",
                    "now": "100"
                  },
                  "",
                  "Time 100: the cached entry is valid until 300, so this comes from the cache."
                ],
                [
                  3,
                  {
                    "name": "example.com",
                    "now": "100"
                  },
                  "",
                  "Is the name cached, and has its time-to-live not yet run out?"
                ],
                [
                  4,
                  {
                    "cache": "{'example.com': ('192.0.2.10', 700)}"
                  },
                  "('192.0.2.10', 'cache')",
                  "Yes: answer from the cache without bothering a server."
                ],
                [
                  10,
                  {
                    "name": "example.com",
                    "now": "400"
                  },
                  "",
                  "Time 400: the entry expired at 300, so the resolver must ask again."
                ],
                [
                  3,
                  {
                    "name": "example.com",
                    "now": "400"
                  },
                  "",
                  "Is the name cached, and has its time-to-live not yet run out?"
                ],
                [
                  5,
                  {
                    "name": "example.com",
                    "now": "400"
                  },
                  "",
                  "No: ask the real server and store the answer with an expiry time of now + 300 s."
                ],
                [
                  6,
                  {
                    "cache": "{'example.com': ('192.0.2.10', 700)}"
                  },
                  "('192.0.2.10', 'server')",
                  "The answer came from the server."
                ]
              ]
            }
          ],
          [
            "p",
            "<b>Worked example: why caching matters.</b> Suppose 100 devices each look up the same name once a minute, which is 6,000 lookups an hour. With a TTL of 300 seconds, the resolver contacts the authoritative server at most once every 300 s, which is 3,600 &divide; 300 = <b>12 times an hour</b>, a reduction of 99.8%. The trade-off is freshness: if the owner moves the server to a new address, devices can keep using the old one for up to a full TTL. Short TTLs allow quick changes and cost more lookups, so owners lower the TTL just before a planned move."
          ],
          [
            "slider",
            {
              "label": "TTL of the record",
              "min": 10,
              "max": 86400,
              "step": 10,
              "val": 300,
              "unit": " s",
              "f": "function(x){var q = 3600 / x; return 'With 6,000 lookups an hour from a shared resolver, the authoritative server is asked at most ' + (q < 1 ? '1 time every ' + (x / 3600).toFixed(1) + ' hours' : q.toFixed(1) + ' times an hour') + ', a saving of ' + ((1 - Math.min(q, 6000) / 6000) * 100).toFixed(2) + '%.';}"
            }
          ],
          [
            "predict",
            {
              "q": "A record has a TTL of 600 seconds. A resolver answered it from the server at time 0. At time 450, a device asks the same name. Where does the answer come from?",
              "opts": [
                "The cache, because 450 is less than 600",
                "The authoritative server again",
                "The root server"
              ],
              "ans": 0,
              "why": "The cached entry is valid until time 600, so at 450 it is still fresh."
            }
          ]
        ]
      },
      {
        "h": "Record types",
        "b": [
          [
            "table",
            [
              "Record",
              "Holds",
              "Example"
            ],
            [
              [
                "A",
                "An IPv4 address for a name",
                "example.com &rarr; 192.0.2.10"
              ],
              [
                "AAAA",
                "An IPv6 address",
                "example.com &rarr; 2001:db8::10"
              ],
              [
                "CNAME",
                "An alias to another name",
                "www.example.com &rarr; example.com"
              ],
              [
                "MX",
                "Which servers accept email for a domain",
                "mail.example.com, priority 10"
              ],
              [
                "NS",
                "Which servers are authoritative for a domain",
                "ns1.example.com"
              ],
              [
                "TXT",
                "Free text, often used for proving ownership or email policy",
                "a verification code"
              ],
              [
                "PTR",
                "The reverse: an address back to a name",
                "10.2.0.192 &rarr; example.com"
              ]
            ]
          ],
          [
            "p",
            "Classic DNS uses <b>UDP port 53</b>, because a lookup is one small question and one small answer, and a retry is cheaper than a connection. It falls back to TCP port 53 when an answer is too large. Two newer forms hide the lookups from observers by wrapping them in encryption: <b>DNS over HTTPS</b> (port 443) and <b>DNS over TLS</b> (port 853)."
          ],
          [
            "predict",
            {
              "q": "Which record type converts a name to an IPv4 address?",
              "opts": [
                "A",
                "MX",
                "CNAME"
              ],
              "ans": 0,
              "why": "An A record holds an IPv4 address. AAAA is the IPv6 equivalent."
            }
          ]
        ]
      },
      {
        "h": "When DNS fails, or lies",
        "b": [
          [
            "p",
            "Because nearly every connection starts with a lookup, <b>a DNS outage looks like an internet outage</b>. In October 2016 an attack on a major DNS provider left many large websites unreachable for hours, although the sites themselves were running. Reports tied the attack traffic to a botnet of compromised internet-connected devices such as cameras, an example that returns in later units."
          ],
          [
            "p",
            "Lookups can also be forged. In <b>DNS spoofing</b> or cache poisoning, an attacker gets a resolver to store a false answer, so a real name leads to the attacker's server. <b>DNSSEC</b> adds digital signatures so that a resolver can check an answer is genuine. And lookups leak information: even when a page uses HTTPS, the DNS query reveals which sites a device is contacting, which is why a smart TV's lookups can say a lot about a household."
          ],
          [
            "warn",
            "Embedded-device trap: some devices ignore the network's DNS setting and use a hard-coded public resolver. A school's DNS filter, or a parent's, then has no effect on them, and a device that cannot reach its built-in resolver may stop working altogether."
          ],
          [
            "predict",
            {
              "q": "A device can reach 8.8.8.8 by number but no website by name. What is the best first guess?",
              "opts": [
                "The DNS resolver setting or service is failing",
                "The Wi-Fi radio is off",
                "The cable is unplugged"
              ],
              "ans": 0,
              "why": "Reaching a number proves the link and routing work, so the failure is in turning names into numbers."
            }
          ]
        ]
      },
      {
        "h": "Check yourself",
        "b": [
          [
            "hint",
            "1. Write the steps a resolver takes to find www.example.com when its cache is empty, naming each server it asks."
          ],
          [
            "hint",
            "2. A record has a TTL of 3,600 s. The owner changes the server's address. What is the longest time some users could still reach the old address?"
          ],
          [
            "hint",
            "3. Explain why a camera that ignores the network's DNS setting is a problem for a school's content filter."
          ],
          [
            "hint",
            "4. Why does DNS use UDP for ordinary lookups, and when does it use TCP?"
          ]
        ]
      }
    ],
    "id": "6.3",
    "lessonFile": "6-3.html",
    "codehs": "Unit 6: Networking and Communication",
    "tags": [
      "Lesson 6.3"
    ]
  };

  D["6.4"] = {
    "title": "Packets, Routers and NAT",
    "deck": "Data crosses the internet as packets. Routers pass each packet toward its destination, and NAT lets a whole home share one public address. The physics of distance sets a floor under every delay.",
    "sections": [
      {
        "h": "Why data is cut into packets",
        "b": [
          [
            "p",
            "A message is cut into <b>packets</b>. Each has a header (source address, destination address, length, a time-to-live counter, a checksum) and a piece of the data. Cutting messages up lets many conversations share one link, so a big file cannot hog a wire, and lets each packet find its own route, so a failed link loses a few packets, not the whole call."
          ],
          [
            "trace",
            {
              "lang": "py",
              "code": [
                "message = 'HELLO WORLD'",
                "size = 4",
                "packets = []",
                "for start in range(0, len(message), size):",
                "    packets.append(message[start:start + size])",
                "print(len(packets), packets)"
              ],
              "steps": [
                [
                  0,
                  {
                    "message": "HELLO WORLD"
                  },
                  "",
                  "The data to send, 11 characters including the space."
                ],
                [
                  1,
                  {
                    "message": "HELLO WORLD",
                    "size": "4"
                  },
                  "",
                  "Each packet will carry at most 4 characters (a very small MTU, to keep the example short)."
                ],
                [
                  2,
                  {
                    "message": "HELLO WORLD",
                    "size": "4",
                    "packets": "['HELL', 'O WO', 'RLD']"
                  },
                  "",
                  "A list to collect the packets."
                ],
                [
                  3,
                  {
                    "message": "HELLO WORLD",
                    "size": "4",
                    "packets": "['HELL', 'O WO', 'RLD']",
                    "start": "0"
                  },
                  "",
                  "Step through the message in jumps of 4: positions 0, 4 and 8."
                ],
                [
                  4,
                  {
                    "message": "HELLO WORLD",
                    "size": "4",
                    "packets": "['HELL', 'O WO', 'RLD']",
                    "start": "0"
                  },
                  "",
                  "Cut out the next 4 characters."
                ],
                [
                  3,
                  {
                    "message": "HELLO WORLD",
                    "size": "4",
                    "packets": "['HELL', 'O WO', 'RLD']",
                    "start": "4"
                  },
                  "",
                  "Step through the message in jumps of 4: positions 0, 4 and 8."
                ],
                [
                  4,
                  {
                    "message": "HELLO WORLD",
                    "size": "4",
                    "packets": "['HELL', 'O WO', 'RLD']",
                    "start": "4"
                  },
                  "",
                  "Cut out the next 4 characters."
                ],
                [
                  3,
                  {
                    "message": "HELLO WORLD",
                    "size": "4",
                    "packets": "['HELL', 'O WO', 'RLD']",
                    "start": "8"
                  },
                  "",
                  "Step through the message in jumps of 4: positions 0, 4 and 8."
                ],
                [
                  4,
                  {
                    "message": "HELLO WORLD",
                    "size": "4",
                    "packets": "['HELL', 'O WO', 'RLD']",
                    "start": "8"
                  },
                  "",
                  "Cut out the next 4 characters."
                ],
                [
                  3,
                  {
                    "message": "HELLO WORLD",
                    "size": "4",
                    "packets": "['HELL', 'O WO', 'RLD']",
                    "start": "8"
                  },
                  "",
                  "Step through the message in jumps of 4: positions 0, 4 and 8."
                ],
                [
                  5,
                  {
                    "message": "HELLO WORLD",
                    "size": "4",
                    "packets": "['HELL', 'O WO', 'RLD']",
                    "start": "8"
                  },
                  "3 ['HELL', 'O WO', 'RLD']",
                  "Three packets. The last one is shorter because the message ran out."
                ]
              ]
            }
          ],
          [
            "p",
            "Packets can arrive <b>out of order</b>, be <b>duplicated</b> or be <b>lost</b>. Putting them back in order and re-sending lost ones is not IP's job. IP is 'best effort'. That job belongs to TCP (lesson 6.5), or to the application when it uses UDP."
          ]
        ]
      },
      {
        "h": "Routers and routing tables",
        "b": [
          [
            "p",
            "A <b>router</b> joins networks. For each packet it reads the destination IP address, looks it up in its <b>routing table</b>, and forwards the packet to the next router that is closer. When several entries match, it uses the <b>longest matching prefix</b>, the most specific route. A router has a default route, 0.0.0.0/0, for 'everything else'."
          ],
          [
            "table",
            [
              "Destination prefix",
              "Send to"
            ],
            [
              [
                "10.0.0.0/8",
                "Router A"
              ],
              [
                "10.1.0.0/16",
                "Router B"
              ],
              [
                "0.0.0.0/0 (default)",
                "Router C"
              ]
            ]
          ],
          [
            "p",
            "<b>Worked examples.</b> A packet for <b>10.1.2.3</b> matches /8 and /16. The /16 is more specific, so it goes to <b>B</b>. A packet for <b>10.9.9.9</b> matches only the /8, so it goes to <b>A</b>. A packet for <b>8.8.8.8</b> matches only the default, so it goes to <b>C</b>."
          ],
          [
            "p",
            "Every IP packet carries a <b>TTL</b> (time to live), a number such as 64 that each router reduces by one. When it reaches 0 the router discards the packet and reports back. This stops a packet that is stuck in a loop from circling forever, and it is also how the <code>traceroute</code> tool works: it sends packets with TTL 1, 2, 3, and so on, and each router along the path reveals itself when it discards one."
          ],
          [
            "predict",
            {
              "q": "Using the table above, where does a packet for 10.1.200.5 go?",
              "opts": [
                "Router A",
                "Router B, because /16 is the more specific match",
                "Router C"
              ],
              "ans": 1,
              "why": "10.1.200.5 matches both 10.0.0.0/8 and 10.1.0.0/16, and the longest prefix (/16) wins."
            }
          ],
          [
            "predict",
            {
              "q": "A packet starts with TTL = 64 and crosses 10 routers. What is its TTL on arrival?",
              "opts": [
                "54",
                "64",
                "10"
              ],
              "ans": 0,
              "why": "Each router subtracts one, so 64 - 10 = 54."
            }
          ]
        ]
      },
      {
        "h": "NAT: many devices, one public address",
        "b": [
          [
            "p",
            "IPv4 ran short of addresses, so homes and schools use <b>NAT</b> (network address translation). Devices inside use private addresses. The router rewrites each outgoing packet so that it carries the router's single public address and a unique port number, and it remembers the mapping in a table. When the reply returns, the router looks up the port, restores the private address and forwards it."
          ],
          [
            "svg",
            "<svg viewBox=\"0 0 640 205\" role=\"img\" aria-label=\"three private addresses translated by the home router to one public address with different port numbers\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"636\" height=\"201\" rx=\"10\" fill=\"#10141C\" stroke=\"#3A4658\" stroke-width=\"1.5\"/><text x=\"100\" y=\"20\" font-size=\"12.5\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Inside (private)</text><text x=\"320\" y=\"20\" font-size=\"12.5\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Home router</text><text x=\"545\" y=\"20\" font-size=\"12.5\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Internet (public)</text><rect x=\"14\" y=\"40\" width=\"172\" height=\"34\" rx=\"8\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2\"/><text x=\"100\" y=\"62\" font-size=\"11.5\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">192.168.1.20:51000</text><line x1=\"188\" y1=\"57\" x2=\"236\" y2=\"74\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><rect x=\"14\" y=\"84\" width=\"172\" height=\"34\" rx=\"8\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2\"/><text x=\"100\" y=\"106\" font-size=\"11.5\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">192.168.1.21:51000</text><line x1=\"188\" y1=\"101\" x2=\"236\" y2=\"86\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><rect x=\"14\" y=\"128\" width=\"172\" height=\"34\" rx=\"8\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2\"/><text x=\"100\" y=\"150\" font-size=\"11.5\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">192.168.1.30:49500</text><line x1=\"188\" y1=\"145\" x2=\"236\" y2=\"98\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><rect x=\"238\" y=\"36\" width=\"164\" height=\"126\" rx=\"8\" fill=\"#151A24\" stroke=\"#FDD877\" stroke-width=\"2\"/><text x=\"320\" y=\"56\" font-size=\"11.5\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">translation table</text><text x=\"320\" y=\"82\" font-size=\"11.5\" font-weight=\"400\" fill=\"#EAEFF6\" text-anchor=\"middle\">20:51000  &rarr;  40001</text><text x=\"320\" y=\"104\" font-size=\"11.5\" font-weight=\"400\" fill=\"#EAEFF6\" text-anchor=\"middle\">21:51000  &rarr;  40002</text><text x=\"320\" y=\"126\" font-size=\"11.5\" font-weight=\"400\" fill=\"#EAEFF6\" text-anchor=\"middle\">30:49500  &rarr;  40003</text><text x=\"320\" y=\"154\" font-size=\"10.5\" font-weight=\"700\" fill=\"#FDD877\" text-anchor=\"middle\">public side: 203.0.113.5</text><rect x=\"468\" y=\"70\" width=\"154\" height=\"56\" rx=\"8\" fill=\"#151A24\" stroke=\"#34D399\" stroke-width=\"2\"/><text x=\"545\" y=\"94\" font-size=\"12.5\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">server</text><text x=\"545\" y=\"112\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">198.51.100.7:443</text><line x1=\"404\" y1=\"98\" x2=\"466\" y2=\"98\" stroke=\"#34D399\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><text x=\"320\" y=\"190\" font-size=\"11.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">three devices share one public address; the router keeps them apart by port number</text></svg>"
          ],
          [
            "p",
            "Consequences follow directly. The port number is 16 bits, so a router can track only about 65,000 simultaneous connections per public address. Connections started from outside have no table entry, so they are dropped, which gives NAT an accidental protective effect but is <b>not a firewall</b>. And a device behind NAT cannot be reached from outside unless the router is told where to forward it, which is why cloud-connected gadgets connect <i>out</i> to a server and wait. Some internet providers add a second layer of NAT (carrier-grade NAT, using 100.64.0.0/10), which makes inbound connections harder still. IPv6 removes the shortage, and with it the need for NAT."
          ]
        ]
      },
      {
        "h": "Delay: the speed of light is a floor",
        "b": [
          [
            "p",
            "Light in optical fiber travels at about 200,000 km/s, two thirds of its speed in a vacuum. So <b>distance alone</b> costs 5 ms for every 1,000 km one way. A path of 4,000 km, about the width of the United States, takes a minimum of 4,000 &divide; 200,000 = <b>20 ms one way and 40 ms for a round trip</b>, before any router, queue or server adds its own delay. No amount of money makes it faster, which is why services place servers near their users."
          ],
          [
            "slider",
            {
              "label": "Distance along the fiber",
              "min": 10,
              "max": 20000,
              "step": 10,
              "val": 4000,
              "unit": " km",
              "f": "function(x){var ow = x / 200; return 'Minimum one-way delay: ' + ow.toFixed(1) + ' ms.   Minimum round trip: ' + (2 * ow).toFixed(1) + ' ms.';}"
            }
          ],
          [
            "p",
            "For an embedded system this sets limits on what can be done remotely. A cloud controller 4,000 km away cannot close a control loop that needs a response in 10 ms, whatever the bandwidth. Time-critical decisions stay on the device, and the cloud gets summaries."
          ],
          [
            "predict",
            {
              "q": "What is the minimum round-trip time over 6,000 km of fiber at 200,000 km/s?",
              "opts": [
                "30 ms",
                "60 ms",
                "6 ms"
              ],
              "ans": 1,
              "why": "One way is 6,000 / 200,000 = 0.03 s = 30 ms, so the round trip is at least 60 ms."
            }
          ]
        ]
      },
      {
        "h": "Check yourself",
        "b": [
          [
            "hint",
            "1. A message of 10 bytes is split into packets of 3 bytes. How many packets are there and how large is the last one?"
          ],
          [
            "hint",
            "2. Add a route 10.1.2.0/24 to Router D to the table above. Where does 10.1.2.3 go now, and where does 10.1.3.3 go?"
          ],
          [
            "hint",
            "3. Two devices behind one NAT router both connect from port 51000. How does the router keep their replies apart?"
          ],
          [
            "hint",
            "4. A robot arm needs a decision within 15 ms. A cloud server is 3,000 km away by fiber. Show by calculation that it cannot make the decision, whatever its speed."
          ]
        ]
      }
    ],
    "id": "6.4",
    "lessonFile": "6-4.html",
    "codehs": "Unit 6: Networking and Communication",
    "tags": [
      "Lesson 6.4"
    ]
  };

  D["6.5"] = {
    "title": "TCP, UDP, Ports and HTTPS",
    "deck": "Some conversations must be reliable, such as a payment. Others need to be fast, such as a live video call. TCP and UDP are the two transport protocols that make those choices, ports say which program a packet is for, and HTTPS keeps the conversation private.",
    "sections": [
      {
        "h": "Ports: which program is it for?",
        "b": [
          [
            "p",
            "An IP address finds a <i>device</i>. A <b>port</b> (a 16-bit number, 0 to 65,535) finds the <i>program</i> on it. The pair, such as <code>203.0.113.5:443</code>, is a <b>socket</b>. A server listens on a well-known port, and the client picks a random <b>ephemeral</b> port (49,152 to 65,535 in the IANA recommendation) for its own end."
          ],
          [
            "table",
            [
              "Port",
              "Protocol",
              "Used for"
            ],
            [
              [
                "22",
                "TCP",
                "SSH, secure remote login"
              ],
              [
                "53",
                "UDP, TCP",
                "DNS"
              ],
              [
                "80",
                "TCP",
                "HTTP, web pages with no encryption"
              ],
              [
                "123",
                "UDP",
                "NTP, setting the clock"
              ],
              [
                "443",
                "TCP",
                "HTTPS, encrypted web and APIs"
              ],
              [
                "1883",
                "TCP",
                "MQTT, device messaging"
              ],
              [
                "8883",
                "TCP",
                "MQTT over TLS"
              ],
              [
                "5683",
                "UDP",
                "CoAP, lightweight device messaging"
              ]
            ]
          ],
          [
            "predict",
            {
              "q": "A web server and a mail server run on the same computer with one IP address. How does an arriving packet reach the right program?",
              "opts": [
                "By the destination port number",
                "By the MAC address",
                "By the TTL"
              ],
              "ans": 0,
              "why": "The IP address finds the computer, and the port number selects the program."
            }
          ]
        ]
      },
      {
        "h": "TCP: a reliable stream",
        "b": [
          [
            "p",
            "<b>TCP</b> gives a program the illusion of a reliable, ordered stream of bytes. It first sets up a connection with a <b>three-way handshake</b>, numbers every byte, has the receiver acknowledge what arrived, re-sends anything not acknowledged in time, and slows down if the receiver or the network cannot keep up."
          ],
          [
            "svg",
            "<svg viewBox=\"0 0 640 212\" role=\"img\" aria-label=\"the TCP three-way handshake: SYN, SYN-ACK, ACK\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"636\" height=\"208\" rx=\"10\" fill=\"#10141C\" stroke=\"#3A4658\" stroke-width=\"1.5\"/><text x=\"110\" y=\"22\" font-size=\"12.5\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Client (your device)</text><text x=\"530\" y=\"22\" font-size=\"12.5\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Server</text><line x1=\"110\" y1=\"34\" x2=\"110\" y2=\"196\" stroke=\"#8B9AAE\" stroke-width=\"2\"/><line x1=\"530\" y1=\"34\" x2=\"530\" y2=\"196\" stroke=\"#8B9AAE\" stroke-width=\"2\"/><line x1=\"112\" y1=\"62\" x2=\"528\" y2=\"86\" stroke=\"#5FD8DF\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><text x=\"320\" y=\"66\" font-size=\"11.5\" font-weight=\"700\" fill=\"#5FD8DF\" text-anchor=\"middle\">SYN: 'can we talk? my numbers start at x'</text><line x1=\"528\" y1=\"108\" x2=\"112\" y2=\"132\" stroke=\"#34D399\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><text x=\"320\" y=\"112\" font-size=\"11.5\" font-weight=\"700\" fill=\"#34D399\" text-anchor=\"middle\">SYN-ACK: 'yes; mine start at y; I got x'</text><line x1=\"112\" y1=\"150\" x2=\"528\" y2=\"174\" stroke=\"#FDD877\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><text x=\"320\" y=\"154\" font-size=\"11.5\" font-weight=\"700\" fill=\"#FDD877\" text-anchor=\"middle\">ACK: 'got y; here is my first data'</text><text x=\"40\" y=\"128\" font-size=\"10.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">one</text><text x=\"40\" y=\"142\" font-size=\"10.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">round</text><text x=\"40\" y=\"156\" font-size=\"10.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">trip</text></svg>"
          ],
          [
            "p",
            "That reliability has costs. The handshake takes <b>one round-trip time (RTT)</b> before any data can flow. The header is at least 20 bytes. And a lost packet makes everything behind it wait for the re-send. <b>Worked example.</b> With an RTT of 40 ms, TCP spends 40 ms on the handshake. Adding TLS 1.3 for HTTPS needs one more round trip to agree on keys, so the first request can leave after about <b>2 &times; 40 = 80 ms</b>, and the first byte of the answer cannot arrive before about 3 &times; 40 = <b>120 ms</b>, plus the server's own time."
          ],
          [
            "slider",
            {
              "label": "Round-trip time to the server",
              "min": 5,
              "max": 300,
              "step": 5,
              "val": 40,
              "unit": " ms",
              "f": "function(x){return 'TCP handshake: ' + x + ' ms.  TCP plus TLS 1.3 setup: ' + (2 * x) + ' ms before the first request can be sent.';}"
            }
          ],
          [
            "predict",
            {
              "q": "TCP with TLS 1.3 needs about two round trips of setup. With an RTT of 100 ms, how long before the first request can be sent?",
              "opts": [
                "About 100 ms",
                "About 200 ms",
                "About 400 ms"
              ],
              "ans": 1,
              "why": "One round trip for the TCP handshake and one for TLS makes about 2 x 100 = 200 ms."
            }
          ]
        ]
      },
      {
        "h": "UDP: fast, simple, no promises",
        "b": [
          [
            "p",
            "<b>UDP</b> adds only ports and a checksum to IP, in an <b>8-byte header</b>. There is no handshake, no acknowledgement, no ordering and no re-send. It is the right choice when speed matters more than perfection, or when the application will handle loss itself in a way that suits it: a lost video frame is better skipped than waited for, a DNS lookup is one small question that can simply be asked again, and a sensor that sends its newest reading every second does not need the old one re-sent."
          ],
          [
            "table",
            [
              "",
              "TCP",
              "UDP"
            ],
            [
              [
                "Setup",
                "Three-way handshake",
                "None"
              ],
              [
                "Delivery",
                "Guaranteed and ordered",
                "Best effort"
              ],
              [
                "Header",
                "20 bytes or more",
                "8 bytes"
              ],
              [
                "Typical use",
                "Web, email, file transfer, payments",
                "DNS, voice and video, games, some sensor data"
              ]
            ]
          ],
          [
            "predict",
            {
              "q": "A weather sensor sends a fresh temperature every second, and an old reading is useless once a new one is due. Which transport fits?",
              "opts": [
                "UDP, because a lost reading is not worth re-sending",
                "TCP, because every byte must arrive in order",
                "Neither, because ports are not allowed"
              ],
              "ans": 0,
              "why": "When stale data has no value, UDP avoids the delay of recovering it."
            }
          ]
        ]
      },
      {
        "h": "HTTPS and TLS: what the padlock does and does not do",
        "b": [
          [
            "p",
            "<b>HTTPS</b> is HTTP carried inside a <b>TLS</b> (Transport Layer Security) session. TLS provides three things. <b>Confidentiality</b>: the data is encrypted, so an eavesdropper sees scrambled bytes. <b>Integrity</b>: any change in transit is detected. <b>Authentication</b>: the server proves who it is with a <b>certificate</b> signed by a certificate authority that the client already trusts, so a stranger cannot pose as your bank."
          ],
          [
            "p",
            "What it does <i>not</i> hide: the server's IP address, the length and timing of the traffic, and (usually) the name of the site, which is visible during the handshake and in the DNS lookup. It also does not make the server trustworthy: a criminal can obtain a valid certificate for a look-alike name. And it depends on the device knowing the correct time, since a certificate has dates, so a device with a wrong clock may reject a perfectly good certificate or accept an expired one."
          ],
          [
            "p",
            "For a microcontroller, TLS is expensive. It needs memory for the buffers and certificates (typically tens of kilobytes of RAM), time for the public-key mathematics, and a way to update the list of trusted authorities for years. That is the real reason that many cheap devices still send data unprotected, and why a device that does protect its traffic deserves credit."
          ],
          [
            "predict",
            {
              "q": "Which of these does HTTPS NOT hide from someone watching the network?",
              "opts": [
                "The content of the page you requested",
                "Which server's IP address you connected to",
                "The password you typed into a form"
              ],
              "ans": 1,
              "why": "The IP address must be visible for the packets to be routed, so HTTPS cannot hide it."
            }
          ]
        ]
      },
      {
        "h": "Protocols built for devices",
        "b": [
          [
            "table",
            [
              "Protocol",
              "Transport",
              "Pattern",
              "Minimum overhead"
            ],
            [
              [
                "HTTP / HTTPS",
                "TCP",
                "A client requests, a server answers",
                "Hundreds of bytes of text headers is typical"
              ],
              [
                "MQTT",
                "TCP (port 1883, or 8883 with TLS)",
                "Publish and subscribe through a broker",
                "2 bytes of fixed header"
              ],
              [
                "CoAP",
                "UDP (port 5683)",
                "A lightweight request and response, like HTTP",
                "4 bytes of header"
              ]
            ]
          ],
          [
            "p",
            "<b>Worked example.</b> A sensor reports the temperature <code>21.5</code>. As an MQTT publish to the topic <code>home/temp</code>, the message is 2 bytes of fixed header, 2 bytes for the topic length, the 9-byte topic and the 4-byte payload: <b>2 + 2 + 9 + 4 = 17 bytes</b>. As the smallest practical HTTP POST (request line, a Host header, a Content-Length header, a blank line and the body) it is <b>64 bytes</b>, about 3.8 times as much, and a typical real request with more headers would be several times larger again. On a battery-powered radio, every byte sent costs energy, so the smaller message is a longer-lasting device."
          ],
          [
            "code",
            "py",
            "from umqtt.simple import MQTTClient       # a small MQTT library for MicroPython\n\nclient = MQTTClient('pico-kitchen', 'broker.example.com')\nclient.connect()\nclient.publish(b'home/temp', b'21.5')       # 17 bytes of MQTT\nclient.disconnect()"
          ],
          [
            "predict",
            {
              "q": "Which device protocol runs over UDP?",
              "opts": [
                "MQTT",
                "CoAP",
                "SSH"
              ],
              "ans": 1,
              "why": "CoAP is built on UDP (port 5683). MQTT and SSH use TCP."
            }
          ]
        ]
      },
      {
        "h": "Check yourself",
        "b": [
          [
            "hint",
            "1. Describe the three steps of the TCP handshake and what each side learns from it."
          ],
          [
            "hint",
            "2. A smart plug sends a 4-byte on/off state. Compare the bytes on the wire for MQTT and the smallest HTTP request, and say which saves more battery."
          ],
          [
            "hint",
            "3. Explain why a device with its clock set to 1970 may fail to connect to an HTTPS server, even though the server is working."
          ],
          [
            "hint",
            "4. Choose TCP or UDP for each: file download, a doorbell video stream, a DNS lookup, a firmware update. Give one reason each."
          ]
        ]
      }
    ],
    "id": "6.5",
    "lessonFile": "6-5.html",
    "codehs": "Unit 6: Networking and Communication",
    "tags": [
      "Lesson 6.5"
    ]
  };

  D["6.6"] = {
    "title": "Wired and Wireless Networks",
    "deck": "Devices connect by cable or by radio, and each choice trades speed, range, power and cost. A smart home uses several at once, so engineers choose by the requirement, not by the brand.",
    "sections": [
      {
        "h": "Wired links",
        "b": [
          [
            "p",
            "<b>Ethernet</b> over twisted-pair cable is the most reliable link: fast, low in interference and needing no battery. Common cable (Cat5e, Cat6) carries 1 Gb/s up to <b>100 m</b>. <b>Power over Ethernet (PoE)</b> sends power down the same cable (IEEE 802.3af supplies up to 15.4 W from the switch, about 12.95 W at the device; newer standards supply more), so a camera or access point needs only one cable. The costs are the cable run and the lack of mobility."
          ]
        ]
      },
      {
        "h": "Radio: frequency, wavelength and loss",
        "b": [
          [
            "p",
            "Radio signals weaken with distance. In free space the loss is the <b>free-space path loss</b>: <b>FSPL (dB) = 20 log<sub>10</sub>(d<sub>km</sub>) + 20 log<sub>10</sub>(f<sub>MHz</sub>) + 32.44</b>. <b>Worked example.</b> For Wi-Fi at 2,400 MHz: at 10 m (0.01 km) the loss is &minus;40 + 67.6 + 32.44 = <b>60 dB</b>; at 100 m it is <b>80 dB</b>. Every tenfold increase in distance costs 20 dB, which is 100 times less power, and every <b>doubling</b> costs 6 dB. Real buildings are far worse, because walls, floors and people absorb the signal."
          ],
          [
            "slider",
            {
              "label": "Distance at 2.4 GHz (free space)",
              "min": 1,
              "max": 200,
              "step": 1,
              "val": 10,
              "unit": " m",
              "f": "function(x){var l = 20 * Math.log10(x / 1000) + 20 * Math.log10(2400) + 32.44; return 'Free-space loss: ' + l.toFixed(1) + ' dB, so the signal arrives with ' + Math.pow(10, -l / 10).toExponential(1) + ' of the transmitted power. (Real buildings are worse.)';}"
            }
          ],
          [
            "p",
            "Frequency matters too: the same distance costs 66.4 dB at 5 GHz against 60.0 dB at 2.4 GHz, and only 51.5 dB at 900 MHz. Lower frequencies travel farther and pass through walls better, but carry less data. That one trade-off explains most of the table below."
          ]
        ]
      },
      {
        "h": "Choosing a wireless technology",
        "b": [
          [
            "table",
            [
              "Technology",
              "Band",
              "Typical range",
              "Data rate",
              "Power use",
              "Topology and use"
            ],
            [
              [
                "Wi-Fi",
                "2.4, 5, 6 GHz",
                "tens of meters",
                "tens to hundreds of Mb/s",
                "High",
                "Star around a router: cameras, speakers, TVs"
              ],
              [
                "Bluetooth Low Energy",
                "2.4 GHz",
                "10 to 50 m",
                "about 1 Mb/s raw",
                "Very low",
                "Phone to wearable, beacons, sensors"
              ],
              [
                "Zigbee / Thread",
                "2.4 GHz (IEEE 802.15.4)",
                "10 to 30 m per hop",
                "250 kb/s",
                "Low",
                "Mesh: lights, sensors, switches"
              ],
              [
                "Z-Wave",
                "About 900 MHz (908 MHz in the US)",
                "30 m or more per hop",
                "about 100 kb/s",
                "Low",
                "Mesh: locks, sensors; avoids the crowded 2.4 GHz band"
              ],
              [
                "LoRa (LoRaWAN)",
                "Sub-GHz",
                "kilometers",
                "about 0.3 to 50 kb/s",
                "Very low",
                "Remote sensors reporting a few bytes occasionally"
              ],
              [
                "Cellular (LTE-M, NB-IoT)",
                "Licensed bands",
                "miles",
                "up to hundreds of kb/s",
                "Medium",
                "Trackers, meters, vehicles"
              ]
            ]
          ],
          [
            "p",
            "<b>Worked example: time to send data.</b> A 1 MB firmware image is 8 megabits. At 250 kb/s it needs 8 &divide; 0.25 = <b>32 s</b> even in the ideal case, and in a mesh with overhead and retries, minutes. A 1 KB message over LoRa at 5 kb/s takes 8,000 &divide; 5,000 = <b>1.6 s</b>, so a device that does that once a minute spends under 3% of its time transmitting, but cannot stream anything."
          ],
          [
            "p",
            "Wi-Fi in the 2.4 GHz band has only three channels that do not overlap (1, 6 and 11 in the US), and Bluetooth, Zigbee and microwave ovens share the band, so a crowded building slows everything down."
          ],
          [
            "predict",
            {
              "q": "Which technology best suits a soil-moisture sensor in a field 3 km from the farmhouse that sends 10 bytes every 15 minutes on a battery?",
              "opts": [
                "Wi-Fi",
                "LoRa",
                "Ethernet"
              ],
              "ans": 1,
              "why": "LoRa gives kilometers of range at very low power, and 10 bytes every 15 minutes needs almost no data rate."
            }
          ],
          [
            "predict",
            {
              "q": "By how many dB does free-space loss increase when the distance doubles?",
              "opts": [
                "About 3 dB",
                "About 6 dB",
                "About 20 dB"
              ],
              "ans": 1,
              "why": "20 log10(2) = 6.02 dB for every doubling of distance."
            }
          ]
        ]
      },
      {
        "h": "Mesh networks",
        "b": [
          [
            "p",
            "In a <b>mesh network</b> each device relays messages for its neighbors, so the network's range grows with the number of devices and there is no single path that can fail. If one node is removed, messages find another route. The price is complexity, extra delay at each hop, and the fact that mains-powered nodes must stay awake to relay, while battery nodes can sleep."
          ],
          [
            "svg",
            "<svg viewBox=\"0 0 640 208\" role=\"img\" aria-label=\"a mesh network in which node C has failed and traffic from the hub to node E goes around it through D and F\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"636\" height=\"204\" rx=\"10\" fill=\"#10141C\" stroke=\"#3A4658\" stroke-width=\"1.5\"/><line x1=\"320\" y1=\"110\" x2=\"130\" y2=\"52\" stroke=\"#8B9AAE\" stroke-width=\"2\"/><line x1=\"320\" y1=\"110\" x2=\"320\" y2=\"40\" stroke=\"#FCA5A5\" stroke-width=\"2\" stroke-dasharray=\"4 4\"/><line x1=\"320\" y1=\"110\" x2=\"320\" y2=\"182\" stroke=\"#8B9AAE\" stroke-width=\"2\"/><line x1=\"130\" y1=\"52\" x2=\"130\" y2=\"170\" stroke=\"#8B9AAE\" stroke-width=\"2\"/><line x1=\"130\" y1=\"170\" x2=\"320\" y2=\"182\" stroke=\"#8B9AAE\" stroke-width=\"2\"/><line x1=\"320\" y1=\"40\" x2=\"510\" y2=\"52\" stroke=\"#8B9AAE\" stroke-width=\"2\"/><line x1=\"320\" y1=\"182\" x2=\"510\" y2=\"170\" stroke=\"#8B9AAE\" stroke-width=\"2\"/><line x1=\"510\" y1=\"52\" x2=\"510\" y2=\"170\" stroke=\"#8B9AAE\" stroke-width=\"2\"/><line x1=\"320\" y1=\"110\" x2=\"320\" y2=\"182\" stroke=\"#34D399\" stroke-width=\"3.5\"/><line x1=\"320\" y1=\"182\" x2=\"510\" y2=\"170\" stroke=\"#34D399\" stroke-width=\"3.5\"/><line x1=\"510\" y1=\"170\" x2=\"510\" y2=\"52\" stroke=\"#34D399\" stroke-width=\"3.5\"/><circle cx=\"320\" cy=\"110\" r=\"16\" fill=\"#151A24\" stroke=\"#FDD877\" stroke-width=\"2.5\"/><text x=\"320\" y=\"114\" font-size=\"11\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">hub</text><circle cx=\"130\" cy=\"52\" r=\"16\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2.5\"/><text x=\"130\" y=\"56\" font-size=\"11\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">A</text><circle cx=\"130\" cy=\"170\" r=\"16\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2.5\"/><text x=\"130\" y=\"174\" font-size=\"11\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">B</text><circle cx=\"320\" cy=\"40\" r=\"16\" fill=\"#151A24\" stroke=\"#FCA5A5\" stroke-width=\"2.5\"/><text x=\"320\" y=\"44\" font-size=\"11\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">C</text><circle cx=\"320\" cy=\"182\" r=\"16\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2.5\"/><text x=\"320\" y=\"186\" font-size=\"11\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">D</text><circle cx=\"510\" cy=\"52\" r=\"16\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2.5\"/><text x=\"510\" y=\"56\" font-size=\"11\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">E</text><circle cx=\"510\" cy=\"170\" r=\"16\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2.5\"/><text x=\"510\" y=\"174\" font-size=\"11\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">F</text><text x=\"320\" y=\"20\" font-size=\"11.5\" font-weight=\"700\" fill=\"#FCA5A5\" text-anchor=\"middle\">node C fails</text><text x=\"420\" y=\"150\" font-size=\"11.5\" font-weight=\"700\" fill=\"#34D399\" text-anchor=\"start\">traffic re-routes</text><text x=\"420\" y=\"166\" font-size=\"11\" font-weight=\"400\" fill=\"#34D399\" text-anchor=\"start\">hub &rarr; D &rarr; F &rarr; E</text></svg>"
          ],
          [
            "predict",
            {
              "q": "What is the main advantage of a mesh over a star network for a house with thick walls?",
              "opts": [
                "Devices relay for each other, so range grows and one failure does not cut off the rest",
                "Mesh uses no power",
                "Mesh needs no radios"
              ],
              "ans": 0,
              "why": "Relaying extends coverage and gives alternate routes around failed nodes."
            }
          ]
        ]
      },
      {
        "h": "Check yourself",
        "b": [
          [
            "hint",
            "1. Calculate the free-space loss at 2.4 GHz for 30 m. How much more is it than at 15 m?"
          ],
          [
            "hint",
            "2. A camera needs 4 Mb/s continuously and mains power. Compare Wi-Fi, Zigbee and BLE for it and choose one."
          ],
          [
            "hint",
            "3. A door lock must run for two years on batteries and be reachable through a hub. Which link do you choose and why?"
          ],
          [
            "hint",
            "4. Explain why a smart home hub often supports three or four different radios."
          ]
        ]
      }
    ],
    "id": "6.6",
    "lessonFile": "6-6.html",
    "codehs": "Unit 6: Networking and Communication",
    "tags": [
      "Lesson 6.6"
    ]
  };

  D["6.7"] = {
    "title": "Device Buses: Serial, I2C and SPI",
    "deck": "Inside a device, chips talk over short buses. Some send one bit at a time asynchronously, some share a clock, and some let many devices share two wires. Choosing a bus means trading pins, speed, distance and the number of devices.",
    "sections": [
      {
        "h": "Serial (UART): two wires, agreed timing",
        "b": [
          [
            "p",
            "A <b>UART</b> sends bytes one bit at a time on a single wire per direction (TX and RX), with <b>no shared clock</b>. Both ends agree in advance on the speed, the <b>baud rate</b> (bits per second), such as 9,600 or 115,200. The line idles HIGH. A byte begins with a low <b>start bit</b>, then eight data bits, <b>least significant first</b>, then a high <b>stop bit</b>. That is the common <b>8N1</b> format (8 data bits, no parity, 1 stop bit), which takes <b>10 bit-times for 8 bits of data</b>."
          ],
          [
            "svg",
            "<svg viewBox=\"0 0 640 168\" role=\"img\" aria-label=\"a UART frame carrying the letter A: idle high, a low start bit, eight data bits least significant first, a high stop bit\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"636\" height=\"164\" rx=\"10\" fill=\"#10141C\" stroke=\"#3A4658\" stroke-width=\"1.5\"/><polyline points=\"66,50 110,50 110,50 110,100 154,100 154,100 154,50 198,50 198,50 198,100 242,100 242,100 286,100 286,100 330,100 330,100 374,100 374,100 418,100 418,100 418,50 462,50 462,50 462,100 506,100 506,100 506,50 550,50 550,50 594,50\" fill=\"none\" stroke=\"#5FD8DF\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"88.0\" y=\"128\" font-size=\"12\" font-weight=\"700\" fill=\"#8B9AAE\" text-anchor=\"middle\">idle</text><line x1=\"66\" y1=\"36\" x2=\"66\" y2=\"112\" stroke=\"#3A4658\" stroke-width=\"1\" stroke-dasharray=\"4 4\"/><text x=\"132.0\" y=\"128\" font-size=\"12\" font-weight=\"700\" fill=\"#FDD877\" text-anchor=\"middle\">start</text><line x1=\"110\" y1=\"36\" x2=\"110\" y2=\"112\" stroke=\"#3A4658\" stroke-width=\"1\" stroke-dasharray=\"4 4\"/><text x=\"176.0\" y=\"128\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">1</text><line x1=\"154\" y1=\"36\" x2=\"154\" y2=\"112\" stroke=\"#3A4658\" stroke-width=\"1\" stroke-dasharray=\"4 4\"/><text x=\"220.0\" y=\"128\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">0</text><line x1=\"198\" y1=\"36\" x2=\"198\" y2=\"112\" stroke=\"#3A4658\" stroke-width=\"1\" stroke-dasharray=\"4 4\"/><text x=\"264.0\" y=\"128\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">0</text><line x1=\"242\" y1=\"36\" x2=\"242\" y2=\"112\" stroke=\"#3A4658\" stroke-width=\"1\" stroke-dasharray=\"4 4\"/><text x=\"308.0\" y=\"128\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">0</text><line x1=\"286\" y1=\"36\" x2=\"286\" y2=\"112\" stroke=\"#3A4658\" stroke-width=\"1\" stroke-dasharray=\"4 4\"/><text x=\"352.0\" y=\"128\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">0</text><line x1=\"330\" y1=\"36\" x2=\"330\" y2=\"112\" stroke=\"#3A4658\" stroke-width=\"1\" stroke-dasharray=\"4 4\"/><text x=\"396.0\" y=\"128\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">0</text><line x1=\"374\" y1=\"36\" x2=\"374\" y2=\"112\" stroke=\"#3A4658\" stroke-width=\"1\" stroke-dasharray=\"4 4\"/><text x=\"440.0\" y=\"128\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">1</text><line x1=\"418\" y1=\"36\" x2=\"418\" y2=\"112\" stroke=\"#3A4658\" stroke-width=\"1\" stroke-dasharray=\"4 4\"/><text x=\"484.0\" y=\"128\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">0</text><line x1=\"462\" y1=\"36\" x2=\"462\" y2=\"112\" stroke=\"#3A4658\" stroke-width=\"1\" stroke-dasharray=\"4 4\"/><text x=\"528.0\" y=\"128\" font-size=\"12\" font-weight=\"700\" fill=\"#FDD877\" text-anchor=\"middle\">stop</text><line x1=\"506\" y1=\"36\" x2=\"506\" y2=\"112\" stroke=\"#3A4658\" stroke-width=\"1\" stroke-dasharray=\"4 4\"/><text x=\"572.0\" y=\"128\" font-size=\"12\" font-weight=\"700\" fill=\"#8B9AAE\" text-anchor=\"middle\">idle</text><line x1=\"550\" y1=\"36\" x2=\"550\" y2=\"112\" stroke=\"#3A4658\" stroke-width=\"1\" stroke-dasharray=\"4 4\"/><text x=\"30\" y=\"56\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">1</text><text x=\"30\" y=\"106\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">0</text><text x=\"320\" y=\"18\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">0x41 ('A') sent least significant bit first at 9,600 baud (104 &micro;s per bit)</text><text x=\"320\" y=\"152\" font-size=\"11.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">10 bit-times for 8 bits of data: start, eight data bits, stop</text></svg>"
          ],
          [
            "trace",
            {
              "lang": "py",
              "code": [
                "byte = 0x41",
                "bits = []",
                "for i in range(8):",
                "    bits.append((byte >> i) & 1)",
                "print(bits)"
              ],
              "steps": [
                [
                  0,
                  {
                    "byte": "65"
                  },
                  "",
                  "0x41 is 65 in decimal, which is 01000001 in binary: the letter 'A'."
                ],
                [
                  1,
                  {
                    "byte": "65",
                    "bits": "[1, 0, 0, 0, 0, 0, 1, 0]"
                  },
                  "",
                  "A list to collect the bits as they would be sent."
                ],
                [
                  2,
                  {
                    "byte": "65",
                    "bits": "[1, 0, 0, 0, 0, 0, 1, 0]",
                    "i": "0"
                  },
                  "",
                  "A UART sends the least significant bit first, so start at bit 0."
                ],
                [
                  3,
                  {
                    "byte": "65",
                    "bits": "[1, 0, 0, 0, 0, 0, 1, 0]",
                    "i": "0"
                  },
                  "",
                  "Shift the byte right by i places and keep only the lowest bit."
                ],
                [
                  2,
                  {
                    "byte": "65",
                    "bits": "[1, 0, 0, 0, 0, 0, 1, 0]",
                    "i": "1"
                  },
                  "",
                  "A UART sends the least significant bit first, so start at bit 0."
                ],
                [
                  3,
                  {
                    "byte": "65",
                    "bits": "[1, 0, 0, 0, 0, 0, 1, 0]",
                    "i": "1"
                  },
                  "",
                  "Shift the byte right by i places and keep only the lowest bit."
                ],
                [
                  2,
                  {
                    "byte": "65",
                    "bits": "[1, 0, 0, 0, 0, 0, 1, 0]",
                    "i": "2"
                  },
                  "",
                  "A UART sends the least significant bit first, so start at bit 0."
                ],
                [
                  3,
                  {
                    "byte": "65",
                    "bits": "[1, 0, 0, 0, 0, 0, 1, 0]",
                    "i": "2"
                  },
                  "",
                  "Shift the byte right by i places and keep only the lowest bit."
                ],
                [
                  2,
                  {
                    "byte": "65",
                    "bits": "[1, 0, 0, 0, 0, 0, 1, 0]",
                    "i": "3"
                  },
                  "",
                  "A UART sends the least significant bit first, so start at bit 0."
                ],
                [
                  3,
                  {
                    "byte": "65",
                    "bits": "[1, 0, 0, 0, 0, 0, 1, 0]",
                    "i": "3"
                  },
                  "",
                  "Shift the byte right by i places and keep only the lowest bit."
                ],
                [
                  2,
                  {
                    "byte": "65",
                    "bits": "[1, 0, 0, 0, 0, 0, 1, 0]",
                    "i": "4"
                  },
                  "",
                  "A UART sends the least significant bit first, so start at bit 0."
                ],
                [
                  3,
                  {
                    "byte": "65",
                    "bits": "[1, 0, 0, 0, 0, 0, 1, 0]",
                    "i": "4"
                  },
                  "",
                  "Shift the byte right by i places and keep only the lowest bit."
                ],
                [
                  2,
                  {
                    "byte": "65",
                    "bits": "[1, 0, 0, 0, 0, 0, 1, 0]",
                    "i": "5"
                  },
                  "",
                  "A UART sends the least significant bit first, so start at bit 0."
                ],
                [
                  3,
                  {
                    "byte": "65",
                    "bits": "[1, 0, 0, 0, 0, 0, 1, 0]",
                    "i": "5"
                  },
                  "",
                  "Shift the byte right by i places and keep only the lowest bit."
                ],
                [
                  2,
                  {
                    "byte": "65",
                    "bits": "[1, 0, 0, 0, 0, 0, 1, 0]",
                    "i": "6"
                  },
                  "",
                  "A UART sends the least significant bit first, so start at bit 0."
                ],
                [
                  3,
                  {
                    "byte": "65",
                    "bits": "[1, 0, 0, 0, 0, 0, 1, 0]",
                    "i": "6"
                  },
                  "",
                  "Shift the byte right by i places and keep only the lowest bit."
                ],
                [
                  2,
                  {
                    "byte": "65",
                    "bits": "[1, 0, 0, 0, 0, 0, 1, 0]",
                    "i": "7"
                  },
                  "",
                  "A UART sends the least significant bit first, so start at bit 0."
                ],
                [
                  3,
                  {
                    "byte": "65",
                    "bits": "[1, 0, 0, 0, 0, 0, 1, 0]",
                    "i": "7"
                  },
                  "",
                  "Shift the byte right by i places and keep only the lowest bit."
                ],
                [
                  2,
                  {
                    "byte": "65",
                    "bits": "[1, 0, 0, 0, 0, 0, 1, 0]",
                    "i": "7"
                  },
                  "",
                  "A UART sends the least significant bit first, so start at bit 0."
                ],
                [
                  4,
                  {
                    "byte": "65",
                    "bits": "[1, 0, 0, 0, 0, 0, 1, 0]",
                    "i": "7"
                  },
                  "[1, 0, 0, 0, 0, 0, 1, 0]",
                  "Eight bits, lowest first: 1, 0, 0, 0, 0, 0, 1, 0."
                ]
              ]
            }
          ],
          [
            "p",
            "<b>Worked example.</b> At 9,600 baud one bit lasts 1 &divide; 9,600 = 104 &micro;s. Sending 16 bytes takes 16 &times; 10 &divide; 9,600 = <b>16.7 ms</b>. The throughput is only 960 bytes per second, because 20% of the bits are framing. If the two ends are set to different baud rates, the receiver samples at the wrong moments and sees garbage, the commonest serial bug of all."
          ],
          [
            "code",
            "py",
            "from machine import UART, Pin\n\nuart = UART(0, baudrate=9600, tx=Pin(0), rx=Pin(1))   # 8N1 by default\nuart.write(b'A')                                       # sends 0x41\nif uart.any():                                         # bytes waiting?\n    data = uart.read()"
          ],
          [
            "predict",
            {
              "q": "How long does it take to send 100 bytes at 115,200 baud in 8N1 format?",
              "opts": [
                "About 8.7 ms",
                "About 87 ms",
                "About 870 ms"
              ],
              "ans": 0,
              "why": "100 bytes x 10 bits = 1,000 bits, and 1,000 / 115,200 = 8.7 ms."
            }
          ]
        ]
      },
      {
        "h": "RS-232, RS-422 and RS-485: the same bits, different wires",
        "b": [
          [
            "table",
            [
              "Standard",
              "Signalling",
              "Typical reach",
              "Devices",
              "Use"
            ],
            [
              [
                "RS-232",
                "Single-ended, about &plusmn;3 to &plusmn;15 V",
                "about 15 m",
                "2 (point to point)",
                "Older PC ports, test equipment, some modems"
              ],
              [
                "RS-422",
                "Differential (a pair per signal)",
                "about 1,200 m",
                "1 sender, up to 10 receivers",
                "Long one-way links"
              ],
              [
                "RS-485",
                "Differential, two wires shared",
                "about 1,200 m at 100 kb/s; faster when shorter",
                "Up to 32 standard loads, more with newer parts",
                "Industrial sensors and controllers, building automation"
              ]
            ]
          ],
          [
            "p",
            "<b>Differential signaling</b> sends the signal as the <i>difference</i> between two wires. Noise from a motor or a long cable reaches both wires almost equally, so the difference is unchanged. That is why RS-485 reaches a kilometer in a noisy factory where a single-ended line gives up at 15 m, and why the CAN bus in a car (lesson 8.2) works the same way. Protocols such as <b>Modbus RTU</b> run on top of RS-485 to give each device an address."
          ]
        ]
      },
      {
        "h": "I<sup>2</sup>C: two wires, many devices",
        "b": [
          [
            "p",
            "<b>I<sup>2</sup>C</b> (Inter-Integrated Circuit) connects many chips with just two wires: <b>SDA</b> (data) and <b>SCL</b> (clock). One <b>controller</b> (master) drives the clock; each <b>target</b> (slave) has a 7-bit <b>address</b>. Both lines are <b>open-drain</b>: a device can only pull a line low, and <b>pull-up resistors</b> (commonly 4.7 k&Omega;) pull it high. Every byte is followed by an <b>acknowledge</b> bit, so a byte takes 9 clock pulses. Standard speed is 100 kHz, fast mode 400 kHz."
          ],
          [
            "p",
            "<b>Worked example: time.</b> Reading 16 bytes from a device at 100 kHz means one address byte plus 16 data bytes, 17 bytes at 9 clocks each: 17 &times; 9 = 153 clocks = <b>about 1.53 ms</b>, plus the start and stop conditions. <b>Worked example: pull-up size.</b> The line rises through the pull-up resistor and the wiring's capacitance, with a rise time of about 0.85 &times; R &times; C. With 4.7 k&Omega; and 100 pF of wiring, it is 0.85 &times; 4,700 &times; 100 &times; 10<sup>&minus;12</sup> = <b>398 ns</b>, which is inside the 1,000 ns limit for 100 kHz but <i>over</i> the 300 ns limit for 400 kHz. For fast mode use a smaller pull-up, 2.2 k&Omega; gives 186 ns. The standard limits a bus to 400 pF in total."
          ],
          [
            "code",
            "py",
            "from machine import I2C, Pin\n\ni2c = I2C(0, sda=Pin(0), scl=Pin(1), freq=400000)\nprint([hex(a) for a in i2c.scan()])         # addresses that answered, e.g. ['0x76']\n\ndata = i2c.readfrom_mem(0x76, 0xD0, 1)      # read 1 byte from register 0xD0 of the device at 0x76"
          ],
          [
            "predict",
            {
              "q": "Two I2C chips on the same bus both have the fixed address 0x68. What happens?",
              "opts": [
                "They conflict, because every device on a bus needs a unique address",
                "They work normally",
                "The faster one wins"
              ],
              "ans": 0,
              "why": "I2C addressing is by address only, so two devices with the same address answer at the same time and corrupt each other."
            }
          ],
          [
            "predict",
            {
              "q": "Why does an I2C bus need pull-up resistors?",
              "opts": [
                "Devices can only pull the lines low, so something must pull them high",
                "To slow the clock",
                "To provide the address"
              ],
              "ans": 0,
              "why": "The lines are open-drain, so the HIGH level comes from the pull-up resistors."
            }
          ]
        ]
      },
      {
        "h": "SPI: four wires, speed",
        "b": [
          [
            "p",
            "<b>SPI</b> (Serial Peripheral Interface) trades wires for speed. A controller drives a clock (<b>SCK</b>) and sends data on <b>MOSI</b> while receiving on <b>MISO</b> at the same moment (full duplex), and each target has its own <b>chip-select</b> (CS) line, pulled low to talk to it. There are no addresses and no acknowledgements. Clock speeds of 1 to tens of MHz are routine, so 16 bytes at 1 MHz take 16 &times; 8 &divide; 1,000,000 = <b>128 &micro;s</b>, twelve times faster than I<sup>2</sup>C at 100 kHz. The cost is one extra CS pin per device."
          ],
          [
            "code",
            "py",
            "from machine import SPI, Pin\n\nspi = SPI(0, baudrate=1_000_000, sck=Pin(2), mosi=Pin(3), miso=Pin(4))\ncs = Pin(5, Pin.OUT, value=1)\n\ncs.value(0)                      # select the device\nspi.write(b'\\x9f')               # send a command\nid = spi.read(3)                 # read 3 bytes back\ncs.value(1)                      # deselect"
          ],
          [
            "table",
            [
              "",
              "UART",
              "I<sup>2</sup>C",
              "SPI"
            ],
            [
              [
                "Wires",
                "2 (TX, RX), plus ground",
                "2 (SDA, SCL), shared by all",
                "3 shared + 1 CS per device"
              ],
              [
                "Clock",
                "none (agreed baud rate)",
                "from the controller",
                "from the controller"
              ],
              [
                "Devices",
                "2",
                "many, by address (limited by addresses and capacitance)",
                "many, one CS pin each"
              ],
              [
                "Typical speed",
                "9.6 to 115 kb/s",
                "100 to 400 kb/s (up to 3.4 Mb/s)",
                "1 to 50 Mb/s or more"
              ],
              [
                "16 bytes takes",
                "16.7 ms at 9,600 baud",
                "1.53 ms at 100 kHz",
                "128 &micro;s at 1 MHz"
              ],
              [
                "Distance",
                "meters (RS-485: 1 km)",
                "centimeters to a meter",
                "centimeters"
              ],
              [
                "Best for",
                "Two devices, GPS, consoles",
                "Many slow sensors on few pins",
                "Displays, flash memory, fast sensors"
              ]
            ]
          ],
          [
            "predict",
            {
              "q": "You must connect a fast display and a flash memory chip with the highest throughput. Which bus?",
              "opts": [
                "SPI",
                "I2C at 100 kHz",
                "RS-232"
              ],
              "ans": 0,
              "why": "SPI offers the highest speed of these, and the extra chip-select pin is a small cost."
            }
          ]
        ]
      },
      {
        "h": "Check yourself",
        "b": [
          [
            "hint",
            "1. Draw the UART frame for the byte 0x55 (01010101) and state how long it lasts at 19,200 baud."
          ],
          [
            "hint",
            "2. Calculate the I<sup>2</sup>C rise time for a 10 k&Omega; pull-up and 200 pF, and say whether it is allowed at 100 kHz and at 400 kHz."
          ],
          [
            "hint",
            "3. A board has one I<sup>2</sup>C temperature sensor, an SPI display, and a GPS on a UART. How many pins does it need, at least?"
          ],
          [
            "hint",
            "4. Explain why RS-485 works over a kilometer of cable beside a factory motor and RS-232 does not."
          ]
        ]
      }
    ],
    "id": "6.7",
    "lessonFile": "6-7.html",
    "codehs": "Unit 6: Networking and Communication",
    "tags": [
      "Lesson 6.7"
    ]
  };

  D["6.8"] = {
    "title": "Unit Check: Troubleshooting a Connection",
    "deck": "This unit ends with a problem to solve. A device cannot reach its cloud server. Use the layers, addresses and ports to find the fault, and write it up so that someone else could repeat your test.",
    "tags": [
      "Unit check"
    ],
    "sections": [
      {
        "h": "The method: bottom-up, one test at a time",
        "b": [
          [
            "p",
            "A smart thermostat shows <b>offline</b>, but the router's lights are on and a laptop on the same Wi-Fi reaches the internet. Where is the fault? Guessing wastes hours. A professional works from the physical layer upward, <b>changing nothing until a test says what is wrong</b>, because a fault low in the stack makes everything above it fail, and because every guess-fix that does not help hides the evidence. Record each test, what you expected, and what you saw."
          ],
          [
            "table",
            [
              "#",
              "Test",
              "If it passes",
              "If it fails"
            ],
            [
              [
                "1",
                "Is the radio or cable connected? (signal bars, link light)",
                "Go on",
                "Physical: fix power, signal strength, band (a 2.4 GHz-only device on a 5 GHz-only network)"
              ],
              [
                "2",
                "Does the device have a sensible IP address, not 169.254.x.x or 0.0.0.0?",
                "Go on",
                "DHCP: pool full, MAC filter, captive portal, wrong password"
              ],
              [
                "3",
                "Can it reach the router (the default gateway)?",
                "Go on",
                "Local network or IP conflict"
              ],
              [
                "4",
                "Can it reach an outside address by number (ping 8.8.8.8)?",
                "Go on",
                "Routing, NAT, or the provider"
              ],
              [
                "5",
                "Can it turn a name into an address?",
                "Go on",
                "DNS: wrong resolver, filtered, down"
              ],
              [
                "6",
                "Can it open a connection to the server's port (443 or 8883)?",
                "Go on",
                "A firewall blocks that port"
              ],
              [
                "7",
                "Does TLS succeed (certificate, clock)?",
                "Go on",
                "Wrong clock, expired or untrusted certificate"
              ],
              [
                "8",
                "Does the application log in?",
                "Working",
                "Account, API key or server-side fault"
              ]
            ]
          ],
          [
            "trace",
            {
              "lang": "py",
              "code": [
                "results = {'link': True, 'ip': True, 'router': True, 'internet': True, 'dns': False, 'port': True}",
                "order = ['link', 'ip', 'router', 'internet', 'dns', 'port']",
                "for test in order:",
                "    if not results[test]:",
                "        print('first failure:', test)",
                "        break"
              ],
              "steps": [
                [
                  0,
                  {
                    "results": "{'link': True, 'ip': True, 'router': True, 'internet': True, 'dns': False, 'port': True}"
                  },
                  "",
                  "The results of six tests, run from the bottom of the stack upward. Only the DNS test failed."
                ],
                [
                  1,
                  {
                    "results": "{'link': True, 'ip': True, 'router': True, 'internet': True, 'dns': False, 'port': True}",
                    "order": "['link', 'ip', 'router', 'internet', 'dns', 'port']"
                  },
                  "",
                  "Always test in this order: a failure low down hides everything above it."
                ],
                [
                  2,
                  {
                    "results": "{'link': True, 'ip': True, 'router': True, 'internet': True, 'dns': False, 'port': True}",
                    "order": "['link', 'ip', 'router', 'internet', 'dns', 'port']",
                    "test": "link"
                  },
                  "",
                  "Take the tests one at a time."
                ],
                [
                  3,
                  {
                    "results": "{'link': True, 'ip': True, 'router': True, 'internet': True, 'dns': False, 'port': True}",
                    "order": "['link', 'ip', 'router', 'internet', 'dns', 'port']",
                    "test": "link"
                  },
                  "",
                  "Did this test fail?"
                ],
                [
                  2,
                  {
                    "results": "{'link': True, 'ip': True, 'router': True, 'internet': True, 'dns': False, 'port': True}",
                    "order": "['link', 'ip', 'router', 'internet', 'dns', 'port']",
                    "test": "ip"
                  },
                  "",
                  "Take the tests one at a time."
                ],
                [
                  3,
                  {
                    "results": "{'link': True, 'ip': True, 'router': True, 'internet': True, 'dns': False, 'port': True}",
                    "order": "['link', 'ip', 'router', 'internet', 'dns', 'port']",
                    "test": "ip"
                  },
                  "",
                  "Did this test fail?"
                ],
                [
                  2,
                  {
                    "results": "{'link': True, 'ip': True, 'router': True, 'internet': True, 'dns': False, 'port': True}",
                    "order": "['link', 'ip', 'router', 'internet', 'dns', 'port']",
                    "test": "router"
                  },
                  "",
                  "Take the tests one at a time."
                ],
                [
                  3,
                  {
                    "results": "{'link': True, 'ip': True, 'router': True, 'internet': True, 'dns': False, 'port': True}",
                    "order": "['link', 'ip', 'router', 'internet', 'dns', 'port']",
                    "test": "router"
                  },
                  "",
                  "Did this test fail?"
                ],
                [
                  2,
                  {
                    "results": "{'link': True, 'ip': True, 'router': True, 'internet': True, 'dns': False, 'port': True}",
                    "order": "['link', 'ip', 'router', 'internet', 'dns', 'port']",
                    "test": "internet"
                  },
                  "",
                  "Take the tests one at a time."
                ],
                [
                  3,
                  {
                    "results": "{'link': True, 'ip': True, 'router': True, 'internet': True, 'dns': False, 'port': True}",
                    "order": "['link', 'ip', 'router', 'internet', 'dns', 'port']",
                    "test": "internet"
                  },
                  "",
                  "Did this test fail?"
                ],
                [
                  2,
                  {
                    "results": "{'link': True, 'ip': True, 'router': True, 'internet': True, 'dns': False, 'port': True}",
                    "order": "['link', 'ip', 'router', 'internet', 'dns', 'port']",
                    "test": "dns"
                  },
                  "",
                  "Take the tests one at a time."
                ],
                [
                  3,
                  {
                    "results": "{'link': True, 'ip': True, 'router': True, 'internet': True, 'dns': False, 'port': True}",
                    "order": "['link', 'ip', 'router', 'internet', 'dns', 'port']",
                    "test": "dns"
                  },
                  "",
                  "Did this test fail?"
                ],
                [
                  4,
                  {
                    "results": "{'link': True, 'ip': True, 'router': True, 'internet': True, 'dns': False, 'port': True}",
                    "order": "['link', 'ip', 'router', 'internet', 'dns', 'port']",
                    "test": "dns"
                  },
                  "first failure: dns",
                  "Report the first failure."
                ],
                [
                  5,
                  {
                    "results": "{'link': True, 'ip': True, 'router': True, 'internet': True, 'dns': False, 'port': True}",
                    "order": "['link', 'ip', 'router', 'internet', 'dns', 'port']",
                    "test": "dns"
                  },
                  "",
                  "Stop. Fix this layer before looking at anything above it."
                ]
              ]
            }
          ]
        ]
      },
      {
        "h": "A worked investigation",
        "b": [
          [
            "p",
            "Back to the thermostat. The investigator records:"
          ],
          [
            "table",
            [
              "Test",
              "Result",
              "Conclusion"
            ],
            [
              [
                "Signal and link",
                "Strong; connected to the right network",
                "Layer 1 and 2 fine"
              ],
              [
                "IP address",
                "192.168.1.52 from the router",
                "DHCP fine"
              ],
              [
                "Ping the router 192.168.1.1",
                "2 ms, no loss",
                "Local network fine"
              ],
              [
                "Ping 8.8.8.8",
                "22 ms, no loss",
                "Routing and NAT fine"
              ],
              [
                "Look up api.thermostat.example",
                "Fails: no answer",
                "<b>DNS is the first failure</b>"
              ],
              [
                "Resolver setting",
                "Set to 10.0.0.9, an address that does not exist on this network",
                "Cause found: a stale static DNS entry"
              ]
            ]
          ],
          [
            "p",
            "<b>One change:</b> set the resolver to the router's address (or to DHCP), then repeat from the failed test upward. The lookup succeeds, the connection to port 8883 opens, and the thermostat comes online. Notice that the investigator did not reboot anything, change the password, or move the thermostat. Each of those is a plausible guess that would have changed several things at once and taught nothing."
          ],
          [
            "p",
            "<b>Other causes that fool people, especially with devices:</b> a <b>captive portal</b> (a school, hotel or airport network that needs a login in a browser, which a thermostat cannot do); a device with a wrong clock that rejects the server's certificate; a router that blocks outbound port 8883 or filters DNS; a NAT table that forgets an idle connection after a minute or so, so a device that sends a keep-alive only every five minutes drops offline between messages; and an address conflict when two devices have the same static IP."
          ],
          [
            "predict",
            {
              "q": "A device connects to Wi-Fi, gets 192.168.1.52, pings the router and 8.8.8.8, but cannot reach its server by name. What do you test next?",
              "opts": [
                "DNS: can it look up the server's name?",
                "The Wi-Fi password",
                "The cable"
              ],
              "ans": 0,
              "why": "The layers below DNS all work, so the next step is the name lookup."
            }
          ],
          [
            "predict",
            {
              "q": "A hotel Wi-Fi shows a login page in a browser. Why can a smart plug not join it?",
              "opts": [
                "A captive portal needs a person to log in through a browser",
                "Smart plugs cannot use Wi-Fi",
                "The hotel uses IPv6 only"
              ],
              "ans": 0,
              "why": "The network blocks traffic until a web login completes, which a device with no browser cannot do."
            }
          ]
        ]
      },
      {
        "h": "Writing it up",
        "b": [
          [
            "p",
            "A good report lets a colleague repeat your work. Give: the symptom, the environment (device, network, time), each test with its exact command or action and result, the first failing test, the cause, the single change you made, and the evidence that it fixed the problem. The report in the table above is a model, and your assignment asks for one of your own."
          ]
        ]
      },
      {
        "h": "Glossary",
        "b": [
          [
            "table",
            [
              "Term",
              "Definition"
            ],
            [
              [
                "MAC address",
                "A 48-bit hardware address for local delivery."
              ],
              [
                "IPv4 / IPv6",
                "32-bit and 128-bit network addresses."
              ],
              [
                "Subnet mask / CIDR",
                "Says which bits of an IP address are the network part; /24 means 24 bits."
              ],
              [
                "Private address",
                "An IP in 10/8, 172.16/12 or 192.168/16, not routed on the public internet."
              ],
              [
                "DHCP",
                "Hands a device an address, router and DNS server on a lease (DORA)."
              ],
              [
                "ARP",
                "Finds the MAC for an IP address on the local network."
              ],
              [
                "OSI model",
                "Seven layers from physical to application; encapsulation wraps data in headers."
              ],
              [
                "MTU / MSS",
                "Largest frame payload (1,500 B) / largest TCP data per packet (1,460 B)."
              ],
              [
                "DNS / TTL",
                "Turns names into addresses; TTL is how long an answer may be cached."
              ],
              [
                "Router / routing table",
                "Forwards packets by longest matching prefix."
              ],
              [
                "NAT",
                "Shares one public address among private devices by rewriting ports."
              ],
              [
                "TTL (IP)",
                "A hop counter that stops loops; used by traceroute."
              ],
              [
                "Port / socket",
                "A number that selects a program; an IP and port pair."
              ],
              [
                "TCP / UDP",
                "Reliable ordered stream versus simple best-effort datagrams."
              ],
              [
                "Handshake",
                "The SYN, SYN-ACK, ACK exchange that opens a TCP connection."
              ],
              [
                "TLS / HTTPS",
                "Encryption, integrity and server authentication around HTTP."
              ],
              [
                "MQTT / CoAP",
                "Lightweight device protocols (TCP publish-subscribe; UDP request-response)."
              ],
              [
                "Mesh network",
                "Devices relay for each other, so range grows and routes can change."
              ],
              [
                "Free-space path loss",
                "Signal loss with distance and frequency; 6 dB per doubling of distance."
              ],
              [
                "UART / baud",
                "Asynchronous serial link; baud is bits per second."
              ],
              [
                "Differential signaling",
                "Sending a signal as the difference between two wires to reject noise."
              ],
              [
                "I2C / SPI",
                "A two-wire addressed bus; a four-wire fast bus with chip selects."
              ]
            ]
          ]
        ]
      },
      {
        "h": "Formula sheet",
        "b": [
          [
            "table",
            [
              "Quantity",
              "Formula",
              "Example"
            ],
            [
              [
                "Addresses in a prefix",
                "2<sup>(32 &minus; prefix)</sup>, usable = that &minus; 2",
                "/26 &rarr; 64 addresses, 62 usable"
              ],
              [
                "Network address",
                "address AND mask",
                "192.168.1.20 / 24 &rarr; 192.168.1.0"
              ],
              [
                "TCP payload",
                "MTU &minus; IP header &minus; TCP header",
                "1,500 &minus; 20 &minus; 20 = 1,460"
              ],
              [
                "Frame efficiency",
                "data &divide; (data + headers)",
                "100 &divide; 158 = 63%"
              ],
              [
                "Fiber delay",
                "distance &divide; 200,000 km/s",
                "4,000 km &rarr; 20 ms one way"
              ],
              [
                "Free-space path loss",
                "20 log10(d km) + 20 log10(f MHz) + 32.44",
                "10 m at 2,400 MHz &rarr; 60 dB"
              ],
              [
                "UART time",
                "bytes &times; 10 &divide; baud",
                "16 B at 9,600 &rarr; 16.7 ms"
              ],
              [
                "I2C time",
                "bytes &times; 9 &divide; clock",
                "17 B at 100 kHz &rarr; 1.53 ms"
              ],
              [
                "I2C rise time",
                "0.85 &times; R &times; C",
                "4.7 k&Omega;, 100 pF &rarr; 398 ns"
              ]
            ]
          ]
        ]
      },
      {
        "h": "Review problems with worked answers",
        "b": [
          [
            "p",
            "Try each on paper first, then click the card."
          ],
          [
            "cards",
            [
              [
                "Problem 1. A network needs 28 devices. What is the smallest prefix, and how many usable addresses does it give?",
                "A /27 has 2<sup>5</sup> = 32 addresses, 30 usable, which fits 28. A /28 has only 14 usable. Answer: <b>/27</b>, 30 usable."
              ],
              [
                "Problem 2. A 30-byte reading goes in a TCP/IP/Ethernet frame (58 bytes of overhead). What percent is data?",
                "30 &divide; (30 + 58) = 30 &divide; 88 = <b>34%</b>."
              ],
              [
                "Problem 3. What is the minimum round-trip time for 2,000 km of fiber?",
                "One way: 2,000 &divide; 200,000 = 10 ms. Round trip: <b>20 ms</b>."
              ],
              [
                "Problem 4. Free-space path loss at 2,400 MHz is 60 dB at 10 m. What is it at 40 m?",
                "Quadrupling the distance is two doublings: 60 + 6 + 6 = <b>72 dB</b>."
              ],
              [
                "Problem 5. How long to send 64 bytes at 57,600 baud (8N1)?",
                "64 &times; 10 &divide; 57,600 = <b>11.1 ms</b>."
              ],
              [
                "Problem 6. A device pings 8.8.8.8 successfully but cannot open any website by name. Which test next, and why?",
                "The link, IP and routing work, so test <b>DNS</b>: look up a name and check the resolver setting."
              ]
            ]
          ]
        ]
      },
      {
        "h": "Unit 6 quiz",
        "b": [
          [
            "predict",
            {
              "q": "How many addresses are in a /30 network?",
              "opts": [
                "2",
                "4",
                "30"
              ],
              "ans": 1,
              "why": "2^(32-30) = 4 addresses, 2 usable."
            }
          ],
          [
            "predict",
            {
              "q": "At which OSI layer does a router make its forwarding decision?",
              "opts": [
                "Layer 2",
                "Layer 3",
                "Layer 7"
              ],
              "ans": 1,
              "why": "Routers read IP addresses, which are layer 3."
            }
          ],
          [
            "predict",
            {
              "q": "A DNS record's TTL is 120 s. How often can a resolver ask the authoritative server for it at most?",
              "opts": [
                "Once every 120 s",
                "Once a day",
                "Every request"
              ],
              "ans": 0,
              "why": "Within the TTL the cached answer is used."
            }
          ],
          [
            "predict",
            {
              "q": "Which protocol would you choose for a live voice call?",
              "opts": [
                "UDP",
                "TCP",
                "FTP"
              ],
              "ans": 0,
              "why": "Voice cannot wait for re-sent packets, so UDP-based protocols are used."
            }
          ],
          [
            "predict",
            {
              "q": "Free-space loss rises by how much when the distance is multiplied by 10?",
              "opts": [
                "6 dB",
                "20 dB",
                "100 dB"
              ],
              "ans": 1,
              "why": "20 log10(10) = 20 dB."
            }
          ],
          [
            "predict",
            {
              "q": "Which bus gives each device its own chip-select line and the highest speed?",
              "opts": [
                "SPI",
                "I2C",
                "RS-232"
              ],
              "ans": 0,
              "why": "SPI uses a chip-select per device and clocks at several MHz."
            }
          ],
          [
            "predict",
            {
              "q": "A tool shows the first failing test is the one for the TCP port. What is the likely cause?",
              "opts": [
                "A firewall blocking that port",
                "A bad cable",
                "A wrong IP address"
              ],
              "ans": 0,
              "why": "Everything below worked, so the problem is a specific port."
            }
          ],
          [
            "predict",
            {
              "q": "Why test from the bottom up?",
              "opts": [
                "A low-layer fault makes every higher test fail, so it must be found first",
                "It is faster to type",
                "Higher layers do not matter"
              ],
              "ans": 0,
              "why": "Each layer depends on the ones below it."
            }
          ]
        ]
      }
    ],
    "id": "6.8",
    "lessonFile": "6-8.html",
    "codehs": "Unit 6: Networking and Communication"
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
