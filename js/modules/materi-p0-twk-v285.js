/* ==========================================================================
   Saku CPNS: P0 Materi TWK Upgrade (#1–#10, Kepmen PANRB 674/2026) (v285)
   #1  Tabel pembeda 4 istilah serumpun (nas, bela)
   #2  Peta batas tipis 7 kelompok Tipikor (int)
   #3  Matriks Hierarki Peraturan & Asas Hukum (uud)
   #4  Peta Kewenangan 8 Lembaga Negara Pasca-Amandemen (uud)
   #5  Cheatsheet Angka & Tenggat Wajib UUD 1945 (uud)
   #6  Pembeda 3 Asas Otonomi Daerah + 6 Urusan Absolut Pusat (nkri)
   #7  Peta Kritis 45 Butir Pancasila & Pasangan Rawan Ketuker (pancasila)
   #8  Kaidah EYD Edisi V Paling Sering Dijebak (bhs)
   #9  Daftar 100 Kata Baku vs Tidak Baku Favorit BKN (bhs)
   #10 Bedah Kalimat Efektif & Penalaran Paragraf (bhs)
   ========================================================================== */
(function () {
  "use strict";
  if (typeof MATERI === "undefined") return;
  function add(k, html) {
    if (MATERI[k] && MATERI[k].indexOf(html.slice(0, 48)) === -1) {
      MATERI[k] += html;
    }
  }

  /* ---- #1: Tabel pembeda 4 istilah serumpun (nas & bela) ---- */
  var tbl4 =
    '<h4>Pembeda Super-Tajam: Cinta Tanah Air vs Nasionalisme vs Patriotisme vs Bela Negara</h4>' +
    '<p>Empat istilah ini paling sering dijebak di soal HOTS TWK. Kuncinya bukan menghafal definisi panjang, tapi cek <b>lapisan sikapnya</b> dari rasa sampai tindakan nyata:</p>' +
    '<div class="tbw"><table class="tb"><thead><tr><th>Istilah</th><th>Lapisan Utama</th><th>Kata Kunci Pemicu di Soal</th><th>Contoh Kasus Khas</th></tr></thead><tbody>' +
    '<tr><td><b>Cinta Tanah Air</b></td><td>Rasa (emosi personal)</td><td>bangga, sayang, betah, melestarikan budaya/alam lokal, pakai produk dalam negeri</td><td>Bangga memakai batik lokal dan merawat sungai di daerah asal</td></tr>' +
    '<tr><td><b>Nasionalisme</b></td><td>Paham (kesadaran kolektif)</td><td>persatuan lintas suku/agama, kepentingan bangsa di atas golongan, tolak provokasi SARA</td><td>Warga lintas suku kerja bakti dan menolak kabar provokatif di grup</td></tr>' +
    '<tr><td><b>Patriotisme</b></td><td>Semangat (rela berkorban)</td><td>berani, pantang menyerah, rela mengorbankan jiwa/raga/harta/kenyamanan demi negara</td><td>Dokter rela melepas gaji besar di luar negeri demi tugas di pulau terluar</td></tr>' +
    '<tr><td><b>Bela Negara</b></td><td>Tindakan nyata (hak &amp; kewajiban Pasal 27 ayat 3)</td><td>aksi konkret fisik/nonfisik, taat hukum, bayar pajak, tangkal hoaks, kerja jujur sesuai profesi</td><td>ASN memverifikasi bansos secara jujur dan mengklarifikasi hoaks resmi</td></tr>' +
    '</tbody></table></div>' +
    '<p class="fn"><b>Trik 3 detik:</b> Kalau soal menyebut <b>hanya rasa bangga</b> -> Cinta Tanah Air. Ada unsur <b>bersatu di atas golongan</b> -> Nasionalisme. Ada <b>pengorbanan besar</b> -> Patriotisme. Ada <b>kewajiban konstitusi / aksi konkret sesuai profesi</b> -> Bela Negara.</p>';
  add("nas", tbl4);
  /* #SV-3UQY: Cukup 1x di bab Nasionalisme agar tidak berulang di Bela Negara */

  /* ---- #2: Peta batas tipis 7 kelompok Tipikor (int) ---- */
  add("int",
    '<h4>Peta Batas Tipis 7 Kelompok Tipikor (UU 31/1999 jo. UU 20/2001)</h4>' +
    '<p>Di soal TWK Integritas, jebakan paling sering adalah tertukar antara <b>Suap</b>, <b>Gratifikasi</b>, <b>Pemerasan</b>, dan <b>Benturan Kepentingan</b>. Cek tabel pembeda pemicunya:</p>' +
    '<div class="tbw"><table class="tb"><thead><tr><th>Kelompok Tipikor</th><th>Unsur Pembeda Utama</th><th>Contoh Jebakan di Soal</th></tr></thead><tbody>' +
    '<tr><td><b>1. Kerugian Keuangan Negara</b></td><td>Melawan hukum / salah guna wewenang yang merugikan APBN/APBD</td><td>Mark-up harga proyek atau proyek fiktif meski tidak ada suap</td></tr>' +
    '<tr><td><b>2. Suap-Menyuap</b></td><td>Ada <b>kesepakatan timbal balik (meeting of minds)</b> sejak awal agar pejabat berbuat/tidak berbuat sesuatu</td><td>Kontraktor memberi Rp50 juta di awal supaya dimenangkan lelang</td></tr>' +
    '<tr><td><b>3. Gratifikasi</b></td><td>Pemberian terkait jabatan <b>tanpa kesepakatan awal</b>; wajib lapor KPK/UPG maks <b>30 hari kerja</b></td><td>Parsel atau gadget dari panitia/rekanan setelah acara dinas selesai</td></tr>' +
    '<tr><td><b>4. Pemerasan dalam Jabatan</b></td><td>Pejabat <b>memaksa</b> pihak lain memberi uang/jasa dengan menyalahgunakan kekuasaan</td><td>Petugas menahan izin yang sudah lengkap kecuali pemohon bayar uang pelicin</td></tr>' +
    '<tr><td><b>5. Penggelapan dalam Jabatan</b></td><td>Menggelapkan uang/surat berharga/dokumen yang disimpan karena jabatannya</td><td>Bendahara memakai dana kas dinas untuk keperluan pribadi atau memalsukan buku kas</td></tr>' +
    '<tr><td><b>6. Perbuatan Curang</b></td><td>Kecurangan pemborong/pengawas proyek yang membahayakan keamanan/kualitas</td><td>Mengurangi mutu beton jembatan atau menyerahkan barang di bawah spesifikasi</td></tr>' +
    '<tr><td><b>7. Benturan Kepentingan (Pasal 12i)</b></td><td>Pejabat <b>turut serta</b> dalam pengadaan/pemborongan yang ditugaskan kepadanya untuk diurus/diawasi</td><td>PPK mengarahkan spesifikasi teknis ke perusahaan milik adiknya meski harga sesuai pagu</td></tr>' +
    '</tbody></table></div>' +

    '<h4>Peta Pembeda 9 Nilai Integritas KPK di Soal HOTS (Model "[Nilai], karena ...")</h4>' +
    '<p>Pada soal TWK Integritas terbaru, semua 5 opsi memakai format <i>"[Nilai], karena ..."</i> dan sama-sama terlihat benar sesuai cerita. Kuncinya ada pada <b>fase tindakan yang ditanyakan kalimat terakhir</b>:</p>' +
    '<div class="tbw"><table class="tb"><thead><tr><th>Kelompok &amp; Nilai</th><th>Pembeda Tajam di Soal BKN</th><th>Contoh Frasa Pemicu di Kasus</th></tr></thead><tbody>' +
    '<tr><td><b>Inti · Jujur</b></td><td>Berterus terang menyampaikan fakta/kesalahan apa adanya, tidak memanipulasi data</td><td>Mengakui kelalaian kepada warga; melapor kelebihan pengembalian dana yang tak diketahui orang lain</td></tr>' +
    '<tr><td><b>Inti · Tanggung Jawab</b></td><td><b>Menuntaskan amanah/mandat</b> dan memperbaiki kekeliruan sampai selesai (sering muncul <i>setelah</i> jujur!)</td><td>Setelah mengakui salah, langsung menindaklanjuti usulan/mandat yang terlewat hingga tuntas</td></tr>' +
    '<tr><td><b>Inti · Disiplin</b></td><td>Taat waktu, aturan, dan urutan SOP secara konsisten meski tanpa diawasi</td><td>Tetap datang tepat waktu dan ikuti semua tahap verifikasi SOP walau loket sepi</td></tr>' +
    '<tr><td><b>Sikap · Berani</b></td><td>Menegakkan kebenaran <b>meski menghadapi tekanan, risiko, ancaman, atau relasi kuasa</b></td><td>Menolak perintah atasan yang melanggar aturan; melapor kecurangan meski ditekan pejabat senior</td></tr>' +
    '<tr><td><b>Sikap · Peduli</b></td><td>Peka dan tergerak membantu kesulitan orang lain di luar kewajiban minimalnya</td><td>Membantu lansia kebingungan di lobi setelah tugas utamanya selesai</td></tr>' +
    '<tr><td><b>Sikap · Adil</b></td><td>Objektif, tidak pilih kasih, memberi hak/perlakuan setara sesuai aturan tanpa pandang kedekatan</td><td>Memperlakukan berkas kerabat/pejabat persis sama dengan pelamar umum</td></tr>' +
    '<tr><td><b>Etos · Mandiri</b></td><td>Berusaha mengerjakan dan mempelajari tugas sendiri tanpa bergantung pada orang lain</td><td>Mempelajari regulasi dan menyusun draf awal sendiri sebelum minta arahan</td></tr>' +
    '<tr><td><b>Etos · Kerja Keras</b></td><td>Gigih, tekun, dan pantang menyerah menyelesaikan pekerjaan berat hingga akurat</td><td>Teliti memeriksa ribuan data berantakan sampai bersih tanpa mengeluh</td></tr>' +
    '<tr><td><b>Etos · Sederhana</b></td><td>Hidup bersahaja, tidak pamer/berlebihan, dan hemat memakai fasilitas negara</td><td>Menolak renovasi ruang mewah dan tetap memakai kendaraan dinas lama yang layak</td></tr>' +
    '</tbody></table></div>' +

    '<h4>Trik 5 Detik Jawab Soal Integritas Model "[Nilai], karena ..."</h4>' +
    '<ul>' +
      '<li><b>Kunci 1 - Garis bawahi FASE WAKTU di kalimat tanya:</b> Kalau soal menanyakan <i>"saat mengakui kelalaiannya"</i> = <b>Jujur</b>. Kalau soal menanyakan <i>"setelah mengakui kelalaiannya"</i> lalu ia menindaklanjuti mandat yang tertinggal = <b>Tanggung Jawab</b>!</li>' +
      '<li><b>Kunci 2 - Cek ada tekanan/risiko atau tidak:</b> Kalau pelaku menyampaikan kebenaran di bawah ancaman sanksi, tekanan atasan, atau risiko dikucilkan = <b>Berani</b> (bukan sekadar Jujur).</li>' +
      '<li><b>Kunci 3 - Bedakan Peduli vs Adil:</b> <i>Peduli</i> = empati membantu kesulitan orang lain; <i>Adil</i> = tidak pilih kasih meski ada hubungan keluarga/jabatan.</li>' +
    '</ul>'
  );

  /* ---- #3, #4, #5: Hierarki Peraturan, 8 Lembaga Negara, Angka Wajib UUD 1945 (uud) ---- */
  add("uud",
    '<h4>Matriks Hierarki Peraturan Perundang-undangan (UU 12/2011 jo. UU 13/2022) &amp; Asas Hukum</h4>' +
    '<p>Urutan dari tertinggi ke terendah (Pasal 7 ayat 1): <b>(1) UUD 1945</b>, <b>(2) Tap MPR</b>, <b>(3) UU / Perppu</b>, <b>(4) Peraturan Pemerintah (PP)</b>, <b>(5) Peraturan Presiden (Perpres)</b>, <b>(6) Perda Provinsi</b>, <b>(7) Perda Kabupaten/Kota</b>.</p>' +
    '<div class="tbw"><table class="tb"><thead><tr><th>Asas / Jalur Uji</th><th>Makna Praktis</th><th>Contoh Penerapan di Soal</th></tr></thead><tbody>' +
    '<tr><td><b>Uji Materi di MK</b></td><td>Menguji <b>UU terhadap UUD 1945</b> (Pasal 24C ayat 1)</td><td>Warga menggugat pasal UU karena dinilai melanggar UUD 1945 -> ke <b>MK</b></td></tr>' +
    '<tr><td><b>Uji Materi di MA</b></td><td>Menguji <b>peraturan di bawah UU terhadap UU</b> (Pasal 24A ayat 1)</td><td>Uji materi PP, Perpres, Permen, atau Perda -> ke <b>MA</b>, bukan MK</td></tr>' +
    '<tr><td><b>Lex Superior Derogat Legi Inferiori</b></td><td>Aturan lebih tinggi mengesampingkan aturan lebih rendah</td><td>Perda bertentangan dengan UU -> UU yang menang</td></tr>' +
    '<tr><td><b>Lex Specialis Derogat Legi Generali</b></td><td>Aturan khusus mengesampingkan aturan umum (sederajat)</td><td>UU Tipikor (khusus) mengesampingkan KUHP (umum)</td></tr>' +
    '<tr><td><b>Lex Posterior Derogat Legi Priori</b></td><td>Aturan baru mengesampingkan aturan lama (sederajat)</td><td>UU ASN 20/2023 menggantikan UU ASN 5/2014</td></tr>' +
    '</tbody></table></div>' +

    '<h4>Peta Kewenangan 8 Lembaga Negara Pasca-Amandemen UUD 1945</h4>' +
    '<p>Pasca-Amandemen, <b>tidak ada lagi lembaga tertinggi negara</b>. Seluruh lembaga sejajar dalam sistem <i>checks and balances</i>:</p>' +
    '<div class="tbw"><table class="tb"><thead><tr><th>Lembaga</th><th>Kewenangan Kunci (Wajib Hafal)</th><th>Jebakan Klasik</th></tr></thead><tbody>' +
    '<tr><td><b>MPR</b></td><td>Ubah &amp; tetapkan UUD (Ps. 3), lantik Presiden/Wapres, berhentikan Presiden/Wapres <b>setelah putusan MK</b></td><td>Bukan lagi lembaga tertinggi &amp; tidak membuat GBHN</td></tr>' +
    '<tr><td><b>DPR</b></td><td>Bentuk UU bersama Presiden, fungsi legislasi/anggaran/pengawasan; hak <b>interpelasi</b> (minta keterangan), <b>angket</b> (selidiki), <b>menyatakan pendapat</b></td><td>Tidak bisa membubarkan Presiden; Presiden juga tidak bisa membekukan DPR (Ps. 7C)</td></tr>' +
    '<tr><td><b>DPD</b></td><td>Ajukan &amp; ikut bahas RUU terkait <b>otonomi daerah, pusat-daerah, pemekaran, SDA, perimbangan keuangan</b>; beri pertimbangan APBN/pajak/pendidikan/agama</td><td>Tidak ikut mengesahkan RUU jadi UU</td></tr>' +
    '<tr><td><b>Presiden</b></td><td>Kepala negara &amp; pemerintahan; beri <b>grasi &amp; rehabilitasi</b> (pertimbangan <b>MA</b>), beri <b>amnesti &amp; abolisi</b> (pertimbangan <b>DPR</b>)</td><td>Sering ketuker: GR-MA (Grasi/Rehabilitasi -> MA), AA-DPR (Amnesti/Abolisi -> DPR)</td></tr>' +
    '<tr><td><b>BPK</b></td><td>Periksa pengelolaan &amp; tanggung jawab keuangan negara; hasil diserahkan ke <b>DPR, DPD, DPRD</b></td><td>BPK memeriksa, bukan memutus sengketa lembaga negara</td></tr>' +
    '<tr><td><b>MA</b></td><td>Kasasi, uji peraturan di bawah UU terhadap UU, beri pertimbangan grasi &amp; rehabilitasi</td><td>Tidak menguji UU terhadap UUD (itu tugas MK)</td></tr>' +
    '<tr><td><b>MK</b></td><td>Uji UU terhadap UUD, sengketa kewenangan lembaga negara, bubarkan parpol, perselisihan hasil pemilu, wajib putus pendapat DPR soal pemakzulan</td><td>Hakim MK = <b>9 orang</b> (3 MA + 3 DPR + 3 Presiden), bukan diusulkan KY</td></tr>' +
    '<tr><td><b>KY</b></td><td>Mengusulkan pengangkatan <b>hakim agung (MA)</b> &amp; menjaga kehormatan/kode etik hakim</td><td>KY tidak mengadili perkara dan tidak mengusulkan hakim MK</td></tr>' +
    '</tbody></table></div>' +

    '<h4>Cheatsheet Angka &amp; Tenggat Wajib UUD 1945</h4>' +
    '<div class="tbw"><table class="tb"><thead><tr><th>Angka / Tenggat</th><th>Pasal</th><th>Aturan Konkret</th></tr></thead><tbody>' +
    '<tr><td><b>30 hari</b></td><td>Ps. 20 ayat (5) &amp; Ps. 7B ayat (6)</td><td>RUU yang disetujui bersama otomatis sah jika 30 hari tidak disahkan Presiden; MPR wajib sidang maks 30 hari setelah terima usul DPR + putusan MK</td></tr>' +
    '<tr><td><b>60 hari</b></td><td>Ps. 8 ayat (2)</td><td>MPR bersidang memilih Wapres baru dari 2 calon usulan Presiden jika Wapres kosong</td></tr>' +
    '<tr><td><b>90 hari</b></td><td>Ps. 7B ayat (4)</td><td>Batas waktu MK memeriksa, mengadili, dan memutus pendapat DPR soal pemakzulan</td></tr>' +
    '<tr><td><b>9 orang (3-3-3)</b></td><td>Ps. 24C ayat (3)</td><td>Jumlah hakim konstitusi MK: 3 diajukan MA, 3 DPR, 3 Presiden</td></tr>' +
    '<tr><td><b>1/3, 2/3, 50%+1</b></td><td>Ps. 37 ayat (1)-(4)</td><td>Amandemen UUD: usul min 1/3 anggota MPR, sidang hadir min 2/3, putusan disetujui min 50%+1 seluruh anggota MPR</td></tr>' +
    '<tr><td><b>20% APBN/APBD</b></td><td>Ps. 31 ayat (4)</td><td>Prioritas minimal anggaran pendidikan nasional</td></tr>' +
    '</tbody></table></div>'
  );

  /* ---- #6: 3 Asas Otonomi Daerah + 6 Urusan Absolut Pusat (nkri) ---- */
  add("nkri",
    '<h4>Pembeda 3 Asas Otonomi Daerah &amp; 6 Urusan Absolut Pusat (UU 23/2014)</h4>' +
    '<div class="tbw"><table class="tb"><thead><tr><th>Asas</th><th>Inti Mekanisme</th><th>Contoh Konkret di Soal</th></tr></thead><tbody>' +
    '<tr><td><b>Desentralisasi</b></td><td><b>Penyerahan</b> urusan dari Pusat ke Daerah Otonom (jadi wewenang penuh daerah)</td><td>Pemda mengatur izin usaha daerah, dinas pendidikan dasar, dan perda retribusi</td></tr>' +
    '<tr><td><b>Dekonsentrasi</b></td><td><b>Pelimpahan</b> wewenang Pusat kepada <b>Gubernur sebagai wakil pemerintah pusat</b> / instansi vertikal</td><td>Gubernur membina/mengawasi bupati atas nama Pusat; kantor wilayah Kemenkumham/Kemenag</td></tr>' +
    '<tr><td><b>Tugas Pembantuan (Medebewind)</b></td><td><b>Penugasan</b> dari pemerintah lebih tinggi ke daerah/desa dengan anggaran dari pemberi tugas</td><td>Pemda/Desa membantu pelaksanaan sensus atau proyek ketahanan pangan yang dananya dari Pusat</td></tr>' +
    '</tbody></table></div>' +
    '<p class="fn"><b>6 Urusan Absolut Pemerintah Pusat (Jembatan Keledai: PO-HAN-KAM-YUS-MON-AG):</b> (1) <b>Po</b>litik Luar Negeri, (2) Perta<b>han</b>an, (3) Kea<b>kam</b>anan, (4) <b>Yus</b>tisi (hukum/peradilan), (5) <b>Mon</b>eter &amp; Fiskal Nasional (mata uang, pajak pusat, bea masuk), (6) <b>Ag</b>ama. Daerah dilarang membuat Perda yang menabrak 6 urusan ini.</p>'
  );

  /* ---- #7: Peta Kritis Pancasila: 6 Kedudukan, Pasangan Rawan Ketuker & 6 Model Soal HOTS (pancasila) ---- */
  add("pancasila",
    '<h4>Peta 6 Kedudukan &amp; Fungsi Pancasila (Kunci Soal Pilihan Nomor 1-5)</h4>' +
    '<div class="tbw"><table class="tb"><thead><tr><th>Kedudukan Pancasila</th><th>Ciri Khas di Soal BKN (Kata Kunci)</th></tr></thead><tbody>' +
    '<tr><td><b>1. Dasar Negara</b><br><i>(Staatsfundamentalnorm)</i></td><td><b>Cita-cita hukum</b> (<i>Rechtsidee</i>) yang wajib ditaati seluruh bangsa, <b>sumber dari segala sumber hukum</b> (Pasal 2 UU 12/2011), serta <b>landasan penyelenggaraan negara</b> dan penyusunan RUU/Perda oleh DPR &amp; pemerintah.</td></tr>' +
    '<tr><td><b>2. Ideologi Negara</b></td><td><b>Filter/penyaring budaya asing</b> yang masuk, <b>pedoman dan arah pembangunan nasional</b>, serta sistem nilai pemersatu cita-cita bangsa.</td></tr>' +
    '<tr><td><b>3. Pandangan Hidup</b><br><i>(Weltanschauung)</i></td><td>Pedoman <b>sikap dan perilaku warga sehari-hari</b> dalam bermasyarakat, berinteraksi, dan menyelesaikan masalah hidup.</td></tr>' +
    '<tr><td><b>4. Kepribadian / Jiwa Bangsa</b></td><td><b>Ciri khas yang membedakan Indonesia dengan bangsa lain</b>; digali langsung dari nilai luhur nusantara (inilah alasan utama Pancasila diterima di tengah perdebatan paham agama, sekuler, dan sosialis saat awal kemerdekaan).</td></tr>' +
    '<tr><td><b>5. Perjanjian Luhur Bangsa</b></td><td>Kesepakatan final para pendiri bangsa (PPKI, 18 Agustus 1945) yang mengikat seluruh rakyat lintas golongan.</td></tr>' +
    '<tr><td><b>6. Ideologi Terbuka</b></td><td><b>Nilai Dasar</b> tetap (5 sila), <b>Nilai Instrumental</b> berkembang lewat UU/PP/Perda, <b>Nilai Praksis</b> hidup dalam perilaku harian; adaptif zaman tanpa mengubah jati diri.</td></tr>' +
    '</tbody></table></div>' +

    '<h4>Peta Kritis Pasangan Sila Rawan Ketuker &amp; Aturan Hierarki Sila (HOTS)</h4>' +
    '<div class="tbw"><table class="tb"><thead><tr><th>Pasangan Rawan Ketuker</th><th>Cara Bedakan dalam 3 Detik</th></tr></thead><tbody>' +
    '<tr><td><b>Sila 1 vs Sila 4 (Hierarki Sila!)</b></td><td><b>Sila 1 (Ketuhanan)</b> menjamin otonomi &amp; kebebasan beribadah. <b>Musyawarah/rapat (Sila 4) TIDAK BOLEH</b> dipakai untuk memotong durasi, menggeser, atau mengatur tata ibadah suatu umat beragama. Acara sosial/ramah tamah yang wajib menyesuaikan jadwal ibadah umat tersebut!</td></tr>' +
    '<tr><td><b>Sila 2 vs Sila 5 (Favorit Nomor 1-5)</b></td><td><b>Sila 2 (Kemanusiaan):</b> martabat &amp; empati personal: <i>tidak membedakan pertemanan berdasar suku/ras, santunan anak yatim, prioritas evakuasi lansia/anak/ibu hamil, layanan kesehatan tanpa beda status, bela kebenaran</i>.<br><b>Sila 5 (Keadilan Sosial):</b> hak-kewajiban &amp; pemerataan ekonomi: <i>membagi tugas secara adil, laksanakan kewajiban penuh tanggung jawab, menghargai hasil karya orang lain, bantuan modal usaha/ekonomi, tidak boros/hidup mewah</i>.</td></tr>' +
    '<tr><td><b>Sila 3 vs Sila 4</b></td><td><b>Sila 3 (Persatuan):</b> keutuhan &amp; kerukunan lintas golongan: <i>meluruskan isu pemecah belah, kerja bakti lintas RT/suku, cinta produk dalam negeri, dahulukan kepentingan bangsa</i>.<br><b>Sila 4 (Kerakyatan):</b> proses ambil keputusan: <i>kumpulkan ketua RT untuk musyawarah, tidak paksakan kehendak, jalankan hasil rapat dengan tanggung jawab</i>.</td></tr>' +
    '</tbody></table></div>' +

    '<h4>Trik Bedah Soal Narasi Panjang Multi-Sila ("Secara Berturut-turut")</h4>' +
    '<ul>' +
      '<li><b>Beri angka sila langsung saat membaca:</b> Di narasi 6-7 kalimat (misal kasus banjir atau pelayanan desa), satu tokoh biasanya melakukan 4 aksi sekaligus. Tandai cepat: <i>musyawarah = 4</i>, <i>evakuasi rentan = 2</i>, <i>redam isu &amp; kerja bakti lintas RT = 3</i>, <i>bantuan modal usaha = 5</i>.</li>' +
      '<li><b>Cek urutan kata "secara berturut-turut":</b> Kalau soal minta <b>Sila ke-2 dan Sila ke-3</b>, aksi pertama di opsi WAJIB Sila 2 dan aksi kedua WAJIB Sila 3. Opsi yang terbalik urutannya atau menyelipkan aksi Sila 4/5 langsung coret!</li>' +
      '<li><b>Waspada jebakan "semua opsi tampak toleran":</b> Pada soal Sila 1, opsi yang mengajak <i>rapat menyepakati durasi ibadah</i> atau <i>minta perwakilan agama lain mengatur acara ibadah</i> adalah jebakan halus: urusan ibadah adalah hak penuh umat yang menjalankan.</li>' +
    '</ul>'
  );

  /* ---- #8, #9, #10: EYD V, 100 Kata Baku BKN, Kalimat Efektif & Paragraf (bhs) ---- */
  add("bhs",
    '<h4>Kaidah EYD Edisi V (Permendikbudristek 2022) Paling Sering Dijebak</h4>' +
    '<div class="tbw"><table class="tb"><thead><tr><th>Topik EYD V</th><th>Aturan Baku</th><th>Salah vs Benar</th></tr></thead><tbody>' +
    '<tr><td><b>di- (Kata Depan vs Imbuhan)</b></td><td>Dipisah jika menunjuk tempat/arah (bisa diganti <i>ke/dari</i>); dirangkai jika kata kerja pasif (bisa diganti <i>me-</i>)</td><td>Salah: <i>dikantor, di jual</i><br>Benar: <b>di kantor, dijual</b></td></tr>' +
    '<tr><td><b>Huruf Kapital Hari/Bulan/Geografi</b></td><td>Hari, bulan, dan geografi diikuti nama diri -> kapital. Tanpa nama diri -> kecil.</td><td>Salah: <i>senin, 5 agustus di Aula Utama</i><br>Benar: <b>Senin, 5 Agustus di aula utama; Sungai Musi</b></td></tr>' +
    '<tr><td><b>Huruf Kapital Jabatan &amp; Gelar</b></td><td>Kapital jika diikuti nama orang/instansi/wilayah tertentu. Kecil jika umum.</td><td>Benar: <b>Presiden Hatta, Gubernur Jawa Barat</b>; tetapi: <b>para gubernur, seorang presiden</b></td></tr>' +
    '<tr><td><b>Tanda Koma (,) Wajib</b></td><td>Wajib sebelum konjungsi pertentangan <b>tetapi, melainkan, sedangkan</b>. Tidak sebelum <i>bahwa, karena, agar</i> di tengah kalimat biasa.</td><td>Benar: <b>Rapat dimulai pukul 09.00, sedangkan kepala dinas masih bertugas.</b></td></tr>' +
    '<tr><td><b>Singkatan &amp; Gelar</b></td><td>a.n., d.a., u.b., s.d., dkk., yth. (titik); gelar belakang dipisah koma: <b>Dr. Budi Santoso, M.Si.</b></td><td>Salah: <i>s/d, a/n, Bpk. Budi S.H</i><br>Benar: <b>s.d., a.n., Budi, S.H.</b></td></tr>' +
    '</tbody></table></div>' +

    '<h4>Daftar 100 Kata Baku vs Tidak Baku Favorit BKN (Dikelompokkan per Pola)</h4>' +
    '<p>Jangan dihafal acak. Perhatikan 4 pola perubahan bunyi agar sekali lihat langsung tahu bentuk bakunya:</p>' +
    '<div class="tbw"><table class="tb"><thead><tr><th>Pola Kesalahan</th><th>Bentuk Baku (Yang Benar di Soal BKN)</th></tr></thead><tbody>' +
    '<tr><td><b>1. Serapan -is/-ik/-i (bukan -a/-ir)</b></td><td><b>analisis</b> (bukan analisa), <b>hipotesis</b>, <b>sintesis</b>, <b>diagnosis</b>, <b>praktik</b> (bukan praktek), <b>teknik</b>, <b>runtut</b>, <b>hierarki</b>, <b>kategori</b>, <b>teori</b>, <b>efektivitas</b> (bukan efektifitas), <b>produktivitas</b>, <b>kreativitas</b>, <b>sportivitas</b>, <b>aktivitas</b>, <b>objektivitas</b>, <b>kualitas</b>, <b>kuantitas</b>, <b>legalisasi</b> (bukan legalisir), <b>koordinasi</b>, <b>standardisasi</b> (bukan standarisasi), <b>modernisasi</b>, <b>komoditas</b>, <b>realitas</b>, <b>formalitas</b>.</td></tr>' +
    '<tr><td><b>2. Vokal i/e/u/o &amp; Hilang Huruf</b></td><td><b>risiko</b> (bukan resiko), <b>izin</b> (bukan ijin), <b>sistem</b> (bukan sistim), <b>atlet</b> (bukan atlit), <b>apotek</b> (bukan apotik), <b>karier</b> (bukan karir), <b>nasihat</b> (bukan nasehat), <b>sekadar</b> (bukan sekedar), <b>hakikat</b> (bukan hakekat), <b>kaidah</b> (bukan kaedah), <b>materai -> meterai</b> (baku: <b>meterai</b>), <b>kuitansi</b> (bukan kwitansi), <b>jadwal</b> (bukan jadual), <b>kualitas</b>, <b>cenderamata</b> (bukan cinderamata), <b>cendekiawan</b>, <b>saksama</b> (bukan seksama), <b>teladan</b> (bukan tauladan), <b>ubah/mengubah</b> (bukan merubah), <b>andal</b> (bukan handal), <b>hembus -> embus</b>, <b>terampil</b> (bukan trampil), <b>tenteram</b> (bukan tentram), <b>negeri</b>, <b>utang</b> (bukan hutang).</td></tr>' +
    '<tr><td><b>3. Konsonan f/p/v/z/s/j</b></td><td><b>aktif</b>, <b>efektif</b>, <b>subjektif</b>, <b>objektif</b>, <b>inovatif</b>, <b>kreatif</b>, <b>nafsu</b>, <b>nafas -> napas</b> (baku: <b>napas</b>), <b>paham</b> (bukan faham), <b>pikir</b> (bukan fikir), <b>provinsi</b> (bukan propinsi), <b>november</b>, <b>zaman</b> (bukan jaman), <b>asas</b> (bukan azas), <b>azab</b>, <b>azan</b>, <b>ijazah</b> (bukan ijasah), <b>jenazah</b>, <b>ustaz</b>, <b>salat</b>, <b>masjid</b>, <b>ramadan</b>, <b>rida</b>, <b>doa</b>.</td></tr>' +
    '<tr><td><b>4. Gabungan Kata &amp; Imbuhan</b></td><td><b>tanggung jawab</b> (pisah), <b>pertanggungjawaban</b> (rangkai), <b>kerja sama</b> (pisah), <b>bekerja sama</b> (pisah), <b>terima kasih</b> (pisah), <b>orang tua</b> (pisah), <b>tanda tangan</b> (pisah), <b>menandatangani</b> (rangkai), <b>sebar luas</b>, <b>menyebarluaskan</b> (rangkai), <b>olahraga</b> (rangkai), <b>matahari</b> (rangkai), <b>beasiswa</b> (rangkai), <b>daripada</b> (rangkai), <b>apabila</b> (rangkai), <b>barangkali</b> (rangkai), <b>kacamata</b> (rangkai), <b>antarkota</b> (rangkai), <b>pascasarjana</b> (rangkai), <b>nonformal</b> (rangkai), <b>subbagian</b> (rangkai), <b>prasyarat</b> (rangkai), <b>tunaaksara</b> (rangkai), <b>ekstrakurikuler</b> (rangkai), <b>multifungsi</b> (rangkai).</td></tr>' +
    '</tbody></table></div>' +

    '<h4>Bedah Kalimat Efektif &amp; Penalaran Paragraf</h4>' +
    '<ul>' +
      '<li><b>Bebas Pleonasme (kata mubazir):</b> Hindari <i>para hadirin sekalian</i> (cukup <b>hadirin</b>), <i>naik ke atas</i> (cukup <b>naik</b>), <i>saling tolong-menolong</i> (cukup <b>saling menolong</b> atau <b>tolong-menolong</b>), <i>agar supaya</i> (pilih salah satu), <i>demi untuk</i> (pilih salah satu), <i>sangat efektif sekali</i> (cukup <b>sangat efektif</b>).</li>' +
      '<li><b>Wajib punya Subjek (S) + Predikat (P) jelas:</b> Jangan menaruh kata depan (<i>bagi, dalam, untuk, kepada, di</i>) di depan subjek. Salah: <i>Bagi seluruh peserta harap hadir.</i> Benar: <b>Seluruh peserta harap hadir.</b></li>' +
      '<li><b>Paralelisme (kesejajaran imbuhan):</b> Jika rincian memakai <i>me-</i>, semua rincian harus <i>me-</i>. Salah: <i>Tugasnya mencatat, mengarsipkan, dan pengecekan data.</i> Benar: <b>Tugasnya mencatat, mengarsipkan, dan mengecek data.</b></li>' +
      '<li><b>Cari Ide Pokok Paragraf dalam 10 Detik:</b> Cek kalimat pertama (deduktif) dan kalimat terakhir (induktif, sering ditandai <i>oleh karena itu, jadi, dengan demikian</i>). Ide pokok harus <b>merangkum seluruh isi paragraf</b>, bukan cuma satu contoh detail di tengah.</li>' +
    '</ul>'
  );
})();
