// Lesson 9.4: Software Licenses and Piracy.  Notes: ist/unit-4/licenses-notes.html
const N = { label: "Open the Licenses notes", href: "../unit-4/licenses-notes.html" };
export default {
  id: "9.4", title: "Software Licenses and Piracy", back: "../unit-4/index.html",
  w: { pts: 50,
    intro: "You will go through the Licenses notes one part at a time. You need 100% to open the assignment, and you can check as many times as you like.",
    steps: [
      { h: "A permission slip", links: [N], read: "<p>Open the notes and read <b>00: You Bought a Permission Slip</b>.</p>",
        items: [
          { t: "mc", q: "What is a software license?", c: "A rulebook for who can use the software", w: ["A copy of the source code of the software you bought", "A kind of antivirus", "A receipt"], hint: "The first paragraph." },
          { t: "mc", q: "What do you own when you buy software, compared with a book?", c: "A license to use it", w: ["The software itself, to resell", "The source code", "Nothing, and you cannot use it"], hint: "The book-versus-software box." }
        ] },
      { h: "The license spectrum", links: [N], read: "<p>Read <b>01: The License Spectrum</b> and click each type.</p>",
        items: [
          { t: "match", q: "Match each license type to its rule.", pairs: [["Proprietary", "You pay, the code is secret and you cannot copy or modify it"], ["Shareware or freemium", "Free to try, then pay to keep it or unlock more"], ["Freeware", "Costs nothing but the code is owned and closed"], ["Open source", "The code is public and you can read, change and share it under conditions"], ["Public domain", "No owner and no rules"]], hint: "The five tabs." },
          { t: "multi", q: "Which are named as open source examples?", c: ["Linux", "Firefox", "Python"], w: ["Microsoft Office", "Adobe Photoshop"], hint: "The Open source tab." },
          { t: "mc", q: "What does \"free as in freedom, not always free as in price\" mean?", c: "Open source gives freedom to read and change the code", w: ["Open source always costs money", "Open source has no rules at all", "Open source means that there is no code to read at all"], hint: "The line under the Open source tab." },
          { t: "text", q: "Name one of the two famous open-source licenses in the notes.", a: ["mit", "gpl"], hint: "The Open source tab.", ph: "Three letters" }
        ] },
      { h: "Piracy", links: [N], read: "<p>Read <b>02: Piracy Has Consequences</b>.</p>",
        items: [
          { t: "match", q: "Match each risk to what it means.", pairs: [["Legal", "Civil damages and, at scale, criminal charges"], ["Malware", "Cracked installers hide trojans and ransomware"], ["No updates", "Pirated copies cannot safely get patches"], ["Real people", "Indie developers live on those sales"]], hint: "The four risk cards." },
          { t: "multi", q: "Which of these are NOT piracy, according to the notes?", c: ["Free trials", "Student licenses", "Open-source downloads"], w: ["A cracked copy", "Installing one license on five computers"], hint: "The Not piracy box." }
        ] },
      { h: "Legal or not?", links: [N], read: "<p>Read <b>03: Legal or Not?</b> and tap each situation.</p>",
        items: [
          { t: "match", q: "Match each situation to the verdict.", pairs: [["Installing one license on five friends' computers", "Not OK"], ["Downloading Linux and sharing copies with a class", "OK"], ["Using a 30-day trial then uninstalling", "OK"], ["Submitting a classmate's code as your own", "Not OK"]], hint: "The six cards; four are shown here." },
          { t: "mc", q: "Copying open-source code and keeping the credit line: what is the verdict?", c: "It depends on the license", w: ["Always OK", "Always not OK", "OK only for school"], hint: "The fourth card." },
          { t: "write", q: "In your own words, explain how piracy and plagiarism are alike and different. (2 to 3 sentences)", min: 25, kw: [["piracy", "copy", "license", "without permission"], ["plagiarism", "own", "claim", "pass off"], ["both", "inappropriate", "consequences", "alike", "different", "cousin"]], need: 3, hint: "Both are inappropriate use, but one is unlicensed use and the other is claiming someone else's work." }
        ] }
    ] },
  a: { pts: 100, company: "Adobe", color: "#FA0F00",
    tagline: "You are a licensing intern. Customers and students ask what they are allowed to do with software.",
    from: "Elena Vasquez, Licensing", subject: "Five questions about what is allowed",
    email: "<p>Hi, answer these licensing questions from what you know. This is a classroom simulation, so the customers are made up.</p>",
    steps: [
      { h: "Which license?", read: "<p>Sort the examples.</p>",
        items: [
          { t: "match", q: "Match each software to its license type.", pairs: [["Microsoft Office", "Proprietary"], ["A 30-day trial", "Shareware"], ["Adobe Acrobat Reader", "Freeware"], ["Linux", "Open source"]], why: "Open source means the code is public; freeware is free but closed." }
        ] },
      { h: "Is it allowed?", read: "<p>Decide each case.</p>",
        items: [
          { t: "match", q: "Match each case to the verdict.", pairs: [["A student uses a cracked copy of Photoshop \"just for school\"", "Not OK: still piracy"], ["A class downloads Linux and shares it", "OK: open source allows sharing"], ["A person installs a one-device license on five computers", "Not OK: license violation"]], why: "Free alternatives exist (GIMP, Photopea, student plans)." },
          { t: "mc", q: "A customer says cracked software is \"free so it is harmless.\" What is the best answer?", c: "It risks legal trouble and malware", w: ["It is completely safe", "It is only a problem for companies", "It is legal for students"], why: "Cracked installers are a favorite hiding place for malware." }
        ] },
      { h: "Write the advice", read: "<p>A student cannot afford a paid photo editor.</p>",
        items: [{ t: "write", q: "Write two or three sentences of advice for the student about legal options.", min: 30, kw: [["free", "open source", "gimp", "photopea", "trial", "student plan", "student license"], ["legal", "allowed", "license", "permission"], ["pirat", "crack", "malware", "risk"]], need: 3, why: "Free open-source or student plans are allowed; cracked copies are piracy and risk malware." }] }
    ] }
};
