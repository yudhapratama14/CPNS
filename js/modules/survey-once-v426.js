/* ==========================================================================
   survey-once-v426.js - Survei Singkat 1x Muncul Saku CPNS (v426)
   Muncul 1 kali per perangkat setelah user aktif ~90 detik (tidak mengganggu
   Tryout/Drilling/modal lain). Hasil terkirim ke SAKU_ENDPOINT (kat: Survei).
   ========================================================================== */
(function () {
  "use strict";
  if (window.__skdSurveyOnce426) return;
  window.__skdSurveyOnce426 = true;

  var LS_STATE = "skd-survey-v426";
  var DELAY_MS = 90000; // 90 detik setelah buka web agar tidak spam di awal

  function lsGet(k, d) { try { var v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  function shouldShowAuto() {
    var st = lsGet(LS_STATE, "");
    if (st === "done" || st === "skip") return false;
    if (st.indexOf("later:") === 0) {
      var ts = parseInt(st.slice(6), 10) || 0;
      if (Date.now() - ts < 24 * 3600 * 1000) return false;
    }
    return true;
  }

  function isBusyNow() {
    if (document.querySelector("#arT")) return true; // sedang Tryout CAT
    if (document.querySelector("#skdDrillOv:not([hidden]), #pdOv:not([hidden]), #skdBmOv:not([hidden]), #skdUpdOv:not([hidden]), #skdInfoOv:not([hidden]), .kp-ov.is-open, .sg-ov.is-open, #skdAdmOv:not([hidden])")) return true;
    return false;
  }

  function getDevId() {
    var d = lsGet("skd-dev-id", "");
    if (!d) {
      d = "sv_" + Math.random().toString(36).slice(2, 10);
      lsSet("skd-dev-id", d);
    }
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
  var Q4_OPTS = ["HP Android", "iPhone (iOS)", "Laptop / PC"];

  var ov = null;

  function openSurveyModal() {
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
    var q4Sel = /iphone|ipad|ipod/i.test(navigator.userAgent || "")
      ? "iPhone (iOS)"
      : (/android/i.test(navigator.userAgent || "") ? "HP Android" : "Laptop / PC");

    ov.innerHTML =
      '<div class="skd-sv-card">' +
        '<div class="skd-sv-hd">' +
          '<div><b>Survei Singkat (20 detik)</b><small>Bantu kami bikin Saku CPNS makin enak dipakai</small></div>' +
          '<button type="button" class="skd-sv-x" aria-label="Tutup">&times;</button>' +
        "</div>" +
        '<div class="skd-sv-body">' +
          '<div class="skd-sv-q">' +
            '<label class="skd-sv-lbl">1. Seberapa membantu Saku CPNS buat persiapan SKD 2026? <em>*</em></label>' +
            '<div class="skd-sv-stars" role="radiogroup" aria-label="Penilaian 1 sampai 5">' +
              [1, 2, 3, 4, 5].map(function (n) {
                return '<button type="button" class="skd-sv-star" data-r="' + n + '" aria-label="Nilai ' + n + ' dari 5"><span>★</span><small>' + n + "</small></button>";
              }).join("") +
            "</div>" +
          "</div>" +
          '<div class="skd-sv-q">' +
            '<label class="skd-sv-lbl">2. Fitur apa yang paling sering kamu pakai? <small>(boleh lebih dari satu)</small></label>' +
            '<div class="skd-sv-chips">' +
              Q2_OPTS.map(function (t) {
                return '<button type="button" class="skd-sv-chip" data-q2="' + t + '">' + t + "</button>";
              }).join("") +
            "</div>" +
          "</div>" +
          '<div class="skd-sv-q">' +
            '<label class="skd-sv-lbl">3. Bagian mana yang paling perlu ditingkatkan sekarang?</label>' +
            '<div class="skd-sv-chips">' +
              Q3_OPTS.map(function (t) {
                return '<button type="button" class="skd-sv-chip" data-q3="' + t + '">' + t + "</button>";
              }).join("") +
            "</div>" +
          "</div>" +
          '<div class="skd-sv-q">' +
            '<label class="skd-sv-lbl">4. Paling sering buka Saku CPNS lewat perangkat apa?</label>' +
            '<div class="skd-sv-chips">' +
              Q4_OPTS.map(function (t) {
                return '<button type="button" class="skd-sv-chip' + (q4Sel === t ? " is-on" : "") + '" data-q4="' + t + '">' + t + "</button>";
              }).join("") +
            "</div>" +
          "</div>" +
          '<div class="skd-sv-q">' +
            '<label class="skd-sv-lbl" for="skdSvTxt">5. Satu saran jujur buat Saku CPNS? <small>(opsional)</small></label>' +
            '<textarea id="skdSvTxt" class="skd-sv-ta" rows="2" maxlength="320" placeholder="Tulis singkat aja, misal soal/fitur yang kamu butuhin..."></textarea>' +
          "</div>" +
          '<div id="skdSvErr" class="skd-sv-err" role="alert" hidden></div>' +
        "</div>" +
        '<div class="skd-sv-ft">' +
          '<div class="skd-sv-skip-grp">' +
            '<button type="button" class="skd-sv-later">Nanti</button>' +
            '<button type="button" class="skd-sv-never">Jangan tampilkan lagi</button>' +
          "</div>" +
          '<button type="button" id="skdSvSend" class="skd-sv-send">Kirim Survei</button>' +
        "</div>" +
      "</div>";

    ov.hidden = false;

    function closeLater() {
      lsSet(LS_STATE, "later:" + Date.now());
      ov.hidden = true;
    }
    function closeNever() {
      lsSet(LS_STATE, "skip");
      ov.hidden = true;
    }

    ov.querySelector(".skd-sv-x").onclick = closeLater;
    ov.querySelector(".skd-sv-later").onclick = closeLater;
    ov.querySelector(".skd-sv-never").onclick = closeNever;
    ov.onclick = function (ev) { if (ev.target === ov) closeLater(); };

    ov.querySelectorAll("[data-r]").forEach(function (b) {
      b.onclick = function () {
        rating = Number(b.getAttribute("data-r")) || 0;
        ov.querySelectorAll("[data-r]").forEach(function (x) {
          x.classList.toggle("is-on", Number(x.getAttribute("data-r")) <= rating);
        });
        var err = ov.querySelector("#skdSvErr");
        if (err) err.hidden = true;
      };
    });

    ov.querySelectorAll("[data-q2]").forEach(function (b) {
      b.onclick = function () {
        var v = b.getAttribute("data-q2");
        if (q2Sel[v]) delete q2Sel[v];
        else q2Sel[v] = 1;
        b.classList.toggle("is-on", !!q2Sel[v]);
      };
    });

    ov.querySelectorAll("[data-q3]").forEach(function (b) {
      b.onclick = function () {
        q3Sel = b.getAttribute("data-q3");
        ov.querySelectorAll("[data-q3]").forEach(function (x) {
          x.classList.toggle("is-on", x.getAttribute("data-q3") === q3Sel);
        });
      };
    });

    ov.querySelectorAll("[data-q4]").forEach(function (b) {
      b.onclick = function () {
        q4Sel = b.getAttribute("data-q4");
        ov.querySelectorAll("[data-q4]").forEach(function (x) {
          x.classList.toggle("is-on", x.getAttribute("data-q4") === q4Sel);
        });
      };
    });

    var sendBtn = ov.querySelector("#skdSvSend");
    sendBtn.onclick = function () {
      var err = ov.querySelector("#skdSvErr");
      if (!rating) {
        err.textContent = "Pilih dulu penilaian bintang 1-5 di nomor 1 ya.";
        err.hidden = false;
        return;
      }
      err.hidden = true;
      sendBtn.disabled = true;
      sendBtn.textContent = "Mengirim...";

      var fitur = Object.keys(q2Sel);
      var note = (ov.querySelector("#skdSvTxt").value || "").trim();
      var pesan =
        "[SURVEI] Rating: " + rating + "/5" +
        " | Fitur: " + (fitur.length ? fitur.join(", ") : "-") +
        " | Prioritas: " + (q3Sel || "-") +
        " | Perangkat: " + (q4Sel || "-") +
        (note ? " | Saran: " + note : "");

      var ep = window.SAKU_ENDPOINT || "";
      var doneUI = function () {
        lsSet(LS_STATE, "done");
        var body = ov.querySelector(".skd-sv-body");
        var ft = ov.querySelector(".skd-sv-ft");
        if (body) body.innerHTML = '<div class="skd-sv-ok"><b>Makasih banyak!</b><p>Masukan kamu sudah masuk dan sangat membantu pengembangan Saku CPNS.</p></div>';
        if (ft) ft.style.display = "none";
        setTimeout(function () { if (ov) ov.hidden = true; }, 2100);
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
            kat: "Survei",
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
          // Even if offline, mark done so we don't annoy user again
          doneUI();
        });
      } catch (e) {
        doneUI();
      }
    };
  }

  window.__openSurveyOnce = openSurveyModal;

  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" && ov && !ov.hidden) {
      lsSet(LS_STATE, "later:" + Date.now());
      ov.hidden = true;
    }
  });

  function scheduleAutoTrigger() {
    if (!shouldShowAuto()) return;
    setTimeout(function check() {
      if (!shouldShowAuto()) return;
      if (isBusyNow()) {
        setTimeout(check, 20000);
        return;
      }
      openSurveyModal();
    }, DELAY_MS);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", scheduleAutoTrigger);
  else scheduleAutoTrigger();
})();
