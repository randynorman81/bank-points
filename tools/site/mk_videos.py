"""Builds everything the Videos tab and the Unit 3 video pages need.
   Run after recording:   node tools/videos/record.mjs --meta l31   (refreshes tools/videos/sets.json)
                          python3 tools/site/mk_videos.py
   Writes: videos/data.js, one index.html per lesson set (ist/downloads/videos/<set>/), and ist/downloads/videos/unit-3.html."""
import json, html, subprocess, re
from bs4 import BeautifulSoup

ROOT = "ist/downloads/videos"
SETKEYS = ["n31", "n32", "n33", "n34", "n35", "n36", "n37", "n38", "n39", "n41", "n42", "n43", "n44", "n45", "n51", "n52", "n53", "n54", "n55", "n56"]
VER = "20261216"  # bump when videos are re-recorded: a new address bypasses cached copies
UNIT_LABEL = {"Unit 3": "Unit 3: HTML", "Unit 4": "Unit 4: Advanced HTML", "Unit 5": "Unit 5: Intro to CSS"}
LESSON_PAGES = {  # lesson number -> notes page, title
}
meta = json.load(open("tools/videos/sets.json"))
SC = '''<script>
(function () {
  function fmt(t) { t = Math.floor(t); return Math.floor(t / 60) + ":" + ("0" + (t % 60)).slice(-2); }
  [].forEach.call(document.querySelectorAll(".vt-chaps"), function (box) {
    var ch = JSON.parse(box.getAttribute("data-ch")), v = box.parentNode.querySelector("video");
    box.innerHTML = '<div class="vt-ch-h">IN THIS VIDEO</div>' + ch.map(function (c) { return '<button type="button"><span>' + c.label + "</span><small>" + fmt(c.t) + "</small></button>"; }).join("");
    var col = box.parentNode, pl = col.querySelector(".vt-player"); v.setAttribute("controlsList", "nofullscreen");
    var fb = document.createElement("button"); fb.type = "button"; fb.className = "vt-fsb"; fb.innerHTML = "&#x26F6; Maximize"; pl.appendChild(fb);
    function isOn() { return document.fullscreenElement === col || document.webkitFullscreenElement === col || col.classList.contains("fakefs"); }
    function label() { fb.innerHTML = isOn() ? "&#x2715; Exit maximize" : "&#x26F6; Maximize"; }
    function toggle() {
      if (isOn()) { if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen(); else if (document.webkitFullscreenElement && document.webkitExitFullscreen) document.webkitExitFullscreen(); col.classList.remove("fakefs"); }
      else if (col.requestFullscreen) col.requestFullscreen().catch(function () { col.classList.add("fakefs"); });
      else if (col.webkitRequestFullscreen) col.webkitRequestFullscreen(); else col.classList.add("fakefs");
      setTimeout(label, 150);
    }
    fb.addEventListener("click", toggle); v.addEventListener("dblclick", function (e) { e.preventDefault(); toggle(); });
    document.addEventListener("fullscreenchange", function () {
      if (document.fullscreenElement === v) col.requestFullscreen().catch(function () { document.exitFullscreen(); col.classList.add("fakefs"); });
      label();
    }); document.addEventListener("webkitfullscreenchange", label);
    var bs = box.querySelectorAll("button");
    function hl() { var a = -1; ch.forEach(function (c, k) { if (v.currentTime >= c.t - 0.05) a = k; }); [].forEach.call(bs, function (b, k) { b.className = k === a ? "on" : (k < a ? "done" : ""); }); }
    function go(t) { v.preload = "auto"; var f = function () { v.currentTime = t + 0.05; var p = v.play(); if (p && p.catch) p.catch(function () {}); }; if (v.readyState >= 1) f(); else { v.addEventListener("loadedmetadata", f, { once: true }); v.load(); } }
    [].forEach.call(bs, function (b, k) { b.addEventListener("click", function () { go(ch[k].t); }); });
    v.addEventListener("timeupdate", hl); v.addEventListener("seeked", hl);
  });
})();
</script>
'''

def secs(path):
    return round(float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path]).decode()))

def slugify(x):
    return re.sub(r"^-|-$", "", re.sub(r"[^a-z0-9]+", "-", x.lower().replace("&", "and")))

def esc(s): return html.escape(s, quote=True)
def clock(n): return f"{n // 60}:{n % 60:02d}" if n >= 60 else f"{n}s"
def chip(v): return '<code class="chip">' + esc(v) + "</code>"

# ---- collect every set as plain data ----
sets = []
for k in SETKEYS:
    d = meta[k]; vids = []
    try: chap = json.load(open(f"{d['out']}/chapters.json"))
    except Exception: chap = {}
    for n in sorted(d["clips"], key=int):
        c = d["clips"][n]; slug = c.get("slug") or f"{n}-{slugify(c['title'])}"
        mp4 = f"{d['out']}/{slug}.mp4"
        vids.append({"title": c["title"], "desc": c["desc"], "facts": c["facts"], "secs": secs(mp4), "slug": slug, "chapters": chap.get(slug, [])})
    num = d["label"].split(" ")[0]
    try:  # keep the lesson title the live page already uses
        old = subprocess.check_output(["git", "show", f"HEAD:{ROOT}/{d['id']}/index.html"], stderr=subprocess.DEVNULL).decode()
        h = re.search(r'<h1 class="vt-h1">(.*?)</h1>', old)
        if h: d["label"] = f"{num} " + html.unescape(h.group(1))
    except Exception: pass
    uk = re.match(r"Unit \d+", d["unit"]).group(0); udir = re.search(r"/ist/(unit-\d+)/", d["page"]).group(1)
    sets.append({"id": d["id"], "folder": d["id"], "num": num, "label": d["label"], "page": d["page"], "unit": d["unit"], "uk": uk, "udir": udir, "videos": vids})

# ---- videos/data.js (the Videos tab) ----
out = []
for st in sets:
    out.append({"id": st["id"], "course": "IST", "unit": st["unit"], "label": st["label"], "page": st["page"], "videos": [
        {"title": v["title"], "desc": v["desc"], "facts": v["facts"], "secs": clock(v["secs"]), **({"chapters": v["chapters"]} if v.get("chapters") else {}),
         "src": f"/ist/downloads/videos/{st['folder']}/{v['slug']}.mp4?v={VER}", "poster": f"/ist/downloads/videos/{st['folder']}/{v['slug']}.jpg?v={VER}"} for v in st["videos"]]})
open("videos/data.js", "w").write("/* Generated by tools/site/mk_videos.py. Do not edit by hand. */\nwindow.VIDEO_SETS = " + json.dumps(out, ensure_ascii=False) + ";\n")

# ---- markup pieces ----
def article(v, i, st, tag, prefix=""):
    facts = "".join(f"<div><dt>{esc(a)}</dt><dd>{chip(b) if re.search(r'[<>=]', b) or ' ' not in b else esc(b)}</dd></div>" for a, b in v["facts"])
    base = prefix
    chaps = ""
    if v.get("chapters"):
        chaps = '\n        <div class="vt-chaps" data-ch="' + esc(json.dumps(v["chapters"])) + '"></div>'
    return f'''    <article class="vt-watch">
      <div class="vt-info">
        <span class="vt-num">{tag}VIDEO {i}</span>
        <h3>{esc(v["title"])}</h3>
        <p class="vt-desc">{esc(v["desc"])}</p>
        <dl class="vt-facts">
          {facts}
        </dl>
        <p class="vt-foot"><span>{clock(v["secs"])}</span>{'' if prefix else f'<a class="vt-dl" href="{v["slug"]}.mp4" download>Download</a>'}</p>
      </div>
      <div class="vt-pcol">
        <div class="vt-player">
          <video controls preload="none" playsinline poster="{base}{v["slug"]}.jpg?v={VER}" src="{base}{v["slug"]}.mp4?v={VER}">
            Your browser cannot play this video. <a href="{base}{v["slug"]}.mp4">Download it instead.</a>
          </video>
        </div>{chaps}
      </div>
    </article>
'''

def mmss(n): return f"{n // 60} min {n % 60} s"
HEAD = '''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} | Walkthrough videos</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Manrope:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{css}">
<link rel="icon" href="{icon}">
</head>
<body>
<div class="vt-wrap">
'''

# ---- one page per lesson set ----
for idx, st in enumerate(sets):
    n = len(st["videos"]); total = sum(v["secs"] for v in st["videos"])
    num, name = st["label"].split(" ", 1)
    ukey = st["uk"]; unum = ukey.split()[1]; udir = st["udir"]
    nxt = sets[idx + 1] if idx + 1 < len(sets) and sets[idx + 1]["uk"] == ukey else {"folder": f"../../{udir}", "label": f"the {ukey} lessons"}
    notes = "../../../" + st["page"].split("/ist/")[1]
    pg = HEAD.format(title=esc(name), css="../videos.css", icon="../../../../assets/logo.png") + f'''  <nav class="vt-nav">
    <a href="../../../../index.html">CS Home</a><span class="sep">/</span>
    <a href="../../../index.html">Intro to Software Technology</a><span class="sep">/</span>
    <a href="../../../{udir}/index.html">{UNIT_LABEL[ukey]}</a><span class="sep">/</span>
    <a href="{notes}">Lesson {num}: {esc(name)}</a>
  </nav>

  <header class="vt-hero">
    <span class="vt-kick">{"CSS" if ukey == "Unit 5" else "HTML"} &middot; LESSON {num} &middot; WALKTHROUGH VIDEOS</span>
    <h1 class="vt-h1">{esc(name)}</h1>
    <p class="vt-lede">{n} walkthroughs, {clock(min(v["secs"] for v in st["videos"]))} to {clock(max(v["secs"] for v in st["videos"]))} each. Click any idea in the list to jump straight to it. Code on the left, the page it makes on the right, and pop-ups that explain what is happening and why.</p>
    <p class="vt-stats"><b>{n} videos</b> &middot; {mmss(total)} total &middot; 1440 &times; 810</p>
    <div class="vt-note"><span><b>No sound.</b> Read the caption under the code, and the pop-ups. Pause on any step and copy it.</span></div>
  </header>

  <main class="vt-list">

''' + "\n".join(article(v, i + 1, st, "") for i, v in enumerate(st["videos"])) + f'''
  </main>

  <div class="vt-next">
    <a href="{notes}"><b>The {num} notes</b><span>Every idea in this lesson, with the mistakes to avoid.</span></a>
    <a href="../unit-{unum}.html"><b>All {ukey} videos</b><span>Every walkthrough for this unit, in one place.</span></a>
    <a href="../{nxt["folder"]}/index.html" ><b>Next: {esc(nxt["label"])}</b><span>The next set of videos.</span></a>
  </div>

  <footer class="vt-footer">Built with the Web Editor: type the code, watch the page.</footer>
</div>
{SC}</body>
</html>
'''
    open(f"{ROOT}/{st['folder']}/index.html", "w").write(pg)

# ---- one all-in-one page per unit ----
tot_all = 0; secs_total = 0
for ukey in sorted(set(x['uk'] for x in sets)):
  allsets = [x for x in sets if x['uk'] == ukey]; unum = ukey.split()[1]; udir = allsets[0]['udir']
  tot = sum(len(s["videos"]) for s in allsets); secs_all = sum(v["secs"] for s in allsets for v in s["videos"])
  pg = HEAD.format(title=f"Every {ukey} walkthrough", css="videos.css", icon="../../../assets/logo.png") + f'''  <nav class="vt-nav">
      <a href="../../../index.html">CS Home</a><span class="sep">/</span>
      <a href="../../index.html">Intro to Software Technology</a><span class="sep">/</span>
      <a href="../../{udir}/index.html">{UNIT_LABEL[ukey]}</a>
    </nav>

    <header class="vt-hero">
      <span class="vt-kick">{ukey.upper()} &middot; ALL WALKTHROUGH VIDEOS</span>
      <h1 class="vt-h1">Every {ukey} walkthrough, in one place</h1>
      <p class="vt-lede">{tot} short clips that show the code being typed in the Web Editor and the page it makes, side by side, with pop-ups that explain the why. Each clip teaches one idea from its lesson.</p>
      <p class="vt-stats"><b>{tot} videos</b> &middot; {len(allsets)} lessons so far &middot; {mmss(secs_all)} total &middot; no sound, captions on screen</p>
      <div class="vt-note"><span><b>More clips come with each new lesson.</b> Every lesson also lists its own videos in the {ukey} lesson card.</span></div>
    </header>
  '''
  for st in allsets:
      num, name = st["label"].split(" ", 1)
      pg += f'''
    <div class="vt-section">
      <h2>Lesson {num} &mdash; {esc(name)}</h2>
      <p>{len(st["videos"])} clips &middot; <a class="vt-dl" href="{st["folder"]}/index.html">Open this set on its own page</a></p>
    </div>

    <main class="vt-list">

  ''' + "\n".join(article(v, i + 1, st, num + " &middot; ", st["folder"] + "/") for i, v in enumerate(st["videos"])) + "\n  </main>\n"
  pg += '''
    <div class="vt-next">
      <a href="../../{udir}/index.html"><b>{ukey} lessons</b><span>Notes, interactives and assignments for every lesson.</span></a>
    </div>

    <footer class="vt-footer">Each lesson also lists its own clips in the {ukey} lesson card.</footer>
  </div>
  '''
  pg += SC
  pg += '''</body>
  </html>
  '''
  open(f"{ROOT}/unit-{unum}.html", "w").write(pg)
  tot_all += tot; secs_total += secs_all
print(tot_all, "videos in", len(sets), "sets;", mmss(secs_total))
