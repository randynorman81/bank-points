"""Second pass: refreshes the light block and the extra color swaps in files already converted by lighten_notes.py / lighten_pages.py."""
import glob, re, os
MARK = "/* t18-light */"
LIGHT = MARK + open(os.path.join(os.path.dirname(__file__), "lighten_notes.py")).read().split('LIGHT = MARK + """')[1].split('"""')[0]
SWAP = ["#DDE4EE", "#D6DEE8", "#F3D2D2"]
n = 0
files = ["ist/unit-4/notes.css", "ec/unit-2/notes.css", "ec/notes-extra.css", "ist/unit-8/notes8.css"] + glob.glob("ist/**/*.html", recursive=True) + glob.glob("ec/**/*.html", recursive=True) + glob.glob("apcsp/**/*.html", recursive=True)
for f in files:
    s = open(f).read()
    if MARK not in s: continue
    head, tail = s.split(MARK, 1)
    for old in SWAP: head = head.replace(old, "var(--tx)")
    # the old light block runs to the end of its <style>/file; keep whatever follows it
    end = tail.find("</style>")
    rest = tail[end:] if end > -1 else ""
    open(f, "w").write(head + LIGHT + rest); n += 1
print("refreshed", n)
