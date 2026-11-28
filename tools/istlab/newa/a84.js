  a: {
    pts: 100, company: "Dropbox", color: "#0061FF",
    tagline: "You are a Dropbox support rep. Customers have lost their files, and the files are somewhere. You find them.",
    from: "Sam Okafor, Customer Support Lead", subject: "Four panicked customers and one missing school project",
    email: "<p>This morning four customers messaged us in a panic. One thinks deleting a file erased it forever. One renamed a file and now it will not open. One has a desktop with four hundred icons on it. Fix all of it before lunch.</p><p>Everything starts with a file path, so read paths carefully. This is a classroom simulation, so the customers are made up.</p>",
    steps: [
      { h: "Read the path",
        read: "<p>The first customer cannot find a photo from a trip.</p>",
        items: [
          { t: "text", q: "The file is at D:\\Photos\\Trip\\beach_01.jpg. What is the root of that path? Type it exactly.", a: ["d:\\", "d:", "d drive", "the d drive"], re: "^d:", ph: "Two or three characters", why: "On Windows every drive has its own root, a letter and a backslash. This one is D:\\." },
          { t: "match", q: "Match each part of the path to what it is.", pairs: [["D:\\", "The root, the starting point"], ["Photos and Trip", "Folders on the way down"], ["beach_01.jpg", "The file itself"]], why: "A path is directions from the root, down through folders, to one file." }
        ] },
      { h: "The ghost file",
        read: "<p>A customer deleted a file and emptied the trash, then needs it back.</p>",
        items: [
          { t: "mc", q: "The customer says: \"I emptied the trash, so it is erased from the drive.\" What is the truth?", c: "Only the index entry goes; the data stays until overwritten", w: ["The drive overwrites it with zeros that same second", "The file moves to a hidden second drive nobody sees", "Nothing is removed until the computer restarts"], why: "Most systems just remove the entry and mark the space free. The data can stay, and be recoverable, until something new overwrites it." },
          { t: "order", q: "Put what happens to a file in order, from creating it to deleting it.", items: ["Create: the OS reserves space and adds an index entry", "Open: the OS looks it up and loads it into RAM", "Edit: only the RAM copy changes", "Save: the RAM copy is written back to storage", "Delete: the index entry is removed and the space marked free"], why: "Create, use, store, delete. Edits live in RAM until you save." }
        ] },
      { h: "Rename disaster",
        read: "<p>A customer renamed essay.docx to essay.pdf to make a PDF.</p>",
        items: [
          { t: "mc", q: "Now the file will not open. Why?", c: "Renaming only changes the label; it never converts the file", w: ["Every PDF is locked by a password nobody has", "The new name is too long for the computer", "The file moved to a different drive when renamed"], why: "The extension tells the OS which app to use, but changing the name does not change the contents. Use Save As or Export to convert." },
          { t: "match", q: "Match each file extension to its kind.", pairs: [[".docx", "Word document"], [".mp3", "Audio"], [".png", "Image"], [".py", "Code"]], why: "The OS reads the extension to decide which program opens a file." }
        ] },
      { h: "Fix the four hundred icons",
        read: "<p>The last customer has a desktop covered in icons and files named doc1 and final_FINAL_v3.</p>",
        items: [
          { t: "write", q: "Write the plan you would send. Give the customer a better file naming rule with one example name, and a folder idea.", min: 45, kw: [["name", "descriptive", "underscore", "hyphen", "date", "version", "v1", "v2"], ["folder", "folders", "organize", "group", "subject", "type"], ["extension", ".docx", ".pdf", "example", "unit", "project"]], need: 3, why: "A good plan uses a descriptive name with no spaces, maybe a date or version number, and folders by subject or type." }
        ] }
    ]
  }
};
