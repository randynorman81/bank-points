// Cloudflare Worker: serves the site's files (via the ASSETS binding) and the /api/* backend.
// The API handlers are the same files Netlify runs (netlify/functions/*.js).
import { env } from "cloudflare:workers";
import data from "../../netlify/functions/data.js";
import code from "../../netlify/functions/code.js";
import announcements from "../../netlify/functions/announcements.js";
import extracredit from "../../netlify/functions/extracredit.js";
import newsdata from "../../netlify/functions/newsdata.js";
import pycode from "../../netlify/functions/pycode.js";
import arduinocode from "../../netlify/functions/arduinocode.js";
import arena from "../../netlify/functions/arena.js";
import latework from "../../netlify/functions/latework.js";
import packetquest from "../../netlify/functions/packetquest.js";
import pysprint from "../../netlify/functions/pysprint.js";
import pystorm from "../../netlify/functions/pystorm.js";
import tagstorm from "../../netlify/functions/tagstorm.js";
import istlab from "../../netlify/functions/istlab.js";
import rubric from "../../netlify/functions/rubric.js";
import parsons from "../../netlify/functions/parsons.js";
import quizarena from "../../netlify/functions/quizarena.js";
import qrcodes from "../../netlify/functions/qrcodes.js";
import hunt from "../../netlify/functions/hunt.js";
import chat from "../../netlify/functions/chat.js";
import datappt from "../../netlify/functions/datappt.js";
import istfinal from "../../netlify/functions/istfinal.js";
import apcspmid from "../../netlify/functions/apcspmid.js";
import ecfinal from "../../netlify/functions/ecfinal.js";
import playsave from "../../netlify/functions/playsave.js";
import cyberprogress from "../../netlify/functions/cyberprogress.js";
import gdoc from "./gdoc.js";
import { runAwards } from "./awards.js";

/* The site header, built here so it is in the page from the first byte (no script has to fetch scripts and styles before it shows). Same markup as renderHeader() in assets/nav.js. */
const HDR_PAGES = [["home", "Home", "index.html", "\u{1F3E0}"], ["games", "Games", "games/index.html", "\u{1F3AE}"], ["tools", "Tools", "class-tools/index.html", "\u{1F9F0}"], ["videos", "Videos", "videos/index.html", "\u{1F3AC}"], ["news", "News", "news/index.html", "\u{1F4F0}"], ["studentres", "Student Resources", "student-resources/index.html", "\u{1F4DA}"], ["cyber", "Cyber Lab", "cyber/index.html", "\u{1F510}"], ["teachers", "Teachers", "teachers/index.html", "\u{1F6E1}\uFE0F"],["norman", "Norman", "norman/index.html", "\u{1F9D1}\u200D\u{1F3EB}"]];
function siteHeader(path) {
  const pth = path.replace(/\/index\.html$/, "/");
  const sect = /^\/ist(\/|$)/.test(pth) ? "ist" : /^\/apcsp(\/|$)/.test(pth) ? "apcsp" : /^\/ec(\/|$)/.test(pth) ? "ec" : /^\/games(\/|$)/.test(pth) ? "games"
    : /^\/class-tools(\/|$)/.test(pth) || /^\/tools\//.test(pth) ? "tools" : /^\/videos(\/|$)/.test(pth) ? "videos" : /^\/news(\/|$)/.test(pth) ? "news" : /^\/student-resources(\/|$)/.test(pth) ? "studentres" : /^\/norman(\/|$)/.test(pth) ? "norman" : /^\/teachers(\/|$)/.test(pth) ? "teachers" : /^\/cyber(\/|$)/.test(pth) ? "cyber" : pth === "/" ? "home" : "";
  const pills = HDR_PAGES.map((p) => '<a class="ch-p' + (p[0] === sect ? " on" : "") + '" href="/' + p[2] + '"><i>' + p[3] + "</i>" + p[1] + "</a>").join("");
  return '<div class="ch-top" data-ssr="1"><div class="ch-in ch-bar"><a class="ch-logo" href="/index.html"><img src="/assets/logo.png" alt="Social Circle High School logo" width="23" height="30" style="height:30px;width:auto;max-width:60px"><span>Social Circle<small>Computer Science</small></span></a>'
    + '<div class="ch-search search-box"><input id="site-search-input" placeholder="Search lessons, games, tools..." aria-label="Search the site" autocomplete="off"><span aria-hidden="true">&#128269;</span><div class="ch-res" id="site-search-results" hidden></div></div>'
    + '<a class="ch-ask" href="/tools/ask/index.html">&#128172; Ask Mr. Norman</a></div>'
    + '<nav class="ch-in ch-pills">' + pills + '<a class="ch-hunt" href="/tools/hunt/index.html" title="Find the golden chip, answer 3 timed questions, win 10 bank points"><i>&#11088;</i>Daily Hunt</a></nav></div>';
}
/* pages in the three course folders that were built with their own styles get the header at the top (same rules as assets/chrome.js) */
function wantsTopHeader(path) {
  const p = path.replace(/\.html$/, "");
  if (!/^\/(ist|apcsp|ec)\//.test(p)) return false;
  if (/(^|[\/-])(editor|game|games|grade|grader|teacher|dashboard|arena|play|quest|lab|report|admin|final-games|midterm-games|packet-quest|simulator)([\/-]|$)/.test(p)) return false;
  if (/\/(python|arduino|tools|quiz)\//.test(p)) return false;
  return true;
}

export default {
  async fetch(req) {
    const path = new URL(req.url).pathname;
    if (path === "/api/announcements") return announcements(req);
    if (path === "/api/extracredit") return extracredit(req);
    if (path === "/api/newsdata") return newsdata(req);
    if (path === "/api/code") return code(req);
    if (path === "/api/pycode") return pycode(req);
    if (path === "/api/arduinocode") return arduinocode(req);
    if (path === "/api/arena") return arena(req);
    if (path === "/api/latework") return latework(req);
    if (path === "/api/packetquest") return packetquest(req);
    if (path === "/api/pysprint") return pysprint(req);
    if (path === "/api/pystorm") return pystorm(req);
    if (path === "/api/tagstorm") return tagstorm(req);
    if (path === "/api/istlab") return istlab(req);
    if (path === "/api/rubric") return rubric(req);
    if (path === "/api/qrcodes") return qrcodes(req);
    if (path === "/api/hunt") return hunt(req);
    if (path === "/api/chat") return chat(req);
    if (path === "/api/datappt") return datappt(req);
    if (path === "/api/istfinal") return istfinal(req);
    if (path === "/api/apcspmid") return apcspmid(req);
    if (path === "/api/ecfinal") return ecfinal(req);
    if (path === "/api/gdoc") return gdoc(req);
    if (path === "/api/parsons") return parsons(req);
    if (path === "/api/quizarena") return quizarena(req);
    if (path === "/api/playsave") return playsave(req);
    if (path === "/api/cyberprogress") return cyberprogress(req);
    if (path.startsWith("/api/")) return data(req);
    if (path === "/sat") return env.ASSETS.fetch(new Request(new URL("/sat-english/", req.url), req));
    /* Quiz Arena short link for students: /quiz and /quiz/CODE.
       These redirect to the real page so its relative scripts and styles still load;
       the code rides along as ?code=, which prefills the join form. */
    if (path === "/quiz" || path === "/quiz/") {
      return new Response(null, { status: 302, headers: { Location: "/tools/quiz-arena/" } });
    }
    const quizCode = path.match(/^\/quiz\/([A-Za-z0-9]{3,8})\/?$/);
    if (quizCode) {
      return new Response(null, { status: 302, headers: { Location: "/tools/quiz-arena/?code=" + quizCode[1].toUpperCase() } });
    }
    /* Shortest student link: schscomputerscience.com/ABCD. Room codes are upper-case letters and digits, and every real page path is lower-case, so these never collide with a page. */
    const rootCode = path.match(/^\/([A-Z0-9]{4,8})\/?$/);
    if (rootCode) {
      return new Response(null, { status: 302, headers: { Location: "/tools/quiz-arena/?code=" + rootCode[1] } });
    }
    /* walkthrough videos (.mp4) come through here so the browser can jump to any spot in them: the static host ignores range requests, so the Worker answers them (the files are small) */
    if (req.method === "GET" && /\.mp4$/i.test(path)) {
      const whole = await env.ASSETS.fetch(new Request(req.url, { method: "GET" }));
      if (whole.status !== 200) return whole;
      const buf = await whole.arrayBuffer();
      const size = buf.byteLength;
      const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get("Range") || "");
      if (m && (m[1] !== "" || m[2] !== "")) {
        let start = m[1] === "" ? Math.max(0, size - Number(m[2])) : Number(m[1]);
        let end = m[1] === "" || m[2] === "" ? size - 1 : Number(m[2]);
        end = Math.min(end, size - 1);
        if (start > end || start >= size) return new Response(null, { status: 416, headers: { "Content-Range": "bytes */" + size } });
        return new Response(buf.slice(start, end + 1), { status: 206, headers: { "Content-Type": "video/mp4", "Accept-Ranges": "bytes", "Content-Range": "bytes " + start + "-" + end + "/" + size, "Content-Length": String(end - start + 1), "Cache-Control": "public, max-age=3600" } });
      }
      return new Response(buf, { status: 200, headers: { "Content-Type": "video/mp4", "Accept-Ranges": "bytes", "Content-Length": String(size), "Cache-Control": "public, max-age=3600" } });
    }
    /* a link ending in /index.html is served straight from its folder: no redirect to the trailing-slash address (that was a whole extra trip before every unit page opened) */
    const idx = req.method === "GET" ? path.match(/^(.*\/)index\.html$/) : null;
    const res = await env.ASSETS.fetch(idx ? new Request(new URL(idx[1] + new URL(req.url).search, req.url), req) : req);
    /* pages always revalidate, so students never get a stale page after a change (their versioned scripts then load fresh too) */
    if ((res.headers.get("content-type") || "").indexOf("text/html") > -1) {
      const out = new Response(res.body, res); out.headers.set("Cache-Control", "no-cache");
      /* every page on the site gets the small helper script for the daily hunt and the visit counter */
      if (req.method === "GET" && res.status === 200) {
        /* smooth page changes on every page: the old page stays up until the new one is fully built (the new home, course, Games, Tools, News and Teachers pages carry this themselves) */
        const own = /^\/(?:(?:ist|apcsp|ec|games|class-tools|news|teachers)\/?(?:index\.html)?|index\.html)?$/.test(path);
        try {
          const top = !own && (req.headers.get("Sec-Fetch-Dest") || "document") === "document";   /* not for pages shown inside another page */
          const prepend = top && wantsTopHeader(path);
          const hdr = siteHeader(path);
          let placed = false;
          const rw = new HTMLRewriter().on("body", { element(el) {
            if (prepend) { el.prepend('<div id="site-header-root">' + hdr + "</div>", { html: true }); placed = true; }
            el.append((own ? "" : '<script src="/assets/chrome.js?v=3" defer></script>') + '<script src="/assets/hunt.js?v=5" defer></script><script src="/assets/touchid.js?v=2" defer></script>' + (own ? "" : '<span id="pageready"></span>'), { html: true });
          } });
          if (top) rw.on("#site-header-root", { element(el) { if (placed) el.remove(); else el.setInnerContent(hdr, { html: true }); } });   /* a page that already has its own header spot gets it filled in; the one we put at the top replaces it */
          if (!own) rw.on("head", { element(el) { el.append('<style>@view-transition{navigation:auto}::view-transition-group(root),::view-transition-old(root),::view-transition-new(root){animation:none!important}</style><link rel="expect" href="#pageready" blocking="render">' + (top ? '<link id="ch-css" rel="stylesheet" href="/assets/site-header.css?v=22"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" media="print" onload="this.media=\'all\'">' : ""), { html: true }); } });
          return rw.transform(out);
        } catch (e) { return out; }
      }
      return out;
    }
    return res;
  },
  /* cron trigger (wrangler.toml): runs the bank-point award rules in teacher-settings/awards.js */
  async scheduled(event, envArg, ctx) {
    ctx.waitUntil(runAwards(event.scheduledTime).catch((e) => console.log("awards failed", e && e.message)));
  }
};
