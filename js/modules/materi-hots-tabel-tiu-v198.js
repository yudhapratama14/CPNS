/* ==========================================================================
   Saku CPNS — Materi & Bank Soal HOTS TIU Analisis Tabel SKD 2026 (v198)
   5 Pola Wajib Analisis Tabel TIU Numerik (Soal Cerita):
   1. Perbandingan Total Tabel (Coret Ribuan 000)
   2. Persentase Kenaikan Tertinggi (Δ/Awal tanpa ×100%)
   3. Optimasi Biaya Sewa Ruang + Eliminasi Syarat Kapasitas
   4. Produktivitas Layak Jual per Jam ((Total ÷ Jam) × %Layak)
   5. Total Dampak Pelatihan (Peserta × %Lulus × ΔNilai)
   + 2 Coret-Coretan SVG Tulis Tangan + 6 Latihan Soal HOTS ke QZ.cerita
   ========================================================================== */
(function () {
  "use strict";
  try {
    if (typeof MATERI !== "undefined" && typeof MATERI.cerita === "string" && MATERI.cerita.indexOf("5 Trik Kilat Analisis Tabel") < 0) {
      MATERI.cerita +=
        '<h4>5 Trik Kilat Analisis Tabel TIU SKD 2026 (≤ 20 Detik/Soal)</h4>' +
        '<p>Di SKD 2026, soal cerita numerik makin sering berbentuk <b>tabel 4–5 baris</b>. Jangan pernah hitung manual satu per satu dari nol — pakai 5 jalan pintas ini:</p>' +
        '<ul>' +
          '<li><b>1. Perbandingan Total Tabel → Coret Ribuan (000) Dulu!</b> Biaya Rp30.000 + Rp10.000 langsung baca <b>30 + 10 = 40</b>; Rp45.000 + Rp15.000 baca <b>60</b> → <b>40 : 60 = 2 : 3</b>.</li>' +
          '<li><b>2. Persentase Kenaikan Tertinggi → Cukup Bandingkan <code>Δ ÷ Awal</code>!</b> Tidak perlu dikali 100%! Jika selisihnya sama (mis. sama-sama +10), yang <b>nilai awalnya PALING KECIL</b> pasti persentasenya paling besar (<code>10/40 = 1/4</code> mengalahkan <code>10/80 = 1/8</code>).</li>' +
          '<li><b>3. Optimasi Biaya Sewa + Syarat → Eliminasi yang Gugur Syarat Dulu!</b> Cek kapasitas maks sebelum menghitung uang (mis. kapasitas 38 + maks 10 kursi = 48 &lt; 50 orang → <b>langsung coret</b>, hemat waktu!).</li>' +
          '<li><b>4. Produktivitas Layak Jual/Jam → Ubah %Cacat jadi %Layak dulu!</b> Langsung pakai 1 baris: <b>(Total ÷ Jam) × (100% − %Cacat)</b>. Coret angka ratusan dengan <code>/100</code> di kepala!</li>' +
          '<li><b>5. Total Dampak / Efektivitas Pelatihan → 1 Rumus Gabungan:</b> <b>Peserta × %Selesai × (Sesudah − Sebelum)</b>. Hitung dulu peserta lulus, lalu kalikan kenaikan nilainya.</li>' +
        '</ul>' +

        '<div class="skd-buku-card">' +
          '<div class="bk-hd"><b>Coret-Coretan 1: Perbandingan Tabel &amp; % Kenaikan Kilat</b></div>' +
          '<div class="bk-svg"><svg viewBox="0 0 460 148" width="100%" style="max-width:460px;display:block;margin:0 auto" font-family="Coret,cursive" role="img" aria-label="Coret-coretan perbandingan total tabel dan persentase kenaikan tertinggi">' +
            '<rect x="6" y="8" width="214" height="132" rx="12" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="1.8"/>' +
            '<text x="113" y="27" text-anchor="middle" font-size="13" font-weight="700" fill="#1D4ED8">1. Coret Ribuan (000)</text>' +
            '<text x="113" y="50" text-anchor="middle" font-size="13" font-weight="700" fill="#102C52">P = 30 + 10 = 40</text>' +
            '<text x="113" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="#102C52">Q = 45 + 15 = 60</text>' +
            '<text x="113" y="98" text-anchor="middle" font-size="14.5" font-weight="700" fill="#DC2626">P : Q = 40 : 60</text>' +
            '<rect x="62" y="108" width="102" height="24" rx="10" fill="rgba(254,240,138,.8)" stroke="#DC2626" stroke-width="2"/>' +
            '<text x="113" y="125" text-anchor="middle" font-size="14.5" font-weight="700" fill="#065F46">= 2 : 3!</text>' +

            '<rect x="234" y="8" width="220" height="132" rx="12" fill="#ECFDF5" stroke="#059669" stroke-width="1.8"/>' +
            '<text x="344" y="27" text-anchor="middle" font-size="13" font-weight="700" fill="#065F46">2. % Naik = Δ ÷ Awal</text>' +
            '<text x="344" y="48" text-anchor="middle" font-size="12.5" font-weight="700" fill="#475569">P: 10/80 = 1/8  ·  R: 6/60 = 1/10</text>' +
            '<text x="344" y="68" text-anchor="middle" font-size="12.5" font-weight="700" fill="#475569">S: 10/100 = 1/10 · T: 5/50 = 1/10</text>' +
            '<rect x="256" y="80" width="176" height="28" rx="10" fill="rgba(254,240,138,.85)" stroke="#DC2626" stroke-width="2"/>' +
            '<text x="344" y="99" text-anchor="middle" font-size="14" font-weight="700" fill="#065F46">Q: 10/40 = 1/4 (TERBESAR!)</text>' +
            '<text x="344" y="126" text-anchor="middle" font-size="11.5" font-weight="700" fill="#DC2626">Gak usah ×100% — bandingkan pecahannya!</text>' +
          '</svg></div>' +
        '</div>' +

        '<div class="skd-buku-card">' +
          '<div class="bk-hd"><b>Coret-Coretan 2: Produktivitas Layak/Jam &amp; Dampak Pelatihan</b></div>' +
          '<div class="bk-svg"><svg viewBox="0 0 460 148" width="100%" style="max-width:460px;display:block;margin:0 auto" font-family="Coret,cursive" role="img" aria-label="Coret-coretan produktivitas layak jual per jam dan efektivitas pelatihan">' +
            '<rect x="6" y="8" width="218" height="132" rx="12" fill="#FEFCE8" stroke="#D97706" stroke-width="1.8"/>' +
            '<text x="115" y="27" text-anchor="middle" font-size="12.5" font-weight="700" fill="#92400E">4. Produktivitas Layak/Jam</text>' +
            '<text x="115" y="48" text-anchor="middle" font-size="12.5" font-weight="700" fill="#102C52">Rumus: (Total ÷ Jam) × %Layak</text>' +
            '<text x="115" y="72" text-anchor="middle" font-size="12.5" font-weight="700" fill="#475569">A: (500/5)×90% = 90</text>' +
            '<text x="115" y="92" text-anchor="middle" font-size="12.5" font-weight="700" fill="#475569">B: (400/4)×95% = 95</text>' +
            '<rect x="24" y="102" width="182" height="28" rx="10" fill="rgba(187,247,208,.85)" stroke="#DC2626" stroke-width="2"/>' +
            '<text x="115" y="121" text-anchor="middle" font-size="13.5" font-weight="700" fill="#065F46">D: (500/4)×80% = 100!</text>' +

            '<rect x="234" y="8" width="220" height="132" rx="12" fill="#F5F3FF" stroke="#7C3AED" stroke-width="1.8"/>' +
            '<text x="344" y="27" text-anchor="middle" font-size="12.5" font-weight="700" fill="#5B21B6">5. Dampak Pelatihan</text>' +
            '<text x="344" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="#102C52">Peserta × %Lulus × ΔNilai</text>' +
            '<text x="344" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#475569">P: 90×10=900 · S: 80×13=1040</text>' +
            '<text x="344" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="#475569">T: 100×11 = 1.100</text>' +
            '<rect x="252" y="102" width="184" height="28" rx="10" fill="rgba(254,240,138,.85)" stroke="#DC2626" stroke-width="2"/>' +
            '<text x="344" y="121" text-anchor="middle" font-size="13.5" font-weight="700" fill="#065F46">Q: 96×12 = 1.152!</text>' +
          '</svg></div>' +
        '</div>';
    }

    var mkTbl = function (head, rows) {
      var th = head.map(function (h) {
        return '<th style="border:1px solid #cbd5e1;padding:6px 8px;background:#fce7e7;color:#0f172a;text-align:center;font-weight:700">' + h + '</th>';
      }).join("");
      var tr = rows.map(function (r) {
        return '<tr>' + r.map(function (c, i) {
          return '<td style="border:1px solid #cbd5e1;padding:6px 8px;text-align:center;' + (i === 0 ? 'font-weight:600' : '') + '">' + c + '</td>';
        }).join("") + '</tr>';
      }).join("");
      return '<div style="overflow-x:auto;margin:8px 0"><table style="width:100%;border-collapse:collapse;font-size:.92em;background:#fff;color:#0f172a"><thead><tr>' + th + '</tr></thead><tbody>' + tr + '</tbody></table></div>';
    };

    if (typeof QZ !== "undefined") {
      if (!Array.isArray(QZ.cerita)) QZ.cerita = [];
      var mkQ = function (q, o, a, e) { return { q: q, o: o, a: a, e: e, _v198: 1 }; };
      var NEW_CER = [
        mkQ(
          "Perhatikan data biaya percetakan untuk tiga pesanan berikut." +
            mkTbl(["Pesanan", "Biaya Cetak", "Biaya Jilid"], [
              ["Pesanan P", "Rp30.000", "Rp10.000"],
              ["Pesanan Q", "Rp45.000", "Rp15.000"],
              ["Pesanan R", "Rp50.000", "Rp20.000"]
            ]) +
            "Perbandingan total biaya pesanan P terhadap total biaya pesanan Q adalah...",
          ["2 : 3", "3 : 4", "3 : 5", "4 : 5", "5 : 6"],
          0,
          "Kunci A. Coret ribuan (000): Total P = 30 + 10 = 40; Total Q = 45 + 15 = 60. Maka P : Q = 40 : 60 = 2 : 3."
        ),
        mkQ(
          "Perhatikan jumlah paket yang dikirim lima agen pada bulan April dan Mei berikut." +
            mkTbl(["Agen", "April", "Mei"], [
              ["Agen P", "80", "90"],
              ["Agen Q", "40", "50"],
              ["Agen R", "60", "66"],
              ["Agen S", "100", "110"],
              ["Agen T", "50", "55"]
            ]) +
            "Agen yang mencatat persentase kenaikan tertinggi dari April ke Mei adalah...",
          ["Agen P", "Agen Q", "Agen R", "Agen S", "Agen T"],
          1,
          "Kunci B. Bandingkan Δ/Awal tanpa ×100%: P = 10/80 (12,5%), Q = 10/40 = 1/4 (25% TERTINGGI!), R = 6/60 (10%), S = 10/100 (10%), T = 5/50 (10%)."
        ),
        mkQ(
          "Panitia menyewa 1 ruang untuk rapat 50 orang selama 4 jam (sewa dihitung per jam, kebersihan 1×; jika kapasitas kurang boleh tambah kursi Rp2.500/kursi maks 10 kursi)." +
            mkTbl(["Ruang", "Kapasitas", "Sewa / Jam", "Kebersihan"], [
              ["Anggrek", "50 org", "Rp25.000", "Rp10.000"],
              ["Bakung", "38 org", "Rp15.000", "Rp10.000"],
              ["Cempaka", "60 org", "Rp25.000", "Rp20.000"],
              ["Dahlia", "50 org", "Rp20.000", "Rp20.000"],
              ["Edelweis", "45 org", "Rp20.000", "Rp10.000"]
            ]) +
            "Ruang yang memenuhi syarat dengan total biaya terendah adalah...",
          ["Anggrek", "Bakung", "Cempaka", "Dahlia", "Edelweis"],
          3,
          "Kunci D. Bakung gugur (38 + 10 = 48 < 50 orang!). Hitung sisanya: Anggrek = 4×25rb+10rb = 110rb; Cempaka = 4×25rb+20rb = 120rb; Dahlia = 4×20rb+20rb = 100rb (TERMURAH!); Edelweis = 4×20rb+10rb+(5×2,5rb) = 102,5rb."
        ),
        mkQ(
          "Perhatikan evaluasi 5 tim produksi berikut." +
            mkTbl(["Tim", "Waktu Kerja", "Total Produksi", "% Cacat"], [
              ["Tim A", "5 jam", "500", "10%"],
              ["Tim B", "4 jam", "400", "5%"],
              ["Tim C", "6 jam", "600", "20%"],
              ["Tim D", "4 jam", "500", "20%"],
              ["Tim E", "8 jam", "800", "10%"]
            ]) +
            "Produktivitas dihitung dari jumlah produk layak jual (tidak cacat) per jam. Tim dengan produktivitas tertinggi adalah...",
          ["Tim A", "Tim B", "Tim C", "Tim D", "Tim E"],
          3,
          "Kunci D. Pakai (Total ÷ Jam) × %Layak: A = 100×90% = 90; B = 100×95% = 95; C = 100×80% = 80; D = (500/4)×80% = 125×0,8 = 100 (TERTINGGI!); E = 100×90% = 90."
        ),
        mkQ(
          "Perhatikan data evaluasi 5 tim manufaktur berikut." +
            mkTbl(["Tim", "Waktu Kerja", "Total Produksi", "% Cacat"], [
              ["Tim A", "8 jam", "800", "5%"],
              ["Tim B", "7,5 jam", "750", "4%"],
              ["Tim C", "6 jam", "630", "10%"],
              ["Tim D", "8 jam", "850", "8%"],
              ["Tim E", "6 jam", "600", "2%"]
            ]) +
            "Tim dengan rata-rata produk layak jual per jam tertinggi adalah...",
          ["Tim A", "Tim B", "Tim C", "Tim D", "Tim E"],
          4,
          "Kunci E. Hitung (Total ÷ Jam) × %Layak: A = 100×95% = 95; B = 100×96% = 96; C = 105×90% = 94,5; D = 106,25×92% = 97,75; E = 100×98% = 98 (TERTINGGI!)."
        ),
        mkQ(
          "Perhatikan data 5 program pelatihan berikut." +
            mkTbl(["Program", "Peserta", "% Selesai", "Nilai Sebelum → Sesudah"], [
              ["Program P", "100", "90%", "70 → 80"],
              ["Program Q", "120", "80%", "72 → 84"],
              ["Program R", "90", "100%", "75 → 85"],
              ["Program S", "100", "80%", "68 → 81"],
              ["Program T", "125", "80%", "74 → 85"]
            ]) +
            "Efektivitas dihitung dari total peningkatan nilai seluruh peserta yang menyelesaikan pelatihan. Program dengan dampak terbesar adalah...",
          ["Program P", "Program Q", "Program R", "Program S", "Program T"],
          1,
          "Kunci B. Pakai Peserta × %Selesai × ΔNilai: P = 90×10 = 900; Q = 96×12 = 1.152 (TERBESAR!); R = 90×10 = 900; S = 80×13 = 1.040; T = 100×11 = 1.100."
        )
      ];
      NEW_CER.forEach(function (it) {
        if (!QZ.cerita.some(function (ex) { return ex && ex.q === it.q; })) QZ.cerita.push(it);
      });
    }

    /* ===================== MODEL BARU SKD 2026: DERET ANGKA BENTUK TABEL ===================== */
    if (typeof MATERI !== "undefined" && typeof MATERI.deret === "string" && MATERI.deret.indexOf("Deret Angka Bentuk Tabel") < 0) {
      MATERI.deret +=
        '<h4>Model Baru SKD 2026: Deret Angka Bentuk Tabel (Suku ke-n → Nilai)</h4>' +
        '<p>Di SKD 2026, soal deret tidak lagi cuma berjejer mendatar — sering disajikan dalam <b>tabel dua kolom (Suku ke-n | Nilai)</b> dengan urutan melompat (mis. U₃, U₆, U₁₀ → ditanya U₁₈ atau U₄₄). Pakai 3 trik kilat ini:</p>' +
        '<ul>' +
          '<li><b>1. Cek Cepat Baris Berurutan:</b> Jika suku berurutan (1,2,3,4 atau 4,5,6,7), cek apakah dikali tetap (<b>geometri ×2</b>) atau selisih naik tetap (<b>bertingkat +12, +14, +16...</b>).</li>' +
          '<li><b>2. Urutan Melompat (mis. U₃, U₆, U₁₀) → Pakai <code>b = ΔNilai ÷ ΔUrutan</code>!</b> Jika hasil pembagiannya sama di dua pasang baris, maka deret itu PASTI aritmetika ber-beda <b>b</b>!</li>' +
          '<li><b>3. Rumus Instan 5 Detik <code>Uₙ = b·n + c</code>:</b> Kalikan <code>n × b</code> pada baris pertama, lalu lihat perlu ditambah/dikurang berapa (<b>c</b>) agar cocok dengan Nilainya. Langsung tembak suku ke-18 atau ke-44 dalam 5 detik!</li>' +
        '</ul>' +
        '<div class="skd-buku-card">' +
          '<div class="bk-hd"><b>Coret-Coretan Trik Deret Tabel Loncat (Uₙ = b·n + c)</b></div>' +
          '<div class="bk-svg"><svg viewBox="0 0 460 148" width="100%" style="max-width:460px;display:block;margin:0 auto" font-family="Coret,cursive" role="img" aria-label="Coret-coretan trik cepat deret angka bentuk tabel loncat">' +
            '<rect x="6" y="8" width="218" height="132" rx="12" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="1.8"/>' +
            '<text x="115" y="27" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1D4ED8">Contoh A: U₃=84 · U₆=108 · U₁₀=140</text>' +
            '<text x="115" y="50" text-anchor="middle" font-size="12.5" font-weight="700" fill="#102C52">b = (108−84) ÷ (6−3) = 24÷3 = 8</text>' +
            '<text x="115" y="72" text-anchor="middle" font-size="12.5" font-weight="700" fill="#DC2626">U₃: 3×8 = 24 → biar 84 tambah +60!</text>' +
            '<text x="115" y="94" text-anchor="middle" font-size="13" font-weight="700" fill="#102C52">Pola instan: Uₙ = 8n + 60</text>' +
            '<rect x="28" y="104" width="174" height="26" rx="10" fill="rgba(254,240,138,.85)" stroke="#DC2626" stroke-width="2"/>' +
            '<text x="115" y="122" text-anchor="middle" font-size="13.5" font-weight="700" fill="#065F46">U₁₈ = 8(18)+60 = 204!</text>' +

            '<rect x="234" y="8" width="220" height="132" rx="12" fill="#ECFDF5" stroke="#059669" stroke-width="1.8"/>' +
            '<text x="344" y="27" text-anchor="middle" font-size="12.5" font-weight="700" fill="#065F46">Contoh B: U₂=10 · U₅=19 · U₃₅=109</text>' +
            '<text x="344" y="50" text-anchor="middle" font-size="12.5" font-weight="700" fill="#102C52">b = (19−10) ÷ (5−2) = 9÷3 = 3</text>' +
            '<text x="344" y="72" text-anchor="middle" font-size="12.5" font-weight="700" fill="#DC2626">U₂: 2×3 = 6 → biar 10 tambah +4!</text>' +
            '<text x="344" y="94" text-anchor="middle" font-size="13" font-weight="700" fill="#102C52">Pola instan: Uₙ = 3n + 4</text>' +
            '<rect x="256" y="104" width="176" height="26" rx="10" fill="rgba(187,247,208,.85)" stroke="#DC2626" stroke-width="2"/>' +
            '<text x="344" y="122" text-anchor="middle" font-size="13.5" font-weight="700" fill="#065F46">U₄₄ = 3(44)+4 = 136!</text>' +
          '</svg></div>' +
        '</div>';
    }

    if (typeof QZ !== "undefined") {
      if (!Array.isArray(QZ.deret)) QZ.deret = [];
      var mkD = function (q, o, a, e) { return { q: q, o: o, a: a, e: e, _v199: 1 }; };
      var NEW_DER = [
        mkD(
          "Perhatikan tabel barisan bilangan berikut." +
            mkTbl(["Suku ke-", "1", "2", "3", "4"], [["Nilai", "15", "30", "60", "120"]]) +
            "Jika pola tersebut berlanjut, nilai suku ke-7 adalah...",
          ["240", "360", "480", "720", "960"],
          4,
          "Kunci E. Deret geometri dengan rasio ×2: U5 = 240, U6 = 480, U7 = 960."
        ),
        mkD(
          "Diberikan tabel barisan bilangan berpola tetap berikut." +
            mkTbl(["Suku ke-", "4", "5", "6", "7"], [["Nilai", "12", "24", "38", "54"]]) +
            "Jika pola berlanjut, nilai suku ke-11 adalah...",
          ["118", "126", "138", "142", "152"],
          2,
          "Kunci C. Selisih bertingkat naik +2 tiap langkah: +12, +14, +16 → lanjut +18 (U8=72), +20 (U9=92), +22 (U10=114), +24 (U11=138)."
        ),
        mkD(
          "Perhatikan tabel urutan bilangan berikut." +
            mkTbl(["Urutan ke-", "1", "7", "30"], [["Nilai", "3", "15", "61"]]) +
            "Jika pola berlanjut, nilai suku ke-15 adalah...",
          ["23", "29", "30", "31", "46"],
          3,
          "Kunci D. Hitung b = ΔNilai ÷ ΔUrutan = (15−3)÷(7−1) = 12÷6 = 2 (cek: 46÷23 = 2). Rumus instan Un = 2n + 1 → U15 = 2(15) + 1 = 31."
        ),
        mkD(
          "Perhatikan tabel barisan berikut." +
            mkTbl(["Suku ke-", "3", "6", "10"], [["Nilai", "84", "108", "140"]]) +
            "Jika pola tersebut berlanjut, nilai suku ke-18 adalah...",
          ["172", "188", "196", "204", "212"],
          3,
          "Kunci D. Hitung b = (108−84)÷(6−3) = 24÷3 = 8 (cek: 32÷4 = 8). Dari U3: 3×8 = 24 → tambah 60 jadi 84, maka Un = 8n + 60 → U18 = 8(18) + 60 = 144 + 60 = 204."
        ),
        mkD(
          "Perhatikan tabel barisan berikut." +
            mkTbl(["Suku ke-", "2", "5", "9", "14", "20", "27", "35"], [["Nilai", "10", "19", "31", "46", "64", "85", "109"]]) +
            "Jika pola berlanjut, nilai suku ke-44 adalah...",
          ["132", "134", "136", "138", "140"],
          2,
          "Kunci C. Hitung b = (19−10)÷(5−2) = 9÷3 = 3 (tetap di semua baris). Dari U2: 2×3 = 6 → tambah 4 jadi 10, maka Un = 3n + 4 → U44 = 3(44) + 4 = 132 + 4 = 136."
        )
      ];
      NEW_DER.forEach(function (it) {
        if (!QZ.deret.some(function (ex) { return ex && ex.q === it.q; })) QZ.deret.push(it);
      });
    }
  } catch (e) {
    try { console.error("materi-hots-tabel-tiu-v198", e); } catch (_) {}
  }
})();
