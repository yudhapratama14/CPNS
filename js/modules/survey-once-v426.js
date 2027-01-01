/* ==========================================================================
   survey-once-v426.js - Survei Singkat 1x Muncul Saku CPNS (v428 Interactive)
   Muncul 1 kali per perangkat setelah user aktif ~90 detik (tidak mengganggu
   Tryout/Drilling/modal lain). Hasil terkirim ke SAKU_ENDPOINT (kat: Survei).
   ========================================================================== */
(function () {
  "use strict";
  if (window.__skdSurveyOnce426) return;
  window.__skdSurveyOnce426 = true;

  var LS_STATE = "skd-survey-v426";
  var LS_NEW_PROG = "skd-survey-v426-new";
  var DELAY_MS = 90000;

  function lsGet(k, d) { try { var v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function lsJson(k, fb) { try { var v = lsGet(k, ""); return v ? JSON.parse(v) : fb; } catch (e) { return fb; } }

  function shouldShowAuto() {
    var st = lsGet(LS_STATE, "");
    if (st === "done" || st === "skip" || st === "new_wait") return false;
    if (st.indexOf("later:") === 0) {
      var ts = parseInt(st.slice(6), 10) || 0;
      if (Date.now() - ts < 24 * 3600 * 1000) return false;
    }
    return true;
  }

  function isBusyNow() {
    if (document.querySelector("#arT")) return true;
    if (document.querySelector(".ob-ov, #skdDrillOv:not([hidden]), #pdOv:not([hidden]), #skdBmOv:not([hidden]), #skdUpdOv:not([hidden]), #skdInfoOv:not([hidden]), .kp-ov.is-open, .sg-ov.is-open, #skdAdmOv:not([hidden])")) return true;
    return false;
  }

  function getDevId() {
    var existing = lsGet("rk-dev", "") || lsGet("skd-dev-id", "");
    if (/^[a-z0-9]{8,40}$/i.test(existing)) return existing;
    var d = "sv" + (Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2)).replace(/[^a-z0-9]/gi, "").slice(0, 14);
    lsSet("skd-dev-id", d);
    return d;
  }

  var Q2_OPTS = [
    "Materi & Coret-coretan",
    "Audio Ringkasan (7 menit)",
    "Latihan Soal per Bab",
    "Drilling Harian",
    "Tryout CAT 110 Soal",
    "Glosarium / Soal Tersimpan"
  ];
  var Q3_OPTS = [
    "Perbanyak soal HOTS & pembahasan",
    "Tampilan / UI di HP",
    "Kecepatan / performa web",
    "Fitur latihan / tryout",
    "Lainnya"
  ];
  var Q4_OPTS = ["HP Android", "iPhone (iOS)", "Tablet / iPad", "Laptop / PC"];
  var MOODS = {
    0: { ic: "✨", tx: "Pilih 1 sampai 5 bintang di atas" },
    1: { ic: "🙏", tx: "Waduh, kasih tahu apa yang kurang ya!" },
    2: { ic: "🛠️", tx: "Siap, masih banyak yang perlu kami benahi" },
    3: { ic: "🙂", tx: "Lumayan! Bantu kami bikin jadi makin mantap" },
    4: { ic: "😄", tx: "Mantap! Semoga makin siap tembus SKD" },
    5: { ic: "🔥", tx: "Gokil! Gas terus sampai NIP di tangan!" }
  };

  var SVG_STICK_OLD =
    '<svg class="skd-sv-stk" viewBox="0 0 64 64" width="52" height="52" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="28" cy="17" r="8" fill="#FFFFFF" stroke="#102C52"/>' +
      '<circle cx="25.5" cy="16" r="1.2" fill="#102C52" stroke="none"/>' +
      '<circle cx="30.5" cy="16" r="1.2" fill="#102C52" stroke="none"/>' +
      '<path d="M25.2 19.6c1.5 1.5 4.1 1.5 5.6 0" stroke="#102C52" stroke-width="2"/>' +
      '<path d="M28 25v17" stroke="#102C52"/>' +
      '<path d="M28 42l-7 13M28 42l7 13" stroke="#102C52"/>' +
      '<path d="M28 30l-9 7" stroke="#102C52"/>' +
      '<g class="skd-sv-arm-ok">' +
        '<path d="M28 30l12-4" stroke="#102C52"/>' +
        '<circle cx="47" cy="23" r="9.5" fill="#16A34A" stroke="#102C52" stroke-width="2.2"/>' +
        '<path d="M43 23.2l2.6 2.6 5.2-5.4" stroke="#FFFFFF" stroke-width="2.6"/>' +
      '</g>' +
    '</svg>';

  var SVG_STICK_NEW =
    '<svg class="skd-sv-stk" viewBox="0 0 64 64" width="52" height="52" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="30" cy="17" r="8" fill="#FFFFFF" stroke="#102C52"/>' +
      '<circle cx="27.5" cy="16" r="1.2" fill="#102C52" stroke="none"/>' +
      '<circle cx="32.5" cy="16" r="1.2" fill="#102C52" stroke="none"/>' +
      '<path d="M27.2 19.6c1.5 1.6 4.1 1.6 5.6 0" stroke="#102C52" stroke-width="2"/>' +
      '<path d="M30 25v17" stroke="#102C52"/>' +
      '<path d="M30 42l-7 13M30 42l7 13" stroke="#102C52"/>' +
      '<path d="M30 31l-9 6" stroke="#102C52"/>' +
      '<g class="skd-sv-arm-wave">' +
        '<path d="M30 30l12-10" stroke="#102C52"/>' +
        '<path d="M45 14c2.2 1.2 3.2 3.2 3 5.5" stroke="#D97706" stroke-width="2"/>' +
        '<path d="M49 12c2.8 1.6 4.2 4.2 3.8 7.2" stroke="#F59E0B" stroke-width="1.8"/>' +
      '</g>' +
    '</svg>';

  var SVG_STICK_HEAD =
    '<svg class="skd-sv-stk-mini" viewBox="0 0 40 40" width="28" height="28" fill="none" stroke="#102C52" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="20" cy="14" r="7.5" fill="#FFFFFF"/>' +
      '<circle cx="17.6" cy="13.2" r="1.1" fill="#102C52" stroke="none"/>' +
      '<circle cx="22.4" cy="13.2" r="1.1" fill="#102C52" stroke="none"/>' +
      '<path d="M17.4 16.5c1.4 1.4 3.8 1.4 5.2 0" stroke-width="2"/>' +
      '<path d="M20 21.5v10.5M20 25l-7 4M20 25l7-4"/>' +
    '</svg>';

  var ov = null;
  var curPreview = false;

  function openSurveyModal(isPreview) {
    curPreview = !!isPreview;
    if (!ov) {
      ov = document.createElement("div");
      ov.id = "skdSurvOv";
      ov.className = "skd-sv-ov";
      ov.hidden = true;
      ov.setAttribute("role", "dialog");
      ov.setAttribute("aria-modal", "true");
      ov.setAttribute("aria-label", "Survei Singkat Saku CPNS");
      document.body.appendChild(ov);
    }

    var rating = 0;
    var q2Sel = {};
    var q3Sel = "";
    var ua = navigator.userAgent || "";
    var isIpad = /ipad/i.test(ua) || (/macintosh/i.test(ua) && (navigator.maxTouchPoints || 0) > 1);
    var isAndTab = /android/i.test(ua) && !/mobile/i.test(ua);
    var q4Sel = (isIpad || isAndTab)
      ? "Tablet / iPad"
      : (/iphone|ipod/i.test(ua) ? "iPhone (iOS)" : (/android/i.test(ua) ? "HP Android" : "Laptop / PC"));

    var isReadyAfterTry = lsGet(LS_STATE, "") === "new_ready";

    ov.innerHTML =
      '<div class="skd-sv-card">' +
        '<div class="skd-sv-prog" aria-hidden="true"><i id="skdSvProg"></i></div>' +
        '<div class="skd-sv-hd">' +
          '<div class="skd-sv-hd-l">' +
            '<span class="skd-sv-badge" id="skdSvMoodIc" aria-hidden="true">' + SVG_STICK_HEAD + '</span>' +
            '<div><b>Survei Singkat <span class="skd-sv-pill">20 detik</span></b><small>Sekali isi saja · bantu kami bikin Saku CPNS makin enak</small></div>' +
          "</div>" +
          (curPreview ? '<button type="button" class="skd-sv-x" aria-label="Tutup">&times;</button>' : "") +
        "</div>" +
        '<div class="skd-sv-body">' +
          (isReadyAfterTry ? "" :
            '<div class="skd-sv-gate" id="skdSvGate">' +
              '<span class="skd-sv-gate-tag">Langkah 1 dari 2</span>' +
              '<b>Sudah pernah coba Saku CPNS sebelumnya?</b>' +
              '<p>Pilih sesuai kondisimu sekarang ya, biar masukan yang masuk benar-benar sesuai pengalaman belajar.</p>' +
              '<div class="skd-sv-gate-grid">' +
                '<button type="button" class="skd-sv-gate-b is-old" data-pick-who="old">' +
                  '<span class="skd-sv-gate-ic is-old" aria-hidden="true">' + SVG_STICK_OLD + '</span>' +
                  '<span class="skd-sv-gate-tx">' +
                    '<strong>Sudah pernah pakai</strong>' +
                    '<small>Sudah coba materi, latihan, atau tryout. Lanjut isi survei 20 detik.</small>' +
                  '</span>' +
                  '<span class="skd-sv-gate-arr" aria-hidden="true">→</span>' +
                '</button>' +
                '<button type="button" class="skd-sv-gate-b is-new" data-pick-who="new">' +
                  '<span class="skd-sv-gate-ic is-new" aria-hidden="true">' + SVG_STICK_NEW + '</span>' +
                  '<span class="skd-sv-gate-tx">' +
                    '<strong>Baru pertama kali buka</strong>' +
                    '<small>Belum sempat coba fiturnya. Coba belajar dulu, survei menyusul nanti.</small>' +
                  '</span>' +
                  '<span class="skd-sv-gate-arr" aria-hidden="true">→</span>' +
                '</button>' +
              '</div>' +
            '</div>' +
            '<div class="skd-sv-who" id="skdSvWho" role="tablist" aria-label="Status pengguna" hidden>' +
              '<button type="button" class="skd-sv-who-b" data-who="old" aria-selected="false">Sudah pernah pakai</button>' +
              '<button type="button" class="skd-sv-who-b" data-who="new" aria-selected="false">Baru pertama kali buka</button>' +
            '</div>') +
          '<div class="skd-sv-newbox" id="skdSvNewBox" hidden>' +
            '<div class="skd-sv-newic-wrap" aria-hidden="true">' + SVG_STICK_NEW + '</div>' +
            '<b>Selamat datang di Saku CPNS!</b>' +
            '<p>Cobain dulu aja biar lebih enak ngasih masukan. Nanti survei ini bakal muncul lagi otomatis setelah kamu selesai:</p>' +
            '<div class="skd-sv-missions">' +
              '<span><i>1</i> Baca 1 bab materi</span>' +
              '<span><i>2</i> Kerjakan 1 latihan soal</span>' +
            '</div>' +
            '<button type="button" class="skd-sv-done-btn skd-sv-cta-bounce" id="skdSvNewGo">Oke, Mulai Belajar Dulu →</button>' +
          '</div>' +
          '<div id="skdSvFormWrap"' + (isReadyAfterTry ? "" : " hidden") + '>' +
          '<div class="skd-sv-q" style="--d:0">' +
            '<label class="skd-sv-lbl">1. Seberapa membantu Saku CPNS buat persiapan SKD 2026? <em>*</em></label>' +
            '<div class="skd-sv-stars" role="radiogroup" aria-label="Penilaian 1 sampai 5">' +
              [1, 2, 3, 4, 5].map(function (n) {
                return '<button type="button" class="skd-sv-star" data-r="' + n + '" aria-label="Nilai ' + n + ' dari 5"><span class="skd-sv-si">★</span><small>' + n + "</small></button>";
              }).join("") +
            "</div>" +
            '<div class="skd-sv-mood" id="skdSvMoodTx">' + MOODS[0].tx + "</div>" +
          "</div>" +
          '<div class="skd-sv-q" style="--d:1">' +
            '<label class="skd-sv-lbl">2. Fitur apa yang paling sering kamu pakai? <small>(boleh lebih dari satu)</small></label>' +
            '<div class="skd-sv-chips">' +
              Q2_OPTS.map(function (t) {
                return '<button type="button" class="skd-sv-chip" data-q2="' + t + '"><i class="skd-sv-ck" aria-hidden="true">✓</i><span>' + t + "</span></button>";
              }).join("") +
            "</div>" +
          "</div>" +
          '<div class="skd-sv-q" style="--d:2">' +
            '<label class="skd-sv-lbl">3. Bagian mana yang paling perlu ditingkatkan sekarang?</label>' +
            '<div class="skd-sv-chips">' +
              Q3_OPTS.map(function (t) {
                return '<button type="button" class="skd-sv-chip" data-q3="' + t + '"><i class="skd-sv-ck" aria-hidden="true">✓</i><span>' + t + "</span></button>";
              }).join("") +
            "</div>" +
          "</div>" +
          '<div class="skd-sv-q" style="--d:3">' +
            '<label class="skd-sv-lbl">4. Paling sering buka Saku CPNS lewat perangkat apa?</label>' +
            '<div class="skd-sv-chips">' +
              Q4_OPTS.map(function (t) {
                return '<button type="button" class="skd-sv-chip' + (q4Sel === t ? " is-on" : "") + '" data-q4="' + t + '"><i class="skd-sv-ck" aria-hidden="true">✓</i><span>' + t + "</span></button>";
              }).join("") +
            "</div>" +
          "</div>" +
          '<div class="skd-sv-q" style="--d:4">' +
            '<div class="skd-sv-lrow"><label class="skd-sv-lbl" for="skdSvTxt">5. Satu saran jujur buat Saku CPNS? <span class="skd-sv-req">*</span></label><span class="skd-sv-cnt" id="skdSvCnt">0/320</span></div>' +
            '<textarea id="skdSvTxt" class="skd-sv-ta" rows="2" maxlength="320" required placeholder="Tulis singkat aja, misal soal/fitur yang kamu butuhin..."></textarea>' +
          "</div>" +
          '<div id="skdSvErr" class="skd-sv-err" role="alert" hidden></div>' +
          '</div>' +
        "</div>" +
        '<div class="skd-sv-ft"' + (isReadyAfterTry ? "" : ' style="display:none"') + '>' +
          '<span style="font-size:12px;color:var(--mut,#64748B)">Sekali isi saja · tidak muncul lagi setelah dikirim</span>' +
          '<button type="button" id="skdSvSend" class="skd-sv-send"><span>Kirim Survei</span><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 5 7 7-7 7"/></svg></button>' +
        "</div>" +
      "</div>";

    ov.hidden = false;
    requestAnimationFrame(function () { ov.classList.add("is-in"); });

    var progEl = ov.querySelector("#skdSvProg");
    var moodIc = ov.querySelector("#skdSvMoodIc");
    var moodTx = ov.querySelector("#skdSvMoodTx");
    var ta = ov.querySelector("#skdSvTxt");
    var cntEl = ov.querySelector("#skdSvCnt");

    var gateEl = ov.querySelector("#skdSvGate");
    var whoWrap = ov.querySelector("#skdSvWho");
    var formWrap = ov.querySelector("#skdSvFormWrap");
    var newBox = ov.querySelector("#skdSvNewBox");
    var ftEl = ov.querySelector(".skd-sv-ft");
    var chosenWho = isReadyAfterTry ? "old" : "";

    function updateProgress() {
      if (!chosenWho || chosenWho === "new") {
        if (progEl) progEl.style.width = "0%";
        return;
      }
      var done = 0;
      if (rating > 0) done += 35;
      if (Object.keys(q2Sel).length > 0) done += 25;
      if (q3Sel) done += 25;
      if (q4Sel) done += 10;
      if (ta && ta.value.trim().length > 0) done += 5;
      if (progEl) progEl.style.width = Math.min(100, done) + "%";
    }
    updateProgress();

    function closePreview() {
      ov.classList.remove("is-in");
      setTimeout(function () { if (ov) ov.hidden = true; }, 180);
    }

    var xBtn = ov.querySelector(".skd-sv-x");
    if (xBtn) xBtn.onclick = closePreview;
    ov.onclick = function (ev) { if (curPreview && ev.target === ov) closePreview(); };

    function selectWho(mode) {
      chosenWho = mode;
      var isNew = mode === "new";
      if (gateEl) gateEl.hidden = true;
      if (whoWrap) whoWrap.hidden = false;
      ov.querySelectorAll(".skd-sv-who-b").forEach(function (x) {
        var on = x.getAttribute("data-who") === mode;
        x.classList.toggle("is-on", on);
        x.setAttribute("aria-selected", on ? "true" : "false");
      });
      if (formWrap) formWrap.hidden = isNew;
      if (newBox) newBox.hidden = !isNew;
      if (ftEl) ftEl.style.display = isNew ? "none" : "";
      updateProgress();
    }

    ov.querySelectorAll("[data-pick-who]").forEach(function (gb) {
      gb.onclick = function () { selectWho(gb.getAttribute("data-pick-who")); };
    });
    ov.querySelectorAll(".skd-sv-who-b").forEach(function (wb) {
      wb.onclick = function () { selectWho(wb.getAttribute("data-who")); };
    });
    var newGoBtn = ov.querySelector("#skdSvNewGo");
    if (newGoBtn) {
      newGoBtn.onclick = function () {
        lsSet(LS_STATE, "new_wait");
        lsSet(LS_NEW_PROG, JSON.stringify({ m: 0, q: 0, at: Date.now() }));
        closePreview();
        if (typeof window.__skdToast === "function") {
          window.__skdToast("Sip! Cobain 1 materi + 1 latihan soal dulu ya, semangat belajar!", 3200);
        }
      };
    }

    var stars = ov.querySelectorAll("[data-r]");
    function paintStars(val, isHover) {
      stars.forEach(function (x) {
        var n = Number(x.getAttribute("data-r"));
        x.classList.toggle("is-on", !isHover && n <= rating);
        x.classList.toggle("is-hov", isHover && n <= val);
      });
    }
    stars.forEach(function (b) {
      var n = Number(b.getAttribute("data-r")) || 0;
      b.onmouseenter = function () { paintStars(n, true); };
      b.onmouseleave = function () { paintStars(0, false); };
      b.onclick = function () {
        rating = n;
        paintStars(0, false);
        b.classList.remove("is-pop");
        void b.offsetWidth;
        b.classList.add("is-pop");
        var m = MOODS[rating] || MOODS[0];
        if (moodIc) {
          moodIc.textContent = m.ic;
          moodIc.classList.remove("is-pop");
          void moodIc.offsetWidth;
          moodIc.classList.add("is-pop");
        }
        if (moodTx) {
          moodTx.textContent = m.tx;
          moodTx.classList.add("is-lit");
        }
        var err = ov.querySelector("#skdSvErr");
        if (err) err.hidden = true;
        updateProgress();
      };
    });

    ov.querySelectorAll("[data-q2]").forEach(function (b) {
      b.onclick = function () {
        var v = b.getAttribute("data-q2");
        if (q2Sel[v]) delete q2Sel[v];
        else q2Sel[v] = 1;
        b.classList.toggle("is-on", !!q2Sel[v]);
        updateProgress();
      };
    });

    ov.querySelectorAll("[data-q3]").forEach(function (b) {
      b.onclick = function () {
        q3Sel = b.getAttribute("data-q3");
        ov.querySelectorAll("[data-q3]").forEach(function (x) {
          x.classList.toggle("is-on", x.getAttribute("data-q3") === q3Sel);
        });
        updateProgress();
      };
    });

    ov.querySelectorAll("[data-q4]").forEach(function (b) {
      b.onclick = function () {
        q4Sel = b.getAttribute("data-q4");
        ov.querySelectorAll("[data-q4]").forEach(function (x) {
          x.classList.toggle("is-on", x.getAttribute("data-q4") === q4Sel);
        });
        updateProgress();
      };
    });

    if (ta) {
      ta.oninput = function () {
        if (cntEl) cntEl.textContent = ta.value.length + "/320";
        if (ta.value.trim().length >= 3) {
          var err = ov.querySelector("#skdSvErr");
          if (err) err.hidden = true;
        }
        updateProgress();
      };
    }

    var sendBtn = ov.querySelector("#skdSvSend");
    sendBtn.onclick = function () {
      var err = ov.querySelector("#skdSvErr");
      if (!rating) {
        err.textContent = "Pilih dulu penilaian bintang 1-5 di nomor 1 ya.";
        err.hidden = false;
        var stWrap = ov.querySelector(".skd-sv-stars");
        if (stWrap) {
          stWrap.classList.remove("is-shake");
          void stWrap.offsetWidth;
          stWrap.classList.add("is-shake");
        }
        return;
      }
      var note = (ta ? ta.value : "").trim();
      if (note.length < 3) {
        err.textContent = "Tulis dulu satu saran jujur singkatmu di nomor 5 ya (minimal 3 huruf).";
        err.hidden = false;
        if (ta) {
          ta.classList.remove("is-shake");
          void ta.offsetWidth;
          ta.classList.add("is-shake");
          ta.focus();
        }
        return;
      }
      err.hidden = true;
      sendBtn.disabled = true;
      sendBtn.querySelector("span").textContent = "Mengirim...";

      var fitur = Object.keys(q2Sel);
      var pesan =
        "[SURVEI] Rating: " + rating + "/5" +
        " | Fitur: " + (fitur.length ? fitur.join(", ") : "-") +
        " | Prioritas: " + (q3Sel || "-") +
        " | Perangkat: " + (q4Sel || "-") +
        (note ? " | Saran: " + note : "");

      var ep = window.SAKU_ENDPOINT || "";
      var doneUI = function () {
        lsSet(LS_STATE, "done");
        if (progEl) progEl.style.width = "100%";
        var body = ov.querySelector(".skd-sv-body");
        var ft = ov.querySelector(".skd-sv-ft");
        var cols = ["#2563EB", "#F59E0B", "#10B981", "#8B5CF6", "#EC4899", "#06B6D4"];
        var conf = "";
        for (var i = 0; i < 16; i++) {
          var ang = (i / 16) * Math.PI * 2;
          var dist = 42 + (i % 3) * 20;
          var dx = Math.round(Math.cos(ang) * dist);
          var dy = Math.round(Math.sin(ang) * dist) - 10;
          conf += '<i class="skd-sv-cf" style="--dx:' + dx + "px;--dy:" + dy + "px;--c:" + cols[i % cols.length] + ";--dl:" + (i % 4) * 35 + 'ms"></i>';
        }
        if (body) {
          body.innerHTML =
            '<div class="skd-sv-ok">' +
              '<div class="skd-sv-ok-ic">' + conf +
                '<svg viewBox="0 0 52 52" width="56" height="56" aria-hidden="true">' +
                  '<circle class="skd-sv-ok-c" cx="26" cy="26" r="23" fill="none" stroke-width="3.2"/>' +
                  '<path class="skd-sv-ok-p" fill="none" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round" d="M15 27l7 7 15-15"/>' +
                "</svg>" +
              "</div>" +
              '<b>Makasih banyak!</b>' +
              '<p>Masukan kamu sudah masuk. 1 langkah terakhir sebelum lanjut belajar:</p>' +
              '<div class="skd-sv-sh">' +
                '<small><b>Wajib bantu 1 temen pejuang CPNS</b> belajar gratis juga yuk, biar berkah &amp; makin semangat bareng!</small>' +
                '<div class="skd-sv-sh-row">' +
                  '<button type="button" class="skd-sv-sh-wa" id="skdSvShare">Bagikan ke WhatsApp / Teman</button>' +
                  '<button type="button" class="skd-sv-sh-cp" id="skdSvCopy">Salin Link</button>' +
                '</div>' +
              '</div>' +
              '<div class="skd-sv-kopi" id="skdSvKopi" hidden>' +
                '<div class="skd-sv-kopi-hd">☕ Boleh traktir kopi? <small>(Opsional banget kok)</small></div>' +
                '<p class="skd-sv-kopi-tx">Saku CPNS tetap 100% gratis buat semua pejuang. Kalau kebetulan ada rezeki lebih &amp; merasa terbantu, boleh banget support nominal bebas. Kalau belum, santai aja langsung lanjut belajar!</p>' +
                '<button type="button" class="skd-sv-kopi-btn" id="skdSvKopiBtn">Traktir Kopi ☕</button>' +
              '</div>' +
              '<button type="button" class="skd-sv-done-btn" id="skdSvDoneBtn" disabled style="opacity:.52;cursor:not-allowed">Bagikan dulu ke 1 teman untuk lanjut</button>' +
              '<button type="button" id="skdSvSkipShare" hidden style="margin-top:8px;background:none;border:0;color:var(--mut,#64748B);font-size:12px;text-decoration:underline;cursor:pointer">Sudah pernah bagikan sebelumnya, lanjut</button>' +
            "</div>";
          var shUrl = "https://sakucpns.my.id";
          var shText = "Eh, lu lagi persiapan CPNS juga kan? Gw lagi belajar di Saku CPNS nih, enak bgt materi TWK/TIU/TKP sama Tryout CAT-nya gratis semua. Coba deh buka di sini: " + shUrl;
          var shBtn = body.querySelector("#skdSvShare");
          var cpBtn = body.querySelector("#skdSvCopy");
          var dnBtn = body.querySelector("#skdSvDoneBtn");
          var skBtn = body.querySelector("#skdSvSkipShare");
          var kpBox = body.querySelector("#skdSvKopi");
          var kpBtn = body.querySelector("#skdSvKopiBtn");
          var shared = false;
          var unlockDone = function (fromShare) {
            if (shared) return;
            shared = true;
            curPreview = true;
            if (kpBox) kpBox.hidden = false;
            if (dnBtn) {
              dnBtn.disabled = false;
              dnBtn.style.opacity = "1";
              dnBtn.style.cursor = "pointer";
              dnBtn.textContent = fromShare ? "Makasih udah share! Lanjut Belajar →" : "Lanjut Belajar →";
            }
            if (skBtn) skBtn.hidden = true;
            if (fromShare && typeof window.__skdToast === "function") {
              window.__skdToast("Makasih banyak udah bantu sebarin! Semangat lolos CPNS 2026!", 3200);
            }
          };
          if (kpBtn) {
            kpBtn.onclick = function () {
              closePreview();
              setTimeout(function () {
                var navKopi = document.querySelector('#nav [data-kopi], .nav-kopi, #kopiHome .kopi-btn, a[href="#traktir"]');
                if (navKopi) navKopi.click();
                else location.hash = "#traktir";
              }, 220);
            };
          }
          if (shBtn) {
            shBtn.onclick = function () {
              if (navigator.share) {
                navigator.share({ title: "Saku CPNS 2026 Gratis", text: "Belajar materi SKD CPNS 2026, Drilling Harian, & 22 Paket Tryout CAT 110 soal gratis di Saku CPNS:", url: shUrl })
                  .then(function () { unlockDone(true); }, function () { unlockDone(true); });
              } else {
                window.open("https://wa.me/?text=" + encodeURIComponent(shText), "_blank", "noopener");
                unlockDone(true);
              }
            };
          }
          if (cpBtn) {
            cpBtn.onclick = function () {
              var ok = function () {
                cpBtn.textContent = "Tersalin ✓";
                unlockDone(true);
              };
              if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(shText).then(ok, function () { window.prompt("Salin link ini:", shUrl); unlockDone(true); });
              } else {
                window.prompt("Salin link ini:", shUrl);
                unlockDone(true);
              }
            };
          }
          if (dnBtn) dnBtn.onclick = function () { if (shared) closePreview(); };
          if (skBtn) skBtn.onclick = closePreview;
          setTimeout(function () { if (!shared && skBtn) skBtn.hidden = false; }, 12000);
        }
        if (ft) ft.style.display = "none";
      };

      if (!ep) { doneUI(); return; }

      try {
        var ac = typeof AbortController !== "undefined" ? new AbortController() : null;
        var to = ac ? setTimeout(function () { try { ac.abort(); } catch (e) {} }, 10000) : 0;
        fetch(ep, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          signal: ac ? ac.signal : undefined,
          body: JSON.stringify({
            a: "saran",
            kat: "saran",
            pesan: pesan,
            nama: lsGet("ar-nick", "") || "",
            hal: "survei-v426",
            dev: getDevId(),
            web: ""
          })
        }).then(function () {
          if (to) clearTimeout(to);
          doneUI();
        }).catch(function () {
          if (to) clearTimeout(to);
          doneUI();
        });
      } catch (e) {
        doneUI();
      }
    };
  }

  window.__openSurveyOnce = function () { openSurveyModal(true); };

  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" && curPreview && ov && !ov.hidden) {
      ov.classList.remove("is-in");
      setTimeout(function () { if (ov) ov.hidden = true; }, 180);
    }
  });

  /* ---- Detektor pengguna baru: munculkan survei setelah selesai 1 materi + 1 latihan soal ---- */
  var newTriggered = false;
  function checkNewUserMilestone(kind) {
    if (newTriggered || lsGet(LS_STATE, "") !== "new_wait") return;
    var p = lsJson(LS_NEW_PROG, { m: 0, q: 0 });
    if (!p || typeof p !== "object") p = { m: 0, q: 0 };
    if (kind === "m" && !p.m) { p.m = 1; lsSet(LS_NEW_PROG, JSON.stringify(p)); }
    if (kind === "q" && !p.q) { p.q = 1; lsSet(LS_NEW_PROG, JSON.stringify(p)); }
    if (p.m && p.q) {
      newTriggered = true;
      setTimeout(function waitReady() {
        if (lsGet(LS_STATE, "") !== "new_wait") return;
        if (isBusyNow()) { setTimeout(waitReady, 15000); return; }
        lsSet(LS_STATE, "new_ready");
        openSurveyModal(false);
      }, 2400);
    }
  }

  document.addEventListener("click", function (ev) {
    if (lsGet(LS_STATE, "") !== "new_wait") return;
    var t = ev.target;
    if (!t || !t.closest) return;
    if (t.closest("#lesson .mp-done, #lesson .mc-done, #lesson .tabs2 button[data-t='latihan'], #lesson button[data-go='latihan'], .skd-end-lat")) {
      checkNewUserMilestone("m");
    }
    if (t.closest("#lesson .qz .opt, #qConfirm, .skd-dr-opt")) {
      checkNewUserMilestone("q");
    }
  }, true);

  function scheduleAutoTrigger() {
    var st = lsGet(LS_STATE, "");
    if (st === "new_wait") {
      var p = lsJson(LS_NEW_PROG, { m: 0, q: 0 });
      if (p && p.m && p.q) checkNewUserMilestone("");
      return;
    }
    if (st === "new_ready") {
      setTimeout(function waitForced() {
        if (lsGet(LS_STATE, "") !== "new_ready") return;
        if (isBusyNow()) { setTimeout(waitForced, 10000); return; }
        openSurveyModal(false);
      }, 1800);
      return;
    }
    if (!shouldShowAuto()) return;
    setTimeout(function check() {
      if (!shouldShowAuto()) return;
      if (isBusyNow()) {
        setTimeout(check, 20000);
        return;
      }
      openSurveyModal(false);
    }, DELAY_MS);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", scheduleAutoTrigger);
  else scheduleAutoTrigger();
})();
