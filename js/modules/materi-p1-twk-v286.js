/* ==========================================================================
   Saku CPNS: P1 Materi TWK Upgrade (#11–#20, Kepmen PANRB 674/2026) (v286)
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
  /* #SV-3UQY: Cukup 1x di bab Integritas agar tidak berulang di Bela Negara */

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

  /* ---- #14: Peta Tokoh Teladan & Pola Baru BKN 2026 Integritas ---- */
  add("int",
    '<h4>Pola Baru BKN 2026: Soal "Kelima Pernyataan Berikut Benar" &amp; 4 Prinsip Integritas</h4>' +
    '<p>Di soal TWK Integritas 2026, sering muncul pengantar <b>"Kelima pernyataan berikut benar. Tanggapan/kewajiban yang paling tepat adalah..."</b> Jangan mencari pernyataan yang faktanya salah (karena 5-5nya memang benar!). Pilih satu opsi yang <b>paling langsung mematahkan alasan keliru</b> atau <b>paling spesifik menjawab inti dilema</b>, lalu singkirkan fakta pinggiran/opsi terlalu umum.</p>' +
    '<div class="tbw"><table class="tb"><thead><tr><th>Prinsip Integritas BKN</th><th>Pola Kasus di Soal 2026</th><th>Kunci Jawaban Paling Tepat</th></tr></thead><tbody>' +
    '<tr><td><b>Konsistensi &amp; Pengawasan</b></td><td>Pejabat lembaga pengawas jadi tersangka / alasan "semua orang melakukan" / "sudah banyak berjasa"</td><td>Jabatan pengawas tidak membuat kebal pelanggaran (<b>pengawas pun tetap perlu diawasi</b>); kebiasaan salah &amp; jasa lama tidak menghapus pelanggaran.</td></tr>' +
    '<tr><td><b>Komitmen Bangsa (Substansi vs Formalitas)</b></td><td>Habiskan sisa anggaran Desember untuk studi tidak relevan tapi SPJ lengkap &amp; sah</td><td><b>Uang rakyat hanya untuk kegiatan yang benar-benar menunjang program kerja</b>; kelengkapan kertas/SPJ tidak membenarkan pemborosan.</td></tr>' +
    '<tr><td><b>Keteguhan Moral (Kewajiban Spesifik PNS)</b></td><td>5 opsi sama-sama kewajiban PNS (PP 94/2021): diminta bocoran soal wawancara, pakai mobil dinas wisata, intervensi pilkada</td><td>Pilih kewajiban <b>paling spesifik</b> (bocoran soal = <b>simpan rahasia jabatan</b>; mobil dinas = <b>pelihara BMN</b>; pilkada = <b>netralitas ASN</b>), kalahkan opsi umum <i>"bekerja jujur &amp; tanggung jawab"</i>.</td></tr>' +
    '<tr><td><b>Independensi &amp; Verifikasi Faktual</b></td><td>Berkas peserta yang dekat pejabat tinggi meragukan / tender melibatkan kerabat</td><td><b>Verifikasi faktual ke penerbit</b> sesuai SOP + catat objektif di <b>berita acara</b> tanpa pandang relasi; ungkap konflik kepentingan secara tertulis &amp; mundur dari tim penilai.</td></tr>' +
    '</tbody></table></div>' +
    '<h4>Peta Tokoh Teladan Integritas ASN &amp; Pejabat Publik</h4>' +
    '<div class="tbw"><table class="tb"><thead><tr><th>Tokoh</th><th>Kisah / Teladan Kunci di Soal TWK</th><th>Nilai Utama</th></tr></thead><tbody>' +
    '<tr><td><b>Mohammad Hatta</b></td><td>Menjaga kerahasiaan kebijakan sanering 1950 dari istrinya sendiri; tetap hidup bersahaja hingga wafat</td><td>Kerahasiaan jabatan, integritas, sederhana</td></tr>' +
    '<tr><td><b>Haji Agus Salim</b></td><td>Menyewa rumah sederhana saat menjabat Menteri Luar Negeri agar keputusan bebas dari beban gaya hidup</td><td>Kesederhanaan, kemandirian moral</td></tr>' +
    '<tr><td><b>Baharuddin Lopa</b></td><td>Menolak segala bentuk fasilitas/hadiah dari pihak berperkara dan menindak tegas penyimpangan hukum</td><td>Berani, adil, antikorupsi</td></tr>' +
    '<tr><td><b>Jenderal Hoegeng</b></td><td>Menutup toko bunga milik istrinya sendiri sebelum dilantik agar bebas dari benturan kepentingan</td><td>Tolak konflik kepentingan, jujur</td></tr>' +
    '</tbody></table></div>'
  );
  add("nas",
    '<h4>Peta Tujuan Utama &amp; Pembeda Organisasi Pergerakan Nasional (Jebakan Halus BKN)</h4>' +
    '<p>Soal HOTS Nasionalisme sering menyajikan 5 opsi yang semuanya terdengar positif dan historis. Kuncinya ada pada <b>tujuan awal</b> dan <b>cakupan anggota</b> tiap organisasi, jangan sampai tertukar!</p>' +
    '<div class="tbw"><table class="tb"><thead><tr><th>Organisasi &amp; Tokoh</th><th>Tujuan Utama (Kunci BKN)</th><th>Jebakan yang Sering Tertukar</th></tr></thead><tbody>' +
    '<tr><td><b>Budi Utomo (20 Mei 1908)</b><br>dr. Soetomo &amp; dr. Wahidin</td><td>Memajukan <b>pendidikan, pengajaran, dan kebudayaan</b> masyarakat Jawa-Madura lewat organisasi modern pertama.</td><td>Bukan partai politik penuntut merdeka penuh (itu Indische Partij / PNI).</td></tr>' +
    '<tr><td><b>Sarekat Dagang Islam / SDI (Solo)</b><br>Haji Samanhudi</td><td><b>Menghimpun pedagang Muslim pribumi</b> (khususnya saudagar batik) untuk <b>memperkuat posisi dalam persaingan dagang</b>.</td><td>Jangan tertukar dengan <b>SI</b> yang terbuka bagi berbagai profesi, atau sekadar perluasan pasar/mutu batik.</td></tr>' +
    '<tr><td><b>Sarekat Islam / SI (1912)</b><br>H.O.S. Tjokroaminoto</td><td>Menghapus kata "Dagang" agar terbuka bagi <b>pedagang dan masyarakat Muslim dari berbagai profesi</b> untuk kepentingan bersama.</td><td>Ini tahap lanjutan SDI; jika soal menyebut SDI Solo, pilih fokus pedagang Muslim pribumi.</td></tr>' +
    '<tr><td><b>Indische Partij (25 Des 1912)</b><br>Tiga Serangkai (Douwes Dekker, Tjipto, Suwardi)</td><td><b>Partai politik pertama</b> yang inklusif bagi seluruh penduduk Hindia dan terang-terangan menuntut kemerdekaan.</td><td>Bukan organisasi pendidikan murni (BU) dan bukan kooperasi di Volksraad (GAPI).</td></tr>' +
    '<tr><td><b>Taman Siswa (1922)</b><br>Ki Hajar Dewantara</td><td>Membangun <b>pendidikan kebangsaan merdeka</b> (<i>Ing ngarsa sung tulada, ing madya mangun karsa, tut wuri handayani</i>) di luar sistem kolonial.</td><td>Bukan mencetak pegawai administrasi Belanda atau beasiswa bangsawan.</td></tr>' +
    '<tr><td><b>Perhimpunan Indonesia / PI (1925)</b><br>Moh. Hatta dkk. (Belanda)</td><td><b>Manifesto Politik 1925</b>: memopulerkan nama <b>Indonesia</b> di forum internasional dengan 4 asas (kesatuan nasional, solidaritas, nonkooperasi, swadaya).</td><td>Berbasis mahasiswa di Belanda &amp; diplomasi internasional, bukan gerakan buruh lokal.</td></tr>' +
    '<tr><td><b>PNI (1927)</b><br>Ir. Soekarno</td><td>Menggalang persatuan rakyat lewat <b>aksi massa nonkooperatif</b> dan kemandirian bangsa lepas dari campur tangan kolonial.</td><td>Menolak jalur kooperasi Volksraad; berbeda dari GAPI yang berjuang lewat parlemen.</td></tr>' +
    '<tr><td><b>Kongres Pemuda I (1926) vs II (1928)</b><br>M. Tabrani vs Soegondo Djojopoespito</td><td><b>KP I:</b> merintis gagasan persatuan pemuda kedaerahan. <b>KP II (28 Okt 1928):</b> melahirkan ikrar <b>Sumpah Pemuda</b> &amp; lagu <b>Indonesia Raya</b>.</td><td>Sering ditukar antara fase "perintisan gagasan" (KP I) dan "ikrar resmi + Indonesia Raya" (KP II).</td></tr>' +
    '<tr><td><b>Pers Pergerakan &amp; GAPI (1939)</b><br>Tirto Adhi Soerjo · Husni Thamrin dkk.</td><td><b>Medan Prijaji</b> (pers pribumi pembela hak hukum &amp; kritik kolonial); <b>GAPI (1939)</b> menyatukan partai pascapenolakan Petisi Soetardjo menuntut <b>Indonesia Berparlemen</b>.</td><td>Medan Prijaji bukan buletin pemerintah; GAPI menempuh tuntutan parlemen, bukan bawah tanah.</td></tr>' +
    '</tbody></table></div>' +
    '<h4>Pola Soal HOTS Nasionalisme Kontemporer (Globalisasi Budaya &amp; Hilirisasi SDA)</h4>' +
    '<ul>' +
      '<li><b>Globalisasi Budaya Asing (5 Opsi Mirip):</b> Sikap paling mendasar bukan langsung menerima atau menutup diri, melainkan <b>menyeleksi (menyaring)</b> budaya asing berdasarkan kesesuaiannya dengan <b>karakter dan kepribadian bangsa (Pancasila)</b>. Waspada pengecoh seperti <i>"berdasarkan penerimaan masyarakat"</i> (selera pasar bukan ukuran nilai Pancasila) atau <i>"membatasi secara kaku"</i>.</li>' +
      '<li><b>Hilirisasi &amp; Kebijakan Ekonomi Nasional (Uji 2 Syarat <i>"Namun..."</i>):</b> Jika soal menyebut <i>"Namun, pelaksanaannya harus memperhatikan tenaga kerja lokal dan kelestarian lingkungan"</i>, coret opsi yang hanya mengejar ekspor/investasi/volume produksi. Pilih opsi yang memenuhi <b>kedua syarat sekaligus</b>: peningkatan kompetensi/kesejahteraan <b>tenaga kerja lokal</b> + <b>secara berkelanjutan</b>.</li>' +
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
      '<li><b>Budaya Demokrasi (Keseimbangan Hak &amp; Kewajiban):</b> Demonstrasi damai atau kritik publik berbasis data tanpa mengganggu ketertiban umum mencerminkan <b>keseimbangan antara hak berpendapat (Pasal 28E ayat 3) dan kewajiban menghormati hak orang lain &amp; ketertiban umum (Pasal 28J ayat 1-2)</b>.</li>' +
    '</ul>' +
    '<h4>Peta Kewenangan Lembaga Negara (Kunci Soal Daftar 1-8 BKN)</h4>' +
    '<div class="tbw"><table class="tb"><thead><tr><th>Lembaga</th><th>Kewenangan Sah di UUD 1945</th><th>Jebakan Klasik Soal 1-8</th></tr></thead><tbody>' +
    '<tr><td><b>Presiden</b></td><td>Memegang kekuasaan pemerintahan (Ps. 4), angkat/berhentikan menteri (Ps. 17), angkat duta/konsul dengan <b>pertimbangan DPR</b> (Ps. 13), <b>Grasi &amp; Rehabilitasi</b> pertimbangan <b>MA</b> (Ps. 14 ayat 1), <b>Amnesti &amp; Abolisi</b> pertimbangan <b>DPR</b> (Ps. 14 ayat 2), beri gelar/tanda kehormatan berdasar UU (Ps. 15).</td><td>Jebakan: Grasi/Rehabilitasi sering ditulis pertimbangan DPR (salah, harus <b>MA</b>!); Presiden tidak mengubah UUD &amp; tidak menguji UU.</td></tr>' +
    '<tr><td><b>MPR</b></td><td>Mengubah dan menetapkan UUD (Ps. 3 ayat 1), melantik Presiden/Wapres, memberhentikan Presiden/Wapres <b>setelah putusan MK</b> (Ps. 7B).</td><td>MPR mengubah UUD sendiri (bukan bersama Presiden); tidak bisa langsung memberhentikan Presiden tanpa putusan MK.</td></tr>' +
    '<tr><td><b>DPR &amp; DPD</b></td><td><b>DPR:</b> fungsi legislasi, anggaran, pengawasan; hak interpelasi, angket, menyatakan pendapat; persetujuan perang/damai/perjanjian tertentu; pertimbangan duta/amnesti/abolisi. <b>DPD:</b> ajukan &amp; ikut bahas RUU otonomi daerah.</td><td><b>DPD tidak ikut mengesahkan RUU</b> (persetujuan bersama tetap DPR + Presiden).</td></tr>' +
    '<tr><td><b>MK, MA &amp; BPK</b></td><td><b>MK:</b> uji UU terhadap UUD, sengketa kewenangan lembaga negara, pembubaran parpol, PHPU, putus pendapat DPR soal pemakzulan. <b>MA:</b> kasasi &amp; uji aturan di bawah UU terhadap UU. <b>BPK:</b> periksa keuangan negara (hasil ke DPR, DPD, DPRD; anggota dipilih DPR dengan pertimbangan DPD, diresmikan Presiden).</td><td>Jangan tukar uji UU (<b>MK</b>) dengan uji PP/Perpres/Perda (<b>MA</b>); anggota BPK dipilih <b>DPR</b>, bukan Presiden langsung.</td></tr>' +
    '</tbody></table></div>'
  );

  /* ---- #16: Pola HOTS BTI + Asas Kewarganegaraan (bti) ---- */
  add("bti",
    '<h4>Pola Soal HOTS Bhinneka Tunggal Ika: Merawat Kerukunan Tanpa Menghapus Kekhasan</h4>' +
    '<p>Soal HOTS Bhinneka Tunggal Ika sering menyajikan beberapa opsi yang sama-sama positif. Gunakan <b>Uji 2 Syarat BKN</b> agar tidak terkecoh:</p>' +
    '<div class="tbw"><table class="tb"><thead><tr><th>Jenis Opsi di Soal HOTS</th><th>Ciri Kalimat</th><th>Status BKN</th></tr></thead><tbody>' +
    '<tr><td><b>Integrasi &amp; Inklusif (2 Syarat)</b></td><td>Menghormati perbedaan (warga lokal maupun pendatang, beda agama/adat/bahasa) sambil bekerja sama rukun tanpa memaksa seragam</td><td><b>Kunci Tepat</b> (rukun + kekhasan terjaga)</td></tr>' +
    '<tr><td><b>Pelestarian 1 Sisi</b></td><td>Hanya menyebut <i>"menjaga budaya lokal"</i> atau <i>"melestarikan budaya tiap daerah"</i> tanpa unsur interaksi/kerukunan antarwarga</td><td><b>Pengecoh Halus</b> (baru penuhi 1 sisi, belum jawab kerukunan)</td></tr>' +
    '<tr><td><b>Penyeragaman (Asimilasi Paksa)</b></td><td>Ada kata <i>"menyeragamkan tata cara pergaulan"</i>, <i>"meleburkan adat"</i>, atau <i>"memakai satu aturan budaya tunggal"</i></td><td><b>Gugur</b> (<i>Tunggal</i> = satu tujuan, bukan seragam!)</td></tr>' +
    '<tr><td><b>Eksklusivisme / Segregasi</b></td><td>Membatasi interaksi antarwarga berbeda latar belakang atau memisahkan warga lokal vs pendatang agar tidak ribut</td><td><b>Gugur</b> (memecah persatuan)</td></tr>' +
    '</tbody></table></div>' +
    '<ul>' +
      '<li><b>4 Prinsip Kerja BTI:</b> <b>Inklusif &amp; non-sektarian</b> (tidak ada dominasi mayoritas atas minoritas), <b>konvergen bukan divergen</b> (mencari titik temu, bukan memperlebar perbedaan), <b>akulturasi/integrasi</b> (saling memperkaya tanpa menghapus jati diri asal), serta <b>nyata bukan formalistis</b>.</li>' +
      '<li><b>Dilema Layanan Publik vs Hari Besar Keagamaan (Uji 2 Syarat Eksplisit):</b> Jika soal menuntut <i>toleransi sekaligus tanggung jawab pelayanan publik</i>, pilih solusi operasional yang eksplisit menjaga keduanya (misalnya <b>mengatur jadwal kerja bergilir/shift agar ibadah dan pelayanan tetap terlaksana</b>), bukan opsi umum yang hanya menyebut <i>"kebutuhan pegawai"</i> atau hanya mengutamakan satu sisi.</li>' +
    '</ul>' +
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
  /* #SV-3UQY: Cukup 1x di bab BTI agar tidak berulang di Nasionalisme */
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
  /* #SV-3UQY: Cukup 1x di bab Nasionalisme agar tidak berulang di UUD 1945 */
})();
