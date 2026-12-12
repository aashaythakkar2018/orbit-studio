/* Orbit Studio: shared header behaviour (services menu, mobile drawer, scrolled state). No dependencies. */
(function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var sh = $("#sh"), dd = $("#sh-dd"), ddBtn = dd && dd.querySelector(".sh-ddbtn");
  var burger = $("#sh-burger"), drawer = $("#sd"), acc = $("#sd-acc"), svc = $("#sd-svc");

  /* scrolled state */
  if (sh) {
    var onScroll = function () { sh.classList.toggle("is-scrolled", window.scrollY > 8); };
    onScroll(); addEventListener("scroll", onScroll, { passive: true });
  }

  /* services mega-menu: click/tap/keyboard toggle (hover handled in CSS on hover devices) */
  if (dd && ddBtn) {
    var setDD = function (open) { dd.classList.toggle("open", open); ddBtn.setAttribute("aria-expanded", open ? "true" : "false"); };
    ddBtn.addEventListener("click", function () { setDD(!dd.classList.contains("open")); });
    document.addEventListener("click", function (e) { if (!dd.contains(e.target)) setDD(false); });
    dd.addEventListener("focusout", function (e) { if (!dd.contains(e.relatedTarget)) setDD(false); });
    dd.addEventListener("keydown", function (e) { if (e.key === "Escape") { setDD(false); ddBtn.focus(); } });
    if (window.matchMedia("(hover:hover)").matches) {
      dd.addEventListener("mouseenter", function () { ddBtn.setAttribute("aria-expanded", "true"); });
      dd.addEventListener("mouseleave", function () { if (!dd.classList.contains("open")) ddBtn.setAttribute("aria-expanded", "false"); });
    }
  }

  /* mobile drawer */
  if (burger && drawer) {
    var last = null;
    var focusables = function () { return [burger].concat([].slice.call(drawer.querySelectorAll("a[href],button:not([disabled])")).filter(function (el) { return el.offsetParent !== null; })); };
    var open = function () {
      last = document.activeElement;
      drawer.hidden = false; document.body.classList.add("sd-open");
      burger.setAttribute("aria-expanded", "true"); burger.setAttribute("aria-label", "Close menu");
      requestAnimationFrame(function () { requestAnimationFrame(function () { drawer.classList.add("on"); }); });
      var f = drawer.querySelector("a,button"); if (f) f.focus({ preventScroll: true });
    };
    var close = function (restore) {
      drawer.classList.remove("on"); document.body.classList.remove("sd-open");
      burger.setAttribute("aria-expanded", "false"); burger.setAttribute("aria-label", "Open menu");
      setTimeout(function () { if (!drawer.classList.contains("on")) drawer.hidden = true; }, 350);
      if (restore !== false) burger.focus({ preventScroll: true });
    };
    burger.addEventListener("click", function () { burger.getAttribute("aria-expanded") === "true" ? close() : open(); });
    document.addEventListener("keydown", function (e) {
      if (burger.getAttribute("aria-expanded") !== "true") return;
      if (e.key === "Escape") { close(); return; }
      if (e.key === "Tab") { /* keep focus inside header button + drawer */
        var f = focusables(), i = f.indexOf(document.activeElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
      }
    });
    drawer.addEventListener("click", function (e) { var a = e.target.closest("a"); if (a) close(false); });
    addEventListener("resize", function () { if (innerWidth > 1000 && burger.getAttribute("aria-expanded") === "true") close(false); });
  }
  if (acc && svc) {
    acc.addEventListener("click", function () { var o = acc.getAttribute("aria-expanded") !== "true"; acc.setAttribute("aria-expanded", o ? "true" : "false"); svc.hidden = !o; });
  }
})();
