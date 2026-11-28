// Lesson 9.1: What Does an Operating System Do?  Notes: ist/unit-4/os-job-notes.html
const N = { label: "Open the OS Job notes", href: "../unit-4/os-job-notes.html" };
export default {
  id: "9.1", title: "What Does an Operating System Do?", back: "../unit-4/index.html",
  w: { pts: 50,
    intro: "You will go through the OS Job notes one part at a time. You need 100% to open the assignment, and you can check as many times as you like.",
    steps: [
      { h: "The middle manager", links: [N], read: "<p>Open the notes and read the top of the page and <b>00: The Middle Manager Nobody Sees</b>.</p>",
        items: [
          { t: "mc", q: "What is an operating system, according to the notes?", c: "Software that manages the hardware for every other program", w: ["A kind of hardware inside the CPU", "An app that opens files", "A website that runs programs for you from the internet"], hint: "The second paragraph of part 00." },
          { t: "mc", q: "How do apps use the hardware?", c: "They ask the OS; they never talk to hardware directly", w: ["They talk straight to the hardware without asking anyone", "They ask each other", "They use the BIOS only"], hint: "Same paragraph." },
          { t: "order", q: "Put the layers in order from top to bottom.", items: ["Apps", "Operating system", "Hardware"], hint: "The three bars in the diagram." }
        ] },
      { h: "The six jobs", links: [N], read: "<p>Read <b>01: The Six Jobs of Every OS</b>. Click through each of the six tabs.</p>",
        items: [
          { t: "match", q: "Match each job to what the OS does.", pairs: [["Processes", "Switches between running programs thousands of times a second"], ["Memory", "Gives each program its own slice of RAM and keeps them apart"], ["Files", "Keeps the index of every file and who may open it"], ["Devices", "Uses drivers as translators for each piece of hardware"], ["Interface", "Lets you talk to the computer with a GUI or a CLI"], ["Security", "Handles accounts, passwords and permission prompts"]], hint: "The six tabs." },
          { t: "text", q: "What word does the notes use for switching between processes so fast that they look simultaneous?", a: ["multitasking"], hint: "Process and CPU management tab.", ph: "One word" },
          { t: "text", q: "What name do the notes give to moving the least-used data from RAM to storage?", a: ["virtual memory"], hint: "Memory management tab.", ph: "Two words" },
          { t: "mc", q: "What is a driver?", c: "A small program that translates for one device", w: ["A person who installs updates", "A part of the CPU that sends signals to the screen", "A type of file"], hint: "Device management tab." }
        ] },
      { h: "Opening an app", links: [N], read: "<p>Read <b>02: What Happens When You Open an App</b> and step through the five parts.</p>",
        items: [
          { t: "order", q: "Put the steps of opening Spotify in order.", items: ["Click: the mouse driver reports the click", "Load: files are copied from storage into RAM", "Schedule: the process gets time slices on the CPU", "Permission: the OS checks what Spotify may use", "Draw: the window is drawn and sound is sent out"], hint: "The five numbered steps." },
          { t: "mc", q: "What happens if the OS denies Spotify permission to use the internet?", c: "The request simply fails", w: ["Spotify crashes the computer", "The OS asks Spotify again forever", "The CPU gives it permission anyway"], hint: "Step 4." }
        ] },
      { h: "Vocabulary", links: [N], read: "<p>Read <b>03: Vocab You Need</b> and the closing lines.</p>",
        items: [
          { t: "match", q: "Match each term to its meaning.", pairs: [["Kernel", "The core of the OS that talks directly to hardware"], ["Process", "A program that is currently running"], ["GUI", "A graphical interface you click"], ["CLI", "A command-line interface you type into"]], hint: "The vocabulary table." },
          { t: "write", q: "In your own words, explain what \"apps ask, the OS decides\" means. (2 to 3 sentences)", min: 25, kw: [["app", "apps", "program"], ["os", "operating system"], ["ask", "request", "decides", "manager", "permission", "hardware"]], need: 3, hint: "Use the middle-manager picture." }
        ] }
    ] },
  a: { pts: 100, company: "Samsung", color: "#1428A0",
    tagline: "You are a help-desk intern. You explain what the operating system is doing when a phone or computer misbehaves.",
    from: "Min-jun Park, Support Training", subject: "Five help-desk situations: which OS job?",
    email: "<p>Hi, for each situation, name the OS job involved. This is a classroom simulation, so the customers are made up.</p>",
    steps: [
      { h: "Name the job", read: "<p>Match each situation to the OS job.</p>",
        items: [
          { t: "match", q: "Match each situation to the OS job behind it.", pairs: [["Music, a download and a paper all run at once", "Processes (multitasking)"], ["A phone slows down with too many apps open", "Memory (virtual memory)"], ["A new printer works as soon as it is plugged in", "Devices (drivers)"], ["An app asks to use the camera and you can allow or deny", "Security and permissions"]], why: "Each situation is one of the six jobs." },
          { t: "mc", q: "A customer says \"my apps talk straight to the screen.\" What is the correction?", c: "Apps ask the OS, and the OS decides and controls the hardware", w: ["They are right: apps talk to hardware directly", "Apps talk to the BIOS", "Apps talk to each other first and then to the hardware"], why: "Apps never talk to hardware directly." }
        ] },
      { h: "Trace opening an app", read: "<p>A customer asks what happens in the half-second after tapping an icon.</p>",
        items: [
          { t: "order", q: "Put the steps in order.", items: ["The click is reported to the OS", "The app is copied from storage into RAM", "The app gets time on the CPU", "The OS checks permissions", "The window is drawn and sound plays"], why: "Click, load, schedule, permission, draw." }
        ] },
      { h: "Write the explanation", read: "<p>Write a short answer for the customer.</p>",
        items: [{ t: "write", q: "Explain in two or three sentences why a computer with too many tabs gets slow, using the OS's memory job.", min: 30, kw: [["ram", "memory"], ["full", "fills", "too many", "runs out"], ["storage", "virtual memory", "slower", "slow", "moves"]], need: 3, why: "When RAM fills the OS moves the least-used data to storage, which is slower." }] }
    ] }
};
