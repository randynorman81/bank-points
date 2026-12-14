/* PILOT: Lesson 3.6 Borders as longer videos (about 1 to 1.5 minutes) with a concept list.
   The 20-second set (clips-l36.js) stays on the site until the teacher approves this one. */
(function () {
  var V = window.VID, P = V.page('Bayside High');
  var SLOW = { intro: 1500, lead: 600, pause: 500, hold: 1500, tail: 2600, scale: 0.9, typos: 1 };
  V.set('p36', {
    id: 'html-borders-long', out: 'ist/downloads/videos/html-borders-long', max: 120000, lesson: 'HTML · LESSON 3.6',
    label: '3.6 Borders (longer videos, pilot)', unit: 'Unit 3: Web Design, HTML', page: '/ist/unit-6/borders-notes.html',
    clips: [
      { title: 'Borders from scratch',
        desc: 'Builds a border on a Bayside High door sign one part at a time (thickness, style, color), tries all six border styles, and then breaks the border on purpose to see why the style word matters.',
        facts: [['Property', 'border'], ['Three parts', 'thickness, style, color, in that order'], ['Styles', 'solid dashed dotted double groove ridge'], ['Bug', 'no style word means no border']],
        intro: 'A border is a line around an element. Build one, one part at a time.', outro: 'Thickness, style, color. And never forget the style word.',
        base: P + '\n  <p>Principal Belding office</p>', codeSize: 16, timing: SLOW,
        steps: [
          { concept: 'What a border is', insert: '', preview: false, hold: 300,
            caption: 'Here is the sign for Principal Belding’s office. It has no frame yet.',
            pop: { kind: 'rule', side: 'right', title: 'A border has three parts', text: '<b>Thickness</b>, then <b>style</b>, then <b>color</b>, always in that order. We will add them one at a time.', dur: 5200 } },
          { concept: 'Thickness', after: '<p', insert: ' style="border: 4px', preview: false,
            caption: 'Use the style shell from 3.2. Then <code>border</code>, a colon, and the first part: how thick, in pixels.',
            pop: { kind: 'tip', side: 'right', title: 'Bigger number, thicker line', text: '<code>1px</code> is a hairline. <code>4px</code> is easy to see. Write the number and <code>px</code> together.', dur: 4600 } },
          { concept: 'Style', insert: ' solid', preview: false,
            caption: 'The middle part is the style. <code>solid</code> is one unbroken line.' },
          { concept: 'Color', insert: ' navy;"', preview: true,
            caption: 'Last, the color, then a semicolon and the closing quote. The frame appears.',
            pop: { kind: 'rule', side: 'right', title: 'Same order every time', text: '<code>border: 4px solid navy;</code><br>thickness, style, color.', dur: 4200 } },

          { concept: 'The six styles', after: 'border: 4px solid', erase: 5, insert: 'dashed', preview: true,
            caption: 'Change only the middle word. <code>dashed</code> is a row of dashes, good for coupons.' },
          { after: 'border: 4px dashed', erase: 6, insert: 'dotted', preview: true, caption: '<code>dotted</code> is a row of dots. Softer and more playful.' },
          { after: 'border: 4px dotted', erase: 6, insert: 'double', preview: true, caption: '<code>double</code> draws two parallel lines. Think certificates.' },
          { after: 'border: 4px double', erase: 6, insert: 'groove', preview: true, caption: '<code>groove</code> looks carved into the page.' },
          { after: 'border: 4px groove', erase: 6, insert: 'ridge', preview: true, caption: '<code>ridge</code> looks raised off the page, like a button.',
            pop: { kind: 'warn', side: 'right', title: 'Thick enough?', text: '<code>double</code>, <code>groove</code> and <code>ridge</code> need <b>at least 3px</b>. At 1px they just look like a plain line.', dur: 5000 } },

          { concept: 'Break it: no style word', after: 'border: 4px ridge', erase: 6, insert: '', preview: true,
            caption: 'Now break it. Delete the style word and look at the page.',
            pop: { kind: 'warn', side: 'right', title: 'The border disappeared', text: 'No style word, <b>no border</b>. The browser needs it more than the other two parts.', dur: 4800 } },
          { after: 'border: 4px', insert: ' solid', preview: true,
            caption: 'Put a style word back. The frame is back.' }
        ] },

      { title: 'One side at a time and the Wanted poster',
        desc: 'Frames just one side with border-bottom and border-left, adds color and size from earlier lessons, and finishes a Wanted poster with a ridge frame around the reward.',
        facts: [['Properties', 'border-top border-right border-bottom border-left'], ['Idea', 'same three parts, one side only'], ['Together', 'color, text-align and borders chain in one style']],
        intro: 'Sometimes you want a line on just one side. Then we build a poster.', outro: 'border is all four sides. The side names are just one. Same three parts.',
        base: P + '\n  <h1>WANTED</h1>\n  <p>Last seen at The Max</p>\n  <h2>Reward: $5</h2>', codeSize: 12.5, timing: SLOW,
        steps: [
          { concept: 'Border-bottom', after: '<h1', insert: ' style="border-bottom: 4px solid navy;"', preview: true,
            caption: 'Same three parts, but the property name says which side: <code>border-bottom</code>.',
            pop: { kind: 'why', side: 'right', title: 'Underline a headline', text: 'Like a newspaper. Only the bottom edge gets the line. <code>border-top</code>, <code>-right</code> and <code>-left</code> work the same way.', dur: 5200 } },
          { concept: 'Border-left', after: '<p', insert: ' style="border-left: 6px solid gold;"', preview: true,
            caption: 'A bar on the left side, like a quote.',
            pop: { kind: 'tip', side: 'right', title: 'Three popular uses', text: 'Underline a heading. A quote bar on the left. A divider line with <code>border-top</code>.', dur: 4600 } },
          { concept: 'Color and size', after: '<h1 style="', insert: 'color: maroon; text-align: center; ', preview: true,
            caption: 'Borders chain with what you already know: color from 3.2, alignment from 3.3.' },
          { after: 'border-bottom: 4px solid', erase: 5, insert: 'double', preview: true,
            caption: 'Swap the style to <code>double</code> for a more official look.' },
          { concept: 'Frame all four sides', after: '<h2', insert: ' style="background-color: tan; border: 6px ridge brown;"', preview: true,
            caption: 'For the reward, frame all four sides with a ridge and a tan background.',
            pop: { kind: 'rule', side: 'right', title: 'border versus border-bottom', text: '<code>border</code> is <b>all four sides</b>. <code>border-bottom</code> is <b>one side</b>. Do not use both on the same element unless you want one side to be different.', dur: 6200 } }
        ] }
    ]
  });
})();
