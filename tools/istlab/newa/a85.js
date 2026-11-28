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
