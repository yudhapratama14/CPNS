/* ==========================================================================
   Saku CPNS — Flagship UI/UX Polish Runtime (v178)
   Lightweight, zero-overhead scroll progress hairline (#skdReadLine) and
   smart scroll-to-top button (#skdTopFab) for long Materi lessons.
   ========================================================================== */
(function () {
  "use strict";
  try {
    var bar = null, fab = null, raf = 0, cachedMax = 0, lastInLesson = false, maxDirty = true;

    function ensureEls() {
      if (!bar) {
        bar = document.createElement("div");
        bar.id = "skdReadLine";
        bar.setAttribute("aria-hidden", "true");
        bar.style.width = "100%";
        bar.style.transformOrigin = "0 50%";
        bar.style.transform = "scaleX(0)";
        bar.style.willChange = "transform";
        document.body.appendChild(bar);
      }
      if (!fab) {
        fab = document.createElement("button");
        fab.id = "skdTopFab";
        fab.type = "button";
        fab.setAttribute("aria-label", "Kembali ke atas");
        fab.title = "Kembali ke atas";
        fab.textContent = "↑";
        fab.addEventListener("click", function () {
          try {
            window.scrollTo({ top: 0, behavior: "smooth" });
          } catch (e) {
            window.scrollTo(0, 0);
          }
        });
        document.body.appendChild(fab);
      }
    }

    function inLesson() {
      var vb = document.getElementById("view-belajar");
      var ls = document.getElementById("lesson");
      return !!(vb && vb.classList.contains("is-active") && ls && !ls.hidden);
    }

    function update() {
      raf = 0;
      if (!bar || !fab) return;
      var active = inLesson();
      var y = window.scrollY || document.documentElement.scrollTop || 0;
      if (maxDirty || active !== lastInLesson) {
        lastInLesson = active;
        maxDirty = false;
        cachedMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      }

      if (active && cachedMax > 200) {
        var ratio = Math.min(1, Math.max(0, y / cachedMax));
        bar.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
        bar.classList.toggle("is-on", y > 40);
      } else {
        bar.classList.remove("is-on");
        bar.style.transform = "scaleX(0)";
      }

      fab.classList.toggle("is-show", y > 520);
    }

    function schedule() {
      if (!raf) raf = requestAnimationFrame(update);
    }

    function init() {
      ensureEls();
      update();
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", function () { maxDirty = true; schedule(); }, { passive: true });
      var ls = document.getElementById("lesson");
      if (ls) {
        new MutationObserver(function () { maxDirty = true; schedule(); }).observe(ls, { attributes: true, attributeFilter: ["hidden"] });
      }
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
    else init();
  } catch (e) {
    try { console.error("ux-polish-v178", e); } catch (_) {}
  }
})();
