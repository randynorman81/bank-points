"""Unit 6, lessons 6.3 and 6.4."""
from ec.dia import *
from ec.trace import auto_trace

def _dns_path():
    def box(x, y, w, name, sub, col):
        return rect(x, y, w, 46, col) + label(x + w / 2, y + 20, name, INK, 12.5, "middle", 700) + label(x + w / 2, y + 36, sub, SOFT, 10, "middle", 400)
    o = box(14, 78, 110, "Your device", "asks the resolver", ACC) + box(214, 78, 120, "Resolver", "(your ISP, 8.8.8.8, ...)", AMB)
    o += box(470, 18, 150, "Root servers", "know who runs .com", LINE) + box(470, 78, 150, ".com servers", "know example.com's servers", LINE) + box(470, 138, 150, "example.com's server", "knows the real address", OK)
    o += arrow(126, 92, 212, 92, ACC) + label(168, 80, "1", INK, 12, "middle", 700)
    o += arrow(336, 86, 468, 40, SOFT) + label(410, 56, "2", INK, 12, "middle", 700)
    o += arrow(336, 101, 468, 101, SOFT) + label(402, 94, "3", INK, 12, "middle", 700)
    o += arrow(336, 116, 468, 158, SOFT) + label(410, 146, "4", INK, 12, "middle", 700)
    o += arrow(212, 112, 126, 112, OK) + label(168, 128, "5: 192.0.2.10", OK, 11, "middle", 700)
    o += label(320, 198, "the resolver remembers the answer for its TTL, so the next device gets it from the cache", SOFT, 11, "middle", 400)
    return panel(640, 215, "a device asks a resolver, which asks the root, then the dot-com servers, then the site's own server, and returns the address", o)

def _nat():
    o = label(100, 20, "Inside (private)", INK, 12.5, "middle", 700) + label(320, 20, "Home router", INK, 12.5, "middle", 700) + label(545, 20, "Internet (public)", INK, 12.5, "middle", 700)
    for i, (ip, port) in enumerate([("192.168.1.20", "51000"), ("192.168.1.21", "51000"), ("192.168.1.30", "49500")]):
        y = 40 + i * 44
        o += rect(14, y, 172, 34, ACC) + label(100, y + 22, ip + ":" + port, INK, 11.5, "middle", 700)
        o += arrow(188, y + 17, 236, 80 + i * 12 - 6, SOFT)
    o += rect(238, 36, 164, 126, AMB) + label(320, 56, "translation table", INK, 11.5, "middle", 700)
    for i, row in enumerate(["20:51000  &rarr;  40001", "21:51000  &rarr;  40002", "30:49500  &rarr;  40003"]):
        o += label(320, 82 + i * 22, row, INK, 11.5, "middle", 400)
    o += label(320, 154, "public side: 203.0.113.5", AMB, 10.5, "middle", 700)
    o += rect(468, 70, 154, 56, OK) + label(545, 94, "server", INK, 12.5, "middle", 700) + label(545, 112, "198.51.100.7:443", SOFT, 11, "middle", 400)
    o += arrow(404, 98, 466, 98, OK)
    o += label(320, 190, "three devices share one public address; the router keeps them apart by port number", SOFT, 11.5, "middle", 400)
    return panel(640, 205, "three private addresses translated by the home router to one public address with different port numbers", o)

CACHE_CODE = "cache = {}\n\ndef lookup(name, now):\n    if name in cache and cache[name][1] > now:\n        return cache[name][0], 'cache'\n    cache[name] = ('192.0.2.10', now + 300)\n    return cache[name][0], 'server'\n\nprint(lookup('example.com', 0))\nprint(lookup('example.com', 100))\nprint(lookup('example.com', 400))"
CACHE_NOTE = lambda ln, v, out: {0: "Start with an empty cache.", 2: "Define the lookup. It is not run yet.", 8: "Time 0: the first request. Nothing is cached.", 3: "Is the name cached, and has its time-to-live not yet run out?", 4: "Yes: answer from the cache without bothering a server.", 5: "No: ask the real server and store the answer with an expiry time of now + 300 s.", 6: "The answer came from the server.", 9: "Time 100: the cached entry is valid until 300, so this comes from the cache.", 10: "Time 400: the entry expired at 300, so the resolver must ask again."}.get(ln, "")
SPLIT_CODE = "message = 'HELLO WORLD'\nsize = 4\npackets = []\nfor start in range(0, len(message), size):\n    packets.append(message[start:start + size])\nprint(len(packets), packets)"
SPLIT_NOTE = lambda ln, v, out: {0: "The data to send, 11 characters including the space.", 1: "Each packet will carry at most 4 characters (a very small MTU, to keep the example short).", 2: "A list to collect the packets.", 3: "Step through the message in jumps of 4: positions 0, 4 and 8.", 4: "Cut out the next 4 characters.", 5: "Three packets. The last one is shorter because the message ran out."}.get(ln, "")

LESSON_63 = {
    "title": "DNS: From Names to Addresses",
    "deck": "People remember names. Computers route by numbers. DNS, the Domain Name System, translates one into the other, and because everything starts with a name lookup, a DNS failure looks like the whole internet is down.",
    "sections": [
        {"h": "A hierarchy of names", "b": [
            ["p", "A domain name is read <b>from right to left</b>. In <code>www.example.com</code>, the rightmost label <code>com</code> is the <b>top-level domain</b> (TLD), <code>example</code> is the domain registered under it, and <code>www</code> is a name the owner created within it. No single computer knows every name. The work is split across a hierarchy: 13 named <b>root servers</b> (each operated as hundreds of copies around the world) know who runs each TLD, the TLD servers know who runs each domain, and each domain has its own <b>authoritative servers</b> that hold the real answers."],
            ["svg", _dns_path()],
            ["p", "Your device does not walk the hierarchy itself. It asks one <b>recursive resolver</b> (provided by your network or a public service), which does the walk and returns the answer. That is why changing a device's DNS setting changes which resolver it trusts."]
        ]},
        {"h": "Caching and time-to-live", "b": [
            ["p", "Every answer carries a <b>TTL</b> (time to live) in seconds: how long it may be remembered. During that time the resolver answers from its cache without asking anyone. Run it:"],
            ["trace", auto_trace(CACHE_CODE, CACHE_NOTE)],
            ["p", "<b>Worked example: why caching matters.</b> Suppose 100 devices each look up the same name once a minute, which is 6,000 lookups an hour. With a TTL of 300 seconds, the resolver contacts the authoritative server at most once every 300 s, which is 3,600 &divide; 300 = <b>12 times an hour</b>, a reduction of 99.8%. The trade-off is freshness: if the owner moves the server to a new address, devices can keep using the old one for up to a full TTL. Short TTLs allow quick changes and cost more lookups, so owners lower the TTL just before a planned move."],
            ["slider", {"label": "TTL of the record", "min": 10, "max": 86400, "step": 10, "val": 300, "unit": " s", "f": "function(x){var q = 3600 / x; return 'With 6,000 lookups an hour from a shared resolver, the authoritative server is asked at most ' + (q < 1 ? '1 time every ' + (x / 3600).toFixed(1) + ' hours' : q.toFixed(1) + ' times an hour') + ', a saving of ' + ((1 - Math.min(q, 6000) / 6000) * 100).toFixed(2) + '%.';}"}],
            ["predict", {"q": "A record has a TTL of 600 seconds. A resolver answered it from the server at time 0. At time 450, a device asks the same name. Where does the answer come from?", "opts": ["The cache, because 450 is less than 600", "The authoritative server again", "The root server"], "ans": 0, "why": "The cached entry is valid until time 600, so at 450 it is still fresh."}]
        ]},
        {"h": "Record types", "b": [
            ["table", ["Record", "Holds", "Example"], [
                ["A", "An IPv4 address for a name", "example.com &rarr; 192.0.2.10"],
                ["AAAA", "An IPv6 address", "example.com &rarr; 2001:db8::10"],
                ["CNAME", "An alias to another name", "www.example.com &rarr; example.com"],
                ["MX", "Which servers accept email for a domain", "mail.example.com, priority 10"],
                ["NS", "Which servers are authoritative for a domain", "ns1.example.com"],
                ["TXT", "Free text, often used for proving ownership or email policy", "a verification code"],
                ["PTR", "The reverse: an address back to a name", "10.2.0.192 &rarr; example.com"]]],
            ["p", "Classic DNS uses <b>UDP port 53</b>, because a lookup is one small question and one small answer, and a retry is cheaper than a connection. It falls back to TCP port 53 when an answer is too large. Two newer forms hide the lookups from observers by wrapping them in encryption: <b>DNS over HTTPS</b> (port 443) and <b>DNS over TLS</b> (port 853)."],
            ["predict", {"q": "Which record type converts a name to an IPv4 address?", "opts": ["A", "MX", "CNAME"], "ans": 0, "why": "An A record holds an IPv4 address. AAAA is the IPv6 equivalent."}]
        ]},
        {"h": "When DNS fails, or lies", "b": [
            ["p", "Because nearly every connection starts with a lookup, <b>a DNS outage looks like an internet outage</b>. In October 2016 an attack on a major DNS provider left many large websites unreachable for hours, although the sites themselves were running. Reports tied the attack traffic to a botnet of compromised internet-connected devices such as cameras, an example that returns in later units."],
            ["p", "Lookups can also be forged. In <b>DNS spoofing</b> or cache poisoning, an attacker gets a resolver to store a false answer, so a real name leads to the attacker's server. <b>DNSSEC</b> adds digital signatures so that a resolver can check an answer is genuine. And lookups leak information: even when a page uses HTTPS, the DNS query reveals which sites a device is contacting, which is why a smart TV's lookups can say a lot about a household."],
            ["warn", "Embedded-device trap: some devices ignore the network's DNS setting and use a hard-coded public resolver. A school's DNS filter, or a parent's, then has no effect on them, and a device that cannot reach its built-in resolver may stop working altogether."],
            ["predict", {"q": "A device can reach 8.8.8.8 by number but no website by name. What is the best first guess?", "opts": ["The DNS resolver setting or service is failing", "The Wi-Fi radio is off", "The cable is unplugged"], "ans": 0, "why": "Reaching a number proves the link and routing work, so the failure is in turning names into numbers."}]
        ]},
        {"h": "Check yourself", "b": [
            ["hint", "1. Write the steps a resolver takes to find www.example.com when its cache is empty, naming each server it asks."],
            ["hint", "2. A record has a TTL of 3,600 s. The owner changes the server's address. What is the longest time some users could still reach the old address?"],
            ["hint", "3. Explain why a camera that ignores the network's DNS setting is a problem for a school's content filter."],
            ["hint", "4. Why does DNS use UDP for ordinary lookups, and when does it use TCP?"]
        ]}
    ]
}

LESSON_64 = {
    "title": "Packets, Routers and NAT",
    "deck": "Data crosses the internet as packets. Routers pass each packet toward its destination, and NAT lets a whole home share one public address. The physics of distance sets a floor under every delay.",
    "sections": [
        {"h": "Why data is cut into packets", "b": [
            ["p", "A message is cut into <b>packets</b>. Each has a header (source address, destination address, length, a time-to-live counter, a checksum) and a piece of the data. Cutting messages up lets many conversations share one link, so a big file cannot hog a wire, and lets each packet find its own route, so a failed link loses a few packets, not the whole call."],
            ["trace", auto_trace(SPLIT_CODE, SPLIT_NOTE)],
            ["p", "Packets can arrive <b>out of order</b>, be <b>duplicated</b> or be <b>lost</b>. Putting them back in order and re-sending lost ones is not IP's job. IP is 'best effort'. That job belongs to TCP (lesson 6.5), or to the application when it uses UDP."]
        ]},
        {"h": "Routers and routing tables", "b": [
            ["p", "A <b>router</b> joins networks. For each packet it reads the destination IP address, looks it up in its <b>routing table</b>, and forwards the packet to the next router that is closer. When several entries match, it uses the <b>longest matching prefix</b>, the most specific route. A router has a default route, 0.0.0.0/0, for 'everything else'."],
            ["table", ["Destination prefix", "Send to"], [["10.0.0.0/8", "Router A"], ["10.1.0.0/16", "Router B"], ["0.0.0.0/0 (default)", "Router C"]]],
            ["p", "<b>Worked examples.</b> A packet for <b>10.1.2.3</b> matches /8 and /16. The /16 is more specific, so it goes to <b>B</b>. A packet for <b>10.9.9.9</b> matches only the /8, so it goes to <b>A</b>. A packet for <b>8.8.8.8</b> matches only the default, so it goes to <b>C</b>."],
            ["p", "Every IP packet carries a <b>TTL</b> (time to live), a number such as 64 that each router reduces by one. When it reaches 0 the router discards the packet and reports back. This stops a packet that is stuck in a loop from circling forever, and it is also how the <code>traceroute</code> tool works: it sends packets with TTL 1, 2, 3, and so on, and each router along the path reveals itself when it discards one."],
            ["predict", {"q": "Using the table above, where does a packet for 10.1.200.5 go?", "opts": ["Router A", "Router B, because /16 is the more specific match", "Router C"], "ans": 1, "why": "10.1.200.5 matches both 10.0.0.0/8 and 10.1.0.0/16, and the longest prefix (/16) wins."}],
            ["predict", {"q": "A packet starts with TTL = 64 and crosses 10 routers. What is its TTL on arrival?", "opts": ["54", "64", "10"], "ans": 0, "why": "Each router subtracts one, so 64 - 10 = 54."}]
        ]},
        {"h": "NAT: many devices, one public address", "b": [
            ["p", "IPv4 ran short of addresses, so homes and schools use <b>NAT</b> (network address translation). Devices inside use private addresses. The router rewrites each outgoing packet so that it carries the router's single public address and a unique port number, and it remembers the mapping in a table. When the reply returns, the router looks up the port, restores the private address and forwards it."],
            ["svg", _nat()],
            ["p", "Consequences follow directly. The port number is 16 bits, so a router can track only about 65,000 simultaneous connections per public address. Connections started from outside have no table entry, so they are dropped, which gives NAT an accidental protective effect but is <b>not a firewall</b>. And a device behind NAT cannot be reached from outside unless the router is told where to forward it, which is why cloud-connected gadgets connect <i>out</i> to a server and wait. Some internet providers add a second layer of NAT (carrier-grade NAT, using 100.64.0.0/10), which makes inbound connections harder still. IPv6 removes the shortage, and with it the need for NAT."]
        ]},
        {"h": "Delay: the speed of light is a floor", "b": [
            ["p", "Light in optical fiber travels at about 200,000 km/s, two thirds of its speed in a vacuum. So <b>distance alone</b> costs 5 ms for every 1,000 km one way. A path of 4,000 km, about the width of the United States, takes a minimum of 4,000 &divide; 200,000 = <b>20 ms one way and 40 ms for a round trip</b>, before any router, queue or server adds its own delay. No amount of money makes it faster, which is why services place servers near their users."],
            ["slider", {"label": "Distance along the fiber", "min": 10, "max": 20000, "step": 10, "val": 4000, "unit": " km", "f": "function(x){var ow = x / 200; return 'Minimum one-way delay: ' + ow.toFixed(1) + ' ms.   Minimum round trip: ' + (2 * ow).toFixed(1) + ' ms.';}"}],
            ["p", "For an embedded system this sets limits on what can be done remotely. A cloud controller 4,000 km away cannot close a control loop that needs a response in 10 ms, whatever the bandwidth. Time-critical decisions stay on the device, and the cloud gets summaries."],
            ["predict", {"q": "What is the minimum round-trip time over 6,000 km of fiber at 200,000 km/s?", "opts": ["30 ms", "60 ms", "6 ms"], "ans": 1, "why": "One way is 6,000 / 200,000 = 0.03 s = 30 ms, so the round trip is at least 60 ms."}]
        ]},
        {"h": "Check yourself", "b": [
            ["hint", "1. A message of 10 bytes is split into packets of 3 bytes. How many packets are there and how large is the last one?"],
            ["hint", "2. Add a route 10.1.2.0/24 to Router D to the table above. Where does 10.1.2.3 go now, and where does 10.1.3.3 go?"],
            ["hint", "3. Two devices behind one NAT router both connect from port 51000. How does the router keep their replies apart?"],
            ["hint", "4. A robot arm needs a decision within 15 ms. A cloud server is 3,000 km away by fiber. Show by calculation that it cannot make the decision, whatever its speed."]
        ]}
    ]
}

NOTES = {"6.3": LESSON_63, "6.4": LESSON_64}
