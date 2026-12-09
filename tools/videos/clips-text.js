/* The four text-style walkthrough clips for lesson 3.3 (Text Size, Alignment and Case).
   Same data-driven shape as clips-links.js: `base` is the page, each step appends `insert`,
   and stage.html renders it. Only the style attribute is taught here, as in the notes. */
(function () {
  function lines(a) { return a.join('\n'); }

  var OPEN = [
    '<!DOCTYPE html>',
    '<html>',
    '<head>',
    '  <title>Snow Day</title>',
    '</head>',
    '<body>'
  ];

  window.SETS = window.SETS || {};
  window.SETS.text = {
    lesson: "HTML \u00b7 LESSON 3.3",
    clips: {
      "1": {
        title: "Make text bigger",
        file: "index.html",
        intro: "Size is a style, like color. One property changes it.",
        outro: "A number and px, always together. Next: moving text across the page.",
        base: lines(OPEN),
        steps: [
          { insert: '\n  <h1 style="', preview: false,
            caption: "Put the <b>style attribute</b> in the opening tag, the same way you did for color. Then open the quotes." },
          { insert: 'color: navy; ', preview: false,
            caption: "Property, colon, value, semicolon. Color first, as in lesson 3.2." },
          { insert: 'font-size: 48px;', preview: false,
            caption: "<code>font-size</code> takes a number and <code>px</code>. Regular text is 16px, so this is three times as big." },
          { insert: '">Snow Day</h1>', preview: true,
            caption: "Close the quotes, then the tag. The heading grew, and nothing else changed.",
            hold: 2100 },
          { insert: '\n  <p>School is closed. Sledding is open.</p>', preview: true,
            caption: "This paragraph has no style, so it stays 16px. The big idea gets the big text: that is <b>hierarchy</b>.",
            hold: 2300 },
          { insert: '\n</body>\n</html>', preview: true,
            caption: "Write <code>48px</code>, never <code>48</code> or <code>48 px</code>. The number and <code>px</code> travel together.",
            hold: 2500 }
        ]
      },

      "2": {
        title: "Move text across the page",
        file: "index.html",
        intro: "The words do not change. Only where they sit does.",
        outro: "left, center, right: one property, three values.",
        base: lines(OPEN),
        steps: [
          { insert: '\n  <h1 style="text-align: ', preview: false,
            caption: "Start the heading with a style, then the property <code>text-align</code>." },
          { insert: 'center', preview: false,
            caption: "The value is a word, not a size. No <code>px</code> here, and no quotes inside the quotes." },
          { insert: ';">Snow Day</h1>', preview: true,
            caption: "The heading jumps to the middle of the page. Same words, new place.",
            hold: 2100 },
          { insert: '\n  <p>School is closed. Sledding is open.</p>', preview: true,
            caption: "The paragraph has no style of its own, so it stays on the left. Each element obeys only its own style.",
            hold: 2300 },
          { insert: '\n  <h2 style="text-align: right;">Delayed opening</h2>', preview: true,
            caption: "Change the value to <code>right</code> and the text moves to the other edge.",
            hold: 2300 },
          { insert: '\n</body>\n</html>', preview: true,
            caption: "<code>left</code> is the default, so you only write this property when you want something else.",
            hold: 2500 }
        ]
      },

      "3": {
        title: "Change case without retyping",
        file: "index.html",
        intro: "Type in lowercase, show capitals. The words in your code never change.",
        outro: "uppercase, lowercase, capitalize: three values, one property.",
        base: lines(OPEN),
        steps: [
          { insert: '\n  <h1 style="text-transform: ', preview: false,
            caption: "Another property from the same place: <code>text-transform</code>." },
          { insert: 'uppercase', preview: false,
            caption: "One word as the value. Your code keeps the lowercase words you typed." },
          { insert: ';">snow day</h1>', preview: true,
            caption: "The page shows <b>SNOW DAY</b>. Look at the code: still lowercase.",
            hold: 2100 },
          { insert: '\n  <h2 style="text-transform: capitalize;">a calm day off</h2>', preview: true,
            caption: "<code>capitalize</code> puts a capital on the first letter of every word.",
            hold: 2300 },
          { insert: '\n  <p style="text-transform: lowercase;">BACK BY 3 PM</p>', preview: true,
            caption: "<code>lowercase</code> does the opposite: capitals in the code, small letters on the page.",
            hold: 2300 },
          { insert: '\n</body>\n</html>', preview: true,
            caption: "No retyping, and no spelling change. The browser only changes how the letters look.",
            hold: 2500 }
        ]
      },

      "4": {
        title: "All three on one poster",
        file: "index.html",
        intro: "A poster: big, centered, shouting. Three properties in one style.",
        outro: "That is the shape of the 3.3 poster. Now invent your own holiday.",
        base: lines(OPEN),
        steps: [
          { insert: '\n  <h1 style="color: purple;', preview: false,
            caption: "Start the headline. Color first, and stay inside the same quotes." },
          { insert: '\n    text-align: center;', preview: false,
            caption: "Put each property on its own line. Spaces and line breaks inside the quotes are fine." },
          { insert: '\n    text-transform: uppercase;', preview: false,
            caption: "Shout the name of the holiday." },
          { insert: '\n    font-size: 44px;">pizza rolls day</h1>', preview: true,
            caption: "Big, centered and in capitals, all from one style attribute. The browser applies each property in turn.",
            hold: 2100 },
          { insert: '\n  <p style="text-align: center; font-size: 20px;">', preview: false,
            caption: "The small print needs its own style, because the paragraph is a different element." },
          { insert: '\n    Friday, all day. Bring napkins.\n  </p>', preview: true,
            caption: "Text, then the closing tag. Only this paragraph is 20px and centered.",
            hold: 2100 },
          { insert: '\n</body>\n</html>', preview: true,
            caption: "Read your page when you finish: the biggest text should carry the biggest idea.",
            hold: 2600 }
        ]
      }
    }
  };
})();
