/* TAG STORM example bank: correct and broken code for every tag, attribute, property and value in the lessons.
   Load after packs.js. Used by the teacher page (pick examples), the game and the server. */
(function (root) {
  'use strict';
  const T = root.TAGSTORM;
  const MAX = 60;   /* the longest line a game capsule takes */
  /* every tag, attribute, property and value each lesson covers (Units 3-6) */
  const LESSON_ITEMS = {"3.1":{"tags":["!doctype","body","h1","h2","h3","h4","h5","h6","head","html","p","title"],"attrs":[],"props":[],"vals":[]},"3.2":{"tags":["body","h1","p"],"attrs":["style"],"props":["background-color","color"],"vals":["black","blue","gold","gray","green","hotpink","navy","red","teal","tomato","white","yellow"]},"3.3":{"tags":["h2","p"],"attrs":["style"],"props":["color","font-size","text-align","text-transform"],"vals":["14px","20px","28px","48px","56px","capitalize","center","justify","left","lowercase","navy","px","red","right","uppercase"]},"3.4":{"tags":["b","br","em","h1","h2","hr","i","p","span","strong"],"attrs":["style"],"props":["color"],"vals":["tomato"]},"3.5":{"tags":["body","head","link"],"attrs":["href","rel"],"props":["font-family"],"vals":["bebas","neue","preconnect","stylesheet","swap"]},"3.6":{"tags":["div","h1","h2","p"],"attrs":["style"],"props":["background-color","border","border-bottom","border-color","border-left","border-radius","border-right","border-top","color","margin","padding"],"vals":["1px","4px","6px","black","dashed","dotted","double","groove","maroon","navy","none","px","ridge","saddlebrown","solid","tan"]},"3.7":{"tags":["br","hr","img","link"],"attrs":["alt","height","href","rel","src","style","width"],"props":["border","height","width"],"vals":["%","200px","300px","40px","50%","icon","px"]},"3.8":{"tags":["h1","h2","img","p","span"],"attrs":["alt","src","style"],"props":["color","font-size","text-align"],"vals":["14px","30px","36px","60px","center","gold","gray"]},"3.9":{"tags":["a","img","p","strong"],"attrs":["href","target"],"props":["text-decoration"],"vals":["_blank","none","underline"]},"3.10":{"tags":["a","em","h2","img","li","ol","p","span","strong","ul"],"attrs":["style"],"props":["background-color","border","display","list-style-type"],"vals":["2px","block","circle","decimal","disc","honeydew","inline","lower-alpha","none","solid","square","upper-roman","yellowgreen"]},"4.1":{"tags":["div"],"attrs":["style"],"props":["background-color","border","height","margin","padding","width"],"vals":["10px","16px","180px","200px","20px","auto","navy","px","solid","yellow"]},"4.2":{"tags":["h1","h3","p"],"attrs":["style"],"props":["background-color","border","color","font-size"],"vals":["#","#1b2a4a","#1db954","#ff6347","#ffffff","20px","3px","hex","rgb","solid","tomato"]},"4.3":{"tags":["a","div","h2","img","span","strong"],"attrs":["style"],"props":["color","display","height","width"],"vals":["block","inline","inline-block","red"]},"4.4":{"tags":["div","h3","hr","p","span"],"attrs":["class","id","style"],"props":["background-color","color","display","float","height","padding","vertical-align","width"],"vals":["#131921","#f97316","14px","400px","45%","48%","50%","60px","bottom","inline-block","top","white"]},"4.5":{"tags":["a","img","li","table","tbody","td","th","thead","tr","ul"],"attrs":["border","href","src","style"],"props":["border-collapse","padding","width"],"vals":["50px","collapse","px"]},"5.1":{"tags":["link","p","style"],"attrs":["class","href","rel"],"props":["color"],"vals":["blue","stylesheet"]},"5.2":{"tags":["h2","p"],"attrs":["id"],"props":["padding"],"vals":["12px"]},"5.3":{"tags":["p"],"attrs":["class","id"],"props":[],"vals":[]},"5.4":{"tags":[],"attrs":[],"props":["background-color","color","cursor","transition"],"vals":["0.3s","navy","pointer","red"]},"5.5":{"tags":[],"attrs":[],"props":["align-items","display","flex","flex-direction","gap","justify-content"],"vals":["center","column","flex","flex-end","flex-start","row","space-around","space-between","stretch","wrap"]},"5.6":{"tags":[],"attrs":[],"props":["display","gap","grid-template-columns","width"],"vals":["1fr","33%","grid","repeat"]},"6.1":{"tags":["body","head","link","script"],"attrs":["crossorigin","href","integrity","rel","src"],"props":[],"vals":["stylesheet"]},"6.2":{"tags":["div"],"attrs":["class"],"props":[],"vals":["col","col-md-6","container","row","col-6"]},"6.3":{"tags":["a","button","h1","p"],"attrs":["class","href"],"props":["text-align"],"vals":["btn","btn-primary","center","fw-bold","text-center","btn-danger"]},"6.4":{"tags":["a","div","li","nav","ul"],"attrs":["class","href"],"props":[],"vals":["nav-link","navbar","navbar-brand","navbar-expand-lg","navbar-nav","navbar-dark","bg-dark","container"]},"6.5":{"tags":["a","div","h5","img","p"],"attrs":["alt","class","href","src"],"props":[],"vals":["card","card-body","card-img-top","card-text","card-title","btn","btn-primary"]},"6.6":{"tags":["button","div","form","input","label","select","textarea"],"attrs":["class","for","id","name","type"],"props":[],"vals":["email","form-control","form-label","get","submit","text","mb-3","btn","btn-primary"]}};
  const LESSON_TITLE = {"3.1":"3.1 Intro to HTML and the HTML Skeleton","3.2":"3.2 The Style Attribute and Colors","3.3":"3.3 Text Size, Alignment and Case","3.4":"3.4 Editing Tags: strong, em, br, hr and span","3.5":"3.5 Google Fonts","3.6":"3.6 Borders","3.7":"3.7 Images and the Favicon","3.8":"3.8 Emojis and Symbols","3.9":"3.9 Links","3.10":"3.10 Lists and Menus","4.1":"4.1 Box Model","4.2":"4.2 Colors (Names and Hex)","4.3":"4.3 Display (Block vs Inline)","4.4":"4.4 Div Tag","4.5":"4.5 Tables","5.1":"5.1 External CSS and Classes","5.2":"5.2 CSS by ID","5.3":"5.3 Selectors and Specificity","5.4":"5.4 Pseudo-classes and Hover Effects","5.5":"5.5 Flexbox Basics","5.6":"5.6 CSS Grid Basics","6.1":"6.1 Setting Up Bootstrap","6.2":"6.2 The Grid System","6.3":"6.3 Typography, Colors and Buttons","6.4":"6.4 Navbar","6.5":"6.5 Cards","6.6":"6.6 Forms"};
  const LESSON_ORDER = ["3.1","3.2","3.3","3.4","3.5","3.6","3.7","3.8","3.9","3.10","4.1","4.2","4.3","4.4","4.5","5.1","5.2","5.3","5.4","5.5","5.6","6.1","6.2","6.3","6.4","6.5","6.6"];

  const items = {};   /* "tag:h1" -> [ { code, ok, reason } ] */
  const info = {};    /* code -> { code, ok, reason, cat, keys: [item keys] } */
  const add = (key, code, ok, reason) => {
    if (!code || code.length > MAX) return;
    const list = items[key] || (items[key] = []);
    if (list.some((e) => e.code === code)) return;
    let e = info[code];
    if (!e) e = info[code] = { code, ok, reason: ok ? '' : reason, cat: '', keys: [] };
    if (e.ok !== ok) throw new Error('Tag Storm example is both right and wrong: ' + code);
    if (e.keys.indexOf(key) < 0) e.keys.push(key);
    list.push({ code, ok, reason: e.reason });
  };
  const yes = (key, list) => list.forEach((c) => add(key, c, true, ''));
  const no = (key, code, reason) => add(key, code, false, reason);
  const typo = (w) => (w.length < 2 ? w + w : w.slice(0, -2) + w.slice(-1) + w.slice(-2, -1));   /* swap the last two letters */
  const misspell = (w) => { const t = typo(w); return t === w ? w + w.slice(-1) : t; };

  /* ---------------- tags ---------------- */
  const wrong = (name) => (name === 'p' ? 'h1' : 'p');
  /* a pair tag: correct lines are <name>inside</name>; the broken ones damage the outer tags only */
  const pair = (name, insides) => {
    const key = 'tag:' + name, open = '<' + name + '>', close = '</' + name + '>';
    yes(key, insides.map((i) => open + i + close));
    const i = insides, n = (k) => i[k % i.length], other = wrong(name), bad = name.length < 2 || /^h\d$/.test(name) ? name + name.slice(-1) : misspell(name);
    no(key, open + n(0) + open, 'The closing tag is missing its slash: ' + close + '.');
    no(key, open + n(1) + '</' + other + '>', open + ' must be closed with ' + close + ', not </' + other + '>.');
    no(key, open + n(2) + '</' + bad + '>', 'The closing tag is misspelled. It should be ' + close + '.');
    no(key, open + n(3) + '<\\' + name + '>', 'A closing tag uses a forward slash: ' + close + '.');
    no(key, open + n(4) + '</' + name, 'The closing tag is missing its >.');
    no(key, '<' + name + ' ' + n(5) + close, 'The opening tag is missing its >.');
    no(key, open + n(0) + '/' + name + '>', 'The closing tag is missing its <.');
    no(key, name + '>' + n(1) + close, 'The opening tag is missing its <.');
  };
  const words = ['Welcome', 'My Page', 'Top News', 'Go Tigers', 'Hello', 'About Me'];
  ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].forEach((h) => pair(h, words));
  pair('p', ['I love pizza.', 'Hello world', 'School starts at 8.', 'Read this.', 'My dog is fast.', 'See you soon!']);
  pair('title', ['My Page', 'Home', 'Pizza Shop', 'Game Reviews', 'About Me', 'Photos']);
  pair('strong', ['Important', 'Warning', 'Sale today', 'Do not run', 'Winner', 'New']);
  pair('em', ['really', 'Emphasis', 'so good', 'never', 'my favorite', 'wow']);
  pair('b', ['Bold', 'Note', 'Big deal', 'Tickets', 'Today', 'Free']);
  pair('i', ['Italic', 'Maybe', 'Titanic', 'softly', 'Latin', 'thinking']);
  pair('span', ['red word', 'one part', 'Sale', 'here', 'VIP', 'new']);
  pair('li', ['Apples', 'Soccer', 'First place', 'Milk', 'Homework', 'Pizza']);
  pair('td', ['5', 'Sam', '$10', 'Monday', 'A+', 'Red']);
  pair('th', ['Name', 'Price', 'Day', 'Score', 'Team', 'Grade']);
  pair('button', ['Click me', 'Send', 'Play', 'Buy now', 'Save', 'Next']);
  pair('label', ['Name', 'Email', 'Password', 'Age', 'City', 'Message']);
  pair('textarea', ['Type here', '', 'Your message', 'Notes', 'Comments', 'Bio']);
  pair('div', ['Box', '<p>Hi</p>', 'Menu', '<h2>News</h2>', 'Footer', 'Card']);
  pair('body', ['<p>Hi</p>', '<h1>Home</h1>', 'Welcome', '<hr>', '<h2>Menu</h2>', '<p>Bye</p>']);
  pair('head', ['<title>Home</title>', '<title>My Page</title>', '<title>Pizza</title>', '<title>Games</title>', '<title>News</title>', '<title>Pets</title>']);
  pair('html', ['<body></body>', '<head></head>', '<body>Hi</body>', '<body><hr></body>', '<head></head><body></body>', '']);
  pair('ul', ['<li>Apples</li>', '<li>Soccer</li>', '<li>Milk</li><li>Eggs</li>', '<li>Red</li>', '<li>Cats</li>', '<li>Home</li>']);
  pair('ol', ['<li>First</li>', '<li>Wake up</li>', '<li>One</li><li>Two</li>', '<li>Mix</li>', '<li>Bake</li>', '<li>Eat</li>']);
  pair('table', ['<tr><td>A</td></tr>', '<tr><td>5</td></tr>', '<tr><th>Name</th></tr>', '<tr><td>Sam</td></tr>', '', '<tr><td>Red</td></tr>']);
  pair('tr', ['<td>5</td>', '<th>Name</th>', '<td>A</td><td>B</td>', '<td>Sam</td>', '<th>Day</th>', '<td>Red</td>']);
  pair('thead', ['<tr><th>Name</th></tr>', '<tr><th>Day</th></tr>', '<tr><th>Item</th></tr>', '<tr><th>Team</th></tr>', '<tr><th>Price</th></tr>', '<tr><th>Rank</th></tr>']);
  pair('tbody', ['<tr><td>Sam</td></tr>', '<tr><td>5</td></tr>', '<tr><td>Milk</td></tr>', '<tr><td>Red</td></tr>', '<tr><td>A</td></tr>', '<tr><td>Mon</td></tr>']);
  pair('select', ['<option>Red</option>', '<option>Small</option>', '<option>Yes</option>', '<option>9th</option>', '<option>Cat</option>', '<option>GA</option>']);
  pair('form', ['<input type="text">', '<button>Send</button>', '<input type="email">', '<label>Name</label>', '<textarea></textarea>', '']);
  pair('nav', ['<a href="a.html">Home</a>', 'Menu', '<a href="#">About</a>', '<ul></ul>', '<a href="#top">Top</a>', 'Links']);
  pair('style', ['p { color: red; }', 'h1 { color: navy; }', 'body { margin: 0; }', 'h2 { color: teal; }', 'p { padding: 4px; }', 'a { color: green; }']);
  yes('tag:a', ['<a href="about.html">About</a>', '<a href="#top">Back to top</a>', '<a href="menu.html">Menu</a>', '<a href="https://google.com">Google</a>', '<a href="page2.html">Next</a>', '<a href="index.html">Home</a>']);
  no('tag:a', '<a href="about.html">About<a>', 'The closing tag is missing its slash: </a>.');
  no('tag:a', '<a href="menu.html">Menu</link>', 'A link is closed with </a>.');
  no('tag:a', '<a href="index.html">Home', 'The link is never closed with </a>.');
  no('tag:a', '<a "index.html">Home</a>', 'The address needs href= in front of it.');
  no('tag:a', '<ahref="menu.html">Menu</a>', 'There must be a space between a and href.');
  no('tag:a', '<link href="home.html">Home</link>', 'Clickable links use <a>, not <link>.');
  no('tag:a', '<a href="p.html"Next</a>', 'The opening tag is missing its >.');
  const voidTag = (key, good, bad) => { yes(key, good); bad.forEach((b) => no(key, b[0], b[1])); };
  voidTag('tag:!doctype', ['<!DOCTYPE html>'], [['<DOCTYPE html>', 'The exclamation point is missing: <!DOCTYPE html>.'], ['<!DOCTYPE>', 'It needs the word html: <!DOCTYPE html>.'], ['<!DOC html>', 'The word is DOCTYPE.'], ['<!DOCTYPE html', 'The closing > is missing.'], ['!DOCTYPE html>', 'The opening < is missing.'], ['</!DOCTYPE html>', 'DOCTYPE has no slash.'], ['<! DOCTYPE html>', 'No space after the exclamation point.'], ['<!DOCTYPEhtml>', 'There must be a space before html.'], ['<?DOCTYPE html>', 'It starts with an exclamation point, not a question mark.']]);
  voidTag('tag:br', ['<br>', 'Line one<br>Line two', '<p>Hi<br>there</p>', 'Roses are red<br>', '<p>123 Main St<br>GA</p>'], [['</br>', '<br> never has a slash in front.'], ['<br></br>', '<br> has no closing tag.'], ['<br', 'The closing > is missing.'], ['br>', 'The opening < is missing.'], ['<brr>', 'The tag is br.'], ['<b r>', 'No space inside br.'], ['<\\br>', 'No backslash in br.']]);
  voidTag('tag:hr', ['<hr>', '<h1>Menu</h1><hr>', '<hr><p>New part</p>', '<p>Top</p><hr>', '<hr style="width: 50%;">'], [['</hr>', '<hr> never has a slash in front.'], ['<hr></hr>', '<hr> has no closing tag.'], ['<hr', 'The closing > is missing.'], ['hr>', 'The opening < is missing.'], ['<hl>', 'The horizontal line tag is hr.'], ['<h r>', 'No space inside hr.'], ['<\\hr>', 'No backslash in hr.']]);
  voidTag('tag:img', ['<img src="cat.jpg" alt="Cat">', '<img src="dog.png" alt="A brown dog">', '<img src="logo.png" alt="Logo">', '<img alt="Beach" src="beach.jpg">', '<img src="car.jpg" alt="Red car" width="200">'], [['<img src="cat.jpg" alt="Cat"></img>', '<img> has no closing tag.'], ['<image src="cat.jpg" alt="Cat">', 'The tag is img, not image.'], ['<img href="dog.png" alt="Dog">', 'Pictures use src, not href.'], ['<img src="logo.png" alt="Logo"', 'The closing > is missing.'], ['img src="car.jpg" alt="Car">', 'The opening < is missing.'], ['<imgsrc="car.jpg" alt="Car">', 'There must be a space after img.'], ['<img scr="cat.jpg" alt="Cat">', 'The attribute is src, not scr.']]);
  voidTag('tag:input', ['<input type="text">', '<input type="email">', '<input type="submit">', '<input type="text" name="city">', '<input type="text" id="user">'], [['<input type="text"></input>', '<input> has no closing tag.'], ['<imput type="text">', 'The tag is input.'], ['<input type=text">', 'The opening quote is missing.'], ['<input type="email"', 'The closing > is missing.'], ['input type="text">', 'The opening < is missing.'], ['<inputtype="text">', 'There must be a space after input.'], ['</input type="text">', 'No slash in front of input.']]);
  voidTag('tag:link', ['<link rel="stylesheet" href="style.css">', '<link href="main.css" rel="stylesheet">', '<link rel="icon" href="star.png">', '<link rel="stylesheet" href="menu.css">'], [['<link rel="stylesheet" src="style.css">', '<link> uses href, not src.'], ['<link>style.css</link>', 'The file goes in href, not between tags.'], ['<lnik rel="icon" href="a.png">', 'The tag is link.'], ['<link rel="stylesheet" href="a.css"', 'The closing > is missing.'], ['<link rel=stylesheet" href="a.css">', 'The opening quote is missing.'], ['link rel="icon" href="a.png">', 'The opening < is missing.']]);
  voidTag('tag:script', ['<script src="app.js"></script>', '<script src="main.js"></script>', '<script src="game.js"></script>', '<script src="menu.js"></script>'], [['<script href="app.js"></script>', 'A script file uses src, not href.'], ['<script src="app.js">', 'A script needs its closing </script> tag.'], ['<scirpt src="app.js"></script>', 'The tag is script.'], ['<script src="a.js"><script>', 'The closing tag is missing its slash.'], ['<script src=a.js"></script>', 'The opening quote is missing.']]);

  /* ---------------- attributes ---------------- */
  const attr = (name, bad, lines) => {
    const key = 'attr:' + name;
    yes(key, lines);
    lines.forEach((c, n) => {
      const eq = name + '="';
      if (c.indexOf(eq) < 0) return;
      const at = c.indexOf(eq) + eq.length, end = c.indexOf('"', at);
      const kinds = [
        () => [c.replace(eq, bad + '="'), 'The attribute is spelled ' + name + ', not ' + bad + '.'],
        () => [c.replace(eq, name + '"'), 'The = is missing after ' + name + '.'],
        () => [c.replace(eq, name + '='), 'The opening quote is missing.'],
        () => [c.slice(0, end) + c.slice(end + 1), 'The closing quote is missing.']
      ];
      [kinds[n % 4], kinds[(n + 1) % 4]].forEach((f) => { const r = f(); no(key, r[0], r[1]); });
    });
  };
  attr('style', 'stlye', ['<p style="color: red;">Hi</p>', '<h1 style="color: navy;">Top</h1>', '<h2 style="font-size: 30px;">Menu</h2>', '<body style="color: tan;"></body>', '<span style="color: teal;">new</span>']);
  attr('href', 'herf', ['<a href="about.html">About</a>', '<a href="#top">Top</a>', '<a href="menu.html">Menu</a>', '<a href="index.html">Home</a>', '<a href="two.html">Next</a>']);
  attr('src', 'scr', ['<img src="cat.jpg" alt="Cat">', '<img src="dog.png" alt="Dog">', '<img src="car.jpg" alt="Car">', '<script src="app.js"></script>', '<img src="a.gif" alt="Fire">']);
  attr('alt', 'atl', ['<img src="a.jpg" alt="Cat">', '<img src="b.jpg" alt="Red car">', '<img src="c.png" alt="Logo">', '<img alt="Beach" src="d.jpg">', '<img src="e.jpg" alt="My dog">']);
  attr('width', 'widht', ['<img src="a.jpg" width="200">', '<img src="b.jpg" width="150">', '<img width="300" src="c.jpg">', '<img src="d.jpg" width="90">', '<img src="e.jpg" width="120">']);
  attr('height', 'hieght', ['<img src="a.jpg" height="200">', '<img src="b.jpg" height="40">', '<img height="300" src="c.jpg">', '<img src="d.jpg" height="150">', '<img src="e.jpg" height="90">']);
  attr('class', 'clas', ['<p class="note">Hi</p>', '<div class="box"></div>', '<h2 class="title">News</h2>', '<span class="hot">Sale</span>', '<li class="item">Milk</li>']);
  attr('id', 'di', ['<p id="intro">Hi</p>', '<div id="header"></div>', '<h1 id="top">Home</h1>', '<ul id="menu"></ul>', '<img id="logo" src="a.png">']);
  attr('rel', 'real', ['<link rel="stylesheet" href="a.css">', '<link rel="icon" href="a.png">', '<link rel="preconnect" href="x.com">', '<link href="b.css" rel="stylesheet">', '<link href="c.png" rel="icon">']);
  attr('target', 'targit', ['<a href="a.html" target="_blank">New</a>', '<a target="_blank" href="b.html">Go</a>', '<a href="c.html" target="_self">Here</a>', '<a href="#" target="_blank">Open</a>', '<a href="d.com" target="_blank">Site</a>']);
  attr('border', 'boder', ['<table border="1"></table>', '<table border="2"></table>', '<table border="3"><tr></tr></table>', '<table border="5"></table>']);
  attr('type', 'tpye', ['<input type="text">', '<input type="email">', '<input type="submit">', '<input type="password">', '<button type="submit">Go</button>']);
  attr('name', 'nmae', ['<input name="city">', '<input type="text" name="user">', '<textarea name="note"></textarea>', '<select name="size"></select>', '<input name="age" type="text">']);
  attr('for', 'fro', ['<label for="user">Name</label>', '<label for="email">Email</label>', '<label for="age">Age</label>', '<label for="city">City</label>', '<label for="pw">Password</label>']);
  attr('integrity', 'intergrity', ['<script src="a.js" integrity="sha384-x"></script>', '<link rel="stylesheet" integrity="sha384-k" href="a.css">', '<script integrity="sha384-q" src="c.js"></script>', '<link integrity="sha384-m" href="d.css">']);
  attr('crossorigin', 'crosorigin', ['<script src="a.js" crossorigin="anonymous"></script>', '<script src="b.js" crossorigin="anonymous"></script>', '<script crossorigin="anonymous" src="c.js"></script>', '<img src="d.png" crossorigin="anonymous">']);

  /* ---------------- CSS properties ---------------- */
  const inline = (el, decl) => (el === 'img' ? '<img src="a.jpg" style="' + decl + '">' : '<' + el + ' style="' + decl + '">Hi</' + el + '>');
  /* one declaration used two ways: in a style attribute and in a CSS rule */
  const forms = (el, sel, decl) => {
    const a = inline(el, decl + ';'), b = sel + ' { ' + decl + '; }';
    return [a.length <= MAX ? a : decl + ';', b.length <= MAX ? b : sel + ' {' + decl + ';}'];
  };
  const prop = (name, el, sel, values) => {
    const key = 'prop:' + name;
    values.forEach((v) => yes(key, forms(el, sel, name + ': ' + v)));
    const v = (k) => values[k % values.length];
    const bad = misspell(name);
    no(key, sel + ' { ' + bad + ': ' + v(0) + '; }', 'The property is spelled ' + name + '.');
    no(key, inline(el, bad + ': ' + v(1) + ';'), 'The property is spelled ' + name + '.');
    no(key, sel + ' { ' + name + ' = ' + v(2) + '; }', 'CSS uses a colon, not =.');
    no(key, inline(el, name + '=' + v(0) + ';'), 'Inside style, use a colon, not =.');
    no(key, sel + ' { ' + name + ' ' + v(1) + '; }', 'The colon is missing after ' + name + '.');
    no(key, sel + ' ( ' + name + ': ' + v(0) + '; )', 'CSS rules use curly braces { }.');
    no(key, '<' + el + ' style="' + name + ': ' + v(2) + ';>Hi', 'The closing quote of style is missing.');
    no(key, name + '; ' + v(1) + ';', 'A colon goes between the property and the value.');
  };
  prop('color', 'p', 'p', ['red', 'navy', 'teal', 'gold']);
  prop('background-color', 'div', 'body', ['tan', 'navy', 'white', 'black']);
  prop('font-size', 'p', 'h1', ['20px', '14px', '36px', '48px']);
  prop('text-align', 'h1', 'p', ['center', 'right', 'left', 'justify']);
  prop('text-transform', 'h2', 'h1', ['uppercase', 'lowercase', 'capitalize']);
  prop('font-family', 'p', 'h1', ['Arial', 'serif', 'monospace', "'Lobster'"]);
  prop('border', 'div', 'img', ['2px solid black', '4px dashed red', '6px dotted navy']);
  prop('border-bottom', 'h1', 'h2', ['4px solid red', '2px dashed navy', '6px double black']);
  prop('border-top', 'h2', 'p', ['4px solid teal', '2px dotted red', '6px double navy']);
  prop('border-left', 'p', 'div', ['4px solid gold', '6px solid navy', '2px dashed black']);
  prop('border-right', 'p', 'div', ['4px solid red', '6px solid teal', '2px dotted navy']);
  prop('border-color', 'div', 'img', ['red', 'navy', 'black', 'maroon']);
  prop('border-radius', 'div', 'img', ['4px', '10px', '50%']);
  prop('margin', 'div', 'body', ['0', '10px', '20px', 'auto']);
  prop('padding', 'div', 'td', ['4px', '10px', '16px', '20px']);
  prop('width', 'div', 'img', ['200px', '50%', '300px']);
  prop('height', 'div', 'img', ['200px', '40px', '400px']);
  prop('text-decoration', 'span', 'a', ['none', 'underline', 'line-through']);
  prop('display', 'span', 'li', ['block', 'inline', 'inline-block', 'flex']);
  prop('list-style-type', 'ul', 'ol', ['circle', 'square', 'decimal', 'none']);
  prop('float', 'div', 'img', ['left', 'right', 'none']);
  prop('vertical-align', 'div', 'td', ['top', 'bottom', 'middle']);
  prop('border-collapse', 'table', 'table', ['collapse', 'separate']);
  prop('cursor', 'p', 'a', ['pointer', 'default', 'help']);
  prop('transition', 'a', 'a', ['0.3s', '1s', 'color 0.5s']);
  prop('flex', 'div', '.box', ['1', '2', '3']);
  prop('flex-direction', 'div', '.row', ['row', 'column']);
  prop('justify-content', 'div', 'nav', ['center', 'flex-end', 'space-between', 'space-around']);
  prop('align-items', 'div', 'nav', ['center', 'flex-start', 'flex-end', 'stretch']);
  prop('gap', 'div', '.row', ['10px', '16px', '20px']);
  prop('grid-template-columns', 'div', '.g', ['1fr 1fr', '1fr 2fr', '33% 33%']);

  /* ---------------- values ---------------- */
  /* a value shown with a property it belongs to; badList = [ [ wrong value, why ] ] */
  const value = (name, uses, badList) => {
    const key = 'value:' + name;
    uses.forEach((u) => yes(key, forms(u[0], u[1], u[2])));
    const u = (k) => uses[k % uses.length];
    const parts = (k) => { const d = u(k)[2], i = d.indexOf(':'); return [d.slice(0, i), d.slice(i + 2)]; };
    no(key, u(0)[1] + ' { ' + parts(0)[0] + ' = ' + parts(0)[1] + '; }', 'CSS uses a colon, not =.');
    no(key, inline(u(1)[0], parts(1)[0] + ' ' + parts(1)[1] + ';'), 'The colon is missing.');
    badList.forEach((b, n) => { const swapped = parts(n)[1].replace(name, b[0]); if (swapped !== parts(n)[1]) { forms(u(n)[0], u(n)[1], parts(n)[0] + ': ' + swapped).forEach((c) => no(key, c, b[1])); } });
  };
  const word = (name, uses, extra) => value(name, uses, [[misspell(name), name + ' is misspelled.'], [name.slice(0, -1) + name.slice(-1) + name.slice(-1) + 'x', name + ' is misspelled.']].concat(extra || []));
  ['black', 'blue', 'gold', 'gray', 'green', 'hotpink', 'navy', 'red', 'teal', 'tomato', 'white', 'yellow', 'maroon', 'saddlebrown', 'tan', 'honeydew', 'yellowgreen'].forEach((c) => {
    word(c, [['p', 'p', 'color: ' + c], ['h1', 'h2', 'color: ' + c], ['div', 'body', 'background-color: ' + c]]);
  });
  /* sizes: a space before the unit, or a misspelled unit, breaks them */
  const size = (v, uses) => {
    const m = /^([\d.]+)(px|%|s)$/.exec(v);
    value(v, uses, [[m[1] + ' ' + m[2], 'No space between the number and ' + m[2] + '.'], [m[1] + (m[2] === 'px' ? 'xp' : m[2] === '%' ? 'pct' : 'sx'), 'The unit is ' + m[2] + '.']]);
  };
  const textPx = (v) => size(v, [['p', 'p', 'font-size: ' + v], ['h2', 'h1', 'font-size: ' + v]]);
  ['14px', '20px', '28px', '30px', '36px', '48px', '56px', '60px'].forEach(textPx);
  const boxPx = (v) => size(v, [['div', 'div', 'padding: ' + v], ['div', 'p', 'margin: ' + v]]);
  ['10px', '12px', '16px'].forEach(boxPx);
  const widthPx = (v) => size(v, [['div', 'div', 'width: ' + v], ['img', 'img', 'width: ' + v], ['div', '.box', 'height: ' + v]]);
  ['40px', '50px', '180px', '200px', '300px', '400px'].forEach(widthPx);
  ['33%', '45%', '48%', '50%', '60%'].forEach((v) => size(v, [['div', 'div', 'width: ' + v], ['img', 'img', 'width: ' + v]]));
  ['1px', '2px', '3px', '4px', '6px'].forEach((v) => size(v, [['div', 'img', 'border: ' + v + ' solid black'], ['h1', 'p', 'border: ' + v + ' dashed red']]));
  size('0.3s', [['a', 'a', 'transition: 0.3s'], ['p', 'button', 'transition: 0.3s']]);
  const unit = (name, good, bad) => { yes('value:' + name, good); bad.forEach((b) => no('value:' + name, b[0], b[1])); };
  unit('px', ['p { font-size: 18px; }', 'div { padding: 8px; }', 'img { width: 250px; }', 'h1 { font-size: 40px; }', '<p style="font-size: 22px;">Hi</p>'], [['p { font-size: 18 px; }', 'No space before px.'], ['div { padding: 8; }', 'The number needs a unit like px.'], ['img { width: 250xp; }', 'The unit is px.'], ['h1 { font-size: px40; }', 'The number comes before px.'], ['<p style="font-size: 22 px;">Hi</p>', 'No space before px.']]);
  unit('%', ['img { width: 50%; }', 'div { width: 100%; }', '<div style="width: 25%;">Hi</div>', 'div { width: 75%; }'], [['img { width: 50 %; }', 'No space before %.'], ['div { width: %100; }', 'The number comes before %.'], ['<div style="width: 25 %;">Hi</div>', 'No space before %.'], ['div { width: 75pct; }', 'Use the % sign.']]);
  const styles = ['solid', 'dashed', 'dotted', 'double', 'groove', 'ridge'];
  styles.forEach((s) => word(s, [['div', 'img', 'border: 4px ' + s + ' black'], ['h1', 'h2', 'border-bottom: 6px ' + s + ' red']]));
  word('none', [['a', 'a', 'text-decoration: none'], ['ul', 'ul', 'list-style-type: none'], ['div', 'div', 'border: none']]);
  word('center', [['h1', 'p', 'text-align: center'], ['div', 'nav', 'justify-content: center'], ['div', '.box', 'align-items: center']]);
  word('left', [['p', 'p', 'text-align: left'], ['img', 'img', 'float: left']]);
  word('right', [['p', 'h2', 'text-align: right'], ['img', 'img', 'float: right']]);
  word('justify', [['p', 'p', 'text-align: justify'], ['div', 'div', 'text-align: justify']]);
  ['uppercase', 'lowercase', 'capitalize'].forEach((v) => word(v, [['h1', 'h1', 'text-transform: ' + v], ['p', 'h2', 'text-transform: ' + v]]));
  word('underline', [['a', 'a', 'text-decoration: underline'], ['span', 'h2', 'text-decoration: underline']]);
  word('block', [['span', 'a', 'display: block'], ['img', 'img', 'display: block']]);
  word('inline', [['div', 'li', 'display: inline'], ['p', 'h3', 'display: inline']]);
  word('inline-block', [['div', 'div', 'display: inline-block'], ['span', 'li', 'display: inline-block']]);
  ['circle', 'square', 'disc'].forEach((v) => word(v, [['ul', 'ul', 'list-style-type: ' + v], ['li', 'li', 'list-style-type: ' + v]]));
  ['decimal', 'lower-alpha', 'upper-roman'].forEach((v) => word(v, [['ol', 'ol', 'list-style-type: ' + v], ['li', 'li', 'list-style-type: ' + v]]));
  word('auto', [['div', 'div', 'margin: auto'], ['img', 'img', 'width: auto']]);
  word('top', [['div', 'td', 'vertical-align: top'], ['img', 'img', 'vertical-align: top']]);
  word('bottom', [['div', 'td', 'vertical-align: bottom'], ['img', 'img', 'vertical-align: bottom']]);
  word('collapse', [['table', 'table', 'border-collapse: collapse'], ['table', '.grid', 'border-collapse: collapse']]);
  word('pointer', [['p', 'a', 'cursor: pointer'], ['div', 'button', 'cursor: pointer']]);
  word('column', [['div', '.menu', 'flex-direction: column'], ['nav', 'nav', 'flex-direction: column']]);
  word('row', [['div', '.menu', 'flex-direction: row'], ['nav', 'nav', 'flex-direction: row']]);
  word('flex', [['div', '.row', 'display: flex'], ['nav', 'nav', 'display: flex']]);
  word('grid', [['div', '.cards', 'display: grid'], ['ul', 'ul', 'display: grid']]);
  ['flex-end', 'flex-start', 'space-around', 'space-between'].forEach((v) => word(v, [['div', 'nav', 'justify-content: ' + v], ['div', '.row', 'justify-content: ' + v]]));
  word('stretch', [['div', '.row', 'align-items: stretch'], ['nav', 'nav', 'align-items: stretch']]);
  word('wrap', [['div', '.row', 'flex-wrap: wrap'], ['nav', 'nav', 'flex-wrap: wrap']]);
  unit('1fr', ['grid-template-columns: 1fr 1fr;', '.g { grid-template-columns: 1fr; }', 'grid-template-columns: 1fr 1fr 1fr;', 'grid-template-columns: 2fr 1fr;'], [['grid-template-columns: 1 fr;', 'No space before fr.'], ['.g { grid-template-columns: 1rf; }', 'The unit is fr.'], ['grid-template-columns = 1fr;', 'CSS uses a colon, not =.'], ['grid-template-columns: fr1;', 'The number comes before fr.']]);
  unit('repeat', ['grid-template-columns: repeat(3, 1fr);', 'grid-template-columns: repeat(2, 1fr);', 'grid-template-columns: repeat(4, 100px);', '.g { grid-template-columns: repeat(2, 50%); }'], [['grid-template-columns: repeat(3, 1fr;', 'The closing ) is missing.'], ['grid-template-columns: repeet(2, 1fr);', 'The word is repeat.'], ['grid-template-columns: repeat 3, 1fr;', 'repeat needs parentheses.'], ['grid-template-columns: repeat[3, 1fr];', 'Use parentheses, not brackets.']]);
  const hex = (h) => value(h, [['p', 'p', 'color: ' + h], ['div', 'body', 'background-color: ' + h]], [[h.slice(1), 'A hex color starts with #.'], [h.slice(0, -1) + 'g', 'Hex only uses 0-9 and a-f.'], [h.slice(0, -1), 'A hex color needs 6 digits after the #.']]);
  ['#1b2a4a', '#1db954', '#ff6347', '#ffffff', '#131921', '#f97316'].forEach(hex);
  unit('#', ['p { color: #ff0000; }', 'h1 { color: #000000; }', 'div { background-color: #00ff00; }', '<p style="color: #3366cc;">Hi</p>'], [['p { color: ff0000; }', 'A hex color starts with #.'], ['h1 { color: $000000; }', 'Use # for a hex color.'], ['div { background-color: # 00ff00; }', 'No space after the #.'], ['<p style="color: 3366cc#;">Hi</p>', 'The # goes in front.']]);
  unit('hex', ['p { color: #abc123; }', 'h2 { color: #FF8800; }', 'body { background-color: #222222; }', 'a { color: #0000ff; }'], [['p { color: #abc12g; }', 'Hex only uses 0-9 and a-f.'], ['h2 { color: #FF88000; }', 'Six digits, not seven.'], ['body { background-color: #22222; }', 'Six digits, not five.'], ['a { color: #00-00ff; }', 'No dashes in a hex color.']]);
  unit('rgb', ['p { color: rgb(255, 0, 0); }', 'h1 { color: rgb(0, 0, 255); }', 'div { background-color: rgb(0, 128, 0); }', '<p style="color: rgb(9, 9, 9);">Hi</p>'], [['p { color: rgb(255, 0, 0; }', 'The closing ) is missing.'], ['h1 { color: rbg(0, 0, 255); }', 'The word is rgb.'], ['div { background-color: rgb[0, 128, 0]; }', 'Use parentheses.'], ['p { color: rgb 255, 0, 0; }', 'rgb needs parentheses.']]);
  const font = (name) => {
    unit(name, ["h1 { font-family: 'Bebas Neue'; }", "p { font-family: 'Bebas Neue', sans-serif; }", '<h2 style="font-family: \'Bebas Neue\';">Hi</h2>'], [["h1 { font-family: 'Bebas Neue; }", 'The closing quote around the font is missing.'], ["p { font-family 'Bebas Neue'; }", 'The colon is missing.'], ["h1 { font-family: 'Bebas Nue'; }", 'The font name is misspelled.'], ["h1 { font: family 'Bebas Neue'; }", 'The property is font-family.']]);
  };
  font('bebas'); font('neue');
  const rel = (name, good, bad) => unit(name, good, bad);
  rel('stylesheet', ['<link rel="stylesheet" href="style.css">', '<link href="main.css" rel="stylesheet">', '<link rel="stylesheet" href="menu.css">'], [['<link rel="stylsheet" href="style.css">', 'stylesheet is misspelled.'], ['<link rel="style sheet" href="a.css">', 'stylesheet is one word.'], ['<link rel=stylesheet" href="a.css">', 'The opening quote is missing.']]);
  rel('icon', ['<link rel="icon" href="star.png">', '<link href="logo.png" rel="icon">', '<link rel="icon" href="paw.ico">'], [['<link rel="icn" href="star.png">', 'icon is misspelled.'], ['<link rel="icon" src="logo.png">', '<link> uses href, not src.'], ['<link rel="icon href="paw.ico">', 'A closing quote is missing.']]);
  rel('preconnect', ['<link rel="preconnect" href="https://fonts.gstatic.com">', '<link rel="preconnect" href="https://google.com">', '<link href="https://x.com" rel="preconnect">'], [['<link rel="preconect" href="https://google.com">', 'preconnect is misspelled.'], ['<link rel="pre connect" href="https://x.com">', 'preconnect is one word.'], ['<link rel="preconnect" href="https://google.com>', 'The closing quote is missing.']]);
  rel('swap', ['<link href="css?family=Mali&display=swap">', '<link href="css?family=Lobster&display=swap">', 'font-display: swap;'], [['<link href="css?family=Mali&display=swop">', 'The word is swap.'], ['<link href="css?family=Mali&display:swap">', 'In the address it is display=swap.'], ['font-display = swap;', 'CSS uses a colon, not =.']]);
  const attrValue = (name, good) => {
    yes('value:' + name, good);
    good.forEach((c, n) => {
      const q = '"' + name + '"';
      if (c.indexOf(q) < 0) return;
      no('value:' + name, c.replace(q, '"' + misspell(name) + '"'), name + ' is misspelled.');
      no('value:' + name, n % 2 ? c.replace(q, '"' + name) : c.replace(q, name + '"'), 'A quote is missing around ' + name + '.');
    });
  };
  attrValue('_blank', ['<a href="a.html" target="_blank">New</a>', '<a target="_blank" href="b.html">Go</a>', '<a href="c.com" target="_blank">Site</a>']);
  attrValue('text', ['<input type="text">', '<input type="text" name="city">', '<input name="user" type="text">']);
  attrValue('email', ['<input type="email">', '<input type="email" name="mail">', '<input id="em" type="email">']);
  attrValue('submit', ['<input type="submit">', '<button type="submit">Send</button>', '<input type="submit" value="Go">']);
  attrValue('get', ['<form method="get"></form>', '<form action="a" method="get"></form>', '<form method="get" action="b"></form>']);

  /* ---------------- Bootstrap classes ---------------- */
  const boot = (name, lines) => {
    const key = 'value:' + name;
    yes(key, lines);
    const hit = new RegExp('(^|[" ])' + name + '(?=[" ])');
    const wrongName = name.indexOf('-') > -1 ? name.replace('-', '_') : misspell(name);
    lines.forEach((c, n) => {
      if (!hit.test(c)) return;
      no(key, c.replace(hit, '$1' + wrongName), 'The Bootstrap class is spelled ' + name + '.');
      const kinds = [[c.replace('class="', 'clas="'), 'The attribute is class.'], [c.replace('class="', 'class='), 'The opening quote is missing.'], [c.replace('class="', 'class"'), 'The = is missing after class.']];
      no(key, kinds[n % 3][0], kinds[n % 3][1]);
    });
  };
  boot('container', ['<div class="container"></div>', '<div class="container">Hi</div>', '<main class="container"></main>']);
  boot('row', ['<div class="row"></div>', '<div class="row">Hi</div>', '<div class="row mb-3"></div>']);
  boot('col', ['<div class="col"></div>', '<div class="col">One</div>', '<div class="col">Two</div>']);
  boot('col-6', ['<div class="col-6"></div>', '<div class="col-6">Half</div>', '<div class="col-6 mb-3"></div>']);
  boot('col-md-6', ['<div class="col-md-6"></div>', '<div class="col-md-6">Half</div>', '<div class="col-md-6 mb-3"></div>']);
  boot('btn', ['<button class="btn btn-primary">Go</button>', '<a class="btn btn-danger" href="#">No</a>', '<button class="btn">OK</button>']);
  boot('btn-primary', ['<button class="btn btn-primary">Go</button>', '<a class="btn btn-primary" href="#">Buy</a>', '<button class="btn btn-primary">Send</button>']);
  boot('btn-danger', ['<button class="btn btn-danger">Stop</button>', '<a class="btn btn-danger" href="#">No</a>', '<button class="btn btn-danger">Delete</button>']);
  boot('fw-bold', ['<p class="fw-bold">Hi</p>', '<h2 class="fw-bold">Sale</h2>', '<span class="fw-bold">New</span>']);
  boot('text-center', ['<p class="text-center">Hi</p>', '<h1 class="text-center">Home</h1>', '<div class="text-center"></div>']);
  boot('navbar', ['<nav class="navbar"></nav>', '<nav class="navbar bg-dark"></nav>', '<nav class="navbar">Menu</nav>']);
  boot('navbar-expand-lg', ['<nav class="navbar navbar-expand-lg"></nav>', '<div class="navbar navbar-expand-lg"></div>', '<nav class="navbar-expand-lg"></nav>']);
  boot('navbar-dark', ['<nav class="navbar navbar-dark"></nav>', '<nav class="navbar navbar-dark bg-dark"></nav>', '<nav class="navbar-dark"></nav>']);
  boot('bg-dark', ['<nav class="navbar bg-dark"></nav>', '<div class="bg-dark">Hi</div>', '<footer class="bg-dark"></footer>']);
  boot('navbar-brand', ['<a class="navbar-brand" href="#">Home</a>', '<a class="navbar-brand" href="#">Logo</a>', '<span class="navbar-brand">Shop</span>']);
  boot('navbar-nav', ['<ul class="navbar-nav"></ul>', '<div class="navbar-nav"></div>', '<ol class="navbar-nav"></ol>']);
  boot('nav-link', ['<a class="nav-link" href="#">Home</a>', '<a class="nav-link" href="a.html">About</a>', '<a class="nav-link" href="#">Menu</a>']);
  boot('card', ['<div class="card"></div>', '<div class="card">Hi</div>', '<div class="card mb-3"></div>']);
  boot('card-body', ['<div class="card-body"></div>', '<div class="card-body">Text</div>', '<div class="card-body text-center"></div>']);
  boot('card-img-top', ['<img class="card-img-top" src="a.jpg">', '<img class="card-img-top" alt="Dog">', '<img src="b.jpg" class="card-img-top">']);
  boot('card-title', ['<h5 class="card-title">Title</h5>', '<h5 class="card-title">Pizza</h5>', '<h4 class="card-title">News</h4>']);
  boot('card-text', ['<p class="card-text">Hi</p>', '<p class="card-text">Details</p>', '<div class="card-text"></div>']);
  boot('form-control', ['<input class="form-control">', '<textarea class="form-control"></textarea>', '<select class="form-control"></select>']);
  boot('form-label', ['<label class="form-label">Name</label>', '<label class="form-label">Email</label>', '<label class="form-label">Age</label>']);
  boot('mb-3', ['<div class="mb-3"></div>', '<p class="mb-3">Hi</p>', '<div class="mb-3">Name</div>']);

  /* the topic of each line, used for Target Hunt levels and the teacher's check list: correct lines by what is in them;
     a broken line goes with the correct lines of the item it was made for */
  const topic = (c) => {
    if (/class="[^"]*\b(container|row|col|btn|navbar|nav-link|card|form-|fw-bold|text-center|bg-dark|mb-3)/.test(c)) return 'Bootstrap';
    if (c.charAt(0) !== '<' || /style=|<style/.test(c)) return 'CSS Styles';
    if (/<img/.test(c)) return 'Images';
    if (/<a[ >]/.test(c)) return 'Links';
    if (/<(ul|ol|li)\b/.test(c)) return 'Lists';
    if (/<(table|tr|td|th|thead|tbody)\b/.test(c)) return 'Tables';
    if (/<(form|input|label|select|textarea|button)\b/.test(c)) return 'Forms';
    if (/<(!DOCTYPE|html|head|body|title|link|script|nav|div)\b/i.test(c)) return 'Page Structure';
    return 'Text and Headings';
  };
  Object.keys(info).forEach((c) => { const e = info[c]; e.cat = topic(e.ok ? c : (items[e.keys[0]].filter((x) => x.ok)[0] || e).code); });

  Object.assign(T, {
    LESSON_ITEMS, LESSON_TITLE, LESSON_ORDER, topicOf: topic,
    examplesFor: (kind, name) => items[kind + ':' + name] || [],
    example: (code) => (Object.prototype.hasOwnProperty.call(info, code) ? info[code] : null)
  });
})(typeof window !== 'undefined' ? window : globalThis);
