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
        ),
        mkQ(
          "Seorang pedagang membeli 20 kg jeruk seharga Rp300.000. Jika 2 kg rusak dan sisanya dijual Rp20.000/kg, persentase keuntungan pedagang tersebut adalah...",
          ["15%", "18%", "20%", "22%", "25%"],
          2,
          "Kunci C. Trik 15 detik: Sisa layak jual = 18 kg -> omzet = 18 x 20.000 = Rp360.000. Untung = Rp60.000 dari modal Rp300.000 -> 60/300 = 1/5 = 20%."
        ),
        mkQ(
          "Jarak kota P ke Q adalah 180 km. Bus berangkat pukul 07.15 dengan kecepatan rata-rata 60 km/jam dan berhenti istirahat 25 menit. Bus tiba di kota Q pada pukul...",
          ["10.15", "10.30", "10.40", "10.45", "11.00"],
          2,
          "Kunci C. Trik 15 detik: Waktu tempuh murni = 180 / 60 = 3 jam. Tambah istirahat 25 menit -> 07.15 + 3 jam 25 menit = 10.40."
        ),
        mkQ(
          "Perbandingan kelereng Andi, Budi, dan Candra adalah 2 : 3 : 5. Jika jumlah kelereng Andi dan Candra 42 butir, maka banyak kelereng Budi adalah...",
          ["15 butir", "18 butir", "21 butir", "24 butir", "27 butir"],
          1,
          "Kunci B. Trik 15 detik: Bagian A + C = 2 + 5 = 7 bagian = 42 -> 1 bagian = 6. Maka Budi (3 bagian) = 3 x 6 = 18 butir."
        ),
        mkQ(
          "Sebuah bak mandi diisi penuh oleh kran A saja dalam 6 jam dan oleh kran B saja dalam 3 jam. Jika kedua kran dibuka bersamaan, bak penuh dalam...",
          ["1,5 jam", "2 jam", "2,5 jam", "3 jam", "4,5 jam"],
          1,
          "Kunci B. Trik 15 detik: Rumus kerja bersama = (A x B) / (A + B) = (6 x 3) / (6 + 3) = 18 / 9 = 2 jam."
        ),
        mkQ(
          "Jika 62,5% dari suatu bilangan adalah 150, maka 25% dari bilangan tersebut adalah...",
          ["45", "50", "55", "60", "65"],
          3,
          "Kunci D. Trik 15 detik: 62,5% = 5/8, maka 5/8 x N = 150 -> N = 150 x 8 / 5 = 240. Lalu 25% (1/4) dari 240 = 60."
        ),
        mkQ(
          "Seseorang menabung Rp4.000.000 di bank dengan bunga tunggal 6% per tahun. Besar bunga yang diperoleh setelah 9 bulan adalah...",
          ["Rp150.000", "Rp160.000", "Rp180.000", "Rp200.000", "Rp240.000"],
          2,
          "Kunci C. Trik 15 detik: Bunga 1 tahun = 6% x 4.000.000 = Rp240.000. Karena 9 bulan = 3/4 tahun -> 3/4 x 240.000 = Rp180.000."
        ),
        mkQ(
          "Sebuah peta berskala 1 : 250.000 menunjukkan jarak dua kantor 6 cm. Jarak sebenarnya kedua kantor tersebut adalah...",
          ["12 km", "15 km", "18 km", "20 km", "25 km"],
          1,
          "Kunci B. Trik 15 detik: Coret 5 nol pada skala (ubah cm ke km): 250.000 cm = 2,5 km per cm. Maka 6 x 2,5 km = 15 km."
        ),
        mkQ(
          "Suatu kelas terdiri atas 20 siswa putra (rata-rata 72) dan 30 siswa putri (rata-rata 82). Rata-rata nilai seluruh kelas adalah...",
          ["76", "77", "78", "79", "80"],
          2,
          "Kunci C. Trik 15 detik: Rasio putra : putri = 2 : 3. Selisih nilai = 82 - 72 = 10. Geser dari 72 sebesar (3/5) x 10 = +6 -> 72 + 6 = 78."
        ),
        mkQ(
          "Pekerjaan mengetik 1 dokumen selesai dalam 40 menit oleh 1 staf. Jika ada 6 dokumen serupa dikerjakan bersamaan oleh 4 staf berkecepatan sama, waktu yang dibutuhkan adalah...",
          ["45 menit", "50 menit", "60 menit", "75 menit", "80 menit"],
          2,
          "Kunci C. Trik 15 detik: Total beban = 6 x 40 = 240 menit-staf. Dibagi 4 staf = 240 / 4 = 60 menit."
        ),
        mkQ(
          "Perhatikan nilai P = 12,5% x 640 dan Q = 3/5 x 135. Hubungan yang tepat antara P dan Q adalah...",
          ["P > Q", "P < Q", "P = Q", "P = Q + 10", "Tidak dapat ditentukan"],
          1,
          "Kunci B. Trik 15 detik: 12,5% = 1/8 -> P = 640 / 8 = 80. Q = 3 x (135 / 5) = 3 x 27 = 81. Maka P < Q."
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
        ),
        mkQ(
          "Semua peserta diklat wajib membawa laptop. Sebagian pegawai bidang keuangan adalah peserta diklat. Simpulan yang sah adalah...",
          [
            "Semua pegawai bidang keuangan wajib membawa laptop",
            "Sebagian pegawai bidang keuangan wajib membawa laptop",
            "Tidak ada pegawai bidang keuangan yang membawa laptop",
            "Semua pemilik laptop adalah pegawai bidang keuangan",
            "Sebagian peserta diklat tidak wajib membawa laptop"
          ],
          1,
          "Kunci B. Langkah logika: Semua Diklat -> Laptop; Sebagian Keuangan = Diklat. Maka sebagian pegawai bidang keuangan pasti wajib membawa laptop."
        ),
        mkQ(
          "Jika server utama diperbarui, maka layanan daring lancar. Jika layanan daring lancar, maka antrean loket berkurang. Faktanya server utama diperbarui. Simpulan yang sah adalah...",
          [
            "Antrean loket pasti berkurang",
            "Antrean loket tetap panjang seperti biasa",
            "Layanan daring belum tentu lancar",
            "Server utama perlu diperbarui ulang",
            "Tidak ada hubungan dengan antrean loket"
          ],
          0,
          "Kunci A. Langkah logika: P -> Q dan Q -> R menghasilkan P -> R. Karena P terjadi (server diperbarui), maka R (antrean loket berkurang) pasti terjadi."
        ),
        mkQ(
          "Tidak ada pegawai honorer yang mendapat tunjangan jabatan struktural. Semua kepala seksi mendapat tunjangan jabatan struktural. Simpulan yang sah adalah...",
          [
            "Sebagian kepala seksi adalah pegawai honorer",
            "Tidak ada kepala seksi yang pegawai honorer",
            "Semua penerima tunjangan adalah kepala seksi",
            "Sebagian pegawai honorer adalah kepala seksi",
            "Semua pegawai tetap adalah kepala seksi"
          ],
          1,
          "Kunci B. Langkah logika: Kelompok Honorer dan Tunjangan terpisah total. Karena semua Kepala Seksi ada di dalam kelompok Tunjangan, mustahil ada Kepala Seksi yang Honorer."
        ),
        mkQ(
          "Pernyataan 'Jika rapat dimulai pukul 08.00, maka semua peserta hadir' ekuivalen secara logis dengan...",
          [
            "Jika semua peserta hadir, maka rapat dimulai pukul 08.00",
            "Rapat tidak dimulai pukul 08.00 atau semua peserta hadir",
            "Rapat dimulai pukul 08.00 dan ada peserta tidak hadir",
            "Jika rapat tidak dimulai pukul 08.00, peserta tidak hadir",
            "Semua peserta tidak hadir dan rapat dibatalkan"
          ],
          1,
          "Kunci B. Hukum ekuivalensi implikasi: (P -> Q) setara dengan (~P atau Q). Jadi setara dengan 'Rapat tidak dimulai pukul 08.00 atau semua peserta hadir'."
        ),
        mkQ(
          "Sebagian arsip penting sudah didigitalisasi. Semua arsip yang sudah didigitalisasi tersimpan di server cadangan. Simpulan yang pasti benar adalah...",
          [
            "Semua arsip penting tersimpan di server cadangan",
            "Sebagian arsip penting tersimpan di server cadangan",
            "Tidak ada arsip penting di server cadangan",
            "Semua isi server cadangan adalah arsip penting",
            "Sebagian arsip digital tidak ada di server cadangan"
          ],
          1,
          "Kunci B. Langkah logika: Sebagian Arsip Penting masuk kelompok Digital, dan semua Digital masuk Server Cadangan -> maka sebagian arsip penting pasti ada di server cadangan."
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
          "Lima pelari (A, B, C, D, E) finis berurutan tanpa seri. A finis tepat sebelum C. D finis paling akhir. B finis sebelum A, namun setelah E. Pelari yang finis di urutan kedua adalah...",
          ["A", "B", "C", "D", "E"],
          1,
          "Kunci B. Langkah logika: D = 5. Blok (A, C) berurutan. Karena E < B < A < C < D, urutan pasti adalah 1:E, 2:B, 3:A, 4:C, 5:D. Jadi urutan kedua = B."
        ),
        mkQ(
          "Jadwal piket Senin sampai Jumat diisi 5 pegawai (P, Q, R, S, T). R piket hari Rabu. P piket tepat sehari sebelum Q. T bukan di hari Senin. Hari piket pegawai S yang pasti adalah...",
          ["Senin", "Selasa", "Kamis", "Jumat", "Tidak pasti"],
          4,
          "Kunci E. Langkah logika: R = Rabu. Pasangan (P, Q) bisa di Senin-Selasa (maka T/S di Kamis-Jumat) atau Kamis-Jumat (maka S di Senin karena T bukan Senin). Jadi posisi S tidak tunggal."
        ),
        mkQ(
          "Empat kota (K, L, M, N) dihubungkan jalan satu arah: K -> L, L -> M, M -> N, dan K -> M. Banyak rute berbeda dari kota K menuju kota N adalah...",
          ["1 rute", "2 rute", "3 rute", "4 rute", "5 rute"],
          1,
          "Kunci B. Langkah logika: Rute 1 = K -> L -> M -> N; Rute 2 = K -> M -> N. Karena jalan satu arah, total ada tepat 2 rute berbeda."
        ),
        mkQ(
          "Nilai ujian lima peserta berbeda semua: Rina lebih tinggi dari Sinta. Tono lebih tinggi dari Rina, tetapi lebih rendah dari Udin. Wati lebih rendah dari Sinta. Peserta dengan nilai tertinggi ketiga adalah...",
          ["Rina", "Sinta", "Tono", "Udin", "Wati"],
          0,
          "Kunci A. Langkah logika: Urutkan dari tertinggi ke terendah: Udin > Tono > Rina > Sinta > Wati. Peringkat 3 = Rina."
        ),
        mkQ(
          "Tiga ruangan (1, 2, 3) diisi oleh Ani, Budi, dan Cici dengan warna cat Merah, Biru, Hijau. Ani tidak di ruang 1 dan ruangannya bukan Merah. Budi di ruang 3 bercat Biru. Warna cat ruangan Cici adalah...",
          ["Merah", "Biru", "Hijau", "Kuning", "Tidak pasti"],
          0,
          "Kunci A. Langkah logika: Budi = Ruang 3 (Biru). Ani bukan di Ruang 1 -> Ani pasti di Ruang 2. Sisa Ruang 1 = Cici. Karena Ani bukan Merah, Ani = Hijau, maka Cici = Merah."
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
