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
      "#skdDoaOv{position:fixed;inset:0;z-index:10060;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(15,23,42,.58);opacity:0;visibility:hidden;transition:opacity .2s ease,visibility .2s ease}" +
      "#skdDoaOv.is-open{opacity:1;visibility:visible}" +
      ".skd-doa-card{width:100%;max-width:480px;max-height:90vh;overflow-y:auto;background:var(--card,#fff);color:var(--ink,#0f172a);border-radius:20px;padding:22px 20px 18px;box-shadow:0 24px 60px rgba(15,23,42,.28);border:1px solid rgba(15,23,42,.08);position:relative}" +
      "html[data-theme='dark'] .skd-doa-card{background:#161c28;color:#eef2f7;border-color:rgba(255,255,255,.1)}" +
      "html[data-theme='sepia'] .skd-doa-card{background:#fbf5e6;color:#2c2419;border-color:rgba(92,70,40,.14)}" +
      ".skd-doa-top{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px}" +
      ".skd-doa-kicker{font-size:11.5px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#0f766e}" +
      "html[data-theme='dark'] .skd-doa-kicker{color:#5eead4}" +
      ".skd-doa-x{border:none;background:transparent;color:inherit;opacity:.65;font-size:20px;line-height:1;padding:4px 8px;cursor:pointer;border-radius:8px}" +
      ".skd-doa-x:hover{opacity:1;background:rgba(148,163,184,.16)}" +
      ".skd-doa-h{margin:0 0 12px;font-size:19px;font-weight:800;line-height:1.25}" +
      ".skd-doa-tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:14px}" +
      ".skd-doa-tab{display:flex;align-items:center;justify-content:center;gap:5px;padding:8px 6px;border-radius:11px;border:1.5px solid rgba(148,163,184,.32);background:transparent;color:inherit;font-size:12.5px;font-weight:700;cursor:pointer;transition:background .15s,border-color .15s,color .15s}" +
      ".skd-doa-tab:hover{border-color:#0f766e}" +
      ".skd-doa-tab.is-on{background:#0f766e;border-color:#0f766e;color:#fff}" +
      ".skd-doa-box{background:rgba(15,118,110,.06);border:1px solid rgba(15,118,110,.16);border-radius:14px;padding:15px 16px;margin-bottom:14px}" +
      "html[data-theme='dark'] .skd-doa-box{background:rgba(94,234,212,.07);border-color:rgba(94,234,212,.18)}" +
      ".skd-doa-ar{font-family:'Amiri','Scheherazade New','Traditional Arabic','Arabic Typesetting',serif;font-size:29px;line-height:2.05;text-align:center;direction:rtl;font-weight:400;letter-spacing:0;margin:4px 0 10px}" +
      ".skd-doa-lat{font-size:13.5px;font-style:italic;font-weight:600;opacity:.92;margin:0 0 8px;line-height:1.5}" +
      ".skd-doa-txt{font-size:14.2px;line-height:1.65;margin:0}" +
      ".skd-doa-am{margin-bottom:13px;padding:11px 13px;border-radius:12px;background:rgba(148,163,184,.08);border:1px solid rgba(148,163,184,.2)}" +
      "html[data-theme='dark'] .skd-doa-am{background:rgba(255,255,255,.04);border-color:rgba(148,163,184,.18)}" +
      ".skd-doa-am summary{font-size:12.5px;font-weight:800;cursor:pointer;list-style:none;display:flex;align-items:center;justify-content:space-between;color:inherit}" +
      ".skd-doa-am summary::-webkit-details-marker{display:none}" +
      ".skd-doa-am summary::after{content:'▾';font-size:12px;opacity:.6;transition:transform .15s}" +
      ".skd-doa-am[open] summary::after{transform:rotate(180deg)}" +
      ".skd-doa-am ul{margin:8px 0 0;padding-left:16px;font-size:12.8px;line-height:1.55}" +
      ".skd-doa-am li{margin:4px 0}" +
      ".skd-doa-opt{display:flex;align-items:center;gap:8px;font-size:12.5px;opacity:.8;margin-bottom:14px;cursor:pointer;user-select:none}" +
      ".skd-doa-acts{display:flex;align-items:center;gap:8px}" +
      ".skd-doa-go{flex:1;padding:11px 14px;border:none;border-radius:12px;background:#0f766e;color:#fff;font-size:14px;font-weight:800;cursor:pointer}" +
      ".skd-doa-go:hover{filter:brightness(1.06)}" +
      ".skd-doa-skip{padding:11px 14px;border:1.5px solid rgba(148,163,184,.38);border-radius:12px;background:transparent;color:inherit;font-size:13.5px;font-weight:700;cursor:pointer}" +
      ".skd-doa-pill{display:inline-flex;align-items:center;gap:5px;padding:6px 11px;border-radius:999px;border:1px solid rgba(15,118,110,.28);background:rgba(15,118,110,.08);color:#0f766e;font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap}" +
      "html[data-theme='dark'] .skd-doa-pill{color:#5eead4;border-color:rgba(94,234,212,.3);background:rgba(94,234,212,.1)}" +
      "@media (max-width:440px){.skd-doa-card{padding:18px 15px 15px;border-radius:16px}.skd-doa-h{font-size:17px}.skd-doa-tab{font-size:11.8px;padding:7px 4px;gap:4px}.skd-doa-ar{font-size:25px;line-height:1.95}.skd-doa-acts{flex-wrap:wrap}.skd-doa-go{min-width:170px}}" +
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
      '<div class="skd-doa-top"><span class="skd-doa-kicker">Doa Sebelum Belajar</span><button type="button" class="skd-doa-x" aria-label="Tutup">×</button></div>' +
      '<h3 class="skd-doa-h" id="skdDoaTitle">Tenang sebentar, berdoa dulu sebelum mulai belajar</h3>' +
      '<div class="skd-doa-tabs" role="tablist" aria-label="Pilih agama"></div>' +
      '<div class="skd-doa-box" id="skdDoaBody"></div>' +
      '<details class="skd-doa-am" id="skdDoaAm" open><summary>Amalan baik &amp; ikhtiar batin menuju lolos CPNS</summary><ul id="skdDoaAmList"></ul></details>' +
      '<label class="skd-doa-opt"><input type="checkbox" id="skdDoaEvery"> <span>Tampilkan setiap kali buka bab materi (kalau tidak dicentang: cukup 1× per sesi belajar)</span></label>' +
      '<div class="skd-doa-acts">' +
      '<button type="button" class="skd-doa-skip" id="skdDoaSkip">Lewati</button>' +
      '<button type="button" class="skd-doa-go" id="skdDoaGo">Aamiin, Mulai Belajar →</button>' +
      '</div>' +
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
    ov.querySelectorAll(".skd-doa-tab").forEach(function (b) {
      var on = b.dataset.rel === p.id;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
      if (on) { b.style.background = p.accent; b.style.borderColor = p.accent; }
      else { b.style.background = ""; b.style.borderColor = ""; }
    });
    var body = ov.querySelector("#skdDoaBody");
    body.innerHTML =
      (p.script ? '<div class="skd-doa-ar">' + p.script + '</div>' : '') +
      (p.latin ? '<p class="skd-doa-lat">' + p.latin + '</p>' : '') +
      '<p class="skd-doa-txt">' + p.text + '</p>';
    var amUl = ov.querySelector("#skdDoaAmList");
    if (amUl && Array.isArray(p.amalan)) {
      amUl.innerHTML = p.amalan.map(function (t) { return "<li>" + t + "</li>"; }).join("");
    }
    var go = ov.querySelector("#skdDoaGo");
    go.textContent = p.cta;
    go.style.background = p.accent;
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
