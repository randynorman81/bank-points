"""Tiny SVG helpers in the same dark palette as ec/notes-engine.js, for diagrams inside notes."""
BG, LINE, INK, SOFT, ACC, AMB, RED, OK = "#151A24", "#3A4658", "#EAEFF6", "#8B9AAE", "#5FD8DF", "#FDD877", "#FCA5A5", "#34D399"
# darker text colours for labels drawn straight on the white page (outside the dark boxes)
DK, MU, RD, GD, AD, CD = "#1B2433", "#56616F", "#B42318", "#047857", "#9A6700", "#0E7490"

def svg(w, h, label, inner):
    defs = ('<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">'
            f'<path d="M0 0L10 5L0 10z" fill="{SOFT}"/></marker></defs>')
    return f'<svg viewBox="0 0 {w} {h}" role="img" aria-label="{label}">{defs}{inner}</svg>'

def rect(x, y, w, h, stroke=ACC, fill=BG, r=8, sw=2):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>'

def text(x, y, s, size=13, fill=INK, anchor="middle", weight=400):
    return f'<text x="{x}" y="{y}" font-size="{size}" font-weight="{weight}" fill="{fill}" text-anchor="{anchor}">{s}</text>'

def arrow(x1, y1, x2, y2, color=SOFT, dash=False):
    d = ' stroke-dasharray="5 4"' if dash else ""
    return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{color}" stroke-width="2"{d} marker-end="url(#ah)"/>'

def line(x1, y1, x2, y2, color=LINE, sw=1.5, dash=False):
    d = ' stroke-dasharray="4 4"' if dash else ""
    return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{color}" stroke-width="{sw}"{d}/>'

def poly(points, color=ACC, sw=2.5):
    p = " ".join(f"{x},{y}" for x, y in points)
    return f'<polyline points="{p}" fill="none" stroke="{color}" stroke-width="{sw}" stroke-linejoin="round"/>'
