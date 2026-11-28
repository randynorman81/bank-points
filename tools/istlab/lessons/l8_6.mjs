// Lesson 8.6: Future of Computing.  Notes: ist/unit-3/future-of-computing-notes.html (no walkthrough: this lesson is the unit review and the AI mentor chat)
export default {
  id: "8.6", title: "Future of Computing", back: "../unit-3/index.html",
  a: {
    pts: 100, company: "LinkedIn", color: "#0A66C2",
    tagline: "It is Career Day, and you get ten minutes with an AI mentor. Your questions decide everything you get out of it.",
    from: "Nia Brooks, Early Careers Coach", subject: "Ten minutes with an AI mentor: how not to waste them",
    email: "<p>Welcome to Career Day. Everyone gets a short chat with an AI mentor about computing careers. Two warnings from past years. Some students asked vague questions and got vague answers. Others copied the answers without checking them, and some of what they copied was out of date.</p><p>Your own questions and your own thinking are what count. This is a classroom simulation, so the chat and the people are made up.</p>",
    steps: [
      { h: "Ask better questions",
        read: "<p>A strong question says what you already know and asks for one thing at a time.</p>",
        items: [
          { t: "match", q: "Match each weak question to a stronger version of it.", pairs: [["\"What should I do with my life?\"", "\"I like building and puzzles. Which computing jobs fit, and what do they do all day?\""], ["\"Will AI take my job?\"", "\"In the job I want, which tasks could AI do, and which still need a person?\""], ["\"Tell me about computers.\"", "\"I know the eight parts. Which one matters most for a video editor, and why?\""]], why: "Stronger questions say what you know, ask about one thing, and invite a follow-up." },
          { t: "mc", q: "Which opening question gives the mentor the most to work with?", c: "I like fixing things and know how RAM and storage differ. Which jobs use that?", w: ["Tell me everything about every job that uses computers", "What is the best career for a person who likes tech?", "Is a computer job a good job for someone like me?"], why: "It says what you know and what you like, and asks for one specific thing." }
        ] },
      { h: "Check what you are told",
        read: "<p>An AI can be wrong or out of date, especially about the future.</p>",
        items: [
          { t: "mc", q: "The mentor says: \"By 2040 no one will write code by hand.\" What is the smartest response?", c: "Treat it as a prediction and ask what evidence supports it", w: ["Accept it, since an AI knows everything about computing", "Ignore it, because predictions can never be useful", "Repeat it to your class as a fact you looked up"], why: "Predictions about computing change fast. Treat answers as clues to check, not facts." },
          { t: "match", q: "Sort each statement as something you can check or a prediction.", pairs: [["\"The CPU runs instructions one at a time, very fast.\"", "A fact you can check in the notes"], ["\"Computers will have no ports at all by 2035.\"", "A prediction"], ["\"RAM is wiped when the power goes off.\"", "A fact you can check in the notes"], ["\"Nobody will use files in ten years.\"", "A prediction"]], why: "Facts can be checked against what you learned. Predictions need evidence, and the future often surprises people." }
        ] },
      { h: "Unit 8 flashback",
        read: "<p>Skills that last are the ones this unit built: how parts, software, files and networks fit together.</p>",
        items: [
          { t: "match", q: "Match each lesson to its big idea.", pairs: [["8.1 Internal components", "Eight parts, eight jobs; symptoms point to a part"], ["8.2 Peripheral devices", "Cables, Bluetooth, NFC and Wi-Fi each have a job"], ["8.3 Software vs. hardware", "Neither one works alone"], ["8.4 File and folder management", "Delete does not erase; paths are addresses"], ["8.5 The birth of the internet", "The Web was given away free; surface, deep and dark"]], why: "These five ideas explain almost everything about how a computer works day to day." }
        ] },
      { h: "Your Career Day questions",
        read: "<p>Now write the questions you would actually ask.</p>",
        items: [
          { t: "write", q: "Write three questions you would ask an AI mentor about a computing career. At least one must use something you learned in this unit, such as a computer part, software, files, or the internet.", min: 60, kw: [["?"], ["computer", "cpu", "gpu", "ram", "storage", "port", "bluetooth", "software", "hardware", "file", "internet", "web", "network"], ["job", "career", "skill", "work", "learn", "day"]], need: 3, why: "Strong questions say what you know, ask about one thing at a time, and invite a follow-up." }
        ] }
    ]
  }
};
