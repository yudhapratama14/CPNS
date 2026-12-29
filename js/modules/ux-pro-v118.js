/* ==========================================================================
   Saku CPNS — v118:
   - Daftar ★ Soal Favoritku di Progres Saya (baca skd-fav-q)
   - Mode 'Coba Ulang Soal Salah Saja' di Latihan Soal
   - Indeks Pasal UUD 1945 & UU Penting di dalam Modal Glosarium
   ========================================================================== */
(function () {
  "use strict";

  var lsGet = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };
  var lsSet = function (k, v) { try { localStorage.setItem(k, String(v)); } catch (e) {} };
  function jget(k, fb) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; } catch (e) { return fb; } }
  function escHtml(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }

  /* ---- 1. Daftar ★ Soal Favoritku di Progres Saya ---- */
  var FAV_KEY = "skd-fav-q";
  function mountFavListCard() {
    var host = document.getElementById("skdPgPlus");
    if (!host || document.getElementById("skdFavCard")) return;
    var card = document.createElement("div");
    card.id = "skdFavCard";
    card.className = "pgx-card";
    function draw() {
      var arr = jget(FAV_KEY, []);
      if (!Array.isArray(arr)) arr = [];
      var head = '<h3><span>★ Soal Favoritku</span><small style="opacity:.75">' + arr.length + ' tersimpan</small></h3>';
      if (!arr.length) {
        card.innerHTML = head + '<p class="pgx-sub" style="margin:0">Belum ada soal favorit. Klik tombol <b>☆ Simpan</b> di kartu pembahasan tryout untuk menyimpan soal sulit di sini.</p>';
        return;
      }
      card.innerHTML =
        head +
        '<div style="display:grid;gap:6px;margin-top:8px;max-height:240px;overflow-y:auto">' +
        arr.map(function (q, i) {
          var qTxt = typeof q === "string" ? q : ((q && (q.q || q.text)) || "");
          return '<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px;padding:8px 10px;border-radius:10px;background:rgba(16,44,82,.05);font-size:12.5px;line-height:1.45">' +
            '<span>' + escHtml(qTxt) + '</span>' +
            '<button type="button" data-fdel="' + i + '" class="skd-hist-del" aria-label="Hapus favorit" style="flex:none;width:24px;height:24px;font-size:13px">×</button>' +
            '</div>';
        }).join("") +
        '</div>' +
        '<div class="pgx-acts" style="margin-top:8px"><button type="button" class="pgx-btn" id="skdFavClr">Hapus semua favorit</button></div>';
      card.querySelectorAll("[data-fdel]").forEach(function (b) {
        b.onclick = function () {
          var idx = parseInt(b.dataset.fdel, 10);
          var list = jget(FAV_KEY, []);
          if (Array.isArray(list)) { list.splice(idx, 1); lsSet(FAV_KEY, JSON.stringify(list)); }
          draw();
        };
      });
      var clr = card.querySelector("#skdFavClr");
      if (clr) clr.onclick = function () {
        var doClear = function () { localStorage.removeItem(BM_KEY); renderBm(); if (window.__skdToast) window.__skdToast("Semua soal favorit dihapus."); };
        if (typeof window.__skdConfirm === "function") { window.__skdConfirm("Hapus semua favorit?", "Semua soal favorit tersimpan akan dihapus.", "Hapus", doClear); return; }
        doClear(); return;
        lsSet(FAV_KEY, "[]");
        draw();
      };
    }
    draw();
    host.appendChild(card);
  }

  /* ---- 2. Mode 'Coba Ulang Soal Salah Saja' di Latihan ---- */
  var WRONG_SESS = [];
  function captureWrongPractice() {
    var bad = document.querySelector("#lesson .qfb.bad");
    if (!bad || bad.dataset.skdWrCap) return;
    bad.dataset.skdWrCap = "1";
    var qEl = document.querySelector("#lesson .qq, #lesson .q-stem, #lesson .q-text");
    var qTxt = ((qEl && qEl.textContent) || "").replace(/\s+/g, " ").trim().slice(0, 180);
    if (qTxt.length < 10) return;
    if (!WRONG_SESS.some(function (x) { return x.q === qTxt; })) {
      WRONG_SESS.push({ q: qTxt, at: Date.now() });
    }
    mountWrongRetryBtn();
  }
  function mountWrongRetryBtn() {
    var lesson = document.getElementById("lesson");
    if (!lesson || lesson.hidden || !WRONG_SESS.length) return;
    var btn = document.getElementById("skdWrRetryBtn");
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.id = "skdWrRetryBtn";
      btn.style.cssText = "position:fixed;left:16px;bottom:138px;z-index:890;padding:8px 13px;border-radius:999px;border:1.5px solid #D97706;background:#FFFBEB;color:#92400E;font-size:12px;font-weight:800;box-shadow:0 8px 20px -8px rgba(180,83,9,.35);cursor:pointer";
      btn.addEventListener("click", function () {
        var ov = document.getElementById("skdBatOv");
        if (!ov) {
          ov = document.createElement("div");
          ov.id = "skdBatOv";
          ov.innerHTML = '<div id="skdBatBox"></div>';
          ov.addEventListener("click", function (e) { if (e.target === ov) ov.hidden = true; });
          document.body.appendChild(ov);
        }
        ov.hidden = false;
        var box = ov.querySelector("#skdBatBox");
        box.innerHTML =
          '<div class="bat-head"><h3>🔁 Ulang Soal Salah (' + WRONG_SESS.length + ')</h3><button type="button" class="pgx-btn" id="wrX">Tutup</button></div>' +
          '<p class="bat-sub">Daftar soal yang tadi salah di sesi latihan ini. Baca ulang intinya sebelum lanjut!</p>' +
          '<ol style="margin:8px 0 12px;padding-left:18px;display:grid;gap:8px;max-height:55vh;overflow-y:auto">' +
          WRONG_SESS.map(function (w) { return '<li style="font-size:13px;line-height:1.5">' + escHtml(w.q) + '</li>'; }).join("") +
          '</ol>' +
          '<div class="pgx-acts bat-acts"><button type="button" class="pgx-btn pri" id="wrClr">✓ Sudah Paham (Kosongkan)</button></div>';
        box.querySelector("#wrX").onclick = function () { ov.hidden = true; };
        box.querySelector("#wrClr").onclick = function () { WRONG_SESS = []; ov.hidden = true; btn.remove(); };
      });
      document.body.appendChild(btn);
    }
    btn.textContent = "🔁 Soal Salah (" + WRONG_SESS.length + ")";
  }

  /* ---- 3. Indeks Pasal UUD 1945 & UU Penting di Modal Glosarium ---- */
  var PASAL_IDX = [
    ["Pasal 1 ayat (3) UUD 1945", "Negara Indonesia adalah negara hukum."],
    ["Pasal 18B ayat (2) UUD 1945", "Negara mengakui & menghormati kesatuan masyarakat hukum adat beserta hak tradisionalnya sesuai prinsip NKRI."],
    ["Pasal 20 ayat (5) UUD 1945", "RUU yang disetujui bersama namun tidak disahkan Presiden dalam 30 hari otomatis sah menjadi UU."],
    ["Pasal 22 UUD 1945 (Perppu)", "Kegentingan memaksa: Perppu harus mendapat persetujuan DPR pada masa sidang berikutnya; jika ditolak wajib dicabut."],
    ["Pasal 24A UUD 1945 (MA)", "Mahkamah Agung berwenang menguji peraturan perundang-undangan di bawah UU terhadap UU."],
    ["Pasal 24C UUD 1945 (MK)", "Mahkamah Konstitusi berwenang menguji UU terhadap UUD NRI 1945 & memutus sengketa kewenangan lembaga negara."],
    ["Pasal 27 ayat (3) & 30(1)", "Setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara & pertahanan keamanan negara."],
    ["Pasal 28I ayat (3) UUD 1945", "Identitas budaya dan hak masyarakat tradisional dihormati selaras dengan perkembangan zaman dan peradaban."],
    ["Pasal 29 ayat (2) UUD 1945", "Negara menjamin kemerdekaan tiap penduduk untuk memeluk agama dan beribadat menurut agamanya masing-masing."],
    ["Pasal 35–36B UUD 1945", "Identitas negara: 35 Bendera Merah Putih · 36 Bahasa Indonesia · 36A Garuda Pancasila · 36B Lagu Indonesia Raya."],
    ["UU 12/2011 (Hierarki)", "Pasal 7(1): UUD 1945 → TAP MPR → UU/Perppu (setara) → PP → Perpres → Perda Provinsi → Perda Kab/Kota."],
    ["UU 20/2023 (ASN)", "Mengatur manajemen ASN (PNS & PPPK) serta nilai dasar BerAKHLAK (Bangga Melayani Bangsa)."],
    ["UU 23/2014 (Pemda)", "6 urusan absolut pusat: politik luar negeri, pertahanan, keamanan, yustisi, moneter/fiskal, agama."],
    ["UU 27/2022 (PDP)", "Pelindungan Data Pribadi warga negara, melarang penyebaran/unggahan data rahasia tanpa dasar hukum."],
    ["UU 20/2001 (Tipikor)", "Gratifikasi terkait jabatan wajib dilaporkan ke KPK maksimal 30 hari kerja sejak diterima (Pasal 12C)."],
    ["UU 3/2002 & UU 23/2019", "4 jalur bela negara resmi: PKn, Latsarmil, prajurit TNI, dan pengabdian sesuai profesi."],
    ["Deklarasi Djuanda / UNCLOS", "Batas laut teritorial RI = 12 mil laut (mengganti Ordonansi 1939: 3 mil) dan ZEE 200 mil laut."]
  ];

  function mountPasalIndex() {
    var sgRes = document.querySelector(".sg-ov.is-open .sg-res");
    if (!sgRes) return;
    var inp = document.querySelector(".sg-ov.is-open input");
    var q = ((inp && inp.value) || "").trim().toLowerCase();
    var ex = sgRes.querySelector("#skdPasalIdx");
    var hits = q
      ? PASAL_IDX.filter(function (p) { return (p[0] + " " + p[1]).toLowerCase().indexOf(q) >= 0; })
      : PASAL_IDX.slice(0, 6);
    if (!hits.length) { if (ex) ex.remove(); return; }
    if (!ex) {
      ex = document.createElement("div");
      ex.id = "skdPasalIdx";
      ex.style.cssText = "margin:0 0 12px;padding:12px;border-radius:14px;background:rgba(16,44,82,.04);border:1px solid rgba(16,44,82,.12)";
      sgRes.insertBefore(ex, sgRes.firstChild);
    }
    ex.innerHTML =
      '<div style="font-size:11.5px;font-weight:800;letter-spacing:.04em;color:#0F766E;margin-bottom:6px">INDEKS PASAL &amp; UU PENTING (' + hits.length + ')</div>' +
      '<div style="display:grid;gap:6px">' +
      hits.map(function (p) {
        return '<div style="padding:7px 10px;border-radius:10px;background:#FFFFFF;border:1px solid rgba(16,44,82,.08);font-size:12.5px;line-height:1.45;color:#1E293B">' +
          '<b style="color:#102C52">' + escHtml(p[0]) + '</b><br>' + escHtml(p[1]) +
          '</div>';
      }).join("") +
      '</div>';
  }

  /* ---- 4. Pastikan Diagram Radar Peta Kelemahan (#pgRadar) SELALU tampil di atas Tab Peta ---- */
  function ensureRadarMounted() {
    var slot = document.getElementById("pgRadar");
    if (slot && !slot.querySelector(".rdr-card") && typeof window.__rdrMount === "function") {
      try { window.__rdrMount(); } catch (e) {}
    }
    var oldBtn = document.getElementById("skdJumpRadar");
    if (oldBtn) oldBtn.remove();
  }

  /* ---- 5. Pisahkan kartu #skdPgPlus agar HANYA tampil di tab Progres yang sesuai + auto full-width ---- */
  function scopeProgresCardsByTab(forceTab) {
    var host = document.getElementById("skdPgPlus");
    if (!host) return;
    var activeTabEl = document.querySelector("#bpPanel .pg-tab.is-on");
    var tab = forceTab || (activeTabEl ? (activeTabEl.dataset.pgtab || "peta") : (jget("skd-pg-tab", "peta") || "peta"));
    var visible = [];
    Array.from(host.children).forEach(function (card) {
      var id = card.id || "";
      var txt = (card.querySelector("h3") || {}).textContent || "";
      var show = false;
      if (id === "skdSm2Card" || id === "skdFavCard") {
        show = (tab === "peta");
      } else if (id === "skdHm90Card" || id === "skdRoadmapCard" || /Heatmap|Peta Jalan/i.test(txt)) {
        show = (tab === "rencana");
      } else if (id === "skdUPrefsCard" || id === "skdTrophyCard" || id === "skdCheatCard" || /Lencana|Alat Cepat|Cheat-Sheet/i.test(txt)) {
        show = (tab === "target");
      } else if (id === "skdEmailRec" || id === "skdFaqCard") {
        show = (tab === "analisis");
      } else {
        show = (tab === "peta");
      }
      card.style.display = show ? "" : "none";
      card.classList.remove("pgx-full");
      if (show) visible.push(card);
    });
    if (visible.length === 1) {
      visible[0].classList.add("pgx-full");
    }
  }

  /* ---- 6. Sub-filter cepat di Tab Analisis agar 12 kartu rapi & mudah dipilih ---- */
  var AN_CAT = "all";
  function applyAnalisisFilter() {
    var pane = document.querySelector("#bpPanel .pg-pane");
    var isAn = !!document.querySelector('#bpPanel .pg-tab.is-on[data-pgtab="analisis"]');
    var bar = document.getElementById("skdAnFilter");
    if (!pane || !isAn) { if (bar) bar.remove(); return; }
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "skdAnFilter";
      bar.setAttribute("role", "tablist");
      bar.setAttribute("aria-label", "Filter bagian analisis");
      var pills = [
        ["all", "Semua"],
        ["pred", "Prediksi & Tren"],
        ["err", "Kecepatan & Salah"],
        ["hist", "Riwayat & Ambang"],
        ["bak", "Ekspor & Backup"]
      ];
      bar.innerHTML = pills.map(function (p) {
        return '<button type="button" data-anf="' + p[0] + '" class="' + (p[0] === AN_CAT ? "is-on" : "") + '">' + p[1] + '</button>';
      }).join("");
      bar.addEventListener("click", function (e) {
        var b = e.target.closest("button[data-anf]");
        if (!b) return;
        AN_CAT = b.dataset.anf;
        bar.querySelectorAll("button").forEach(function (x) { x.classList.toggle("is-on", x.dataset.anf === AN_CAT); });
        applyAnalisisFilter();
      });
      pane.insertBefore(bar, pane.firstChild);
    }
    var cards = Array.from(pane.querySelectorAll(".bp-card, .pg4-c"));
    cards.forEach(function (c) {
      if (c.querySelector(".pgx-bdg")) return; // tetap sembunyikan badge duplikat
      var t = ((c.querySelector("h3,.bp-t") || {}).textContent || "").toLowerCase();
      var cat = "hist";
      if (/prediksi|tren/.test(t)) cat = "pred";
      else if (/kecepatan|kesalahan|akurasi|alasan salah|bab terlemah|posisi/.test(t)) cat = "err";
      else if (/bagikan|cadangan|ekspor/.test(t)) cat = "bak";
      c.style.display = (AN_CAT === "all" || AN_CAT === cat) ? "" : "none";
    });
    var plus = document.getElementById("skdPgPlus");
    if (plus) {
      ["skdEmailRec", "skdFaqCard"].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) el.style.display = (AN_CAT === "all" || AN_CAT === "bak") ? "" : "none";
      });
    }
  }

  function tick() {
    ensureRadarMounted();
    mountFavListCard();
    scopeProgresCardsByTab();
    applyAnalisisFilter();
    captureWrongPractice();
    var wrBtn = document.getElementById("skdWrRetryBtn");
    if (wrBtn) {
      var vb = document.getElementById("view-belajar");
      var ls = document.getElementById("lesson");
      var onQuiz = !!(vb && vb.classList.contains("is-active") && ls && !ls.hidden && ls.querySelector('.tabs2 button[data-t="latihan"].is-active'));
      wrBtn.hidden = !onQuiz;
    }
    mountPasalIndex();
  }
  function init() {
    tick();
    window.addEventListener("skd-pgplus-ready", function () { tick(); setTimeout(tick, 40); });
    document.addEventListener("click", function (e) {
      var tb = e.target && e.target.closest && e.target.closest("#bpPanel .pg-tab");
      if (tb) {
        var nextTab = tb.dataset.pgtab || "peta";
        scopeProgresCardsByTab(nextTab);
        setTimeout(function () { tick(); scopeProgresCardsByTab(nextTab); }, 95);
        return;
      }
      if (e.target && e.target.closest && e.target.closest(".nav-btn[data-view='progres']")) {
        setTimeout(tick, 0);
        setTimeout(tick, 110);
      }
    }, true);
    var vp = document.getElementById("view-progres");
    if (vp) {
      new MutationObserver(window.__debounce ? window.__debounce(tick, 180) : tick)
        .observe(vp, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "hidden"] });
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
