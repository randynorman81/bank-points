/* The checklist-style assignments, 3.3 (Parts 1, 2, 3) through 3.10.
   Every lesson has the same shape: pick one of 10 themes, build the skeleton, the basics, the NEW things for this lesson (each used at least 3 times),
   a few things from EARLIER lessons (use at least N of the pool), the design limits, an optional bonus, then submit.

   This file is only DATA. step-checks-b.js turns it into the checks (the auto score) and answers-u3.js turns it into the Assignment tab text,
   so the two always agree. A "spec" says how to test one thing on the page:
     ["count", key, min]        the concept test `key` (html-check.js TESTS) finds at least `min`
     ["sum", [keys], min]       the tests added together find at least `min`
     ["distinct", [keys], min]  at least `min` of the keys are used at all
     ["any", [specs]]           one of the specs is met
     ["all", [specs]]           every spec is met
     ["custom", name]           a named test written in step-checks-b.js
   To change a count, a theme, or an item, change it here; nothing else needs to change. */
(function (root) {
  var CL = root.U7_CL = {};

  CL.lessons = ["6.2", "6.20", "6.3", "6.35", "6.4", "6.7", "6.75", "6.6", "6.5"];
  CL.name = { "6.2": "3.2", "6.20": "3.3", "6.3": "3.4", "6.35": "3.5", "6.4": "3.6", "6.7": "3.7", "6.75": "3.8", "6.6": "3.9", "6.5": "3.10" };

  CL.themes = {
    "6.2": ["A fan page for a movie that does not exist yet", "A very dramatic holiday that you invented", "A band that only plays kazoos", "A pizza shop that sells only weird pizzas", "A club for people who love Mondays", "A video game about a haunted cafeteria", "A sports team made of squirrels", "A pet who thinks it is famous", "A restaurant menu for aliens", "A travel page for a vacation on the moon"],
    "6.20": ["A pizza shop that delivers by drone", "A gym for superheroes", "A bakery that sells cookies bigger than your face", "A club for people who build robots", "A band's world tour page", "A video game launch page", "A sports team's season opener", "An animal shelter's adoption day", "A movie premiere", "A food truck festival"],
    "6.21": ["A review of a movie you have watched ten times", "A review of the best game you have ever played", "A review of the strangest snack you have tried", "A review of a book that changed your mind", "A review of an album you cannot stop playing", "A review of a TV show everyone should binge", "A review of your favorite team's last game", "A review of the best thing in the vending machine", "A review of a gadget you could not live without", "A brutally honest review of the school cafeteria"],
    "6.22": ["A band you would see on tour", "A solo artist with a big debut", "An athlete before the championship", "A rookie class of a sports team", "A famous scientist and their biggest discovery", "A video game character's biography", "A YouTuber's channel page", "An actor and their next big role", "A coach or teacher who changed your life", "A person from history who deserves a movie"],
    "6.3": ["A restaurant menu with fancy words", "Lyrics for a song you wrote", "A tier list of the best snacks", "A movie review in your own voice", "A recipe you can make in a microwave", "A sports recap of a wild game", "A study guide for a class you are good at", "A top 10 list of things you would take to space", "A product review of the best pen ever made", "A funny story that happened to you or a friend"],
    "6.35": ["A fancy restaurant with a secret menu", "A haunted house that opens only on Fridays", "A kids' birthday party for a dragon", "A rock band's reunion tour", "A wedding invitation for two superheroes", "A science fair full of explosions", "A comic book cover and credits", "A surf shop that is somehow in the desert", "A news site for a made-up town", "A video game's title screen"],
    "6.4": ["A trading card of yourself", "A museum exhibit about a weird invention", "A menu board for a taco truck", "A concert ticket for a dream show", "A recipe card for a secret family dish", "A scoreboard for a game you invent", "A school newsletter with big news", "A movie poster for an action film", "A product label for a snack you invented", "A postcard from the best day ever"],
    "6.7": ["A travel blog about a dream trip", "A pet adoption page that makes you want them all", "A showroom of dream cars", "A photo album of your best year", "A fan page for your favorite creator", "A restaurant gallery full of food photos", "A museum tour of real pieces", "A sports highlights page", "A fashion lookbook for one season", "A nature guide to your neighborhood"],
    "6.75": ["A weather report with a personality", "A mood tracker for the whole week", "A party invitation nobody can say no to", "A product review with emoji stars", "A road trip checklist", "A food menu with an emoji for every dish", "A game scoreboard with emoji", "A fan club's welcome page", "A holiday card for the whole class", "A fitness tracker with emoji goals"],
    "6.6": ["A link hub for everything you love", "A class resource page everyone will use", "A sports hub for every team in town", "A game guide with the best sites", "A music playlist page for a road trip", "A recipe collection from the best sites", "A travel guide to a place you want to go", "A club website that links to everything", "A movie directory for movie night", "A hobby page for the thing you could talk about all day"],
    "6.5": ["A top 10 list that starts arguments", "A store flyer for the best sale ever", "A to-do planner for a perfect weekend", "A recipe with real steps", "A packing list for a trip to the moon", "A class schedule for your dream day", "A tier list that ranks everything", "A restaurant menu with ordered courses", "A bucket list of 10 adventures", "A playlist of the best songs ever made"]
  };

  /* Basics every page needs (3.1 and 3.2): the same for every lesson. */
  CL.basics = {
    h1: 1, h2: 2, p: 4, colorTags: 2, bgTags: 1
  };

  /* NEW in this lesson: each one is a checkbox. `text` is what the student reads, `label` is what "What's wrong?" shows. */
  var THREE33 = [
    { label: "Heading 3 (h3) at least 3 times", text: "**Heading 3** (the h3 tag): at least **3** (small labels, like Hours, Menu, or Contact)", spec: ["count", "h3", 3] },
    { label: "font-size in pixels at least 3 times, with 3 different sizes", text: "**font-size** in pixels: at least **3** uses, with at least **3 different sizes** (like 40px, 28px, 18px)", spec: ["custom", "pxSizes3"] },
    { label: "text-align (center or right) at least 3 times", text: "**text-align**, **center** or **right**: at least **3**", spec: ["count", "p-ta", 3] },
    { label: "text-transform at least 3 times, with 2 different values", text: "**text-transform** (uppercase, lowercase, or capitalize): at least **3** uses, with at least **2 different** values", spec: ["custom", "tt3x2"] }
  ];
  CL.news = {
    "6.2": [
      { label: "The body has a color and a background-color", text: "**Color the whole page:** the **body** tag has **both** a **color** and a **background-color** (two different named colors), in one style attribute with a semicolon between them", spec: ["custom", "bodyBoth"] },
      { label: "Text color on at least 8 tags", text: "**Text color** (the color property): on at least **8 tags** (headings and paragraphs, not counting the body)", spec: ["custom", "color8"] },
      { label: "Background-color on at least 8 tags", text: "**Background-color**: on at least **8 tags** (headings and paragraphs, not counting the body)", spec: ["custom", "bg8"] },
      { label: "At least 6 tags have BOTH a color and a different background-color", text: "**Both together:** at least **6 tags** that have a **color** AND a **background-color**, and the two colors on that tag are **different**", spec: ["custom", "both6"] },
      { label: "A pattern: one color combination used on 3 tags", text: "**A pattern:** pick one **text color + background-color** pair and use that exact pair on at least **3 tags**, so your page looks ugly on purpose", spec: ["custom", "pattern3"] }
    ],
    "6.20": THREE33, "6.21": THREE33, "6.22": THREE33,
    "6.3": [
      { label: "Bold at least 3 times (strong)", text: "**Bold** text: at least **3** (the **strong** tag only)", spec: ["count", "strong-only", 3] },
      { label: "Italic at least 3 times (em)", text: "**Italic** text: at least **3** (the **em** tag only)", spec: ["count", "em-only", 3] },
      { label: "Line breaks (br) at least 3 times", text: "**Line breaks**: at least **3** (the br tag, inside a paragraph)", spec: ["count", "br", 3] },
      { label: "Horizontal lines (hr) at least 3 times", text: "**Horizontal lines**: at least **3** (the hr tag, between your sections)", spec: ["count", "hr", 3] },
      { label: "Spans with their own style at least 3 times", text: "**Spans with their own style**: at least **3** (a span around a few words, with a color or another style)", spec: ["custom", "spans3"] }
    ],
    "6.35": [
      { label: "Add two Google fonts to your page", text: "**Add two Google fonts** to your page", spec: ["custom", "gfonts2"] },
      { label: "A background color on the body", text: "**A background color** on your website: put a **background-color** on the **body** tag", spec: ["custom", "bodyBg"] }
    ],
    "6.4": [
      { label: "border at least 3 times", text: "**border**: at least **3** uses (like 4px solid navy)", spec: ["count", "p-border", 3] },
      { label: "At least 2 different border styles", text: "At least **2 different border styles**: solid, dashed, or dotted", spec: ["distinct", ["v-solid", "v-dashed", "v-dotted"], 2] },
      { label: "A border on just one side", text: "A border on **just one side** (like border-bottom): at least **1**", spec: ["count", "p-bside", 1] }
    ],
    "6.7": [
      { label: "At least 6 images, each with src and alt", text: "**Images**: at least **6**, each with a **src** and a real **alt** description (use **Checks**, then **My images**, then **Insert**)", spec: ["all", [["count", "attr-src", 6], ["count", "attr-alt", 6]]] },
      { label: "Every image is sized with width only", text: "**Every image has a width and no height**: set the size with **width** only, so the picture never gets squished", spec: ["custom", "imgWidthOnly"] },
      { label: "Image width in % at least 3 times", text: "**Image width in %**: at least **3** (like width: 50%)", spec: ["count", "v-pct", 3] },
      { label: "A favicon link in the head", text: "**A favicon** in the head (a link tag with rel set to icon): at least **1**", spec: ["count", "attr-favicon", 1] }
    ],
    "6.75": [
      { label: "Emojis at least 3 times", text: "**Emojis**: at least **3** (copy and paste them as text, no image files)", spec: ["count", "ch-emoji", 3] },
      { label: "Symbols at least 3 times", text: "**Symbols** like © ♥ ★ →: at least **3** (copy and paste them as text)", spec: ["count", "ch-symbol", 3] }
    ],
    "6.6": [
      { label: "At least 3 pictures, and every picture is a link", text: "**Clickable pictures**: at least **3** pictures, and **every picture** on your page is a **link** to a website about what the picture shows (the img tag goes inside the a tag)", spec: ["custom", "allImgsLinked"] },
      { label: "At least 4 extra links on words, not on pictures", text: "**4 extra links** in your regular content (on words, not on pictures): real https:// addresses, with link text that says where it goes, never \"click here\"", spec: ["custom", "textLinks4"] },
      { label: "2 of the extra links open in the same tab", text: "**2 of your extra links open in the same tab** (no target)", spec: ["custom", "textSame2"] },
      { label: "2 of the extra links open in a new tab", text: "**2 of your extra links open in a new tab** (target set to _blank)", spec: ["custom", "textNew2"] },
      { label: "A link around a heading, a paragraph, or words", text: "A link around **a heading, a paragraph, or a few words**: at least **1**", spec: ["count", "a-wrap", 1] }
    ],
    "6.5": [
      { label: "Lists (ul or ol) at least 3 times", text: "**Lists**: at least **3** (the ul bulleted list or the ol numbered list)", spec: ["sum", ["ul", "ol"], 3] },
      { label: "List items (li) at least 9 times", text: "**List items** (the li tag): at least **9** in all", spec: ["count", "li", 9] },
      { label: "list-style-type at least 2 times", text: "**list-style-type**: at least **2** uses (like square, circle, or none)", spec: ["count", "p-lst", 2] },
      { label: "display inline at least once", text: "**display: inline** on your list items to make a row (like a menu): at least **1**", spec: ["count", "v-inline", 1] }
    ]
  };

  /* Families from EARLIER lessons, keyed by the lesson that introduced them. A lesson's pool is every family from the lessons before it. */
  CL.fam = {
    "6.20": [
      { label: "heading 3", spec: ["count", "h3", 1] },
      { label: "font-size in pixels", spec: ["count", "v-px", 1] },
      { label: "text-align", spec: ["count", "p-ta", 1] },
      { label: "text-transform", spec: ["count", "p-tt", 1] }
    ],
    "6.3": [
      { label: "bold", spec: ["count", "strong", 1] },
      { label: "italic", spec: ["count", "em", 1] },
      { label: "line break", spec: ["count", "br", 1] },
      { label: "horizontal line", spec: ["count", "hr", 1] },
      { label: "span with a style", spec: ["custom", "spans1"] }
    ],
    "6.35": [
      { label: "Google Fonts link", spec: ["count", "attr-gfont", 1] },
      { label: "font-family", spec: ["count", "p-ff", 1] }
    ],
    "6.4": [
      { label: "border (one side, two sides, or all sides)", spec: ["count", "p-border", 1] }
    ],
    "6.7": [
      { label: "image with alt text", spec: ["count", "attr-alt", 1] },
      { label: "favicon", spec: ["count", "attr-favicon", 1] },
      { label: "image width in %", spec: ["count", "v-pct", 1] }
    ],
    "6.75": [
      { label: "emoji", spec: ["count", "ch-emoji", 1] },
      { label: "symbol", spec: ["count", "ch-symbol", 1] }
    ],
    "6.6": [
      { label: "link", spec: ["count", "attr-href", 1] },
      { label: "link that opens in a new tab", spec: ["count", "attr-newtab", 1] },
      { label: "clickable image", spec: ["count", "attr-imglink", 1] },
      { label: "link around words", spec: ["count", "a-wrap", 1] }
    ]
  };
  /* 3.2 is the first lesson: its basics skip the color line (the new items below cover it), it needs more headings and paragraphs, and it has no font-size limit */
  CL.basicsFor = function (lesson) { return lesson === "6.2" ? { h1: 1, h2: 3, p: 6, colorTags: 0, bgTags: 0 } : CL.basics; };
  CL.noSizeLimit = { "6.2": 1 };
  CL.noColorLimit = { "6.2": 1 };   /* 3.2 is supposed to be ugly: no limit on how many colors */
  CL.maxColors = function (lesson) { return lesson === "6.2" ? 6 : 5; };
  CL.newHead = { "6.2": "New this lesson (the number tells you how many)", "6.6": "New this lesson: links (the number tells you how many)" };
  CL.intro = { "6.2": "**The Ugliest Website Ever.** Pick a theme and make the most **eye-burning** page you can using **text colors** and **background colors**. Ugly on purpose is the goal, but every word must still be there. Build the skeleton, then the checklist tells you what your page needs **somewhere**. Styles go inside a **style attribute**, with a **semicolon** between properties. Use named colors: you can use any of the 140 color names." };
  CL.bonusText = {
    "6.2": "**BONUS (+5 points):** use **at least 10 different named colors** on your page (text colors and background colors together). Look through the list of 140 color names for ones you have never used. Your teacher may also add extra credit for good design",
    "6.20": "**BONUS (+5 points):** use **all three** text-transform values on your page: **uppercase**, **lowercase**, and **capitalize**. Your teacher may also add extra credit for good design"
  };
  CL.bonusText["6.21"] = CL.bonusText["6.22"] = CL.bonusText["6.20"];
  /* a finished example website students can open in a new tab and recreate (shown under the theme choices) */
  CL.exampleSite = { "6.4": { url: "examples/6.4-ticket.html", label: "Open the finished example website (A concert ticket) in a new tab" }, "6.7": { url: "examples/6.7-pawfect-park.html", label: "Open the finished example website (A dog park photo page) in a new tab" } };
  CL.famOrder = ["6.20", "6.3", "6.35", "6.4", "6.7", "6.75", "6.6"];
  /* the three 3.3 assignments share one family list (3.3 itself), and each later lesson pools every family before it */
  CL.poolFor = function (lesson) {
    var before = { "6.3": ["6.20"], "6.35": ["6.20", "6.3"], "6.4": ["6.20", "6.3", "6.35"], "6.7": ["6.20", "6.3", "6.35", "6.4"], "6.75": ["6.20", "6.3", "6.35", "6.4", "6.7"], "6.6": ["6.20", "6.3", "6.35", "6.4", "6.7", "6.75"], "6.5": ["6.20", "6.3", "6.35", "6.4", "6.7", "6.75", "6.6"] }[lesson] || [];
    var out = []; before.forEach(function (k) { out = out.concat(CL.fam[k]); });
    if (CL.gfReq[lesson]) out = out.filter(function (f) { return !/^(Google Fonts link|font-family)$/.test(f.label); });   /* required in The basics now, so not an extra choice */
    if (CL.reqLessons && CL.reqLessons[lesson]) out = out.filter(function (f) { return !/^(bold|italic|horizontal line|span with a style)$/.test(f.label); });   /* required now, so not an extra choice */
    if (CL.minImgs && CL.minImgs[lesson]) out = out.filter(function (f) { return f.label !== "image with alt text"; });
    if (CL.minLinks && CL.minLinks[lesson]) out = out.filter(function (f) { return f.label !== "link"; });
    if (lesson === "6.35") out = out.filter(function (f) { return !/^(heading 3|bold|italic)$/.test(f.label); });   /* 3.5: pick 4 of these 6 */
    return out;
  };
  /* how many of the pool they must use (the pool grows, this grows slowly) */
  /* every assignment after 3.5 REQUIRES Google fonts (linked in the head and used with font-family): how many different ones */
  CL.gfReq = { "6.4": 2, "6.7": 1, "6.75": 1, "6.6": 1, "6.5": 1 };
  CL.need = { "6.3": 3, "6.35": 4, "6.4": 5, "6.7": 4, "6.75": 5, "6.6": 6, "6.5": 7 };
  /* From 3.7 on these four are REQUIRED (at least once each), not a choice: they leave the "pick from" pool. Images and links are required in numbers too (links only after 3.9 teaches them). */
  CL.reqLessons = { "6.7": 1, "6.75": 1, "6.6": 1, "6.5": 1 };
  CL.req = [
    { label: "Bold (strong) at least once", text: "**Bold**: the strong tag at least **1** time", spec: ["count", "strong", 1] },
    { label: "Italic (em) at least once", text: "**Italic**: the em tag at least **1** time", spec: ["count", "em", 1] },
    { label: "A horizontal line (hr) at least once", text: "**A horizontal line**: the hr tag at least **1** time", spec: ["count", "hr", 1] },
    { label: "A span with a style at least once", text: "**A span with its own style**: at least **1** (a span around a few words, with a color or another style)", spec: ["custom", "spans1"] }
  ];
  CL.minImgs = { "6.75": 6, "6.6": 3, "6.5": 6 };   /* 3.7 already asks for 6 in its new items */
  CL.minLinks = { "6.5": 6 };                        /* 3.9 asks for its links in its new items */
  /* the fonts limit applies once fonts are taught (3.5 on) */
  CL.noBoldItalicRule = { "6.2": 1, "6.20": 1, "6.21": 1, "6.22": 1, "6.35": 1 };   /* before 3.4 nobody has met bold and italic tags, so no rule about b and i; 3.5 drops the "never use b or i" limit, and the 3-fonts limit (so 3.5 is not in fontLimit) */
  CL.fontLimit = { "6.4": 1, "6.7": 1, "6.75": 1, "6.6": 1, "6.5": 1 };
})(typeof window !== "undefined" ? window : globalThis);
