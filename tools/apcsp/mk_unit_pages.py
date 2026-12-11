"""Gives every AP CSP unit page (apcsp/unit-N/index.html) the same structure as the IST unit pages:
   heading (with the Python Editor button beside it), Lessons, one card per lesson (Notes, Walkthrough, Assignment, Bonus game, Code tracing, Parsons problems last), study guide box at the bottom.
Safe to run again (it does nothing to a page that is already in this shape). Run it after tools/guides/linkgen.py rewrites units 3-5.
usage: python3 tools/apcsp/mk_unit_pages.py"""
import os, re, glob, sys
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
sys.path.insert(0, os.path.join(ROOT, 'tools', 'ist'))
import tidy_unit_pages as T

HINT = '<p class="hint">Each lesson has its notes. Where a lesson has a walkthrough, you need 100% on it to open the assignment. They open when your teacher opens them.</p>'
PY_BTN = ('<a class="pbtn mk" href="../../python/editor.html"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#9b1c2c" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'
          '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/></svg><span>Python Editor<small>practice freely</small></span></a>')
EDITOR_UNITS = {3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 17}   # folders whose lessons use the Python Editor

def row(href, ic, b, sub, st): return '<a class="lprow" href="%s"><span class="ic">%s</span><span class="tx"><b>%s</b><span>%s</span></span><span class="st">%s</span></a>' % (href, ic, b, sub, st)
def card(ln, lt, rows): return '<div class="lpcard"><div class="lpch"><span class="ln">%s</span><span class="lt">%s</span></div>%s</div>' % (ln, lt, ''.join(rows))
def esc(t): return t.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')

def keys(js, var):
    t = open(os.path.join(ROOT, 'python', js), encoding='utf-8').read()
    i = t.find(var); return set(re.findall(r'"(u\d+l\d+)":', t[i:])) if i >= 0 else set()

def old_style_cards(s, folder):
    """lesson list from UNIT_LESSONS -> cards (units that were only a list of links)"""
    base = re.search(r'UNIT_BASE = "([^"]*)"', s).group(1)
    lessons = re.findall(r'title: "((?:[^"\\]|\\.)*)", file: "([^"]*)"', s)
    cards, extra = [], []
    for title, f in lessons:
        title = title.replace('\\"', '"').replace("\\'", "'")
        if f.endswith('study-guide.html'): extra.append(('study', title, base + f)); continue
        m = re.match(r'^(\d+\.\d+)\s+(.*)$', title) or re.match(r'^(.*?)\s*\((\d+\.\d+(?: and \d+\.\d+)?)\)$', title) and None
        mm = re.match(r'^(.*?)\s*\(([\d.]+(?: and [\d.]+)?)\)$', title)
        d = re.match(r'^(Day \d+):\s*(.*?)(?:\s+\d\.\d [a-z])?$', title)
        if m: ln, lt = m.group(1), m.group(2)
        elif mm: ln, lt = mm.group(2), mm.group(1)
        elif d:
            fm = re.search(r'-(\d+)-(\d+)-([a-z])\.html$', f); ln, lt = ('%s.%s%s' % fm.groups()) if fm else d.group(1), d.group(2)
        elif 'Performance Task' in title: ln, lt = 'PT', title
        else: ln, lt = '', title
        short = {'Intro to Paired Programming & Collaboration': 'Intro to Paired Programming', 'AP Audit Checklist and Verification': 'AP Audit Checklist', 'Video, Reference Sheet, Written Responses': 'Video and Written Responses'}.get(lt, lt)   # keeps every card title on one line
        rows = [row(base + f, '&#128214;', 'Notes', esc(short), 'read')]
        pth = os.path.join(ROOT, 'apcsp', base.replace('../', '') + f) if True else None
        src = os.path.join(ROOT, 'apcsp', folder, base + f) if base else os.path.join(ROOT, 'apcsp', folder, f)
        src = os.path.normpath(src)
        if os.path.exists(src):
            t = open(src, encoding='utf-8').read(); depth = '../' if base == '' else '../'
            w = re.search(r'href="([^"]*editor\.html\?a=a\d+)"[^>]*>\s*Open the walkthrough', t)
            g = re.search(r'href="([^"]*editor\.html\?a=a\d+)"[^>]*>\s*Play the game', t)
            if w: rows.append(row('../' + w.group(1), '&#128187;', 'Walkthrough', esc(lt), '100 pts'))
            if g: rows.append(row('../' + g.group(1), '&#127918;', 'Bonus game', esc(lt), '10 pts'))
        cards.append(card(ln, esc(short), rows))
    return cards, extra

def add_practice_rows(body, U):
    ptr, trc = keys('parsons-u%d.js' % U, 'window.PARSONS'), keys('trace-u%d.js' % U, 'window.TRACES')
    def one(m):
        c = m.group(0); ln = re.search(r'<span class="ln">(\d+)\.(\d+)</span>', c)
        if not ln or int(ln.group(1)) != U or 'Parsons problems</b>' in c: return c
        k = 'u%dl%s' % (U, ln.group(2)); extra = ''
        if k in trc: extra += row('../../python/parsons.html?u=%d&tl=%s' % (U, k), '&#128269;', 'Code tracing', 'read the code, predict the output', 'practice')
        if k in ptr: extra += row('../../python/parsons.html?u=%d&l=%s' % (U, k), '&#129513;', 'Parsons problems', 'put the code in order', 'practice')
        return c[:-len('</div>')] + extra + '</div>'
    return re.sub(r'<div class="lpcard">.*?</div>(?=<div class="lpcard">|</div>)', one, body, flags=re.S)

def pdf_pages(path):
    try:
        import fitz
        return len(fitz.open(path))
    except Exception:
        return len(re.findall(rb'/Type\s*/Page[^s]', open(path, 'rb').read()))

def unit_box(U, body):
    """the study guide box for unit U: ZIP, whole-unit PDF (download and open in the browser), a PDF for every lesson, the web version when there is one"""
    DL = os.path.join(ROOT, 'apcsp', 'downloads')
    ups = glob.glob(os.path.join(DL, 'units', 'AP-CSP-Unit-%02d-*.pdf' % U))
    if not ups: return ''
    up = ups[0]; un = os.path.basename(up); zn = 'AP-CSP-Study-Guides-All-Units.zip'
    mb = lambda f: '%.1f MB' % (os.path.getsize(f) / 1e6)
    titles = {m.group(1): m.group(2) for m in re.finditer(r'<span class="ln">(\d+\.\d+[a-z]?)</span><span class="lt">([^<]*)</span>', body)}
    rows = ''
    for f in sorted(glob.glob(os.path.join(DL, 'lessons', 'AP-CSP-Lesson-%02d-*.pdf' % U))):
        n = os.path.basename(f); m = re.match(r'AP-CSP-Lesson-\d+-(\d+)(b?)-(.*)\.pdf', n)
        lid = '%d.%d%s' % (U, int(m.group(1)), m.group(2))
        title = titles.get(lid) or esc(m.group(3).replace('-', ' '))
        href = '../downloads/lessons/' + n
        rows += ('<div class="lprow sg"><span class="ic">&#128196;</span><span class="tx"><b>%s %s</b><span>%d-page PDF</span></span><span class="st">'
                 '<a href="%s" target="_blank" rel="noopener">Open</a> &nbsp;|&nbsp; <a href="%s" download>Download</a></span></div>') % (lid, title, pdf_pages(f), href, href)
    if os.path.exists(os.path.join(ROOT, 'apcsp', 'unit-%d' % U, 'unit-%d-study-guide.html' % U)):
        rows += '<a class="lprow" href="unit-%d-study-guide.html"><span class="ic">&#128214;</span><span class="tx"><b>Unit %d Study Guide, the web version</b><span>read on the website</span></span><span class="st">read</span></a>' % (U, U)
    return ('<style id="sg-bottom">.sg .sglist{margin-top:18px}.sg .sglist h3{margin:0 0 8px;font-size:16px}.sg .lpgrid{margin-top:6px}</style>'
            '<div class="sg" id="study-guide"><h2>Unit %d Study Guide</h2><p>Printable PDFs for this unit: the whole guide, or one lesson at a time. Every lesson has the key ideas in plain words, worked examples, tracing practice, common mistakes, and practice questions with answers.</p>'
            '<div class="btns3"><div class="b1"><a class="big alt" href="../downloads/%s" download>&#128230; All units (ZIP)</a><small>every unit, 19 PDFs</small></div>'
            '<div class="b1"><a class="big" href="../downloads/units/%s" download>&#128196; Download Whole Unit %d (PDF)</a><small>%d pages, %s</small></div>'
            '<div class="b1"><a class="big open" href="../downloads/units/%s" target="_blank" rel="noopener">&#128065; Open Unit %d in browser</a><small>opens in a new tab</small></div></div>'
            '<div class="sglist"><h3>Study guide for each lesson</h3><div class="lpgrid"><div class="lpcard">%s</div></div></div></div><!--/sg-->') % (U, zn, un, U, pdf_pages(up), mb(up), un, U, rows)

_LT = {}
def lesson_titles():
    if not _LT:
        s = open(os.path.join(ROOT, 'apcsp', 'unit-1', 'index.html'), encoding='utf-8').read()
        for m in re.finditer(r'<span class="ln">1\.(\d+[a-z]?)</span><span class="lt">([^<]*)</span>', s): _LT[m.group(1)] = m.group(2).replace('&amp;', '&')
    return _LT

def unit1_rows(body):
    """walkthrough, assignment and puzzle rows for each Unit 1 lesson (labs 101.N live in ist/lab/data.js; puzzles in apcsp/unit-1/)"""
    import json
    t = open(os.path.join(ROOT, 'ist', 'lab', 'data.js'), encoding='utf-8').read()
    labs = json.loads(t[t.find('{'):t.rfind('}') + 1])['lessons']
    kp = open(os.path.join(ROOT, 'apcsp', 'unit-1', 'parsons-data.js'), encoding='utf-8').read() if os.path.exists(os.path.join(ROOT, 'apcsp', 'unit-1', 'parsons-data.js')) else ''
    cp = open(os.path.join(ROOT, 'apcsp', 'unit-1', 'concept-data.js'), encoding='utf-8').read() if os.path.exists(os.path.join(ROOT, 'apcsp', 'unit-1', 'concept-data.js')) else ''
    def one(m):
        c = m.group(0); ln = re.search(r'<span class="ln">1\.(\d+)</span>', c)
        if not ln: return c
        n = ln.group(1); lid = '101.' + n; L = labs.get(lid, {})
        c = re.sub(r'<a class="lprow lab"[^>]*>.*?</a>', '', c, flags=re.S)
        c = re.sub(r'<a class="lprow" href="(?:practice|parsons)\.html[^"]*">.*?</a>', '', c, flags=re.S)
        extra = ''
        if L.get('w'):
            code = any(it.get('type') == 'karel' for st in L['w']['steps'] for it in st['items'])
            extra += ('<a class="lprow lab" href="../../ist/lab/lab.html?lab=%sw" data-lab="%sw"><span class="ic">&#128187;</span><span class="tx"><b>Walkthrough</b><span>%s</span></span><span class="st">auto-scored</span></a>'
                      % (lid, lid, 'Go through the notes and write Karel programs' if code else 'Go through the notes and answer the questions'))
        if L.get('a'):
            a = L['a']; extra += ('<a class="lprow lab" href="../../ist/lab/lab.html?lab=%sa" data-lab="%sa"><span class="ic">&#128221;</span><span class="tx"><b>Assignment</b><span>Assignment 1.%s: %s (%s)</span></span><span class="st">auto-scored</span></a>'
                                  % (lid, lid, n, esc(a.get('subject', L['title'])), esc(a.get('company', ''))))
        if '"1.%s":' % n in cp: extra += row('parsons.html?l=1.%s' % n, '&#129513;', 'Parsons problems', 'put the steps in order', 'practice')
        elif '"1.%s":' % n in kp: extra += row('practice.html?l=1.%s' % n, '&#129513;', 'Parsons problems', 'put the Karel code in order', 'practice')
        return c[:-len('</div>')] + extra + '</div>'
    body = re.sub(r'<div class="lpcard">.*?</div>(?=<div class="lpcard">|</div>)', one, body, flags=re.S)
    if 'lprow.lab' not in body:
        body = body.rstrip() + '\n<script>\n/* walkthrough and assignment rows are links only when the teacher has opened that lab (ist/lab/teacher.html); until then they show "opens soon" */\n(function () {\n  var rows = [].slice.call(document.querySelectorAll(".lprow.lab"));\n  function closeRow(a) { a.removeAttribute("href"); a.classList.add("off"); a.querySelector(".st").textContent = "opens soon"; }\n  rows.forEach(function (a) { a.setAttribute("data-href", a.getAttribute("href")); closeRow(a); });\n  fetch("/api/istlab", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "open" }) }).then(function (r) { return r.json(); }).then(function (d) {\n    var open = (d && d.open) || [];\n    rows.forEach(function (a) { if (open.indexOf(a.getAttribute("data-lab")) > -1) { a.setAttribute("href", a.getAttribute("data-href")); a.classList.remove("off"); a.querySelector(".st").textContent = "auto-scored"; } });\n  }).catch(function () {});\n})();\n</script>\n    '
    return body

_PYL = {}
def py_lessons():
    """python/lessons.js: for every lesson the walkthrough (w), assignment (p) and game (g) slot ids in the Python Editor"""
    if not _PYL:
        t = open(os.path.join(ROOT, 'python', 'lessons.js'), encoding='utf-8').read()
        for blk in re.finditer(r'\{ n: (\d+), name:.*?lessons: \[(.*?)\n  \] \}', t, re.S):
            for m in re.finditer(r'\{ id: "([^"]*)", t: "([^"]*)"(?:, notes: "[^"]*")?(?:, w: (\[[^\]]*\]|"[^"]*"))?(?:, p: "([^"]*)")?(?:, g: "([^"]*)")?', blk.group(2)):
                w = re.findall(r'a\d+', m.group(3) or '')
                _PYL[m.group(1)] = {'t': m.group(2), 'w': w, 'p': m.group(4), 'g': m.group(5)}
    return _PYL

_REC = {}
def py_records():
    if not _REC:
        t = open(os.path.join(ROOT, 'teacher-settings', 'python-records.js'), encoding='utf-8').read()
        for m in re.finditer(r'"(a\d+)":\{"title":"([^"]*)"[^{}]*?"points":(\d+)', t): _REC[m.group(1)] = (m.group(2), int(m.group(3)))
    return _REC

def py_unit_rows(body, U):
    """Walkthrough, Assignment, Mission/Bonus game (Python Editor slots) and the puzzle row for each lesson of units 6-19"""
    import json
    lm = json.load(open(os.path.join(ROOT, 'tools', 'guides', 'lessons-map.json'), encoding='utf-8'))
    pl = py_lessons()
    cp = ''
    cpath = os.path.join(ROOT, 'apcsp', 'unit-%d' % U, 'concept-data.js')
    if os.path.exists(cpath): cp = open(cpath, encoding='utf-8').read()
    ed = '../../python/editor.html#'
    def one(m):
        c = m.group(0); ln = re.search(r'<span class="ln">(\d+\.\d+)[^<]*</span>', c)
        if not ln or not ln.group(1).startswith('%d.' % U): return c
        key = ln.group(1); L = pl.get(key); M = lm.get(key, {})
        c = re.sub(r'<a class="lprow(?: lab)?"[^>]*href="[^"]*(?:editor\.html|parsons\.html)[^"]*"[^>]*>.*?</a>', '', c, flags=re.S)
        title = re.search(r'<span class="lt">([^<]*)</span>', c).group(1)
        extra = ''
        if L:
            for wi, w in enumerate(L['w']):
                extra += row(ed + w, '&#128187;', 'Walkthrough', title + (' (part %d)' % (wi + 1) if len(L['w']) > 1 else ''), '100 pts')
            if L['p']:
                pt = (M.get('p') or {}).get('title')
                extra += row(ed + L['p'], '&#128221;', 'Assignment', ('Assignment %s: %s' % (key, esc(pt))) if pt else 'Assignment %s' % key, '100 pts')
            if L['g']:
                g = M.get('g') or {}
                if not g.get('title'):
                    rc = py_records().get(L['g'])
                    if rc: g = {'title': rc[0], 'pts': rc[1]}
                big = (g.get('pts') or 0) >= 100
                extra += row(ed + L['g'], '&#127918;', 'Mission' if big else 'Bonus game', esc(g.get('title') or ('Game ' + key)), '100 pts' if big else '10 pts')
        if '"%s":' % key in cp: extra += row('parsons.html?l=%s' % key, '&#129513;', 'Parsons problems', 'put the steps in order', 'practice')
        return c[:-len('</div>')] + extra + '</div>'
    return re.sub(r'<div class="lpcard">.*?</div>(?=<div class="lpcard">|</div>)', one, body, flags=re.S)

def build(path):
    s = open(path, encoding='utf-8').read(); folder = os.path.basename(os.path.dirname(path)); U = int(folder.split('-')[1])
    a = s.find('<article class="lesson-content">'); b = s.find('</article>')
    if a < 0 or b < 0: return s
    body = s[a:b]
    if 'lpgrid' not in body:                                   # a page that was only a list of links
        cards, extra = old_style_cards(s, folder)
        if not cards: return s
        h1 = re.search(r'<h1>.*?</h1>', body, re.S).group(0)
        body = '<article class="lesson-content">\n      %s\n      <h2>Lessons</h2>\n      %s\n      <div class="lpgrid">%s</div>\n    ' % (h1, HINT, ''.join(cards))
        for kind, title, href in extra:
            pass
    else:
        body = re.sub(r'<!-- practice-buttons:start -->.*?<!-- practice-buttons:end -->\s*', '', body, flags=re.S)
        body = re.sub(r'(<h2>Lessons</h2>\s*)<p>.*?</p>', r'\1' + HINT, body, count=1, flags=re.S)
        if 'Parsons problems</b>' not in body and U in (3, 4, 5): body = add_practice_rows(body, U)
    if U in (2, 6): body = body.replace('<div class="lpgrid">', '<div class="lpgrid eq">', 1)   # Unit 2: card titles and white rows line up across the cards
    # the page styles (no sidebar, study guide box, lesson cards): same blocks the IST pages carry
    if '.lpgrid{display:grid' not in s:
        ref = open(os.path.join(ROOT, 'apcsp', 'unit-3', 'index.html'), encoding='utf-8').read()
        blocks = [m.group(0) for m in re.finditer(r'<style[^>]*>.*?</style>', ref, re.S) if re.search(r'no sidebar|^\s*<style[^>]*>\.sg\{|\.lpgrid\{display:grid', m.group(0))]
        body = body.rstrip() + '\n' + ''.join(blocks) + '\n    '
    if 'no sidebar' not in s and 'lesson-sidebar{display:none}' not in s:
        body = body.rstrip() + '\n<style>/* no sidebar, content uses the whole page width */.lesson-layout{grid-template-columns:1fr;max-width:none}.lesson-sidebar{display:none}</style>\n    '
    if U == 1 and 'lpgrid' in body: body = unit1_rows(body)
    if 6 <= U <= 19 and 'lpgrid' in body: body = py_unit_rows(body, U)
    # every unit that has study guide PDFs gets the same box as IST's (units 3-5 get theirs from tools/guides/linkgen.py)
    if U not in (3, 4, 5) and glob.glob(os.path.join(ROOT, 'apcsp', 'downloads', 'units', 'AP-CSP-Unit-%02d-*.pdf' % U)):
        body = re.sub(r'(?:<style id="sg-bottom">.*?</style>)?<div class="sg" id="study-guide">.*?<!--/sg-->\s*', '', body, flags=re.S)
        body = body.rstrip() + '\n' + unit_box(U, body) + '\n    '
    # no intro text or editor link between the heading and Lessons (same as IST)
    body = re.sub(r'(</h1>|</div>)(\s*(?:<p\b[^>]*>.*?</p>|<a class="resource-link"[^>]*>.*?</a>)\s*)+(?=\s*<h2>Lessons)', r'\1\n      ', body, flags=re.S)
    # the Python Editor button beside the heading
    if U in EDITOR_UNITS and '<div class="uttl">' not in body:
        body = re.sub(r'(<h1>[^<]*</h1>)', lambda m: '<div class="uttl">' + m.group(1) + PY_BTN + '</div>', body, count=1)
    s = s[:a] + body + s[b:]
    s = T.tidy(s)
    # a short practice test button: the long description goes under it, like the other study guide buttons
    s = re.sub(r'<div class="b1"><a class="big" href="([^"]*practice-test\.html)">(&#9989; Unit \d+ Practice Test) \(([^)]*)\)</a><small>[^<]*</small></div>',
               lambda m: '<div class="b1"><a class="big" href="%s">%s</a><small>%s</small></div>' % (m.group(1), m.group(2), m.group(3)), s)
    s = re.sub(r'<h2>Review</h2>\s*(?=<div id="prev-next-root"|</article>)', '', s)
    s = re.sub(r'<!-- (?:practice-buttons|study-guide|lesson-cards):(?:start|end) -->\s*', '', s)
    s = re.sub(r'<div class="unit-grid" id="lesson-grid-root"></div>\s*', '', s)
    s = re.sub(r'<div id="prev-next-root" class="prev-next-nav"></div>\s*', '', s)
    # inline style blocks go to the end of the article so the heading and Lessons sit next to each other (same spacing as IST)
    a = s.find('<article class="lesson-content">'); b = s.find('</article>')
    if a >= 0 and b > a:
        body = s[a:b]; keep = []
        def grab(m):
            if 'id="sg-bottom"' in m.group(0): return m.group(0)
            keep.append(m.group(0)); return ''
        body = re.sub(r'<style\b[^>]*>.*?</style>', grab, body, flags=re.S)
        body = re.sub(r'\n[ \t]*(?:\n[ \t]*)+', '\n', body)
        s = s[:a] + body.rstrip() + ''.join(keep) + '\n    ' + s[b:]
    return s

if __name__ == '__main__':
    for p in sorted(glob.glob(os.path.join(ROOT, 'apcsp', 'unit-*', 'index.html'))):
        s = open(p, encoding='utf-8').read(); t = build(p)
        if t != s: open(p, 'w', encoding='utf-8').write(t); print('built', os.path.relpath(p, ROOT))
