/* ==========================================================================
   Saku CPNS — P0 Materi TKP Upgrade (#41–#48, Kepmen PANRB 674/2026) (v285)
   #41 Peta Kompas 6 Aspek TKP + Kata Kunci Skor 5
   #42 Bedah "Beda Tipis Skor 5 vs Skor 4" di Setiap Aspek
   #43 Aturan Emas Pelayanan Publik (pel)
   #44 Aturan Emas Jejaring Kerja (jej)
   #45 Aturan Emas Sosial Budaya (sos)
   #46 Aturan Emas TIK & Transformasi Digital (tik)
   #47 Aturan Emas Profesionalisme (prof)
   #48 Aturan Emas Anti Radikalisme (anti)
   ========================================================================== */
(function () {
  "use strict";
  if (typeof MATERI === "undefined") return;
  function add(k, html) {
    if (MATERI[k] && MATERI[k].indexOf(html.slice(0, 48)) === -1) {
      MATERI[k] += html;
    }
  }

  /* ---- #41: Peta Kompas 6 Aspek TKP (dipasang di pel sebagai pembuka TKP) ---- */
  add("pel",
    '<h4>Peta Kompas 6 Aspek TKP (Kepmen PANRB 674/2026)</h4>' +
    '<p>Sebelum memilih opsi TKP, kenali dulu <b>aspek apa yang sedang diuji</b>. Satu tindakan yang sama bisa bernilai beda kalau aspeknya beda:</p>' +
    '<div class="tbw"><table class="tb"><thead><tr><th>Aspek TKP</th><th>Fokus Penilaian BKN</th><th>Kata Kunci Skor 5</th></tr></thead><tbody>' +
    '<tr><td><b>1. Pelayanan Publik</b></td><td>Keramahan, kejelasan, keadilan, dan solusi nyata bagi masyarakat</td><td>empatik, proaktif bantu tuntas, adil sesuai SOP, prioritaskan kelompok rentan</td></tr>' +
    '<tr><td><b>2. Jejaring Kerja</b></td><td>Kolaborasi lintas unit/mitra dan sinergi mencapai target bersama</td><td>jemput bola, dengar kendala mitra, sepakati solusi bersama, tanpa ego sektoral</td></tr>' +
    '<tr><td><b>3. Sosial Budaya</b></td><td>Adaptasi di lingkungan majemuk dan menjaga persatuan</td><td>hargai adat/bahasa lokal, inklusif, adil lintas SARA, tetap netral &amp; taat aturan</td></tr>' +
    '<tr><td><b>4. TIK</b></td><td>Pemanfaatan teknologi secara efektif, aman, dan memberdayakan</td><td>adaptif sistem baru, jaga keamanan data/anti-phishing, ajari rekan sampai mandiri</td></tr>' +
    '<tr><td><b>5. Profesionalisme</b></td><td>Kinerja tuntas sesuai tugas, etika, dan integritas di bawah tekanan</td><td>prioritas terukur, tolak gratifikasi/konflik kepentingan, akuntabel perbaiki salah</td></tr>' +
    '<tr><td><b>6. Anti Radikalisme</b></td><td>Pencegahan paham intoleran, ekstrem, dan pemecah belah NKRI</td><td>deteksi dini, edukasi tenang berbasis fakta, lapor lewat kanal resmi/atasan</td></tr>' +
    '</tbody></table></div>'
  );

  /* ---- #42 & #43: Pelayanan Publik (pel) ---- */
  add("pel",
    '<h4>Aturan Emas Pelayanan Publik &amp; Beda Tipis Skor 5 vs Skor 4</h4>' +
    '<ul>' +
      '<li><b>Prioritaskan kelompok rentan tanpa melanggar SOP:</b> Lansia, ibu hamil, dan penyandang disabilitas diarahkan ke jalur/kursi prioritas dan dibantu cek data terintegrasi agar tidak bolak-balik antre.</li>' +
      '<li><b>Warga marah atau merekam video:</b> Tetap tenang, ajak ke ruang/meja pengaduan agar antrean lain tetap nyaman, jelaskan estimasi transparan, dan kawal berkasnya sampai tuntas.</li>' +
      '<li><b>Beda Skor 5 vs Skor 4:</b> <b>Skor 4</b> biasanya berhenti di <i>"minta maaf dengan sopan dan meminta warga menunggu"</i> (pasif). <b>Skor 5</b> menambahkan <b>solusi konkret + menjaga kenyamanan warga lain + mengawal sampai selesai</b>.</li>' +
    '</ul>'
  );

  /* ---- #42 & #44: Jejaring Kerja (jej) ---- */
  add("jej",
    '<h4>Aturan Emas Jejaring Kerja &amp; Beda Tipis Skor 5 vs Skor 4</h4>' +
    '<ul>' +
      '<li><b>Buang ego sektoral:</b> Saat unit lain lambat mengirim data, jangan menyalahkan atau sekadar mengirim surat teguran pasif.</li>' +
      '<li><b>Jemput bola kolaboratif:</b> Hubungi kontak PIC secara asertif, tanyakan akar kendala mereka, tawarkan format bantu/template, dan sepakati jadwal serah-terima bertahap.</li>' +
      '<li><b>Beda Skor 5 vs Skor 4:</b> <b>Skor 4</b> hanya mengirim pengingat berkala lalu menunggu. <b>Skor 5</b> membangun <b>komunikasi dua arah + membantu mengatasi hambatan mitra</b> agar target bersama tercapai.</li>' +
    '</ul>'
  );

  /* ---- #42 & #45: Sosial Budaya (sos) ---- */
  add("sos",
    '<h4>Aturan Emas Sosial Budaya &amp; Beda Tipis Skor 5 vs Skor 4</h4>' +
    '<ul>' +
      '<li><b>Adaptif saat ditempatkan di daerah baru:</b> Pelajari bahasa/sapaan dasar serta adat setempat agar komunikasi layanan lebih hangat dan diterima warga.</li>' +
      '<li><b>Hormati tradisi tanpa mengorbankan netralitas &amp; SOP:</b> Hadir/menghormati kegiatan warga secara proporsional, namun tetap menolak perlakuan istimewa atau diskriminasi layanan berdasar suku/agama.</li>' +
      '<li><b>Beda Skor 5 vs Skor 4:</b> <b>Skor 4</b> sebatas <i>"tidak mengganggu dan bersikap sopan dari jauh"</i> (toleransi pasif). <b>Skor 5</b> aktif <b>beradaptasi, membangun jembatan komunikasi lintas budaya, dan memastikan layanan inklusif</b>.</li>' +
    '</ul>'
  );

  /* ---- #42 & #46: TIK & Transformasi Digital (tik) ---- */
  add("tik",
    '<h4>Aturan Emas TIK &amp; Beda Tipis Skor 5 vs Skor 4</h4>' +
    '<ul>' +
      '<li><b>Keamanan siber &amp; UU PDP:</b> Jangan klik tautan mencurigakan atau file <code>.apk</code> di grup kantor; verifikasi lewat kanal resmi, lapor tim TI, dan segera ingatkan rekan di grup agar tidak ada korban.</li>' +
      '<li><b>Memberdayakan, bukan memanjakan:</b> Saat rekan senior kesulitan memakai aplikasi baru, <b>dampingi &amp; ajari sampai bisa mandiri</b> (sustainable), bukan mengambil alih mengerjakan semua input miliknya terus-menerus.</li>' +
      '<li><b>Beda Skor 5 vs Skor 4:</b> <b>Skor 4</b> hanya menyelamatkan diri sendiri (hapus pesan phishing tanpa memperingatkan grup) atau langsung mengerjakan tugas rekan. <b>Skor 5</b> <b>melindungi seluruh tim + melapor resmi + memberdayakan rekan</b>.</li>' +
    '</ul>'
  );

  /* ---- #42 & #47: Profesionalisme (prof) ---- */
  add("prof",
    '<h4>Aturan Emas Profesionalisme &amp; Beda Tipis Skor 5 vs Skor 4</h4>' +
    '<ul>' +
      '<li><b>Konflik kepentingan keluarga/atasan:</b> Jika kerabat ikut seleksi/pengadaan yang lu tangani, <b>laporkan ke atasan dan mundur dari tim penilai</b> agar objektivitas terjaga secara struktural.</li>' +
      '<li><b>Deadline bertumpuk &amp; kesalahan kerja:</b> Susun prioritas berdasar urgensi-dampak, komunikasikan progres secara transparan, dan jika berbuat salah segera akui + ajukan langkah perbaikan konkret.</li>' +
      '<li><b>Beda Skor 5 vs Skor 4:</b> <b>Skor 4</b> berjanji <i>"tetap menilai profesional meski kerabat ikut"</i> (rawan bias). <b>Skor 5</b> <b>menutup celah konflik kepentingan secara struktural &amp; prosedural</b>.</li>' +
    '</ul>'
  );

  /* ---- #42 & #48: Anti Radikalisme (anti) ---- */
  add("anti",
    '<h4>Aturan Emas Anti Radikalisme &amp; Beda Tipis Skor 5 vs Skor 4</h4>' +
    '<ul>' +
      '<li><b>Deteksi dini di lingkungan kerja &amp; grup pesan:</b> Jangan diam pasif saat rekan menyebarkan ujaran kebencian, intoleransi, atau ajakan menolak Pancasila/NKRI, tapi juga jangan terpancing debat kasar atau main hakim sendiri.</li>' +
      '<li><b>Langkah Skor 5 (Tegas-Elegan-Prosedural):</b> Ingatkan dengan tenang dan berdasar fakta/aturan netralitas ASN, luruskan informasi agar rekan lain tidak terpapar, lalu <b>laporkan melalui jalur resmi atasan/PPK/unit pembinaan</b> jika berlanjut.</li>' +
      '<li><b>Beda Skor 5 vs Skor 4:</b> <b>Skor 4</b> hanya keluar dari grup atau memblokir pengirim secara diam-diam. <b>Skor 5</b> <b>mencegah penyebaran paham menyimpang secara tenang, edukatif, dan sesuai prosedur resmi instansi</b>.</li>' +
    '</ul>'
  );
})();
