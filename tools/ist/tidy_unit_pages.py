"""Tidies the IST unit pages (ist/unit-N/index.html) and can be run again at any time (it does nothing to a page that is already tidy).
  - removes the intro paragraph under the unit title
  - removes the Quiz games button, the Case files button, the quiz-game and interactive rows and the Interactives list
  - moves every study guide to one box at the bottom of the page: the unit PDFs, the practice test, a PDF for each lesson and the web study guide
Run it after a generator (mk_unit1_index.py, mk_unit2_index.py, mk_conc_index.py, mk_unit_pages.py) rewrites a unit page.   usage: python3 tools/ist/tidy_unit_pages.py"""
import os, re, glob
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
STYLE = '<style id="sg-bottom">.sg .sglist{margin-top:18px}.sg .sglist h3{margin:0 0 8px;font-size:16px}.sg .lpgrid{margin-top:6px}</style>'

def speedup(s):
    """Unit pages show at once: no script holds the page back. The site header comes ready-made from the server and /assets/chrome.js (added to every page) wires its search after the page has loaded,
    so the page's own nav.js, course-nav.js, weekbar.js and the little renderHeader() script are not needed; the Google font no longer blocks the first paint."""
    i = s.find('<footer')
    if i < 0: return s
    head, tail = s[:i], s[i:]
    tail = re.sub(r'<script src="\.\./\.\./assets/(?:nav|course-nav|weekbar)\.js(?:\?[^"]*)?"></script>\s*', '', tail)
    tail = re.sub(r'<script>\s*renderHeader\(\);\s*</script>\s*', '', tail)
    tail = re.sub(r'<script>\s*renderHeader\(\);(?:(?!</script>).)*?lesson-grid-root(?:(?!</script>).)*?</script>\s*', '', tail, flags=re.S)
    head = re.sub(r'<link rel="stylesheet" href="(https://fonts\.googleapis\.com/[^"]*)">', r'<link rel="stylesheet" href="\1" media="print" onload="this.media=\'all\'">', head)
    return head + tail

def tidy(s):
    a = s.find('<article class="lesson-content">'); b = s.find('</article>')
    if a < 0 or b < 0 or 'lpgrid' not in s[a:b]: return s
    head, body, tail = s[:a], s[a:b], s[b:]
    body = body.replace('<div class="side2">', '').replace('<!--/side2--></div>', '')
    # 1. the intro paragraph under the title
    body = re.sub(r'(<h1>.*?</h1>\s*)<p class="hint">.*?</p>\s*', r'\1', body, count=1, flags=re.S)
    # 2. buttons: quiz games and case files (the case files now sit inside the assignments that use them)
    body = re.sub(r'<a class="pbtn" href="(?:game\.html|caught-by-their-data\.html)">.*?</a>', '', body, flags=re.S)
    # the big Parsons button at the top (every lesson has its own Parsons row now)
    body = re.sub(r'<a class="pbtn" href="[^"]*">(?:(?!</a>).)*?<span>Parsons (?:puzzles|Problems)<small>.*?</a>', '', body, flags=re.S)
    body = re.sub(r'<a class="lprow"[^>]*hub=p[^>]*>(?:(?!</a>).)*?</a>', '', body, flags=re.S)
    # Meet Karel (Unit 2) sits on the same line as the unit title
    mk = re.search(r'<a class="pbtn" href="meet-karel\.html">(?:(?!</a>).)*?</a>', body, re.S)
    if mk and '<div class="uttl">' not in body:
        btn = mk.group(0).replace('class="pbtn"', 'class="pbtn mk"', 1); body = body.replace(mk.group(0), '', 1)
        body = re.sub(r'(<h1>[^<]*</h1>)', lambda m: '<div class="uttl">' + m.group(1) + btn + '</div>', body, count=1)
    body = re.sub(r'<div class="pbtns">\s*</div>', '', body)
    # 3. the study guide box: take it out of the page (it goes back at the bottom)
    m = re.search(r'(?:<style id="sg-bottom">.*?</style>)?<div class="sg" id="study-guide">.*?<!--/sg-->', body, re.S) or re.search(r'<div class="sg" id="study-guide">.*?</small></div></div></div>', body, re.S)
    box = m.group(0).replace('<!--/sg-->', '') if m else ''
    if m: body = body[:m.start()] + body[m.end():]
    # 4. lesson cards: collect each lesson's study guide row, drop quiz game, interactive and study guide rows
    guides = []
    for card in re.finditer(r'<div class="lpcard">.*?(?=<div class="lpcard">|</div></div>\s*(?:<h2|<div class="sg"|\s*$))', body, re.S):
        c = card.group(0)
        ln = re.search(r'<span class="ln">([^<]*)</span><span class="lt">([^<]*)</span>', c)
        row = re.search(r'<div class="lprow sg">.*?</span></div>', c, re.S)
        if ln and row: guides.append((ln.group(1), ln.group(2), row.group(0)))
    body = re.sub(r'<div class="lprow sg">.*?</span></div>', '', body, flags=re.S)
    body = re.sub(r'<a class="lprow[^"]*"[^>]*>(?:(?!</a>).)*?<b>(?:Quiz game|Interactive)</b>.*?</a>', '', body, flags=re.S)
    body = re.sub(r'<a class="resource-link" href="[^"]*(?:calendar|codehs-guide)[^"]*">.*?</a>(?:<br>)?', '', body, flags=re.S)
    body = re.sub(r'(?:<br>)+(?=\s*(?:</|<h2|$))', '', body)
    # 5. the Interactives list, and the quiz-games link in Review
    body = re.sub(r'<h2>Interactives</h2>.*?(?=<h2>|\Z)', '', body, flags=re.S)
    body = re.sub(r'<a class="resource-link" href="[^"]*game\.html[^"]*">(?:(?!</a>).)*?[Qq]uiz games?(?:(?!</a>).)*?</a>(?:<br>)?', '', body, flags=re.S)
    body = re.sub(r'<a class="resource-link" href="game\.html[^"]*">.*?</a>(?:<br>)?', '', body, flags=re.S)
    # 6. Review: the practice test and the study guides go into the box
    extra_btns, web = '', []
    def grab(mm):
        nonlocal extra_btns
        href, label = mm.group(1), mm.group(2)
        if 'practice-test' in href: extra_btns += '<div class="b1"><a class="big" href="%s">%s</a><small>practice questions for the whole unit</small></div>' % (href, label)
        elif 'study-guide' in href: web.append((href, label))
        else: return mm.group(0)
        return ''
    body = re.sub(r'<a class="resource-link" href="([^"]+)">(.*?)</a>(?:<br>)?', grab, body, flags=re.S)
    # a Review link that is already a row in the lesson list (the unit test) is a duplicate
    rows = set(re.findall(r'<a class="lprow[^"]*"[^>]*href="([^"]+)"', body))
    body = re.sub(r'<a class="resource-link" href="([^"]+)">.*?</a>(?:<br>)?', lambda mm: '' if mm.group(1) in rows else mm.group(0), body, flags=re.S)
    body = re.sub(r'<h2>Review</h2>\s*(?=<h2>|\Z)', '', body)
    # 7. sentences that mention what is gone
    body = re.sub(r'<p class="hint">Each lesson has its study guide, notes, walkthrough, assignment(?:,| and) (?:interactive and )?quiz game(?: where it has them)?\.(?: The interactives are at the bottom of this page\.)? ', '<p class="hint">', body)
    body = re.sub(r'<p>Each lesson has its study guide, notes and assignment\. (.*?) Each lesson has its interactive\.</p>', r'<p>Each lesson has its notes and assignment. \1</p>', body)
    # 7b. the tool buttons (web editor, colors, ...) sit at the bottom under the study guide, so the top matches Unit 1
    tools = ''
    em = re.search(r'<style>\.pbtns\{[^<]*</style><h2 id="tools">Tools</h2><div class="pbtns">.*?</div>', body, re.S)
    if em: tools = em.group(0); body = body[:em.start()] + body[em.end():]
    tm = re.search(r'(?:<style>\.pbtns\{[^<]*</style>)*<div class="pbtns">.*?</div>(?=\s*(?:<h2>Lessons|<style>|<p class="hint">))', body, re.S)
    if not tools and tm and body.find('<div class="lpgrid"') > tm.start() and 'class="lprow"' in tm.group(0):
        tools = tm.group(0); body = body[:tm.start()] + body[tm.end():]
        tools = '<style>.pbtns{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:9px;margin:6px 0 22px}.pbtns .lprow{margin:0}</style><h2 id="tools">Tools</h2>' + re.sub(r'<style>.*?</style>', '', tools, flags=re.S)
    # 7d. Units 4 and 5 have no Unit Test card
    if re.search(r'<h1>Unit [456] &mdash;', body):
        body = re.sub(r'<div class="lpcard"><div class="lpch"><span class="ln">Test</span><span class="lt">Unit Test</span></div>.*?</a></div>', '', body, flags=re.S)
    # 7e. Unit 7 has one lesson: the card is one wide row (title and buttons side by side)
    if '<h1>Unit 7 &mdash; Complete' in body:
        body = body.replace('<div class="lpgrid">', '<div class="lpgrid row1">', 1)
    # 7c. Unit 3 (HTML): Web Editor and HTML Colors are buttons beside the heading; no questions or videos buttons
    if re.search(r'<h1>Unit [3-6] &mdash; (?:Web Design|Advanced HTML|Intro to CSS|Bootstrap)', body):
        tools = ''
        body = re.sub(r'<style>\.pbtns\{[^<]*</style><div class="pbtns">.*?</div>(?=\s*(?:<h2>Lessons|<style>|<p class="hint">))', '', body, flags=re.S)
        if '<div class="uttl">' not in body:
            ico = lambda d: '<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#9b1c2c" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">%s</svg>' % d
            b1 = '<a class="pbtn mk" href="../unit-6/editor.html">' + ico('<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>') + '<span>Web Editor<small>practice freely</small></span></a>'
            b2 = '<a class="pbtn mk" href="../unit-6/html-colors.html">' + ico('<path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-1 1.6-2-.4-1 .2-2 1.4-2H17a4 4 0 0 0 4-4c0-5-4-10-9-10z"/><circle cx="7.5" cy="11" r=".8"/><circle cx="10" cy="7" r=".8"/><circle cx="15" cy="7.5" r=".8"/>') + '<span>HTML Colors<small>140+ colors</small></span></a>'
            body = re.sub(r'(<h1>[^<]*</h1>)', lambda m: '<div class="uttl">' + m.group(1) + b1 + b2 + '</div>', body, count=1)
    # 8. rebuild the box at the bottom
    if box:
        if extra_btns: box = re.sub(r'</div></div>$', extra_btns + '</div></div>', box)
        lst = ''
        if guides or web:
            rows = ''.join('<div class="lprow sg"><span class="ic">&#128196;</span><span class="tx"><b>%s %s</b><span>%s</span></span><span class="st">%s</span></div>' % (n, t, re.search(r'<span>(\d+-page PDF)</span>', r).group(1) if re.search(r'<span>(\d+-page PDF)</span>', r) else 'PDF', re.search(r'<span class="st">(.*?)</span></div>', r, re.S).group(1)) for n, t, r in guides)
            rows += ''.join('<a class="lprow" href="%s"><span class="ic">&#128214;</span><span class="tx"><b>%s</b><span>read on the website</span></span><span class="st">read</span></a>' % (h, re.sub(r'^(?:&#\d+;|&[a-z]+;)\s*', '', l)) for h, l in web)
            lst = '<div class="sglist"><h3>Study guide for each lesson</h3><div class="lpgrid"><div class="lpcard">%s</div></div></div>' % rows
        box = box[:-len('</div>')] + lst + '</div><!--/sg-->'
        if 'id="sg-bottom"' not in box: box = STYLE + box
        body = body.rstrip() + '\n' + box + (('\n' + tools) if tools else '') + '\n    '
    if '<div class="lpgrid row1">' in body and '<!--/sg-->' in body:
        a = body.find('<div class="lpgrid row1">'); z = body.find('<!--/sg-->') + len('<!--/sg-->')
        if a < z: body = body[:a] + '<div class="side2">' + body[a:z] + '<!--/side2--></div>' + body[z:]
    return speedup(head + body + tail)

if __name__ == '__main__':
    for p in sorted(glob.glob(os.path.join(ROOT, 'ist', 'unit-*', 'index.html'))):
        s = open(p, encoding='utf-8').read(); t = tidy(s)
        if t != s: open(p, 'w', encoding='utf-8').write(t); print('tidied', os.path.relpath(p, ROOT))
