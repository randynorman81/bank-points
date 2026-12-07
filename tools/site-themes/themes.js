/* 25 whole-site themes for schscomputerscience.com.
   Each one is a style sheet that goes AFTER assets/style.css, so it restyles the real pages
   (header, menus, course cards, unit cards, lessons) without changing any page content.
   (The Page Templates tool is different: those are stand-alone home page designs.) */
(function (root) {
  "use strict";

  /* c = page background, panel, text, quiet text, lines, accent, text on accent, link, tint (code, notes, hovers) */
  const T = (id, name, group, about, head, body, c, radius, layouts, css) => {
    const k = c.split(" ");
    return { id, name, group, about, head, body, radius, layouts: layouts || "", css: css || "",
      c: { bg: k[0], panel: k[1], ink: k[2], soft: k[3], line: k[4], accent: k[5], on: k[6], link: k[7], tint: k[8] } };
  };

  /* shared building blocks that change how the pages are arranged */
  const LAYOUT = {
    /* menu down the left side on wide screens */
    rail: `@media (min-width:1100px){
body{padding-left:250px}
header.site-header{position:fixed;left:0;top:0;bottom:0;width:250px;overflow-y:auto;border-bottom:0;border-right:2px solid var(--line)}
header.site-header .header-inner{padding:24px 14px}
header.site-header .brand{flex-direction:column;text-align:center}
nav.main-nav{flex-direction:column;align-items:stretch;padding:14px 0}
nav.main-nav>.nav-item>a.nav-link,nav.main-nav>.nav-item>button.nav-link{width:100%;text-align:left}
nav.main-nav .dropdown-panel{position:static;transform:none;min-width:0;margin-top:4px}
.lesson-sidebar,.lesson-sidebar-col{top:16px}}`,
    /* logo left, menu right */
    bar: `@media (min-width:1000px){
header.site-header .header-inner{flex-direction:row;justify-content:space-between;padding:12px 32px}
header.site-header .school-logo{height:54px;width:54px}
.brand-eyebrow{font-size:.95rem}.brand-title{font-size:1.4rem}
nav.main-nav{width:auto;margin:0;padding:0}}`,
    /* cards become wide rows */
    rows: `.unit-grid,.tool-grid{grid-template-columns:1fr}
@media (min-width:760px){
.unit-card{display:grid;grid-template-columns:200px 1fr;align-items:center;gap:18px}.unit-card h3{margin:0}
.tool-card{display:grid;grid-template-columns:240px 1fr;align-items:center;gap:18px}.tool-card h3{margin:0}
div.tool-card .tool-card-courses{grid-column:2}}`,
    /* big square-ish tiles */
    tiles: `.unit-grid{grid-template-columns:repeat(auto-fill,minmax(210px,1fr))}
.unit-card{min-height:170px;display:flex;flex-direction:column;justify-content:space-between}`,
    /* everything centered */
    center: `.unit-card,.tool-card{text-align:center}.unit-card .unit-label{justify-content:center}.tool-card h3{justify-content:center}
main>h2,main>.hint{text-align:center}`,
    /* lesson list on the right */
    flip: `@media (min-width:861px){.lesson-layout{grid-template-columns:1fr 260px}.lesson-layout>:first-child{order:2}}`,
    /* slim reading column */
    narrow: `main.wide{max-width:1120px}.lesson-layout{max-width:1160px}`
  };

  const LIST = [
    T("skate", "Skate Deck", "Bold", "Streetwear shop: cream, black and safety orange.", "Bungee", "Work Sans",
      "#f2ead9 #fffaf0 #17130f #55493d #17130f #b23c00 #ffffff #9a3300 #eadfc7", "4px", "bar tiles",
      `header.site-header{background:#17130f;border-bottom:8px solid var(--accent)}
.brand-eyebrow,header .brand,nav.main-nav>.nav-item>a.nav-link,nav.main-nav>.nav-item>button.nav-link{color:#fffaf0}
.brand-title{color:#ff8a3d}
.unit-card,.tool-card,.course-card{border-width:2px;box-shadow:5px 5px 0 var(--ink)}
.unit-card:nth-child(3n+2){transform:rotate(.8deg)}.unit-card:nth-child(3n){transform:rotate(-.8deg)}`),
    T("comic", "Comic Issue", "Playful", "Halftone dots, panel borders and action lettering.", "Bangers", "Comic Neue",
      "#ffe45c #ffffff #111111 #333333 #111111 #c4122f #ffffff #0b45b8 #fff4b8", "2px", "",
      `body{font-size:17px;background-image:radial-gradient(#e8a80088 1.6px,transparent 2px);background-size:11px 11px}
h1,h2,h3{letter-spacing:.04em}
.card,.unit-card,.tool-card,.course-card,.lesson-content,.lesson-sidebar,.course-hero{border:4px solid #111;box-shadow:7px 7px 0 #111}
.unit-card h3,.tool-card h3{font-size:1.4rem;font-weight:400}
.brand-title{font-size:2.1rem;text-shadow:3px 3px 0 #ffe45c}`),
    T("sideb", "Side B", "Retro", "1970s record sleeve: mustard, rust and brown stripes.", "Shrikhand", "Work Sans",
      "#f6e7c8 #fff6e2 #3a2013 #6b4a33 #c8955a #9c3d10 #fff6e2 #8a3a12 #efd9ab", "18px", "center",
      `header.site-header{border-bottom:0;box-shadow:0 6px 0 #e0a21d,0 12px 0 #cf5c1e,0 18px 0 #7a2e12}
#lesson-banner-root{margin-top:18px}.site-search-bar{padding-top:30px;background:transparent;border:0}
h1,h2,h3{font-weight:400}.brand-title{font-size:2rem}
.unit-card,.tool-card{border-radius:40px 8px}
.course-card .thumb{background:repeating-radial-gradient(circle at 50% 50%,#2a160c 0 5px,#3d2417 5px 7px)!important}`),
    T("deep", "Deep Dive", "Dark", "Underwater blues that get deeper as you scroll.", "Outfit", "Outfit",
      "#04202f #0a3145 #e8fbff #a9d3df #1d5a70 #5ee6d0 #04202f #8be9ff #0f405a", "26px", "narrow",
      `body{background:linear-gradient(#0b5270,#04202f 45%,#01121c) fixed}
header.site-header,.site-search-bar{background:#04202fdd}
.unit-card,.tool-card,.course-card{border-width:1px;box-shadow:inset 0 14px 30px -18px #8be9ff66}
.course-card{border-radius:80px 80px 26px 26px}.course-card .thumb{background:linear-gradient(#1b7d9c,#052b3d)!important}`),
    T("trail", "Trailhead", "Nature", "National park signs: pine green and trail tan.", "Alfa Slab One", "Source Sans 3",
      "#e9e1cc #fbf7ea #1f2a1c #4d5a45 #8a7a55 #2f5d3a #fbf7ea #7a4a12 #e4d9bb", "10px", "bar",
      `body{font-size:17px}
header.site-header{background:#2f4a2e;border-bottom:6px solid #c08a3e}
header .brand,.brand-eyebrow,nav.main-nav>.nav-item>a.nav-link,nav.main-nav>.nav-item>button.nav-link{color:#fbf7ea}
.brand-title{color:#f2c879}h1,h2,h3{font-weight:400}
.unit-card,.tool-card{background:#6b4a2b;border:3px solid #4a311b;box-shadow:inset 0 0 0 2px #f2c879aa}
.unit-card h3,.tool-card h3,.tool-card p,.unit-card .unit-label{color:#fff6e0}
.unit-card:hover{background:#7d5833}
.tool-card-course-link{background:#fbf7ea}`),
    T("transit", "Transit Line", "Clean", "Subway map signage with a side menu and route colors.", "Barlow Condensed", "Barlow",
      "#f4f5f6 #ffffff #101418 #4a5560 #d3d8de #0039a6 #ffffff #0039a6 #e9edf2", "6px", "rail rows",
      `body{font-size:17px}h1,h2,h3{text-transform:uppercase;letter-spacing:.02em}
.unit-card{border-width:1px 1px 1px 14px;border-left-color:#c60c30}
.unit-card:nth-child(4n+2){border-left-color:#00803c}.unit-card:nth-child(4n+3){border-left-color:#0039a6}.unit-card:nth-child(4n){border-left-color:#b35c00}
.unit-card h3{font-size:1.4rem}
.breadcrumb{background:#101418;color:#fff;padding:10px 14px;border-radius:6px}.breadcrumb a,.breadcrumb .sep{color:#fff}`),
    T("inkpanel", "Ink Panel", "Bold", "Manga page: black, white, one red and speed lines.", "Dela Gothic One", "Zen Kaku Gothic New",
      "#ffffff #ffffff #0b0b0b #404040 #0b0b0b #d0021b #ffffff #b00017 #f1f1f1", "0px", "flip",
      `body{background:repeating-conic-gradient(from 0deg at 100% 0,#ececec 0 .6deg,#fff .6deg 3deg) fixed}
h1,h2,h3{font-weight:400}
header.site-header{border-bottom:5px solid #0b0b0b}
.card,.unit-card,.tool-card,.course-card,.lesson-content,.lesson-sidebar{border-width:3px}
.unit-card:nth-child(odd){clip-path:polygon(0 0,100% 0,100% 100%,0 94%)}
.unit-card:hover,.tool-card:hover{background:#0b0b0b}
.unit-card:hover *,.tool-card:hover h3,.tool-card:hover p{color:#fff}
.course-card .thumb{filter:grayscale(1) contrast(1.4)}`),
    T("lofi", "Lo-Fi Desk", "Dark", "Late-night study room: plum shadows and a warm lamp.", "Comfortaa", "Nunito Sans",
      "#231a2e #31253f #f6ecdf #c8b6cf #55426a #ffbf69 #2a1b0c #ffd08f #3e2f50", "20px", "rail",
      `body{font-size:17px;background:radial-gradient(900px 600px at 85% -10%,#ffbf6933,transparent),var(--page) fixed}
header.site-header{background:#1b1424}
.unit-card,.tool-card{border:0;box-shadow:0 14px 28px -18px #000}
.unit-card .unit-label::before{content:"\\266A";color:var(--accent)}`),
    T("vapor", "Vapor Mall", "Retro", "Pink-and-teal 80s mall with window title bars.", "Audiowide", "DM Sans",
      "#ffd9ec #ffffff #25104a #5a4579 #8a6cc4 #6a1fb0 #ffffff #6a1fb0 #e3f8fb", "0px", "",
      `body{background:linear-gradient(180deg,#ffc2e2,#c9d6ff 55%,#bff3ef) fixed}h1,h2,h3{font-weight:400}
.unit-card,.tool-card,.course-card,.lesson-content,.lesson-sidebar,.course-hero{border:2px solid #25104a;box-shadow:8px 8px 0 #25104a33}
.unit-card,.tool-card{padding-top:40px;position:relative}
.unit-card::before,.tool-card::before{content:"\\2715   \\25A1   \\2013";position:absolute;left:0;right:0;top:0;height:28px;line-height:28px;text-align:right;padding-right:10px;font-size:.75rem;background:linear-gradient(90deg,#ff9ed2,#9ee7e4);border-bottom:2px solid #25104a;color:#25104a}
@media (min-width:760px){.unit-card,.tool-card{padding-top:40px}}`),
    T("gallery", "White Gallery", "Clean", "A quiet art museum: lots of air and fine lines.", "Cormorant Garamond", "Karla",
      "#fbfaf7 #fbfaf7 #1c1b19 #5e5a52 #cfc9bd #1c1b19 #fbfaf7 #6d4c1f #f0ede5", "0px", "center narrow",
      `body{font-size:17px}h1,h2,h3{font-weight:600;letter-spacing:.01em}.brand-title{font-size:2.2rem;color:#1c1b19;font-style:italic}
header.site-header{border:0}
.unit-grid,.tool-grid{gap:0 36px}
.unit-card,.tool-card{border:0;border-top:1px solid var(--ink);background:transparent;padding:26px 6px 34px;box-shadow:none}
.unit-card h3,.tool-card h3{font-size:1.7rem}
.course-card,.course-hero{border:12px solid #fff;outline:1px solid var(--line);box-shadow:0 24px 40px -28px #0008}
.lesson-content,.lesson-sidebar{border-width:1px}`),
    T("departures", "Departures", "Technical", "Airport flight board with amber letters.", "Chivo Mono", "Chivo",
      "#0d0f10 #17191b #f2f2ee #b9bcb6 #3a3d40 #ffc400 #141100 #ffd84d #202326", "3px", "bar rows",
      `h1,h2,h3,.unit-label,.breadcrumb{text-transform:uppercase}
.unit-card h3,.tool-card h3{color:#ffd84d;font-family:var(--head);letter-spacing:.06em}
.unit-grid,.tool-grid{gap:4px}
.unit-card,.tool-card{border-width:0 0 2px;border-radius:0;background:linear-gradient(#1d2022 49%,#0d0f10 50%,#17191b 51%)}
.unit-card:hover{background:#2a2e31}
header.site-header{border-bottom:3px solid var(--accent)}`),
    T("sneaker", "Sneaker Drop", "Bold", "New-release launch page: huge type and slanted tags.", "Anton", "Manrope",
      "#eef0ee #ffffff #0a0a0a #474a47 #d8dbd8 #c8f000 #0a0a0a #3d5200 #f3f5f0", "22px", "bar tiles",
      `h1,h2,h3{text-transform:uppercase;font-weight:400;letter-spacing:.01em}
main>h2{font-size:clamp(2.4rem,7vw,5rem);margin:20px 0 0;line-height:1}
.brand-title{color:#0a0a0a;font-size:2rem}
.unit-card,.tool-card{border:0}
.unit-card h3{font-size:1.9rem;line-height:1.05}
.unit-card .unit-label span:first-child{background:#c8f000;color:#0a0a0a;padding:3px 10px;transform:skewX(-10deg)}
.unit-card:hover{background:#0a0a0a}.unit-card:hover h3{color:#c8f000}
.course-card .thumb{background:linear-gradient(115deg,#0a0a0a 62%,#c8f000 62%)!important}`),
    T("catalog", "Card Catalog", "Retro", "Library index cards with tabs and red rules.", "Courier Prime", "Libre Franklin",
      "#7b5a3c #fdf8e8 #231c12 #5c5140 #b9a984 #8c2f1b #fdf8e8 #8c2f1b #f1e8cd", "3px", "",
      `body{background-image:repeating-linear-gradient(90deg,#0000 0 90px,#0000001a 90px 92px)}
main>h1,main>h2,main>p,main>.hint,main>.hint a,.breadcrumb,.breadcrumb a,footer.site-footer,.breadcrumb .sep{color:#fff8e6}
.unit-grid,.tool-grid{gap:30px 18px;padding-top:14px}
.unit-card,.tool-card{position:relative;border:0;border-radius:0 6px 6px 6px;box-shadow:0 5px 12px #0006;background:repeating-linear-gradient(#fdf8e8 0 27px,#c9d8e6 27px 28px)}
.unit-card::before,.tool-card::before{content:"";position:absolute;left:0;top:-13px;width:44%;height:13px;background:#fdf8e8;border-radius:8px 8px 0 0}
.unit-card h3,.tool-card h3{border-bottom:2px solid #c0392b;padding-bottom:4px}
@media (min-width:760px){.unit-card,.tool-card{display:block}}`),
    T("element", "Element Table", "Technical", "Chemistry lab: each unit is a numbered element tile.", "IBM Plex Mono", "IBM Plex Sans",
      "#f2f7f7 #ffffff #10262b #47636a #b9d2d6 #00686f #ffffff #00686f #e3f0f1", "8px", "tiles",
      `main{counter-reset:el}
.unit-grid{grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:10px}
.unit-card{counter-increment:el;min-height:180px;border-width:2px;border-color:#10262b;background:#d9f0ee}
.unit-card:nth-child(4n+2){background:#fdeecb}.unit-card:nth-child(4n+3){background:#fbe0e4}.unit-card:nth-child(4n){background:#e4e6fb}
.unit-card::before{content:counter(el);font:700 2.2rem var(--head);color:#10262b}
.unit-card:hover{background:#fff}
.unit-card h3{font-size:.98rem}
body{background-image:linear-gradient(#00686f14 1px,transparent 1px),linear-gradient(90deg,#00686f14 1px,transparent 1px);background-size:22px 22px}`),
    T("origami", "Paper Fold", "Playful", "Soft paper shapes with folded corners.", "Sora", "Sora",
      "#e7e4f4 #ffffff #221d3d #544e75 #d5d0ea #4b32b5 #ffffff #4b32b5 #f1eefc", "2px", "",
      `body{background:linear-gradient(135deg,#e7e4f4 50%,#dcd8ee 50%) fixed}
.unit-card,.tool-card{border:0;padding-right:34px;clip-path:polygon(0 0,calc(100% - 30px) 0,100% 30px,100% 100%,0 100%);background:linear-gradient(225deg,transparent 21px,#fff 22px)}
.unit-card::after,.tool-card::after{content:"";position:absolute;right:0;top:0;width:30px;height:30px;background:#ff8f70;clip-path:polygon(0 0,0 100%,100% 100%)}
.unit-card,.tool-card{position:relative}
.unit-card:nth-child(3n+2)::after,.tool-card:nth-child(3n+2)::after{background:#4fc3b0}.unit-card:nth-child(3n)::after,.tool-card:nth-child(3n)::after{background:#f2b705}
.unit-card:hover{background:#f6f3ff}`),
    T("streaming", "Now Streaming", "Dark", "A movie app: poster tiles that grow when you point at them.", "Oswald", "Roboto",
      "#0b0b0f #17171d #f4f4f6 #b4b4bd #2c2c36 #c11119 #ffffff #ff7b81 #22222b", "6px", "bar tiles",
      `header.site-header{background:#000;border:0}.brand-title{color:#ff4b52}h1,h2,h3{text-transform:uppercase}
.unit-grid{grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:10px}
.unit-card{min-height:250px;justify-content:flex-end;gap:8px;border:0;background:linear-gradient(170deg,#7a1f5c,#17171d 75%);transition:transform .18s}
.unit-card:nth-child(4n+2){background:linear-gradient(170deg,#1b4f8f,#17171d 75%)}.unit-card:nth-child(4n+3){background:linear-gradient(170deg,#0f6b55,#17171d 75%)}.unit-card:nth-child(4n){background:linear-gradient(170deg,#8a4b12,#17171d 75%)}
.unit-card:hover,.unit-card:focus-visible{transform:scale(1.06);background-color:#22222b}
.unit-card h3{font-size:1.45rem}`),
    T("holo", "Holo Cards", "Colorful", "Collectible trading cards with a holographic edge.", "Rubik", "Rubik",
      "#171338 #ffffff #1a1640 #4d4880 #d9d6f5 #5421c9 #ffffff #5421c9 #efedff", "18px", "center",
      `body{background:radial-gradient(circle at 20% 0,#3b2b8f,#171338 60%) fixed}
main>h1,main>h2,main>p,main>.hint,main>.hint a,.breadcrumb,.breadcrumb a,.breadcrumb .sep,footer.site-footer{color:#fff}
.unit-card,.tool-card,.course-card{border:6px solid transparent;background:linear-gradient(#fff,#fff) padding-box,linear-gradient(135deg,#ff7ac6,#ffd86b,#6bffd5,#6bb6ff,#c58bff) border-box;box-shadow:0 14px 30px -14px #000}
.unit-grid{grid-template-columns:repeat(auto-fill,minmax(220px,1fr))}
.unit-card{min-height:190px;display:flex;flex-direction:column;justify-content:center;gap:14px}
.unit-card:hover{transform:rotate(-2deg) scale(1.03)}`),
    T("bauhaus", "Bauhaus", "Bold", "Design school primaries: circles, blocks and heavy rules.", "Josefin Sans", "Jost",
      "#f1ece0 #fffdf6 #141414 #4a4740 #141414 #1c4aa8 #ffffff #1c4aa8 #ece4d0", "0px", "flip",
      `body{font-size:17px}h1,h2,h3{font-weight:700;text-transform:uppercase;letter-spacing:.04em}
header.site-header{border-bottom:10px solid;border-image:linear-gradient(90deg,#c8261b 33%,#f2c20c 33% 66%,#1c4aa8 66%) 1}
.unit-card,.tool-card{border-width:2px;position:relative;padding-bottom:46px;overflow:hidden}
.unit-card::after,.tool-card::after{content:"";position:absolute;right:-18px;bottom:-18px;width:62px;height:62px;border-radius:50%;background:#c8261b}
.unit-card:nth-child(3n+2)::after,.tool-card:nth-child(3n+2)::after{background:#f2c20c;border-radius:0}
.unit-card:nth-child(3n)::after,.tool-card:nth-child(3n)::after{background:#1c4aa8;border-radius:100% 0 0 0}`),
    T("deco", "Gatsby Hall", "Dark", "Art deco gold on midnight, double frames.", "Limelight", "Lato",
      "#0c1230 #131a3d #f6ecd0 #c9bd98 #8f7a3c #d9b44a #14102a #efd27a #1b2350", "0px", "center narrow",
      `body{font-size:17px;background-image:repeating-conic-gradient(from -90deg at 50% -80px,#d9b44a12 0 3deg,transparent 3deg 9deg);background-attachment:fixed}
h1,h2,h3{font-weight:400;letter-spacing:.06em;color:#efd27a}
header.site-header{background:#080d24;border-bottom:4px double #d9b44a}.brand-title{color:#efd27a}
.unit-card,.tool-card,.course-card,.lesson-content,.lesson-sidebar,.course-hero{border:4px double #d9b44a}
.unit-card:hover{background:#1f2860}
main>h2::before,main>h2::after{content:" \\25C6 ";color:#d9b44a;font-size:.6em}`),
    T("mesa", "Desert Mesa", "Nature", "Terracotta, sand and arched doorways.", "Yeseva One", "Mulish",
      "#f3dfcc #fff8f1 #402016 #6e4a3c #d9a98c #a3431f #fff8f1 #913a19 #f8e8da", "14px", "center",
      `body{font-size:17px;background:linear-gradient(#f7c9a2,#f3dfcc 420px) fixed}h1,h2,h3{font-weight:400}
header.site-header{background:#fff8f1;border-bottom:6px solid #a3431f;border-radius:0 0 50% 50%/0 0 22px 22px}
.unit-grid{grid-template-columns:repeat(auto-fill,minmax(200px,1fr))}
.unit-card{border-radius:120px 120px 14px 14px;padding-top:48px;min-height:190px}
.course-card{border-radius:180px 180px 14px 14px}
.course-card .thumb{background:linear-gradient(#c9622f,#7d3217)!important;height:170px}`),
    T("frost", "Frost", "Clean", "Icy blue-gray, soft shadows and easy-reading type.", "Lexend", "Lexend",
      "#e8eef5 #fbfdff #16273d #46596f #cfdbe9 #23609e #ffffff #1d5791 #eff4fa", "16px", "bar narrow",
      `body{font-size:17px;line-height:1.7;letter-spacing:.005em}h1,h2,h3{font-weight:600}
header.site-header{background:#fbfdffee}
.card,.unit-card,.tool-card,.course-card,.lesson-content,.lesson-sidebar,.course-hero{border:1px solid var(--line);box-shadow:0 10px 30px -20px #1b3a5e}
.unit-card:hover{border-color:var(--accent)}`),
    T("tagwall", "Tag Wall", "Bold", "Street art on a night brick wall with spray-paint headings.", "Rubik Spray Paint", "Rubik",
      "#2a2326 #fdfbf7 #1b171a #55484f #1b171a #b3005e #ffffff #9c0052 #f4eee6", "6px", "",
      `body{background-image:linear-gradient(335deg,#0000 46%,#0003 46% 54%,#0000 54%),repeating-linear-gradient(#0000 0 30px,#14101280 30px 34px)}
h1,h2,h3{font-weight:400}
main>h1,main>h2,main>p,main>.hint,main>.hint a,.breadcrumb,.breadcrumb a,.breadcrumb .sep,footer.site-footer{color:#fff}
main>h2{font-size:2.4rem;color:#5ff2c8}
.brand-title{font-size:2.2rem}
.unit-card,.tool-card{box-shadow:7px 7px 0 #ff2d8f}
.unit-card:nth-child(3n+2),.tool-card:nth-child(3n+2){box-shadow:7px 7px 0 #35e0b5;transform:rotate(1deg)}
.unit-card:nth-child(3n),.tool-card:nth-child(3n){box-shadow:7px 7px 0 #ffd000;transform:rotate(-1deg)}`),
    T("greenhouse", "Greenhouse", "Nature", "Sunny solarpunk garden with leaf-shaped cards.", "Baloo 2", "Atkinson Hyperlegible",
      "#e6f4dc #fffef5 #14331f #3f5f46 #a9d08f #1f6b3a #fffef5 #1b5e33 #eff8e4", "24px", "rail",
      `body{font-size:17px;background:radial-gradient(circle at 100% 0,#ffe27a 0 140px,#ffe27a55 220px,transparent 340px),var(--page) fixed}
h1,h2,h3{font-weight:700}
.unit-card,.tool-card{border:2px solid var(--line);border-radius:4px 36px}
.unit-card:nth-child(even),.tool-card:nth-child(even){border-radius:36px 4px}
.unit-card:hover{background:#f0fadf}`),
    T("pitlane", "Pit Lane", "Dark", "Racing carbon fiber with checkered flag trim.", "Racing Sans One", "Titillium Web",
      "#141518 #202227 #f5f6f8 #b6bac3 #3a3d45 #ffd400 #111111 #ffe14d #2a2d34", "0px", "bar",
      `body{font-size:17px;background-image:repeating-linear-gradient(45deg,#0000 0 4px,#ffffff08 4px 8px),repeating-linear-gradient(-45deg,#0000 0 4px,#0005 4px 8px)}
h1,h2,h3{font-weight:400;letter-spacing:.02em}
header.site-header{background:#0c0d0f;border-bottom:14px solid;border-image:repeating-conic-gradient(#fff 0 25%,#111 0 50%) 14/14px round}
.brand-title{color:#ffd400;font-size:2rem}
.unit-card,.tool-card{border:0;border-left:8px solid var(--accent);clip-path:polygon(0 0,100% 0,calc(100% - 22px) 100%,0 100%);padding-right:34px}
.unit-card:hover{background:#2f333b}`),
    T("zine", "Photocopy Zine", "Retro", "Cut-and-paste fanzine: toner black, tape and typewriter.", "Rubik Mono One", "Space Mono",
      "#dedcd6 #f7f6f2 #101010 #3d3d3d #101010 #101010 #ffffff #8a0f3c #e9e7e0", "0px", "",
      `body{background-image:radial-gradient(#0002 1px,transparent 1.4px);background-size:5px 5px}
h1,h2,h3{font-weight:400;line-height:1.35}
.brand-title{font-size:1.2rem;background:#101010;color:#fff;padding:2px 8px}
main>h2{font-size:1.3rem}
.unit-card h3,.tool-card h3{font-size:.92rem}
.unit-grid,.tool-grid{gap:30px 20px;padding-top:12px}
.unit-card,.tool-card{position:relative;border-width:1px;box-shadow:3px 4px 0 #0006;transform:rotate(-.9deg)}
.unit-card:nth-child(even),.tool-card:nth-child(even){transform:rotate(1.1deg)}
.unit-card::before,.tool-card::before{content:"";position:absolute;left:calc(50% - 36px);top:-11px;width:72px;height:22px;background:#f3d94ecc;transform:rotate(-3deg)}`)
  ];

  const FONT_WEIGHTS = { "Work Sans": "400;600;700", "Comic Neue": "400;700", "Outfit": "400;600;700", "Source Sans 3": "400;600;700", "Barlow": "400;600;700", "Barlow Condensed": "600;700", "Zen Kaku Gothic New": "400;700", "Comfortaa": "600;700", "Nunito Sans": "400;600;700", "DM Sans": "400;600;700", "Cormorant Garamond": "600;700", "Karla": "400;600;700", "Chivo Mono": "600;700", "Chivo": "400;600;700", "Manrope": "400;600;800", "Courier Prime": "400;700", "Libre Franklin": "400;600;700", "IBM Plex Mono": "400;700", "IBM Plex Sans": "400;600;700", "Sora": "400;600;700", "Oswald": "500;700", "Roboto": "400;500;700", "Rubik": "400;600;800", "Josefin Sans": "700", "Jost": "400;600;700", "Lato": "400;700", "Mulish": "400;600;700", "Lexend": "400;600;700", "Baloo 2": "700", "Atkinson Hyperlegible": "400;700", "Titillium Web": "400;600;700", "Space Mono": "400;700" };
  const FALLBACK = f => /Mono|Courier/.test(f) ? "Consolas,monospace" : /Cormorant|Yeseva|Limelight|Alfa/.test(f) ? "Georgia,serif" : "'Segoe UI',system-ui,sans-serif";
  const family = f => "family=" + f.replace(/ /g, "+") + (FONT_WEIGHTS[f] ? ":wght@" + FONT_WEIGHTS[f] : "");
  const fontLink = t => "https://fonts.googleapis.com/css2?" + Array.from(new Set([t.head, t.body])).map(family).join("&") + "&display=swap";

  /* points the site's own variables and fixed colors at the theme */
  const BASE = `
body{background:var(--page);color:var(--ink);font-family:var(--bodyfont)}
h1,h2,h3,h4,.brand-eyebrow,.brand-title{font-family:var(--head)}
a{color:var(--ink)}
:focus-visible{outline:3px solid var(--link)!important;outline-offset:3px}
header.site-header,.site-search-bar{background:var(--white);border-color:var(--line)}
.brand-title{color:var(--link)}
nav.main-nav>.nav-item>a.nav-link,nav.main-nav>.nav-item>button.nav-link{min-height:44px}
nav.main-nav>.nav-item>a.nav-link:hover,nav.main-nav>.nav-item>button.nav-link:hover,nav.main-nav>.nav-item.open>button.nav-link{background:var(--accent);color:var(--on);border-color:var(--accent)}
nav.main-nav .nav-item.current>a.nav-link{background:var(--accent);color:var(--on)}
.dropdown-panel,.search-results{border-color:var(--ink);color:var(--ink)}
.dropdown-panel a{color:var(--ink)}
.lesson-banner{background:var(--accent);color:var(--on)}.lesson-banner-item b{color:var(--on);text-decoration:underline}
.site-banner-label{border-color:currentColor}
.card,.unit-card,.tool-card,.course-card,.lesson-content,.lesson-sidebar,.course-hero,.karel-skills-box{background:var(--white);border-color:var(--line);color:var(--ink)}
.lesson-content a,.pace-unit a,.cl-in a,.cl-games a,.cl-uhome a,.visit-count a,.hint a{color:var(--link)}
.lesson-content .toc-nav a,.lesson-content a.resource-link,.lesson-content .prev-next-nav a{color:var(--ink)}
.cl-lesson>a,.cl-lesson>span,.cl-unit>a,.cl-quick a{color:var(--ink)}
.cl-quick a:hover{background:var(--accent);color:var(--on)}
.lesson-sidebar a.current,.btn-primary,.badge.on-site,.badge-open,.pace-tag,.lesson-content .example-card .ex-num{background:var(--accent);color:var(--on);border-color:var(--accent)}
.lesson-sidebar a.current::before{color:var(--on)}
.pathway-banner,.pathway-banner strong{color:var(--white)}
.btn{background:var(--white);color:var(--ink);border-color:var(--ink)}
.btn-primary{background:var(--accent);color:var(--on);border-color:var(--accent)}
.btn-ghost{border-color:var(--ink);color:var(--ink)}.btn:hover{background:var(--accent);color:var(--on);border-color:var(--accent)}
.course-card .thumb{background:linear-gradient(135deg,color-mix(in srgb,var(--accent) 60%,#000),#111)!important;border-color:var(--line)}
.course-card .thumb span{font-family:var(--head)!important;font-size:54px!important;color:#fff;text-shadow:0 2px 10px #000a}
.course-grid:has(.cl-cols){grid-template-columns:repeat(auto-fit,minmax(min(380px,100%),1fr))}
.course-card{min-width:0}
footer.site-footer,.breadcrumb,.breadcrumb a{color:var(--soft)}
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
`;

  function css(t) {
    const c = t.c;
    const vars = `:root{--page:${c.bg};--white:${c.panel};--ink:${c.ink};--black:${c.ink};--soft:${c.soft};--gray-500:${c.soft};--gray-700:${c.soft};--gray-100:${c.tint};--gray-200:${c.tint};--gray-300:${c.line};--border:${c.line};--line:${c.line};--accent:${c.accent};--on:${c.on};--link:${c.link};--red:${c.link};--radius:${t.radius};--head:'${t.head}',${FALLBACK(t.head)};--bodyfont:'${t.body}',${FALLBACK(t.body)}}`;
    const dark = parseInt(c.panel.slice(1, 3), 16) < 90;
    return [vars, dark ? ":root{color-scheme:dark}" : "", BASE].concat(t.layouts.split(" ").filter(Boolean).map(l => LAYOUT[l]), t.css).join("\n");
  }

  const file = t => `/* SCHS Computer Science site theme: ${t.name}\n   Load this after assets/style.css. */\n@import url("${fontLink(t)}");\n${css(t)}\n`;

  root.SITE_THEMES = { LIST, css, fontLink, file };
  if (typeof module !== "undefined") module.exports = root.SITE_THEMES;
})(typeof window !== "undefined" ? window : globalThis);
