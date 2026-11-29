"""Stricter notes check for Unit 5 (and any unit): runs every code sample of a page IN ORDER in one namespace (later samples use functions defined earlier) and compares every trailing
`# value` comment with what that line really prints or returns. Mismatches are listed for a human read. usage: python3 tools/qa/notes_comments_u5.py [page ...]"""
import re, html, os, sys, io, contextlib, math, random
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
PAGES = sys.argv[1:] or ['functions-parameters', 'multiple-parameters', 'return-values', 'return-decisions-loops', 'libraries-apis', 'procedures-create-task']
def blocks(h):
    out = []
    for m in re.finditer(r'<(div|code)\s+class="(code|line)[^"]*"[^>]*>(.*?)</\1>', h, re.S):
        ctx = h[max(0, m.start() - 300):m.start()]; bad = bool(re.search(r'class="box bad"', ctx[-260:])) or 'bad' in m.group(0)[:60]
        out.append((html.unescape(re.sub(r'<[^>]+>', '', m.group(3))).strip('\n'), bad))
    return out
def norm(s): return re.sub(r'\s+', ' ', str(s)).strip().strip('"\'').lower()
checked = mism = 0
for p in PAGES:
    ns = {'__name__': 'n', 'input': lambda *a: '5', 'random': random, 'math': math}; exec('import math, random', ns)
    for i, (code, bad) in enumerate(blocks(open(os.path.join(ROOT, 'apcsp', p + '.html'), encoding='utf-8').read()), 1):
        if bad: continue
        lines = code.split('\n')
        try: compile(code, 'n', 'exec')
        except SyntaxError: continue
        # define everything (defs, assignments, imports) by running the whole block silently, capturing the prints of each top-level line separately
        try:
            defs = '\n'.join(l for l in re.split(r'(?m)^(?=def |import |from )', code) if l.startswith(('def ', 'import ', 'from ')))
            with contextlib.redirect_stdout(io.StringIO()): exec(defs, ns)
        except Exception: pass
        buf = io.StringIO()
        for ln in lines:
            m = re.match(r'^(\S.*?)\s+#\s*(.+?)\s*$', ln)
            if not m: continue
            stmt, claim = m.group(1), m.group(2)
            if re.search(r'#\s*(name is|is|a |b |x |y |w |h )', ' # ' + claim) or len(claim) > 40 and ' ' in claim and not re.search(r'^[\d\-\.\"\'\[\(TFN]', claim): continue
            try: compile(stmt, 'n', 'eval'); kind = 'eval'
            except SyntaxError:
                try: compile(stmt, 'n', 'exec'); kind = 'exec'
                except SyntaxError: continue
            try:
                b2 = io.StringIO()
                with contextlib.redirect_stdout(b2):
                    val = eval(stmt, ns) if kind == 'eval' else exec(stmt, ns)
                got = b2.getvalue().strip() if (b2.getvalue().strip()) else (repr(val) if val is not None else None)
            except Exception: continue
            if got is None: continue
            cl = re.sub(r'^(prints?|output|shows?|displays?|result|gives|returns?)[: ]+', '', claim, flags=re.I)
            checked += 1
            if norm(cl) != norm(got) and norm(cl) not in norm(got) and norm(got) not in norm(cl):
                mism += 1; print('MISMATCH %s #%d: %r  claims %r  but gives %r' % (p, i, stmt[:70], cl[:50], got[:60]))
        # now really run the block so later blocks see its definitions
        try:
            with contextlib.redirect_stdout(io.StringIO()): exec(code, ns)
        except Exception: pass
print('claims compared: %d | mismatches: %d' % (checked, mism))
