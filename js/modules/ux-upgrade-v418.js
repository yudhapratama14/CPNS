/* ==========================================================================
   ux-upgrade-v418.js — 3 Fitur Prioritas Tambahan (v418)
   #10 Banner Status Offline PWA + Indikator "Siap Offline"
   #11 Kartu "Lanjutkan Belajar" Pinned di Beranda (#skdResumeCard)
   #12 Ringkasan Kesiapan 25 Bab di Progres Saya (#skdReady25)
   ========================================================================== */
(function () {
  "use strict";
  if (window.__skdUxUpgrade418) return;
  window.__skdUxUpgrade418 = true;

  function lsGet(k, d) { try { var v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function lsJson(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }

  var BABS = [
    { id: "nas", t: "Nasionalisme", g: "TWK", dur: "7:53" },
    { id: "int", t: "Integritas", g: "TWK", dur: "7:33" },
    { id: "bela", t: "Bela Negara", g: "TWK", dur: "7:42" },
    { id: "pancasila", t: "Pancasila", g: "TWK", dur: "6:56" },
    { id: "uud", t: "UUD 1945", g: "TWK", dur: "7:14" },
    { id: "nkri", t: "NKRI", g: "TWK", dur: "7:45" },
    { id: "bti", t: "Bhinneka Tunggal Ika", g: "TWK", dur: "6:46" },
    { id: "bhs", t: "Bahasa Negara", g: "TWK", dur: "7:42" },
    { id: "silo", t: "Silogisme", g: "TIU", parent: "verbal", dur: "2:18" },
    { id: "induktif", t: "Penalaran Induktif", g: "TIU", parent: "verbal", dur: "1:53" },
    { id: "analitis", t: "Penalaran Analitis", g: "TIU", parent: "verbal", dur: "2:02" },
    { id: "hitung", t: "Berhitung Cepat", g: "TIU", parent: "numerik", dur: "1:54" },
    { id: "deret", t: "Deret Angka", g: "TIU", parent: "numerik", dur: "1:51" },
    { id: "banding", t: "Perbandingan P vs Q", g: "TIU", parent: "numerik", dur: "1:51" },
    { id: "cerita", t: "Soal Cerita", g: "TIU", parent: "numerik", dur: "1:48" },
    { id: "ctabel", t: "Soal Cerita Tabel", g: "TIU", parent: "numerik", dur: "1:34" },
    { id: "figanalogi", t: "Figural Analogi", g: "TIU", parent: "figural", dur: "1:39" },
    { id: "figmatriks", t: "Penalaran Matriks", g: "TIU", parent: "figural", dur: "1:36" },
    { id: "figserial", t: "Figural Serial", g: "TIU", parent: "figural", dur: "1:25" },
    { id: "pel", t: "Pelayanan Publik", g: "TKP", dur: "7:07" },
    { id: "jej", t: "Jejaring Kerja", g: "TKP", dur: "6:17" },
    { id: "sos", t: "Sosial Budaya", g: "TKP", dur: "6:16" },
    { id: "tik", t: "Adaptasi TIK", g: "TKP", dur: "6:26" },
    { id: "prof", t: "Profesionalisme", g: "TKP", dur: "6:21" },
    { id: "anti", t: "Anti Radikalisme", g: "TKP", dur: "6:30" }
  ];

  function fmtTime(sec) {
    if (!isFinite(sec) || sec <= 0) return "0:00";
    var m = Math.floor(sec / 60), s = Math.floor(sec % 60);
    return m + ":" + (s < 10 ? "0" : "") + s;
  }

  function findBab(id) {
    for (var i = 0; i < BABS.length; i++) if (BABS[i].id === id) return BABS[i];
    return null;
  }

  function jumpToBab(item) {
    if (!item) return;
    var belBtn = document.querySelector('#nav .nav-btn[data-view="belajar"]');
    if (belBtn && !belBtn.classList.contains("is-active")) belBtn.click();
    setTimeout(function () {
      var targetId = item.parent || item.id;
      if (typeof window.__openLesson === "function") {
        window.__openLesson(targetId, 0, "materi");
      } else {
        var tile = document.querySelector('.tile[data-id="' + targetId + '"]');
        if (tile) tile.click();
      }
      if (item.parent) {
        setTimeout(function () {
          var sb = document.querySelector('#lesson .sbx-b[data-sb="' + item.id + '"]');
          if (sb) sb.click();
          window.scrollTo({ top: 0, behavior: "auto" });
        }, 140);
      } else {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    }, 60);
  }

  /* ---- Track last visited bab & read babs ---- */
  function trackCurrentBab() {
    var ls = document.getElementById("lesson");
    if (!ls || ls.hidden) return;
    var activeSub = ls.querySelector(".sbx-b.is-active[data-sb]");
    var id = activeSub ? (activeSub.getAttribute("data-sb") || "") : (window.__les && window.__les.id ? String(window.__les.id) : "");
    var bab = findBab(id);
    if (!bab) return;
    lsSet("skd-last-bab", JSON.stringify({ id: bab.id, t: bab.t, g: bab.g, ts: Date.now() }));
    var readMap = lsJson("skd-read-babs", {});
    if (!readMap || typeof readMap !== "object") readMap = {};
    if (!readMap[bab.id]) {
      readMap[bab.id] = 1;
      lsSet("skd-read-babs", JSON.stringify(readMap));
    }
  }

  /* ---- #10: Banner Status Offline PWA + Indikator "Siap Offline" ---- */
  function mountOfflineBanner() {
    var bn = document.getElementById("skdOffBanner");
    if (!bn) {
      bn = document.createElement("div");
      bn.id = "skdOffBanner";
      bn.className = "skd-off-bn";
      bn.setAttribute("role", "status");
      bn.setAttribute("aria-live", "polite");
      bn.hidden = true;
      bn.innerHTML =
        '<span class="skd-off-dot" aria-hidden="true"></span>' +
        '<span class="skd-off-txt"><b>Mode Offline aktif</b> · Materi teks, glosarium &amp; latihan soal tetap jalan tanpa internet.</span>' +
        '<button type="button" class="skd-off-x" aria-label="Tutup info offline">&times;</button>';
      document.body.insertAdjacentElement("afterbegin", bn);
      bn.querySelector(".skd-off-x").onclick = function () { bn.hidden = true; bn.dataset.dismissed = "1"; };
    }
    function syncOnline() {
      var off = navigator.onLine === false;
      if (off) {
        if (bn.dataset.dismissed !== "1") bn.hidden = false;
      } else {
        var wasShown = !bn.hidden;
        bn.hidden = true;
        bn.dataset.dismissed = "0";
        if (wasShown && typeof window.__skdToast === "function") {
          window.__skdToast("Koneksi kembali online", 2600);
        }
      }
    }
    window.addEventListener("offline", syncOnline);
    window.addEventListener("online", syncOnline);
    syncOnline();

    // Subtle "Siap Offline" pill in sidebar when SW active
    var moti = document.getElementById("navMotiBox");
    if (moti && !document.getElementById("skdOffReady")) {
      var swReady = !!(navigator.serviceWorker && navigator.serviceWorker.controller);
      var pill = document.createElement("div");
      pill.id = "skdOffReady";
      pill.className = "skd-off-pill" + (swReady ? " is-ready" : "");
      pill.innerHTML = '<i aria-hidden="true"></i><span>' + (swReady ? "Siap Offline (PWA)" : "Mode Online") + "</span>";
      moti.insertAdjacentElement("afterend", pill);
      if (!swReady && navigator.serviceWorker && navigator.serviceWorker.ready) {
        navigator.serviceWorker.ready.then(function () {
          pill.classList.add("is-ready");
          var sp = pill.querySelector("span");
          if (sp) sp.textContent = "Siap Offline (PWA)";
        }).catch(function () {});
      }
    }
  }

  /* ---- #11: Kartu "Lanjutkan Belajar" Pinned di Beranda (#skdResumeCard) ---- */
  function mountResumeCard() {
    var peta = document.getElementById("peta");
    var tiles = document.getElementById("tiles");
    if (!peta || peta.hidden || !tiles) return;

    var last = lsJson("skd-last-bab", null);
    var bab = (last && last.id) ? findBab(last.id) : null;
    var isStarter = !bab;
    if (!bab) bab = BABS[0]; // default: Nasionalisme (Audio 7:53 gratis)

    var audPos = lsJson("skd-aud-pos", {}) || {};
    var audDone = lsJson("skd-aud-done", {}) || {};
    var pos = typeof audPos[bab.id] === "number" ? audPos[bab.id] : 0;
    var done = !!audDone[bab.id];

    var audLabel = done
      ? "Audio selesai ✓"
      : (pos > 3 ? "Audio " + fmtTime(pos) + " / " + bab.dur : "Audio " + bab.dur);

    var stateKey = bab.id + ":" + Math.floor(pos / 5) + ":" + (done ? 1 : 0) + ":" + (isStarter ? 1 : 0);
    var old = document.getElementById("skdContinueCard");
    if (old && old.dataset.key === stateKey) return;
    if (old) old.remove();

    var card = document.createElement("div");
    card.id = "skdContinueCard";
    card.className = "skd-res-card";
    card.dataset.key = stateKey;
    card.innerHTML =
      '<div class="skd-res-left">' +
        '<div class="skd-res-top">' +
          '<span class="skd-res-lbl">' + (isStarter ? "Mulai dari sini" : "Lanjutkan belajar") + "</span>" +
          '<span class="skd-res-g">' + bab.g + "</span>" +
        "</div>" +
        '<b class="skd-res-ttl">' + bab.t + "</b>" +
        '<span class="skd-res-meta">' + audLabel + "</span>" +
      "</div>" +
      '<button type="button" class="skd-res-go">' + (isStarter ? "Mulai" : "Lanjut") + " &rarr;</button>";

    card.querySelector(".skd-res-go").onclick = function () { jumpToBab(bab); };
    tiles.insertAdjacentElement("beforebegin", card);
  }

  /* ---- #12: Ringkasan Kesiapan 25 Bab di Progres Saya (#skdReady25) ---- */
  var readyFilter = "ALL";
  function getLatihanStatus(id) {
    // Check app-core localStorage keys (cpns_done / skd-done / per-bab quiz scores)
    try {
      var st = lsJson("skd_v1_state", null) || lsJson("cpns_prog", null);
      if (st && st.done && st.done[id]) return "Selesai";
      var qzRaw = localStorage.getItem("qz_" + id) || localStorage.getItem("cpns_qz_" + id);
      if (qzRaw) {
        var o = JSON.parse(qzRaw);
        if (o && typeof o === "object") {
          var vals = Object.values(o);
          if (vals.length) {
            var ok = vals.filter(Boolean).length;
            return Math.round((ok / vals.length) * 100) + "%";
          }
        }
      }
    } catch (e) {}
    return "";
  }

  function mountReady25() {
    var vp = document.getElementById("view-progres");
    if (!vp || !vp.classList.contains("is-active")) return;
    var inner = vp.querySelector(".view-inner") || vp;

    var readMap = lsJson("skd-read-babs", {}) || {};
    var audPos = lsJson("skd-aud-pos", {}) || {};
    var audDone = lsJson("skd-aud-done", {}) || {};

    var activeCount = 0;
    var rows = BABS.map(function (b) {
      var isRead = !!readMap[b.id];
      var isAudDone = !!audDone[b.id];
      var aPos = typeof audPos[b.id] === "number" ? audPos[b.id] : 0;
      var lat = getLatihanStatus(b.id);
      if (isRead || isAudDone || aPos > 3 || lat) activeCount++;
      return { b: b, isRead: isRead, isAudDone: isAudDone, aPos: aPos, lat: lat };
    });

    var key = readyFilter + ":" + activeCount + ":" + Object.keys(readMap).length + ":" + Object.keys(audDone).length;
    var host = document.getElementById("skdReady25");
    if (host && host.dataset.key === key) return;
    if (!host) {
      host = document.createElement("section");
      host.id = "skdReady25";
      host.className = "skd-r25-card";
      inner.appendChild(host);
    }
    host.dataset.key = key;

    var pct = Math.round((activeCount / BABS.length) * 100);
    var filtered = readyFilter === "ALL" ? rows : rows.filter(function (r) { return r.b.g === readyFilter; });

    host.innerHTML =
      '<div class="skd-r25-hd">' +
        '<div><b>Kesiapan 25 Bab SKD</b><small>' + activeCount + " dari 25 bab sudah mulai dipelajari (" + pct + "%)</small></div>" +
        '<div class="skd-r25-tabs" role="tablist">' +
          ["ALL", "TWK", "TIU", "TKP"].map(function (f) {
            var lbl = f === "ALL" ? "Semua" : f;
            return '<button type="button" class="skd-r25-tab' + (readyFilter === f ? " is-on" : "") + '" data-rf="' + f + '">' + lbl + "</button>";
          }).join("") +
        "</div>" +
      "</div>" +
      '<div class="skd-r25-bar"><i style="width:' + pct + '%"></i></div>' +
      '<div class="skd-r25-list">' +
        filtered.map(function (r) {
          var matCls = r.isRead ? "is-ok" : "";
          var matTxt = r.isRead ? "Dibaca" : "Belum";
          var audCls = r.isAudDone ? "is-ok" : (r.aPos > 3 ? "is-mid" : "");
          var audTxt = r.isAudDone ? "Audio ✓" : (r.aPos > 3 ? fmtTime(r.aPos) : r.b.dur);
          return '<button type="button" class="skd-r25-row" data-bid="' + r.b.id + '">' +
            '<span class="skd-r25-g">' + r.b.g + "</span>" +
            '<span class="skd-r25-t">' + r.b.t + "</span>" +
            '<span class="skd-r25-st ' + matCls + '">' + matTxt + "</span>" +
            '<span class="skd-r25-st ' + audCls + '">' + audTxt + "</span>" +
          "</button>";
        }).join("") +
      "</div>";

    host.onclick = function (ev) {
      var tab = ev.target && ev.target.closest && ev.target.closest("[data-rf]");
      if (tab) {
        readyFilter = tab.getAttribute("data-rf") || "ALL";
        host.dataset.key = "";
        mountReady25();
        return;
      }
      var row = ev.target && ev.target.closest && ev.target.closest("[data-bid]");
      if (row) {
        var b = findBab(row.getAttribute("data-bid"));
        if (b) jumpToBab(b);
      }
    };
  }

  var tmr = 0;
  function runAll() {
    tmr = 0;
    trackCurrentBab();
    mountOfflineBanner();
    mountResumeCard();
    mountReady25();
  }
  function sched() {
    if (tmr) return;
    tmr = setTimeout(runAll, 140);
  }

  function init() {
    runAll();
    var obs = new MutationObserver(sched);
    obs.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "hidden"] });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
