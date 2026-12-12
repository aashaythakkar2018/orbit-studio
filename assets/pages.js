/* About + Contact: count-up numbers, live Surat clock, service pre-select from ?service=slug. No dependencies. */
(function () {
  "use strict";
  var rm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var band = document.querySelector(".pg-band");
  function run(el) {
    var to = +el.getAttribute("data-count"), suf = el.getAttribute("data-suffix") || "", plain = el.hasAttribute("data-plain");
    var from = plain ? to - 6 : 0, t0 = null, D = 1400;
    function step(t) { if (!t0) t0 = t; var k = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(from + (to - from) * e) + suf; if (k < 1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }
  if (band && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) { if (!es[0].isIntersecting) return; band.classList.add("in"); if (!rm) Array.prototype.forEach.call(band.querySelectorAll("[data-count]"), run); io.disconnect(); }, { threshold: 0.3 });
    io.observe(band);
  } else if (band) band.classList.add("in");

  var clocks = document.querySelectorAll("[data-clock] [data-time]");
  if (clocks.length && window.Intl) {
    var fmt = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit", hour12: true });
    var tick = function () { var s = fmt.format(new Date()).replace(/\s?(am|pm)/i, function (m) { return " " + m.trim().toUpperCase(); }) + " IST"; Array.prototype.forEach.call(clocks, function (c) { c.textContent = s; }); };
    tick(); setInterval(tick, 30000);
  }

  var sel = document.getElementById("csvc");
  if (sel) {
    var map = { "business-dashboards": 0, "ai-systems": 1, "web-development": 2, "performance-marketing": 3 };
    try { var q = new URLSearchParams(location.search).get("service"); if (q in map) sel.selectedIndex = map[q] + 1; } catch (e) {}
  }
})();
