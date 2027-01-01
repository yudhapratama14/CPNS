/* ==========================================================================
   Saku CPNS - Community, Transparency, Diagnostics & Offline Cache (v295+)
   Covers #73-#80, #85, #86, #89, #90 + Global Helpers (#38, #49)
   ========================================================================== */
(function () {
  "use strict";

  var CUR_VER_CODE = "v639";
  var APP_VER = CUR_VER_CODE + " (Kepmen PANRB 674/2026)";
  var SEEN_VER_KEY = "skd-seen-ver-v1";
  var diagErrors = [];
  /* v634: Pelindung global localStorage anti-QuotaExceededError (otomatis bersihkan cache non-esensial saja) */
  try {
    if (window.Storage && Storage.prototype && !Storage.prototype.__skdQuotaGuarded) {
      var origSetItem = Storage.prototype.setItem;
      Storage.prototype.setItem = function (k, v) {
        try {
          return origSetItem.call(this, k, v);
        } catch (err) {
          if (this === window.localStorage && err && (err.name === "QuotaExceededError" || err.code === 22)) {
            try {
              var drop = [];
              for (var i = 0; i < localStorage.length; i++) {
                var dk = localStorage.key(i);
                if (dk && /^(skd-offcache-|skd-fx-|skd-screentime-)/.test(dk)) drop.push(dk);
              }
              drop.forEach(function (dk) { try { localStorage.removeItem(dk); } catch (_) {} });
              return origSetItem.call(this, k, v);
            } catch (_) {}
          }
          throw err;
        }
      };
      Storage.prototype.__skdQuotaGuarded = true;
    }
  } catch (e) {}
  function hasUnreadUpdate() {
    try {
      var prev = localStorage.getItem(SEEN_VER_KEY);
      return !!prev && prev !== CUR_VER_CODE;
    } catch (e) { return false; }
  }
  function markUpdateSeen() {
    try { localStorage.setItem(SEEN_VER_KEY, CUR_VER_CODE); } catch (e) {}
    var b = document.querySelector("#skdInfoBtn .skd-info-new");
    if (b) b.remove();
  }

  /* #49: Single source of truth untuk status & aktivasi Progres Saya */
  window.__skdPro = {
    isPro: function () {
      try { return (typeof window.__pdKode === "function" && !!window.__pdKode()) || !!localStorage.getItem("pd-kode"); }
      catch (e) { return false; }
    },
    openActivate: function () {
      if (typeof window.__pdOpen === "function") { window.__pdOpen(); return; }
      var b = document.getElementById("pdBtn") || document.querySelector("[data-pd], .pd-btn, [data-pd-open]");
      if (b) b.click();
    }
  };

  /* #38: Body scroll lock helper saat modal terbuka */
  function syncModalLock() {
    var anyOpen = !!document.querySelector("#skdInfoOv:not([hidden]), #skdUpdOv:not([hidden]), #skdCfmOv:not([hidden]), #skdLogOv:not([hidden]), #skdAdmOv:not([hidden])");
    document.documentElement.classList.toggle("skd-modal-lock", anyOpen);
  }
  window.__skdSyncModalLock = syncModalLock;

  /* ---- #90: Lightweight Local Diagnostic Ring Buffer ---- */
  window.addEventListener("error", function (e) {
    if (diagErrors.length >= 10) diagErrors.shift();
    diagErrors.push((e && e.message) ? String(e.message).slice(0, 120) : "Script error");
  });
  window.addEventListener("unhandledrejection", function (e) {
    if (diagErrors.length >= 10) diagErrors.shift();
    diagErrors.push("Promise: " + String((e && e.reason) || "rejected").slice(0, 100));
  });

  function getDiagText() {
    var swOn = "serviceWorker" in navigator && !!navigator.serviceWorker.controller;
    return [
      "Saku CPNS " + APP_VER,
      "Layar: " + window.innerWidth + "x" + window.innerHeight,
      "Online: " + (navigator.onLine !== false ? "Ya" : "Offline"),
      "SW: " + (swOn ? "Aktif" : "Belum"),
      "Error lokal: " + (diagErrors.length ? diagErrors.join(" | ") : "0")
    ].join(" · ");
  }
  window.__skdDiag = {
    getErrors: function () { return diagErrors.slice(); },
    clearErrors: function () { diagErrors.length = 0; },
    getText: getDiagText,
    getVersion: function () { return APP_VER; }
  };

  /* ---- #85: Integrity Checksum Helper (FNV-1a 32-bit) for Progres JSON ---- */
  window.__skdChecksum = function (str) {
    var h = 2166136261;
    var s = String(str || "");
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(16).padStart(8, "0");
  };

  /* ---- #86: Offline Fallback Cache for Leaderboard & Donor Wall ---- */
  if (typeof window.fetch === "function" && !window.__skdFetchWrapped) {
    window.__skdFetchWrapped = true;
    var origFetch = window.fetch.bind(window);
    window.fetch = function (input, init) {
      var url = typeof input === "string" ? input : (input && input.url) || "";
      var ep = window.SAKU_ENDPOINT || "";
      var isGet = !init || !init.method || String(init.method).toUpperCase() === "GET";
      var isPublicGet = ep && isGet && url.indexOf(ep) === 0 && (url.indexOf("a=rank") > -1 || url.indexOf("a=") === -1);
      if (!isPublicGet) return origFetch(input, init);
      var ck = "skd-offcache-" + window.__skdChecksum(url);
      return origFetch(input, init).then(function (res) {
        if (res && res.ok) {
          res.clone().text().then(function (txt) {
            if (txt && txt.length < 45000) {
              try { localStorage.setItem(ck, txt); } catch (e) {}
            }
          }).catch(function () {});
        }
        return res;
      }).catch(function (err) {
        try {
          var cached = localStorage.getItem(ck);
          if (cached) {
            return new Response(cached, { status: 200, headers: { "Content-Type": "application/json", "X-Saku-Offline": "1" } });
          }
        } catch (e) {}
        throw err;
      });
    };
  }

  /* ---- #89: Anti-Double-Submit Cooldown Guard (2.5s) ---- */
  var SUBMIT_SEL = "#srSend, #pdSave, #rkSend, .kp-submit";
  document.addEventListener("click", function (ev) {
    var b = ev.target && ev.target.closest && ev.target.closest(SUBMIT_SEL);
    if (!b) return;
    var now = Date.now();
    if (b._skdCool && now - b._skdCool < 2500) {
      ev.preventDefault();
      ev.stopImmediatePropagation();
      return;
    }
    b._skdCool = now;
  }, true);

  /* ---- #73, #76, #77, #80: Info, Changelog, Transparansi & FAQ Modal ---- */
  function countTotals() {
    var qzMap = typeof QZ !== "undefined" ? QZ : window.QZ;
    var matMap = typeof MATERI !== "undefined" ? MATERI : window.MATERI;
    var qN = 0, mN = 0;
    if (qzMap) Object.keys(qzMap).forEach(function (k) { if (Array.isArray(qzMap[k])) qN += qzMap[k].length; });
    if (matMap) mN = Object.keys(matMap).filter(function (k) { return k.indexOf("__") !== 0; }).length;
    return { qN: qN, mN: mN };
  }

  function openInfoModal(startTab) {
    var ov = document.getElementById("skdInfoOv");
    if (!ov) {
      ov = document.createElement("div");
      ov.id = "skdInfoOv";
      ov.setAttribute("role", "dialog");
      ov.setAttribute("aria-modal", "true");
      ov.innerHTML = '<div class="skd-info-box" id="skdInfoBox"></div>';
      ov.addEventListener("click", function (ev) { if (ev.target === ov) { ov.hidden = true; syncModalLock(); } });
      document.body.appendChild(ov);
    }
    var box = ov.querySelector("#skdInfoBox");
    var tab = startTab || "baru";
    if (tab === "baru") markUpdateSeen();
    var st = countTotals();

    function render() {
      var body = "";
      if (tab === "baru") {
        body =
          '<div class="skd-cl-list">' +
            '<article class="skd-cl-card is-latest">' +
              '<div class="skd-cl-hd"><span class="skd-cl-ver">v638 · Terbaru</span><strong class="skd-cl-title">Kalkulator SKD+SKB (40%/60%), Mode Fokus Penuh &amp; Strategi 100 Menit CAT</strong></div>' +
              '<ul class="skd-cl-pts">' +
                '<li><b>Kalkulator Integrasi SKD 40% + SKB 60%:</b> simulasi skor akhir kelulusan langsung di halaman Arena Tryout (otomatis ambil skor TO terbaikmu).</li>' +
                '<li><b>Panduan Strategi 100 Menit CAT BKN:</b> pembagian waktu ideal TKP &rarr; TWK &rarr; TIU + 10 menit review di Arena Tryout.</li>' +
                '<li><b>Mode Fokus Penuh di Materi:</b> klik tombol <b>Fokus</b> untuk menyembunyikan sidebar &amp; timer saat membaca bab panjang (tekan <code>Esc</code> untuk keluar).</li>' +
                '<li><b>Target Harian Fleksibel &amp; Stylus iPad:</b> pilih target Santai 15 / Serius 30 / Ngebut 50 soal, plus coretan anti-scroll mulus untuk Apple Pencil.</li>' +
              '</ul>' +
            '</article>' +
            '<article class="skd-cl-card">' +
              '<div class="skd-cl-hd"><span class="skd-cl-ver">v637</span><strong class="skd-cl-title">Mode Sepia Nyaman, Layout iPad 2 Kolom &amp; Filter A-Z Glosarium</strong></div>' +
              '<ul class="skd-cl-pts">' +
                '<li><b>Mode Sepia Halus (Mata Minus Friendly):</b> seluruh kartu materi, flashcard, paket Tryout, dan akun kini serasi warna kertas hangat tanpa kotak putih menyilaukan.</li>' +
                '<li><b>Layout Tablet/iPad 2 Kolom:</b> grid bab materi, kartu Tryout, dan drilling kini proporsional 2 kolom di layar 768px-1080px.</li>' +
                '<li><b>Filter Abjad A-Z Glosarium:</b> lompat cepat ke huruf A sampai Z di Glosarium 405+ istilah + mikro-interaksi tekan tombol lebih halus.</li>' +
              '</ul>' +
            '</article>' +
            '<article class="skd-cl-card">' +
              '<div class="skd-cl-hd"><span class="skd-cl-ver">v636</span><strong class="skd-cl-title">Flashcard Kilat 25 Bab, Sleep Timer Audio &amp; Tabel 390px Rapi</strong></div>' +
              '<ul class="skd-cl-pts">' +
                '<li><b>Flashcard Kilat per Bab:</b> uji hafalan konsep inti &amp; jembatan keledai dalam 1 menit langsung di tiap bab materi (ketuk kartu untuk balik).</li>' +
                '<li><b>Sleep Timer Pemutar Audio:</b> atur jeda otomatis 15 menit atau 30 menit di bar Audio Ringkasan.</li>' +
                '<li><b>Dark Mode SVG &amp; Tabel HP Rapi:</b> seluruh ilustrasi diagram &amp; tabel perbandingan TWK/TIU makin tajam di Dark Mode dan nyaman digeser di layar 390px.</li>' +
              '</ul>' +
            '</article>' +
            '<article class="skd-cl-card">' +
              '<div class="skd-cl-hd"><span class="skd-cl-ver">v635</span><strong class="skd-cl-title">+40 Soal HOTS 674/2026 Baru, Bedah Jebakan &amp; Laporkan Soal</strong></div>' +
              '<ul class="skd-cl-pts">' +
                '<li><b>+40 Soal HOTS Baru:</b> +10 TWK studi kasus BKN, +10 TKP dilema AI &amp; UU PDP, +10 TIU Numerik/Cerita (Trik 15 detik), dan +10 TIU Silogisme &amp; Analitis.</li>' +
                '<li><b>Mode Bedah Jebakan:</b> otomatis menyorot kata kunci pembalik soal (<i>KECUALI</i>, <i>BUKAN</i>, <i>PALING TEPAT</i>) agar mata tidak terkecoh.</li>' +
                '<li><b>Tombol Laporkan Soal:</b> laporkan soal keliru/typo langsung dari kartu Latihan per Bab dalam 1 klik.</li>' +
              '</ul>' +
            '</article>' +
            '<article class="skd-cl-card">' +
              '<div class="skd-cl-hd"><span class="skd-cl-ver">v634</span><strong class="skd-cl-title">Performa 60fps, Auto Mode Ringan 3G/RAM Rendah &amp; Anti-Quota Error</strong></div>' +
              '<ul class="skd-cl-pts">' +
                '<li><b>Scroll 60fps &amp; Cepat di HP Kentang:</b> optimasi render baris Papan Peringkat 200+ peserta, Glosarium 405+ istilah, dan pause GPU/CPU saat tab idle.</li>' +
                '<li><b>Auto Mode Ringan Cerdas:</b> otomatis aktif untuk perangkat RAM &le; 4GB, hemat data, atau koneksi 2G/3G agar tetap mulus.</li>' +
                '<li><b>Pelindung Memori Anti-Quota Error:</b> otomatis membersihkan cache lama tanpa menyentuh progres belajar bila penyimpanan browser penuh + tutup kebocoran memori Blob URL.</li>' +
              '</ul>' +
            '</article>' +
            '<article class="skd-cl-card">' +
              '<div class="skd-cl-hd"><span class="skd-cl-ver">v633</span><strong class="skd-cl-title">Audit Zero-Bug Menyeluruh, Kartu Inti Bab &amp; Pembahasan TKP</strong></div>' +
              '<ul class="skd-cl-pts">' +
                '<li><b>Skor Subtes Hasil Tryout 100% Akurat:</b> memperbaiki tampilan rincian TWK/TIU/TKP di kartu Total Skor SKD agar selalu cocok dengan skor aktual.</li>' +
                '<li><b>Keamanan &amp; Stabilitas Modal:</b> perlindungan anti-XSS pada profil akun Google, tombol <code>Esc</code> di modal akun, dan perbaikan posisi <i>Tampilan Ringkas</i> di HP &amp; iPad Landscape.</li>' +
                '<li><b>Kartu Inti Bab Baru (Semua 25 Bab):</b> daftar bernomor 1-2-3 yang rapi, kata kunci otomatis ditebalkan, dan kotak <i>Cara cepat ingat</i> lebih kontras di Light &amp; Dark Mode.</li>' +
                '<li><b>Pembahasan TKP 100% Terisi:</b> semua soal TKP di Tryout kini selalu dilengkapi penjelasan aspek BerAKHLAK.</li>' +
                '<li><b>+8 Soal HOTS 674/2026 Baru:</b> 4 soal TIU lengkap dengan Trik Cepat dan 4 soal TKP studi kasus terbaru.</li>' +
                '<li><b>Rotasi Tablet/iPad &amp; Ulangi 1 Soal:</b> layar bebas diputar landscape di tablet, plus tombol <b>↻ Ulangi soal ini</b> di Latihan per Bab.</li>' +
                '<li><b>Lebih Tenang &amp; Lega:</b> notifikasi update cukup lewat lencana <i>Baru</i> di sidebar (tanpa popup pojok), tampilan Materi lebih lega di HP.</li>' +
              '</ul>' +
            '</article>' +
            '<article class="skd-cl-card">' +
              '<div class="skd-cl-hd"><span class="skd-cl-ver">v627</span><strong class="skd-cl-title">Lacak Kode via No HP &amp; Performa Lebih Ringan</strong></div>' +
              '<ul class="skd-cl-pts">' +
                '<li><b>Lupa Kode? Lacak via No HP:</b> tersedia langsung di menu <b>Progres Saya → Pengguna Lama</b> beserta jalur cepat DM admin.</li>' +
                '<li><b>Pembahasan TIU Lebih Rinci:</b> langkah hitungan deret, persamaan usia, dan silogisme dipecah dengan bahasa sederhana.</li>' +
                '<li><b>Stabil di HP &amp; Laptop:</b> optimasi render 110 kartu pembahasan Tryout dan kartu latihan agar lebih enteng.</li>' +
              '</ul>' +
            '</article>' +
            '<article class="skd-cl-card">' +
              '<div class="skd-cl-hd"><span class="skd-cl-ver">v623 - v626</span><strong class="skd-cl-title">Upgrade Kartu Paket Tryout &amp; Rapikan Tampilan HP</strong></div>' +
              '<ul class="skd-cl-pts">' +
                '<li><b>Kartu Paket Tryout Baru:</b> seluruh Paket 1-22 &amp; Paket Acak lebih rapi dengan status <i>Baru / Dicoba</i>, progress bar skor terbaik, dan tombol sejajar.</li>' +
                '<li><b>Sapu Bersih Tampilan HP (390px):</b> posisi badge, tombol <i>Tampilan Ringkas</i>, kontras <i>100+ Kontributor</i>, dan jarak di atas navigasi bawah dirapikan.</li>' +
              '</ul>' +
            '</article>' +
            '<article class="skd-cl-card">' +
              '<div class="skd-cl-hd"><span class="skd-cl-ver">v619 - v622</span><strong class="skd-cl-title">Ranking Tryout per Instansi CPNS 2026 + 24 Logo</strong></div>' +
              '<ul class="skd-cl-pts">' +
                '<li><b>Pilih &amp; Filter Instansi:</b> pilih 1 dari 24 Instansi Pusat CPNS 2026 di Langkah 1 Arena Tryout, lengkap dengan 24 logo instansi.</li>' +
                '<li><b>Ranking Sesama Pelamar:</b> cek peringkatmu khusus di antara peserta yang melamar instansi yang sama (skor lama tetap aman).</li>' +
              '</ul>' +
            '</article>' +
            '<article class="skd-cl-card">' +
              '<div class="skd-cl-hd"><span class="skd-cl-ver">v612 - v617</span><strong class="skd-cl-title">Pindah Progres Mudah + 6 Soal TWK HOTS Baru</strong></div>' +
              '<ul class="skd-cl-pts">' +
                '<li><b>Pindah Progres Web Lama:</b> dukungan bawa progres otomatis 1 klik maupun <b>Unduh / Impor Cadangan (.json)</b> di Progres Saya.</li>' +
                '<li><b>+6 Soal TWK HOTS Baru:</b> Nasionalisme, Integritas, Bela Negara Siber, Pancasila, UUD 1945, dan Bhinneka Tunggal Ika.</li>' +
              '</ul>' +
            '</article>' +
            '<details class="skd-cl-old"><summary>Lihat riwayat pembaruan sebelumnya (v292 - v611)</summary>' +
            '<ul class="skd-cl-old-ul">' +
            '<li><b>v611:</b> <b>Perbaikan Survei v609 (#SV-TWWL, #SV-W5YL, #SV-YJ2P, #SV-FYR6)</b>: (1) Pulihkan kompatibilitas pembahasan TO lama sebelum update (urutan paket lama &amp; pencocokan signature universal); (2) Perjelas seluruh coret-coretan &amp; ilustrasi SVG di <b>Dark Mode</b> agar setajam Light Mode; (3) Sederhanakan tampilan &amp; kurangi teks ramai di HP Android agar lebih lega; (4) Tambah 5 soal HOTS baru TWK/TKP 674/2026.</li>' +
            '<li><b>v609:</b> <b>Perbaikan Survei v604 (#SV-MZPN)</b>: Optimasi kontras <b>Dark Mode</b> untuk seluruh tanda soal yang sudah dikerjakan (nomor soal hijau/merah/kuning di Latihan per Bab &amp; Tryout CAT, opsi terpilih, progress bar &amp; badge bab selesai) agar tetap tajam di iPad/Tablet, HP, maupun Laptop.</li>' +
            '<li><b>v604:</b> <b>Perbaikan Survei v596 Batch 2 (#SV-WHK6, #SV-FRQ3, #SV-DA3W, #SV-WSVN)</b>: (1) Tambah pengaman anti-timpa di auto-sync agar perangkat kosong tidak pernah menimpa cadangan progres di server; (2) Stabilkan tampilan &amp; sentuhan saat mengerjakan soal di HP Android (<code>overflow-anchor: none</code> &amp; <code>touch-action: manipulation</code>); (3) Perinci 9 pembahasan soal TIU hitungan/cerita langkah demi langkah + tambah 5 soal TIU HOTS baru sesuai kisi-kisi Kepmen PANRB 674/2026.</li>' +
            '<li><b>v603:</b> <b>Perbaikan Survei v596 (14 Responden: #SV-W8K4, #SV-M45Z, #SV-6CWF, #SV-5LO9, #SV-FFAM, #SV-AM68)</b>: (1) Perbaiki progres Latihan per Bab yang sebelumnya tidak mencapai 100% jika ada soal salah atau indeks bergeser; (2) Perbaiki fitur <b>Ulangi Soal Salah</b> agar aktif penuh untuk semua pengguna &amp; ganti popup istirahat paksa menjadi toast halus; (3) Munculkan kembali <b>Timer Fokus</b> di HP pada posisi aman di atas bottom bar agar tidak kepencet menu utama; (4) Buat alasan opsi salah lebih spesifik per opsi (tanpa kalimat berulang); (5) Tambah kartu <b>Trik Cepat Mengingat Bab Ini</b> di setiap bab &amp; perlega jarak baca materi.</li>' +
            '<li><b>v596:</b> <b>Perbaikan Survei v591 (#SV-MQ8B)</b>: Pembahasan setelah Tryout (dan di Riwayat Tryout) kini tampil dalam mode <b>Per Soal</b> dilengkapi <b>kotak nomor 1-110 berwarna (Hijau Benar, Merah Salah, Abu Kosong)</b>, filter status Benar/Salah/Kosong, tombol <b>Sebelumnya / Berikutnya</b>, serta opsi pindah ke tampilan Semua Daftar.</li>' +
            '<li><b>v591:</b> <b>Perbaikan Survei v590 (#SV-UFCG, #SV-RFMP, #SV-2JF8, #SV-KUBY)</b>: (1) Smart-merge <code>skd-streak</code>, <code>skd-day</code>, dan <code>skd-actlog</code> saat sinkron/pulihkan cloud agar streak &amp; jumlah soal harian hari ini/kemarin tidak pernah tertimpa; (2) Tambah tombol cepat <b>A- / % / A+</b> langsung di bar atas Materi + naikkan kontras &amp; ukuran font materi agar nyaman dibaca pengguna mata minus; (3) Sisipkan soal HOTS 674/2026 sejak nomor 3 di Latihan per Bab agar tingkat kesulitannya langsung setara Tryout CAT + tambah 5 soal TIU HOTS baru berpembahasan rinci.</li>' +
            '<li><b>v584:</b> <b>Perbaikan Survei v581 (#SV-ASL6)</b>: Tampilkan ringkasan <b>nilai per subtes (TWK, TIU, TKP + status Lulus PG)</b> beserta tombol filter subtes langsung di halaman <b>Pembahasan Tryout</b>.</li>' +
            '<li><b>v582:</b> <b>Perbaikan Survei v581 (#SV-7AJX, #SV-TK5U)</b>: (1) Bersihkan seluruh tampilan kotak pembahasan &amp; catatan dari background garis buku tulis, font tulisan tangan, dan ornamen berlebih agar jauh lebih tenang untuk fokus belajar (Light, Sepia &amp; Dark Mode); (2) Tambah 15 soal HOTS baru Kepmen PANRB 674/2026 (5 TWK penalaran kasus, 5 TIU numerik/silogisme/analitis, 5 TKP layanan/TIK/profesionalisme).</li>' +
            '<li><b>v580:</b> <b>Perbaikan Survei v578 (#SV-EZ8J, #SV-5QAD)</b>: (1) Tambah kontrol skala soal <b>A- / % / A+</b> &amp; tombol 1 klik <b>1 Layar</b> di Tryout CAT serta tombol <b>A- / A+</b> di Drilling agar seluruh soal + 5 opsi muat 1 layar tanpa scroll; (2) Kurangi pengulangan soal antar paket Tryout CAT 9-22 (prioritaskan bank umum sebelum paket 1-7) dan catat soal dari semua paket ke pelacak soal baru Paket Acak.</li>' +
            '<li><b>v577:</b> <b>Perbaikan Survei v572 Batch 2 (#SV-WCG0, #SV-Q84D, #SV-YU0K, #SV-IU1Z)</b>: (1) Perbaiki bug besar sinkronisasi cloud Supabase yang sebelumnya belum menyertakan <code>skd-progress</code> &amp; <code>skd-lt-state</code>, kini seluruh 45+ kunci progres di-merge aman (tanpa saling timpa) dan akun yang sudah menautkan kode lama otomatis menarik progres dari server sebelumnya; (2) Pindah dari web lama ke <b>sakucpns.my.id</b> kini otomatis membawa progres dasar pengguna gratis; (3) Sesi Drilling &amp; Latihan Gabungan yang belum selesai kini tersimpan otomatis dengan tombol <b>Lanjutkan</b> agar tidak mengulang dari nomor 1; (4) Optimasi <code>content-visibility</code> &amp; auto Mode Ringan agar jauh lebih enteng di HP Android.</li>' +
            '<li><b>v576:</b> <b>Perbaikan Survei v572 (#SV-WDB9, #SV-O80F, #SV-3ZBN, #SV-2YHR, #SV-PN4D)</b>: (1) Tautkan kode lama ke Akun Google kini otomatis menarik &amp; menggabungkan seluruh progres lama dari server sebelumnya agar tidak hilang; (2) Pertahankan halaman bab, sub-tab, dan posisi scroll terakhir saat pindah tab browser lalu kembali; (3) Tambah <b>Latihan Gabungan Semua Bab</b> per subtes (TWK 30, TIU 35, TKP 45 soal); (4) Paket Acak Tryout CAT &amp; Latihan Gabungan kini memprioritaskan soal yang belum pernah dikerjakan agar tidak mengulang soal yang sama; (5) Perinci 19 pembahasan soal TIU agar langkah hitungannya makin jelas.</li>' +
            '<li><b>v572:</b> <b>Perbaikan Survei v552 (#SV-V71A, #SV-QQPC, #SV-YVD0, #SV-3MZ4, #SV-OQ11)</b>: (1) Perbaiki bug pemulihan kode lama yang sempat muncul "Data rusak" ketika cadangan server lama terpotong, sehingga kode valid kini langsung membuka Saku Pro &amp; siap sinkron lintas HP, Tablet/iPad, dan Laptop lewat Akun Google; (2) Tambah tombol <b>Teks Saja</b> di materi bagi pengguna yang lebih nyaman belajar tanpa gambar/coretan; (3) Rapikan hierarki navigasi sidebar &amp; performa anti-lag global.</li>' +
            '<li><b>v543:</b> <b>Audit Total 25 Bab Materi &amp; Zero-Bug Polish</b>: (1) Perbaiki ukuran maskot stikman kecil di <code>.skd-buku-card</code> agar tetap proporsional di desktop (tidak melar memenuhi kartu) sambil menjaga diagram <code>.bk-svg</code> &amp; <code>.dwg</code> tetap lebar; (2) Perbaiki tombol <code>Buka semua</code> agar langsung membuka seluruh kartu pada tab submateri aktif di klik pertama tanpa jeda; (3) Tambahkan cache-busting <code>?v=</code> ke seluruh 24 aset lokal agar pembaruan materi (termasuk Latihan Mandiri Integritas &amp; Bhinneka Tunggal Ika) langsung terunduh tanpa tertahan cache lama.</li>' +
            '<li><b>v542:</b> <b>Hardening Menyeluruh Semua Kartu Visual &amp; Coretan SVG di Materi</b>: matikan <code>content-visibility: auto</code> &amp; kunci <code>width: 100%</code> pada seluruh varian kartu coretan (<code>.dwg</code>, <code>.dd</code>, <code>.cr-b</code>, <code>.cz.yc</code>, <code>.mc-cx</code>, <code>.twk-up-card</code>, <code>.skd-buku-card</code>, <code>.skd-uret-card</code>) sehingga 0% kartu bisa menciut jadi kotak kosong di desktop, tablet, maupun HP.</li>' +
            '<li><b>v541:</b> <b>Redesign Kartu Latihan Mandiri di Materi (Integritas, Bhinneka Tunggal Ika, &amp; Perbandingan Kuantitatif) + Fix Jarak Daftar Bernomor</b>: ubah daftar soal &amp; paragraf kunci menumpuk menjadi kartu interaktif per nomor (ketuk tiap soal untuk buka kunci &amp; alasan tanpa spoiler, rapi di desktop, HP, &amp; mode gelap) serta perbaiki jarak kosong berlebih pada daftar bernomor <code>&lt;ol&gt;</code> di seluruh materi.</li>' +
            '<li><b>v540:</b> <b>Fix Total Bug Stikman SVG Mengecil Jadi Kotak Kosong di Desktop</b>: perbaiki konflik <code>width: auto</code> + <code>margin-inline: auto</code> di dalam flex container <code>.mc &gt; .mb</code> serta <code>content-visibility: auto</code> pada <code>.dwg</code> yang membuat coretan stikman menciut jadi 34x30px saat kartu materi dibuka di layar desktop.</li>' +
            '<li><b>v539:</b> <b>Perbaikan Survei Pengguna (Drilling Lebih Cepat, Materi Lebih Padat &amp; Bebas Ulang, Fix Error Simpan Progres iPad/Tablet, dan Pembahasan Lebih Jelas)</b>: rotasi Drilling Harian dipercepat jadi <b>tiap 4 jam</b> + tombol <b>Paket Baru</b> langsung di header (prioritaskan soal yang belum muncul), pangkas pengulangan panjang antara bagian <i>Konsep</i> dan <i>Isi</i> di 23 bab + dedup semantik lintas kartu + filter <i>Ringkas Inti</i>, perbaiki error simpan progres di iPad/Tablet (timeout aman gzip, batas ukuran sel 44 KB otomatis, 3x retry anti-HTML error, &amp; antre sinkronisasi latar), serta perluas 30 pembahasan latihan soal TIU &amp; TKP.</li>' +
            '<li><b>v538:</b> <b>Tambah 8 Coretan Stikman SVG Buku Tulis untuk Materi HOTS BKN Terbaru</b> (Pancasila: <i>Beda 4 Kedudukan</i> &amp; <i>Sila 2 vs Sila 5</i>; Integritas: <i>Bedah Fase Nilai KPK</i> &amp; <i>Trik Soal 5 Pernyataan Benar</i>; Nasionalisme: <i>SDI vs SI &amp; BU vs IP</i> + <i>Globalisasi &amp; Hilirisasi</i>; Bhinneka: <i>Rukun Tanpa Hapus Kekhasan</i>; UUD 1945: <i>Kunci Soal 1-8 Lembaga &amp; Demokrasi</i>) bergaya coretan asli lengkap tombol Perbesar &amp; mode gelap.</li>' +
            '<li><b>v537:</b> <b>Fix Bug Ketik Kode Progres di HP (Android/iOS)</b>: hapus penulisan ulang <code>input.value</code> saat mengetik yang memicu bentrok keyboard IME (huruf awal terhapus saat ganti ketik angka seperti <i>RO99</i> jadi <i>99</i>), matikan autocorrect, perlebar batas paste agar tidak terpotong spasi/tanda hubung, serta tambah pratinjau langsung <i>8/8 karakter</i> &amp; dukungan paste tautan QR.</li>' +
            '<li><b>v536:</b> <b>Upgrade Bab Integritas Pola Baru BKN 2026 ("Kelima Pernyataan Berikut Benar" + 10 Soal HOTS)</b>: tambah panduan &amp; tabel 4 prinsip integritas BKN 2026 (<i>Konsistensi &amp; Pengawasan</i>, <i>Substansi vs Formalitas SPJ/Anggaran</i>, <i>Kewajiban Spesifik PNS PP 94/2021</i>, dan <i>Verifikasi Faktual Tolak Relasi Kekuasaan</i>) + <b>10 Soal HOTS Integritas 2026 Baru</b> (verifikasi dokumen meragukan, pengawas tetap diawasi, serapan anggaran akhir tahun, rahasia jabatan, BMN, netralitas ASN, konflik kepentingan).</li>' +
            '<li><b>v535:</b> <b>Upgrade HOTS BKN Nasionalisme, Konsensus Kebangsaan (UUD 1945) &amp; BTI (+12 Soal HOTS Ultra-Tipis)</b>: tambah materi &amp; soal model 5 opsi mirip <i>Globalisasi Budaya Asing (Selektif Pancasila)</i>, <i>Hilirisasi SDA (2 Syarat: Tenaga Kerja Lokal + Berkelanjutan)</i>, <i>Dilema Hari Besar Keagamaan vs Layanan Publik (Jadwal Bergilir)</i>, <i>Budaya Demokrasi (Keseimbangan Hak Ps. 28E &amp; Kewajiban Ps. 28J)</i>, serta <b>Tabel &amp; 4 Soal Model Daftar 1-8 Kewenangan Lembaga Negara</b> (Presiden, MPR, DPR, DPD, MK, MA, BPK).</li>' +
            '<li><b>v534:</b> <b>Upgrade Bab Bhinneka Tunggal Ika (Uji 2 Syarat BKN + 10 Soal HOTS)</b>: tambah panduan tajam membedakan opsi <i>Integrasi/Inklusif (rukun + kekhasan terjaga)</i> vs jebakan <i>Pelestarian 1 Sisi</i>, <i>Penyeragaman/Asimilasi Paksa</i>, dan <i>Eksklusivisme</i>, plus 4 prinsip BTI (inklusif, konvergen, akulturasi, non-sektarian) + <b>10 Soal HOTS Bhinneka Tunggal Ika Baru</b>.</li>' +
            '<li><b>v533:</b> <b>Upgrade Bab Nasionalisme (Peta Pembeda Organisasi Pergerakan + 10 Soal HOTS BKN)</b>: tambah tabel pembeda tajam tujuan awal &amp; jebakan halus organisasi pergerakan (<i>SDI Solo vs SI lintas profesi</i>, <i>Budi Utomo vs Indische Partij</i>, <i>Taman Siswa</i>, <i>Perhimpunan Indonesia Manifesto 1925</i>, <i>PNI 1927</i>, <i>KP I vs KP II</i>, <i>Medan Prijaji</i>, &amp; <i>GAPI 1939</i>) + <b>10 Soal HOTS Nasionalisme Baru</b> dengan 5 opsi historis setara.</li>' +
            '<li><b>v532:</b> <b>Upgrade Bab Integritas (Materi 9 Nilai KPK + 10 Soal HOTS Model "[Nilai], karena ...")</b>: tambah tabel pembeda tajam 9 Nilai Integritas KPK berdasarkan fase tindakan (<i>akui salah = Jujur</i>, <i>tindak lanjut mandat = Tanggung Jawab</i>, <i>lawan tekanan = Berani</i>, <i>Peduli vs Adil</i>, <i>Mandiri/Disiplin/Kerja Keras/Sederhana</i>) + <b>10 Soal HOTS Integritas Baru</b> lengkap pembahasan jebakan fase.</li>' +
            '<li><b>v531:</b> <b>Upgrade Total Bab Pancasila (Materi + 14 Soal HOTS 6 Model BKN)</b>: lengkapi tabel 6 Kedudukan Pancasila (Dasar Negara, Ideologi, Pandangan Hidup, Kepribadian, Perjanjian Luhur, Ideologi Terbuka), aturan Hierarki Sila 1 vs Sila 4, batas tajam Sila 2 vs Sila 5, trik bedah narasi panjang <i>berturut-turut</i>, + <b>14 Soal HOTS Pancasila Baru</b> (pilihan nomor 1-5, narasi panjang multi-sila, dilema Sila 1 vs Sila 4, &amp; analisis dasar negara).</li>' +
            '<li><b>v530:</b> <b>Coret-coret (Scratchpad) Aktif di Semua Section</b> (Materi, Latihan Bab, Lab Interaktif, Drilling, Tryout CAT, &amp; Simpan + 10x lebih ringan di HP/iPad), <b>Fix Refresh &amp; Tombol Back</b> (tetap ingat bab terakhir saat refresh &amp; otomatis sorot/gulir ke kartu bab terakhir saat kembali ke Beranda), <b>Sinkron Cloud Lintas Perangkat</b> ikut bawa posisi baca &amp; markah bintang materi, <b>Optimasi HP Lebih Ringan</b> (matikan animasi idle berat di HP), &amp; <b>Tambah 8 Soal HOTS 2026 Baru</b> (4 TWK + 4 TIU).</li>' +
            '<li><b>v529:</b> <b>Tambah 24 Soal TKP HOTS Baru Standar Kepmen PANRB 674/2026 &amp; Isu Aktual 2025-2026</b> (4 soal baru di tiap 6 aspek TKP: antrean viral medsos, Satu Data NIK, cuti bersama lintas agama, modus deepfake AI, efisiensi anggaran perjalanan dinas, polarisasi pasca-pilkada, layanan disabilitas tuli, UU PDP, dll.) dengan 5 opsi setara &amp; realistis (0% panjang = benar, 0 kata <i>"saja"</i>, acak merata A-E).</li>' +
            '<li><b>v527-v528:</b> Pembersihan menyeluruh AI-slop di seluruh 133 file JS (0 em-dash &amp; 0 klise AI) + label materi lebih natural.</li>' +
            '<li><b>v523:</b> <b>15 Soal Studi Kasus Panjang Ala CAT BKN 2026</b> (5 TWK narasi 4-5 kalimat + 5 TIU HOTS multi-syarat + 5 TKP dilema panjang skor 5 vs 4 tipis), tombol <b>Acak</b> &amp; <b>HOTS terbaru</b> di Latihan Bab biar nggak hafal urutan lama, Drilling HOTS diprioritaskan dari soal terbaru, serta <b>humanisasi bahasa pembahasan</b> biar lebih luwes &amp; nggak kaku seperti AI.</li>' +
            '<li><b>v513-v522:</b> Perapihan total UI/UX Materi (lebar ideal 880px rata tengah, hapus bar duplikat, sejajarkan bintang markah, garis pemisah Saran &amp; Biodata, batasi ukuran SVG desktop &amp; fix zoom modal <i>Perbesar coretan</i>).</li>' +
            '<li><b>v512:</b> <b>Pangkas Pengulangan Materi Non-Numerik (TWK &amp; TKP)</b>: gabung variasi judul serupa (<i>Kata Kunci</i>, <i>Jebakan</i>), hapus blok narasi analogi berulang, &amp; otomatis buang poin <code>&lt;li&gt;</code> duplikat lintas blok agar bacaan jauh lebih ringkas dan tidak bikin pusing + <b>Tambah 8 Soal HOTS 2026 Baru</b> (4 TWK + 2 TIU + 2 TKP).</li>' +
            '<li><b>v511:</b> <b>Fitur Tanya AI 1-Klik</b> di tiap pembahasan soal (ChatGPT, Gemini, atau Salin Prompt tutor pelan-pelan), <b>Format Langkah 1/2/3 TIU</b> agar penjabaran rumus makin mudah dicerna + <b>8 Soal TIU HOTS Step-by-Step Baru</b>, serta <b>Riwayat &amp; Pembahasan Tryout Lebih Awet</b> (kapasitas naik 2x jadi 12 riwayat + auto-kompres hemat memori HP &amp; langsung terbuka untuk tryout 24 jam terakhir).</li>' +
            '<li><b>v510:</b> <b>Markah Materi Penting (★)</b> di tiap kartu materi + filter lihat kartu ditandai, <b>Fix Tabel Soal di HP Android/iOS</b> (anti-terpotong, bisa geser halus), <b>Tombol ↺ Ulang Terpisah</b> di Latihan Bab (bisa review jawaban tanpa kerjakan ulang paksa), <b>Basmi 6 Typo Budi Utomo</b> (Ardi/Hendra/Teguh/Bagas Utomo), <b>Anti-Auto-Scroll Android</b>, &amp; <b>Tambah 12 Soal HOTS 2026 Baru</b> (8 TWK opsi semua tampak benar cari paling tepat + 2 TIU + 2 TKP).</li>' +
            '<li><b>v505-v509:</b> Simpan &amp; lanjutkan posisi baca per-bab, fix tombol A-/A+ di Latihan Bab, pertajam analisis opsi salah TWK, basmi 3 console error, &amp; perkuat tombol Lanjut sub-materi di seluruh 25 bab.</li>' +
            '<li><b>v504:</b> <b>Hapus Pengulangan Materi Otomatis</b> (gabungkan sub-judul <code>&lt;h4&gt;</code> kembar jadi 1 blok rapi tanpa duplikat <i>(1)/(2)</i> &amp; pangkas strategi ganda) + <b>Tambah 10 Soal HOTS 2026 Baru</b> (TWK Konstitusi/Integritas/Nasionalisme, TIU Peluang/Rata-rata Gabungan/Silogisme/Analitis, TKP Dilema Skor 5 vs 4) lengkap pembahasan opsi salah &amp; Trik Cepat.</li>' +
            '<li><b>v503:</b> <b>Pembersihan Besar UI &amp; Performa</b>: hapus 5 progress bar &amp; 4 tombol kembali-ke-atas duplikat, hapus tombol Pomodoro melayang yang menabrak soal HP, hapus Mode Presentasi/Command Palette/Mnemonik duplikat/Feynman/Tantangan Tengah Bab/EcoBtn mati, hapus 2 lightbox zoom &amp; banner offline ganda, serta fix update real-time status <i>Drilling hari ini beres</i>.</li>' +
            '<li><b>v501-v502:</b> Upgrade adjust font merata 75% sampai 135% (judul &amp; isi proporsional), hapus 69 titik <code>.lt-dots</code> di Latihan Bab, seimbangkan ukuran soal vs opsi A-E, &amp; rapikan lencana huruf Pre-Test.</li>' +
            '<li><b>v500:</b> Tambah <b>Pengingat Harian Drilling</b> (pilih jam belajar + status selesai harian tanpa popup ganggu), <b>Filter per Bintang &amp; Nomor Referensi Unik (#SV-xxxx)</b> + penanda <i>Sudah Dikerjakan</i> di Panel Admin, serta pilihan <b>Pengguna Lama vs Baru Buka</b> di Survei.</li>' +
            '<li><b>v495-v499:</b> Basmi LocalStorage penuh (auto-diet snapshot &amp; cache), kartu opsional Traktir Kopi setelah share survei, &amp; survei wajib setelah 1 materi + 1 latihan soal untuk pengguna baru.</li>' +
            '<li><b>v494:</b> <b>Anti-Crash iPhone/iOS &amp; HP Ringan</b> (hapus filter GPU SVG <code>feTurbulence</code> yang memicu keluar sendiri, aktifkan <code>content-visibility: auto</code>, &amp; rapikan tampilan HP), tambah <b>Trik Hafal 5 Detik (Jembatan Keledai)</b> di seluruh 25 bab, serta petunjuk 1 baris cara pakai halaman materi.</li>' +
            '<li><b>v493:</b> <b>Kurangi Popup Drastis</b> (matikan auto-popup Update &amp; Kopi melayang, Doa Belajar maks 1x/hari tanpa bertumpuk), tambah <b>Stopwatch Per Soal</b> di Latihan Bab &amp; Drilling (otomatis catat kecepatan jawab), <b>Auto-Pull Sinkron Antar-Device</b> (Laptop &harr; HP &harr; iPad otomatis gabung), hapus ringkasan duplikat di materi, &amp; tambah <b>Bekal Khusus Materi Tryout HOTS</b> (Peluang/Kombinasi, Rata-rata Gabungan, Berpapasan/Proyek, 4 Perjanjian Sejarah, &amp; Pasal UUD spesifik).</li>' +
            '<li><b>v491-v492:</b> Basmi 4 bug Materi hasil audit 25 bab (badge SIMULASI yatim, teks undefined Integritas/Bela Negara, spasi Inti 60 Detik, clipping SVG Verbal) &amp; upgrade Musik Fokus jadi <b>Upbeat Study Groove 110 BPM</b>.</li>' +
            '<li><b>v490:</b> Tambah <b>Contoh Soal Narasi</b> di kotak <i>Inti 60 Detik</i> seluruh 25 bab (klik untuk langsung lihat kasus nyata &amp; kunci), serta <b>optimasi performa Laptop/PC</b> (matikan animasi idle 60fps &amp; kurangi frekuensi timer latar belakang biar tidak lag).</li>' +
            '<li><b>v486-v489:</b> Tambah amalan baik lintas 6 agama di Doa Belajar (tampilan &amp; animasi premium), perbaikan scroll ke atas saat pindah bab, dan mini-game <b>Stikman Animasi Interaktif</b> di Lab Tipikor.</li>' +
            '<li><b>v482-v485:</b> Beranda makin ringkas + tombol <b>Tampilan Ringkas</b> 1-klik, progres harian gratis, musik fokus Rhodes Piano di tiap bab, &amp; perbaikan auto-resume bab.</li>' +
            '<li><b>v480:</b> Rata-rata Tryout 110 Soal &amp; Mini TO dipisah, badge submateri di tiap soal Tryout CAT, serta tombol cepat A-/A+ hingga 84% kompak untuk HP Android.</li>' +
            '<li><b>v477-v479:</b> Tipografi pembahasan sans-serif super jelas 14,5px, rincian kenapa tiap opsi lain salah, timeout fallback 2 detik, &amp; perbaikan scroll modal admin.</li>' +
            '<li><b>v472-v476:</b> Basmi 6 bug mobile Android (Tryout CAT, Glosarium, toast update, tombol Coret-coret) &amp; rapikan sidebar desktop.</li>' +
            '<li><b>v470-v471:</b> Sinkron 1-Klik HP &harr; Laptop, Rencana Belajar tidak acak ulang saat tanggal ujian diubah, pembahasan TIU step-by-step, dan sidebar laptop 1 layar tanpa scroll.</li>' +
            '<li><b>v469:</b> Pembahasan soal makin detail (selalu jelaskan alasan kenapa pilihanmu keliru + analisis opsi lain untuk pembahasan singkat + sorotan <b>Trik Cepat</b>) &amp; fitur wajib bagikan ke teman di akhir survei.</li>' +
            '<li><b>v468:</b> <b>Perbaikan Cloud Sync Progres Saya</b> (auto-retry 2x, <code>sendBeacon</code>/<code>keepalive</code> saat tutup tab di HP/iPad, auto-sync saat online kembali, dan ikut menyimpan Bookmark, To-Do, Checklist 25 Bab &amp; Screen Time) + <b>Scroll 60fps di HP Android</b>.</li>' +
            '<li><b>v463-v467:</b> Tambah 24 soal HOTS 2026 + Trik Cepat, pemulihan UI otomatis setelah split-screen, desain ulang kartu Rank 1, dan teks duel ranking baru di 22 paket Tryout.</li>' +
            '<li><b>v462:</b> <b>Akses Offline 100% Aktif Kembali!</b> Seluruh materi 25 bab, coret-coretan, latihan soal, drilling, glosarium, dan 22 paket Tryout CAT kini otomatis tersimpan ke memori offline di latar belakang (bisa dicek progresnya di tombol <i>Siap Offline</i> sidebar).</li>' +
            '<li><b>v461:</b> Perbaikan stabilitas total: hapus pemicu refresh otomatis saat update di latar belakang, hentikan loncatan scroll tiba-tiba ke atas, serta ringankan 11 observer DOM agar tidak lemot atau force-close di HP &amp; tablet.</li>' +
            '<li><b>v459-v460:</b> Percepatan buka halaman (preload <code>app-core.js</code> + cache persisten lintas update), tombol Bagikan di layar survei, dan total <b>80 soal HOTS 2026 baru</b>.</li>' +
            '<li><b>v418-v434:</b> Upgrade <b>Audio Ringkasan 7 menit</b> di seluruh bab TWK &amp; TKP, fitur <b>Soal Tersimpan (Bookmark)</b>, bank <b>Kecukupan Data &amp; Silogisme HOTS 2026</b>, Checklist Kesiapan 25 Bab, dan dukungan Offline PWA.</li>' +
            '<li><b>v347-v417:</b> 8 kartu Drilling Harian &amp; per-subtes (TWK, TIU, TKP, Figural Matriks 2026), pencarian cepat sidebar, ukuran teks A-/A+, tombol Ulangi yang Salah Saja, dan Stability Engine ringan untuk HP kentang.</li>' +
            '<li><b>v333-v346:</b> Upgrade Progres Saya (Bandingkan 2 Tryout, Rencana Belajar, FAQ lengkap) dan kotak Traktir Kopi + tier The Leader Rp50.000+.</li>' +
            '<li><b>v292-v295:</b> Modal Info &amp; FAQ, Deep-Link bagikan 1 soal, Mode Presentasi, dan pengurutan otomatis seluruh 25 sub-bab materi.</li>' +
          '</ul></details></div>';
      } else if (tab === "faq") {
        var faqs = [
          ["Baru mulai belajar SKD 2026, urutan belajar paling efektif gimana?", "Ikuti 4 langkah ini: (1) Baca ringkasan <b>Step-by-Step</b> dan coret-coretan materi per bab, (2) Putar <b>Audio Ringkasan 7 menit</b> sambil santai, (3) Kerjakan <b>Latihan Bab</b> lalu klik <i>Ulangi yang Salah Saja</i>, (4) Rutin kerjakan <b>Drilling Harian</b> dan ukur kesiapan lewat <b>Tryout CAT 110 Soal</b>."],
          ["Berapa Passing Grade (Nilai Ambang Batas) SKD CPNS 2026?", "Mengacu Kepmen PANRB terbaru: <b>TWK minimal 65</b> (30 soal, benar +5, salah/kosong 0), <b>TIU minimal 80</b> (35 soal, benar +5, salah/kosong 0), dan <b>TKP minimal 166</b> (45 soal, skor 1 sampai 5, kosong 0). Total 110 soal dalam 100 menit."],
          ["Gimana cara simpan soal sulit biar bisa diulang sebelum ujian?", "Ketuk ikon <b>Bookmark (Simpan)</b> di pojok kanan kartu soal saat Latihan Bab, Drilling, atau Tryout. Semua soal yang kamu tandai otomatis terkumpul di menu <b>Simpan</b> (navigasi bawah/samping) untuk diulang kapan saja."],
          ["Gimana cara pakai Ringkasan Audio & lanjut dari menit terakhir?", "Buka salah satu dari 25 bab materi lalu tekan <b>Play</b> di pemutar audio. Kamu bisa atur kecepatan <b>1x sampai 1,75x</b>, lompat +/-15 detik, dan tetap baca materi lewat mini-bar di atas. Posisi menit terakhir tersimpan otomatis (tanda resume) meski halaman ditutup."],
          ["Apakah Saku CPNS bisa dipakai tanpa internet (Mode Offline)?", "Bisa. Setelah dibuka sekali (atau dipasang ke Layar Utama lewat tombol di bawah), seluruh materi 25 bab, Glosarium 405+ istilah, dan latihan soal tetap bisa dibuka 100% tanpa kuota. Saat offline, banner status halus akan muncul di atas layar."],
          ["Apa fungsi fitur Coretan (Scratchpad), A-/A+, dan Pencarian Sidebar?", "Di dalam bab materi terdapat pengatur ukuran huruf <b>A-/A+</b> dan lompatan cepat sub-bagian. Di sidebar tersedia kotak cari cepat untuk filter 25 bab. Saat Tryout CAT &amp; Latihan TIU, aktifkan <b>Coretan</b> untuk hitung cepat langsung di layar."],
          ["Dulu sudah beli Progres Saya Rp5.000 di web lama, apakah harus beli lagi?", "<b>TIDAK perlu beli lagi!</b> Semua pembeli lama (termasuk harga promo Rp5.000 di yudhapratama14.github.io) tetap aktif permanen gratis di sakucpns.my.id. Cukup buka menu <b>Progres Saya &rarr; Pindah Progres &rarr; tab 2 (Pengguna Lama / Punya Kode)</b> lalu masukkan kode 8 karaktermu, atau klik <i>Lupa kode? Cari lewat No HP</i>."],
          ["Apa saja fitur Progres Saya (Rp10.000)?", "Sekali bayar permanen (bukan langganan) untuk membuka Ringkasan Audio Tutor di seluruh 25 bab (TWK, TIU, TKP), Peta Kelemahan &amp; Radar SKD, Tren Skor &amp; Prediksi Lulus, Checklist Kesiapan 25 Bab, Heatmap Drilling, Sinkronisasi Cloud HP &harr; Laptop, Backup 3 Versi, serta Download PDF Pembahasan Tryout &amp; Ringkasan Bab."],
          ["Gimana cara pindah progres dari HP ke Laptop?", "Buka menu Progres Saya &rarr; Pindah Progres, klik Simpan progres sekarang (atau pakai QR Transfer), lalu di perangkat baru masukkan kode 8 karakter lu di tab Pulihkan di sini."],
          ["Kenapa muncul peringatan simpanan baru dari perangkat lain?", "Artinya kode lu baru dipakai menyimpan dari HP/laptop lain. Jika itu perangkat lu sendiri, klik Simpan progres sekarang untuk menggabung. Jika bukan, klik Ganti kode baru supaya kode lama langsung dimatikan."],
          ["Lupa kode Progres Saya, gimana cara pulihkan?", "Buka menu Progres Saya &rarr; Pindah Progres &rarr; tab Pulihkan di sini &rarr; klik Lupa kode? Cari lewat No HP, atau simpan cadangan pakai Backup Kode (.txt)."],
          ["Bedanya Progres Saya Rp10.000 dengan Traktir Kopi?", "Rp10.000 membuka fitur Progres Saya + Ringkasan Audio Tutor 25 bab + cloud sync + PDF pembahasan tryout. Traktir Kopi (Rp20rb TKP, Rp25rb TKP+TIU, Rp30rb TKP+TIU+TWK, Rp50rb+ The Leader + semua PDF) terpisah dan berhadiah PDF Jurus Kilat materi."],
          ["Kenapa progres suka reset kalau dibuka dari IG / X / TikTok?", "Browser bawaan aplikasi sosmed menghapus data lokal saat tab ditutup. Selalu buka Saku CPNS langsung di Chrome atau Safari agar progres awet."],
          ["Gimana cara instal Saku CPNS jadi aplikasi di HP?", "Di Android (Chrome): ketuk titik tiga kanan atas &rarr; Tambahkan ke layar utama. Di iPhone (Safari): ketuk ikon Share (kotak panah atas) &rarr; Add to Home Screen."]
        ];
        body =
          '<div style="margin:0 0 12px"><button type="button" class="skd-cache-rst" id="skdFaqTourBtn" style="width:100%;background:#0F294A;color:#fff;border-color:#0F294A">Mulai Tur Panduan Navigasi (Interaktif)</button></div>' +
          faqs.map(function (f) {
            return '<details class="skd-faq-item"><summary>' + f[0] + '</summary><p>' + f[1] + '</p></details>';
          }).join("") +
        (!((window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || navigator.standalone || window.__skdPwaDone)
          ? '<button type="button" class="skd-cache-rst" id="skdFaqInstallBtn" style="margin-top:12px">Pasang Saku CPNS ke Layar Utama (Offline)</button>'
          : "");
      } else {
        body =
          '<div class="skd-stat-grid">' +
            '<div class="skd-stat-card"><b>' + st.mN + '</b><span>Sub-bab Materi Kepmen 674/2026</span></div>' +
            '<div class="skd-stat-card"><b>' + st.qN.toLocaleString("id-ID") + '+</b><span>Soal Latihan + Pembahasan</span></div>' +
            '<div class="skd-stat-card"><b>22 Paket</b><span>Simulasi Tryout CAT (2.420 Soal)</span></div>' +
            '<div class="skd-stat-card"><b>' + APP_VER.split(" ")[0] + '</b><span>Versi Aplikasi &amp; Offline PWA</span></div>' +
          '</div>';
      }

      box.innerHTML =
        '<div class="skd-info-hd"><h3>Info, Bantuan &amp; Transparansi</h3><button type="button" class="pgx-btn" id="skdInfoX">Tutup</button></div>' +
        '<div class="skd-info-tabs">' +
          '<button type="button" class="skd-info-tab' + (tab === "baru" ? " is-on" : "") + '" data-it="baru">Apa yang Baru?</button>' +
          '<button type="button" class="skd-info-tab' + (tab === "faq" ? " is-on" : "") + '" data-it="faq">FAQ Bantuan</button>' +
          '<button type="button" class="skd-info-tab' + (tab === "stat" ? " is-on" : "") + '" data-it="stat">Statistik</button>' +
        '</div>' +
        body;
      box.querySelector("#skdInfoX").onclick = function () { ov.hidden = true; syncModalLock(); };
      var faqTour = box.querySelector("#skdFaqTourBtn");
      if (faqTour) {
        faqTour.onclick = function () {
          ov.hidden = true;
          syncModalLock();
          if (typeof window.__skdOpenOnboarding === "function") window.__skdOpenOnboarding();
        };
      }
      var faqInst = box.querySelector("#skdFaqInstallBtn");
      if (faqInst) {
        faqInst.onclick = function () {
          ov.hidden = true;
          syncModalLock();
          if (typeof window.__skdPwaPrompt === "function" && window.__skdPwaPrompt()) return;
          var msg = window.__skdPwaIos
            ? "Di Safari iPhone: ketuk ikon Bagikan (kotak panah atas) lalu pilih Tambah ke Layar Utama."
            : "Ketuk ikon instal di address bar browser atau menu titik tiga lalu pilih Pasang Saku CPNS.";
          if (typeof window.__skdToast === "function") window.__skdToast(msg, 5200);
        };
      }
      box.querySelectorAll("[data-it]").forEach(function (b) {
        b.onclick = function () { tab = b.getAttribute("data-it"); render(); };
      });
    }
    ov.hidden = false;
    syncModalLock();
    render();
  }

  /* ---- #79: Mode Presentasi / Proyektor ---- */
  function togglePresent(force) {
    var on = typeof force === "boolean" ? force : !document.documentElement.classList.contains("skd-present");
    document.documentElement.classList.toggle("skd-present", on);
    var ex = document.getElementById("skdPresentExit");
    if (!ex) {
      ex = document.createElement("button");
      ex.id = "skdPresentExit";
      ex.type = "button";
      ex.textContent = "Keluar Mode Presentasi (Esc)";
      ex.onclick = function () { togglePresent(false); };
      document.body.appendChild(ex);
    }
    ex.hidden = !on;
  }
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (document.documentElement.classList.contains("skd-present")) {
      togglePresent(false);
      return;
    }
    ["skdCfmOv", "skdUpdOv", "skdInfoOv", "skdLogOv", "skdSetOv"].some(function (id) {
      var el = document.getElementById(id);
      if (el && !el.hidden) {
        if (id === "skdUpdOv") { try { localStorage.setItem(UPD_KEY, UPD_VER); } catch (_) {} }
        el.hidden = true;
        syncModalLock();
        return true;
      }
      return false;
    });
  });

  /* ---- #74: Deep-Link 1 Soal (?soal=sid|idx) ---- */
  function handleDeepLinkSoal() {
    var m = /[?&]soal=([a-z0-9_]+)(?:%7C|\|)(\d+)/i.exec(location.search || "");
    if (!m) return;
    var sid = m[1], qi = parseInt(m[2], 10) || 0;
    var subs = (typeof SUBS !== "undefined" ? SUBS : window.SUBS) || {};
    var parentId = sid;
    Object.keys(subs).forEach(function (pid) {
      if (Array.isArray(subs[pid]) && subs[pid].some(function (s) { return s.id === sid; })) parentId = pid;
    });
    setTimeout(function () {
      if (typeof window.__openLesson !== "function") return;
      window.__openLesson(parentId);
      setTimeout(function () {
        var latBtn = document.querySelector('#lesson .tabs2 button[data-t="latihan"]');
        if (latBtn) latBtn.click();
        setTimeout(function () {
          var dot = document.querySelector('#lesson .lt-dots button[data-qi="' + qi + '"]');
          if (dot) dot.click();
        }, 160);
      }, 140);
    }, 350);
  }

  /* ---- Mount UI Enhancements ---- */
  function mountAll() {
    // 1. Sidebar Info & Bantuan trigger
    var navMoti = document.getElementById("navMotiBox");
    if (navMoti && !document.getElementById("skdInfoBtn")) {
      var ib = document.createElement("button");
      ib.id = "skdInfoBtn";
      ib.type = "button";
      ib.className = "skd-info-trigger";
      ib.innerHTML = '<i class="skd-info-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg></i><span>Info &amp; FAQ</span>';
      ib.title = "Info, FAQ & Pembaruan";
      ib.onclick = function () { openInfoModal("baru"); };
      navMoti.insertAdjacentElement("afterend", ib);
    }
    var curInfoBtn = document.getElementById("skdInfoBtn");
    if (curInfoBtn) {
      var hasBadge = curInfoBtn.querySelector(".skd-info-new");
      if (hasUnreadUpdate() && !hasBadge) {
        var nb = document.createElement("span");
        nb.className = "skd-info-new";
        nb.textContent = "Baru";
        curInfoBtn.appendChild(nb);
      } else if (!hasUnreadUpdate() && hasBadge) {
        hasBadge.remove();
      }
    }

    // 1b. Sidebar Pasang Aplikasi (muncul saat belum terinstal / setelah klik "Nanti" di banner PWA)
    var standalone = (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || navigator.standalone || window.__skdPwaDone;
    var existingPwaBtn = document.getElementById("skdPwaNavBtn");
    var pwaReady = !standalone && (!!window.__skdPwaDef || !!window.__skdPwaIos || (+localStorage.getItem("pwa-dismiss") || 0) > 0);
    if (!pwaReady) {
      if (existingPwaBtn) existingPwaBtn.remove();
    } else if (!existingPwaBtn) {
      var anchor = document.getElementById("skdInfoBtn") || navMoti;
      if (anchor) {
        var pb2 = document.createElement("button");
        pb2.id = "skdPwaNavBtn";
        pb2.type = "button";
        pb2.className = "skd-info-trigger";
        pb2.innerHTML = '<i class="skd-pwa-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="M7 11l5 5 5-5"/><path d="M5 20h14"/></svg></i><span>Pasang Aplikasi</span>';
        pb2.title = "Pasang Saku CPNS ke layar utama (offline)";
        pb2.onclick = function () {
          if (typeof window.__skdPwaPrompt === "function" && window.__skdPwaPrompt()) return;
          var msg = window.__skdPwaIos
            ? "Di Safari iPhone: ketuk ikon Bagikan (kotak panah atas) lalu pilih Tambah ke Layar Utama."
            : "Ketuk ikon instal di address bar browser atau menu titik tiga lalu pilih Pasang Saku CPNS.";
          if (typeof window.__skdToast === "function") window.__skdToast(msg, 5200);
          else openInfoModal("faq");
        };
        anchor.insertAdjacentElement("afterend", pb2);
      }
    }

    var les = document.getElementById("lesson");
    if (les && !les.hidden) {
      // #75: Verified Kepmen 674 badge inside .skd-meta-bar
      var mb = les.querySelector(".skd-meta-bar");
      if (mb && !mb.querySelector(".skd-ver-pill")) {
        var vp = document.createElement("span");
        vp.className = "skd-ver-pill";
        vp.textContent = "✓ Kepmen PANRB 674/2026";
        mb.appendChild(vp);
      }
      // v638 (#92): Tombol Mode Fokus Penuh (sembunyikan sidebar & timer saat baca materi panjang)
      if (mb && !mb.querySelector("#skdFocusBtn")) {
        var fb = document.createElement("button");
        fb.id = "skdFocusBtn";
        fb.type = "button";
        fb.className = "skd-focus-btn";
        fb.textContent = "⛶ Fokus";
        fb.title = "Sembunyikan sidebar & timer untuk baca materi tanpa distraksi (Esc untuk keluar)";
        fb.onclick = function () {
          var on = document.documentElement.classList.toggle("skd-focus-mode");
          if (!on) document.body.classList.remove("nav-collapsed");
          fb.textContent = on ? "✕ Keluar Fokus" : "⛶ Fokus";
          fb.classList.toggle("is-on", on);
        };
        mb.appendChild(fb);
      }

      // #74: Bagikan 1 Soal button inside .skd-qz-tools
      var qtools = les.querySelector(".skd-qz-tools");
      if (qtools && !qtools.querySelector("#skdShareQBtn")) {
        var sb = document.createElement("button");
        sb.id = "skdShareQBtn";
        sb.type = "button";
        sb.className = "skd-qz-pill";
        sb.textContent = "Bagikan soal";
        sb.onclick = function () {
          var sid = (window.__les && window.__les.id) || "";
          var curDot = les.querySelector(".lt-dots button.now");
          var qi = curDot ? curDot.getAttribute("data-qi") : "0";
          var link = location.origin + location.pathname + "?soal=" + encodeURIComponent(sid) + "|" + qi;
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(link).then(function () {
              sb.textContent = "✓ Link soal disalin";
              setTimeout(function () { sb.textContent = "Bagikan soal"; }, 2000);
            }).catch(function () {});
          }
        };
        qtools.appendChild(sb);
      }
      // v628 (#SV-MTY5): Tombol Ulangi 1 soal ini di Latihan per Bab
      if (qtools && !qtools.querySelector("#skdRetryQBtn")) {
        var rb = document.createElement("button");
        rb.id = "skdRetryQBtn";
        rb.type = "button";
        rb.className = "skd-qz-pill";
        rb.textContent = "↻ Ulangi soal ini";
        rb.title = "Reset & kerjakan ulang soal nomor ini saja";
        rb.onclick = function () {
          try {
            var sid = (window.__les && window.__les.id) || "";
            var curDot = les.querySelector(".lt-dots button.now");
            var qi = curDot ? String(curDot.getAttribute("data-qi") || "0") : "0";
            if (!sid) return;
            var lt = JSON.parse(localStorage.getItem("skd-lt-state") || "{}");
            if (lt && lt[sid]) {
              if (lt[sid].t) delete lt[sid].t[qi];
              if (lt[sid].p) delete lt[sid].p[qi];
              localStorage.setItem("skd-lt-state", JSON.stringify(lt));
            }
            var pr = JSON.parse(localStorage.getItem("skd-progress") || "{}");
            if (pr && Object.prototype.hasOwnProperty.call(pr, sid + "|" + qi)) {
              delete pr[sid + "|" + qi];
              localStorage.setItem("skd-progress", JSON.stringify(pr));
            }
            if (curDot) {
              curDot.classList.remove("ok", "no", "done");
              curDot.click();
            }
            if (typeof window.__skdToast === "function") window.__skdToast("Soal ini direset, silakan kerjakan ulang!", 2000);
          } catch (e) {}
        };
        qtools.appendChild(rb);
      }
      // v635: Tombol Laporkan soal langsung dari kartu soal Latihan per Bab
      if (qtools && !qtools.querySelector("#skdReportQBtn")) {
        var rpb = document.createElement("button");
        rpb.id = "skdReportQBtn";
        rpb.type = "button";
        rpb.className = "skd-qz-pill";
        rpb.textContent = "⚑ Laporkan soal";
        rpb.title = "Laporkan jika ada typo atau kunci meragukan pada soal ini";
        rpb.onclick = function () {
          var sid = (window.__les && window.__les.id) || "";
          var curDot = les.querySelector(".lt-dots button.now");
          var qi = curDot ? (+curDot.getAttribute("data-qi") + 1) : 1;
          var trig = document.querySelector("[data-saran]");
          if (trig) trig.click();
          setTimeout(function () {
            var ta = document.querySelector(".sr-ov textarea, #srMsg");
            if (ta) {
              var pre = "[Lapor Soal · Bab: " + sid + " · No." + qi + "] ";
              if (ta.value.indexOf(pre) === -1) ta.value = pre + ta.value;
              ta.focus();
            }
          }, 160);
        };
        qtools.appendChild(rpb);
      }
    }

    // v635: Mode Bedah Jebakan (sorot kata kunci pembalik soal di Latihan & Pembahasan TO)
    var TRAP_RX = /\b(KECUALI|BUKAN|TIDAK TERMASUK|PALING TEPAT|PALING SESUAI)\b/g;
    document.querySelectorAll("#lesson .qtxt, #ar .ar-rev .ar-q").forEach(function (el) {
      if (!el || el.dataset.trapDone || el.querySelector("svg, table")) return;
      if (TRAP_RX.test(el.textContent || "")) {
        TRAP_RX.lastIndex = 0;
        el.innerHTML = el.innerHTML.replace(TRAP_RX, '<mark class="skd-trap-kw">$1</mark>');
      }
      el.dataset.trapDone = "1";
    });

    // v637/v639: Filter Abjad A-Z instan di Glosarium (.sg-ov / #sgOv, support pagination data-gl-hide)
    var sgOv = document.querySelector(".sg-ov.is-open, #sgOv:not([hidden])");
    if (sgOv && !sgOv.querySelector("#skdGloAZ")) {
      var sgInp = sgOv.querySelector("input[type='search'], input[type='text']");
      if (sgInp && sgInp.parentNode) {
        var az = document.createElement("div");
        az.id = "skdGloAZ";
        az.className = "skd-glo-az";
        az.setAttribute("role", "group");
        az.setAttribute("aria-label", "Filter abjad glosarium");
        var letters = ["Semua"].concat("ABCDEFGHIJKLMNOPQRSTUVWXYZ".split(""));
        az.innerHTML = letters.map(function (ch, idx) {
          return '<button type="button" data-az="' + (idx === 0 ? "" : ch) + '"' + (idx === 0 ? ' class="is-on"' : '') + '>' + ch + '</button>';
        }).join("");
        az.onclick = function (ev) {
          var b = ev.target && ev.target.closest && ev.target.closest("button[data-az]");
          if (!b) return;
          var pick = b.getAttribute("data-az") || "";
          az.querySelectorAll("button").forEach(function (x) { x.classList.toggle("is-on", x === b); });
          var listEl = sgOv.querySelector(".sg-list, .gl-list, .glo-list");
          var items = listEl ? Array.prototype.slice.call(listEl.children) : Array.prototype.slice.call(sgOv.querySelectorAll(".sg-it, .sg-item, .glo-it, .glo-item"));
          items.forEach(function (it) {
            if (it.classList.contains("skd-gl-more")) {
              it.style.display = pick ? "none" : "";
              return;
            }
            var hd = it.querySelector("b, strong, h4, .sg-t, .sg-term") || it;
            var txt = (hd.textContent || "").trim().replace(/^[^A-Za-z]+/, "").toUpperCase();
            if (!pick) {
              it.style.display = "";
            } else if (txt.charAt(0) === pick) {
              it.removeAttribute("data-gl-hide");
              it.style.display = "";
            } else {
              it.style.display = "none";
            }
          });
        };
        sgInp.insertAdjacentElement("afterend", az);
      }
    }

    // v638/v639 (#90 & #95): Kalkulator SKD+SKB (40%/60%) & Strategi 100 Menit CAT BKN di Arena Tryout
    var arHome = document.querySelector("#ar.ar-home:not(.ar-rank)");
    if (arHome && arHome.querySelector(".card.pk, .ar-h2") && !arHome.querySelector("#skdCatTools")) {
      var bestSkd = 380;
      try {
        var ab = JSON.parse(localStorage.getItem("arena-best") || "{}");
        Object.keys(ab || {}).forEach(function (k) {
          var t = ab[k] && +ab[k].t;
          if (t && t > bestSkd) bestSkd = Math.min(550, t);
        });
      } catch (e) {}
      var wrapT = document.createElement("div");
      wrapT.id = "skdCatTools";
      wrapT.className = "skd-cat-tools";
      wrapT.innerHTML =
        '<details class="card skd-ct-det">' +
          '<summary><b>🧮 Kalkulator Skor Akhir SKD (40%) + SKB (60%)</b><small>Hitung simulasi peluang lolos</small></summary>' +
          '<div class="skd-ct-body">' +
            '<div class="skd-calc-grid">' +
              '<label><span>Skor SKD (0-550)</span><input type="number" id="skdCalcSkd" min="0" max="550" value="' + bestSkd + '"></label>' +
              '<label><span>Estimasi SKB (0-100)</span><input type="number" id="skdCalcSkb" min="0" max="100" value="75"></label>' +
            '</div>' +
            '<div class="skd-calc-out" id="skdCalcOut"></div>' +
          '</div>' +
        '</details>' +
        '<details class="card skd-ct-det">' +
          '<summary><b>⏱ Strategi 100 Menit CAT BKN (TKP → TWK → TIU)</b><small>Panduan manajemen waktu</small></summary>' +
          '<div class="skd-ct-body">' +
            '<ol class="skd-strat-ol">' +
              '<li><b>Menit 0-30 · TKP (45 soal):</b> kerjakan duluan saat otak segar (~40 detik/soal), cari kata kunci BerAKHLAK (solutif, patuh aturan, kolaboratif). Jangan kosong karena minimal bernilai 1.</li>' +
              '<li><b>Menit 30-55 · TWK (30 soal):</b> ~45-50 detik/soal, sorot kata pembalik (<i>KECUALI, BUKAN, PALING TEPAT</i>). Soal narasi panjang yang meragukan tandai dulu.</li>' +
              '<li><b>Menit 55-90 · TIU (35 soal):</b> sikat cepat Figural &amp; Silogisme dulu, baru Hitungan/Deret &amp; Soal Cerita. Lewati hitungan buntu &gt; 90 detik.</li>' +
              '<li><b>Menit 90-100 · Review Akhir:</b> cek seluruh soal ragu-ragu dan pastikan <b>0 soal kosong</b> sebelum klik Selesai.</li>' +
            '</ol>' +
          '</div>' +
        '</details>';
      var updCalc = function () {
        var skdV = Math.max(0, Math.min(550, +(wrapT.querySelector("#skdCalcSkd").value) || 0));
        var skbV = Math.max(0, Math.min(100, +(wrapT.querySelector("#skdCalcSkb").value) || 0));
        var pSkd = (skdV / 550) * 100 * 0.4;
        var pSkb = skbV * 0.6;
        var tot = pSkd + pSkb;
        var lvl = tot >= 75 ? "Sangat Kompetitif" : (tot >= 65 ? "Cukup Aman" : "Perlu Genjot SKD/SKB");
        wrapT.querySelector("#skdCalcOut").innerHTML =
          '<div><span>SKD (40%): <b>' + pSkd.toFixed(2) + '</b></span> · <span>SKB (60%): <b>' + pSkb.toFixed(2) + '</b></span></div>' +
          '<div class="skd-calc-tot">Nilai Akhir: <b>' + tot.toFixed(2) + '</b> / 100 <em class="skd-calc-pill">' + lvl + '</em></div>';
      };
      wrapT.querySelector("#skdCalcSkd").oninput = updCalc;
      wrapT.querySelector("#skdCalcSkb").oninput = updCalc;
      updCalc();
      var h2Pk = arHome.querySelector(".ar-h2");
      if (h2Pk) h2Pk.insertAdjacentElement("beforebegin", wrapT);
      else arHome.appendChild(wrapT);
    }

    // v638 (#87): Target Harian Fleksibel (15 / 30 / 50 soal) di Progres Saya
    var pgCard = document.getElementById("skdAuthPgCard");
    if (pgCard && !pgCard.querySelector("#skdGoalBar")) {
      var curG = +(localStorage.getItem("skd-goal") || 30);
      if ([15, 30, 50].indexOf(curG) < 0) curG = 30;
      var gb = document.createElement("div");
      gb.id = "skdGoalBar";
      gb.className = "skd-goal-bar";
      gb.innerHTML =
        '<span>Target Harian:</span>' +
        '<button type="button" data-g="15"' + (curG === 15 ? ' class="is-on"' : '') + '>Santai · 15 soal</button>' +
        '<button type="button" data-g="30"' + (curG === 30 ? ' class="is-on"' : '') + '>Serius · 30 soal</button>' +
        '<button type="button" data-g="50"' + (curG === 50 ? ' class="is-on"' : '') + '>Ngebut · 50 soal</button>';
      gb.onclick = function (ev) {
        var b = ev.target && ev.target.closest && ev.target.closest("button[data-g]");
        if (!b) return;
        var v = b.getAttribute("data-g");
        try { localStorage.setItem("skd-goal", v); } catch (e) {}
        gb.querySelectorAll("button").forEach(function (x) { x.classList.toggle("is-on", x === b); });
        if (typeof window.__skdToast === "function") window.__skdToast("Target harian diubah menjadi " + v + " soal/hari.", 2200);
      };
      pgCard.appendChild(gb);
    }

    // #78 & #90: Request pills & Copy Diagnostic Info inside Kotak Saran (.sr-ov)
    var sr = document.querySelector(".sr-ov");
    if (sr && !sr.querySelector(".skd-sr-extras")) {
      var ta = sr.querySelector("textarea");
      if (ta) {
        var ex = document.createElement("div");
        ex.className = "skd-sr-extras";
        ex.innerHTML =
          '<button type="button" class="skd-sr-chip" data-req="Request Paket Tryout baru">+ Request Paket TO</button>' +
          '<button type="button" class="skd-sr-chip" data-req="Request tambahan materi/soal: ">+ Request Materi</button>' +
          '<button type="button" class="skd-sr-chip" data-diag="1">Salin info diagnostik</button>';
        ta.insertAdjacentElement("beforebegin", ex);
        ex.addEventListener("click", function (ev) {
          var b = ev.target && ev.target.closest && ev.target.closest(".skd-sr-chip");
          if (!b) return;
          if (b.getAttribute("data-diag")) {
            var info = getDiagText();
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(info).catch(function () {});
            }
            ta.value = (ta.value ? ta.value + "\n\n" : "") + "[" + info + "]";
            b.textContent = "✓ Info ditempel";
            setTimeout(function () { b.textContent = "Salin info diagnostik"; }, 2000);
          } else {
            var pre = b.getAttribute("data-req") || "";
            if (ta.value.indexOf(pre) === -1) ta.value = pre + ta.value;
            ta.focus();
          }
        });
      }
    }
  }

  var t = 0;
  function sched() { clearTimeout(t); t = setTimeout(mountAll, 220); }

  /* ---- Pop-up Update 1x (muncul sekali saja setelah survei selesai, tidak menabrak modal lain) ---- */
  var UPD_KEY = "skd-upd-seen";
  var UPD_VER = "v485";
  function showUpdatePopup(force) {
    try {
      if (!force && localStorage.getItem(UPD_KEY) === UPD_VER) return;
      if (!force) {
        var svDone = false;
        try { svDone = localStorage.getItem("skd-survey-v426-done") === "done" || localStorage.getItem("skd-survey-v426-done") === "1"; } catch (_) {}
        if (!svDone) return;
        var ob = document.querySelector("#obOv, .ob-ov, #pdOv:not([hidden]), #skdSurveyOv.on");
        if (ob && !ob.hidden && window.getComputedStyle(ob).display !== "none") return;
      }
      var ov = document.getElementById("skdUpdOv");
      if (!ov) {
        ov = document.createElement("div");
        ov.id = "skdUpdOv";
        ov.setAttribute("role", "dialog");
        ov.setAttribute("aria-modal", "true");
        ov.setAttribute("aria-label", "Update Terbaru Saku CPNS");
        ov.innerHTML =
          '<div class="skd-upd-card">' +
            '<span class="skd-upd-pill">UPDATE BESAR · ' + UPD_VER.toUpperCase() + '</span>' +
            '<h3>Banyak perbaikan baru dari masukan kalian!</h3>' +
            '<p class="skd-upd-lead">Makasih banyak buat semua yang udah isi survei. Ini rangkuman upgrade besar yang baru aja rilis:</p>' +
            '<ul class="skd-upd-list">' +
              '<li><span class="skd-upd-dot"></span><span><b>Akses Offline 100% &amp; Anti-Bug:</b> materi 25 bab, latihan, drilling &amp; 22 Tryout otomatis tersimpan offline. Tidak lagi refresh sendiri, scroll HP 60fps, &amp; auto-lanjut baca setelah pindah tab.</span></li>' +
              '<li><span class="skd-upd-dot"></span><span><b>Pembahasan Makin Jelas &amp; +42 Soal HOTS 2026:</b> font pembahasan lebih tajam, alasan kenapa tiap opsi lain salah, <b>Trik Cepat</b>, plus tambahan TWK Konsensus/Sejarah, TIU Perbandingan, Kecukupan Data &amp; Soal Cerita.</span></li>' +
              '<li><span class="skd-upd-dot"></span><span><b>Tryout CAT Lebih Nyaman:</b> badge submateri di tiap soal, tombol cepat <b>A-/A+</b> (hingga 84% kompak buat HP), &amp; rata-rata TO 110 soal dipisah dari Mini TO.</span></li>' +
              '<li><span class="skd-upd-dot"></span><span><b>Progres &amp; Sinkron 1-Klik:</b> tombol <b>Sinkron Sekarang</b> (HP &harr; Laptop), Rencana Belajar tidak acak ulang saat ganti tanggal ujian, To-Do List harian, &amp; <b>Musik Fokus (Hujan &amp; Piano)</b> langsung di toolbar tiap bab materi.</span></li>' +
            '</ul>' +
            '<div class="skd-upd-act">' +
              '<button type="button" class="skd-upd-btn" id="skdUpdClose">Mantap, Lanjut Belajar</button>' +
            '</div>' +
          '</div>';
        document.body.appendChild(ov);
        var closePop = function () {
          try { localStorage.setItem(UPD_KEY, UPD_VER); } catch (e) {}
          ov.hidden = true;
          syncModalLock();
        };
        ov.addEventListener("click", function (ev) { if (ev.target === ov) closePop(); });
        ov.querySelector("#skdUpdClose").onclick = closePop;
      }
      ov.hidden = false;
      syncModalLock();
    } catch (e) {}
  }

  function checkUpdateNotice() {
    /* v629: Tanpa popup pojok kanan; cukup tampilkan lencana "Baru" yang tenang di tombol sidebar Info & FAQ */
    try {
      var prev = localStorage.getItem(SEEN_VER_KEY);
      if (!prev) localStorage.setItem(SEEN_VER_KEY, CUR_VER_CODE);
    } catch (e) {}
  }

  function init() {
    sched();
    handleDeepLinkSoal();
    checkUpdateNotice();
    var les = document.getElementById("lesson");
    if (les) new MutationObserver(sched).observe(les, { childList: true, attributes: true, attributeFilter: ["hidden"] });
    var vt = document.querySelector("#view-tryout .view-inner") || document.getElementById("view-tryout");
    if (vt) new MutationObserver(sched).observe(vt, { childList: true });
    /* v493: Matikan auto-popup Update Besar agar pengguna tidak terganggu popup bertumpuk.
       Catatan rilis tetap bisa dibaca kapan saja lewat menu Info & FAQ -> Apa yang Baru. */
    window.addEventListener("skd-lesson-change", sched);
    window.addEventListener("skd-pwa-ready", sched);
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && document.documentElement.classList.contains("skd-focus-mode")) {
        document.documentElement.classList.remove("skd-focus-mode");
        document.body.classList.remove("nav-collapsed");
        var fb = document.getElementById("skdFocusBtn");
        if (fb) { fb.textContent = "⛶ Fokus"; fb.classList.remove("is-on"); }
      }
    });
    document.addEventListener("click", function (ev) {
      if (ev.target && ev.target.closest && ev.target.closest(".sr-cta, [data-saran], [data-sg], .nav-btn, #arNmGo, #lesson .tabs2 button")) {
        setTimeout(sched, 140);
      }
    }, true);
    window.__skdInfo = openInfoModal;
    window.__skdShowUpdatePopup = showUpdatePopup;
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
