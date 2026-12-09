/* The six HTML-link walkthrough clips. Each clip is a page (base) plus the steps that type
   into it. `insert` is added to the end of the code, so a step can leave a tag half-written
   and the next step finishes it. `preview: false` holds the preview on the last valid page
   until the tag is complete. Everything here is data: stage.html does the rendering. */
(function () {
  function lines(a) { return a.join('\n'); }

  var OPEN = [
    '<!DOCTYPE html>',
    '<html>',
    '<head>',
    '  <title>Space Links</title>',
    '</head>',
    '<body>',
    '  <h1>Space Links</h1>'
  ];

  window.SETS = window.SETS || {};
  window.SETS.links = {
    lesson: "HTML \u00b7 LESSON 3.9",
    clips: {
    "1": {
      title: "Your first link",
      file: "index.html",
      intro: "A link is one small tag. Let's build one, piece by piece.",
      outro: "That is a whole link. Next: choosing which tab it opens in.",
      base: lines(OPEN.concat(['  <p>'])),
      steps: [
        { insert: '<a', preview: false,
          caption: "Every link starts with the <b>anchor tag</b>: type <code>&lt;a</code> and leave a space." },
        { insert: ' href="https://www.nasa.gov/mars/"', preview: false,
          caption: "<code>href</code> holds the address. Copy the whole address from the browser, starting with <code>https://</code>." },
        { insert: '>NASA Mars photos', preview: false,
          caption: "Close the opening tag with <code>&gt;</code>, then write the <b>link text</b>: the words people click." },
        { insert: '</a></p>', preview: true,
          caption: "Close the link with <code>&lt;/a&gt;</code>. Forget it and the rest of the page becomes one giant link.",
          hold: 2000 },
        { insert: '', preview: true,
          caption: "Blue and underlined: the browser marks every link for you. Leave <code>https://</code> off and it looks for a file on your own site instead.",
          lead: 200, hold: 2400 }
      ]
    },

    "2": {
      title: "Same tab or new tab?",
      file: "index.html",
      intro: "A link can take over your tab, or open a new one. You choose.",
      outro: "If a link leaves your site, open it in a new tab. If it stays, leave it alone.",
      base: lines(OPEN.concat([
        '  <p>',
        '    <a href="about.html">About this page</a>',
        '  </p>'
      ])),
      steps: [
        { insert: '', preview: true,
          caption: "The first link points at a page in my own folder, so it opens in the <b>same tab</b>. Nothing extra needed.",
          lead: 200, hold: 2200 },
        { insert: '\n  <p>\n    <a href="https://www.nasa.gov/"', preview: false,
          caption: "This one leaves my site, so it should open a <b>new tab</b>. Start the second paragraph and the link." },
        { insert: ' target="_blank"', preview: false,
          caption: "Add <code>target</code>, an equals sign and <code>\"_blank\"</code>. The underscore matters: <code>blank</code> does nothing." },
        { insert: '>NASA</a>\n  </p>', preview: true,
          caption: "Attributes sit in the opening tag, separated by spaces. The closing tag stays plain: <code>&lt;/a&gt;</code>.",
          hold: 1900 },
        { insert: '', preview: true,
          caption: "Two attributes, one tag: <code>&lt;a href=\"...\" target=\"_blank\"&gt;</code>. Visitors keep your page open behind the new one.",
          lead: 200, hold: 2400 }
      ]
    },

    "3": {
      title: "Link to a page you made",
      file: "index.html",
      intro: "A link to your own page is just a file name, not a web address.",
      outro: "Same folder, just the file name. Next: making things other than words clickable.",
      base: lines(OPEN.concat([
        '  <p>My other page: '
      ])),
      steps: [
        { insert: '<a href="', preview: false,
          caption: "Start the link the usual way, and open the quotes for the address." },
        { insert: 'about.html', preview: false,
          caption: "Type the file name exactly, <code>.html</code> and all. A file sitting next to this page needs no <code>https://</code>." },
        { insert: '">About me</a></p>', preview: true,
          caption: "Link text, then close it. The browser looks for <code>about.html</code> in the same folder as this page.",
          hold: 2000 },
        { insert: '', preview: true,
          caption: "One folder, one file name. If the file sits in a folder beside yours, the address includes it: <code>pages/about.html</code>.",
          lead: 200, hold: 2400 }
      ]
    },

    "4": {
      title: "Make anything a link",
      file: "index.html",
      intro: "The anchor tag does not care what is inside it. Words, bold words, a whole heading.",
      outro: "Wrap it and it becomes a link. Next: wrapping a picture.",
      base: lines(OPEN.concat(['  <p>'])),
      steps: [
        { insert: '\n  <a href="https://www.nasa.gov/mars/">', preview: false,
          caption: "Open the link first. Whatever comes next will be the clickable part." },
        { insert: '\n    <strong>', preview: false,
          caption: "Now open <code>&lt;strong&gt;</code> <b>inside</b> the link, so the clickable words can be bold." },
        { insert: '\n      NASA Mars photos', preview: false,
          caption: "The link text sits where it always does: between the tags, and inside the bold." },
        { insert: '\n    </strong>\n  </a>\n</p>', preview: true,
          caption: "Close the inside tag first, then the link: <b>last opened, first closed</b>. The tags never cross.",
          hold: 2000 },
        { insert: '', preview: true,
          caption: "A heading works the same way: put the <code>&lt;a&gt;</code> around it, or just inside it.",
          lead: 200, hold: 2400 }
      ]
    },

    "5": {
      title: "Make a picture a link",
      file: "index.html",
      intro: "A picture can be a link too. Clicking anywhere on it follows the link.",
      outro: "Picture links are everywhere on the web. Next: link text that actually helps.",
      base: lines([
        '<!DOCTYPE html>',
        '<html>',
        '<head>',
        '  <title>Mars</title>',
        '</head>',
        '<body>',
        '  <h1>Mars</h1>',
        '  '
      ]),
      steps: [
        { insert: '\n  <a href="https://www.nasa.gov/mars/" target="_blank">', preview: false,
          caption: "Wrap the picture in a link, the same way you wrapped words." },
        { insert: '\n    <img src="mars.jpg" alt="Surface of Mars" width="360">', preview: false,
          caption: "The <code>&lt;img&gt;</code> tag goes inside. It has no closing tag of its own." },
        { insert: '\n  </a>', preview: true,
          caption: "Close the link, and the whole picture is clickable. Plain <code>&lt;img&gt;</code> alone does nothing when clicked.",
          hold: 2100 },
        { insert: '', preview: true,
          caption: "Keep the <code>alt</code> text: it is what a screen reader reads aloud, and it still needs to describe the picture.",
          lead: 200, hold: 2400 }
      ]
    },

    "6": {
      title: "Link text that works",
      file: "index.html",
      intro: "\u201cClick here\u201d is the most common bad habit on the web. Here is why.",
      outro: "Say where the link goes. Six clips done: now build your own link hub.",
      base: lines(OPEN),
      steps: [
        { insert: '\n  <p><a href="https://www.nasa.gov/">click here</a></p>', preview: true,
          caption: "This link works. The problem is the text: out of context, \u201cclick here\u201d says nothing.",
          hold: 2100 },
        { insert: '\n  <p><a href="https://www.nasa.gov/">NASA Mars photos</a></p>', preview: true,
          caption: "Say what is behind the link. This one still makes sense read on its own.",
          hold: 2100 },
        { insert: '', preview: true,
          caption: "Screen readers list links out of context, so every \u201cclick here\u201d sounds the same. Name the destination.",
          lead: 200, hold: 2600 }
      ]
    }
    }
  };
  window.CLIPS = window.SETS.links.clips;
})();
