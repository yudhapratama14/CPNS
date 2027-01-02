/* ==========================================================================
   Saku CPNS — P1 Materi TKP Upgrade (#49–#55, Dilema Etika & Digital) (v286)
   #49 Bongkar Mitos "Opsi Terpanjang = Skor 5" (pel)
   #50 Matriks Dilema ASN (prof)
   #51 Peta "Red Flag" Skor 1-2 Eliminasi 5 Detik (pel, prof)
   #52 Konteks Digital & AI di TKP 2026 (tik)
   #53 Studi Kasus Pelayanan Publik SPBE & MPP (pel, tik)
   #54 Studi Kasus Netralitas ASN di Media Sosial & Tahun Politik (prof, sos)
   #55 Checklist 3 Detik Sebelum Klik Jawaban TKP (jej, anti)
   ========================================================================== */
(function () {
  "use strict";
  if (typeof MATERI === "undefined") return;
  function add(k, html) {
    if (MATERI[k] && MATERI[k].indexOf(html.slice(0, 48)) === -1) {
      MATERI[k] += html;
    }
  }

  /* ---- #49 & #51: Mitos Opsi Terpanjang & Peta Red Flag Skor 1-2 ---- */
  add("pel",
    '<h4>Bongkar Mitos "Opsi Terpanjang = Skor 5"</h4>' +
    '<p>Pada SKD berbasis Kepmen PANRB 674/2026, pembuat soal sengaja menyisipkan <b>opsi panjang yang menjebak</b> (terlihat sangat peduli, tetapi diam-diam melanggar SOP, mengambil alih wewenang unit lain, atau tidak realistis). Ukuran Skor 5 bukan panjang kalimat, melainkan <b>tepat sasaran + sesuai prosedur + menyelesaikan akar masalah</b>.</p>'
  );

  var redFlag =
    '<h4>Peta "Red Flag" Skor 1-2 (Eliminasi dalam 5 Detik)</h4>' +
    '<ul>' +
      '<li><b>Menyalahkan sistem / orang lain:</b> <i>"Menjelaskan bahwa keterlambatan murni salah server pusat/unit lain sehingga saya tidak bisa berbuat apa-apa."</i></li>' +
      '<li><b>Pasif &amp; lepas tangan:</b> <i>"Membiarkan saja karena bukan tugas pokok saya"</i> atau <i>"Menunggu arahan tanpa mengambil inisiatif komunikasi."</i></li>' +
      '<li><b>Emosional / defensif / mempermalukan:</b> Membentak warga, berdebat di depan umum, atau menegur rekan secara kasar di grup ramai.</li>' +
      '<li><b>Membawa masalah internal ke media sosial publik:</b> Mengeluhkan pimpinan, rekan, atau kekurangan instansi secara terbuka.</li>' +
    '</ul>';
  /* #SV-3UQY: Cukup 1x di Profesionalisme agar tidak berulang di Pelayanan Publik */
  add("prof", redFlag);

  /* ---- #50: Matriks Dilema ASN (prof) ---- */
  add("prof",
    '<h4>Matriks Dilema ASN (Saat Dua Nilai Baik Saling Bertabrakan)</h4>' +
    '<div class="tbw"><table class="tb"><thead><tr><th>Dilema di Soal</th><th>Arah Jawaban Skor 5</th></tr></thead><tbody>' +
    '<tr><td><b>Atasan vs Aturan Resmi</b></td><td>Tetap patuh pada aturan resmi; sampaikan dasar hukum dan dampak risikonya kepada atasan secara santun dan tertutup, lalu tawarkan alternatif yang sah.</td></tr>' +
    '<tr><td><b>Keluarga/Teman vs Netralitas</b></td><td>Tolak perlakuan istimewa secara tegas-sopan; jika ada benturan kepentingan (mis. seleksi/pengadaan), laporkan ke atasan dan mundur dari penilaian.</td></tr>' +
    '<tr><td><b>Cepat vs Prosedural</b></td><td>Cari cara mempercepat proses <b>di dalam koridor SOP</b> (optimalkan sistem digital/koordinasi), bukan memotong prosedur wajib.</td></tr>' +
    '<tr><td><b>Bantu Rekan vs Tugas Utama Sendiri</b></td><td>Selesaikan/amankan tenggat tugas utama terlebih dahulu, lalu luangkan waktu membimbing rekan agar mandiri (bukan menelantarkan tugas sendiri).</td></tr>' +
    '</tbody></table></div>'
  );

  /* ---- #52 & #53: Konteks Digital/AI 2026 & SPBE/MPP ---- */
  add("tik",
    '<h4>Konteks Digital &amp; AI di TKP 2026 (Etika &amp; Keamanan Data)</h4>' +
    '<ul>' +
      '<li><b>Penggunaan AI untuk pekerjaan dinas:</b> Boleh memanfaatkan AI sebagai alat bantu efisiensi (mis. draf awal/ringkasan umum), <b>tetapi DILARANG mengunggah data pribadi warga atau dokumen rahasia negara</b> ke layanan AI publik, dan ASN wajib memverifikasi 100% akurasi hasilnya.</li>' +
      '<li><b>Kebocoran &amp; keamanan akun:</b> Gunakan autentikasi dua faktor, jangan pernah berbagi password akun dinas meski ke rekan satu ruangan, dan segera lapor tim TI jika terjadi anomali sistem.</li>' +
    '</ul>'
  );

  var spbe =
    '<h4>Studi Kasus Pelayanan Publik Berbasis SPBE &amp; Mal Pelayanan Publik</h4>' +
    '<p>Saat warga (terutama lansia atau masyarakat dari wilayah minim sinyal) kesulitan memakai aplikasi antrean daring, sikap <b>Skor 5</b> adalah <b>membantu secara inklusif</b>: sediakan loket/meja pendampingan, bantu pendaftaran dengan ramah sambil menjelaskan langkahnya agar tidak membingungkan, tanpa menolak warga pulang dengan tangan kosong.</p>';
  /* #SV-3UQY: Cukup 1x di TIK agar tidak berulang di Pelayanan Publik */
  add("tik", spbe);

  /* ---- #54: Netralitas ASN di Media Sosial & Tahun Politik (prof & sos) ---- */
  var netral =
    '<h4>Studi Kasus Netralitas ASN di Media Sosial &amp; Tahun Politik</h4>' +
    '<ul>' +
      '<li><b>Batas tegas di medsos:</b> ASN memiliki hak pilih di bilik suara, namun dilarang memberi <i>like</i>, komentar dukungan, <i>share</i> materi kampanye, atau berfoto dengan gestur/atribut pasangan calon.</li>' +
      '<li><b>Saat diajak berpolitik di grup/keluarga:</b> Tolak dengan sopan sambil mengingatkan posisi sebagai ASN yang wajib netral, jaga silaturahmi tetap hangat, dan jangan terpancing debat politik.</li>' +
    '</ul>';
  add("prof", netral);
  /* #SV-3UQY: Cukup 1x di Profesionalisme agar tidak berulang di Sosial Budaya */

  /* ---- #55: Checklist 3 Detik Sebelum Klik Jawaban TKP (jej & anti) ---- */
  var chk3 =
    '<h4>Checklist 3 Detik Sebelum Klik Jawaban TKP</h4>' +
    '<ol>' +
      '<li><b>Apakah menyelesaikan akar masalah?</b> (Bukan cuma menunda atau basa-basi.)</li>' +
      '<li><b>Apakah tetap sesuai SOP, netralitas, dan etika ASN?</b> (Tidak ada celah pelanggaran aturan.)</li>' +
      '<li><b>Apakah berdampak positif ke warga/tim secara luas?</b> (Bukan hanya menyelamatkan diri sendiri.)</li>' +
    '</ol>';
  /* #SV-3UQY: Cukup 1x di Anti Radikalisme agar tidak berulang di Jejaring Kerja */
  add("anti", chk3);
})();
