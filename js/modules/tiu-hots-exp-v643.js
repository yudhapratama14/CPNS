/* Saku CPNS - Ekspansi Bank Soal HOTS TIU BKN 2026 (v643/v647, 66 soal termasuk 6 Kecukupan Data) */
(function () {
  "use strict";
  try {
    if (typeof QZ === "undefined") return;
    var BANK = {
  "banding": [
    {
      "q": "Diketahui x < 0. Jika P = x² dan Q = x³, maka hubungan yang tepat antara P dan Q adalah...",
      "o": [
        "P > Q",
        "P < Q",
        "P = Q",
        "P = 2Q",
        "Hubungan P dan Q tidak dapat ditentukan"
      ],
      "a": 0,
      "e": "Kunci A. Karena x negatif (x < 0), maka x² selalu positif (> 0) sedangkan x³ selalu negatif (< 0). Jadi pasti P > Q.",
      "_tiu674": 1
    },
    {
      "q": "Diketahui 0 < x < 1. Jika P = x² dan Q = x, maka hubungan yang tepat antara P dan Q adalah...",
      "o": [
        "P > Q",
        "P < Q",
        "P = Q",
        "2P = Q",
        "Hubungan P dan Q tidak dapat ditentukan"
      ],
      "a": 1,
      "e": "Kunci B. Uji x = 1/2: P = (1/2)² = 1/4 = 0,25 dan Q = 0,5. Pecahan positif di antara 0 dan 1 makin kecil jika dikuadratkan, jadi P < Q.",
      "_tiu674": 1
    },
    {
      "q": "Diketahui x² = 25 dan y = 5. Hubungan yang tepat antara x dan y adalah...",
      "o": [
        "x > y",
        "x < y",
        "x = y",
        "x = -y",
        "Hubungan x dan y tidak dapat ditentukan"
      ],
      "a": 4,
      "e": "Kunci E. Jebakan kuadrat: x² = 25 berarti x bisa +5 (x = y) atau -5 (x < y). Karena dua kemungkinan berbeda, hubungan tidak dapat ditentukan.",
      "_tiu674": 1
    },
    {
      "q": "Jika a = -3 dan b = -5, manakah perbandingan yang tepat antara P = a² - b² dan Q = (a - b)²?",
      "o": [
        "P > Q",
        "P < Q",
        "P = Q",
        "P + Q = 0",
        "Hubungan P dan Q tidak dapat ditentukan"
      ],
      "a": 1,
      "e": "Kunci B. P = (-3)² - (-5)² = 9 - 25 = -16. Q = (-3 - (-5))² = (2)² = 4. Jadi P < Q.",
      "_tiu674": 1
    },
    {
      "q": "Diketahui P = 37,5% dari 64 dan Q = 62,5% dari 40. Hubungan P dan Q adalah...",
      "o": [
        "P > Q",
        "P < Q",
        "P = Q",
        "P = Q + 2",
        "Hubungan P dan Q tidak dapat ditentukan"
      ],
      "a": 1,
      "e": "Kunci B. 37,5% = 3/8 -> P = 3/8 × 64 = 24. 62,5% = 5/8 -> Q = 5/8 × 40 = 25. Jadi P < Q.",
      "_tiu674": 1
    },
    {
      "q": "Diketahui x > y > 0. Jika P = 1/x dan Q = 1/y, maka hubungan yang tepat adalah...",
      "o": [
        "P > Q",
        "P < Q",
        "P = Q",
        "P = 2Q",
        "Hubungan P dan Q tidak dapat ditentukan"
      ],
      "a": 1,
      "e": "Kunci B. Untuk bilangan positif, semakin besar penyebutnya semakin kecil nilai pecahannya. Uji x = 4, y = 2 -> P = 1/4 < Q = 1/2.",
      "_tiu674": 1
    },
    {
      "q": "Diketahui -1 < x < 0. Jika P = x² dan Q = -x, maka hubungan P dan Q adalah...",
      "o": [
        "P > Q",
        "P < Q",
        "P = Q",
        "P + Q = 0",
        "Hubungan P dan Q tidak dapat ditentukan"
      ],
      "a": 1,
      "e": "Kunci B. Uji x = -1/2: P = (-1/2)² = 1/4 = 0,25, sedangkan Q = -(-1/2) = 1/2 = 0,5. Jadi P < Q.",
      "_tiu674": 1
    },
    {
      "q": "Jika P = (2026² - 2024²) / 4 dan Q = 2025, maka hubungan P dan Q adalah...",
      "o": [
        "P > Q",
        "P < Q",
        "P = Q",
        "P = 2Q",
        "Hubungan P dan Q tidak dapat ditentukan"
      ],
      "a": 2,
      "e": "Kunci C. Pakai a² - b² = (a+b)(a-b) -> (4050 × 2) / 4 = 8100 / 4 = 2025. Jadi P = Q.",
      "_tiu674": 1
    },
    {
      "q": "Diketahui a > b. Jika P = a² dan Q = b², maka hubungan P dan Q adalah...",
      "o": [
        "P > Q",
        "P < Q",
        "P = Q",
        "P >= Q",
        "Hubungan P dan Q tidak dapat ditentukan"
      ],
      "a": 4,
      "e": "Kunci E. Uji a = 3, b = 1 -> P = 9 > Q = 1. Uji a = 1, b = -3 -> P = 1 < Q = 9. Karena tanda berubah, tidak dapat ditentukan.",
      "_tiu674": 1
    },
    {
      "q": "Diketahui P = √(0,09) + √(0,16) dan Q = √(0,09 + 0,16). Hubungan P dan Q adalah...",
      "o": [
        "P > Q",
        "P < Q",
        "P = Q",
        "P = 2Q",
        "Hubungan P dan Q tidak dapat ditentukan"
      ],
      "a": 0,
      "e": "Kunci A. P = 0,3 + 0,4 = 0,7. Q = √(0,25) = 0,5. Jadi P > Q (ingat: √a + √b selalu > √(a+b) untuk a,b > 0).",
      "_tiu674": 1
    },
    {
      "q": "Sebuah proyek diselesaikan 15 pekerja dalam 24 hari. Jika P = jumlah pekerja untuk selesai dalam 18 hari, dan Q = 18, maka...",
      "o": [
        "P > Q",
        "P < Q",
        "P = Q",
        "P = Q + 4",
        "Hubungan P dan Q tidak dapat ditentukan"
      ],
      "a": 0,
      "e": "Kunci A. Berbalik nilai: 15 × 24 = 18 × P -> 360 = 18P -> P = 20. Karena Q = 18, maka P > Q.",
      "_tiu674": 1
    },
    {
      "q": "Diketahui 2x + 3y = 18 dan x, y bilangan bulat positif. Jika P = x dan Q = 8, maka hubungan P dan Q adalah...",
      "o": [
        "P > Q",
        "P < Q",
        "P = Q",
        "P = 2Q",
        "Hubungan P dan Q tidak dapat ditentukan"
      ],
      "a": 1,
      "e": "Kunci B. Karena y bulat positif minimal 1, 3y >= 3 -> 2x <= 15 -> x maksimal 7 (tepatnya y=2 -> x=6; y=4 -> x=3). Nilai x selalu < 8, jadi P < Q.",
      "_tiu674": 1
    },
    {
      "q": "Jika P = 5/7 + 3/8 dan Q = 1, maka hubungan P dan Q adalah...",
      "o": [
        "P > Q",
        "P < Q",
        "P = Q",
        "P = 2Q",
        "Hubungan P dan Q tidak dapat ditentukan"
      ],
      "a": 0,
      "e": "Kunci A. 5/7 ≈ 0,714 dan 3/8 = 0,375 -> P ≈ 1,089 > 1. Atau samakan penyebut: (40 + 21)/56 = 61/56 > 1. Jadi P > Q.",
      "_tiu674": 1
    },
    {
      "q": "Sebuah barang berharga Rp200.000 dinaikkan 20%, lalu diturunkan 20%. Jika P = harga akhir dan Q = Rp200.000, maka...",
      "o": [
        "P > Q",
        "P < Q",
        "P = Q",
        "P = Q - 4.000",
        "Hubungan P dan Q tidak dapat ditentukan"
      ],
      "a": 1,
      "e": "Kunci B. Naik 20% = 240.000; turun 20% dari 240.000 = 240.000 - 48.000 = 192.000. Jadi P (192.000) < Q (200.000).",
      "_tiu674": 1
    },
    {
      "q": "Diketahui x ≠ 0. Jika P = (x + 1/x)² dan Q = x² + 1/x², maka hubungan P dan Q adalah...",
      "o": [
        "P > Q",
        "P < Q",
        "P = Q",
        "P = Q + 1",
        "Hubungan P dan Q tidak dapat ditentukan"
      ],
      "a": 0,
      "e": "Kunci A. Jabarkan P = x² + 2(x)(1/x) + 1/x² = x² + 1/x² + 2 = Q + 2. Jadi P selalu lebih besar 2 dari Q (P > Q).",
      "_tiu674": 1
    },
    {
      "q": "Berapakah nilai bilangan bulat x? Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut. (1) x² = 16. (2) x > 0.",
      "o": [
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
        "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
        "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.",
        "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan."
      ],
      "a": 2,
      "e": "Kunci C. (1) saja memberi 2 nilai (x = 4 atau -4, belum tunggal). (2) saja tidak cukup. Gabungan (1) dan (2) memberi nilai tunggal x = 4.",
      "_tiu674": 1
    },
    {
      "q": "Apakah bilangan bulat n merupakan bilangan genap? (1) 3n adalah bilangan genap. (2) n + 5 adalah bilangan ganjil.",
      "o": [
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
        "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
        "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.",
        "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan."
      ],
      "a": 3,
      "e": "Kunci D. (1) saja: 3n genap -> karena 3 ganjil, n pasti genap (cukup). (2) saja: n + 5 ganjil -> n pasti genap (cukup). Masing-masing pernyataan saja cukup.",
      "_tiu674": 1
    },
    {
      "q": "Sebuah proyek renovasi kantor direncanakan selesai dalam 24 hari oleh 15 pekerja. Setelah berjalan 8 hari, pekerjaan terpaksa berhenti selama 4 hari karena cuaca buruk. Agar proyek tetap selesai tepat waktu, berapa tambahan pekerja yang diperlukan?",
      "o": [
        "3 pekerja",
        "4 pekerja",
        "5 pekerja",
        "6 pekerja",
        "8 pekerja"
      ],
      "a": 2,
      "e": "Langkah 1: Hitung sisa hari rencana awal = 24 - 8 = 16 hari (dengan 15 pekerja). Langkah 2: Karena berhenti 4 hari, sisa hari tersedia = 16 - 4 = 12 hari. Langkah 3: Pakai rumus cepat tambahan pekerja = (Pekerja awal x Hari berhenti) / Sisa hari tersedia = (15 x 4) / 12 = 60 / 12 = 5 pekerja. Kunci C.",
      "_tiu674": 1
    },
    {
      "q": "Harga sebuah tas di toko daring didiskon 20%, lalu mendapat potongan tambahan 10% saat pembayaran. Jika pembeli membayar Rp360.000, berapakah harga asli tas sebelum diskon?",
      "o": [
        "Rp450.000",
        "Rp480.000",
        "Rp500.000",
        "Rp514.000",
        "Rp520.000"
      ],
      "a": 2,
      "e": "Langkah 1: Diskon 20% artinya bayar 80% (0,8). Diskon tambahan 10% artinya bayar 90% (0,9) dari harga setelah diskon pertama. Langkah 2: Persentase yang dibayar = 0,8 x 0,9 = 0,72 (72% dari harga asli). Langkah 3: Harga asli = Rp360.000 / 0,72 = Rp360.000 x 100 / 72 = Rp500.000. Kunci C.",
      "_tiu674": 1
    },
    {
      "q": "Dua mobil berangkat bersamaan dari Kota A dan Kota B yang berjarak 270 km melalui jalur yang sama dan saling berpapasan. Mobil pertama melaju 50 km/jam dan mobil kedua 40 km/jam. Jika keduanya berangkat pukul 07.30, pukul berapakah mereka berpapasan?",
      "o": [
        "09.30",
        "10.00",
        "10.15",
        "10.30",
        "11.00"
      ],
      "a": 3,
      "e": "Langkah 1: Karena saling mendekat (berpapasan), jumlahkan kedua kecepatan = 50 + 40 = 90 km/jam. Langkah 2: Waktu berpapasan = Jarak / Kecepatan total = 270 / 90 = 3 jam. Langkah 3: 07.30 + 3 jam = pukul 10.30. Kunci D.",
      "_tiu674": 1
    },
    {
      "q": "Rata-rata nilai 4 siswa adalah 75. Setelah 1 siswa baru bergabung, rata-rata nilai mereka menjadi 78. Berapakah nilai siswa baru tersebut?",
      "o": [
        "84",
        "86",
        "88",
        "90",
        "92"
      ],
      "a": 3,
      "e": "Langkah 1: Hitung jumlah nilai awal 4 siswa = 4 x 75 = 300. Langkah 2: Hitung jumlah nilai baru 5 siswa = 5 x 78 = 390. Langkah 3: Nilai siswa baru = 390 - 300 = 90. Kunci D.",
      "_tiu674": 1
    },
    {
      "q": "Ani dapat mengetik laporan dalam 6 jam, sedangkan Budi membutuhkan 3 jam untuk laporan yang sama. Jika mereka bekerja bersama-sama, berapa jam laporan itu selesai?",
      "o": [
        "1,5 jam",
        "2 jam",
        "2,5 jam",
        "3 jam",
        "4,5 jam"
      ],
      "a": 1,
      "e": "Langkah 1: Pakai rumus cepat kerja bersama = (A x B) / (A + B). Langkah 2: Masukkan angka = (6 x 3) / (6 + 3) = 18 / 9. Langkah 3: 18 dibagi 9 = 2 jam. Kunci B.",
      "_tiu674": 1
    },
    {
      "q": "Berapakah umur Dina saat ini? (1) Lima tahun lagi umur Dina dua kali umur adiknya sekarang. (2) Selisih umur Dina dan adiknya adalah 8 tahun.",
      "o": [
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
        "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
        "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.",
        "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan."
      ],
      "a": 2,
      "e": "Kunci C. (1): D + 5 = 2A (2 variabel, belum cukup). (2): D - A = 8 (2 variabel, belum cukup). Gabungan: D + 5 = 2(D - 8) -> D = 21 tahun (tunggal, cukup).",
      "_tiu674": 1
    },
    {
      "q": "Berapakah luas persegi panjang ABCD? (1) Keliling persegi panjang ABCD adalah 28 cm. (2) Panjang sisi AB = 8 cm dan BC = 6 cm.",
      "o": [
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
        "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
        "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.",
        "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan."
      ],
      "a": 1,
      "e": "Kunci B. (1) saja: p + l = 14 bisa (8×6=48) atau (9×5=45), belum tunggal. (2) saja: langsung dapat luas = 8 × 6 = 48 cm² (cukup).",
      "_tiu674": 1
    },
    {
      "q": "Berapakah nilai dari 2x + 4y? (1) x + 2y = 11. (2) x - y = 5.",
      "o": [
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
        "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
        "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.",
        "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan."
      ],
      "a": 0,
      "e": "Kunci A. (1) saja: 2x + 4y = 2(x + 2y) = 2(11) = 22 (langsung ketemu tanpa perlu cari x dan y!). (2) saja tidak cukup.",
      "_tiu674": 1
    },
    {
      "q": "Jika p dan q adalah bilangan real, apakah p > q? (1) p² > q². (2) q < 0.",
      "o": [
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
        "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
        "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.",
        "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan."
      ],
      "a": 4,
      "e": "Kunci E. Uji gabungan (1)+(2): jika p = 3 dan q = -1 -> p² > q² dan q < 0, hasilnya p > q (Ya). Jika p = -3 dan q = -1 -> p² > q² dan q < 0, hasilnya p < q (Tidak). Dua hasil berbeda, jadi keduanya tidak cukup.",
      "_tiu674": 1
    }
  ],
  "deret": [
    {
      "q": "Perhatikan deret 2-larik berikut: 3, 20, 6, 17, 12, 14, 24, 11, ... Dua bilangan selanjutnya adalah...",
      "o": [
        "48 dan 8",
        "36 dan 8",
        "48 dan 9",
        "42 dan 8",
        "36 dan 9"
      ],
      "a": 0,
      "e": "Kunci A. Larik ganjil ×2: 3 -> 6 -> 12 -> 24 -> 48. Larik genap -3: 20 -> 17 -> 14 -> 11 -> 8.",
      "_tiu674": 1
    },
    {
      "q": "Perhatikan deret bertingkat berikut: 5, 8, 14, 23, 35, 50, ... Bilangan berikutnya adalah...",
      "o": [
        "65",
        "68",
        "66",
        "70",
        "72"
      ],
      "a": 1,
      "e": "Kunci B. Selisih bertingkat: +3, +6, +9, +12, +15, maka berikutnya +18 -> 50 + 18 = 68.",
      "_tiu674": 1
    },
    {
      "q": "Perhatikan deret Fibonacci modifikasi berikut: 2, 3, 6, 10, 17, 28, ... Bilangan berikutnya adalah...",
      "o": [
        "44",
        "45",
        "46",
        "47",
        "48"
      ],
      "a": 2,
      "e": "Kunci C. Pola suku = jumlah 2 suku sebelumnya + 1: 2+3+1=6, 3+6+1=10, 6+10+1=17, 10+17+1=28, 17+28+1=46.",
      "_tiu674": 1
    },
    {
      "q": "Perhatikan deret huruf berikut: B, E, I, N, ... Huruf selanjutnya adalah...",
      "o": [
        "S",
        "V",
        "U",
        "T",
        "W"
      ],
      "a": 3,
      "e": "Kunci D. Konversi angka: B(2), E(5), I(9), N(14). Selisih +3, +4, +5, berikutnya +6 -> 14 + 6 = 20 = T.",
      "_tiu674": 1
    },
    {
      "q": "Perhatikan deret 2-larik huruf berikut: A, Z, C, X, F, U, J, ... Dua huruf selanjutnya adalah...",
      "o": [
        "Q dan M",
        "R dan O",
        "Q dan N",
        "P dan O",
        "Q dan O"
      ],
      "a": 4,
      "e": "Kunci E. Larik ganjil: A(1) +2 C(3) +3 F(6) +4 J(10) +5 O(15). Larik genap: Z(26) -2 X(24) -3 U(21) -4 Q(17). Jadi Q dan O.",
      "_tiu674": 1
    },
    {
      "q": "Nilai x pada deret 1, 4, 10, 22, 46, x adalah...",
      "o": [
        "94",
        "92",
        "90",
        "96",
        "98"
      ],
      "a": 0,
      "e": "Kunci A. Pola ×2 + 2: 1×2+2=4, 4×2+2=10, 10×2+2=22, 22×2+2=46, 46×2+2=94.",
      "_tiu674": 1
    },
    {
      "q": "Perhatikan deret: 100, 99, 95, 86, 70, ... Bilangan selanjutnya adalah...",
      "o": [
        "46",
        "45",
        "48",
        "50",
        "54"
      ],
      "a": 1,
      "e": "Kunci B. Selisih kuadrat negatif: -1², -2², -3², -4² (-1, -4, -9, -16), berikutnya -5² (-25) -> 70 - 25 = 45.",
      "_tiu674": 1
    },
    {
      "q": "Perhatikan deret: 2, 5, 11, 20, 32, 47, ... Bilangan berikutnya adalah...",
      "o": [
        "62",
        "64",
        "65",
        "66",
        "68"
      ],
      "a": 2,
      "e": "Kunci C. Selisih: +3, +6, +9, +12, +15, berikutnya +18 -> 47 + 18 = 65.",
      "_tiu674": 1
    },
    {
      "q": "Perhatikan deret 3-larik berikut: 4, 7, 10, 8, 10, 9, 12, 13, 8, ... Tiga bilangan berikutnya adalah...",
      "o": [
        "16, 16, 6",
        "16, 15, 7",
        "15, 16, 7",
        "16, 16, 7",
        "14, 16, 7"
      ],
      "a": 3,
      "e": "Kunci D. Larik 1 (+4): 4, 8, 12, 16. Larik 2 (+3): 7, 10, 13, 16. Larik 3 (-1): 10, 9, 8, 7.",
      "_tiu674": 1
    },
    {
      "q": "Perhatikan deret: 3, 4, 8, 17, 33, 58, ... Bilangan berikutnya adalah...",
      "o": [
        "89",
        "92",
        "98",
        "96",
        "94"
      ],
      "a": 4,
      "e": "Kunci E. Selisih kuadrat: +1², +2², +3², +4², +5² (+1, +4, +9, +16, +25), berikutnya +6² (+36) -> 58 + 36 = 94.",
      "_tiu674": 1
    },
    {
      "q": "Perhatikan deret pecahan: 1/2, 3/4, 5/8, 7/16, 9/32, ... Suku berikutnya adalah...",
      "o": [
        "11/64",
        "11/48",
        "10/64",
        "13/64",
        "11/36"
      ],
      "a": 0,
      "e": "Kunci A. Pembilang +2 (1, 3, 5, 7, 9, 11); penyebut ×2 (2, 4, 8, 16, 32, 64) -> 11/64.",
      "_tiu674": 1
    },
    {
      "q": "Perhatikan deret huruf: D, G, J, M, P, ... Huruf selanjutnya adalah...",
      "o": [
        "R",
        "S",
        "T",
        "U",
        "V"
      ],
      "a": 1,
      "e": "Kunci B. Pola +3: D(4), G(7), J(10), M(13), P(16), berikutnya 16 + 3 = 19 = S.",
      "_tiu674": 1
    },
    {
      "q": "Perhatikan deret: 1, 2, 6, 24, 120, ... Bilangan berikutnya adalah...",
      "o": [
        "240",
        "480",
        "720",
        "600",
        "840"
      ],
      "a": 2,
      "e": "Kunci C. Pola faktorial (×2, ×3, ×4, ×5, ×6): 120 × 6 = 720.",
      "_tiu674": 1
    },
    {
      "q": "Perhatikan deret: 64, 32, 36, 18, 22, 11, ... Bilangan berikutnya adalah...",
      "o": [
        "13",
        "14",
        "16",
        "15",
        "22"
      ],
      "a": 3,
      "e": "Kunci D. Pola selang-seling :2 lalu +4: 64:2=32, 32+4=36, 36:2=18, 18+4=22, 22:2=11, 11+4=15.",
      "_tiu674": 1
    },
    {
      "q": "Perhatikan deret: 7, 10, 9, 12, 11, 14, 13, ... Dua bilangan selanjutnya adalah...",
      "o": [
        "17 dan 16",
        "15 dan 16",
        "16 dan 17",
        "15 dan 18",
        "16 dan 15"
      ],
      "a": 4,
      "e": "Kunci E. Pola +3, -1 berulang: 13 + 3 = 16, lalu 16 - 1 = 15.",
      "_tiu674": 1
    }
  ],
  "ctabel": [
    {
      "q": "Perhatikan tabel jumlah permohonan izin digital di Dinas X:<div class=\"tbw\"><table class=\"tb\"><thead><tr><th>Bulan</th><th>Masuk</th><th>Selesai</th></tr></thead><tbody><tr><td>Jan</td><td>200</td><td>180</td></tr><tr><td>Feb</td><td>250</td><td>225</td></tr><tr><td>Mar</td><td>300</td><td>255</td></tr><tr><td>Apr</td><td>240</td><td>228</td></tr></tbody></table></div>Persentase penyelesaian tertinggi terjadi pada bulan...",
      "o": [
        "April",
        "Februari",
        "Maret",
        "Januari",
        "Januari dan Februari sama"
      ],
      "a": 0,
      "e": "Kunci A. Jan = 180/200 = 90%; Feb = 225/250 = 90%; Mar = 255/300 = 85%; Apr = 228/240 = 95% (tertinggi).",
      "_tiu674": 1
    },
    {
      "q": "Perhatikan data penjualan koperasi kantor:<div class=\"tbw\"><table class=\"tb\"><thead><tr><th>Tahun</th><th>Omzet (Juta)</th></tr></thead><tbody><tr><td>2023</td><td>80</td></tr><tr><td>2024</td><td>100</td></tr><tr><td>2025</td><td>125</td></tr><tr><td>2026</td><td>150</td></tr></tbody></table></div>Persentase kenaikan omzet terbesar terjadi pada periode...",
      "o": [
        "2023 ke 2024",
        "2023 ke 2024 dan 2024 ke 2025 sama",
        "2025 ke 2026",
        "2024 ke 2025",
        "Semua periode persentasenya sama"
      ],
      "a": 1,
      "e": "Kunci B. 2023->2024 = +20/80 = 25%; 2024->2025 = +25/100 = 25%; 2025->2026 = +25/125 = 20%. Jadi 2023-2024 dan 2024-2025 sama-sama tertinggi (25%).",
      "_tiu674": 1
    },
    {
      "q": "Perhatikan tabel nilai ujian dua kelas pelatihan:<div class=\"tbw\"><table class=\"tb\"><thead><tr><th>Kelas</th><th>Jumlah Peserta</th><th>Rata-rata</th></tr></thead><tbody><tr><td>A</td><td>20</td><td>75</td></tr><tr><td>B</td><td>30</td><td>85</td></tr></tbody></table></div>Rata-rata gabungan seluruh peserta adalah...",
      "o": [
        "79",
        "80",
        "81",
        "82",
        "83"
      ],
      "a": 2,
      "e": "Kunci C. Total nilai = (20×75) + (30×85) = 1500 + 2550 = 4050. Total peserta = 50 -> rata-rata = 4050 / 50 = 81.",
      "_tiu674": 1
    },
    {
      "q": "Perhatikan tabel realisasi anggaran (dalam miliar rupiah):<div class=\"tbw\"><table class=\"tb\"><thead><tr><th>Unit</th><th>Pagu</th><th>Realisasi</th></tr></thead><tbody><tr><td>Bidang 1</td><td>40</td><td>36</td></tr><tr><td>Bidang 2</td><td>50</td><td>42</td></tr><tr><td>Bidang 3</td><td>60</td><td>54</td></tr><tr><td>Bidang 4</td><td>25</td><td>23</td></tr></tbody></table></div>Bidang dengan sisa anggaran (rupiah) paling besar adalah...",
      "o": [
        "Bidang 1",
        "Bidang 4",
        "Bidang 3",
        "Bidang 2",
        "Bidang 2 dan 3 sama"
      ],
      "a": 3,
      "e": "Kunci D. Sisa rupiah: B1 = 4M, B2 = 8M (terbesar), B3 = 6M, B4 = 2M. Hati-hati jangan tertukar dengan persentase!",
      "_tiu674": 1
    },
    {
      "q": "Perhatikan tabel produksi beras desa (ton):<div class=\"tbw\"><table class=\"tb\"><thead><tr><th>Desa</th><th>2025</th><th>2026</th></tr></thead><tbody><tr><td>Maju</td><td>120</td><td>150</td></tr><tr><td>Makmur</td><td>200</td><td>240</td></tr><tr><td>Sejahtera</td><td>80</td><td>104</td></tr></tbody></table></div>Desa dengan persentase pertumbuhan produksi tertinggi adalah...",
      "o": [
        "Desa Maju (25%)",
        "Desa Makmur (20%)",
        "Tidak dapat ditentukan",
        "Desa Maju dan Makmur sama",
        "Desa Sejahtera (30%)"
      ],
      "a": 4,
      "e": "Kunci E. Maju = 30/120 = 25%; Makmur = 40/200 = 20%; Sejahtera = 24/80 = 30% (tertinggi).",
      "_tiu674": 1
    },
    {
      "q": "Perhatikan data pengunjung perpustakaan daerah:<div class=\"tbw\"><table class=\"tb\"><thead><tr><th>Hari</th><th>Pagi</th><th>Siang</th></tr></thead><tbody><tr><td>Senin</td><td>45</td><td>55</td></tr><tr><td>Selasa</td><td>60</td><td>40</td></tr><tr><td>Rabu</td><td>50</td><td>70</td></tr><tr><td>Kamis</td><td>40</td><td>60</td></tr></tbody></table></div>Rasio total pengunjung pagi terhadap total pengunjung siang selama 4 hari tersebut adalah...",
      "o": [
        "13 : 15",
        "15 : 13",
        "39 : 45",
        "19 : 22",
        "4 : 5"
      ],
      "a": 0,
      "e": "Kunci A. Total Pagi = 45+60+50+40 = 195. Total Siang = 55+40+70+60 = 225. Bagi 15 -> 195:225 = 13 : 15.",
      "_tiu674": 1
    },
    {
      "q": "Perhatikan data kelulusan Passing Grade 4 kelompok belajar:<div class=\"tbw\"><table class=\"tb\"><thead><tr><th>Kelompok</th><th>Peserta</th><th>Lulus PG</th></tr></thead><tbody><tr><td>K1</td><td>40</td><td>28</td></tr><tr><td>K2</td><td>50</td><td>36</td></tr><tr><td>K3</td><td>25</td><td>19</td></tr><tr><td>K4</td><td>60</td><td>42</td></tr></tbody></table></div>Kelompok dengan tingkat kelulusan PG tertinggi adalah...",
      "o": [
        "K1",
        "K3",
        "K2",
        "K4",
        "K1 dan K4 sama"
      ],
      "a": 1,
      "e": "Kunci B. K1 = 28/40 = 70%; K2 = 36/50 = 72%; K3 = 19/25 = 76% (tertinggi); K4 = 42/60 = 70%.",
      "_tiu674": 1
    },
    {
      "q": "Perhatikan tabel jam belajar mingguan 5 peserta:<div class=\"tbw\"><table class=\"tb\"><thead><tr><th>Nama</th><th>Jam/Minggu</th></tr></thead><tbody><tr><td>Adi</td><td>12</td></tr><tr><td>Budi</td><td>18</td></tr><tr><td>Citra</td><td>15</td></tr><tr><td>Dina</td><td>21</td></tr><tr><td>Eko</td><td>14</td></tr></tbody></table></div>Selisih antara rata-rata jam belajar dan median data tersebut adalah...",
      "o": [
        "0 jam",
        "1,5 jam",
        "1 jam",
        "2 jam",
        "3 jam"
      ],
      "a": 2,
      "e": "Kunci C. Urutkan: 12, 14, 15, 18, 21 -> Median = 15. Rata-rata = (12+14+15+18+21)/5 = 80/5 = 16. Selisih = 16 - 15 = 1 jam.",
      "_tiu674": 1
    },
    {
      "q": "Perhatikan tabel tarif pengiriman dokumen:<div class=\"tbw\"><table class=\"tb\"><thead><tr><th>Berat</th><th>Layanan Reguler</th><th>Layanan Kilat</th></tr></thead><tbody><tr><td>1 kg</td><td>Rp12.000</td><td>Rp20.000</td></tr><tr><td>2 kg</td><td>Rp22.000</td><td>Rp36.000</td></tr><tr><td>3 kg</td><td>Rp32.000</td><td>Rp52.000</td></tr></tbody></table></div>Jika pola kenaikan linear tetap, selisih harga Kilat dan Reguler untuk berat 5 kg adalah...",
      "o": [
        "Rp24.000",
        "Rp28.000",
        "Rp36.000",
        "Rp32.000",
        "Rp40.000"
      ],
      "a": 3,
      "e": "Kunci D. Reguler (+10rb/kg): 5 kg = 52.000. Kilat (+16rb/kg): 5 kg = 84.000. Selisih = 84.000 - 52.000 = Rp32.000 (atau selisih awal 8rb + 4×6rb = 32rb).",
      "_tiu674": 1
    },
    {
      "q": "Perhatikan komposisi pegawai instansi Z:<div class=\"tbw\"><table class=\"tb\"><thead><tr><th>Pendidikan</th><th>Jumlah</th></tr></thead><tbody><tr><td>D3</td><td>36</td></tr><tr><td>S1</td><td>108</td></tr><tr><td>S2</td><td>36</td></tr></tbody></table></div>Jika disajikan dalam diagram lingkaran, besar sudut pusat untuk lulusan S1 adalah...",
      "o": [
        "180°",
        "200°",
        "240°",
        "225°",
        "216°"
      ],
      "a": 4,
      "e": "Kunci E. Total pegawai = 36 + 108 + 36 = 180. Sudut S1 = (108 / 180) × 360° = 108 × 2 = 216°.",
      "_tiu674": 1
    },
    {
      "q": "Perhatikan tabel biaya operasional bulanan (juta rupiah):<div class=\"tbw\"><table class=\"tb\"><thead><tr><th>Pos</th><th>Jan</th><th>Feb</th></tr></thead><tbody><tr><td>Listrik</td><td>15</td><td>12</td></tr><tr><td>ATK</td><td>10</td><td>12</td></tr><tr><td>Internet</td><td>5</td><td>6</td></tr></tbody></table></div>Perubahan total biaya operasional dari Januari ke Februari adalah...",
      "o": [
        "Tetap (0%)",
        "Turun 5%",
        "Naik 5%",
        "Turun 10%",
        "Naik 10%"
      ],
      "a": 0,
      "e": "Kunci A. Total Jan = 15 + 10 + 5 = 30 juta. Total Feb = 12 + 12 + 6 = 30 juta. Jadi tetap (0%).",
      "_tiu674": 1
    },
    {
      "q": "Perhatikan tabel skor bobot seleksi akhir (SKD 40%, SKB 60%):<div class=\"tbw\"><table class=\"tb\"><thead><tr><th>Peserta</th><th>Skor SKD (skala 100)</th><th>Skor SKB (skala 100)</th></tr></thead><tbody><tr><td>Rani</td><td>80</td><td>75</td></tr><tr><td>Sari</td><td>70</td><td>85</td></tr></tbody></table></div>Selisih nilai akhir Sari dan Rani adalah...",
      "o": [
        "Sari unggul 1 poin",
        "Sari unggul 2 poin",
        "Rani unggul 2 poin",
        "Nilai akhir keduanya sama",
        "Sari unggul 5 poin"
      ],
      "a": 1,
      "e": "Kunci B. Rani = 0,4(80) + 0,6(75) = 32 + 45 = 77. Sari = 0,4(70) + 0,6(85) = 28 + 51 = 79. Sari unggul 2 poin.",
      "_tiu674": 1
    },
    {
      "q": "Perhatikan data konsumsi BBM mobil dinas:<div class=\"tbw\"><table class=\"tb\"><thead><tr><th>Mobil</th><th>Jarak (km)</th><th>BBM (liter)</th></tr></thead><tbody><tr><td>A</td><td>180</td><td>12</td></tr><tr><td>B</td><td>240</td><td>15</td></tr><tr><td>C</td><td>150</td><td>10</td></tr><tr><td>D</td><td>210</td><td>15</td></tr></tbody></table></div>Mobil dinas yang paling irit bahan bakar adalah...",
      "o": [
        "Mobil A",
        "Mobil C",
        "Mobil B",
        "Mobil D",
        "Mobil A dan C sama"
      ],
      "a": 2,
      "e": "Kunci C. Efisiensi (km/L): A = 180/12 = 15; B = 240/15 = 16 (paling irit); C = 150/10 = 15; D = 210/15 = 14.",
      "_tiu674": 1
    },
    {
      "q": "Perhatikan data pengaduan masyarakat triwulan I:<div class=\"tbw\"><table class=\"tb\"><thead><tr><th>Kanal</th><th>Masuk</th><th>Tuntas</th></tr></thead><tbody><tr><td>Aplikasi</td><td>120</td><td>108</td></tr><tr><td>Loket</td><td>80</td><td>64</td></tr><tr><td>Telepon</td><td>50</td><td>38</td></tr></tbody></table></div>Persentase ketuntasan total seluruh kanal adalah...",
      "o": [
        "80%",
        "82%",
        "85%",
        "84%",
        "86%"
      ],
      "a": 3,
      "e": "Kunci D. Total masuk = 120+80+50 = 250. Total tuntas = 108+64+38 = 210. Persentase = (210/250) × 100% = 84%.",
      "_tiu674": 1
    },
    {
      "q": "Perhatikan tabel harga 2 paket alat tulis:<div class=\"tbw\"><table class=\"tb\"><thead><tr><th>Paket</th><th>Isi</th><th>Harga</th></tr></thead><tbody><tr><td>Hemat</td><td>4 buku + 2 pulpen</td><td>Rp28.000</td></tr><tr><td>Super</td><td>6 buku + 2 pulpen</td><td>Rp38.000</td></tr></tbody></table></div>Harga 1 buah pulpen pada paket tersebut adalah...",
      "o": [
        "Rp3.000",
        "Rp7.000",
        "Rp5.000",
        "Rp6.000",
        "Rp4.000"
      ],
      "a": 4,
      "e": "Kunci E. Selisih 2 paket = 2 buku = Rp10.000 -> 1 buku = Rp5.000. Substitusi ke Hemat: 4(5000) + 2 pulpen = 28.000 -> 2 pulpen = 8.000 -> 1 pulpen = Rp4.000.",
      "_tiu674": 1
    }
  ],
  "analitis": [
    {
      "q": "Enam pegawai (A, B, C, D, E, F) duduk melingkar menghadap meja bundar. A berhadapan dengan D. B duduk tepat di sebelah kanan A. E duduk tepat di sebelah kiri D. C tidak mau duduk bersebelahan dengan B. Siapakah yang duduk tepat di antara B dan D?",
      "o": [
        "F",
        "C",
        "E",
        "A",
        "C atau F"
      ],
      "a": 0,
      "e": "Kunci A. Urutan melingkar searah kanan dari A: A - B - (kursi 3) - D - E - (kursi 6). Karena C tidak boleh di sebelah B, maka C di kursi 6 (antara E dan A), sehingga F duduk di kursi 3 (antara B dan D).",
      "_tiu674": 1
    },
    {
      "q": "Enam berkas (P, Q, R, S, T, U) harus diverifikasi berurutan dari ke-1 sampai ke-6. P harus sebelum Q. R tepat setelah S. T berada di urutan ke-4. U di urutan paling akhir (ke-6). Jika Q berada di urutan ke-5, maka berkas yang berada di urutan ke-1 adalah...",
      "o": [
        "P",
        "P atau S",
        "S",
        "R",
        "Q"
      ],
      "a": 1,
      "e": "Kunci B. Posisi tetap: _ , _ , _ , T(4), Q(5), U(6). Sisa kursi 1-3 diisi P dan pasangan berurutan (S-R). Bisa P-S-R (ke-1 = P) atau S-R-P (ke-1 = S). Jadi P atau S.",
      "_tiu674": 1
    },
    {
      "q": "Dalam lomba lari 6 peserta (Andi, Beni, Ciko, Dodi, Eko, Fajar): Andi lebih cepat dari Beni tetapi lebih lambat dari Ciko. Dodi lebih cepat dari Eko tetapi lebih lambat dari Beni. Fajar paling cepat. Urutan dari tercepat ke terlambat adalah...",
      "o": [
        "Ciko, Fajar, Andi, Beni, Dodi, Eko",
        "Fajar, Andi, Ciko, Beni, Dodi, Eko",
        "Fajar, Ciko, Andi, Beni, Dodi, Eko",
        "Fajar, Ciko, Beni, Andi, Dodi, Eko",
        "Fajar, Ciko, Andi, Dodi, Beni, Eko"
      ],
      "a": 2,
      "e": "Kunci C. Rantai kecepatan: Fajar > Ciko > Andi > Beni > Dodi > Eko.",
      "_tiu674": 1
    },
    {
      "q": "Jadwal piket Senin sampai Jumat diisi oleh 5 pegawai (K, L, M, N, O), masing-masing 1 hari. K piket tepat sebelum L. M tidak boleh hari Senin atau Jumat. N piket hari Rabu. Jika O piket hari Jumat, siapakah yang piket hari Kamis?",
      "o": [
        "K",
        "L",
        "N",
        "M",
        "O"
      ],
      "a": 3,
      "e": "Kunci D. Rabu = N, Jumat = O. Pasangan berurutan (K-L) hanya muat di Senin-Selasa (karena Rabu terisi N). Maka sisa Kamis pasti diisi M.",
      "_tiu674": 1
    },
    {
      "q": "Lima kota (A, B, C, D, E) terletak di sepanjang jalan lurus. Jarak A-B = 10 km, B-C = 15 km. D terletak tepat di tengah antara A dan C (urutan A-B-C). Jika E terletak 5 km di sebelah kanan C, jarak D ke E adalah...",
      "o": [
        "15 km",
        "25 km",
        "20 km",
        "22,5 km",
        "17,5 km"
      ],
      "a": 4,
      "e": "Kunci E. Koordinat: A=0, B=10, C=25. Tengah A-C -> D = 12,5. E = 25 + 5 = 30. Jarak D ke E = 30 - 12,5 = 17,5 km.",
      "_tiu674": 1
    },
    {
      "q": "Empat tim (P, Q, R, S) menempati lantai 1 sampai 4. Tim Q berada dua lantai di atas Tim P. Tim R berada di lantai 4. Lantai berapakah yang ditempati Tim S?",
      "o": [
        "Lantai 2",
        "Lantai 1",
        "Lantai 3",
        "Lantai 4",
        "Lantai 1 atau 3"
      ],
      "a": 0,
      "e": "Kunci A. R di lantai 4, sehingga pasangan (P,Q) berjarak 2 lantai hanya bisa P=1 dan Q=3. Lantai tersisa adalah lantai 2 untuk Tim S.",
      "_tiu674": 1
    },
    {
      "q": "Lima agenda rapat (Anggaran, SDM, IT, Hukum, Humas) disusun berurutan ke-1 sampai ke-5. Anggaran tepat sebelum SDM. IT berada di urutan ke-3. Hukum harus sebelum IT. Humas tidak boleh di urutan ke-1. Agenda yang berada di urutan ke-5 adalah...",
      "o": [
        "Anggaran",
        "SDM",
        "Hukum",
        "Humas",
        "IT"
      ],
      "a": 1,
      "e": "Kunci B. Urutan 3 = IT. Hukum sebelum IT dan Humas tak boleh ke-1, sementara (Anggaran-SDM) harus bersebelahan. Jika Anggaran-SDM di 1-2 maka Hukum tak bisa sebelum IT. Jadi Hukum=1, Humas=2, IT=3, Anggaran=4, SDM=5.",
      "_tiu674": 1
    },
    {
      "q": "Tujuh peserta wawancara (A, B, C, D, E, F, G) antre satu baris. D di urutan tengah (ke-4). A tepat di depan B. E di urutan paling depan (ke-1). G di urutan paling belakang (ke-7). C tepat di belakang D. Di urutan ke berapakah F?",
      "o": [
        "Ke-2",
        "Ke-3",
        "Ke-6",
        "Ke-5",
        "Ke-2 atau ke-6"
      ],
      "a": 2,
      "e": "Kunci C. Posisi tetap: E(1), _(2), _(3), D(4), C(5), _(6), G(7). Pasangan berurutan (A-B) hanya muat di kursi 2-3. Maka kursi tersisa ke-6 pasti F.",
      "_tiu674": 1
    },
    {
      "q": "Tiga orang (Rina, Sinta, Tono) masing-masing memilih satu bidang berbeda: TWK, TIU, atau TKP. Rina tidak memilih TIU. Sinta memilih TKP. Bidang yang dipilih Tono adalah...",
      "o": [
        "TWK",
        "TWK atau TIU",
        "TKP",
        "TIU",
        "Tidak dapat ditentukan"
      ],
      "a": 3,
      "e": "Kunci D. Sinta = TKP. Sisa TWK & TIU untuk Rina dan Tono. Karena Rina bukan TIU -> Rina = TWK, maka Tono = TIU.",
      "_tiu674": 1
    },
    {
      "q": "Dalam sebuah panitia, 4 dari 6 calon (A, B, C, D, E, F) harus dipilih. Jika A dipilih maka B wajib dipilih. C dan D tidak boleh dipilih bersamaan. Jika E tidak dipilih maka F wajib dipilih. Bila D dan E keduanya TIDAK dipilih, siapa saja yang pasti terpilih?",
      "o": [
        "A, B, C, E",
        "A, B, D, F",
        "A, C, E, F",
        "B, C, D, F",
        "A, B, C, F"
      ],
      "a": 4,
      "e": "Kunci E. Dari 6 orang, D dan E tidak dipilih -> tersisa tepat 4 orang (A, B, C, F) yang semuanya wajib dipilih. Cek syarat: A&B ikut (ok), C tanpa D (ok), E tak ikut -> F ikut (ok).",
      "_tiu674": 1
    },
    {
      "q": "Enam loket layanan (1 sampai 6) berjajar dari kiri ke kanan. Loket Lansia di nomor 1. Loket Pengaduan tepat di sebelah kanan Loket KTP. Loket Paspor di nomor 6. Loket UMKM berada di antara Loket KTP dan Loket Paspor? Tidak, Loket UMKM di nomor 2. Maka Loket Pengaduan berada di nomor...",
      "o": [
        "4 atau 5",
        "4",
        "5",
        "3",
        "3 atau 4"
      ],
      "a": 0,
      "e": "Kunci A. Tetap: 1=Lansia, 2=UMKM, 6=Paspor. Sisa kursi 3, 4, 5 untuk pasangan (KTP-Pengaduan) dan 1 loket lain. KTP-Pengaduan bisa di (3,4) atau (4,5) -> Pengaduan di 4 atau 5.",
      "_tiu674": 1
    },
    {
      "q": "Lima pegawai (V, W, X, Y, Z) memiliki skor Tryout berbeda. Skor V lebih tinggi dari W tetapi lebih rendah dari X. Skor Y paling tinggi. Skor Z lebih tinggi dari V tetapi lebih rendah dari X. Pegawai dengan skor tertinggi ke-3 adalah...",
      "o": [
        "V",
        "Z",
        "X",
        "Y",
        "W"
      ],
      "a": 1,
      "e": "Kunci B. Urutan skor tertinggi ke terendah: Y(1) > X(2) > Z(3) > V(4) > W(5). Jadi peringkat ke-3 adalah Z.",
      "_tiu674": 1
    },
    {
      "q": "Empat shift jaga (Pagi, Siang, Sore, Malam) diisi oleh Arman, Bagus, Candra, dan Dedi. Bagus jaga shift Pagi. Candra jaga tepat setelah Arman. Dedi tidak bisa shift Malam. Siapakah yang jaga shift Malam?",
      "o": [
        "Arman",
        "Bagus",
        "Candra",
        "Dedi",
        "Arman atau Dedi"
      ],
      "a": 2,
      "e": "Kunci C. Pagi = Bagus. Sisa Siang, Sore, Malam. Dedi tak bisa Malam -> jika Arman=Siang, Candra=Sore maka Dedi terpaksa Malam (salah). Jadi Dedi=Siang, Arman=Sore, dan Candra=Malam.",
      "_tiu674": 1
    },
    {
      "q": "Enam buku (Pancasila, UUD, NKRI, TIU, TKP, EYD) disusun bertumpuk dari bawah (1) ke atas (6). UUD paling bawah. TKP tepat di atas TIU. EYD di posisi ke-6. Pancasila di posisi ke-2. Buku apakah yang mungkin berada di posisi ke-5?",
      "o": [
        "TIU",
        "TKP",
        "NKRI",
        "TKP atau NKRI",
        "Pancasila"
      ],
      "a": 3,
      "e": "Kunci D. Tetap: 1=UUD, 2=Pancasila, 6=EYD. Sisa 3, 4, 5 untuk (TIU-TKP) dan NKRI. Bisa (3=TIU, 4=TKP, 5=NKRI) atau (3=NKRI, 4=TIU, 5=TKP). Jadi posisi 5 bisa TKP atau NKRI.",
      "_tiu674": 1
    },
    {
      "q": "Lima pelamar (P, Q, R, S, T) diwawancara berurutan. P sebelum Q, tetapi setelah R. S paling akhir. T tepat sebelum R. Urutan wawancara yang benar dari pertama sampai terakhir adalah...",
      "o": [
        "R, P, T, Q, S",
        "R, T, P, Q, S",
        "T, P, R, Q, S",
        "T, R, Q, P, S",
        "T, R, P, Q, S"
      ],
      "a": 4,
      "e": "Kunci E. T tepat sebelum R (T-R). P setelah R dan sebelum Q (R-P-Q). S paling akhir -> T, R, P, Q, S.",
      "_tiu674": 1
    }
  ]
};
    Object.keys(BANK).forEach(function (id) {
      if (!Array.isArray(QZ[id])) QZ[id] = [];
      BANK[id].forEach(function (item) {
        if (!QZ[id].some(function (ex) { return ex && ex.q === item.q; })) QZ[id].push(item);
      });
    });
  } catch (e) {}
})();
