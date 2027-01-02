/* ==========================================================================
   Saku CPNS — UX Pro v117
   - Dashboard Hasil Tryout Bento 4 Kartu (+ selisih Passing Grade)
   - Tombol 'Lompat ke Soal Salah' + Filter 'TKP 1-3' di Pembahasan
   - Bookmark Soal Favorit (skd-fav-q)
   - Preview 1 halaman contoh PDF Pembahasan sebelum bayar Rp10.000
   - FAQ Super Ringkas di Progres Saya
   - Mini TO Cepat 30 soal (10 TWK + 10 TIU + 10 TKP)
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

  /* ---- 1. Ringkasan Skor Tryout: kini menyatu langsung di arena.js (anti-duplikat) ---- */
  function mountResultBento() {
    var old = document.getElementById("skdResBento");
    if (old) old.remove();
  }

  /* ---- 2. Tombol 'Lompat ke Soal Salah Pertama' + Filter TKP Skor Rendah ---- */
  function enhanceRevBar() {
    var bar = document.querySelector("#ar .skd-rev-flt");
    if (!bar || bar.dataset.v117) return;
    bar.dataset.v117 = "1";
    var jb = document.createElement("button");
    jb.type = "button";
    jb.className = "skd-jump-bad";
    jb.textContent = "↴ Lompat ke Salah";
    jb.addEventListener("click", function () {
      var bad = document.querySelector("#ar .ar-rev.st-s, #ar .ar-rev.st-k, #ar .ar-rev.bad, #ar .ar-revcard.bad");
      if (bad) bad.scrollIntoView({ behavior: "smooth", block: "center" });
      else jb.textContent = "✓ Tidak ada salah!";
    });
    bar.appendChild(jb);
  }

  /* ---- 3. Bookmark Soal Tersimpan di Pembahasan TO (tersambung langsung ke skd-bookmarks-v1) ---- */
  var BM_KEY = "skd-bookmarks-v1";
  function normBmKey(s) { return String(s || "").replace(/\s+/g, " ").trim().slice(0, 120).toLowerCase(); }
  function mountFavBtns() {
    var bms = jget(BM_KEY, []);
    if (!Array.isArray(bms)) bms = [];
    document.querySelectorAll("#ar .ar-rev").forEach(function (card) {
      if (card.querySelector(".skd-fav-btn")) return;
      var qEl = card.querySelector(".ar-q");
      var qFull = qEl ? (qEl.textContent || "").replace(/\s+/g, " ").trim() : "";
      if (qFull.length < 10) return;
      var key = normBmKey(qFull);
      var btn = document.createElement("button");
      btn.type = "button";
      var isOn = bms.some(function (x) { return x && x.key === key; });
      btn.className = "skd-fav-btn" + (isOn ? " on" : "");
      btn.textContent = isOn ? "★ Tersimpan" : "☆ Simpan Soal";
      btn.addEventListener("click", function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        var arr = jget(BM_KEY, []);
        if (!Array.isArray(arr)) arr = [];
        var i = arr.findIndex(function (x) { return x && x.key === key; });
        if (i >= 0) {
          arr.splice(i, 1);
          btn.classList.remove("on");
          btn.textContent = "☆ Simpan Soal";
          if (typeof window.__skdToast === "function") window.__skdToast("Soal dihapus dari Soal Tersimpan.", 2000);
        } else {
          var opts = [], keyIdx = -1;
          card.querySelectorAll(".ar-pk-opt").forEach(function (el, idx) {
            var ot = el.querySelector(".ar-pk-ot");
            opts.push(ot ? (ot.textContent || "").replace(/\s+/g, " ").trim() : "");
            if (el.classList.contains("is-key")) keyIdx = idx;
          });
          var expEl = card.querySelector(".ar-exp, .coret");
          var expClone = expEl ? expEl.cloneNode(true) : null;
          if (expClone) expClone.querySelectorAll(".skd-ai-ask, .skd-fav-btn").forEach(function (n) { n.remove(); });
          var gRaw = (card.dataset.g || "").toUpperCase();
          arr.unshift({
            key: key,
            g: gRaw === "TWK" || gRaw === "TIU" || gRaw === "TKP" ? gRaw : "SKD",
            src: "Pembahasan TO",
            q: qFull,
            o: opts,
            a: keyIdx,
            e: expClone ? (expClone.textContent || "").replace(/\s+/g, " ").trim().slice(0, 600) : "",
            ts: Date.now()
          });
          btn.classList.add("on");
          btn.textContent = "★ Tersimpan";
          if (typeof window.__skdToast === "function") window.__skdToast("★ Disimpan ke menu Soal Tersimpan!", 2200);
        }
        lsSet(BM_KEY, JSON.stringify(arr.slice(0, 200)));
        var badge = document.getElementById("skdBmCnt");
        if (badge) { badge.textContent = arr.length > 0 ? String(arr.length) : ""; badge.hidden = arr.length === 0; }
      });
      var foot = card.querySelector(".ar-rev-foot");
      if (!foot) {
        foot = document.createElement("div");
        foot.className = "ar-rev-foot";
        var aiAsk = card.querySelector(".skd-ai-ask");
        if (aiAsk && aiAsk.parentNode) {
          aiAsk.parentNode.insertBefore(foot, aiAsk);
          foot.appendChild(aiAsk);
        } else {
          card.appendChild(foot);
        }
      }
      foot.appendChild(btn);
    });
  }

  /* ---- 4. Preview 1 Halaman Contoh PDF Pembahasan sebelum bayar Rp10.000 ---- */
  function openPdfSample() {
    var ov = document.getElementById("skdPdfPrevOv");
    if (!ov) {
      ov = document.createElement("div");
      ov.id = "skdPdfPrevOv";
      ov.innerHTML =
        '<div id="skdPdfPrevBox">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px">' +
        '<b style="font-size:16px;color:#102C52">Contoh Halaman PDF Pembahasan</b>' +
        '<button type="button" class="pgx-btn" id="sppX">Tutup</button></div>' +
        '<div class="spp-sheet">' +
        '<div style="font-weight:900;font-size:15px;color:#102C52">Hasil Tryout SKD CPNS</div>' +
        '<div style="color:#64748B;font-size:11px">Nama Peserta · Paket 20 · Contoh Tampilan A4</div>' +
        '<table><tr><th>Subtes</th><th>Skor</th><th>Ambang</th><th>Status</th></tr>' +
        '<tr><td>TWK</td><td>105 / 150</td><td>65</td><td>Lolos</td></tr>' +
        '<tr><td>TIU</td><td>135 / 175</td><td>80</td><td>Lolos</td></tr>' +
        '<tr><td>TKP</td><td>195 / 225</td><td>166</td><td>Lolos</td></tr>' +
        '<tr><th>Total</th><th>435 / 550</th><th>311</th><th>Memenuhi</th></tr></table>' +
        '<div style="border:1px solid #E2E8F0;border-radius:6px;padding:8px;margin-top:6px">' +
        '<b>No. 1 (TWK), Kunci: C</b><br>' +
        'Jawaban lu: C (Benar)<br>' +
        '<span style="color:#475569">Pembahasan lengkap seluruh 110 soal termasuk tabel, gambar SVG figural, dan bedah jebakan tiap opsi!</span>' +
        '</div></div>' +
        '<p style="font-size:12px;color:#475569;margin:0">Sekali bayar <b>Rp10.000</b> sudah termasuk buka <b>Progres Saya</b> + download PDF pembahasan semua tryout tanpa batas.</p>' +
        '</div>';
      ov.addEventListener("click", function (e) { if (e.target === ov) ov.hidden = true; });
      document.body.appendChild(ov);
      ov.querySelector("#sppX").onclick = function () { ov.hidden = true; };
    }
    ov.hidden = false;
  }
  function mountPdfPreviewBtn() {
    document.querySelectorAll(".ar-pdf").forEach(function (card) {
      if (card.querySelector(".skd-pdf-prev-btn")) return;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "skd-pdf-prev-btn";
      btn.textContent = "Lihat contoh PDF";
      btn.addEventListener("click", openPdfSample);
      var foot = card.querySelector(".arp-foot");
      if (!foot) {
        foot = document.createElement("div");
        foot.className = "arp-foot";
        card.appendChild(foot);
      }
      foot.appendChild(btn);
    });
  }

  /* ---- 5. FAQ Lengkap Fitur Progres Saya (tampil untuk PRO maupun sebelum aktivasi) ---- */
  function mountFaqCard() {
    var host = document.getElementById("skdPgPlus") || document.querySelector("#view-progres .view-inner");
    if (!host) return;
    var existing = document.getElementById("skdFaqCard");
    if (existing) {
      if (existing.parentNode !== host) host.appendChild(existing);
      return;
    }
    var faqs = [
      [
        "Apa saja fitur yang terbuka di Progres Saya (Rp10.000)?",
        "Sekali bayar permanen (bukan langganan) untuk membuka Ringkasan Audio Tutor di seluruh 25 bab (TWK, TIU, TKP), Peta Kelemahan & Radar SKD, Tren Skor & Prediksi Lulus, Heatmap & Riwayat Drilling, Target & Rencana Belajar, Sinkronisasi Cloud HP ↔ Laptop, Backup 3 Versi (Rollback), serta Download PDF Pembahasan Tryout & Ringkasan Bab."
      ],
      [
        "Apa bedanya Progres Saya Rp10.000 dengan Traktir Kopi?",
        "<b>Progres Saya (Rp10.000)</b> fokus untuk analitik belajar, Ringkasan Audio Tutor 25 bab, simpan cloud lintas perangkat, dan download PDF pembahasan tryout. <b>Traktir Kopi (Rp20rb / Rp25rb / Rp30rb / Rp50rb+ The Leader)</b> terpisah dan berhadiah PDF Jurus Kilat materi (TKP / TIU / TWK)."
      ],
      [
        "Apakah perlu bikin akun atau login email?",
        "Tidak perlu bikin akun atau password. Progres otomatis tersimpan di browser perangkat lu. Setelah aktivasi Rp10.000, lu dapat <b>kode pribadi 8 karakter</b> untuk simpan dan pulihkan data di HP atau laptop mana pun."
      ],
      [
        "Gimana cara pindah atau sinkron progres dari HP ke Laptop?",
        "Di perangkat lama, buka <b>Pindah Progres</b> lalu klik <b>Simpan progres sekarang</b> (atau pakai <b>QR Transfer HP ↔ Laptop</b>). Di perangkat baru, buka tab <b>Pulihkan di sini</b> lalu masukkan kode 8 karakter lu."
      ],
      [
        "Kenapa muncul peringatan 'Terdeteksi simpanan baru dari perangkat lain'?",
        "Artinya kode lu baru dipakai menyimpan dari perangkat lain. Kalau itu HP/laptop lu sendiri, klik <b>Simpan progres sekarang</b> untuk menggabung. Kalau bukan perangkat lu atau kode sempat tersebar, klik <b>Ganti kode baru</b> supaya kode lama langsung dimatikan."
      ],
      [
        "Lupa kode 8 karakter, gimana cara mengembalikannya?",
        "Buka <b>Pindah Progres</b> → tab <b>Pulihkan di sini</b> → klik <b>Lupa kode? Cari lewat No HP</b>. Supaya makin aman, simpan juga cadangan lewat tombol <b>Backup Kode (.txt)</b> atau <b>Unduh cadangan (.json)</b>."
      ],
      [
        "Kenapa progres suka reset pas dibuka dari IG / X / TikTok?",
        "Browser bawaan aplikasi sosmed menghapus penyimpanan lokal otomatis saat tab ditutup. Selalu buka Saku CPNS langsung lewat <b>Chrome atau Safari</b>, lalu simpan progres secara berkala ke cloud."
      ],
      [
        "Sudah bayar Rp10.000 tapi fitur Progres atau PDF masih terkunci?",
        "Buka <b>Pindah Progres</b> → tab <b>Pulihkan di sini</b> lalu tempel kode 8 karakter lu. Jika bukti pembayaran masih dalam pengecekan manual, buka tab pertama lalu klik <b>Cek status</b>."
      ],
      [
        "Gimana cara membaca Checklist Kesiapan 25 Bab di halaman ini?",
        "Setiap bab menampilkan 3 indikator langsung: status <b>Baca Materi</b>, progres <b>Audio Ringkasan</b>, dan <b>Skor Latihan</b> terakhir. Ketuk nama bab mana saja untuk langsung lompat ke materi yang masih merah/belum tuntas."
      ],
      [
        "Bagaimana cara memakai Soal Tersimpan (Bookmark) & Ulangi yang Salah?",
        "Klik ikon <b>Bookmark</b> di soal sulit pada Latihan Bab, Drilling, atau Tryout agar tersimpan di menu <b>Simpan</b>. Setelah selesai latihan bab, kamu juga bisa klik <b>Ulangi yang Salah Saja</b> untuk langsung membereskan soal yang keliru."
      ],
      [
        "Apakah materi & latihan tetap bisa dibuka saat HP tanpa internet?",
        "Ya, Saku CPNS mendukung <b>Mode Offline (PWA)</b>. Pasang aplikasi ke Layar Utama (Chrome/Safari) agar seluruh materi 25 bab, Glosarium, dan latihan soal tetap lancar meski koneksi putus."
      ]
    ];
    var c = document.createElement("div");
    c.id = "skdFaqCard";
    c.className = "pgx-card pgx-wide";
    c.innerHTML =
      '<h3><span>FAQ Fitur Progres Saya</span></h3>' +
      faqs.map(function (f) {
        return '<details><summary>' + f[0] + '</summary><p>' + f[1] + '</p></details>';
      }).join("");
    host.appendChild(c);
  }

  /* ---- 6. Mini Tryout Cepat (30 soal acak: 10 TWK + 10 TIU + 10 TKP) ---- */
  function startMiniTo() {
    var pool = [];
    if (window.__ARENA_NEW) {
      ["twk", "tiu"].forEach(function (sec) {
        (window.__ARENA_NEW[sec] || []).forEach(function (x) {
          if (Array.isArray(x) && typeof x[3] === "number" && Array.isArray(x[2]) && x[2].length === 5) {
            pool.push({ sec: sec.toUpperCase(), q: x[1], o: x[2], a: x[3] });
          }
        });
      });
    }
    if (!pool.length) { if (window.__skdToast) window.__skdToast("Soal sedang dimuat, tunggu sebentar lalu klik lagi ya."); return; }
    for (var i = pool.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
    }
    var qs = pool.slice(0, Math.min(20, pool.length));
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
    var idx = 0, score = 0, locked = false, t0 = Date.now(), L = ["A", "B", "C", "D", "E"];
    function draw() {
      locked = false;
      if (idx >= qs.length) {
        var secs = Math.max(1, Math.round((Date.now() - t0) / 1000));
        box.innerHTML =
          '<div class="bat-head"><h3>⚡ Hasil Mini TO</h3><button type="button" class="pgx-btn" id="mtX">Tutup</button></div>' +
          '<div class="bat-vs one"><div class="bat-vcol me"><small>Skor Mini TO (' + qs.length + ' soal)</small><strong>' + score + ' / ' + qs.length + '</strong><span>' + (score * 5) + ' poin · ' + secs + ' detik</span></div></div>' +
          '<div class="pgx-acts bat-acts"><button type="button" class="pgx-btn pri" id="mtRe">Ulangi Acak</button></div>';
        box.querySelector("#mtX").onclick = function () { ov.hidden = true; };
        box.querySelector("#mtRe").onclick = startMiniTo;
        return;
      }
      var it = qs[idx];
      var pct = Math.round((idx / qs.length) * 100);
      box.innerHTML =
        '<div class="bat-head"><b>⚡ Mini TO · Soal ' + (idx + 1) + '/' + qs.length + ' (' + escHtml(it.sec) + ')</b><button type="button" class="pgx-btn" id="mtX">Keluar</button></div>' +
        '<div class="bat-prog"><i style="width:' + pct + '%"></i></div>' +
        '<div class="bat-q">' + it.q + '</div>' +
        '<div class="bat-opts">' + it.o.map(function (o, k) { return '<button type="button" data-k="' + k + '"><b>' + L[k] + '.</b> ' + o + '</button>'; }).join("") + '</div>';
      box.querySelector("#mtX").onclick = function () { ov.hidden = true; };
      box.querySelectorAll(".bat-opts button").forEach(function (b) {
        b.onclick = function () {
          if (locked) return;
          locked = true;
          var p = parseInt(b.dataset.k, 10);
          if (p === it.a) { score++; b.classList.add("ok"); }
          else {
            b.classList.add("bad");
            var cor = box.querySelector('.bat-opts button[data-k="' + it.a + '"]');
            if (cor) cor.classList.add("ok");
          }
          setTimeout(function () { idx++; draw(); }, 550);
        };
      });
    }
    draw();
  }
  function mountMiniToBtn() {
    var bar = document.getElementById("skdArTools");
    if (!bar || document.getElementById("skdMiniToBtn")) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.id = "skdMiniToBtn";
    btn.textContent = "⚡ Mini TO 30 Mnt (35 soal)";
    btn.title = "Tryout Mini 30 menit: 35 soal proporsional (10 TWK, 11 TIU, 14 TKP)";
    btn.addEventListener("click", function () {
      if (typeof window.__skdStartMini35 === "function") window.__skdStartMini35();
      else startMiniTo();
    });
    var bat = document.getElementById("skdBatBtn");
    if (bat && bat.parentNode === bar) bar.insertBefore(btn, bat);
    else bar.appendChild(btn);
  }

  window.__skdMountMiniTo = mountMiniToBtn;
  window.addEventListener("skd-artools-ready", mountMiniToBtn);

  function tick() {
    mountResultBento();
    enhanceRevBar();
    mountFavBtns();
    mountPdfPreviewBtn();
    mountFaqCard();
    mountMiniToBtn();
  }
  function init() {
    tick();
    new MutationObserver(window.__debounce ? window.__debounce(tick, 300) : tick)
      .observe(document.getElementById("main") || document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
