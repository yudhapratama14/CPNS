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

  /* ---- Track last visited bab, read babs & active reading session (anti-reset saat tab browser di-discard / tidak sengaja ditutup) ---- */
  var POS_KEY = "skd-read-pos-v1";
  var posDismissed = {};
  var posScrollTmr = 0;
  var userInteracted = false;
  function markUserInteracted() { userInteracted = true; }
  window.addEventListener("touchstart", markUserInteracted, { passive: true, once: true });
  window.addEventListener("wheel", markUserInteracted, { passive: true, once: true });

  function getCurScrollY() {
    var m = document.getElementById("main");
    return (m && m.scrollTop > 0) ? m.scrollTop : (window.scrollY || window.pageYOffset || 0);
  }
  function getCurScrollPct() {
    var m = document.getElementById("main");
    if (m && getComputedStyle(m).overflowY === "auto" && m.scrollHeight > m.clientHeight + 40) {
      return Math.max(0, Math.min(100, Math.round((m.scrollTop / (m.scrollHeight - m.clientHeight)) * 100)));
    }
    var doc = document.documentElement;
    var max = Math.max(1, (doc.scrollHeight || 1) - (window.innerHeight || 1));
    return Math.max(0, Math.min(100, Math.round(((window.scrollY || window.pageYOffset || 0) / max) * 100)));
  }
  function getActiveLessonTab() {
    var ls = document.getElementById("lesson");
    if (!ls) return "materi";
    var on = ls.querySelector(".ltab.is-on, .ltb.is-on, [role='tab'][aria-selected='true']");
    var txt = on ? (on.textContent || "").toLowerCase() : "";
    if (/latihan|soal/.test(txt)) return "latihan";
    if (/lab/.test(txt)) return "lab";
    return "materi";
  }
  function getNearestHeading() {
    var ls = document.getElementById("lesson");
    if (!ls || ls.hidden) return "";
    var hs = ls.querySelectorAll(".subm h4, .lc.materi h4");
    var best = "";
    for (var i = 0; i < hs.length; i++) {
      var r = hs[i].getBoundingClientRect();
      if (r.top <= 165) best = (hs[i].textContent || "").replace(/\s+/g, " ").trim();
      else break;
    }
    return best.slice(0, 44);
  }
  function getPosMap() {
    var m = lsJson(POS_KEY, {});
    return (m && typeof m === "object") ? m : {};
  }
  function saveBabReadPos(bab) {
    if (!bab) return;
    var y = Math.round(getCurScrollY());
    var tab = getActiveLessonTab();
    if (y < 140 && tab === "materi") return;
    var map = getPosMap();
    map[bab.id] = {
      y: y,
      pct: getCurScrollPct(),
      sec: tab === "latihan" ? "Latihan Soal" : (getNearestHeading() || bab.t),
      tab: tab,
      ts: Date.now()
    };
    lsSet(POS_KEY, JSON.stringify(map));
  }
  function saveActiveSession(bab) {
    if (!bab) return;
    var y = Math.round(getCurScrollY());
    var tab = getActiveLessonTab();
    var pct = getCurScrollPct();
    var payload = JSON.stringify({ id: bab.id, parent: bab.parent || "", t: bab.t, y: y, pct: pct, tab: tab, ts: Date.now() });
    try { sessionStorage.setItem("skd-active-session", payload); } catch (e) {}
    lsSet("skd-active-session", payload);
    saveBabReadPos(bab);
  }
  function clearActiveSession() {
    try { sessionStorage.removeItem("skd-active-session"); } catch (e) {}
    try { localStorage.removeItem("skd-active-session"); } catch (e) {}
  }
  function scrollLessonTo(y) {
    var m = document.getElementById("main");
    if (m && getComputedStyle(m).overflowY === "auto") {
      try { m.scrollTo({ top: y, behavior: "smooth" }); } catch (e) { m.scrollTop = y; }
    } else {
      try { window.scrollTo({ top: y, behavior: "smooth" }); } catch (e) { window.scrollTo(0, y); }
    }
  }
  function switchLessonTab(tab) {
    if (!tab || tab === "materi") return;
    var ls = document.getElementById("lesson");
    if (!ls) return;
    var tabs = ls.querySelectorAll(".ltab, .ltb, [role='tab']");
    for (var i = 0; i < tabs.length; i++) {
      var txt = (tabs[i].textContent || "").toLowerCase();
      if ((tab === "latihan" && /latihan|soal/.test(txt)) || (tab === "lab" && /lab/.test(txt))) {
        tabs[i].click();
        return;
      }
    }
  }
  function mountPosResumeBar(bab) {
    var ls = document.getElementById("lesson");
    var old = document.getElementById("skdPosBar");
    if (!ls || ls.hidden || !bab) { if (old) old.remove(); return; }
    if (posDismissed[bab.id] || getCurScrollY() > 160) { if (old) old.remove(); return; }
    var rec = getPosMap()[bab.id];
    if (!rec || (rec.y < 180 && rec.tab !== "latihan") || (Date.now() - (rec.ts || 0)) > 14 * 86400000) {
      if (old) old.remove();
      return;
    }
    if (old && old.getAttribute("data-bab") === bab.id) return;
    if (old) old.remove();
    var bar = document.createElement("div");
    bar.id = "skdPosBar";
    bar.className = "skd-pos-bar";
    bar.setAttribute("data-bab", bab.id);
    var lbl = rec.sec ? rec.sec : bab.t;
    var pctTxt = rec.pct >= 5 ? " (" + rec.pct + "%)" : "";
    bar.innerHTML =
      '<div class="skd-pos-txt">Terakhir sampai: <b>' + lbl.replace(/</g, "&lt;") + '</b><span>' + pctTxt + '</span></div>' +
      '<div class="skd-pos-act">' +
        '<button type="button" class="skd-pos-go">Lanjutkan ↓</button>' +
        '<button type="button" class="skd-pos-x" aria-label="Tutup">×</button>' +
      '</div>';
    bar.querySelector(".skd-pos-go").onclick = function () {
      posDismissed[bab.id] = 1;
      bar.remove();
      if (rec.tab && rec.tab !== "materi") {
        switchLessonTab(rec.tab);
        if (rec.y > 120) setTimeout(function () { scrollLessonTo(rec.y); }, 180);
      } else {
        scrollLessonTo(rec.y);
      }
    };
    bar.querySelector(".skd-pos-x").onclick = function () {
      posDismissed[bab.id] = 1;
      bar.remove();
    };
    var anchor = ls.querySelector(".subm, .lc.materi");
    if (anchor) anchor.insertBefore(bar, anchor.firstChild);
    else ls.insertBefore(bar, ls.firstChild);
  }
  var lastReturnedBabId = "";
  function focusLastBabOnHome(babId) {
    if (!babId) return;
    var bab = findBab(babId);
    var tileId = (bab && bab.parent) ? bab.parent : babId;
    setTimeout(function () {
      var ls = document.getElementById("lesson");
      if (ls && !ls.hidden) return;
      document.querySelectorAll(".tile.is-last-bab, .lcard.is-last-bab").forEach(function (el) { el.classList.remove("is-last-bab"); });
      var card = document.querySelector('.tile[data-id="' + tileId + '"], .lcard[data-id="' + tileId + '"]');
      if (card) {
        card.classList.add("is-last-bab");
        try { card.scrollIntoView({ behavior: "smooth", block: "center" }); } catch (e) {}
      }
    }, 120);
  }
  function trackCurrentBab() {
    var ls = document.getElementById("lesson");
    if (!ls || ls.hidden) {
      if (window.__skdWasInLesson) {
        window.__skdWasInLesson = false;
        var prevId = lastReturnedBabId;
        clearActiveSession();
        if (prevId) focusLastBabOnHome(prevId);
      }
      var oldBar = document.getElementById("skdPosBar");
      if (oldBar) oldBar.remove();
      return;
    }
    var activeSub = ls.querySelector(".sbx-b.is-active[data-sb]");
    var id = activeSub ? (activeSub.getAttribute("data-sb") || "") : (window.__les && window.__les.id ? String(window.__les.id) : "");
    var bab = findBab(id);
    if (!bab) return;
    window.__skdWasInLesson = true;
    lastReturnedBabId = bab.id;
    lsSet("skd-last-bab", JSON.stringify({ id: bab.id, t: bab.t, g: bab.g, ts: Date.now() }));
    saveActiveSession(bab);
    mountPosResumeBar(bab);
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
    if (getCurScrollY() > 220) {
      var bar = document.getElementById("skdPosBar");
      if (bar) bar.remove();
    }
  }
  function onLessonScroll() {
    if (posScrollTmr) return;
    posScrollTmr = setTimeout(function () {
      posScrollTmr = 0;
      flushLessonScroll();
    }, 650);
  }
  window.addEventListener("scroll", onLessonScroll, { passive: true });
  document.addEventListener("visibilitychange", function () { if (document.hidden) flushLessonScroll(); });
  window.addEventListener("pagehide", flushLessonScroll);
  window.addEventListener("beforeunload", flushLessonScroll);

  function tryAutoResumeSession() {
    var h = String(location.hash || "").trim();
    var isExplicitHash = h && h !== "#" && !/^#(belajar|materi|home)$/i.test(h);
    if (isExplicitHash || /[?&](battle|soal|bab|tur)=/i.test(location.search)) return;
    var raw = "";
    try { raw = sessionStorage.getItem("skd-active-session") || ""; } catch (e) {}
    if (!raw) raw = lsGet("skd-active-session", "");
    if (!raw) return;
    var sess = null;
    try { sess = JSON.parse(raw); } catch (e) { return; }
    if (!sess || !sess.id || !sess.ts || (Date.now() - sess.ts) > 7 * 86400000) return;
    var bab = findBab(sess.id);
    if (!bab) return;
    var savedRec = getPosMap()[bab.id];
    var targetY = (sess.y && sess.y > 40) ? sess.y : (savedRec && savedRec.y > 40 ? savedRec.y : 0);
    var targetTab = sess.tab || (savedRec && savedRec.tab) || "materi";
    var targetPct = sess.pct || (savedRec && savedRec.pct) || 0;
    posDismissed[bab.id] = 1;
    setTimeout(function () {
      if (userInteracted) return;
      var ls = document.getElementById("lesson");
      if (ls && !ls.hidden) return;
      jumpToBab(bab);
      setTimeout(function () {
        if (userInteracted) return;
        if (targetTab && targetTab !== "materi") switchLessonTab(targetTab);
        if (targetY > 40) {
          setTimeout(function () {
            if (userInteracted) return;
            var m = document.getElementById("main");
            if (m && getComputedStyle(m).overflowY === "auto") m.scrollTop = targetY;
            else window.scrollTo(0, targetY);
          }, 220);
        }
      }, 340);
      if (typeof window.__skdToast === "function") {
        window.__skdToast("Melanjutkan terakhir dibaca: " + bab.t + (targetPct >= 5 ? " (" + targetPct + "%)" : ""), 3200);
      }
    }, 500);
  }

  /* ---- Musik Fokus: Upbeat Study Groove 110 BPM (Anti-Ngantuk, 0 KB Web Audio API) ---- */
  var bgmCtx = null, bgmOn = false, bgmTmr = 0, bgmBar = 0, noiseBuf = null;
  var BGM_BPM = 110;
  var BGM_STEP = 60 / BGM_BPM / 4; // 16th note (~0.136s)
  /* Progresi cerah & bikin melek: Cmaj7 -> G6 -> Am7 -> Fmaj7 */
  var BGM_BARS = [
    { bass: 130.81, chord: [261.63, 329.63, 392.00, 493.88], mel: [523.25, 0, 659.25, 0, 587.33, 0, 523.25, 392.00, 440.00, 0, 523.25, 0, 659.25, 0, 587.33, 0] },
    { bass: 98.00,  chord: [246.94, 293.66, 392.00, 440.00], mel: [587.33, 0, 783.99, 0, 659.25, 0, 587.33, 493.88, 523.25, 0, 587.33, 0, 659.25, 0, 587.33, 0] },
    { bass: 110.00, chord: [220.00, 261.63, 329.63, 392.00], mel: [659.25, 0, 587.33, 0, 523.25, 0, 440.00, 523.25, 587.33, 0, 659.25, 0, 783.99, 0, 659.25, 0] },
    { bass: 87.31,  chord: [220.00, 261.63, 329.63, 349.23], mel: [523.25, 0, 440.00, 0, 523.25, 0, 659.25, 587.33, 523.25, 0, 440.00, 0, 392.00, 0, 440.00, 0] }
  ];
  function getNoiseBuf() {
    if (noiseBuf || !bgmCtx) return noiseBuf;
    var sr = bgmCtx.sampleRate, len = Math.floor(sr * 0.25);
    var buf = bgmCtx.createBuffer(1, len, sr);
    var d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    noiseBuf = buf;
    return noiseBuf;
  }
  function hitKick(t) {
    var o = bgmCtx.createOscillator(), g = bgmCtx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(145, t);
    o.frequency.exponentialRampToValueAtTime(46, t + 0.09);
    g.gain.setValueAtTime(0.11, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
    o.connect(g); g.connect(bgmCtx.destination);
    o.start(t); o.stop(t + 0.15);
  }
  function hitSnare(t) {
    var nb = getNoiseBuf(); if (!nb) return;
    var src = bgmCtx.createBufferSource(); src.buffer = nb;
    var bp = bgmCtx.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 1800; bp.Q.value = 1.2;
    var g = bgmCtx.createGain();
    g.gain.setValueAtTime(0.036, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.085);
    src.connect(bp); bp.connect(g); g.connect(bgmCtx.destination);
    src.start(t); src.stop(t + 0.09);
  }
  function hitHat(t, accent) {
    var nb = getNoiseBuf(); if (!nb) return;
    var src = bgmCtx.createBufferSource(); src.buffer = nb;
    var hp = bgmCtx.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 7500;
    var g = bgmCtx.createGain();
    g.gain.setValueAtTime(accent ? 0.022 : 0.011, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.038);
    src.connect(hp); hp.connect(g); g.connect(bgmCtx.destination);
    src.start(t); src.stop(t + 0.042);
  }
  function playPluck(freq, t, dur, vol, type) {
    var o = bgmCtx.createOscillator(), g = bgmCtx.createGain(), lp = bgmCtx.createBiquadFilter();
    o.type = type || "triangle";
    o.frequency.setValueAtTime(freq, t);
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(2600, t);
    lp.frequency.exponentialRampToValueAtTime(680, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(lp); lp.connect(g); g.connect(bgmCtx.destination);
    o.start(t); o.stop(t + dur + 0.02);
  }
  function scheduleBgmBar() {
    if (!bgmOn || !bgmCtx || document.hidden) return;
    try {
      var bar = BGM_BARS[bgmBar % BGM_BARS.length];
      bgmBar++;
      var t0 = bgmCtx.currentTime + 0.04;
      for (var s = 0; s < 16; s++) {
        var t = t0 + s * BGM_STEP;
        /* Kick bouncy: ketukan 1, 2.5, 3, 4.5 */
        if (s === 0 || s === 6 || s === 8 || s === 14) hitKick(t);
        /* Snare/rimshot crisp: ketukan 2 & 4 */
        if (s === 4 || s === 12) hitSnare(t);
        /* Hi-hat 8th-note groove */
        if (s % 2 === 0) hitHat(t, s % 4 === 2);
        /* Bassline bouncy */
        if (s === 0 || s === 6 || s === 8 || s === 11 || s === 14) {
          playPluck(bar.bass * (s === 11 ? 1.5 : 1), t, 0.24, 0.068, "triangle");
        }
        /* Chord stab ringan di awal bar & off-beat */
        if (s === 0 || s === 6 || s === 10) {
          for (var c = 0; c < bar.chord.length; c++) {
            playPluck(bar.chord[c], t + c * 0.012, 0.36, 0.015, "sine");
          }
        }
        /* Melodi pluck cerah anti-ngantuk */
        if (bar.mel[s]) {
          playPluck(bar.mel[s], t, 0.26, 0.026, "triangle");
        }
      }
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
      scheduleBgmBar();
      bgmTmr = setInterval(scheduleBgmBar, Math.round(BGM_STEP * 16 * 1000));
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
      window.__skdToast(st ? "Musik fokus Upbeat Groove (110 BPM) dinyalakan! Anti-ngantuk" : "Musik fokus dimatikan", 2600);
    }
  };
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
    btn.setAttribute("title", "Musik Fokus Upbeat (110 BPM Anti-Ngantuk)");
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

  /* ---- v493: Stopwatch Per Soal di Latihan Bab (#lesson .qz) ---- */
  var QTM_KEY = "skd-qtimer-on";
  var qtmOn = lsGet(QTM_KEY, "1") !== "0";
  var qtmSig = "", qtmStart = 0, qtmFrozen = -1, qtmIv = 0;
  function fmtQSec(sec) {
    if (sec < 60) return "00:" + String(sec).padStart(2, "0");
    return String(Math.floor(sec / 60)).padStart(2, "0") + ":" + String(sec % 60).padStart(2, "0");
  }
  function fmtQShort(sec) {
    return sec >= 60 ? (Math.floor(sec / 60) + "m " + (sec % 60) + "d") : (sec + " dtk");
  }
  function renderQTimerPill(btn) {
    if (!btn) return;
    btn.classList.remove("is-fast", "is-mid", "is-slow");
    if (!qtmOn) {
      btn.textContent = "⏱ Timer OFF";
      btn.classList.remove("is-on");
      btn.setAttribute("aria-pressed", "false");
      return;
    }
    btn.classList.add("is-on");
    btn.setAttribute("aria-pressed", "true");
    if (qtmFrozen >= 0) {
      var pace = qtmFrozen <= 50 ? "Cepat!" : (qtmFrozen <= 75 ? "Pas" : "Agak lama");
      btn.classList.add(qtmFrozen <= 50 ? "is-fast" : (qtmFrozen <= 75 ? "is-mid" : "is-slow"));
      btn.textContent = "⏱ " + fmtQShort(qtmFrozen) + " · " + pace;
    } else {
      var el = Math.max(0, Math.floor((Date.now() - qtmStart) / 1000));
      btn.textContent = "⏱ " + fmtQSec(el);
    }
  }
  function stopQTimerIv() {
    if (qtmIv) { clearInterval(qtmIv); qtmIv = 0; }
  }
  function mountQuizStopwatch() {
    var les = document.getElementById("lesson");
    var qz = les && !les.hidden ? les.querySelector(".qz") : null;
    if (!qz) { stopQTimerIv(); qtmSig = ""; return; }
    var qhd = qz.querySelector(".qhd");
    if (!qhd) return;
    var qt = qz.querySelector(".qt");
    var sig = (qt ? (qt.textContent || "").trim().slice(0, 70) : "") + "|" + (qhd.firstChild ? (qhd.firstChild.textContent || "").trim().slice(0, 24) : "");
    var answered = !!qz.querySelector(".opt.ok, .opt.no, .qfb:not(.pick):not([hidden])");
    if (sig && sig !== qtmSig) {
      qtmSig = sig;
      qtmStart = Date.now();
      qtmFrozen = answered ? 1 : -1;
    } else if (answered && qtmFrozen < 0) {
      qtmFrozen = Math.max(1, Math.round((Date.now() - qtmStart) / 1000));
    }
    var btn = qhd.querySelector("#skdQTimer");
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.id = "skdQTimer";
      btn.className = "skd-qtimer";
      btn.setAttribute("title", "Stopwatch per soal (klik untuk aktifkan/matikan)");
      btn.onclick = function () {
        qtmOn = !qtmOn;
        lsSet(QTM_KEY, qtmOn ? "1" : "0");
        if (qtmOn && qtmFrozen < 0) qtmStart = Date.now();
        renderQTimerPill(btn);
      };
      qhd.appendChild(btn);
    }
    renderQTimerPill(btn);
    if (qtmOn && qtmFrozen < 0 && !qtmIv) {
      qtmIv = setInterval(function () {
        if (document.hidden) return;
        var b = document.getElementById("skdQTimer");
        if (!b || !b.isConnected) { stopQTimerIv(); return; }
        var curQz = b.closest(".qz");
        if (curQz && curQz.querySelector(".opt.ok, .opt.no, .qfb:not(.pick):not([hidden])")) {
          if (qtmFrozen < 0) qtmFrozen = Math.max(1, Math.round((Date.now() - qtmStart) / 1000));
          renderQTimerPill(b);
          stopQTimerIv();
          return;
        }
        renderQTimerPill(b);
      }, 1000);
    } else if (!qtmOn || qtmFrozen >= 0) {
      stopQTimerIv();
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
    mountQuizStopwatch();
  }
  function sched() {
    if (tmr) return;
    tmr = setTimeout(runAll, 140);
  }

  function init() {
    runAll();
    tryAutoResumeSession();
    var mnEl = document.getElementById("main");
    if (mnEl) mnEl.addEventListener("scroll", onLessonScroll, { passive: true });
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
