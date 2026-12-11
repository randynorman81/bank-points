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
        elif d: ln, lt = d.group(1), d.group(2)
        elif 'Performance Task' in title: ln, lt = 'PT', title
        else: ln, lt = '', title
        rows = [row(base + f, '&#128214;', 'Notes', esc(lt), 'read')]
        pth = os.path.join(ROOT, 'apcsp', base.replace('../', '') + f) if True else None
        src = os.path.join(ROOT, 'apcsp', folder, base + f) if base else os.path.join(ROOT, 'apcsp', folder, f)
        src = os.path.normpath(src)
        if os.path.exists(src):
            t = open(src, encoding='utf-8').read(); depth = '../' if base == '' else '../'
            w = re.search(r'href="([^"]*editor\.html\?a=a\d+)"[^>]*>\s*Open the walkthrough', t)
            g = re.search(r'href="([^"]*editor\.html\?a=a\d+)"[^>]*>\s*Play the game', t)
            if w: rows.append(row('../' + w.group(1), '&#128187;', 'Walkthrough', esc(lt), '100 pts'))
            if g: rows.append(row('../' + g.group(1), '&#127918;', 'Bonus game', esc(lt), '10 pts'))
        cards.append(card(ln, esc(lt), rows))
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
    # the page styles (no sidebar, study guide box, lesson cards): same blocks the IST pages carry
    if '.lpgrid{display:grid' not in s:
        ref = open(os.path.join(ROOT, 'apcsp', 'unit-3', 'index.html'), encoding='utf-8').read()
        blocks = [m.group(0) for m in re.finditer(r'<style[^>]*>.*?</style>', ref, re.S) if re.search(r'no sidebar|^\s*<style[^>]*>\.sg\{|\.lpgrid\{display:grid', m.group(0))]
        body = body.rstrip() + '\n' + ''.join(blocks) + '\n    '
    if 'no sidebar' not in s and 'lesson-sidebar{display:none}' not in s:
        body = body.rstrip() + '\n<style>/* no sidebar, content uses the whole page width */.lesson-layout{grid-template-columns:1fr;max-width:none}.lesson-sidebar{display:none}</style>\n    '
    # Unit 1 has a web study guide and a PDF: they go in the study guide box at the bottom
    if os.path.exists(os.path.join(ROOT, 'apcsp', folder, 'unit-%d-study-guide.html' % U)) and 'id="study-guide"' not in body:
        pdf = 'unit-%d-study-guide.pdf' % U; has_pdf = os.path.exists(os.path.join(ROOT, 'apcsp', folder, pdf))
        btns = ('<div class="b1"><a class="big" href="%s" download>&#128196; Download Whole Unit %d (PDF)</a><small>PDF</small></div>'
                '<div class="b1"><a class="big open" href="%s" target="_blank" rel="noopener">&#128065; Open Unit %d in browser</a><small>opens in a new tab</small></div>') % (pdf, U, pdf, U) if has_pdf else ''
        box = ('<div class="sg" id="study-guide"><h2>Unit %d Study Guide</h2><p>Printable study guide for this unit.</p><div class="btns3">%s</div>'
               '<div class="sglist"><h3>Study guide for each lesson</h3><div class="lpgrid"><div class="lpcard"><a class="lprow" href="unit-%d-study-guide.html"><span class="ic">&#128214;</span><span class="tx"><b>Unit %d Study Guide, the web version</b><span>read on the website</span></span><span class="st">read</span></a></div></div></div></div><!--/sg-->') % (U, btns, U, U)
        body = body.rstrip() + '\n' + box + '\n    '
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
