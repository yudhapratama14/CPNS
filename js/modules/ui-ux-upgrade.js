/* ==========================================================================
   Saku CPNS — Micro-UX Upgrade Module
   - Reading Progress Bar inside #lesson
   - Floating Scroll-to-Top Button (#uiTopBtn)
   - Keyboard Shortcuts in Latihan Soal (1-5 / A-E, Enter, ArrowLeft/Right)
   ========================================================================== */
(function () {
  "use strict";
  if (window.__SAKU_UI_UX__) return;
  window.__SAKU_UI_UX__ = true;

  // Keyboard Shortcuts for Latihan Soal (Desktop productivity)
  document.addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : "";
    if (tag === "input" || tag === "textarea" || tag === "select" || (e.target && e.target.isContentEditable)) return;

    var qz = document.querySelector("#lesson:not([hidden]) .qz.lt");
    if (!qz) return;

    var k = e.key;
    // 1-5 or a-e to pick option
    var idx = -1;
    if (k >= "1" && k <= "5") idx = Number(k) - 1;
    else if (/^[a-eA-E]$/.test(k)) idx = k.toLowerCase().charCodeAt(0) - 97;

    if (idx >= 0) {
      var opt = qz.querySelector('.opt[data-j="' + idx + '"]:not(:disabled)');
      if (opt) {
        e.preventDefault();
        opt.click();
      }
      return;
    }

    if (k === "Enter") {
      var cek = document.getElementById("qCek");
      if (cek && cek.offsetParent !== null) {
        e.preventDefault();
        cek.click();
        return;
      }
      var nxt = document.getElementById("qNext");
      if (nxt && nxt.offsetParent !== null) {
        e.preventDefault();
        nxt.click();
      }
      return;
    }

    if (k === "ArrowRight" || k === "ArrowLeft") {
      var dots = Array.prototype.slice.call(qz.querySelectorAll(".lt-dots button"));
      if (dots.length < 2) return;
      var now = dots.findIndex(function (d) { return d.classList.contains("now"); });
      if (now === -1) return;
      var target = now + (k === "ArrowRight" ? 1 : -1);
      if (target >= 0 && target < dots.length) {
        e.preventDefault();
        dots[target].click();
      }
    }
  });
})();

;(function(){try{function railTitles(){document.querySelectorAll("#nav .nav-btn").forEach(function(b){var s=b.querySelector("span");var t=(b.getAttribute("aria-label")||(s&&s.textContent)||"").trim();if(t){b.title=t;if(!b.getAttribute("aria-label"))b.setAttribute("aria-label",t)}})}railTitles();document.addEventListener("DOMContentLoaded",railTitles)}catch(e){}})();
