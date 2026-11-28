// New fun assignments for Unit 10 (lessons 10.1 to 10.6). Applied by tools/istlab/newa/apply.mjs
export default {
"10.1": { pts: 100, company: "Verizon", color: "#CD040B",
  tagline: "You work for Verizon network planning. Today you decide how a whole neighborhood gets online, one house at a time.",
  from: "Terrence Walsh, Network Planner", subject: "Four houses, four wires: the last-mile puzzle",
  email: "<p>A new neighborhood needs internet, and the problem is not the big pipes. It is the last stretch to each house. That is the part that costs the most and takes the longest.</p><p>Your job is to pick the right connection for each house, and to explain why. This is a classroom simulation, so the houses are made up.</p>",
  steps: [
    { h: "Follow the path",
      read: "<p>Before you plan the last mile, make sure you know the whole route a web page takes.</p>",
      items: [
        { t: "order", q: "Put the path from a website to a house in order.", items: ["The website's servers", "The backbone, including undersea cables", "The regional network and your ISP", "The last mile", "Your home"], why: "Data travels a real, physical path from the servers, across the shared backbone and regional network, down the last mile to your home." },
        { t: "mc", q: "Why is the last mile the hardest and most expensive part?", c: "It must be built individually to every building", w: ["It travels the longest distance of the entire path", "It is the only part that crosses an ocean", "It is the only part that is not made of cable"], why: "The backbone and regional network are shared. The last mile has to be built to each building, which is why rural areas so often get slower service." }
      ] },
    { h: "Pick the wire",
      read: "<p>Four houses, four different situations.</p>",
      items: [
        { t: "match", q: "Match each house to the best connection.", pairs: [["A city apartment that wants the fastest, most reliable service", "Fiber"], ["A suburban house that shares a line with cable TV", "Cable"], ["An older house that only has a phone line", "DSL"], ["A remote cabin far from any cable", "Satellite"]], why: "Fiber is fastest, cable shares the TV line, DSL uses phone lines, and satellite reaches almost anywhere." },
        { t: "mc", q: "The cabin owner asks why a satellite connection feels laggy. What is the best explanation?", c: "It has high latency because the signal travels to space and back", w: ["Satellite has the lowest bandwidth of any connection ever", "Satellite signals are blocked by the cabin's walls", "Satellite shares a phone line with the neighbors"], why: "Latency is the delay between a request and a response. Satellite has high latency because of the distance to orbit." }
      ] },
    { h: "Cable and the neighbors",
      read: "<p>A customer says the internet slows at 7 p.m.</p>",
      items: [
        { t: "mc", q: "A cable customer says the connection gets slow when the whole street streams in the evening. Why?", c: "Cable shares one line with the neighbors", w: ["Fiber is faster only after dark every day", "The modem forgets its settings every night", "The backbone shuts off at certain hours"], why: "Cable is fast and widely available, but it shares the same coaxial line, so it can slow when many neighbors use it at once." },
        { t: "write", q: "Write a short note to the rural family who only has satellite or DSL. Explain in plain words why the last mile makes rural internet slower and more expensive.", min: 50, kw: [["last mile", "final", "each building", "every house", "individually"], ["expensive", "cost", "build", "wire", "cable"], ["rural", "far", "distance", "spread", "fewer", "slower"]], need: 3, why: "A strong note says the last mile has to be built to each building, and in rural areas the buildings are far apart, so it costs more." }
      ] }
  ] },
"10.2": { pts: 100, company: "Netgear", color: "#6B2FA0",
  tagline: "You are on the Netgear support line. The Wi-Fi is down at the Rivera house, and you are the only one who can figure out which box broke.",
  from: "Dev Malhotra, Support Team Lead", subject: "The Rivera house is offline. Modem or router?",
  email: "<p>A family called in. Nobody can get online. They have one blinking box and a lot of opinions. The first question is always the same: which of the two jobs failed?</p><p>The modem talks to the ISP. The router talks to your devices. This is a classroom simulation, so the family is made up.</p>",
  steps: [
    { h: "Two jobs, one box",
      read: "<p>Before you diagnose, be sure you know which box does what.</p>",
      items: [
        { t: "match", q: "Match each device to its job.", pairs: [["Modem", "Translates the ISP's signal into data your home network understands"], ["Router", "Creates your home network and directs traffic between devices"], ["Gateway", "One box that combines the modem and the router"]], why: "The modem is the translator, the router is the traffic director, and a gateway does both jobs in one box." },
        { t: "mc", q: "The family asks: \"We have just one box, so which job is it doing?\" What do you say?", c: "Probably both: most ISPs supply a single gateway", w: ["Only the modem job, because the box came from the ISP", "Only the router job, because the box has Wi-Fi", "Neither one, because it is only a power supply"], why: "Most ISPs now rent or sell a single gateway that combines both jobs." }
      ] },
    { h: "Which one broke?",
      read: "<p>Three calls come in, each with a different symptom.</p>",
      items: [
        { t: "match", q: "Match each symptom to what most likely broke.", pairs: [["Devices can talk to each other, but nothing reaches the internet", "The modem"], ["Devices cannot reach each other or the internet over Wi-Fi", "The router"], ["Everything works and devices reach each other and the internet", "Nothing is broken"]], why: "If the internet is gone but the home network works, nothing is translating the ISP's signal: the modem. If devices cannot even reach each other, nothing is creating the network: the router." },
        { t: "mc", q: "Which sentence best sums up the diagnosis rule?", c: "Modem talks to the ISP; router talks to your devices", w: ["Router talks to the ISP; modem talks to your devices", "Both of them talk only to your devices", "Both of them talk only to the ISP"], why: "If your modem fails the internet is gone. If your router fails your devices cannot even reach each other." }
      ] },
    { h: "Buy one or buy two?",
      read: "<p>The family wants to know whether to replace the box.</p>",
      items: [
        { t: "mc", q: "Why might someone buy a separate modem and router instead of the ISP's gateway?", c: "For better Wi-Fi coverage, or to avoid a monthly rental fee", w: ["Because a separate modem is the only way to get fiber", "Because gateways cannot create a Wi-Fi network", "Because a router is required to translate the ISP's signal"], why: "Some people buy their own for better Wi-Fi coverage or to skip the rental fee." },
        { t: "write", q: "Write the reply to the Rivera family. Explain what the modem does, what the router does, and how they can tell which one failed if the internet goes out.", min: 50, kw: [["modem", "isp", "signal", "translate"], ["router", "wi-fi", "wifi", "devices", "network"], ["internet", "gone", "reach each other", "talk to each other", "which"]], need: 3, why: "A strong reply says the modem talks to the ISP, the router talks to your devices, and uses the symptoms to tell which one failed." }
      ] }
  ] },
"10.3": { pts: 100, company: "Cisco", color: "#1BA0D7",
  tagline: "You are a Cisco network designer. A hotel has four hundred rooms and exactly one public address, and every room needs the internet.",
  from: "Imani Okoro, Network Architect", subject: "One address, four hundred rooms: how NAT saves the day",
  email: "<p>A new hotel has one public IP address and hundreds of devices. If every device needed its own public address we would have run out years ago. NAT is the trick that makes it work.</p><p>Walk through the trick and prove you understand it. This is a classroom simulation, so the hotel is made up.</p>",
  steps: [
    { h: "Public or private?",
      read: "<p>Start with the two kinds of address.</p>",
      items: [
        { t: "match", q: "Match each fact to the kind of address.", pairs: [["Seen by the entire internet", "Public IP"], ["Only seen on your own network", "Private IP"], ["One per house, given to the router by the ISP", "Public IP"], ["One per device inside the house", "Private IP"]], why: "A public IP is the one address your ISP gives your router. Private IPs are handed out to each device inside." },
        { t: "mc", q: "Which of these is a private IP address?", c: "192.168.1.5", w: ["203.0.113.9", "8.8.8.8", "142.250.80.46"], why: "Private addresses come from reserved ranges such as 192.168.x.x and 10.x.x.x." }
      ] },
    { h: "Follow a request through NAT",
      read: "<p>A guest loads a video in room 214.</p>",
      items: [
        { t: "order", q: "Put NAT's four steps in order.", items: ["The device sends a request and the router swaps the private IP for its own public IP", "The router logs the request in its translation table", "The reply comes back addressed to the router's public IP", "The router checks its table and forwards the reply to the right device"], why: "The router remembers which private device asked, so the reply reaches the right one." },
        { t: "mc", q: "Why can 192.168.1.5 exist in every house on the planet without a conflict?", c: "The outside internet only ever sees each house's one public IP", w: ["Every ISP assigns different private addresses to each house", "Private addresses are unique across every network on Earth", "Public addresses are reused by every house for every device"], why: "The internet never sees the private addresses, so they can repeat in every house." }
      ] },
    { h: "The hotel problem",
      read: "<p>Imani has two last questions.</p>",
      items: [
        { t: "text", q: "What do the letters NAT stand for? Type the first word.", a: ["network"], ph: "First word", why: "Network Address Translation." },
        { t: "write", q: "Explain NAT to a hotel manager using the apartment-building comparison. Say what the router remembers, and why that lets four hundred rooms share one public address.", min: 55, kw: [["nat", "translate", "translation", "swap"], ["table", "remember", "remembers", "log"], ["share", "one public", "one address", "apartment", "building", "front desk"]], need: 3, why: "A strong answer says the router swaps private for public addresses, remembers who asked in a table, and uses that to deliver replies to the right room." }
      ] }
  ] },
"10.4": { pts: 100, company: "Cloudflare", color: "#F6821F",
  tagline: "You are on call at Cloudflare. A DNS outage just made half the internet look broken, and every server is actually fine.",
  from: "Kofi Mensah, Site Reliability Engineer", subject: "INCIDENT: nobody can reach anything. The servers are fine. Why?",
  email: "<p>The dashboard is green. Every server is running. And yet customers are flooding support, saying websites will not load. What is going on? DNS is the internet's phonebook. If nothing can look up a name, nobody can find anything.</p><p>Help me explain this to the executives. This is a classroom simulation, so the incident is made up.</p>",
  steps: [
    { h: "The phonebook",
      read: "<p>Start with what DNS actually does.</p>",
      items: [
        { t: "mc", q: "What does DNS do?", c: "Translates a domain name into an IP address", w: ["Stores copies of every website on the internet", "Gives your router its public IP address", "Scrambles your data so nobody can read it"], why: "Computers only understand numbers. DNS looks up the IP address behind a name like google.com." },
        { t: "match", q: "Match each piece to what it is.", pairs: [["google.com", "A domain name"], ["142.250.80.46", "An IP address"], ["DNS", "The phonebook that connects the two"]], why: "You type a name. DNS finds the number." }
      ] },
    { h: "Follow a lookup",
      read: "<p>Kofi wants to see the steps of a lookup, with and without caching.</p>",
      items: [
        { t: "order", q: "Put a first-time lookup in order.", items: ["You type a web address", "Your device asks DNS for the IP address behind the name", "DNS answers with the IP address", "Your device connects to that IP address and loads the page"], why: "Name in, number out, then your device connects to the number." },
        { t: "mc", q: "Why is the second visit to a site usually faster?", c: "Your device, router or ISP cached the lookup", w: ["The website gets smaller after your first visit", "DNS deletes the old address to save space", "The page is stored inside the router's Wi-Fi chip"], why: "Caching keeps a short-term memory of recent lookups, so your device can skip the lookup for as long as the DNS record allows." }
      ] },
    { h: "Explain the outage",
      read: "<p>The executives are on the phone.</p>",
      items: [
        { t: "mc", q: "Every server is up, but DNS is down. What do users experience?", c: "The internet feels broken because names cannot be looked up", w: ["Every website is permanently deleted until DNS returns", "Only websites with long names stop working", "Pages load, but without any pictures on them"], why: "Servers can be running perfectly, but if nothing can look up the address behind a name, nobody can reach anything by typing a normal address." },
        { t: "write", q: "Write a two or three sentence message for the executives. Explain what DNS is, why the servers can be fine while users cannot reach anything, and why caching can make some people notice the outage later.", min: 55, kw: [["dns", "phonebook", "phone book", "name", "translate"], ["ip", "number", "address", "lookup"], ["cache", "caching", "remember", "recent", "later"]], need: 3, why: "A strong message explains DNS as a lookup from names to IP addresses, and that cached answers can hide the outage for a while." }
      ] }
  ] },
"10.5": { pts: 100, company: "Hilton", color: "#104C97",
  tagline: "You manage the Wi-Fi at a Hilton hotel. Five hundred guests, three hundred addresses, and a convention just checked in.",
  from: "Camille Rousseau, Hotel Technology Manager", subject: "Five hundred phones and only three hundred addresses?",
  email: "<p>A convention checked in this morning and every guest brought two or three devices. Our router only has a limited number of private addresses to hand out. If addresses never came back, we would run out by lunch.</p><p>DHCP is what saves us. Help me understand how. This is a classroom simulation, so the hotel is made up.</p>",
  steps: [
    { h: "Automatic and temporary",
      read: "<p>Nobody types an IP address by hand.</p>",
      items: [
        { t: "mc", q: "What does DHCP do?", c: "Automatically assigns private IP addresses to devices that join", w: ["Translates domain names into IP addresses", "Swaps private addresses for the public one", "Measures how fast your internet connection is"], why: "DHCP is the router quietly handing out an address the moment a device joins." },
        { t: "text", q: "What is the word for the temporary length of time a device may keep an address before it must renew? Type one word.", a: ["lease"], ph: "One word", why: "An address is leased, like a hotel room for the length of the stay." }
      ] },
    { h: "The room-key comparison",
      read: "<p>Camille uses the hotel-room-key idea to explain it.</p>",
      items: [
        { t: "mc", q: "In the hotel comparison, what would happen if every guest kept a key forever, even after checkout?", c: "There would be no rooms left to give out", w: ["Every guest would get a faster connection", "The hotel would never need a front desk", "The keys would automatically stop working"], why: "That is exactly the problem a lease solves. Addresses return to the pool when a lease ends." },
        { t: "order", q: "Put a device's DHCP story in order.", items: ["A phone joins the Wi-Fi", "The router offers it a private address on a lease", "The phone uses the address while it stays", "The lease expires or the phone leaves and the address returns to the pool"], why: "Join, lease, use, return to the pool." }
      ] },
    { h: "Why leases matter",
      read: "<p>Camille wants three reasons for leases.</p>",
      items: [
        { t: "multi", q: "Which of these are real reasons leases matter? Pick all that apply.", c: ["Nobody has to type a private address for each new device", "Addresses return to the pool so they do not run out", "A device may get a different address when it reconnects"], w: ["Every device keeps the same address forever", "Leases make the connection faster than the plan allows"], why: "Leases give automatic setup, stop addresses from running out, and let addresses change, which is completely normal." },
        { t: "write", q: "Explain to a hotel manager how a coffee shop or hotel can serve hundreds of laptops a day without running out of addresses. Use the word lease.", min: 50, kw: [["lease", "leased"], ["expire", "expires", "leave", "leaves", "return", "returns", "free", "frees", "pool"], ["address", "addresses", "ip", "next", "new"]], need: 3, why: "A strong answer says that each laptop leases an address, and when it leaves or the lease expires the address returns to the pool for the next customer." }
      ] }
  ] },
"10.6": { pts: 100, company: "Zoom", color: "#2D8CFF",
  tagline: "You are on the Zoom performance team. A family says their video calls freeze, and their internet plan says 500 Mbps.",
  from: "Sofia Navarro, Performance Engineer", subject: "\"I pay for 500 Mbps and my call still freezes.\" Explain it.",
  email: "<p>This is our most common complaint. A family of five pays for a big internet plan and still gets frozen calls. The answer is almost never that they were cheated. It is that bandwidth and real-world speed are two different things.</p><p>Help me explain it. This is a classroom simulation, so the family is made up.</p>",
  steps: [
    { h: "The highway",
      read: "<p>Start with the highway comparison.</p>",
      items: [
        { t: "mc", q: "In the highway comparison, what is bandwidth?", c: "The total number of lanes, the capacity of the whole road", w: ["The speed of one single car on the road", "The number of cars the road has ever carried", "The distance from the house to the ISP"], why: "Your plan is a promise of total road space that the whole household shares." },
        { t: "match", q: "Match each term to its meaning.", pairs: [["Bandwidth", "The total capacity of your connection"], ["Real-world speed", "What one device experiences right now"], ["Mbps", "Megabits per second"]], why: "Bandwidth is the size of the highway. Real-world speed is what one device gets at that moment." }
      ] },
    { h: "Do the math",
      read: "<p>Sofia wants numbers.</p>",
      items: [
        { t: "num", q: "How many megabits per second equal 1 gigabit per second?", a: 1000, tol: 0, why: "1 Gbps is 1,000 Mbps." },
        { t: "num", q: "A plan says 500 Mbps. Five devices are all streaming at the same moment and share it equally. About how many Mbps does each one get?", a: 100, tol: 0, why: "500 divided by five devices is 100 Mbps each, and that is before any congestion." }
      ] },
    { h: "Why the call froze",
      read: "<p>Time to answer the family.</p>",
      items: [
        { t: "mc", q: "\"Up to 500 Mbps\" was never a promise of what, exactly?", c: "That one device would get all 500", w: ["That the plan costs less than other plans", "That the connection would never go down", "That the router would use Wi-Fi 6"], why: "That number describes the whole household's shared road, not one device's speed." },
        { t: "write", q: "Write the reply to the family. Explain why their video call can freeze even though their plan is 500 Mbps. Use the highway comparison.", min: 55, kw: [["bandwidth", "plan", "500", "highway", "road", "lanes"], ["share", "shared", "split", "everyone", "devices", "households"], ["slow", "freeze", "freezes", "congestion", "traffic", "less"]], need: 3, why: "A strong reply says the plan is the whole road, every active device shares it, and so one call can get less than the full amount when others are using it." }
      ] }
  ] }
};
