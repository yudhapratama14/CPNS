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

  // 1. Top Reading Progress Bar (only active while reading #lesson)
  var bar = document.createElement("div");
  bar.id = "uiReadBar";
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);

  // 2. Floating Scroll-to-Top Pill
  var topBtn = document.createElement("button");
  topBtn.id = "uiTopBtn";
  topBtn.type = "button";
  topBtn.setAttribute("aria-label", "Kembali ke atas");
  topBtn.title = "Kembali ke atas";
  topBtn.textContent = "↑";
  topBtn.onclick = function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
    var main = document.getElementById("main");
    if (main && main.scrollTop > 0) main.scrollTo({ top: 0, behavior: "smooth" });
  };
  document.body.appendChild(topBtn);

  var raf = 0;
  function updateScrollUI() {
    raf = 0;
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    var lesson = document.getElementById("lesson");
    var vb = document.getElementById("view-belajar");
    var vt = document.getElementById("view-tryout");
    var inLesson = !!(vb && vb.classList.contains("is-active") && lesson && !lesson.hidden && lesson.offsetParent !== null);
    var inTryout = !!(vt && vt.classList.contains("is-active") && vt.querySelector("#ar .ar-q"));
    topBtn.hidden = inLesson || inTryout;
    topBtn.classList.toggle("is-show", y > 520 && !inLesson && !inTryout);
    if (!inLesson) {
      bar.classList.remove("is-on");
      return;
    }
    var docH = document.documentElement.scrollHeight - window.innerHeight;
    var pct = docH > 80 ? Math.min(100, Math.max(0, (y / docH) * 100)) : 0;
    bar.style.width = pct.toFixed(1) + "%";
    bar.classList.toggle("is-on", y > 40);
  }

  function onScroll() {
    if (!raf) raf = requestAnimationFrame(updateScrollUI);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  document.addEventListener("click", function () {
    setTimeout(updateScrollUI, 120);
  }, true);
  updateScrollUI();

  // 3. Keyboard Shortcuts for Latihan Soal (Desktop productivity)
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
