/* === script#4 (v334: ResizeObserver rAF + Single Body MutationObserver + Storage Quota Guard) === */
if(window.ResizeObserver){window.ResizeObserver=class extends ResizeObserver{constructor(f){super(function(e,o){requestAnimationFrame(function(){f(e,o)})})}}}
(function(){
  "use strict";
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

  /* #84: Proteksi QuotaExceededError pada localStorage (otomatis bersihkan cache non-esensial & ulang simpan) */
  try {
    var origSet = Storage.prototype.setItem;
    if (origSet && !Storage.prototype.__skdGuarded) {
      Storage.prototype.__skdGuarded = true;
      Storage.prototype.setItem = function (k, v) {
        try {
          return origSet.call(this, k, v);
        } catch (err) {
          if (this === window.localStorage && err && (err.name === "QuotaExceededError" || err.code === 22)) {
            try {
              var toDel = [];
              for (var i = 0; i < localStorage.length; i++) {
                var key = localStorage.key(i);
                if (key && (/^skd-offcache-/.test(key) || key === "skd-ar-hist")) toDel.push(key);
              }
              toDel.forEach(function (dk) { try { localStorage.removeItem(dk); } catch (e) {} });
              var snaps = localStorage.getItem("skd-pro-snapshots");
              if (snaps && snaps.length > 40000) {
                var arr = JSON.parse(snaps);
                if (Array.isArray(arr) && arr.length > 1) {
                  origSet.call(localStorage, "skd-pro-snapshots", JSON.stringify(arr.slice(0, 1)));
                }
              }
              return origSet.call(this, k, v);
            } catch (e2) {}
          }
          throw err;
        }
      };
    }
  } catch (e) {}

  /* #19: Pembersihan otomatis cache offline & key legacy usang saat idle */
  var cleanIdle = function () {
    try {
      var offKeys = [];
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k) continue;
        if (k === "skd-ar-hist") {
          var v = localStorage.getItem(k);
          if (!v || v === "[]") localStorage.removeItem(k);
        } else if (/^skd-offcache-/.test(k)) {
          offKeys.push(k);
        }
      }
      if (offKeys.length > 12) {
        offKeys.slice(0, offKeys.length - 12).forEach(function (k) {
          try { localStorage.removeItem(k); } catch (e) {}
        });
      }
    } catch (e) {}
  };
  if (typeof requestIdleCallback === "function") requestIdleCallback(cleanIdle, { timeout: 5000 });
  else setTimeout(cleanIdle, 4500);
})();
;
