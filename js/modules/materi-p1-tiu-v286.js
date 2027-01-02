/* ==========================================================================
   Saku CPNS — P1 Materi TIU Upgrade (#31–#40, Figural, Verbal & Speed) (v286)
   #31 Framework "Jembatan Kalimat" Analogi Verbal (induktif, silo)
   #32 Bedah Penalaran Induktif & Kausalitas (induktif)
   #33 Checklist 6 Perubahan Figural Serial (figserial)
   #34 Strategi Penalaran Matriks 3x3 (figmatriks)
   #35 Panduan Figural Ketidaksamaan & Analogi (figanalogi)
   #36 Panduan Spasial 3D Jaring Kubus & Lipatan Kertas (figanalogi, figserial)
   #37 Trik Hitung Cepat Akar, Pangkat & Pecahan Bertingkat (hitung)
   #38 Peta Kapan Harus "Taksir" vs "Hitung Presisi" (hitung, ctabel)
   #39 Daftar 12 Jebakan Klasik TIU (cerita, banding)
   #40 Latihan Pemanasan Mental 60 Detik (hitung, deret)
   ========================================================================== */
(function () {
  "use strict";
  if (typeof MATERI === "undefined") return;
  function add(k, html) {
    if (MATERI[k] && MATERI[k].indexOf(html.slice(0, 48)) === -1) {
      MATERI[k] += html;
    }
  }

  /* ---- #31 & #32: Analogi Jembatan Kalimat + Penalaran Induktif (induktif) ---- */
  add("induktif",
    '<h4>Framework "Jembatan Kalimat" untuk Analogi Verbal (8 Relasi Utama)</h4>' +
    '<p>Jangan menebak analogi hanya dari kemiripan tema. Buat <b>1 kalimat penghubung yang ketat</b> lalu uji ke 5 opsi dengan arah yang persis sama:</p>' +
    '<div class="tbw"><table class="tb"><thead><tr><th>Jenis Relasi</th><th>Contoh Pasangan</th><th>Jembatan Kalimat</th></tr></thead><tbody>' +
    '<tr><td><b>1. Sebab - Akibat</b></td><td>Kemarau : Kekeringan</td><td>"A menyebabkan terjadinya B"</td></tr>' +
    '<tr><td><b>2. Alat - Fungsi</b></td><td>Termometer : Suhu</td><td>"A digunakan untuk mengukur B"</td></tr>' +
    '<tr><td><b>3. Bagian - Keseluruhan</b></td><td>Kelopak : Bunga</td><td>"A adalah bagian penyusun dari B"</td></tr>' +
    '<tr><td><b>4. Derajat Intensitas</b></td><td>Hangat : Panas</td><td>"B adalah tingkat lebih tinggi dari A"</td></tr>' +
    '<tr><td><b>5. Bahan - Produk</b></td><td>Kayu : Lemari</td><td>"B dibuat dari bahan baku A"</td></tr>' +
    '<tr><td><b>6. Profesi - Objek/Tempat</b></td><td>Hakim : Pengadilan</td><td>"A bekerja/bertugas di B"</td></tr>' +
    '<tr><td><b>7. Urutan Proses</b></td><td>Benih : Tunas</td><td>"A berkembang menjadi tahap berikutnya B"</td></tr>' +
    '<tr><td><b>8. Antonim Berjenjang</b></td><td>Cermat : Ceroboh</td><td>"A berlawanan sifat dengan B"</td></tr>' +
    '</tbody></table></div>' +

    '<h4>Bedah Penalaran Induktif &amp; Jebakan Kausalitas</h4>' +
    '<ul>' +
      '<li><b>Sampel kecil = kesimpulan "cenderung / kemungkinan":</b> Jika data hanya dari 3-5 instansi, langsung coret opsi yang memakai kata mutlak (<i>semua, pasti, selalu, tidak akan pernah</i>).</li>' +
      '<li><b>Korelasi ≠ Sebab-Akibat:</b> Dua hal yang naik bersamaan (mis. penjualan es krim &amp; jumlah pengunjung pantai) belum tentu saling menyebabkan; sering kali ada faktor ketiga (cuaca panas).</li>' +
      '<li><b>Cek arah bukti:</b> Kesimpulan induktif terkuat adalah yang <b>paling setia pada data</b> tanpa menambah asumsi baru dari luar teks.</li>' +
    '</ul>'
  );

  /* ---- #33: Checklist 6 Perubahan Figural Serial (figserial) ---- */
  add("figserial",
    '<h4>Checklist 6 Perubahan Figural Serial (Cek Berurutan dalam 20 Detik)</h4>' +
    '<ol>' +
      '<li><b>Rotasi (Putaran):</b> Cek arah jarum jam (CW) atau berlawanan (CCW), sudut 45°, 90°, atau 135° tiap langkah.</li>' +
      '<li><b>Pencerminan (Refleksi):</b> Apakah bentuk terbalik kiri-kanan (horizontal) atau atas-bawah (vertikal)?</li>' +
      '<li><b>Pergeseran Posisi:</b> Titik/panah bergeser 1 sudut atau 2 sisi mengelilingi bingkai?</li>' +
      '<li><b>Jumlah Elemen / Sisi:</b> Segitiga (3) → Segiempat (4) → Segilima (5), atau jumlah titik bertambah/berkurang konstan.</li>' +
      '<li><b>Warna / Arsiran Bergantian:</b> Hitam → Putih → Hitam, atau arsiran berpindah ke bagian lain.</li>' +
      '<li><b>Gabungan 2 Elemen Independen:</b> Lacak <b>1 elemen kecil dulu</b> (mis. titik hitam saja) untuk langsung eliminasi 3 opsi salah!</li>' +
    '</ol>'
  );

  /* ---- #34: Strategi Penalaran Matriks 3x3 (figmatriks) ---- */
  add("figmatriks",
    '<h4>Strategi Penalaran Matriks 3×3 (Metode Sudoku Bergambar)</h4>' +
    '<ul>' +
      '<li><b>Langkah 1 (Cek Baris 1 &amp; 2):</b> Pastikan aturan berlaku identik di baris 1 dan baris 2, baru terapkan ke baris 3.</li>' +
      '<li><b>Langkah 2 (Cek Operasi XOR / Penggabungan):</b> Kolom 1 + Kolom 2 = Kolom 3. Pada pola XOR, <b>garis/bentuk yang sama di kedua sel justru hilang</b>, sedangkan yang berbeda tetap muncul.</li>' +
      '<li><b>Langkah 3 (Distribusi 3 Unsur):</b> Setiap baris dan kolom wajib memuat 3 bentuk, 3 warna, dan 3 arah tepat sekali (seperti Sudoku).</li>' +
    '</ul>'
  );

  /* ---- #35 & #36: Figural Ketidaksamaan + Spasial 3D Kubus (figanalogi & figserial) ---- */
  add("figanalogi",
    '<h4>Panduan Figural Ketidaksamaan (Cari 1 yang Berbeda)</h4>' +
    '<ul>' +
      '<li><b>Rotasi vs Pencerminan (Jebakan Terbanyak!):</b> 4 gambar adalah hasil <b>rotasi</b> (diputar di bidang datar), sedangkan 1 gambar hasil <b>pencerminan</b> (dibalik seperti cermin sehingga arah kiri-kanannya tertukar).</li>' +
      '<li><b>Cek hitungan cepat:</b> Jumlah sisi luar vs jumlah titik dalam, rasio bagian diarsir (mis. 1/2 vs 1/4), dan keterbukaan/ketertutupan garis.</li>' +
    '</ul>'
  );
  var kubus3d =
    '<h4>Panduan Spasial 3D: Jaring-Jaring Kubus &amp; Lipatan Kertas</h4>' +
    '<ul>' +
      '<li><b>Aturan Sisi Berhadapan (Loncat 1 Petak):</b> Dua petak yang terpisah tepat 1 petak lurus (atau membentuk huruf Z) pasti <b>saling berhadapan</b> saat dilipat, sehingga <b>TIDAK PERNAH bisa terlihat bersamaan</b> dari satu sudut pandang!</li>' +
      '<li><b>4 Keluarga Jaring Kubus Sah:</b> Pola <code>1-4-1</code> (6 bentuk), <code>2-3-1</code> (3 bentuk), <code>2-2-2</code> (tangga), dan <code>3-3</code>. Jika ada 4 petak membentuk kotak <code>2×2</code> atau 5 petak sejajar, pasti gagal jadi kubus.</li>' +
      '<li><b>Trik Lipatan Kertas Berlubang:</b> Buka lipatan mundur <b>1 langkah demi 1 langkah</b> dari lipatan terakhir sambil mencerminkan posisi lubang terhadap garis lipatnya.</li>' +
    '</ul>';
  /* #SV-3UQY: Cukup 1x di Figural Serial agar tidak berulang di Figural Analogi */
  add("figserial", kubus3d);

  /* ---- #37, #38, #40: Akar/Pecahan Bertingkat, Taksir vs Presisi, Pemanasan 60 Detik (hitung) ---- */
  add("hitung",
    '<h4>Trik Hitung Cepat Akar, Pangkat &amp; Pecahan Bertingkat</h4>' +
    '<ul>' +
      '<li><b>Akar Kuadrat 4 Digit dalam 5 Detik:</b> Pisahkan 2 digit belakang. Contoh <code>√2.916</code>: puluhan dari <code>29</code> → <code>5²=25</code> (jadi <b>5_</b>); satuan <code>6</code> → bisa <code>4</code> atau <code>6</code>; karena <code>29</code> lebih dekat ke <code>5×6=30</code>? Cek <code>5×6=30</code>, karena <code>29 &lt; 30</code> pilih yang kecil (<code>4</code>) → <b>54</b>!</li>' +
      '<li><b>Akar Kubik (∛) Super Mudah:</b> Pasangan satuan unik: <code>2↔8</code>, <code>3↔7</code>, lainnya tetap (<code>1,4,5,6,9,0</code>). Contoh <code>∛13.824</code>: ribuan <code>13</code> → <code>2³=8</code> (puluhan <b>2</b>); satuan <code>4</code> tetap <b>4</b> → <b>24</b>!</li>' +
      '<li><b>Pecahan Bertingkat:</b> Kerjakan dari <b>lapisan paling bawah ke atas</b>, atau balikkan kedua ruas persamaan satu per satu.</li>' +
    '</ul>' +

    '<h4>Kapan Harus "Taksir Cepat" vs "Hitung Presisi" + Trik Digit Akhir</h4>' +
    '<ul>' +
      '<li><b>Pakai Taksir Cepat:</b> Saat 5 opsi berjarak jauh (mis. 124, 189, 245, 310, 390) → bulatkan angka ke puluhan/ratusan terdekat.</li>' +
      '<li><b>Pakai Trik Digit Terakhir:</b> Saat 5 opsi punya <b>angka satuan berbeda semua</b> (mis. ...2, ...4, ...6, ...8, ...0) → cukup kalikan/jumlahkan digit satuannya saja!</li>' +
      '<li><b>Wajib Hitung Presisi:</b> Saat opsi hanya beda koma atau selisih 1-2 angka.</li>' +
    '</ul>' +

    '<h4>Pemanasan Mental 60 Detik (Coba Tanpa Kalkulator)</h4>' +
    '<ol>' +
      '<li>Hitung cepat: <code>37,5% × 640</code> (ingat <code>37,5% = 3/8</code> → <code>3 × 80 = 240</code>).</li>' +
      '<li>Hitung cepat: <code>2026² - 2025²</code> (ingat <code>(a-b)(a+b) = 1 × 4051 = 4051</code>).</li>' +
      '<li>Hitung cepat: <code>125 × 32</code> (ubah jadi <code>(1000/8) × 32 = 4000</code>).</li>' +
    '</ol>'
  );

  /* ---- #39: Daftar 12 Jebakan Klasik TIU (cerita & banding) ---- */
  var jebTIU =
    '<h4>Daftar 12 Jebakan Klasik TIU (Wajib Waspada Sebelum Klik)</h4>' +
    '<div class="tbw"><table class="tb"><thead><tr><th>No</th><th>Bentuk Jebakan</th><th>Cara Menghindar</th></tr></thead><tbody>' +
    '<tr><td>1-3</td><td>Salah ubah satuan menit → jam (<code>1 jam 30 mnt = 1,5 jam</code>, bukan <code>1,3</code>); beda satuan <code>km/jam</code> vs <code>m/detik</code>; beda <code>ton</code> vs <code>kuintal</code></td><td>Samakan semua satuan di baris pertama corat-coret</td></tr>' +
    '<tr><td>4-6</td><td>Menjumlahkan diskon ganda langsung; mengira naik 20% lalu turun 20% = tetap; menghitung untung dari harga jual</td><td>Pakai faktor pengali (<code>×1,2 × 0,8 = 0,96</code>) &amp; basis selalu Harga Beli</td></tr>' +
    '<tr><td>7-9</td><td>Lupa balik tanda pertidaksamaan saat dikali negatif; lupa <code>x² = 16 → x = ±4</code>; lupa <code>0 &lt; x &lt; 1 → x² &lt; x</code></td><td>Selalu uji 4 angka sakti (<code>-2, -1/2, 1/2, 2</code>)</td></tr>' +
    '<tr><td>10-12</td><td>Tertukar "selisih" vs "jumlah" di perbandingan; lupa menambah usia <b>kedua orang</b> pada soal umur 5 tahun lagi; menjawab nilai <code>x</code> padahal soal tanya <code>2x + 3</code></td><td>Baca ulang <b>kalimat tanya terakhir</b> sebelum klik opsi!</td></tr>' +
    '</tbody></table></div>';
  /* #SV-3UQY: Cukup 1x di Perbandingan agar tidak berulang di Soal Cerita */
  add("banding", jebTIU);
})();
