/* ==========================================================================
   Saku CPNS v452 - Screen Time Baca Materi (Harian, Per-Bab, & 7 Hari)
   Ultra-ringan: hanya menghitung saat tab aktif (!document.hidden) dan user
   sedang membuka materi bab (#lesson:not([hidden]) .lc.materi).
   ========================================================================== */
(function () {
  "use strict";
  if (window.__skdScreenTime452) return;
  window.__skdScreenTime452 = true;

  var LS_KEY = "skd-st-v1";
  var paused = false;
  var dirty = false;
  var tickCount = 0;

  var BAB_NAMES = {
    nas: "Nasionalisme", int: "Integritas", bela: "Bela Negara",
    pancasila: "Pancasila", uud: "UUD 1945", nkri: "NKRI",
    bti: "Bhinneka Tunggal Ika", bhs: "Bahasa Indonesia",
    silo: "Silogisme", induktif: "Penalaran Induktif", analitis: "Penalaran Analitis",
    hitung: "Berhitung Cepat", deret: "Deret Angka", banding: "Perbandingan P vs Q",
    cerita: "Soal Cerita", ctabel: "Tabel & Grafik",
    figanalogi: "Figural Analogi", figserial: "Figural Serial", figmatriks: "Figural Matriks",
    pel: "Pelayanan Publik", jej: "Jejaring Kerja", sos: "Sosial Budaya",
    tik: "TIK & Digital", prof: "Profesionalisme", anti: "Anti Radikalisme"
  };

  function todayKey(offsetDays) {
    var d = new Date();
    if (offsetDays) d.setDate(d.getDate() + offsetDays);
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  function loadData() {
    try {
      var raw = localStorage.getItem(LS_KEY);
      if (raw) {
        var o = JSON.parse(raw);
        if (o && typeof o === "object") {
          o.days = (o.days && typeof o.days === "object") ? o.days : {};
          o.babs = (o.babs && typeof o.babs === "object") ? o.babs : {};
          return o;
        }
      }
    } catch (e) {}
    return { days: {}, babs: {} };
  }

  var data = loadData();

  function saveData() {
    if (!dirty) return;
    dirty = false;
    try {
      var keep = {};
      for (var i = 0; i < 14; i++) {
        var k = todayKey(-i);
        if (data.days[k]) keep[k] = data.days[k];
      }
      data.days = keep;
      localStorage.setItem(LS_KEY, JSON.stringify(data));
    } catch (e) {}
  }

  function fmtDur(sec) {
    sec = Math.max(0, Math.floor(sec || 0));
    if (sec < 60) return sec + " dtk";
    var m = Math.floor(sec / 60);
    if (m < 60) return m + " mnt";
    var h = Math.floor(m / 60);
    var rm = m % 60;
    return rm ? (h + " jam " + rm + " mnt") : (h + " jam");
  }

  function activeBabId() {
    var ls = document.getElementById("lesson");
    if (!ls || ls.hidden) return "";
    if (!ls.querySelector(".lc.materi")) return "";
    var sub = ls.querySelector(".sbx-b.is-active[data-sb]");
    if (sub) return sub.getAttribute("data-sb") || "";
    if (window.__les && window.__les.id) return String(window.__les.id);
    return "";
  }

  function syncLessonPill(bab) {
    var ls = document.getElementById("lesson");
    if (!ls || ls.hidden) return;
    var mat = ls.querySelector(".lc.materi");
    if (!mat) return;
    var pill = mat.querySelector("#skdStPill");
    if (!pill) {
      pill = document.createElement("div");
      pill.id = "skdStPill";
      pill.className = "skd-st-pill";
      pill.setAttribute("role", "status");
      pill.innerHTML =
        '<span class="skd-st-dot" aria-hidden="true"></span>' +
        '<span class="skd-st-tx"></span>' +
        '<button type="button" class="skd-st-btn" title="Jeda atau lanjutkan timer baca"></button>';
      pill.querySelector(".skd-st-btn").onclick = function () {
        paused = !paused;
        syncLessonPill(activeBabId());
      };
      var aud = mat.querySelector("#skdAudBar");
      if (aud && aud.parentNode === mat) aud.insertAdjacentElement("beforebegin", pill);
      else mat.insertBefore(pill, mat.firstChild);
    }
    pill.classList.toggle("is-paused", paused);
    var todaySec = data.days[todayKey(0)] || 0;
    var babSec = (bab && data.babs[bab]) || 0;
    var tx = pill.querySelector(".skd-st-tx");
    var btn = pill.querySelector(".skd-st-btn");
    if (tx) {
      tx.innerHTML = "Baca hari ini: <b>" + fmtDur(todaySec) + "</b>" +
        (bab ? (" · Bab ini: <b>" + fmtDur(babSec) + "</b>") : "");
    }
    if (btn) btn.textContent = paused ? "Lanjut" : "Jeda";
  }

  function mountProgresCard() {
    var vp = document.getElementById("view-progres");
    if (!vp || !vp.classList.contains("is-active")) return;
    var host = document.getElementById("skdPgPlus") || vp.querySelector(".view-inner");
    if (!host) return;
    var card = document.getElementById("skdStCard");
    if (!card) {
      card = document.createElement("div");
      card.id = "skdStCard";
      card.className = "pgx-card pgx-wide skd-st-card";
      var ready = document.getElementById("skdReady25");
      if (ready && ready.parentNode === host) ready.insertAdjacentElement("beforebegin", card);
      else host.appendChild(card);
    }

    var todaySec = data.days[todayKey(0)] || 0;
    var days7 = [];
    var sum7 = 0;
    var maxD = 60;
    var HARI = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
    for (var i = 6; i >= 0; i--) {
      var k = todayKey(-i);
      var sec = data.days[k] || 0;
      sum7 += sec;
      if (sec > maxD) maxD = sec;
      var dObj = new Date();
      dObj.setDate(dObj.getDate() - i);
      days7.push({ lbl: i === 0 ? "Hari ini" : HARI[dObj.getDay()], sec: sec, isToday: i === 0 });
    }

    var topBab = "-";
    var topSec = 0;
    Object.keys(data.babs).forEach(function (bk) {
      if (data.babs[bk] > topSec) {
        topSec = data.babs[bk];
        topBab = BAB_NAMES[bk] || bk.toUpperCase();
      }
    });

    card.innerHTML =
      '<div class="skd-st-chd"><h3>Screen Time Baca Materi</h3><span class="skd-st-sub">Otomatis tercatat saat membaca materi</span></div>' +
      '<div class="skd-st-kpis">' +
        '<div class="skd-st-kpi"><small>Hari Ini</small><b>' + fmtDur(todaySec) + '</b></div>' +
        '<div class="skd-st-kpi"><small>7 Hari Terakhir</small><b>' + fmtDur(sum7) + '</b></div>' +
        '<div class="skd-st-kpi"><small>Bab Terlama</small><b>' + topBab + (topSec ? ' <small>(' + fmtDur(topSec) + ')</small>' : '') + '</b></div>' +
      '</div>' +
      '<div class="skd-st-bars" aria-label="Grafik durasi baca 7 hari terakhir">' +
        days7.map(function (d) {
          var pct = d.sec ? Math.max(8, Math.round((d.sec / maxD) * 100)) : 3;
          return '<div class="skd-st-col' + (d.isToday ? ' is-now' : '') + '" title="' + d.lbl + ': ' + fmtDur(d.sec) + '">' +
            '<span class="skd-st-val">' + (d.sec >= 60 ? Math.floor(d.sec / 60) + 'm' : (d.sec > 0 ? d.sec + 'd' : '0')) + '</span>' +
            '<div class="skd-st-bar"><i style="height:' + pct + '%"></i></div>' +
            '<span class="skd-st-day">' + d.lbl + '</span>' +
          '</div>';
        }).join("") +
      '</div>';
  }

  function tick() {
    if (document.hidden) return;
    var bab = activeBabId();
    if (bab) {
      if (!paused) {
        var tk = todayKey(0);
        data.days[tk] = (data.days[tk] || 0) + 1;
        data.babs[bab] = (data.babs[bab] || 0) + 1;
        dirty = true;
      }
      syncLessonPill(bab);
      tickCount++;
      if (tickCount % 10 === 0) saveData();
    }
  }

  function init() {
    setInterval(tick, 1000);
    window.addEventListener("pagehide", saveData);
    document.addEventListener("visibilitychange", function () { if (document.hidden) saveData(); });
    var ls = document.getElementById("lesson");
    if (ls && typeof MutationObserver !== "undefined") {
      new MutationObserver(function () {
        var bab = activeBabId();
        if (bab) syncLessonPill(bab);
      }).observe(ls, { childList: true, attributes: true, attributeFilter: ["hidden"] });
    }
    var vp = document.getElementById("view-progres");
    if (vp && typeof MutationObserver !== "undefined") {
      new MutationObserver(function () {
        if (vp.classList.contains("is-active")) {
          saveData();
          setTimeout(mountProgresCard, 80);
        }
      }).observe(vp, { attributes: true, attributeFilter: ["class"] });
    }
    setTimeout(mountProgresCard, 300);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
