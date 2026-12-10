"""Gives pages that carry their own dark notes styles (inline <style>) the homepage light look. Re-runnable: skips converted pages."""
import re, glob, os, sys
sys.path.insert(0, os.path.dirname(__file__))
MARK = "/* t18-light */"
LIGHT = open(os.path.join(os.path.dirname(__file__), "lighten_notes.py")).read().split('LIGHT = MARK + """')[1].split('"""')[0]
LIGHT = MARK + LIGHT
def fix(css):
    for old in ["#C4CDD8", "#DCE4EE", "#E6EAF8", "#F6D6D6", "#DDE4EE", "#D6DEE8", "#F3D2D2"]: css = css.replace(old, "var(--tx)")
    css = re.sub(r"color:#fff\b", "color:var(--hd)", css)
    css = css.replace("color:#0B0E14", "color:#fff").replace("#3A4658", "#9aa5b4")
    return css
n = 0
for f in glob.glob("ist/**/*.html", recursive=True) + glob.glob("ec/**/*.html", recursive=True) + glob.glob("apcsp/**/*.html", recursive=True):
    s = open(f).read()
    if "site-header-root" in s or MARK in s: continue
    if "--rule:" not in s or "--bg:#0" not in s.replace(" ", ""): continue   # only the notes-family inline themes
    blocks = list(re.finditer(r"<style>(.*?)</style>", s, re.S))
    if not blocks: continue
    out, last = [], 0
    for b in blocks:
        out.append(s[last:b.start(1)]); out.append(fix(b.group(1))); last = b.end(1)
    out.append(s[last:]); s = "".join(out)
    i = s.rfind("</style>")
    s = s[:i] + "\n" + LIGHT + s[i:]
    open(f, "w").write(s); n += 1
print("converted", n, "pages")
