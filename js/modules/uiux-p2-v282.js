/* ==========================================================================
   Saku CPNS — UI/UX P2 (#30, #32, #37, #38) Runtime Enhancements (v282)
   - #30 Scrollable table (.tbw) automatic "Geser ke kanan ->" hint
   - #32 Uji Feynman (30 Detik) live word/char counter + "Tersimpan" pill
   - #37 Traktir / PDF Bonus 3-tier visual stepper inside .kp-ov
   - #38 Anti-overlap toast coordinator
   ========================================================================== */
(function () {
  "use strict";

  /* ---- P2 #30: Scrollable Table Hint ---- */
  function enhanceTables() {
    var les = document.getElementById("lesson");
    if (!les || les.hidden) return;
    les.querySelectorAll(".tbw").forEach(function (tbw) {
      var scrollable = tbw.scrollWidth > tbw.clientWidth + 6;
      tbw.classList.toggle("skd-tb-scroll", scrollable);
      var next = tbw.nextElementSibling;
      var hasHint = next && next.classList.contains("skd-tb-hint");
      if (scrollable && !hasHint) {
        var hint = document.createElement("div");
        hint.className = "skd-tb-hint";
        hint.textContent = "Geser tabel ke kanan →";
        tbw.insertAdjacentElement("afterend", hint);
        if (!tbw._skdTbScroll) {
          tbw._skdTbScroll = true;
          tbw.addEventListener("scroll", function () {
            if (tbw.scrollLeft > 24) hint.classList.add("is-done");
          }, { passive: true });
        }
      } else if (!scrollable && hasHint) {
        next.remove();
      }
    });
  }

  /* ---- P2 #32: Uji Feynman Live Word/Char Counter & Saved Pill ---- */
  function enhanceFeynman() {
    var les = document.getElementById("lesson");
    if (!les || les.hidden) return;
    les.querySelectorAll(".skd-feyn").forEach(function (box) {
      var ta = box.querySelector("textarea");
      if (!ta || box.querySelector(".skd-feyn-meta")) return;
      var meta = document.createElement("div");
      meta.className = "skd-feyn-meta";
      meta.innerHTML =
        '<span class="skd-feyn-cnt">0 kata · 0 karakter</span>' +
        '<span class="skd-feyn-saved">✓ Tersimpan</span>';
      ta.insertAdjacentElement("afterend", meta);
      var cnt = meta.querySelector(".skd-feyn-cnt");
      var saved = meta.querySelector(".skd-feyn-saved");
      var hideT = 0;
      function update(showSaved) {
        var val = (ta.value || "").trim();
        var words = val ? val.split(/\s+/).length : 0;
        cnt.textContent = words + " kata · " + val.length + " karakter";
        if (showSaved) {
          saved.classList.add("is-on");
          clearTimeout(hideT);
          hideT = setTimeout(function () { saved.classList.remove("is-on"); }, 2200);
        }
      }
      ta.addEventListener("input", function () { update(true); });
      update(false);
    });
  }

  /* ---- P2 #37: Traktir / PDF Bonus 4-Tier Stepper (termasuk Rp50.000 The Leader) ---- */
  function enhanceKopiModal() {
    var ov = document.querySelector(".kp-ov.is-open");
    if (!ov || ov.querySelector(".skd-tier-step")) return;
    var anchor = ov.querySelector(".kp-hero") || ov.querySelector(".kp-pdfpromo, .kp-sub, h3");
    if (!anchor) return;
    var step = document.createElement("div");
    step.className = "skd-tier-step";
    step.innerHTML =
      '<div class="skd-tier-item"><b>Rp20.000</b><span>Bonus PDF TKP</span></div>' +
      '<div class="skd-tier-item"><b>Rp25.000</b><span>PDF TKP + TIU</span></div>' +
      '<div class="skd-tier-item is-top"><b>Rp30.000</b><span>Lengkap TKP + TIU + TWK</span></div>' +
      '<div class="skd-tier-item is-leader"><b>Rp50.000+</b><span>♛ The Leader + Semua PDF</span></div>';
    anchor.insertAdjacentElement("afterend", step);
  }

  /* ---- P2 #38: Anti-Overlap Toast Coordinator ---- */
  var TOAST_IDS = ["skdSwUpd", "skdSysToast", "ux3Net", "exitToast"];
  function dedupeToasts() {
    var active = TOAST_IDS.map(function (id) { return document.getElementById(id); }).filter(function (el) {
      if (!el || el.hidden) return false;
      var st = getComputedStyle(el);
      return st.display !== "none" && st.visibility !== "hidden" && parseFloat(st.opacity || "1") > 0.05;
    });
    if (active.length <= 1) return;
    // Keep the highest-priority toast (SW update first, then newest) and stack-offset if needed
    active.slice(1).forEach(function (el, idx) {
      el.style.marginBottom = ((idx + 1) * 54) + "px";
    });
  }

  var t = 0;
  function sched() {
    clearTimeout(t);
    t = setTimeout(function () {
      enhanceTables();
      enhanceFeynman();
      enhanceKopiModal();
      dedupeToasts();
    }, 90);
  }

  function init() {
    sched();
    var les = document.getElementById("lesson");
    if (les) new MutationObserver(sched).observe(les, { childList: true, attributes: true, attributeFilter: ["hidden"] });
    window.addEventListener("skd-lesson-change", sched);
    window.addEventListener("resize", sched, { passive: true });
    document.addEventListener("click", function (ev) {
      if (ev.target && ev.target.closest && ev.target.closest("[data-kopi], #lesson .tabs2 button, #lesson .sbt button")) {
        setTimeout(sched, 120);
      }
    }, true);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
