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
          { t: "mc", q: "What did giving it away make possible?", c: "Anyone could build a site for free", w: ["Only CERN would be allowed to build sites", "Every site would need to pay a license fee", "Only scientists would be allowed to use the Web"], hint: "The second paragraph of part 03." }
        ] },
      { h: "The three parts", links: [THREE],
        read: "<p>Open the 3 Parts of the Internet notes and read parts 00 to 02.</p>",
        items: [
          { t: "match", q: "Match each part to the idea used to remember it.", pairs: [["Surface web", "Public"], ["Deep web", "Private"], ["Dark web", "Secret"]], hint: "Part 01, Public, Private, Secret." },
          { t: "num", q: "In the 2003 study, the deep web was roughly how many times bigger than the surface web?", a: 550, hint: "The Gap card." },
          { t: "mc", q: "The notes warn about the 2003 numbers. What is the point to remember?", c: "The Web is far bigger now, but the searchable part is small", w: ["The numbers are still exactly right today", "The deep web has completely disappeared now", "The surface web is now the much bigger part of the whole web"], hint: "The Source line." }
        ] },
      { h: "Surface web", links: [SURF],
        read: "<p>Open the Surface Web notes and read all of it.</p>",
        items: [
          { t: "mc", q: "What do search engines use to discover and index pages?", c: "Crawlers or spiders", w: ["Bookmarks saved by every person online", "Passwords chosen by each website owner", "Tor relays run by volunteers around the world"], hint: "Part 01." },
          { t: "mc", q: "What is robots.txt?", c: "A file a website uses to ask crawlers to stay away; a request, not a lock", w: ["A strong lock that stops every crawler from getting in", "A list of all robots", "A search engine"], hint: "The Key term box." },
          { t: "mc", q: "Your bank's login page is on which part of the web?", c: "The surface web, but not the content inside", w: ["The dark web, which needs the Tor browser", "The deep web, along with the account itself", "Nowhere on the web, since banks are private"], hint: "The Nuance point." }
        ] },
      { h: "Deep web", links: [DEEP],
        read: "<p>Open the Deep Web notes and read all of it.</p>",
        items: [
          { t: "match", q: "Match each reason content is not indexed to its example.", pairs: [["Access control", "Behind a password, like your email"], ["Dynamic content", "Built from a database when you search, like flight results"], ["Unlinked content", "No indexed page links to it"], ["Technical barriers", "A robots.txt file asks crawlers to stay out"]], hint: "Part 01." },
          { t: "mc", q: "Is the deep web mostly scary or secret, according to the notes?", c: "No, it is about access, not secrecy", w: ["Yes, most of it is used for crime", "Yes, because it can only be reached with Tor", "Yes, because it is really the same as the dark web"], hint: "The first paragraph." }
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
    pts: 100, company: "Google", color: "#4285F4",
    tagline: "You are a search-quality intern. Your team decides which pages a search engine can find, and explains the web to new users.",
    from: "Riley Ahn, Search Quality", subject: "Five pages: which part of the web are they?",
    email: "<p>Hi, for training new staff we sort pages into the surface web, the deep web and the dark web. Sort these and explain one decision. This is a classroom simulation, so the pages are made up.</p>",
    steps: [
      { h: "Sort the pages", read: "<p>Ask: can a standard search engine crawl and index it, and is it hidden on purpose?</p>",
        items: [
          { t: "match", q: "Match each page to its part of the web.", pairs: [["A public news article", "Surface web"], ["Your account balance after you log in to a bank", "Deep web"], ["A marketplace reachable only with the Tor browser", "Dark web"]], why: "Surface is indexable; deep is not indexed; dark is hidden on purpose and needs special software." },
          { t: "match", q: "Match each reason a page is not indexed to its example.", pairs: [["Behind a password", "A private email inbox"], ["Built when you search", "Flight search results"], ["No page links to it", "An unlinked draft page"]], why: "These are the ordinary reasons content lands in the deep web." }
        ] },
      { h: "Questions from new staff", read: "<p>Answer two common questions.</p>",
        items: [
          { t: "mc", q: "A new hire says \"the deep web is the scary part.\" What is the best correction?", c: "Most of the deep web is ordinary, like email and bank accounts", w: ["They are right: the deep web is the dark web", "It is only ever used by criminals and by nobody else", "It does not exist"], why: "The deep web is about access, not secrecy." },
          { t: "mc", q: "Someone asks why the Web grew so fast. What should you say?", c: "Tim Berners-Lee and CERN gave it away free in 1993", w: ["It was patented and then sold to schools", "Only very large companies were allowed to build sites", "It was invented in the year 2010 by a company"], why: "HTML, HTTP and URLs were released free for everyone." }
        ] },
      { h: "Write the explanation", read: "<p>Write a short explanation for new staff.</p>",
        items: [{ t: "write", q: "Explain the difference between the surface web, deep web and dark web in three sentences.", min: 35, kw: [["surface"], ["deep"], ["dark"], ["search engine", "indexed", "index", "crawler", "tor", "hidden", "password"]], need: 4, why: "A strong answer names all three and uses indexing, passwords or Tor to separate them." }] }
    ]
  }
};
