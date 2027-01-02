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

  function openAppInstallGuide(isIos, isTablet) {
    var old = document.getElementById("skdInstallModal");
    if (old) old.remove();
    var ov = document.createElement("div");
    ov.id = "skdInstallModal";
    ov.setAttribute("role", "dialog");
    ov.setAttribute("aria-modal", "true");
    ov.style.cssText = "position:fixed;inset:0;z-index:9998;background:rgba(15,23,42,.55);display:grid;place-items:center;padding:16px";
    var devLbl = isIos ? (isTablet ? "iPad (Safari)" : "iPhone / iPad (Safari)") : (isTablet ? "Tablet Android (Chrome)" : "HP Android / Chrome");
    var steps = isIos
      ? '<ol style="margin:10px 0 0;padding-left:18px;font-size:13.5px;line-height:1.65">' +
          '<li>Buka <b>sakucpns.my.id</b> lewat browser <b>Safari</b>.</li>' +
          '<li>Ketuk ikon <b>Bagikan / Share</b> (kotak dengan panah ke atas) di bilah atas iPad atau bawah iPhone.</li>' +
          '<li>Pilih <b>"Tambahkan ke Layar Utama"</b> (<i>Add to Home Screen</i>) lalu ketuk <b>Tambah</b>.</li>' +
        '</ol>'
      : '<ol style="margin:10px 0 0;padding-left:18px;font-size:13.5px;line-height:1.65">' +
          '<li>Buka <b>sakucpns.my.id</b> di browser <b>Chrome / Edge</b>.</li>' +
          '<li>Ketuk ikon <b>titik tiga (⋮)</b> di pojok kanan atas browser.</li>' +
          '<li>Pilih <b>"Instal aplikasi"</b> atau <b>"Tambahkan ke layar utama"</b> lalu konfirmasi <b>Instal</b>.</li>' +
        '</ol>';
    ov.innerHTML =
      '<div style="width:min(440px,100%);background:var(--surface,#fff);color:var(--ink,#0F172A);border:1.5px solid #CBD5E1;border-radius:16px;padding:18px 20px;box-shadow:5px 5px 0 #CBD5E1">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:6px">' +
          '<b style="font-size:16px">Pasang Saku CPNS di ' + devLbl + '</b>' +
          '<button type="button" id="skdInstClose" aria-label="Tutup" style="font-size:20px;line-height:1;padding:2px 6px;border-radius:8px;border:1.5px solid #CBD5E1;cursor:pointer">×</button>' +
        '</div>' +
        '<p style="margin:0;font-size:13px;color:var(--mut,#64748B);line-height:1.5">Tanpa App Store / Play Store: langsung tampil layar penuh seperti aplikasi asli, ringan, dan tetap jalan saat offline.</p>' +
        steps +
        '<div style="margin-top:14px;display:flex;justify-content:flex-end"><button type="button" class="btn" id="skdInstOk" style="padding:8px 16px;font-size:13px">Siap, Paham</button></div>' +
      '</div>';
    ov.addEventListener("click", function (ev) { if (ev.target === ov) ov.remove(); });
    ov.querySelector("#skdInstClose").onclick = function () { ov.remove(); };
    ov.querySelector("#skdInstOk").onclick = function () { ov.remove(); };
    document.body.appendChild(ov);
  }

  function mountMobileAppCard() {
    var isStandalone = (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || !!navigator.standalone;
    var ua = navigator.userAgent || "";
    var isIpadOs = /macintosh/i.test(ua) && (navigator.maxTouchPoints || 0) > 1;
    var isIos = /iphone|ipad|ipod/i.test(ua) || isIpadOs;
    var isTablet = isIpadOs || /ipad|tablet|playbook|silk/i.test(ua) || (/android/i.test(ua) && !/mobile/i.test(ua));
    var isTouchOrSmall = isIos || /android/i.test(ua) || (navigator.maxTouchPoints || 0) > 1 || window.innerWidth <= 1180 || !!window.__skdDeferredPwa;
    var peta = document.getElementById("peta");
    if (!peta || isStandalone || !isTouchOrSmall) return;
    if (lsGet("skd-app-card-hide", "") === "1") return;
    if (document.getElementById("skdAppInstallCard")) return;
    var card = document.createElement("div");
    card.id = "skdAppInstallCard";
    card.className = "skd-app-card";
    var ttl = isTablet ? "Pasang Saku CPNS Jadi Aplikasi iPad / Tablet" : "Pasang Saku CPNS Jadi Aplikasi HP / iPad";
    card.innerHTML =
      '<div class="skd-app-tx"><b>' + ttl + '</b><small>Tampil layar penuh dari Layar Utama, tanpa iklan, dan tetap bisa belajar offline.</small></div>' +
      '<div class="skd-app-acts"><button type="button" class="btn" id="skdAppInstallBtn">Pasang Aplikasi</button><button type="button" class="skd-app-x" id="skdAppHide" aria-label="Tutup">×</button></div>';
    peta.appendChild(card);
    card.querySelector("#skdAppHide").onclick = function () {
      lsSet("skd-app-card-hide", "1");
      card.remove();
    };
    card.querySelector("#skdAppInstallBtn").onclick = function () {
      if (window.__skdDeferredPwa && typeof window.__skdDeferredPwa.prompt === "function") {
        window.__skdDeferredPwa.prompt();
        return;
      }
      openAppInstallGuide(isIos, isTablet);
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
    var delay = document.documentElement.classList.contains("skd-lite") ? 800 : 280;
    pwaTmr = setTimeout(tick, delay);
  }

  function isManualLiteOff() {
    return lsGet("skd-lite-mode", "") === "0" || lsGet("skd-eco-cpu", "") === "0" || lsGet("skd-lite", "") === "0";
  }

  function showAutoLiteToast(msg) {
    try {
      if (sessionStorage.getItem("skd-al-toast")) return;
      sessionStorage.setItem("skd-al-toast", "1");
      var t = document.createElement("div");
      t.setAttribute("role", "status");
      t.style.cssText = "position:fixed;left:50%;bottom:74px;transform:translateX(-50%);z-index:9999;max-width:92vw;padding:10px 16px;border-radius:999px;background:#0F294A;color:#FFF;font:600 12.5px/1.35 system-ui,sans-serif;box-shadow:0 8px 24px rgba(15,23,42,.28);display:flex;align-items:center;gap:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis";
      t.textContent = "⚡ " + msg;
      document.body.appendChild(t);
      setTimeout(function () {
        t.style.transition = "opacity .35s ease";
        t.style.opacity = "0";
        setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 380);
      }, 4200);
    } catch (_) {}
  }

  function activateAutoLite(reason, toastMsg) {
    if (isManualLiteOff()) return false;
    if (document.documentElement.classList.contains("skd-lite")) return false;
    window.__skdAutoLiteReason = reason;
    if (typeof window.__skdSetLite === "function") {
      window.__skdSetLite(true, false);
    } else {
      document.documentElement.classList.add("skd-lite", "eco-cpu");
      document.querySelectorAll(".skd-lite-btn").forEach(function (b) {
        b.classList.add("is-on");
        var st = b.querySelector("b");
        if (st) st.textContent = "ON";
      });
    }
    if (toastMsg) showAutoLiteToast(toastMsg);
    return true;
  }

  function watchBatteryAutoLite() {
    try {
      if (!navigator.getBattery) return;
      navigator.getBattery().then(function (bat) {
        if (!bat) return;
        function checkBat() {
          if (isManualLiteOff()) return;
          var pct = Math.round((bat.level || 0) * 100);
          if (!bat.charging && bat.level > 0 && bat.level <= 0.20) {
            activateAutoLite("battery", "Mode Ringan aktif otomatis · Baterai hemat (" + pct + "%)");
          } else if (bat.charging && bat.level > 0.25 && window.__skdAutoLiteReason === "battery" && !lsGet("skd-lite-mode", "")) {
            window.__skdAutoLiteReason = "";
            if (typeof window.__skdSetLite === "function") window.__skdSetLite(false, false);
          }
        }
        checkBat();
        bat.addEventListener("levelchange", checkBat);
        bat.addEventListener("chargingchange", checkBat);
      }).catch(function () {});
    } catch (_) {}
  }

  function watchFpsAutoLite() {
    try {
      if (isManualLiteOff() || document.documentElement.classList.contains("skd-lite")) return;
      if (typeof requestAnimationFrame !== "function" || typeof performance === "undefined") return;
      var lowStrikes = 0;
      var sampling = false;
      var done = false;

      function sampleBurst(onDone) {
        if (done || sampling || document.hidden || isManualLiteOff() || document.documentElement.classList.contains("skd-lite")) return;
        sampling = true;
        var frames = 0;
        var start = performance.now();
        function step(now) {
          if (document.hidden || done) { sampling = false; return; }
          frames++;
          var elapsed = now - start;
          if (elapsed >= 1400) {
            sampling = false;
            var fps = (frames * 1000) / Math.max(elapsed, 1);
            if (fps < 16) {
              done = true;
              activateAutoLite("fps", "Mode Ringan aktif otomatis · Biar lebih mulus");
            } else if (fps < 28) {
              lowStrikes++;
              if (lowStrikes >= 2) {
                done = true;
                activateAutoLite("fps", "Mode Ringan aktif otomatis · Biar lebih mulus");
              } else {
                setTimeout(function () { sampleBurst(); }, 2500);
              }
            }
            if (onDone) onDone(fps);
            return;
          }
          requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      }

      // Burst 1: setelah halaman stabil (3.5 detik), hemat baterai (bukan loop permanen)
      setTimeout(function () { sampleBurst(); }, 3500);

      // Burst 2: cek 1x saat user mulai scroll/interaksi pertama (misal di HP/iPad saat scroll)
      var intFired = false;
      function onFirstInteract() {
        if (intFired || done) return;
        intFired = true;
        window.removeEventListener("scroll", onFirstInteract, { passive: true });
        window.removeEventListener("touchstart", onFirstInteract, { passive: true });
        setTimeout(function () { sampleBurst(); }, 450);
      }
      window.addEventListener("scroll", onFirstInteract, { passive: true });
      window.addEventListener("touchstart", onFirstInteract, { passive: true });
    } catch (_) {}
  }

  function applyNetworkAware() {
    try {
      var conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
      var slow = !!(conn && (conn.saveData || /^(slow-2g|2g)$/i.test(String(conn.effectiveType || ""))));
      var lowHw = (typeof navigator.deviceMemory === "number" && navigator.deviceMemory <= 4) ||
                  (typeof navigator.hardwareConcurrency === "number" && navigator.hardwareConcurrency <= 4);
      document.documentElement.classList.toggle("skd-save-data", slow);
      if ((slow || lowHw) && !isManualLiteOff() && !document.documentElement.classList.contains("skd-lite")) {
        activateAutoLite("hw", "");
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

  /* ---- 60FPS Stability Guard: ubah smooth-scroll JS jadi instan saat Mode Ringan ---- */
  try {
    if (!window.__skdLiteScrollGuard && Element.prototype.scrollIntoView) {
      window.__skdLiteScrollGuard = true;
      var origSIV = Element.prototype.scrollIntoView;
      Element.prototype.scrollIntoView = function (arg) {
        if (document.documentElement.classList.contains("skd-lite") && arg && typeof arg === "object" && arg.behavior === "smooth") {
          var next = Object.assign({}, arg, { behavior: "auto" });
          return origSIV.call(this, next);
        }
        return origSIV.call(this, arg);
      };
    }
  } catch (_) {}

  function init() {
    applyNetworkAware();
    watchBatteryAutoLite();
    watchFpsAutoLite();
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
