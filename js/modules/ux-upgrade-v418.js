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
          var mn = document.getElementById("main");
          if (mn) mn.scrollTop = 0;
          window.scrollTo(0, 0);
        }, 140);
      } else {
        var mn2 = document.getElementById("main");
        if (mn2) mn2.scrollTop = 0;
        window.scrollTo(0, 0);
      }
    }, 60);
  }

  /* ---- Track last visited bab, read babs & active reading session (anti-reset saat tab browser di-discard) ---- */
  function getCurScrollY() {
    var m = document.getElementById("main");
    return (m && m.scrollTop > 0) ? m.scrollTop : (window.scrollY || window.pageYOffset || 0);
  }
  function saveActiveSession(bab) {
    if (!bab) return;
    var payload = JSON.stringify({ id: bab.id, parent: bab.parent || "", t: bab.t, y: Math.round(getCurScrollY()), ts: Date.now() });
    try { sessionStorage.setItem("skd-active-session", payload); } catch (e) {}
    lsSet("skd-active-session", payload);
  }
  function clearActiveSession() {
    try { sessionStorage.removeItem("skd-active-session"); } catch (e) {}
    try { localStorage.removeItem("skd-active-session"); } catch (e) {}
  }
  function trackCurrentBab() {
    var ls = document.getElementById("lesson");
    if (!ls || ls.hidden) {
      if (window.__skdWasInLesson) {
        window.__skdWasInLesson = false;
        clearActiveSession();
      }
      return;
    }
    var activeSub = ls.querySelector(".sbx-b.is-active[data-sb]");
    var id = activeSub ? (activeSub.getAttribute("data-sb") || "") : (window.__les && window.__les.id ? String(window.__les.id) : "");
    var bab = findBab(id);
    if (!bab) return;
    window.__skdWasInLesson = true;
    lsSet("skd-last-bab", JSON.stringify({ id: bab.id, t: bab.t, g: bab.g, ts: Date.now() }));
    saveActiveSession(bab);
    var readMap = lsJson("skd-read-babs", {});
    if (!readMap || typeof readMap !== "object") readMap = {};
    if (!readMap[bab.id]) {
      readMap[bab.id] = 1;
      lsSet("skd-read-babs", JSON.stringify(readMap));
    }
  }
  function flushLessonScroll() {
    var ls = document.getElementById("lesson");
    if (!ls || ls.hidden) return;
    var activeSub = ls.querySelector(".sbx-b.is-active[data-sb]");
    var id = activeSub ? (activeSub.getAttribute("data-sb") || "") : (window.__les && window.__les.id ? String(window.__les.id) : "");
    var bab = findBab(id);
    if (bab) saveActiveSession(bab);
  }
  document.addEventListener("visibilitychange", function () { if (document.hidden) flushLessonScroll(); });
  window.addEventListener("pagehide", flushLessonScroll);

  function tryAutoResumeSession() {
    if (location.hash || /[?&](battle|soal|bab|tur)=/i.test(location.search)) return;
    var raw = "";
    try { raw = sessionStorage.getItem("skd-active-session") || ""; } catch (e) {}
    if (!raw) raw = lsGet("skd-active-session", "");
    if (!raw) return;
    var sess = null;
    try { sess = JSON.parse(raw); } catch (e) { return; }
    if (!sess || !sess.id || !sess.ts || (Date.now() - sess.ts) > 6 * 3600000) return;
    var bab = findBab(sess.id);
    if (!bab) return;
    setTimeout(function () {
      var ls = document.getElementById("lesson");
      if (ls && !ls.hidden) return;
      jumpToBab(bab);
      if (sess.y && sess.y > 40) {
        setTimeout(function () {
          var m = document.getElementById("main");
          if (m && getComputedStyle(m).overflowY === "auto") m.scrollTop = sess.y;
          else window.scrollTo(0, sess.y);
        }, 380);
      }
      if (typeof window.__skdToast === "function") {
        window.__skdToast("Melanjutkan materi terakhir: " + bab.t, 2800);
      }
    }, 500);
  }

  /* ---- Musik Fokus: Warm Rhodes Electric Piano Arpeggio + Hujan Lembut (0 KB Web Audio API) ---- */
  var bgmCtx = null, bgmOn = false, bgmTmr = 0, bgmStep = 0, rainSrc = null, rainGain = null;
  /* Progresi Lo-Fi Jazz adem: Fmaj9 -> Em7 -> Dm9 -> Cmaj9 (oktaf hangat) */
  var BGM_CHORDS = [
    [174.61, 220.00, 261.63, 329.63, 392.00],
    [164.81, 196.00, 246.94, 293.66, 392.00],
    [146.83, 174.61, 220.00, 261.63, 329.63],
    [130.81, 196.00, 246.94, 293.66, 329.63]
  ];
  function startRain() {
    if (!bgmCtx || rainSrc) return;
    try {
      var sr = bgmCtx.sampleRate, len = sr * 3;
      var buf = bgmCtx.createBuffer(1, len, sr);
      var out = buf.getChannelData(0);
      var b0 = 0, b1 = 0, b2 = 0;
      for (var i = 0; i < len; i++) {
        var w = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + w * 0.029;
        b1 = 0.985 * b1 + w * 0.032;
        b2 = 0.950 * b2 + w * 0.048;
        out[i] = (b0 + b1 + b2 + w * 0.015) * 0.55;
      }
      var src = bgmCtx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      var lp = bgmCtx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 720;
      var g = bgmCtx.createGain();
      g.gain.setValueAtTime(0.0001, bgmCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.032, bgmCtx.currentTime + 1.4);
      src.connect(lp);
      lp.connect(g);
      g.connect(bgmCtx.destination);
      src.start();
      rainSrc = src;
      rainGain = g;
    } catch (e) {}
  }
  function stopRain() {
    try {
      if (rainGain && bgmCtx) {
        rainGain.gain.exponentialRampToValueAtTime(0.0001, bgmCtx.currentTime + 0.3);
      }
      var s = rainSrc;
      rainSrc = null;
      rainGain = null;
      if (s) setTimeout(function () { try { s.stop(); } catch (_) {} }, 350);
    } catch (e) {}
  }
  function playRhodesNote(freq, startAt, dur, vol) {
    try {
      var o1 = bgmCtx.createOscillator();
      var o2 = bgmCtx.createOscillator();
      var g = bgmCtx.createGain();
      var lp = bgmCtx.createBiquadFilter();
      o1.type = "sine";
      o2.type = "sine";
      o1.frequency.setValueAtTime(freq, startAt);
      o2.frequency.setValueAtTime(freq * 2, startAt);
      var g2 = bgmCtx.createGain();
      g2.gain.setValueAtTime(0.12, startAt);
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(1100, startAt);
      lp.frequency.exponentialRampToValueAtTime(420, startAt + dur);
      g.gain.setValueAtTime(0.0001, startAt);
      g.gain.linearRampToValueAtTime(vol, startAt + 0.06);
      g.gain.exponentialRampToValueAtTime(0.0001, startAt + dur);
      o1.connect(lp);
      o2.connect(g2);
      g2.connect(lp);
      lp.connect(g);
      g.connect(bgmCtx.destination);
      o1.start(startAt);
      o2.start(startAt);
      o1.stop(startAt + dur + 0.05);
      o2.stop(startAt + dur + 0.05);
    } catch (e) {}
  }
  function playBgmChord() {
    if (!bgmOn || !bgmCtx || document.hidden) return;
    try {
      var now = bgmCtx.currentTime + 0.05;
      var notes = BGM_CHORDS[bgmStep % BGM_CHORDS.length];
      bgmStep++;
      notes.forEach(function (freq, idx) {
        playRhodesNote(freq, now + idx * 0.16, 3.8, idx === 0 ? 0.042 : 0.026);
      });
      /* Sentuhan melodi atas lembut di ketukan ke-3 */
      var topNote = notes[notes.length - 1] * (bgmStep % 2 === 0 ? 1.5 : 1.0);
      playRhodesNote(topNote, now + 2.1, 2.2, 0.018);
    } catch (e) {}
  }
  function setBgm(on) {
    bgmOn = !!on;
    clearInterval(bgmTmr);
    if (bgmOn) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) { bgmOn = false; return false; }
      if (!bgmCtx) bgmCtx = new AC();
      if (bgmCtx.state === "suspended") bgmCtx.resume().catch(function () {});
      startRain();
      playBgmChord();
      bgmTmr = setInterval(playBgmChord, 4200);
    } else {
      stopRain();
    }
    var btn = document.getElementById("skdBgmBtn");
    if (btn) {
      btn.classList.toggle("is-on", bgmOn);
      btn.setAttribute("aria-pressed", bgmOn ? "true" : "false");
      var sp = btn.querySelector("span");
      if (sp) sp.textContent = bgmOn ? "Musik ON" : "Musik";
    }
    return bgmOn;
  }
  window.__skdToggleBgm = function () {
    var st = setBgm(!bgmOn);
    if (typeof window.__skdToast === "function") {
      window.__skdToast(st ? "Musik fokus Hujan & Piano dinyalakan (jeda otomatis saat audio materi diputar)" : "Musik fokus dimatikan", 2600);
    }
  };
  document.addEventListener("visibilitychange", function () {
    if (document.hidden && bgmOn) stopRain();
    else if (!document.hidden && bgmOn) startRain();
  });
  document.addEventListener("play", function (ev) {
    if (bgmOn && ev.target && ev.target.tagName === "AUDIO") setBgm(false);
  }, true);
  function mountBgmBtn() {
    var ls = document.getElementById("lesson");
    if (!ls || ls.hidden) return;
    var tb = ls.querySelector(".skd-ltool .ltool-grp") || ls.querySelector(".skd-ltool");
    if (!tb || tb.querySelector("#skdBgmBtn")) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.id = "skdBgmBtn";
    btn.className = bgmOn ? "is-on" : "";
    btn.setAttribute("aria-pressed", bgmOn ? "true" : "false");
    btn.setAttribute("title", "Musik Fokus (Hujan Lembut & Piano)");
    btn.innerHTML =
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>' +
      "<span>" + (bgmOn ? "Musik ON" : "Musik") + "</span>";
    btn.onclick = window.__skdToggleBgm;
    tb.appendChild(btn);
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
        '<span class="skd-off-txt"><b>Mode Offline aktif</b> · Materi, latihan soal, drilling &amp; Tryout CAT tetap jalan tanpa internet.</span>' +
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

    function collectOfflineUrls() {
      var list = ["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png"];
      document.querySelectorAll('link[rel="stylesheet"][href], script[src], link[rel="preload"][href], link[rel="icon"][href]').forEach(function (el) {
        var u = el.getAttribute("href") || el.getAttribute("src");
        if (!u || /^https?:\/\//i.test(u) || u.indexOf("data:") === 0) return;
        list.push(u);
      });
      if (Array.isArray(window.__skdArenaFiles)) {
        window.__skdArenaFiles.forEach(function (u) { list.push(u); });
      }
      return list;
    }

    function triggerWarmOffline(manual) {
      if (!("serviceWorker" in navigator)) return;
      if (navigator.onLine === false) {
        if (manual && typeof window.__skdToast === "function") {
          window.__skdToast("Sedang offline. Materi & soal yang tersimpan tetap bisa dibuka.", 3000);
        }
        return;
      }
      navigator.serviceWorker.ready.then(function (reg) {
        var w = navigator.serviceWorker.controller || (reg && (reg.active || reg.waiting || reg.installing));
        if (!w) return;
        w.postMessage({ type: "WARM_OFFLINE", urls: collectOfflineUrls() });
      }).catch(function () {});
    }
    window.__skdWarmOffline = triggerWarmOffline;

    // Background offline caching jalan otomatis tanpa menampilkan pill #skdOffReady di sidebar
    var oldPill = document.getElementById("skdOffReady");
    if (oldPill) oldPill.remove();
    if ("serviceWorker" in navigator && navigator.onLine !== false && !window.__skdOffWarmInit) {
      window.__skdOffWarmInit = true;
      var startAutoWarm = function () {
        var c = navigator.connection;
        if (c && c.saveData) return;
        triggerWarmOffline(false);
      };
      setTimeout(function () {
        if (typeof requestIdleCallback === "function") requestIdleCallback(startAutoWarm, { timeout: 4000 });
        else startAutoWarm();
      }, 5500);
    }
  }

  /* ---- #11: Kartu Lanjutkan Belajar di Beranda dihapus atas permintaan user agar Subtes lebih bersih ---- */
  function removeResumeCard() {
    var old = document.getElementById("skdContinueCard") || document.getElementById("skdResumeCard");
    if (old) old.remove();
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
  /* ---- v485: Mode Tampilan Ringkas (Bersih / Fokus tanpa ramai teks) ---- */
  function applyCleanUi(on) {
    document.documentElement.classList.toggle("skd-clean-ui", !!on);
    lsSet("skd-clean-ui", on ? "1" : "0");
    var t1 = document.getElementById("skdCleanTog");
    if (t1) {
      t1.textContent = on ? "Tampilan Ringkas: ON" : "Tampilan Ringkas";
      t1.setAttribute("aria-pressed", on ? "true" : "false");
    }
    var t2 = document.getElementById("skdCleanSetBtn");
    if (t2) t2.textContent = on ? "✨ Tampilan Ringkas (Bersih): ON" : "✨ Tampilan Ringkas (Bersih): OFF";
  }
  window.__skdToggleCleanUi = function () {
    var next = !document.documentElement.classList.contains("skd-clean-ui");
    applyCleanUi(next);
    if (typeof window.__skdToast === "function") {
      window.__skdToast(next ? "Tampilan Ringkas aktif: Beranda lebih tenang & fokus belajar" : "Tampilan Lengkap dikembalikan", 2400);
    }
  };
  if (lsGet("skd-clean-ui", "0") === "1") {
    document.documentElement.classList.add("skd-clean-ui");
  }
  function mountCleanUiBtn() {
    var hero = document.querySelector("header.home .hero");
    if (hero && !document.getElementById("skdCleanTog")) {
      if (getComputedStyle(hero).position === "static") hero.style.position = "relative";
      var b = document.createElement("button");
      b.type = "button";
      b.id = "skdCleanTog";
      b.className = "skd-clean-tog";
      var on = document.documentElement.classList.contains("skd-clean-ui");
      b.textContent = on ? "Tampilan Ringkas: ON" : "Tampilan Ringkas";
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.setAttribute("title", "Sembunyikan elemen tambahan di Beranda agar lebih bersih & fokus");
      b.onclick = window.__skdToggleCleanUi;
      hero.appendChild(b);
    }
    var setBox = document.querySelector("#skdSetOv .skd-set-box, #skdSetOv > div");
    if (setBox && !setBox.querySelector("#skdCleanSetBtn")) {
      var sb = document.createElement("button");
      sb.type = "button";
      sb.id = "skdCleanSetBtn";
      sb.className = "skd-cache-rst";
      sb.style.marginTop = "8px";
      var on2 = document.documentElement.classList.contains("skd-clean-ui");
      sb.textContent = on2 ? "✨ Tampilan Ringkas (Bersih): ON" : "✨ Tampilan Ringkas (Bersih): OFF";
      sb.onclick = window.__skdToggleCleanUi;
      setBox.appendChild(sb);
    }
  }

  function runAll() {
    tmr = 0;
    trackCurrentBab();
    mountOfflineBanner();
    removeResumeCard();
    mountReady25();
    mountBgmBtn();
    mountCleanUiBtn();
  }
  function sched() {
    if (tmr) return;
    tmr = setTimeout(runAll, 140);
  }

  function init() {
    runAll();
    tryAutoResumeSession();
    document.addEventListener("click", function (ev) {
      if (ev.target && ev.target.closest && ev.target.closest("#skdSetBtn")) setTimeout(mountCleanUiBtn, 80);
    }, true);
    var obs = new MutationObserver(sched);
    var les = document.getElementById("lesson");
    var vp = document.getElementById("view-progres");
    if (les) obs.observe(les, { childList: true, subtree: true, attributes: true, attributeFilter: ["hidden"] });
    if (vp) obs.observe(vp, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
    if (!les && !vp) obs.observe(document.getElementById("main") || document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
