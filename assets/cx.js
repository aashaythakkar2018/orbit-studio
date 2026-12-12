/* Capability explorer: one open item at a time, stage follows; auto-advance (in view, pausable, off for Reduce Motion). */
(function () {
  "use strict";
  var rm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  Array.prototype.forEach.call(document.querySelectorAll("[data-cx]"), function (cx) {
    var its = cx.querySelectorAll(".cx-it"), scenes = cx.querySelectorAll(".cx-scene"), btns = cx.querySelectorAll(".cx-btn");
    var count = cx.querySelector(".cx-count b"), stage = cx.querySelector(".cx-stage"), pause = cx.querySelector(".cx-pause");
    var cur = 0, DUR = +(cx.getAttribute("data-dur") || 6000), timer = null, inView = false, hold = false, stopped = rm, user = false;
    cx.classList.add("js");
    cx.style.setProperty("--dur", DUR + "ms");
    function show(i) {
      cur = (i + its.length) % its.length;
      Array.prototype.forEach.call(its, function (it, j) {
        var on = j === cur;
        it.classList.toggle("on", on);
        btns[j].setAttribute("aria-expanded", on ? "true" : "false");
        scenes[j].classList.remove("on"); scenes[j].setAttribute("aria-hidden", on ? "false" : "true");
        var pn = it.querySelector(".cx-p"); if (pn) { if (on) pn.removeAttribute("inert"); else pn.setAttribute("inert", ""); }
        if (on) { void scenes[j].offsetWidth; scenes[j].classList.add("on"); }
        var bar = it.querySelector(".cx-bar i"); if (on && bar) { bar.style.animation = "none"; void bar.offsetWidth; bar.style.animation = ""; }
      });
      if (count) count.textContent = String(cur + 1).padStart(2, "0");
      schedule();
    }
    function running() { return !stopped && inView && !hold; }
    function schedule() {
      clearTimeout(timer);
      cx.classList.toggle("auto", !stopped);
      cx.classList.toggle("paused", !running());
      if (running()) timer = setTimeout(function () { show(cur + 1); }, DUR);
    }
    Array.prototype.forEach.call(btns, function (b, j) {
      b.addEventListener("click", function () { user = true; show(j); });
      b.addEventListener("keydown", function (e) {
        var k = { ArrowDown: j + 1, ArrowUp: j - 1, Home: 0, End: btns.length - 1 }[e.key];
        if (k === undefined) return; e.preventDefault(); btns[(k + btns.length) % btns.length].focus();
      });
    });
    if (!rm) {
      cx.classList.add("auto-ok");
      var side = cx.querySelector(".cx-side");
      ["mouseenter", "focusin"].forEach(function (ev) { side.addEventListener(ev, function () { hold = true; schedule(); }); });
      ["mouseleave", "focusout"].forEach(function (ev) { side.addEventListener(ev, function (e) { if (ev === "focusout" && side.contains(e.relatedTarget)) return; hold = false; if (!stopped) show(cur); }); });
      pause.addEventListener("click", function () {
        stopped = !stopped;
        pause.setAttribute("aria-pressed", stopped ? "true" : "false");
        pause.querySelector(".cx-pl").textContent = stopped ? "Play auto-play" : "Pause auto-play";
        schedule();
      });
      if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { inView = es[0].isIntersecting; if (inView && !stopped && !hold) show(cur); else schedule(); }, { threshold: 0.35 }).observe(cx);
      else { inView = true; schedule(); }
      if (matchMedia("(hover:hover)").matches) stage.addEventListener("pointermove", function (e) {
        var r = stage.getBoundingClientRect();
        stage.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100).toFixed(1) + "%");
        stage.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100).toFixed(1) + "%");
      });
    }
    show(0);
  });
})();
