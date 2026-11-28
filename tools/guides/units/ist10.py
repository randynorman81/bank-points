"""IST Unit 10 (Networking) study guide: lessons 10.1 - 10.6. Content follows the corrected notes in ist/unit-13."""
import os
from ist_lib import *
from units.ist_conc import make_more, brand, TRACE_INTRO
from units.ist_q_conc import QS
M = "bank10"
C101 = L("10.1", "Follow the physical path from a website to your house, and compare fiber, cable, DSL and satellite for the last mile.",
  [("ISP", "Internet Service Provider: the company that connects your house to the wider internet"), ("backbone", "the massive high-capacity connections, including undersea cables, that carry traffic between regions and countries"), ("last mile", "the final stretch of cable or signal from the ISP's nearby equipment to your house"), ("latency", "the delay between sending a request and getting a response"),
   ("fiber", "pulses of light through glass cable"), ("DSL", "internet over existing telephone lines"), ("satellite", "internet by signals bouncing to and from a satellite")],
  [("The internet is a physical place", """A website's data does not teleport to your phone. It travels a real, physical path through undersea cables, regional networks and finally the one wire or signal that reaches your house. Think of a city's water system: there is no separate pipe from the treatment plant to your sink. Water moves through a huge main line, then smaller branch lines, then the one pipe that enters your house.

| Stop | What it is |
| The website's servers | Where the page lives |
| The backbone | Massive, high-capacity connections, including undersea cables, between regions and countries |
| The regional network and your ISP | Shared infrastructure that serves a whole area |
| The last mile | The final cable or signal to your house |
| Your home | The device that receives it |"""),
   ("The last mile: the hardest, most expensive part", """The **last mile** is the final stretch between the ISP's nearby equipment and your house. Unlike the shared backbone, it must be built individually to every building, which is why rural areas so often get slower service. The backbone and regional network are shared infrastructure everyone benefits from. The last mile has to be built to your specific address, one house at a time. That is why a neighbor across town can have fiber while you are stuck with DSL.

| Connection | How it works | Tradeoff |
| Fiber | Pulses of light through glass cable | Fastest and most reliable, but expensive to install everywhere |
| Cable | Shares the same coaxial line as cable TV | Fast and widely available in cities and suburbs; can slow down when many neighbors use it at once |
| DSL | Uses existing telephone lines | Slower, but reaches almost anywhere a phone line exists |
| Satellite | Signal bounces to and from a satellite in orbit | Available almost anywhere, even rural areas, but higher latency because the signal travels to space and back |"""),
   ("Vocabulary", """| Term | Meaning |
| ISP | The company that connects your house to the wider internet |
| Backbone | The massive high-capacity connections that carry traffic between regions and countries |
| Last mile | The final stretch of cable or signal to your specific house |
| Latency | The delay between sending a request and getting a response; satellite has high latency because of the distance to orbit |

!key: The internet is a physical place before it is ever a Wi-Fi symbol."""),
  ],
  [tbl(["Situation", "Connection", "Why"], [
       ["A city apartment that wants the fastest, most reliable service", "Fiber", "Light through glass; fastest and most reliable"],
       ["A suburban house that shares a line with cable TV", "Cable", "Fast, but may slow when many neighbors are online"],
       ["An older house with only a phone line", "DSL", "Reaches almost anywhere a phone line exists, but slower"],
       ["A remote cabin far from any cable", "Satellite", "Available almost anywhere, with high latency"],
       ["A rural area waiting for faster service", "Last mile problem", "It must be built to each building"]])],
  [tbl(["Step", "What happens", "Part of the path"], [
        ["1", "You request a video from a server in another country", "The website's servers"],
        ["2", "The data crosses an ocean in an undersea cable", "The backbone"],
        ["3", "It reaches your region and your ISP", "Regional network"],
        ["4", "It arrives at your house on one wire or signal", "The last mile"]])],
  [("Thinking data goes straight to your phone", "It travels a physical path through cables.", "Follow the stops: backbone, regional, last mile."),
   ("Thinking the last mile is shared", "It is built to each address.", "That is why it is the hardest and most expensive part."),
   ("Thinking satellite is always slow", "It can reach almost anywhere; the issue is latency.", "Say latency, not only speed."),
   ("Mixing up latency and bandwidth", "Latency is delay; bandwidth is capacity.", "Ask: is it delay or amount?")],
  [], QS(M, 37), title="How the Internet Reaches Your House", kick="A real, physical path: undersea cables, regional networks and the last mile.",
  site="<b>Notes:</b> How the Internet Reaches Your House &nbsp;·&nbsp; <b>Walkthrough:</b> 10.1 &nbsp;·&nbsp; <b>Assignment:</b> The Last-Mile Puzzle &nbsp;·&nbsp; <b>Interactive:</b> Follow the Wire &nbsp;·&nbsp; <b>Quiz game:</b> 10.1", noonline=True)

C102 = L("10.2", "Tell a modem from a router, say what a gateway is, and diagnose which one failed.",
  [("modem", "translates the ISP's incoming signal into data your home network understands, and back again"), ("router", "creates your home network and directs traffic between your devices and the modem"), ("gateway", "one device that combines a modem and a router"), ("LAN", "Local Area Network: the private network of devices inside your house"), ("ONT", "the box that often plays the modem's role for fiber")],
  [("Two jobs, one box", """Most homes have one box that handles Wi-Fi, but it does two completely different jobs.

| | Modem: the translator | Router: the traffic director |
| Job | Converts the ISP's incoming signal (fiber, cable or phone line) into data your home network understands, and back again. With fiber the box is often called an ONT | Creates your home network (the LAN), hands out addresses to each device and directs traffic between your devices and the modem |
| Note | Only one is needed. It does not create a network by itself | Without it your devices cannot even reach each other |

Most ISPs now rent or sell a single **gateway** that combines both jobs. Some people buy a separate modem and router instead, often for better Wi-Fi coverage or to avoid a monthly rental fee."""),
   ("Which one broke?", """| What stopped | What broke | Why |
| The internet itself is gone, but devices can still talk to each other | The modem | Nothing is translating the ISP's signal |
| Devices cannot reach each other or the internet over Wi-Fi | The router | Nothing is creating the network or directing traffic |
| Both working | Nothing | Devices reach each other and the internet |

!key: Modem talks to the ISP. Router talks to your devices. If your modem fails the internet is gone. If your router fails your devices cannot even reach each other."""),
   ("Vocabulary", """| Term | Meaning |
| Modem | Translates the ISP's incoming signal into data your home network understands |
| Router | Creates your home network and directs traffic between your devices and the modem |
| Gateway | A single device that combines a modem and a router |
| LAN | The private network of devices inside your own house |"""),
  ],
  [tbl(["Symptom", "Likely cause", "Why"], [
       ["The Wi-Fi light is on but no site loads", "Modem or ISP problem", "The router is fine but nothing arrives from the ISP"],
       ["Your phone cannot see your printer", "Router", "The router creates the LAN and directs traffic between devices"],
       ["You moved and need a new signal translator", "Modem", "It converts the ISP's signal"],
       ["You want better Wi-Fi coverage", "A better router", "Routers make the home network"]])],
  [tbl(["Step", "What happens", "Device"], [
        ["1", "A signal arrives over fiber, cable or a phone line", "The wall jack"],
        ["2", "It is converted into data your network understands", "The modem"],
        ["3", "The network hands an address to your laptop and directs its traffic", "The router"],
        ["4", "The laptop loads a page", "Your device"]])],
  [("Thinking the modem and router are the same thing", "They are two jobs, even when they are one box.", "Modem talks to the ISP; router talks to your devices."),
   ("Thinking you need two modems", "Only one modem is needed.", "A modem does not create a network by itself."),
   ("Blaming the router when the whole internet is gone", "If the modem fails, the internet itself is gone.", "Check which job stopped."),
   ("Thinking a gateway is a third device", "It is one box doing both jobs.", "Rent or buy it as one, or separately.")],
  [], QS(M, 38), title="Modems and Routers", kick="Two jobs, one box: the translator and the traffic director.",
  site="<b>Notes:</b> Modems and Routers &nbsp;·&nbsp; <b>Walkthrough:</b> 10.2 &nbsp;·&nbsp; <b>Assignment:</b> Which Box Broke? &nbsp;·&nbsp; <b>Interactive:</b> Which Box Broke? &nbsp;·&nbsp; <b>Quiz game:</b> 10.2", noonline=True)

C103 = L("10.3", "Explain public and private IP addresses, and follow a request through NAT.",
  [("IP address", "a device's numerical address on a network"), ("public IP", "the one address your ISP assigns to your router, visible to the whole internet"), ("private IP", "the address your router assigns to each device inside your house, visible only on your own network"), ("NAT", "Network Address Translation: how your router lets many private IPs share one public IP"), ("port number", "a number the router also uses to tell requests apart")],
  [("One building address, many apartments", """An apartment building has one street address. Mail addressed to the building still has to reach the right unit inside, and the front desk matches each letter to an apartment number. Your home network works the same way: your router has one public IP address, and each device inside has its own private IP.

| | Public IP | Private IP |
| Who sees it | The entire internet | Only your own network |
| How many | One per house (assigned to the router by your ISP) | One per device |
| Example | 203.0.113.9 | 192.168.1.5 |

Private addresses come from reserved ranges such as 192.168.x.x and 10.x.x.x. The documentation address 203.0.113.9 is a stand-in for a real public address."""),
   ("NAT: the router's translation table", """**NAT (Network Address Translation)** is the job your router does every time a device sends a request out or a response comes back in. It keeps a table matching which private device asked for what.

1. **Request goes out.** Your laptop (private IP) sends a request. The router swaps the private IP for its own public IP before sending it to the internet.
2. **Router remembers.** The router logs in its translation table: this request came from my laptop. It also uses port numbers to tell requests apart.
3. **Response comes back.** The reply arrives addressed to the router's public IP, the only address the internet ever saw.
4. **Router delivers it.** The router checks its table and forwards the response to the correct private device: your laptop, not your sibling's phone.

This is why private IP addresses can repeat in every house on the planet. 192.168.1.5 on your network and 192.168.1.5 on your neighbor's never conflict, because the outside internet never sees either one. It only sees each house's one public IP."""),
   ("Vocabulary", """| Term | Meaning |
| IP address | A device's numerical address on a network |
| Public IP | The one address your ISP assigns to your router, visible to the entire internet |
| Private IP | The address your router assigns to each device inside your house, visible only on your own network |
| NAT | How your router lets many private IPs share one public IP |

!key: One public face. Many private rooms behind it."""),
  ],
  [tbl(["Address", "Public or private?", "Why"], [
       ["192.168.1.5", "Private", "Reserved range 192.168.x.x"],
       ["10.0.0.20", "Private", "Reserved range 10.x.x.x"],
       ["203.0.113.9", "Public (an example address)", "What the internet sees for the whole house"],
       ["Your laptop's address inside your home", "Private", "Only visible on your own network"]])],
  [tbl(["Step", "What the router does", "Address the internet sees"], [
        ["1", "Laptop 192.168.1.5 sends a request", "Nothing yet"],
        ["2", "Router swaps the private IP for its public IP and logs the request", "203.0.113.9"],
        ["3", "The reply comes back to the public IP", "203.0.113.9"],
        ["4", "Router looks in its table and forwards it to 192.168.1.5", "Never the private address"]])],
  [("Thinking every device has its own public IP", "The whole house shares one public IP.", "NAT shares one address among many devices."),
   ("Thinking two houses cannot share the same private IP", "They can, because the internet never sees private addresses.", "Private ranges repeat everywhere."),
   ("Thinking your private IP is visible online", "Only the public IP is visible.", "The router hides the private addresses."),
   ("Forgetting the translation table", "Without it replies could not reach the right device.", "NAT keeps track of which device asked.")],
  [], QS(M, 39), title="Public vs. Private IP Addresses and NAT", kick="One public face, many private rooms behind it.",
  site="<b>Notes:</b> Public vs. Private IP Addresses + NAT &nbsp;·&nbsp; <b>Walkthrough:</b> 10.3 &nbsp;·&nbsp; <b>Assignment:</b> One Address, Four Hundred Rooms &nbsp;·&nbsp; <b>Interactive:</b> The NAT Translator &nbsp;·&nbsp; <b>Quiz game:</b> 10.3", noonline=True)

C104 = L("10.4", "Explain what DNS does, follow a lookup, and say why caching makes the second visit faster.",
  [("DNS", "Domain Name System: translates domain names into IP addresses"), ("domain name", "the human-readable website name, like google.com"), ("DNS lookup", "asking what IP address goes with a name and getting an answer"), ("caching", "temporarily remembering a recent lookup so it does not have to be repeated right away")],
  [("The internet's phonebook", """Computers only understand numbers. You only want to remember words. **DNS** is the translator. An old phonebook let you look up a person's name to find their number. DNS does that for the internet: you type a name like google.com, and DNS looks up the IP address behind it, like 142.250.80.46, so your device knows where to send the request. The numbers you get can differ by location and change over time."""),
   ("Why the second visit is faster", """A lookup takes a little time, so your device, your router and your ISP keep a short-term memory of recent lookups. This is **caching**. The next time you visit the same site, for as long as the site's DNS record allows (often minutes to hours), your device can skip the lookup.

!warn: If DNS goes down, the whole internet can feel broken even though it is not. Every server could be running perfectly, but if nothing can look up the IP address behind a name, nobody can reach anything by typing a normal web address."""),
   ("Vocabulary", """| Term | Meaning |
| DNS | Domain Name System: translates domain names into IP addresses |
| Domain name | The human-readable website name, like google.com |
| DNS lookup | The process of asking what IP address goes with this name, and getting an answer |
| Caching | Temporarily remembering a recent lookup's answer so it does not have to be looked up again right away |

You type words. DNS finds the numbers."""),
  ],
  [tbl(["You type", "DNS answers", "What happens next"], [
       ["google.com", "An IP address such as 142.250.80.46", "Your device sends the request to that address"],
       ["a site you visited a minute ago", "A cached answer", "The lookup is skipped, so it is faster"],
       ["a site while DNS is down", "No answer", "You cannot reach it by name, though its server may be fine"]])],
  [tbl(["Step", "What happens", "Part"], [
        ["1", "You type a web address", "Your browser"],
        ["2", "Your device checks its cache and finds nothing", "Caching"],
        ["3", "It asks DNS: what is the IP address for this name?", "DNS lookup"],
        ["4", "DNS answers with an IP address and your device remembers it for a while", "Caching"],
        ["5", "The request is sent to that address", "The internet"]])],
  [("Thinking DNS stores the web pages", "DNS only translates names to numbers.", "The page comes from the server."),
   ("Thinking the internet is down when DNS is down", "Servers may be fine; names cannot be looked up.", "Try an IP address to test."),
   ("Thinking an IP address is the same every time", "Answers can differ by location and change over time.", "The notes' numbers are examples."),
   ("Thinking caching keeps the answer forever", "It lasts only as long as the record allows, often minutes to hours.", "Old answers expire.")],
  [], QS(M, 40), title="DNS (Domain Name System)", kick="You type words. DNS finds the numbers.",
  site="<b>Notes:</b> DNS &nbsp;·&nbsp; <b>Walkthrough:</b> 10.4 &nbsp;·&nbsp; <b>Assignment:</b> INCIDENT: The Phonebook Is Down &nbsp;·&nbsp; <b>Interactive:</b> The DNS Lookup Lab &nbsp;·&nbsp; <b>Quiz game:</b> 10.4", noonline=True)

C105 = L("10.5", "Explain how DHCP hands out temporary addresses, and why leases keep addresses from running out.",
  [("DHCP", "Dynamic Host Configuration Protocol: automatically assigns private IP addresses to devices joining a network"), ("lease", "the temporary time a device may use an assigned IP address before it must renew or give it up"), ("DHCP server", "usually your router: the device that hands out and tracks leases"), ("address pool", "the set of addresses available to hand out")],
  [("Automatic and temporary", """Nobody types a private IP address by hand when a phone joins Wi-Fi. **DHCP** is the router quietly handing one out automatically, on a timer. Imagine a hotel that gave every guest a room key forever, even after checkout. Within a month there would be no rooms left. Instead hotels hand out access for the length of the stay and take it back so it can be reused. Your router does the same with IP addresses. In the notes' demo the leases are sped up; real leases usually last hours or days."""),
   ("Why leases matter", """| Reason | What it means |
| No manual setup | Nobody types a private IP address for every new device; it works the moment you connect |
| No address runs out | When a device leaves or its lease expires, the address returns to the pool for the next device |
| Addresses can change | If your phone reconnects after being away it may get a different address than last time, which is completely normal |

A coffee shop's Wi-Fi can serve hundreds of different laptops in a day without running out of addresses, because every laptop that leaves eventually has its lease expire and frees the address for the next customer."""),
   ("Vocabulary", """| Term | Meaning |
| DHCP | Automatically assigns private IP addresses to devices joining a network |
| Lease | The temporary length of time a device may use an assigned address before it must renew or give it up |
| DHCP server | Usually your router: it hands out and tracks the leases |

Automatic now. Returned to the pool later."""),
  ],
  [tbl(["Situation", "DHCP idea", "Why"], [
       ["A phone joins Wi-Fi and just works", "Automatic addressing", "The router hands out an address"],
       ["A laptop leaves a coffee shop for good", "Lease expires", "The address returns to the pool"],
       ["Your phone reconnects and has a new address", "Addresses can change", "A new lease was issued"],
       ["Hundreds of laptops in a day on one network", "Reuse", "Expired leases free addresses"]])],
  [tbl(["Step", "What happens", "Idea"], [
        ["1", "A new device joins the network", "It asks for an address"],
        ["2", "The router (DHCP server) leases it one from the pool", "Lease"],
        ["3", "The device uses the address for the lease time", "Temporary"],
        ["4", "The device leaves and the lease expires", "Address returns to the pool"],
        ["5", "The next device gets that address", "Reuse"]])],
  [("Thinking addresses are permanent", "They are leased for a limited time.", "Leases return addresses to the pool."),
   ("Typing IP addresses by hand", "DHCP does it automatically.", "Let the router assign them."),
   ("Thinking your phone always gets the same address", "It may get a different one when it reconnects.", "That is normal."),
   ("Thinking the demo's lease times are real", "The demo is sped up; real leases last hours or days.", "Use it to see the idea.")],
  [], QS(M, 41), title="DHCP", kick="Automatic now, returned to the pool later.",
  site="<b>Notes:</b> DHCP &nbsp;·&nbsp; <b>Walkthrough:</b> 10.5 &nbsp;·&nbsp; <b>Assignment:</b> Five Hundred Phones, Three Hundred Addresses &nbsp;·&nbsp; <b>Interactive:</b> The DHCP Pool &nbsp;·&nbsp; <b>Quiz game:</b> 10.5", noonline=True)

C106 = L("10.6", "Explain bandwidth as the whole highway, tell bandwidth from real-world speed, and say why more devices slow everyone down.",
  [("bandwidth", "the total amount of data your connection can carry at once"), ("Mbps", "megabits per second"), ("Gbps", "gigabits per second; 1 Gbps is 1,000 Mbps"), ("congestion", "slowdown caused by too much traffic sharing the same limited connection"), ("real-world speed", "what one device actually experiences right now")],
  [("The highway, not the car", """A highway has a fixed number of lanes no matter how much traffic shows up. With two cars both cruise at full speed. Cram fifty cars onto the same lanes and every one slows down. The road did not get smaller; it has to carry more traffic. Your internet plan is a promise of total road space, and everyone in the house shares the same road."""),
   ("Bandwidth versus speed", """| | What it is |
| Bandwidth | The total capacity of your connection, measured in Mbps or Gbps (megabits or gigabits per second). 8 megabits equal 1 megabyte, and 1 Gbps is 1,000 Mbps. It is what your ISP plan sells: the size of the whole highway |
| Real-world speed | What one specific device experiences right now. It is usually less than the full bandwidth because it is split with every other active device and with congestion along the way |

"Up to 500 Mbps" was never a promise that one phone gets all 500. That number describes the whole household's shared road. A single phone playing one video rarely needs more than a small slice of it."""),
   ("Vocabulary", """| Term | Meaning |
| Bandwidth | The total amount of data your connection can carry at once, in Mbps or Gbps |
| Mbps / Gbps | Megabits or gigabits per second |
| Congestion | Slowdown caused by too much traffic sharing the same limited connection |

More cars, same road, slower for everyone."""),
  ],
  [tbl(["Situation", "Bandwidth or speed?", "Why"], [
       ["A plan advertised as up to 500 Mbps", "Bandwidth", "The whole highway's capacity"],
       ["One phone seems slow while others stream", "Real-world speed", "It is sharing the road with other devices"],
       ["1 Gbps in Mbps", "1,000 Mbps", "1 Gbps is 1,000 Mbps"],
       ["8 megabits", "1 megabyte", "8 megabits equal 1 megabyte"]])],
  [tbl(["Devices streaming", "What happens", "Idea"], [
        ["1", "One device uses a small slice of the total", "Plenty of room"],
        ["2", "Each device still gets a good slice", "Shared road"],
        ["4", "Each device's slice shrinks", "Congestion begins"],
        ["8", "Everyone slows down; the road did not get smaller", "More cars, same road"]])],
  [("Thinking the plan speed goes to every device", "The plan describes the whole household's shared road.", "Divide it among active devices."),
   ("Mixing up megabits and megabytes", "8 megabits equal 1 megabyte.", "Check the unit."),
   ("Thinking more bandwidth means faster for one device only", "It raises capacity for everyone.", "Think highway lanes."),
   ("Thinking congestion shrinks the connection", "The connection is the same; it carries more traffic.", "More cars, same road.")],
  [], QS(M, 42), title="Bandwidth", kick="Your plan is the whole highway, and everyone in the house shares it.",
  site="<b>Notes:</b> Bandwidth &nbsp;·&nbsp; <b>Walkthrough:</b> 10.6 &nbsp;·&nbsp; <b>Assignment:</b> 'I Pay for 500 Mbps and My Call Still Freezes' &nbsp;·&nbsp; <b>Interactive:</b> The Bandwidth Highway &nbsp;·&nbsp; <b>Quiz game:</b> 10.6", noonline=True)

CHECK = {
 "10.1": ["Follow the path from a website to my house", "Define ISP, backbone, last mile and latency", "Compare fiber, cable, DSL and satellite", "Say why the last mile is the hardest and most expensive part"],
 "10.2": ["Say what a modem and a router each do", "Say what a gateway and a LAN are", "Tell which one failed from the symptom"],
 "10.3": ["Tell public from private IP addresses", "Name the private ranges 192.168.x.x and 10.x.x.x", "Follow a request through NAT in four steps", "Explain why private addresses can repeat"],
 "10.4": ["Explain what DNS does", "Follow a DNS lookup", "Explain caching and why the second visit is faster", "Say what happens when DNS goes down"],
 "10.5": ["Explain what DHCP does and what a lease is", "Say why leases keep addresses from running out", "Say why my phone's address can change"],
 "10.6": ["Explain bandwidth as the whole highway", "Tell bandwidth from real-world speed", "Convert Gbps to Mbps and megabits to megabytes", "Explain congestion"],
}
CHS = [C101, C102, C103, C104, C105, C106]
for _c in CHS: _c["more"] = make_more(_c["id"], CHECK[_c["id"]]); _c["noonline"] = True; _c["trace_intro"] = TRACE_INTRO
if os.environ.get("ISTC_ONLY"): CHS = [c for c in CHS if c["id"] in os.environ["ISTC_ONLY"].split(",")]
UNIT = Unit(10, "Networking", "How the internet reaches your house, what modems and routers do, public and private addresses, DNS, DHCP and bandwidth.",
    "Unit 10: Networking", "#0F766E", "#115E59", "#5EEAD4", "#CCFBF1", "network",
    ["Follow the path from a website to your house", "Tell a modem from a router", "Explain public and private IP addresses and NAT", "Explain DNS lookups and caching", "Explain DHCP leases", "Explain bandwidth and congestion"],
    CHS, glossary=[], brand=brand("Verizon, Netgear, Cisco, Cloudflare, Hilton and Zoom"), seed=47)
