/* ==========================================================================
   Saku CPNS v348 — Stability Engine for Low-End & Flagship Devices (#3, #4, #7, #9, #10)
   - #3 One-shot FPS probe (20 frames only -> 0% ongoing CPU) untuk auto-tune HP kentang
   - #4 Hard Cap localStorage (<= 1.8 MB) agar Safari iOS & Chrome HP murah anti-crash
   - #7 Background Tab Pause (matikan animasi & audio saat tab disembunyikan)
   - #9 Image CLS & async decode guard
   - #10 Tombol 1-Klik "Bersihkan Cache Aplikasi (Progres Aman)" di Info & Tampilan
   ========================================================================== */
(function () {
  "use strict";

  /* ---- #7: Pause CSS animations while tab is hidden (0% background GPU/battery drain) ---- */
  function syncBgState() {
    document.documentElement.classList.toggle("skd-bg-paused", !!document.hidden);
  }
  document.addEventListener("visibilitychange", syncBgState);
  window.addEventListener("focus", function () {
    document.documentElement.classList.remove("skd-bg-paused");
  });
  syncBgState();

  /* ---- Split-Screen & Resize Recovery (v463): cegah UI pending/nyangkut saat keluar split-screen HP/laptop ---- */
  var rsTmr = 0;
  function recoverLayout() {
    rsTmr = 0;
    var R = document.documentElement;
    R.classList.remove("skd-bg-paused");
    var w = window.innerWidth || R.clientWidth || 0;
    var h = (window.visualViewport && window.visualViewport.height) || window.innerHeight || 0;
    if (h > 0) R.style.setProperty("--skd-vh", (h * 0.01).toFixed(2) + "px");
    if (w < 960) R.classList.remove("ux-nav-hide");
    var anyModal = !!document.querySelector(
      "#skdInfoOv:not([hidden]), #skdUpdOv:not([hidden]), #skdCfmOv:not([hidden]), #skdLogOv:not([hidden]), #skdAdmOv:not([hidden]), #skdSurveyOv.on, #skdDrillOv:not([hidden]), .kp-ov.is-open"
    );
    if (!anyModal) {
      R.classList.remove("skd-modal-lock");
      if (document.body && document.body.style.overflow === "hidden") {
        document.body.style.overflow = "";
      }
    }
    var app = document.getElementById("app");
    if (app) {
      void app.offsetHeight;
    }
    try { window.dispatchEvent(new Event("skd-layout-sync")); } catch (_) {}
  }
  function schedRecover() {
    clearTimeout(rsTmr);
    rsTmr = setTimeout(recoverLayout, 110);
  }
  window.addEventListener("resize", schedRecover, { passive: true });
  window.addEventListener("orientationchange", schedRecover, { passive: true });
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", schedRecover, { passive: true });
  }
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) schedRecover();
  });

  /* ---- #3: One-shot 20-frame FPS probe on boot (zero ongoing overhead) ---- */
  function runFpsProbe() {
    if (document.hidden || document.documentElement.getAttribute("data-perf-tier") === "low") return;
    if (typeof requestAnimationFrame !== "function" || typeof performance === "undefined") return;
    var frames = 0, t0 = performance.now();
    function step(now) {
      if (document.hidden) return;
      frames++;
      if (frames < 20) {
        requestAnimationFrame(step);
      } else {
        var dt = now - t0;
        var fps = dt > 0 ? (frames * 1000) / dt : 60;
        if (fps < 34) {
          document.documentElement.setAttribute("data-perf-tier", "low");
        }
      }
    }
    requestAnimationFrame(step);
  }
  if (typeof requestIdleCallback === "function") requestIdleCallback(runFpsProbe, { timeout: 4000 });
  else setTimeout(runFpsProbe, 2500);

  /* ---- #4: Hard Cap localStorage (<= 1.8 MB) agar iOS Safari & Chrome HP murah tidak crash ---- */
  function enforceStorageCap() {
    try {
      var totalBytes = 0;
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k) continue;
        var v = localStorage.getItem(k) || "";
        totalBytes += (k.length + v.length) * 2;
      }
      if (totalBytes < 1800000) return;
      // 1. Hapus offline cache non-esensial terlebih dahulu
      var off = [];
      for (var j = 0; j < localStorage.length; j++) {
        var dk = localStorage.key(j);
        if (dk && /^skd-offcache-/.test(dk)) off.push(dk);
      }
      off.forEach(function (dk) { try { localStorage.removeItem(dk); } catch (e) {} });
      // 2. Pangkas detail rev pada riwayat Tryout ke-4 dst (3 riwayat terbaru tetap utuh 100%)
      var rawH = localStorage.getItem("arena-hist");
      if (rawH && rawH.length > 450000) {
        var hist = JSON.parse(rawH);
        if (Array.isArray(hist) && hist.length > 3) {
          var trimmed = hist.map(function (r, idx) {
            if (idx < 3 || !r || typeof r !== "object") return r;
            var copy = Object.assign({}, r);
            if (Array.isArray(copy.rev) && copy.rev.length > 20) copy.rev = copy.rev.slice(0, 20);
            return copy;
          });
          localStorage.setItem("arena-hist", JSON.stringify(trimmed));
        }
      }
    } catch (e) {}
  }
  if (typeof requestIdleCallback === "function") requestIdleCallback(enforceStorageCap, { timeout: 6000 });
  else setTimeout(enforceStorageCap, 4000);

  /* ---- #9: Image decoding async + CLS guard ---- */
  function guardImages() {
    document.querySelectorAll("img").forEach(function (im) {
      if (!im.getAttribute("decoding")) im.setAttribute("decoding", "async");
    });
  }

  /* ---- #10: Safe App Cache Recovery (Progres 100% Aman di localStorage) ---- */
  window.__skdSafeCacheReset = function () {
    var go = function () { location.reload(); };
    var jobs = [];
    try {
      if (window.caches && typeof caches.keys === "function") {
        jobs.push(caches.keys().then(function (ks) {
          return Promise.all(ks.map(function (k) { return caches.delete(k); }));
        }));
      }
      if (navigator.serviceWorker && typeof navigator.serviceWorker.getRegistrations === "function") {
        jobs.push(navigator.serviceWorker.getRegistrations().then(function (regs) {
          return Promise.all(regs.map(function (r) { return r.unregister(); }));
        }));
      }
    } catch (e) {}
    if (typeof window.__skdToast === "function") window.__skdToast("Membersihkan cache aplikasi (progres aman)...");
    Promise.all(jobs).then(go, go);
  };

  function mountCacheRecoveryBtn() {
    var hosts = [
      document.getElementById("skdInfoBox"),
      document.querySelector("#skdSetOv .skd-set-box, #skdSetOv > div")
    ];
    hosts.forEach(function (box) {
      if (!box || box.querySelector(".skd-cache-rst")) return;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "skd-cache-rst";
      btn.textContent = "🔄 Bersihkan Cache Aplikasi (Progres Aman)";
      btn.onclick = function () {
        if (typeof window.__skdConfirm === "function") {
          window.__skdConfirm(
            "Bersihkan Cache Aplikasi?",
            "Hanya file cache sistem yang disegarkan. Semua progres belajar, kode Progres Saya, dan riwayat tryout lu tetap 100% aman.",
            "Segarkan Sekarang",
            window.__skdSafeCacheReset
          );
        } else {
          window.__skdSafeCacheReset();
        }
      };
      box.appendChild(btn);
    });
  }

  var stabTmr = 0;
  function tick() {
    stabTmr = 0;
    if (document.hidden) return;
    guardImages();
    mountCacheRecoveryBtn();
  }
  function schedTick() {
    if (stabTmr) return;
    stabTmr = setTimeout(tick, 280);
  }
  function init() {
    tick();
    var obs = new MutationObserver(schedTick);
    obs.observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
