/* ==========================================================================
   Saku CPNS — v270 Feature Suite
   #1  Mode CAT BKN Asli (Strict UI)
   #14 Mode Jebakan Skor 4 vs 5 Khusus TKP
   #42 Cheat-Sheet 1 Halaman Siap Cetak A4 (Eksklusif Progres Saya Rp10.000)
   #49 Auto-Clean Cache & Recovery Halus saat Update SW
   #50 Peta Jalan Belajar 30 Hari untuk Pemula (Eksklusif Progres Saya Rp10.000)
   ========================================================================== */
(function () {
  "use strict";

  var lsGet = function (k, d) { try { var v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } };
  var lsSet = function (k, v) { try { localStorage.setItem(k, String(v)); } catch (e) {} };
  function isProgresAktif() {
    try { return typeof window.__pdKode === "function" && !!window.__pdKode(); } catch (e) { return false; }
  }
  function escHtml(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }

  /* ========================================================================
     #1: MODE CAT BKN ASLI (STRICT UI)
     ======================================================================== */
  var CAT_KEY = "skd-cat-strict";
  function applyCatMode(on) {
    document.documentElement.classList.toggle("skd-cat-strict", !!on);
    lsSet(CAT_KEY, on ? "1" : "0");
    document.querySelectorAll("#skdCatStrictChk").forEach(function (c) { c.checked = !!on; });
  }

  function mountCatToggle() {
    var ar = document.getElementById("ar");
    if (!ar) return;
    var inExam = !!ar.querySelector("#arT");
    // Update next button label when in strict CAT mode
    if (inExam && document.documentElement.classList.contains("skd-cat-strict")) {
      var nx = document.getElementById("arN");
      if (nx && nx.textContent.trim() === "Lanjut") nx.textContent = "Simpan dan Lanjutkan";
    }
    var isHome = ar.classList.contains("ar-home") && !ar.classList.contains("ar-rank");
    var existing = document.getElementById("skdCatStrictWrap");
    if (inExam || !isHome) {
      if (existing) existing.remove();
      return;
    }
    if (existing) return;
    var host = document.getElementById("skdArTools");
    if (!host) return;
    var lbl = document.createElement("label");
    lbl.id = "skdCatStrictWrap";
    lbl.className = "skd-cat-toggle";
    lbl.title = "Tampilan polos mirip aplikasi CAT BKN asli tanpa distraksi";
    var on = lsGet(CAT_KEY, "0") === "1";
    lbl.innerHTML = '<input type="checkbox" id="skdCatStrictChk"' + (on ? " checked" : "") + '><span>Mode CAT BKN Asli</span>';
    lbl.querySelector("input").addEventListener("change", function () {
      applyCatMode(this.checked);
      document.documentElement.classList.toggle("cat-bkn-mode", !!this.checked);
      lsSet("skd-cat-mode", this.checked ? "1" : "0");
    });
    host.appendChild(lbl);
  }

  /* ========================================================================
     #14: MODE "JEBAKAN SKOR 4 VS 5" KHUSUS TKP
     ======================================================================== */
  var TKP_IDS = { pel: "Pelayanan Publik", jej: "Jejaring Kerja", sos: "Sosial Budaya", tik: "TIK", prof: "Profesionalisme", anti: "Anti Radikalisme" };

  function getTkp45Pool(sid) {
    if (typeof QZ === "undefined") return [];
    var src = sid && Array.isArray(QZ[sid]) ? QZ[sid] : [].concat(QZ.pel || [], QZ.jej || [], QZ.sos || [], QZ.tik || [], QZ.prof || [], QZ.anti || []);
    return src.filter(function (q) {
      return q && Array.isArray(q.o) && q.o.length === 5 && Array.isArray(q.s) && q.s.length === 5 && q.s[q.a] === 5 && q.s.indexOf(4) > -1;
    });
  }

  function openTkp45Modal(sid) {
    var pool = getTkp45Pool(sid);
    if (!pool.length) return;
    // Shuffle & take 10 questions
    var qs = pool.slice().sort(function () { return Math.random() - 0.5; }).slice(0, 10);
    var idx = 0, score = 0;

    var ov = document.getElementById("skdTkp45Ov");
    if (!ov) {
      ov = document.createElement("div");
      ov.id = "skdTkp45Ov";
      ov.setAttribute("role", "dialog");
      ov.setAttribute("aria-modal", "true");
      ov.innerHTML = '<div class="skd-tkp45-box" id="skdTkp45Box"></div>';
      ov.addEventListener("click", function (ev) { if (ev.target === ov) ov.hidden = true; });
      document.body.appendChild(ov);
    }
    var box = ov.querySelector("#skdTkp45Box");

    function render() {
      if (idx >= qs.length) {
        var pct = Math.round((score / qs.length) * 100);
        box.innerHTML =
          '<div class="skd-tkp45-hd"><h3>Hasil Drill Skor 4 vs 5</h3><button type="button" class="pgx-btn" id="tkp45X">Tutup</button></div>' +
          '<p style="font-size:15px;line-height:1.6">Lu tepat memilih Skor 5 sebanyak <b>' + score + ' dari ' + qs.length + ' soal (' + pct + '%)</b>.</p>' +
          '<p style="font-size:13.5px;opacity:.85">' + (pct >= 80 ? 'Insting beda tipis Skor 5 vs 4 lu sudah tajam.' : 'Perhatikan lagi kata kunci di pembahasan: Skor 4 biasanya sudah benar arahnya tapi kurang tuntas atau belum prosedural.') + '</p>' +
          '<div class="skd-tkp45-foot"><button type="button" class="pgx-btn pri" id="tkp45Again">Ulangi 10 Soal Baru</button><button type="button" class="pgx-btn" id="tkp45Done">Selesai</button></div>';
        box.querySelector("#tkp45X").onclick = function () { ov.hidden = true; };
        box.querySelector("#tkp45Done").onclick = function () { ov.hidden = true; };
        box.querySelector("#tkp45Again").onclick = function () { openTkp45Modal(sid); };
        return;
      }

      var item = qs[idx];
      var i5 = item.s.indexOf(5), i4 = item.s.indexOf(4);
      var pair = Math.random() < 0.5
        ? [{ sc: 5, txt: item.o[i5] }, { sc: 4, txt: item.o[i4] }]
        : [{ sc: 4, txt: item.o[i4] }, { sc: 5, txt: item.o[i5] }];

      box.innerHTML =
        '<div class="skd-tkp45-hd"><h3>Jebakan Skor 4 vs 5' + (sid && TKP_IDS[sid] ? ' · ' + TKP_IDS[sid] : '') + '</h3><button type="button" class="pgx-btn" id="tkp45X">Tutup</button></div>' +
        '<div class="skd-tkp45-meta">Soal ' + (idx + 1) + ' dari ' + qs.length + ' · Skor benar: ' + score + ' · Pilih mana yang bernilai 5 (bukan 4)</div>' +
        '<p class="skd-tkp45-q">' + escHtml(item.q) + '</p>' +
        '<div class="skd-tkp45-opts">' +
          pair.map(function (p, j) {
            return '<button type="button" class="skd-tkp45-opt" data-sc="' + p.sc + '"><b>Opsi ' + (j + 1) + '.</b> ' + escHtml(p.txt) + '</button>';
          }).join("") +
        '</div>' +
        '<div class="skd-tkp45-fb" id="tkp45Fb" hidden></div>' +
        '<div class="skd-tkp45-foot"><span></span><button type="button" class="pgx-btn pri" id="tkp45Next" hidden>' + (idx + 1 < qs.length ? 'Soal Berikutnya →' : 'Lihat Hasil') + '</button></div>';

      box.querySelector("#tkp45X").onclick = function () { ov.hidden = true; };
      var picked = false;
      box.querySelectorAll(".skd-tkp45-opt").forEach(function (b) {
        b.addEventListener("click", function () {
          if (picked) return;
          picked = true;
          var ok = b.dataset.sc === "5";
          if (ok) score++;
          box.querySelectorAll(".skd-tkp45-opt").forEach(function (x) {
            x.disabled = true;
            x.classList.add(x.dataset.sc === "5" ? "is-5" : "is-4");
            x.innerHTML = '<b>[' + (x.dataset.sc === "5" ? 'Skor 5' : 'Skor 4') + ']</b> ' + x.innerHTML;
          });
          var fb = box.querySelector("#tkp45Fb");
          fb.hidden = false;
          fb.innerHTML = '<b>' + (ok ? 'Tepat! Itu Skor 5.' : 'Kena jebakan Skor 4.') + '</b> ' + escHtml(item.e || "");
          box.querySelector("#tkp45Next").hidden = false;
        });
      });
      box.querySelector("#tkp45Next").onclick = function () { idx++; render(); };
    }

    ov.hidden = false;
    render();
  }

  function mountTkp45Button() {
    var les = document.getElementById("lesson");
    if (!les || les.hidden) return;
    var lid = window.__les && window.__les.id;
    var isTkp = !!(lid && (TKP_IDS[lid] || lid === "tkp"));
    var old = document.getElementById("skdTkp45Btn");
    if (!isTkp) { if (old) old.remove(); return; }
    if (old) return;
    var tabs2 = les.querySelector(".tabs2");
    if (!tabs2) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.id = "skdTkp45Btn";
    btn.className = "skd-tkp45-btn";
    btn.textContent = "Drill Beda Tipis: Skor 4 vs 5 (10 Soal)";
    btn.onclick = function () { openTkp45Modal(TKP_IDS[lid] ? lid : null); };
    tabs2.insertAdjacentElement("afterend", btn);
  }

  /* ========================================================================
     #42: CHEAT-SHEET 1 HALAMAN SIAP CETAK A4 (EKSKLUSIF PROGRES SAYA Rp10.000)
     ======================================================================== */
  var CHEATS = {
    twk: {
      title: "Cheat-Sheet 1 Halaman TWK (Kepmen PANRB 674/2026)",
      cols: [
        { h: "Pasal Kunci UUD NRI 1945", items: [
          "<b>Ps. 1(2)-(3):</b> Kedaulatan rakyat; Indonesia negara hukum (asas legalitas).",
          "<b>Ps. 6A(3):</b> Pilpres >50% suara, min. 20% di tiap provinsi, tersebar >1/2 provinsi.",
          "<b>Ps. 7B:</b> Pemakzulan: DPR berpendapat -> MK memutus -> DPR usul -> MPR memutus.",
          "<b>Ps. 11(2):</b> Perjanjian internasional berdampak luas/ubah UU wajib persetujuan DPR.",
          "<b>Ps. 18B(2):</b> Masyarakat hukum adat diakui selama masih hidup & sesuai NKRI.",
          "<b>Ps. 20(5):</b> RUU disetujui bersama tapi tidak disahkan Presiden 30 hari = sah jadi UU.",
          "<b>Ps. 23(3):</b> Jika DPR tolak RAPBN -> pakai APBN tahun lalu.",
          "<b>Ps. 27(1):</b> Persamaan kedudukan warga di depan hukum & pemerintahan.",
          "<b>Ps. 28G(1) vs 28F:</b> Data pribadi dilindungi (28G), informasi publik terbuka (28F).",
          "<b>Ps. 28J(2):</b> Pembatasan HAM sah bila berdasar UU, proporsional & ketertiban umum.",
          "<b>Ps. 31(1)-(2):</b> Hak pendidikan & kewajiban negara membiayai pendidikan dasar.",
          "<b>Ps. 34(2):</b> Sistem jaminan sosial & pemberdayaan golongan lemah."
        ]},
        { h: "Pancasila, Integritas & NKRI", items: [
          "<b>Hierarki Piramidal:</b> Sila 1 menjiwai 2-5; Sila 2 dijiwai 1 & menjiwai 3-5.",
          "<b>Sila 4:</b> Musyawarah mufakat dulu; voting hanya jalan terakhir.",
          "<b>Sila 5:</b> Adil = proporsional sesuai hak & kebutuhan, bukan sekadar bagi rata.",
          "<b>Gratifikasi (UU Tipikor):</b> Dinilai dari kaitan jabatan, wajib lapor KPK/UPG maks 30 hari kerja.",
          "<b>Benturan Kepentingan:</b> Wajib deklarasi tertulis & tidak ikut menilai/memutus.",
          "<b>Netralitas ASN:</b> Dilarang like/share/komentar kampanye bahkan di akun pribadi.",
          "<b>Bela Negara (UU PSDN):</b> Komponen Utama (TNI), Cadangan (mobilisasi), Pendukung.",
          "<b>EYD V / Kata Baku:</b> analisis, apotek, risiko, sistem, praktik, objek, sekadar, antre."
        ]}
      ]
    },
    tiu: {
      title: "Cheat-Sheet 1 Halaman TIU (Rumus & Pola Cepat)",
      cols: [
        { h: "Pecahan, Persen Istimewa & Aljabar", items: [
          "<b>1/8 = 12,5%</b> | <b>3/8 = 37,5%</b> | <b>5/8 = 62,5%</b> | <b>7/8 = 87,5%</b>",
          "<b>1/3 = 33,33%</b> | <b>2/3 = 66,67%</b> | <b>1/6 = 16,67%</b> | <b>1/12 = 8,33%</b>",
          "<b>Selisih Kuadrat:</b> a² − b² = (a − b)(a + b).",
          "<b>Selisih Kubus:</b> (a³ − b³) / (a² + ab + b²) = a − b.",
          "<b>Faktor Geser Perkalian:</b> a × b tetap sama jika a dibagi k dan b dikali k.",
          "<b>Kerja Gabungan:</b> 1/T = 1/A + 1/B + 1/C.",
          "<b>Berpapasan (jam sama):</b> t = Jarak / (v1 + v2); <b>Menyusul:</b> t = Selisih Jarak / (v2 − v1).",
          "<b>Naik x% lalu turun y%:</b> Faktor akhir = (1 + x/100)(1 − y/100), bukan (x − y)%!"
        ]},
        { h: "Silogisme, Analitis & Perbandingan", items: [
          "<b>Modus Ponens:</b> P -> Q; P benar => Q benar.",
          "<b>Modus Tollens:</b> P -> Q; ~Q benar => ~P benar (Kontraposisi: ~Q -> ~P).",
          "<b>Jebakan Kuantor:</b> 'Semua A adalah B' + 'Sebagian C adalah A' => 'Sebagian C adalah B' (JANGAN jadi Semua!).",
          "<b>Ingkaran:</b> Negasi 'Semua A adalah B' = 'Sebagian A bukan B'.",
          "<b>Perbandingan P vs Q:</b> Jika ada variabel x, uji x = 0, 1, −1, 1/2, 2. Jika hasil berubah => Tidak dapat ditentukan.",
          "<b>Cerita Tabel:</b> Cek syarat batas/kuota dulu untuk coret opsi gugur sebelum menghitung biaya!",
          "<b>Figural 3 Aturan:</b> Cek 1 unsur per langkah (rotasi, warna, posisi/jumlah titik) lalu eliminasi."
        ]}
      ]
    },
    tkp: {
      title: "Cheat-Sheet 1 Halaman TKP (Kompas Skor 5 BerAKHLAK)",
      cols: [
        { h: "Kompas Skor 5 per Aspek TKP", items: [
          "<b>Pelayanan Publik:</b> Ramah + solutif + patuh SOP/aturan (tidak pungli, tidak melanggar antrean kecuali prioritas resmi).",
          "<b>Jejaring Kerja:</b> Komunikasi langsung & santun dulu, bangun kesepakatan berbasis data, eskalasi ke atasan hanya bila buntu.",
          "<b>Sosial Budaya:</b> Inklusif, hormati adat & keberagaman, jaga hukum negara sebagai batas, mediasi tenang tanpa memihak.",
          "<b>TIK / Pemerintah Digital:</b> Adaptif sistem resmi, lindungi data pribadi (UU PDP), cek fakta/sumber resmi, waspada phishing & AI publik.",
          "<b>Profesionalisme:</b> Akuntabel, jujur akui kesalahan & revisi lewat jalur resmi, tolak gratifikasi, jaga netralitas & konflik kepentingan.",
          "<b>Anti Radikalisme:</b> Tegas tolak intoleransi/hoaks/provokasi tanpa emosi atau main hakim sendiri; verifikasi & lapor jalur berwenang."
        ]},
        { h: "Jebakan Skor 4 vs Skor 5 (Wajib Hafal)", items: [
          "<b>Arah benar tapi pasif = Skor 4:</b> Menolak suap/hoaks tapi diam saja tanpa edukasi atau laporan jalur resmi.",
          "<b>Empati melanggar SOP = Skor 2-3:</b> Membantu warga dengan memotong antrean atau mengabaikan syarat berkas.",
          "<b>Langsung lapor tanpa dialog = Skor 3-4:</b> Konflik rekan kerja langsung lapor atasan padahal belum diklarifikasi santun.",
          "<b>Memakai AI publik untuk data rahasia = Skor 1-2:</b> Cepat tapi melanggar kerahasiaan jabatan & UU PDP.",
          "<b>Prinsip Emas:</b> Skor 5 selalu memadukan <b>empati/kolaborasi + kepatuhan prosedur + tindak lanjut tuntas</b>."
        ]}
      ]
    }
  };

  function printCheatSheet(key) {
    var cs = CHEATS[key];
    if (!cs) return;
    var w = window.open("", "_blank", "width=840,height=1040");
    if (!w) { if (window.__skdToast) window.__skdToast("Izinkan popup di browser untuk mencetak Cheat-Sheet A4."); return; }
    var html =
      '<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><title>' + escHtml(cs.title) + '</title>' +
      '<style>@page{size:A4 portrait;margin:12mm}body{font-family:system-ui,-apple-system,Segoe UI,sans-serif;color:#0F172A;margin:0;padding:18px;font-size:11.5px;line-height:1.48}' +
      '.hd{display:flex;justify-content:space-between;align-items:baseline;border-bottom:2px solid #102C52;padding-bottom:6px;margin-bottom:12px}' +
      '.hd h1{font-size:15px;margin:0;color:#102C52}.hd small{color:#475569;font-weight:600}' +
      '.grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}.box{border:1px solid #CBD5E1;border-radius:8px;padding:10px 12px}' +
      '.box h2{font-size:12.5px;margin:0 0 7px;color:#102C52;border-bottom:1px solid #E2E8F0;padding-bottom:4px}' +
      'ul{margin:0;padding-left:15px}li{margin-bottom:5px}.ft{margin-top:12px;text-align:center;font-size:10px;color:#64748B}' +
      '.noprint{text-align:right;margin-bottom:10px}.noprint button{padding:7px 14px;border-radius:8px;border:0;background:#102C52;color:#fff;font-weight:600;cursor:pointer}' +
      '@media print{.noprint{display:none}body{padding:0}}</style></head><body>' +
      '<div class="noprint"><button onclick="window.print()">Cetak / Simpan PDF A4</button></div>' +
      '<div class="hd"><h1>' + escHtml(cs.title) + '</h1><small>Saku CPNS · Progres Saya</small></div>' +
      '<div class="grid">' +
      cs.cols.map(function (c) {
        return '<div class="box"><h2>' + escHtml(c.h) + '</h2><ul>' + c.items.map(function (it) { return '<li>' + it + '</li>'; }).join("") + '</ul></div>';
      }).join("") +
      '</div><div class="ft">Saku CPNS · Ringkasan 1 Halaman Siap Cetak A4 (Eksklusif Progres Saya)</div></body></html>';
    w.document.open();
    w.document.write(html);
    w.document.close();
  }

  /* ========================================================================
     #50: PETA JALAN BELAJAR 30 HARI (EKSKLUSIF PROGRES SAYA Rp10.000)
     ======================================================================== */
  var RM_KEY = "skd-roadmap-30";
  var ROADMAP_30 = [
    // Minggu 1: Fondasi TWK & Verbal
    "Hari 1: Baca materi Pancasila + kerjakan 15 soal Latihan Pancasila",
    "Hari 2: Baca UUD NRI 1945 (Pasal 1-23) + kerjakan 15 soal UUD",
    "Hari 3: Baca UUD NRI 1945 (HAM 28A-28J & 31-34) + kerjakan 15 soal UUD",
    "Hari 4: Baca NKRI & Bhinneka Tunggal Ika + kerjakan 20 soal latihan",
    "Hari 5: Baca Nasionalisme, Integritas & Bela Negara + 20 soal latihan",
    "Hari 6: Baca Bahasa Indonesia (EYD V & Kalimat Efektif) + 20 soal",
    "Hari 7: Evaluasi Minggu 1 + kerjakan Tryout Paket 1 (ukur baseline skor)",
    // Minggu 2: TIU Verbal, Numerik & Figural
    "Hari 8: Baca Silogisme + kuasai Modus Tollens & 20 soal Silogisme",
    "Hari 9: Baca Penalaran Induktif + kerjakan 20 soal Penalaran Induktif",
    "Hari 10: Baca Penalaran Analitis + kerjakan 20 soal Analitis",
    "Hari 11: Hafalkan Pecahan & Persen Istimewa + 20 soal Hitung Cepat",
    "Hari 12: Baca Deret Angka + kerjakan 25 soal Deret & Pola Bertingkat",
    "Hari 13: Baca Perbandingan Kuantitatif + kerjakan 20 soal P vs Q",
    "Hari 14: Evaluasi Minggu 2 + Tryout Paket 5 & review Buku Salah",
    // Minggu 3: Numerik Lanjut, Figural & TKP 6 Aspek
    "Hari 15: Baca Soal Cerita & Cerita Tabel + kerjakan 20 soal Cerita Tabel",
    "Hari 16: Latihan Figural Analogi, Serial & Matriks (pakai Lab Rotasi)",
    "Hari 17: Baca TKP Pelayanan Publik + 25 soal + Drill Skor 4 vs 5",
    "Hari 18: Baca TKP Jejaring Kerja + 25 soal + Drill Skor 4 vs 5",
    "Hari 19: Baca TKP Sosial Budaya + 25 soal + Drill Skor 4 vs 5",
    "Hari 20: Baca TKP TIK & Profesionalisme + 30 soal latihan",
    "Hari 21: Baca TKP Anti Radikalisme + 25 soal + Tryout Paket 10",
    // Minggu 4: Simulasi HOTS 2026 & Finising
    "Hari 22: Tryout Paket 15 (Mode CAT BKN Asli) + bedah semua soal salah",
    "Hari 23: Fokus ulang 2 subbab terlemah di Peta Kelemahan Progres Saya",
    "Hari 24: Tryout Paket 18 + kuras tuntas Buku Salah (target 0 tertunggak)",
    "Hari 25: Tryout Paket 19 (HOTS 2026) + evaluasi manajemen waktu per subtes",
    "Hari 26: Tryout Paket 20 + cetak Cheat-Sheet A4 TWK, TIU, TKP",
    "Hari 27: Tryout Paket 21 (Level Lanjut) + review jebakan TWK & Figural",
    "Hari 28: Tryout Paket 22 (Terbaru) + cek konsistensi lulus Passing Grade",
    "Hari 29: Baca ulang Cheat-Sheet 1 Halaman & drill ringan Skor 4 vs 5 TKP",
    "Hari 30: Istirahat cukup, doa belajar, dan review ringan tanpa begadang"
  ];

  function getRmState() {
    try { return JSON.parse(lsGet(RM_KEY, "{}") || "{}") || {}; } catch (e) { return {}; }
  }
  function saveRmState(st) {
    try { localStorage.setItem(RM_KEY, JSON.stringify(st)); } catch (e) {}
    try { window.dispatchEvent(new Event("skd-pd-change")); } catch (e) {}
  }

  var activeWeek = 1;
  function mountProgresExclusives() {
    var host = document.getElementById("skdPgPlus");
    var isPro = isProgresAktif();

    // #17: Teaser perks sudah terintegrasi langsung di #bpPanel .pg-lock agar tidak duplikat
    var oldTeaser = document.getElementById("skdProPerksTeaser");
    if (oldTeaser) oldTeaser.remove();

    if (!host) return;

    // 1. Mount #42 Cheat-Sheet A4 Card (tab: target)
    if (!document.getElementById("skdCheatCard")) {
      var cCard = document.createElement("div");
      cCard.id = "skdCheatCard";
      cCard.className = "pgx-card";
      if (isPro) {
        cCard.innerHTML =
          '<h3><span>Cheat-Sheet 1 Halaman Siap Cetak A4 <span class="skd-pro-tag">Progres Saya</span></span></h3>' +
          '<p style="font-size:13px;opacity:.82;margin:0">Ringkasan padat khusus print A4 buat baca cepat H-7 sebelum ujian SKD.</p>' +
          '<div class="skd-cs-grid">' +
            '<button type="button" class="skd-cs-btn" data-cs="twk"><b>Cetak Cheat-Sheet TWK</b><small>Pasal UUD, 4 Pilar &amp; EYD V</small></button>' +
            '<button type="button" class="skd-cs-btn" data-cs="tiu"><b>Cetak Cheat-Sheet TIU</b><small>Pecahan, Rumus &amp; Silogisme</small></button>' +
            '<button type="button" class="skd-cs-btn" data-cs="tkp"><b>Cetak Cheat-Sheet TKP</b><small>Kompas Skor 5 &amp; Jebakan 4</small></button>' +
          '</div>';
        cCard.querySelectorAll("[data-cs]").forEach(function (b) {
          b.onclick = function () { printCheatSheet(b.dataset.cs); };
        });
      } else {
        cCard.innerHTML =
          '<h3><span>Cheat-Sheet 1 Halaman Siap Cetak A4 <span class="skd-pro-tag">Khusus Progres Rp10.000</span></span></h3>' +
          '<div class="skd-pro-lockbox">Aktifkan Progres Saya (Rp10.000) untuk membuka &amp; mencetak Cheat-Sheet 1 Halaman A4 (TWK, TIU, TKP) sekaligus simpan progres ke cloud.<br>' +
          '<button type="button" id="skdUnlockCs">Aktifkan Progres Saya</button></div>';
        cCard.querySelector("#skdUnlockCs").onclick = function () {
          var b = document.querySelector("#pdBtn, .pd-btn, [data-pd-open]");
          if (b) b.click();
        };
      }
      host.appendChild(cCard);
    }

    // 2. Mount #50 Peta Jalan 30 Hari Card (tab: rencana)
    if (!document.getElementById("skdRoadmapCard")) {
      var rCard = document.createElement("div");
      rCard.id = "skdRoadmapCard";
      rCard.className = "pgx-card pgx-wide";
      function drawRm() {
        if (!isProgresAktif()) {
          rCard.innerHTML =
            '<h3><span>Peta Jalan Belajar 30 Hari <span class="skd-pro-tag">Khusus Progres Rp10.000</span></span></h3>' +
            '<div class="skd-pro-lockbox">Panduan terurut Hari 1 sampai Hari 30 (dari nol sampai siap ujian SKD) dengan checklist otomatis yang ikut tersimpan di cloud Progres Saya.<br>' +
            '<button type="button" id="skdUnlockRm">Aktifkan Progres Saya</button></div>';
          rCard.querySelector("#skdUnlockRm").onclick = function () {
            var b = document.querySelector("#pdBtn, .pd-btn, [data-pd-open]");
            if (b) b.click();
          };
          return;
        }
        var st = getRmState();
        var doneCount = ROADMAP_30.filter(function (_, i) { return !!st["d" + (i + 1)]; }).length;
        var pct = Math.round((doneCount / 30) * 100);
        var startIdx = (activeWeek - 1) * 7;
        var endIdx = activeWeek === 4 ? 30 : startIdx + 7;

        rCard.innerHTML =
          '<h3><span>Peta Jalan Belajar 30 Hari <span class="skd-pro-tag">Progres Saya</span></span><small style="opacity:.75">' + doneCount + '/30 hari (' + pct + '%)</small></h3>' +
          '<div class="skd-rm-bar"><i style="width:' + pct + '%"></i></div>' +
          '<div class="skd-rm-weeks">' +
            [1, 2, 3, 4].map(function (w) {
              var lbl = w === 1 ? "Minggu 1 (TWK)" : w === 2 ? "Minggu 2 (TIU)" : w === 3 ? "Minggu 3 (TKP)" : "Minggu 4 (Tryout)";
              return '<button type="button" class="skd-rm-wbtn' + (w === activeWeek ? ' is-on' : '') + '" data-rmw="' + w + '">' + lbl + '</button>';
            }).join("") +
          '</div>' +
          '<div class="skd-rm-list">' +
            ROADMAP_30.slice(startIdx, endIdx).map(function (txt, off) {
              var dNum = startIdx + off + 1;
              var ck = !!st["d" + dNum];
              var parts = txt.split(": ");
              return '<label class="skd-rm-item' + (ck ? ' is-done' : '') + '">' +
                '<input type="checkbox" data-rmd="' + dNum + '"' + (ck ? ' checked' : '') + '>' +
                '<span class="skd-rm-day">' + escHtml(parts[0]) + '</span>' +
                '<span>' + escHtml(parts.slice(1).join(": ")) + '</span>' +
              '</label>';
            }).join("") +
          '</div>';

        rCard.querySelectorAll("[data-rmw]").forEach(function (wb) {
          wb.onclick = function () { activeWeek = parseInt(wb.dataset.rmw, 10) || 1; drawRm(); };
        });
        rCard.querySelectorAll("[data-rmd]").forEach(function (cb) {
          cb.onchange = function () {
            var cur = getRmState();
            if (cb.checked) cur["d" + cb.dataset.rmd] = 1;
            else delete cur["d" + cb.dataset.rmd];
            saveRmState(cur);
            drawRm();
          };
        });
      }
      drawRm();
      host.appendChild(rCard);
    }
  }

  /* ========================================================================
     #49: AUTO-CLEAN CACHE & SMOOTH SW UPDATE TOAST
     ======================================================================== */
  function initSmoothSwUpdate() {
    if (!("serviceWorker" in navigator)) return;
    function showUpdateToast(sw) {
      if (document.getElementById("skdSwUpd")) return;
      var bar = document.createElement("div");
      bar.id = "skdSwUpd";
      bar.setAttribute("role", "status");
      bar.style.cssText = "position:fixed;top:10px;bottom:auto;left:50%;transform:translateX(-50%);z-index:920;display:inline-flex;align-items:center;gap:8px;max-width:calc(100vw - 24px);padding:8px 10px 8px 14px;border-radius:999px;white-space:nowrap;font-size:12.5px;";
      bar.innerHTML = '<span style="overflow:hidden;text-overflow:ellipsis">Update baru siap</span><button type="button" id="skdSwGo" style="flex:none;padding:4px 10px;border-radius:999px">Muat ulang</button><button type="button" id="skdSwX" aria-label="Tutup" style="flex:none;width:24px;height:24px;border-radius:50%;background:rgba(255,255,255,.16);color:inherit;border:0;font-size:15px;line-height:1;cursor:pointer">&times;</button>';
      bar.querySelector("#skdSwGo").onclick = function () {
        if (sw && sw.postMessage) { try { sw.postMessage({ type: "SKIP_WAITING" }); } catch (e) {} }
        location.reload();
      };
      bar.querySelector("#skdSwX").onclick = function () { try { bar.remove(); } catch (e) {} };
      document.body.appendChild(bar);
      setTimeout(function () { try { if (bar.parentNode) bar.remove(); } catch (e) {} }, 10000);
    }
    navigator.serviceWorker.getRegistration().then(function (reg) {
      if (!reg) return;
      if (reg.waiting && navigator.serviceWorker.controller) {
        showUpdateToast(reg.waiting);
      }
      reg.addEventListener("updatefound", function () {
        var nw = reg.installing;
        if (!nw) return;
        nw.addEventListener("statechange", function () {
          if (nw.state === "installed" && navigator.serviceWorker.controller) {
            showUpdateToast(nw);
          }
        });
      });
    }).catch(function () {});
  }

  /* ========================================================================
     INIT (Scoped observers only — zero document.body MutationObserver!)
     ======================================================================== */
  function init() {
    if (lsGet(CAT_KEY, "0") === "1") document.documentElement.classList.add("skd-cat-strict");
    initSmoothSwUpdate();
    mountCatToggle();
    mountTkp45Button();
    mountProgresExclusives();

    window.addEventListener("skd-pgplus-ready", function () { setTimeout(mountProgresExclusives, 60); });
    window.addEventListener("skd-lesson-change", function () { setTimeout(mountTkp45Button, 120); });
    window.addEventListener("skd-artools-ready", function () { setTimeout(mountCatToggle, 80); });

    var _ft1 = 0, _ft2 = 0, _ft3 = 0;
    var vt = document.querySelector("#view-tryout .view-inner") || document.getElementById("view-tryout");
    if (vt) new MutationObserver(function () { clearTimeout(_ft1); _ft1 = setTimeout(mountCatToggle, 140); }).observe(vt, { childList: true });
    var les = document.getElementById("lesson");
    if (les) new MutationObserver(function () { clearTimeout(_ft2); _ft2 = setTimeout(mountTkp45Button, 160); }).observe(les, { childList: true, attributes: true, attributeFilter: ["hidden"] });
    var vp = document.getElementById("view-progres");
    if (vp) new MutationObserver(function () { clearTimeout(_ft3); _ft3 = setTimeout(mountProgresExclusives, 160); }).observe(vp, { childList: true, attributes: true, attributeFilter: ["class"] });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
