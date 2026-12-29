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
          "Kunci C. Selisih rasio = 2 bagian = 12 → 1 bagian = 6. Jumlah sekarang = 8×6 = 48. Empat tahun lagi (keduanya +4): 48 + 8 = 56 tahun."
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
