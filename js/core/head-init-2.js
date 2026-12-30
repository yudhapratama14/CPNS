/* === script#4 (v334: ResizeObserver rAF + Single Body MutationObserver + Storage Quota Guard) === */
if(window.ResizeObserver){window.ResizeObserver=class extends ResizeObserver{constructor(f){super(function(e,o){requestAnimationFrame(function(){f(e,o)})})}}}
(function(){
  "use strict";
  /* #8: Safe Browser API Shims (iOS Safari / Android WebView / Old Chrome) */
  if (typeof window.requestIdleCallback !== "function") {
    window.requestIdleCallback = function (cb) {
      var start = Date.now();
      return setTimeout(function () {
        cb({ didTimeout: false, timeRemaining: function () { return Math.max(0, 50 - (Date.now() - start)); } });
      }, 1);
    };
    window.cancelIdleCallback = function (id) { clearTimeout(id); };
  }

  /* #5: Default { passive: true } untuk scroll/touchstart/touchmove/wheel agar 120Hz iOS & Android mulus tanpa jank */
  try {
    var passiveSupported = false;
    var testOpts = Object.defineProperty({}, "passive", { get: function () { passiveSupported = true; } });
    window.addEventListener("skd-p-test", null, testOpts);
    window.removeEventListener("skd-p-test", null, testOpts);
    if (passiveSupported && !EventTarget.prototype.__skdPassivePatched) {
      EventTarget.prototype.__skdPassivePatched = true;
      var origAEL = EventTarget.prototype.addEventListener;
      var PASSIVE_EVS = { scroll: 1, wheel: 1, touchstart: 1, touchmove: 1 };
      EventTarget.prototype.addEventListener = function (type, listener, options) {
        if (PASSIVE_EVS[type]) {
          if (options === undefined || options === false) options = { passive: true, capture: false };
          else if (options === true) options = { passive: true, capture: true };
          else if (typeof options === "object" && options !== null && options.passive === undefined) {
            options = Object.assign({ passive: true }, options);
          }
        }
        return origAEL.call(this, type, listener, options);
      };
    }
  } catch (e) {}

  /* #3: Adaptive Performance Tier (low / mid / high) berdasarkan RAM, CPU core & koneksi */
  try {
    var mem = navigator.deviceMemory || 0;
    var cores = navigator.hardwareConcurrency || 0;
    var conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    var saveData = !!(conn && conn.saveData);
    var redMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    var tier = "mid";
    if (saveData || redMotion || (mem > 0 && mem <= 2) || (cores > 0 && cores <= 2)) tier = "low";
    else if ((mem >= 6 || !mem) && (cores >= 6 || !cores)) tier = "high";
    document.documentElement.setAttribute("data-perf-tier", tier);
  } catch (e) {}

  /* #11: Konsolidasi seluruh MutationObserver(document.body, {childList:true, subtree:true}) ke 1 dispatcher pusat */
  var OrigMO = window.MutationObserver;
  if (OrigMO && !window.__skdMoShared) {
    window.__skdMoShared = true;
    var subs = [];
    var sharedMo = null;
    var pending = [];
    var timer = null;
    var flush = function () {
      timer = null;
      if (document.hidden || !pending.length) return;
      var batch = pending;
      pending = [];
      var snap = subs.slice();
      for (var i = 0; i < snap.length; i++) {
        try { snap[i].cb(batch, snap[i].proxy); } catch (e) {}
      }
    };
    var sched = function (muts) {
      if (pending.length < 60) {
        for (var i = 0; i < muts.length && pending.length < 60; i++) pending.push(muts[i]);
      }
      if (!timer && !document.hidden) timer = setTimeout(flush, 160);
    };
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden && pending.length && !timer) timer = setTimeout(flush, 120);
    });
    function ensureShared() {
      if (sharedMo || !document.body) return;
      sharedMo = new OrigMO(sched);
      sharedMo.observe(document.body, { childList: true, subtree: true });
    }
    window.MutationObserver = function (cb) {
      var nativeMo = null;
      var sub = null;
      var proxy = {
        observe: function (target, opts) {
          var o = opts || {};
          var isBodyChildOnly = (target === document.body) && o.childList && !o.attributes && !o.characterData;
          if (isBodyChildOnly) {
            ensureShared();
            if (!sub) {
              sub = { cb: cb, proxy: proxy };
              subs.push(sub);
            }
            return;
          }
          if (!nativeMo) nativeMo = new OrigMO(cb);
          nativeMo.observe(target, opts);
        },
        disconnect: function () {
          if (sub) {
            var idx = subs.indexOf(sub);
            if (idx >= 0) subs.splice(idx, 1);
            sub = null;
          }
          if (nativeMo) nativeMo.disconnect();
        },
        takeRecords: function () {
          return nativeMo ? nativeMo.takeRecords() : [];
        }
      };
      return proxy;
    };
    window.MutationObserver.prototype = OrigMO.prototype;
  }

  /* #66: In-memory read-through cache for localStorage + #84 QuotaExceededError Guard */
  try {
    var origGet = Storage.prototype.getItem;
    var origSet = Storage.prototype.setItem;
    var origRem = Storage.prototype.removeItem;
    var origClr = Storage.prototype.clear;
    if (origSet && !Storage.prototype.__skdGuarded) {
      Storage.prototype.__skdGuarded = true;
      var lsCache = Object.create(null);
      Storage.prototype.getItem = function (k) {
        if (this === window.localStorage) {
          var key = String(k);
          if (key in lsCache) return lsCache[key];
          var val = origGet.call(this, key);
          lsCache[key] = val;
          return val;
        }
        return origGet.call(this, k);
      };
      Storage.prototype.removeItem = function (k) {
        if (this === window.localStorage) delete lsCache[String(k)];
        return origRem.call(this, k);
      };
      Storage.prototype.clear = function () {
        if (this === window.localStorage) lsCache = Object.create(null);
        return origClr.call(this);
      };
      window.addEventListener("storage", function (ev) {
        if (!ev || !ev.key) lsCache = Object.create(null);
        else delete lsCache[ev.key];
      });
      Storage.prototype.setItem = function (k, v) {
        var key = String(k), val = String(v);
        try {
          origSet.call(this, key, val);
          if (this === window.localStorage) lsCache[key] = val;
          return;
        } catch (err) {
          if (this === window.localStorage && err && (err.name === "QuotaExceededError" || err.code === 22)) {
            try {
              var toDel = [];
              for (var i = 0; i < localStorage.length; i++) {
                var dk = localStorage.key(i);
                if (dk && (/^skd-offcache-/.test(dk) || dk === "skd-ar-hist")) toDel.push(dk);
              }
              toDel.forEach(function (dk) { try { origRem.call(localStorage, dk); delete lsCache[dk]; } catch (e) {} });
              var snaps = origGet.call(localStorage, "skd-pro-snapshots");
              if (snaps && snaps.length > 40000) {
                var arr = JSON.parse(snaps);
                if (Array.isArray(arr) && arr.length > 1) {
                  var trimmed = JSON.stringify(arr.slice(0, 1));
                  origSet.call(localStorage, "skd-pro-snapshots", trimmed);
                  lsCache["skd-pro-snapshots"] = trimmed;
                }
              }
              origSet.call(this, key, val);
              lsCache[key] = val;
              return;
            } catch (e2) {}
          }
          throw err;
        }
      };
    }
  } catch (e) {}

  /* #75: Auto-Heal corrupted JSON keys in localStorage on boot so app never blanks */
  try {
    var jsonKeys = [
      ["skd-progress", "{}"],
      ["arena-hist", "[]"],
      ["arena-hist-del", "[]"],
      ["arena-best", "{}"],
      ["skd-skorlog", "[]"],
      ["skd-drill-hist", "[]"],
      ["skd-drill-types", "{}"],
      ["wrong-book", "[]"],
      ["skd-actlog", "{}"],
      ["skd-highlights", "{}"]
    ];
    for (var ji = 0; ji < jsonKeys.length; ji++) {
      var jk = jsonKeys[ji][0], raw = localStorage.getItem(jk);
      if (raw != null && raw !== "") {
        try { JSON.parse(raw); } catch (badJson) {
          localStorage.setItem(jk, jsonKeys[ji][1]);
        }
      }
    }
  } catch (e) {}

  /* #19 & v495: Pembersihan otomatis cache offline, snapshot bengkak & key legacy agar localStorage tidak pernah penuh (anti-crash iOS) */
  function skdCleanStorage() {
    var freed = 0;
    try {
      var offKeys = [];
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k) continue;
        if (k === "skd-ar-hist") {
          var v = localStorage.getItem(k);
          if (!v || v === "[]" || localStorage.getItem("arena-hist")) {
            freed += (v || "").length * 2;
            localStorage.removeItem(k);
          }
        } else if (/^skd-offcache-/.test(k)) {
          offKeys.push(k);
        }
      }
      /* Sisakan maksimal 3 cache offline terbaru saja */
      if (offKeys.length > 3) {
        offKeys.slice(0, offKeys.length - 3).forEach(function (k) {
          try {
            freed += (localStorage.getItem(k) || "").length * 2;
            localStorage.removeItem(k);
          } catch (e) {}
        });
      }
      /* Pangkas skd-pro-snapshots jika > 80 KB (sering membengkak jadi 4-6 MB karena duplikat arena-hist 3x!) */
      var snapsRaw = localStorage.getItem("skd-pro-snapshots");
      if (snapsRaw && snapsRaw.length > 80000) {
        try {
          var arr = JSON.parse(snapsRaw);
          if (Array.isArray(arr)) {
            var compact = arr.slice(0, 2).map(function (s) {
              var hStr = s && s.hist ? String(s.hist) : "[]";
              if (hStr.length > 25000) {
                try {
                  var ha = JSON.parse(hStr);
                  if (Array.isArray(ha)) {
                    hStr = JSON.stringify(ha.slice(0, 15).map(function (r) {
                      return r && typeof r === "object" ? { t: r.t, p: r.p, twk: r.twk, tiu: r.tiu, tkp: r.tkp, tot: r.tot, l: r.l, m: r.m } : r;
                    }));
                  }
                } catch (_) { hStr = "[]"; }
              }
              return { t: s.t, reason: s.reason, sig: s.sig, pr: s.pr, hist: hStr, drill: s.drill };
            });
            var nextRaw = JSON.stringify(compact);
            freed += Math.max(0, (snapsRaw.length - nextRaw.length) * 2);
            localStorage.setItem("skd-pro-snapshots", nextRaw);
          }
        } catch (_) {
          freed += snapsRaw.length * 2;
          localStorage.removeItem("skd-pro-snapshots");
        }
      }
      /* Jika masih > 1400 KB, hapus seluruh skd-offcache-* */
      var totB = 0;
      for (var j = 0; j < localStorage.length; j++) {
        var jk2 = localStorage.key(j);
        if (jk2) totB += (jk2.length + (localStorage.getItem(jk2) || "").length) * 2;
      }
      if (totB > 1400 * 1024) {
        offKeys.forEach(function (k) {
          try {
            var ov = localStorage.getItem(k);
            if (ov) { freed += ov.length * 2; localStorage.removeItem(k); }
          } catch (e) {}
        });
      }
    } catch (e) {}
    return Math.round(freed / 1024);
  }
  window.__skdCleanStorage = skdCleanStorage;
  if (typeof requestIdleCallback === "function") requestIdleCallback(skdCleanStorage, { timeout: 2500 });
  else setTimeout(skdCleanStorage, 1800);
})();
;
