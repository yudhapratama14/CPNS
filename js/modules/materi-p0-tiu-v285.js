/* ==========================================================================
   Saku CPNS — P0 Materi TIU Upgrade (#21–#30, Kecepatan & Akurasi) (v285)
   #21 Tabel Sakti Pecahan-Desimal-Persen Istimewa (hitung)
   #22 Trik Identitas Aljabar Kilat untuk Angka Besar (hitung)
   #23 Peta 6 Pola Silogisme Sah vs 4 Sesat Pikir (silo)
   #24 Aturan Emas Kuantor & Hukum De Morgan (silo)
   #25 Panduan Penalaran Analitis 4 Tipe Utama (analitis)
   #26 Peta 10 Pola Deret Angka SKD 2026 (deret)
   #27 Algoritma 5 Langkah Perbandingan Kuantitatif P vs Q (banding)
   #28 Rumus Cepat Senilai vs Berbalik Nilai 3 Variabel (cerita)
   #29 Formula Kilat Aritmetika Sosial (cerita)
   #30 Panduan Membaca Soal Cerita Tabel & Grafik Multi-Kolom (ctabel)
   ========================================================================== */
(function () {
  "use strict";
  if (typeof MATERI === "undefined") return;
  function add(k, html) {
    if (MATERI[k] && MATERI[k].indexOf(html.slice(0, 48)) === -1) {
      MATERI[k] += html;
    }
  }

  /* ---- #21 & #22: Pecahan Istimewa + Identitas Aljabar Kilat (hitung) ---- */
  add("hitung",
    '<h4>Tabel Sakti Pecahan-Desimal-Persen Istimewa (Hafal = Hemat 30 Detik)</h4>' +
    '<div class="tbw"><table class="tb"><thead><tr><th>Pecahan</th><th>Desimal</th><th>Persen</th><th>Pasangan Kelipatannya</th></tr></thead><tbody>' +
    '<tr><td>1/3</td><td>0,333...</td><td>33,33%</td><td>2/3 = 0,667 (66,67%)</td></tr>' +
    '<tr><td>1/6</td><td>0,1667</td><td>16,67%</td><td>5/6 = 0,833 (83,33%)</td></tr>' +
    '<tr><td>1/7</td><td>0,1428</td><td>14,29%</td><td>2/7 = 28,57% · 3/7 = 42,86%</td></tr>' +
    '<tr><td>1/8</td><td>0,125</td><td>12,5%</td><td>3/8 = 37,5% · 5/8 = 62,5% · 7/8 = 87,5%</td></tr>' +
    '<tr><td>1/9</td><td>0,111...</td><td>11,11%</td><td>2/9 = 22,22% · 4/9 = 44,44% · 7/9 = 77,78%</td></tr>' +
    '<tr><td>1/12</td><td>0,0833</td><td>8,33%</td><td>5/12 = 41,67% · 7/12 = 58,33%</td></tr>' +
    '<tr><td>1/16</td><td>0,0625</td><td>6,25%</td><td>3/16 = 18,75% · 5/16 = 31,25%</td></tr>' +
    '</tbody></table></div>' +
    '<p class="fn"><b>Trik desimal berulang 3 detik:</b> <code>0,aaa... = a/9</code> dan <code>0,abab... = ab/99</code>. Contoh: <code>0,666... = 6/9 = 2/3</code>; <code>0,3636... = 36/99 = 4/11</code>.</p>' +

    '<h4>Trik Identitas Aljabar Kilat untuk Soal Hitung Angka Besar</h4>' +
    '<p>Kalau ketemu angka tahun raksasa (seperti 2026 atau 2024), <b>JANGAN pernah dihitung manual</b>. Pasti pakai salah satu dari 4 identitas ini:</p>' +
    '<div class="tbw"><table class="tb"><thead><tr><th>Identitas</th><th>Rumus Kilat</th><th>Contoh Soal SKD</th></tr></thead><tbody>' +
    '<tr><td><b>Selisih Kuadrat</b></td><td><code>a² - b² = (a - b)(a + b)</code></td><td><code>2026² - 2024² = (2)(4050) = 8100</code></td></tr>' +
    '<tr><td><b>Kuadrat Jumlah/Selisih</b></td><td><code>(a ± b)² = a² ± 2ab + b²</code></td><td><code>47² + 2(47)(53) + 53² = (47 + 53)² = 10.000</code></td></tr>' +
    '<tr><td><b>Selisih Kubus</b></td><td><code>(a³ - b³) / (a² + ab + b²) = a - b</code></td><td><code>(2026³ - 2024³) / (2026² + 2026×2024 + 2024²) = 2026 - 2024 = 2</code></td></tr>' +
    '<tr><td><b>Jumlah Kubus</b></td><td><code>(a³ + b³) / (a² - ab + b²) = a + b</code></td><td><code>(17³ + 13³) / (17² - 17×13 + 13²) = 17 + 13 = 30</code></td></tr>' +
    '</tbody></table></div>'
  );

  /* ---- #23 & #24: 6 Pola Silogisme Sah vs 4 Fallacy + Kuantor & De Morgan (silo) ---- */
  add("silo",
    '<h4>Kamus Cepat P &amp; Q (Biar Nggak Bingung Simbol!)</h4>' +
    '<p>Huruf <b>P</b> dan <b>Q</b> bukan rumus rumit, cuma <b>singkatan kalimat</b> biar cepat ditulis di kertas buram:</p>' +
    '<ul>' +
      '<li><b>P</b> = Kejadian awal / syarat (contoh: <i>"Hujan turun"</i>)</li>' +
      '<li><b>Q</b> = Akibat / hasil (contoh: <i>"Jalan basah"</i>)</li>' +
      '<li><b>R</b> = Akibat lanjutan (contoh: <i>"Motor jalan pelan"</i>)</li>' +
      '<li><b>→</b> = artinya <b>"Jika ... maka ..."</b> (jadi <code>P → Q</code> artinya: <i>"Jika hujan turun, maka jalan basah"</i>)</li>' +
      '<li><b>~</b> = artinya <b>"TIDAK / BUKAN"</b> (jadi <code>~P</code> = <i>"Tidak hujan"</i>, <code>~Q</code> = <i>"Jalan kering / tidak basah"</i>)</li>' +
    '</ul>' +
    '<h4>Peta 6 Pola Silogisme Sah vs 4 Sesat Pikir (Fallacy)</h4>' +
    '<div class="tbw"><table class="tb"><thead><tr><th>Status</th><th>Pola Logika</th><th>Contoh Sehari-hari &amp; Kesimpulan</th></tr></thead><tbody>' +
    '<tr><td><b>SAH 1 (Modus Ponens)</b></td><td>Jika P → Q, dan P terjadi</td><td>Jika <b>hujan (P)</b> maka <b>jalan basah (Q)</b>. Ternyata hujan → pasti <b>jalan basah (Q)</b>.</td></tr>' +
    '<tr><td><b>SAH 2 (Modus Tollens)</b></td><td>Jika P → Q, dan <b>~Q</b></td><td>Jika hujan maka jalan basah. Ternyata <b>jalan kering (~Q)</b> → pasti <b>tidak hujan (~P)</b>.</td></tr>' +
    '<tr><td><b>SAH 3 (Silogisme Rantai)</b></td><td>P → Q, lalu Q → R</td><td>Hujan → jalan basah, jalan basah → motor pelan. Coret tengahnya → <b>Hujan → motor pelan (P → R)</b>.</td></tr>' +
    '<tr><td><b>SAH 4 (Kontraposisi)</b></td><td>Jika P → Q</td><td>Artinya 100% sama dengan dibalik lalu ditambah "tidak": <b>Jika jalan kering (~Q), berarti tidak hujan (~P)</b>.</td></tr>' +
    '<tr><td><b>SAH 5 (Disjungsi)</b></td><td>P atau Q, dan ~P</td><td>Budi minum <b>kopi (P) atau teh (Q)</b>. Ternyata bukan kopi (~P) → pasti minum <b>teh (Q)</b>.</td></tr>' +
    '<tr><td><b>SAH 6 (Semua + Sebagian)</b></td><td>Semua B = C, Sebagian A = B</td><td>Semua buah itu sehat, sebagian makanan di meja adalah buah → <b>sebagian makanan di meja sehat</b>.</td></tr>' +
    '<tr><td><b>SESAT 1 (Membalik Panah)</b></td><td>Jika P → Q, dan Q terjadi</td><td><b>Jangan disimpulkan!</b> Jalan basah (Q) belum tentu karena hujan (P), bisa jadi habis disiram.</td></tr>' +
    '<tr><td><b>SESAT 2 (Ingkari Depan)</b></td><td>Jika P → Q, dan ~P terjadi</td><td><b>Jangan disimpulkan!</b> Tidak hujan (~P) bukan berarti jalan pasti kering (~Q).</td></tr>' +
    '<tr><td><b>SESAT 3 (Dua Sebagian)</b></td><td>Sebagian A = B, Sebagian B = C</td><td><b>Tidak dapat disimpulkan!</b> Dua kata "sebagian" belum tentu saling bersinggungan.</td></tr>' +
    '<tr><td><b>SESAT 4 (Menaikkan Kuantor)</b></td><td>Premis pakai "Sebagian"</td><td>Kesimpulan <b>haram</b> memakai kata "Semua" (kalau info cuma sebagian, hasil tetap sebagian).</td></tr>' +
    '</tbody></table></div>' +

    '<h4>Aturan Emas Kuantor &amp; Negasi (Ingkaran)</h4>' +
    '<div class="tbw"><table class="tb"><thead><tr><th>Pernyataan Awal</th><th>Ingkaran yang Benar + Contoh Nyata</th></tr></thead><tbody>' +
    '<tr><td><b>Semua</b> A adalah B</td><td><b>Ada / Sebagian</b> A <b>bukan</b> B (Ingkaran "Semua apel manis" = <i>"Ada apel yang tidak manis"</i>).</td></tr>' +
    '<tr><td><b>Ada / Sebagian</b> A adalah B</td><td><b>Semua</b> A <b>bukan</b> B (Ingkaran "Ada siswa telat" = <i>"Semua siswa tidak telat"</i>).</td></tr>' +
    '<tr><td>P <b>dan</b> Q (<code>P ∧ Q</code>)</td><td><code>~P</code> <b>atau</b> <code>~Q</code> (Ingkaran "Hujan dan dingin" = <i>"Tidak hujan atau tidak dingin"</i>).</td></tr>' +
    '<tr><td>P <b>atau</b> Q (<code>P ∨ Q</code>)</td><td><code>~P</code> <b>dan</b> <code>~Q</code> (Ingkaran "Minum kopi atau teh" = <i>"Tidak minum kopi dan tidak minum teh"</i>).</td></tr>' +
    '<tr><td><b>Jika</b> P <b>maka</b> Q (<code>P → Q</code>)</td><td>P <b>dan</b> <code>~Q</code> (Ingkar janji "Jika hujan, bawa payung" = <i>"Hujan, TAPI tidak bawa payung"</i>).</td></tr>' +
    '</tbody></table></div>'
  );

  /* ---- #25: Panduan Penalaran Analitis 4 Tipe Utama (analitis) ---- */
  add("analitis",
    '<h4>Panduan Penalaran Analitis 4 Tipe Utama &amp; Cara Sketsa Tercepat</h4>' +
    '<div class="tbw"><table class="tb"><thead><tr><th>Tipe Soal</th><th>Format Sketsa Corat-Coret</th><th>Langkah Kunci</th></tr></thead><tbody>' +
    '<tr><td><b>1. Urutan Linear / Peringkat</b></td><td><code>1 _  2 _  3 _  4 _  5 _</code> (atau tanda <code>&gt;</code>)</td><td>Tulis dulu syarat <b>pasti</b> (mis. "C selalu di ujung"), baru gabungkan blok yang <b>selalu berdampingan</b> (mis. <code>[AB]</code>).</td></tr>' +
    '<tr><td><b>2. Meja Bundar / Melingkar</b></td><td>Gambar lingkaran jam 12-2-4-6-8-10 (6 kursi)</td><td>Kunci 1 orang sebagai <b>jangkar di jam 12</b>, lalu cek kata "berhadapan" (langsung isi jam 6). Perhatikan arah <b>kiri/kanan menghadap ke pusat meja</b>!</td></tr>' +
    '<tr><td><b>3. Jadwal / Pembagian Tim Bersyarat</b></td><td>Buat tabel mini kolom Hari/Tim</td><td>Tandai syarat <b>larangan</b> (<code>A ≠ B</code>) dan syarat <b>jika-maka</b> (<code>C → D</code>). Langsung eliminasi opsi yang melanggar 1 syarat saja.</td></tr>' +
    '<tr><td><b>4. Dua Baris Berhadapan</b></td><td>Baris atas: <code>_ _ _</code> / Baris bawah: <code>_ _ _</code></td><td>Pasangkan dulu yang pasti berhadapan, lalu cek arah kiri-kanan baris yang saling berlawanan arah pandang.</td></tr>' +
    '</tbody></table></div>'
  );

  /* ---- #26: Peta 10 Pola Deret Angka SKD 2026 (deret) ---- */
  add("deret",
    '<h4>Peta 10 Pola Deret Angka SKD 2026 (Urutan Cek Tercepat)</h4>' +
    '<div class="tbw"><table class="tb"><thead><tr><th>No &amp; Nama Pola</th><th>Ciri Sekilas</th><th>Contoh Singkat</th></tr></thead><tbody>' +
    '<tr><td><b>1. Aritmetika / Beda Tetap</b></td><td>Naik/turun stabil</td><td><code>4, 9, 14, 19, 24</code> (+5)</td></tr>' +
    '<tr><td><b>2. Bertingkat 2-3</b></td><td>Selisih awal belum sama, selisih lapis ke-2 sama</td><td><code>2, 5, 10, 17, 26</code> (+3,+5,+7,+9)</td></tr>' +
    '<tr><td><b>3. Geometri / Rasio</b></td><td>Lompatan makin besar/kecil tajam</td><td><code>3, 6, 12, 24, 48</code> (×2)</td></tr>' +
    '<tr><td><b>4. Larik Loncat 2</b></td><td>Angka naik-turun berselang-seling</td><td><code>2, 10, 4, 13, 6, 16</code> (ganjil +2, genap +3)</td></tr>' +
    '<tr><td><b>5. Larik Loncat 3</b></td><td>Deret panjang (8-12 suku) terasa acak</td><td>Cek suku 1-4-7, 2-5-8, 3-6-9</td></tr>' +
    '<tr><td><b>6. Fibonacci / Jumlah 2 Suku</b></td><td>Suku berikutnya = jumlah 2 suku sebelumnya</td><td><code>2, 3, 5, 8, 13, 21</code></td></tr>' +
    '<tr><td><b>7. Operasi Bergantian</b></td><td>Pola 2 langkah berulang</td><td><code>3, 6, 4, 8, 6, 12</code> (×2, -2)</td></tr>' +
    '<tr><td><b>8. Kuadrat / Kubik Geser</b></td><td>Dekat angka 1, 4, 9, 16, 25, 36 atau 1, 8, 27, 64</td><td><code>2, 5, 10, 17, 26</code> (<code>n² + 1</code>)</td></tr>' +
    '<tr><td><b>9. Deret Pecahan</b></td><td>Pembilang &amp; penyebut punya pola sendiri</td><td>Pisahkan cek baris atas dan baris bawah</td></tr>' +
    '<tr><td><b>10. Deret Huruf</b></td><td>Ubah A=1, E=5, J=10, O=15, T=20, Y=25 (<b>EJOTY</b>)</td><td><code>B, E, H, K → 2, 5, 8, 11 (+3) → N</code></td></tr>' +
    '</tbody></table></div>'
  );

  /* ---- #27: Algoritma 5 Langkah P vs Q (banding) ---- */
  add("banding",
    '<h4>Apa Itu P &amp; Q? + Algoritma 5 Langkah Perbandingan Kuantitatif</h4>' +
    '<p><b>Gampangnya:</b> <b>P</b> dan <b>Q</b> cuma nama julukan buat dua nilai yang sedang diadu besar-kecilnya (misal P = kotak kiri, Q = kotak kanan). Kamu cukup menentukan apakah <b>P &gt; Q</b>, <b>P &lt; Q</b>, <b>P = Q</b>, atau <b>tidak dapat ditentukan</b> (tidak selalu harus hitung sampai angka koma terakhir!).</p>' +
    '<ol>' +
      '<li><b>Cek tanda (+ / -) dulu:</b> Kalau P pasti positif dan Q pasti negatif, langsung <b>P &gt; Q</b> tanpa menghitung!</li>' +
      '<li><b>Eliminasi faktor sama:</b> Kurangkan atau bagi kedua ruas dengan bilangan <b>positif</b> yang sama (ingat: jangan membagi variabel yang belum jelas positif/negatif atau bisa nol).</li>' +
      '<li><b>Uji 4 Angka Sakti untuk variabel bebas:</b> Masukkan <code>x = -2</code>, <code>x = -1/2</code>, <code>x = 1/2</code>, <code>x = 2</code> (plus <code>0</code> jika boleh).</li>' +
      '<li><b>Waspada kuadrat &amp; pecahan:</b> Untuk <code>0 &lt; x &lt; 1</code>, justru <code>x² &lt; x</code> (makin kecil!). Dan dari <code>x² = 9</code>, nilai <code>x</code> bisa <b>+3 atau -3</b>!</li>' +
      '<li><b>Kapan jawab "Tidak dapat ditentukan"?</b> Begitu uji 2 angka sah menghasilkan tanda berlawanan (satu kali <code>P &gt; Q</code>, satu kali <code>P &lt; Q</code>), langsung kunci <b>tidak dapat ditentukan</b>.</li>' +
    '</ol>'
  );

  /* ---- #28 & #29: Senilai vs Berbalik Nilai 3 Variabel + Aritmetika Sosial (cerita) ---- */
  add("cerita",
    '<h4>Rumus Cepat Perbandingan Senilai vs Berbalik Nilai (3 Variabel)</h4>' +
    '<div class="tbw"><table class="tb"><thead><tr><th>Model Kasus</th><th>Rumus Sakti</th><th>Catatan Jebakan</th></tr></thead><tbody>' +
    '<tr><td><b>Proyek 3 Variabel (Pekerja, Hari, Target)</b></td><td><code>(P₁ × H₁) / T₁ = (P₂ × H₂) / T₂</code></td><td>Pekerja × Hari selalu di pembilang (berbalik nilai); Target/Hasil selalu di penyebut (senilai).</td></tr>' +
    '<tr><td><b>Proyek Terhenti di Tengah Jalan</b></td><td><code>P_baru = (P_awal × Sisa_normal) / Sisa_aktual</code></td><td>Tambahan pekerja = <code>P_baru - P_awal</code>. Jangan lupa kurangi hari yang sudah dikerjakan &amp; hari libur!</td></tr>' +
    '<tr><td><b>Berpapasan (Waktu Berangkat Sama)</b></td><td><code>t = Jarak / (v₁ + v₂)</code></td><td>Kalau berangkat beda jam, kurangi dulu jarak yang sudah ditempuh orang pertama.</td></tr>' +
    '<tr><td><b>Menyusul (Arah Sama)</b></td><td><code>t = Selisih_jarak / (v_cepat - v_lambat)</code></td><td>Selisih jarak = kecepatan orang pertama × selisih waktu berangkat.</td></tr>' +
    '</tbody></table></div>' +

    '<h4>Formula Kilat Aritmetika Sosial &amp; Rata-Rata Gabungan</h4>' +
    '<div class="tbw"><table class="tb"><thead><tr><th>Topik</th><th>Rumus Cepat</th><th>Contoh Jebakan</th></tr></thead><tbody>' +
    '<tr><td><b>Diskon Ganda (a% + b%)</b></td><td><code>Total = a + b - (a×b)/100</code></td><td>Diskon 50% + 20% = <b>60%</b>, bukan 70%!</td></tr>' +
    '<tr><td><b>Naik x% lalu Turun x%</b></td><td>Selalu <b>turun</b> sebesar <code>(x² / 100)%</code></td><td>Naik 20% lalu turun 20% = <b>turun 4%</b>, bukan tetap!</td></tr>' +
    '<tr><td><b>Untung / Rugi</b></td><td><code>HJ = HB × (100 ± %U/R) / 100</code></td><td>Persen untung/rugi selalu dihitung dari <b>Harga Beli (HB)</b>.</td></tr>' +
    '<tr><td><b>Rata-Rata Gabungan (Trik Selisih)</b></td><td><code>n₁ : n₂ = |x_gab - x₂| : |x₁ - x_gab|</code></td><td>Rasio jumlah orang <b>berbanding terbalik</b> dengan jarak rata-ratanya ke rata-rata gabungan.</td></tr>' +
    '</tbody></table></div>'
  );

  /* ---- #30: Panduan Soal Cerita Tabel & Grafik Multi-Kolom (ctabel) ---- */
  add("ctabel",
    '<h4>Panduan Membaca Soal Cerita Tabel &amp; Grafik Multi-Kolom</h4>' +
    '<ol>' +
      '<li><b>Baca pertanyaannya DULU sebelum membaca seluruh tabel:</b> Langsung lingkari kolom dan baris yang ditanya saja; abaikan kolom pengecoh.</li>' +
      '<li><b>Cek satuan di judul tabel:</b> Sering dijebak dengan keterangan <i>(dalam ribuan)</i>, <i>(dalam jutaan)</i>, atau beda satuan <code>ton</code> vs <code>kuintal</code> (1 ton = 10 kuintal = 1.000 kg).</li>' +
      '<li><b>Rumus Persen Kenaikan / Penurunan:</b> Selalu pakai <code>(Baru - Lama) / Lama × 100%</code>. Penyebut <b>wajib nilai awal (Lama)</b>, jangan tertukar nilai akhir!</li>' +
      '<li><b>Gunakan Taksir Cepat (Estimasi):</b> Jika opsi berjarak jauh (mis. 12%, 18%, 25%, 31%), bulatkan angka ke 2 digit depan agar selesai di bawah 25 detik.</li>' +
    '</ol>'
  );
})();
