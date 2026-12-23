/* ==========================================================================
   Saku CPNS — Perf, Reliability & Unified PDF Portal
   (#2 Hemat CPU, #6 IndexedDB, #8 fetchRetry, #9 debounce/throttle,
    #71/#73 Portal PDF-ku, #72 In-App Browser Guard, #74 Direct PDF Export)
   ========================================================================== */
(function () {
  "use strict";

  /* ---- #9: Debounce & Throttle helpers ---- */
  window.__debounce = function (fn, wait) {
    var t;
    return function () {
      var a = arguments, ctx = this;
      clearTimeout(t);
      t = setTimeout(function () { fn.apply(ctx, a); }, wait || 150);
    };
  };
  window.__throttle = function (fn, wait) {
    var last = 0, t;
    return function () {
      var now = Date.now(), a = arguments, ctx = this;
      var rem = (wait || 120) - (now - last);
      if (rem <= 0) {
        last = now;
        fn.apply(ctx, a);
      } else {
        clearTimeout(t);
        t = setTimeout(function () { last = Date.now(); fn.apply(ctx, a); }, rem);
      }
    };
  };

  /* ---- #6: IndexedDB Key-Value helper (fallback ke localStorage) ---- */
  var idbProm = null;
  function openIDB() {
    if (idbProm) return idbProm;
    idbProm = new Promise(function (resolve) {
      try {
        if (!window.indexedDB) return resolve(null);
        var req = indexedDB.open("saku-cpns-db", 1);
        req.onupgradeneeded = function () {
          var db = req.result;
          if (!db.objectStoreNames.contains("kv")) db.createObjectStore("kv");
        };
        req.onsuccess = function () { resolve(req.result); };
        req.onerror = function () { resolve(null); };
      } catch (e) { resolve(null); }
    });
    return idbProm;
  }
  window.__idb = {
    get: function (k) {
      return openIDB().then(function (db) {
        if (!db) { try { return localStorage.getItem(k); } catch (e) { return null; } }
        return new Promise(function (res) {
          try {
            var tx = db.transaction("kv", "readonly").objectStore("kv").get(k);
            tx.onsuccess = function () { res(tx.result === undefined ? null : tx.result); };
            tx.onerror = function () { res(null); };
          } catch (e) { res(null); }
        });
      });
    },
    set: function (k, v) {
      return openIDB().then(function (db) {
        if (!db) { try { localStorage.setItem(k, String(v)); } catch (e) {} return true; }
        return new Promise(function (res) {
          try {
            var tx = db.transaction("kv", "readwrite").objectStore("kv").put(v, k);
            tx.onsuccess = function () { res(true); };
            tx.onerror = function () { res(false); };
          } catch (e) { res(false); }
        });
      });
    },
    del: function (k) {
      return openIDB().then(function (db) {
        if (!db) { try { localStorage.removeItem(k); } catch (e) {} return true; }
        return new Promise(function (res) {
          try {
            var tx = db.transaction("kv", "readwrite").objectStore("kv").delete(k);
            tx.onsuccess = function () { res(true); };
            tx.onerror = function () { res(false); };
          } catch (e) { res(false); }
        });
      });
    }
  };

  /* ---- #8: Smart fetch with exponential backoff & timeout ---- */
  window.__fetchRetry = function (url, opts, cfg) {
    var tries = (cfg && cfg.tries) || 3;
    var timeout = (cfg && cfg.timeout) || 20000;
    var attempt = 0;
    function run() {
      attempt++;
      var ctl = typeof AbortController !== "undefined" ? new AbortController() : null;
      var tm = ctl ? setTimeout(function () { try { ctl.abort(); } catch (e) {} }, timeout) : null;
      var o = Object.assign({}, opts || {});
      if (ctl && !o.signal) o.signal = ctl.signal;
      return fetch(url, o).then(function (r) {
        if (tm) clearTimeout(tm);
        if (r.status >= 500 && attempt < tries) {
          return new Promise(function (res) { setTimeout(res, 700 * attempt); }).then(run);
        }
        return r;
      }).catch(function (err) {
        if (tm) clearTimeout(tm);
        if (attempt >= tries) throw err;
        return new Promise(function (res) { setTimeout(res, 700 * attempt); }).then(run);
      });
    }
    return run();
  };

  /* ---- #2: Mode Hemat CPU toggle (respects prefers-reduced-motion) ---- */
  var ECO_KEY = "skd-eco-cpu";
  function applyEco(on) {
    document.documentElement.classList.toggle("eco-cpu", !!on);
    var btn = document.getElementById("skdEcoBtn");
    if (btn) {
      btn.setAttribute("aria-pressed", String(!!on));
      btn.textContent = on ? "⚡ Mode hemat: ON" : "⚡ Mode hemat CPU";
    }
  }
  try {
    var saved = localStorage.getItem(ECO_KEY);
    var prefReduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (saved === "1" || (saved === null && prefReduce)) applyEco(true);
  } catch (e) {}

  function mountEcoBtn() {
    var nav = document.getElementById("nav");
    if (!nav || document.getElementById("skdEcoBtn")) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.id = "skdEcoBtn";
    btn.className = "skd-eco-btn";
    btn.title = "Matikan semua animasi & efek berat biar ringan di perangkat lama";
    var on = document.documentElement.classList.contains("eco-cpu");
    btn.setAttribute("aria-pressed", String(on));
    btn.textContent = on ? "⚡ Mode hemat: ON" : "⚡ Mode hemat CPU";
    btn.addEventListener("click", function () {
      var next = !document.documentElement.classList.contains("eco-cpu");
      applyEco(next);
      try { localStorage.setItem(ECO_KEY, next ? "1" : "0"); } catch (e) {}
    });
    var me = nav.querySelector(".nav-me");
    if (me && me.parentNode === nav) nav.insertBefore(btn, me);
    else nav.appendChild(btn);
  }

  /* ---- #72: In-App Browser detector (IG / TikTok / FB / LINE / WA) ---- */
  var ua = navigator.userAgent || "";
  var isInApp = /Instagram|FBAN|FBAV|TikTok|BytedanceWebview|musical_ly|Line\/|MicroMessenger/i.test(ua);
  window.__isInAppBrowser = isInApp;

  function makeInAppBanner() {
    var d = document.createElement("div");
    d.className = "skd-inapp-warn";
    d.innerHTML =
      '<b>Dibuka dari aplikasi sosmed?</b> Unduhan PDF sering diblokir di browser bawaan IG/TikTok. ' +
      '<button type="button" class="skd-copy-url">Salin link untuk Chrome/Safari</button>';
    d.querySelector(".skd-copy-url").addEventListener("click", function () {
      var b = this;
      var url = location.href.split("#")[0];
      var done = function () { b.textContent = "✓ Link tersalin! Buka di Chrome/Safari"; setTimeout(function () { b.textContent = "Salin link untuk Chrome/Safari"; }, 3500); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(done, function () { fallbackCopy(url, done); });
      } else fallbackCopy(url, done);
    });
    return d;
  }
  function fallbackCopy(txt, cb) {
    try {
      var ta = document.createElement("textarea");
      ta.value = txt; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select(); document.execCommand("copy");
      document.body.removeChild(ta); cb && cb();
    } catch (e) {}
  }

  /* ---- #71 & #73: Unified Portal PDF-ku Status Widget ---- */
  function buildPdfPortal() {
    var hasProgres = false;
    try { hasProgres = typeof window.__pdKode === "function" && !!window.__pdKode(); } catch (e) {}
    var d = document.createElement("details");
    d.className = "skd-pdf-portal";
    d.innerHTML =
      '<summary>Status semua PDF gw (4 file)</summary>' +
      '<ul class="skd-pdf-list">' +
      '<li><span><b>Pembahasan Tryout</b><small>Sekali bayar Rp5.000 (include Progres Saya)</small></span><em class="' + (hasProgres ? "ok" : "lk") + '">' + (hasProgres ? "Tersedia" : "Terkunci") + '</em></li>' +
      '<li><span><b>PDF Jurus Kilat TKP</b><small>Bonus traktir Rp20.000</small></span><em class="lk">Cek di Traktir</em></li>' +
      '<li><span><b>PDF Jurus Kilat TIU</b><small>Bonus traktir Rp25.000 (TKP + TIU)</small></span><em class="lk">Cek di Traktir</em></li>' +
      '<li><span><b>PDF Jurus Kilat TWK</b><small>Bonus traktir Rp30.000 (TKP + TIU + TWK)</small></span><em class="lk">Cek di Traktir</em></li>' +
      '</ul>' +
      '<p class="skd-pdf-hint">Sudah traktir ≥ Rp20.000 tapi baru keluar 1 PDF? Buka lewat Chrome/Safari lalu klik <button type="button" class="skd-open-kopi">Ambil / cek PDF-ku</button>.</p>';
    d.querySelector(".skd-open-kopi").addEventListener("click", function () {
      var k = document.querySelector('[data-kopi]');
      if (k) k.click();
    });
    return d;
  }

  function enhancePdfUI() {
    document.querySelectorAll(".ar-pdf").forEach(function (card) {
      if (card.dataset.skdPdfEnh) return;
      card.dataset.skdPdfEnh = "1";
      if (isInApp) card.insertBefore(makeInAppBanner(), card.firstChild);
      card.appendChild(buildPdfPortal());
    });
    document.querySelectorAll(".kp-pdfpromo").forEach(function (box) {
      if (box.dataset.skdPdfEnh) return;
      box.dataset.skdPdfEnh = "1";
      if (isInApp) box.insertBefore(makeInAppBanner(), box.firstChild);
    });
  }

  /* ---- #74: Lazy-load html2pdf.js untuk unduh langsung file .pdf ---- */
  var h2pProm = null;
  function loadHtml2Pdf() {
    if (window.html2pdf) return Promise.resolve(window.html2pdf);
    if (h2pProm) return h2pProm;
    h2pProm = new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = "https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js";
      s.async = true;
      s.onload = function () { window.html2pdf ? resolve(window.html2pdf) : reject(new Error("no html2pdf")); };
      s.onerror = function () { h2pProm = null; reject(new Error("cdn failed")); };
      document.head.appendChild(s);
    });
    return h2pProm;
  }

  window.__arPdfDirect = function (el, filename, onMsg, onFallback) {
    if (isInApp) {
      onMsg && onMsg("Dibuka dari IG/TikTok — kalau PDF tidak terunduh, salin link dan buka di Chrome/Safari ya.");
    } else {
      onMsg && onMsg("Menyiapkan file PDF... tunggu sebentar.");
    }
    loadHtml2Pdf().then(function (html2pdf) {
      var clone = el.cloneNode(true);
      clone.querySelectorAll("details").forEach(function (d) { d.open = true; });
      clone.style.display = "block";
      clone.style.position = "static";
      clone.style.background = "#FFFFFF";
      clone.style.color = "#111827";
      clone.style.padding = "16px";
      return html2pdf().set({
        margin: [8, 8, 8, 8],
        filename: (filename || "pembahasan-tryout-saku-cpns") + ".pdf",
        image: { type: "jpeg", quality: 0.9 },
        html2canvas: { scale: 1.5, useCORS: true, logging: false },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
        pagebreak: { mode: ["avoid-all", "css", "legacy"] }
      }).from(clone).save();
    }).then(function () {
      onMsg && onMsg("✓ File PDF berhasil diunduh!");
    }).catch(function () {
      onMsg && onMsg("Membuka dialog cetak — pilih Simpan sebagai PDF.");
      onFallback && onFallback();
    });
  };

  function init() {
    mountEcoBtn();
    enhancePdfUI();
    var obs = new MutationObserver(window.__debounce(enhancePdfUI, 250));
    obs.observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
