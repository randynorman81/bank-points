#!/usr/bin/env python3
"""Rebuilds ec/v6/unit-N/index.html in the same card layout as the IST and AP CSP unit pages.
Everything on a card comes from the unit's own data files (notes-data.js, assignments-data.js, parsons-data.js),
so the page can never list a lesson that has no notes or an assignment that does not exist.
Run from the repo root:  python3 tools/site/mk_ec_units.py"""
import json, re, subprocess, sys, html
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
V6 = ROOT / "ec" / "v6"

LOADER = r"""
const fs=require('fs'),vm=require('vm');
const dir=process.env.UNIT_DIR;const w={};w.window=w;
const ctx=vm.createContext(w);
const out={};
for(const [f,k] of [['notes-data.js','NOTES_DATA'],['assignments-data.js','V6_ASSIGN'],['parsons-data.js','V6_PARSONS']]){
  try{vm.runInContext(fs.readFileSync(dir+'/'+f,'utf8'),ctx);out[k]=w[k]||null;}catch(e){out[k]=null;out[k+'_err']=String(e);}
}
console.log(JSON.stringify(out));
"""

def load(unit_dir):
    import os
    r = subprocess.run(["node", "-e", LOADER], capture_output=True, text=True, check=True, env=dict(os.environ, UNIT_DIR=str(unit_dir)))
    return json.loads(r.stdout)

def esc(s):
    return html.escape(str(s), quote=True)

CSS = (".pbtns{display:flex;flex-wrap:wrap;gap:14px;margin:6px 0 22px}.pbtn{display:flex;align-items:center;gap:14px;flex:1 1 280px;max-width:520px;padding:16px 20px;border:1.5px solid #c7d2fe;border-radius:14px;background:#eef0ff;color:#1e1b4b;text-decoration:none;font-weight:800;font-size:1.15rem;box-shadow:0 2px 8px rgba(79,70,229,.12)}.pbtn:hover{background:#e0e7ff;border-color:#818cf8}.pbtn svg{flex:none}.pbtn small{display:block;font-weight:500;font-size:.82rem;color:#4338ca;margin-top:2px}.lesson-content a.pbtn,.lesson-content a.pbtn span{color:#1e1b4b;text-decoration:none}.lesson-content a.pbtn small{color:#4338ca}"
       ".lpgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px;margin:18px 0 26px}.lpcard{border:1px solid #c9dcf3;border-radius:12px;background:#f4f9ff;padding:14px 14px 6px}.lpch{display:flex;gap:9px;align-items:baseline;margin-bottom:8px}.lpch .ln{color:#b45309;font:700 .95em ui-monospace,Menlo,monospace}.lpch .lt{font-weight:700;line-height:1.25}.lprow{display:flex;gap:11px;align-items:center;padding:9px 11px;margin:0 0 9px;border:1px solid #b9d3f0;border-radius:9px;background:#eaf4ff;color:#0f172a;text-decoration:none}a.lprow:hover{background:#dcecff;border-color:#7fb0e8}a.lprow,a.lprow .tx span{color:#0f172a;text-decoration:none}.lprow .ic{font-size:1.25em}.lprow .tx{min-width:0}.lprow .tx b{display:block;font:700 .68em ui-monospace,Menlo,monospace;letter-spacing:.09em;text-transform:uppercase;color:#475569}.lprow .tx span{display:block;line-height:1.25}.lprow .st{margin-left:auto;font-size:.8em;color:#475569;white-space:nowrap;text-align:right}"
       "/* no sidebar: content uses the whole page width */.lesson-layout{grid-template-columns:1fr;max-width:none}.lesson-sidebar{display:none}"
       ".uttl{margin:0 0 6px!important}.uttl .pbtn.mk{margin:4px 0!important}.ublurb{margin:10px 0}"
       ".ustats{display:flex;flex-wrap:wrap;gap:10px;margin:2px 0 6px}.ustats span{background:#fff;border:1px solid #d9dee5;border-radius:99px;padding:5px 14px;font-size:.88rem;font-weight:700;color:#16202e}")

SVG = {
 "parsons": '<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#9b1c2c" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="5" rx="1.5"/><rect x="4" y="11" width="16" height="5" rx="1.5"/><path d="M7 19h10"/></svg>',
 "assign": '<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#9b1c2c" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h8l4 4v14H7z"/><path d="M15 3v4h4M10 12h6M10 16h6"/></svg>',
 "pico": '<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#9b1c2c" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 3v3M12 3v3M15 3v3M9 18v3M12 18v3M15 18v3M3 9h3M3 12h3M3 15h3M18 9h3M18 12h3M18 15h3"/></svg>',
}

def pbtn(href, svg, title, small):
    return f'<a class="pbtn mk" href="{esc(href)}">{SVG[svg]}<span>{esc(title)}<small>{esc(small)}</small></span></a>'

def row(href, ic, label, sub, st, blank=False):
    t = ' target="_blank" rel="noopener"' if blank else ""
    return (f'<a class="lprow" href="{esc(href)}"{t}><span class="ic">{ic}</span>'
            f'<span class="tx"><b>{esc(label)}</b><span>{esc(sub)}</span></span><span class="st">{esc(st)}</span></a>')

def build(unit_num):
    ud = V6 / f"unit-{unit_num}"
    idx = (ud / "index.html").read_text()
    title = re.search(r"<h1>(Unit \d+[^<]*)</h1>", idx) or re.search(r"UNIT_TITLE = \"([^\"]+)\"", idx)
    title = html.unescape(title.group(1))
    # the unit blurb: keep the existing sentence, whichever layout (old plain page or this one) we are rebuilding from
    blurb = re.search(r"<p class=\"ublurb\">(.*?)</p>", idx, re.S) or re.search(r"</h1>\s*(?:<[^>]*>\s*)*?<p>(\d+ meetings?\..*?)</p>", idx, re.S) or re.search(r"<p>(\d+ meetings?\..*?)</p>", idx, re.S)
    blurb = blurb.group(1).strip() if blurb else ""
    lessons = json.loads(re.search(r"UNIT_LESSONS = (\[.*?\]);", idx, re.S).group(1))
    data = load(ud)
    A = (data.get("V6_ASSIGN") or {}).get("lessons", {})
    P = (data.get("V6_PARSONS") or {}).get("lessons", {})
    N = data.get("NOTES_DATA") or {}
    cards, tot_pts, tot_pz = [], 0, 0
    for L in lessons:
        m = re.match(r"(\d+\.\d+) (.*)", L["title"]); lid, lname = m.group(1), m.group(2)
        base = L["file"][:-5]
        rows = [row(L["file"], "&#128203;", "Lesson page", "bell ringer, notes and assignment", "open")]
        if lid in N or (ud / f"{base}-notes.html").exists():
            rows.append(row(f"{base}-notes.html", "&#128214;", "Notes", lname, "read", True))
        if lid in A:
            pts = A[lid].get("points", 0); tot_pts += int(pts)
            rows.append(row(f"assignments.html#a{lid.replace('.', '-')}", "&#128221;", "Assignment", A[lid]["title"], f"{pts} pts"))
        if lid in P and P[lid].get("problems"):
            n = len(P[lid]["problems"]); tot_pz += n
            rows.append(row(f"parsons.html?l={lid}", "&#129513;", "Parsons problems", f"put the steps in order: {n} problems", "practice"))
        cards.append(f'<div class="lpcard"><div class="lpch"><span class="ln">{lid}</span><span class="lt">{esc(lname)}</span></div>{"".join(rows)}</div>')
    btns = [pbtn("parsons.html", "parsons", "Parsons Problems", "all lessons in this unit"),
            pbtn("assignments.html", "assign", "Assignments", "every assignment in this unit")]
    if unit_num in (4, 5):
        btns.append(pbtn("../../../pico/editor.html", "pico", "Pico Editor", "run MicroPython circuits"))
    stats = f'<div class="ustats"><span>{len(lessons)} lessons</span><span>{tot_pts} assignment points</span><span>{tot_pz} Parsons problems</span></div>'
    head, rest = idx.split('<div class="lesson-layout">', 1)
    head = re.sub(r"<style id=\"ec-unit-css\">.*?</style>\s*", "", head, flags=re.S)
    head = head.replace("</head>", f'<style id="ec-unit-css">{CSS}</style>\n</head>', 1)
    tail = rest[rest.index("</article>") + len("</article>"):]
    # drop the sidebar script data we no longer need on the unit page (the lesson pages keep theirs)
    body = ('<div class="lesson-layout">\n    <aside class="lesson-sidebar" id="lesson-sidebar-root"></aside>\n\n    <article class="lesson-content">\n'
            f'      <div class="uttl"><h1>{esc(title.replace(": ", " &mdash; ", 1) if False else title)}</h1>{"".join(btns)}</div>\n'
            f'      <p class="ublurb">{blurb}</p>\n      {stats}\n'
            '      <h2>Lessons</h2>\n      <p>Each lesson has its own page, notes, assignment and Parsons practice. Assignments are turned in through Google Classroom.</p>\n'
            f'      <div class="lpgrid">{"".join(cards)}</div>\n    </article>')
    out = head + body + tail
    (ud / "index.html").write_text(out)
    return unit_num, len(lessons), tot_pts, tot_pz

if __name__ == "__main__":
    units = [int(a) for a in sys.argv[1:]] or range(1, 15)
    for u in units:
        print("unit %d: %d lessons, %d points, %d parsons problems" % build(u))
