/* ==========================================================================
   Saku CPNS — Doa Sebelum Mulai Baca Materi (v210 · 6 Agama Resmi Indonesia)
   Islam · Kristen Protestan · Katolik · Hindu · Buddha · Khonghucu
   - Muncul otomatis 1x sehari saat mulai buka materi (bisa diatur di modal)
   - Pilihan agama tersimpan otomatis di localStorage (skd-agama)
   - Tersedia tombol cepat "🙏 Doa" di halaman materi untuk dibuka kapan saja
   - Zero subtree MutationObserver: memakai event resmi skd-lesson-change
   ========================================================================== */
(function () {
  "use strict";

  var LS_REL = "skd-agama";
  var SS_SESS = "skd-doa-sess";
  var LS_EVERY = "skd-doa-every";

  var PRAYERS = [
    {
      id: "islam",
      name: "Islam",
      icon: "☪️",
      accent: "#0f766e",
      title: "Doa Sebelum Belajar (Islam)",
      script: "رَبِّ زِدْنِي عِلْمًا وَارْزُقْنِي فَهْمًا",
      latin: "Rabbī zidnī 'ilmā, warzuqnī fahmā.",
      text: "Ya Tuhanku, tambahkanlah kepadaku ilmu pengetahuan dan karuniakanlah kepadaku pemahaman yang baik serta manfaat dari apa yang kupelajari hari ini.",
      amalan: [
        "<b>Minta doa &amp; restu orang tua</b> sebelum belajar dan ujian.",
        "<b>Jaga salat 5 waktu tepat waktu</b>, tambah Dhuha atau Tahajud saat mengejar target.",
        "<b>Sedekah rutin &amp; berbagi ilmu</b> sekecil apa pun ke sesama pejuang.",
        "<b>Luruskan niat</b> lulus ASN untuk mengabdi dan memberi manfaat luas."
      ],
      cta: "Aamiin, Mulai Belajar →"
    },
    {
      id: "kristen",
      name: "Kristen",
      icon: "✝️",
      accent: "#1d4ed8",
      title: "Doa Sebelum Belajar (Kristen Protestan)",
      script: "",
      latin: "",
      text: "Tuhan Yesus, sumber segala hikmat dan pengetahuan, terangilah pikiran dan hatiku hari ini agar aku mampu memahami setiap materi yang kupelajari dengan tekun, tenang, dan rendah hati. Sertailah setiap usahaku. Amin.",
      amalan: [
        "<b>Minta doa &amp; berkat orang tua</b> sebelum memulai belajar dan ujian.",
        "<b>Saat teduh singkat tiap pagi</b> untuk menjaga damai sejahtera dan fokus.",
        "<b>Berbagi kasih &amp; bantu sesama</b> pejuang belajar dengan hati tulus.",
        "<b>Serahkan hasil kepada Tuhan</b> setelah berusaha maksimal dengan jujur."
      ],
      cta: "Amin, Mulai Belajar →"
    },
    {
      id: "katolik",
      name: "Katolik",
      icon: "⛪",
      accent: "#6d28d9",
      title: "Doa Sebelum Belajar (Katolik)",
      script: "",
      latin: "",
      text: "Ya Allah Bapa yang Mahabaik, utuslah Roh Kudus-Mu untuk menerangi akal budiku agar aku dapat belajar dengan penuh kesungguhan, ketenangan, dan kebijaksanaan. Demi Kristus, Tuhan dan Pengantara kami. Amin.",
      amalan: [
        "<b>Mohon doa &amp; restu orang tua</b> sebagai penguat langkah persiapan.",
        "<b>Luangkan waktu hening &amp; doa syukur</b> agar hati tenang menjelang ujian.",
        "<b>Lakukan perbuatan kasih &amp; berbagi ilmu</b> kepada sesama yang membutuhkan.",
        "<b>Niatkan kelulusan sebagai panggilan pelayanan</b> bagi masyarakat dan bangsa."
      ],
      cta: "Amin, Mulai Belajar →"
    },
    {
      id: "hindu",
      name: "Hindu",
      icon: "🕉️",
      accent: "#c2410c",
      title: "Doa Sebelum Belajar (Hindu)",
      script: "",
      latin: "Om Awighnam Astu Namo Sidham. Om Saraswati Namostubhyam, Warade Kamarupini, Widyarambham Karisyami, Siddhir Bhawatu Me Sada.",
      text: "Ya Ida Sang Hyang Widhi Wasa, semoga tiada rintangan. Ya Dewi Saraswati, pemberi anugerah ilmu pengetahuan, aku memulai belajar hari ini; semoga keberhasilan dan kebijaksanaan senantiasa menyertaiku. Om Shanti, Shanti, Shanti Om.",
      amalan: [
        "<b>Mohon restu orang tua (Guru Rupaka)</b> agar jalan menuntut ilmu dilancarkan.",
        "<b>Laksanakan Tri Sandya dengan tenang</b> untuk menjaga kejernihan pikiran.",
        "<b>Terapkan Dana Punia &amp; berbagi kebaikan</b> tulus kepada sesama.",
        "<b>Berusaha tulus (Karma Yoga)</b> tanpa cemas berlebihan pada hasil akhir."
      ],
      cta: "Om Shanti, Mulai Belajar →"
    },
    {
      id: "buddha",
      name: "Buddha",
      icon: "☸️",
      accent: "#b45309",
      title: "Doa Sebelum Belajar (Buddha)",
      script: "",
      latin: "Namo Tassa Bhagavato Arahato Sammāsambuddhassa.",
      text: "Dengan batin yang tenang, penuh kesadaran (sati), dan ketekunan, semoga aku dapat menyerap dan memahami ilmu hari ini dengan bijaksana demi kebaikan diri sendiri dan semua makhluk. Sadhu, sadhu, sadhu.",
      amalan: [
        "<b>Hormati dan mohon restu orang tua</b> sebagai sumber kebajikan terbesar.",
        "<b>Latih meditasi napas 5 menit</b> sebelum belajar agar batin hening dan fokus.",
        "<b>Berbagi dana &amp; ilmu (Dhamma Dana)</b> dengan hati penuh cinta kasih (Metta).",
        "<b>Tekun berusaha (Viriya)</b> dengan jujur dan lepaskan rasa cemas."
      ],
      cta: "Sadhu, Mulai Belajar →"
    },
    {
      id: "khonghucu",
      name: "Khonghucu",
      icon: "🏮",
      accent: "#b91c1c",
      title: "Doa Sebelum Belajar (Khonghucu)",
      script: "",
      latin: "Wei De Dong Tian (Hanya Kebajikan Tian Berkenan).",
      text: "Ya Huang Tian, bimbinglah batin dan pikiranku agar senantiasa tekun menuntut ilmu, menjunjung kebenaran, menjaga ketenangan hati, serta mengamalkan pengetahuan dengan penuh kebajikan. Shanzai.",
      amalan: [
        "<b>Jalankan laku bakti (Xiao) &amp; mohon restu orang tua</b> sebelum belajar dan ujian.",
        "<b>Jaga ketulusan hati (Cheng) &amp; disiplin belajar</b> setiap hari tanpa menunda.",
        "<b>Berbuat kebajikan (Ren) &amp; bantu sesama</b> pejuang belajar dengan rendah hati.",
        "<b>Niatkan kelulusan untuk mengabdi</b> dengan integritas dan kebenaran."
      ],
      cta: "Shanzai, Mulai Belajar →"
    }
  ];

  function lget(k, fb) { try { var v = localStorage.getItem(k); return v == null ? fb : v; } catch (e) { return fb; } }
  function lset(k, v) { try { localStorage.setItem(k, String(v)); } catch (e) {} }
  function sget(k, fb) { try { var v = sessionStorage.getItem(k); return v == null ? fb : v; } catch (e) { return fb; } }
  function sset(k, v) { try { sessionStorage.setItem(k, String(v)); } catch (e) {} }
  function getRel() {
    var id = lget(LS_REL, "islam");
    return PRAYERS.find(function (p) { return p.id === id; }) || PRAYERS[0];
  }

  function injectStyle() {
    if (!document.getElementById("skdDoaFont")) {
      var lnk = document.createElement("link");
      lnk.id = "skdDoaFont";
      lnk.rel = "stylesheet";
      lnk.href = "https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&display=swap";
      document.head.appendChild(lnk);
    }
    if (document.getElementById("skdDoaStyle")) return;
    var s = document.createElement("style");
    s.id = "skdDoaStyle";
    s.textContent =
      "#skdDoaOv{position:fixed;inset:0;z-index:10060;display:flex;align-items:center;justify-content:center;padding:14px;background:rgba(15,23,42,.56);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);opacity:0;visibility:hidden;transition:opacity .26s ease,visibility .26s ease}" +
      "#skdDoaOv.is-open{opacity:1;visibility:visible}" +
      ".skd-doa-card{--doa-ac:#0f766e;width:100%;max-width:488px;max-height:92vh;display:flex;flex-direction:column;background:var(--card,#fff);color:var(--ink,#0f172a);border-radius:22px;box-shadow:0 28px 64px -12px rgba(15,23,42,.34),0 0 0 1px rgba(15,23,42,.08);position:relative;overflow:hidden;transform:translateY(16px) scale(.96);opacity:0;transition:transform .34s cubic-bezier(.22,1,.36,1),opacity .28s ease}" +
      "#skdDoaOv.is-open .skd-doa-card{transform:translateY(0) scale(1);opacity:1}" +
      ".skd-doa-card::before{content:'';position:absolute;top:0;left:0;right:0;height:4px;background:var(--doa-ac);transition:background .3s ease}" +
      "html[data-theme='dark'] .skd-doa-card{background:#141B27;color:#EEF2F7;box-shadow:0 28px 64px -12px rgba(0,0,0,.65),0 0 0 1px rgba(255,255,255,.1)}" +
      "html[data-theme='sepia'] .skd-doa-card{background:#FBF5E6;color:#2C2419;box-shadow:0 28px 64px -12px rgba(60,42,18,.28),0 0 0 1px rgba(92,70,40,.14)}" +
      ".skd-doa-scroll{overflow-y:auto;padding:20px 20px 10px;flex:1;min-height:0}" +
      ".skd-doa-top{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:6px}" +
      ".skd-doa-kicker{display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--doa-ac);transition:color .25s ease}" +
      ".skd-doa-kicker::before{content:'';width:6px;height:6px;border-radius:50%;background:var(--doa-ac);animation:skdDoaPulse 2.4s ease-in-out infinite}" +
      ".skd-doa-x{border:none;background:rgba(148,163,184,.12);color:inherit;opacity:.75;width:30px;height:30px;display:grid;place-items:center;font-size:18px;line-height:1;cursor:pointer;border-radius:999px;transition:transform .16s ease,opacity .16s,background .16s}" +
      ".skd-doa-x:hover{opacity:1;background:rgba(148,163,184,.24);transform:rotate(90deg)}" +
      ".skd-doa-h{margin:0 0 12px;font-size:18px;font-weight:800;line-height:1.28;letter-spacing:-.01em}" +
      ".skd-doa-tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:12px}" +
      ".skd-doa-tab{display:flex;align-items:center;justify-content:center;gap:5px;padding:7px 6px;border-radius:11px;border:1.5px solid rgba(148,163,184,.28);background:transparent;color:inherit;font-size:12.2px;font-weight:700;cursor:pointer;transition:transform .14s ease,background .2s ease,border-color .2s ease,color .2s ease,box-shadow .2s ease}" +
      ".skd-doa-tab:hover{border-color:var(--doa-ac)}" +
      ".skd-doa-tab:active{transform:scale(.96)}" +
      ".skd-doa-tab.is-on{background:var(--doa-ac);border-color:var(--doa-ac);color:#fff;box-shadow:0 6px 14px -6px rgba(15,23,42,.35)}" +
      ".skd-doa-box{position:relative;background:color-mix(in srgb,var(--doa-ac) 6%,transparent);border:1px solid color-mix(in srgb,var(--doa-ac) 20%,transparent);border-radius:16px;padding:14px 16px;margin-bottom:11px;transition:background .28s ease,border-color .28s ease}" +
      "html[data-theme='dark'] .skd-doa-box{background:color-mix(in srgb,var(--doa-ac) 14%,transparent);border-color:color-mix(in srgb,var(--doa-ac) 32%,transparent)}" +
      ".skd-doa-anim{animation:skdDoaFade .32s cubic-bezier(.22,1,.36,1) both}" +
      ".skd-doa-ar{font-family:'Amiri','Scheherazade New','Traditional Arabic','Arabic Typesetting',serif;font-size:28px;line-height:1.95;text-align:center;direction:rtl;font-weight:400;letter-spacing:0;margin:2px 0 8px}" +
      ".skd-doa-lat{font-size:13px;font-style:italic;font-weight:600;opacity:.9;margin:0 0 6px;line-height:1.5}" +
      ".skd-doa-txt{font-size:13.8px;line-height:1.62;margin:0}" +
      ".skd-doa-am{margin-bottom:10px;padding:10px 12px;border-radius:14px;background:rgba(148,163,184,.06);border:1px solid rgba(148,163,184,.18)}" +
      "html[data-theme='dark'] .skd-doa-am{background:rgba(255,255,255,.03);border-color:rgba(148,163,184,.16)}" +
      ".skd-doa-am summary{font-size:12px;font-weight:800;letter-spacing:.01em;cursor:pointer;list-style:none;display:flex;align-items:center;justify-content:space-between;color:inherit;user-select:none}" +
      ".skd-doa-am summary::-webkit-details-marker{display:none}" +
      ".skd-doa-am summary::after{content:'▾';font-size:12px;opacity:.6;transition:transform .2s ease}" +
      ".skd-doa-am[open] summary::after{transform:rotate(180deg)}" +
      ".skd-doa-am ul{margin:8px 0 0;padding:0;list-style:none;display:flex;flex-direction:column;gap:5px}" +
      ".skd-doa-am li{display:flex;align-items:flex-start;gap:8px;padding:6px 8px;border-radius:9px;font-size:12.4px;line-height:1.45;cursor:pointer;transition:background .16s ease,transform .14s ease;animation:skdDoaFade .34s cubic-bezier(.22,1,.36,1) both;animation-delay:var(--dl,0ms)}" +
      ".skd-doa-am li:hover{background:rgba(148,163,184,.1)}" +
      ".skd-doa-am li.is-ck{background:color-mix(in srgb,var(--doa-ac) 11%,transparent)}" +
      ".skd-doa-ck{flex:none;width:18px;height:18px;margin-top:1px;border-radius:50%;border:1.6px solid rgba(148,163,184,.55);display:grid;place-items:center;font-size:10.5px;font-weight:900;color:transparent;transition:all .18s cubic-bezier(.22,1,.36,1)}" +
      ".skd-doa-am li.is-ck .skd-doa-ck{background:var(--doa-ac);border-color:var(--doa-ac);color:#fff;transform:scale(1.08)}" +
      ".skd-doa-opt{display:flex;align-items:center;gap:8px;font-size:12px;opacity:.78;margin:2px 0 4px;cursor:pointer;user-select:none}" +
      ".skd-doa-ft{padding:12px 20px 16px;background:var(--card,#fff);border-top:1px solid rgba(148,163,184,.15);flex:none}" +
      "html[data-theme='dark'] .skd-doa-ft{background:#141B27;border-top-color:rgba(255,255,255,.08)}" +
      "html[data-theme='sepia'] .skd-doa-ft{background:#FBF5E6}" +
      ".skd-doa-acts{display:flex;align-items:center;gap:8px}" +
      ".skd-doa-go{position:relative;overflow:hidden;flex:1;padding:11px 16px;border:none;border-radius:12px;background:var(--doa-ac);color:#fff;font-size:13.8px;font-weight:800;cursor:pointer;box-shadow:0 8px 18px -8px rgba(15,23,42,.45);transition:transform .14s ease,filter .18s ease,background .25s ease}" +
      ".skd-doa-go:hover{filter:brightness(1.07)}" +
      ".skd-doa-go:active{transform:scale(.98)}" +
      ".skd-doa-go::after{content:'';position:absolute;inset:0;background:linear-gradient(110deg,transparent 25%,rgba(255,255,255,.22) 50%,transparent 75%);transform:translateX(-120%);transition:transform .65s ease}" +
      ".skd-doa-go:hover::after{transform:translateX(120%)}" +
      ".skd-doa-skip{padding:11px 14px;border:1.5px solid rgba(148,163,184,.34);border-radius:12px;background:transparent;color:inherit;font-size:13px;font-weight:700;cursor:pointer;transition:background .15s,border-color .15s}" +
      ".skd-doa-skip:hover{background:rgba(148,163,184,.12)}" +
      ".skd-doa-pill{display:inline-flex;align-items:center;gap:5px;padding:6px 11px;border-radius:999px;border:1px solid rgba(15,118,110,.28);background:rgba(15,118,110,.08);color:#0f766e;font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap}" +
      "html[data-theme='dark'] .skd-doa-pill{color:#5eead4;border-color:rgba(94,234,212,.3);background:rgba(94,234,212,.1)}" +
      "@keyframes skdDoaFade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}" +
      "@keyframes skdDoaPulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.45;transform:scale(.75)}}" +
      "@media (max-width:440px){.skd-doa-scroll{padding:16px 14px 8px}.skd-doa-ft{padding:10px 14px 14px}.skd-doa-card{border-radius:18px}.skd-doa-h{font-size:16.5px}.skd-doa-tab{font-size:11.5px;padding:6px 4px;gap:4px}.skd-doa-ar{font-size:24px;line-height:1.9}}" +
      "@media print{#skdDoaOv,.skd-doa-pill{display:none!important}}";
    document.head.appendChild(s);
  }

  function ensureModal() {
    var ov = document.getElementById("skdDoaOv");
    if (ov) return ov;
    injectStyle();
    ov = document.createElement("div");
    ov.id = "skdDoaOv";
    ov.setAttribute("role", "dialog");
    ov.setAttribute("aria-modal", "true");
    ov.setAttribute("aria-labelledby", "skdDoaTitle");
    ov.innerHTML =
      '<div class="skd-doa-card">' +
      '<div class="skd-doa-scroll">' +
      '<div class="skd-doa-top"><span class="skd-doa-kicker">Doa Sebelum Belajar</span><button type="button" class="skd-doa-x" aria-label="Tutup">×</button></div>' +
      '<h3 class="skd-doa-h" id="skdDoaTitle">Tenang sebentar, berdoa dulu sebelum mulai belajar</h3>' +
      '<div class="skd-doa-tabs" role="tablist" aria-label="Pilih agama"></div>' +
      '<div class="skd-doa-box" id="skdDoaBody"></div>' +
      '<details class="skd-doa-am" id="skdDoaAm" open><summary>Amalan baik &amp; ikhtiar batin menuju lolos CPNS</summary><ul id="skdDoaAmList"></ul></details>' +
      '<label class="skd-doa-opt"><input type="checkbox" id="skdDoaEvery"> <span>Tampilkan setiap kali buka bab materi (default: 1× per sesi)</span></label>' +
      '</div>' +
      '<div class="skd-doa-ft"><div class="skd-doa-acts">' +
      '<button type="button" class="skd-doa-skip" id="skdDoaSkip">Lewati</button>' +
      '<button type="button" class="skd-doa-go" id="skdDoaGo">Aamiin, Mulai Belajar →</button>' +
      '</div></div>' +
      '</div>';
    document.body.appendChild(ov);

    var tabs = ov.querySelector(".skd-doa-tabs");
    PRAYERS.forEach(function (p) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "skd-doa-tab";
      b.dataset.rel = p.id;
      b.setAttribute("role", "tab");
      b.innerHTML = '<span>' + p.icon + '</span><span>' + p.name + '</span>';
      b.addEventListener("click", function () {
        lset(LS_REL, p.id);
        renderPrayer(ov, p);
      });
      tabs.appendChild(b);
    });

    var close = function () {
      sset(SS_SESS, String(Date.now()));
      lset("skd-doa-lastday", new Date().toISOString().slice(0, 10));
      ov.classList.remove("is-open");
    };
    ov.querySelector(".skd-doa-x").addEventListener("click", close);
    ov.querySelector("#skdDoaSkip").addEventListener("click", close);
    ov.querySelector("#skdDoaGo").addEventListener("click", close);
    ov.addEventListener("click", function (e) { if (e.target === ov) close(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && ov.classList.contains("is-open")) {
        e.stopPropagation();
        close();
      }
    }, true);

    var cb = ov.querySelector("#skdDoaEvery");
    cb.checked = lget(LS_EVERY, "0") === "1";
    cb.addEventListener("change", function () { lset(LS_EVERY, cb.checked ? "1" : "0"); });

    return ov;
  }

  function renderPrayer(ov, p) {
    var card = ov.querySelector(".skd-doa-card");
    if (card) card.style.setProperty("--doa-ac", p.accent);
    ov.querySelectorAll(".skd-doa-tab").forEach(function (b) {
      var on = b.dataset.rel === p.id;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    var body = ov.querySelector("#skdDoaBody");
    body.innerHTML =
      '<div class="skd-doa-anim">' +
      (p.script ? '<div class="skd-doa-ar">' + p.script + '</div>' : '') +
      (p.latin ? '<p class="skd-doa-lat">' + p.latin + '</p>' : '') +
      '<p class="skd-doa-txt">' + p.text + '</p>' +
      '</div>';
    var amUl = ov.querySelector("#skdDoaAmList");
    if (amUl && Array.isArray(p.amalan)) {
      amUl.innerHTML = p.amalan.map(function (t, i) {
        return '<li style="--dl:' + (i * 55) + 'ms"><span class="skd-doa-ck" aria-hidden="true">✓</span><span>' + t + '</span></li>';
      }).join("");
      amUl.querySelectorAll("li").forEach(function (li) {
        li.onclick = function () { li.classList.toggle("is-ck"); };
      });
    }
    var go = ov.querySelector("#skdDoaGo");
    go.textContent = p.cta;
  }

  function openDoaModal() {
    var ov = ensureModal();
    renderPrayer(ov, getRel());
    ov.classList.add("is-open");
  }

  function mountLessonPill() {
    var les = document.getElementById("lesson");
    if (!les || les.hidden) return;
    if (window.__skdHasLtoolDoa || les.querySelector(".skd-ltool [data-act='doa']")) {
      les.querySelectorAll(".skd-doa-pill").forEach(function (el) { el.remove(); });
      return;
    }
    if (les.querySelector(".skd-doa-pill")) return;
    var bar = les.querySelector(".skd-u-bar") || les.querySelector(".back") || les.firstElementChild;
    if (!bar) return;
    injectStyle();
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "skd-doa-pill";
    btn.textContent = "Doa Belajar";
    btn.title = "Buka doa sebelum belajar";
    btn.addEventListener("click", openDoaModal);
    if (bar.classList && bar.classList.contains("skd-u-bar")) bar.appendChild(btn);
    else bar.insertAdjacentElement("afterend", btn);
  }

  function isSessionDone() {
    var v = sget(SS_SESS, "");
    if (!v) return false;
    // Reset otomatis kalau ganti hari atau sudah lewat 4 jam (penting untuk tab PWA di HP yang tidak pernah ditutup)
    var today = new Date().toISOString().slice(0, 10);
    if (lget("skd-doa-lastday", "") !== today) return false;
    var ts = parseInt(v, 10);
    if (!isNaN(ts) && ts > 1000000000000 && (Date.now() - ts) > 4 * 60 * 60 * 1000) return false;
    return true;
  }

  var _doaTimer = 0;
  function onLessonOpened() {
    setTimeout(mountLessonPill, 150);
    setTimeout(mountLessonPill, 480);
    var every = lget(LS_EVERY, "0") === "1";
    if (every || !isSessionDone()) {
      clearTimeout(_doaTimer);
      _doaTimer = setTimeout(function () {
        var les = document.getElementById("lesson");
        var ov = document.getElementById("skdDoaOv");
        if (les && !les.hidden && (!ov || !ov.classList.contains("is-open"))) {
          openDoaModal();
        }
      }, 240);
    }
  }

  window.__skdOpenDoa = openDoaModal;
  window.addEventListener("skd-lesson-change", onLessonOpened);

  /* Lightweight observer on #lesson ONLY (no subtree:true!) so clicking #peta .lcard,
     #lbCard, or calling openLesson() ALWAYS triggers Doa Belajar reliably. */
  function attachLessonWatcher() {
    var les = document.getElementById("lesson");
    if (!les || les._skdDoaWatched) return;
    les._skdDoaWatched = true;
    var wasHidden = !!les.hidden;
    var lastHead = "";
    var check = function () {
      var nowHidden = !!les.hidden;
      var hEl = les.querySelector("h2,h1");
      var curHead = (hEl && hEl.textContent ? hEl.textContent : "").trim();
      if (nowHidden) {
        var ovClose = document.getElementById("skdDoaOv");
        if (ovClose) ovClose.classList.remove("is-open");
      } else if (wasHidden || (curHead && curHead !== lastHead) || (!isSessionDone() && !document.getElementById("skdDoaOv"))) {
        if (curHead) lastHead = curHead;
        onLessonOpened();
      }
      wasHidden = nowHidden;
    };
    new MutationObserver(check).observe(les, { attributes: true, attributeFilter: ["hidden"], childList: true });
    document.addEventListener("click", function (ev) {
      var t = ev.target && ev.target.closest && ev.target.closest("#peta .lcard, .tile, #lbCard, .skd-mm-node, .rec-go");
      if (t) {
        setTimeout(check, 220);
        setTimeout(check, 550);
      }
    }, true);
    if (!les.hidden) check();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", attachLessonWatcher);
  } else {
    attachLessonWatcher();
  }
})();
