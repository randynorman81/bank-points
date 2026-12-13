/* Lesson 3.7: Images and the favicon. Theme: Zelda and Pennywise (pictures drawn for this site). */
(function () {
  var V = window.VID, P = V.page('Hyrule');
  V.set('l37', {
    id: 'html-images', out: 'ist/downloads/videos/html-images', lesson: 'HTML · LESSON 3.7',
    label: '3.7 Images and the Favicon', unit: 'Unit 3: Web Design, HTML', page: '/ist/unit-6/images-notes.html',
    clips: [
      { title: 'The img tag',
        desc: 'Puts a picture on the page with an img tag. src says where the picture lives, and alt says what it shows. There is no closing tag.',
        facts: [['Tag', '<img>'], ['src', 'where the picture file lives'], ['alt', 'words that describe the picture'], ['Closing tag', 'none']],
        intro: 'A web page is text. The img tag points at a picture.', outro: 'src says where. alt says what.',
        base: P + '\n  <h1>The Triforce</h1>',
        steps: [
          { insert: '\n  <img src="triforce.png"', preview: false, caption: '<code>src</code> is the address of the picture file.' },
          { insert: ' alt="The golden Triforce">', preview: true, caption: '<code>alt</code> describes the picture in words. Then just the closing bracket.',
            pop: { kind: 'rule', side: 'right', title: 'One tag, no closing tag', text: 'Like <code>br</code> and <code>hr</code>, <code>img</code> has nothing to wrap. <b>Never write &lt;/img&gt;</b>.' } }
        ] },

      { title: 'Write good alt text',
        desc: 'Replaces a useless alt text with a real description. Screen readers read alt text aloud, and it shows if the picture cannot load.',
        facts: [['Attribute', 'alt'], ['Bad', 'picture, image1'], ['Good', 'says what is in the picture']],
        intro: 'The alt text says picture. That helps nobody.', outro: 'Good alt text says what is in the picture.',
        base: P + '\n  <h1>Derry</h1>\n  <img src="balloon.png" alt="picture">',
        steps: [
          { after: 'alt="picture', erase: 7, insert: 'A red balloon on a string', preview: true, caption: 'Describe what you see, in a few words.',
            pop: { kind: 'why', side: 'right', title: 'Who reads alt text?', text: 'Screen readers read it <b>aloud</b>. It also shows if the picture cannot load. Always include it.' } }
        ] },

      { title: 'Set the size',
        desc: 'Sets the width of a picture in the style attribute, then shows why setting both width and height squishes it.',
        facts: [['Property', 'width'], ['Rule', 'set width or height, not both'], ['Why', 'one size keeps the natural shape']],
        intro: 'The picture is too big. Shrink it.', outro: 'Pick one dimension and let the browser do the math.',
        base: P + '\n  <img src="triforce.png" alt="The golden Triforce">', codeSize: 16,
        steps: [
          { after: '<img', insert: ' style="width: 120px;"', preview: true, caption: 'Set the width. The height follows on its own.' },
          { after: 'width: 120px;', insert: ' height: 30px;', preview: true, caption: 'Set the height too, and the picture gets squished.',
            pop: { kind: 'warn', side: 'right', title: 'Width OR height', text: 'Setting <b>both</b> stretches or squishes the picture. Pick one.' } },
          { after: 'height: 30px;', erase: 14, insert: '', preview: true, caption: 'Delete the height. The shape is back.' }
        ] },

      { title: 'Add a favicon',
        desc: 'Adds a link tag with rel="icon" to the head. The tiny picture appears on the browser tab beside the title.',
        facts: [['Tag', '<link>'], ['Attribute', 'rel="icon"'], ['Goes in', '<head>'], ['Closing tag', 'none']],
        intro: 'Look at the tab. It has a title, but no picture.', outro: 'The favicon: a tiny picture on the tab.',
        base: P + '\n  <h1>The Legend of Zelda</h1>',
        steps: [
          { after: '<title>Hyrule</title>', insert: '\n  <link rel="icon" href="triforce-icon.png">', preview: true, caption: 'A link tag with <code>rel="icon"</code> inside the head.',
            pop: { kind: 'why', side: 'right', title: 'Bold and simple wins', text: 'A favicon is <b>really small</b>. Icons and simple shapes stay clear. A detailed photo becomes a blur.' } }
        ] },

      { title: 'Get a picture the right way',
        desc: 'Walks through finding a royalty-free picture, saving it as a real file, and using it in your page. Mostly popups, with one line of code at the end.',
        facts: [['Find', 'royalty-free sites such as Unsplash, Pexels, Pixabay'], ['Save', 'right-click, then Save image as'], ['Avoid', 'Copy image and Copy image address']],
        intro: 'Before the tag, you need a picture you are allowed to use.', outro: 'Find it, save it, upload it, then write the tag.',
        base: P + '\n  <h1>Derry</h1>',
        steps: [
          { insert: '', preview: false, hold: 150, caption: 'Step 1: find a picture you are <b>allowed</b> to use.',
            pop: { kind: 'rule', side: 'mid', tag: 'FIND IT', title: 'Royalty free sites', text: 'Unsplash, Pexels and Pixabay show the rules next to each picture. <b>Read them.</b>' } },
          { insert: '', preview: false, hold: 150, caption: 'Step 2: right-click the picture and save it as a file.',
            pop: { kind: 'key', side: 'mid', tag: 'SAVE IT', title: 'Choose &ldquo;Save image as&rdquo;', text: 'Not <b>Copy image</b> (for Docs and Slides) and not <b>Copy image address</b> (the picture lives on someone else’s site).' } },
          { insert: '\n  <img src="balloon.png" alt="A red balloon">', preview: true, caption: 'Step 3: upload it, then use its address in <code>src</code>.' }
        ] }
    ]
  });
})();
