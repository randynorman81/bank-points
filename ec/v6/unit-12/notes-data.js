/* Notes for the v6 course, Unit 12: Around the World and in the USA. Rendered by ../../notes-engine.js */
(function () {
  var D = (window.NOTES_DATA = window.NOTES_DATA || {});

  var CHAIN_SVG = '<svg viewBox="0 0 520 130" role="img" aria-label="Chip supply chain: design, fabrication, assembly and testing, then shipping to a product maker"><g font-size="12" text-anchor="middle"><rect x="10" y="40" width="110" height="50" rx="8" fill="#151A24" stroke="#5FD8DF" stroke-width="2"/><text x="65" y="62" fill="#EAEFF6">Design</text><text x="65" y="80" fill="#B7C3D4" font-size="10">chip plans</text><rect x="140" y="40" width="110" height="50" rx="8" fill="#151A24" stroke="#FDD877" stroke-width="2"/><text x="195" y="62" fill="#EAEFF6">Fabrication</text><text x="195" y="80" fill="#B7C3D4" font-size="10">silicon wafers</text><rect x="270" y="40" width="110" height="50" rx="8" fill="#151A24" stroke="#FCA5A5" stroke-width="2"/><text x="325" y="62" fill="#EAEFF6">Assembly</text><text x="325" y="80" fill="#B7C3D4" font-size="10">packaging, testing</text><rect x="400" y="40" width="110" height="50" rx="8" fill="#151A24" stroke="#34D399" stroke-width="2"/><text x="455" y="62" fill="#EAEFF6">Product</text><text x="455" y="80" fill="#B7C3D4" font-size="10">your device</text></g><path d="M120 65 H140 M250 65 H270 M380 65 H400" stroke="#8B9AAE" stroke-width="2.5"/><text x="260" y="118" font-size="12" fill="#B7C3D4" text-anchor="middle">each step is often done in a different country</text></svg>';

  D["12.1"] = {
    id: "12.1", lessonFile: "12-1.html", codehs: "Unit 12: Around the World and in the USA",
    title: "Where Chips Come From", tags: ["Lesson 12.1"],
    deck: "The chip in your device was designed in one place, made in another, and packaged in a third. Shortages and tariffs in one step can stop a product everywhere.",
    sections: [
      { h: "A global chain", b: [
        ["p", "A chip starts as a design, is made on silicon wafers in a fabrication plant, and is then assembled, packaged, and tested. Each stage may be in a different country, and the most advanced fabrication plants are few."],
        ["svg", CHAIN_SVG, "The chip supply chain. Each stage can be in a different place."],
        ["predict", { q: "A plant that makes one type of chip shuts down. Why could a car factory a thousand miles away have to stop?", code: "", lang: "py", opts: ["Because cars cannot run without chips", "Because the same chip is in many products made far from the plant"], ans: 1, why: "Many products share the same part. A shortage of one common chip can stop production in several places." }]
      ]},
      { h: "Waste and reuse", b: [
        ["p", "Electronic waste (e-waste) contains metals that can be recovered, and some that are hazardous. Many countries limit how much hazardous material a product may contain. The European Union's RoHS rules are one example."],
        ["match", [["Fabrication", "making chips on silicon wafers"], ["Supply chain", "all the steps that move a part from design to product"], ["E-waste", "discarded electronics, which can hold recoverable metals and hazardous materials"], ["RoHS", "EU rules that limit hazardous substances in electronics"]]],
        ["hint", "Find one electronic device you own. Where was its chip likely designed and made? Use the label or the company's site to check."]
      ]}
    ]
  };

  D["12.2"] = {
    id: "12.2", lessonFile: "12-2.html", codehs: "Unit 12: Around the World and in the USA",
    title: "Rules and Standards Across Borders", tags: ["Lesson 12.2"],
    deck: "A device sold in one country must meet that country's rules. Radio, electrical safety, and privacy each have their own regulators, and the rules differ.",
    sections: [
      { h: "Different rules", b: [
        ["p", "In the United States, the Federal Communications Commission (FCC) certifies that devices that use radio do not interfere with other radio users. A device with Wi-Fi or Bluetooth needs this approval before sale."],
        ["p", "In the European Union, products carry a CE marking to show they meet EU safety, health, and environmental rules. Privacy is regulated separately by the General Data Protection Regulation (GDPR), which applies to personal data of people in the EU."],
        ["table", ["Region", "Example rule", "What it covers"], [["United States", "FCC radio certification", "radio interference"], ["European Union", "CE marking", "safety and environment"], ["European Union", "GDPR", "personal data"], ["European Union", "RoHS", "hazardous substances"]]]
      ]},
      { h: "Designing for many markets", b: [
        ["p", "A company that sells worldwide designs for the strictest rule it must meet. Privacy rules are a common example: a smart device that keeps data for a short time in one country may need to offer the same protection everywhere."],
        ["predict", { q: "A company sells a Wi-Fi speaker in both the US and the EU. Which approvals does it need?", code: "", lang: "py", opts: ["Only FCC approval", "FCC approval and CE marking, plus GDPR compliance for personal data"], ans: 1, why: "Each market has its own rules. Radio, safety, and personal data each have a regulator." }],
        ["hint", "If you were designing a smart doorbell for both countries, which rule would change your data storage design the most?"]
      ]}
    ]
  };

  /* End-of-lesson text and quiz, built from each lesson's predict blocks. */
  Object.keys(D).forEach(function (k) {
    var L = D[k];
    if (!L.end) L.end = ["Lesson complete", "Submit your answers in Google Classroom."];
    if (!L.quiz) {
      L.quiz = [];
      L.sections.forEach(function (s) {
        s.b.forEach(function (b) {
          if (b[0] === "predict") {
            var p = b[1], q = p.q;
            if (p.code) q += "<br><code>" + p.code.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\n/g, "<br>") + "</code>";
            L.quiz.push([q, p.opts, p.ans, p.why]);
          }
        });
      });
    }
  });
})();
