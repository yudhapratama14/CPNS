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
     Ringkasan Audio (Pre-generated MP3 25/25 bab - preload="none", durasi statis,
     skip -10d/+10d, persist speed & status sudah didengar, debounced observer)
     ========================================================================== */
  var AUDIO_MAP = {
    nas: { src: "audio/materi/nas.mp3", dur: "7:53", title: "Ringkasan Audio · Nasionalisme", sub: "Inti konsep, beda tipis, studi kasus HOTS & jebakan BKN" },
    int: { src: "audio/materi/int.mp3", dur: "7:33", title: "Ringkasan Audio · Integritas", sub: "9 nilai KPK, gratifikasi, benturan kepentingan & dilema jabatan" },
    bela: { src: "audio/materi/bela.mp3", dur: "7:42", title: "Ringkasan Audio · Bela Negara", sub: "5 nilai dasar, Sishankamrata & aksi nyata non-militer" },
    pancasila: { src: "audio/materi/pancasila.mp3", dur: "6:56", title: "Ringkasan Audio · Pancasila", sub: "Sejarah, 45 butir & beda tipis pengamalan Sila 1 sampai 5" },
    uud: { src: "audio/materi/uud.mp3", dur: "7:14", title: "Ringkasan Audio · UUD 1945", sub: "Sistem presidensial, wewenang lembaga & pasal kunci" },
    nkri: { src: "audio/materi/nkri.mp3", dur: "7:45", title: "Ringkasan Audio · NKRI", sub: "6 urusan absolut pusat, otonomi daerah & wawasan nusantara" },
    bti: { src: "audio/materi/bti.mp3", dur: "6:46", title: "Ringkasan Audio · Bhinneka Tunggal Ika", sub: "Solusi inklusif konflik keberagaman & anti SARA" },
    bhs: { src: "audio/materi/bhs.mp3", dur: "7:42", title: "Ringkasan Audio · Bahasa Negara", sub: "Kalimat efektif, ide pokok, EYD V & jebakan kata baku" },
    silo: { src: "audio/materi/silo.mp3", dur: "2:18", title: "Ringkasan Audio · Silogisme", sub: "Modus ponens, tollens, rantai & jebakan kuantor" },
    induktif: { src: "audio/materi/induktif.mp3", dur: "1:53", title: "Ringkasan Audio · Penalaran Induktif", sub: "Anti over-generalisasi & cek kata ekstrem" },
    analitis: { src: "audio/materi/analitis.mp3", dur: "2:02", title: "Ringkasan Audio · Analitis", sub: "Trik jangkar, blok nempel & eliminasi cepat" },
    hitung: { src: "audio/materi/hitung.mp3", dur: "1:54", title: "Ringkasan Audio · Berhitung", sub: "Pecahan istimewa, selisih kuadrat & taksiran" },
    deret: { src: "audio/materi/deret.mp3", dur: "1:51", title: "Ringkasan Audio · Deret Angka", sub: "Urutan scan 5 pola utama dalam 30 detik" },
    banding: { src: "audio/materi/banding.mp3", dur: "1:51", title: "Ringkasan Audio · Perbandingan P vs Q", sub: "Trik 3 angka uji & jebakan akar kuadrat" },
    cerita: { src: "audio/materi/cerita.mp3", dur: "1:48", title: "Ringkasan Audio · Soal Cerita", sub: "Berbalik nilai, susul-papasan & diskon bertingkat" },
    ctabel: { src: "audio/materi/ctabel.mp3", dur: "1:34", title: "Ringkasan Audio · Soal Cerita Tabel", sub: "Baca pertanyaan dulu, cek satuan & rasio cepat" },
    figanalogi: { src: "audio/materi/figanalogi.mp3", dur: "1:39", title: "Ringkasan Audio · Figural Analogi", sub: "Bedah 1 elemen mencolok untuk gugurkan opsi" },
    figmatriks: { src: "audio/materi/figmatriks.mp3", dur: "1:36", title: "Ringkasan Audio · Penalaran Matriks", sub: "4 pola matriks 3x3 & trik pindah cek kolom" },
    figserial: { src: "audio/materi/figserial.mp3", dur: "1:25", title: "Ringkasan Audio · Figural Serial", sub: "Teknik pecah objek ganda & langkah bertingkat" },
    pel: { src: "audio/materi/pel.mp3", dur: "7:07", title: "Ringkasan Audio · Pelayanan Publik", sub: "Tangga skor 5-1, jalur prioritas, studi kasus & taat SOP" },
    jej: { src: "audio/materi/jej.mp3", dur: "6:17", title: "Ringkasan Audio · Jejaring Kerja", sub: "Kolaborasi kompak, mediasi konflik & anti hero syndrome" },
    sos: { src: "audio/materi/sos.mp3", dur: "6:16", title: "Ringkasan Audio · Sosial Budaya", sub: "Adaptif kearifan lokal, inklusif & pendekatan persuasif" },
    tik: { src: "audio/materi/tik.mp3", dur: "6:26", title: "Ringkasan Audio · Adaptasi TIK", sub: "Pro-inovasi, dampingi rekan, anti phishing & keamanan data" },
    prof: { src: "audio/materi/prof.mp3", dur: "6:21", title: "Ringkasan Audio · Profesionalisme", sub: "Skala prioritas, akui salah + solusi, anti baper & netralitas" },
    anti: { src: "audio/materi/anti.mp3", dur: "6:30", title: "Ringkasan Audio · Anti Radikalisme", sub: "Moderasi beragama, edukasi bijak, anti main hakim & jalur resmi" }
  };
  var PLAY_ICO = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5-11-6.5z"/></svg>';
  var PAUSE_ICO = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1.2"/><rect x="14" y="5" width="4" height="14" rx="1.2"/></svg>';
  var LOCK_ICO = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/></svg>';
  var SPEEDS = [1, 1.25, 1.5, 1.75];
  var audEl = null;
  var prevAudEl = null;
  var audBab = "";
  var audBarObs = null;
  var audMiniEl = null;
  var audBarInView = true;
  var audRateIdx = Math.max(0, Math.min(SPEEDS.length - 1, parseInt(lsGet("skd-aud-rate", "0"), 10) || 0));

  function isPro() {
    if (window.__skdPro && typeof window.__skdPro.isPro === "function") return window.__skdPro.isPro();
    try { return (typeof window.__pdKode === "function" && !!window.__pdKode()) || !!lsGet("pd-kode", ""); }
    catch (e) { return false; }
  }
  function openActivate() {
    if (window.__skdPro && typeof window.__skdPro.openActivate === "function") { window.__skdPro.openActivate(); return; }
    if (typeof window.__pdOpen === "function") { window.__pdOpen(); return; }
    var b = document.getElementById("pdBtn") || document.querySelector("[data-pd], .pd-btn, [data-pd-open]");
    if (b) b.click();
  }
  function getAudDone() { var o = lsJson("skd-aud-done", {}); return (o && typeof o === "object") ? o : {}; }
  function markAudDone(id) {
    var o = getAudDone();
    if (o[id]) return;
    o[id] = 1;
    lsSet("skd-aud-done", JSON.stringify(o));
  }
  function getAudPos(id) { var o = lsJson("skd-aud-pos", {}); return (o && typeof o[id] === "number") ? o[id] : 0; }
  function saveAudPos(id, sec) {
    var o = lsJson("skd-aud-pos", {});
    if (!o || typeof o !== "object") o = {};
    o[id] = Math.floor(sec || 0);
    lsSet("skd-aud-pos", JSON.stringify(o));
  }

  function curAudioId(ls) {
    if (!ls || ls.hidden) return "";
    var activeSub = ls.querySelector(".sbx-b.is-active[data-sb]");
    if (activeSub) return activeSub.getAttribute("data-sb") || "";
    if (ls.querySelector("#sbxBox")) return "";
    if (window.__les && window.__les.id) return String(window.__les.id);
    return "";
  }

  function fmtTime(sec) {
    if (!isFinite(sec) || sec < 0) return "0:00";
    var m = Math.floor(sec / 60);
    var s = Math.floor(sec % 60);
    return m + ":" + (s < 10 ? "0" : "") + s;
  }

  function hideMiniAud() {
    if (audMiniEl) audMiniEl.classList.remove("is-show");
  }
  function removeMiniAud() {
    if (audBarObs) { try { audBarObs.disconnect(); } catch (e) {} audBarObs = null; }
    if (audMiniEl) { audMiniEl.remove(); audMiniEl = null; }
  }
  function stopAudio() {
    if (audEl) { try { audEl.pause(); } catch (e) {} }
    if (prevAudEl) { try { prevAudEl.pause(); } catch (e) {} }
    hideMiniAud();
  }

  function anyOverlayOpen() {
    return !!document.querySelector("#pdOv:not([hidden]), #skdInfoOv:not([hidden]), #skdUpdOv:not([hidden]), .kp-ov.is-open, #drOv:not([hidden]), #view-tryout.is-active");
  }

  function mountAudio(ls) {
    var old = ls.querySelector("#skdAudBar");
    var matBox = ls.querySelector(".lc.materi");
    var id = matBox ? curAudioId(ls) : "";
    var cfg = id ? AUDIO_MAP[id] : null;
    if (!cfg) {
      if (old) old.remove();
      removeMiniAud();
      if (audBab && audBab !== id) { stopAudio(); audBab = ""; }
      return;
    }
    var pro = isPro();
    var unlocked = pro || id === "nas";
    var done = !!getAudDone()[id];
    var stateKey = id + ":" + (pro ? "pro" : (unlocked ? "free" : "lock")) + ":" + (done ? "1" : "0");
    if (old && old.dataset.state === stateKey) return;
    if (old) old.remove();
    removeMiniAud();
    stopAudio();
    audBab = id;

    var bar = document.createElement("div");
    bar.id = "skdAudBar";
    bar.dataset.bab = id;
    bar.dataset.state = stateKey;

    if (!unlocked) {
      bar.className = "skd-aud-bar is-locked";
      bar.innerHTML =
        '<div class="skd-aud-play is-lock" aria-hidden="true">' + LOCK_ICO + "</div>" +
        '<div class="skd-aud-mid">' +
          '<div class="skd-aud-top">' +
            '<span class="skd-aud-ttl">' + cfg.title + "</span>" +
            '<span class="skd-aud-tag">Progres Saya</span>' +
          "</div>" +
          '<div class="skd-aud-sub">' + cfg.dur + " · Buka semua 25 audio sekali bayar Rp10.000</div>" +
        "</div>" +
        '<button type="button" class="skd-aud-unlock">Buka Audio</button>';
      bar.querySelector(".skd-aud-unlock").onclick = openActivate;
      matBox.insertAdjacentElement("beforebegin", bar);
      return;
    }

    if (!audEl) {
      audEl = new Audio();
      audEl.preload = "none";
    }
    audEl.src = cfg.src + "?v=420";
    audEl.playbackRate = SPEEDS[audRateIdx];
    var savedPos = getAudPos(id);
    var posRestored = false;

    bar.className = "skd-aud-bar" + (done ? " is-done" : "");
    bar.innerHTML =
      '<button type="button" class="skd-aud-play" aria-label="Putar ringkasan audio">' + PLAY_ICO + "</button>" +
      '<div class="skd-aud-mid">' +
        '<div class="skd-aud-top">' +
          '<span class="skd-aud-ttl">' + cfg.title + "</span>" +
          (!pro && id === "nas" ? '<span class="skd-aud-free">Sampel Gratis</span>' : "") +
          (done ? '<span class="skd-aud-done">✓ Sudah didengar</span>' : "") +
          (savedPos > 3 ? '<span class="skd-aud-res" title="Lanjut dari posisi terakhir">Lanjut ' + fmtTime(savedPos) + ' <button type="button" class="skd-aud-rst" aria-label="Ulang dari 0:00" title="Ulang dari 0:00">↺</button></span>' : "") +
          '<span class="skd-aud-sub">' + cfg.sub + "</span>" +
        "</div>" +
        '<div class="skd-aud-ctrl">' +
          '<button type="button" class="skd-aud-skp" data-d="-10" aria-label="Mundur 10 detik">-10d</button>' +
          '<input type="range" class="skd-aud-seek" min="0" max="100" value="0" step="0.1" aria-label="Posisi audio">' +
          '<button type="button" class="skd-aud-skp" data-d="10" aria-label="Maju 10 detik">+10d</button>' +
          '<span class="skd-aud-tm">' + (savedPos > 3 ? fmtTime(savedPos) : "0:00") + " / " + cfg.dur + "</span>" +
        "</div>" +
      "</div>" +
      '<button type="button" class="skd-aud-spd" aria-label="Kecepatan putar">' + SPEEDS[audRateIdx] + "x</button>" +
      '<button type="button" class="skd-aud-slp" aria-label="Timer tidur audio" title="Sleep timer audio">⏱ Off</button>';

    var btnPlay = bar.querySelector(".skd-aud-play");
    var seek = bar.querySelector(".skd-aud-seek");
    var tm = bar.querySelector(".skd-aud-tm");
    var btnSpd = bar.querySelector(".skd-aud-spd");
    var btnSlp = bar.querySelector(".skd-aud-slp");
    var btnRst = bar.querySelector(".skd-aud-rst");
    var lastSaveT = 0;
    var slpOpts = [0, 15, 30], slpIdx = 0, slpTmr = 0;
    if (btnSlp) {
      btnSlp.onclick = function () {
        clearTimeout(slpTmr);
        slpIdx = (slpIdx + 1) % slpOpts.length;
        var mins = slpOpts[slpIdx];
        btnSlp.textContent = mins ? ("⏱ " + mins + "m") : "⏱ Off";
        btnSlp.classList.toggle("is-on", mins > 0);
        if (mins > 0) {
          if (typeof window.__skdToast === "function") window.__skdToast("Sleep timer aktif: audio otomatis jeda dalam " + mins + " menit.", 2400);
          slpTmr = setTimeout(function () {
            if (audEl && !audEl.paused) { try { audEl.pause(); } catch (e) {} }
            slpIdx = 0;
            btnSlp.textContent = "⏱ Off";
            btnSlp.classList.remove("is-on");
            if (typeof window.__skdToast === "function") window.__skdToast("Sleep timer selesai. Audio dijeda otomatis.", 2600);
          }, mins * 60000);
        }
      };
    }

    if (btnRst) {
      btnRst.onclick = function (ev) {
        ev.stopPropagation();
        savedPos = 0;
        posRestored = true;
        saveAudPos(id, 0);
        if (audEl) { try { audEl.currentTime = 0; } catch (e) {} }
        var resEl = bar.querySelector(".skd-aud-res");
        if (resEl) resEl.remove();
        syncTime();
      };
    }

    function setLoading(on) {
      bar.classList.toggle("is-loading", !!on);
      if (audMiniEl) audMiniEl.classList.toggle("is-loading", !!on);
    }

    /* ---- v413 #32: Mini floating sticky audio bar when main bar scrolls out of view ---- */
    audMiniEl = document.createElement("div");
    audMiniEl.id = "skdAudMini";
    audMiniEl.className = "skd-aud-mini";
    audMiniEl.setAttribute("role", "region");
    audMiniEl.setAttribute("aria-label", "Pemutar audio mini");
    var shortTitle = cfg.title.replace(/^Ringkasan Audio\s*·\s*/i, "");
    audMiniEl.innerHTML =
      '<div class="skd-am-prog"><i></i></div>' +
      '<button type="button" class="skd-am-play" aria-label="Putar atau jeda">' + PLAY_ICO + "</button>" +
      '<div class="skd-am-info"><b class="skd-am-ttl">' + shortTitle + '</b><span class="skd-am-tm">0:00 / ' + cfg.dur + "</span></div>" +
      '<button type="button" class="skd-am-skp" data-d="-10" aria-label="Mundur 10 detik">-10d</button>' +
      '<button type="button" class="skd-am-skp" data-d="10" aria-label="Maju 10 detik">+10d</button>' +
      '<button type="button" class="skd-am-spd" aria-label="Kecepatan putar">' + SPEEDS[audRateIdx] + "x</button>" +
      '<button type="button" class="skd-am-close" aria-label="Tutup pemutar mini">&times;</button>';
    document.body.appendChild(audMiniEl);
    var mPlay = audMiniEl.querySelector(".skd-am-play");
    var mTm = audMiniEl.querySelector(".skd-am-tm");
    var mProg = audMiniEl.querySelector(".skd-am-prog > i");
    var mSpd = audMiniEl.querySelector(".skd-am-spd");
    var mDismissed = false;
    audBarInView = true;

    function syncMiniVis() {
      if (!audMiniEl || !audEl) return;
      var active = (!audEl.paused && !audEl.ended) || (audEl.currentTime > 1 && !audEl.ended && !mDismissed);
      var show = !audBarInView && active && !anyOverlayOpen() && !ls.hidden;
      audMiniEl.classList.toggle("is-show", !!show);
    }

    if ("IntersectionObserver" in window) {
      audBarObs = new IntersectionObserver(function (entries) {
        if (!entries || !entries.length) return;
        audBarInView = entries[0].isIntersecting;
        syncMiniVis();
      }, { threshold: 0.1 });
      audBarObs.observe(bar);
    }

    function syncUI() {
      var playing = audEl && !audEl.paused && !audEl.ended;
      btnPlay.innerHTML = playing ? PAUSE_ICO : PLAY_ICO;
      btnPlay.setAttribute("aria-label", playing ? "Jeda ringkasan audio" : "Putar ringkasan audio");
      bar.classList.toggle("is-playing", !!playing);
      if (mPlay) {
        mPlay.innerHTML = playing ? PAUSE_ICO : PLAY_ICO;
        audMiniEl.classList.toggle("is-playing", !!playing);
      }
      if (playing) mDismissed = false;
      syncMiniVis();
    }

    function markBarDone() {
      markAudDone(id);
      bar.classList.add("is-done");
      if (bar.dataset.state) bar.dataset.state = bar.dataset.state.replace(/:0$/, ":1");
      var top = bar.querySelector(".skd-aud-top");
      if (top && !top.querySelector(".skd-aud-done")) {
        var sp = document.createElement("span");
        sp.className = "skd-aud-done";
        sp.textContent = "✓ Sudah didengar";
        var sub = top.querySelector(".skd-aud-sub");
        if (sub) top.insertBefore(sp, sub);
        else top.appendChild(sp);
      }
    }

    function syncTime() {
      if (!audEl) return;
      var dur = audEl.duration;
      var cur = audEl.currentTime || 0;
      var pct = 0;
      if (isFinite(dur) && dur > 0) {
        pct = Math.max(0, Math.min(100, (cur / dur) * 100));
        seek.value = String(pct);
        seek.style.setProperty("--p", pct.toFixed(2) + "%");
        var txt = fmtTime(cur) + " / " + fmtTime(dur);
        tm.textContent = txt;
        if (mTm) mTm.textContent = txt;
        if (mProg) mProg.style.width = pct.toFixed(2) + "%";
        if (cur / dur >= 0.85 && !bar.classList.contains("is-done")) {
          markBarDone();
        }
      } else {
        seek.style.setProperty("--p", "0%");
        var txt0 = fmtTime(cur) + " / " + cfg.dur;
        tm.textContent = txt0;
        if (mTm) mTm.textContent = txt0;
      }
      var now = Date.now();
      if (now - lastSaveT > 3000 && cur > 2) {
        lastSaveT = now;
        saveAudPos(id, cur);
      }
    }

    audEl.onloadedmetadata = function () {
      if (!posRestored && savedPos > 3 && isFinite(audEl.duration) && savedPos < audEl.duration - 4) {
        posRestored = true;
        try { audEl.currentTime = savedPos; } catch (e) {}
      }
      syncTime();
    };
    audEl.ondurationchange = syncTime;
    audEl.ontimeupdate = syncTime;
    audEl.onwaiting = function () { if (audEl && !audEl.paused) setLoading(true); };
    audEl.onplaying = function () { setLoading(false); syncUI(); };
    audEl.oncanplay = function () { setLoading(false); };
    audEl.onerror = function () { setLoading(false); syncUI(); };
    audEl.onplay = function () { if (audEl && audEl.readyState < 3) setLoading(true); syncUI(); };
    audEl.onpause = function () { setLoading(false); syncUI(); };
    audEl.onended = function () {
      markBarDone();
      saveAudPos(id, 0);
      syncUI();
      if (audEl) audEl.currentTime = 0;
      syncTime();
      hideMiniAud();
    };

    function togglePlay() {
      if (!audEl) return;
      if (audEl.paused) {
        if (prevAudEl) { try { prevAudEl.pause(); } catch (e) {} }
        audEl.playbackRate = SPEEDS[audRateIdx];
        var p = audEl.play();
        if (p && typeof p.catch === "function") p.catch(function () {});
      } else {
        audEl.pause();
      }
    }
    function doSkip(delta) {
      if (!audEl) return;
      var dur = isFinite(audEl.duration) ? audEl.duration : 999;
      audEl.currentTime = Math.max(0, Math.min(dur, (audEl.currentTime || 0) + delta));
      syncTime();
    }
    function cycleSpd() {
      audRateIdx = (audRateIdx + 1) % SPEEDS.length;
      lsSet("skd-aud-rate", String(audRateIdx));
      if (audEl) audEl.playbackRate = SPEEDS[audRateIdx];
      var lbl = SPEEDS[audRateIdx] + "x";
      btnSpd.textContent = lbl;
      if (mSpd) mSpd.textContent = lbl;
    }

    btnPlay.onclick = togglePlay;
    if (mPlay) mPlay.onclick = togglePlay;
    bar.querySelectorAll(".skd-aud-skp").forEach(function (sb) {
      sb.onclick = function () { doSkip(Number(sb.getAttribute("data-d")) || 0); };
    });
    audMiniEl.querySelectorAll(".skd-am-skp").forEach(function (sb) {
      sb.onclick = function () { doSkip(Number(sb.getAttribute("data-d")) || 0); };
    });
    audMiniEl.querySelector(".skd-am-close").onclick = function () {
      mDismissed = true;
      if (audEl && !audEl.paused) audEl.pause();
      hideMiniAud();
    };

    seek.oninput = function () {
      if (!audEl || !isFinite(audEl.duration) || !audEl.duration) return;
      audEl.currentTime = (Number(seek.value) / 100) * audEl.duration;
      syncTime();
    };

    btnSpd.onclick = cycleSpd;
    if (mSpd) mSpd.onclick = cycleSpd;

    matBox.insertAdjacentElement("beforebegin", bar);
  }

  /* Hydrate custom audio preview player inside locked Progres Saya (.skd-aud-prev-slot) */
  function mountPreviewAudio() {
    var vp = document.getElementById("view-progres");
    if (!vp || !vp.classList.contains("is-active")) {
      if (prevAudEl) { try { prevAudEl.pause(); } catch (e) {} }
      return;
    }
    var slot = vp.querySelector(".skd-aud-prev-slot");
    if (!slot || slot.dataset.wired === "1") return;
    slot.dataset.wired = "1";
    var id = slot.getAttribute("data-aud-id") || "nas";
    var cfg = AUDIO_MAP[id] || AUDIO_MAP.nas;
    if (!prevAudEl) {
      prevAudEl = new Audio();
      prevAudEl.preload = "none";
    }
    prevAudEl.src = cfg.src + "?v=420";
    prevAudEl.playbackRate = SPEEDS[audRateIdx];
    slot.innerHTML =
      '<div class="skd-aud-bar" style="margin:8px 0">' +
        '<button type="button" class="skd-aud-play" aria-label="Putar sampel audio">' + PLAY_ICO + "</button>" +
        '<div class="skd-aud-mid">' +
          '<div class="skd-aud-top"><span class="skd-aud-ttl">Nasionalisme (' + cfg.dur + ')</span></div>' +
          '<div class="skd-aud-ctrl">' +
            '<input type="range" class="skd-aud-seek" min="0" max="100" value="0" step="0.1" aria-label="Posisi sampel audio">' +
            '<span class="skd-aud-tm">0:00 / ' + cfg.dur + "</span>" +
          "</div>" +
        "</div>" +
        '<button type="button" class="skd-aud-spd" aria-label="Kecepatan putar">' + SPEEDS[audRateIdx] + "x</button>" +
      "</div>";
    var bar = slot.querySelector(".skd-aud-bar");
    var btnPlay = slot.querySelector(".skd-aud-play");
    var seek = slot.querySelector(".skd-aud-seek");
    var tm = slot.querySelector(".skd-aud-tm");
    var btnSpd = slot.querySelector(".skd-aud-spd");
    function pSyncUI() {
      var on = prevAudEl && !prevAudEl.paused && !prevAudEl.ended;
      btnPlay.innerHTML = on ? PAUSE_ICO : PLAY_ICO;
      bar.classList.toggle("is-playing", !!on);
    }
    function pSyncTime() {
      if (!prevAudEl) return;
      var d = prevAudEl.duration, c = prevAudEl.currentTime || 0;
      if (isFinite(d) && d > 0) {
        var pct = Math.max(0, Math.min(100, (c / d) * 100));
        seek.value = String(pct);
        seek.style.setProperty("--p", pct.toFixed(2) + "%");
        tm.textContent = fmtTime(c) + " / " + fmtTime(d);
      } else {
        seek.style.setProperty("--p", "0%");
        tm.textContent = fmtTime(c) + " / " + cfg.dur;
      }
    }
    prevAudEl.onloadedmetadata = pSyncTime;
    prevAudEl.ondurationchange = pSyncTime;
    prevAudEl.ontimeupdate = pSyncTime;
    prevAudEl.onplay = pSyncUI;
    prevAudEl.onpause = pSyncUI;
    prevAudEl.onended = function () { pSyncUI(); if (prevAudEl) prevAudEl.currentTime = 0; pSyncTime(); };
    btnPlay.onclick = function () {
      if (!prevAudEl) return;
      if (prevAudEl.paused) {
        if (audEl) { try { audEl.pause(); } catch (e) {} }
        prevAudEl.playbackRate = SPEEDS[audRateIdx];
        var p = prevAudEl.play();
        if (p && typeof p.catch === "function") p.catch(function () {});
      } else {
        prevAudEl.pause();
      }
    };
    seek.oninput = function () {
      if (!prevAudEl || !isFinite(prevAudEl.duration) || !prevAudEl.duration) return;
      prevAudEl.currentTime = (Number(seek.value) / 100) * prevAudEl.duration;
      pSyncTime();
    };
    btnSpd.onclick = function () {
      audRateIdx = (audRateIdx + 1) % SPEEDS.length;
      lsSet("skd-aud-rate", String(audRateIdx));
      if (prevAudEl) prevAudEl.playbackRate = SPEEDS[audRateIdx];
      btnSpd.textContent = SPEEDS[audRateIdx] + "x";
    };
  }

  function mountHl() {
    if (anyOverlayOpen()) stopAudio();
    mountPreviewAudio();
    var ls = document.getElementById("lesson");
    if (!ls || ls.hidden) { hideHlPop(); removeMiniAud(); if (audEl) { try { audEl.pause(); } catch (e) {} } return; }
    var bab = curBabKey();
    if (!bab) return;
    if (ls.dataset.hlBab !== bab) {
      ls.dataset.hlBab = bab;
      applyHighlightsForBab(bab);
    }
    syncHlChip(bab);
    mountAudio(ls);
    upgradeInlineMcLists(ls);
  }

  var moTimer = 0;
  function schedMount() {
    if (moTimer) return;
    moTimer = setTimeout(function () { moTimer = 0; mountHl(); }, 95);
  }

  /* ---- v402: Interactive Click-to-Answer untuk semua Contoh Soal (.anx .anx-o > i) ---- */
  function findNextDetails(oWrap) {
    var el = oWrap && oWrap.nextElementSibling;
    while (el) {
      if (el.tagName === "DETAILS" && el.classList.contains("anx-d")) return el;
      if (el.classList && el.classList.contains("anx-o")) break;
      el = el.nextElementSibling;
    }
    var par = oWrap && oWrap.closest(".anx");
    return par ? par.querySelector("details.anx-d") : null;
  }

  function parseCorrectKey(det) {
    if (!det) return "";
    var aEl = det.querySelector(".anx-a, .jw") || det;
    var txt = (aEl.textContent || "").trim();
    var m = /(?:Jawaban|Kunci|Opsi|Pilihan|Skor\s*5)[^A-E]{0,20}\b([A-E])\b/i.exec(txt);
    if (m) return m[1].toUpperCase();
    var st = aEl.querySelector("strong, b");
    if (st) {
      var m2 = /\b([A-E])\b/.exec(st.textContent || "");
      if (m2) return m2[1].toUpperCase();
    }
    return "";
  }

  /* ---- v450: Upgrade seluruh <ol> pilihan ganda inline di 25 bab jadi opsi A-E interaktif ---- */
  function findMcDetails(ol) {
    var el = ol && ol.nextElementSibling;
    while (el) {
      if (el.tagName === "DETAILS") {
        var sm = el.querySelector("summary");
        if (sm && /jawaban|pembahasan|kunci|cek|coret/i.test(sm.textContent || "")) return el;
      }
      if (el.tagName === "OL" || /^H[1-6]$/.test(el.tagName)) break;
      el = el.nextElementSibling;
    }
    var card = ol && ol.closest(".cs, .mq, .vn-c, .venn, .card, article");
    if (card) {
      var d = card.querySelector("details");
      if (d) {
        var sm2 = d.querySelector("summary");
        if (sm2 && /jawaban|pembahasan|kunci|cek|coret/i.test(sm2.textContent || "")) return d;
      }
    }
    return null;
  }

  function upgradeInlineMcLists(ls) {
    if (!ls) return;
    var LETS = "ABCDE";
    var lists = ls.querySelectorAll(".lc.materi ol:not([data-skd-mc]):not(.tiu-sbs-ol):not(.ex-o)");
    lists.forEach(function (ol) {
      var lis = [];
      for (var i = 0; i < ol.children.length; i++) {
        if (ol.children[i].tagName === "LI") lis.push(ol.children[i]);
      }
      if (lis.length < 4 || lis.length > 5) return;
      var det = findMcDetails(ol);
      if (!det && !ol.closest(".cs")) return;
      ol.setAttribute("data-skd-mc", "1");
      ol.classList.add("skd-mc-ol");
      lis.forEach(function (li, idx) {
        var k = LETS[idx];
        var raw = li.innerHTML.trim().replace(/^(?:<b>\s*)?[A-Ea-e][.)]\s*(?:<\/b>\s*)?/, "");
        li.innerHTML = '<span class="skd-mc-let" aria-hidden="true">' + k + '</span><span class="skd-mc-tx">' + raw + '</span>';
        li.setAttribute("data-k", k);
        li.setAttribute("role", "button");
        li.setAttribute("tabindex", "0");
      });
    });
  }

  function handleMcPick(liEl) {
    var ol = liEl && liEl.closest(".skd-mc-ol");
    if (!ol || ol.classList.contains("is-done")) return;
    var picked = (liEl.getAttribute("data-k") || "").toUpperCase();
    if (!picked) return;
    var det = findMcDetails(ol);
    var ans = parseCorrectKey(det);
    ol.classList.add("is-done");
    ol.querySelectorAll(":scope > li").forEach(function (it) {
      var k = (it.getAttribute("data-k") || "").toUpperCase();
      it.classList.remove("is-ok", "is-no", "is-pick");
      if (ans) {
        if (k === ans) {
          it.classList.add("is-ok");
          it.setAttribute("data-tag", k === picked ? "Tepat" : "Kunci");
        } else if (k === picked) {
          it.classList.add("is-no");
          it.setAttribute("data-tag", "Pilihan lu");
        }
      } else if (k === picked) {
        it.classList.add("is-pick");
      }
    });
    if (det) det.open = true;
  }

  function handleAnxPick(optEl) {
    var wrap = optEl && optEl.closest(".anx-o");
    if (!wrap || wrap.classList.contains("is-done")) return;
    var em = optEl.querySelector("em");
    var picked = em ? (em.textContent || "").replace(/[^A-Ea-e]/g, "").toUpperCase() : "";
    if (!picked) return;

    var det = findNextDetails(wrap);
    var ans = parseCorrectKey(det);
    wrap.classList.add("is-done");

    var opts = wrap.querySelectorAll(":scope > i");
    opts.forEach(function (it) {
      var e = it.querySelector("em");
      var k = e ? (e.textContent || "").replace(/[^A-Ea-e]/g, "").toUpperCase() : "";
      it.classList.remove("is-ok", "is-no", "is-pick");
      if (ans) {
        if (k === ans) {
          it.classList.add("is-ok");
          it.setAttribute("data-tag", k === picked ? "Tepat" : "Kunci");
        } else if (k === picked) {
          it.classList.add("is-no");
          it.setAttribute("data-tag", "Pilihan lu");
        }
      } else if (k === picked) {
        it.classList.add("is-pick");
      }
    });

    if (det) det.open = true;
  }

  document.addEventListener("click", function (ev) {
    var opt = ev.target && ev.target.closest && ev.target.closest("#lesson .anx .anx-o > i");
    if (opt) { ev.preventDefault(); handleAnxPick(opt); return; }
    var mcOpt = ev.target && ev.target.closest && ev.target.closest("#lesson .skd-mc-ol > li");
    if (mcOpt) { ev.preventDefault(); handleMcPick(mcOpt); }
  });
  document.addEventListener("keydown", function (ev) {
    if (ev.key !== "Enter" && ev.key !== " ") return;
    var mcOpt = ev.target && ev.target.closest && ev.target.closest("#lesson .skd-mc-ol > li");
    if (mcOpt) { ev.preventDefault(); handleMcPick(mcOpt); }
  });

  function init() {
    mountHl();
    window.addEventListener("skd-pd-change", schedMount);
    var obs = new MutationObserver(schedMount);
    var ls = document.getElementById("lesson");
    if (ls) obs.observe(ls, { childList: true, subtree: true, attributes: true, attributeFilter: ["hidden"] });
    else obs.observe(document.body, { childList: true, subtree: true });
    var vt = document.getElementById("view-tryout");
    if (vt) obs.observe(vt, { attributes: true, attributeFilter: ["class"] });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
