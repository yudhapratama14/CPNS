/* ==========================================================================
   Saku CPNS v347 — Performance, PWA & Reliability Suite (#67-#80, #97)
   - #67 Glosarium Windowing (30 istilah/halaman saat pencarian kosong)
   - #68 Mode Ringan throttle background live-counter fetch
   - #69 Lazy loading & async decoding untuk gambar non-kritis
   - #71 Polite SW Update Banner (tidak ganggu Tryout aktif)
   - #72 Informative Offline Bar
   - #73 Clean Deep-Link URL Hash (#tryout, #progres, #glosarium, #drilling, #belajar)
   - #74 Exponential Backoff Auto-Retry Offline Queue
   - #76 Polite Custom Install PWA Prompt (setelah kunjungan ke-2)
   - #77 1-Klik Kalender Belajar Harian (.ics) di Progres Saya
   - #79 Global Error Boundary ringan
   - #97 Local Core Web Vitals panel (?debug=1)
   ========================================================================== */
(function () {
  "use strict";

  function lsGet(k, fb) { try { var v = localStorage.getItem(k); return v === null ? fb : v; } catch (e) { return fb; } }
  function lsSet(k, v) { try { localStorage.setItem(k, String(v)); } catch (e) {} }

  /* ---- #68: Mode Ringan throttle live-counter background fetch ---- */
  if (typeof window.fetch === "function" && !window.__skdLiteFetchGuard) {
    window.__skdLiteFetchGuard = true;
    var baseFetch = window.fetch.bind(window);
    var lastLiveAt = 0;
    window.fetch = function (input, init) {
      try {
        var url = typeof input === "string" ? input : (input && input.url) || "";
        var isLite = document.documentElement.classList.contains("skd-lite");
        if (isLite && /[?&]a=(?:live|ping|hb)\b/i.test(url)) {
          var now = Date.now();
          if (now - lastLiveAt < 300000) {
            return Promise.resolve(new Response('{"ok":true,"skipped":1}', { status: 200, headers: { "Content-Type": "application/json" } }));
          }
          lastLiveAt = now;
        }
      } catch (e) {}
      return baseFetch(input, init);
    };
  }

  /* ---- #69: Lazy loading & async decode pada gambar non-kritis ---- */
  function lazyImages() {
    document.querySelectorAll("img:not([loading])").forEach(function (img) {
      if (!img.closest("header.home, .brand, #nav")) {
        img.setAttribute("loading", "lazy");
        img.setAttribute("decoding", "async");
      }
    });
  }

  /* ---- #67: Glosarium Windowing (30 item per halaman saat pencarian kosong) ---- */
  function paginateGlosarium() {
    var host = document.querySelector(".sg-ov.is-open") || document.getElementById("view-glosarium");
    if (!host) return;
    var list = host.querySelector(".sg-res, .sg-list, #glList, .gl-list");
    if (!list) return;
    var inp = host.querySelector("input");
    var hasQuery = !!(inp && (inp.value || "").trim());
    var items = Array.prototype.slice.call(list.children).filter(function (el) {
      return !el.classList.contains("skd-gl-more");
    });
    var oldBtn = list.querySelector(".skd-gl-more");
    if (hasQuery || items.length <= 36) {
      items.forEach(function (el) { el.removeAttribute("data-gl-hide"); });
      if (oldBtn) oldBtn.remove();
      return;
    }
    var lim = +(list.dataset.glLim || 30);
    items.forEach(function (el, idx) {
      if (idx >= lim) el.setAttribute("data-gl-hide", "1");
      else el.removeAttribute("data-gl-hide");
    });
    if (lim >= items.length) {
      if (oldBtn) oldBtn.remove();
      return;
    }
    if (!oldBtn) {
      oldBtn = document.createElement("button");
      oldBtn.type = "button";
      oldBtn.className = "skd-gl-more skd-virt-more";
      oldBtn.onclick = function () {
        list.dataset.glLim = String((+(list.dataset.glLim || 30)) + 30);
        paginateGlosarium();
      };
      list.appendChild(oldBtn);
    }
    oldBtn.textContent = "Tampilkan 30 istilah lagi (" + lim + "/" + items.length + ")";
  }

  /* Fix v429: A-Z index jump auto-expands paginated glosarium so C-Z always scroll cleanly */
  document.addEventListener("click", function (ev) {
    var b = ev.target && ev.target.closest && ev.target.closest(".sg-ov .sg-az [data-az]");
    if (!b) return;
    var host = b.closest(".sg-ov");
    var list = host && host.querySelector(".sg-res, .sg-list, #glList, .gl-list");
    if (!list) return;
    var ch = b.getAttribute("data-az") || "";
    if (!ch) return;
    var items = Array.prototype.slice.call(list.children).filter(function (el) {
      return !el.classList.contains("skd-gl-more");
    });
    var targetIdx = -1;
    var targetEl = null;
    for (var i = 0; i < items.length; i++) {
      var dl = items[i].getAttribute("data-l") || items[i].getAttribute("data-L");
      if (dl && dl.toUpperCase() === ch.toUpperCase()) {
        targetIdx = i;
        targetEl = items[i];
        break;
      }
    }
    if (!targetEl) return;
    ev.stopPropagation();
    var curLim = +(list.dataset.glLim || 30);
    if (targetIdx + 35 > curLim) {
      list.dataset.glLim = String(Math.min(items.length, targetIdx + 35));
      paginateGlosarium();
    }
    host.querySelectorAll(".sg-az [data-az]").forEach(function (x) {
      x.classList.toggle("is-on", x === b);
    });
    requestAnimationFrame(function () {
      var sc = list;
      while (sc && sc !== document.body) {
        var ovY = getComputedStyle(sc).overflowY;
        if ((ovY === "auto" || ovY === "scroll") && sc.scrollHeight > sc.clientHeight + 4) break;
        sc = sc.parentElement;
      }
      if (sc && sc !== document.body) {
        var rSc = sc.getBoundingClientRect();
        var rEl = targetEl.getBoundingClientRect();
        sc.scrollTo({
          top: Math.max(0, sc.scrollTop + (rEl.top - rSc.top) - 10),
          behavior: document.documentElement.classList.contains("skd-lite") ? "auto" : "smooth"
        });
      } else {
        targetEl.scrollIntoView({ behavior: "auto", block: "start" });
      }
    });
  }, true);

  /* ---- #72: Informative Offline Bar ---- */
  function syncOfflineBar() {
    var bar = document.getElementById("skdOfflineBar");
    if (!bar) return;
    bar.textContent = "Mode offline aktif · Materi, Latihan, Drilling & Tryout tetap 100% bisa dipakai offline";
  }

  /* ---- #73: Clean Deep-Link URL Hash (#tryout, #progres, #glosarium, #drilling, #belajar) ---- */
  function handleHash() {
    var h = String(location.hash || "").replace(/^#\/?/, "").toLowerCase();
    if (!h) return;
    if (h === "tryout" || h === "progres" || h === "glosarium" || h === "belajar") {
      var btn = document.querySelector('#nav .nav-btn[data-view="' + h + '"], .bnav [data-view="' + h + '"]');
      if (btn) btn.click();
    } else if (h === "drilling") {
      var dr = document.getElementById("drBtnWeek");
      if (dr) dr.click();
    }
  }
  window.addEventListener("hashchange", handleHash);

  /* ---- #74: Exponential Backoff Offline Queue Retry ---- */
  var retryDelay = 5000;
  function scheduleRetry() {
    if (!navigator.onLine || !window.SAKU_ENDPOINT) return;
    var raw = lsGet("skd-offline-q", "[]");
    var q = [];
    try { q = JSON.parse(raw); } catch (e) { q = []; }
    if (!Array.isArray(q) || !q.length) { retryDelay = 5000; return; }
    setTimeout(function () {
      if (!navigator.onLine) return;
      var cur = [];
      try { cur = JSON.parse(lsGet("skd-offline-q", "[]")); } catch (e) {}
      if (!Array.isArray(cur) || !cur.length) return;
      var left = [];
      Promise.all(cur.map(function (it) {
        return fetch(window.SAKU_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(it.body)
        }).catch(function () { left.push(it); });
      })).then(function () {
        lsSet("skd-offline-q", JSON.stringify(left));
        if (left.length) {
          retryDelay = Math.min(60000, retryDelay * 3);
          scheduleRetry();
        } else {
          retryDelay = 5000;
          if (typeof window.__skdToast === "function") window.__skdToast("✓ Antrean offline tersinkron!");
        }
      });
    }, retryDelay);
  }
  window.addEventListener("online", scheduleRetry);

  /* ---- #71: Polite SW Update Guard (tunda banner update saat Tryout aktif) ---- */
  function guardSwBanner() {
    var b = document.getElementById("skdSwUpd");
    if (!b) return;
    var inExam = !!document.querySelector("#ar #arT");
    if (inExam) b.style.display = "none";
    else if (b.style.display === "none") b.style.display = "";
  }

  /* ---- #76: PWA Install Prompt sudah ditangani oleh #pwaBar bawaan (hindari banner ganda) ---- */

  /* ---- #77: Tombol 1-Klik Kalender Belajar Harian (.ics) di Progres Saya ---- */
  function mountCalendarBtn() {
    var acts = document.querySelector("#skdPgPlus .pgx-acts");
    if (!acts || document.getElementById("pgxCalIcs")) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pgx-btn";
    btn.id = "pgxCalIcs";
    btn.textContent = "📅 Jadwal Kalender (.ics)";
    btn.onclick = function () {
      var now = new Date();
      var pad = function (n) { return String(n).padStart(2, "0"); };
      var dStr = now.getFullYear() + pad(now.getMonth() + 1) + pad(now.getDate());
      var ics = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Saku CPNS//Belajar Harian//ID",
        "BEGIN:VEVENT",
        "UID:saku-cpns-daily-" + dStr + "@sakucpns",
        "DTSTAMP:" + dStr + "T120000Z",
        "DTSTART:" + dStr + "T193000",
        "DTEND:" + dStr + "T203000",
        "RRULE:FREQ=DAILY;COUNT=30",
        "SUMMARY:Belajar SKD CPNS · Drilling Harian Saku CPNS",
        "DESCRIPTION:Target 25 soal Drilling Harian + review 1 bab materi di https://sakucpns.my.id",
        "END:VEVENT",
        "END:VCALENDAR"
      ].join("\r\n");
      try {
        var blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = "jadwal-belajar-saku-cpns.ics";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
        if (typeof window.__skdToast === "function") window.__skdToast("✓ File kalender (.ics) terunduh! Buka untuk impor ke Google/Apple Calendar.");
      } catch (e) {}
    };
    acts.appendChild(btn);
  }

  /* ---- #79: Lightweight Global Error Boundary ---- */
  var errLog = [];
  function onRuntimeErr(msg) {
    errLog.push(String(msg || "Error").slice(0, 140));
    if (errLog.length < 3 || document.getElementById("skdErrBar")) return;
    var bar = document.createElement("div");
    bar.id = "skdErrBar";
    bar.className = "skd-err-bar";
    bar.innerHTML =
      '<span>Terjadi kendala ringan di halaman.</span>' +
      '<button type="button" id="skdErrCopy">Salin Log</button>' +
      '<button type="button" id="skdErrRel">Muat Ulang</button>' +
      '<button type="button" id="skdErrX" aria-label="Tutup">×</button>';
    document.body.appendChild(bar);
    bar.querySelector("#skdErrCopy").onclick = function () {
      try { navigator.clipboard.writeText(errLog.join("\n")); } catch (e) {}
      this.textContent = "✓ Tersalin";
    };
    bar.querySelector("#skdErrRel").onclick = function () { location.reload(); };
    bar.querySelector("#skdErrX").onclick = function () { bar.remove(); };
  }
  window.addEventListener("error", function (e) { if (e && e.message) onRuntimeErr(e.message); });

  /* ---- #97: Local Core Web Vitals Diagnostic Panel (?debug=1) ---- */
  if (/[?&]debug=1\b/.test(location.search)) {
    var cwv = { lcp: "-", cls: 0, inp: "-" };
    var panel = document.createElement("div");
    panel.id = "skdCwvPanel";
    panel.className = "skd-cwv-panel";
    var drawCwv = function () {
      panel.textContent = "CWV · LCP: " + cwv.lcp + " · CLS: " + cwv.cls.toFixed(3) + " · INP: " + cwv.inp;
    };
    document.addEventListener("DOMContentLoaded", function () { document.body.appendChild(panel); drawCwv(); });
    if (typeof PerformanceObserver === "function") {
      try {
        new PerformanceObserver(function (l) {
          var entries = l.getEntries();
          var last = entries[entries.length - 1];
          if (last) { cwv.lcp = Math.round(last.startTime) + "ms"; drawCwv(); }
        }).observe({ type: "largest-contentful-paint", buffered: true });
        new PerformanceObserver(function (l) {
          l.getEntries().forEach(function (e) { if (!e.hadRecentInput) cwv.cls += e.value; });
          drawCwv();
        }).observe({ type: "layout-shift", buffered: true });
      } catch (e) {}
    }
  }

  function mountMobileAppCard() {
    var isStandalone = (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || !!navigator.standalone;
    var isMobile = /android|iphone|ipad|ipod/i.test(navigator.userAgent || "") || window.innerWidth <= 768;
    var peta = document.getElementById("peta");
    if (!peta || isStandalone || !isMobile) return;
    if (document.getElementById("skdAppInstallCard")) return;
    var card = document.createElement("div");
    card.id = "skdAppInstallCard";
    card.className = "skd-app-card";
    card.style.cssText = "margin:16px 0 8px;padding:13px 15px;border-radius:16px;border:1px solid var(--line,#E2E8F0);background:var(--surface,#fff);display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap";
    card.innerHTML =
      '<div style="min-width:180px;flex:1"><b style="display:block;font-size:14px;margin-bottom:2px">Pasang Saku CPNS Jadi Aplikasi HP</b><small style="font-size:12px;color:var(--mut,#64748B)">Buka layar penuh dari layar utama, lebih cepat, dan bisa belajar offline.</small></div>' +
      '<button type="button" class="btn" id="skdAppInstallBtn" style="padding:8px 14px;font-size:12.5px">Pasang Aplikasi</button>';
    peta.appendChild(card);
    card.querySelector("#skdAppInstallBtn").onclick = function () {
      if (window.__skdDeferredPwa && typeof window.__skdDeferredPwa.prompt === "function") {
        window.__skdDeferredPwa.prompt();
        return;
      }
      var pwaBtn = document.querySelector("#pwaBar button, #skdFaqInstallBtn");
      if (pwaBtn && pwaBtn.offsetParent !== null) { pwaBtn.click(); return; }
      var isIos = /iphone|ipad|ipod/i.test(navigator.userAgent || "");
      var msg = isIos
        ? "Di Safari iPhone: ketuk tombol Share (kotak panah atas) -> pilih 'Add to Home Screen'."
        : "Di Chrome Android: ketuk titik tiga kanan atas -> pilih 'Tambahkan ke layar utama' / 'Instal aplikasi'.";
      if (typeof window.__skdToast === "function") window.__skdToast(msg, 5000);
      else alert(msg);
    };
  }
  window.addEventListener("beforeinstallprompt", function (ev) {
    window.__skdDeferredPwa = ev;
  });

  var pwaTmr = 0;
  function tick() {
    pwaTmr = 0;
    if (document.hidden) return;
    lazyImages();
    paginateGlosarium();
    syncOfflineBar();
    guardSwBanner();
    mountCalendarBtn();
    mountMobileAppCard();
  }
  function schedTick() {
    if (pwaTmr) return;
    pwaTmr = setTimeout(tick, 280);
  }

  function applyNetworkAware() {
    try {
      var conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
      var slow = !!(conn && (conn.saveData || /^(slow-2g|2g)$/i.test(String(conn.effectiveType || ""))));
      var lowHw = (typeof navigator.deviceMemory === "number" && navigator.deviceMemory <= 4) ||
                  (typeof navigator.hardwareConcurrency === "number" && navigator.hardwareConcurrency <= 4);
      var manualOff = localStorage.getItem("skd-lite") === "0";
      document.documentElement.classList.toggle("skd-save-data", slow);
      if ((slow || lowHw) && !manualOff && !document.documentElement.classList.contains("skd-lite")) {
        document.documentElement.classList.add("skd-lite");
      }
    } catch (_) {}
  }

  function autoPruneStorage() {
    try {
      var total = 0;
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        total += (k ? k.length : 0) + (localStorage.getItem(k) || "").length;
      }
      // Hanya pangkas cache non-esensial jika total > 3.2 juta karakter (~3.2MB), lindungi data progres user
      if (total < 3200000) return;
      ["skd-rk-cache", "skd-rk-cache-ts", "skd-cwv-log"].forEach(function (dk) {
        try { localStorage.removeItem(dk); } catch (_) {}
      });
      var dh = JSON.parse(localStorage.getItem("skd-drill-hist") || "[]");
      if (Array.isArray(dh) && dh.length > 20) {
        localStorage.setItem("skd-drill-hist", JSON.stringify(dh.slice(-20)));
      }
    } catch (_) {}
  }

  function init() {
    applyNetworkAware();
    autoPruneStorage();
    tick();
    setTimeout(handleHash, 220);
    if (navigator.onLine) scheduleRetry();
    var obs = new MutationObserver(schedTick);
    obs.observe(document.body, { childList: true });
    window.addEventListener("skd-pgplus-ready", mountCalendarBtn);
  }
  var _rIC = window.requestIdleCallback || function (fn) { return setTimeout(fn, 140); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { _rIC(init); });
  else _rIC(init);
})();
