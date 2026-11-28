"""Diagrams for the IST concept units, keyed (lesson id, LEARN section title). Loaded by units/ist_conc.py and the Unit 1/2 modules."""
import gl, diag
from diag import chain, layers, hub, split, tree
D = gl.DIAGRAMS
# ------------------------------------------------------------ Unit 8
D[("8.1","Eight parts, eight jobs")] = hub(("Motherboard","everything plugs in"),[("CPU","the brain: runs instructions","blue"),("GPU","graphics and AI math","purple"),("RAM","fast, temporary workspace","green"),("Storage","HDD or SSD: keeps files","amber"),("Network card","Wi-Fi, Bluetooth, Ethernet","teal"),("Cooling","fans and heatsinks","red"),("BIOS","self-test at power on","gray")],
  "The motherboard is the hub. Every other part plugs into it, so a failure in one part shows up as a symptom you can trace back to that part.")
D[("8.1","RAM and storage: the counter and the pantry")] = chain([("Storage","the pantry (permanent)"),("RAM","the counter (temporary)"),("CPU","the cook")],
  "Opening an app copies it from storage into RAM. Save copies it back. Power off wipes RAM but not storage.",labels=["open: copy to RAM","works on it"],notes=["survives power off","wiped at power off","runs the instructions"])
D[("8.1","BIOS: the test before everything")] = chain([("Press power",""),("BIOS runs POST","checks CPU, RAM, storage"),("Bootloader","finds the OS"),("OS loads","desktop appears")],
  "The boot sequence. If POST fails, the computer stops here and never reaches the operating system.",labels=["","pass","load"],colors=["gray","amber","blue","green"])
D[("8.2","Bluetooth is not Wi-Fi")] = split(("Bluetooth",["Short range, about 30 feet","Low power: earbuds, keyboards","Device to device","Slower speeds"],"blue"),("Wi-Fi",["Longer range: a whole house","Higher power use","Connects to the internet","Much faster speeds"],"green"),
  "Bluetooth links devices to each other over a short distance. Wi-Fi connects devices to a network and the internet.",mid="")
D[("8.2","NFC and tap to pay")] = chain([("Tap phone","within 4 inches"),("NFC chip wakes","tiny power from the reader"),("Token sent","not your real card number"),("Payment approved","beep")],
  "Why NFC is safe for payments: the range is only a few inches, and a one-time token is sent instead of your card number.",labels=["","radio","bank"],colors=["blue","teal","amber","green"])
D[("8.3","A guitar alone makes no music")] = split(("Hardware",["Guitar","Speaker, screen, keyboard","You can touch it"],"amber"),("Software",["Sheet music","Apps and the operating system","You cannot drop it on your foot"],"blue"),
  "Neither works alone: hardware with no software does nothing, and software with no hardware has nowhere to run.",mid="+")
D[("8.4","Everything starts at the root")] = tree([(0,"C:\\  (root)","gray"),(1,"Users","blue"),(2,"Maya","blue"),(3,"School","green"),(4,"CS_Principles","green"),(5,"unit4_notes.docx","amber"),(3,"Music","green"),(1,"Windows","blue"),(1,"Program Files","blue")],
  "A file path is the route from the root down the branches: C:\\Users\\Maya\\School\\CS_Principles\\unit4_notes.docx. Each backslash means one more folder deeper.")
D[("8.4","The deletion mystery: ghost files")] = chain([("You delete","click Delete"),("Entry removed","the drive marks the space free"),("Data still there","until it is overwritten"),("New file saved","overwrites the old data")],
  "Deleting only removes the label. The data stays on the drive until new data is written over it, which is why recovery software can sometimes bring files back.",colors=["red","amber","purple","gray"],labels=["","","overwrite"])
D[("8.5","The three parts of the internet")] = layers([("Surface web","what Google and Bing can find: news, shops, Wikipedia","green"),("Deep web","not indexed: email, banking, school grades, cloud files (the largest part)","blue"),("Dark web","a small hidden slice that needs special software, such as Tor","gray")],
  "The deep web is not the dark web. Most of the deep web is ordinary pages that sit behind a login.",top_label="found by search",bottom_label="hidden on purpose")
D[("8.5","The three pillars he built")] = chain([("HTML","the page language"),("URL","the address"),("HTTP","the delivery rules")],
  "Tim Berners-Lee's three inventions: write a page (HTML), name where it lives (URL), and fetch it (HTTP).",colors=["blue","green","amber"],labels=["named by","fetched by"])
# ------------------------------------------------------------ Unit 9
D[("9.1","The middle manager nobody sees")] = layers([("Apps","Spotify, Chrome, games","blue"),("Operating system","the middle manager: memory, files, devices, security","purple"),("Hardware","CPU, RAM, storage, screen","amber")],
  "Apps never touch the hardware directly. They ask the operating system, which decides who gets what.",top_label="you use",bottom_label="the machine")
D[("9.1","The six jobs of every OS")] = hub(("Operating system","six jobs"),[("Run programs","start, stop, schedule","blue"),("Manage memory","give each app RAM","green"),("Manage files","save, find, delete","amber"),("Control devices","drivers for printer, mouse","teal"),("Security","logins, permissions","red"),("User interface","desktop and menus","purple")],
  "Six jobs every OS does, on every device from a laptop to a game console.")
D[("9.1","What happens when you open an app")] = chain([("Double-click","you ask"),("OS finds the app","in storage"),("OS copies it to RAM","gives it memory"),("CPU runs it","window opens")],
  "The half-second between a double-click and the app opening. The OS handles every step.",colors=["blue","purple","green","amber"],labels=["","load","run"])
D[("9.4","The license spectrum")] = layers([("Proprietary","you buy permission to use it; no copying or changing","red"),("Shareware / freemium","free to try, pay to keep or unlock","amber"),("Freeware","free to use, but the code stays private","blue"),("Open source","code is public; follow the license terms","green"),("Public domain","no owner; anyone may do anything","teal")],
  "From most restricted at the top to least restricted at the bottom.",top_label="most rules",bottom_label="fewest rules")
# ------------------------------------------------------------ Unit 10
D[("10.1","The internet is a physical place")] = chain([("Website server","the data center"),("Backbone","huge cables under oceans"),("ISP","your provider"),("Last mile","street cable or fiber"),("Your house","modem and router")],
  "A web page travels a real path made of cables and machines. The last mile is the slowest and most expensive part to build.",colors=["gray","blue","purple","amber","green"],labels=["","","","last mile"])
D[("10.2","Two jobs, one box")] = chain([("ISP signal","arrives on the line"),("Modem","translates the signal"),("Router","shares it with every device"),("Your devices","phone, laptop, TV")],
  "The modem talks to the ISP. The router talks to your devices. Most homes put both jobs in one box.",colors=["gray","amber","blue","green"],labels=["","data","Wi-Fi"])
D[("10.3","NAT: the router's translation table")] = chain([("Phone","192.168.1.12"),("Router (NAT)","swaps private for public"),("Internet","203.0.113.7"),("Website","replies to the public address")],
  "Many private devices share one public IP. The router remembers which device asked, so the reply goes back to the right one.",colors=["green","blue","gray","amber"],labels=["request","public IP","reply"],notes=["private IP","writes a table entry","one public IP for the house",""])
D[("10.4","The internet's phonebook")] = chain([("You type","example.com"),("Cache","already know it?"),("DNS server","looks up the number"),("Browser","connects to the IP")],
  "A DNS lookup turns a name into a number. A cached answer skips the long trip, which is why the second visit is faster.",colors=["blue","amber","purple","green"],labels=["","not found","IP address"])
D[("10.5","Automatic and temporary")] = chain([("Phone joins","asks for an address"),("DHCP offer","router picks one"),("Lease","e.g. 24 hours"),("Expires","address goes back to the pool")],
  "DHCP hands out an address on loan. When the lease ends, the address returns to the pool for the next device.",colors=["blue","green","amber","gray"],labels=["","accept","time passes"])
D[("10.6","The highway, not the car")] = split(("Bandwidth",["The whole highway","Total lanes your plan pays for","Shared by every device in the house"],"blue"),("Speed you feel",["One car's trip time","Drops when many devices stream","Depends on Wi-Fi and the server too"],"amber"),
  "Bandwidth is capacity. The speed you feel is what is left for one device at that moment.",mid="vs")
# ------------------------------------------------------------ Unit 1
D[("1.1","You already do cybersecurity")] = hub(("Data security","three pillars"),[("Confidentiality","only the right people see it","blue"),("Integrity","accurate and untouched","green"),("Availability","there when you need it","amber")],
  "The CIA triad. Every security problem is a failure of at least one of these three pillars.")
D[("1.1","Which pillar failed? A three-question method")] = chain([("Who saw it?","wrong people: confidentiality"),("Was it changed?","altered or fake: integrity"),("Can I reach it?","locked or down: availability")],
  "Ask the three questions in order. The first one that fits names the failed pillar.",colors=["blue","green","amber"],labels=["next","next"])
D[("1.4","Three kinds of phone data")] = hub(("Your phone","records constantly"),[("Location","where you were","blue"),("Habits","what you do and when","green"),("Contacts","who you talk to","amber")],
  "Three categories of data a phone records. Together they can place you at a scene and explain why.")
D[("1.6","Three layers")] = layers([("Layer 3: the market","data brokers and the ad auction sell your profile","red"),("Layer 2: the apps","apps collect more than they need","amber"),("Layer 1: the hardware","sensors in the phone record the world","blue")],
  "Tracking has three layers. Your data starts at the sensors and ends up for sale.",top_label="who profits",bottom_label="where it starts")
D[("1.9","Four locks on every website")] = hub(("A website","four locks"),[("HTTPS","protects the connection","blue"),("CAPTCHA","stops bots","amber"),("2FA","second proof it is you","green"),("OWASP","building code for safe sites","purple")],
  "No lock covers for the other three. A site with a padlock can still be a fake, and a site with 2FA can still have a bug.")
D[("1.8","Green, amber and red")] = chain([("Green","you own it or have permission"),("Amber","unclear: ask first"),("Red","no permission: a crime")],
  "Before you touch any system, sort it into one of three colors. When in doubt, treat amber as red until you have written permission.",colors=["green","amber","red"],labels=["","if not sure"])
