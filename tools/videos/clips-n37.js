/* Lesson 3.7 rebuild: Images and the Favicon. Same structure as 3.1 to 3.6: long walkthroughs plus short focused videos.
   Pictures used: balloon.png, bell.png and sweater.png (horror-friendly originals from the project). Every image is wrapped in a link from here on.
   Theme: horror movies (Derry, Haddonfield, Camp Crystal Lake). */
(function () {
  var V = window.VID, P = V.page('Springwood');
  var SLOW = { intro: 1800, lead: 700, pause: 800, hold: 1800, tail: 8500, scale: 0.9, typos: 1 };
  V.set('n37', {
    id: 'html-images', out: 'ist/downloads/videos/html-images', lesson: 'HTML · LESSON 3.7',
    label: '3.7 Images and the Favicon', unit: 'Unit 3: Web Design, HTML', page: '/ist/unit-6/images-notes.html',
    max: 150000,
    clips: [

      /* ---------- LONG WALKTHROUGHS ---------- */

      { slug: '1-how-to-show-a-picture', title: 'How to show a picture',
        desc: 'Adds an img tag with a src that points to a picture file and an alt text that describes it. The img tag has no closing tag, since there is nothing to wrap.',
        facts: [['Tag', 'img'], ['Source', 'src="file or address"'], ['Closing tag', 'none']],
        intro: 'A web page is text. A picture is a pointer to a picture file.',
        outro: 'src says where the picture lives. alt says what it shows.',
        recap: ['The <b>img</b> tag shows a picture',
                '<code>src</code> is the address of the picture file',
                '<code>alt</code> describes the picture for screen readers',
                'img has <b>no closing tag</b>, like br and hr'],
        tryit: 'Show one picture from your own folder. Give it an alt text that says what it shows.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'The img tag', insert: '\n  <img src="balloon.png" alt="A red balloon">', preview: true,
            caption: 'The img tag points at the picture. There is nothing to wrap, so no closing tag.',
            points: [
              { at: '<img', sub: 'src=', label: '1. Where the picture is', t: 300, d: 2400 },
              { at: '<img', sub: 'alt=', label: '2. What it shows', t: 2900, d: 2400 }
            ],
            pop: { kind: 'rule', side: 'right', title: 'Source and alt', text: '<code>src</code> is the address of the file. <code>alt</code> is the words that describe it.', delay: 5600 } },
          { concept: 'A second picture', insert: '\n  <img src="sweater.png" alt="A striped sweater">', preview: true,
            caption: 'Another img, another file. Each picture needs its own src.' },
          { concept: 'No closing tag', insert: '\n  <p>Pictures stand alone like br and hr.</p>', preview: true, hold: 1800,
            caption: 'The img tag has no closing tag. The paragraph after it does.' }
        ] },

      { slug: '2-good-alt-text', title: 'Good alt text',
        desc: 'Compares a picture with a vague alt text against one with a clear description. Screen readers read alt text aloud, and it shows if the picture cannot load.',
        facts: [['Vague', 'image1 or picture'], ['Good', 'says what is in the picture'], ['Where it shows', 'screen readers and broken pictures']],
        intro: 'Alt text is a description. Make it say what the picture shows.',
        outro: 'Say what is in the picture, in words a stranger would understand.',
        recap: ['<code>alt</code> is read aloud by screen readers',
                '<code>alt</code> shows when the picture cannot load',
                'Good alt text says <b>what is in the picture</b>',
                '<code>image1</code> and <code>picture</code> tell nobody anything'],
        tryit: 'Write alt text for a picture of your choice: say the thing it shows, in a full sentence.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'Vague alt', insert: '\n  <img src="bell.png" alt="image1">', preview: true,
            caption: 'alt="image1" tells a screen reader nothing about the picture.',
            pop: { kind: 'warn', side: 'right', title: 'Not helpful', text: 'image1 and picture describe nothing. Say what the picture shows.', delay: 4200 } },
          { concept: 'Good alt', insert: '\n  <img src="bell.png" alt="An old school bell on a wooden post">', preview: true,
            caption: 'This alt text says what the picture shows. Anyone can picture it.' }
        ] },

      { slug: '3-resize-without-squishing', title: 'Resize without squishing',
        desc: 'Sets the width of a picture in its style attribute, so it shrinks without squishing. Then shows why you set width or height, not both.',
        facts: [['Property', 'width or height'], ['Rule', 'one of them, not both'], ['Example', 'width: 300px']],
        intro: 'A picture can be too big. Set its size in the style attribute.',
        outro: 'Set width or height, not both. The other one shrinks to match.',
        recap: ['Size a picture with <code>width</code> or <code>height</code> in its style',
                'Set <b>one</b> of them so the picture keeps its shape',
                'Setting both can squish the picture',
                'Use px, like <code>300px</code>'],
        tryit: 'Make a picture 250px wide. Then try a height instead, and compare.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'Set the width', insert: '\n  <img src="sweater.png" alt="A striped sweater" style="width: 300px;">', preview: true,
            caption: 'width: 300px sizes the picture. The height follows, so it does not squish.',
            points: [{ at: 'style="', sub: 'width', label: 'The size', t: 300, d: 2200 }] },
          { concept: 'Width or height', insert: '\n  <img src="balloon.png" alt="A red balloon" style="height: 200px;">', preview: true,
            caption: 'height works the same way. Choose one of them.',
            pop: { kind: 'tip', side: 'right', title: 'Width or height, not both', text: 'Setting both can squish the picture. Pick one, and the other follows.', delay: 4600 } }
        ] },

      { slug: '4-make-the-picture-a-link', title: 'Make the picture a link',
        desc: 'Wraps the whole img tag in an anchor, so clicking the picture opens a link. From here on, every picture on your page is a clickable link, the way real websites do it.',
        facts: [['Wrap', 'a tag around the img tag'], ['Link', 'href="https://..."'], ['Rule', 'every image is a link']],
        intro: 'Real websites make pictures clickable. Let us do the same.',
        outro: 'Wrap the picture in a link, and keep the alt text.',
        recap: ['Wrap the whole <code>img</code> tag in an <code>a</code> tag',
                'The <code>href</code> holds the full https address',
                'Keep the <b>alt</b> text on the picture',
                'From now on, every picture on your page is a link'],
        tryit: 'Wrap a picture in a link to a real https address. Click it in the preview, then check the alt text is still there.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'The picture', insert: '\n  <img src="balloon.png" alt="A red balloon">', preview: true,
            caption: 'A plain picture first. Clicking it does nothing yet.' },
          { concept: 'Wrap it', insert: '\n  <a href="https://www.wikipedia.org" target="_blank">\n    <img src="bell.png" alt="An old school bell on a wooden post">\n  </a>', preview: true,
            caption: 'The whole img tag sits inside an a tag. Three lines: the link opens, the picture sits inside it, indented, then the link closes.',
            points: [
              { at: '<a href', sub: 'href', label: 'Line 1: where it goes', t: 300, d: 2400 },
              { at: 'bell.png', sub: '<img', label: 'Line 2: the picture, indented', t: 3000, d: 2600 },
              { at: '</a>', sub: '</a>', label: 'Line 3: the link closes', t: 5800, d: 2600 }
            ],
            pop: { kind: 'rule', side: 'left', tag: 'NESTING', title: 'The picture goes inside the link', text: 'Stack the tags on three lines: <code>&lt;a&gt;</code>, then <code>&lt;img&gt;</code> indented under it, then <code>&lt;/a&gt;</code>. The <b>indent</b> shows the picture is inside.', delay: 8800 } }
        ] },

      { slug: '5-save-the-picture-first', title: 'Save the picture, then upload it',
        desc: 'Shows the right way to get a picture: right-click, choose Save image as, and use the file in your folder. Copy image and Copy image address do not give you a file.',
        facts: [['Right choice', 'Save image as'], ['Other choices', 'Copy image, Copy image address'], ['Why', 'Save makes a real file']],
        intro: 'You need the picture as a file. Here is how to get it.',
        outro: 'Save image as gives you a file you can upload.',
        recap: ['<b>Save image as</b> gives you a real file',
                '<b>Copy image</b> keeps the picture in memory, not as a file',
                '<b>Copy image address</b> copies the web address, which can break later',
                'The file name must end in .png, .jpg or .jpeg'],
        tryit: 'Save a picture from a site that allows reuse, then check its file name ends in .png or .jpg.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'Save image as', insert: '\n  <img src="balloon.png" alt="A red balloon">', preview: true,
            caption: 'Right-click the picture and choose Save image as. That gives you a file.',
            pop: { kind: 'tip', side: 'right', title: 'Check the file name', text: 'It must end in .png, .jpg or .jpeg.', delay: 3800 } },
          { concept: 'Not Copy image', insert: '\n  <p>Copy image does not give you a file. Do not use it for this.</p>', preview: true,
            caption: 'Copy image or copy the address does not give you a file you can upload.' }
        ] },

      { slug: '6-add-a-favicon', title: 'Add a favicon to the head',
        desc: 'Puts a link tag with rel="icon" in the head, so the tab in the browser shows a small picture.',
        facts: [['Tag', 'link'], ['Attribute', 'rel="icon"'], ['Where', 'in the head']],
        intro: 'A favicon is the small picture in the browser tab.', outro: 'A favicon is a link in the head with rel="icon".',
        base: P, timing: SLOW,
        steps: [
          { concept: 'The favicon', after: 'Springwood</title>', insert: '\n  <link rel="icon" href="balloon.png">', preview: true,
            caption: 'The link goes in the head, with rel="icon" and the picture address.',
            points: [{ at: 'rel="icon"', sub: 'href', label: 'The picture', t: 300, d: 2200 }],
            pop: { kind: 'rule', side: 'right', title: 'The favicon lives in the head', text: 'It is a link tag, not an img tag. It sits in the head with the title.', delay: 4800 } }
        ] },

      { slug: '7-break-it-missing-src', title: 'Break it: a missing src',
        desc: 'Writes an img tag with no src, so there is no picture to show. Then adds the src and the picture appears.',
        facts: [['Bug', 'no src'], ['Result', 'no picture'], ['Fix', 'add src with the file name']],
        intro: 'An img tag with no src has nothing to show.', outro: 'No src, no picture. Always give src the file.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'No src', insert: '\n  <img alt="A bell">', preview: true,
            caption: 'No src, so the browser has nothing to show.',
            pop: { kind: 'warn', side: 'right', title: 'No src, no picture', text: 'The src is the address of the file. Without it, the picture cannot appear.', delay: 3800 } },
          { concept: 'Add the src', insert: '\n  <img src="bell.png" alt="A bell">', preview: true,
            caption: 'Add the src with the file name. The picture appears.' }
        ] },

      /* ---------- SHORT FOCUSED VIDEOS ---------- */

      { slug: '8-img-has-no-closing-tag', title: 'img has no closing tag',
        desc: 'Shows an img tag by itself, then a paragraph after it. The img never needs a closing tag.',
        facts: [['Tag', 'img'], ['Closing tag', 'none'], ['Like', 'br and hr']],
        intro: 'Some tags stand alone.', outro: 'img stands alone, no closing tag.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'Alone', insert: '\n  <img src="bell.png" alt="A bell">', preview: true,
            caption: 'img stands alone. There is nothing to wrap.' },
          { concept: 'After', insert: '\n  <p>A paragraph after the picture.</p>', preview: true,
            caption: 'Only the paragraph has a closing tag.' }
        ] },

      { slug: '9-alt-text-for-screen-readers', title: 'Alt text is for screen readers',
        desc: 'Explains that alt text is read aloud by screen readers and shows when a picture cannot load.',
        facts: [['Read by', 'screen readers'], ['Shows when', 'the picture cannot load'], ['Write', 'what the picture shows']],
        intro: 'Alt text helps people who cannot see the picture.', outro: 'Describe the picture in a full sentence.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'Describe it', insert: '\n  <img src="balloon.png" alt="A red balloon tied to a sewer grate">', preview: true,
            caption: 'Say what the picture shows, in a full sentence.' }
        ] },

      { slug: '10-width-or-height-not-both', title: 'Width or height, not both',
        desc: 'Sets only the width of a picture, so the height follows and the picture is not squished.',
        facts: [['Set', 'width or height'], ['Not', 'both'], ['Example', 'width: 300px']],
        intro: 'Choose one size. The other one follows.', outro: 'One of width or height. Never both.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'Width only', insert: '\n  <img src="sweater.png" alt="A striped sweater" style="width: 300px;">', preview: true,
            caption: 'Only width. The height follows, so the picture keeps its shape.' }
        ] },

      { slug: '11-a-picture-link', title: 'Click a picture to open a link',
        desc: 'Wraps one picture in an anchor tag, so clicking it opens a web address in a new tab.',
        facts: [['Wrap', 'the img in an a tag'], ['Opens', 'a new tab with target="_blank"'], ['Rule', 'every picture is a link']],
        intro: 'Wrap the picture in a link and it becomes clickable.', outro: 'Wrap it, keep the alt, open it in a new tab.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'Linked picture', insert: '\n  <a href="https://www.wikipedia.org" target="_blank">\n    <img src="balloon.png" alt="A red balloon">\n  </a>', preview: true,
            caption: 'The picture is inside the link, on its own indented line. Clicking it opens the address in a new tab.',
            points: [
              { at: '<a href', sub: 'target="_blank"', label: 'Opens a new tab', t: 300, d: 2400 },
              { at: '<img', sub: '<img', label: 'Inside the link, indented', t: 3000, d: 2600 },
              { at: '</a>', sub: '</a>', label: 'The link closes', t: 5800, d: 2400 }
            ] }
        ] },

      { slug: '12-favicon-in-the-head', title: 'The favicon goes in the head',
        desc: 'Puts the favicon link in the head, next to the title, so the browser tab shows a small picture.',
        facts: [['Where', 'the head'], ['Tag', 'link rel="icon"'], ['Shows', 'in the browser tab']],
        intro: 'The favicon sits with the title, in the head.', outro: 'The favicon is a link in the head, not a picture in the body.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'Head', after: 'Springwood</title>', insert: '\n  <link rel="icon" href="bell.png">', preview: true,
            caption: 'The favicon link goes in the head, under the title.' }
        ] }
    ]
  });
})();
