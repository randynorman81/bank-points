"""Turns the dark notes stylesheets into the homepage (template 18) look. Safe to re-run: skips files already converted."""
import re, sys
FILES = ["ist/unit-4/notes.css", "ec/unit-2/notes.css", "ec/notes-extra.css", "ist/unit-8/notes8.css"]
MARK = "/* t18-light */"
IMPORT = "@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=optional');\n"
LIGHT = MARK + """
:root{--bg:#eef1f4;--panel:#fff;--card:#fff;--ink:#16202e;--ink-soft:#56616f;--rule:#d9dee5;--hd:#16202e;--tx:#2f3a48;
 --acc:#9b1c2c;--acc-tint:rgba(155,28,44,.07);--acc-ink:#9b1c2c;
 --bad:#b91c1c;--bad-tint:rgba(185,28,28,.07);--good:#15803d;--good-tint:rgba(21,128,61,.08);
 --ard:#00747b;--ard-tint:rgba(0,116,123,.08);--ard-ink:#00747b;--red:#b91c1c;--red-tint:rgba(185,28,28,.07);--red-ink:#b91c1c;
 --hi:#b7791f;--hi-tint:rgba(183,121,31,.1);--hi-ink:#8a5a00;--lo:#2563eb;--lo-tint:rgba(37,99,235,.08);--lo-ink:#1d4ed8;--ok:#15803d}
body{font-family:'Plus Jakarta Sans',"Manrope",system-ui,sans-serif;background:#eef1f4;color:var(--ink)}
h1,h2,h3,h4{font-family:'Plus Jakarta Sans',system-ui,sans-serif;font-weight:800;letter-spacing:-.02em}
.pillnav{background:#fff;border-bottom:1px solid var(--rule)}
.pillnav a,.tabs button,.btnrow button,.stepnav button{background:#fff}
.box,.cardx,.tblwrap,.tabpanel,.guesscard,.stepper,.callout{border-radius:16px;box-shadow:0 2px 10px #16202e0d}
a{color:#9b1c2c}
code{background:#16202e12;color:#16202e}
.code,.codeblock,pre{background:#16202e;color:#e6ebf2}
.code code,pre code{background:none;color:inherit}
.hero{background:#fff;border-bottom:1px solid var(--rule)}
.hero::before{background:radial-gradient(circle at 12% 15%,rgba(155,28,44,.08),transparent 45%)}
.final{background:#131c29}.final h2,.final p,.final .sig{color:#fff}.final p{color:#cbd5e1}.final .back{color:#fff;border-color:#e08b95}
"""
for f in FILES:
    s = open(f).read()
    if MARK in s: print("already", f); continue
    for old in ["#C4CDD8", "#DCE4EE", "#E6EAF8", "#F6D6D6"]:
        s = s.replace(old, "var(--tx)")
    s = re.sub(r"color:#fff\b", "color:var(--hd)", s)
    s = s.replace("color:#0B0E14", "color:#fff")
    s = s.replace("#3A4658", "#9aa5b4")
    open(f, "w").write(IMPORT + s + "\n" + LIGHT)
    print("converted", f)
