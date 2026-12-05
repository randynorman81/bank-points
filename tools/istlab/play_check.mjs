import { createRequire } from "module"; import fs from "fs";
const require = createRequire("/Users/randynorman/bank-points/tools/missions/test.mjs");
const { launch } = require("/Users/randynorman/bank-points/tools/missions/testkit/cdp.js");
const d = JSON.parse(fs.readFileSync("/Users/randynorman/bank-points/assets/course-links.js", "utf8").split("window.COURSE_LINKS = ")[1].replace(/;\s*$/, "")).ist;
const pages = []; for (const u of d.units) for (const l of u.ls) for (const g of l.g) if (/^Interactive:/.test(g.t)) pages.push({ u: u.l, l: l.n, t: g.t, url: g.u });
console.log("interactive pages:", pages.length);
const b = await launch(9731, 1300, 900); let bad = 0;
for (const p of pages) {
  const before = b.errs.length;
  await b.send("Page.navigate", { url: "http://localhost:8124/" + p.url }); await b.sleep(1500);
  const r = await b.ev(`(function(){ var tabs=[].slice.call(document.querySelectorAll("#tabs button, .tabs button, [role=tab]")); var out={tabs:tabs.length, h1:(document.querySelector("h1")||{}).textContent, panels:document.querySelectorAll(".panel").length, empty:0};
    tabs.forEach(function(t){ t.click(); }); [].forEach.call(document.querySelectorAll(".panel"), function(pn){ if(!pn.textContent.trim() && !pn.querySelector("canvas,svg,input,button,iframe")) out.empty++; }); out.body=document.body.innerText.length; out.preDone=[].filter.call(document.querySelectorAll('#cl_fb.ok'),function(x){return true}).length; out.goalsGreen=document.querySelectorAll('#cl_goals li.did').length; out.goals=document.querySelectorAll('#cl_goals li').length; out.refFail=/reference solution failed/.test(document.body.innerText); out.ta=document.querySelectorAll('textarea').length; return out; })()`);
  await b.sleep(300);
  const errs = b.errs.slice(before);
  const probs = []; if (!r || !r.h1) probs.push("no heading"); if (r && r.body < 300 && !r.ta) probs.push("almost empty"); if (r && r.empty) probs.push(r.empty + " empty panels"); if (r && r.preDone) probs.push('lab is already solved before the student types anything'); if (r && r.refFail) probs.push('reference solution failed'); if (r && r.goals && r.goalsGreen && r.goalsGreen < r.goals) console.log('  note', p.l, r.goalsGreen + '/' + r.goals + ' tasks green at start'); if (errs.length) probs.push("console errors: " + errs.slice(0, 2).join(" | ").slice(0, 160));
  if (probs.length) { bad++; console.log("PROBLEM", p.l, p.url, probs.join("; ")); }
}
console.log("checked", pages.length, "problems", bad); b.close();
