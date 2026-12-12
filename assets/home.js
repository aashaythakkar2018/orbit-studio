/* Homepage: problem cards draw their icons in view, reveal "the fix" on tap/click, spotlight follows the pointer. */
(function () {
  "use strict";
  var row = document.querySelector("[data-probs]");
  if (!row) return;
  var cards = row.querySelectorAll(".prob");
  row.classList.add("js");
  Array.prototype.forEach.call(cards, function (c) {
    var tg = c.querySelector(".prob-tg"), fx = c.querySelector(".prob-fix"), lab = c.querySelector(".pt-l");
    fx.setAttribute("inert", "");
    tg.addEventListener("click", function () {
      var open = !c.classList.contains("open");
      c.classList.toggle("open", open);
      tg.setAttribute("aria-expanded", open ? "true" : "false");
      lab.textContent = open ? "Back" : "How we fix it";
      if (open) fx.removeAttribute("inert"); else fx.setAttribute("inert", "");
    });
    c.addEventListener("keydown", function (e) { if (e.key === "Escape" && c.classList.contains("open")) { tg.click(); tg.focus(); } });
    if (window.matchMedia && matchMedia("(hover:hover)").matches) c.addEventListener("pointermove", function (e) {
      var r = c.getBoundingClientRect();
      c.style.setProperty("--mx", (e.clientX - r.left) + "px");
      c.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  });
  var rm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function draw(card) {
    if (rm || !card.animate) return;
    Array.prototype.forEach.call(card.querySelectorAll("svg rect, svg circle, svg path"), function (el, i) {
      if (el.getAttribute("stroke-dasharray") || !el.getTotalLength) return;
      var L = el.getTotalLength();
      el.animate([{ strokeDasharray: L + " " + L, strokeDashoffset: L }, { strokeDasharray: L + " " + L, strokeDashoffset: 0 }], { duration: 1200, delay: 150 + i * 120, easing: "cubic-bezier(.6,0,.2,1)", fill: "backwards" });
    });
  }
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); draw(e.target); io.unobserve(e.target); } }); }, { threshold: 0.4 });
    Array.prototype.forEach.call(cards, function (c) { io.observe(c); });
  } else Array.prototype.forEach.call(cards, function (c) { c.classList.add("in"); });
})();
