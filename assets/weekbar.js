/* Quick links bar for every unit page: Last Two Weeks, This Week, Next Two Weeks, Year-Long Curriculum Map.
   The course is read from the page address (/ist/, /ec/, /apcsp/). Add <script src="../../assets/weekbar.js"></script> to a unit page. */
(function () {
  var m = /^\/(ist|ec|apcsp)\//.exec(location.pathname); if (!m || document.getElementById("weekbar")) return;
  var c = m[1], map = c === "apcsp" ? "/apcsp/calendar.html" : "/" + c + "/pacing-guide.html";
  var links = [["Last Two Weeks", "/" + c + "/previous-week.html"], ["This Week", "/" + c + "/this-week.html"], ["Next Two Weeks", "/" + c + "/next-two-weeks.html"], ["Year-Long Curriculum Map", map]];
  var st = document.createElement("style");
  st.textContent = "#weekbar{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 18px}#weekbar a{display:inline-block;padding:8px 15px;border:1px solid #d9dee5;border-radius:999px;background:#fff;color:#16202e;font-weight:700;font-size:13.5px;text-decoration:none}#weekbar a:hover{border-color:#16202e;background:#fff}#weekbar a.map{background:#131c29;color:#fff;border-color:#131c29}";
  document.head.appendChild(st);
  var bar = document.createElement("div"); bar.id = "weekbar"; bar.setAttribute("aria-label", "Schedule links");
  bar.innerHTML = links.map(function (l, i) { return '<a' + (i === 3 ? ' class="map"' : "") + ' href="' + l[1] + '">' + l[0] + "</a>"; }).join("");
  var bc = document.querySelector(".breadcrumb");
  if (bc && bc.parentNode) bc.parentNode.insertBefore(bar, bc.nextSibling);
  else { var host = document.querySelector("main") || document.body; host.insertBefore(bar, host.firstChild); }
})();
