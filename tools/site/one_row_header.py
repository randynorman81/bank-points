"""Makes the site header one short row: logo and school name, the menu icons, a magnifying glass (opens the search), then the Now-in pill, Ask Mr. Norman and Daily Hunt.
Patches the generated home/course/section pages (and the template) and assets/site-header.css. Safe to run again.   usage: python3 tools/site/one_row_header.py"""
import os, re
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
PAGES = ['index.html', 'ist/index.html', 'apcsp/index.html', 'ec/index.html', 'games/index.html', 'class-tools/index.html', 'news/index.html', 'teachers/index.html', 'tools/site/template18.html']
def css(p, pill, now, hunt):
    """p = class prefix ('' or 'ch-')"""
    t = '.%stop' % p
    return (
    "%(t)s{display:flex;align-items:center;flex-wrap:wrap;column-gap:14px;padding:0 clamp(16px,3vw,56px)}"
    "%(t)s .%(p)sin{display:contents}"
    "%(t)s .%(p)slogo{order:0;font-size:30px;margin:0 6px 0 0}%(t)s .%(p)slogo img{height:30px}"
    "%(t)s %(pill)s{order:1;padding:8px 2px 9px}"
    "%(t)s .%(p)ssearch{order:2;flex:none;min-width:0;max-width:none;margin:0 auto 0 -6px;position:relative}"
    "%(t)s .%(p)ssearch input{display:none}"
    "%(t)s .%(p)ssearch>span{position:static;display:grid;place-items:center;width:38px;height:38px;border-radius:50%%;background:#9b1c2c;color:#fff;cursor:pointer;pointer-events:auto}"
    "%(t)s .%(p)ssearch.open input{display:block;position:absolute;top:46px;left:0;width:min(420px,86vw);z-index:31;padding:12px 18px}"
    "%(t)s .%(p)ssearch.open .%(p)sres{top:98px;left:0;right:auto;width:min(420px,86vw)}"
    "%(t)s %(now)s{order:3;margin:0}"
    "%(t)s .%(p)sask{order:4}"
    "%(t)s %(hunt)s{order:5;margin:0}" % dict(t=t, p=p, pill=pill, now=now, hunt=hunt))
BLOCK_T = '<style id="hdr1">/*hdr1*/' + css('', '.pills a:not(.hunt)', '#now', '.pills a.hunt') + '</style>'
BLOCK_CH = '/*hdr1*/' + css('ch-', '.ch-pills a.ch-p', '.ch-pills .ch-now', '.ch-pills a.ch-hunt') + '\n'
JS = "<script id=\"hdr1js\">(function(){var S='.search,.ch-search';function sx(e){return e&&e.closest(S)}document.addEventListener('click',function(e){var s=sx(e.target),ic=e.target.closest('.search>span,.ch-search>span');[].forEach.call(document.querySelectorAll('.search.open,.ch-search.open'),function(x){if(x!==s)x.classList.remove('open')});if(ic){s.classList.toggle('open');if(s.classList.contains('open'))s.querySelector('input').focus()}});document.addEventListener('keydown',function(e){if(e.key==='Escape')[].forEach.call(document.querySelectorAll('.search.open,.ch-search.open'),function(x){x.classList.remove('open')});if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('.search>span,.ch-search>span')){e.preventDefault();e.target.click()}});[].forEach.call(document.querySelectorAll('.search>span,.ch-search>span'),function(i){i.setAttribute('role','button');i.setAttribute('tabindex','0');i.setAttribute('aria-label','Search')})})();</script>"
for p in PAGES:
    f = os.path.join(ROOT, p); s = open(f, encoding='utf-8').read()
    if 'id="hdr1"' in s: continue
    i = s.find('.top .pills a{color'); j = s.find('</style>', i)
    assert i > 0 and j > 0, p
    s = s[:j + len('</style>')] + BLOCK_T + s[j + len('</style>'):]
    k = s.rfind('</body>'); s = s[:k] + JS + s[k:]
    open(f, 'w', encoding='utf-8').write(s); print('patched', p)
f = os.path.join(ROOT, 'assets', 'site-header.css'); s = open(f).read()
if '/*hdr1*/' not in s: open(f, 'w').write(s.rstrip() + '\n' + BLOCK_CH); print('patched site-header.css')

# ---- red menu bar: white icon tiles, white text (hdr2) ----
def css2(p, pill, pillon, hunt):
    t = '.%stop' % p
    return ("%(t)s{background:#6e1320;border-bottom:3px solid #4a0d16;color:#fff;padding-top:10px;padding-bottom:10px}"
    "%(t)s .%(p)slogo{color:#fff}%(t)s .%(p)slogo small{color:#ffd9de}"
    "%(t)s .%(p)slogo img{background:#fff;border-radius:50%%;padding:4px;box-sizing:content-box}"
    "%(t)s %(pill)s{color:#fff;border-bottom:3px solid transparent;gap:3px}"
    "%(t)s %(pill)s i{background:#fff;border-radius:10px;width:40px;height:30px;display:grid;place-items:center;font-size:19px;line-height:1;box-shadow:0 1px 3px #0003}"
    "%(t)s %(pill)s:hover{color:#fff}%(t)s %(pill)s:hover i{transform:translateY(-1px)}"
    "%(t)s %(pillon)s{color:#fff;border-color:#fff}"
    "%(t)s .%(p)ssearch>span{background:#fff;color:#6e1320}"
    "%(t)s .%(p)sask{background:transparent;border-color:#fff;color:#fff}%(t)s .%(p)sask:hover{background:#ffffff26}"
    "%(t)s %(hunt)s{box-shadow:0 0 0 1px #fff}" % dict(t=t, p=p, pill=pill, pillon=pillon, hunt=hunt))
MEDIA = lambda t: '@media(min-width:1650px){%s{zoom:1.25}}@media(min-width:1350px) and (max-width:1649px){%s{zoom:1.1}}' % (t, t)
B2_T = '<style id="hdr2">/*hdr2*/' + css2('', '.pills a:not(.hunt)', '.pills a.on', '.pills a.hunt') + MEDIA('.top') + '</style>'
B2_CH = '/*hdr2*/' + css2('ch-', '.ch-pills a.ch-p', '.ch-pills a.ch-p.on', '.ch-pills a.ch-hunt') + MEDIA('.ch-top') + '\n'
for p in PAGES:
    f = os.path.join(ROOT, p); s = open(f, encoding='utf-8').read()
    if 'id="hdr2"' in s: continue
    i = s.find('<style id="hdr1">'); j = s.find('</style>', i) + len('</style>')
    s = s[:j] + B2_T + s[j:]; open(f, 'w', encoding='utf-8').write(s); print('hdr2', p)
f = os.path.join(ROOT, 'assets', 'site-header.css'); s = open(f).read()
if '/*hdr2*/' not in s: open(f, 'w').write(s.rstrip() + '\n' + B2_CH); print('hdr2 site-header.css')
