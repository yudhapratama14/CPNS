/* ==========================================================================
   Saku CPNS — Bank Latihan Soal HOTS TIU (Kepmen PANRB 674/2026)
   15 soal baru: deret, hitung, cerita, silo, analitis (masing-masing 3).
   Prinsip: opsi ringkas & seimbang (anti panjang = benar) + pembahasan jelas.
   ========================================================================== */
(function () {
  "use strict";
  try {
    if (typeof QZ === "undefined") return;
    var mkQ = function (q, o, a, e) { return { q: q, o: o, a: a, e: e, _tiu674: 1 }; };

    var TIU_QS = {
      deret: [
        mkQ(
          "Perhatikan deret berikut: 4, 7, 13, 22, 34, ... Bilangan berikutnya adalah...",
          ["46", "48", "49", "51", "52"],
          2,
          "Kunci C. Selisih bertingkat: +3, +6, +9, +12, maka berikutnya +15 → 34 + 15 = 49."
        ),
        mkQ(
          "Perhatikan deret loncat berikut: 5, 18, 10, 15, 20, 12, ... Dua bilangan selanjutnya adalah...",
          ["40 dan 9", "30 dan 9", "40 dan 10", "35 dan 9", "25 dan 10"],
          0,
          "Kunci A. Suku ganjil ×2 (5→10→20→40), suku genap −3 (18→15→12→9)."
        ),
        mkQ(
          "Nilai x yang tepat pada barisan 2, 6, 12, 20, 30, x adalah...",
          ["38", "40", "42", "44", "48"],
          2,
          "Kunci C. Pola n(n+1): 1×2=2, 2×3=6, 3×4=12, 4×5=20, 5×6=30, 6×7=42 (atau selisih +4,+6,+8,+10,+12)."
        )
      ],

      hitung: [
        mkQ(
          "Jika x + y = 10 dan x² + y² = 58, maka nilai xy adalah...",
          ["18", "21", "24", "29", "42"],
          1,
          "Kunci B. Gunakan (x+y)² = x²+y²+2xy → 100 = 58 + 2xy → 2xy = 42 → xy = 21."
        ),
        mkQ(
          "Nilai dari (125² − 123²) : 4 adalah...",
          ["62", "124", "186", "248", "496"],
          1,
          "Kunci B. Pakai a²−b² = (a+b)(a−b) → (248×2):4 = 496:4 = 124."
        ),
        mkQ(
          "Harga sebuah tas didiskon 20%, lalu didiskon lagi 10% dari harga setelah diskon pertama. Total potongan harga sebenarnya adalah...",
          ["25%", "27%", "28%", "30%", "32%"],
          2,
          "Kunci C. Jebakan klasik: bukan 20%+10%=30%! Sisa bayar = 0,8 × 0,9 = 0,72 (72%), jadi total diskon = 28%."
        )
      ],

      cerita: [
        mkQ(
          "Suatu proyek selesai dalam 18 hari oleh 12 pekerja. Jika ingin selesai dalam 12 hari, tambahan pekerja yang dibutuhkan adalah...",
          ["4 orang", "6 orang", "8 orang", "12 orang", "18 orang"],
          1,
          "Kunci B. Perbandingan berbalik nilai: 12×18 = 12×P → P = 18 pekerja. Tambahan = 18 − 12 = 6 orang (hati-hati jebakan D!)."
        ),
        mkQ(
          "Dina berangkat pukul 07.00 dengan kecepatan 40 km/jam. Taufik menyusul pukul 07.30 dengan kecepatan 60 km/jam. Taufik menyusul Dina pada pukul...",
          ["08.00", "08.15", "08.30", "09.00", "09.30"],
          2,
          "Kunci C. Selisih jarak 0,5 jam = 20 km. Selisih kecepatan = 20 km/jam → waktu susul = 20/20 = 1 jam setelah 07.30 = 08.30."
        ),
        mkQ(
          "Perbandingan umur A dan B adalah 3 : 5. Jika selisih umur mereka 12 tahun, maka jumlah umur mereka 4 tahun lagi adalah...",
          ["48 tahun", "52 tahun", "56 tahun", "60 tahun", "64 tahun"],
          2,
          "Kunci C. Selisih rasio = 2 bagian = 12 -> 1 bagian = 6. Jumlah sekarang = 8 x 6 = 48. Empat tahun lagi (keduanya +4): 48 + 8 = 56 tahun."
        ),
        mkQ(
          "Sebuah proyek perbaikan jalan direncanakan selesai dalam 30 hari oleh 15 pekerja. Setelah dikerjakan 6 hari, pekerjaan terhenti selama 4 hari karena hujan deras. Agar proyek tetap selesai tepat waktu, jumlah pekerja tambahan yang dibutuhkan adalah...",
          ["2 orang", "3 orang", "4 orang", "5 orang", "6 orang"],
          1,
          "Kunci B. Sisa beban kerja = (30 - 6) x 15 = 24 x 15 = 360 hari-pekerja. Sisa waktu = 30 - 6 - 4 = 20 hari. Pekerja dibutuhkan = 360 / 20 = 18 orang. Tambahan = 18 - 15 = 3 orang."
        ),
        mkQ(
          "Harga sebuah buku didiskon 20%, lalu didiskon lagi 10% dari harga setelah diskon pertama sehingga harga akhirnya Rp72.000. Harga awal buku tersebut sebelum diskon adalah...",
          ["Rp90.000", "Rp95.000", "Rp100.000", "Rp105.000", "Rp110.000"],
          2,
          "Kunci C. Faktor harga akhir = 0,80 x 0,90 = 0,72. Maka 0,72 x Harga Awal = 72.000 -> Harga Awal = 72.000 / 0,72 = Rp100.000."
        )
      ],

      silo: [
        mkQ(
          "Jika hari hujan deras, maka lapangan becek. Jika lapangan becek, maka pertandingan ditunda. Hari ini pertandingan TIDAK ditunda. Simpulan yang sah adalah...",
          [
            "Hari ini hujan deras",
            "Hari ini lapangan becek",
            "Hari ini tidak hujan deras",
            "Pertandingan tetap berjalan meski becek",
            "Tidak dapat disimpulkan apa pun"
          ],
          2,
          "Kunci C. Silogisme + Modus Tollens: H→B→T. Karena ¬T, maka ¬B, sehingga pasti ¬H (hari ini tidak hujan deras)."
        ),
        mkQ(
          "Semua ASN wajib menjaga netralitas. Sebagian peserta seminar adalah ASN. Simpulan yang pasti benar adalah...",
          [
            "Semua peserta seminar wajib netral",
            "Tidak ada peserta seminar yang netral",
            "Semua yang netral adalah ASN",
            "Sebagian peserta seminar wajib netral",
            "Semua ASN mengikuti seminar"
          ],
          3,
          "Kunci D. Irisan ASN yang ikut seminar tetap wajib mematuhi sifat semua ASN, yaitu menjaga netralitas."
        ),
        mkQ(
          "Negasi dari pernyataan 'Andi lulus SKD dan diterima di instansi pusat' adalah...",
          [
            "Andi tidak lulus SKD dan tidak diterima",
            "Andi tidak lulus SKD atau tidak diterima",
            "Andi lulus SKD tetapi tidak diterima",
            "Jika Andi lulus, ia tidak diterima",
            "Andi pasti diterima di instansi daerah"
          ],
          1,
          "Kunci B. Hukum De Morgan: negasi dari (P ∧ Q) adalah (¬P ∨ ¬Q), kata 'dan' wajib berubah menjadi 'atau'!"
        ),
        mkQ(
          "Jika anggaran disahkan tepat waktu, maka pembangunan jembatan dimulai bulan depan. Jika pembangunan jembatan dimulai bulan depan, maka jalur alternatif dibuka. Ternyata jalur alternatif tidak dibuka. Kesimpulan yang sah adalah...",
          [
            "Anggaran disahkan tepat waktu tetapi tertunda",
            "Pembangunan jembatan tetap dimulai bulan depan",
            "Anggaran tidak disahkan tepat waktu",
            "Jalur alternatif dibuka bulan berikutnya",
            "Tidak ada kesimpulan yang dapat diambil"
          ],
          2,
          "Kunci C. Rantai silogisme: A -> B -> C. Premis ~C (jalur alternatif tidak dibuka) menurunkan ~B lalu ~A dengan modus tollens: anggaran tidak disahkan tepat waktu."
        )
      ],

      analitis: [
        mkQ(
          "Lima berkas (P, Q, R, S, T) ditumpuk dari bawah ke atas. R tepat di atas P. Q di paling bawah. S tidak berada di paling atas dan berada di bawah T. Berkas yang berada di posisi paling atas adalah...",
          ["P", "R", "S", "T", "Tidak pasti"],
          3,
          "Kunci D. Q di bawah (1). S bukan paling atas & di bawah T, sedangkan (P,R) selalu berpasangan. Jika hanya 1 posisi tersisa di atas S, T wajib menempati puncak (posisi 5)."
        ),
        mkQ(
          "Enam kursi melingkar diisi A–F. A berhadapan dengan D, B berhadapan dengan E. Maka orang yang pasti berhadapan dengan C adalah...",
          ["A", "B", "D", "E", "F"],
          4,
          "Kunci E. Meja bundar 6 kursi memiliki 3 pasang berhadapan: (A–D), (B–E), sehingga pasangan tersisa pasti (C–F)."
        ),
        mkQ(
          "Laila lebih tinggi dari Wulan, namun lebih pendek dari Nadia. Tari lebih tinggi dari Nadia. Urutan dari yang PALING PENDEK adalah...",
          [
            "Wulan, Laila, Nadia, Tari",
            "Laila, Wulan, Nadia, Tari",
            "Tari, Nadia, Laila, Wulan",
            "Wulan, Nadia, Laila, Tari",
            "Nadia, Laila, Wulan, Tari"
          ],
          0,
          "Kunci A. Rangkai pertidaksamaan dari yang paling pendek: Wulan < Laila < Nadia < Tari. Jadi urutan dari paling pendek adalah Wulan, Laila, Nadia, Tari."
        ),
        mkQ(
          "Lima peserta wawancara (K, L, M, N, O) mendapat nomor urut 1 sampai 5. M tepat sesudah K. O berada di urutan terakhir. L bukan di urutan pertama dan selalu setelah N. Peserta yang pasti mendapat urutan pertama adalah...",
          ["K", "L", "M", "N", "Tidak pasti"],
          4,
          "Kunci E. O di posisi 5. Sisa posisi 1-4 diisi blok (K,M) dan pasangan urut (N sebelum L). Bisa K, M, N, L, O (urutan 1 = K) atau N, L, K, M, O (urutan 1 = N). Jadi urutan pertama tidak pasti."
        ),
        mkQ(
          "Diketahui x dan y bilangan bulat dengan 2 < x < 6 dan -3 < y < 1. Nilai maksimum yang mungkin dari (x - y) adalah...",
          ["5", "6", "7", "8", "9"],
          2,
          "Kunci C. Karena x dan y bilangan bulat: x maksimum = 5 (dari 3, 4, 5) dan y minimum = -2 (dari -2, -1, 0). Nilai maksimum (x - y) = 5 - (-2) = 7."
        ),
        mkQ(
          "Enam peserta ujian (A, B, C, D, E, F) duduk sejajar di kursi 1 sampai 6. E di kursi 1 dan F di kursi 6. C duduk tepat di kanan A, sedangkan D duduk tepat di kanan B. Jika A duduk di kursi 2, maka posisi D adalah...",
          ["Kursi 2", "Kursi 3", "Kursi 4", "Kursi 5", "Tidak pasti"],
          3,
          "Kunci D. E di kursi 1 dan F di kursi 6. Karena A di kursi 2 dan C tepat di kanannya, maka C di kursi 3. Sisa kursi 4 dan 5 diisi pasangan berurutan (B, D), sehingga B di kursi 4 dan D di kursi 5."
        ),
        mkQ(
          "Nilai rata-rata 12 peserta kelas A adalah 80. Setelah 3 peserta susulan bergabung, rata-rata keseluruhan naik menjadi 82. Nilai rata-rata 3 peserta susulan tersebut adalah...",
          ["86", "88", "90", "92", "94"],
          2,
          "Kunci C. Total awal = 12 x 80 = 960. Total baru = 15 x 82 = 1.230. Jumlah nilai 3 peserta susulan = 1.230 - 960 = 270, sehingga rata-ratanya = 270 : 3 = 90."
        ),
        mkQ(
          "Sebuah toko menjual tas dengan untung 25% seharga Rp250.000. Jika toko ingin mendapat untung 40% dari modal yang sama, harga jual tas tersebut harus menjadi...",
          ["Rp275.000", "Rp280.000", "Rp285.000", "Rp290.000", "Rp300.000"],
          1,
          "Kunci B. Harga 125% = Rp250.000, maka modal (100%) = 250.000 / 1,25 = Rp200.000. Untuk untung 40%, harga jual = 140% x Rp200.000 = Rp280.000."
        ),
        mkQ(
          "Semua peserta yang lolos ambang batas SKD berhak mengikuti SKB. Sebagian pelamar formasi analis tidak berhak mengikuti SKB. Simpulan yang pasti benar adalah...",
          [
            "Semua pelamar formasi analis tidak lolos ambang batas SKD",
            "Sebagian pelamar formasi analis tidak lolos ambang batas SKD",
            "Sebagian peserta yang lolos SKD tidak berhak ikut SKB",
            "Semua yang berhak ikut SKB adalah pelamar formasi analis",
            "Tidak ada pelamar formasi analis yang berhak ikut SKB"
          ],
          1,
          "Kunci B. Kontraposisi premis 1: jika tidak berhak ikut SKB, maka tidak lolos ambang batas SKD. Karena sebagian pelamar analis tidak berhak ikut SKB, pasti sebagian pelamar analis tidak lolos ambang batas SKD."
        ),
        mkQ(
          "Perhatikan pola deret angka berikut: 2, 5, 11, 23, 47, ... Suku berikutnya yang tepat adalah...",
          ["89", "93", "95", "97", "99"],
          2,
          "Kunci C. Pola tiap suku dikali 2 lalu ditambah 1 (atau selisih +3, +6, +12, +24, berikutnya +48): 47 x 2 + 1 = 95."
        ),
        mkQ(
          "Jika 3 mesin fotokopi identik dapat mencetak 900 lembar dalam 15 menit, berapa lembar yang dapat dicetak oleh 5 mesin yang sama dalam 20 menit?",
          ["1.500 lembar", "1.800 lembar", "2.000 lembar", "2.250 lembar", "2.500 lembar"],
          2,
          "Kunci C. Laju 1 mesin = 900 : (3 x 15) = 900 : 45 = 20 lembar/menit. Untuk 5 mesin selama 20 menit = 5 x 20 x 20 = 2.000 lembar."
        ),
        mkQ(
          "Uang Raka dan Sinta berbanding 4 : 7. Jika Sinta memberikan Rp30.000 kepada Raka, uang mereka menjadi sama banyak. Jumlah uang mereka berdua adalah...",
          ["Rp180.000", "Rp200.000", "Rp220.000", "Rp240.000", "Rp260.000"],
          2,
          "Kunci C. Misal uang awal 4k dan 7k. Setelah transfer Rp30.000: 4k + 30.000 = 7k - 30.000 -> 3k = 60.000 -> k = 20.000. Total uang = 11k = 11 x 20.000 = Rp220.000."
        ),
        mkQ(
          "Sebuah kendaraan menempuh jarak 120 km dari kota A ke B dengan kecepatan 60 km/jam, lalu kembali dari B ke A dengan kecepatan 40 km/jam. Kecepatan rata-rata seluruh perjalanan pergi-pulang adalah...",
          ["45 km/jam", "48 km/jam", "50 km/jam", "52 km/jam", "54 km/jam"],
          1,
          "Kunci B. Waktu pergi = 120 : 60 = 2 jam; waktu pulang = 120 : 40 = 3 jam. Total jarak = 240 km, total waktu = 5 jam. Kecepatan rata-rata = 240 : 5 = 48 km/jam (hati-hati jebakan 50 km/jam!)."
        ),
        mkQ(
          "Diketahui P = 37,5% dari 320 dan Q = 5/6 dari 144. Hubungan yang tepat antara P dan Q adalah...",
          ["P > Q", "P < Q", "P = Q", "P = 2Q", "Hubungan tidak dapat ditentukan"],
          2,
          "Kunci C. Ubah ke pecahan istimewa: 37,5% = 3/8, maka P = 3/8 x 320 = 3 x 40 = 120. Hitung Q = 5/6 x 144 = 5 x 24 = 120. Karena P = 120 dan Q = 120, maka P = Q."
        ),
        mkQ(
          "Dari 45 pelamar di suatu instansi, 28 orang menguasai Excel, 22 orang menguasai Python, dan 7 orang tidak menguasai keduanya. Banyak pelamar yang menguasai keduanya adalah...",
          ["8 orang", "10 orang", "12 orang", "14 orang", "16 orang"],
          2,
          "Kunci C. Yang menguasai minimal satu = 45 - 7 = 38 orang. Irisan (keduanya) = (28 + 22) - 38 = 50 - 38 = 12 orang."
        ),
        mkQ(
          "Sebuah proyek perbaikan jalan direncanakan selesai dalam 30 hari oleh 16 pekerja. Setelah 10 hari bekerja, proyek terhenti selama 4 hari karena cuaca ekstrem. Tambahan pekerja agar proyek selesai tepat waktu adalah...",
          ["2 orang", "4 orang", "6 orang", "8 orang", "10 orang"],
          1,
          "Kunci B. Trik Cepat: Tambahan = (Pekerja awal x Hari libur) / Sisa hari kerja = (16 x 4) / (30 - 10 - 4) = 64 / 16 = 4 orang. Cek manual: sisa beban = 16 x 20 = 320 hari-orang, dibagi 16 hari = 20 pekerja, jadi butuh tambah 20 - 16 = 4 orang."
        ),
        mkQ(
          "Harga sebuah tas setelah mendapat diskon bertingkat 20% lalu tambahan diskon 10% menjadi Rp216.000. Harga awal tas sebelum diskon adalah...",
          ["Rp280.000", "Rp290.000", "Rp300.000", "Rp310.000", "Rp320.000"],
          2,
          "Kunci C. Trik Cepat: Diskon 20% -> bayar 80% (0,8). Diskon lagi 10% -> bayar 90% (0,9). Total bayar = 0,8 x 0,9 = 0,72 (72% harga awal). Maka harga awal = 216.000 / 0,72 = Rp300.000 (hati-hati jebakan diskon 30%!)."
        ),
        mkQ(
          "Perhatikan pola deret angka berikut: 5, 6, 9, 14, 21, 30, ... Suku berikutnya yang tepat adalah...",
          ["39", "40", "41", "42", "43"],
          2,
          "Kunci C. Trik Cepat: Cek selisih antar suku: +1, +3, +5, +7, +9 (deret bilangan ganjil naik +2). Selisih berikutnya adalah +11, maka 30 + 11 = 41."
        ),
        mkQ(
          "Nilai rata-rata ujian 12 peserta adalah 75. Setelah 3 peserta susulan bergabung, rata-rata keseluruhan menjadi 78. Nilai rata-rata 3 peserta susulan tersebut adalah...",
          ["86", "88", "90", "92", "94"],
          2,
          "Kunci C. Trik Cepat: 12 peserta lama masing-masing naik +3 (78 - 75), total naik = 12 x 3 = 36. Kenaikan itu disumbang oleh 3 peserta baru -> tiap peserta baru menyumbang 36 / 3 = +12 di atas rata-rata baru: 78 + 12 = 90."
        )
      ]
    };

    Object.keys(TIU_QS).forEach(function (id) {
      if (!Array.isArray(QZ[id])) QZ[id] = [];
      TIU_QS[id].forEach(function (it) {
        if (!QZ[id].some(function (ex) { return ex && ex.q === it.q; })) QZ[id].push(it);
      });
    });
  } catch (e) {
    try { console.error("tiu-hots-674", e); } catch (_) {}
  }
})();
