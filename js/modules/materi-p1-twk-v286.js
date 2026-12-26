/* ==========================================================================
   Saku CPNS — P1 Materi TWK Upgrade (#11–#20, Kepmen PANRB 674/2026) (v286)
   #11 Integrasi Core Values ASN BerAKHLAK (int, bela)
   #12 Peta Sejarah Konstitusi & Bentuk Negara (nkri)
   #13 Tantangan Pertahanan Militer, Nonmiliter & Hibrida (bela)
   #14 Peta Tokoh Teladan Integritas & Pergerakan Nasional (int, nas)
   #15 Hak & Kewajiban Warga Negara + HAM Pasal 27-34 & 28A-28J (uud)
   #16 Asas Kewarganegaraan: Ius Soli, Ius Sanguinis, Naturalisasi (bti)
   #17 Wawasan Nusantara & Ketahanan Nasional Astagatra (nkri)
   #18 Pembeda Paham Pengganggu Persatuan (nas, bti)
   #19 Alur Resmi Pembentukan UU & Perppu Pasal 20 & 22 (uud)
   #20 Ringkasan 1 Menit Pola Jebakan TWK 2026 (nas, uud)
   ========================================================================== */
(function () {
  "use strict";
  if (typeof MATERI === "undefined") return;
  function add(k, html) {
    if (MATERI[k] && MATERI[k].indexOf(html.slice(0, 48)) === -1) {
      MATERI[k] += html;
    }
  }

  /* ---- #11: Core Values ASN BerAKHLAK ---- */
  var berakhlak =
    '<h4>Integrasi Core Values ASN BerAKHLAK &amp; Bangga Melayani Bangsa</h4>' +
    '<p>Nilai dasar ASN (UU ASN No. 20/2023) tidak hanya muncul di TKP, tapi juga sering dijadikan konteks kasus di TWK Integritas dan Bela Negara:</p>' +
    '<div class="tbw"><table class="tb"><thead><tr><th>Nilai BerAKHLAK</th><th>Ciri Tindakan Nyata di Soal</th></tr></thead><tbody>' +
    '<tr><td><b>Berorientasi Pelayanan</b></td><td>Memahami kebutuhan masyarakat, ramah, cekatan, solutif, dan terus memperbaiki mutu layanan</td></tr>' +
    '<tr><td><b>Akuntabel</b></td><td>Jujur, cermat, bertanggung jawab atas fasilitas/anggaran negara, tidak menyalahgunakan wewenang</td></tr>' +
    '<tr><td><b>Kompeten</b></td><td>Terus meningkatkan kapabilitas diri, membantu rekan belajar, dan menuntaskan tugas dengan kualitas terbaik</td></tr>' +
    '<tr><td><b>Harmonis</b></td><td>Menghargai perbedaan latar belakang, suka menolong, dan membangun suasana kerja yang kondusif</td></tr>' +
    '<tr><td><b>Loyal</b></td><td>Memegang teguh Pancasila, UUD 1945, NKRI, menjaga nama baik instansi, dan menjaga rahasia jabatan</td></tr>' +
    '<tr><td><b>Adaptif</b></td><td>Cepat menyesuaikan diri menghadapi perubahan kebijakan/teknologi dan aktif berinovasi</td></tr>' +
    '<tr><td><b>Kolaboratif</b></td><td>Memberi kesempatan berbagai pihak berkontribusi dan terbuka bekerja sama lintas unit/instansi</td></tr>' +
    '</tbody></table></div>';
  add("int", berakhlak);
  add("bela", berakhlak);

  /* ---- #12 & #17: Sejarah Konstitusi & Wawasan Nusantara Astagatra (nkri) ---- */
  add("nkri",
    '<h4>Peta Sejarah Konstitusi &amp; Bentuk Negara (1945 hingga Amandemen IV)</h4>' +
    '<div class="tbw"><table class="tb"><thead><tr><th>Periode</th><th>Konstitusi</th><th>Bentuk Negara &amp; Alasan Perubahan</th></tr></thead><tbody>' +
    '<tr><td><b>18 Ags 1945 - 27 Des 1949</b></td><td>UUD 1945 (Asli)</td><td>Kesatuan (Presidensial; lalu praktik parlementer via Maklumat 14 Nov 1945)</td></tr>' +
    '<tr><td><b>27 Des 1949 - 17 Ags 1950</b></td><td>Konstitusi RIS 1949</td><td>Federal/Serikat akibat Konferensi Meja Bundar; segera ditinggalkan karena dinilai melemahkan persatuan</td></tr>' +
    '<tr><td><b>17 Ags 1950 - 5 Jul 1959</b></td><td>UUDS 1950</td><td>Kembali ke <b>NKRI</b> (Parlementer); kabinet sering berganti dan Konstituante gagal menyusun UUD baru</td></tr>' +
    '<tr><td><b>5 Jul 1959 - 1999</b></td><td>UUD 1945 (Dekrit)</td><td>Kembali ke UUD 1945 via Dekrit Presiden 5 Juli 1959 (bubarkan Konstituante)</td></tr>' +
    '<tr><td><b>1999 - 2002</b></td><td>UUD 1945 Amandemen I-IV</td><td>Penguatan <i>checks and balances</i>, pembatasan masa jabatan Presiden 2 periode, pemilu langsung, pembentukan MK &amp; DPD</td></tr>' +
    '</tbody></table></div>' +

    '<h4>Wawasan Nusantara &amp; Ketahanan Nasional (Astagatra: Trigatra + Pancagatra)</h4>' +
    '<ul>' +
      '<li><b>Trigatra (Aspek Alamiah):</b> (1) Letak geografi, (2) Keadaan dan kekayaan alam, (3) Keadaan dan kemampuan penduduk.</li>' +
      '<li><b>Pancagatra (Aspek Sosial - IPOLESOSBUDHANKAM):</b> (1) Ideologi, (2) Politik, (3) Ekonomi, (4) Sosial Budaya, (5) Pertahanan dan Keamanan.</li>' +
      '<li><b>Tonggak Wilayah Laut:</b> <b>Deklarasi Djuanda (13 Des 1957)</b> menyatukan laut dan pulau sebagai satu kesatuan wilayah (asas negara kepulauan), lalu diakui internasional melalui <b>UNCLOS 1982</b> (Laut Teritorial 12 mil, Zona Tambahan 24 mil, ZEE 200 mil).</li>' +
    '</ul>'
  );

  /* ---- #13: Tantangan Militer, Nonmiliter & Hibrida (bela) ---- */
  add("bela",
    '<h4>Pembeda Tantangan Militer, Nonmiliter, dan Hibrida &amp; Peran ASN</h4>' +
    '<div class="tbw"><table class="tb"><thead><tr><th>Kategori</th><th>Ciri Utama</th><th>Contoh Kasus &amp; Peran ASN</th></tr></thead><tbody>' +
    '<tr><td><b>Militer</b></td><td>Menggunakan kekuatan bersenjata terorganisasi yang membahayakan kedaulatan</td><td>Pelanggaran wilayah udara/laut oleh kekuatan asing; TNI sebagai komponen utama, rakyat pendukung</td></tr>' +
    '<tr><td><b>Nonmiliter</b></td><td>Tidak bersenjata, menyasar bidang ideologi, politik, ekonomi, sosial budaya, atau teknologi</td><td>Disinformasi digital, gangguan siber layanan publik, krisis pangan; ASN berperan lewat literasi digital dan layanan jujur</td></tr>' +
    '<tr><td><b>Hibrida</b></td><td>Gabungan serentak unsur <b>militer dan nonmiliter</b> secara terpadu</td><td>Penyebaran kabar palsu pemecah belah disertai provokasi kapal asing di perairan perbatasan</td></tr>' +
    '</tbody></table></div>'
  );

  /* ---- #14: Peta Tokoh Teladan Integritas & Pergerakan Nasional ---- */
  add("int",
    '<h4>Peta Tokoh Teladan Integritas ASN &amp; Pejabat Publik</h4>' +
    '<div class="tbw"><table class="tb"><thead><tr><th>Tokoh</th><th>Kisah / Teladan Kunci di Soal TWK</th><th>Nilai Utama</th></tr></thead><tbody>' +
    '<tr><td><b>Mohammad Hatta</b></td><td>Menjaga kerahasiaan kebijakan sanering 1950 dari istrinya sendiri; tetap hidup bersahaja hingga wafat</td><td>Kerahasiaan jabatan, integritas, sederhana</td></tr>' +
    '<tr><td><b>Haji Agus Salim</b></td><td>Menyewa rumah sederhana saat menjabat Menteri Luar Negeri agar keputusan bebas dari beban gaya hidup</td><td>Kesederhanaan, kemandirian moral</td></tr>' +
    '<tr><td><b>Baharuddin Lopa</b></td><td>Menolak segala bentuk fasilitas/hadiah dari pihak berperkara dan menindak tegas penyimpangan hukum</td><td>Berani, adil, antikorupsi</td></tr>' +
    '<tr><td><b>Jenderal Hoegeng</b></td><td>Menutup toko bunga milik istrinya sendiri sebelum dilantik agar bebas dari benturan kepentingan</td><td>Tolak konflik kepentingan, jujur</td></tr>' +
    '</tbody></table></div>'
  );
  add("nas",
    '<h4>Peta Tokoh Pergerakan Nasional (Fokus Peran, Bukan Hafalan Tanggal)</h4>' +
    '<ul>' +
      '<li><b>dr. Wahidin Sudirohusodo &amp; dr. Soetomo (1908):</b> Menggagas dana belajar dan mendirikan <b>Budi Utomo</b> sebagai awal kesadaran berorganisasi modern.</li>' +
      '<li><b>Ki Hajar Dewantara (Tiga Serangkai / Indische Partij &amp; Taman Siswa):</b> Memperjuangkan pendidikan inklusif bagi seluruh rakyat (<i>Ing ngarsa sung tulada, ing madya mangun karsa, tut wuri handayani</i>).</li>' +
      '<li><b>Sutan Sjahrir &amp; Mohammad Hatta:</b> Memperjuangkan kemerdekaan melalui pendidikan kader kebangsaan dan diplomasi internasional.</li>' +
    '</ul>'
  );

  /* ---- #15 & #19: HAM Pasal 27-34/28A-28J & Alur UU/Perppu (uud) ---- */
  add("uud",
    '<h4>Hak &amp; Kewajiban Warga Negara + HAM (Pasal 27-34 &amp; 28A-28J)</h4>' +
    '<div class="tbw"><table class="tb"><thead><tr><th>Pasal Kunci</th><th>Isi &amp; Batas Konstitusional</th></tr></thead><tbody>' +
    '<tr><td><b>Pasal 27 ayat (1)-(3)</b></td><td>Kesamaan di hadapan hukum &amp; pemerintahan; hak atas pekerjaan &amp; penghidupan layak; hak &amp; kewajiban bela negara</td></tr>' +
    '<tr><td><b>Pasal 28I ayat (1)</b></td><td><b>Non-derogable rights</b> (hak yang tidak dapat dikurangi dalam keadaan apa pun): hak hidup, bebas dari penyiksaan, kemerdekaan pikiran &amp; hati nurani, beragama, tidak diperbudak, diakui pribadi di hadapan hukum, tidak dituntut atas dasar hukum berlaku surut</td></tr>' +
    '<tr><td><b>Pasal 28J ayat (1)-(2)</b></td><td>Wajib menghormati HAM orang lain dan <b>tunduk pada pembatasan yang ditetapkan dengan undang-undang</b> demi moral, nilai agama, keamanan, dan ketertiban umum</td></tr>' +
    '<tr><td><b>Pasal 31, 33, 34</b></td><td>Pendidikan (min 20% APBN/APBD), perekonomian berdasar asas kekeluargaan &amp; cabang produksi penting dikuasai negara, jaminan sosial &amp; pemeliharaan fakir miskin</td></tr>' +
    '</tbody></table></div>' +

    '<h4>Alur Resmi Pembentukan UU (Pasal 20) &amp; Perppu (Pasal 22)</h4>' +
    '<ul>' +
      '<li><b>Pembentukan UU:</b> RUU (dari DPR, Presiden, atau DPD untuk bidang daerah) dibahas bersama oleh <b>DPR dan Presiden</b> untuk mendapat persetujuan bersama. Jika tidak disetujui bersama, tidak boleh diajukan lagi pada masa sidang itu. Jika sudah disetujui bersama namun Presiden tidak mengesahkan dalam <b>30 hari</b>, RUU <b>otomatis sah menjadi UU</b>.</li>' +
      '<li><b>Perppu (Pasal 22):</b> Ditetapkan Presiden dalam hal <b>ihwal kegentingan yang memaksa</b>. Wajib diajukan ke DPR pada persidangan berikutnya: jika <b>disetujui</b> menjadi UU, jika <b>ditolak</b> maka Perppu <b>harus dicabut</b>.</li>' +
    '</ul>'
  );

  /* ---- #16: Asas Kewarganegaraan (bti) ---- */
  add("bti",
    '<h4>Perbandingan Asas Kewarganegaraan &amp; Naturalisasi (UU 12/2006)</h4>' +
    '<div class="tbw"><table class="tb"><thead><tr><th>Istilah</th><th>Makna &amp; Contoh Kasus</th></tr></thead><tbody>' +
    '<tr><td><b>Ius Soli</b></td><td>Kewarganegaraan berdasarkan <b>tempat lahir</b></td></tr>' +
    '<tr><td><b>Ius Sanguinis</b></td><td>Kewarganegaraan berdasarkan <b>keturunan/darah orang tua</b> (Indonesia menganut ius sanguinis dengan ius soli terbatas)</td></tr>' +
    '<tr><td><b>Apatride</b></td><td>Tanpa kewarganegaraan: orang tua dari negara <i>Ius Soli</i>, anak lahir di negara <i>Ius Sanguinis</i></td></tr>' +
    '<tr><td><b>Bipatride</b></td><td>Kewarganegaraan ganda: orang tua dari negara <i>Ius Sanguinis</i>, anak lahir di negara <i>Ius Soli</i></td></tr>' +
    '<tr><td><b>Naturalisasi Biasa vs Istimewa</b></td><td><b>Biasa:</b> permohonan WNA setelah tinggal 5 tahun berturut-turut atau 10 tahun tidak berturut-turut. <b>Istimewa:</b> diberikan Presiden atas pertimbangan DPR karena berjasa besar bagi negara</td></tr>' +
    '</tbody></table></div>'
  );

  /* ---- #18: Pembeda Paham Pengganggu Persatuan (nas & bti) ---- */
  var paham =
    '<h4>Pembeda Sikap yang Mengganggu Persatuan Bangsa</h4>' +
    '<div class="tbw"><table class="tb"><thead><tr><th>Istilah</th><th>Ciri Utama di Soal Kasus</th></tr></thead><tbody>' +
    '<tr><td><b>Chauvinisme</b></td><td>Bangga berlebihan pada bangsa sendiri sambil <b>merendahkan bangsa lain</b></td></tr>' +
    '<tr><td><b>Etnosentrisme</b></td><td>Menilai budaya suku lain dengan ukuran budaya sendiri dan menganggap <b>suku sendiri paling unggul</b></td></tr>' +
    '<tr><td><b>Primordialisme</b></td><td>Memegang teguh ikatan bawaan sejak lahir (suku, daerah, agama) secara kaku hingga menutup diri dari kelompok lain</td></tr>' +
    '<tr><td><b>Sukuisme / Fanatisme Sempit</b></td><td>Mengutamakan kepentingan suku/golongan sendiri di atas kepentingan umum dalam pelayanan atau jabatan</td></tr>' +
    '<tr><td><b>Xenofobia</b></td><td>Ketakutan atau ketidaksukaan berlebihan terhadap orang/hal yang berasal dari luar negeri</td></tr>' +
    '</tbody></table></div>';
  add("nas", paham);
  add("bti", paham);

  /* ---- #20: Ringkasan 1 Menit Pola Jebakan TWK 2026 ---- */
  var jebTWK =
    '<h4>Ringkasan 1 Menit: Pola Jebakan TWK 2026</h4>' +
    '<ul>' +
      '<li><b>Niat baik tidak membenarkan pelanggaran prosedur:</b> Opsi yang terdengar heroik/nasionalis tetapi menabrak kewenangan pasal (mis. warga main hakim sendiri atau Perda mengatur bea masuk) <b>pasti salah</b>.</li>' +
      '<li><b>Cek subjek &amp; lembaga di pasal:</b> Jangan terkecoh oleh kata mirip (MA vs MK, grasi vs amnesti, MPR vs DPR, dekonsentrasi vs desentralisasi).</li>' +
      '<li><b>Pilih yang paling spesifik ke kasus:</b> Jika dua opsi sama-sama benar secara umum, pilih yang paling langsung menjawab kata kunci utama di soal.</li>' +
    '</ul>';
  add("nas", jebTWK);
  add("uud", jebTWK);
})();
