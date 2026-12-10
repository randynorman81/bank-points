"""Adds a "Parsons problems" row as the LAST row of every lesson card on the IST unit pages (ist/unit-N/index.html), linking to that lesson's puzzles. Safe to run again.
Unit 1 and Units 7 to 10 use their own parsons.html (gen_u1_parsons.py, gen_concept_parsons.py); Unit 2 uses the Karel puzzles; Units 3 to 6 use the HTML/CSS/Bootstrap puzzles in ist/unit-6.
usage: python3 tools/ist/add_parsons_rows.py"""
import os, re, json
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
def keys_of(path, var):
    s = open(os.path.join(ROOT, path), encoding='utf-8').read(); i = s.index('{', s.index('window.' + var)); return s, i
def lesson_ids(path, var, lessons_key=True):
    s = open(os.path.join(ROOT, path), encoding='utf-8').read(); return set(re.findall(r'"(i\d+l\d+)":\{"num"', s))
KP = set(re.findall(r'"(\d+\.\d+)":\[\{"n"', open(os.path.join(ROOT, 'ist', 'unit-2', 'practice-data.js'), encoding='utf-8').read()))
SETS = {'ist/unit-6/practice-data.js': 'i3', 'ist/unit-6/practice-data-2.js': 'i7', 'ist/unit-6/practice-data-3.js': 'i8', 'ist/unit-6/practice-data-4.js': 'i9'}
HAVE = {}
for p in SETS: HAVE[SETS[p]] = lesson_ids(p, '')
def own(folder):
    return lambda cid: ('parsons.html?l=' + cid, True)
CONFIG = {
 'unit-2': lambda cid: ('practice.html?l=' + cid, cid in KP),
 'unit-6': lambda cid: ('practice.html?l=i3l%s&p=0' % cid.split('.')[1], 'i3l' + cid.split('.')[1] in HAVE['i3']),
 'unit-7': lambda cid: ('../unit-6/practice-2.html?l=i7l%s&p=0' % cid.split('.')[1], 'i7l' + cid.split('.')[1] in HAVE['i7']),
 'unit-8': lambda cid: ('../unit-6/practice-3.html?l=i8l%s&p=0' % cid.split('.')[1], 'i8l' + cid.split('.')[1] in HAVE['i8']),
 'unit-9': lambda cid: ('../unit-6/practice-4.html?l=i9l%s&p=0' % cid.split('.')[1], 'i9l' + cid.split('.')[1] in HAVE['i9']),
 'unit-3': own('unit-3'), 'unit-4': own('unit-4'), 'unit-13': own('unit-13'), 'unit-10': own('unit-10'),
}
SUB = {'unit-2': 'put the Karel code in order', 'unit-6': 'put the code in order', 'unit-7': 'put the code in order', 'unit-8': 'put the code in order', 'unit-9': 'put the code in order'}
for folder, f in CONFIG.items():
    p = os.path.join(ROOT, 'ist', folder, 'index.html'); s = open(p, encoding='utf-8').read()
    a = s.index('<div class="lpgrid">'); b = s.index('</article>')
    parts = s[a:b].split('<div class="lpcard">'); out = [parts[0]]; n = 0
    for part in parts[1:]:
        m = re.match(r'<div class="lpch"><span class="ln">(\d+\.\d+)</span>', part)
        if m and 'Parsons problems</b>' not in part:
            href, ok = f(m.group(1))
            if ok:
                row = '<a class="lprow" href="%s"><span class="ic">&#129513;</span><span class="tx"><b>Parsons problems</b><span>%s</span></span><span class="st">practice</span></a>' % (href, SUB.get(folder, '10 put-in-order puzzles'))
                i = part.rindex('</div>'); part = part[:i] + row + part[i:]; n += 1
        out.append(part)
    if n: open(p, 'w', encoding='utf-8').write(s[:a] + '<div class="lpcard">'.join(out) + s[b:]); print(folder, 'rows added', n)
    else: print(folder, 'nothing to add')
