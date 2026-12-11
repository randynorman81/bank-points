// Lesson 101.1: Welcome to AP CSP (AP CSP Unit 1, lesson 1.1).  No Karel code.
export default {
 id: "101.1",
 title: "Welcome to AP CSP",
 back: "../../apcsp/unit-1/index.html",
 w: {
  pts: 50,
  intro: "You will go through the Welcome to AP CSP ideas: what the course covers, how the AP score is built, what an algorithm is, and why the order of steps matters. You need 100% to open the assignment, and you can check as many times as you like.",
  steps: [
   {
    h: "What the course is about",
    links: [],
    read: "<p>Use your Lesson 1.1 study guide and the Welcome to AP CSP video. Read the part called <b>What this course is</b>.</p>",
    items: [
     { t: "mc", q: "How many Big Ideas organize AP Computer Science Principles?", c: "Five", w: ["Two", "Three", "Eight"], hint: "The course is organized into five Big Ideas." },
     { t: "match", q: "Match each Big Idea to what it is about.", pairs: [
       ["Creative Development", "How programs are designed, built, and tested"],
       ["Data", "How information is stored, found, and processed"],
       ["Algorithms and Programming", "How to write code that solves problems"],
       ["Computer Systems and Networks", "How computers and the Internet work"],
       ["Impact of Computing", "How computing affects people and society"]], hint: "Each Big Idea name tells you its topic." },
     { t: "mc", q: "Which of these is NOT one of the five Big Ideas?", c: "Typing Speed", w: ["Data", "Impact of Computing", "Computer Systems and Networks"], hint: "Typing speed is a skill, not a Big Idea." }
    ]
   },
   {
    h: "How you are scored",
    links: [],
    read: "<p>Read <b>How you are scored</b> in the Lesson 1.1 study guide.</p>",
    items: [
     { t: "mc", q: "About what part of the AP score comes from the multiple-choice exam?", c: "About 70 percent", w: ["About 10 percent", "About 30 percent", "About 100 percent"], hint: "The exam and the Create Task add up to 100 percent." },
     { t: "mc", q: "About what part of the AP score comes from the Create Performance Task?", c: "About 30 percent", w: ["About 5 percent", "About 50 percent", "About 70 percent"], hint: "It is the smaller of the two parts." },
     { t: "mc", q: "What is the Create Performance Task?", c: "A program you design and write yourself", w: ["A video you watch about computers", "A list of vocabulary words", "A quiz on the Internet only"], hint: "The guide calls it a program you design and write yourself." },
     { t: "num", q: "How many questions are on the multiple-choice exam?", a: 70, ph: "A number", hint: "Check How you are scored." }
    ]
   },
   {
    h: "An algorithm is a recipe",
    links: [],
    read: "<p>Read <b>An algorithm is a recipe</b> in the study guide.</p>",
    items: [
     { t: "mc", q: "What is an algorithm?", c: "A step-by-step set of instructions that solves a problem", w: ["A kind of computer", "A programming error", "A picture of a program"], hint: "A recipe is an example." },
     { t: "multi", q: "Which of these are algorithms, according to the guide's examples?", c: ["A recipe", "Directions to your school"], w: ["A random list of words", "A broken computer"], hint: "Look for a set of steps that solves a problem." },
     { t: "text", q: "What word means doing steps in order, where the order changes the result? Type just that word.", a: ["sequencing", "sequence"], ph: "One word", hint: "It is one of the key words for Lesson 1.1." }
    ]
   },
   {
    h: "Sequencing and Karel",
    links: [{ label: "Open the Intro to Karel notes", href: "../karel/intro-to-programming-with-karel.html" }],
    read: "<p>Read <b>An algorithm is a recipe</b> again, then <b>Your first programming language: Karel</b>.</p>",
    items: [
     { t: "order", q: "Put the steps of the sandwich algorithm in the right order.", items: ["Put down one slice of bread", "Put the filling on the bread", "Put the top slice of bread on the filling"], hint: "Bread, filling, bread." },
     { t: "mc", q: "Why would putting the jam on after closing the sandwich not work?", c: "A computer follows steps exactly in the order given, and the order matters", w: ["Computers skip steps they think are unneeded", "Jam is not an algorithm", "The order of steps never changes the result"], hint: "That is sequencing." },
     { t: "mc", q: "What is Karel?", c: "A dog that lives in a grid world and obeys a few simple commands", w: ["A website for taking the AP exam", "A kind of Internet cable", "The name of the Create Task"], hint: "Read the Karel part of the guide." },
     { t: "write", q: "In your own words, explain why a computer needs every step spelled out in the right order. (2 to 3 sentences)", min: 25, kw: [["exact", "exactly", "literal"], ["order", "sequence", "sequencing"], ["step", "steps", "instruction", "instructions"], ["common sense", "does not know", "doesn't know", "guess"]], need: 2, hint: "Computers follow instructions exactly and have no common sense." }
    ]
   }
  ]
 },
 a: {
  pts: 100,
  company: "Spotify",
  color: "#1DB954",
  tagline: "A playlist is an algorithm. Put the steps in order and explain the course that teaches it.",
  from: "Maya Chen, Playlist Engineering",
  subject: "Welcome aboard: how our playlist algorithm thinks",
  email: "<p>Welcome to the team! Every playlist we build starts as an algorithm: a step-by-step set of instructions that solves a problem. Computers follow those steps exactly, in the order given, so the order matters.</p><p>Before your first day, answer a few questions about what you are learning in AP CSP and how an algorithm works. This is a classroom simulation, so the company scenario is made up.</p>",
  steps: [
   {
    h: "Step 1: The course",
    read: "<p>Show what you know about AP Computer Science Principles.</p>",
    items: [
     { t: "mc", q: "A new teammate asks how many Big Ideas AP CSP is organized around and what the Create Performance Task is worth. Which answer is right?", c: "Five Big Ideas, and the Create Task is about 30 percent of the score", w: ["Three Big Ideas, and the Create Task is about 30 percent of the score", "Five Big Ideas, and the Create Task is about 70 percent of the score", "Five Big Ideas, and the Create Task is not part of the score"], why: "The course has five Big Ideas. The exam is about 70 percent of the score and the Create Performance Task is about 30 percent." },
     { t: "match", q: "Match each Big Idea to the kind of work it describes.", pairs: [
       ["Data", "Storing, finding, and processing information"],
       ["Algorithms and Programming", "Writing code that solves problems"],
       ["Computer Systems and Networks", "How computers and the Internet work"],
       ["Impact of Computing", "How computing affects people and society"]], why: "Each Big Idea is named for its topic." }
    ]
   },
   {
    h: "Step 2: The algorithm",
    read: "<p>Our playlist builder follows exact steps.</p>",
    items: [
     { t: "order", q: "Put these playlist steps in the order that works.", items: ["Choose the songs for the playlist", "Put the songs in a list", "Play the first song in the list", "Play the next song when the first one ends"], why: "A step cannot happen before the step it depends on. That is sequencing." },
     { t: "write", q: "Explain what an algorithm is and why the order of its steps matters. Use the playlist as an example. (2 to 3 sentences)", min: 30, kw: [["step-by-step", "step by step", "steps", "instructions"], ["order", "sequence", "sequencing"], ["problem", "task", "solve"], ["playlist", "song", "songs"]], need: 3, why: "A strong answer says an algorithm is a step-by-step set of instructions that solves a problem, and that a computer follows the steps exactly in order, so changing the order changes the result." }
    ]
   }
  ]
 }
};
