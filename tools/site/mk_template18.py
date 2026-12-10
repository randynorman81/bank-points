"""Builds the site pages that wear template 18 from tools/site/template18.html.
   Home, the three course pages, Games, Class Tools, News and Teachers.
   Run from the repo root:  python3 tools/site/mk_template18.py"""
import os
T = open('tools/site/template18.html').read()
PAGES = [  # key, file, tab title, depth
    ('home', 'index.html', None),
    ('u-ist', 'ist/index.html', 'Intro to Software Technology'),
    ('u-apcsp', 'apcsp/index.html', 'AP Computer Science Principles'),
    ('u-ec', 'ec/index.html', 'Embedded Computing'),
    ('games', 'games/index.html', 'Games'),
    ('tools', 'class-tools/index.html', 'Class Tools'),
    ('more', 'news/index.html', 'Announcements'),
    ('teachers', 'teachers/index.html', 'For Teachers')]
FILES = "{" + ",".join("'%s':R+'%s'" % ('home' if k == 'home' else k, f) for k, f, _ in PAGES) + ",'videos':R+'videos/index.html','studentwork':R+'student-work/index.html'}"
a = T.index("/* highlight the section you are in */"); b = T.index("/* live pieces")
NAV = """/* this file shows one page only */
var PAGE=document.body.dataset.page, FILES=%s;
[].forEach.call($('pills').children,function(x){var k=x.getAttribute('href').slice(1);if(k==='courses')k='home';x.href=FILES[k];x.classList.toggle('on',k===PAGE)});
[['now',PAGE.slice(0,2)==='u-'?PAGE:'-'],['courses','home'],['u-ist','u-ist'],['u-apcsp','u-apcsp'],['u-ec','u-ec'],['games','games'],['tools','tools'],['more','more'],['teachers','teachers']].forEach(function(p){var el=p[0][0]==='.'?document.querySelector(p[0]):$(p[0]);if(el&&p[1]!==PAGE)el.remove()});
document.querySelector('.logo').href=FILES.home;
var hb=document.querySelector('.hunt');if(hb){hb.title='Find the golden chip, answer 3 timed questions, win 10 bank points';$('pills').appendChild(hb)}
/* course pages: a banner, the This week link, the syllabus/overview link and each course's extra tools */
if(PAGE.slice(0,2)==='u-'){var cid=PAGE.slice(2),C0=COURSES.filter(function(c){return c.id===cid})[0],X=META[cid],sec=$(PAGE);
 var OV={apcsp:['Course overview','apcsp/overview.html'],ec:['Course syllabus','ec/overview.html']}[cid];
 var chips=sec.querySelector('.quick');if(chips&&!/This week/.test(chips.textContent))chips.insertAdjacentHTML('afterbegin','<a class="chip" href="'+url(cid+'/this-week.html')+'">This week</a>');
 if(chips&&OV)chips.insertAdjacentHTML('beforeend','<a class="chip solid" href="'+url(OV[1])+'">'+OV[0]+'</a>');
 var go=sec.querySelector('.head a.chip');if(go)go.remove();var qs=sec.querySelector('.quick');if(qs){var qa=[].slice.call(qs.children),WK=['Previous week','This week','Next two weeks'],QG=[['Weekly',[]],['Course',[]],['Editor',[]],['Games',[]]];qa.forEach(function(c){var t=c.textContent;if(WK.indexOf(t)>=0||/^(Class docs|Pacing)/.test(t))return;if(/editor/i.test(t))QG[2][1].push(c);else if(/game|arena|storm|dash|sprint|quest/i.test(t))QG[3][1].push(c);else QG[1][1].push(c)});qs.className='qgroups';qs.innerHTML='';QG.forEach(function(g){var cs=g[1].filter(Boolean);if(!cs.length)return;var d=document.createElement('div');d.className='qg';d.innerHTML='<b>'+g[0]+'</b><div class="qc"></div>';cs.forEach(function(c){d.lastChild.appendChild(c)});qs.appendChild(d)})}
 sec.querySelector('.head').outerHTML='<div class="uhead" style="--a:'+X.col[0]+';--b:'+X.col[1]+'"><em>'+{ist:'IST',apcsp:'AP CSP',ec:'EC'}[cid]+'</em><h1>'+E(C0.name)+'</h1><p>'+X.d+'</p><div class="acts">'+m(X.ex,function(e){return (e[1]?'<a class="chip hot" href="'+url(e[1])+'">'+e[0]+'</a>':'<span class="chip soon">'+e[0]+' &middot; coming soon</span>')})+'</div></div>';
 var nw=$('now'),uh=sec.querySelector('.uhead');if(nw&&uh)uh.insertAdjacentElement('afterend',nw);
 var EX={apcsp:[['Python Editor','python/editor.html','Tool'],['Making Games with pygame','python/editor.html#pg1','Appendix A'],['Getting Data from the Web','python/editor.html#pb1','Appendix B'],['Image Editing with Pillow','python/editor.html#pc1','Appendix C'],['Packet Quest','apcsp/packet-quest/index.html','Game']],ec:[['Arduino Circuit Editor','arduino/editor.html','Tool']]}[cid];
 if(EX)sec.querySelector('.units').insertAdjacentHTML('afterbegin',m(EX,function(x){return '<div class="unit"><a class="ph" style="--a:#5b6675;--b:#232b36" href="'+url(x[1])+'"><span class="tag">'+x[2]+'</span><strong>'+x[0]+'</strong></a><a class="more" href="'+url(x[1])+'">Open</a></div>'}))}
""" % FILES
UHEAD = """.uhead{margin-top:30px;border-radius:22px;padding:30px 34px;color:#fff;background:linear-gradient(120deg,var(--a),var(--b));position:relative;overflow:hidden}.uhead h1{font-size:34px;letter-spacing:-.02em}.uhead p{opacity:.92;max-width:760px;margin:6px 0 14px}.uhead em{position:absolute;right:24px;bottom:-40px;font:800 150px/1 'Plus Jakarta Sans';font-style:normal;opacity:.15}.uhead .chip{position:relative}@media(max-width:640px){.uhead{padding:22px}.uhead h1{font-size:26px}}
.qgroups{display:flex;flex-wrap:wrap;gap:14px 18px;margin:22px 0 28px}.qg{background:#fff;border:1px solid var(--line);border-radius:16px;padding:10px 14px 14px}.qg b{display:block;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--soft);margin-bottom:8px}.qc{display:flex;flex-wrap:wrap;gap:8px}section{padding-top:34px}.teach{margin-top:34px}"""
base = T[:a] + NAV + T[b:]
base = base.replace("html{scroll-behavior:auto;scroll-padding-top:150px}", "")
base = base.replace("</style></head>", UHEAD + "</style></head>", 1)
base = base.replace("if(location.protocol!=='file:'){", "if((PAGE==='home'||PAGE.slice(0,2)==='u-')&&location.protocol!=='file:'){")
for key, f, title in PAGES:
    depth = f.count('/'); pre = '../' * depth
    p = base.replace('"../assets/', '"' + pre + 'assets/').replace('"../tools/', '"' + pre + 'tools/')
    p = p.replace('<body>', '<body data-page="%s">' % key, 1)
    if title: p = p.replace('<title>Social Circle High School | Computer Science</title>', '<title>%s | Social Circle High School Computer Science</title>' % title)
    p = p.replace('<link rel="icon"', '<meta name="description" content="Course sites for Intro to Software Technology, AP Computer Science Principles, and Embedded Computing at Social Circle High School."><link rel="icon"', 1)
    os.makedirs(os.path.dirname(f) or '.', exist_ok=True)
    open(f, 'w').write(p)
print(len(PAGES), 'pages written')
