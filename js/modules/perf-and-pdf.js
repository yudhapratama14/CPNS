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
  var ECO_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2 3 14h7l-1 8 10-12h-7z"/></svg>';
  function applyEco(on) {
    document.documentElement.classList.toggle("eco-cpu", !!on);
    var btn = document.getElementById("skdEcoBtn");
    if (btn) {
      btn.setAttribute("aria-pressed", String(!!on));
      var lbl = btn.querySelector(".eco-lbl");
      if (lbl) lbl.textContent = on ? "Hemat: ON" : "Hemat CPU";
      else btn.innerHTML = ECO_SVG + '<span class="eco-lbl">' + (on ? "Hemat: ON" : "Hemat CPU") + '</span>';
    }
  }
  try {
    var saved = localStorage.getItem(ECO_KEY);
    var prefReduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var lowCpu = typeof navigator.hardwareConcurrency === "number" && navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 4;
    if (saved === "1" || (saved === null && (prefReduce || lowCpu))) applyEco(true);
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
    btn.innerHTML = ECO_SVG + '<span class="eco-lbl">' + (on ? "Hemat: ON" : "Hemat CPU") + '</span>';
    btn.addEventListener("click", function () {
      var next = !document.documentElement.classList.contains("eco-cpu");
      applyEco(next);
      try { localStorage.setItem(ECO_KEY, next ? "1" : "0"); } catch (e) {}
    });
    var me = nav.querySelector(".nav-me");
    if (me && me.parentNode === nav) nav.insertBefore(btn, me);
    else nav.appendChild(btn);
  }

  /* ---- #72: In-App Browser detector (X / Twitter / IG / TikTok / FB / LINE / WA / Threads) ---- */
  var ua = navigator.userAgent || "";
  var isInApp = /Instagram|FBAN|FBAV|TikTok|BytedanceWebview|musical_ly|Line\/|MicroMessenger|Twitter|X-App|Threads/i.test(ua);
  window.__isInAppBrowser = isInApp;

  function makeInAppBanner(msgText) {
    var d = document.createElement("div");
    d.className = "skd-inapp-warn";
    d.innerHTML =
      '<b>Dibuka dari aplikasi sosmed (X / IG / TikTok)?</b> ' +
      (msgText || 'Unduhan PDF dan penyimpanan progres sering terhapus otomatis di browser bawaan aplikasi. Buka di Chrome / Safari biar aman!') + ' ' +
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

  /* Peringatan global di Beranda / Belajar kalau user buka dari X/IG/TikTok agar progres tidak hilang */
  function mountInAppGlobalWarn() {
    if (!isInApp) return;
    try { if (sessionStorage.getItem("skd-inapp-dismiss") === "1") return; } catch (e) {}
    ["#view-home .view-inner", "#view-belajar .view-inner"].forEach(function (sel) {
      var host = document.querySelector(sel);
      if (!host || host.querySelector(".skd-inapp-global")) return;
      var b = makeInAppBanner("Browser bawaan aplikasi sering mereset progres belajar & latihan saat ditutup. Buka di Chrome/Safari agar progres tersimpan otomatis!");
      b.classList.add("skd-inapp-global");
      var x = document.createElement("button");
      x.type = "button";
      x.className = "skd-inapp-x";
      x.textContent = "×";
      x.setAttribute("aria-label", "Tutup peringatan");
      x.addEventListener("click", function () {
        try { sessionStorage.setItem("skd-inapp-dismiss", "1"); } catch (e) {}
        document.querySelectorAll(".skd-inapp-global").forEach(function (el) { el.remove(); });
      });
      b.appendChild(x);
      host.insertBefore(b, host.firstChild);
    });
  }

  /* Simpan & tampilkan kartu 'Lanjutkan Belajar Terakhir' agar user tidak merasa ngulang dari awal */
  var LAST_KEY = "skd-last-lesson";
  function hookLastLesson() {
    if (typeof window.__openLesson !== "function" || window.__openLesson._skdWrapped) return;
    var orig = window.__openLesson;
    var wrapped = function (id, i, t, o) {
      var res = orig.apply(this, arguments);
      try {
        var h = document.querySelector("#lesson h2, #lesson h3");
        var rec = {
          id: id,
          i: typeof i === "number" ? i : 0,
          t: t || "materi",
          sub: (o && o.sub) || null,
          title: (h && h.textContent) ? h.textContent.trim().slice(0, 60) : String(id || "").toUpperCase(),
          at: Date.now()
        };
        localStorage.setItem(LAST_KEY, JSON.stringify(rec));
      } catch (e) {}
      return res;
    };
    wrapped._skdWrapped = true;
    window.__openLesson = wrapped;
  }

  function mountResumeCard() {
    var peta = document.getElementById("peta");
    if (!peta || peta.hidden) return;
    var raw = null;
    try { raw = JSON.parse(localStorage.getItem(LAST_KEY) || "null"); } catch (e) {}
    if (!raw || !raw.id) return;
    var ex = document.getElementById("skdResumeCard");
    var label = raw.t === "latihan" ? "Latihan Soal" : "Materi";
    if (!ex) {
      ex = document.createElement("div");
      ex.id = "skdResumeCard";
      ex.className = "skd-resume-card";
      peta.insertBefore(ex, peta.firstChild);
    }
    var titleEsc = String(raw.title || raw.id).replace(/[&<>"]/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c];
    });
    ex.innerHTML =
      '<div class="skd-res-txt"><small>PROGRES TERSIMPAN DI PERANGKAT INI</small><b>Lanjutkan ' + label + ': ' + titleEsc + '</b></div>' +
      '<button type="button" class="skd-res-go">▶ Lanjutkan</button>';
    ex.querySelector(".skd-res-go").onclick = function () {
      if (typeof window.__openLesson === "function") {
        window.__openLesson(raw.id, raw.i || 0, raw.t || "materi", raw.sub ? { sub: raw.sub } : undefined);
      }
    };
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

  /* ---- #74: Export PDF pembahasan instan & anti-hang via native print-to-PDF ---- */
  window.__arPdfDirect = function (el, filename, onMsg, onFallback) {
    try {
      if (el) {
        el.querySelectorAll("details").forEach(function (d) { d.open = true; });
      }
    } catch (e) {}

    if (isInApp) {
      onMsg && onMsg("Dibuka dari IG/TikTok — kalau dialog PDF tidak muncul, salin link dan buka di Chrome/Safari ya.");
    } else {
      onMsg && onMsg("Membuka dialog PDF — pilih 'Simpan sebagai PDF' ya.");
    }

    var prevTitle = document.title;
    if (filename) {
      try { document.title = String(filename).replace(/\.pdf$/i, ""); } catch (e) {}
    }

    if (typeof onFallback === "function") {
      onFallback();
      var cleanup = function () {
        document.title = prevTitle;
        window.removeEventListener("afterprint", cleanup);
      };
      window.addEventListener("afterprint", cleanup);
      /* Pengaman untuk browser mobile yang tidak memicu event afterprint */
      setTimeout(function () {
        document.title = prevTitle;
        if (document.body.classList.contains("ar-printing")) {
          document.body.classList.remove("ar-printing");
        }
      }, 60000);
    } else {
      try { window.print(); } catch (e) {}
      setTimeout(function () { document.title = prevTitle; }, 1500);
    }
  };

  function init() {
    mountEcoBtn();
    enhancePdfUI();
    mountInAppGlobalWarn();
    hookLastLesson();
    mountResumeCard();
    var obs = new MutationObserver(window.__debounce(function () {
      enhancePdfUI();
      mountInAppGlobalWarn();
      hookLastLesson();
      mountResumeCard();
    }, 250));
    obs.observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
