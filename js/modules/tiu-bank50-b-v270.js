/* ==========================================================================
   Saku CPNS - Bank Soal Super-HOTS TIU Numerik (Kepmen PANRB 674/2026)
   Paket B v270: Perbandingan Kuantitatif (banding: 19), Soal Cerita (cerita: 6),
   dan Cerita Tabel & Analisis Data (ctabel: 24). Total: 49 soal baru.
   ========================================================================== */
(function () {
  "use strict";
  try {
    if (typeof QZ === "undefined") return;

    function frac(n, d) {
      return '<span class="skd-frac"><span class="fn">' + n + '</span><span class="fd">' + d + "</span></span>";
    }

    function tbl(head, rows) {
      var th = head.map(function (h) {
        return "<th>" + h + "</th>";
      }).join("");
      var tr = rows.map(function (r) {
        return "<tr>" + r.map(function (c) {
          return "<td>" + c + "</td>";
        }).join("") + "</tr>";
      }).join("");
      return '<div class="tbw"><table class="tb"><thead><tr>' + th + "</tr></thead><tbody>" + tr + "</tbody></table></div>";
    }

    function pushUnique(arr, items) {
      if (!Array.isArray(arr)) return;
      var seen = {};
      for (var i = 0; i < arr.length; i++) {
        if (arr[i] && arr[i].q) seen[arr[i].q] = true;
      }
      for (var j = 0; j < items.length; j++) {
        var it = items[j];
        if (it && it.q && !seen[it.q]) {
          arr.push(it);
          seen[it.q] = true;
        }
      }
    }

    /* ==================== 1. PERBANDINGAN KUANTITATIF (19 SOAL) ==================== */
    var BANDING = [
      {
        q: "Diketahui bilangan real x dan y memenuhi x > y > 1. Jika P = " + frac("x² − y²", "x − y") + " dan Q = 2y, manakah hubungan yang benar antara kuantitas P dan Q?",
        o: ["P > Q", "P < Q", "P = Q", "P = 2Q", "Hubungan P dan Q tidak dapat ditentukan"],
        a: 0,
        e: "Faktorkan pembilang: x² − y² = (x − y)(x + y). Karena x > y, maka x − y ≠ 0 sehingga P = x + y. Karena x > y, maka x + y > y + y = 2y = Q. Jadi P > Q."
      },
      {
        q: "Harga awal suatu perangkat adalah M rupiah (M > 0). Harga tersebut dinaikkan 25%, kemudian diturunkan 25% sehingga menghasilkan nilai P. Jika Q = M, manakah hubungan yang benar antara P dan Q?",
        o: ["P > Q", "P < Q", "P = Q", "P + Q = 2M", "Hubungan P dan Q tidak dapat ditentukan"],
        a: 1,
        e: "Setelah naik 25% menjadi 1,25 × M. Setelah turun 25% menjadi 0,75 × 1,25 × M = 0,9375 × M = " + frac(15, 16) + " M. Karena M > 0, maka P = " + frac(15, 16) + " M < M = Q."
      },
      {
        q: "Diketahui a = " + frac(3, 4) + " dan b = " + frac(2, 5) + ". Jika P = " + frac("a + b", "a × b") + " dan Q = " + frac(1, "a") + " + " + frac(1, "b") + ", manakah hubungan yang benar antara P dan Q?",
        o: ["P > Q", "P < Q", "P = Q", "2P = 3Q", "Hubungan P dan Q tidak dapat ditentukan"],
        a: 2,
        e: "Secara aljabar, " + frac("a + b", "a × b") + " = " + frac("a", "a × b") + " + " + frac("b", "a × b") + " = " + frac(1, "b") + " + " + frac(1, "a") + " = Q. Secara angka, keduanya bernilai " + frac(23, 6) + ". Jadi P = Q."
      },
      {
        q: "Diketahui bilangan real m dan n memenuhi m² = 36 dan n³ = 125. Jika P = m + n dan Q = 5, manakah hubungan yang benar antara P dan Q?",
        o: ["P > Q", "P < Q", "P = Q", "P − Q = 6", "Hubungan P dan Q tidak dapat ditentukan"],
        a: 4,
        e: "Dari n³ = 125 diperoleh n = 5. Dari m² = 36 diperoleh m = 6 atau m = −6. Jika m = 6, maka P = 11 > Q. Jika m = −6, maka P = −1 < Q. Jadi hubungan P dan Q tidak dapat ditentukan."
      },
      {
        q: "Diketahui sistem persamaan 3x − 2y = 11 dan 2x + 3y = 16. Jika P = x dan Q = y, manakah hubungan yang benar antara P dan Q?",
        o: ["P < Q", "P = Q", "P = 2Q", "2P = 5Q", "Hubungan P dan Q tidak dapat ditentukan"],
        a: 3,
        e: "Kalikan persamaan pertama dengan 3 menjadi 9x − 6y = 33, dan persamaan kedua dengan 2 menjadi 4x + 6y = 32. Jumlahkan keduanya: 13x = 65 sehingga x = 5. Substitusi menghasilkan 3(5) − 2y = 11, maka y = 2. Diperoleh 2P = 2 × 5 = 10 dan 5Q = 5 × 2 = 10, jadi 2P = 5Q."
      },
      {
        q: "Apakah bilangan bulat k merupakan kelipatan 6? Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.<br>(1) k habis dibagi 12.<br>(2) k habis dibagi 4.",
        o: [
          "Pernyataan (1) SAJA cukup, tetapi (2) SAJA tidak cukup",
          "Pernyataan (2) SAJA cukup, tetapi (1) SAJA tidak cukup",
          "DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU saja tidak",
          "Pernyataan (1) SAJA cukup dan (2) SAJA cukup",
          "Pernyataan (1) dan (2) tidak cukup untuk menjawab"
        ],
        a: 0,
        e: "Dari (1), k habis dibagi 12 berarti k = 12m = 6 × (2m), sehingga k pasti kelipatan 6 (cukup). Dari (2), k habis dibagi 4 bisa k = 8 (bukan kelipatan 6) atau k = 12 (kelipatan 6), sehingga tidak cukup."
      },
      {
        q: "Berapakah nilai a² − b² untuk bilangan real a dan b? Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.<br>(1) a + b = 9.<br>(2) a = b.",
        o: [
          "Pernyataan (1) SAJA cukup, tetapi (2) SAJA tidak cukup",
          "Pernyataan (2) SAJA cukup, tetapi (1) SAJA tidak cukup",
          "DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU saja tidak",
          "Pernyataan (1) SAJA cukup dan (2) SAJA cukup",
          "Pernyataan (1) dan (2) tidak cukup untuk menjawab"
        ],
        a: 1,
        e: "Dari (1), nilai a − b masih bebas sehingga a² − b² = 9(a − b) tidak tunggal (tidak cukup). Dari (2), a = b berarti a − b = 0, sehingga a² − b² = (a + b)(a − b) = 0 secara pasti (cukup)."
      },
      {
        q: "Sebuah persegi panjang memiliki panjang p cm dan lebar l cm (p > l). Berapakah luas persegi panjang tersebut? Putuskan kecukupan pernyataan berikut.<br>(1) Keliling persegi panjang adalah 36 cm.<br>(2) Selisih panjang dan lebar adalah 4 cm.",
        o: [
          "Pernyataan (1) SAJA cukup, tetapi (2) SAJA tidak cukup",
          "Pernyataan (2) SAJA cukup, tetapi (1) SAJA tidak cukup",
          "DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU saja tidak",
          "Pernyataan (1) SAJA cukup dan (2) SAJA cukup",
          "Pernyataan (1) dan pernyataan (2) bersama-sama tidak cukup"
        ],
        a: 2,
        e: "Dari (1), 2(p + l) = 36 atau p + l = 18, belum menentukan luas tunggal. Dari (2), p − l = 4, juga belum cukup. Bersama-sama diperoleh 2p = 22 sehingga p = 11 cm dan l = 7 cm, luas = 11 × 7 = 77 cm² (tunggal)."
      },
      {
        q: "Diketahui x adalah bilangan real positif. Berapakah nilai x + " + frac(1, "x") + "? Putuskan kecukupan pernyataan berikut.<br>(1) x² + " + frac(1, "x²") + " = 14.<br>(2) x − " + frac(1, "x") + " = 2√3.",
        o: [
          "Pernyataan (1) SAJA cukup, tetapi (2) SAJA tidak cukup",
          "Pernyataan (2) SAJA cukup, tetapi (1) SAJA tidak cukup",
          "DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU saja tidak",
          "Pernyataan (1) SAJA cukup dan (2) SAJA cukup",
          "Pernyataan (1) dan (2) tidak cukup untuk menjawab"
        ],
        a: 3,
        e: "Karena x > 0, maka x + " + frac(1, "x") + " > 0. Dari (1): (x + " + frac(1, "x") + ")² = x² + " + frac(1, "x²") + " + 2 = 16, maka nilainya 4 (cukup). Dari (2): (x + " + frac(1, "x") + ")² = (x − " + frac(1, "x") + ")² + 4 = 12 + 4 = 16, maka nilainya 4 (cukup)."
      },
      {
        q: "Apakah x > y untuk bilangan real tak nol x dan y? Putuskan kecukupan pernyataan berikut.<br>(1) x² > y².<br>(2) x × y < 0.",
        o: [
          "Pernyataan (1) SAJA cukup, tetapi (2) SAJA tidak cukup",
          "Pernyataan (2) SAJA cukup, tetapi (1) SAJA tidak cukup",
          "DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU saja tidak",
          "Pernyataan (1) SAJA cukup dan (2) SAJA cukup",
          "Pernyataan (1) dan (2) tidak cukup untuk menjawab"
        ],
        a: 4,
        e: "Syarat (1) berarti |x| > |y| dan syarat (2) berarti x dan y berlawanan tanda. Meskipun digabung, masih ada dua kemungkinan: x = 5, y = −2 (x > y) atau x = −5, y = 2 (x < y). Jadi keduanya tidak cukup."
      },
      {
        q: "Diketahui P = 3⁴⁰ dan Q = 2⁶⁰. Manakah hubungan yang benar antara kuantitas P dan Q?",
        o: ["P > Q", "P < Q", "P = Q", "P = 2Q", "Hubungan P dan Q tidak dapat ditentukan"],
        a: 0,
        e: "Samakan pangkat luarnya menjadi 20: P = (3²)²⁰ = 9²⁰ dan Q = (2³)²⁰ = 8²⁰. Karena 9 > 8 dan pangkat 20 positif, maka 9²⁰ > 8²⁰ sehingga P > Q."
      },
      {
        q: "Diketahui P = 37,5% × " + frac(4, 5) + " dan Q = " + frac(1, 3) + ". Manakah hubungan yang benar antara kuantitas P dan Q?",
        o: ["P > Q", "P < Q", "P = Q", "P = 2Q", "Hubungan P dan Q tidak dapat ditentukan"],
        a: 1,
        e: "Ubah 37,5% = " + frac(3, 8) + ". Maka P = " + frac(3, 8) + " × " + frac(4, 5) + " = " + frac(3, 10) + " = " + frac(9, 30) + ". Sedangkan Q = " + frac(1, 3) + " = " + frac(10, 30) + ". Karena " + frac(9, 30) + " < " + frac(10, 30) + ", maka P < Q."
      },
      {
        q: "Diketahui P = √75 + √48 − √27 dan Q = √108. Manakah hubungan yang benar antara kuantitas P dan Q?",
        o: ["P > Q", "P < Q", "P = Q", "P = 2Q", "Hubungan P dan Q tidak dapat ditentukan"],
        a: 2,
        e: "Sederhanakan akar: √75 = 5√3, √48 = 4√3, dan √27 = 3√3. Maka P = (5 + 4 − 3)√3 = 6√3. Sementara Q = √(36 × 3) = 6√3. Jadi P = Q."
      },
      {
        q: "Diketahui 20% dari P sama dengan " + frac(2, 15) + " dari Q, dengan P > 0 dan Q > 0. Manakah hubungan yang benar antara P dan Q?",
        o: ["P > Q", "P = Q", "2P = 3Q", "3P = 2Q", "Hubungan P dan Q tidak dapat ditentukan"],
        a: 3,
        e: "Ubah 20% = " + frac(1, 5) + ". Persamaannya menjadi " + frac(1, 5) + " P = " + frac(2, 15) + " Q. Kalikan kedua ruas dengan 15 sehingga diperoleh 3P = 2Q."
      },
      {
        q: "Diketahui x adalah bilangan real positif (x > 0). Jika P = x³ dan Q = x², manakah hubungan yang benar antara kuantitas P dan Q?",
        o: ["P > Q", "P < Q", "P = Q", "P = 2Q", "Hubungan P dan Q tidak dapat ditentukan"],
        a: 4,
        e: "Jika x = 2, maka P = 8 > 4 = Q. Jika x = " + frac(1, 2) + ", maka P = " + frac(1, 8) + " < " + frac(1, 4) + " = Q. Jika x = 1, maka P = Q = 1. Jadi hubungan P dan Q tidak dapat ditentukan."
      },
      {
        q: "Sebuah lingkaran berjari-jari 14 cm (π = " + frac(22, 7) + ") memiliki keliling yang sama dengan keliling sebuah persegi. Jika P adalah luas lingkaran dan Q adalah luas persegi, manakah hubungan yang benar?",
        o: ["P > Q", "P < Q", "P = Q", "P − Q = 100", "Hubungan P dan Q tidak dapat ditentukan"],
        a: 0,
        e: "Keliling lingkaran = 2 × " + frac(22, 7) + " × 14 = 88 cm. Luas lingkaran P = " + frac(22, 7) + " × 14 × 14 = 616 cm². Sisi persegi = 88 ÷ 4 = 22 cm sehingga Q = 22 × 22 = 484 cm². Jadi P > Q."
      },
      {
        q: "Rata-rata nilai 12 peserta kelas A adalah 78, sedangkan rata-rata nilai 18 peserta kelas B adalah 88. Jika P adalah rata-rata gabungan seluruh peserta dan Q = 85, manakah hubungan yang benar?",
        o: ["P > Q", "P < Q", "P = Q", "P + Q = 168", "Hubungan P dan Q tidak dapat ditentukan"],
        a: 1,
        e: "Total nilai = (12 × 78) + (18 × 88) = 936 + 1.584 = 2.520. Jumlah peserta = 12 + 18 = 30. Rata-rata gabungan P = 2.520 ÷ 30 = 84. Karena Q = 85, maka P < Q."
      },
      {
        q: "Suatu barang dijual Rp270.000,00 sehingga penjual rugi 10% dari harga beli, dengan P menyatakan harga belinya. Sementara Q adalah harga jual barang lain bermodal Rp240.000,00 yang dijual untung 25%. Hubungan P dan Q adalah...",
        o: ["P > Q", "P < Q", "P = Q", "P − Q = Rp30.000", "Hubungan P dan Q tidak dapat ditentukan"],
        a: 2,
        e: "Rugi 10% berarti harga jual 90% dari harga beli: 0,9 × P = 270.000, maka P = Rp300.000. Untung 25% berarti Q = 1,25 × 240.000 = Rp300.000. Jadi P = Q."
      },
      {
        q: "Diketahui P adalah jumlah semua bilangan kelipatan 3 antara 1 dan 30 (3 + 6 + ... + 27), sedangkan Q adalah jumlah semua bilangan kelipatan 6 antara 1 dan 60 (6 + 12 + ... + 54). Hubungan P dan Q adalah...",
        o: ["P > Q", "P = Q", "3P = Q", "2P = Q", "Hubungan P dan Q tidak dapat ditentukan"],
        a: 3,
        e: "P = 3 × (1 + 2 + ... + 9) = 3 × 45 = 135. Sementara Q = 6 × (1 + 2 + ... + 9) = 6 × 45 = 270. Terlihat jelas bahwa 2P = 2 × 135 = 270 = Q."
      }
    ];

    /* ==================== 2. SOAL CERITA NUMERIK (6 SOAL) ==================== */
    var CERITA = [
      {
        q: "Sebuah tangki kosong dilengkapi dua pipa pengisi A dan B serta satu pipa pembuangan C. Pipa A saja mengisi penuh tangki dalam 6 jam, pipa B saja dalam 8 jam, dan pipa C saja menguras tangki penuh dalam 12 jam. Jika ketiga pipa dibuka bersamaan selama 2 jam pertama, lalu pipa C ditutup hingga tangki penuh, total waktu pengisian dari awal hingga penuh adalah...",
        o: ["4 jam", "4 jam 30 menit", "5 jam", "5 jam 20 menit", "6 jam"],
        a: 0,
        e: "Laju gabungan 3 pipa = " + frac(1, 6) + " + " + frac(1, 8) + " − " + frac(1, 12) + " = " + frac(5, 24) + " bagian per jam. Selama 2 jam terisi 2 × " + frac(5, 24) + " = " + frac(5, 12) + " bagian, tersisa " + frac(7, 12) + " bagian. Setelah C ditutup, laju A + B = " + frac(1, 6) + " + " + frac(1, 8) + " = " + frac(7, 24) + " per jam. Waktu sisa = " + frac(7, 12) + " ÷ " + frac(7, 24) + " = 2 jam. Total = 2 + 2 = 4 jam."
      },
      {
        q: "Sebuah laboratorium memiliki 40 liter larutan disinfektan berkadar alkohol 30%. Sebanyak x liter alkohol murni (kadar 100%) ditambahkan ke dalam larutan tersebut sehingga kadar alkohol campuran menjadi 44%. Nilai x adalah...",
        o: ["8 liter", "10 liter", "12 liter", "14 liter", "16 liter"],
        a: 1,
        e: "Alkohol awal = 30% × 40 = 12 liter. Setelah ditambah x liter alkohol murni: " + frac("12 + x", "40 + x") + " = " + frac(44, 100) + " = " + frac(11, 25) + ". Kali silang: 300 + 25x = 440 + 11x, diperoleh 14x = 140 sehingga x = 10 liter."
      },
      {
        q: "Jarak Kota P dan Kota Q adalah 315 km. Pukul 07.00, Bus A berangkat dari Kota P menuju Kota Q dengan kecepatan rata-rata 60 km per jam. Pukul 07.45, Bus B berangkat dari Kota Q menuju Kota P melalui jalur yang sama dengan kecepatan rata-rata 75 km per jam. Kedua bus akan berpapasan pada pukul...",
        o: ["09.15", "09.30", "09.45", "10.00", "10.15"],
        a: 2,
        e: "Selisih berangkat 45 menit = " + frac(3, 4) + " jam. Pada pukul 07.45, Bus A sudah menempuh 60 × " + frac(3, 4) + " = 45 km. Sisa jarak = 315 − 45 = 270 km. Waktu berpapasan = 270 ÷ (60 + 75) = 270 ÷ 135 = 2 jam setelah 07.45, yaitu pukul 09.45."
      },
      {
        q: "Sebuah truk logistik berangkat dari gudang pukul 06.20 dengan kecepatan rata-rata 50 km per jam. Karena ada dokumen tertinggal, mobil kurir berangkat menyusul dari gudang yang sama pukul 07.05 melalui rute yang sama dengan kecepatan rata-rata 80 km per jam. Mobil kurir akan tepat menyusul truk pada pukul...",
        o: ["07.50", "08.05", "08.15", "08.20", "08.35"],
        a: 3,
        e: "Selisih berangkat = 07.05 − 06.20 = 45 menit = " + frac(3, 4) + " jam. Jarak truk saat 07.05 = 50 × " + frac(3, 4) + " = 37,5 km. Waktu menyusul = 37,5 ÷ (80 − 50) = 37,5 ÷ 30 = 1,25 jam = 1 jam 15 menit. Pukul menyusul = 07.05 + 1 jam 15 menit = 08.20."
      },
      {
        q: "Suatu proyek jalan desa direncanakan selesai dalam 40 hari oleh 24 pekerja. Setelah berjalan 10 hari, pekerjaan terpaksa dihentikan selama 6 hari akibat hujan ekstrem. Agar proyek tetap selesai tepat waktu sesuai rencana awal, jumlah pekerja tambahan yang harus didatangkan adalah...",
        o: ["4 orang", "5 orang", "8 orang", "10 orang", "6 orang"],
        a: 4,
        e: "Total beban kerja = 40 × 24 = 960 orang-hari. Sudah dikerjakan 10 × 24 = 240 orang-hari, tersisa 720 orang-hari. Sisa waktu = 40 − 10 − 6 = 24 hari. Pekerja yang dibutuhkan = 720 ÷ 24 = 30 orang, sehingga tambahan pekerja = 30 − 24 = 6 orang."
      },
      {
        q: "Rani, Bima, dan Dani ditugaskan menginput data arsip. Jika bekerja sendiri, Rani selesai dalam 10 hari, Bima dalam 15 hari, dan Dani dalam 30 hari. Mereka bekerja bersama selama 2 hari, lalu Rani dipindahkan sehingga sisanya diselesaikan oleh Bima dan Dani. Total waktu dari awal hingga seluruh arsip selesai adalah...",
        o: ["5 hari", "6 hari", "7 hari", "10 hari", "8 hari"],
        a: 4,
        e: "Laju bertiga = " + frac(1, 10) + " + " + frac(1, 15) + " + " + frac(1, 30) + " = " + frac(6, 30) + " = " + frac(1, 5) + " bagian per hari. Dalam 2 hari selesai " + frac(2, 5) + " bagian, tersisa " + frac(3, 5) + " bagian. Laju Bima + Dani = " + frac(1, 15) + " + " + frac(1, 30) + " = " + frac(1, 10) + " per hari. Waktu sisa = " + frac(3, 5) + " ÷ " + frac(1, 10) + " = 6 hari. Total = 2 + 6 = 8 hari."
      }
    ];

    /* ==================== 3. CERITA TABEL & ANALISIS DATA (24 SOAL) ==================== */
    var CTABEL = [
      {
        q: "Sebuah pabrik komponen mengevaluasi 4 lini produksi berdasarkan tabel output harian berikut." +
          tbl(["Lini", "Output per Jam", "Jam Kerja per Hari", "Tingkat Cacat"], [
            ["A", "130 unit", "8 jam", "5%"],
            ["B", "150 unit", "7 jam", "12%"],
            ["C", "110 unit", "9 jam", "10%"],
            ["D", "140 unit", "7 jam", "10%"]
          ]) +
          "Lini produksi yang menghasilkan jumlah unit layak jual per hari paling tinggi adalah...",
        o: ["Lini A", "Lini B", "Lini C", "Lini D", "Lini A dan Lini B sama tinggi"],
        a: 0,
        e: "Hitung output layak jual: A = 130 × 8 × 95% = 988 unit; B = 150 × 7 × 88% = 924 unit; C = 110 × 9 × 90% = 891 unit; D = 140 × 7 × 90% = 882 unit. Tertinggi adalah Lini A (988 unit)."
      },
      {
        q: "Empat pemasok menawarkan kertas cetak kepada dinas dengan rincian harga, isi, dan estimasi kerusakan berikut." +
          tbl(["Pemasok", "Harga per Karton", "Isi (rim)", "Estimasi Rusak"], [
            ["P", "Rp240.000", "5", "4%"],
            ["Q", "Rp273.600", "6", "5%"],
            ["R", "Rp360.000", "8", "10%"],
            ["S", "Rp204.000", "4", "15%"]
          ]) +
          "Pemasok dengan biaya efektif per rim layak pakai paling murah adalah...",
        o: ["Pemasok P", "Pemasok Q", "Pemasok R", "Pemasok S", "Pemasok P dan R sama murah"],
        a: 1,
        e: "Hitung rim layak dan biaya per rim: P = 5 × 0,96 = 4,8 rim (240.000 ÷ 4,8 = Rp50.000); Q = 6 × 0,95 = 5,7 rim (273.600 ÷ 5,7 = Rp48.000); R = 8 × 0,90 = 7,2 rim (360.000 ÷ 7,2 = Rp50.000); S = 4 × 0,85 = 3,4 rim (204.000 ÷ 3,4 = Rp60.000). Termurah adalah Pemasok Q."
      },
      {
        q: "Sebuah instansi membeli 60 unit kursi kerja. Empat toko menawarkan diskon bertingkat (diskon tambahan berlaku untuk pembelian minimal 50 unit atas harga setelah diskon pertama)." +
          tbl(["Toko", "Harga Satuan", "Diskon 1", "Diskon Tambahan"], [
            ["K", "Rp500.000", "20%", "10%"],
            ["L", "Rp480.000", "15%", "15%"],
            ["M", "Rp450.000", "20%", "5%"],
            ["N", "Rp520.000", "25%", "10%"]
          ]) +
          "Toko yang memberikan total tagihan paling murah adalah...",
        o: ["Toko K", "Toko L", "Toko M", "Toko N", "Toko L dan Toko M sama murah"],
        a: 2,
        e: "Karena membeli 60 unit (≥ 50), semua mendapat diskon tambahan. Harga bersih per unit: K = 500.000 × 0,80 × 0,90 = Rp360.000; L = 480.000 × 0,85 × 0,85 = Rp346.800; M = 450.000 × 0,80 × 0,95 = Rp342.000; N = 520.000 × 0,75 × 0,90 = Rp351.000. Termurah adalah Toko M."
      },
      {
        q: "Panitia diklat membutuhkan minimal 180 paket seminar kit dengan pagu anggaran maksimal Rp14.500.000. Pembelian wajib dalam kelipatan dus penuh sesuai tabel berikut." +
          tbl(["Vendor", "Isi per Dus", "Harga per Dus", "Ongkir Total"], [
            ["A", "25 paket", "Rp1.850.000", "Rp250.000"],
            ["B", "30 paket", "Rp2.350.000", "Rp450.000"],
            ["C", "40 paket", "Rp2.900.000", "Rp300.000"],
            ["D", "20 paket", "Rp1.550.000", "Rp200.000"]
          ]) +
          "Vendor yang memenuhi kebutuhan minimal 180 paket dan tidak melebihi pagu adalah...",
        o: ["Vendor A", "Vendor B", "Vendor C", "Vendor D", "Vendor B dan D memenuhi pagu"],
        a: 3,
        e: "Hitung dus minimal dan total biaya: A butuh 8 dus = 8 × 1.850.000 + 250.000 = Rp15.050.000 (> pagu); B butuh 6 dus = 6 × 2.350.000 + 450.000 = Rp14.550.000 (> pagu); C butuh 5 dus = 5 × 2.900.000 + 300.000 = Rp14.800.000 (> pagu); D butuh 9 dus = 9 × 1.550.000 + 200.000 = Rp14.150.000 (≤ pagu). Hanya Vendor D yang memenuhi."
      },
      {
        q: "Tabel berikut menunjukkan jumlah pengunjung perpustakaan daerah pada Triwulan I dan Triwulan II tahun 2026." +
          tbl(["Cabang", "Triwulan I", "Triwulan II"], [
            ["Utara", "1.200", "1.500"],
            ["Selatan", "1.600", "1.960"],
            ["Timur", "800", "1.020"],
            ["Barat", "1.500", "1.860"],
            ["Pusat", "2.000", "2.600"]
          ]) +
          "Cabang yang mengalami persentase pertumbuhan pengunjung paling tinggi adalah...",
        o: ["Cabang Utara", "Cabang Selatan", "Cabang Timur", "Cabang Barat", "Cabang Pusat"],
        a: 4,
        e: "Hitung persen pertumbuhan: Utara = 300 ÷ 1.200 = 25%; Selatan = 360 ÷ 1.600 = 22,5%; Timur = 220 ÷ 800 = 27,5%; Barat = 360 ÷ 1.500 = 24%; Pusat = 600 ÷ 2.000 = 30%. Tertinggi adalah Cabang Pusat (30%)."
      },
      {
        q: "Seleksi unit layanan terbaik menggunakan pembobotan: Kecepatan (40%), Kepuasan (35%), dan Akurasi (25%). Nilai empat unit disajikan pada tabel berikut." +
          tbl(["Unit", "Kecepatan", "Kepuasan", "Akurasi"], [
            ["Alpha", "90", "84", "88"],
            ["Beta", "85", "92", "80"],
            ["Gamma", "80", "88", "96"],
            ["Delta", "92", "80", "84"]
          ]) +
          "Unit yang memperoleh skor akhir berbobot paling tinggi adalah...",
        o: ["Unit Alpha", "Unit Beta", "Unit Gamma", "Unit Delta", "Unit Alpha dan Gamma seri"],
        a: 0,
        e: "Skor berbobot: Alpha = 0,4(90) + 0,35(84) + 0,25(88) = 36 + 29,4 + 22 = 87,4; Beta = 34 + 32,2 + 20 = 86,2; Gamma = 32 + 30,8 + 24 = 86,8; Delta = 36,8 + 28 + 21 = 85,8. Tertinggi adalah Unit Alpha."
      },
      {
        q: "Armada pengiriman akan menempuh jarak 360 km. Harga solar Rp6.800 per liter dan pertalite Rp10.000 per liter. Spesifikasi empat kendaraan disajikan pada tabel berikut." +
          tbl(["Kendaraan", "Jenis BBM", "Konsumsi", "Biaya Tol"], [
            ["Truk 1", "Solar", "9 km per liter", "Rp180.000"],
            ["Truk 2", "Solar", "12 km per liter", "Rp190.000"],
            ["Van 1", "Pertalite", "15 km per liter", "Rp160.000"],
            ["Van 2", "Pertalite", "18 km per liter", "Rp200.000"]
          ]) +
          "Kendaraan dengan total biaya perjalanan (BBM + tol) paling rendah adalah...",
        o: ["Truk 1", "Truk 2", "Van 1", "Van 2", "Van 1 dan Van 2 termurah"],
        a: 1,
        e: "Total biaya: Truk 1 = (360 ÷ 9) × 6.800 + 180.000 = 272.000 + 180.000 = Rp452.000; Truk 2 = (360 ÷ 12) × 6.800 + 190.000 = 204.000 + 190.000 = Rp394.000; Van 1 = 24 × 10.000 + 160.000 = Rp400.000; Van 2 = 20 × 10.000 + 200.000 = Rp400.000. Terendah adalah Truk 2."
      },
      {
        q: "Syarat predikat Sangat Baik bagi bidang kerja adalah serapan anggaran minimal 85% DAN capaian output minimal 90%. Data empat bidang disajikan pada tabel berikut." +
          tbl(["Bidang", "Pagu (juta Rp)", "Realisasi (juta Rp)", "Capaian Output"], [
            ["I", "400", "332", "94%"],
            ["II", "500", "440", "88%"],
            ["III", "600", "522", "92%"],
            ["IV", "800", "664", "95%"]
          ]) +
          "Bidang yang berhak memperoleh predikat Sangat Baik adalah...",
        o: ["Bidang I", "Bidang II", "Bidang III", "Bidang IV", "Bidang II dan Bidang III"],
        a: 2,
        e: "Cek serapan dan output: Bidang I serapan 332 ÷ 400 = 83% (gagal); Bidang II serapan 440 ÷ 500 = 88%, tetapi output 88% (gagal); Bidang III serapan 522 ÷ 600 = 87% dan output 92% (lolos keduanya); Bidang IV serapan 664 ÷ 800 = 83% (gagal). Hanya Bidang III."
      },
      {
        q: "Sebuah dinas harus memverifikasi 3.720 berkas paling lambat 12 hari kerja. Saat ini tersedia 4 petugas dengan kecepatan masing-masing 60 berkas per hari. Batas tambahan biaya adalah Rp10.000.000." +
          tbl(["Strategi", "Dampak", "Tambahan Biaya"], [
            ["1", "Menambah 2 petugas berkecepatan sama", "Rp11.500.000"],
            ["2", "Menambah 1 petugas berkecepatan sama", "Rp6.000.000"],
            ["3", "Lembur sehingga output tiap petugas naik 25%", "Rp7.500.000"],
            ["4", "Otomasi sehingga output tiap petugas naik 30%", "Rp9.500.000"]
          ]) +
          "Strategi yang selesai tepat waktu (≤ 12 hari) dan tidak melebihi pagu biaya adalah...",
        o: ["Strategi 1", "Strategi 2", "Strategi 3", "Strategi 4", "Tidak ada yang memenuhi"],
        a: 3,
        e: "Target minimal = 3.720 ÷ 12 = 310 berkas per hari. Awal = 4 × 60 = 240 per hari. Strategi 1 = 360 per hari, tetapi biaya Rp11,5 jt (> Rp10 jt). Strategi 2 = 300 per hari (< 310). Strategi 3 = 240 × 1,25 = 300 per hari (< 310). Strategi 4 = 240 × 1,30 = 312 per hari (≥ 310) dan biaya Rp9,5 jt (≤ Rp10 jt). Hanya Strategi 4."
      },
      {
        q: "Koperasi pegawai akan membeli tepat 120 botol madu dari salah satu agen berikut." +
          tbl(["Agen", "Harga per Botol", "Skema Promo"], [
            ["A", "Rp50.000", "Diskon 15% untuk semua botol"],
            ["B", "Rp52.000", "Diskon 10%, lalu diskon tambahan 10%"],
            ["C", "Rp48.000", "Beli 5 gratis 1 (tanpa diskon)"],
            ["D", "Rp45.000", "Diskon 5% untuk semua botol"],
            ["E", "Rp45.000", "Beli 7 gratis 1 (tanpa diskon)"]
          ]) +
          "Agen yang memberikan total biaya pembelian paling murah untuk 120 botol adalah...",
        o: ["Agen A", "Agen B", "Agen C", "Agen D", "Agen E"],
        a: 4,
        e: "Total biaya 120 botol: A = 120 × 50.000 × 0,85 = Rp5.100.000; B = 120 × 52.000 × 0,90 × 0,90 = Rp5.054.400; C = 20 paket × 5 × 48.000 = Rp4.800.000; D = 120 × 45.000 × 0,95 = Rp5.130.000; E = 15 paket × 7 × 45.000 = 105 × 45.000 = Rp4.725.000. Termurah adalah Agen E."
      },
      {
        q: "Tabel berikut mencatat hasil kerja empat tim pengemasan bantuan sosial." +
          tbl(["Tim", "Jumlah Petugas", "Lama Kerja", "Total Paket Selesai"], [
            ["1", "6 orang", "5 jam", "450 paket"],
            ["2", "8 orang", "4 jam", "448 paket"],
            ["3", "5 orang", "6 jam", "420 paket"],
            ["4", "9 orang", "4 jam", "468 paket"]
          ]) +
          "Tim dengan produktivitas rata-rata per petugas per jam paling tinggi adalah...",
        o: ["Tim 1", "Tim 2", "Tim 3", "Tim 4", "Tim 1 dan Tim 2 sama tinggi"],
        a: 0,
        e: "Produktivitas per petugas per jam: Tim 1 = 450 ÷ (6 × 5) = 15 paket; Tim 2 = 448 ÷ (8 × 4) = 14 paket; Tim 3 = 420 ÷ (5 × 6) = 14 paket; Tim 4 = 468 ÷ (9 × 4) = 13 paket. Tertinggi adalah Tim 1."
      },
      {
        q: "Empat unit UMKM binaan dinas melaporkan kinerja penjualan dan biaya bulanan sebagai berikut." +
          tbl(["UMKM", "Terjual", "Harga Jual", "Biaya Variabel", "Biaya Tetap"], [
            ["K", "400 unit", "Rp50.000", "Rp30.000", "Rp3.500.000"],
            ["L", "500 unit", "Rp45.000", "Rp27.000", "Rp3.800.000"],
            ["M", "350 unit", "Rp60.000", "Rp36.000", "Rp3.600.000"],
            ["N", "600 unit", "Rp40.000", "Rp26.000", "Rp4.000.000"]
          ]) +
          "UMKM yang memperoleh laba bersih bulanan paling besar adalah...",
        o: ["UMKM K", "UMKM L", "UMKM M", "UMKM N", "UMKM L dan M sama besar"],
        a: 1,
        e: "Laba bersih = jumlah × (harga jual − biaya variabel) − biaya tetap. K = 400 × 20.000 − 3.500.000 = Rp4.500.000; L = 500 × 18.000 − 3.800.000 = Rp5.200.000; M = 350 × 24.000 − 3.600.000 = Rp4.800.000; N = 600 × 14.000 − 4.000.000 = Rp4.400.000. Terbesar adalah UMKM L."
      },
      {
        q: "Tabel berikut memuat data peserta ujian kompetensi di empat wilayah kerja." +
          tbl(["Wilayah", "Pendaftar", "Hadir Ujian", "Lulus Ujian"], [
            ["A", "250", "240", "156"],
            ["B", "300", "280", "189"],
            ["C", "200", "180", "126"],
            ["D", "400", "360", "234"]
          ]) +
          "Wilayah yang memiliki persentase kelulusan terhadap peserta yang hadir paling tinggi adalah...",
        o: ["Wilayah A", "Wilayah B", "Wilayah C", "Wilayah D", "Wilayah A dan D tertinggi"],
        a: 2,
        e: "Hitung rasio lulus terhadap hadir: A = 156 ÷ 240 = 65%; B = 189 ÷ 280 = 67,5%; C = 126 ÷ 180 = 70%; D = 234 ÷ 360 = 65%. Persentase kelulusan tertinggi adalah Wilayah C (70%)."
      },
      {
        q: "Sebuah kantor mengirim paket dokumen seberat 12 kg melalui salah satu dari empat ekspedisi dengan skema tarif progresif berikut." +
          tbl(["Ekspedisi", "Tarif 5 kg Pertama", "Tarif per kg Berikutnya", "Asuransi"], [
            ["P", "Rp40.000", "Rp7.000", "Rp10.000"],
            ["Q", "Rp35.000", "Rp8.000", "Rp8.000"],
            ["R", "Rp45.000", "Rp6.500", "Rp9.000"],
            ["S", "Rp38.000", "Rp6.000", "Rp12.000"]
          ]) +
          "Ekspedisi dengan total biaya pengiriman paling murah untuk paket 12 kg adalah...",
        o: ["Ekspedisi P", "Ekspedisi Q", "Ekspedisi R", "Ekspedisi S", "Ekspedisi P dan Q termurah"],
        a: 3,
        e: "Kelebihan berat = 12 − 5 = 7 kg. Total biaya: P = 40.000 + (7 × 7.000) + 10.000 = Rp99.000; Q = 35.000 + (7 × 8.000) + 8.000 = Rp99.000; R = 45.000 + (7 × 6.500) + 9.000 = Rp99.500; S = 38.000 + (7 × 6.000) + 12.000 = Rp92.000. Termurah adalah Ekspedisi S."
      },
      {
        q: "Produksi gabah di lima kecamatan pada tahun 2024 beserta persentase pertumbuhannya pada tahun 2025 dan 2026 disajikan dalam tabel berikut." +
          tbl(["Kecamatan", "Produksi 2024", "Tren 2025", "Tren 2026"], [
            ["A", "500 ton", "+10%", "+20%"],
            ["B", "600 ton", "+20%", "−10%"],
            ["C", "550 ton", "+20%", "0%"],
            ["D", "480 ton", "+25%", "+10%"],
            ["E", "500 ton", "+20%", "+15%"]
          ]) +
          "Kecamatan yang menghasilkan volume produksi gabah paling tinggi pada tahun 2026 adalah...",
        o: ["Kecamatan A", "Kecamatan B", "Kecamatan C", "Kecamatan D", "Kecamatan E"],
        a: 4,
        e: "Produksi 2026: A = 500 × 1,10 × 1,20 = 660 ton; B = 600 × 1,20 × 0,90 = 648 ton; C = 550 × 1,20 × 1,00 = 660 ton; D = 480 × 1,25 × 1,10 = 660 ton; E = 500 × 1,20 × 1,15 = 690 ton. Tertinggi adalah Kecamatan E."
      },
      {
        q: "Seorang auditor harus menempuh perjalanan dari Kota X ke Kota Z melalui Kota Y dengan batas waktu maksimal 5 jam dan memilih total biaya paling rendah." +
          tbl(["Rute", "Waktu X ke Y", "Biaya X ke Y", "Waktu Y ke Z", "Biaya Y ke Z"], [
            ["1", "2 jam 15 menit", "Rp180.000", "2 jam 30 menit", "Rp210.000"],
            ["2", "2 jam 40 menit", "Rp150.000", "2 jam 35 menit", "Rp190.000"],
            ["3", "2 jam 00 menit", "Rp220.000", "2 jam 45 menit", "Rp200.000"],
            ["4", "3 jam 10 menit", "Rp140.000", "2 jam 05 menit", "Rp180.000"]
          ]) +
          "Rute yang memenuhi batas waktu maksimal 5 jam dengan biaya paling rendah adalah...",
        o: ["Rute 1", "Rute 2", "Rute 3", "Rute 4", "Rute 1 dan Rute 3 sama murah"],
        a: 0,
        e: "Cek total waktu dan biaya: Rute 1 = 4 jam 45 menit (lolos), biaya Rp390.000; Rute 2 = 5 jam 15 menit (gagal); Rute 3 = 4 jam 45 menit (lolos), biaya Rp420.000; Rute 4 = 5 jam 15 menit (gagal). Dari yang lolos, Rute 1 paling murah."
      },
      {
        q: "Empat program pelatihan kerja daerah melaporkan anggaran serta tingkat penyerapan kerja lulusannya sebagai berikut." +
          tbl(["Program", "Anggaran (juta Rp)", "Peserta Lulus", "Terserap Kerja"], [
            ["P", "180", "60 orang", "75%"],
            ["Q", "216", "80 orang", "75%"],
            ["R", "225", "75 orang", "80%"],
            ["S", "192", "60 orang", "80%"]
          ]) +
          "Program yang paling efisien berdasarkan biaya anggaran per peserta terserap kerja paling rendah adalah...",
        o: ["Program P", "Program Q", "Program R", "Program S", "Program P dan S paling efisien"],
        a: 1,
        e: "Peserta terserap dan biaya per orang: P = 45 orang (180 ÷ 45 = Rp4,0 jt); Q = 60 orang (216 ÷ 60 = Rp3,6 jt); R = 60 orang (225 ÷ 60 = Rp3,75 jt); S = 48 orang (192 ÷ 48 = Rp4,0 jt). Paling efisien adalah Program Q."
      },
      {
        q: "Sebuah percetakan harus mencetak minimal 22.000 lembar formulir dalam 1 hari kerja (8 jam). Selama jeda perawatan (downtime), mesin berhenti beroperasi." +
          tbl(["Mesin", "Kecepatan per Jam", "Downtime", "Biaya Sewa"], [
            ["M1", "3.200 lembar", "1,5 jam", "Rp1.200.000"],
            ["M2", "3.500 lembar", "2,0 jam", "Rp1.100.000"],
            ["M3", "3.200 lembar", "1,0 jam", "Rp1.350.000"],
            ["M4", "3.600 lembar", "1,5 jam", "Rp1.500.000"]
          ]) +
          "Mesin yang mampu memenuhi target minimal 22.000 lembar dengan biaya sewa paling murah adalah...",
        o: ["Mesin M1", "Mesin M2", "Mesin M3", "Mesin M4", "Tidak ada mesin yang memenuhi"],
        a: 2,
        e: "Output harian = (8 − downtime) × kecepatan: M1 = 6,5 × 3.200 = 20.800 (gagal); M2 = 6,0 × 3.500 = 21.000 (gagal); M3 = 7,0 × 3.200 = 22.400 (lolos, Rp1.350.000); M4 = 6,5 × 3.600 = 23.400 (lolos, Rp1.500.000). Termurah yang lolos adalah Mesin M3."
      },
      {
        q: "Suatu instansi membeli perangkat lunak dari salah satu distributor berikut. Pajak PPN dikenakan atas harga setelah diskon." +
          tbl(["Distributor", "Harga Katalog", "Diskon", "PPN"], [
            ["A", "Rp10.000.000", "10%", "11%"],
            ["B", "Rp9.500.000", "5%", "11%"],
            ["C", "Rp10.500.000", "15%", "11%"],
            ["D", "Rp9.000.000", "2%", "10%"]
          ]) +
          "Distributor dengan total pembayaran akhir paling murah adalah...",
        o: ["Distributor A", "Distributor B", "Distributor C", "Distributor D", "Distributor A dan C sama murah"],
        a: 3,
        e: "Total bayar: A = 10.000.000 × 0,90 × 1,11 = Rp9.990.000; B = 9.500.000 × 0,95 × 1,11 = Rp10.017.750; C = 10.500.000 × 0,85 × 1,11 = Rp9.906.750; D = 9.000.000 × 0,98 × 1,10 = Rp9.702.000. Termurah adalah Distributor D."
      },
      {
        q: "Tabel berikut menyajikan jumlah laporan pengaduan warga yang masuk dan yang selesai ditindaklanjuti pada lima kecamatan." +
          tbl(["Kecamatan", "Laporan Masuk", "Selesai Ditangani"], [
            ["K1", "150", "120"],
            ["K2", "200", "170"],
            ["K3", "120", "102"],
            ["K4", "180", "144"],
            ["K5", "160", "140"]
          ]) +
          "Kecamatan yang memiliki persentase penyelesaian pengaduan paling tinggi adalah...",
        o: ["Kecamatan K1", "Kecamatan K2", "Kecamatan K3", "Kecamatan K4", "Kecamatan K5"],
        a: 4,
        e: "Persentase selesai: K1 = 120 ÷ 150 = 80%; K2 = 170 ÷ 200 = 85%; K3 = 102 ÷ 120 = 85%; K4 = 144 ÷ 180 = 80%; K5 = 140 ÷ 160 = 87,5%. Tertinggi adalah Kecamatan K5."
      },
      {
        q: "Dinas Kominfo memerlukan penyimpanan cloud minimal 4 TB per bulan (boleh membeli lebih dari satu paket yang sama). Diskon hanya berlaku jika membeli minimal 2 paket." +
          tbl(["Paket", "Kapasitas", "Harga per Paket", "Diskon (≥ 2 paket)"], [
            ["A", "2 TB", "Rp1.400.000", "10%"],
            ["B", "1,5 TB", "Rp1.000.000", "10%"],
            ["C", "4 TB", "Rp2.650.000", "15%"],
            ["D", "1 TB", "Rp750.000", "12%"]
          ]) +
          "Paket yang menghasilkan total biaya bulanan paling hemat untuk minimal 4 TB adalah...",
        o: ["Paket A", "Paket B", "Paket C", "Paket D", "Paket A dan Paket C sama hemat"],
        a: 0,
        e: "Total biaya minimal 4 TB: A butuh 2 paket = 2 × 1.400.000 × 0,90 = Rp2.520.000; B butuh 3 paket = 3 × 1.000.000 × 0,90 = Rp2.700.000; C butuh 1 paket (tanpa diskon) = Rp2.650.000; D butuh 4 paket = 4 × 750.000 × 0,88 = Rp2.640.000. Paling hemat adalah Paket A."
      },
      {
        q: "Empat kelompok tani melaporkan luas lahan, total panen kopi, serta proporsi biji kopi Grade A sebagai berikut." +
          tbl(["Kelompok", "Luas Lahan", "Total Panen", "Proporsi Grade A"], [
            ["T1", "4 ha", "3.200 kg", "70%"],
            ["T2", "5 ha", "4.000 kg", "75%"],
            ["T3", "3 ha", "2.700 kg", "65%"],
            ["T4", "6 ha", "4.500 kg", "72%"]
          ]) +
          "Kelompok tani dengan hasil kopi Grade A per hektar paling tinggi adalah...",
        o: ["Kelompok T1", "Kelompok T2", "Kelompok T3", "Kelompok T4", "Kelompok T2 dan T3 sama tinggi"],
        a: 1,
        e: "Grade A per ha: T1 = (3.200 × 70%) ÷ 4 = 560 kg; T2 = (4.000 × 75%) ÷ 5 = 600 kg; T3 = (2.700 × 65%) ÷ 3 = 585 kg; T4 = (4.500 × 72%) ÷ 6 = 540 kg. Tertinggi adalah Kelompok T2 (600 kg per ha)."
      },
      {
        q: "Rumah sakit daerah mengevaluasi beban kerja ruang rawat inap pada jam puncak. Setiap 1 perawat magang dihitung setara 0,5 perawat penuh." +
          tbl(["Ruang", "Pasien", "Perawat Penuh", "Perawat Magang"], [
            ["Melati", "36", "5", "2"],
            ["Mawar", "42", "6", "2"],
            ["Anggrek", "33", "5", "2"],
            ["Dahlia", "40", "5", "4"]
          ]) +
          "Ruang yang memiliki rasio pasien per tenaga perawat efektif paling rendah (paling ideal) adalah...",
        o: ["Ruang Melati", "Ruang Mawar", "Ruang Anggrek", "Ruang Dahlia", "Ruang Melati dan Mawar sama ideal"],
        a: 2,
        e: "Perawat efektif = penuh + 0,5 × magang. Melati = 36 ÷ 6 = 6,0; Mawar = 42 ÷ 7 = 6,0; Anggrek = 33 ÷ 6 = 5,5; Dahlia = 40 ÷ 7 = 5,71. Rasio terendah (paling ideal) adalah Ruang Anggrek (5,5 pasien per perawat)."
      },
      {
        q: "Empat kantor cabang menerapkan program efisiensi listrik dari Semester I ke Semester II (dalam juta rupiah)." +
          tbl(["Cabang", "Semester I", "Semester II"], [
            ["A", "80", "68"],
            ["B", "120", "99"],
            ["C", "90", "76,5"],
            ["D", "60", "48"]
          ]) +
          "Cabang yang mencatat persentase penghematan biaya listrik paling besar adalah...",
        o: ["Cabang A", "Cabang B", "Cabang C", "Cabang D", "Cabang B dan D sama besar"],
        a: 3,
        e: "Persentase penghematan: A = (80 − 68) ÷ 80 = 15%; B = (120 − 99) ÷ 120 = 17,5%; C = (90 − 76,5) ÷ 90 = 15%; D = (60 − 48) ÷ 60 = 20%. Meskipun Cabang B hemat nominal terbesar, persentase terbesar diraih Cabang D (20%)."
      }
    ];

    pushUnique(QZ.banding, BANDING);
    pushUnique(QZ.cerita, CERITA);
    pushUnique(QZ.ctabel, CTABEL);
  } catch (e) {}
})();
