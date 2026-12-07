/* TAG STORM lesson data and settings rules, shared by the game (index.html), the teacher page (teacher.html)
   and the server (netlify/functions/tagstorm.js). */
(function (root) {
  'use strict';
      const HTML_PACKS = {
        basics: {
          name: 'HTML5 Basics & Text',
          catLabel: 'HTML Basics',
          valid: [
            { code: '<h1>Welcome</h1>', cat: 'HTML Basics' },
            { code: '<p>Hello World</p>', cat: 'HTML Basics' },
            { code: '<strong>Important</strong>', cat: 'HTML Basics' },
            { code: '<em>Emphasis</em>', cat: 'HTML Basics' },
            { code: '<h2>Subheading</h2>', cat: 'HTML Basics' },
            { code: '<br>', cat: 'HTML Basics' },
            { code: '<hr>', cat: 'HTML Basics' },
            { code: '<!-- HTML note -->', cat: 'HTML Basics' },
            { code: '<span class="hi">Hi</span>', cat: 'HTML Basics' }
          ],
          broken: [
            { code: '<h1>Title</h2>', reason: 'Mismatched closing tag: <h1> must close with </h1>, not </h2>.' },
            { code: '<p>Hello<p>', reason: 'Missing slash in closing tag: should end with </p>.' },
            { code: '</br>', reason: '<br> is a void element and never uses a closing </br> tag.' },
            { code: '<h7>Tiny Title</h7>', reason: 'HTML headings only go from <h1> to <h6>—there is no <h7>.' },
            { code: '<b><i>Mix</b></i>', reason: 'Improper nesting: close inner <i> before closing outer <b>.' },
            { code: '<!- broken comment ->', reason: 'HTML comments require two dashes on each side: <!-- ... -->.' }
          ]
        },
        links_images: {
          name: 'Links & Accessible Images',
          catLabel: 'Links & Images',
          valid: [
            { code: '<a href="about.html">About</a>', cat: 'Links & Images' },
            { code: '<a href="#top">Back Up</a>', cat: 'Links & Images' },
            { code: '<img src="cat.jpg" alt="Cat">', cat: 'Links & Images' },
            { code: '<a href="mailto:a@b.edu">Mail</a>', cat: 'Links & Images' },
            { code: '<figure><figcaption>Art</figcaption></figure>', cat: 'Links & Images' },
            { code: '<a href="https://w3.org" target="_blank">W3</a>', cat: 'Links & Images' }
          ],
          broken: [
            { code: '<a herf="index.html">Home</a>', reason: 'Typo in attribute: links use href, not herf.' },
            { code: '<img scr="logo.png" alt="Logo">', reason: 'Typo in attribute: images use src, not scr.' },
            { code: '<img src="dog.png"></img>', reason: '<img> is a void element and cannot have a closing </img> tag.' },
            { code: '<img src="hero.jpg">', reason: 'Accessibility bug: informative <img> tags require an alt attribute.' },
            { code: '<a src="page.html">Go</a>', reason: 'Anchor tags use href for URLs, not src.' },
            { code: '<link href="home.html">Home</link>', reason: 'Clickable page links use <a>, not <link>.' }
          ]
        },
        lists_tables: {
          name: 'Lists & Data Tables',
          catLabel: 'Lists & Tables',
          valid: [
            { code: '<ul><li>Item 1</li></ul>', cat: 'Lists & Tables' },
            { code: '<ol><li>Step 1</li></ol>', cat: 'Lists & Tables' },
            { code: '<tr><th>Name</th><th>Grade</th></tr>', cat: 'Lists & Tables' },
            { code: '<tr><td>Ada</td><td>A+</td></tr>', cat: 'Lists & Tables' },
            { code: '<thead><tr><th>ID</th></tr></thead>', cat: 'Lists & Tables' },
            { code: '<caption>Fall Schedule</caption>', cat: 'Lists & Tables' }
          ],
          broken: [
            { code: '<ul><p>Bullet</p></ul>', reason: 'Only <li> elements are valid direct children of <ul> or <ol>.' },
            { code: '<td><tr>Data</tr></td>', reason: 'Inverted nesting: table cells <td> belong inside rows <tr>.' },
            { code: '<ol><li>First</ol>', reason: 'Unclosed <li> inside <ol>—always close </li>.' },
            { code: '<list><li>One</li></list>', reason: 'There is no <list> tag in HTML; use <ul> or <ol>.' },
            { code: '<table><td>Cell</td></table>', reason: 'Table cells must be wrapped inside a <tr> row element.' }
          ]
        },
        forms: {
          name: 'Forms & Inputs',
          catLabel: 'Forms',
          valid: [
            { code: '<form action="/login" method="post">', cat: 'Forms' },
            { code: '<label for="email">Email</label>', cat: 'Forms' },
            { code: '<input id="email" type="email" required>', cat: 'Forms' },
            { code: '<button type="submit">Send</button>', cat: 'Forms' },
            { code: '<textarea name="bio"></textarea>', cat: 'Forms' },
            { code: '<select><option value="1">One</option></select>', cat: 'Forms' }
          ],
          broken: [
            { code: '<input type="text"></input>', reason: '<input> is a void element and must not have a closing </input>.' },
            { code: '<form href="/submit">', reason: 'Forms send data using action="...", not href.' },
            { code: '<button href="next.html">Next</button>', reason: 'Buttons do not use href; use an <a> tag for navigation.' },
            { code: '<input type="email" require>', reason: 'Boolean validation attribute is spelled required, not require.' },
            { code: '<label to="user">User</label>', reason: 'Labels connect to input IDs using for="...", not to.' }
          ]
        },
        semantic: {
          name: 'Semantic HTML5 Landmarks',
          catLabel: 'Semantic HTML5',
          valid: [
            { code: '<header><h1>Site</h1></header>', cat: 'Semantic HTML5' },
            { code: '<nav><a href="/">Home</a></nav>', cat: 'Semantic HTML5' },
            { code: '<main><article>Post</article></main>', cat: 'Semantic HTML5' },
            { code: '<section><h2>FAQ</h2></section>', cat: 'Semantic HTML5' },
            { code: '<aside>Sidebar</aside>', cat: 'Semantic HTML5' },
            { code: '<footer>&copy; 2026</footer>', cat: 'Semantic HTML5' }
          ],
          broken: [
            { code: '<header>Logo<header>', reason: 'Missing slash on closing tag: should end with </header>.' },
            { code: '<footer/>Copyright', reason: '<footer> is a container element, not self-closing.' },
            { code: '<navs><a href="/">Home</a></navs>', reason: 'The HTML5 landmark is singular <nav>, not <navs>.' },
            { code: '<article><section></article></section>', reason: 'Overlapping tags: close <section> before closing <article>.' },
            { code: '<main-body>Content</main-body>', reason: 'Use the standard HTML5 landmark <main> instead of <main-body>.' }
          ]
        },
        css_styles: {
          name: 'CSS Styles & Selectors',
          catLabel: 'CSS Styles',
          valid: [
            { code: 'color: #38bdf8;', cat: 'CSS Styles' },
            { code: 'display: flex;', cat: 'CSS Styles' },
            { code: '.card { padding: 16px; }', cat: 'CSS Styles' },
            { code: '#hero { margin: 0 auto; }', cat: 'CSS Styles' },
            { code: 'background-color: navy;', cat: 'CSS Styles' },
            { code: 'font-weight: 700;', cat: 'CSS Styles' },
            { code: 'gap: 12px;', cat: 'CSS Styles' },
            { code: 'border-radius: 8px;', cat: 'CSS Styles' }
          ],
          broken: [
            { code: 'colour: red;', reason: 'CSS uses US spelling: write color: red;, not colour.' },
            { code: 'padding: 16 px;', reason: 'Do not put a space between a number and its CSS unit (16px).' },
            { code: 'display = flex;', reason: 'CSS declarations use a colon (:), not an equals sign (=).' },
            { code: 'font-size: 16;', reason: 'Non-zero CSS lengths require a unit like 16px or 1rem.' },
            { code: 'background-color #000;', reason: 'Missing colon (:) between CSS property and value.' },
            { code: '.btn { color: white', reason: 'Missing closing curly brace } in CSS rule.' }
          ]
        }
      };

      const BUILD_BLUEPRINTS = [
        {
          title: 'Build a Semantic Hero Section',
          packs: ['semantic', 'basics'],
          steps: ['<header>', '  <h1>Web 101</h1>', '  <p>Build the web.</p>', '</header>']
        },
        {
          title: 'Build an Accessible Image Figure',
          packs: ['links_images', 'basics'],
          steps: ['<figure>', '  <img src="lab.jpg" alt="Lab">', '  <figcaption>Web Lab</figcaption>', '</figure>']
        },
        {
          title: 'Build a Navigation Menu',
          packs: ['semantic', 'lists_tables', 'links_images'],
          steps: ['<nav>', '  <ul>', '    <li><a href="/">Home</a></li>', '  </ul></nav>']
        },
        {
          title: 'Build an Accessible Form Field',
          packs: ['forms'],
          steps: ['<form action="/go">', '  <label for="u">User</label>', '  <input id="u" type="text">', '</form>']
        },
        {
          title: 'Build a Flexbox CSS Card Rule',
          packs: ['css_styles'],
          steps: ['.card {', '  display: flex;', '  gap: 12px;', '}']
        }
      ];

      const ARENA_THEMES = {
        cyber:   { label: 'Cyber Neon',   bg: '#050814', top: '#22d3ee', grid: 'rgba(30, 41, 59, 0.35)' },
        matrix:  { label: 'Matrix Dev',   bg: '#020b05', top: '#4ade80', grid: 'rgba(34, 197, 94, 0.16)' },
        synth:   { label: 'Synthwave',    bg: '#130522', top: '#f472b6', grid: 'rgba(244, 114, 182, 0.18)' },
        crimson: { label: 'Varsity Gold', bg: '#14060b', top: '#fbbf24', grid: 'rgba(251, 113, 133, 0.16)' },
        slate:   { label: 'Classroom',    bg: '#0f172a', top: '#38bdf8', grid: 'rgba(148, 163, 184, 0.2)' }
      };

  const defaults = () => ({
    open: true, title: 'TAG STORM', message: '',
    packs: Object.keys(HTML_PACKS), off: [], offTags: [], offAttrs: [], offProps: [], offValues: [], customValid: [], customBroken: [], customOnly: false, topics: [], picked: [],
    modes: { VALID: true, CATEGORY: true, BUILD: true, BOSS: true },
    theme: 'cyber', speedMult: 1.0, diffLock: 'unlock',
    ecEnabled: true, ecFreshmanMax: 5, ecDeansMax: 10, ecInsaneMax: 15
  });

  /* the HTML tag names a snippet uses */
  const tagsIn = (code) => Array.from(new Set((String(code).match(/<\/?[a-zA-Z][a-zA-Z0-9-]*/g) || []).map((t) => t.replace(/[<\/]/g, '').toLowerCase())));
  /* attributes: the name before = in every opening tag, e.g. class, href, src, alt, style */
  const attrsIn = (code) => Array.from(new Set((String(code).match(/<[a-zA-Z][^>]*>/g) || []).flatMap((tag) => (tag.match(/\s[a-zA-Z][a-zA-Z0-9-]*\s*=/g) || []).map((a) => a.replace(/[\s=]/g, '').toLowerCase()))));
  /* the CSS declarations in a snippet, for properties and values: the style="..." attribute text, or the inside of a plain CSS rule */
  const styleTextsIn = (code) => {
    const c = String(code);
    if (c.indexOf('<') > -1) return (c.match(/styles*=s*("[^"]*"|'[^']*')/gi) || []).map((s) => s.replace(/^styles*=s*/i, '').slice(1, -1));
    if (c.indexOf('{') > -1) return [c.slice(c.indexOf('{') + 1).split('}')[0]];
    return /;s*$/.test(c) ? [c] : [];
  };
  /* CSS properties: the name before a colon, e.g. color, font-size */
  const propsIn = (code) => Array.from(new Set(styleTextsIn(code).flatMap((s) => (s.match(/[a-zA-Z-]+\s*:/g) || []).map((p) => p.replace(/\s*:$/, '').toLowerCase()))));
  /* CSS values: the words after a colon, e.g. red, center, 20px, bold */
  const valuesIn = (code) => Array.from(new Set(styleTextsIn(code).flatMap((s) => (s.match(/:[^;]*/g) || []).flatMap((d) => d.slice(1).trim().split(/\s+/).map((v) => v.replace(/[;!]/g, '').toLowerCase()).filter(Boolean)))));
  /* a tag, attribute, property or value is used when the teacher has selected it.
     Older settings that only have the off-lists still work: everything not turned off is used. */
  const isUsed = (cfg, kind, item) => {
    const list = cfg && cfg['use' + kind];
    if (Array.isArray(list)) return list.indexOf(item) > -1;
    const off = (cfg && cfg['off' + kind]) || [];
    return off.indexOf(item) < 0;
  };
  const blockers = (cfg, code) => {
    const out = [];
    tagsIn(code).forEach((t) => { if (!isUsed(cfg, 'Tags', t)) out.push('<' + t + '>'); });
    attrsIn(code).forEach((a) => { if (!isUsed(cfg, 'Attrs', a)) out.push(a + ' attribute'); });
    propsIn(code).forEach((p) => { if (!isUsed(cfg, 'Props', p)) out.push(p + ' property'); });
    valuesIn(code).forEach((v) => { if (!isUsed(cfg, 'Values', v)) out.push('value ' + v); });
    return out;
  };
  /* how a snippet is SHOWN: nested code goes on separate indented lines. Only line breaks and indents are added,
     so a broken line keeps its bug. The stored snippet stays the one-line version. */
  const BOX = 'html|head|body|div|ul|ol|table|thead|tbody|tr|form|nav|select|style|main|header|footer|section';
  const BLOCK = new RegExp('^<(?:' + BOX + '|p|h[1-6]|li|td|th|title|link|meta|script|hr|img|input|label|button|textarea|option|a)\\b', 'i');
  const VOIDS = /^<(?:br|hr|img|input|link|meta|!)/i;
  const pad = (list) => list.map((l) => '    ' + l);
  /* split into the top-level pieces: whole elements and runs of text */
  const pieces = (s) => {
    const out = []; let cur = '', depth = 0;
    (s.match(/<[^<>]*>?|[^<]+/g) || []).forEach((t) => {
      cur += t;
      if (t.charAt(0) === '<') {
        if (/^<[\/\\]/.test(t)) depth--; else if (!VOIDS.test(t)) depth++;
      }
      if (depth <= 0) { out.push(cur); cur = ''; depth = 0; }
    });
    if (cur) out.push(cur);
    return out;
  };
  const cssLines = (s) => {
    const m = /^([^<>{}();:=]+?)\s*([{(])\s*([^{}]*?)\s*([})]?)$/.exec(s);
    if (!m || !m[3]) return null;
    return [m[1] + ' ' + m[2]].concat(pad(m[3].split(/;\s*(?=\S)/).map((d, i, a) => (i < a.length - 1 ? d + ';' : d))), m[4] ? [m[4]] : []);
  };
  const layout = (s) => {
    const css = cssLines(s);
    if (css) return css;
    const open = new RegExp('^(?:<(' + BOX + ')(?:\\s[^<>]*)?>|<(' + BOX + ')\\s+(?=<)|(' + BOX + ')>)', 'i').exec(s);
    if (open) {
      const name = (open[1] || open[2] || open[3]).toLowerCase();
      let rest = s.slice(open[0].length), close = '';
      const c = /(?:<[\/\\]?[a-z0-9]+>?|\/[a-z0-9]+>)$/i.exec(rest);
      if (c) {
        const n = c[0].replace(/[<>\/\\]/g, ''), before = rest.slice(0, c.index);
        const opened = (before.match(new RegExp('<' + n + '\\b', 'gi')) || []).length, shut = (before.match(new RegExp('</' + n + '\\b', 'gi')) || []).length;
        if (opened <= shut || n.toLowerCase() === name) { close = c[0]; rest = before; }
      }
      const css2 = name === 'style' ? cssLines(rest.trim()) : null;
      if (css2 || rest.indexOf('<') > -1) {
        const inner = css2 || [].concat.apply([], pieces(rest).map(layout));
        return [open[0].trim()].concat(pad(inner), close ? [close] : []);
      }
      return [s];
    }
    const p = pieces(s);
    if (p.length > 1 && p.every((x) => BLOCK.test(x))) return [].concat.apply([], p.map(layout));
    return [s];
  };
  const pretty = (code) => layout(String(code)).join('\n');

  /* picked = the example lines the teacher chose (see examples.js). topicData = the teacher's own topics that are
     turned on (the server and the teacher page fill it in from cfg.topics). When there is either one, the game plays
     exactly those lines and nothing built in. */
  function bank(cfg) {
    const mine = cfg.topicData || [];
    const own = {}; (cfg.ownData || []).forEach((e) => { own[e.code] = e; });   /* examples the teacher typed */
    const picked = root.TAGSTORM.example ? (cfg.picked || []).map((c) => own[c] || root.TAGSTORM.example(c)).filter(Boolean) : [];
    if (mine.length || picked.length) {
      const valid = [], broken = [];
      picked.forEach((e) => (e.ok ? valid.push({ code: e.code, cat: e.cat, pack: 'custom' }) : broken.push({ code: e.code, reason: e.reason, cat: e.cat, pack: 'custom' })));
      mine.forEach((t) => {
        valid.push(...t.valid.map((code) => ({ code, cat: t.name, pack: 'custom' })));
        broken.push(...t.broken.map((b) => ({ code: b.code, reason: b.reason || 'Syntax error in this snippet.', cat: t.name, pack: 'custom' })));
      });
      return { valid, broken, categories: Array.from(new Set(valid.map((v) => v.cat))), blueprints: [] };
    }
    const off = new Set(cfg.off || []);
    const tagOk = (code) => blockers(cfg, code).length === 0;
    const on = (code) => !off.has(code) && tagOk(code);
    const keys = (cfg.packs || []).filter((k) => HTML_PACKS[k]);
    const customV = (cfg.customValid || []).map((v) => ({ code: v.code, cat: v.cat || 'Custom', pack: 'custom' }));
    const customB = (cfg.customBroken || []).map((b) => ({ code: b.code, reason: b.reason || 'Syntax error in custom code snippet.', pack: 'custom' }));
    const only = cfg.customOnly && customV.length && customB.length;
    let valid = [], broken = [];
    if (!only) keys.forEach((k) => {
      valid.push(...HTML_PACKS[k].valid.filter((v) => on(v.code)).map((v) => Object.assign({ pack: k }, v)));
      broken.push(...HTML_PACKS[k].broken.filter((b) => on(b.code)).map((b) => Object.assign({ pack: k }, b)));
    });
    valid.push(...customV); broken.push(...customB);
    const categories = Array.from(new Set(valid.map((v) => v.cat))).filter(Boolean);
    const blueprints = only ? [] : BUILD_BLUEPRINTS.filter((bp) => bp.packs.some((p) => keys.includes(p)) && bp.steps.every(tagOk));
    return { valid, broken, categories, blueprints };
  }

  root.TAGSTORM = { PACKS: HTML_PACKS, BLUEPRINTS: BUILD_BLUEPRINTS, THEMES: ARENA_THEMES, defaults, pretty, tagsIn, attrsIn, propsIn, valuesIn, blockers, isUsed, bank, MIN_VALID: 4, MIN_BROKEN: 3 };
})(typeof window !== 'undefined' ? window : globalThis);
