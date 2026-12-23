/* ==========================================================================
   Saku CPNS — Premium 3-Slide New User Onboarding (v128)
   Muncul otomatis sekali untuk pengguna baru (skd-onb-v1).
   Bisa dibuka ulang kapan saja lewat Pengaturan Tampilan -> Panduan Awal.
   ========================================================================== */
(function () {
  "use strict";

  var KEY = "skd-onb-v1";
  var lsGet = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };
  var lsSet = function (k, v) { try { localStorage.setItem(k, String(v)); } catch (e) {} };
  function escHtml(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }

  function injectCss() {
    if (document.getElementById("skdOnbCss")) return;
    var st = document.createElement("style");
    st.id = "skdOnbCss";
    st.textContent =
      "#skdOnbOv{position:fixed;inset:0;z-index:10100;background:rgba(10,18,32,.68);display:grid;place-items:center;padding:16px}" +
      "#skdOnbOv[hidden]{display:none!important}" +
      "#skdOnbBox{width:min(460px,100%);border-radius:28px;background:radial-gradient(75% 45% at 100% 0%,rgba(245,166,35,.14),transparent 65%),#FFFFFF;color:#0F172A;padding:28px 26px 24px;box-shadow:0 32px 70px -20px rgba(10,22,42,.5);border:1px solid rgba(16,44,82,.1);text-align:center}" +
      "html[data-theme=dark] #skdOnbBox{background:#161E2A;color:#DCE3EC;border-color:rgba(220,227,236,.12)}" +
      ".ob-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}" +
      ".ob-badge{padding:4px 11px;border-radius:999px;background:#102C52;color:#FDE68A;font-size:10.5px;font-weight:800;letter-spacing:.06em}" +
      "html[data-theme=dark] .ob-badge{background:rgba(201,162,85,.18);color:#E2C583}" +
      ".ob-skip{border:0;background:transparent;color:#64748B;font-size:12.5px;font-weight:700;cursor:pointer;padding:4px 8px}" +
      ".ob-em{width:76px;height:76px;margin:6px auto 14px;border-radius:22px;display:grid;place-items:center;font-size:38px;background:#F1F5F9;border:1.5px solid rgba(16,44,82,.08)}" +
      "html[data-theme=dark] .ob-em{background:#1E293B;border-color:rgba(220,227,236,.12)}" +
      "#skdOnbBox h2{margin:0 0 8px;font-size:22px;font-weight:900;color:#102C52;line-height:1.25}" +
      "html[data-theme=dark] #skdOnbBox h2{color:#E2C583}" +
      "#skdOnbBox p{margin:0 0 14px;font-size:14px;line-height:1.6;color:#475569}" +
      "html[data-theme=dark] #skdOnbBox p{color:#A9B8CA}" +
      ".ob-pills{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin:0 0 16px}" +
      ".ob-pills span{padding:5px 11px;border-radius:999px;background:#F8FAFC;border:1px solid rgba(16,44,82,.1);font-size:12px;font-weight:700;color:#102C52}" +
      "html[data-theme=dark] .ob-pills span{background:rgba(255,255,255,.06);border-color:rgba(220,227,236,.14);color:#DCE3EC}" +
      ".ob-in{width:100%;box-sizing:border-box;padding:11px 14px;border-radius:14px;border:1.5px solid rgba(16,44,82,.18);background:#F8FAFC;color:#0F172A;font-size:14.5px;font-weight:700;text-align:center;margin:4px 0 10px}" +
      "html[data-theme=dark] .ob-in{background:#0F141C;border-color:rgba(220,227,236,.2);color:#DCE3EC}" +
      ".ob-note{padding:9px 12px;border-radius:12px;background:#FFFBEB;border-left:3.5px solid #D97706;font-size:12px;color:#78350F;text-align:left;line-height:1.45;margin:0 0 14px}" +
      "html[data-theme=dark] .ob-note{background:rgba(201,162,85,.12);border-left-color:#C9A255;color:#DEC899}" +
      ".ob-dots{display:flex;justify-content:center;gap:6px;margin:0 0 16px}" +
      ".ob-dots i{width:8px;height:8px;border-radius:999px;background:#CBD5E1;transition:width .2s ease,background .2s ease}" +
      ".ob-dots i.on{width:26px;background:#102C52}" +
      "html[data-theme=dark] .ob-dots i.on{background:#C9A255}" +
      ".ob-acts{display:flex;gap:8px}" +
      ".ob-back{flex:0 0 92px;padding:12px;border-radius:999px;border:1px solid rgba(16,44,82,.18);background:transparent;color:#334155;font-size:13.5px;font-weight:700;cursor:pointer}" +
      "html[data-theme=dark] .ob-back{color:#DCE3EC;border-color:rgba(220,227,236,.2)}" +
      ".ob-next{flex:1;padding:12px 16px;border-radius:999px;border:0;background:linear-gradient(135deg,#102C52,#1D4B86);color:#FFFFFF;font-size:14px;font-weight:800;cursor:pointer}" +
      "html[data-theme=dark] .ob-next{background:#C9A255;color:#10161F}";
    document.head.appendChild(st);
  }

  var SLIDES = [
    {
      badge: "LANGKAH 1 / 3",
      em: "🎯",
      title: "Selamat datang di Saku CPNS 2026",
      desc: "Platform belajar SKD gratis dengan materi lengkap sesuai Kepmen PANRB 674/2026 — dilengkapi stikman lucu, coret-coretan TIU, dan lambang Garuda Pancasila resmi.",
      pills: ["25 Bab Materi", "Anti-Jebakan", "100% Gratis"]
    },
    {
      badge: "LANGKAH 2 / 3",
      em: "⚔️",
      title: "Tryout CAT BKN & Duel Live 1v1",
      desc: "Uji kesiapanmu di 20 paket tryout lengkap, Mini TO 20 soal, atau Duel Live pakai kode room 6 huruf bareng teman. Selesai ujian langsung keluar skor, sertifikat, & IG Story 9:16!",
      pills: ["20 Paket TO", "Duel Live P2P", "Sertifikat Navy-Gold"]
    },
    {
      badge: "LANGKAH 3 / 3",
      em: "🚀",
      title: "Siapa nama panggilan kamu?",
      desc: "Dipakai untuk sapaan belajar, sertifikat tryout, dan kartu skor IG Story. Bisa diubah kapan saja.",
      input: true,
      note: "<b>Tips penting:</b> Buka selalu lewat <b>Chrome / Safari</b> (bukan browser bawaan X / IG / TikTok) supaya progres belajar kamu tersimpan otomatis dan tidak reset!"
    }
  ];

  function openOnboarding(force) {
    if (!force && lsGet(KEY) === "1") return;
    injectCss();
    var ov = document.getElementById("skdOnbOv");
    if (!ov) {
      ov = document.createElement("div");
      ov.id = "skdOnbOv";
      ov.innerHTML = '<div id="skdOnbBox"></div>';
      document.body.appendChild(ov);
    }
    var step = 0;
    var box = ov.querySelector("#skdOnbBox");

    function close() {
      lsSet(KEY, "1");
      ov.hidden = true;
    }

    function draw() {
      var s = SLIDES[step];
      var savedName = lsGet("skd-nama") || lsGet("rk-nama") || "";
      box.innerHTML =
        '<div class="ob-top"><span class="ob-badge">' + s.badge + '</span><button type="button" class="ob-skip" id="obSkip">Lewati</button></div>' +
        '<div class="ob-em">' + s.em + '</div>' +
        '<h2>' + s.title + '</h2>' +
        '<p>' + s.desc + '</p>' +
        (s.pills ? '<div class="ob-pills">' + s.pills.map(function (p) { return '<span>' + p + '</span>'; }).join("") + '</div>' : '') +
        (s.input ? '<input type="text" id="obNameIn" class="ob-in" maxlength="20" placeholder="Contoh: Rina, Budi, Diah" value="' + escHtml(savedName) + '">' : '') +
        (s.note ? '<div class="ob-note">' + s.note + '</div>' : '') +
        '<div class="ob-dots">' + SLIDES.map(function (_, i) { return '<i class="' + (i === step ? "on" : "") + '"></i>'; }).join("") + '</div>' +
        '<div class="ob-acts">' +
        (step > 0 ? '<button type="button" class="ob-back" id="obBack">← Kembali</button>' : '') +
        '<button type="button" class="ob-next" id="obNext">' + (step === SLIDES.length - 1 ? "🚀 Mulai Belajar!" : "Lanjut →") + '</button>' +
        '</div>';

      box.querySelector("#obSkip").onclick = close;
      var back = box.querySelector("#obBack");
      if (back) back.onclick = function () { step--; draw(); };
      box.querySelector("#obNext").onclick = function () {
        if (s.input) {
          var v = (box.querySelector("#obNameIn").value || "").replace(/[\u0000-\u001f<>"'`]/g, "").trim().slice(0, 20);
          if (v) { lsSet("skd-nama", v); lsSet("rk-nama", v); }
        }
        if (step < SLIDES.length - 1) { step++; draw(); }
        else close();
      };
    }
    ov.hidden = false;
    draw();
  }

  window.__skdOpenOnboarding = function () { openOnboarding(true); };

  function init() {
    /* Jangan tampilkan saat user sedang buka link duel (?battle=) atau langsung di Tryout */
    if (/[?&]battle=\d+/.test(location.search)) return;
    if (lsGet(KEY) === "1") return;
    setTimeout(function () { openOnboarding(false); }, 650);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
