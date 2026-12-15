/* Lesson 5.4: Pseudo-classes and transitions. :hover, :focus, :active, what can change, the transition property in every form, where it goes. Theme: Springwood.
   The stage forces :hover / :focus / :active on for a few seconds (step.hover) and draws a mouse pointer, then steps CSS transitions frame by frame. */
(function () {
  var V = window.VID;
  var SLOW = { intro: 1800, lead: 700, pause: 800, hold: 1800, tail: 8500, scale: 0.6, typos: 0 };
  function PG(body) { return V.page('Springwood') + body + '\n</body>\n</html>'; }
  function css(o) { return Object.assign({ mode: 'css', file: 'style.css', suffix: '', timing: SLOW }, o); }
  function pt(at, sub, label, t, d) { return { at: at, sub: sub, label: label, t: t || 400, d: d || 2600 }; }
  function vw(sel, label, t, d) { return { target: 'view', sel: sel, label: label, t: t || 3100, d: d || 2400 }; }
  var LINK = 'https://www.wikipedia.org';
  var BTN = '.btn {\n  display: inline-block;\n  background-color: navy;\n  color: white;\n  padding: 12px 24px;\n  border: 3px solid navy;\n  text-decoration: none;\n}\n\n';
  var ONE = PG('\n  <p>Point at the button.</p>\n  <a class="btn" href="' + LINK + '">Hover me</a>');
  function H(sel, state, extra) { return Object.assign({ sel: sel, state: state || 'h', from: 700, dur: 3200 }, extra || {}); }
  V.set('n54', {
    id: 'css-hover', out: 'ist/downloads/videos/css-hover', lesson: 'CSS · LESSON 5.4',
    label: '5.4 Pseudo-classes and Hover Effects', unit: 'Unit 5: Intro to CSS', page: '/ist/unit-8/hover-notes.html',
    max: 150000,
    clips: [
      css({ slug: '1-hover-while-the-mouse-is-on-it', title: ':hover: a style while the mouse is on it',
        desc: 'Adds a :hover rule to a button. The new color shows only while the pointer rests on the button and goes away when the pointer leaves.',
        facts: [['Selector', '.btn:hover'], ['Applies', 'only while the mouse is on the element'], ['Written', 'colon right after the selector, no space']],
        intro: 'A traffic light is not red forever. A pseudo-class style applies only for a moment.',
        outro: ':hover applies while the mouse is on it, and stops when the mouse leaves.',
        recap: ['<code>:hover</code> applies while the <b>mouse is on</b> the element', 'It stops when the pointer leaves', 'It follows the selector with <b>no spaces</b>', 'Nothing changes in your HTML'],
        tryit: 'Write a :hover rule that turns a button crimson.',
        page: ONE, base: BTN,
        steps: [
          { concept: 'A plain button', insert: '', preview: true, hold: 600,
            caption: 'A navy button. It does not react when the mouse moves over it yet.',
            points: [vw('.btn', 'Navy', 500, 2600)] },
          { concept: 'The :hover rule', insert: '.btn:hover {\n  background-color: crimson;\n}', preview: true, hold: 5600,
            hover: H('.btn', 'h'),
            caption: '<code>.btn:hover</code>: the selector, a colon, <code>hover</code>. Watch the pointer: crimson while the mouse is on the button, navy when it leaves.',
            points: [pt('.btn:hover', ':hover', 'A pseudo-class', 400, 3000), vw('.btn', 'Crimson only while hovered', 3600, 3200)],
            pop: { kind: 'why', side: 'left', title: 'A style for a moment in time', text: 'The browser watches what the user is doing. <b>Nothing changes in your HTML.</b>', delay: 1200 } }
        ] }),

      css({ slug: '2-focus-when-it-is-selected', title: ':focus: when an element is selected',
        desc: 'Adds a :focus rule to a link. It applies when the link is reached with the Tab key or clicked into, so keyboard users can see where they are.',
        facts: [['Selector', '.btn:focus'], ['Applies', 'when selected by click or Tab'], ['Good for', 'keyboard users']],
        intro: 'Press Tab on a page and the focus jumps from link to link. :focus styles that moment.',
        outro: ':focus applies while the element is selected.',
        recap: ['<code>:focus</code> applies while an element is <b>selected</b>', 'Reached with the <b>Tab key</b> or clicked into', 'Shows keyboard users where they are', 'It does not need a mouse'],
        tryit: 'Add a :focus rule and press Tab to see it.',
        page: ONE, base: BTN,
        steps: [
          { concept: 'Tab to the button', insert: '', preview: true, hold: 600,
            caption: 'The button is not selected. Nothing special shows.',
            points: [vw('.btn', 'Not selected', 500, 2600)] },
          { concept: 'The :focus rule', insert: '.btn:focus {\n  background-color: gold;\n  color: black;\n}', preview: true, hold: 5600,
            hover: H('.btn', 'f'),
            caption: '<code>.btn:focus</code>. Now press Tab to reach the button: it turns gold and black while it has focus.',
            points: [pt('.btn:focus', ':focus', 'Selected, not hovered', 400, 3000), vw('.btn', 'Focused: gold', 3600, 3200)],
            pop: { kind: 'tip', side: 'left', title: 'Tab key or a click', text: 'An element has focus when it is <b>clicked into</b> or reached with <b>Tab</b>. Great for accessibility.', delay: 1200 } }
        ] }),

      css({ slug: '3-active-while-it-is-pressed', title: ':active: while it is being clicked',
        desc: 'Adds an :active rule to a button. It applies for the split second the button is pressed down.',
        facts: [['Selector', '.btn:active'], ['Applies', 'while the button is pressed'], ['Length', 'a split second']],
        intro: 'There is a third state: the instant the mouse button goes down.',
        outro: ':active applies while the element is being pressed.',
        recap: ['<code>:active</code> applies while the element is <b>being clicked</b>', 'Only for the moment the mouse is held down', 'Makes a button feel pressed', 'Often a darker shade'],
        tryit: 'Add an :active rule and press and hold the button.',
        page: ONE, base: BTN,
        steps: [
          { concept: 'The :active rule', insert: '.btn:active {\n  background-color: darkred;\n}', preview: true, hold: 5600,
            hover: H('.btn', 'a'),
            caption: '<code>.btn:active</code>. While the mouse button is held down on the button, it turns dark red.',
            points: [pt('.btn:active', ':active', 'While pressed', 400, 3000), vw('.btn', 'Pressed: dark red', 3600, 3200)],
            pop: { kind: 'why', side: 'left', title: 'A split second', text: 'It applies only while the button is <b>held down</b>, so the button feels like it was pressed.', delay: 1200 } }
        ] }),

      css({ slug: '4-hover-focus-and-active-on-one-button', title: ':hover, :focus and :active on one button',
        desc: 'Builds all three states on the same button, one rule at a time: hover turns it crimson, focus turns it gold, active turns it dark red.',
        facts: [[':hover', 'the mouse is on it'], [':focus', 'it is selected'], [':active', 'it is being clicked']],
        intro: 'A button has three moments. Style each one.',
        outro: 'Hover, focus and active: three states, three rules.',
        recap: ['<code>:hover</code> = mouse on it', '<code>:focus</code> = selected by click or Tab', '<code>:active</code> = being pressed', 'Each is its own rule'],
        tryit: 'Style all three states of a button.',
        page: ONE, base: BTN,
        steps: [
          { concept: ':hover', insert: '.btn:hover {\n  background-color: crimson;\n}', preview: true, hold: 5200, hover: H('.btn', 'h', { dur: 2800 }),
            caption: 'First, <code>:hover</code>: crimson.',
            points: [pt('.btn:hover', ':hover', 'The mouse is on it', 400, 2400), vw('.btn', 'Crimson', 3200, 2800)] },
          { concept: ':focus', insert: '\n\n.btn:focus {\n  background-color: gold;\n  color: black;\n}', preview: true, hold: 5200, hover: H('.btn', 'f', { dur: 2800 }),
            caption: 'Then <code>:focus</code>: gold.',
            points: [pt('.btn:focus', ':focus', 'Selected', 400, 2400), vw('.btn', 'Gold', 3200, 2800)] },
          { concept: ':active', insert: '\n\n.btn:active {\n  background-color: darkred;\n}', preview: true, hold: 5200, hover: H('.btn', 'a', { dur: 2800 }),
            caption: 'And <code>:active</code>: dark red.',
            points: [pt('.btn:active', ':active', 'Pressed', 400, 2400), vw('.btn', 'Dark red', 3200, 2800)],
            pop: { kind: 'key', side: 'left', tag: 'THREE STATES', title: 'Mouse on, selected, pressed', text: 'These three <b>pseudo-classes</b> cannot go inline. They live in a style block or a stylesheet.', delay: 1000 } }
        ] }),

      css({ slug: '5-hover-on-paragraphs-lists-and-pictures', title: ':hover on other tags: paragraphs, list items and pictures',
        desc: 'Shows :hover is not just for links: a paragraph gets a pale background, a list item changes color and a picture gets a border.',
        facts: [['p:hover', 'background-color'], ['li:hover', 'color'], ['img:hover', 'border']],
        intro: 'Links and buttons are not the only things that can react to the mouse.',
        outro: 'Any element can have a :hover rule.',
        recap: ['<code>p:hover</code>, <code>li:hover</code> and <code>img:hover</code> all work', 'Any tag can have a :hover rule', 'Use different properties for different looks', 'Same colon, no spaces'],
        tryit: 'Add a :hover rule to a paragraph, a list item and a picture.',
        page: PG('\n  <p>Hover over this paragraph.</p>\n  <ul>\n    <li>Hover over this list item</li>\n    <li>Another list item</li>\n  </ul>\n  <img src="bell.png" alt="A school bell" style="width: 60px; border: 4px solid white;">'),
        base: '',
        steps: [
          { concept: 'p:hover', insert: 'p:hover {\n  background-color: lightyellow;\n}', preview: true, hold: 5000, hover: H('p', 'h', { dur: 2600 }),
            caption: 'A paragraph that lights up under the mouse.',
            points: [pt('p:hover', 'p:hover', 'A paragraph', 400, 2400), vw('p', 'Pale yellow', 3200, 2400)] },
          { concept: 'li:hover', insert: '\n\nli:hover {\n  color: crimson;\n}', preview: true, hold: 5000, hover: H('li', 'h', { dur: 2600 }),
            caption: 'A list item that changes color.',
            points: [pt('li:hover', 'li:hover', 'A list item', 400, 2400), vw('li', 'Crimson', 3200, 2400)] },
          { concept: 'img:hover', insert: '\n\nimg:hover {\n  border: 4px solid gold;\n}', preview: true, hold: 5000, hover: H('img', 'h', { dur: 2600 }),
            caption: 'A picture that gets a gold border.',
            points: [pt('img:hover', 'img:hover', 'A picture', 400, 2400), vw('img', 'Gold border', 3200, 2400)],
            pop: { kind: 'tip', side: 'left', title: 'Any tag', text: 'If the mouse can rest on it, it can have a <code>:hover</code> rule.', delay: 1000 } }
        ] }),

      css({ slug: '6-what-can-change-on-hover', title: 'What can change on hover: color, background, border, underline',
        desc: 'Four buttons, each with a different :hover change: the letter color, the background, the border and an underline.',
        facts: [['color', 'the letters'], ['background-color', 'the fill'], ['border', 'the frame'], ['text-decoration', 'an underline']],
        intro: 'A hover rule can change any style. Here are four common ones.',
        outro: 'Any property you know can go inside a :hover rule.',
        recap: ['<code>color</code> changes the letters', '<code>background-color</code> changes the fill', '<code>border</code> changes the frame', '<code>text-decoration: underline</code> adds a line'],
        tryit: 'Make four buttons that each change a different property on hover.',
        page: PG('\n  <a class="btn b1" href="' + LINK + '">Letters</a>\n  <a class="btn b2" href="' + LINK + '">Fill</a>\n  <a class="btn b3" href="' + LINK + '">Frame</a>\n  <a class="btn b4" href="' + LINK + '">Line</a>'),
        base: BTN,
        steps: [
          { concept: 'color', insert: '.b1:hover {\n  color: gold;\n}', preview: true, hold: 5000, hover: H('.b1', 'h', { dur: 2600 }),
            caption: 'The <b>letters</b> change: <code>color: gold;</code>.',
            points: [pt('.b1:hover', 'color: gold;', 'Letter color', 400, 2400), vw('.b1', 'Gold letters', 3200, 2400)] },
          { concept: 'background-color', insert: '\n\n.b2:hover {\n  background-color: crimson;\n}', preview: true, hold: 5000, hover: H('.b2', 'h', { dur: 2600 }),
            caption: 'The <b>fill</b> changes: <code>background-color</code>.',
            points: [pt('.b2:hover', 'background-color: crimson;', 'Fill color', 400, 2400), vw('.b2', 'Crimson', 3200, 2400)] },
          { concept: 'border', insert: '\n\n.b3:hover {\n  border: 3px solid gold;\n}', preview: true, hold: 5000, hover: H('.b3', 'h', { dur: 2600 }),
            caption: 'The <b>frame</b> changes: the border turns gold.',
            points: [pt('.b3:hover', 'border: 3px solid gold;', 'The frame', 400, 2400), vw('.b3', 'Gold frame', 3200, 2400)] },
          { concept: 'text-decoration', insert: '\n\n.b4:hover {\n  text-decoration: underline;\n}', preview: true, hold: 5000, hover: H('.b4', 'h', { dur: 2600 }),
            caption: 'An <b>underline</b> appears: <code>text-decoration: underline;</code>.',
            points: [pt('.b4:hover', 'text-decoration: underline;', 'An underline', 400, 2400), vw('.b4', 'Underlined', 3200, 2400)],
            pop: { kind: 'tip', side: 'left', title: 'Keep the size the same', text: 'Changing the <b>size</b> of a button on hover makes the page jump. Colors and borders (the same width) are safe.', delay: 1000 } }
        ] }),

      css({ slug: '7-transition-snap-versus-glide', title: 'Snap or glide? The transition property',
        desc: 'A hover change with no transition snaps instantly. Adding transition: background-color 0.8s to the normal rule makes the color glide to the new look.',
        facts: [['No transition', 'snaps like a light switch'], ['transition', 'glides like a dimmer'], ['Written', 'transition: property duration;']],
        intro: 'Without a transition a hover change is a light switch. With one, it is a dimmer.',
        outro: 'transition makes a change glide instead of snap.',
        recap: ['No transition: the change is <b>instant</b>', '<code>transition: background-color 0.8s;</code> glides', 'First the <b>property</b>, then the <b>duration</b>', 'It goes on the normal rule'],
        tryit: 'Add a transition so a hover color glides.',
        page: ONE, base: BTN + '.btn:hover {\n  background-color: crimson;\n}',
        steps: [
          { concept: 'Snap', insert: '', preview: true, hold: 5400, hover: H('.btn', 'h', { dur: 2200 }),
            caption: 'With no transition, the color snaps to crimson the instant the mouse arrives and back the instant it leaves.',
            points: [pt('.btn:hover', 'background-color: crimson;', 'No transition: instant', 400, 2800), vw('.btn', 'It snaps', 3400, 2400)] },
          { concept: 'Add transition', after: 'text-decoration: none;', insert: '\n  transition: background-color 0.8s;', preview: true, hold: 6600, hover: H('.btn', 'h', { dur: 3000 }),
            caption: 'Add <code>transition: background-color 0.8s;</code> to the normal rule. Now the color glides in and glides out.',
            points: [pt('transition', 'transition: background-color 0.8s;', 'The glide', 400, 2800), vw('.btn', 'Glides between the two', 3400, 3200)],
            pop: { kind: 'why', side: 'left', title: 'A dimmer instead of a switch', text: 'The browser fills in all the colors between navy and crimson over <b>0.8 seconds</b>.', delay: 1200 } }
        ] }),

      css({ slug: '8-transition-durations-compared', title: 'Transition durations compared: 0s, 0.5s, 1.2s, 2.5s',
        desc: 'Four buttons with the same hover color but four different transition durations, so you can see how the duration changes the speed of the glide.',
        facts: [['0s', 'instant'], ['0.5s', 'quick'], ['1.2s', 'smooth'], ['2.5s', 'slow']],
        intro: 'How long should a glide take? Four buttons race to crimson.',
        outro: 'The duration, in seconds, sets how fast the change happens.',
        recap: ['The duration is written in <b>seconds</b>: <code>0.3s</code>', '<code>0s</code> is instant', '0.2s to 0.5s feels quick and polished', 'Longer feels slow and dramatic'],
        tryit: 'Try 0.3s, 0.8s and 1.5s on three buttons and pick the one that feels right.',
        page: PG('\n  <a class="btn s0" href="' + LINK + '">0s</a>\n  <a class="btn s1" href="' + LINK + '">0.5s</a>\n  <a class="btn s2" href="' + LINK + '">1.2s</a>\n  <a class="btn s3" href="' + LINK + '">2.5s</a>'),
        base: BTN + '.s0 { transition: background-color 0s; }\n.s1 { transition: background-color 0.5s; }\n.s2 { transition: background-color 1.2s; }\n.s3 { transition: background-color 2.5s; }\n\n',
        steps: [
          { concept: 'Four durations', insert: '', preview: true, hold: 600,
            caption: 'Four buttons, each with its own <code>transition</code> duration: 0s, 0.5s, 1.2s and 2.5s.',
            points: [pt('.s0', '0s', 'Instant', 400, 1800), pt('.s1', '0.5s', 'Quick', 2400, 1800), pt('.s2', '1.2s', 'Smooth', 4400, 1800), pt('.s3', '2.5s', 'Slow', 6400, 1800)] },
          { concept: 'One hover rule for all', insert: '.btn:hover {\n  background-color: crimson;\n}', preview: true, hold: 8600, hover: H('.btn', 'h', { from: 900, dur: 4800 }),
            caption: 'One hover rule for all four. Watch them change at different speeds: the left one snaps and the right one drifts.',
            points: [pt('.btn:hover', 'background-color: crimson;', 'Same rule for all four', 400, 2600), vw('.s0', 'Instant', 3400, 1800), vw('.s3', 'Slowest', 5800, 2200)],
            pop: { kind: 'tip', side: 'left', title: 'About 0.3 seconds is a good start', text: 'Fast enough to feel responsive, slow enough to see the glide.', delay: 1400 } }
        ] }),

      css({ slug: '9-transition-all-versus-one-property', title: 'transition: all versus one property',
        desc: 'Two buttons change both color and background on hover. One transitions only the background, so the letters snap while the fill glides. The other uses all, so both glide.',
        facts: [['One property', 'only that one glides'], ['all', 'every changing property glides'], ['Example', 'transition: all 1s;']],
        intro: 'You can name the property that glides. Or say all.',
        outro: 'Name one property, or use all to glide everything that changes.',
        recap: ['Name a property: <b>only that one</b> glides', '<code>all</code>: <b>everything</b> that changes glides', 'The rest of the change is instant', 'Both take a duration'],
        tryit: 'Change two properties on hover and compare transition: all with a single property.',
        page: PG('\n  <a class="btn p1" href="' + LINK + '">One property</a>\n  <a class="btn p2" href="' + LINK + '">all</a>'),
        base: BTN + '.p1 { transition: background-color 1s; }\n.p2 { transition: all 1s; }\n\n',
        steps: [
          { concept: 'Two transitions', insert: '', preview: true, hold: 600,
            caption: 'The first button transitions only <code>background-color</code>. The second uses <code>all</code>.',
            points: [pt('.p1', 'background-color 1s', 'One property', 400, 2800), pt('.p2', 'all 1s', 'Everything', 3400, 2800)] },
          { concept: 'Change two things', insert: '.btn:hover {\n  background-color: crimson;\n  color: gold;\n}', preview: true, hold: 7200, hover: H('.btn', 'h', { from: 900, dur: 3600 }),
            caption: 'On hover, both the fill and the letters change. On the left the fill glides but the letters snap to gold. On the right <b>both</b> glide.',
            points: [pt('.btn:hover', 'color: gold;', 'Two changes', 400, 2600), vw('.p1', 'Letters snap, fill glides', 3400, 2800), vw('.p2', 'Both glide', 6400, 2200)],
            pop: { kind: 'why', side: 'left', title: 'Only the named property glides', text: 'The fill is named, so it glides. The letter <code>color</code> is not named, so it changes <b>instantly</b>.', delay: 1400 } }
        ] }),

      css({ slug: '10-where-the-transition-goes', title: 'Where the transition goes: the normal rule, not the hover rule',
        desc: 'Compares a transition on the normal rule with a transition only on the hover rule. The first glides in and out. The second glides in but snaps back when the mouse leaves.',
        facts: [['Right', 'transition on the normal rule: glides both ways'], ['Wrong', 'transition only on the hover rule: glides in, snaps out'], ['Why', 'the leaving change uses the normal rule']],
        intro: 'This is the part everyone gets wrong. Where does the transition go?',
        outro: 'Put the transition on the normal rule.',
        recap: ['Transition on the <b>normal rule</b>: smooth <b>both</b> ways', 'Transition only on the <b>hover rule</b>: glides in, <b>snaps back</b>', 'The rule that is active decides the speed', 'Normal rule, every time'],
        tryit: 'Put a transition on a hover rule only and watch what happens when the mouse leaves.',
        page: PG('\n  <a class="btn right" href="' + LINK + '">Right</a>\n  <a class="btn wrong" href="' + LINK + '">Wrong</a>'),
        base: BTN,
        steps: [
          { concept: 'Right: normal rule', insert: '.right {\n  transition: background-color 1s;\n}\n\n.right:hover {\n  background-color: crimson;\n}', preview: true, hold: 600,
            caption: 'The first button: the <code>transition</code> is in the <b>normal</b> rule, <code>.right</code>.',
            points: [pt('.right {', 'transition: background-color 1s;', 'On the normal rule', 400, 3000)] },
          { concept: 'Wrong: hover rule only', insert: '\n\n.wrong:hover {\n  background-color: crimson;\n  transition: background-color 1s;\n}', preview: true, hold: 600,
            caption: 'The second button: the <code>transition</code> is <b>only</b> in the hover rule.',
            points: [pt('.wrong:hover', 'transition: background-color 1s;', 'Only on the hover rule', 400, 3000)] },
          { concept: 'Hover both, then leave', insert: '', preview: true, hold: 9000, hover: H('.btn', 'h', { from: 700, dur: 3400 }),
            caption: 'Watch both. Going in, both glide. Coming back out, the first glides, but the second <b>snaps</b> back instantly.',
            points: [vw('.right', 'Glides in and out', 800, 3200), vw('.wrong', 'Glides in, snaps out', 4600, 3400)],
            pop: { kind: 'warn', side: 'left', title: 'Put it on the normal rule', text: 'When the mouse <b>leaves</b>, the hover rule no longer applies. If the transition lived only there, nothing tells the button to glide back.', delay: 1600 } }
        ] }),

      css({ slug: '11-break-it-a-space-before-the-colon', title: 'Break it: a space before the colon',
        desc: 'Writes .btn :hover with a space. That means "something inside .btn that is hovered", so the button itself never changes. Removing the space fixes it.',
        facts: [['Wrong', '.btn :hover (a space)'], ['Right', '.btn:hover'], ['Rule', 'a pseudo-class sticks to the selector']],
        intro: 'The rule is there but the button does not react. Look at the colon.',
        outro: 'A pseudo-class sticks to the selector with no spaces.',
        recap: ['<code>.btn:hover</code> has <b>no space</b>', 'A space changes the meaning completely', 'The rule then matches something <b>inside</b> the button', 'The button itself never changes'],
        tryit: 'Put a space before :hover and see the button stop reacting.',
        page: ONE, base: BTN,
        steps: [
          { concept: 'A space', insert: '.btn :hover {\n  background-color: crimson;\n}', preview: true, hold: 5600, hover: H('.btn', 'h', { dur: 2800 }),
            caption: 'There is a <b>space</b> before the colon. The mouse is on the button, but it does not change.',
            points: [pt('.btn :hover', '.btn :hover', 'A space!', 400, 3000), vw('.btn', 'No change', 3600, 3000)],
            pop: { kind: 'warn', side: 'left', title: 'A space means "inside"', text: '<code>.btn :hover</code> looks for something <b>inside</b> the button that is hovered. There is nothing inside, so it matches nothing.', delay: 1200 } },
          { concept: 'Remove the space', after: '}\n\n.btn ', erase: 1, insert: '', preview: true, hold: 5600, hover: H('.btn', 'h', { dur: 2800 }),
            caption: 'Take the space out: <code>.btn:hover</code>. Now the rule is about the button itself, and it reacts.',
            points: [pt('.btn:hover', '.btn:hover', 'One tight selector', 400, 3000), vw('.btn', 'Crimson on hover', 3600, 3000)],
            pop: { kind: 'rule', side: 'left', title: 'Tag, colon, state, all together', text: 'Selector, colon, state: <code>.btn:hover</code>. No spaces anywhere.', delay: 1200 } }
        ] }),

      css({ slug: '12-a-real-button-normal-hover-and-active', title: 'A real button: normal, hover, active, with a transition',
        desc: 'Builds a finished button: its normal look with a transition, a hover look and an active look, so it glides when you point at it and darkens when you press it.',
        facts: [['Normal rule', 'the look and the transition'], [':hover', 'brighter'], [':active', 'darker']],
        intro: 'Put it all together: one polished button.',
        outro: 'Normal look with the transition, then hover, then active.',
        recap: ['The <b>normal rule</b> holds the look and the <code>transition</code>', '<code>:hover</code> shows a brighter color', '<code>:active</code> shows a darker color', 'Smooth in, smooth out, pressed feels pressed'],
        tryit: 'Build a button with a normal look, a hover look, an active look and a transition.',
        page: ONE, base: '',
        steps: [
          { concept: 'The normal look', insert: '.btn {\n  display: inline-block;\n  background-color: #1B2A4A;\n  color: white;\n  padding: 12px 28px;\n  border: 3px solid #1B2A4A;\n  text-decoration: none;\n  transition: background-color 0.3s;\n}', preview: true,
            caption: 'The normal look, with <code>transition: background-color 0.3s;</code> right here in the normal rule.',
            points: [pt('transition', 'transition: background-color 0.3s;', 'Glide both ways', 400, 3000), vw('.btn', 'The normal button', 3600, 2400)] },
          { concept: 'The hover look', insert: '\n\n.btn:hover {\n  background-color: #3B82F6;\n}', preview: true, hold: 5600, hover: H('.btn', 'h', { dur: 2800 }),
            caption: 'The hover look: a brighter blue. It glides there and back.',
            points: [pt('.btn:hover', 'background-color: #3B82F6;', 'Brighter', 400, 2600), vw('.btn', 'Glides to bright blue', 3200, 2800)] },
          { concept: 'The active look', insert: '\n\n.btn:active {\n  background-color: #0B1220;\n}', preview: true, hold: 5600, hover: H('.btn', 'a', { dur: 2800 }),
            caption: 'The active look: very dark, so the button feels pressed.',
            points: [pt('.btn:active', 'background-color: #0B1220;', 'Darker', 400, 2600), vw('.btn', 'Pressed down', 3200, 2800)],
            pop: { kind: 'why', side: 'left', title: 'A button that feels alive', text: 'Three rules turned a plain link into a button that <b>responds</b> to the mouse.', delay: 1000 } }
        ] }),

      { slug: '13-hover-rules-live-in-a-style-block-or-stylesheet', title: 'Hover rules live in a style block or a stylesheet',
        desc: 'Shows a :hover rule working inside a style block in the head, and explains that pseudo-classes cannot be written inline in a style attribute.',
        facts: [['Works in', 'a style block or an external stylesheet'], ['Cannot', 'go in a style attribute'], ['Why', 'an attribute only holds property: value pairs']],
        intro: 'You have used style attributes. Can :hover go in one? No.',
        outro: 'Pseudo-classes need a real rule, in a style block or a stylesheet.',
        recap: ['<code>:hover</code> is part of a <b>selector</b>', 'A <code>style</code> attribute holds only property: value pairs', 'Use a <b>style block</b> or an <b>external stylesheet</b>', 'One more reason to keep CSS in its own file'],
        tryit: 'Move a hover rule from your stylesheet into a style block and check it still works.',
        base: V.page('Springwood') + '\n  <style>\n    .btn { display: inline-block; background-color: navy; color: white; padding: 12px 24px; text-decoration: none; }\n  </style>\n  <a class="btn" href="' + LINK + '">Hover me</a>',
        timing: SLOW,
        steps: [
          { concept: 'A style block', insert: '', preview: true, hold: 600,
            caption: 'This page keeps its CSS in a <code>style</code> block in the page. The button is navy.',
            points: [pt('<style>', '<style>', 'A style block', 400, 2600), vw('.btn', 'Navy', 3100, 2400)] },
          { concept: 'Add the hover rule', after: 'text-decoration: none; }', insert: '\n    .btn:hover { background-color: crimson; }', preview: true, hold: 5600, hover: H('.btn', 'h', { dur: 2800 }),
            caption: 'Add <code>.btn:hover</code> in the same block. It works: crimson while the mouse is on it.',
            points: [pt('.btn:hover', '.btn:hover', 'A real rule', 400, 2800), vw('.btn', 'Crimson on hover', 3300, 3000)],
            pop: { kind: 'warn', side: 'left', title: 'Not inline', text: 'You cannot write <code>:hover</code> in a <code>style=""</code> attribute. An attribute holds only property: value pairs, not selectors.', delay: 1200 } }
        ] }
    ]
  });
})();
