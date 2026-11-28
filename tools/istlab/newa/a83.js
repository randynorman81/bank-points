  a: {
    pts: 100, company: "Microsoft", color: "#00A4EF",
    tagline: "You work the Microsoft support desk, and today every ticket has the same question hiding inside it: is that hardware or software?",
    from: "Jordan Ellis, Support Desk Lead", subject: "Escalations: nobody agrees what is hardware and what is software",
    email: "<p>The ticket queue is on fire, and half the arguments come down to one question. Customers swear that their operating system is hardware, or that a website is a gadget. I need you to settle them.</p><p>Use the four-question test: touch it, power it off, fix it, copy it. This is a classroom simulation, so the customers are made up.</p>",
    steps: [
      { h: "Settle the arguments",
        read: "<p>Tickets with confident customers and wrong answers.</p>",
        items: [
          { t: "match", q: "Match each item to its true category.", pairs: [["A USB flash drive", "Hardware"], ["The files stored on that flash drive", "Software"], ["The BIOS on the motherboard chip", "Software"], ["A graphics card", "Hardware"]], why: "The drive is a physical object. The files and the BIOS are instructions or data, and the BIOS only lives on a chip." },
          { t: "mc", q: "A customer insists: \"Windows came with my laptop, so it must be hardware.\" What is your answer?", c: "It is software, because you can copy it like any file", w: ["It is hardware, because it was installed at the factory", "It is both, because it came in the box", "It is neither one, since it is only an update"], why: "An operating system feels built in, but it is code. Run the copy test: you can copy it, so it is software." },
          { t: "mc", q: "A customer says: \"YouTube is hardware because I use it on my phone.\" What is the best correction?", c: "What you use is code; the servers behind it are hardware", w: ["YouTube is a physical thing stored inside the phone", "YouTube is hardware because it plays real sound", "YouTube is the same thing as the screen on the phone"], why: "The website runs on servers, which are hardware somewhere, but the site you interact with is software." }
        ] },
      { h: "Run the four questions",
        read: "<p>The four-question test works best in order.</p>",
        items: [
          { t: "order", q: "Put the four-question test in the order the notes uses.", items: ["Touch: can I physically pick it up or unplug it?", "Power-off: can I still point to it if the computer is unplugged?", "Fix-it: would I use a screwdriver or a download?", "Copy: can I duplicate it just by clicking copy?"], why: "Run them in order and stop at the first clear answer." },
          { t: "mc", q: "A cracked laptop screen needs a screwdriver and a replacement part. Which test answers that?", c: "The fix-it test: a screwdriver means hardware", w: ["The copy test, because a screen can be copied", "The power-off test, because screens turn off", "The touch test, which says screens are software"], why: "A screwdriver or a replacement part points to hardware. A download or update points to software." }
        ] },
      { h: "The Monday meeting",
        read: "<p>Jordan wants a one-minute explanation for the team.</p>",
        items: [
          { t: "write", q: "Explain why neither hardware nor software works alone. Use the guitar and sheet music idea, or one example of your own.", min: 45, kw: [["hardware", "guitar", "instrument", "physical"], ["software", "sheet music", "instructions", "code"], ["both", "together", "neither", "alone", "need"]], need: 3, why: "A strong answer says hardware without software does nothing, software without hardware has nowhere to run, and a computer needs both together." }
        ] }
    ]
  }
};
