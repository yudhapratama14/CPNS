/* ==========================================================================
   Saku CPNS — 6 Model Baru TIU HOTS SKD 2026/2027 (v208 · Materi + 18 Soal)
   1. Berhitung: Pasangan Pembagian & Perkalian Sama (Trik Satuan + Faktorisasi)
   2. Deret Tabel: Urutan ke-n -> Nilai (cari urutan n pola turun & naik)
   3. Perbandingan Kuantitatif: Tabel 3 Variabel P, Q, R + Persamaan Aljabar
   4. Soal Cerita: Distribusi Merata Bersisa ("selisih maks 1" + Kapasitas)
   5. Soal Cerita Tabel: Evaluasi Strategi Multi-Syarat (Deadline + Biaya)
   Terhubung otomatis ke MATERI, QZ (hitung, deret, banding, cerita, ctabel),
   Progres Saya (AX/AXG & Radar), Buku Salah, dan Arena Tryout (__ARENA_NEW.tiu).
   ========================================================================== */
(function () {
  "use strict";
  try {
    var box = function (cap, svg) {
      return '<figure class="coret"><div class="coret-h">' + svg + '</div><figcaption>' + cap + '</figcaption></figure>';
    };
    var tbl = function (head, rows) {
      var th = head.map(function (h) {
        return '<th style="border:1px solid #cbd5e1;padding:6px 8px;background:#fce7e7;color:#0f172a;text-align:center;font-weight:700">' + h + '</th>';
      }).join("");
      var tr = rows.map(function (r) {
        return '<tr>' + r.map(function (c, i) {
          return '<td style="border:1px solid #cbd5e1;padding:6px 8px;vertical-align:top;' + (i === 0 && r.length <= 3 ? 'text-align:center;font-weight:600' : '') + '">' + c + '</td>';
        }).join("") + '</tr>';
      }).join("");
      return '<div style="overflow-x:auto;margin:8px 0"><table style="width:100%;border-collapse:collapse;font-size:.92em;background:#fff;color:#0f172a"><thead><tr>' + th + '</tr></thead><tbody>' + tr + '</tbody></table></div>';
    };

    /* ==================== 1. MATERI + CORET-CORETAN SVG ==================== */
    if (typeof MATERI !== "undefined") {
      /* A. HITUNG: Trik Pasangan Pembagian & Perkalian Sama */
      if (typeof MATERI.hitung === "string" && MATERI.hitung.indexOf("Pasangan Pembagian & Perkalian Sama") === -1) {
        var svgHitung =
          '<svg viewBox="0 0 640 210" width="100%" role="img" aria-label="Trik cepat pasangan pembagian dan perkalian sama">' +
          '<rect width="640" height="210" rx="14" fill="#fffdf8" stroke="#e2d9c8" stroke-width="2"/>' +
          '<text x="24" y="34" font-size="16" font-weight="800" fill="#102c52">TRIK 5 DETIK: PASANGAN PEMBAGIAN &amp; PERKALIAN SAMA</text>' +
          '<rect x="20" y="48" width="290" height="144" rx="10" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.6"/>' +
          '<text x="34" y="72" font-size="13.5" font-weight="800" fill="#b91c1c">1. CEK ANGKA SATUAN DULU!</text>' +
          '<text x="34" y="96" font-size="12.5" fill="#1e293b">• Perkalian: 15<tspan font-weight="800" fill="#dc2626">6</tspan> × 4<tspan font-weight="800" fill="#dc2626">2</tspan> → 6×2 = ..<tspan font-weight="800" fill="#15803d">2</tspan></text>' +
          '<text x="34" y="116" font-size="12.5" fill="#1e293b">  vs 18<tspan font-weight="800" fill="#dc2626">2</tspan> × 3<tspan font-weight="800" fill="#dc2626">6</tspan> → 2×6 = ..<tspan font-weight="800" fill="#15803d">2</tspan> (COCOK!)</text>' +
          '<text x="34" y="142" font-size="12.5" fill="#1e293b">• Pembagian: 1.31<tspan font-weight="800" fill="#dc2626">6</tspan> ÷ 2<tspan font-weight="800" fill="#dc2626">8</tspan> → 8×? = ..6</text>' +
          '<text x="34" y="162" font-size="12.5" fill="#1e293b">  satuan bisa <tspan font-weight="800" fill="#15803d">2 / 7</tspan>; 1.92<tspan font-weight="800" fill="#dc2626">7</tspan> ÷ 4<tspan font-weight="800" fill="#dc2626">1</tspan> → <tspan font-weight="800" fill="#15803d">7</tspan> ✓</text>' +
          '<text x="34" y="182" font-size="11.5" font-weight="700" fill="#b91c1c">Satuan beda = LANGSUNG CORET!</text>' +
          '<rect x="330" y="48" width="290" height="144" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.6"/>' +
          '<text x="344" y="72" font-size="13.5" font-weight="800" fill="#1d4ed8">2. JIKA SATUAN SAMA → FAKTORISASI</text>' +
          '<text x="344" y="96" font-size="12.5" fill="#1e293b">Pecah ke faktor sederhana tanpa kali full:</text>' +
          '<text x="344" y="120" font-size="12.5" fill="#1e293b">156 × 42 = (13 × <tspan font-weight="800" fill="#1d4ed8">12</tspan>) × 42 = 13 × <tspan font-weight="800" fill="#15803d">504</tspan></text>' +
          '<text x="344" y="142" font-size="12.5" fill="#1e293b">182 × 36 = (13 × <tspan font-weight="800" fill="#1d4ed8">14</tspan>) × 36 = 13 × <tspan font-weight="800" fill="#15803d">504</tspan></text>' +
          '<text x="344" y="168" font-size="12.5" font-weight="800" fill="#15803d">Faktor identik → 100% PASTI SAMA!</text>' +
          '<text x="344" y="184" font-size="11.5" fill="#475569">Hemat 40 detik dibanding hitung susun!</text>' +
          '</svg>';
        MATERI.hitung +=
          '<h4>Model Baru SKD 2026: Pasangan Pembagian &amp; Perkalian Sama</h4>' +
          '<p>Di soal berhitung cepat 2026, sering muncul 5 pasang operasi besar (mis. <i>"Pasangan pembagian/perkalian yang menghasilkan jumlah sama adalah..."</i>). <b>Jangan pernah dihitung susun semua!</b></p>' +
          '<ul>' +
          '<li><b>Langkah 1 — Lihat Angka Satuan:</b> Pada perkalian, cukup kalikan digit terakhir. Pada pembagian bulat <code>A ÷ B = C</code>, cari digit terakhir <code>C</code> agar <code>(satuan B) × (satuan C)</code> berakhiran <code>satuan A</code>. Opsi dengan satuan berbeda langsung gugur!</li>' +
          '<li><b>Langkah 2 — Faktorisasi Cepat:</b> Jika ada 2 opsi yang satuannya sama-sama cocok, pecah angka besar ke faktor persekutuan (mis. 156 = 13×12 dan 182 = 13×14) lalu bandingkan sisa perkaliannya.</li>' +
          '</ul>' +
          box("Coret-coretan 5 detik: cek satuan dulu, lalu faktorisasi", svgHitung);
      }

      /* B. BANDING: Tabel 3 Variabel P, Q, R Cerita Mini + Persamaan Linear */
      if (typeof MATERI.banding === "string" && MATERI.banding.indexOf("Tabel 3 Variabel P, Q, R") === -1) {
        var svgBanding =
          '<svg viewBox="0 0 640 190" width="100%" role="img" aria-label="Trik cepat tabel P Q R cerita mini">' +
          '<rect width="640" height="190" rx="14" fill="#fffdf8" stroke="#e2d9c8" stroke-width="2"/>' +
          '<text x="24" y="32" font-size="15.5" font-weight="800" fill="#102c52">TRIK TABEL 3 VARIABEL P, Q, R (CERITA MINI + ALJABAR)</text>' +
          '<rect x="20" y="46" width="190" height="126" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/>' +
          '<text x="32" y="68" font-size="13" font-weight="800" fill="#92400e">1. SAMAKAN SATUAN</text>' +
          '<text x="32" y="92" font-size="12" fill="#1e293b">• 750 g = 3/4 kg</text>' +
          '<text x="32" y="112" font-size="12" fill="#1e293b">• 500 g = 1/2 kg</text>' +
          '<text x="32" y="132" font-size="12" fill="#1e293b">• 600 ml = 3/5 liter</text>' +
          '<text x="32" y="154" font-size="11.5" font-weight="700" fill="#b45309">Ubah ke pecahan biar coret!</text>' +
          '<rect x="225" y="46" width="190" height="126" rx="10" fill="#ecfdf5" stroke="#34d399" stroke-width="1.5"/>' +
          '<text x="237" y="68" font-size="13" font-weight="800" fill="#065f46">2. HITUNG SISA LANGSUNG</text>' +
          '<text x="237" y="92" font-size="12" fill="#1e293b">• Dibagi 40% → sisa <tspan font-weight="800" fill="#047857">60%</tspan></text>' +
          '<text x="237" y="112" font-size="12" fill="#1e293b">• Dibagi 2/5 → sisa <tspan font-weight="800" fill="#047857">3/5</tspan></text>' +
          '<text x="237" y="132" font-size="12" fill="#1e293b">• Total dulu, baru kali sisa</text>' +
          '<text x="237" y="154" font-size="11.5" font-weight="700" fill="#047857">Jangan kurangi sebelum kali!</text>' +
          '<rect x="430" y="46" width="190" height="126" rx="10" fill="#eff6ff" stroke="#60a5fa" stroke-width="1.5"/>' +
          '<text x="442" y="68" font-size="13" font-weight="800" fill="#1e40af">3. CEK OPSI ALJABAR</text>' +
          '<text x="442" y="92" font-size="12" fill="#1e293b">Mis. P=90, Q=84, R=81</text>' +
          '<text x="442" y="114" font-size="12" fill="#1e293b">P+2R = 90+162 = <tspan font-weight="800" fill="#15803d">252</tspan></text>' +
          '<text x="442" y="134" font-size="12" fill="#1e293b">3Q = 3×84 = <tspan font-weight="800" fill="#15803d">252 ✓</tspan></text>' +
          '<text x="442" y="154" font-size="11.5" font-weight="700" fill="#1d4ed8">Substitusi angka jadi cepat!</text>' +
          '</svg>';
        MATERI.banding +=
          '<h4>Model Baru SKD 2026: Tabel 3 Variabel P, Q, R (Cerita Mini + Aljabar)</h4>' +
          '<p>Alih-alih hanya membandingkan 2 kolom P dan Q, soal 2026 menyajikan <b>tabel 3 kolom (P, Q, R)</b> berisi soal cerita mini (karung, persen, gram↔kg, pecahan) lalu menanyakan persamaan linear seperti <code>P + 2R = 3Q</code> atau <code>2Q − R &gt; P</code>.</p>' +
          '<ul>' +
          '<li><b>Konversi Satuan ke Pecahan:</b> <code>750 g = 3/4 kg</code>, <code>500 g = 1/2 kg</code>, <code>600 ml = 3/5 L</code> → langsung dicoret dengan jumlah kantong/botol!</li>' +
          '<li><b>Hitung Sisa 1 Langkah:</b> Jika 40% dibagikan → langsung kalikan <code>60%</code> (3/5); jika 2/5 dibagikan → langsung kalikan <code>3/5</code>.</li>' +
          '</ul>' +
          box("Alur 3 langkah cepat menyelesaikan tabel P, Q, R", svgBanding);
      }

      /* C. CERITA: Distribusi Merata Bersisa ("Selisih Maks 1" + Batas Kapasitas) */
      if (typeof MATERI.cerita === "string" && MATERI.cerita.indexOf("Distribusi Merata Bersisa") === -1) {
        var svgCerita =
          '<svg viewBox="0 0 640 185" width="100%" role="img" aria-label="Rumus distribusi merata bersisa selisih 1">' +
          '<rect width="640" height="185" rx="14" fill="#fffdf8" stroke="#e2d9c8" stroke-width="2"/>' +
          '<text x="24" y="32" font-size="15.5" font-weight="800" fill="#102c52">RUMUS DISTRIBUSI MERATA BERSISA ("SELISIH MAKS 1")</text>' +
          '<rect x="20" y="46" width="295" height="122" rx="10" fill="#f0fdf4" stroke="#4ade80" stroke-width="1.6"/>' +
          '<text x="34" y="70" font-size="13.5" font-weight="800" fill="#166534">POLA: Total ÷ Pos = q sisa r</text>' +
          '<text x="34" y="96" font-size="12.5" fill="#1e293b">• Sebanyak <tspan font-weight="800" fill="#dc2626">r pos</tspan> mendapat <tspan font-weight="800" fill="#15803d">(q + 1)</tspan></text>' +
          '<text x="34" y="118" font-size="12.5" fill="#1e293b">• Sisanya <tspan font-weight="800" fill="#1d4ed8">(Pos − r)</tspan> mendapat <tspan font-weight="800" fill="#1d4ed8">q</tspan></text>' +
          '<text x="34" y="146" font-size="12" font-weight="700" fill="#166534">Cek Kapasitas: jika (q + 1) ≤ Maks → BISA ✓</text>' +
          '<text x="34" y="162" font-size="11.5" fill="#b91c1c">Jika (q + 1) &gt; Maks → TIDAK BISA ✕</text>' +
          '<rect x="330" y="46" width="290" height="122" rx="10" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.6"/>' +
          '<text x="344" y="70" font-size="13.5" font-weight="800" fill="#991b1b">CONTOH: 1.000 peserta, 25−1 = 24 pos</text>' +
          '<text x="344" y="96" font-size="12.5" fill="#1e293b">1.000 ÷ 24 = <tspan font-weight="800" fill="#1d4ed8">41</tspan> sisa <tspan font-weight="800" fill="#dc2626">16</tspan> (24×41 = 984)</text>' +
          '<text x="344" y="118" font-size="12.5" fill="#1e293b">→ <tspan font-weight="800" fill="#dc2626">16 pos</tspan> isi <tspan font-weight="800" fill="#15803d">42</tspan> orang</text>' +
          '<text x="344" y="138" font-size="12.5" fill="#1e293b">→ <tspan font-weight="800" fill="#1d4ed8">8 pos</tspan> (24−16) isi <tspan font-weight="800" fill="#1d4ed8">41</tspan> orang</text>' +
          '<text x="344" y="160" font-size="12" font-weight="800" fill="#15803d">Maks 42 → 42 ≤ 42 → DAPAT DILAKSANAKAN ✓</text>' +
          '</svg>';
        MATERI.cerita +=
          '<h4>Model Baru SKD 2026: Distribusi Merata Bersisa ("Selisih Maks 1")</h4>' +
          '<p>Soal cerita pengurangan pos/tim/kendaraan dengan syarat <i>"dibagi serata mungkin (selisih paling banyak 1)"</i> sangat cepat diselesaikan pakai pembagian bersisa:</p>' +
          '<ul>' +
          '<li>Hitung <code>Total ÷ Pos Aktif = q sisa r</code>.</li>' +
          '<li>Sisa <code>r</code> dibagikan +1 ke <code>r</code> pos pertama → <b><code>r</code> pos mendapat <code>(q+1)</code></b>, sedangkan <b><code>(Pos − r)</code> pos mendapat <code>q</code></b>.</li>' +
          '<li>Bandingkan <code>(q+1)</code> dengan batas kapasitas maksimal! Waspadai opsi jebakan yang membalik jumlah pos <code>r</code> dan <code>(Pos − r)</code>.</li>' +
          '</ul>' +
          box("Rumus instan pembagian bersisa & cek batas kapasitas", svgCerita);
      }

      /* D. CTABEL: Evaluasi Strategi Multi-Syarat (Deadline + Anggaran) */
      if (typeof MATERI.ctabel === "string" && MATERI.ctabel.indexOf("Evaluasi Strategi Multi-Syarat") === -1) {
        var svgStrat =
          '<svg viewBox="0 0 640 185" width="100%" role="img" aria-label="Trik evaluasi strategi multi syarat">' +
          '<rect width="640" height="185" rx="14" fill="#fffdf8" stroke="#e2d9c8" stroke-width="2"/>' +
          '<text x="24" y="32" font-size="15.5" font-weight="800" fill="#102c52">TRIK EVALUASI STRATEGI MULTI-SYARAT (DEADLINE + BIAYA)</text>' +
          '<rect x="20" y="46" width="190" height="122" rx="10" fill="#eff6ff" stroke="#60a5fa" stroke-width="1.5"/>' +
          '<text x="32" y="68" font-size="13" font-weight="800" fill="#1e40af">1. TARGET MINIMAL</text>' +
          '<text x="32" y="92" font-size="12" fill="#1e293b">Target = Total ÷ Hari</text>' +
          '<text x="32" y="114" font-size="12" fill="#1e293b">1.200 ÷ 20 = <tspan font-weight="800" fill="#15803d">60 m/hari</tspan></text>' +
          '<text x="32" y="136" font-size="12" fill="#1e293b">Awal: 2×25 = 50 m/hari</text>' +
          '<text x="32" y="156" font-size="11.5" font-weight="700" fill="#1d4ed8">Wajib ≥ 60 m/hari!</text>' +
          '<rect x="225" y="46" width="190" height="122" rx="10" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.5"/>' +
          '<text x="237" y="68" font-size="13" font-weight="800" fill="#b91c1c">2. CORET LEWAT BIAYA</text>' +
          '<text x="237" y="92" font-size="12" fill="#1e293b">Batas = Rp10 juta</text>' +
          '<text x="237" y="114" font-size="12" fill="#b91c1c">Strat 1: Rp12 jt ✕ GUGUR</text>' +
          '<text x="237" y="136" font-size="12" fill="#15803d">Strat 2: Rp8 jt ✓ lolos</text>' +
          '<text x="237" y="156" font-size="12" fill="#15803d">Strat 3: Rp5 jt ✓ lolos</text>' +
          '<rect x="430" y="46" width="190" height="122" rx="10" fill="#ecfdf5" stroke="#34d399" stroke-width="1.5"/>' +
          '<text x="442" y="68" font-size="13" font-weight="800" fill="#065f46">3. CEK TEMBUS TARGET</text>' +
          '<text x="442" y="92" font-size="12" fill="#15803d">Strat 2 (+20%): 50×1,2 = 60 ✓</text>' +
          '<text x="442" y="114" font-size="12" fill="#b91c1c">Strat 3 (+10%): 50×1,1 = 55 ✕</text>' +
          '<text x="442" y="138" font-size="12" font-weight="800" fill="#065f46">Lolos &gt;1? Pilih termurah!</text>' +
          '<text x="442" y="158" font-size="11.5" font-weight="700" fill="#047857">Lolos 0? Pilih "Tidak ada"!</text>' +
          '</svg>';
        MATERI.ctabel +=
          '<h4>Model Baru SKD 2026: Evaluasi Strategi Multi-Syarat (Deadline + Biaya)</h4>' +
          '<p>Soal tabel strategi selalu menguji 3 saringan berurutan: <b>(1) Kecepatan minimal</b> = <code>Total Pekerjaan ÷ Batas Hari</code>, <b>(2) Batas Anggaran</b> (langsung coret strategi yang biayanya melebihi pagu tanpa perlu menghitung hari!), dan <b>(3) Biaya Terendah</b> jika lebih dari satu strategi lolos.</p>' +
          box("3 saringan cepat anti-jebakan soal tabel strategi", svgStrat);
      }
    }

    /* ==================== 2. 18 SOAL HOTS (6 MODEL x 3 SOAL) ==================== */
    var ITEMS = [
      /* ---- MODEL 1: PASANGAN PEMBAGIAN SAMA (hitung · 3 soal) ---- */
      {
        id: "hitung",
        q: "Sebuah perpustakaan daerah membagi sejumlah buku ke beberapa rak yang sama banyak isinya. Pasangan pembagian yang menghasilkan jumlah buku per rak yang sama adalah...",
        o: [
          "1.512 ÷ 36 dan 1.763 ÷ 41",
          "1.316 ÷ 28 dan 1.927 ÷ 41",
          "2.016 ÷ 42 dan 1.274 ÷ 26",
          "1.692 ÷ 36 dan 1.104 ÷ 24",
          "1.161 ÷ 27 dan 1.892 ÷ 43"
        ],
        a: 1,
        e: "Kunci B. Trik Lihat Satuan: pada B, 1.316 ÷ 28 → 8×? berakhiran 6 (satuan 2 atau 7) dan 1.927 ÷ 41 → 1×? berakhiran 7 (satuan 7). Cek hasil: 1.316 ÷ 28 = 47 dan 1.927 ÷ 41 = 47 (SAMA!). Opsi lain beda satuan/hasil: A (42 vs 43), C (48 vs 49), D (47 vs 46), E (43 vs 44)."
      },
      {
        id: "hitung",
        q: "Panitia bakti sosial membagi paket sembako ke beberapa dusun dengan jumlah paket per dusun sama rata. Pasangan pembagian yang menghasilkan jumlah paket per dusun yang sama adalah...",
        o: [
          "1.368 ÷ 36 dan 1.170 ÷ 30",
          "1.440 ÷ 45 dan 1.224 ÷ 36",
          "1.216 ÷ 32 dan 1.634 ÷ 43",
          "1.596 ÷ 42 dan 1.073 ÷ 29",
          "1.134 ÷ 27 dan 1.435 ÷ 35"
        ],
        a: 2,
        e: "Kunci C. Trik Lihat Satuan: 1.216 ÷ 32 → 2×? berakhiran 6 (satuan 3 atau 8), 1.634 ÷ 43 → 3×? berakhiran 4 (satuan 8). Hasil: 1.216 ÷ 32 = 38 dan 1.634 ÷ 43 = 38 (SAMA!). Opsi lain: A (38 vs 39), B (32 vs 34), D (38 vs 37), E (42 vs 41)."
      },
      {
        id: "hitung",
        q: "Sebuah dinas pendidikan mendistribusikan modul pelatihan ke beberapa sekolah secara merata. Pasangan pembagian yang menghasilkan jumlah modul per sekolah yang sama adalah...",
        o: [
          "1.728 ÷ 32 dan 1.961 ÷ 37",
          "1.404 ÷ 26 dan 1.820 ÷ 35",
          "2.052 ÷ 38 dan 1.680 ÷ 30",
          "1.836 ÷ 34 dan 1.595 ÷ 29",
          "1.566 ÷ 29 dan 2.322 ÷ 43"
        ],
        a: 4,
        e: "Kunci E. Trik Lihat Satuan: 1.566 ÷ 29 → 9×? berakhiran 6 (satuan 4) dan 2.322 ÷ 43 → 3×? berakhiran 2 (satuan 4). Hasil: 1.566 ÷ 29 = 54 dan 2.322 ÷ 43 = 54 (SAMA!). Opsi lain langsung gugur dari satuan: A (4 vs 3), B (4 vs 2), C (4 vs 6), D (4 vs 5)."
      },

      /* ---- MODEL 2: PASANGAN PERKALIAN SAMA (hitung · 3 soal) ---- */
      {
        id: "hitung",
        q: "Sebuah pabrik mengemas sejumlah botol ke dalam beberapa kardus yang isinya sama. Pasangan perkalian yang menghasilkan jumlah botol yang sama adalah...",
        o: [
          "124 × 45 dan 186 × 31",
          "135 × 44 dan 162 × 37",
          "144 × 35 dan 168 × 31",
          "156 × 42 dan 182 × 36",
          "128 × 45 dan 192 × 31"
        ],
        a: 3,
        e: "Kunci D. Trik 1 (Lihat Satuan): A (4×5=0 vs 6×1=6 ✕), B (5×4=0 vs 2×7=4 ✕), C (4×5=0 vs 8×1=8 ✕), E (8×5=0 vs 2×1=2 ✕). Hanya D yang satuannya sama (6×2=2 dan 2×6=2). Trik 2 (Faktorisasi): 156×42 = (13×12)×42 = 13×504 dan 182×36 = (13×14)×36 = 13×504 = 6.552 ✓."
      },
      {
        id: "hitung",
        q: "Sebuah percetakan menumpuk bundel brosur ke dalam kotak dengan isi seragam. Pasangan perkalian yang menghasilkan total brosur yang sama adalah...",
        o: [
          "112 × 39 dan 156 × 28",
          "114 × 38 dan 148 × 29",
          "126 × 34 dan 152 × 28",
          "132 × 33 dan 164 × 27",
          "118 × 37 dan 154 × 28"
        ],
        a: 0,
        e: "Kunci A. C/D/E langsung gugur dari satuan (4 vs 6; 6 vs 8; 6 vs 2). A & B sama-sama punya satuan cocok (A: 8 & 8; B: 2 & 2), jadi pakai Faktorisasi: pada A, 112×39 = (28×4)×39 = 28×156 = 4.368 (IDENTIK!). Pada B: 114×38 = 4.332 ≠ 148×29 = 4.292."
      },
      {
        id: "hitung",
        q: "Sebuah gudang logistik menyusun kemasan air mineral dalam beberapa palet yang isinya sama. Pasangan perkalian yang menghasilkan jumlah kemasan yang sama adalah...",
        o: [
          "128 × 47 dan 164 × 37",
          "136 × 45 dan 172 × 36",
          "132 × 48 dan 176 × 36",
          "142 × 44 dan 184 × 34",
          "124 × 51 dan 166 × 38"
        ],
        a: 2,
        e: "Kunci C. Lihat satuan: A (6 vs 8 ✕), B (0 vs 2 ✕), D (8 vs 6 ✕), E (4 vs 8 ✕). Hanya C cocok (2×8→6 dan 6×6→6). Cek faktorisasi: 132×48 = (3×44)×(4×12) = (4×44)×(3×12) = 176×36 = 6.336 ✓."
      },

      /* ---- MODEL 3: DERET BENTUK TABEL URUTAN KE-n -> NILAI (deret · 3 soal) ---- */
      {
        id: "deret",
        q: "Perhatikan tabel berikut." + tbl(["Urutan ke-", "Nilai"], [["22", "214"], ["23", "205"], ["24", "196"]]) + "Nilai 106 terletak pada urutan ke-...",
        o: ["34", "33", "32", "14", "10"],
        a: 0,
        e: "Kunci A. Beda tiap naik 1 urutan adalah −9 (205 − 214 = −9). Selisih dari 214 ke 106 adalah 214 − 106 = 108. Banyak langkah = 108 ÷ 9 = 12 langkah setelah urutan ke-22 → 22 + 12 = 34."
      },
      {
        id: "deret",
        q: "Perhatikan tabel barisan bilangan berpola tetap berikut." + tbl(["Urutan ke-", "Nilai"], [["15", "310"], ["16", "298"], ["17", "286"]]) + "Nilai 142 terletak pada urutan ke-...",
        o: ["27", "28", "29", "30", "31"],
        a: 2,
        e: "Kunci C. Pola turun tetap b = −12 (298 − 310 = −12). Jarak dari 310 ke 142 = 310 − 142 = 168. Banyak langkah = 168 ÷ 12 = 14 langkah sesudah urutan ke-15 → 15 + 14 = 29."
      },
      {
        id: "deret",
        q: "Perhatikan tabel urutan bilangan berikut." + tbl(["Urutan ke-", "Nilai"], [["18", "127"], ["19", "134"], ["20", "141"]]) + "Nilai 218 terletak pada urutan ke-...",
        o: ["29", "30", "31", "32", "33"],
        a: 2,
        e: "Kunci C. Pola naik tetap b = +7 (134 − 127 = +7). Selisih dari 127 ke 218 = 218 − 127 = 91. Banyak langkah = 91 ÷ 7 = 13 langkah sesudah urutan ke-18 → 18 + 13 = 31."
      },

      /* ---- MODEL 4: TABEL PERBANDINGAN KUANTITATIF P, Q, R + ALJABAR (banding · 3 soal) ---- */
      {
        id: "banding",
        q: "P, Q, dan R menyatakan berat beras dalam kilogram (1 kg = 1.000 gram)." +
          tbl(["P", "Q", "R"], [[
            "Berat beras yang tersisa dari 6 karung yang masing-masing berisi 25 kg, setelah 40% dari seluruh beras tersebut dibagikan.",
            "Berat seluruh beras dalam 112 kantong yang masing-masing berisi 750 gram.",
            "Berat beras yang tersisa di sebuah gudang yang semula berisi 75 kg beras, kemudian mendapat tambahan 3 karung yang masing-masing berisi 20 kg, lalu 2/5 dari seluruh beras di gudang tersebut dibagikan."
          ]]) +
          "Pernyataan di bawah ini yang benar adalah...",
        o: ["Q > P > R", "P + R = 2Q", "P + 2R = 3Q", "2Q − R > P", "P + Q < 2R"],
        a: 2,
        e: "Kunci C. Hitung cepat: P = 6×25×60% = 150×0,6 = 90 kg; Q = 112×(3/4) = 84 kg; R = (75 + 3×20)×(3/5) = 135×(3/5) = 81 kg. Cek opsi: P + 2R = 90 + 162 = 252, dan 3Q = 3×84 = 252 → P + 2R = 3Q ✓. Opsi lain: A (84>90 ✕), B (171≠168 ✕), D (87>90 ✕), E (174<162 ✕)."
      },
      {
        id: "banding",
        q: "P, Q, dan R menyatakan volume minyak goreng dalam liter (1 liter = 1.000 ml)." +
          tbl(["P", "Q", "R"], [[
            "Volume minyak tersisa dari 8 jeriken masing-masing 15 liter, setelah 25% dari seluruh minyak dipakai.",
            "Total volume minyak dalam 160 botol yang masing-masing berisi 600 ml.",
            "Volume minyak tersisa di tangki yang semula berisi 40 liter, ditambah 5 jeriken masing-masing 16 liter, lalu 15% dari seluruh minyak digunakan."
          ]]) +
          "Pernyataan di bawah ini yang benar adalah...",
        o: ["P > Q > R", "P + R = 2Q", "2P = Q + R", "R − Q > Q − P", "P + Q > 2R"],
        a: 1,
        e: "Kunci B. P = 8×15×75% = 120×(3/4) = 90 L; Q = 160×0,6 = 96 L; R = (40 + 5×16)×85% = 120×0,85 = 102 L. Cek: P + R = 90 + 102 = 192 dan 2Q = 2×96 = 192 → P + R = 2Q ✓. Opsi lain: A (90>96 ✕), C (180≠198 ✕), D (6>6 ✕), E (186>204 ✕)."
      },
      {
        id: "banding",
        q: "P, Q, dan R menyatakan berat gula pasir dalam kilogram (1 kg = 1.000 gram)." +
          tbl(["P", "Q", "R"], [[
            "Berat gula tersisa dari 5 karung masing-masing 40 kg, setelah 35% dari seluruh gula terjual.",
            "Total berat gula dalam 240 bungkus yang masing-masing berisi 500 gram.",
            "Berat gula tersisa di toko yang semula memiliki 90 kg, lalu mendapat pasokan 4 karung masing-masing 25 kg, kemudian 2/5 dari total gula terjual."
          ]]) +
          "Pernyataan di bawah ini yang benar adalah...",
        o: ["R > Q > P", "P + R = 2Q", "2Q − R > P", "P + Q < 2R", "P + R > 2Q"],
        a: 4,
        e: "Kunci E. P = 5×40×65% = 200×0,65 = 130 kg; Q = 240×(1/2) = 120 kg; R = (90 + 4×25)×(3/5) = 190×(3/5) = 114 kg. Cek: P + R = 130 + 114 = 244 dan 2Q = 240 → P + R > 2Q ✓. Opsi lain: A (114>120 ✕), B (244≠240 ✕), C (126>130 ✕), D (250<228 ✕)."
      },

      /* ---- MODEL 5: DISTRIBUSI MERATA BERSISA "SELISIH MAKS 1" + KAPASITAS (cerita · 3 soal) ---- */
      {
        id: "cerita",
        q: "Panitia lomba gerak jalan tingkat kabupaten menyiapkan pemeriksaan kesehatan bagi 1.000 peserta sebelum lomba. Pemeriksaan semula dibagi rata ke 25 pos kesehatan, tetapi 1 pos batal dibuka karena tenaga medisnya berhalangan. Seluruh peserta tetap diperiksa dengan membagi peserta ke pos yang tersisa serata mungkin, yaitu jumlah peserta di setiap pos paling banyak berselisih 1 orang. Setiap pos hanya mampu memeriksa paling banyak 42 peserta. Penilaian yang tepat terhadap rencana panitia adalah...",
        o: [
          "Dapat dilaksanakan dengan 16 pos memeriksa 42 peserta dan 8 pos memeriksa 41 peserta",
          "Tidak dapat dilaksanakan karena 1.000 peserta tidak habis dibagi 24 pos",
          "Dapat dilaksanakan karena setiap pos memeriksa tepat 40 peserta",
          "Dapat dilaksanakan dengan 8 pos memeriksa 42 peserta dan 16 pos memeriksa 41 peserta",
          "Tidak dapat dilaksanakan karena diperlukan 1 pos pengganti"
        ],
        a: 0,
        e: "Kunci A. Pos aktif = 25 − 1 = 24 pos. Bagi bersisa: 1.000 ÷ 24 = 41 sisa 16 (24×41 = 984). Sisa 16 dibagikan +1 ke 16 pos → 16 pos memeriksa 42 peserta dan (24 − 16) = 8 pos memeriksa 41 peserta. Karena 42 ≤ batas 42, rencana DAPAT DILAKSANAKAN ✓. D jebakan terbalik!"
      },
      {
        id: "cerita",
        q: "Dinas kesehatan menyiapkan layanan vaksinasi bagi 860 warga. Layanan semula dibagi rata ke 20 meja petugas, tetapi 2 meja batal dibuka karena kendala logistik. Seluruh warga tetap dilayani dengan membagi antrean ke meja tersisa serata mungkin (selisih paling banyak 1 orang). Setiap meja maksimal mampu melayani 48 warga. Penilaian yang tepat terhadap rencana tersebut adalah...",
        o: [
          "Tidak dapat dilaksanakan karena 860 tidak habis dibagi 18 meja",
          "Dapat dilaksanakan dengan 4 meja melayani 48 warga dan 14 meja melayani 47 warga",
          "Dapat dilaksanakan dengan 14 meja melayani 48 warga dan 4 meja melayani 47 warga",
          "Dapat dilaksanakan karena setiap meja melayani tepat 43 warga",
          "Tidak dapat dilaksanakan karena melebihi batas kapasitas 48 warga per meja"
        ],
        a: 2,
        e: "Kunci C. Meja aktif = 20 − 2 = 18 meja. Hitung: 860 ÷ 18 = 47 sisa 14 (18×47 = 846). Artinya 14 meja melayani 48 warga dan (18 − 14) = 4 meja melayani 47 warga. Karena 48 ≤ batas 48, rencana DAPAT DILAKSANAKAN ✓. B jebakan jumlah meja dibalik."
      },
      {
        id: "cerita",
        q: "Sebanyak 740 paket bantuan akan diangkut menggunakan armada mobil dinas. Semula disiapkan 16 mobil, tetapi 1 mobil mogok sebelum berangkat. Seluruh paket akan dibagi ke mobil tersisa serata mungkin (selisih paling banyak 1 paket). Setiap mobil hanya memiliki kapasitas maksimal 49 paket. Penilaian yang tepat terhadap rencana pengangkutan tersebut adalah...",
        o: [
          "Dapat dilaksanakan dengan 5 mobil mengangkut 50 paket dan 10 mobil mengangkut 49 paket",
          "Dapat dilaksanakan dengan 10 mobil mengangkut 49 paket dan 5 mobil mengangkut 48 paket",
          "Dapat dilaksanakan karena rata-rata muatan kurang dari 50 paket per mobil",
          "Tidak dapat dilaksanakan karena ada 5 mobil yang harus mengangkut 50 paket sehingga melebihi kapasitas",
          "Tidak dapat dilaksanakan karena seluruh mobil harus mengangkut 50 paket"
        ],
        a: 3,
        e: "Kunci D. Mobil aktif = 16 − 1 = 15 mobil. Hitung: 740 ÷ 15 = 49 sisa 5 (15×49 = 735). Artinya 5 mobil harus mengangkut 50 paket dan 10 mobil mengangkut 49 paket. Karena 50 > kapasitas maksimal 49, rencana TIDAK DAPAT DILAKSANAKAN ✓."
      },

      /* ---- MODEL 6: TABEL EVALUASI STRATEGI MULTI-SYARAT (ctabel · 3 soal) ---- */
      {
        id: "ctabel",
        q: "Pemerintah desa memperbaiki jalan usaha tani sepanjang 1.200 meter yang harus selesai paling lambat 20 hari kerja sebelum musim tanam. Saat ini ada 2 tim pekerja, dan setiap tim mampu menyelesaikan 25 meter per hari. Tambahan biaya paling banyak Rp10.000.000,00. Tiga strategi diajukan sebagai berikut." +
          tbl(["Strategi", "Dampak", "Tambahan Biaya"], [
            ["1", "Menambah 1 tim pekerja dengan produktivitas yang sama", "Rp12.000.000"],
            ["2", "Memberlakukan lembur sehingga produktivitas setiap tim naik 20%", "Rp8.000.000"],
            ["3", "Menyewa mesin pemadat kecil sehingga produktivitas setiap tim naik 10%", "Rp5.000.000"]
          ]) +
          "Ketentuan: (1) Pekerjaan selesai paling lambat 20 hari kerja; (2) Tambahan biaya tidak melebihi batas; (3) Jika lebih dari satu strategi memenuhi, dipilih yang biayanya terendah. Strategi yang paling tepat adalah...",
        o: [
          "Strategi 1",
          "Strategi 2",
          "Strategi 3",
          "Strategi 1 dan Strategi 2 sama baik",
          "Tidak ada strategi yang memenuhi ketentuan"
        ],
        a: 1,
        e: "Kunci B. Target minimal = 1.200 ÷ 20 = 60 m/hari. Awal = 2×25 = 50 m/hari. Cek: Strategi 1 biaya Rp12 jt > Rp10 jt (✕ GUGUR). Strategi 2: naik 20% → 50×1,2 = 60 m/hari (1.200÷60 = 20 hari ✓) & biaya Rp8 jt ≤ Rp10 jt (✓). Strategi 3: naik 10% → 50×1,1 = 55 m/hari (21,8 hari > 20 hari ✕). Hanya Strategi 2 memenuhi!"
      },
      {
        id: "ctabel",
        q: "Sebuah instansi harus mencetak 9.000 buku panduan pelayanan paling lambat 15 hari kerja. Saat ini tersedia 3 mesin cetak, masing-masing berkapasitas 150 buku per hari. Batas tambahan biaya adalah Rp15.000.000,00. Tiga strategi diajukan sebagai berikut." +
          tbl(["Strategi", "Dampak", "Tambahan Biaya"], [
            ["1", "Menambah 1 mesin cetak baru dengan kapasitas yang sama", "Rp14.000.000"],
            ["2", "Menerapkan shift malam sehingga kapasitas tiap mesin naik 40%", "Rp11.000.000"],
            ["3", "Menambah operator bantu sehingga kapasitas tiap mesin naik 25%", "Rp7.000.000"]
          ]) +
          "Ketentuan: (1) Selesai paling lambat 15 hari kerja; (2) Tambahan biaya tidak melebihi batas; (3) Jika lebih dari satu strategi memenuhi, dipilih yang biayanya terendah. Strategi yang paling tepat adalah...",
        o: [
          "Strategi 1",
          "Strategi 2",
          "Strategi 3",
          "Strategi 1 dan Strategi 2 sama tepat",
          "Tidak ada strategi yang memenuhi ketentuan"
        ],
        a: 1,
        e: "Kunci B. Target minimal = 9.000 ÷ 15 = 600 buku/hari. Awal = 3×150 = 450 buku/hari. Strategi 1: 4×150 = 600 buku/hari (15 hari ✓), biaya Rp14 jt (✓). Strategi 2: 450×1,4 = 630 buku/hari (14,3 hari ✓), biaya Rp11 jt (✓). Strategi 3: 450×1,25 = 562,5 buku/hari (16 hari > 15 hari ✕). Karena Strategi 1 & 2 sama-sama lolos, sesuai ketentuan (3) pilih biaya terendah → Strategi 2!"
      },
      {
        id: "ctabel",
        q: "Dinas pekerjaan umum memperbaiki saluran irigasi sepanjang 1.800 meter dengan batas waktu maksimal 12 hari kerja. Saat ini bekerja 4 regu, masing-masing menyelesaikan 30 meter per hari. Tambahan anggaran paling banyak Rp18.000.000,00. Tiga strategi diajukan sebagai berikut." +
          tbl(["Strategi", "Dampak", "Tambahan Biaya"], [
            ["1", "Menambah 2 regu pekerja dengan produktivitas yang sama", "Rp22.000.000"],
            ["2", "Memberlakukan lembur sehingga produktivitas tiap regu naik 20%", "Rp14.000.000"],
            ["3", "Menyewa alat bantu sehingga produktivitas tiap regu naik 15%", "Rp10.000.000"]
          ]) +
          "Ketentuan: (1) Selesai paling lambat 12 hari kerja; (2) Tambahan biaya tidak melebihi batas; (3) Jika lebih dari satu strategi memenuhi, dipilih yang biayanya terendah. Strategi yang paling tepat adalah...",
        o: [
          "Strategi 1",
          "Strategi 2",
          "Strategi 3",
          "Strategi 2 dan Strategi 3 sama baik",
          "Tidak ada strategi yang memenuhi ketentuan"
        ],
        a: 4,
        e: "Kunci E. Target minimal = 1.800 ÷ 12 = 150 m/hari. Awal = 4×30 = 120 m/hari. Strategi 1: 6×30 = 180 m/hari (✓), tapi biaya Rp22 jt > Rp18 jt (✕). Strategi 2: 120×1,2 = 144 m/hari (< 150 m/hari → 12,5 hari ✕). Strategi 3: 120×1,15 = 138 m/hari (13,04 hari ✕). Tidak ada strategi yang memenuhi seluruh ketentuan!"
      }
    ];

    /* 3. Sambungkan ke QZ (otomatis terhitung di Latihan Bab, Dashboard, Progres Saya, Buku Salah) */
    if (typeof QZ !== "undefined") {
      ITEMS.forEach(function (it) {
        if (!Array.isArray(QZ[it.id])) QZ[it.id] = [];
        var head = it.q.slice(0, 60);
        var dup = QZ[it.id].some(function (x) { return x && x.q && x.q.slice(0, 60) === head; });
        if (!dup) {
          QZ[it.id].push({ q: it.q, o: it.o, a: it.a, e: it.e, _tiu208: 1 });
        }
      });
    }

    /* 4. Sambungkan juga ke Arena Tryout (__ARENA_NEW.tiu) */
    if (window.__ARENA_NEW && Array.isArray(window.__ARENA_NEW.tiu)) {
      var existing = new Set(window.__ARENA_NEW.tiu.map(function (r) { return String(r[1] || "").slice(0, 60); }));
      ITEMS.forEach(function (it) {
        if (!existing.has(it.q.slice(0, 60))) {
          window.__ARENA_NEW.tiu.push([it.id, it.q, it.o, it.a, it.e]);
        }
      });
    }
  } catch (e) {}
})();
