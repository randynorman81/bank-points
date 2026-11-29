"""Spelling, punctuation and grammar-rule check of every student-facing string of Units 3 and 4 (and 5 with --u5). Run with the guides venv:
   tools/guides/.venv/bin/python tools/qa/text_check.py [--u5]        (first: node tools/qa/corpus_u34.mjs)
It lists each distinct problem ONCE with a few places it appears, so a person can review the list. Nothing is changed by this script."""
import json, re, sys, os, html, collections
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from spellchecker import SpellChecker
sp = SpellChecker()
ALLOW = set(open(os.path.join(ROOT, 'tools/qa/text_allow.txt')).read().split()) if os.path.exists(os.path.join(ROOT, 'tools/qa/text_allow.txt')) else set()
corpus = json.load(open(os.path.join(ROOT, 'tools/qa/_corpus_u5.json'), encoding='utf-8'))
def js(s): return json.loads(s[s.index('{'):s.rindex('}') + 1])
def walk(o, src, out):
    if isinstance(o, str): out.append({'src': src, 't': o})
    elif isinstance(o, list): [walk(i, src, out) for i in o]
    elif isinstance(o, dict): [walk(v, src, out) for k, v in o.items() if k not in ('re', 'flags', 'label', 'id', 'game', 'sol', 'ex', 'expect', 'pieces', 'valid', 'checks', 'mcKey', 'slot', 'ins', 'code', 'tips')]
# training voice for the Unit 5 walkthroughs
_tu = open(os.path.join(ROOT, 'python/training-u5.js'), encoding='utf-8').read().split('window.PY_TRAIN_U5 = ')[1]
o = json.loads(_tu[:_tu.index('\n};') + 2])
tmp = []; walk(o, 'training-u5', tmp); corpus += [x for x in tmp if re.search(r'[A-Za-z]{3}', x['t'])]
# workplace emails / reviews / file text for the assignments
W = open(os.path.join(ROOT, 'python/workplace.js'), encoding='utf-8').read()
for n in range(151, 157):
    m = re.search(r'W\.a%d = (\{.*?\});\n' % n, W, re.S)
    if m:
        d = json.loads(m.group(1)); tmp = []; walk([d['email'], d['review'], [f['text'] for f in d['files']]], 'workplace a%d' % n, tmp); corpus += tmp
# Parsons stories and steps, trace intros and step texts
P5 = js(open(os.path.join(ROOT, 'python/parsons-u5.js'), encoding='utf-8').read())
for lid, L in P5['lessons'].items():
    for k, p in enumerate(L['problems']): corpus += [{'src': 'parsons %s #%d' % (lid, k + 1), 't': p['title']}, {'src': 'parsons %s #%d' % (lid, k + 1), 't': p['story']}] + [{'src': 'parsons %s #%d step' % (lid, k + 1), 't': x} for x in p['steps']]
for lid, L in js(open(os.path.join(ROOT, 'python/trace-u5.js'), encoding='utf-8').read()).items():
    for k, t in enumerate(L['traces']): corpus += [{'src': 'trace %s #%d' % (lid, k + 1), 't': t['intro']}] + [{'src': 'trace %s #%d step' % (lid, k + 1), 't': s[2]} for s in t['steps']]
# practice test
h = open(os.path.join(ROOT, 'apcsp/unit-5/unit-5-practice-test.html'), encoding='utf-8').read(); a = h.index('var Q = ['); Q = json.loads(h[a + 8:h.index('];', a) + 1])
for k, q in enumerate(Q, 1): corpus += [{'src': 'unit-5-practice-test Q%d' % k, 't': x} for x in [q['s'], q['e']] + q['o']]
# game questions (distinct prompts, choices and explanations from the generated bank)
gp = '/private/tmp/claude-501/game_u5.json'
if os.path.exists(gp):
    seenq = set()
    for q in json.load(open(gp)):
        for x in [q['prompt'], q.get('why', '')] + list(q['choices']):
            if isinstance(x, str) and x not in seenq: seenq.add(x); corpus.append({'src': 'game ' + str(q['id']), 't': x})
if os.environ.get('NOTES_ONLY'):     # notes pages + study guide text instead of the lesson tools
    from bs4 import BeautifulSoup
    corpus = []
    for pg in ('functions-parameters', 'multiple-parameters', 'return-values', 'return-decisions-loops', 'libraries-apis', 'procedures-create-task'):
        sp_ = BeautifulSoup(open(os.path.join(ROOT, 'apcsp', pg + '.html'), encoding='utf-8').read(), 'html.parser')
        for x in sp_(['script', 'style', 'code', 'pre']): x.decompose()
        for el in sp_.find_all(['p', 'li', 'td', 'th', 'h1', 'h2', 'h3', 'h4', 'div', 'span', 'summary', 'a']):
            if el.find(['p', 'li', 'td', 'th', 'div']): continue
            tx = el.get_text(' ', strip=True)
            if re.search(r'[A-Za-z]{3}', tx): corpus.append({'src': 'notes ' + pg, 't': tx})
    sys.path.insert(0, os.path.join(ROOT, 'tools', 'guides'))
    g = open(os.path.join(ROOT, 'tools/guides/units/u05.py'), encoding='utf-8').read()
    for m in re.finditer(r'"((?:[^"\\]|\\.){25,})"', g): corpus.append({'src': 'guide u05', 't': m.group(1)})
def prose(t):
    t = re.sub(r'\[\[([^\]|]*)\|[^\]]*\]\]', r'\1', t); t = re.sub(r'```.*?```', ' ', t, flags=re.S); t = re.sub(r'`[^`]*`', 'CODE', t)
    t = re.sub(r'</?(b|i|em|strong|code|u|span|br)[^>]*>', '', t)
    t = re.sub(r'<[^>]+>', ' ', t); t = html.unescape(t); t = re.sub(r'\*\*|__', '', t); t = re.sub(r'https?://\S+', ' ', t); return t
seen = {}; found = collections.defaultdict(list)
def flag(kind, detail, src): found[(kind, detail)].append(src)
for item in corpus:
    raw = item['t']; src = item['src']
    if '[code]' in src or not isinstance(raw, str) or not re.search(r'[A-Za-z]{3}', raw): continue
    key = raw
    if key in seen: continue
    seen[key] = src; t = prose(raw)
    if raw.count('**') % 2 and '**' not in re.findall(r'`[^`]*`', raw).__str__() : flag('unbalanced **', raw[:70], src)
    if raw.count('`') % 2: flag('unbalanced backtick', raw[:70], src)
    if re.sub(r'`[^`]*`', '', raw).count('(') != re.sub(r'`[^`]*`', '', raw).count(')'): flag('unbalanced ( )', raw[:70], src)
    if re.sub(r'`[^`]*`', '', t).count('"') % 2: flag('odd number of double quotes', raw[:70], src)
    if re.search(r'\[\[(?![^\]]*\|[^\]]*\]\])', raw): flag('broken [[help link]]', raw[:70], src)
    if re.search('[—–]', raw): flag('dash character', raw[:70], src)
    if re.search(r'\S  \S', t) and '<' not in raw: flag('double space', raw[:70], src)
    for m in re.finditer(r'\b([A-Za-z]+) \1\b', t, re.I):
        if m.group(1).lower() not in ('that', 'had', 'code', 'true', 'false', 'x', 'so', 'is', 'very'): flag('doubled word', m.group(0), src)
    for m in re.finditer(r'\b(a|an) ([A-Za-z]+)', t):
        art, nxt = m.group(1).lower(), m.group(2).lower()
        if nxt == 'code' or nxt in ('hour', 'honest', 'honor', 'heir', 'int', 'f', 'html', 'mph', 'x', 'sql', 'fl', 'mc', 'url', 'uber', 'usual', 'one', 'once', 'user', 'unit', 'useful', 'use', 'used', 'unique', 'uniform', 'union', 'universal', 'utf', 'unicode', 'uppercase', 'if', 'and', 'or', 'not'): continue
        if (art == 'a' and nxt[0] in 'aeiou') or (art == 'an' and nxt[0] not in 'aeiou'): flag('a/an', m.group(0), src)
    if re.search(r'[a-z][.!?][A-Z][a-z]', t): flag('no space after a period', raw[:80], src)
    if re.search(r'[a-z],[A-Za-z]', t): flag('no space after a comma', raw[:80], src)
    if re.search(r'\s[,;:!?](\s|$)', t): flag('space before punctuation', raw[:80], src)
    if re.search(r'[,;:]{2,}|(?<!\.)\.\.(?!\.)|\?\?|!!', t): flag('doubled punctuation', raw[:80], src)
    if re.search(r'\.\s+[a-z]', re.sub(r'\b(e\.g|i\.e|vs|etc)\.', '', t)): flag('sentence starts with a lowercase letter', raw[:80], src)
    if re.search(r"\b(its|it's)\s+(a|an|the|not|been|going|time)\b", t, re.I) and re.search(r"\bits (a|an|the|not|been|going|time)\b", t, re.I): flag("its/it's", raw[:80], src)
    if re.search(r"\bit's (own|self|name|value|type|length|index|result|turn|place)\b", t, re.I): flag("it's/its", raw[:80], src)
    if re.search(r'\byour (a|an|the|not|going|welcome)\b', t, re.I): flag("your/you're", raw[:80], src)
    if re.search(r'\b(more|less|better|bigger|smaller|larger|greater|fewer|rather|other) then\b', t, re.I): flag('then/than', raw[:80], src)
    if re.search(r'\b(alot|teh|recieve|seperate|occured|definately|wich|thier|wierd|untill|acheive|begining|existance|goverment|enviroment)\b', t, re.I): flag('common misspelling', raw[:80], src)
    for w in re.findall(r"[A-Za-z][A-Za-z']*", t):
        lw = w.lower().strip("'")
        if len(lw) <= 2 or lw in ALLOW or lw == 'code': continue
        base = re.sub(r"'(s|t|re|ve|ll|d)$", '', lw)
        if base in ALLOW or base in sp or lw in sp or (base.endswith("n") and base[:-1] in ALLOW): continue
        if "'" in lw and base in sp: continue
        flag('unknown word', lw, src)
print('distinct strings checked:', len(seen))
order = ['unbalanced **', 'unbalanced backtick', 'unbalanced ( )', 'odd number of double quotes', 'broken [[help link]]', 'dash character', 'double space', 'doubled word', 'a/an', 'no space after a period', 'no space after a comma', 'space before punctuation', 'doubled punctuation', 'sentence starts with a lowercase letter', "its/it's", "it's/its", "your/you're", 'then/than', 'common misspelling', 'unknown word']
tot = 0
for kind in order:
    items = [(d, v) for (k, d), v in found.items() if k == kind]
    if not items: continue
    tot += len(items); print('\n== %s (%d distinct)' % (kind, len(items)))
    for d, v in sorted(items, key=lambda x: -len(x[1]))[:int(os.environ.get('SHOW', '60'))]: print('   %-60s x%-3d %s' % (d[:60], len(v), v[0]))
print('\nTOTAL distinct findings:', tot)
