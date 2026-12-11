"""AP CSP start-of-year Pretest (100 AP-style questions, 20 for each Big Idea).
Sources: tools/apcsp/pretest/q1_creative.json q2_data.json q3_algorithms.json q4_systems.json q5_impact.json  (each a list of {t, s, [c], o[4], a[1-2 indices], e})
Writes apcsp/pretest.html using the same page and engine as the unit practice tests.
usage: python3 tools/apcsp/mk_pretest.py                 build the page
       python3 tools/apcsp/mk_pretest.py --check FILE    validate one source file (20 questions)"""
import json, os, re, sys, collections
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
SRC = ['q1_creative', 'q2_data', 'q3_algorithms', 'q4_systems', 'q5_impact']
TOPICS = {'Creative': 'Creative Development', 'Data': 'Data', 'Algorithms': 'Algorithms and Programming', 'Systems': 'Systems and Networks', 'Impact': 'Impact of Computing'}

def check(qs, label):
    errs = []
    if len(qs) != 20: errs.append('%s: %d questions, need exactly 20' % (label, len(qs)))
    pos = collections.Counter(); multi = 0; stems = set()
    for i, q in enumerate(qs, 1):
        w = '%s #%d' % (label, i)
        for k in ('t', 's', 'o', 'a', 'e'):
            if k not in q or not q[k]: errs.append('%s: missing %s' % (w, k))
        if errs and not all(k in q for k in ('t', 's', 'o', 'a', 'e')): continue
        if q['t'] not in TOPICS: errs.append('%s: topic %r' % (w, q['t']))
        if len(q['o']) != 4 or len(set(q['o'])) != 4: errs.append('%s: need 4 different options' % w)
        if not q['a'] or len(q['a']) > 2 or any((not isinstance(j, int)) or j < 0 or j > 3 for j in q['a']) or len(set(q['a'])) != len(q['a']): errs.append('%s: bad answer %r' % (w, q['a']))
        sel2 = 'Select two answers' in q['s']
        if sel2 != (len(q['a']) == 2): errs.append('%s: "Select two answers" text and answer count disagree' % w)
        if len(q['a']) == 2: multi += 1
        elif len(q['a']) == 1: pos[q['a'][0]] += 1
        if q['s'] in stems: errs.append('%s: duplicate stem' % w)
        stems.add(q['s'])
        if len(re.sub(r'<[^>]+>', '', q['s']).split()) > 75: errs.append('%s: stem too long' % w)
        if 'c' in q and not isinstance(q['c'], str): errs.append('%s: c must be text' % w)
    if multi != 2: errs.append('%s: %d select-two questions, need exactly 2' % (label, multi))
    for j in range(4):
        if not (2 <= pos[j] <= 7): errs.append('%s: right answer is letter %s %d times (spread them: 2 to 7 each)' % (label, 'ABCD'[j], pos[j]))
    return errs

def build():
    allq = []
    for f in SRC:
        qs = json.load(open(os.path.join(ROOT, 'tools', 'apcsp', 'pretest', f + '.json'), encoding='utf-8'))
        errs = check(qs, f)
        if errs: raise SystemExit('\n'.join(errs))
        allq += qs
    assert len(allq) == 100
    # interleave the Big Ideas so no topic is a solid block: question i takes the next one from each topic in turn
    by = [allq[k * 20:(k + 1) * 20] for k in range(5)]
    order = [by[k][i] for i in range(20) for k in range(5)]
    t = open(os.path.join(ROOT, 'apcsp', 'unit-3', 'unit-3-practice-test.html'), encoding='utf-8').read()
    t = t.replace('<title>Unit 3 Practice Test | AP CSP</title>', '<title>Computer Science Principles Pretest | AP CSP</title>')
    a = t.find('<nav class="pillnav">'); b = t.find('<script>')
    body = '''<nav class="pillnav">
  <a href="index.html">&larr; AP CSP</a>
  <a href="#test" class="current">Pretest</a>
</nav>

<header class="hero">
  <div class="wrap">
    <div class="brief-no">AP CSP &nbsp;/&nbsp; START OF THE YEAR &nbsp;/&nbsp; PRETEST</div>
    <h1>Computer Science Principles Pretest</h1>
    <p class="deck">One hundred questions in the style of the AP exam, twenty for each of the five Big Ideas. You are not expected to know most of this yet. Take it before Unit 1, answer honestly, and read each explanation. Your score by Big Idea shows where to focus, and you can take it again at the end of the year to see how far you have come.</p>
    <div class="meta">
      <span class="chip">All <b>five Big Ideas</b></span>
      <span class="chip"><b id="heroCount">0</b> AP-style questions</span>
      <span class="chip">Every answer <b>explained</b></span>
    </div>
    <a class="cta" href="#test">Start the pretest &darr;</a>
  </div>
</header>

<section class="part" id="test">
  <div class="wrap">
    <div class="part-head"><div class="part-tag">Q</div><h2>Pretest (AP Style)</h2></div>
    <p class="lede">Questions are worded the way the AP exam words them. Trace any code on paper before you choose. You get one try per question, and the explanation shows after you answer. "Select two" questions need exactly two choices before you can check. Use the buttons to look at one Big Idea at a time.</p>

    <div class="testbar">
      <div class="score" id="score">0 / 0 <span>correct &middot; 0 left</span></div>
      <div class="filters" id="filters"></div>
      <button class="tbtn" id="missedBtn" type="button">Show missed only</button>
      <button class="tbtn danger" id="resetBtn" type="button">Reset</button>
    </div>
    <div class="done-msg" id="doneMsg"></div>
    <div id="quiz"></div>
  </div>
</section>


'''
    script = t[b:]
    lab = json.dumps({k: v for k, v in TOPICS.items()})
    script = re.sub(r'<script>\nvar LAB=\{.*?\};\nvar Q = \[.*?\n\];\n', lambda m: '<script>\nvar LAB=' + lab + ';\nvar Q = ' + json.dumps(order, ensure_ascii=False, indent=0) + ';\n', script, count=1, flags=re.S)
    script = script.replace("var KEY='apcsp-u3-pt-v2'", "var KEY='apcsp-pretest-v1'")
    script = script.replace('["Variables", "Input", "Joining", "Indexing", "Slicing", "Find", "Math", "Tracing"]', json.dumps(list(TOPICS)))
    old = re.search(r"dm\.innerHTML='<h3>Finished.*?</p>';", script, re.S).group(0)
    new = ("var by={};Q.forEach(function(q,i){var r=by[q.t]=by[q.t]||[0,0];r[1]++;if(same(state[i],q.a))r[0]++;});"
           "var rows=Object.keys(by).map(function(k){return '<li>'+(LAB[k]||k)+': <b>'+by[k][0]+' / '+by[k][1]+'</b></li>';}).join('');"
           "dm.innerHTML='<h3>Finished: '+right+' / '+Q.length+' ('+pct+'%)</h3><p style=\"color:#C4CDD8\">This is a starting point, not a grade. Your score for each Big Idea:</p><ul style=\"color:#C4CDD8\">'+rows+'</ul><p style=\"color:#C4CDD8\">Click “Show missed only” to read the explanations again. You can Reset and retake it at the end of the year.</p>';")
    script = script.replace(old, new, 1)
    out = t[:a] + body + script
    open(os.path.join(ROOT, 'apcsp', 'pretest.html'), 'w', encoding='utf-8').write(out)
    print('pretest.html written:', len(order), 'questions')

if __name__ == '__main__':
    if len(sys.argv) > 2 and sys.argv[1] == '--check':
        qs = json.load(open(sys.argv[2], encoding='utf-8')); errs = check(qs, os.path.basename(sys.argv[2]))
        print('OK' if not errs else '\n'.join(errs)); sys.exit(1 if errs else 0)
    build()
