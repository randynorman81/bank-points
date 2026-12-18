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


# ---------------------------------------------------------------- schematic symbols (drawn on a dark panel)
PW = "#7DD3DC"   # wire colour on the dark panel

def panel(w, h, label, inner):
    """a dark schematic panel so light wires and labels always have contrast"""
    return svg(w, h, label, rect(2, 2, w - 4, h - 4, LINE, "#10141C", 10, 1.5) + inner)

def wire(points, color=PW, sw=2.2):
    p = " ".join(f"{x},{y}" for x, y in points)
    return f'<polyline points="{p}" fill="none" stroke="{color}" stroke-width="{sw}" stroke-linejoin="round" stroke-linecap="round"/>'

def dot(x, y, color=PW):
    return f'<circle cx="{x}" cy="{y}" r="3.5" fill="{color}"/>'

def resistor_h(x, y, w=64, color=AMB):
    """horizontal zigzag resistor from (x, y) to (x + w, y)"""
    s = w / 8.0
    pts = [(x, y), (x + s, y), (x + 1.5 * s, y - 9), (x + 2.5 * s, y + 9), (x + 3.5 * s, y - 9), (x + 4.5 * s, y + 9), (x + 5.5 * s, y - 9), (x + 6.5 * s, y + 9), (x + 7 * s, y), (x + w, y)]
    return wire([(round(a, 1), round(b, 1)) for a, b in pts], color, 2.4)

def resistor_v(x, y, h=64, color=AMB):
    s = h / 8.0
    pts = [(x, y), (x, y + s), (x - 9, y + 1.5 * s), (x + 9, y + 2.5 * s), (x - 9, y + 3.5 * s), (x + 9, y + 4.5 * s), (x - 9, y + 5.5 * s), (x + 9, y + 6.5 * s), (x, y + 7 * s), (x, y + h)]
    return wire([(round(a, 1), round(b, 1)) for a, b in pts], color, 2.4)

def battery_v(x, y, color=OK):
    """vertical cell: + terminal at the top. Occupies y .. y+30; leads should meet it at (x, y) and (x, y+30)"""
    o = wire([(x, y), (x, y + 10)], PW) + f'<line x1="{x - 16}" y1="{y + 10}" x2="{x + 16}" y2="{y + 10}" stroke="{color}" stroke-width="3"/>'
    o += f'<line x1="{x - 9}" y1="{y + 20}" x2="{x + 9}" y2="{y + 20}" stroke="{color}" stroke-width="3"/>' + wire([(x, y + 20), (x, y + 30)], PW)
    o += text(x - 26, y + 8, "+", 14, color, "end", 700)
    return o

def led_h(x, y, color=RED):
    """horizontal LED from (x, y) to (x + 52, y), current flows left to right"""
    o = wire([(x, y), (x + 14, y)], PW) + f'<polygon points="{x + 14},{y - 12} {x + 14},{y + 12} {x + 38},{y}" fill="none" stroke="{color}" stroke-width="2.4" stroke-linejoin="round"/>'
    o += f'<line x1="{x + 38}" y1="{y - 12}" x2="{x + 38}" y2="{y + 12}" stroke="{color}" stroke-width="2.4"/>' + wire([(x + 38, y), (x + 52, y)], PW)
    o += f'<path d="M{x + 22} {y - 16} l8 -8 M{x + 30} {y - 14} l8 -8" stroke="{color}" stroke-width="2" fill="none" stroke-linecap="round"/>'
    return o

def meter(x, y, letter, color=AMB):
    return f'<circle cx="{x}" cy="{y}" r="15" fill="#10141C" stroke="{color}" stroke-width="2.2"/>' + text(x, y + 5, letter, 15, color, "middle", 700)

def label(x, y, s, color=INK, size=13, anchor="middle", weight=600):
    return text(x, y, s, size, color, anchor, weight)


def gnd(x, y):
    """ground symbol hanging below (x, y)"""
    return wire([(x, y), (x, y + 8)]) + wire([(x - 12, y + 8), (x + 12, y + 8)]) + wire([(x - 8, y + 14), (x + 8, y + 14)]) + wire([(x - 4, y + 20), (x + 4, y + 20)])

def switch_v(x, y, closed=False, color=AMB):
    """vertical pushbutton from (x, y) to (x, y + 50); open unless closed"""
    o = wire([(x, y), (x, y + 14)]) + dot(x, y + 14) + dot(x, y + 36) + wire([(x, y + 36), (x, y + 50)])
    o += wire([(x, y + 36), (x, y + 14)] if closed else [(x, y + 36), (x - 14, y + 18)], color, 2.6)
    return o
