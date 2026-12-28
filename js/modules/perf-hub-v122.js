/* ==========================================================================
   Saku CPNS — Performance & Telemetry Hub v122
   - Satu observer pusat (rAF + debounce) yang bisa dipakai semua modul baru
   - Idle prefetch aset penting saat browser senggang (requestIdleCallback)
   - Diagnostic ringan: window.__skdPerf()
   ========================================================================== */
(function () {
  "use strict";

  var listeners = [];
  var scheduled = false;
  var runCount = 0;

  function flush() {
    scheduled = false;
    runCount++;
    for (var i = 0; i < listeners.length; i++) {
      try { listeners[i](); } catch (e) {}
    }
  }
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    setTimeout(function () {
      if (typeof requestAnimationFrame === "function") requestAnimationFrame(flush);
      else flush();
    }, 450);
  }

  window.__skdWatch = function (fn) {
    if (typeof fn !== "function") return;
    if (listeners.indexOf(fn) < 0) listeners.push(fn);
    schedule();
  };

  function startHub() {
    if (window.__skdHubStarted) return;
    window.__skdHubStarted = true;
    try {
      var target = document.getElementById("main") || document.body;
      new MutationObserver(schedule).observe(target, { childList: true });
    } catch (e) {}
  }

  /* Idle prefetch lambang Garuda & 5 perisai agar langsung muncul 0ms saat buka Pancasila */
  function idlePrefetch() {
    var imgs = [
      "assets/images/svg-ac795b92.svg",
      "assets/images/svg-53494d11.svg",
      "assets/images/svg-a9731c6e.svg",
      "assets/images/svg-cbcb484f.svg",
      "assets/images/svg-7d5c3e8a.svg",
      "assets/images/svg-ae618ac2.svg"
    ];
    var run = function () {
      imgs.forEach(function (src) {
        var im = new Image();
        im.decoding = "async";
        im.src = src;
      });
    };
    if (typeof requestIdleCallback === "function") requestIdleCallback(run, { timeout: 3500 });
    else setTimeout(run, 2500);
  }

  /* Diagnostic ringan untuk cek kesehatan runtime di Console */
  window.__skdPerf = function () {
    return {
      hubRuns: runCount,
      hubListeners: listeners.length,
      ecoCpu: document.documentElement.classList.contains("eco-cpu"),
      domNodes: document.getElementsByTagName("*").length,
      memoryMB: (performance && performance.memory) ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null,
      scriptsLoaded: document.scripts.length
    };
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { startHub(); idlePrefetch(); });
  } else {
    startHub();
    idlePrefetch();
  }
})();
