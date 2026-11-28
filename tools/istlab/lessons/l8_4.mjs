// Lesson 8.4: File and Folder Management.  Notes: ist/unit-3/file-folder-management-notes.html
const N = { label: "Open the File and Folder Management notes", href: "../unit-3/file-folder-management-notes.html" };
export default {
  id: "8.4", title: "File and Folder Management", back: "../unit-3/index.html",
  w: {
    pts: 50,
    intro: "You will go through the File and Folder Management notes one part at a time. You need 100% to open the assignment, and you can check as many times as you like.",
    steps: [
      { h: "Everything starts at the root", links: [N],
        read: "<p>Open the notes and read <b>00: Everything Starts at the Root</b>. Click files in the folder tree to build their paths.</p>",
        items: [
          { t: "match", q: "Match each system to what its root looks like.", pairs: [["Windows", "A drive letter and a backslash, like C:\\"], ["macOS and Linux", "A single forward slash, /"]], hint: "The table in part 00." },
          { t: "text", q: "In the folder tree, which folder holds essay_draft.docx? Type just the folder name.", a: ["documents"], hint: "Click essay_draft.docx and read the path.", ph: "Folder name" },
          { t: "mc", q: "What is a file path?", c: "The full directions from the root to a file", w: ["The size of the file in bytes", "The extension at the end of the file", "The name that is given to the drive"], hint: "The second paragraph." }
        ] },
      { h: "The four things computers do with files", links: [N],
        read: "<p>Read <b>01: The Four Things Computers Do With Files</b> and the pantry and counter box.</p>",
        items: [
          { t: "match", q: "Match each action to what happens behind the scenes.", pairs: [["CREATE", "The OS reserves a spot, writes the data and adds an index entry"], ["USE (open)", "The OS finds the file in the index and loads it into RAM"], ["STORE (save)", "Changes in RAM are written back to the disk"], ["DELETE", "Most systems remove the index entry and mark the space available"]], hint: "The four-row table." },
          { t: "mc", q: "Why is an HDD slower than an SSD?", c: "A moving arm has to swing a head across a spinning disk to the file", w: ["It has no memory", "It has to use Wi-Fi to find the file on the drive", "It has too many files"], hint: "The HDD versus SSD box." }
        ] },
      { h: "The deletion mystery", links: [N],
        read: "<p>Read <b>02: The Deletion Mystery: Ghost Files</b> and click the deleted file.</p>",
        items: [
          { t: "mc", q: "What happens to a file's data when you delete it, according to the notes?", c: "The space is marked available, and the data stays", w: ["It is erased instantly and forever", "It is sent up to the cloud to be stored for the future", "It is moved from the drive into the RAM"], hint: "First paragraph." },
          { t: "mc", q: "What does forensic computing do about deleted files?", c: "Finds these ghost files with special tools", w: ["Makes deleted files permanent for good", "Deletes them much faster than the OS does", "Moves them all to the desktop screen"], hint: "The last paragraph." }
        ] },
      { h: "Names and extensions", links: [N],
        read: "<p>Read <b>03: The Anatomy of a File Name</b> and <b>04: The Extensions You'll Actually See</b>.</p>",
        items: [
          { t: "mc", q: "In <code>project_proposal_v2.docx</code>, what is <code>.docx</code>?", c: "The extension, which tells the OS the file type", w: ["The base name that you choose yourself", "The path from the root to the file", "The version number of the draft file"], hint: "The two cards under the example." },
          { t: "mc", q: "How should you write dates in file names so they sort correctly?", c: "YYYY-MM-DD", w: ["MM/DD/YYYY", "DD.MM.YY", "Month name first"], hint: "The Do list." },
          { t: "multi", q: "Which of these are symbols you should never use in a file name?", c: ["/", ":", "?"], w: ["_", "-"], hint: "The Don't list: the OS reserves them." },
          { t: "mc", q: "What does renaming a .docx file to .pdf do?", c: "It does not convert it; it only confuses the OS", w: ["It converts the whole file into a real PDF", "It makes the file a lot smaller in size", "It deletes the file from the drive for good when you rename it"], hint: "The Don't list." },
          { t: "write", q: "In your own words, explain why deleting a file does not make it truly gone. (2 to 3 sentences)", min: 25, kw: [["delete", "deleted"], ["index", "marks", "available", "space", "overwrite", "overwritten"], ["recover", "still", "forensic", "stays", "remains"]], need: 3, hint: "The OS only marks the space as available." }
        ] }
    ]
  },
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
