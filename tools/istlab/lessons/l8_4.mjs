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
    tagline: "You are a support intern. Customers ask where their files went and how to name and organize them.",
    from: "Jules Moreau, Customer Support", subject: "Five file questions from customers",
    email: "<p>Hi, customers write in about paths, lost edits and deleted files. Answer using what you know about how computers handle files. This is a classroom simulation, so the customers are made up.</p>",
    steps: [
      { h: "Read the path", read: "<p>A customer pastes <code>C:\\Users\\Alex\\Documents\\report.docx</code>.</p>",
        items: [
          { t: "match", q: "Match each piece of the path to its role.", pairs: [["C:\\", "The root of the drive"], ["Users, Alex, Documents", "Folders, step by step"], ["report", "The base name"], [".docx", "The extension"]], why: "The path is directions from the root through folders to one file." },
          { t: "mc", q: "A customer on a Mac writes a path starting with <code>/Users/sam/</code>. What is that first <code>/</code>?", c: "The root, the single starting point", w: ["A drive letter used by Windows only", "A file extension for a special kind of file", "A folder that has been named slash"], why: "macOS and Linux have one root written as a forward slash." }
        ] },
      { h: "Lost edits and deleted files", read: "<p>Two customers have problems.</p>",
        items: [
          { t: "mc", q: "A customer edited a document, lost power, and the edits are gone. They never pressed Save. Why?", c: "Edits live only in RAM until you save to storage", w: ["Edits are saved to the SSD automatically as you type them", "The file extension was wrong", "The root was missing"], why: "Open copies the file into RAM; only Save writes it back." },
          { t: "mc", q: "A customer deleted a file and emptied the Trash, then asks if it is really gone. What is the honest answer?", c: "Probably recoverable until something overwrites it", w: ["Yes, it is erased instantly and forever and ever", "Yes, it is gone for good, but that is true only on Windows", "No, because deleting never does anything at all"], why: "Delete usually removes the index entry and marks the space available." }
        ] },
      { h: "Name the file", read: "<p>A customer has files named <code>doc1.docx</code>, <code>final_FINAL_v3.docx</code> and <code>my essay?.docx</code>.</p>",
        items: [
          { t: "multi", q: "Which changes would improve the names? Pick all that apply.", c: ["Remove the question mark, which the OS reserves", "Use a descriptive name like history_essay_v2.docx", "Use dates like 2026-11-28 so files sort correctly"], w: ["Change .docx to .pdf by renaming", "Put every file on the desktop"], why: "Good names are descriptive, short, consistent, without reserved symbols." },
          { t: "write", q: "Write two or three sentences of advice on naming and organizing files.", min: 30, kw: [["descriptive", "name", "clear"], ["folder", "folders", "organize"], ["date", "version", "_v", "underscore", "hyphen", "extension", "symbols", "spaces"]], need: 3, why: "A strong answer covers descriptive names, folders and a consistent style." }
        ] }
    ]
  }
};
