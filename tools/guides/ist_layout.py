"""Print layout rules for the IST study guides (Units 1-10).
  * small margins (0.25 in at the sides), generous space between sections;
  * every section (a heading with its text, table, example or picture), every table, picture, trace and example stays WHOLE on one page;
  * a section that is too tall for a page is split into two labeled parts (the second one says "continued"), a too-tall table is split by rows with its header repeated,
    and a too-tall picture is shrunk until it fits;
  * the page-by-page check is real: every block gets an invisible marker, the PDF is built, and any block whose start and end are on different pages is fixed and the book is built again.
usage in a builder:   html, recipe = ist_layout.layout(html, make_pdf)    then for a second pass with the same structure:   html2 = ist_layout.replay(html2, recipe)"""
import re, os, math
from bs4 import BeautifulSoup, NavigableString, Tag
import fitz

CSS = """<style id="istlayout">
@page { margin: .52in .25in .6in .25in; }
@page cover { margin: 0; }
@page plain { margin: .52in .25in .6in .25in; }
body { font-size: 10.2pt; line-height: 1.6; }
.sec { break-inside: avoid; page-break-inside: avoid; margin: 0 0 .36in; }
.sec > h3 { break-after: avoid; page-break-after: avoid; margin: .03in 0 .14in; }
.sec p { margin: 0 0 .85em; }
.sec ul, .sec ol { margin: .2em 0 .9em; }
.sec li { margin: .25em 0; }
.tblwrap, figure.fig, .callout, .example, .warn, .hint-panel, .trace, .hx, .keep, .glance, .pq, table.cmp, .code, pre.code { break-inside: avoid; page-break-inside: avoid; }
.tblwrap { margin: .12in 0 .22in; }
table.cmp td, table.cmp th { padding-top: 5.2pt; padding-bottom: 5.2pt; }
.callout, .example, .warn, .hint-panel { margin: .16in 0 .24in; }
figure.fig { margin: .16in 0 .26in; }
.chapter { break-before: page; }
.practice > .pq { margin-bottom: 11pt; }
</style>"""

def _w(el):
    """a rough height in text lines"""
    if isinstance(el, NavigableString): return len(str(el).strip()) / 105.0
    n = el.name; cls = " ".join(el.get("class", []))
    if n == "table" or "tblwrap" in cls: return 1.4 * len(el.find_all("tr")) + 1.2
    if n in ("ul", "ol"): return sum(max(1, len(li.get_text()) / 100.0) + .3 for li in el.find_all("li"))
    if n == "p": return len(el.get_text()) / 105.0 + .8
    if n == "figure" or el.find("svg"):
        sv = el.find("svg"); vb = (sv.get("viewBox") or "0 0 680 250").split() if sv else ["0", "0", "680", "250"]
        try: return float(vb[3]) / float(vb[2]) * 700 / 17.0 + 3
        except Exception: return 16
    if "hx" in cls or "trace" in cls: return 20
    return len(el.get_text()) / 95.0 + 2.2

def mark(html):
    """add invisible start and end markers to every block that must stay whole; returns (html, {id: kind})"""
    soup = BeautifulSoup(html, "html.parser"); kinds = {}; n = 0
    sel = [("sec", "div.sec"), ("tbl", "div.tblwrap"), ("fig", "figure.fig"), ("hx", "div.hx"), ("trace", "div.trace")]
    for kind, css in sel:
        for el in soup.select(css):
            if kind == "tbl" and el.find_parent(class_="sec") is None: pass
            n += 1; kinds[n] = kind
            a = soup.new_tag("span", attrs={"class": "zz", "style": "font-size:1pt;line-height:0;color:#fff"}); a.string = "ZZS%dZZ" % n
            b = soup.new_tag("span", attrs={"class": "zz", "style": "font-size:1pt;line-height:0;color:#fff"}); b.string = "ZZE%dZZ" % n
            el.insert(0, a); el.append(b); el["data-zid"] = str(n)
    return str(soup), kinds

def spills(pdf, kinds):
    d = fitz.open(pdf); where = {}
    for pi, pg in enumerate(d):
        t = pg.get_text()
        for m in re.finditer(r"ZZ([SE])(\d+)ZZ", t): where.setdefault((m.group(1), int(m.group(2))), pi)
    out = []
    for i in kinds:
        s, e = where.get(("S", i)), where.get(("E", i))
        if s is not None and e is not None and s != e: out.append(i)
    d.close(); return out

def _split_table(soup, wrap):
    tb = wrap.find("table")
    rows = tb.find_all("tr", recursive=False) or tb.find_all("tr")
    if len(rows) < 4: return False
    head, body = rows[0], rows[1:]; half = len(body) // 2
    new = BeautifulSoup(str(wrap), "html.parser").find("div"); nt = new.find("table")
    for r in nt.find_all("tr")[1:]: r.decompose()
    for r in body[half:]: nt.append(BeautifulSoup(str(r), "html.parser").find("tr"))
    for r in body[half:]: r.decompose()
    wrap.insert_after(new); return True

def _split_sec(soup, sec):
    h3 = sec.find("h3", recursive=False)
    kids = [c for c in sec.children if isinstance(c, Tag) and c is not h3 and "zz" not in (c.get("class") or [])]
    if len(kids) >= 2:
        ws = [_w(k) for k in kids]; tot = sum(ws); acc = 0; best = 1; bd = 1e9
        for i in range(1, len(kids)):
            acc = sum(ws[:i]); d = abs(acc - tot / 2)
            if d < bd: bd, best = d, i
        new = soup.new_tag("div", attrs={"class": sec.get("class", [])})
        if h3 is not None:
            nh = BeautifulSoup(str(h3), "html.parser").find("h3")
            nh.append(" (continued)"); new.append(nh)
        for k in kids[best:]: new.append(k.extract())
        sec.insert_after(new); return True
    if len(kids) == 1:
        k = kids[0]; wrap = k if "tblwrap" in (k.get("class") or []) else k.find("div", class_="tblwrap")
        if wrap is not None and _split_table(soup, wrap):
            new = soup.new_tag("div", attrs={"class": sec.get("class", [])})
            nxt = wrap.find_next_sibling("div", class_="tblwrap")
            if h3 is not None: nh = BeautifulSoup(str(h3), "html.parser").find("h3"); nh.append(" (continued)"); new.append(nh)
            new.append(nxt.extract()); sec.insert_after(new); return True
        st = k.get("style") or ""; m = re.search(r"zoom:([\d.]+)", st); z = float(m.group(1)) if m else 1.0
        if z > 0.55: k["style"] = (re.sub(r"zoom:[\d.]+;?", "", st) + ";zoom:%.2f" % (z * 0.88)).strip(";"); return True
    return False

def apply_fix(html, bad, kinds, log=None):
    """html is the UNMARKED book; bad = marker ids that cross a page. Returns the fixed book."""
    mk, _ = mark(html); soup = BeautifulSoup(mk, "html.parser"); unfixable = []
    for i in sorted(bad, reverse=True):
        el = soup.find(attrs={"data-zid": str(i)}); kind = kinds[i]
        if el is None: continue
        ok = False
        if kind == "sec": ok = _split_sec(soup, el)
        elif kind == "tbl": ok = _split_table(soup, el)
        elif kind in ("fig", "hx", "trace"):
            z = float(re.search(r"zoom:([\d.]+)", el.get("style", "") or "").group(1)) if "zoom:" in (el.get("style") or "") else 1.0
            if z > 0.55: el["style"] = (re.sub(r"zoom:[\d.]+;?", "", el.get("style") or "") + ";zoom:%.2f" % (z * 0.88)).strip(";"); ok = True
        if not ok: unfixable.append((i, kind, (el.get_text()[:60] if el else "")))
    for z in soup.select("span.zz"): z.decompose()
    for el in soup.select("[data-zid]"): del el["data-zid"]
    return str(soup), unfixable

def with_css(html):
    return html.replace("</head>", CSS + "</head>", 1) if 'id="istlayout"' not in html else html

def layout(html, make_pdf, max_iter=6, log=print):
    """html: the finished book (no markers). make_pdf(html_with_markers) -> path of a PDF. Returns (fixed html, recipe) where recipe lists the zoom/split decisions."""
    html = with_css(html); recipe = []
    for it in range(max_iter):
        mk, kinds = mark(html); pdf = make_pdf(mk); bad = spills(pdf, kinds)
        if not bad: log("layout: clean after %d pass(es)" % it); return html, recipe
        log("layout pass %d: %d block(s) cross a page" % (it + 1, len(bad)))
        recipe.append(bad); html, un = apply_fix(html, bad, kinds)
        if un: log("  cannot split: %s" % un[:4])
    log("layout: still %d crossing after %d passes" % (len(bad), max_iter)); return html, recipe

def replay(html, recipe):
    html = with_css(html)
    for bad in recipe:
        mk, kinds = mark(html); html, _ = apply_fix(html, bad, kinds)
    return html
