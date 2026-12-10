"""Makes the site header one short row: logo and school name, the menu icons, a magnifying glass (opens the search), then the Now-in pill, Ask Mr. Norman and Daily Hunt.
Patches the generated home/course/section pages (and the template) and assets/site-header.css. Safe to run again.   usage: python3 tools/site/one_row_header.py"""
import os, re
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
PAGES = ['index.html', 'ist/index.html', 'apcsp/index.html', 'ec/index.html', 'games/index.html', 'class-tools/index.html', 'news/index.html', 'teachers/index.html', 'tools/site/template18.html']
def css(p, pill, now, hunt):
    """p = class prefix ('' or 'ch-')"""
    t = '.%stop' % p
    return (
    "%(t)s{display:flex;align-items:center;flex-wrap:wrap;column-gap:26px;padding:0 clamp(16px,3vw,56px)}"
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
