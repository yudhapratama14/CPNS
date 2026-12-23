/* ==========================================================================
   Saku CPNS — Interactive Guided Onboarding + Official Logo (v132)
   - Slide 1: Selamat datang dengan Logo Asli Saku CPNS (icon-192.png)
   - Slide 2–6: Spotlight mengarahkan ke masing-masing tombol sidebar / bottom nav
     (Beranda, Ruang Belajar, Arena Tryout, Progres Saya, Glosarium)
   - Slide 7: Isi Nama Panggilan + Tips Chrome/Safari
   ========================================================================== */
(function () {
  "use strict";

  var KEY = "skd-onb-v2";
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
      "#skdOnbOv{position:fixed;inset:0;z-index:10100;background:rgba(10,18,32,.56);display:grid;place-items:center;padding:16px}" +
      "#skdOnbOv[hidden]{display:none!important}" +
      "#skdOnbBox{width:min(440px,100%);border-radius:26px;background:radial-gradient(75% 45% at 100% 0%,rgba(245,166,35,.14),transparent 65%),#FFFFFF;color:#0F172A;padding:26px 24px 22px;box-shadow:0 32px 70px -20px rgba(10,22,42,.52);border:1px solid rgba(16,44,82,.1);text-align:center}" +
      "html[data-theme=dark] #skdOnbBox{background:#161E2A;color:#DCE3EC;border-color:rgba(220,227,236,.12)}" +
      ".ob-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}" +
      ".ob-badge{padding:4px 11px;border-radius:999px;background:#102C52;color:#FDE68A;font-size:10.5px;font-weight:800;letter-spacing:.06em}" +
      "html[data-theme=dark] .ob-badge{background:rgba(201,162,85,.18);color:#E2C583}" +
      ".ob-skip{border:0;background:transparent;color:#64748B;font-size:12.5px;font-weight:700;cursor:pointer;padding:4px 8px}" +
      ".ob-logo{width:84px;height:84px;margin:4px auto 12px;display:block;border-radius:20px;object-fit:contain}" +
      ".ob-em{width:68px;height:68px;margin:4px auto 12px;border-radius:20px;display:grid;place-items:center;font-size:34px;background:#F1F5F9;border:1.5px solid rgba(16,44,82,.08)}" +
      "html[data-theme=dark] .ob-em{background:#1E293B;border-color:rgba(220,227,236,.12)}" +
      "#skdOnbBox h2{margin:0 0 8px;font-size:21px;font-weight:900;color:#102C52;line-height:1.25}" +
      "html[data-theme=dark] #skdOnbBox h2{color:#E2C583}" +
      "#skdOnbBox p{margin:0 0 14px;font-size:13.8px;line-height:1.6;color:#475569}" +
      "html[data-theme=dark] #skdOnbBox p{color:#A9B8CA}" +
      ".ob-ptr{display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:999px;background:#FFFBEB;border:1px solid #F59E0B;color:#92400E;font-size:11.5px;font-weight:800;margin:0 0 12px}" +
      "html[data-theme=dark] .ob-ptr{background:rgba(201,162,85,.14);border-color:rgba(201,162,85,.4);color:#E2C583}" +
      ".ob-in{width:100%;box-sizing:border-box;padding:11px 14px;border-radius:14px;border:1.5px solid rgba(16,44,82,.18);background:#F8FAFC;color:#0F172A;font-size:14.5px;font-weight:700;text-align:center;margin:4px 0 10px}" +
      "html[data-theme=dark] .ob-in{background:#0F141C;border-color:rgba(220,227,236,.2);color:#DCE3EC}" +
      ".ob-note{padding:9px 12px;border-radius:12px;background:#FFFBEB;border-left:3.5px solid #D97706;font-size:12px;color:#78350F;text-align:left;line-height:1.45;margin:0 0 14px}" +
      "html[data-theme=dark] .ob-note{background:rgba(201,162,85,.12);border-left-color:#C9A255;color:#DEC899}" +
      ".ob-dots{display:flex;justify-content:center;gap:5px;margin:0 0 14px}" +
      ".ob-dots i{width:7px;height:7px;border-radius:999px;background:#CBD5E1;transition:width .2s ease,background .2s ease}" +
      ".ob-dots i.on{width:22px;background:#102C52}" +
      "html[data-theme=dark] .ob-dots i.on{background:#C9A255}" +
      ".ob-acts{display:flex;gap:8px}" +
      ".ob-back{flex:0 0 88px;padding:11px;border-radius:999px;border:1px solid rgba(16,44,82,.18);background:transparent;color:#334155;font-size:13px;font-weight:700;cursor:pointer}" +
      "html[data-theme=dark] .ob-back{color:#DCE3EC;border-color:rgba(220,227,236,.2)}" +
      ".ob-next{flex:1;padding:11px 16px;border-radius:999px;border:0;background:linear-gradient(135deg,#102C52,#1D4B86);color:#FFFFFF;font-size:13.8px;font-weight:800;cursor:pointer}" +
      "html[data-theme=dark] .ob-next{background:#C9A255;color:#10161F}" +
      /* Spotlight ring pada item sidebar / bottom nav yang sedang dijelaskan */
      ".ob-spot-hi{position:relative!important;z-index:10105!important;outline:3px solid #F5A623!important;outline-offset:3px!important;box-shadow:0 0 0 6px rgba(245,166,35,.28)!important;border-radius:999px!important;background:#FFFFFF!important;color:#102C52!important}" +
      "html[data-theme=dark] .ob-spot-hi{background:#1E293B!important;color:#E2C583!important;outline-color:#C9A255!important;box-shadow:0 0 0 6px rgba(201,162,85,.25)!important}";
    document.head.appendChild(st);
  }

  var SLIDES = [
    {
      badge: "SELAMAT DATANG",
      logo: true,
      title: "Selamat datang di Saku CPNS 2026!",
      desc: "Platform belajar & simulasi SKD CPNS 100% gratis sesuai Kepmen PANRB 674/2026. Yuk kenalan 30 detik dengan tiap menu biar belajarmu makin ngebut!"
    },
    {
      badge: "MENU 1 · BERANDA",
      em: "🏠",
      target: '#nav .nav-btn[data-view="home"]',
      ptr: "Lihat menu Beranda yang disorot",
      title: "Beranda (Pintasan Cepat)",
      desc: "Pantau jam belajar, jumlah pejuang yang sedang online, akses cepat TWK/TIU/TKP, dan pengingat target harian kamu di satu layar."
    },
    {
      badge: "MENU 2 · BELAJAR",
      em: "📚",
      target: '#nav .nav-btn[data-view="belajar"]',
      ptr: "Lihat menu Ruang Belajar yang disorot",
      title: "Ruang Belajar & Latihan HOTS",
      desc: "25 bab materi lengkap dengan stikman lucu, coret-coretan TIU, lambang Garuda Pancasila resmi, ringkasan H-1, dan soal latihan anti-jebakan."
    },
    {
      badge: "MENU 3 · TRYOUT",
      em: "🎯",
      target: '#nav .nav-btn[data-view="tryout"]',
      ptr: "Lihat menu Arena Tryout yang disorot",
      title: "Arena Tryout CAT BKN & Duel 1v1",
      desc: "20 paket tryout lengkap 110 soal, Mini TO 20 soal, Duel Live 1v1 bareng teman (kode 6 huruf), Sertifikat Navy–Gold, IG Story 9:16, & PDF Pembahasan."
    },
    {
      badge: "MENU 4 · PROGRES",
      em: "📈",
      target: '#nav .nav-btn[data-view="progres"]',
      ptr: "Lihat menu Progres Saya yang disorot",
      title: "Progres Saya & Peta Kelemahan",
      desc: "Lihat diagram radar Peta Kelemahan TWK/TIU/TKP, jadwal ulang otomatis SM-2 Buku Salah, daftar ★ Soal Favoritku, & backup kode 8 karakter."
    },
    {
      badge: "MENU 5 · GLOSARIUM",
      em: "🔎",
      target: '#nav .nav-btn[data-sg="glo"]',
      ptr: "Lihat menu Glosarium yang disorot",
      title: "Glosarium, Kartu Kilat & Indeks Pasal",
      desc: "Cari istilah SKD, Pasal UUD 1945 & UU penting dalam 1 detik, atau hafalan cepat pakai mode Kartu Kilat."
    },
    {
      badge: "SIAP MULAI!",
      em: "🚀",
      title: "Siapa nama panggilan kamu?",
      desc: "Dipakai untuk sapaan belajar, sertifikat tryout, dan kartu skor IG Story. Bisa diubah kapan saja.",
      input: true,
      note: "<b>Tips penting:</b> Buka selalu lewat <b>Chrome / Safari</b> (bukan browser bawaan X / IG / TikTok) supaya progres belajar kamu tersimpan otomatis dan tidak reset!"
    }
  ];

  var curSpot = null;
  function clearSpot() {
    if (curSpot) { curSpot.classList.remove("ob-spot-hi"); curSpot = null; }
  }
  function highlightTarget(sel) {
    clearSpot();
    if (!sel) return;
    var el = document.querySelector(sel);
    if (el) {
      el.classList.add("ob-spot-hi");
      curSpot = el;
      try { el.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" }); } catch (e) {}
    }
  }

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
      clearSpot();
      lsSet(KEY, "1");
      ov.hidden = true;
    }

    function draw() {
      var s = SLIDES[step];
      highlightTarget(s.target);
      var savedName = lsGet("skd-nama") || lsGet("rk-nama") || "";
      var media = s.logo
        ? '<img src="icon-192.png" alt="Logo Saku CPNS" class="ob-logo">'
        : '<div class="ob-em">' + s.em + '</div>';
      box.innerHTML =
        '<div class="ob-top"><span class="ob-badge">' + s.badge + '</span><button type="button" class="ob-skip" id="obSkip">Lewati</button></div>' +
        media +
        (s.ptr ? '<div class="ob-ptr">👉 ' + s.ptr + '</div>' : '') +
        '<h2>' + s.title + '</h2>' +
        '<p>' + s.desc + '</p>' +
        (s.input ? '<input type="text" id="obNameIn" class="ob-in" maxlength="20" placeholder="Contoh: Rina, Budi, Diah" value="' + escHtml(savedName) + '">' : '') +
        (s.note ? '<div class="ob-note">' + s.note + '</div>' : '') +
        '<div class="ob-dots">' + SLIDES.map(function (_, i) { return '<i class="' + (i === step ? "on" : "") + '"></i>'; }).join("") + '</div>' +
        '<div class="ob-acts">' +
        (step > 0 ? '<button type="button" class="ob-back" id="obBack">←</button>' : '') +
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
    if (/[?&]battle=\d+/.test(location.search)) return;
    if (lsGet(KEY) === "1") return;
    setTimeout(function () { openOnboarding(false); }, 650);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
