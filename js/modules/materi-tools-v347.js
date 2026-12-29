/* ==========================================================================
   Saku CPNS v350 — Stabilo / Highlight Teks Materi (#8)
   Bersih tanpa toolbar TTS robotik; munculkan pill "🖍 Stabilo" saat user blok teks
   dan tombol hapus hanya jika bab memiliki stabilo tersimpan.
   ========================================================================== */
(function () {
  "use strict";

  var HL_KEY = "skd-highlights";
  function lsGet(k, fb) { try { var v = localStorage.getItem(k); return v === null ? fb : v; } catch (e) { return fb; } }
  function lsSet(k, v) { try { localStorage.setItem(k, String(v)); } catch (e) {} }
  function lsJson(k, fb) { try { var v = lsGet(k, null); return v ? JSON.parse(v) : fb; } catch (e) { return fb; } }

  function curBabKey() {
    var ls = document.getElementById("lesson");
    if (!ls || ls.hidden) return "";
    var h = ls.querySelector("h2");
    return (h && h.textContent ? h.textContent.trim().toLowerCase().replace(/\s+/g, "-").slice(0, 48) : "");
  }

  function getAllHl() {
    var o = lsJson(HL_KEY, {});
    return (o && typeof o === "object" && !Array.isArray(o)) ? o : {};
  }
  function saveAllHl(o) {
    lsSet(HL_KEY, JSON.stringify(o));
    try { window.dispatchEvent(new Event("skd-pd-change")); } catch (e) {}
  }

  function applyHighlightsForBab(bab) {
    var ls = document.getElementById("lesson");
    if (!ls || !bab) return;
    var map = getAllHl();
    var list = Array.isArray(map[bab]) ? map[bab] : [];
    if (!list.length) return;
    var targets = ls.querySelectorAll(".lc.materi p, .lc.materi li");
    list.forEach(function (snippet) {
      if (!snippet || snippet.length < 3) return;
      for (var i = 0; i < targets.length; i++) {
        var el = targets[i];
        if (el.querySelector("mark.skd-hl") && el.textContent.indexOf(snippet) >= 0) {
          var already = Array.prototype.some.call(el.querySelectorAll("mark.skd-hl"), function (m) {
            return m.textContent === snippet;
          });
          if (already) break;
        }
        var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
        var node, found = false;
        while ((node = walker.nextNode())) {
          if (node.parentElement && node.parentElement.tagName === "MARK") continue;
          var pos = node.nodeValue.indexOf(snippet);
          if (pos >= 0) {
            try {
              var range = document.createRange();
              range.setStart(node, pos);
              range.setEnd(node, pos + snippet.length);
              var mark = document.createElement("mark");
              mark.className = "skd-hl";
              mark.title = "Klik untuk hapus stabilo";
              range.surroundContents(mark);
              found = true;
            } catch (e) {}
            break;
          }
        }
        if (found) break;
      }
    });
    syncHlChip(bab);
  }

  function syncHlChip(bab) {
    var ls = document.getElementById("lesson");
    if (!ls || ls.hidden) return;
    var map = getAllHl();
    var n = (bab && Array.isArray(map[bab])) ? map[bab].length : 0;
    var clr = ls.querySelector("#skdHlClr");
    if (n === 0) {
      if (clr) clr.remove();
      return;
    }
    if (!clr) {
      var h = ls.querySelector("h2");
      if (!h) return;
      clr = document.createElement("button");
      clr.type = "button";
      clr.id = "skdHlClr";
      clr.className = "skd-mt-btn is-hl";
      clr.style.margin = "8px 0 6px";
      clr.onclick = function () {
        var bNow = curBabKey();
        if (!bNow) return;
        ls.querySelectorAll("mark.skd-hl").forEach(function (mk) {
          var p = mk.parentNode;
          if (p) { p.replaceChild(document.createTextNode(mk.textContent || ""), mk); p.normalize(); }
        });
        var m2 = getAllHl();
        delete m2[bNow];
        saveAllHl(m2);
        syncHlChip(bNow);
      };
      h.insertAdjacentElement("afterend", clr);
    }
    clr.textContent = "🖍 Stabilo (" + n + ") · Hapus semua";
  }

  var popEl = null;
  function hideHlPop() { if (popEl) popEl.hidden = true; }
  function showHlPop(rect, text, range) {
    if (!popEl) {
      popEl = document.createElement("button");
      popEl.type = "button";
      popEl.id = "skdHlPop";
      popEl.textContent = "🖍 Stabilo";
      document.body.appendChild(popEl);
    }
    popEl.style.left = Math.max(12, Math.min(window.innerWidth - 110, rect.left + rect.width / 2 - 48)) + "px";
    popEl.style.top = Math.max(12, rect.top + window.scrollY - 40) + "px";
    popEl.hidden = false;
    popEl.onmousedown = function (ev) { ev.preventDefault(); };
    popEl.onclick = function () {
      var bab = curBabKey();
      if (!bab) { hideHlPop(); return; }
      try {
        var mark = document.createElement("mark");
        mark.className = "skd-hl";
        mark.title = "Klik untuk hapus stabilo";
        range.surroundContents(mark);
      } catch (e) {}
      var map = getAllHl();
      if (!Array.isArray(map[bab])) map[bab] = [];
      if (map[bab].indexOf(text) < 0) {
        map[bab].push(text);
        if (map[bab].length > 40) map[bab] = map[bab].slice(-40);
        saveAllHl(map);
      }
      syncHlChip(bab);
      try { window.getSelection().removeAllRanges(); } catch (e) {}
      hideHlPop();
      if (typeof window.__skdToast === "function") window.__skdToast("🖍 Teks distabilo & tersimpan.");
    };
  }

  document.addEventListener("mouseup", function () {
    setTimeout(function () {
      var ls = document.getElementById("lesson");
      if (!ls || ls.hidden) { hideHlPop(); return; }
      var sel = window.getSelection ? window.getSelection() : null;
      if (!sel || sel.isCollapsed || !sel.rangeCount) { hideHlPop(); return; }
      var txt = String(sel.toString() || "").replace(/\s+/g, " ").trim();
      if (txt.length < 3 || txt.length > 240) { hideHlPop(); return; }
      var range = sel.getRangeAt(0);
      var anc = range.commonAncestorContainer;
      var el = anc.nodeType === 1 ? anc : anc.parentElement;
      if (!el || !el.closest("#lesson .lc.materi")) { hideHlPop(); return; }
      var rect = range.getBoundingClientRect();
      if (rect && rect.width > 4) showHlPop(rect, txt, range);
    }, 20);
  });

  document.addEventListener("click", function (ev) {
    var m = ev.target && ev.target.closest && ev.target.closest("#lesson mark.skd-hl");
    if (!m) {
      if (popEl && ev.target !== popEl) hideHlPop();
      return;
    }
    var txt = m.textContent || "";
    var bab = curBabKey();
    var parent = m.parentNode;
    if (parent) {
      parent.replaceChild(document.createTextNode(txt), m);
      parent.normalize();
    }
    if (bab) {
      var map = getAllHl();
      if (Array.isArray(map[bab])) {
        map[bab] = map[bab].filter(function (s) { return s !== txt; });
        if (!map[bab].length) delete map[bab];
        saveAllHl(map);
      }
      syncHlChip(bab);
    }
  });

  /* ==========================================================================
     Ringkasan Audio Tutor (Pre-generated Neural Voice MP3 per bab)
     ========================================================================== */
  var AUDIO_MAP = {
    nasionalisme: { src: "audio/materi/nas.mp3", title: "Ringkasan Audio · Nasionalisme", sub: "Inti konsep, beda tipis & jebakan BKN" },
    integritas: { src: "audio/materi/int.mp3", title: "Ringkasan Audio · Integritas", sub: "9 nilai KPK, gratifikasi & dilema jabatan" },
    "bela-negara": { src: "audio/materi/bela.mp3", title: "Ringkasan Audio · Bela Negara", sub: "5 nilai dasar & aksi nyata non-militer" },
    pancasila: { src: "audio/materi/pancasila.mp3", title: "Ringkasan Audio · Pancasila", sub: "Beda tipis pengamalan Sila 1 sampai 5" },
    "uud-1945": { src: "audio/materi/uud.mp3", title: "Ringkasan Audio · UUD 1945", sub: "Sistem presidensial, lembaga & pasal kunci" },
    nkri: { src: "audio/materi/nkri.mp3", title: "Ringkasan Audio · NKRI", sub: "6 urusan absolut pusat & wawasan nusantara" },
    "bhinneka-tunggal-ika": { src: "audio/materi/bti.mp3", title: "Ringkasan Audio · Bhinneka Tunggal Ika", sub: "Solusi inklusif konflik keberagaman" },
    "bahasa-indonesia": { src: "audio/materi/bhs.mp3", title: "Ringkasan Audio · Bahasa Negara", sub: "Kalimat efektif, ide pokok, EYD V & kata baku" },
    "bahasa-negara": { src: "audio/materi/bhs.mp3", title: "Ringkasan Audio · Bahasa Negara", sub: "Kalimat efektif, ide pokok, EYD V & kata baku" },
    silogisme: { src: "audio/materi/silo.mp3", title: "Ringkasan Audio · Silogisme", sub: "Modus ponens, tollens, rantai & jebakan kuantor" },
    "penalaran-induktif": { src: "audio/materi/induktif.mp3", title: "Ringkasan Audio · Penalaran Induktif", sub: "Anti over-generalisasi & cek kata ekstrem" },
    analitis: { src: "audio/materi/analitis.mp3", title: "Ringkasan Audio · Analitis", sub: "Trik jangkar, blok nempel & eliminasi cepat" },
    berhitung: { src: "audio/materi/hitung.mp3", title: "Ringkasan Audio · Berhitung", sub: "Pecahan istimewa, selisih kuadrat & taksiran" },
    "deret-angka": { src: "audio/materi/deret.mp3", title: "Ringkasan Audio · Deret Angka", sub: "Urutan scan 5 pola utama dalam 30 detik" },
    "perbandingan-kuantitatif": { src: "audio/materi/banding.mp3", title: "Ringkasan Audio · Perbandingan P vs Q", sub: "Trik 3 angka uji & jebakan akar kuadrat" },
    "soal-cerita": { src: "audio/materi/cerita.mp3", title: "Ringkasan Audio · Soal Cerita", sub: "Berbalik nilai, susul-papasan & diskon bertingkat" },
    "soal-cerita-tabel": { src: "audio/materi/ctabel.mp3", title: "Ringkasan Audio · Soal Cerita Tabel", sub: "Baca pertanyaan dulu, cek satuan & rasio cepat" },
    analogi: { src: "audio/materi/figanalogi.mp3", title: "Ringkasan Audio · Figural Analogi", sub: "Bedah 1 elemen mencolok untuk gugurkan opsi" },
    "penalaran-matriks": { src: "audio/materi/figmatriks.mp3", title: "Ringkasan Audio · Penalaran Matriks", sub: "4 pola matriks 3x3 & trik pindah cek kolom" },
    serial: { src: "audio/materi/figserial.mp3", title: "Ringkasan Audio · Figural Serial", sub: "Teknik pecah objek ganda & langkah bertingkat" },
    "pelayanan-publik": { src: "audio/materi/pel.mp3", title: "Ringkasan Audio · Pelayanan Publik", sub: "Skor 5 ramah, solutif & tetap taat SOP" },
    "jejaring-kerja": { src: "audio/materi/jej.mp3", title: "Ringkasan Audio · Jejaring Kerja", sub: "Kolaborasi sinergis & hindari hero syndrome" },
    "sosial-budaya": { src: "audio/materi/sos.mp3", title: "Ringkasan Audio · Sosial Budaya", sub: "Adaptif kearifan lokal & pendekatan persuasif" },
    "adaptasi-terhadap-perkembangan-tik": { src: "audio/materi/tik.mp3", title: "Ringkasan Audio · Adaptasi TIK", sub: "Pro-inovasi, bantu rekan & jaga keamanan data" },
    profesionalisme: { src: "audio/materi/prof.mp3", title: "Ringkasan Audio · Profesionalisme", sub: "Prioritas tugas, kelola kritik & anti baper" },
    "anti-radikalisme": { src: "audio/materi/anti.mp3", title: "Ringkasan Audio · Anti Radikalisme", sub: "Tegas moderat, edukasi bijak & lapor jalur resmi" }
  };
  var PLAY_ICO = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5-11-6.5z"/></svg>';
  var PAUSE_ICO = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1.2"/><rect x="14" y="5" width="4" height="14" rx="1.2"/></svg>';
  var SPEEDS = [1, 1.25, 1.5];
  var audEl = null;
  var audBab = "";
  var audRateIdx = 0;

  function fmtTime(sec) {
    if (!isFinite(sec) || sec < 0) return "0:00";
    var m = Math.floor(sec / 60);
    var s = Math.floor(sec % 60);
    return m + ":" + (s < 10 ? "0" : "") + s;
  }

  function stopAudio() {
    if (audEl) {
      try { audEl.pause(); } catch (e) {}
    }
  }

  function mountAudio(ls, bab) {
    var old = ls.querySelector("#skdAudBar");
    var cfg = AUDIO_MAP[bab];
    if (!cfg) {
      if (old) old.remove();
      if (audBab && audBab !== bab) { stopAudio(); audBab = ""; }
      return;
    }
    if (old && old.dataset.bab === bab) return;
    if (old) old.remove();
    stopAudio();
    audBab = bab;

    if (!audEl) {
      audEl = new Audio();
      audEl.preload = "metadata";
    }
    audEl.src = cfg.src + "?v=354";
    audEl.playbackRate = SPEEDS[audRateIdx];

    var bar = document.createElement("div");
    bar.id = "skdAudBar";
    bar.className = "skd-aud-bar";
    bar.dataset.bab = bab;
    bar.innerHTML =
      '<button type="button" class="skd-aud-play" aria-label="Putar ringkasan audio">' + PLAY_ICO + "</button>" +
      '<div class="skd-aud-mid">' +
        '<div class="skd-aud-top">' +
          '<span class="skd-aud-ttl">' + cfg.title + "</span>" +
          '<span class="skd-aud-sub">' + cfg.sub + "</span>" +
        "</div>" +
        '<div class="skd-aud-ctrl">' +
          '<input type="range" class="skd-aud-seek" min="0" max="100" value="0" step="0.1" aria-label="Posisi audio">' +
          '<span class="skd-aud-tm">0:00 / --:--</span>' +
        "</div>" +
      "</div>" +
      '<button type="button" class="skd-aud-spd" aria-label="Kecepatan putar">' + SPEEDS[audRateIdx] + "x</button>";

    var btnPlay = bar.querySelector(".skd-aud-play");
    var seek = bar.querySelector(".skd-aud-seek");
    var tm = bar.querySelector(".skd-aud-tm");
    var btnSpd = bar.querySelector(".skd-aud-spd");

    function syncUI() {
      var playing = audEl && !audEl.paused && !audEl.ended;
      btnPlay.innerHTML = playing ? PAUSE_ICO : PLAY_ICO;
      btnPlay.setAttribute("aria-label", playing ? "Jeda ringkasan audio" : "Putar ringkasan audio");
      bar.classList.toggle("is-playing", !!playing);
    }

    function syncTime() {
      if (!audEl) return;
      var dur = audEl.duration || 0;
      var cur = audEl.currentTime || 0;
      if (dur > 0) {
        seek.value = String((cur / dur) * 100);
        tm.textContent = fmtTime(cur) + " / " + fmtTime(dur);
      } else {
        tm.textContent = fmtTime(cur) + " / --:--";
      }
    }

    audEl.onloadedmetadata = syncTime;
    audEl.ontimeupdate = syncTime;
    audEl.onplay = syncUI;
    audEl.onpause = syncUI;
    audEl.onended = function () {
      syncUI();
      if (audEl) audEl.currentTime = 0;
      syncTime();
    };

    btnPlay.onclick = function () {
      if (!audEl) return;
      if (audEl.paused) {
        var p = audEl.play();
        if (p && typeof p.catch === "function") p.catch(function () {});
      } else {
        audEl.pause();
      }
    };

    seek.oninput = function () {
      if (!audEl || !audEl.duration) return;
      audEl.currentTime = (Number(seek.value) / 100) * audEl.duration;
      syncTime();
    };

    btnSpd.onclick = function () {
      audRateIdx = (audRateIdx + 1) % SPEEDS.length;
      if (audEl) audEl.playbackRate = SPEEDS[audRateIdx];
      btnSpd.textContent = SPEEDS[audRateIdx] + "x";
    };

    var anchor = ls.querySelector(".lmeta") || ls.querySelector("h2");
    if (anchor) anchor.insertAdjacentElement("afterend", bar);
    else ls.insertBefore(bar, ls.firstChild);
  }

  function mountHl() {
    var ls = document.getElementById("lesson");
    if (!ls || ls.hidden) { hideHlPop(); stopAudio(); return; }
    var bab = curBabKey();
    if (!bab) return;
    if (ls.dataset.hlBab !== bab) {
      ls.dataset.hlBab = bab;
      applyHighlightsForBab(bab);
    }
    syncHlChip(bab);
    mountAudio(ls, bab);
  }

  function init() {
    mountHl();
    var obs = new MutationObserver(mountHl);
    obs.observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
