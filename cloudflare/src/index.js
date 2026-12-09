// Cloudflare Worker: serves the site's files (via the ASSETS binding) and the /api/* backend.
// The API handlers are the same files Netlify runs (netlify/functions/*.js).
import { env } from "cloudflare:workers";
import data from "../../netlify/functions/data.js";
import code from "../../netlify/functions/code.js";
import announcements from "../../netlify/functions/announcements.js";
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
import gdoc from "./gdoc.js";
import { runAwards } from "./awards.js";

export default {
  async fetch(req) {
    const path = new URL(req.url).pathname;
    if (path === "/api/announcements") return announcements(req);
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
    const res = await env.ASSETS.fetch(req);
    /* pages always revalidate, so students never get a stale page after a change (their versioned scripts then load fresh too) */
    if ((res.headers.get("content-type") || "").indexOf("text/html") > -1) {
      const out = new Response(res.body, res); out.headers.set("Cache-Control", "no-cache");
      /* every page on the site gets the small helper script for the daily hunt and the visit counter */
      if (req.method === "GET" && res.status === 200) {
        /* smooth page changes on every page: the old page stays up until the new one is fully built (the new home, course, Games, Tools, News and Teachers pages carry this themselves) */
        const own = /^\/(?:(?:ist|apcsp|ec|games|class-tools|news|teachers)\/?(?:index\.html)?|index\.html)?$/.test(path);
        try {
          const rw = new HTMLRewriter().on("body", { element(el) { el.append((own ? "" : '<script src="/assets/chrome.js?v=1" defer></script>') + '<script src="/assets/hunt.js?v=5" defer></script>' + (own ? "" : '<span id="pageready"></span>'), { html: true }); } });
          if (!own) rw.on("head", { element(el) { el.append('<style>@view-transition{navigation:auto}::view-transition-group(root),::view-transition-old(root),::view-transition-new(root){animation:none!important}</style><link rel="expect" href="#pageready" blocking="render">', { html: true }); } });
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
