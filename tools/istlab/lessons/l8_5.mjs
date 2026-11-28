// Lesson 8.5: The Birth of the Internet.  Notes: tim-berners-lee, three-parts-of-the-internet, surface, deep and dark web notes (ist/unit-3)
const TBL = { label: "Open the Tim Berners-Lee notes", href: "../unit-3/tim-berners-lee-notes.html" }, THREE = { label: "Open the 3 Parts of the Internet notes", href: "../unit-3/three-parts-of-the-internet-notes.html" }, SURF = { label: "Open the Surface Web notes", href: "../unit-3/surface-web-notes.html" }, DEEP = { label: "Open the Deep Web notes", href: "../unit-3/deep-web-notes.html" }, DARK = { label: "Open the Dark Web notes", href: "../unit-3/dark-web-notes.html" };
export default {
  id: "8.5", title: "The Birth of the Internet", back: "../unit-3/index.html",
  w: {
    pts: 50,
    intro: "You will go through five sets of notes: how the Web was born, the three parts of the internet, and the surface, deep and dark web. You need 100% to open the assignment, and you can check as many times as you like.",
    steps: [
      { h: "How the Web was born", links: [TBL],
        read: "<p>Open the Tim Berners-Lee notes and read all of it, parts 00 to 03.</p>",
        items: [
          { t: "text", q: "At which famous physics lab was Tim Berners-Lee working?", a: ["cern"], hint: "The first section.", ph: "Four letters" },
          { t: "match", q: "Match each of the three pillars to its picture.", pairs: [["HTML", "The skeleton"], ["HTTP", "The delivery truck"], ["URLs", "The address"]], hint: "The three cards in part 02." },
          { t: "num", q: "In what year did he and CERN release the Web's source code into the public domain?", a: 1993, hint: "Part 03." },
          { t: "mc", q: "What did giving it away make possible?", c: "Anyone could build a site for free", w: ["Only CERN would be allowed to build sites", "Every site would need to pay a license fee", "Only scientists would be allowed to use the Web"], hint: "The second paragraph of part 03." },
          { t: "match", q: "Match each problem at CERN before the Web to what it meant.", pairs: [["Data silos", "Information trapped on computers that could not talk to each other"], ["Physical barrier", "You had to learn a computer's commands or walk to the desk"], ["No connections", "No way to click from one paper to a related one"]], hint: "Part 00, the three cards." },
          { t: "multi", q: "Which two things did Tim originally want? Pick both.", c: ["Browse research across different computers as if it were one giant document", "A system that works on any computer, whatever the brand"], w: ["To earn money by patenting the idea", "A social network just for scientists"], hint: "Part 01, The Original Idea Was Small." }
        ] },
      { h: "The three parts", links: [THREE],
        read: "<p>Open the 3 Parts of the Internet notes and read parts 00 to 02.</p>",
        items: [
          { t: "match", q: "Match each part to the idea used to remember it.", pairs: [["Surface web", "Public"], ["Deep web", "Private"], ["Dark web", "Secret"]], hint: "Part 01, Public, Private, Secret." },
          { t: "num", q: "In the 2003 study, the deep web was roughly how many times bigger than the surface web?", a: 550, hint: "The Gap card." },
          { t: "mc", q: "The notes warn about the 2003 numbers. What is the point to remember?", c: "The Web is far bigger now, but the searchable part is small", w: ["The numbers are still exactly right today", "The deep web has completely disappeared now", "The surface web is now the much bigger part of the whole web"], hint: "The Source line." },
          { t: "num", q: "In the 2003 estimate, about how many terabytes was the surface web?", a: 167, hint: "The Surface Web card in part 00." },
          { t: "num", q: "The notes turn the surface web into nonstop HD streaming. About how many years would it take?", a: 6, hint: "The Netflix comparison in part 00." }
        ] },
      { h: "Surface web", links: [SURF],
        read: "<p>Open the Surface Web notes and read all of it.</p>",
        items: [
          { t: "mc", q: "What do search engines use to discover and index pages?", c: "Crawlers or spiders", w: ["Bookmarks saved by every person online", "Passwords chosen by each website owner", "Tor relays run by volunteers around the world"], hint: "Part 01." },
          { t: "mc", q: "What is robots.txt?", c: "A file a website uses to ask crawlers to stay away; a request, not a lock", w: ["A strong lock that stops every crawler from getting in", "A list of all robots", "A search engine"], hint: "The Key term box." },
          { t: "mc", q: "Your bank's login page is on which part of the web?", c: "The surface web, but not the content inside", w: ["The dark web, which needs the Tor browser", "The deep web, along with the account itself", "Nowhere on the web, since banks are private"], hint: "The Nuance point." },
          { t: "mc", q: "Most estimates say the surface web is what share of all online content?", c: "Under 10%", w: ["About half of it", "Around 90%", "More than 99%"], hint: "Part 00, A small slice." },
          { t: "num", q: "In 2015, Google's index of the surface web was estimated at roughly how many billion pages?", a: 14.8, tol: 0.05, hint: "Part 00, Still enormous." },
          { t: "order", q: "Put the crawler's loop in order, as the notes draws it.", items: ["Spider bot", "Known URLs", "Follow links", "Search index"], hint: "The flow in part 01." },
          { t: "multi", q: "Which of these does the notes list as living on the surface web? Pick all that apply.", c: ["Public news sites like BBC News", "Public blogs and forums", "Company and government sites"], w: ["Your private email inbox", "Medical records in a patient portal"], hint: "Part 02, What Lives on the Surface?" }
        ] },
      { h: "Deep web", links: [DEEP],
        read: "<p>Open the Deep Web notes and read all of it.</p>",
        items: [
          { t: "match", q: "Match each reason content is not indexed to its example.", pairs: [["Access control", "Behind a password, like your email"], ["Dynamic content", "Built from a database when you search, like flight results"], ["Unlinked content", "No indexed page links to it"], ["Technical barriers", "A robots.txt file asks crawlers to stay out"]], hint: "Part 01." },
          { t: "mc", q: "Is the deep web mostly scary or secret, according to the notes?", c: "No, it is about access, not secrecy", w: ["Yes, most of it is used for crime", "Yes, because it can only be reached with Tor", "Yes, because it is really the same as the dark web"], hint: "The first paragraph." },
          { t: "num", q: "Most estimates say the deep web is at least roughly what percent of all internet content?", a: 90, hint: "The stat boxes in part 00." },
          { t: "match", q: "Match each part of daily life to its deep-web example.", pairs: [["Communications", "Your personal email inbox and private messages"], ["Finance", "Online banking portals and transaction histories"], ["Health", "Medical records in secure patient portals"], ["Work and storage", "Private company intranets and cloud storage like Dropbox"]], hint: "Part 02, Your Daily Life in the Deep Web." },
          { t: "mc", q: "Which of these is a subscription database from the professional and academic section?", c: "JSTOR", w: ["BBC News", "A public blog about cooking", "A store's public home page"], hint: "Part 03, Academic and Scholarly Research." }
        ] },
      { h: "Dark web", links: [DARK],
        read: "<p>Open the Dark Web notes and read all of it, including how Tor works.</p>",
        items: [
          { t: "mc", q: "What is the dark web?", c: "A small, intentionally hidden part of the deep web", w: ["A separate internet from the one we use", "The same thing as the surface web, with a different name", "A part of Google that most people cannot see"], hint: "Part 00." },
          { t: "text", q: "What do the letters Tor stand for? Type the last word.", a: ["router"], hint: "The Onion Router.", ph: "One word" },
          { t: "num", q: "Tor routes your traffic through at least how many volunteer-run relays?", a: 3, hint: "Part 01." },
          { t: "text", q: "Which special domain do Tor sites use?", a: [".onion", "onion"], hint: "Specialized Domains card.", ph: "The domain ending" },
          { t: "write", q: "In your own words, explain why the notes say the technology behind the dark web is neutral. (2 to 3 sentences)", min: 25, kw: [["journalist", "activist", "whistleblower", "legitimate", "privacy"], ["criminal", "illegal", "illicit", "marketplace", "crime"], ["neutral", "same", "person", "user", "tool", "decides"]], need: 3, hint: "The same tool protects a journalist's source and a criminal marketplace." }
        ] }
    ]
  },
  a: {
    pts: 100, company: "Google", color: "#1A73E8",
    tagline: "You are on the Search team. Your job: decide what the Google crawler can see, and what it can never reach.",
    from: "Alex Chen, Search Quality", subject: "What can the crawler see? Seven pages, one mystery",
    email: "<p>Our crawler follows links from page to page, forever. Seven pages landed on my desk today, and I need to know where each one lives: the surface web, the deep web, or the dark web.</p><p>And one more thing. A parent emailed asking if \"the dark web\" is the same as \"the deep web.\" Let's make sure you can answer that. This is a classroom simulation, so the pages are made up.</p>",
    steps: [
      { h: "Sort the pages",
        read: "<p>For each page, decide how the crawler would treat it.</p>",
        items: [
          { t: "match", q: "Match each page to the part of the internet it lives in.", pairs: [["A public news article anyone can read", "Surface web"], ["Your account balance after you log in", "Deep web"], ["Flight prices built from a database when you search", "Deep web"], ["A .onion site reached with Tor", "Dark web"]], why: "Surface is what a crawler can index. Deep is not indexed, for ordinary reasons like a login or a database. Dark is hidden on purpose." },
          { t: "mc", q: "The login page of a bank is public, but the account inside is not. Which statement is right?", c: "The login page is surface web; the account itself is deep web", w: ["Both are the dark web, because banks hide things", "Both are surface web, because Google can reach them", "Neither exists until a crawler indexes the bank"], why: "The login page is public and crawlable. What is inside your account after you log in is not indexed." }
        ] },
      { h: "How the crawler works",
        read: "<p>Alex wants to be sure the new hires know how a crawler finds pages.</p>",
        items: [
          { t: "order", q: "Put the crawler's loop in order.", items: ["It starts with a list of known URLs", "It follows the links on each page", "It builds a search index of what it found", "It repeats forever, finding new pages through links"], why: "A crawler finds new pages only through links on pages it already knows. A page with no links to it has no path." },
          { t: "mc", q: "A website adds a robots.txt file asking crawlers to stay out. What does that do?", c: "It is a polite request that well-behaved crawlers follow", w: ["It locks the page so nobody can ever open it", "It deletes the page from every search engine", "It hides the page on the dark web"], why: "robots.txt is a request, not a lock. Use real access control for private pages." }
        ] },
      { h: "The person who gave it away",
        read: "<p>At the all-hands, someone asks how the Web even got started.</p>",
        items: [
          { t: "mc", q: "In 1993 Tim Berners-Lee and CERN released the Web's source code into the public domain. Why does that matter?", c: "Anyone could build a site without asking or paying a fee", w: ["It meant he earned a royalty on every website made", "It made the Web run faster than before", "It forced all websites to be on the surface web"], why: "He could have patented it. Giving it away is why the Web exploded from a lab tool into something billions use." },
          { t: "num", q: "How many volunteer relays does Tor route your traffic through, at least?", a: 3, tol: 0, why: "Tor passes your traffic through at least three volunteer-run relays. Each one knows only the one before and after it." }
        ] },
      { h: "Answer the parent",
        read: "<p>Write the reply to the parent.</p>",
        items: [
          { t: "write", q: "A parent asks: \"Is the deep web the same as the dark web? Is it all scary?\" Write a short reply that explains the difference and gives one ordinary example.", min: 45, kw: [["deep", "not indexed", "behind a login", "password"], ["dark", "tor", "hidden", "special software", "on purpose"], ["email", "bank", "ordinary", "most", "medical", "cloud", "not scary", "everyday"]], need: 3, why: "A strong reply says deep means not indexed, usually for ordinary reasons like email or banking, while dark means hidden on purpose and reached with special software." }
        ] }
    ]
  }
};
