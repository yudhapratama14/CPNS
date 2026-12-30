/* ==========================================================================
   Saku CPNS — Onboarding Shim (v223)
   Tur utama sudah disatukan ke tur spotlight gaya Kartu Tooltip (saran-pindah-ranking.js)
   dengan langkah terakhir isi nama panggilan, sehingga tidak ada lagi pop-up tur ganda.
   ========================================================================== */
(function () {
  "use strict";
  try { localStorage.setItem("skd-onb-v2", "1"); } catch (e) {}
  window.__skdOpenOnboarding = function () {
    if (typeof window.__skdStartTour === "function") { window.__skdStartTour(); return; }
    var btn = document.querySelector("[data-ob]");
    if (btn) btn.click();
  };
})();
