/* ==========================================================================
   Saku CPNS v435 - Paket Update 15 Soal HOTS 2026/2027 (5 TWK, 5 TIU, 5 TKP)
   Mengacu Kepmen PANRB 674/2026. Panjang opsi seimbang (anti-giveaway) &
   pembahasan langkah-demi-langkah. Masuk otomatis ke QZ dan __ARENA_NEW.
   ========================================================================== */
(function () {
  "use strict";
  try {
    var TWK_ITEMS = [
      {
        id: "int",
        q: "Seorang Pejabat Pembuat Komitmen (PPK) di sebuah dinas kabupaten menerima voucer belanja digital senilai Rp750.000 lewat pesan pribadi dari perwakilan vendor yang baru saja menang tender terbuka pengadaan jaringan internet. Beberapa rekan kerjanya menyarankan agar voucer dipakai saja untuk beli camilan rapat karena proses lelangnya sudah transparan dan nilainya dianggap kecil. Sikap paling tepat sesuai aturan integritas ASN dan UU Tipikor adalah...",
        o: [
          "Menolak voucer atau melaporkannya ke UPG/KPK maksimal 30 hari kerja",
          "Menggunakan voucer tersebut untuk membeli perlengkapan rapat seluruh tim",
          "Menyimpan voucer terlebih dahulu sampai proyek selesai tanpa masalah",
          "Mengembalikan voucer secara lisan tanpa perlu membuat catatan apa pun",
          "Menyerahkan voucer kepada staf honorer sebagai bentuk kepedulian sosial"
        ],
        a: 0,
        e: "Kunci A. Biar pun lelangnya bersih dan nilainya kelihatan kecil, voucer dari vendor proyek tetap masuk gratifikasi terlarang (Pasal 12B UU Tipikor). Aturan mainnya jelas: tolak dari awal, atau kalau sudah terlanjur masuk ke akun/HP, lapor ke KPK/UPG maksimal 30 hari kerja. Dipakai buat rapat tim (Opsi B) atau dikasih ke honorer (Opsi E) tetap dihitung menerima!"
      },
      {
        id: "uud",
        q: "DPR dan Presiden telah menyetujui bersama sebuah Rancangan Undang-Undang tentang pelayanan publik dalam rapat paripurna. Namun, karena masih ada beberapa catatan teknis di kalangan kementerian, hingga hari ke-30 sejak disetujui bersama, Presiden belum juga membubuhkan tanda tangan pengesahan. Status hukum RUU tersebut menurut Pasal 20 ayat (5) UUD NRI 1945 adalah...",
        o: [
          "Batal demi hukum dan tidak boleh diajukan lagi pada masa sidang itu",
          "Sah menjadi undang-undang dan wajib diundangkan pada hari ke-31",
          "Dikembalikan ke Mahkamah Konstitusi untuk dinilai konstitusionalitasnya",
          "Ditunda otomatis hingga Presiden mengeluarkan Perppu pengganti RUU",
          "Dibahas ulang dari tingkat pertama oleh DPD bersama komisi terkait"
        ],
        a: 1,
        e: "Kunci B. Ingat angka sakti 30 hari di Pasal 20 ayat (5) UUD 1945: kalau RUU sudah disetujui bersama DPR dan Presiden, tapi sampai 30 hari belum ditandatangani Presiden, RUU itu otomatis sah jadi UU dan wajib diundangkan. Tidak batal dan tidak perlu diulang dari nol."
      },
      {
        id: "nkri",
        q: "Dengan alasan menjaga kelancaran lalu lintas kota dan melindungi produk lokal, sebuah pemerintah kabupaten mengeluarkan surat edaran yang melarang truk logistik berpelat nomor luar provinsi melintas di ruas jalan nasional wilayahnya. Akibatnya, pasokan bahan pangan ke dua provinsi tetangga terlambat dan harga pasar melonjak. Ditinjau dari prinsip NKRI dan UU 23/2014 tentang Pemerintahan Daerah, kebijakan bupati tersebut keliru karena...",
        o: [
          "Pemerintah daerah hanya berwenang mengatur retribusi pasar tradisional",
          "Distribusi pangan sepenuhnya menjadi tugas aparat keamanan perbatasan",
          "Jalan nasional dan kelancaran lalu lintas barang adalah urusan pusat",
          "Setiap bupati wajib meminta izin tertulis ke seluruh gubernur tetangga",
          "Kendaraan logistik tidak boleh dikenai aturan lalu lintas di daerah"
        ],
        a: 2,
        e: "Kunci C. Otonomi daerah dalam NKRI bukan berarti daerah bebas menutup akses antarwilayah. Ruas jalan nasional dan kelancaran arus distribusi barang lintas provinsi merupakan kewenangan Pemerintah Pusat, jadi pemda tidak boleh memblokir sepihak."
      },
      {
        id: "pancasila",
        q: "Sebuah desa terpencil mendapat bantuan pembangunan satu unit puskesmas pembantu. Dalam rapat warga, Dusun Utara dan Dusun Selatan sama-sama ngotot ingin bangunan didirikan di wilayahnya agar paling dekat. Kepala desa tidak langsung memutus sepihak, melainkan memetakan jarak tempuh seluruh dusun secara terbuka lalu mengajak warga menyepakati titik tengah yang paling adil diakses semua keluarga. Sikap tersebut paling tepat mencerminkan perpaduan sila...",
        o: [
          "Ketuhanan Yang Maha Esa dan Persatuan Indonesia",
          "Kemanusiaan yang Adil dan Beradab serta Persatuan Indonesia",
          "Kerakyatan (Sila ke-4) dan Keadilan Sosial (Sila ke-5)",
          "Persatuan Indonesia dan Ketuhanan Yang Maha Esa",
          "Kemanusiaan yang Adil dan Beradab serta Ketuhanan Yang Maha Esa"
        ],
        a: 2,
        e: "Kunci C. Lihat dua hal yang terjadi: (1) kepala desa mengajak diskusi terbuka tanpa memaksakan suara = Sila ke-4 (musyawarah); (2) memilih titik tengah supaya semua dusun dapat akses layanan kesehatan secara merata = Sila ke-5 (keadilan sosial)."
      },
      {
        id: "bela",
        q: "Menjelang pengumuman hasil seleksi CPNS, beredar tautan palsu yang tampilannya mirip portal resmi SSCASN dan meminta pelamar mengisi NIK serta nomor rekening untuk 'verifikasi kelulusan'. Seorang ASN yang sedang libur akhir pekan langsung mengecek ke humas instansi, melaporkan situs palsu tersebut ke BSSN/Komdigi agar diblokir, lalu ikut menyebarkan pengumuman resmi di grup warga. Tindakan tersebut wujud bela negara pada aspek...",
        o: [
          "Kesadaran berbangsa melalui keamanan siber dan perlindungan publik",
          "Kesiapan wajib militer cadangan untuk operasi pertahanan darat",
          "Pengawasan administratif internal khusus pegawai di unit kerjanya",
          "Penerapan netralitas birokrasi menjelang pemilihan kepala daerah",
          "Pelestarian budaya daerah melalui konten informasi di media sosial"
        ],
        a: 0,
        e: "Kunci A. Bela negara hari ini bukan cuma soal senjata; penipuan digital dan pencurian data warga masuk ancaman nonmiliter. Gerak cepat melapor situs phishing ke BSSN/Komdigi dan meluruskan info ke publik adalah aksi bela negara nyata sesuai peran ASN."
      },
      {
        id: "nas",
        q: "Sebuah komunitas pemuda mempromosikan produk UMKM lokal di media sosial sambil mengejek dan mengajak memboikot produk negara lain dengan narasi merendahkan martabat bangsa tersebut. Ditinjau dari nilai nasionalisme Pancasila, tindakan itu keliru karena mengarah pada...",
        o: [
          "Patriotisme modern yang wajar di tengah persaingan dagang global",
          "Chauvinisme yang merendahkan bangsa lain dan melanggar kemanusiaan",
          "Primordialisme kedaerahan yang mengutamakan kepentingan satu kelompok tertentu",
          "Kosmopolitanisme yang menolak peran negara dalam perdagangan",
          "Liberalisme ekonomi yang membuka pasar seluas-luasnya tanpa batas"
        ],
        a: 1,
        e: "Kunci B. Nasionalisme Indonesia bersifat terbuka dan menghargai bangsa lain (Sila ke-2 dan ke-3). Mencintai produk sendiri itu baik, tetapi merendahkan bangsa lain adalah chauvinisme (nasionalisme sempit)."
      },
      {
        id: "bti",
        q: "Di sebuah kecamatan yang warganya beragam, panitia perayaan hari jadi daerah memutuskan hanya menampilkan kesenian dari suku mayoritas agar acara lebih cepat dan seragam. Prinsip Bhinneka Tunggal Ika yang terabaikan dari keputusan tersebut adalah...",
        o: [
          "Persatuan dibangun lewat penghormatan keragaman, bukan penyeragaman",
          "Kebudayaan daerah wajib diganti total menjadi budaya modern nasional",
          "Kelompok minoritas harus menyelenggarakan perayaan terpisah sendiri",
          "Pemerintah daerah dilarang mendanai kegiatan seni budaya tradisional",
          "Keseragaman budaya adalah syarat mutlak agar tidak muncul konflik"
        ],
        a: 0,
        e: "Kunci A. Bhinneka Tunggal Ika berarti 'berbeda-beda tetapi tetap satu' (tunggal berarti satu, bukan seragam). Menyingkirkan keragaman demi keseragaman justru melemahkan inklusivitas dan persatuan."
      },
      {
        id: "bhs",
        q: "Bacalah kalimat berikut: 'Bagi seluruh peserta seleksi yang belum mengunggah berkas asli diharap segera melengkapinya sebelum pukul 23.59 WIB.' Perbaikan paling tepat agar kalimat tersebut menjadi kalimat efektif baku adalah...",
        o: [
          "Menghapus kata 'Bagi' agar kalimat memiliki subjek yang jelas",
          "Mengganti kata 'melengkapinya' menjadi 'dilengkapi oleh peserta'",
          "Menambahkan kata 'agar supaya' tepat sebelum kata 'segera'",
          "Memindahkan keterangan waktu 'sebelum pukul 23.59 WIB' ke awal",
          "Mengganti kata 'seluruh' dengan 'para semua' agar lebih tegas"
        ],
        a: 0,
        e: "Kunci A. Kata depan 'Bagi' di awal kalimat membuat subjek ('seluruh peserta seleksi...') berubah menjadi keterangan, sehingga kalimat kehilangan subjek. Menghapus 'Bagi' membuat struktur S-P-O-K menjadi efektif."
      },
      {
        id: "uud",
        q: "Apabila sekelompok warga menilai sebuah Peraturan Menteri bertentangan dengan Undang-Undang di atasnya, lembaga negara yang berwenang melakukan pengujian (judicial review) terhadap peraturan tersebut menurut UUD NRI 1945 adalah...",
        o: [
          "Mahkamah Konstitusi karena menyangkut hak konstitusional warga",
          "Mahkamah Agung karena menguji peraturan di bawah undang-undang",
          "Komisi Yudisial sebagai pengawas perilaku dan putusan hakim",
          "Dewan Perwakilan Rakyat melalui hak angket terhadap menteri",
          "Majelis Permusyawaratan Rakyat lewat sidang istimewa tahunan"
        ],
        a: 1,
        e: "Kunci B. Berdasarkan Pasal 24A ayat (1) UUD NRI 1945, Mahkamah Agung (MA) berwenang menguji peraturan perundang-undangan di bawah UU terhadap UU. Mahkamah Konstitusi (MK) hanya menguji UU terhadap UUD 1945."
      },
      {
        id: "int",
        q: "Seorang ketua panitia pengadaan mengetahui bahwa perusahaan milik adik kandungnya ikut mendaftar sebagai salah satu peserta lelang terbuka. Meskipun proses lelang dilakukan secara elektronik, langkah berintegritas sesuai prinsip pencegahan benturan kepentingan adalah...",
        o: [
          "Melaporkan hubungan kekeluargaan secara tertulis dan mengundurkan diri dari panitia",
          "Tetap menjadi ketua panitia asalkan berjanji menilai seluruh peserta secara objektif",
          "Meminta adiknya mengganti nama direktur perusahaan agar tidak dikenali panitia lain",
          "Membiarkan proses berjalan karena sistem elektronik dianggap pasti bebas intervensi",
          "Menyerahkan penilaian teknis kepada anggota lain sambil tetap menandatangani penetapan"
        ],
        a: 0,
        e: "Kunci A. Dalam aturan pencegahan benturan kepentingan (conflict of interest), pejabat yang memiliki hubungan keluarga dengan peserta tender wajib mendeklarasikan secara tertulis dan menarik diri (recusal) dari proses pengambilan keputusan."
      },
      {
        id: "pancasila",
        q: "Seorang pejabat publik kerap memamerkan koleksi barang mewah di media sosial pribadi saat masyarakat di wilayah kerjanya sedang menghadapi kenaikan harga bahan pokok. Perilaku tersebut bertentangan dengan nilai pengamalan Pancasila khususnya...",
        o: [
          "Sila ke-5 tentang tidak bergaya hidup mewah dan menjaga rasa keadilan sosial",
          "Sila ke-4 tentang kewajiban mengikuti hasil musyawarah perwakilan daerah",
          "Sila ke-3 tentang penggunaan bahasa persatuan dalam komunikasi resmi",
          "Sila ke-1 tentang kebebasan menjalankan ibadah sesuai agama masing-masing",
          "Sila ke-2 tentang kewajiban menjaga hubungan diplomatik antarnegara sahabat"
        ],
        a: 0,
        e: "Kunci A. Salah satu butir pengamalan Sila ke-5 (Keadilan Sosial) adalah tidak menggunakan hak milik untuk hal yang bersifat pemborosan dan gaya hidup mewah, serta peka terhadap kondisi kesejahteraan masyarakat."
      },
      {
        id: "nkri",
        q: "Sebuah pemerintah provinsi berencana menerbitkan mata uang lokal sendiri yang berlaku wajib di seluruh transaksi wisata daerah untuk meningkatkan pendapatan asli daerah. Kebijakan tersebut melanggar pembagian urusan pemerintahan UU 23/2014 karena...",
        o: [
          "Urusan moneter dan fiskal nasional merupakan kewenangan absolut pemerintah pusat",
          "Penerbitan mata uang daerah wajib disetujui terlebih dahulu oleh DPRD kabupaten",
          "Transaksi pariwisata hanya boleh menggunakan pembayaran tunai di seluruh wilayah",
          "Pemerintah provinsi hanya berwenang mengatur sektor pertanian dan kehutanan",
          "Setiap mata uang lokal harus dicetak di luar negeri agar terjamin keamanannya"
        ],
        a: 0,
        e: "Kunci A. Berdasarkan UU 23/2014 tentang Pemerintahan Daerah, ada 6 urusan pemerintahan absolut yang sepenuhnya menjadi wewenang pusat: politik luar negeri, pertahanan, keamanan, yustisi, moneter dan fiskal nasional, serta agama."
      },
      {
        id: "bela",
        q: "Ketika terjadi bencana banjir bandang di daerah lain, seorang ASN menyisihkan sebagian penghasilannya melalui lembaga resmi, memverifikasi berita sebelum dibagikan agar tidak memicu kepanikan, dan tetap menjaga kualitas layanan di kantornya. Perilaku ini mencerminkan nilai bela negara...",
        o: [
          "Rela berkorban untuk bangsa dan sadar berbangsa-bernegara secara nonfisik",
          "Kesiapan mengikuti pelatihan senjata sebagai komponen utama pertahanan",
          "Pengambilalihan fungsi aparat penanggulangan bencana di lokasi kejadian",
          "Penerapan politik luar negeri bebas aktif dalam kerja sama internasional",
          "Kewajiban administratif khusus bagi pegawai yang bekerja di bidang sosial"
        ],
        a: 0,
        e: "Kunci A. Bela negara bagi ASN tidak terbatas pada angkat senjata, melainkan diwujudkan lewat aksi nonfisik: rela berkorban membantu sesama, menangkal hoaks, dan menjalankan tugas pelayanan publik dengan penuh tanggung jawab."
      },
      {
        id: "bhs",
        q: "Manakah di antara kelompok kata berikut yang SELURUHNYA merupakan kata baku sesuai KBBI dan EYD V?",
        o: [
          "analisis, risiko, apotek, kuitansi, sekadar",
          "analisa, resiko, apotik, kwitansi, sekedar",
          "analisis, resiko, apotek, kuitansi, sekadar",
          "analisa, risiko, apotek, kwitansi, sekadar",
          "analisis, risiko, apotik, kuitansi, sekedar"
        ],
        a: 0,
        e: "Kunci A. Bentuk baku menurut KBBI adalah analisis (bukan analisa), risiko (bukan resiko), apotek (bukan apotik), kuitansi (bukan kwitansi), dan sekadar (bukan sekedar)."
      },
      {
        id: "uud",
        q: "Dalam hal Presiden dan Wakil Presiden mangkat, berhenti, atau tidak dapat melakukan kewajibannya secara bersamaan, siapa yang melaksanakan tugas kepresidenan hingga MPR memilih Presiden dan Wakil Presiden baru paling lambat 30 hari?",
        o: [
          "Menteri Luar Negeri, Menteri Dalam Negeri, dan Menteri Pertahanan secara bersama-sama",
          "Ketua MPR bersama Ketua DPR dan Ketua Mahkamah Agung secara bergantian",
          "Panglima TNI bersama Kapolri hingga pemilihan umum presiden dipercepat selesai",
          "Menteri Sekretaris Negara atas persetujuan Dewan Perwakilan Rakyat",
          "Ketua Mahkamah Konstitusi dibantu seluruh pimpinan komisi DPR RI"
        ],
        a: 0,
        e: "Kunci A. Sesuai Pasal 8 ayat (3) UUD NRI 1945, pelaksana tugas kepresidenan secara bersama-sama adalah Menteri Luar Negeri, Menteri Dalam Negeri, dan Menteri Pertahanan, dan selambat-lambatnya 30 hari MPR menyelenggarakan sidang memilih Presiden dan Wakil Presiden baru."
      },
      {
        id: "int",
        q: "Seorang bendahara dinas menggunakan sementara sisa dana kas kegiatan sebesar Rp5 juta untuk biaya berobat keluarganya, lalu mengembalikannya utuh dua hari kemudian sebelum pemeriksaan BPK dimulai. Menurut Pasal 4 UU Tipikor, pengembalian uang tersebut...",
        o: [
          "Tidak menghapuskan dipidananya pelaku atas tindak pidana korupsi yang telah terjadi",
          "Otomatis menggugurkan seluruh sanksi pidana maupun disiplin kepegawaiannya",
          "Dianggap sah secara administratif selama ada surat izin lisan dari rekan kerja",
          "Hanya dikenai teguran tertulis ringan karena tidak menimbulkan kerugian akhir",
          "Membuat perkara cukup diselesaikan secara kekeluargaan di tingkat internal unit"
        ],
        a: 0,
        e: "Kunci A. Pasal 4 UU 31/1999 (UU Tipikor) menegaskan bahwa pengembalian kerugian keuangan negara tidak menghapuskan dipidananya pelaku tindak pidana korupsi; pengembalian hanya menjadi salah satu faktor yang meringankan dalam putusan hakim."
      },
      {
        id: "bti",
        q: "Dua warga di lingkungan perumahan berbeda keyakinan. Saat salah satu warga merayakan hari besar keagamaannya, tetangganya membantu mengatur parkir tamu di depan gang tanpa mengikuti ritual ibadahnya. Sikap tersebut paling tepat mencerminkan...",
        o: [
          "Toleransi aktif yang menghargai perbedaan tanpa mencampuradukkan ajaran",
          "Sinkretisme yang menggabungkan seluruh tata cara ibadah menjadi satu bentuk",
          "Asimilasi paksa yang menghilangkan identitas budaya kelompok minoritas",
          "Eksklusivisme sosial yang membatasi interaksi hanya pada kelompok seagama",
          "Etnosentrisme yang menilai tradisi kelompok sendiri paling unggul"
        ],
        a: 0,
        e: "Kunci A. Toleransi dalam Bhinneka Tunggal Ika berarti saling menghormati dan membantu dalam kehidupan sosial bermasyarakat tanpa mencampuradukkan keyakinan atau ritual ibadah masing-masing."
      },
      {
        id: "nas",
        q: "Di tengah maraknya produk impor berharga murah, seorang ASN rutin menggunakan produk UMKM lokal saat dinas dan ikut mempromosikan kualitas kerajinan daerahnya di kanal resmi instansi tanpa merendahkan negara lain. Tindakan ini wujud...",
        o: [
          "Nasionalisme ekonomi yang terbuka dan mendukung kemandirian bangsa",
          "Chauvinisme ekonomi yang menolak seluruh bentuk kerja sama internasional",
          "Primordialisme sempit yang hanya membela warga satu suku kelahirannya",
          "Pelanggaran netralitas ASN karena mempromosikan kegiatan usaha warga",
          "Proteksionisme ilegal yang melanggar aturan perdagangan bebas dunia"
        ],
        a: 0,
        e: "Kunci A. Mencintai dan menggerakkan ekonomi produk dalam negeri tanpa merendahkan bangsa lain merupakan wujud nyata nasionalisme Pancasila di bidang ekonomi."
      },
      {
        id: "pancasila",
        q: "Ketika terjadi perbedaan pendapat tajam dalam rapat penentuan program prioritas desa, ketua rapat memberi kesempatan bicara yang setara kepada seluruh perwakilan warga hingga tercapai mufakat. Setelah disepakati, semua pihak melaksanakannya bersama. Hal ini mengamalkan...",
        o: [
          "Sila ke-4 Pancasila tentang musyawarah mufakat dan melaksanakan keputusan bersama",
          "Sila ke-1 Pancasila tentang kebebasan menjalankan ibadah sesuai keyakinan",
          "Sila ke-2 Pancasila tentang kewajiban menjalin kerja sama luar negeri",
          "Sila ke-3 Pancasila tentang penggunaan simbol dan lambang negara resmi",
          "Sila ke-5 Pancasila tentang larangan memiliki harta kekayaan pribadi"
        ],
        a: 0,
        e: "Kunci A. Mengutamakan musyawarah untuk mufakat, menghargai suara setiap peserta secara setara, dan menerima serta melaksanakan hasil keputusan bersama dengan iktikad baik adalah inti Sila ke-4."
      },
      {
        id: "uud",
        q: "Apabila DPR menolak rancangan APBN yang diajukan Presiden pada tahun anggaran berikutnya, langkah konstitusional yang wajib dilakukan pemerintah menurut Pasal 23 ayat (3) UUD NRI 1945 adalah...",
        o: [
          "Menjalankan APBN tahun yang lalu sebagai dasar belanja negara",
          "Mengeluarkan Perppu APBN baru tanpa perlu persetujuan DPR lagi",
          "Membubarkan parlemen sementara hingga anggaran baru disepakati",
          "Menyerahkan penyusunan APBN sepenuhnya kepada Mahkamah Agung",
          "Menghentikan seluruh belanja operasional kementerian selama 30 hari"
        ],
        a: 0,
        e: "Kunci A. Pasal 23 ayat (3) UUD NRI 1945 menegaskan bahwa apabila DPR tidak menyetujui rancangan APBN yang diusulkan Presiden, Pemerintah menjalankan APBN tahun yang lalu."
      },
      {
        id: "nkri",
        q: "Deklarasi Djuanda 13 Desember 1957 merupakan tonggak bersejarah bagi keutuhan wilayah NKRI yang kemudian diakui dalam UNCLOS 1982. Makna utama deklarasi tersebut adalah...",
        o: [
          "Laut di antara pulau-pulau Indonesia menjadi penghubung utuh, bukan pemisah wilayah",
          "Seluruh selat internasional di Asia Tenggara ditutup total bagi kapal dagang asing",
          "Setiap provinsi kepulauan berhak menentukan batas laut teritorialnya sendiri",
          "Wilayah laut Indonesia hanya diukur sejauh 3 mil dari garis pantai tiap pulau",
          "Pengawasan perairan perbatasan diserahkan sepenuhnya kepada pemerintah kabupaten"
        ],
        a: 0,
        e: "Kunci A. Deklarasi Djuanda menyatukan wilayah darat dan perairan antarpulau Indonesia sebagai satu kesatuan negara kepulauan (Wawasan Nusantara), menggantikan ordonansi kolonial 3 mil yang sebelumnya memisahkan pulau-pulau."
      },
      {
        id: "bela",
        q: "Dalam UU Nomor 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional (PSDN), warga negara sipil yang mendaftar secara sukarela, lolos seleksi, dan mengikuti pelatihan dasar kemiliteran untuk memperbesar kekuatan TNI disebut...",
        o: [
          "Komponen Cadangan (Komcad)",
          "Komponen Utama pertahanan",
          "Komponen Pendukung logistik",
          "Pasukan Pengamanan Swakarsa",
          "Gugus Tugas Keamanan Daerah"
        ],
        a: 0,
        e: "Kunci A. Dalam Sishankamrata (UU 23/2019): TNI = Komponen Utama; warga sipil terlatih sukarela yang siap dikerahkan saat darurat = Komponen Cadangan (Komcad); sumber daya nasional lain = Komponen Pendukung."
      },
      {
        id: "bhs",
        q: "Perhatikan kalimat berikut: 'Rapat koordinasi hari ini membahas mengenai peningkatan kualitas layanan publik.' Kalimat tersebut tidak efektif karena...",
        o: [
          "Terdapat pemborosan kata depan 'mengenai' setelah kata kerja transitif 'membahas'",
          "Subjek kalimat terlalu pendek sehingga harus ditambah kata 'Bagi' di awal",
          "Kata 'koordinasi' tidak baku dan seharusnya ditulis 'kordinasi'",
          "Tidak menggunakan tanda koma tepat sebelum kata 'hari ini'",
          "Kata 'peningkatan' seharusnya diganti dengan 'dinaikkan'"
        ],
        a: 0,
        e: "Kunci A. Kata kerja transitif 'membahas' harus langsung diikuti objek tanpa kata depan 'mengenai/tentang'. Bentuk efektifnya: 'Rapat koordinasi hari ini membahas peningkatan kualitas layanan publik.'"
      },
      {
        id: "int",
        q: "Seorang ASN mengetahui adanya praktik pungutan liar di loket unitnya, namun pelaku adalah senior yang sangat dihormati. Jalur berintegritas yang paling tepat sekaligus melindungi pelapor adalah...",
        o: [
          "Melaporkan disertai bukti awal melalui Whistleblowing System (WBS) resmi instansi/inspektorat",
          "Menyebarkan video rekaman secara anonim di media sosial agar cepat viral dan ditindak",
          "Menegur senior tersebut di depan para warga yang sedang antre agar menimbulkan efek jera",
          "Membiarkannya saja selama Anda sendiri tidak ikut menerima uang pungutan tersebut",
          "Meminta mutasi diam-diam ke unit lain tanpa pernah melaporkan pelanggaran yang terjadi"
        ],
        a: 0,
        e: "Kunci A. Whistleblowing System (WBS) resmi di inspektorat/instansi dirancang untuk menindak pelanggaran integritas secara objektif berbasis bukti sambil melindungi kerahasiaan identitas pelapor."
      },
      {
        id: "uud",
        q: "Menurut Pasal 14 UUD NRI 1945, Presiden berwenang memberikan grasi, rehabilitasi, amnesti, dan abolisi. Pasangan hak prerogatif Presiden yang pemberiannya wajib memperhatikan pertimbangan DPR adalah...",
        o: [
          "Amnesti dan abolisi",
          "Grasi dan rehabilitasi",
          "Grasi dan amnesti",
          "Rehabilitasi dan abolisi",
          "Grasi, amnesti, dan abolisi"
        ],
        a: 0,
        e: "Kunci A. Rumus hafal cepat Pasal 14 UUD 1945: G-R (Grasi & Rehabilitasi) dengan pertimbangan Mahkamah Agung (MA); A-A (Amnesti & Abolisi) dengan pertimbangan DPR."
      },
      {
        id: "pancasila",
        q: "Pancasila sebagai ideologi terbuka memiliki tiga dimensi utama menurut Alfian, yaitu dimensi idealisme, dimensi normatif, dan dimensi realitas. Makna dimensi realitas adalah...",
        o: [
          "Nilai-nilai dasar Pancasila benar-benar hidup dan berakar dalam kenyataan sehari-hari bangsa",
          "Pancasila wajib dituangkan dalam pasal-pasal undang-undang dan peraturan pemerintah",
          "Pancasila mengandung cita-cita luhur masa depan yang memberi harapan bagi seluruh rakyat",
          "Nilai Pancasila dapat diubah sewaktu-waktu mengikuti tren politik negara lain",
          "Pancasila hanya berlaku bagi penyelenggara negara di lingkungan pemerintahan pusat"
        ],
        a: 0,
        e: "Kunci A. Dimensi realitas = nilai Pancasila nyata hidup di masyarakat; dimensi idealisme = memberi cita-cita/harapan; dimensi normatif = dijabarkan dalam norma hukum (UUD/UU)."
      },
      {
        id: "bti",
        q: "Anak dari pasangan orang tua berkewarganegaraan negara penganut asas Ius Soli (berdasarkan tempat lahir) yang lahir di negara penganut asas Ius Sanguinis (berdasarkan keturunan) berpotensi mengalami status...",
        o: [
          "Apatride (tidak memiliki kewarganegaraan)",
          "Bipatride (memiliki kewarganegaraan ganda)",
          "Naturalisasi otomatis dari negara tempat lahir",
          "Kewarganegaraan tunggal mengikuti negara ibu",
          "Status penduduk tetap tanpa hak suara selamanya"
        ],
        a: 0,
        e: "Kunci A. Negara asal orang tua (Ius Soli) tidak mengakuinya karena lahir di luar negeri, sedangkan negara tempat lahir (Ius Sanguinis) tidak mengakuinya karena bukan keturunan warganya -> Apatride."
      },
      {
        id: "bhs",
        q: "Penggunaan tanda koma (,) yang TEPAT menurut kaidah EYD V terdapat pada kalimat...",
        o: [
          "Peserta membawa kartu ujian, sedangkan pengawas memeriksa daftar hadir.",
          "Peserta membawa kartu ujian sedangkan, pengawas memeriksa daftar hadir.",
          "Peserta membawa, kartu ujian sedangkan pengawas memeriksa daftar hadir.",
          "Peserta membawa kartu ujian sedangkan pengawas, memeriksa daftar hadir.",
          "Peserta, membawa kartu ujian sedangkan pengawas memeriksa daftar hadir."
        ],
        a: 0,
        e: "Kunci A. Menurut EYD V, tanda koma wajib dipakai sebelum kata penghubung pertentangan seperti 'tetapi', 'melainkan', dan 'sedangkan'."
      },
      {
        id: "pancasila",
        q: "Pemerintah pusat merancang kebijakan tarif pajak progresif dan subsidi tepat sasaran agar kelompok berpenghasilan tinggi berkontribusi lebih besar bagi pembiayaan pendidikan gratis warga kurang mampu. Secara konsensus Pancasila, kebijakan ini terutama mengaktualisasikan nilai instrumental dari...",
        o: [
          "Sila ke-1 tentang kewajiban beramal sesuai keyakinan pribadi",
          "Sila ke-2 tentang larangan diskriminasi dalam hubungan antarnegara",
          "Sila ke-5 tentang keadilan distributif dan pemerataan kesejahteraan",
          "Sila ke-3 tentang penyeragaman ekonomi seluruh provinsi di Indonesia",
          "Sila ke-4 tentang pemungutan suara terbuka di tingkat kelurahan"
        ],
        a: 2,
        e: "Kunci C. Pajak progresif dan subsidi pendidikan gratis adalah wujud keadilan sosial/distributif (Sila ke-5) dalam pasal-pasal UUD (nilai instrumental). Trik Cepat: Jika soal menyinggung pemerataan ekonomi, subsidi, atau hak sosial warga, langsung kunci Sila ke-5."
      },
      {
        id: "pancasila",
        q: "Dalam sebuah diskusi kebijakan publik, terdapat usulan peraturan daerah yang hanya mengakomodasi kepentingan kelompok pemodal besar dengan mengabaikan hak masyarakat adat sekitar hutan. Sebagai ideologi terbuka, Pancasila menolak usulan tersebut terutama karena bertentangan dengan dimensi...",
        o: [
          "Realitas dan fleksibilitas yang berfokus pada pertumbuhan investasi ekonomi",
          "Idealisme Pancasila yang menjunjung keadilan dan martabat manusia",
          "Keterbukaan pasar bebas yang menuntut efisiensi tanpa batas sosial",
          "Sentralisasi kekuasaan yang melarang daerah menyusun peraturan sendiri",
          "Individualisme hukum yang menempatkan kontrak bisnis di atas konstitusi"
        ],
        a: 1,
        e: "Kunci B. Sebagai ideologi terbuka, Pancasila memiliki dimensi idealisme (nilai dasar keadilan & kemanusiaan yang tidak boleh dilanggar oleh kebijakan praktis). Trik Cepat: Ingat 3 dimensi ideologi terbuka (Idealisme = cita-cita/nilai dasar, Normatif = dijabarkan ke aturan, Realitas = hidup di masyarakat)."
      },
      {
        id: "pancasila",
        q: "Seorang kepala instansi menolak memecat pegawai yang berbeda pandangan politik dengannya selama pegawai tersebut bekerja profesional dan netral di kantor. Keputusan kepala instansi ini selaras dengan kedudukan Pancasila sebagai paradigma pembangunan di bidang...",
        o: [
          "Hukum dan HAM yang menjamin perlakuan setara tanpa diskriminasi",
          "Pertahanan militer untuk memperkuat komando internal birokrasi",
          "Ekonomi kerakyatan berbasis koperasi pegawai di lingkungan kerja",
          "Kebudayaan daerah untuk melestarikan adat istiadat lokal kantor",
          "Politik luar negeri bebas aktif dalam forum kerja sama regional"
        ],
        a: 0,
        e: "Kunci A. Menjamin hak bekerja tanpa diskriminasi politik selama ASN bersikap netral adalah wujud paradigma pembangunan bidang hukum dan HAM (Sila ke-2). Trik Cepat: Kata kunci 'perlakuan setara / tidak diskriminatif' selalu berpasangan dengan Hukum & HAM (Sila ke-2)."
      },
      {
        id: "uud",
        q: "DPR mengajukan usul pemberhentian Presiden karena dugaan pelanggaran hukum berat sesuai Pasal 7A UUD NRI 1945. Sebelum MPR dapat bersidang mengambil keputusan akhir, lembaga negara yang wajib memeriksa, mengadili, dan memutus pendapat DPR tersebut adalah...",
        o: [
          "Mahkamah Agung melalui rapat pleno hakim agung secara tertutup",
          "Komisi Yudisial bersama pimpinan Dewan Perwakilan Daerah RI",
          "Mahkamah Konstitusi dalam waktu paling lama 90 hari sejak diterima",
          "Badan Pemeriksa Keuangan setelah menyelesaikan audit keuangan negara",
          "Kejaksaan Agung bersama Kepolisian Republik Indonesia secara terpadu"
        ],
        a: 2,
        e: "Kunci C. Berdasarkan Pasal 7B UUD NRI 1945, pendapat DPR wajib diperiksa, diadili, dan diputus oleh Mahkamah Konstitusi maksimal 90 hari sebelum dibawa ke MPR. Trik Cepat: Hafalkan alur pemakzulan 3 langkah: DPR usul -> MK memutus (maks 90 hari) -> MPR memutuskan (maks 30 hari)."
      },
      {
        id: "uud",
        q: "Dalam keadaan kegentingan yang memaksa, Presiden menetapkan Peraturan Pemerintah Pengganti Undang-Undang (Perppu). Agar Perppu tersebut tetap berlaku seterusnya menjadi undang-undang, syarat konstitusional menurut Pasal 22 UUD NRI 1945 adalah...",
        o: [
          "Mendapat persetujuan DPR pada masa persidangan berikutnya",
          "Disahkan oleh Mahkamah Konstitusi paling lambat 30 hari kerja",
          "Ditandatangani bersama oleh Ketua MPR dan seluruh gubernur",
          "Diujicobakan selama satu tahun anggaran tanpa persetujuan DPR",
          "Diumumkan lewat sidang istimewa DPD sebelum berlaku di daerah"
        ],
        a: 0,
        e: "Kunci A. Pasal 22 ayat (2)-(3) UUD NRI 1945 menegaskan Perppu harus mendapat persetujuan DPR pada persidangan berikutnya; jika tidak disetujui, Perppu wajib dicabut. Trik Cepat: Kata kunci Perppu = 'Presiden terbitkan saat genting -> DPR setujui di sidang berikutnya (bukan MK/MPR)'."
      },
      {
        id: "uud",
        q: "Perbedaan mendasar kewenangan pengujian peraturan perundang-undangan antara Mahkamah Konstitusi (MK) dan Mahkamah Agung (MA) berdasarkan UUD NRI 1945 hasil amandemen adalah...",
        o: [
          "MK menguji peraturan daerah, sedangkan MA menguji undang-undang",
          "MK menguji undang-undang terhadap UUD 1945, MA menguji aturan di bawah UU",
          "MK dan MA sama-sama berwenang membatalkan seluruh ketetapan MPR",
          "MA menguji undang-undang terhadap UUD 1945, MK menguji peraturan menteri",
          "MK hanya memutus sengketa pilkada, sedangkan MA menguji seluruh UU"
        ],
        a: 1,
        e: "Kunci B. Pasal 24C memberi MK wewenang judicial review UU terhadap UUD 1945, sedangkan Pasal 24A memberi MA wewenang menguji peraturan perundang-undangan di bawah UU terhadap UU. Trik Cepat: MK = UU vs UUD (level atas), MA = di bawah UU vs UU (PP/Perpres/Perda)."
      },
      {
        id: "nkri",
        q: "Sebuah pemerintah provinsi ingin menjalin perjanjian pertahanan militer langsung dengan negara asing untuk mengamankan perairan di wilayahnya karena merasa anggaran patroli daerah terbatas. Dalam sistem NKRI (UU 23/2014), langkah ini tidak sah karena...",
        o: [
          "Provinsi hanya boleh bekerja sama militer dengan negara tetangga dekat",
          "Urusan pertahanan dan politik luar negeri adalah kewenangan absolut pusat",
          "Gubernur harus meminta persetujuan DPRD kabupaten terlebih dahulu",
          "Anggaran patroli laut sepenuhnya dibiayai melalui retribusi pelabuhan",
          "Kerja sama pertahanan hanya boleh dilakukan oleh pemerintah kota"
        ],
        a: 1,
        e: "Kunci B. Enam urusan pemerintahan absolut milik pemerintah pusat (tidak didesentralisasikan) adalah politik luar negeri, pertahanan, keamanan, yustisi, moneter/fiskal nasional, dan agama. Trik Cepat: Hafalkan jembatan keledai 6 urusan pusat: 'Po-Per-Ke-Yus-Mo-Ag' (Politik LN, Pertahanan, Keamanan, Yustisi, Moneter, Agama)."
      },
      {
        id: "nkri",
        q: "Pasal 37 ayat (5) UUD NRI 1945 secara tegas menetapkan bahwa bentuk Negara Kesatuan Republik Indonesia tidak dapat dilakukan perubahan. Makna strategis dari ketentuan tersebut bagi keutuhan bangsa adalah...",
        o: [
          "Otonomi daerah dihapus agar seluruh kebijakan ditentukan di ibu kota",
          "Bentuk negara kesatuan bersifat final dan tidak boleh diubah jadi federal",
          "Pemilihan kepala daerah secara langsung dilarang di seluruh provinsi",
          "Seluruh peraturan daerah harus seragam tanpa melihat kekhasan lokal",
          "MPR tidak lagi berwenang mengubah pasal lain mana pun di UUD 1945"
        ],
        a: 1,
        e: "Kunci B. Pasal 37 ayat (5) mengunci bentuk NKRI sebagai konsensus final yang tidak dapat diamandemen, namun tetap membuka ruang otonomi daerah seluas-luasnya dalam kerangka kesatuan. Trik Cepat: Pasal 37 ayat (5) = 'NKRI harga mati secara konstitusi, tidak bisa diubah lewat amandemen'."
      },
      {
        id: "bti",
        q: "Di sebuah kantor pelayanan publik, muncul konflik kecil karena sebagian pegawai ingin menggunakan bahasa daerah saat rapat resmi lintas unit sehingga pegawai dari daerah lain tidak memahami keputusan rapat. Penyelesaian paling tepat sesuai semangat Bhinneka Tunggal Ika adalah...",
        o: [
          "Melarang total penggunaan bahasa daerah bahkan saat jam istirahat",
          "Menggunakan bahasa Indonesia dalam rapat resmi dan tetap menghormati bahasa daerah di ruang nonformal",
          "Memisahkan unit kerja berdasarkan kesamaan asal daerah pegawai",
          "Mewajibkan seluruh pegawai pendatang menghafal bahasa lokal dalam sepekan",
          "Menghapus agenda rapat bersama dan menggantinya dengan pesan singkat"
        ],
        a: 1,
        e: "Kunci B. Bhinneka Tunggal Ika menyeimbangkan persatuan (bahasa Indonesia sebagai bahasa resmi negara/rapat) dengan penghargaan terhadap keberagaman budaya (bahasa daerah tetap dihormati dalam pergaulan nonformal). Trik Cepat: Pilih opsi yang memadukan 'persatuan di ruang resmi' + 'penghormatan keragaman', hindari opsi ekstrem 'melarang total' atau 'memisahkan'."
      },
      {
        id: "bti",
        q: "Penerapan prinsip Bhinneka Tunggal Ika bersifat konvergen, bukan divergen. Contoh nyata sikap konvergen seorang ASN di masyarakat majemuk adalah...",
        o: [
          "Membesar-besarkan perbedaan tradisi agar kelompok sendiri tampak unik",
          "Mencari titik temu kepentingan bersama saat terjadi perbedaan pandangan warga",
          "Memaksakan satu budaya dominan agar seluruh warga menjadi seragam",
          "Menghindari seluruh kegiatan sosial lintas komunitas supaya tidak ribut",
          "Membentuk kelompok eksklusif khusus pegawai yang berasal dari satu daerah"
        ],
        a: 1,
        e: "Kunci B. Konvergen berarti menyatukan/mencari titik temu dari berbagai perbedaan menuju tujuan bersama, bukan memperlebar jarak (divergen) maupun menyeragamkan paksa. Trik Cepat: Konvergen = menyatu cari titik temu; Divergen = melebar/memecah."
      },
      {
        id: "int",
        q: "Seorang analis anggaran menemukan celah aturan yang memungkinkan unitnya mencairkan honor kegiatan fiktif tanpa terdeteksi sistem otomatis. Meski rekan kerjanya menyebut dana itu akan dipakai untuk kegiatan sosial kantor, tindakan berintegritas yang paling tepat adalah...",
        o: [
          "Menolak mencairkan dana tersebut dan melaporkan celah sistem ke unit pengawasan internal",
          "Mencairkan sebagian dana saja lalu mencatatnya sebagai biaya operasional darurat",
          "Menyerahkan keputusan sepenuhnya kepada rekan kerja agar tidak memicu konflik",
          "Membiarkan celah itu terbuka selama belum ada pemeriksaan dari auditor eksternal",
          "Menggunakan dana tersebut untuk kegiatan sosial asalkan ada kuitansi pengeluaran"
        ],
        a: 0,
        e: "Kunci A. Integritas berarti jujur dan taat hukum meski tidak ada yang mengawasi (termasuk menolak pencairan fiktif walau dalihnya sosial) serta menutup celah sistem lewat jalur resmi. Trik Cepat: Tujuan baik TIDAK pernah membenarkan cara curang/fiktif."
      },
      {
        id: "bela",
        q: "Di tengah isu kelangkaan pangan global, seorang ASN penyuluh pertanian berinisiatif mendampingi petani lokal memanfaatkan lahan tidur dengan bibit unggul tahan cuaca ekstrem. Aksi ini paling tepat mencerminkan nilai bela negara...",
        o: [
          "Cinta tanah air dan rela berkorban memperkuat ketahanan pangan nasional",
          "Kesiapan mengikuti wajib militer cadangan di wilayah perbatasan negara",
          "Pengambilalihan kewenangan koperasi desa untuk mempercepat distribusi",
          "Penerapan kebijakan impor darurat untuk menjaga kestabilan harga pasar",
          "Pelaksanaan tugas administratif rutin demi memenuhi target jam kerja"
        ],
        a: 0,
        e: "Kunci A. Ketahanan pangan merupakan bagian vital dari ketahanan nasional nonmiliter; mendampingi petani meningkatkan produksi dalam negeri adalah wujud nyata cinta tanah air dan bela negara sesuai profesi. Trik Cepat: Bela negara ASN = kontribusi nyata sesuai keahlian profesi untuk ketahanan bangsa."
      },
      {
        id: "nas",
        q: "Saat bertugas di daerah terpencil dengan fasilitas terbatas, seorang ASN baru tetap melayani warga dengan tulus, mempelajari budaya setempat agar komunikasi hangat, dan tidak meminta pindah sebelum masa tugas selesai. Sikap ini paling tepat menggambarkan...",
        o: [
          "Patriotisme dan nasionalisme nyata melalui pengabdian tulus di seluruh wilayah NKRI",
          "Chauvinisme kedaerahan yang menganggap wilayah penugasan paling unggul",
          "Kosmopolitanisme yang menolak keterikatan pada batas administratif negara",
          "Primordialisme sempit yang hanya memihak kelompok warga asli daerah tersebut",
          "Formalitas birokrasi semata agar penilaian kinerja tahunan tetap aman"
        ],
        a: 0,
        e: "Kunci A. Bersedia mengabdi di mana pun di wilayah NKRI dengan tulus dan menghormati masyarakat setempat adalah wujud patriotisme dan nasionalisme positif. Trik Cepat: Mengabdi tulus di pelosok tanpa pamrih = Patriotisme + Nasionalisme."
      },
      {
        id: "uud",
        q: "Apabila terdapat sengketa kewenangan antarlembaga negara yang kewenangannya diberikan langsung oleh UUD NRI 1945, lembaga peradilan yang berwenang memutus pada tingkat pertama dan terakhir yang putusannya bersifat final adalah...",
        o: [
          "Mahkamah Agung melalui mekanisme kasasi khusus tata negara",
          "Mahkamah Konstitusi sesuai Pasal 24C ayat (1) UUD NRI 1945",
          "Majelis Permusyawaratan Rakyat melalui sidang paripurna istimewa",
          "Komisi Yudisial bersama Dewan Perwakilan Rakyat secara kolektif",
          "Pengadilan Tata Usaha Negara tingkat banding di ibu kota negara"
        ],
        a: 1,
        e: "Kunci B. Pasal 24C ayat (1) UUD NRI 1945 menetapkan 4 wewenang MK yang bersifat final: uji UU terhadap UUD, sengketa kewenangan lembaga negara yang kewenangannya dari UUD, pembubaran parpol, dan sengketa hasil pemilu. Trik Cepat: Hafalkan 4 wewenang MK = 'UU, Lembaga, Parpol, Pemilu'."
      },
      {
        id: "nas",
        q: "Perbedaan mendasar antara perjuangan Budi Utomo (20 Mei 1908) dengan Indische Partij (25 Desember 1912) yang didirikan Tiga Serangkai (Douwes Dekker, Tjipto Mangunkusumo, Suwardi Suryaningrat) adalah...",
        o: [
          "Budi Utomo fokus pada pendidikan & budaya Jawa-Madura, sedangkan Indische Partij tegas menuntut kemerdekaan politik Hindia bagi seluruh golongan",
          "Budi Utomo menempuh jalur perlawanan bersenjata, sedangkan Indische Partij khusus bergerak di bidang perdagangan batik",
          "Indische Partij hanya beranggotakan priayi Jawa, sedangkan Budi Utomo merupakan partai politik pertama yang menuntut kemerdekaan",
          "Budi Utomo didirikan di Bandung oleh Tiga Serangkai, sedangkan Indische Partij didirikan oleh mahasiswa STOVIA di Batavia",
          "Keduanya sama-sama melarang keterlibatan golongan non-pribumi dalam perjuangan pergerakan nasional"
        ],
        a: 0,
        e: "Kunci A. Kronologi spesifik: (1) Budi Utomo (20 Mei 1908, Dr. Sutomo & mahasiswa STOVIA) adalah organisasi modern pertama yang awalnya bergerak di bidang pendidikan & kebudayaan Jawa-Madura; (2) Indische Partij (25 Des 1912, Tiga Serangkai) adalah partai politik pertama yang secara terbuka menuntut kemerdekaan Hindia-Belanda tanpa membedakan suku/ras. Trik Cepat: 1908 Budi Utomo = pendidikan/STOVIA; 1912 Indische Partij = parpol pertama + tuntut merdeka."
      },
      {
        id: "nas",
        q: "Dalam Kongres Pemuda II tanggal 27-28 Oktober 1928 di Batavia yang diketuai Sugondo Djojopuspito, peristiwa sejarah penting yang mengiringi pembacaan ikrar Sumpah Pemuda pada rapat ketiga di Gedung Indonesische Clubgebouw adalah...",
        o: [
          "Lagu Indonesia Raya ciptaan W.R. Supratman diperdengarkan pertama kali lewat gesekan biola",
          "Teks Proklamasi Kemerdekaan dibacakan pertama kali oleh Soekarno dan Mohammad Hatta",
          "Piagam Jakarta dirumuskan oleh Panitia Sembilan sebagai rancangan pembukaan undang-undang dasar",
          "Bendera Merah Putih hasil jahitan Ibu Fatmawati dikibarkan pertama kali di Pegangsaan Timur",
          "Pembentukan tentara keamanan rakyat untuk menghadapi kedatangan pasukan Sekutu"
        ],
        a: 0,
        e: "Kunci A. Pada 28 Oktober 1928 (rapat penutup Kongres Pemuda II di Jl. Kramat Raya 106), W.R. Supratman memperdengarkan lagu 'Indonesia Raya' secara instrumental dengan biola (tanpa syair 'Merdeka' agar tidak dibubarkan polisi Hindia-Belanda), lalu dibacakan ikrar Sumpah Pemuda yang dirumuskan Mohammad Yamin. Trik Cepat: 28 Okt 1928 = Sugondo (ketua), M. Yamin (perumus), W.R. Supratman (biola Indonesia Raya)."
      },
      {
        id: "pancasila",
        q: "Pada Sidang BPUPKI I (29 Mei-1 Juni 1945), tiga tokoh menyampaikan gagasan dasar negara secara berurutan, lalu ditindaklanjuti Panitia Sembilan yang menghasilkan Piagam Jakarta pada 22 Juni 1945. Perubahan penting pada sila pertama Piagam Jakarta saat pengesahan oleh PPKI tanggal 18 Agustus 1945 adalah...",
        o: [
          "Menghapus tujuh kata 'dengan kewajiban menjalankan syariat Islam bagi pemeluk-pemeluknya' menjadi 'Ketuhanan Yang Maha Esa' demi persatuan Indonesia timur",
          "Mengubah urutan sila Persatuan Indonesia dari sila ketiga menjadi sila pertama dalam Pembukaan UUD 1945",
          "Menambahkan asas demokrasi parlementer sebagai pengganti prinsip musyawarah mufakat pada sila keempat",
          "Menghapus seluruh alinea keempat Pembukaan UUD 1945 agar tidak menimbulkan perdebatan hukum",
          "Mengganti nama Pancasila menjadi Trisila sesuai usulan lobi utusan daerah Sumatra"
        ],
        a: 0,
        e: "Kunci A. Kronologi spesifik: 29 Mei (M. Yamin), 31 Mei (Soepomo), 1 Juni 1945 (Soekarno usul Pancasila) -> 22 Juni 1945 (Piagam Jakarta oleh Panitia Sembilan) -> 18 Agustus 1945 pagi, Moh. Hatta berunding dengan tokoh Islam (Ki Bagus Hadikusumo, Wahid Hasyim, Kasman Singodimedjo, Teuku M. Hasan) menyepakati perubahan 7 kata menjadi 'Ketuhanan Yang Maha Esa' demi menjaga keutuhan bangsa. Trik Cepat: 22 Juni = Piagam Jakarta; 18 Agustus = 7 kata diubah jadi 'Ketuhanan Yang Maha Esa' lewat lobi Moh. Hatta."
      },
      {
        id: "nkri",
        q: "Latar belakang utama terjadinya Peristiwa Rengasdengklok pada 16 Agustus 1945 dini hari yang dipelopori golongan muda (Wikana, Chaerul Saleh, Sukarni) adalah...",
        o: [
          "Mendesak Soekarno-Hatta segera memproklamasikan kemerdekaan tanpa menunggu persetujuan PPKI bentukan Jepang",
          "Menyusun kabinet pertama Republik Indonesia sebelum tentara Sekutu mendarat di Surabaya",
          "Memindahkan ibu kota negara sementara dari Jakarta ke Yogyakarta karena situasi keamanan",
          "Menyelamatkan naskah Piagam Jakarta dari penyitaan tentara Belanda di gedung BPUPKI",
          "Membentuk Dewan Perwakilan Rakyat Sementara bersama seluruh perwakilan partai politik"
        ],
        a: 0,
        e: "Kunci A. Setelah Jepang menyerah tanpa syarat kepada Sekutu (14-15 Agt 1945), golongan muda mendesak proklamasi segera dilakukan oleh bangsa Indonesia sendiri agar tidak dianggap hadiah Jepang melalui PPKI. Achmad Soebardjo kemudian menengahi di Rengasdengklok dengan jaminan proklamasi dilaksanakan selambat-lambatnya 17 Agustus 1945. Trik Cepat: Rengasdengklok 16 Agt 1945 = Golongan muda vs tua soal waktu proklamasi (hindari cap 'hadiah Jepang'), penengah = Achmad Soebardjo."
      },
      {
        id: "uud",
        q: "Tiga keputusan strategis yang ditetapkan dalam Sidang Pertama PPKI pada tanggal 18 Agustus 1945 adalah...",
        o: [
          "Mengesahkan UUD 1945, memilih Soekarno-Hatta sebagai Presiden dan Wapres, serta membentuk KNIP untuk membantu Presiden",
          "Membentuk 12 kementerian, membagi Indonesia menjadi 8 provinsi, dan membentuk Tentara Keamanan Rakyat",
          "Menetapkan pembubaran Konstituante, kembali ke UUD 1945, dan membentuk MPRS serta DPAS",
          "Mengesahkan Konstitusi RIS 1949, membentuk kabinet parlementer, dan memindahkan ibu kota ke Bukittinggi",
          "Menetapkan sistem pemilu multi-partai, membentuk Mahkamah Konstitusi, dan mengamandemen Pasal 7 UUD 1945"
        ],
        a: 0,
        e: "Kunci A. Bedakan kronologi sidang PPKI: (1) 18 Agt 1945 = Sahkan UUD 1945 + pilih Soekarno-Hatta + bentuk KNIP; (2) 19 Agt 1945 = bentuk 12 kementerian & 8 provinsi; (3) 22 Agt 1945 = bentuk KNIP daerah, PNI, dan BKR. Trik Cepat: 18 Agt = UUD + Presiden/Wapres + KNIP; 19 Agt = 12 Menteri & 8 Provinsi."
      },
      {
        id: "uud",
        q: "Latar belakang dikeluarkannya Dekrit Presiden 5 Juli 1959 oleh Presiden Soekarno beserta salah satu isi pokoknya adalah...",
        o: [
          "Kegagalan Badan Konstituante menyusun UUD baru sehingga Indonesia kembali memberlakukan UUD 1945",
          "Penolakan hasil Konferensi Meja Bundar sehingga Indonesia berubah menjadi negara serikat",
          "Desakan reformasi 1998 yang menuntut pembatasan masa jabatan presiden maksimal dua periode",
          "Pembentukan DPR hasil pemilu pertama 1955 yang sepakat memberlakukan UUDS 1950 secara permanen",
          "Pembubaran PPKI setelah seluruh kementerian dan pemerintahan daerah selesai dibentuk"
        ],
        a: 0,
        e: "Kunci A. Badan Konstituante hasil Pemilu 1955 gagal mencapai kuorum 2/3 suara untuk menetapkan UUD baru sehingga situasi politik genting. Presiden Soekarno mengeluarkan Dekrit 5 Juli 1959 berisi 3 poin: (1) Pembubaran Konstituante, (2) Berlakunya kembali UUD 1945 & tidak berlakunya UUDS 1950, (3) Pembentukan MPRS dan DPAS. Trik Cepat: Dekrit 5 Juli 1959 = Bubarkan Konstituante + Kembali ke UUD 1945 + Bentuk MPRS & DPAS."
      },
      {
        id: "nas",
        q: "Di tengah serbuan produk impor murah di lokapasar digital, banyak perajin tekstil lokal kehilangan pembeli. Wujud nasionalisme ekonomi yang paling rasional dan konstruktif bagi generasi muda adalah...",
        o: [
          "Memboikot seluruh aplikasi perdagangan internasional agar pasar domestik tertutup total",
          "Membeli produk lokal berkualitas sekaligus membantu promosi digital agar UMKM naik kelas",
          "Menunggu kebijakan subsidi penuh dari pemerintah pusat sebelum membeli produk dalam negeri",
          "Mengutamakan produk impor karena harganya lebih murah tanpa peduli dampak bagi perajin",
          "Menuntut pelarangan teknologi digital di daerah agar perdagangan kembali ke pasar tradisional"
        ],
        a: 1,
        e: "Kunci B. Nasionalisme modern bersifat terbuka, adaptif, dan solutif: mendukung produk dalam negeri sambil mendorong daya saing UMKM lewat inovasi digital. Opsi A dan E terlalu ekstrem (chauvinis/anti-kemajuan), opsi C pasif, dan opsi D abai terhadap kemandirian ekonomi bangsa. Trik Cepat: Nasionalisme HOTS = pilih aksi nyata yang memajukan daya saing bangsa, bukan isolasi ekstrem."
      },
      {
        id: "int",
        q: "Seorang Pejabat Pembuat Komitmen (PPK) mengetahui bahwa perusahaan milik adik kandungnya ikut mendaftar sebagai peserta tender pengadaan alat kesehatan di dinasnya. Tindakan berintegritas yang paling tepat sesuai pencegahan benturan kepentingan adalah...",
        o: [
          "Tetap memimpin proses tender sambil berjanji menilai seluruh peserta secara objektif",
          "Melaporkan adanya benturan kepentingan secara tertulis dan mengundurkan diri dari panitia tender tersebut",
          "Meminta adiknya mengganti nama direktur perusahaan agar tidak terdeteksi oleh panitia lelang",
          "Membatalkan seluruh proyek pengadaan alat kesehatan meskipun sangat dibutuhkan masyarakat",
          "Memberikan skor tinggi kepada perusahaan lain agar tidak dituduh memihak keluarga sendiri"
        ],
        a: 1,
        e: "Kunci B. Prinsip penanganan konflik kepentingan (UU Administrasi Pemerintahan & kode etik ASN) mewajibkan pejabat mendeklarasikan hubungan afiliasi dan menarik diri (recusal) dari pengambilan keputusan terkait. Opsi A rawan bias, C rekayasa curang, D merugikan publik, dan E tetap tidak objektif. Trik Cepat: Ada keluarga di tender/seleksi = wajib lapor tertulis + tarik diri dari tim penilai."
      },
      {
        id: "uud",
        q: "Sebuah Peraturan Daerah (Perda) tentang retribusi dinilai bertentangan dengan Undang-Undang di atasnya oleh sekelompok pelaku usaha. Berdasarkan UUD 1945 hasil amandemen, lembaga yang berwenang menguji Perda tersebut terhadap Undang-Undang adalah...",
        o: [
          "Mahkamah Konstitusi sesuai ketentuan Pasal 24C ayat (1) UUD 1945",
          "Mahkamah Agung sesuai ketentuan Pasal 24A ayat (1) UUD 1945",
          "Dewan Perwakilan Rakyat bersama Presiden melalui rapat paripurna",
          "Komisi Yudisial sebagai lembaga pengawas perilaku hakim nasional",
          "Majelis Permusyawaratan Rakyat melalui sidang istimewa tahunan"
        ],
        a: 1,
        e: "Kunci B. Pasal 24A ayat (1) UUD 1945 menegaskan Mahkamah Agung (MA) berwenang menguji peraturan perundang-undangan di bawah UU (seperti PP, Perpres, Perda) terhadap UU. Sementara Mahkamah Konstitusi (Pasal 24C) menguji UU terhadap UUD 1945. Opsi C, D, dan E tidak memiliki kewenangan judicial review. Trik Cepat: UU vs UUD = MK (Pasal 24C); di bawah UU vs UU = MA (Pasal 24A)."
      },
      {
        id: "bela",
        q: "Di zaman serba digital, serangan siber terhadap basis data layanan publik menjadi ancaman non-militer yang serius. Bentuk bela negara paling konkret yang dapat dilakukan ASN sesuai profesinya adalah...",
        o: [
          "Menjaga kerahasiaan data negara, menerapkan keamanan akun kerja, dan memverifikasi informasi sebelum disebarkan",
          "Mengikuti pelatihan penggunaan senjata api di markas militer setiap akhir pekan secara mandiri",
          "Menghapus seluruh layanan berbasis internet di instansi agar data kembali dicatat manual di kertas",
          "Membalas serangan peretas secara pribadi melalui komunitas forum daring tanpa koordinasi pimpinan",
          "Menyerahkan seluruh tanggung jawab keamanan data sepenuhnya kepada operator komputer tanpa ikut menjaga"
        ],
        a: 0,
        e: "Kunci A. Bela negara modern (UU No. 23/2019 tentang PSDN) mencakup pengabdian sesuai profesi menghadapi ancaman non-militer seperti kejahatan siber dan disinformasi. Opsi B keliru karena ancaman bersifat non-militer, C anti-kemajuan, D melanggar prosedur hukum, dan E abai tanggung jawab. Trik Cepat: Bela Negara ASN = jalankan tugas profesi dengan amanah, disiplin, dan jaga aset/data negara."
      },
      {
        id: "pancasila",
        q: "Pemerintah daerah mengalihkan sebagian anggaran seremonial dinas untuk membangun fasilitas air bersih dan akses jalan di desa terpencil agar warga merasakan manfaat pembangunan secara merata. Kebijakan ini paling tepat mencerminkan pengamalan Pancasila terutama...",
        o: [
          "Sila ke-1 karena mendorong kegiatan keagamaan di wilayah pedesaan",
          "Sila ke-2 karena menolong satu warga yang sedang terkena musibah mendadak",
          "Sila ke-3 karena menyeragamkan budaya seluruh desa agar tidak berbeda",
          "Sila ke-4 karena memaksa warga menerima keputusan pemerintah tanpa dialog",
          "Sila ke-5 karena mewujudkan pemerataan kesejahteraan sosial dan menghindari pemborosan"
        ],
        a: 4,
        e: "Kunci E. Sila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia) fokus pada pemerataan hasil pembangunan, kepentingan publik luas, serta menghindari gaya hidup mewah/pemborosan. Bedakan dengan Sila ke-2 yang fokus pada harkat/martabat kemanusiaan personal. Trik Cepat: Ada kata kunci 'pemerataan pembangunan / tidak boros / akses publik luas' = langsung kunci Sila ke-5."
      },
      {
        id: "nas",
        q: "Seluruh langkah berikut bernilai positif bagi persatuan bangsa. Namun, dalam konteks menjaga nasionalisme Indonesia di wilayah perbatasan yang tertinggal infrastruktur, kebijakan negara yang paling menyentuh akar persoalan adalah...",
        o: [
          "Memperbanyak pemasangan bendera dan monumen kebangsaan di setiap persimpangan jalan perbatasan",
          "Mewajibkan upacara bendera mingguan bagi seluruh perangkat desa dan pelajar di kecamatan perbatasan",
          "Mempercepat pemerataan akses ekonomi, kesehatan, dan pendidikan agar warga merasakan kehadiran negara secara nyata",
          "Mengirim tim penyuluh ideologi untuk menyelenggarakan seminar wawasan kebangsaan setiap akhir bulan",
          "Menambah jumlah festival seni budaya daerah perbatasan untuk dipromosikan melalui media nasional"
        ],
        a: 2,
        e: "Kunci C. Opsi A, B, D, dan E semuanya positif tetapi masih bersifat simbolik atau seremonial. Nasionalisme sejati di wilayah 3T/perbatasan paling kokoh ketika negara hadir memenuhi hak dasar kesejahteraan (ekonomi, pendidikan, kesehatan) sehingga loyalitas warga tumbuh organik. Trik Cepat TWK HOTS: Jika semua opsi positif, pilih yang menyentuh akar struktural/substantif, bukan sekadar seremonial."
      },
      {
        id: "int",
        q: "Kelima tindakan berikut menunjukkan kepedulian seorang ASN terhadap kualitas layanan unit kerjanya. Manakah yang paling mencerminkan integritas sistemik tertinggi?",
        o: [
          "Datang lebih awal setiap pagi agar seluruh berkas di mejanya sendiri selesai sebelum jam istirahat",
          "Menolak pemberian bingkisan dari pemohon izin dengan ucapan terima kasih yang sopan di loket",
          "Merancang alur layanan daring transparan bersama tim agar celah pungutan liar tertutup bagi semua petugas",
          "Membantu rekan kerja yang kelelahan menyelesaikan laporan harian supaya target unit tercapai",
          "Mengikuti seluruh seminar antikorupsi yang diselenggarakan instansi dengan kehadiran penuh"
        ],
        a: 2,
        e: "Kunci C. Opsi A, B, D, dan E adalah perilaku positif level individual. Opsi C berada pada level integritas sistemik karena menutup celah korupsi bagi seluruh sistem secara berkelanjutan, bukan hanya menjaga diri sendiri. Trik Cepat TWK HOTS Integritas: Saat semua opsi baik, pilih yang membangun sistem transparan & pencegahan jangka panjang."
      },
      {
        id: "bela",
        q: "Semua kegiatan berikut bermanfaat bagi masyarakat. Dalam kerangka Bela Negara non-militer sesuai profesi di tengah krisis literasi digital, peran yang paling strategis dan berdampak luas bagi ASN adalah...",
        o: [
          "Menghapus akun media sosial pribadi agar terhindar dari perdebatan politik di ruang publik",
          "Menyajikan informasi kebijakan publik berbasis data valid secara jelas dan aktif meluruskan hoaks yang meresahkan",
          "Mengikuti latihan baris-berbaris bersama komunitas pegawai setiap hari Jumat pagi",
          "Membagikan kutipan motivasi kebangsaan di status pesan singkat pada setiap hari besar nasional",
          "Menyimpan dokumen kedinasan di perangkat pribadi yang dikunci kata sandi agar mudah diakses"
        ],
        a: 1,
        e: "Kunci B. Opsi C dan D positif tapi simbolik; opsi A menghindari peran edukasi publik; opsi E berisiko kebocoran data jika memakai perangkat pribadi. Opsi B langsung menjawab ancaman non-militer (disinformasi) sesuai profesi ASN sebagai pelayan informasi publik. Trik Cepat: Bela Negara HOTS = cocokkan aksi profesi langsung dengan jenis ancaman pada kasus."
      },
      {
        id: "pancasila",
        q: "Kelima tindakan berikut mencerminkan nilai luhur Pancasila. Jika kasus yang dihadapi adalah keputusan pembangunan fasilitas umum yang menuai pro-kontra warga, tindakan yang paling tepat mencerminkan Sila ke-4 adalah...",
        o: [
          "Membagikan bantuan sembako kepada warga terdampak sebelum proyek dimulai sebagai wujud kepedulian",
          "Mengutamakan tenaga kerja lokal sekitar proyek agar warga ikut menikmati manfaat ekonomi pembangunan",
          "Membuka forum musyawarah inklusif dengan perwakilan warga untuk mencari mufakat yang dapat dipertanggungjawabkan",
          "Menjamin tidak ada perbedaan perlakuan berdasarkan suku atau agama dalam akses fasilitas umum tersebut",
          "Memulai acara peletakan batu pertama dengan doa bersama lintas tokoh agama setempat"
        ],
        a: 2,
        e: "Kunci C. Semua opsi mencerminkan Pancasila, tetapi beda sila: Opsi A = Sila 2 (kemanusiaan), Opsi B = Sila 5 (keadilan sosial), Opsi D = Sila 3/2 (persatuan & non-diskriminasi), Opsi E = Sila 1 (ketuhanan). Hanya Opsi C yang tepat pada Sila ke-4 (musyawarah mufakat & akuntabilitas keputusan). Trik Cepat: Saat semua opsi baik, petakan tiap opsi ke nomor silanya!"
      },
      {
        id: "uud",
        q: "Semua lembaga berikut berperan penting dalam tata kelola negara hukum Indonesia. Apabila terjadi perselisihan hasil penghitungan suara Pemilihan Umum yang bersifat final dan mengikat, kewenangan konstitusional yang paling tepat menurut UUD NRI 1945 berada pada...",
        o: [
          "Komisi Pemilihan Umum sebagai penyelenggara teknis pemilu yang independen",
          "Badan Pengawas Pemilu sebagai lembaga pengawas pelanggaran administratif pemilu",
          "Mahkamah Agung sebagai puncak peradilan umum dan tata usaha negara",
          "Mahkamah Konstitusi berdasarkan Pasal 24C ayat (1) UUD NRI 1945",
          "Dewan Perwakilan Rakyat melalui pembentukan panitia khusus hak angket"
        ],
        a: 3,
        e: "Kunci D. Opsi A (KPU) penyelenggara, Opsi B (Bawaslu) pengawas pelanggaran administratif/proses, Opsi C (MA) mengadili kasasi & uji peraturan di bawah UU, Opsi E (DPR) fungsi pengawasan politik. Memutus perselisihan hasil pemilu (PHPU) secara final adalah wewenang eksklusif MK (Pasal 24C ayat 1). Trik Cepat: Sengketa HASIL pemilu = selalu MK; pelanggaran proses/administrasi = Bawaslu."
      },
      {
        id: "nkri",
        q: "Dalam sistem otonomi daerah NKRI (Pasal 18 UUD 1945 dan UU Pemda), semua urusan berikut penting bagi kemajuan daerah. Namun, manakah kebijakan yang TETAP menjadi kewenangan absolut pemerintah pusat dan tidak boleh ditetapkan sepihak oleh pemerintah daerah?",
        o: [
          "Pengelolaan kurikulum muatan lokal bahasa daerah pada jenjang pendidikan dasar",
          "Penetapan kebijakan fiskal nasional, pencetakan mata uang, dan politik luar negeri",
          "Pengembangan jaringan transportasi umum antar-kecamatan di wilayah kabupaten",
          "Penyelenggaraan layanan perizinan usaha mikro dan penataan pasar tradisional",
          "Peningkatan fasilitas puskesmas pembantu serta program pencegahan stunting daerah"
        ],
        a: 1,
        e: "Kunci B. Opsi A, C, D, dan E adalah urusan pemerintahan konkuren (wajib/pilihan) yang didesentralisasikan ke daerah. Hanya 6 urusan absolut yang tetap di pusat: Politik luar negeri, Pertahanan, Keamanan, Yustisi, Moneter & Fiskal Nasional, dan Agama (PO-HAN-KAM-YUS-MON-AG). Trik Cepat: Ingat 6 Urusan Pusat = PO-HAN-KAM-YUS-MON-AG."
      },
      {
        id: "bti",
        q: "Kelima sikap berikut tampak menghargai keberagaman di lingkungan kerja multikultural. Namun, manakah wujud Bhinneka Tunggal Ika yang paling substansial dan bukan sekadar toleransi pasif?",
        o: [
          "Tidak pernah membicarakan topik suku atau budaya sama sekali agar terhindar dari salah paham",
          "Menggunakan pakaian adat daerah masing-masing secara serentak pada upacara hari kemerdekaan",
          "Membangun ruang kerja inklusif dengan akses kesempatan karier setara serta kolaborasi lintas latar belakang",
          "Membentuk kelompok kerja terpisah berdasarkan kesamaan asal daerah supaya komunikasi lebih cepat",
          "Menghormati hari libur keagamaan rekan kerja tanpa ikut campur urusan pribadinya"
        ],
        a: 2,
        e: "Kunci C. Opsi A dan E baru sebatas toleransi pasif (tidak mengganggu tapi belum merajut sinergi), Opsi B bersifat seremonial, dan Opsi D justru memicu segregasi/primordialisme. Opsi C mewujudkan persatuan substantif lewat kesetaraan akses dan kolaborasi lintas identitas. Trik Cepat BTI HOTS: Pilih integrasi + kesetaraan nyata, bukan sekadar diam/seremonial."
      },
      {
        id: "bhs",
        q: "Kelima kalimat berikut menyampaikan maksud yang sama tentang pengumpulan laporan dinas. Manakah kalimat yang paling efektif, baku sesuai EYD V, dan bebas dari pemborosan kata (pleonasme)?",
        o: [
          "Para peserta-peserta rapat diharapkan agar supaya segera mengumpulkan laporan akhir hari ini",
          "Peserta rapat diharapkan mengumpulkan laporan akhir pada hari ini juga sebelum pukul 16.00 WIB",
          "Kepada seluruh para peserta rapat diminta untuk segera menyerahkan berkas laporan akhirnya",
          "Seluruh peserta rapat diwajibkan untuk segera mengumpulkan laporan akhir paling lambat pukul 16.00 WIB",
          "Bagi semua peserta rapat agar segera menyerahkan laporan akhirnya sebelum jam 16.00 WIB"
        ],
        a: 3,
        e: "Kunci D. Opsi A pleonasme ('para peserta-peserta', 'agar supaya'); Opsi B kurang hemat ('pada hari ini juga'); Opsi C salah subjek ('Kepada...' + pleonasme 'seluruh para'); Opsi E tidak memiliki subjek yang jelas ('Bagi... agar...'). Opsi D memiliki subjek-predikat jelas, baku, dan ringkas. Trik Cepat Bahasa Negara: Coret kalimat yang mulai dengan 'Kepada/Bagi' sebagai subjek atau punya kata dobel ('para + ulang', 'agar supaya')."
      },
      {
        id: "int",
        q: "Seorang pejabat daerah menerima bingkisan parcel lebaran bernilai Rp3 juta dari rekanan proyek yang sedang berjalan di instansinya. Berdasarkan UU Tipikor dan aturan KPK, tindakan berintegritas yang paling tepat adalah...",
        o: [
          "Membagikan isi bingkisan tersebut kepada staf kebersihan kantor agar tidak dinikmati sendiri",
          "Menolak secara santun atau melaporkan penerimaannya ke KPK paling lambat 30 hari kerja",
          "Menyimpan bingkisan tersebut di gudang kantor sampai proyek rekanan selesai dikerjakan",
          "Menerimanya selama tidak ada perjanjian khusus untuk memenangkan tender berikutnya",
          "Mengganti nilainya dengan uang pribadi yang disumbangkan ke panti asuhan terdekat"
        ],
        a: 1,
        e: "Kunci B. Pemberian rekanan yang berhubungan dengan jabatan termasuk gratifikasi terlarang (Pasal 12B UU Tipikor). Opsi A, C, D, dan E tetap melanggar karena tidak melapor resmi. Aturan emas KPK: tolak sejak awal, atau bila tidak memungkinkan, laporkan ke KPK/UPG maksimal 30 hari kerja. Trik Cepat: Gratifikasi dari rekanan = tolak atau lapor KPK maks 30 hari kerja!"
      },
      {
        id: "uud",
        q: "Dalam situasi kegentingan yang memaksa, Presiden menerbitkan Peraturan Pemerintah Pengganti Undang-Undang (Perppu). Berdasarkan Pasal 22 UUD NRI 1945, nasib hukum Perppu tersebut pada masa persidangan berikutnya adalah...",
        o: [
          "Langsung berlaku permanen tanpa memerlukan persetujuan lembaga legislatif",
          "Harus mendapat persetujuan DPR; jika ditolak, Perppu tersebut harus dicabut",
          "Wajib diuji terlebih dahulu oleh Mahkamah Agung sebelum dibahas bersama DPD",
          "Berlaku otomatis selama satu periode masa jabatan Presiden yang menerbitkannya",
          "Diajukan kepada MPR untuk disahkan menjadi Ketetapan MPR yang mengikat"
        ],
        a: 1,
        e: "Kunci B. Pasal 22 ayat (2) dan (3) UUD 1945 menyatakan Perppu wajib mendapat persetujuan DPR pada persidangan berikutnya: jika disetujui menjadi UU, jika tidak disetujui harus dicabut. Opsi A, C, D, dan E keliru secara konstitusional. Trik Cepat: Perppu (Pasal 22) = Presiden buat saat genting -> DPR setuju jadi UU / tolak wajib dicabut!"
      },
      {
        id: "nkri",
        q: "Deklarasi Djuanda pada 13 Desember 1957 merupakan tonggak penting kedaulatan wilayah NKRI karena menegaskan prinsip negara kepulauan (Wawasan Nusantara), yaitu...",
        o: [
          "Laut di antara pulau-pulau Indonesia berfungsi sebagai penghubung dan satu kesatuan wilayah yang tak terpisahkan",
          "Seluruh kapal dagang asing dilarang melintas di perairan Nusantara dalam kondisi apa pun",
          "Batas laut teritorial Indonesia ditetapkan tetap 3 mil dari garis pantai masing-masing pulau",
          "Pengelolaan seluruh wilayah perairan Indonesia diserahkan sepenuhnya kepada pemerintah provinsi",
          "Wilayah udara di atas pulau terluar menjadi kawasan bebas lintas internasional tanpa izin"
        ],
        a: 0,
        e: "Kunci A. Deklarasi Djuanda mengubah laut dari pemisah menjadi pemersatu pulau-pulau Indonesia serta memperluas laut teritorial dari 3 mil (Ordonansi 1939) menjadi 12 mil (diakui UNCLOS 1982). Opsi B salah (ada hak lintas damai), C aturan lama kolonial, D/E melanggar kedaulatan pusat. Trik Cepat: Deklarasi Djuanda 1957 = laut sebagai PEMERSATU + 3 mil jadi 12 mil!"
      },
      {
        id: "bti",
        q: "Semboyan Bhinneka Tunggal Ika yang terdapat pada lambang negara Garuda Pancasila dikutip dari Kitab Sutasoma karya Mpu Tantular pada masa Majapahit. Makna konstitusional semboyan ini dalam kehidupan bernegara modern adalah...",
        o: [
          "Menyeragamkan adat istiadat daerah agar tercipta satu budaya nasional yang identik",
          "Mengakui dan menghormati keberagaman suku, agama, ras, dan budaya dalam satu kesatuan NKRI",
          "Memisahkan wilayah permukiman berdasarkan latar belakang daerah demi mencegah konflik",
          "Menghapus penggunaan bahasa daerah di lingkungan keluarga agar bahasa nasional dominan",
          "Mengutamakan kepentingan kelompok mayoritas dalam setiap penyusunan kebijakan publik"
        ],
        a: 1,
        e: "Kunci B. Bhinneka Tunggal Ika berarti berbeda-beda tetapi tetap satu jua: merawat keragaman tanpa menyeragamkan (Opsi A/D salah), tanpa segregasi (Opsi C salah), dan tanpa diskriminasi mayoritas (Opsi E salah). Trik Cepat: Bhinneka = Tunggal (satu tujuan/NKRI), BUKAN seragam!"
      },
      {
        id: "nas",
        q: "Di sebuah kabupaten kepulauan di perbatasan utara Indonesia, harga bahan pokok dari dalam negeri sering lebih mahal daripada barang selundupan dari negara tetangga karena kapal logistik hanya datang dua minggu sekali. Sebagian warga mulai terbiasa bertransaksi memakai mata uang negara tetangga untuk belanja harian. Pemerintah daerah kemudian berdebat soal langkah prioritas: ada yang mengusulkan razia ketat di pasar, ada pula yang mendorong penambahan rute tol laut serta penukaran rupiah di tiap kecamatan. Jika dikaji dari sudut pandang nasionalisme substantif dalam NKRI, kebijakan paling tepat yang seharusnya diutamakan adalah...",
        o: [
          "Memperbanyak operasi penertiban pasar dan menyita barang asing yang dijual warga perbatasan",
          "Memperkuat konektivitas tol laut, stabilisasi harga kebutuhan pokok, dan layanan akses rupiah resmi di kecamatan",
          "Mewajibkan seluruh pedagang pasar mengikuti sosialisasi cinta rupiah selama tiga hari berturut-turut",
          "Menutup seluruh jalur perlintasan tradisional warga perbatasan agar tidak ada kontak ekonomi lintas batas",
          "Memberikan sanksi administratif bagi kepala desa yang wilayahnya masih menggunakan mata uang asing"
        ],
        a: 1,
        e: "Kunci B. Di soal kasus panjang BKN, baca akar masalahnya dulu: warga pakai mata uang asing bukan karena benci Indonesia, tapi karena distribusi logistik macet dan akses rupiah susah. Opsi A, D, dan E cuma main hukum/tutup jalur tanpa beresin perut warga; Opsi C cuma seremonial. Opsi B langsung beresin akar masalahnya lewat tol laut & akses rupiah. Trik Cepat: Soal perbatasan/3T = selalu pilih kehadiran layanan dasar & ekonomi negara, bukan cuma razia atau slogan."
      },
      {
        id: "int",
        q: "Raka adalah analis pengadaan di sebuah dinas provinsi yang sedang menyusun spesifikasi teknis pengadaan 400 unit laptop untuk sekolah negeri. Dua hari sebelum dokumen lelang diunggah, seorang teman kuliahnya yang kini bekerja di distributor laptop merek X mengajaknya makan malam dan menawarkan spesifikasi rinci yang 'siap pakai' agar pekerjaan Raka lebih cepat selesai. Temannya menegaskan tidak ada uang sepeser pun yang diberikan, hanya ingin membantu sesama alumni. Jika Raka tetap menggunakan draf spesifikasi tersebut tanpa membandingkan produk lain, pelanggaran integritas paling mendasar yang terjadi adalah...",
        o: [
          "Gratifikasi dalam bentuk jamuan makan malam yang nilainya melebihi batas kewajaran",
          "Penggelapan anggaran negara karena jumlah laptop yang dibeli tidak sesuai kebutuhan sekolah",
          "Benturan kepentingan dan pengkondisian spesifikasi yang menghilangkan persaingan usaha sehat",
          "Penyalahgunaan wewenang karena Raka menolak bekerja sama dengan panitia lelang lainnya",
          "Pelanggaran disiplin jam kerja karena menemui pihak eksternal di luar jam dinas resmi"
        ],
        a: 2,
        e: "Kunci C. Jangan terkecoh kata 'tidak ada uang'! Dalam pengadaan barang/jasa, menyalin spesifikasi titipan vendor tertentu (merek X) adalah bentuk benturan kepentingan & pengkondisian lelang (mengarahkan ke 1 merek) yang merusak objektivitas. Opsi A terlalu sempit (masalah utamanya di dokumen lelang, bukan cuma makan malamnya), B salah karena belum ada penggelapan jumlah barang, D dan E meleset dari inti kasus. Trik Cepat: Vendor kasih 'draf spek siap pakai' = benturan kepentingan & mengarahkan lelang."
      },
      {
        id: "bela",
        q: "Menjelang musim hujan ekstrem, beredar pesan berantai di puluhan grup warga sebuah kota yang menyebutkan bendungan utama telah retak dan akan jebol dalam dua jam, lengkap dengan foto lama dari daerah lain yang diedit seolah baru terjadi. Akibatnya, lalu lintas macet total karena warga panik mengungsi dan beberapa fasilitas kesehatan kewalahan menerima pasien syok. Dini, seorang ASN di dinas komunikasi daerah yang sedang libur akhir pekan, mengetahui bahwa foto tersebut hoaks setelah mengecek laporan resmi petugas bendungan. Tindakan Bela Negara non-militer yang paling tepat dilakukan Dini saat itu adalah...",
        o: [
          "Menunggu hari Senin saat jam kerja resmi agar bisa membuat surat klarifikasi bertanda tangan pimpinan",
          "Segera berkoordinasi dengan tim piket dinas untuk merilis klarifikasi data resmi yang mudah dipahami warga",
          "Membalas satu per satu pengirim pesan di grup dengan ancaman pidana UU ITE agar mereka takut",
          "Menghapus diri dari seluruh grup warga supaya tidak ikut terpapar kepanikan informasi palsu",
          "Meneruskan foto pembanding dari internet pribadi tanpa mengecek apakah kanal resmi sudah siap merilisnya"
        ],
        a: 1,
        e: "Kunci B. Hoaks yang bikin kepanikan massal termasuk ancaman non-militer terhadap ketertiban umum. Opsi A terlalu lambat (krisis terjadi sekarang, bukan Senin), Opsi C bikin suasana makin panas, Opsi D malah kabur, Opsi E berisiko salah koordinasi. Opsi B gerak cepat sesuai profesi lewat tim piket resmi supaya klarifikasi valid dan dipercaya publik. Trik Cepat: Krisis hoaks/bencana = gerak cepat + koordinasi kanal resmi, jangan tunggu Senin!"
      },
      {
        id: "uud",
        q: "Dalam sebuah diskusi publik, muncul usulan agar masa jabatan Presiden diperpanjang menjadi tiga periode melalui penerbitan Peraturan Pemerintah Pengganti Undang-Undang (Perppu) dengan alasan menjaga stabilitas proyek strategis nasional. Sebagian peserta diskusi menyetujui usulan tersebut asalkan DPR kemudian memberikan persetujuan pada masa sidang berikutnya. Berdasarkan sistem ketatanegaraan dalam UUD NRI 1945, alasan konstitusional paling kuat yang menggugurkan usulan tersebut adalah...",
        o: [
          "Perppu hanya boleh diterbitkan oleh Presiden apabila mendapat rekomendasi tertulis dari Mahkamah Agung",
          "Pembatasan masa jabatan Presiden maksimal dua periode diatur dalam Pasal 7 UUD 1945 sehingga tidak bisa diubah dengan Perppu atau UU",
          "DPR tidak memiliki kewenangan membahas atau menyetujui Perppu yang berkaitan dengan urusan pemerintahan pusat",
          "Perpanjangan masa jabatan Presiden hanya dapat diputuskan langsung oleh Mahkamah Konstitusi melalui sidang pleno",
          "Masa jabatan Presiden merupakan urusan internal lembaga eksekutif yang cukup diatur melalui Peraturan Presiden"
        ],
        a: 1,
        e: "Kunci B. Pegang hierarki hukum: Pasal 7 UUD 1945 tegas menyebut Presiden dan Wapres menjabat 5 tahun dan sesudahnya dapat dipilih kembali hanya untuk 1 kali masa jabatan. Peraturan di bawah UUD (Perppu, UU, Perpres) TIDAK BOLEH menabrak UUD 1945, perubahan pasal UUD cuma bisa lewat amandemen MPR (Pasal 37). Opsi A, C, D, E semua keliru soal kewenangan lembaga. Trik Cepat: Aturan sudah dikunci di UUD 1945 = tidak bisa diutak-atik pakai Perppu/UU!"
      },
      {
        id: "pancasila",
        q: "Di sebuah kecamatan yang warganya terdiri atas beragam latar belakang ekonomi dan agama, pemerintah desa menerima dana bantuan perbaikan rumah tidak layak huni dengan kuota terbatas untuk 20 keluarga, sementara pendaftar mencapai 55 keluarga. Sebagian warga mengusulkan agar dana tersebut dibagi rata saja ke seluruh 55 keluarga meskipun nilainya menjadi terlalu kecil untuk memperbaiki atap yang bocor. Kepala desa bersama tokoh masyarakat akhirnya memilih menyepakati kriteria prioritas berbasis kondisi rumah paling rusak dan penghasilan terendah secara terbuka di balai desa. Keputusan tersebut paling tepat mencerminkan perpaduan pengamalan Pancasila yaitu...",
        o: [
          "Sila ke-1 dan Sila ke-3 karena seluruh tokoh agama hadir menjaga kerukunan acara di balai desa",
          "Sila ke-4 dan Sila ke-5 karena diputuskan lewat musyawarah terbuka serta menerapkan keadilan proporsional sesuai kebutuhan",
          "Sila ke-2 dan Sila ke-3 karena warga rela berkorban tidak menerima bantuan demi menjaga nama baik desa",
          "Sila ke-1 dan Sila ke-2 karena bantuan diberikan sebagai wujud rasa syukur kepada Tuhan Yang Maha Esa",
          "Sila ke-3 dan Sila ke-5 karena semua pendaftar akhirnya mendapat jatah dana yang nominalnya sama persis"
        ],
        a: 1,
        e: "Kunci B. Baca dua aksi utamanya: (1) menyepakati kriteria secara terbuka bersama warga di balai desa = Sila ke-4 (musyawarah mufakat); (2) memilih prioritas bagi yang paling membutuhkan, bukan asal bagi rata sampai nggak berguna = Sila ke-5 (keadilan proporsional). Opsi E salah fakta karena dananya TIDAK dibagi sama rata. Trik Cepat: Musyawarah terbuka = Sila 4; prioritas sesuai kebutuhan (bukan bagi rata) = Sila 5."
      },
      {
        id: "nas",
        q: "Di sebuah kabupaten kepulauan, generasi muda setempat mulai enggan mempelajari bahasa dan kesenian lokal karena menganggap budaya asing di media sosial jauh lebih modern. Di sisi lain, sebagian tokoh adat justru menolak segala bentuk teknologi digital agar budaya daerah tetap murni. Pendekatan nasionalisme budaya yang paling tepat untuk menjembatani kedua sikap tersebut adalah...",
        o: [
          "Memanfaatkan platform digital untuk mendokumentasikan serta mengemas kesenian daerah agar dekat dengan anak muda",
          "Mewajibkan seluruh sekolah di kabupaten menghapus pelajaran bahasa asing supaya bahasa daerah kembali dipakai sehari-hari",
          "Membiarkan generasi muda memilih tren budaya global sambil mengarsipkan budaya daerah di museum kabupaten",
          "Melarang pertunjukan musik modern di acara pemerintah daerah agar seluruh panggung diisi kesenian tradisional",
          "Mengadakan lomba busana adat setahun sekali saat hari jadi kabupaten tanpa mengubah cara pengenalan budaya"
        ],
        a: 0,
        e: "Kunci A. Nasionalisme budaya yang sehat itu adaptif: pakai teknologi digital buat ngenalin budaya lokal ke anak muda, bukan anti-teknologi (Opsi B/D), bukan pasrah membiarkan punah (Opsi C), dan bukan sekadar seremoni tahunan (Opsi E). Trik Cepat: Pelestarian budaya HOTS = padukan kearifan lokal dengan inovasi modern."
      },
      {
        id: "int",
        q: "Seorang analis kepegawaian menemukan bahwa data absensi seorang pegawai senior di unitnya rutin diubah secara manual agar tunjangan kinerjanya tidak terpotong, padahal pegawai tersebut sering meninggalkan kantor tanpa keterangan dinas. Ketika ditegur pelan, pegawai senior itu beralasan bahwa dirinya sudah mengabdi lebih dari dua puluh tahun. Prinsip integritas ASN yang paling tepat ditegakkan dalam kasus ini adalah...",
        o: [
          "Melaporkan temuan manipulasi absensi disertai bukti log sistem melalui jalur pengawasan internal yang berlaku",
          "Memberikan kelonggaran khusus bagi pegawai yang masa kerjanya di atas dua puluh tahun sebagai bentuk penghormatan",
          "Mengubah ulang catatan absensi secara diam-diam tanpa melapor agar tidak memicu perselisihan di ruangan",
          "Menyebarkan rekaman data absensi pegawai tersebut di grup pesan internal supaya seluruh staf ikut mengawasi",
          "Menunda pelaporan sampai masa pensiun pegawai tersebut tiba demi menjaga suasana kekeluargaan unit kerja"
        ],
        a: 0,
        e: "Kunci A. Manipulasi data kehadiran untuk menerima tunjangan penuh adalah pelanggaran disiplin dan merugikan keuangan negara. Masa kerja lama tidak memberi kekebalan hukum (Opsi B salah). Jalur integritas yang benar adalah melapor berbasis bukti lewat kanal pengawasan internal/atasan (bukan main diam-diam atau bikin gaduh di grup). Trik Cepat: Ada manipulasi tunjangan/absen = lapor resmi disertai bukti."
      },
      {
        id: "uud",
        q: "Dalam sebuah kasus, DPR mengajukan usul pemberhentian Presiden karena diduga melakukan pelanggaran hukum berat berupa penyuapan. Sebelum MPR dapat menyelenggarakan sidang paripurna untuk memutus usul tersebut, mekanisme konstitusional wajib menurut Pasal 7B UUD NRI 1945 adalah...",
        o: [
          "DPR mengajukan permintaan kepada Mahkamah Konstitusi untuk memeriksa, mengadili, dan memutus pendapat DPR tersebut",
          "DPR menyerahkan berkas pemeriksaan kepada Mahkamah Agung agar diterbitkan putusan kasasi tingkat akhir",
          "Presiden langsung diberhentikan sementara oleh MPR begitu lebih dari separuh anggota DPR menandatangani petisi",
          "Komisi Yudisial membentuk majelis etik gabungan untuk menilai apakah pelanggaran hukum Presiden terbukti",
          "DPD menggelar rapat paripurna guna mengesahkan mosi tidak percaya sebelum disampaikan kepada Presiden"
        ],
        a: 0,
        e: "Kunci A. Alur pemakzulan (Pasal 7B UUD 1945) wajib lewat 3 pintu berurutan: (1) Usul DPR (didukung minimal 2/3 dari yang hadir, kuorum 2/3) -> (2) Diperiksa & diputus hukumnya oleh Mahkamah Konstitusi (maks 90 hari) -> (3) Sidang paripurna MPR. MA, KY, dan DPD tidak punya wewenang memutus pendapat DPR ini. Trik Cepat: Alur Pasal 7B = DPR -> MK (90 hari) -> MPR."
      },
      {
        id: "bhs",
        q: "Seorang analis kebijakan menyusun paragraf laporan: 'Peningkatan layanan digital mempermudah akses warga terhadap surat kependudukan. Namun demikian, masih ditemukan antrean panjang di beberapa kecamatan pinggiran karena jaringan internet belum merata.' Perbaikan kata sambung antarkalimat agar baku sesuai EYD V adalah...",
        o: [
          "Mengganti 'Namun demikian,' menjadi 'Namun,' atau 'Akan tetapi,' karena 'namun demikian' tidak baku",
          "Menghapus tanda koma setelah 'Namun demikian' agar kalimat kedua menyatu dengan klausa utama",
          "Mengganti 'Namun demikian,' menjadi 'Sedangkan,' di awal kalimat kedua supaya lebih ringkas",
          "Mengubah 'mempermudah' menjadi 'memudahkan sekali' agar makna peningkatan layanan lebih kuat",
          "Mengganti 'Namun demikian,' menjadi 'Tetapi,' di awal kalimat tanpa tanda koma di belakangnya"
        ],
        a: 0,
        e: "Kunci A. Menurut EYD V & KBBI, bentuk baku konjungsi antarkalimat adalah 'Namun,' atau 'Akan tetapi,' (wajib diikuti koma). Bentuk 'Namun demikian' keliru secara kaidah (campuran 'namun' + 'meskipun demikian'), sedangkan 'Sedangkan' dan 'Tetapi' adalah konjungsi intrakalimat (bukan di awal kalimat baru). Trik Cepat EYD V: Awal kalimat = 'Namun,' atau 'Akan tetapi,' (jangan 'Tetapi' atau 'Sedangkan'!)."
      },
      {
        id: "pancasila",
        q: "Pada setiap penyusunan peraturan perundang-undangan, DPR bersama pemerintah melakukan pembahasan rancangan undang-undang dengan berpedoman pada Pancasila sebagai landasan filosofis. Hal tersebut merupakan wujud Pancasila sebagai dasar negara. Berdasarkan ilustrasi tersebut, arti penting Pancasila sebagai dasar negara yaitu...",
        o: [
          "Menjadi pedoman pengambilan keputusan khusus bagi para tokoh penting pemerintahan pusat",
          "Merupakan cita-cita hukum yang mengikat dan harus ditaati oleh seluruh bangsa Indonesia",
          "Mengakui Pancasila sebagai ideologi resmi yang telah dirumuskan para pendiri bangsa",
          "Manifestasi dari kesepakatan politik yang pernah disusun sebelum proklamasi kemerdekaan",
          "Menunjukkan kepada dunia internasional bahwa ideologi Pancasila dihormati seluruh rakyat"
        ],
        a: 1,
        e: "Kunci B. Dalam konteks penyusunan UU/Perda, kedudukan Pancasila sebagai Dasar Negara berarti Pancasila adalah cita-cita hukum (Rechtsidee) dan sumber dari segala sumber hukum yang mengikat seluruh penyelenggara negara dan warga. Opsi A terlalu sempit (hanya tokoh penting), C/E lebih ke pengakuan ideologi/citra luar, dan D lebih ke perjanjian luhur historis. Trik Cepat: Ada kata 'penyusunan UU / landasan filosofis / dasar negara' = cita-cita hukum & sumber hukum!"
      },
      {
        id: "pancasila",
        q: "Ketika DPRD dan pemerintah provinsi merancang Peraturan Daerah tentang pengelolaan ruang publik, seluruh pasal yang disusun diuji terlebih dahulu agar tidak bertentangan dengan nilai ketuhanan, kemanusiaan, persatuan, demokrasi, dan keadilan sosial. Makna utama kedudukan Pancasila sebagai dasar negara dalam ilustrasi tersebut adalah...",
        o: [
          "Menjadi ciri khas budaya daerah yang membedakan provinsi tersebut dengan negara tetangga",
          "Menjadi pedoman pergaulan sehari-hari warga dalam menjaga sopan santun bermasyarakat",
          "Menjadi sumber dari segala sumber hukum yang menjiwai seluruh peraturan di bawahnya",
          "Menjadi sarana promosi pariwisata dan diplomasi budaya pemerintah daerah di luar negeri",
          "Menjadi pengingat sejarah perdebatan panitia perumus konstitusi pada masa awal merdeka"
        ],
        a: 2,
        e: "Kunci C. Pasal 2 UU No. 12/2011 menegaskan Pancasila adalah sumber dari segala sumber hukum negara, sehingga setiap Perda wajib selaras dengan nilai Pancasila. Opsi A = kepribadian bangsa, Opsi B = pandangan hidup, Opsi D tidak relevan secara hukum, Opsi E = aspek historis. Trik Cepat: Menguji pasal Perda/UU terhadap Pancasila = Sumber dari segala sumber hukum."
      },
      {
        id: "pancasila",
        q: "Perhatikan kedudukan Pancasila berikut!\n1) Sebagai filter budaya asing yang masuk ke Indonesia\n2) Sebagai sumber dari segala sumber hukum\n3) Sebagai landasan dalam penyelenggaraan negara\n4) Sebagai pedoman dan arah pembangunan nasional\n5) Sebagai ciri khas yang membedakan dengan bangsa lain\nPancasila sebagai ideologi negara ditunjukkan oleh nomor...",
        o: ["1 dan 3", "1 dan 4", "2 dan 4", "2 dan 5", "3 dan 5"],
        a: 1,
        e: "Kunci B (1 dan 4). Petakan satu per satu kedudukannya: (1) filter budaya asing = Ideologi Negara; (2) sumber dari segala sumber hukum = Dasar Negara; (3) landasan penyelenggaraan negara = Dasar Negara; (4) pedoman & arah pembangunan nasional = Ideologi Negara; (5) ciri khas pembeda bangsa = Kepribadian Bangsa. Jadi Ideologi Negara = 1 dan 4. Trik Cepat: Ideologi = Filter budaya asing + Arah pembangunan nasional."
      },
      {
        id: "pancasila",
        q: "Perhatikan beberapa peran Pancasila berikut!\n1) Menjadi landasan filosofis pembentukan undang-undang\n2) Menjadi pedoman bersikap warga dalam pergaulan sehari-hari\n3) Menjadi dasar penyelenggaraan pemerintahan negara\n4) Menjadi identitas khas yang membedakan Indonesia dengan bangsa lain\n5) Menjadi penyaring pengaruh globalisasi yang merusak moral bangsa\nKedudukan Pancasila sebagai dasar negara ditunjukkan oleh nomor...",
        o: ["1 dan 2", "1 dan 3", "2 dan 4", "3 dan 5", "4 dan 5"],
        a: 1,
        e: "Kunci B (1 dan 3). Petakan tiap nomor: (1) landasan filosofis UU = Dasar Negara; (2) pedoman sikap warga sehari-hari = Pandangan Hidup; (3) dasar penyelenggaraan pemerintahan negara = Dasar Negara; (4) identitas pembeda dengan bangsa lain = Kepribadian Bangsa; (5) penyaring globalisasi = Ideologi Negara. Jadi Dasar Negara = 1 dan 3. Trik Cepat: Dasar Negara selalu terkait HUKUM/UU dan PENYELENGGARAAN NEGARA."
      },
      {
        id: "pancasila",
        q: "Perhatikan fungsi Pancasila dalam kehidupan berbangsa berikut!\n1) Menjadi petunjuk arah bagi warga dalam bersikap dan bertingkah laku sehari-hari\n2) Menjadi sumber hukum tertinggi yang menjiwai seluruh aturan perundang-undangan\n3) Menjadi jati diri yang membedakan karakter bangsa Indonesia dari bangsa lain\n4) Menjadi dasar pembentukan lembaga-lembaga tinggi dalam konstitusi negara\n5) Menjadi cita-cita pembangunan jangka panjang bagi pemerintah pusat dan daerah\nFungsi Pancasila sebagai pandangan hidup sekaligus kepribadian bangsa secara berturut-turut ditunjukkan oleh nomor...",
        o: ["1 dan 2", "2 dan 4", "1 dan 3", "3 dan 5", "4 dan 5"],
        a: 2,
        e: "Kunci C (1 dan 3). Pandangan hidup (Weltanschauung) = petunjuk sikap warga sehari-hari (nomor 1). Kepribadian bangsa = jati diri/ciri khas pembeda Indonesia dari bangsa lain (nomor 3). Nomor 2 & 4 = Dasar Negara, nomor 5 = Ideologi Negara. Trik Cepat: Pandangan hidup = sikap harian warga; Kepribadian = ciri khas pembeda."
      },
      {
        id: "pancasila",
        q: "Pada awal kemerdekaan Indonesia, muncul perdebatan tajam mengenai dasar negara karena perbedaan pandangan antara golongan yang menginginkan negara berbasis agama tertentu, paham sekuler, dan sosialisme. Namun pada akhirnya, Pancasila diterima sebagai dasar dan ideologi negara. Alasan utama Pancasila diterima di tengah keberagaman ideologis tersebut karena Pancasila...",
        o: [
          "Menghapuskan seluruh paham agama, sekuler, dan sosialis dari kehidupan masyarakat Indonesia",
          "Mampu mengakomodasi kepentingan seluruh golongan politik agar masing-masing mendapat kursi kekuasaan",
          "Menjadi dokumen resmi pertama yang tercantum secara tertulis dalam Pembukaan UUD 1945",
          "Digali langsung dari kepribadian, adat, dan nilai luhur yang sudah hidup di bangsa Indonesia",
          "Merupakan gagasan impor yang nilainya paling praktis diterapkan di masa revolusi fisik"
        ],
        a: 3,
        e: "Kunci D. Seperti ditegaskan Bung Karno (1 Juni 1945), Pancasila bukan ciptaan satu golongan dan bukan menghapus agama, melainkan digali dari nilai luhur dan kepribadian bangsa Indonesia sendiri (kausa materialis) sehingga bisa diterima seluruh komponen bangsa. Opsi A salah (Pancasila tidak menghapus agama), B terlalu transaksional, C hanya fakta administratif, E salah karena bukan gagasan impor. Trik Cepat: Alasan Pancasila diterima semua golongan = digali dari nilai luhur & kepribadian bangsa sendiri!"
      },
      {
        id: "pancasila",
        q: "Perkembangan teknologi kecerdasan buatan dan ekonomi digital menuntut pemerintah menerbitkan aturan perlindungan data pribadi dan etika ruang siber tanpa harus mengubah lima sila Pancasila. Hal tersebut menunjukkan keunggulan Pancasila sebagai ideologi terbuka, yaitu...",
        o: [
          "Nilai dasarnya dapat diganti sewaktu-waktu mengikuti tren politik internasional terkini",
          "Nilai dasarnya tetap, sedangkan nilai instrumentalnya berkembang menjawab tantangan zaman",
          "Seluruh aturan hukum dari negara maju dapat langsung diterapkan tanpa penyaringan nilai",
          "Setiap daerah bebas menafsirkan ulang rumusan lima sila sesuai kebutuhan ekonomi lokal",
          "Pancasila tidak memerlukan peraturan turunan karena lima silanya sudah mengatur hal teknis"
        ],
        a: 1,
        e: "Kunci B. Ideologi terbuka memiliki 3 lapis nilai: Nilai Dasar (5 sila tetap dan tidak berubah), Nilai Instrumental (UU/PP/kebijakan seperti UU PDP yang dinamis mengikuti zaman), dan Nilai Praksis (perilaku nyata). Opsi A dan D salah karena nilai dasar tidak boleh diubah/ditafsir bebas; C salah karena tetap ada filter nilai; E salah karena justru perlu UU turunan. Trik Cepat: Ideologi Terbuka = Nilai Dasar TETAP, Nilai Instrumental (UU) BERKEMBANG."
      },
      {
        id: "pancasila",
        q: "Kelurahan Sukamaju mengalami bencana banjir yang merendam permukiman RW 08 yang dihuni warga dengan latar belakang beragam. Pak Darmawan selaku Ketua RW segera mengumpulkan para ketua RT untuk bermusyawarah menentukan lokasi posko pengungsian. Di lapangan, ia meminta relawan memprioritaskan evakuasi lansia, anak-anak, dan ibu hamil serta memastikan semua korban mendapat layanan kesehatan tanpa membedakan status ekonomi. Ketika muncul desas-desus yang menyudutkan warga pendatang sebagai penyebab saluran air tersumbat, Pak Darmawan segera meluruskan informasi itu dan menggerakkan kerja bakti lintas RT demi menjaga kerukunan lingkungan. Setelah banjir surut, ia menyalurkan sisa kas RW untuk membantu pemulihan modal pedagang kecil terdampak. Tindakan Pak Darmawan yang mencerminkan pengamalan Sila Kedua dan Sila Ketiga secara berturut-turut adalah...",
        o: [
          "Membuat posko pengungsian bersama ketua RT dan meredam isu pemecah belah warga",
          "Mengutamakan evakuasi kelompok rentan dan mengumpulkan ketua RT untuk bermusyawarah",
          "Menyalurkan bantuan modal pedagang kecil dan menggerakkan kerja bakti lintas RT",
          "Mengutamakan evakuasi kelompok rentan dan menggerakkan kerja bakti lintas RT",
          "Menyalurkan bantuan modal pedagang kecil dan meluruskan desas-desus di lingkungan"
        ],
        a: 3,
        e: "Kunci D. Beri label angka sila pada 4 aksi Pak Darmawan: (1) kumpulkan ketua RT musyawarah = Sila 4; (2) prioritas evakuasi lansia/anak/ibu hamil & layanan kesehatan non-diskriminatif = Sila 2 (Kemanusiaan); (3) luruskan isu & kerja bakti lintas RT demi kerukunan = Sila 3 (Persatuan); (4) bantuan modal pedagang kecil = Sila 5 (Keadilan Sosial). Karena soal minta Sila 2 lalu Sila 3 secara berturut-turut, yang tepat adalah D! Opsi B terbalik/masuk Sila 4, Opsi C/E diawali Sila 5. Trik Cepat: Tandai angka (4-2-3-5) langsung di tiap kalimat narasi!"
      },
      {
        id: "pancasila",
        q: "Di Desa Harapan yang terdiri atas beragam suku dan agama, Puskesmas setempat menghadapi lonjakan kasus demam berdarah. Kepala Desa bersama tokoh masyarakat menggelar rembuk desa untuk menyepakati jadwal fogging dan pembagian tugas tiap dusun. Ia juga menginstruksikan tenaga kesehatan melayani pasien kurang mampu dengan empati penuh tanpa menanyakan asal-usul atau kemampuan bayar terlebih dahulu. Agar tidak terjadi saling menyalahkan antar-dusun, Kepala Desa mengajak pemuda lintas dusun bergotong royong membersihkan selokan perbatasan secara serentak. Di akhir bulan, desa menyisihkan dana alokasi khusus untuk memberi bantuan bibit tanaman obat bagi keluarga prasejahtera agar kemandirian ekonomi warga meningkat. Tindakan Kepala Desa yang mencerminkan pengamalan Sila Keempat dan Sila Kelima secara berturut-turut adalah...",
        o: [
          "Melayani pasien kurang mampu dengan penuh empati dan menggelar rembuk desa bersama warga",
          "Menggelar rembuk desa menentukan jadwal fogging dan memberi bantuan bibit untuk ekonomi warga",
          "Mengajak pemuda lintas dusun membersihkan selokan dan memberi bantuan bibit keluarga prasejahtera",
          "Menggelar rembuk desa menentukan jadwal fogging dan melayani pasien tanpa membedakan asal-usul",
          "Mengajak pemuda lintas dusun membersihkan selokan dan melayani pasien kurang mampu dengan empati"
        ],
        a: 1,
        e: "Kunci B. Petakan 4 aksi dalam narasi: rembuk desa sepakati jadwal = Sila 4; layani pasien penuh empati tanpa beda asal-usul = Sila 2; pemuda lintas dusun bersih-bersih cegah saling salahkan = Sila 3; bantuan bibit tingkatkan kemandirian ekonomi keluarga prasejahtera = Sila 5. Soal meminta Sila 4 lalu Sila 5 secara berturut-turut, maka jawabannya B! Trik Cepat: Cek kata 'berturut-turut' lalu cocokkan label (4 -> 5)."
      },
      {
        id: "pancasila",
        q: "Saat revitalisasi pasar tradisional di sebuah kecamatan, sempat muncul kekhawatiran pedagang lama akan tergusur oleh pedagang baru dari luar daerah. Camat segera mempertemukan perwakilan pedagang lama dan baru untuk bermusyawarah menyusun tata letak kios bersama. Camat juga menengahi ketegangan dengan menegaskan bahwa seluruh pedagang adalah bagian dari warga bangsa yang harus hidup rukun memajukan ekonomi kecamatan. Untuk lapak sementara, Camat memastikan pedagang lansia dan penyandang disabilitas mendapat posisi lantai dasar yang aman dan mudah diakses. Selain itu, retribusi kebersihan ditetapkan secara adil sesuai luas kios agar tidak memberatkan pedagang kecil. Tindakan Camat yang mencerminkan pengamalan Sila Ketiga dan Sila Kedua secara berturut-turut adalah...",
        o: [
          "Mempertemukan perwakilan pedagang bermusyawarah dan menetapkan retribusi sesuai luas kios",
          "Menempatkan pedagang lansia di lantai dasar dan menegaskan persatuan seluruh pedagang pasar",
          "Menegaskan persatuan pedagang agar rukun dan menempatkan pedagang lansia di lantai dasar",
          "Menegaskan persatuan seluruh pedagang agar hidup rukun dan menetapkan retribusi sesuai luas kios",
          "Mempertemukan perwakilan pedagang bermusyawarah dan menempatkan pedagang lansia di lantai dasar"
        ],
        a: 2,
        e: "Kunci C. Petakan 4 aksi Camat: musyawarah tata letak kios = Sila 4; menegaskan persatuan & kerukunan antarpedagang = Sila 3; memberi akses aman lantai dasar untuk lansia/disabilitas = Sila 2 (Kemanusiaan); menetapkan retribusi adil sesuai luas kios = Sila 5. Hati-hati jebakan Opsi B yang isinya benar tapi urutannya terbalik (Sila 2 lalu Sila 3)! Soal minta Sila 3 lalu Sila 2 secara berturut-turut -> C. Trik Cepat: Jangan tertukar urutan di opsi yang hampir kembar (B vs C)!"
      },
      {
        id: "pancasila",
        q: "Perhatikan beberapa sikap dalam kehidupan bermasyarakat sehari-hari berikut!\n1) Membagi tugas kerja kelompok secara adil sesuai kemampuan\n2) Tidak membedakan pertemanan berdasarkan suku, agama, dan ras\n3) Memberikan santunan kepada anak yatim dan korban musibah\n4) Melaksanakan hak dan kewajiban dengan penuh tanggung jawab\n5) Menghargai hasil karya dan jerih payah orang lain\nBerdasarkan pernyataan tersebut, sikap yang mencerminkan pengamalan Sila Kedua Pancasila ditunjukkan oleh nomor...",
        o: ["1 dan 2", "1 dan 4", "2 dan 3", "3 dan 5", "4 dan 5"],
        a: 2,
        e: "Kunci C (2 dan 3). Bedakan tajam Sila 2 vs Sila 5: (1) bagi tugas adil = Sila 5; (2) tidak membedakan pertemanan berdasar suku/ras (persamaan derajat manusia) = Sila 2; (3) santunan anak yatim/korban musibah (kegiatan kemanusiaan) = Sila 2; (4) seimbangkan hak-kewajiban = Sila 5; (5) hargai hasil karya orang lain = Sila 5. Jadi Sila Kedua = 2 dan 3! Trik Cepat: Empati personal & non-diskriminasi derajat = Sila 2; adil bagi tugas/kewajiban/hasil karya = Sila 5."
      },
      {
        id: "pancasila",
        q: "Perhatikan beberapa perilaku warga berikut!\n1) Menggunakan produk buatan perajin lokal untuk kebutuhan sehari-hari\n2) Tidak memaksakan pendapat pribadi saat diskusi penentuan program RT\n3) Mengutamakan kepentingan umum di atas kepentingan kelompok sendiri\n4) Menerima dan menjalankan keputusan rapat warga dengan penuh tanggung jawab\n5) Menggalang dana kemanusiaan bagi korban gempa bumi di provinsi lain\nPerilaku yang mencerminkan pengamalan Sila Ketiga Pancasila ditunjukkan oleh nomor...",
        o: ["1 dan 3", "1 dan 5", "2 dan 4", "2 dan 3", "4 dan 5"],
        a: 0,
        e: "Kunci A (1 dan 3). Petakan tiap nomor: (1) memakai produk lokal/cinta tanah air = Sila 3; (2) tidak memaksakan pendapat dalam diskusi = Sila 4; (3) mengutamakan kepentingan umum/bangsa di atas kelompok = Sila 3; (4) jalankan hasil rapat dengan tanggung jawab = Sila 4; (5) galang dana korban bencana = Sila 2. Jadi Sila Ketiga = 1 dan 3. Trik Cepat: Cinta produk lokal + dahulukan kepentingan bangsa/umum = Sila 3."
      },
      {
        id: "pancasila",
        q: "Pada perayaan hari raya suatu umat beragama di lingkungan warga, pengurus RT berencana mengadakan acara ramah tamah lintas warga tepat setelah ibadah selesai. Sebagian panitia mengusulkan agar durasi ibadah dipersingkat supaya seluruh tamu undangan dapat hadir tepat waktu. Sikap yang paling sesuai dengan pengamalan Sila Pertama Pancasila adalah...",
        o: [
          "Membicarakan durasi ibadah dan ramah tamah dalam rapat warga agar kedua acara mendapat porsi waktu seimbang",
          "Mengusulkan agar ibadah dimulai jauh lebih awal sehingga jadwal ramah tamah yang disepakati tetap terjaga",
          "Menyesuaikan waktu pelaksanaan ramah tamah dengan jadwal ibadah yang ditentukan oleh umat yang merayakan",
          "Meminta perwakilan tiap agama ikut menyepakati susunan ibadah agar acara mencerminkan toleransi bersama",
          "Mengumpulkan masukan dari tamu undangan untuk memilih jadwal yang dapat dihadiri oleh paling banyak warga"
        ],
        a: 2,
        e: "Kunci C. Ini jebakan hierarki Sila 1 vs Sila 4 favorit BKN! Semua opsi terdengar sopan dan demokratis, tetapi urusan durasi, waktu, dan tata cara ibadah adalah hak penuh (otonomi) umat yang merayakan (Sila Pertama). Musyawarah (Opsi A/D/E) atau menggeser jam ibadah (Opsi B) tetap merupakan bentuk campur tangan terhadap kebebasan beribadah. Acara ramah tamah yang wajib menyesuaikan jadwal ibadah! Trik Cepat: Sila 1 > Sila 4 dalam urusan ibadah, acara sosial selalu mengalah ke jadwal ibadah."
      },
      {
        id: "pancasila",
        q: "Sebuah instansi pemerintah daerah hendak mengadakan rapat koordinasi besar pada hari Jumat siang yang jadwalnya beririsan dengan waktu pelaksanaan ibadah wajib sebagian pegawai. Beberapa anggota panitia menyarankan agar rapat tetap dimulai tepat pukul 12.00 dan pegawai yang beribadah menyusul di tengah sesi supaya jadwal narasumber tidak mundur. Sikap yang paling mencerminkan pengamalan Sila Pertama Pancasila adalah...",
        o: [
          "Mengadakan pemungutan suara cepat di grup kantor untuk menentukan apakah rapat dimulai sebelum atau sesudah ibadah",
          "Menjadwalkan rapat koordinasi di luar waktu ibadah wajib sehingga seluruh pegawai dapat beribadah dengan tenang",
          "Meminta pegawai yang beribadah mengirim satu perwakilan dari tiap bidang agar seluruh kursi rapat tetap terisi",
          "Menyediakan rekaman siaran ulang rapat bagi pegawai yang terlambat datang karena menjalankan ibadah wajib",
          "Mempersingkat waktu jeda istirahat ibadah menjadi dua puluh menit agar seluruh agenda rapat selesai tepat waktu"
        ],
        a: 1,
        e: "Kunci B. Sila Pertama menjamin kebebasan dan ketenangan menjalankan ibadah sesuai keyakinan tanpa tekanan jadwal kerja atau suara mayoritas. Opsi A (voting soal waktu ibadah), C (minta diwakilkan), D (biarkan tertinggal sesi), dan E (memotong waktu ibadah) semuanya tetap mengorbankan hak ibadah pegawai. Opsi B memberi ruang utuh bagi ibadah lalu menjalankan rapat dengan tenang. Trik Cepat: Hak ibadah tidak boleh divoting atau dipotong, jadwalkan agenda di luar jam ibadah!"
      },
      {
        id: "int",
        q: "Arif mendapat mandat warga untuk menyampaikan dua usulan dalam musyawarah desa. Seusai rapat, ia menyadari satu usulan terlewat. Ia mengakui kelalaiannya kepada warga, lalu meminta agar usulan itu dibahas pada pertemuan berikutnya. Nilai integritas yang paling menonjol dalam tindakan Arif setelah mengakui kelalaiannya adalah...",
        o: [
          "Tanggung jawab, karena ia menindaklanjuti bagian dari mandat warga yang belum terlaksana",
          "Jujur, karena ia menyampaikan secara terbuka kepada warga bahwa satu usulan terlewat",
          "Peduli, karena ia memperhatikan kepentingan warga desa yang usulannya belum sempat dibahas",
          "Berani, karena ia bersedia mengungkap kekurangannya di hadapan warga sebagai wakil mereka",
          "Adil, karena ia mengupayakan agar kedua usulan warga memperoleh kesempatan setara dibahas"
        ],
        a: 0,
        e: "Kunci A. Perhatikan kata kunci fase waktunya: 'setelah mengakui kelalaiannya'! Opsi B (Jujur) dan D (Berani) muncul SAAT Arif berterus terang mengaku salah. Sedangkan tindakan SETELAH pengakuan (meminta usulan yang terlewat dibahas di pertemuan berikutnya) menunjukkan Tanggung Jawab menuntaskan mandat warga yang belum selesai. Opsi C dan E masuk akal secara umum, tetapi petunjuk terkuatnya adalah penyelesaian mandat yang dipercayakan kepadanya. Trik Cepat: Akui salah = Jujur; tindak lanjut mandat setelah mengaku = Tanggung Jawab!"
      },
      {
        id: "int",
        q: "Dina, seorang staf pengadaan junior, menemukan indikasi penggelembungan harga pada dokumen pembelian alat laboratorium yang disusun oleh pejabat senior di dinasnya. Pejabat tersebut sempat mengingatkan Dina secara halus agar tidak mempersoalkan berkas itu demi kelancaran penilaian kinerjanya. Meski berisiko mendapat tekanan karier, Dina tetap melaporkan temuan disertai bukti dokumen ke Inspektorat. Nilai integritas paling menonjol dari sikap Dina menghadapi tekanan tersebut adalah...",
        o: [
          "Jujur, karena Dina menyampaikan data harga pasar sesuai dokumen faktual kepada pemeriksa",
          "Disiplin, karena Dina menjalankan seluruh prosedur pengecekan dokumen pengadaan tepat waktu",
          "Berani, karena Dina tetap menegakkan kebenaran meski menghadapi tekanan dari pejabat senior",
          "Tanggung jawab, karena Dina menuntaskan pemeriksaan dokumen yang menjadi tugas bidangnya",
          "Mandiri, karena Dina mengumpulkan bukti pembanding harga pasar tanpa bantuan rekan lain"
        ],
        a: 2,
        e: "Kunci C. Semua 5 nilai tampak hadir dalam cerita, tetapi pertanyaan menyoroti sikap Dina 'menghadapi tekanan tersebut'. Tetap membela aturan dan melapor resmi walau ada intimidasi halus serta risiko penilaian kinerja adalah ciri paling tajam dari nilai Berani! Opsi A/B/D/E tidak menangkap unsur menghadapi risiko dan relasi kuasa. Trik Cepat: Ada tekanan atasan/risiko karier tapi tetap tegakkan aturan = Berani!"
      },
      {
        id: "int",
        q: "Usai membayar sewa ruang pertemuan dinas di sebuah hotel, Pak Hendra selaku bendahara kegiatan menerima kembalian tunai berlebih sebesar Rp850.000 akibat kesalahan hitung kasir, padahal kuitansi sudah dicetak sesuai angka awal dan tidak ada seorang pun yang menyadarinya. Pak Hendra segera kembali ke meja kasir untuk mengembalikan kelebihan uang tersebut dan meminta pencatatan yang akurat. Nilai integritas paling menonjol dalam tindakan Pak Hendra adalah...",
        o: [
          "Sederhana, karena Pak Hendra tidak tergiur memanfaatkan kelebihan uang untuk kebutuhan pribadi",
          "Jujur, karena Pak Hendra mengembalikan uang bukan haknya meski tidak ada yang mengetahui",
          "Disiplin, karena Pak Hendra memeriksa ulang kelengkapan kuitansi pembayaran sewa ruang rapat",
          "Adil, karena Pak Hendra menjaga agar pihak hotel tidak mengalami kerugian akibat salah hitung",
          "Peduli, karena Pak Hendra khawatir kasir hotel akan ditegur atasannya saat penutupan kas"
        ],
        a: 1,
        e: "Kunci B. Inti cerita adalah kesesuaian antara hati, ucapan, dan perbuatan saat tidak ada pengawasan: menerima kelebihan uang yang tidak diketahui siapa pun lalu mengembalikannya apa adanya adalah wujud murni nilai Jujur. Opsi A, C, D, dan E hanya dampak ikutannya. Trik Cepat: Tidak ada yang tahu tapi tetap kembalikan yang bukan hak = Jujur!"
      },
      {
        id: "int",
        q: "Bu Ratna ditunjuk menjadi ketua tim verifikasi berkas bantuan modal UMKM tingkat kecamatan. Saat memeriksa tumpukan formulir, ia mendapati berkas usaha milik adik iparnya kurang satu syarat keterangan usaha dari kelurahan. Meski adik iparnya berharap dibantu lolos lebih dulu, Bu Ratna tetap mencatat status berkas itu 'perlu dilengkapi' persis seperti perlakuan terhadap seluruh pendaftar lain. Nilai integritas paling menonjol dari keputusan Bu Ratna adalah...",
        o: [
          "Adil, karena Bu Ratna menerapkan standar verifikasi setara tanpa pilih kasih pada kerabat",
          "Mandiri, karena Bu Ratna memeriksa berkas pendaftar tanpa menunggu pertimbangan rekan tim",
          "Sederhana, karena Bu Ratna bekerja sesuai ketentuan tanpa meminta imbalan dari pendaftar",
          "Kerja keras, karena Bu Ratna memeriksa tumpukan berkas UMKM hingga tuntas sebelum tenggat",
          "Peduli, karena Bu Ratna memberi kesempatan adik iparnya melengkapi dokumen yang kurang"
        ],
        a: 0,
        e: "Kunci A. Petunjuk terkuat kasus ini adalah menolak pilih kasih terhadap kerabat dan memperlakukan semua pendaftar dengan standar yang persis sama, itulah esensi nilai Adil! Opsi B, C, D, dan E tidak menyentuh inti objektif tanpa favoritisme. Trik Cepat: Ada hubungan keluarga/kedekatan tapi tetap diperlakukan sama rata sesuai aturan = Adil!"
      },
      {
        id: "int",
        q: "Setelah dilantik menjadi kepala badan di daerah, Pak Bagas ditawari anggaran renovasi ruang kerja bergaya mewah serta pengadaan mobil dinas baru kelas atas yang sebenarnya sudah masuk pos pagu. Namun, ia menolak pengadaan tersebut, tetap memakai ruang kerja serta kendaraan dinas lama yang masih sangat layak pakai, dan mengusulkan pengalihan anggaran untuk perbaikan ruang tunggu warga. Nilai integritas paling menonjol dari sikap Pak Bagas adalah...",
        o: [
          "Tanggung jawab, karena Pak Bagas memastikan ruang tunggu pelayanan warga segera diperbaiki",
          "Sederhana, karena Pak Bagas memilih hidup bersahaja dan tidak berlebihan memakai fasilitas",
          "Disiplin, karena Pak Bagas mengikuti aturan batas pagu pengadaan barang di lingkungan dinas",
          "Mandiri, karena Pak Bagas mengambil keputusan pengelolaan ruang kerjanya tanpa tekanan pihak lain",
          "Berani, karena Pak Bagas menyampaikan usulan pengalihan anggaran di hadapan tim perencana"
        ],
        a: 1,
        e: "Kunci B. Menolak gaya hidup/fasilitas mewah meski secara pagu diperbolehkan dan memilih tetap memakai sarana layak apa adanya adalah wujud khas nilai Sederhana (seperti keteladanan Bung Hatta dan Hoegeng). Opsi A hanya dampak alokasi dananya, C/D/E meleset dari inti sikap bersahaja. Trik Cepat: Tolak fasilitas mewah / hidup bersahaja meski mampu = Sederhana!"
      },
      {
        id: "int",
        q: "Pada hari Jumat siang yang hujan deras, kantor layanan perizinan tampak sangat sepi dan kepala seksi sedang dinas luar kota. Meski tidak ada pengawasan langsung, Bima tetap membuka loket tepat pukul 13.00 sesuai jadwal, mengenakan seragam lengkap, dan menjalankan seluruh tahap verifikasi dokumen sesuai urutan SOP bagi dua pemohon yang datang. Nilai integritas paling menonjol dari perilaku Bima adalah...",
        o: [
          "Kerja keras, karena Bima tetap berangkat melayani pemohon meski kondisi cuaca hujan deras",
          "Disiplin, karena Bima konsisten menaati jadwal layanan dan seluruh prosedur SOP tanpa diawasi",
          "Mandiri, karena Bima melayani dua pemohon perizinan secara langsung tanpa didampingi pimpinan",
          "Peduli, karena Bima memahami kesulitan warga yang datang mengurus berkas di tengah hujan",
          "Sederhana, karena Bima mengenakan seragam dinas standar yang telah ditentukan instansi"
        ],
        a: 1,
        e: "Kunci B. Kata kunci utamanya adalah konsisten patuh jam operasional (tepat pukul 13.00), aturan berpakaian, dan urutan SOP meskipun tidak ada atasan yang mengawasi, ini definisi tepat nilai Disiplin. Opsi A/C/D/E hanya menyoroti detail pinggiran. Trik Cepat: Taat jam, aturan, dan SOP secara konsisten = Disiplin!"
      },
      {
        id: "int",
        q: "Sebagai CPNS yang baru ditempatkan di bagian perencanaan, Nadia mendapat tugas menyusun analisis awal capaian indikator kinerja. Alih-alih langsung meminta staf senior membuatkan kerangkanya, Nadia mempelajari sendiri dokumen renstra, membaca contoh laporan tahun lalu, dan merampungkan draf awal sebelum berkonsultasi untuk penyempurnaan. Nilai integritas paling menonjol dari cara kerja Nadia adalah...",
        o: [
          "Berani, karena Nadia siap menanggung risiko kesalahan pada draf awal yang disusunnya",
          "Adil, karena Nadia tidak membebani staf senior dengan pekerjaan yang menjadi tugas pribadinya",
          "Mandiri, karena Nadia berinisiatif mempelajari bahan dan menyusun draf awal tanpa bergantung",
          "Disiplin, karena Nadia membaca dokumen renstra serta arsip laporan sesuai urutan tahunnya",
          "Sederhana, karena Nadia memanfaatkan dokumen arsip kantor yang sudah tersedia tanpa biaya"
        ],
        a: 2,
        e: "Kunci C. Tidak bergantung pada orang lain dan berupaya menyelesaikan tugas dengan usaha sendiri lebih dulu sebelum berdiskusi adalah inti dari nilai Mandiri. Opsi A, B, D, dan E tidak menangkap inti kemandirian belajar dan bekerja. Trik Cepat: Tidak bergantung/tidak menyuruh orang lain untuk tugas sendiri = Mandiri!"
      },
      {
        id: "int",
        q: "Setelah menyelesaikan seluruh target verifikasi berkasnya di bagian belakang, Sinta melintas di lobi pelayanan dan melihat seorang kakek berdiri kebingungan membaca papan alur digital di dinding. Meski meja layanan depan bukan bagian tugas Sinta, ia berhenti sejenak, menyapa dengan ramah, dan mengantarkan kakek tersebut hingga mendapat nomor antrean di loket prioritas. Nilai integritas paling menonjol dari tindakan Sinta adalah...",
        o: [
          "Tanggung jawab, karena Sinta sudah menyelesaikan seluruh berkas verifikasi sebelum istirahat",
          "Adil, karena Sinta mengarahkan warga lansia tersebut agar mendapat hak antrean prioritas",
          "Peduli, karena Sinta peka membantu kesulitan warga di luar kewajiban tugas hariannya",
          "Kerja keras, karena Sinta tetap aktif bergerak membantu warga meski pekerjaan utamanya usai",
          "Disiplin, karena Sinta mengikuti prosedur penggunaan loket prioritas bagi pengunjung lansia"
        ],
        a: 2,
        e: "Kunci C. Perhatikan konteksnya: Sinta sudah beres tugasnya, bukan petugas lobi, tetapi ia peka dan tergerak membantu warga sepuh yang kebingungan. Kepekaan terhadap kesulitan orang lain di luar kewajiban minimalnya adalah wujud nyata nilai Peduli! Trik Cepat: Peka & mau turun tangan bantu kesulitan orang lain di luar tugas wajib = Peduli!"
      },
      {
        id: "int",
        q: "Menjelang pencairan bantuan pendidikan daerah, ribuan data siswa kiriman dari puluhan sekolah ditemukan memiliki format penulisan berantakan dan banyak angka ganda. Di tengah waktu yang terbatas, Fajar tidak menyerah atau memilih jalan pintas; ia tekun menyusun rumus pengecekan, mencocokkan satu per satu data janggal bersama operator sekolah, hingga seluruh daftar valid tanpa kekeliruan. Nilai integritas paling menonjol dari sikap Fajar adalah...",
        o: [
          "Kerja keras, karena Fajar tekun dan gigih menuntaskan pembersihan data sulit hingga akurat",
          "Jujur, karena Fajar tidak memanipulasi daftar siswa yang format datanya masih berantakan",
          "Sederhana, karena Fajar memakai rumus pengolahan data biasa tanpa membeli aplikasi baru",
          "Berani, karena Fajar menegur puluhan operator sekolah yang mengirim data kurang rapi",
          "Adil, karena Fajar memeriksa data kiriman dari seluruh sekolah tanpa membedakan wilayahnya"
        ],
        a: 0,
        e: "Kunci A. Kata kunci terkuatnya adalah 'tidak menyerah', 'tidak memilih jalan pintas', dan 'tekun' menghadapi data berat hingga akurat, itu inti etos Kerja Keras! Opsi B, C, D, dan E tidak menyoroti kegigihan menuntaskan pekerjaan berat. Trik Cepat: Tekun, gigih, pantang menyerah di tugas berat = Kerja Keras!"
      },
      {
        id: "int",
        q: "Rendra keliru menuliskan tanggal pada surat undangan rapat koordinasi yang sudah terlanjur dikirim ke dua belas kepala bidang. Begitu menyadarinya, ia segera melapor kepada atasan tentang kesalahan ketiknya, lalu langsung menelepon seluruh narahubung dua belas bidang serta mengirimkan surat ralat resmi agar tidak ada peserta yang salah jadwal. Nilai integritas yang paling menonjol pada langkah Rendra setelah melapor kepada atasan adalah...",
        o: [
          "Jujur, karena Rendra mengakui kekeliruan penulisan tanggal surat secara terbuka ke atasan",
          "Berani, karena Rendra siap menerima teguran pimpinan akibat kesalahan ketik surat dinas",
          "Tanggung jawab, karena Rendra segera membereskan dampak kesalahannya lewat ralat ke peserta",
          "Disiplin, karena Rendra menjaga agar jadwal rapat koordinasi berlangsung tepat sesuai agenda",
          "Peduli, karena Rendra memahami kesibukan para kepala bidang yang sudah menerima undangan"
        ],
        a: 2,
        e: "Kunci C. Sama seperti pola soal mandat warga, cek fase yang ditanya: 'pada langkah Rendra SETELAH melapor kepada atasan'! Opsi A (Jujur) dan B (Berani) terjadi SAAT melapor. Tindakan SETELAH melapor (menelepon 12 bidang & kirim surat ralat untuk membereskan dampak salahnya) adalah inti nilai Tanggung Jawab! Trik Cepat: Melapor salah = Jujur; membereskan dampak kesalahan sampai beres = Tanggung Jawab!"
      },
      {
        id: "nas",
        q: "Pada awal abad ke-20, Haji Samanhudi memprakarsai pembentukan Sarekat Dagang Islam (SDI) di kalangan saudagar batik di Solo. Tujuan utama pembentukan organisasi tersebut adalah...",
        o: [
          "Memperluas jaringan pemasaran batik ke luar pulau Jawa agar penjualan para saudagar pribumi meningkat pesat",
          "Menumbuhkan minat berwirausaha di kalangan masyarakat pribumi agar makin banyak warga membuka usaha batik",
          "Menghimpun para pedagang Muslim pribumi untuk memperkuat posisi mereka dalam persaingan dagang",
          "Mempererat hubungan antara saudagar batik dan para perajin agar mutu produksi dalam negeri semakin tinggi",
          "Menghimpun pedagang serta masyarakat Muslim dari berbagai profesi untuk memperjuangkan kepentingan bersama"
        ],
        a: 2,
        e: "Kunci C. SDI didirikan Haji Samanhudi di Solo secara khusus untuk menghimpun pedagang batik Muslim pribumi agar punya daya saing kuat menghadapi dominasi pedagang asing dan tekanan kolonial. Opsi E adalah jebakan paling halus karena menggambarkan fase setelah SDI berubah menjadi Sarekat Islam (SI) di bawah H.O.S. Tjokroaminoto yang terbuka bagi berbagai profesi. Opsi A, B, dan D hanya menyentuh aspek teknis pemasaran/produksi, bukan tujuan pokok berdirinya SDI. Trik Cepat: SDI (Samanhudi, Solo) = khusus pedagang Muslim pribumi perkuat posisi dagang; SI (Tjokroaminoto) = lintas profesi!"
      },
      {
        id: "nas",
        q: "Pada tahun 1912, di bawah kepemimpinan H.O.S. Tjokroaminoto, nama Sarekat Dagang Islam (SDI) resmi diubah menjadi Sarekat Islam (SI). Alasan strategis di balik penghapusan kata 'Dagang' pada perubahan nama tersebut adalah...",
        o: [
          "Menghindari pengawasan ketat pemerintah kolonial terhadap aktivitas transaksi jual beli batik di pasar rakyat",
          "Mengalihkan fokus utama organisasi sepenuhnya dari sektor perekonomian menuju pendirian lembaga pendidikan formal",
          "Menyamakan struktur keanggotaan dengan organisasi pemuda kedaerahan yang berkembang di kota pelabuhan Jawa",
          "Mengubah organisasi menjadi partai politik bersenjata yang secara langsung menuntut pembubaran pemerintahan Hindia",
          "Memperluas keanggotaan agar terbuka bagi masyarakat Muslim pribumi dari berbagai lapisan dan profesi"
        ],
        a: 4,
        e: "Kunci E. Penghapusan kata 'Dagang' oleh H.O.S. Tjokroaminoto bertujuan membuka ruang gerak organisasi agar tidak terbatas pada kalangan saudagar batik, melainkan merangkul masyarakat Muslim pribumi dari berbagai lapisan dan profesi sehingga berkembang menjadi organisasi massa besar. Opsi A, B, C, dan D keliru secara historis (SI tidak menjadi gerakan bersenjata dan tidak meninggalkan isu sosial-ekonomi rakyat). Trik Cepat: SDI -> SI = hapus kata 'Dagang' agar terbuka lintas profesi!"
      },
      {
        id: "nas",
        q: "Kelahiran Budi Utomo pada 20 Mei 1908 di gedung STOVIA sering dijadikan tonggak Kebangkitan Nasional. Meskipun dikenang sebagai pelopor pergerakan modern, tujuan awal pembentukan organisasi ini pada mulanya adalah...",
        o: [
          "Membentuk partai politik massa lintas pulau yang secara terbuka menuntut kemerdekaan penuh dari pemerintah Belanda",
          "Memajukan pendidikan, pengajaran, serta kebudayaan bagi masyarakat Jawa dan Madura secara terorganisasi",
          "Menghimpun seluruh perkumpulan pemuda kedaerahan di Nusantara untuk mengikrarkan satu bahasa persatuan bersama",
          "Membangun serikat pekerja di sektor perkebunan dan perkeretaapian guna menuntut kenaikan upah buruh pribumi",
          "Menggalang kekuatan diplomatik pelajar Indonesia di luar negeri untuk menuntut penghapusan sistem tanam paksa"
        ],
        a: 1,
        e: "Kunci B. Pada awal berdirinya (dr. Soetomo dkk. terinspirasi gagasan dana belajar dr. Wahidin Sudirohusodo), Budi Utomo bergerak di bidang sosial-budaya untuk memajukan pendidikan, pengajaran, dan kebudayaan di Jawa serta Madura, bukan langsung menjadi partai politik. Opsi A adalah ciri Indische Partij/PNI, C = Kongres Pemuda II, D = gerakan serikat buruh, E = Perhimpunan Indonesia di Belanda. Trik Cepat: Tujuan awal Budi Utomo (1908) = pendidikan, pengajaran, dan budaya Jawa-Madura!"
      },
      {
        id: "nas",
        q: "Indische Partij yang didirikan Tiga Serangkai (Douwes Dekker, Tjipto Mangunkusumo, dan Suwardi Suryaningrat) pada 1912 segera dinyatakan terlarang oleh pemerintah kolonial. Pembeda utama organisasi ini dibandingkan organisasi sezamannya adalah...",
        o: [
          "Menjadi partai politik pertama yang inklusif bagi seluruh penduduk Hindia dan menuntut kemerdekaan",
          "Menghimpun golongan pelajar kedokteran di Batavia untuk memperjuangkan beasiswa pendidikan ke perguruan tinggi Eropa",
          "Membatasi keanggotaannya bagi para saudagar pribumi agar mampu bersaing menghadapi monopoli perdagangan asing",
          "Menempuh jalur kerja sama parlementer di Volksraad demi memperoleh otonomi daerah secara bertahap dari Belanda",
          "Memfokuskan kegiatannya pada pembinaan perguruan swasta berlandaskan kebudayaan lokal di wilayah pedesaan Jawa"
        ],
        a: 0,
        e: "Kunci A. Indische Partij (25 Des 1912) dikenal sebagai partai politik pertama di Hindia Belanda yang bersikap inklusif (terbuka bagi seluruh penduduk yang menganggap Hindia sebagai tanah airnya) dan secara tegas menuntut kemerdekaan penuh. Opsi B = Budi Utomo, C = SDI, D = strategi kooperasi/GAPI, E = Taman Siswa. Trik Cepat: Indische Partij (Tiga Serangkai) = parpol pertama, inklusif, tegas menuntut merdeka!"
      },
      {
        id: "nas",
        q: "Para mahasiswa Indonesia di Belanda mengubah nama Indische Vereeniging menjadi Perhimpunan Indonesia (PI) dan mengeluarkan Manifesto Politik 1925. Peran krusial PI yang mengubah arah perjuangan kebangsaan saat itu adalah...",
        o: [
          "Mendirikan jaringan sekolah kebangsaan di berbagai kota di Jawa untuk menampung anak pribumi yang ditolak sekolah kolonial",
          "Menggabungkan seluruh organisasi pemuda daerah di Batavia dalam sebuah rapat besar untuk merumuskan ikrar bersama",
          "Membentuk koperasi simpan pinjam bagi para petani kecil di Hindia Belanda agar terlepas dari jeratan rentenir kolonial",
          "Memopulerkan identitas 'Indonesia' di forum internasional serta merumuskan asas kesatuan dan nonkooperasi",
          "Menjadi fraksi oposisi resmi di dalam Volksraad untuk mendesak pembentukan parlemen rakyat yang sejajar dengan Belanda"
        ],
        a: 3,
        e: "Kunci D. Perhimpunan Indonesia (Moh. Hatta, Nazir Pamontjak, Achmad Soebardjo, Ali Sastroamidjojo, dkk.) berjasa besar memopulerkan nama 'Indonesia' di tingkat internasional dan merumuskan 4 asas Manifesto Politik 1925: kesatuan nasional, solidaritas, nonkooperasi, dan swadaya. Opsi A = Taman Siswa, B = Kongres Pemuda, C = koperasi ekonomi lokal, E = GAPI/Fraksi Nasional. Trik Cepat: Perhimpunan Indonesia = mahasiswa di Belanda + Manifesto 1925 + populerkan nama Indonesia!"
      },
      {
        id: "nas",
        q: "Pada tahun 1922, Ki Hajar Dewantara mendirikan Perguruan Taman Siswa di Yogyakarta. Langkah ini dipandang penting dalam sejarah nasionalisme Indonesia karena tujuan utamanya adalah...",
        o: [
          "Menyiapkan tenaga administrasi terampil bagi kantor pemerintahan Hindia Belanda agar pribumi mengisi jabatan menengah",
          "Menyalurkan bantuan dana beasiswa bagi putra golongan bangsawan Jawa agar dapat melanjutkan studi hukum ke Eropa",
          "Membangun pendidikan kebangsaan yang merdeka dan menumbuhkan jati diri bangsa di luar sistem kolonial",
          "Menyatukan seluruh partai politik beraliran nasionalis dan agama ke dalam satu wadah perjuangan di parlemen kolonial",
          "Menerbitkan surat kabar berbahasa Melayu untuk mengkritik kebijakan sewa tanah serta kerja paksa di pedesaan Jawa"
        ],
        a: 2,
        e: "Kunci C. Taman Siswa didirikan Ki Hajar Dewantara untuk memerdekakan pendidikan dari cengkeraman kurikulum kolonial yang diskriminatif serta membentuk manusia Indonesia berkarakter kebangsaan (dengan semboyan Ing ngarsa sung tulada, ing madya mangun karsa, tut wuri handayani). Opsi A adalah tujuan sekolah kolonial (OSVIA/STOVIA), B = gagasan dana belajar Wahidin, D = GAPI/PPPKI, E = pers pergerakan. Trik Cepat: Taman Siswa (1922) = pendidikan kebangsaan merdeka di luar sistem kolonial!"
      },
      {
        id: "nas",
        q: "Kongres Pemuda I (1926) dan Kongres Pemuda II (1928) merupakan dua peristiwa berurutan yang tidak terpisahkan dalam pertumbuhan nasionalisme. Capaian penentu yang membedakan Kongres Pemuda II dari Kongres Pemuda I adalah...",
        o: [
          "Untuk pertama kalinya mempertemukan wakil perkumpulan pemuda dari berbagai daerah dalam satu forum diskusi bersama",
          "Merintis gagasan awal mengenai pentingnya persatuan seluruh organisasi pemuda kedaerahan yang masih terpisah-pisah",
          "Membahas peran perempuan serta kedudukan bahasa daerah sebagai sarana komunikasi utama antarorganisasi kedaerahan",
          "Menyetujui pembentukan federasi partai politik nasional untuk menuntut pendirian parlemen bagi rakyat Hindia Belanda",
          "Melahirkan ikrar Sumpah Pemuda serta memperkenalkan lagu Indonesia Raya sebagai pengikat identitas bersama"
        ],
        a: 4,
        e: "Kunci E. Kongres Pemuda I (1926, ketua M. Tabrani) masih berada pada tahap mempertemukan organisasi pemuda daerah dan merintis gagasan persatuan (opsi A, B, C). Baru pada Kongres Pemuda II (27-28 Oktober 1928, ketua Soegondo Djojopoespito) lahir ikrar resmi Sumpah Pemuda (satu tanah air, satu bangsa, satu bahasa) dan diperdengarkannya lagu Indonesia Raya ciptaan W.R. Supratman. Opsi D adalah GAPI (1939). Trik Cepat: KP I (1926) = rintis gagasan; KP II (1928) = Sumpah Pemuda + Indonesia Raya!"
      },
      {
        id: "nas",
        q: "Partai Nasional Indonesia (PNI) yang berdiri di Bandung pada 1927 di bawah kepemimpinan Ir. Soekarno membawa corak baru dalam pergerakan nasional. Strategi pokok yang diusung PNI untuk mencapai kemerdekaan adalah...",
        o: [
          "Mengajukan petisi resmi secara berkala kepada Ratu Belanda agar wilayah Hindia diberi status negara persemakmuran",
          "Menggalang persatuan rakyat lewat aksi massa nonkooperatif dan kemandirian bangsa tanpa bergantung kolonial",
          "Memusatkan kegiatan pada peningkatan kesejahteraan ekonomi pedagang pribumi melalui jaringan koperasi pasar daerah",
          "Bekerja sama dengan pemerintah kolonial di dalam Volksraad demi memperluas kuota kursi bagi wakil golongan pribumi",
          "Mengutamakan pendirian sekolah kejuruan teknik dan pertanian untuk mencukupi kebutuhan tenaga ahli di perusahaan asing"
        ],
        a: 1,
        e: "Kunci B. PNI (4 Juli 1927) memadukan pengaruh Manifesto Politik PI dengan kekuatan massa rakyat (Marhaenisme) melalui asas self-help (kemandirian) dan nonkooperasi (menolak duduk di Volksraad). Opsi A & D adalah strategi kooperasi (seperti Petisi Soetardjo / GAPI), C lebih dekat ke SDI/koperasi, dan E bukan tujuan pergerakan kemerdekaan. Trik Cepat: PNI (Soekarno, 1927) = aksi massa rakyat + nonkooperasi + mandiri!"
      },
      {
        id: "nas",
        q: "Pada dekade awal abad ke-20, Tirto Adhi Soerjo menerbitkan surat kabar Medan Prijaji yang dikelola dan dibiayai sendiri oleh kalangan pribumi. Peran penting surat kabar ini bagi tumbuhnya kesadaran nasional adalah...",
        o: [
          "Menjadi corong pembela hak hukum rakyat pribumi sekaligus media kritik terhadap ketidakadilan kolonial",
          "Menyediakan buletin resmi pemerintah Hindia Belanda untuk menyosialisasikan kebijakan Politik Etis di tingkat desa",
          "Menjadi wadah komunikasi khusus mahasiswa Indonesia yang sedang menempuh pendidikan tinggi di berbagai kota di Eropa",
          "Mempublikasikan daftar harga komoditas ekspor perkebunan untuk membantu perusahaan dagang Belanda menentukan tarif",
          "Menghimpun karya sastra berbahasa daerah agar tradisi lisan kerajaan tetap lestari di kalangan keluarga bangsawan"
        ],
        a: 0,
        e: "Kunci A. Medan Prijaji (didirikan R.M. Tirto Adhi Soerjo, Bapak Pers Nasional) adalah surat kabar nasional pertama yang bermodal, dikelola, dan ditujukan bagi kaum pribumi sebagai 'suara bagi sekalian raja-raja, bangsawan, dan rakyat yang terperintah' untuk membela hak hukum dan mengkritik kesewenang-wenangan kolonial. Opsi B, C (itu majalah Indonesia Merdeka milik PI), D, dan E keliru. Trik Cepat: Medan Prijaji (Tirto Adhi Soerjo) = pers pribumi pertama pembela rakyat & pengkritik kolonial!"
      },
      {
        id: "nas",
        q: "Menjelang pecahnya Perang Dunia II pada 1939, berbagai partai politik nasionalis dan Islam bergabung membentuk Gabungan Politik Indonesia (GAPI). Latar belakang utama sekaligus tuntutan pokok yang diperjuangkan GAPI adalah...",
        o: [
          "Menolak seluruh keikutsertaan wakil pribumi di lembaga perwakilan dan memilih menempuh perjuangan bawah tanah tertutup",
          "Meminta pemerintah kolonial membubarkan organisasi pemuda kedaerahan agar seluruh pelajar fokus pada kegiatan pendidikan",
          "Memperjuangkan penghapusan monopoli perdagangan kain batik agar para saudagar pribumi di Jawa Tengah kembali berkembang",
          "Menyatukan partai yang kecewa atas penolakan Petisi Soetardjo untuk menuntut pembentukan Indonesia Berparlemen",
          "Menuntut pemerintah Belanda segera membentuk angkatan bersenjata daerah yang berdiri terpisah dari pemerintah pusat"
        ],
        a: 3,
        e: "Kunci D. GAPI (21 Mei 1939, diprakarsai M. Husni Thamrin dkk.) lahir dari kekecewaan atas ditolaknya Petisi Soetardjo (1936) dan ancaman fasisme menjelang PD II. Tuntutan populernya adalah semboyan 'Indonesia Berparlemen' yang dipilih oleh dan untuk rakyat Indonesia. Opsi A keliru karena GAPI justru memakai jalur parlementer/kooperatif; B, C (SDI), dan E meleset. Trik Cepat: GAPI (1939) = pascapenolakan Petisi Soetardjo -> tuntut 'Indonesia Berparlemen'!"
      },
      {
        id: "bti",
        q: "Keberagaman bahasa, keyakinan, dan adat istiadat di Indonesia menuntut sikap sosial yang mampu merawat kerukunan tanpa menghapus kekhasan tiap kelompok. Perwujudan nyata Bhinneka Tunggal Ika dalam situasi tersebut tampak pada tindakan...",
        o: [
          "Menjaga kelestarian kebudayaan daerah asal agar tidak punah ditelan perkembangan zaman modern.",
          "Menyeragamkan seluruh tata cara pergaulan warga meskipun berasal dari latar belakang budaya berbeda.",
          "Melestarikan ragam kesenian tradisional di setiap provinsi sebagai bagian dari kekayaan nasional.",
          "Menghormati warga lokal maupun pendatang yang memiliki perbedaan keyakinan dan adat istiadat.",
          "Membatasi ruang interaksi sosial antarwarga yang memiliki perbedaan latar belakang adat dan agama."
        ],
        a: 3,
        e: "Kunci D. Cek 2 syarat soal: (1) merawat kerukunan sosial lintas kelompok DAN (2) tanpa menghapus kekhasan tiap kelompok. Menghormati warga lokal maupun pendatang yang berbeda keyakinan dan adat memenuhi keduanya sekaligus. Opsi A dan C terdengar positif, tetapi baru menyentuh pelestarian budaya (1 sisi) dan belum menjawab interaksi kerukunan antarkelompok. Opsi B gugur karena 'menyeragamkan' menghapus kekhasan, sedangkan E gugur karena 'membatasi interaksi' adalah sikap eksklusif. Trik Cepat BTI: Pilih aksi rukun lintas kelompok + jaga kekhasan; coret 'menyeragamkan' & 'membatasi interaksi'!"
      },
      {
        id: "bti",
        q: "Sebuah perumahan baru di kawasan industri dihuni oleh warga asli daerah setempat dan pekerja pendatang dari berbagai provinsi. Ketika merancang aturan kegiatan lingkungan RW, langkah yang paling mencerminkan semangat Bhinneka Tunggal Ika adalah...",
        o: [
          "Mewajibkan seluruh warga pendatang menanggalkan kebiasaan adat asalnya demi keseragaman lingkungan RW",
          "Menyusun agenda kerja bakti bersama sambil menghargai tata cara ibadah dan adat tiap warga",
          "Membentuk dua kepengurusan RT yang terpisah antara warga lokal dan pendatang agar jarang berselisih",
          "Menyelenggarakan pentas budaya khusus warga asli setempat pada setiap peringatan hari kemerdekaan",
          "Mengimbau warga agar berinteraksi di kelompok daerah masing-masing supaya tidak muncul salah paham"
        ],
        a: 1,
        e: "Kunci B. Kerja bakti bersama merawat integrasi sosial, sementara menghargai tata cara ibadah dan adat tiap warga menjaga kekhasan masing-masing. Opsi A adalah asimilasi paksa (menghapus kekhasan), opsi C dan E adalah segregasi/eksklusivisme yang memisahkan kelompok, dan opsi D mengabaikan partisipasi warga pendatang. Trik Cepat: Inklusif = berbaur dalam kegiatan bersama sambil saling hormati kekhasan!"
      },
      {
        id: "bti",
        q: "Di sebuah kantor pelayanan publik tingkat provinsi, para pegawai berasal dari beragam suku dengan bahasa ibu yang berbeda. Penerapan prinsip Bhinneka Tunggal Ika yang menjaga keutuhan komunikasi tanpa meniadakan identitas budaya daerah adalah...",
        o: [
          "Memakai bahasa Indonesia saat rapat dan layanan resmi sambil tetap menghargai bahasa daerah",
          "Melarang pegawai mengucapkan kosakata bahasa daerah meski sedang berbincang santai pada jam istirahat",
          "Menggunakan bahasa daerah mayoritas pegawai di seluruh rapat koordinasi agar suasana terasa lebih akrab",
          "Membagi ruangan kerja pegawai berdasarkan kesamaan asal daerah supaya komunikasi harian lebih lancar",
          "Membuat kamus pelestarian bahasa daerah lokal untuk dipajang di ruang arsip perpustakaan instansi"
        ],
        a: 0,
        e: "Kunci A. Bahasa Indonesia berfungsi sebagai bahasa pemersatu di forum resmi dan pelayanan publik agar semua pihak setara dan paham, tanpa mematikan penghormatan terhadap bahasa daerah sebagai kekayaan identitas. Opsi B terlalu represif (menghapus kekhasan), C mendiskriminasi minoritas di rapat resmi, D memecah tim secara primordial, dan E baru soal dokumentasi pasif bukan komunikasi kerja. Trik Cepat: Bahasa Indonesia di forum resmi + tetap hormati bahasa daerah!"
      },
      {
        id: "bti",
        q: "Salah satu prinsip dasar Bhinneka Tunggal Ika adalah bersifat konvergen dan bukan divergen. Dalam penyelesaian perbedaan tradisi penyambutan hari besar di sebuah kecamatan multietnis, wujud prinsip konvergen tampak pada tindakan...",
        o: [
          "Menunda seluruh perayaan tradisi lintas etnis hingga semua warga sepakat memakai satu adat tunggal",
          "Meminta setiap komunitas merayakan tradisinya di lokasi tertutup tanpa mengundang kelompok lain",
          "Mencari titik temu jadwal dan ruang bersama agar tiap tradisi tetap berjalan rukun",
          "Memperdebatkan tradisi mana yang paling tua untuk ditetapkan sebagai aturan baku bagi seluruh warga",
          "Mewajibkan seluruh panitia daerah meniru persis satu bentuk seremoni yang berlaku di ibu kota"
        ],
        a: 2,
        e: "Kunci C. Prinsip konvergen artinya mengarahkan perbedaan untuk menemukan titik temu demi tujuan bersama yang rukun, bukan mempertajam perpecahan (divergen). Mencari titik temu jadwal dan ruang bersama membuat tiap tradisi tetap hidup berdampingan. Opsi A dan E memaksa penyeragaman, B bersifat eksklusif, dan D memicu etnosentrisme. Trik Cepat: Konvergen = cari titik temu agar semua berjalan rukun!"
      },
      {
        id: "bti",
        q: "Sebuah sekolah menengah menggelar pekan budaya Nusantara yang diikuti siswa dari berbagai latar belakang suku dan agama. Sikap panitia yang mencerminkan akulturasi selaras dengan Bhinneka Tunggal Ika, bukan penyeragaman, adalah...",
        o: [
          "Mengharuskan seluruh kelas menampilkan satu tarian daerah yang sama agar penilaian juri lebih seragam",
          "Memisahkan jadwal kunjungan pameran berdasarkan asal suku siswa supaya tidak terjadi perbedaan selera",
          "Mengutamakan penampilan budaya daerah mayoritas karena jumlah penontonnya dianggap jauh lebih banyak",
          "Mendokumentasikan koleksi pakaian adat sekolah ke dalam katalog cetak agar arsip tetap tersimpan rapi",
          "Memadukan sajian lintas budaya dalam panggung kolaborasi tanpa menghilangkan ciri khas asalnya"
        ],
        a: 4,
        e: "Kunci E. Akulturasi adalah perpaduan unsur budaya yang saling memperkaya tanpa menghilangkan ciri khas budaya asli. Opsi A jelas penyeragaman (asimilasi paksa), B adalah segregasi, C bersifat sektarian/mayoritarian, dan D hanya kegiatan arsip pasif yang tidak menjawab kolaborasi lintas budaya. Trik Cepat: Akulturasi BTI = kolaborasi lintas budaya tanpa hilangkan ciri khas asal!"
      },
      {
        id: "bti",
        q: "Pemerintah daerah merancang program beasiswa pendidikan dan bantuan UMKM bagi masyarakat di wilayahnya yang majemuk. Kebijakan yang paling sesuai dengan sifat inklusif dan non-sektarian dalam Bhinneka Tunggal Ika adalah...",
        o: [
          "Menetapkan syarat berbasis kebutuhan ekonomi dan prestasi yang terbuka setara bagi seluruh warga",
          "Memprioritaskan alokasi kuota utama bagi warga dari kelompok adat mayoritas sebagai bentuk penghargaan",
          "Menyalurkan bantuan melalui paguyuban daerah tertentu agar proses pendataan lapangan lebih ringkas",
          "Mewajibkan seluruh penerima beasiswa mengikuti pembinaan seni tradisional satu wilayah secara seragam",
          "Membagi besaran dana bantuan berdasarkan persentase jumlah penduduk dari masing-masing kelompok etnis"
        ],
        a: 0,
        e: "Kunci A. Sifat inklusif dan non-sektarian berarti kebijakan publik tidak berpihak pada suku, agama, atau golongan tertentu, melainkan membuka akses setara berdasar kriteria objektif (kebutuhan ekonomi dan prestasi). Opsi B, C, dan E berbau sektarian/kuota etnis, sedangkan D memaksakan penyeragaman budaya. Trik Cepat: Non-sektarian = kriteria objektif & terbuka setara bagi semua warga!"
      },
      {
        id: "bti",
        q: "Sebuah unggahan viral di media sosial menyoroti perilaku buruk satu oknum warga lalu menggeneralisasinya sebagai watak seluruh penduduk dari daerah asal oknum tersebut. Sikap warga digital yang mencerminkan Bhinneka Tunggal Ika adalah...",
        o: [
          "Membela oknum pelaku secara penuh langsung karena berasal dari daerah yang sama dengan diri sendiri",
          "Membalas komentar dengan merendahkan kebiasaan masyarakat dari daerah asal pembuat unggahan viral",
          "Membagikan tautan video tersebut ke grup komunitas daerah agar masyarakat lebih waspada dan curiga",
          "Menilai kesalahan pada perilaku individu pelaku tanpa melabeli buruk suku atau daerah asalnya",
          "Menghapus seluruh identitas bahasa daerah dari profil media sosial agar terhindar dari perdebatan"
        ],
        a: 3,
        e: "Kunci D. Menilai kesalahan sebatas perbuatan individu tanpa menggeneralisasi suku/daerahnya adalah cara memutus stereotip, prasangka, dan etnosentrisme di ruang digital. Opsi A adalah primordialisme sempit (membela salah karena sedaerah), B dan C memperkeruh konflik SARA, sedangkan E malah menyembunyikan jati diri budaya. Trik Cepat: Salah oknum = tanggung jawab individu, bukan label seluruh suku/daerah!"
      },
      {
        id: "bti",
        q: "Semboyan Bhinneka Tunggal Ika berasal dari Kitab Sutasoma karya Mpu Tantular pada masa Majapahit yang semula merujuk pada kerukunan umat Hindu-Siwa dan Buddha. Pemaknaan filosofis yang paling relevan diterapkan dalam kehidupan bermasyarakat kini adalah...",
        o: [
          "Menyamakan seluruh tata cara peribadatan berbagai umat beragama agar terwujud satu tradisi seragam",
          "Mengakui perbedaan jalan keyakinan sambil bersatu menjaga kedamaian dan nilai kemanusiaan",
          "Menganggap seluruh ajaran keyakinan identik sehingga tidak perlu lagi mengenal perbedaan doktrinnya",
          "Mempelajari peninggalan prasasti sejarah kerajaan Majapahit sebagai koleksi warisan museum nasional",
          "Menghindari dialog lintas iman di ruang publik agar masing-masing kelompok tetap aman di lingkungannya"
        ],
        a: 1,
        e: "Kunci B. Makna asli 'Bhinneka Tunggal Ika Tan Hana Dharma Mangrwa' mengakui keragaman jalan keyakinan tanpa meleburkan ajarannya, tetapi tetap bersatu dalam tujuan kebenaran, kedamaian, dan kemanusiaan bersama. Opsi A dan C keliru karena menyeragamkan/menyamakan doktrin agama, D hanya aspek sejarah pasif, dan E bersifat eksklusif. Trik Cepat: Sutasoma = beda jalan keyakinan, satu tujuan damai & kemanusiaan!"
      },
      {
        id: "bti",
        q: "Di sebuah puskesmas daerah perbatasan, petugas kesehatan melayani pasien dari suku asli pedalaman sekaligus warga transmigran yang memiliki kebiasaan berbeda dalam menjelaskan keluhan sakit. Sikap petugas yang mencerminkan Bhinneka Tunggal Ika adalah...",
        o: [
          "Menegur pasien pedalaman agar segera meniru gaya bicara warga perkotaan supaya pemeriksaan lebih cepat",
          "Mengutamakan penanganan pasien yang paling fasih berbahasa Indonesia agar antrean loket tidak menumpuk",
          "Memberikan layanan medis setara sambil menyesuaikan cara komunikasi dengan sopan tanpa diskriminasi",
          "Membuat ruang tunggu terpisah antara warga asli dan transmigran agar tidak terjadi gesekan kebiasaan",
          "Mencatat seluruh istilah lokal tentang penyakit ke dalam laporan arsip budaya kesehatan pemerintah"
        ],
        a: 2,
        e: "Kunci C. Layanan publik berjiwa Bhinneka Tunggal Ika menjamin kesetaraan hak layanan bagi semua latar belakang budaya sekaligus adaptif menghargai perbedaan cara berkomunikasi tanpa merendahkan. Opsi A dan B diskriminatif, D menciptakan segregasi, dan E tidak menjawab kebutuhan layanan langsung pasien. Trik Cepat: Layanan publik BTI = setara tanpa diskriminasi + adaptif hargai latar budaya warga!"
      },
      {
        id: "bti",
        q: "Dalam organisasi kemahasiswaan yang anggotanya berasal dari seluruh pulau di Indonesia, muncul usulan agar jabatan ketua selalu dijabat mahasiswa dari daerah asal kampus tersebut berdiri. Respons yang paling tepat sesuai semangat Bhinneka Tunggal Ika adalah...",
        o: [
          "Menyetujui usulan tersebut sebagai wujud penghormatan mutlak terhadap budaya masyarakat setempat",
          "Membubarkan seluruh himpunan mahasiswa daerah agar tidak ada lagi identitas kedaerahan di kampus",
          "Menetapkan sistem bergilir ketat berdasar suku meski kandidat belum memenuhi syarat kepemimpinan",
          "Membuat organisasi tandingan khusus mahasiswa perantau agar aspirasi mereka tetap dapat tersalurkan",
          "Membuka pencalonan setara bagi semua anggota berdasar kapasitas sambil menghargai tradisi lokal"
        ],
        a: 4,
        e: "Kunci E. Prinsip inklusif dan meritokratis memberi hak pencalonan setara kepada setiap anggota berdasarkan kapasitas tanpa memandang asal daerah, sekaligus tetap menghormati kearifan lokal tempat kampus berada. Opsi A adalah primordialisme sempit, B menghapus kekhasan identitas daerah, C mengabaikan merit, dan D memecah persatuan organisasi. Trik Cepat: Hak setara berbasis kapasitas + tetap hormati tradisi lokal = BTI inklusif!"
      },
      {
        id: "nas",
        q: "Globalisasi mempermudah masuknya berbagai budaya asing ke Indonesia melalui media digital dan interaksi lintas negara. Sikap nasionalisme yang paling tepat dalam menghadapi kondisi tersebut adalah...",
        o: [
          "Menerima budaya asing yang memperkaya kebudayaan nasional tanpa menghilangkan identitas asli bangsa.",
          "Menyesuaikan budaya asing dengan perkembangan masyarakat modern tanpa mengabaikan nilai kehidupan nasional.",
          "Menyeleksi budaya asing berdasarkan kesesuaiannya dengan karakter dan kepribadian bangsa Indonesia.",
          "Memadukan budaya asing dengan kebudayaan nasional tanpa mengabaikan tingkat penerimaan masyarakat.",
          "Mempertahankan budaya nasional dengan membatasi pengaruh budaya asing yang bertentangan dengan identitas."
        ],
        a: 2,
        e: "Kunci C. Kelima opsi tampak positif, tetapi langkah paling mendasar dan aktif menghadapi arus budaya asing adalah MENYELEKSI (menyaring/filter) berdasarkan kesesuaiannya dengan karakter dan kepribadian bangsa (Pancasila). Opsi A & B baru tahap lanjutan setelah seleksi, D keliru karena 'tingkat penerimaan masyarakat' bisa terbawa tren keliru (bukan standar nilai bangsa), sedangkan E cenderung defensif/membatasi. Trik Cepat Globalisasi: Langkah pertama wajib SELEKTIF/MENYARING berdasar kepribadian bangsa!"
      },
      {
        id: "nas",
        q: "Pemerintah mengembangkan program hilirisasi mineral untuk meningkatkan nilai tambah sumber daya alam. Namun, pelaksanaannya harus memperhatikan tenaga kerja lokal dan kelestarian lingkungan. Kebijakan yang paling mencerminkan nasionalisme adalah...",
        o: [
          "Memperluas arus investasi industri pengolahan untuk meningkatkan nilai ekspor dan daya saing produk nasional.",
          "Mempercepat pembangunan kawasan industri untuk meningkatkan kesempatan kerja dan pendapatan masyarakat daerah.",
          "Memperkuat kerja sama alih teknologi guna meningkatkan kapasitas produksi dan daya saing industri nasional.",
          "Meningkatkan volume produksi mineral olahan untuk memperkuat posisi Indonesia dalam perdagangan komoditas global.",
          "Meningkatkan kompetensi tenaga kerja lokal untuk memperluas kesejahteraan masyarakat secara berkelanjutan."
        ],
        a: 4,
        e: "Kunci E. Perhatikan kalimat kunci setelah kata 'Namun': pelaksanaan harus memperhatikan (1) tenaga kerja lokal DAN (2) kelestarian lingkungan. Opsi E menjawab keduanya sekaligus lewat frasa 'kompetensi tenaga kerja lokal' dan 'secara berkelanjutan' (prinsip pembangunan berwawasan lingkungan). Opsi A, C, dan D hanya mengejar angka ekonomi/ekspor, sedangkan B hanya menjawab sisi lapangan kerja tanpa aspek berkelanjutan. Trik Cepat: Ada kalimat 'Namun, harus memperhatikan X dan Y' -> pilih opsi yang memuat X + Y sekaligus!"
      },
      {
        id: "nas",
        q: "Pertumbuhan perdagangan lintas batas lewat lokapasar global membuka peluang ekspor sekaligus menekan produk perajin dalam negeri. Namun, kebijakan pengaturannya harus melindungi UMKM lokal dan tetap menjaga inovasi teknologi. Langkah yang paling mencerminkan nasionalisme ekonomi adalah...",
        o: [
          "Meningkatkan volume transaksi perdagangan lintas negara agar penerimaan pajak impor nasional meningkat signifikan.",
          "Memperkuat daya saing UMKM lewat pembinaan digital sambil menegakkan aturan persaingan usaha yang adil.",
          "Memperluas kerja sama promosi bersama platform asing untuk memperbanyak variasi barang konsumsi di pasar domestik.",
          "Mendorong ekspansi gudang logistik modern di kota besar guna mempercepat pengiriman barang antarprovinsi.",
          "Mengutamakan penurunan tarif bea masuk bahan baku impor demi menekan harga jual produk manufaktur nasional."
        ],
        a: 1,
        e: "Kunci B. Cek 2 syarat soal setelah kata 'Namun': melindungi UMKM lokal + menjaga inovasi teknologi. Opsi B memenuhi keduanya secara seimbang: membina adaptasi digital UMKM (inovasi) sekaligus menegakkan aturan persaingan adil (perlindungan UMKM lokal). Opsi A, C, D, dan E hanya menyoroti sisi pajak, variasi barang asing, logistik, atau tarif impor tanpa menjawab 2 syarat inti. Trik Cepat: Nasionalisme ekonomi = lindungi UMKM lokal + tingkatkan daya saing digital!"
      },
      {
        id: "nas",
        q: "Kemudahan akses platform hiburan global membuat tren bahasa dan gaya hidup luar negeri cepat diadopsi generasi muda Indonesia. Sikap paling tepat untuk menjaga jati diri bangsa tanpa bersikap tertutup adalah...",
        o: [
          "Menyaring tren global sesuai nilai Pancasila sambil terus merawat bahasa Indonesia dan budaya daerah.",
          "Mengadaptasi tren hiburan mancanegara secara penuh mengikuti selera mayoritas pengguna media sosial saat ini.",
          "Mendorong pelaku industri kreatif lokal meniru format produksi luar negeri agar lebih cepat diminati pasar.",
          "Membatasi akses generasi muda terhadap produk budaya luar negeri demi menjaga kemurnian tradisi lokal.",
          "Menyerahkan sepenuhnya pilihan tren gaya hidup kepada mekanisme pasar agar perkembangan budaya berjalan bebas."
        ],
        a: 0,
        e: "Kunci A. Kunci nasionalisme terbuka di era global adalah menyaring (selektif) arus tren luar berdasarkan nilai Pancasila sekaligus aktif merawat bahasa Indonesia dan budaya daerah. Opsi B dan E pasrah pada selera pasar (kehilangan filter), C sekadar meniru, sedangkan D melanggar syarat 'tanpa bersikap tertutup'. Trik Cepat: Terbuka tapi selektif = saring sesuai Pancasila + rawat jati diri sendiri!"
      },
      {
        id: "bti",
        q: "Kegiatan pelayanan publik di sebuah instansi bertepatan dengan hari besar keagamaan sebagian pegawai. Kebijakan pimpinan yang paling mencerminkan toleransi sekaligus tanggung jawab pelayanan publik adalah...",
        o: [
          "Menyesuaikan jadwal kerja berdasarkan kebutuhan pribadi pegawai dengan tetap mempertahankan jam pelayanan.",
          "Mengatur pembagian jadwal kerja secara bergilir agar ibadah dan pelayanan publik tetap terlaksana.",
          "Mengatur penugasan pegawai berdasarkan ketersediaan personel kantor agar operasional layanan tetap berjalan.",
          "Memberikan kelonggaran waktu kerja bagi seluruh pegawai agar dapat menjalankan ibadah sesuai ketentuan.",
          "Mengatur pembagian tugas antarunit kerja supaya kebutuhan administrasi pegawai dan pelayanan dapat terpenuhi."
        ],
        a: 1,
        e: "Kunci B. Soal menuntut 2 unsur eksplisit: (1) toleransi ibadah pegawai DAN (2) tanggung jawab pelayanan publik. Opsi B paling konkret karena mengatur jadwal kerja bergilir (shift) dan menyebut tegas bahwa 'ibadah' sekaligus 'pelayanan publik' sama-sama terlaksana. Opsi A dan E terlalu kabur ('kebutuhan pegawai'), C hanya menyoroti layanan tanpa menyebut ibadah, sedangkan D hanya menyoroti kelonggaran ibadah tanpa menjamin layanan tetap berjalan. Trik Cepat: Dilema ibadah vs layanan = jadwal bergilir yang eksplisit sebut ibadah + pelayanan jalan!"
      },
      {
        id: "bti",
        q: "Tim dinas kependudukan menjadwalkan layanan jemput bola perekaman KTP di sebuah kecamatan majemuk yang sebagian warganya melaksanakan ibadah rutin pada jam tertentu. Pengaturan paling mencerminkan toleransi sekaligus efektivitas layanan adalah...",
        o: [
          "Menetapkan jam layanan tetap berdasarkan target jumlah perekaman harian agar kuota kecamatan segera tercapai.",
          "Menyesuaikan lokasi mobil layanan berdasarkan ketersediaan lahan parkir agar antrean warga lebih tertib.",
          "Memberikan dispensasi waktu perekaman bagi warga yang beribadah meski tanpa menjamin kuota pelayanan harian.",
          "Membagi sesi layanan pagi dan siang agar warga tetap leluasa beribadah dan seluruh layanan tuntas.",
          "Mengatur pembagian petugas antarposko desa agar kebutuhan administrasi tim dan warga dapat terlayani."
        ],
        a: 3,
        e: "Kunci D. Cek 2 syarat soal: (1) menghormati waktu ibadah warga (toleransi) DAN (2) efektivitas layanan tetap tercapai. Membagi sesi pagi dan siang memberi solusi konkret agar warga bisa beribadah tenang sekaligus seluruh target layanan tuntas. Opsi A mengabaikan jadwal ibadah, B hanya soal parkir, C mengorbankan kepastian layanan, dan E masih terlalu umum. Trik Cepat: Pilih solusi teknis yang secara eksplisit menjaga ibadah warga + target layanan tuntas!"
      },
      {
        id: "uud",
        q: "Sekelompok masyarakat melakukan demonstrasi di depan Istana Negara untuk menyampaikan aspirasi secara damai tanpa mengganggu ketertiban umum. Perilaku tersebut mencerminkan budaya demokrasi, yaitu...",
        o: [
          "Menjaga keseimbangan antara hak dan kewajiban.",
          "Mengutamakan musyawarah untuk mencapai mufakat bersama.",
          "Menghargai keberagaman dalam kehidupan bermasyarakat.",
          "Menjunjung tinggi persamaan kedudukan setiap warga negara.",
          "Membudayakan sikap adil serta perilaku jujur di ruang publik."
        ],
        a: 0,
        e: "Kunci A. Perhatikan 2 frasa kunci dalam soal: (1) 'demonstrasi menyampaikan aspirasi' = menggunakan HAK berpendapat di muka umum (Pasal 28E ayat 3 UUD 1945), dan (2) 'secara damai tanpa mengganggu ketertiban umum' = menaati KEWAJIBAN menghormati hak orang lain dan ketertiban umum (Pasal 28J ayat 1-2). Gabungan keduanya adalah wujud budaya demokrasi menjaga keseimbangan antara hak dan kewajiban! Trik Cepat: Menyampaikan aspirasi (Hak) + damai/tertib (Kewajiban) = Keseimbangan hak & kewajiban!"
      },
      {
        id: "uud",
        q: "Seorang warga menyampaikan kritik tajam terhadap kebijakan infrastruktur daerah melalui forum konsultasi publik dan media daring dengan menyertakan data lapangan tanpa menyebarkan fitnah atau ujaran kebencian. Tindakan ini mencerminkan prinsip konstitusional...",
        o: [
          "Kebebasan mutlak warga negara tanpa batas hukum apa pun di ruang digital.",
          "Hak imunitas warga terhadap seluruh regulasi ketertiban dan etika publik.",
          "Keseimbangan hak berpendapat dan kewajiban menghormati hak orang lain.",
          "Kewenangan penuh masyarakat untuk membatalkan langsung peraturan daerah.",
          "Prioritas kepentingan kelompok pengkritik di atas aturan ketertiban umum."
        ],
        a: 2,
        e: "Kunci C. Pasal 28E ayat (3) menjamin kebebasan menyatakan pendapat dan kritik terhadap kebijakan publik, sementara Pasal 28J ayat (1)-(2) mewajibkan setiap orang menghormati hak asasi orang lain serta tunduk pada pembatasan undang-undang (bebas fitnah/ujaran kebencian). Opsi A dan B salah karena HAM dalam UUD 1945 bukan kebebasan mutlak tanpa batas; D dan E keliru secara konstitusional. Trik Cepat: Kritik berbasis data + tanpa fitnah = keseimbangan Ps. 28E & Ps. 28J!"
      },
      {
        id: "uud",
        q: "Dalam menjalankan kekuasaan pemerintahan, Presiden memiliki sejumlah kewenangan yang harus dilaksanakan dengan memperhatikan mekanisme konstitusional. Pernyataan yang tepat mengenai kewenangan Presiden ditunjukkan oleh...\n1) Memegang kekuasaan pemerintahan menurut UUD.\n2) Mengangkat duta dan konsul dengan memperhatikan pertimbangan DPR.\n3) Memberikan grasi dan rehabilitasi dengan memperhatikan pertimbangan DPR.\n4) Mengangkat dan memberhentikan menteri negara.\n5) Memberikan amnesti dan abolisi dengan memperhatikan pertimbangan DPR.\n6) Mengubah dan menetapkan UUD bersama MPR.\n7) Memberikan gelar dan tanda kehormatan yang diatur dengan undang-undang.\n8) Menguji undang-undang terhadap UUD.",
        o: [
          "1, 2, 4, 5, dan 7",
          "1, 3, 4, 6, dan 8",
          "2, 3, 5, 6, dan 7",
          "1, 2, 4, 6, dan 7",
          "3, 4, 5, 7, dan 8"
        ],
        a: 0,
        e: "Kunci A (1, 2, 4, 5, dan 7). Cek 3 pernyataan jebakan: (3) SALAH karena grasi & rehabilitasi memperhatikan pertimbangan MA, bukan DPR (Ps. 14 ayat 1); (6) SALAH karena mengubah & menetapkan UUD adalah wewenang MPR sendiri (Ps. 3 ayat 1); (8) SALAH karena menguji UU terhadap UUD adalah wewenang MK (Ps. 24C ayat 1). Sedangkan (1) Ps. 4 ayat 1, (2) Ps. 13 ayat 2, (4) Ps. 17 ayat 2, (5) Ps. 14 ayat 2, dan (7) Ps. 15 semuanya tepat! Trik Cepat: Coret nomor 3 (Grasi=MA), 6 (UUD=MPR), dan 8 (Uji UU=MK) -> langsung ketemu A!"
      },
      {
        id: "uud",
        q: "Sistem peradilan pascaamandemen UUD NRI 1945 membagi kewenangan tegas antara Mahkamah Konstitusi (MK) dan Mahkamah Agung (MA). Pernyataan yang tepat mengenai kewenangan Mahkamah Konstitusi ditunjukkan oleh...\n1) Menguji undang-undang terhadap UUD NRI 1945.\n2) Menguji peraturan perundang-undangan di bawah undang-undang terhadap undang-undang.\n3) Memutus sengketa kewenangan lembaga negara yang kewenangannya diberikan UUD.\n4) Mengadili perkara pada tingkat kasasi.\n5) Memutus pembubaran partai politik.\n6) Memberikan pertimbangan kepada Presiden dalam pemberian grasi dan rehabilitasi.\n7) Memutus perselisihan tentang hasil pemilihan umum.\n8) Wajib memberi putusan atas pendapat DPR mengenai dugaan pelanggaran oleh Presiden/Wapres.",
        o: [
          "1, 2, 3, 5, dan 7",
          "1, 3, 4, 6, dan 8",
          "2, 4, 5, 6, dan 7",
          "1, 3, 5, 7, dan 8",
          "1, 2, 5, 7, dan 8"
        ],
        a: 3,
        e: "Kunci D (1, 3, 5, 7, dan 8). Menurut Pasal 24C ayat (1) & (2) UUD NRI 1945, MK punya 4 wewenang + 1 kewajiban: (1) uji UU terhadap UUD, (3) sengketa kewenangan lembaga negara, (5) pembubaran parpol, (7) perselisihan hasil pemilu, serta (8) wajib memutus pendapat DPR soal pemakzulan Presiden/Wapres. Sementara nomor (2), (4), dan (6) adalah kewenangan Mahkamah Agung (Ps. 24A & Ps. 14 ayat 1). Trik Cepat: Coret nomor 2, 4, 6 (milik MA) -> langsung kunci D!"
      },
      {
        id: "uud",
        q: "UUD NRI 1945 membedakan secara jelas kewenangan DPR, DPD, dan MPR dalam sistem checks and balances. Pernyataan yang tepat mengenai kewenangan dan hak DPR ditunjukkan oleh...\n1) Membentuk undang-undang yang dibahas bersama Presiden untuk mendapat persetujuan bersama.\n2) Mengubah dan menetapkan UUD NRI 1945.\n3) Memiliki fungsi legislasi, fungsi anggaran, dan fungsi pengawasan.\n4) Melantik Presiden dan/atau Wakil Presiden hasil pemilihan umum.\n5) Memiliki hak interpelasi, hak angket, dan hak menyatakan pendapat.\n6) Memberikan pertimbangan kepada Presiden dalam pemberian amnesti dan abolisi.\n7) Mengajukan RUU tentang otonomi daerah kepada Presiden tanpa persetujuan lembaga lain.\n8) Memberikan persetujuan atas pernyataan perang, damai, dan perjanjian internasional tertentu oleh Presiden.",
        o: [
          "1, 2, 3, 5, dan 6",
          "1, 3, 4, 6, dan 8",
          "1, 3, 5, 6, dan 8",
          "2, 3, 5, 7, dan 8",
          "1, 3, 5, 6, dan 7"
        ],
        a: 2,
        e: "Kunci C (1, 3, 5, 6, dan 8). Cek 3 pernyataan jebakan: (2) SALAH karena mengubah & menetapkan UUD adalah wewenang MPR (Ps. 3 ayat 1); (4) SALAH karena melantik Presiden/Wapres adalah wewenang MPR (Ps. 3 ayat 2); (7) SALAH karena mengajukan RUU otonomi daerah adalah wewenang DPD kepada DPR (Ps. 22D ayat 1), bukan langsung ke Presiden tanpa lembaga lain. Nomor 1, 3, 5, 6, dan 8 semuanya kewenangan & hak sah DPR (Ps. 11, 14, 20, 20A). Trik Cepat: Coret nomor 2 & 4 (milik MPR) dan 7 (milik DPD) -> langsung C!"
      },
      {
        id: "uud",
        q: "Perhatikan sejumlah kewenangan konstitusional lembaga negara menurut UUD NRI 1945 berikut!\n1) MPR berwenang mengubah dan menetapkan UUD NRI 1945.\n2) MPR berwenang melantik Presiden dan/atau Wakil Presiden.\n3) MPR berwenang memberhentikan Presiden atas usul DPR tanpa putusan Mahkamah Konstitusi.\n4) DPD dapat mengajukan RUU yang berkaitan dengan otonomi daerah dan hubungan pusat-daerah.\n5) DPD berwenang mengesahkan RUU otonomi daerah menjadi undang-undang bersama Presiden.\n6) BPK memeriksa pengelolaan dan tanggung jawab tentang keuangan negara.\n7) Hasil pemeriksaan keuangan negara oleh BPK diserahkan kepada DPR, DPD, dan DPRD sesuai kewenangannya.\n8) Anggota BPK dipilih langsung oleh Presiden dengan pertimbangan Mahkamah Agung.\nPernyataan yang sesuai dengan ketentuan UUD NRI 1945 ditunjukkan oleh...",
        o: [
          "1, 2, 3, 4, dan 6",
          "1, 2, 5, 6, dan 7",
          "2, 3, 4, 7, dan 8",
          "1, 4, 5, 6, dan 8",
          "1, 2, 4, 6, dan 7"
        ],
        a: 4,
        e: "Kunci E (1, 2, 4, 6, dan 7). Cek 3 pernyataan jebakan: (3) SALAH karena MPR hanya bisa memberhentikan Presiden/Wapres SETELAH ada putusan MK yang menyatakan pelanggaran terbukti (Ps. 7B); (5) SALAH karena DPD hanya mengajukan & ikut membahas RUU otonomi daerah, TIDAK berwenang mengesahkan bersama Presiden (persetujuan bersama tetap DPR & Presiden, Ps. 20); (8) SALAH karena anggota BPK dipilih oleh DPR dengan memperhatikan pertimbangan DPD dan diresmikan Presiden (Ps. 23F ayat 1). Trik Cepat: Coret nomor 3, 5, dan 8 -> langsung ketemu E!"
      },
      {
        id: "int",
        q: "Menyusul ramainya sorotan publik terkait keabsahan dokumen penyetaraan pendidikan dan sertifikat kompetensi dalam seleksi jabatan publik, seorang verifikator administrasi menemukan bahwa berkas milik peserta yang dekat dengan pejabat tinggi instansi tampak meragukan keasliannya. Sikap paling berintegritas yang harus diambil verifikator tersebut adalah...",
        o: [
          "Meloloskan berkas tersebut secara bersyarat sambil meminta peserta menandatangani surat pernyataan tanggung jawab mutlak agar proses seleksi tidak terhambat",
          "Mengonsultasikan temuan kejanggalan tersebut secara informal kepada pejabat terkait agar peserta yang bersangkutan diberi kesempatan menarik berkas diam-diam",
          "Menunda pengumuman hasil seleksi administrasi seluruh peserta hingga diterbitkan arahan resmi dari pejabat pembina kepegawaian mengenai status berkas tersebut",
          "Menyerahkan keputusan kelulusan berkas sepenuhnya kepada pimpinan panitia seleksi guna menghindari risiko tekanan karier terhadap dirinya di masa mendatang",
          "Melakukan verifikasi faktual ke lembaga penerbit dokumen sesuai prosedur baku dan mencatat hasilnya secara objektif dalam berita acara tanpa pandang relasi"
        ],
        a: 4,
        e: "Kunci E. Integritas verifikator menuntut objektivitas berbasis bukti dan prosedur resmi: lakukan verifikasi faktual ke lembaga penerbit dokumen, lalu tuangkan hasilnya apa adanya dalam berita acara tanpa terpengaruh relasi kekuasaan. Opsi A berkompromi meloloskan berkas meragukan, B menutupi indikasi pelanggaran lewat jalur informal, C merugikan peserta lain dan membuka ruang intervensi, sedangkan D menghindar dari tanggung jawab. Trik Cepat: Berkas meragukan milik orang dekat pejabat = verifikasi faktual + berita acara objektif!"
      },
      {
        id: "int",
        q: "Andaikan seorang mantan pejabat lembaga pengawas ditetapkan sebagai tersangka perintangan penyidikan perkara korupsi. Seorang warganet berpendapat bahwa pejabat lembaga pengawas pasti bersih, karena tugasnya justru mengawasi penyelenggara negara lain. Kelima pernyataan berikut benar. Tanggapan yang paling tepat atas pendapat warganet itu adalah...",
        o: [
          "Orang yang bertugas mengawasi pun dapat menyalahgunakan jabatannya dan tetap perlu diawasi.",
          "Lembaga pengawas pelayanan publik berwenang memeriksa dugaan maladministrasi oleh instansi pemerintah dan badan tertentu.",
          "Perbuatan merintangi proses penyidikan perkara tindak pidana korupsi diancam pidana dalam undang-undang pemberantasan korupsi.",
          "Pimpinan lembaga pengawas negara dipilih melalui mekanisme uji kelayakan oleh DPR dari calon yang diusulkan Presiden.",
          "Status tersangka dalam proses penyidikan belum berarti seseorang terbukti bersalah sebelum ada putusan pengadilan berkekuatan tetap."
        ],
        a: 0,
        e: "Kunci A. Pada model soal 'kelima pernyataan berikut benar', fokuslah pada pernyataan yang paling langsung mematahkan klaim keliru warganet ('pejabat pengawas pasti bersih'). Opsi A menghantam langsung premis keliru itu: jabatan pengawas tidak membuat seseorang kebal dari penyalahgunaan wewenang sehingga tetap harus diawasi (prinsip konsistensi & checks and balances). Opsi B, C, D, dan E memang benar secara fakta/hukum, tetapi hanya fakta pinggiran yang tidak menjawab klaim warganet. Trik Cepat: 5 opsi benar -> cari yang langsung mematahkan asumsi keliru di soal!"
      },
      {
        id: "int",
        q: "Pada pertengahan Desember, anggaran perjalanan dinas sebuah unit kerja masih tersisa cukup besar. Atasan mengusulkan kunjungan studi ke kota lain yang dokumennya dapat disusun lengkap dan sah, padahal topiknya tidak berkaitan dengan program kerja unit itu. Ia beralasan, 'daripada anggaran kita dipotong tahun depan karena dinilai tidak terserap'. Kelima pernyataan berikut benar. Tanggapan yang paling tepat atas alasan atasan itu adalah...",
        o: [
          "Setiap perjalanan dinas wajib dipertanggungjawabkan dengan surat tugas, bukti tiket resmi, dan laporan kegiatan yang lengkap.",
          "Tingkat penyerapan anggaran tahun berjalan dapat menjadi salah satu bahan evaluasi dalam penyusunan pagu anggaran tahun berikutnya.",
          "Uang rakyat semestinya dibelanjakan untuk kegiatan yang benar-benar relevan menunjang program kerja.",
          "Komponen biaya perjalanan dinas pegawai negeri dibayarkan sesuai standar biaya masukan yang telah ditetapkan oleh pemerintah.",
          "Kunjungan studi antardaerah dapat memperluas wawasan teknis pegawai bila dirancang sesuai kebutuhan nyata unit kerjanya."
        ],
        a: 2,
        e: "Kunci C. Ini jebakan integritas substansial vs formalitas administrasi! Alasan atasan ('yang penting dokumen lengkap dan anggaran habis biar tidak dipotong') harus dipatahkan pada prinsip dasarnya: anggaran adalah uang rakyat yang semestinya dibelanjakan untuk kegiatan yang benar-benar relevan menunjang program kerja, bukan serapan semu akhir tahun. Opsi A, B, D, dan E benar secara aturan teknis, tetapi tidak mematahkan dalih pemborosan atasan. Trik Cepat: SPJ lengkap bukan pembenaran belanja tak relevan -> uang rakyat wajib tunjang program kerja!"
      },
      {
        id: "int",
        q: "Andaikan seorang ASN menjadi anggota panitia seleksi terbuka calon pimpinan tinggi di instansinya. Seorang kerabat yang menjadi peserta seleksi memintanya memberi tahu daftar pertanyaan wawancara sebelum seleksi berlangsung. Kelima pernyataan berikut adalah kewajiban PNS yang benar. Kewajiban yang paling tepat diterapkan pada permintaan itu adalah...",
        o: [
          "Menggunakan dan memelihara seluruh barang milik negara di instansi dengan sebaik-baiknya.",
          "Menyimpan rahasia jabatan sesuai dengan ketentuan peraturan perundang-undangan.",
          "Melaporkan daftar harta kekayaannya kepada pejabat yang berwenang sesuai ketentuan berlaku.",
          "Menaati ketentuan hari dan jam kerja yang berlaku di instansi tempatnya bertugas sehari-hari.",
          "Melaksanakan tugas kedinasan dengan pengabdian, kejujuran, kesadaran, dan penuh tanggung jawab."
        ],
        a: 1,
        e: "Kunci B. Kelima opsi adalah kewajiban resmi PNS menurut PP No. 94 Tahun 2021, tetapi permintaan membocorkan daftar pertanyaan wawancara panitia seleksi secara spesifik menyasar kewajiban 'menyimpan rahasia jabatan' (opsi B). Opsi E terdengar sangat positif, tetapi terlalu umum dibandingkan B yang langsung mengunci pokok pelanggarannya; sedangkan A (BMN), C (LHKPN), dan D (jam kerja) beda konteks. Trik Cepat: Soal 5 kewajiban PNS benar -> pilih yang PALING SPESIFIK ke kasusnya (bocoran soal = rahasia jabatan)!"
      },
      {
        id: "int",
        q: "Seorang pegawai di loket perizinan menerima uang terima kasih dari pemohon setelah dokumen selesai tanpa memintanya terlebih dahulu. Rekannya membela dengan alasan, 'jumlahnya kecil dan hampir semua petugas loket dulu juga menerima hal serupa tanpa masalah'. Kelima pernyataan berikut benar. Tanggapan yang paling tepat atas pembelaan rekan tersebut adalah...",
        o: [
          "Penerimaan gratifikasi yang berhubungan dengan jabatan wajib dilaporkan kepada KPK paling lambat 30 hari kerja sejak diterima.",
          "Pengurus layanan publik berhak menerima gaji dan tunjangan kinerja yang bersumber dari anggaran negara sesuai ketentuan resmi.",
          "Warga yang merasa puas atas pelayanan instansi dapat menyampaikan apresiasi melalui survei kepuasan masyarakat resmi.",
          "Kebiasaan keliru yang dilakukan banyak orang tetap merupakan pelanggaran dan tidak menjadi pembenaran.",
          "Inspektorat daerah berwenang melakukan pembinaan serta pemeriksaan berkala terhadap kepatuhan etika pelayanan publik."
        ],
        a: 3,
        e: "Kunci D. Cek inti dalih rekannya: 'jumlahnya kecil dan hampir semua petugas dulu juga menerima' (sesat pikir normalisasi/bandwagon). Opsi D mematahkan langsung dalih tersebut: perbuatan salah tidak berubah menjadi benar hanya karena sering dilakukan banyak orang. Opsi A, B, C, dan E benar secara aturan, tetapi tidak langsung membantah logika pembenaran 'semua orang juga melakukan'. Trik Cepat: Dalih 'semua orang melakukannya' -> patahkan dengan prinsip konsistensi moral!"
      },
      {
        id: "int",
        q: "Panitia pengadaan di sebuah dinas membeli perangkat komputer dengan harga sesuai pagu dan kuitansi yang sah secara administrasi, padahal spesifikasinya sengaja dipilih di bawah kebutuhan riil agar sisa selisih bisa dialihkan ke rapat seremonial di hotel. Panitia berdalih, 'yang penting tidak melebihi pagu dan kuitansinya resmi'. Kelima pernyataan berikut benar. Tanggapan yang paling tepat atas dalih panitia tersebut adalah...",
        o: [
          "Kepatuhan administrasi di atas kertas tidak membenarkan pengadaan yang mengabaikan mutu dan manfaat publik.",
          "Setiap proses pengadaan barang dan jasa pemerintah wajib mengacu pada katalog elektronik dan ketentuan pagu anggaran yang disahkan.",
          "Badan Pemeriksa Keuangan berwenang memeriksa bukti pertanggungjawaban belanja instansi pada setiap akhir tahun anggaran.",
          "Rapat koordinasi di luar kantor diperbolehkan apabila telah direncanakan sejak awal dalam dokumen pelaksanaan anggaran.",
          "Pejabat pembuat komitmen bertanggung jawab menandatangani kontrak pengadaan sesuai jadwal yang tercantum dalam rencana kerja."
        ],
        a: 0,
        e: "Kunci A. Dalih panitia bertumpu pada kepatuhan formal semata ('sesuai pagu dan kuitansi resmi') sambil mengorbankan kualitas barang dan mengalihkan dana ke seremonial. Opsi A langsung mematahkan dalih itu: integritas pengadaan menuntut mutu dan manfaat nyata bagi layanan publik, bukan sekadar rapi di atas kertas. Opsi B, C, D, dan E benar secara prosedur namun tidak menjawab inti dalih panitia. Trik Cepat: Dalih 'yang penting sesuai pagu/kuitansi' -> jawab dengan integritas substansi & manfaat publik!"
      },
      {
        id: "int",
        q: "Menjelang libur panjang akhir pekan, seorang kepala subbagian meminta sopir dinas menyiapkan mobil operasional kantor untuk mengantar keluarganya berwisata ke luar kota dengan alasan bahan bakarnya ia tanggung sendiri. Kelima pernyataan berikut adalah kewajiban PNS yang benar. Kewajiban yang paling tepat diterapkan untuk menolak permintaan tersebut adalah...",
        o: [
          "Menyimpan rahasia jabatan sesuai ketentuan peraturan perundang-undangan yang berlaku di lingkungan instansi.",
          "Melaporkan harta kekayaan pribadi kepada pejabat berwenang secara berkala sesuai ketentuan peraturan perundang-undangan.",
          "Menggunakan dan memelihara barang milik negara dengan sebaik-baiknya untuk kepentingan dinas.",
          "Menaati seluruh ketentuan jam kerja dan daftar hadir elektronik di unit kerja tempatnya ditugaskan.",
          "Melaksanakan tugas kedinasan dengan pengabdian, kejujuran, kesadaran, serta rasa tanggung jawab tinggi."
        ],
        a: 2,
        e: "Kunci C. Mobil operasional kantor adalah Barang Milik Negara (BMN) yang peruntukannya khusus menunjang tugas kedinasan, bukan wisata keluarga meskipun BBM dibayar sendiri. Di antara 5 kewajiban PNS yang semuanya benar (PP 94/2021), opsi C adalah yang paling spesifik menyasar kasus penyalahgunaan aset dinas, mengalahkan opsi E yang terlalu umum. Trik Cepat: Pakai mobil/laptop dinas untuk kepentingan pribadi = kewajiban gunakan & pelihara BMN!"
      },
      {
        id: "int",
        q: "Menjelang pemilihan kepala daerah, seorang lurah berstatus PNS diminta oleh tim sukses salah satu pasangan calon untuk mengarahkan ketua RT agar mendukung kandidat petahana demi kelancaran proyek infrastruktur kelurahan. Kelima pernyataan berikut adalah kewajiban dan aturan ASN yang benar. Ketentuan yang paling tepat diterapkan pada permintaan tersebut adalah...",
        o: [
          "Memberikan pelayanan administrasi kependudukan kepada seluruh warga kelurahan secara cepat dan tanpa pungutan liar.",
          "Mengelola dan memelihara fasilitas kantor kelurahan serta arsip data warga dengan penuh kehati-hatian dan tertib.",
          "Menyampaikan laporan realisasi pembangunan infrastruktur kelurahan secara berkala kepada camat sesuai jadwal kerja.",
          "Menaati ketentuan pakaian dinas harian dan disiplin kehadiran apel pagi di lingkungan pemerintah daerah setempat.",
          "Menjaga netralitas pegawai ASN dari pengaruh seluruh golongan dan partai politik dalam setiap tahapan pemilu."
        ],
        a: 4,
        e: "Kunci E. Permintaan mengarahkan ketua RT untuk mendukung salah satu pasangan calon kepala daerah secara langsung bertentangan dengan asas netralitas ASN (UU No. 20 Tahun 2023 tentang ASN & PP 94/2021). Meskipun opsi A, B, C, dan D semuanya adalah aturan/kewajiban ASN yang benar, opsi E adalah aturan paling spesifik yang menjawab inti permintaan tim sukses tersebut. Trik Cepat: Diminta dukung paslon/arahkan warga saat pemilu/pilkada = kewajiban jaga netralitas ASN!"
      },
      {
        id: "int",
        q: "Seorang kepala dinas yang bertahun-tahun meraih penghargaan inovasi layanan publik terbukti memotong honor kegiatan stafnya untuk kas tidak resmi. Sebagian rekannya berpendapat bahwa pelanggaran itu sebaiknya dimaklumi karena jasa dan prestasinya bagi daerah jauh lebih besar. Kelima pernyataan berikut benar. Tanggapan yang paling tepat atas pendapat tersebut adalah...",
        o: [
          "Pegawai ASN yang menunjukkan prestasi kerja luar biasa berhak memperoleh tanda kehormatan serta penghargaan dari pemerintah.",
          "Prestasi dan jasa di masa lalu tidak menghapus pertanggungjawaban atas pelanggaran integritas yang dilakukan.",
          "Pemotongan hak keuangan pegawai di luar ketentuan resmi dapat dikategorikan sebagai bentuk penyalahgunaan wewenang jabatan.",
          "Penilaian kinerja pegawai instansi daerah dilakukan secara periodik oleh pejabat penilai berdasarkan capaian target tahunan.",
          "Penjatuhan hukuman disiplin berat bagi PNS ditetapkan setelah melalui pemeriksaan oleh tim pemeriksa yang dibentuk berwenang."
        ],
        a: 1,
        e: "Kunci B. Pendapat rekan kepala dinas mengandung sesat pikir bahwa 'prestasi besar boleh menukar/memaklumi pelanggaran integritas'. Opsi B mematahkan langsung argumen itu: integritas menuntut konsistensi aturan tanpa pengecualian sehingga jasa di masa lalu tidak menghapus pertanggungjawaban atas pelanggaran. Opsi A, C, D, dan E memang benar secara fakta/hukum, tetapi tidak langsung membantah argumen 'dimaklumi karena berjasa'. Trik Cepat: Dalih 'sudah banyak berjasa' -> patahkan bahwa prestasi tidak menghapus pelanggaran integritas!"
      },
      {
        id: "int",
        q: "Dalam proses evaluasi penawaran tender pengadaan alat laboratorium, seorang anggota kelompok kerja pemilihan baru mengetahui bahwa salah satu direktur perusahaan peserta adalah kakak kandungnya sendiri. Sikap paling berintegritas yang harus diambil pegawai tersebut adalah...",
        o: [
          "Tetap ikut menilai seluruh berkas penawaran peserta secara diam-diam sambil berjanji dalam hati akan bersikap objektif tanpa memihak",
          "Menggugurkan perusahaan kakaknya secara sepihak pada tahap awal tanpa alasan teknis agar dirinya tidak dicurigai rekan kerja lainnya",
          "Mengonsultasikan peluang menang perusahaan kakaknya secara informal kepada ketua panitia agar tidak menimbulkan sorotan publik kelak",
          "Mengungkapkan potensi konflik kepentingan secara tertulis sesuai prosedur dan mengajukan pengunduran diri dari tim penilai tender",
          "Menyerahkan penilaian berkas perusahaan kakaknya kepada rekan satu tim sambil tetap ikut menentukan pemenang pada rapat akhir tender"
        ],
        a: 3,
        e: "Kunci D. Standar integritas penanganan benturan kepentingan (conflict of interest) menuntut keterbukaan prosedural (disclosure) tertulis dan menarik diri dari proses pengambilan keputusan agar objektivitas tender terjaga mutlak. Opsi A dan E tetap membiarkan potensi konflik kepentingan, B melanggar prinsip keadilan objektif, dan C justru membuka ruang kolusi informal. Trik Cepat: Ada hubungan keluarga di tender/seleksi = lapor tertulis konflik kepentingan + mundur dari tim penilai!"
      }
    ];

    var TIU_ITEMS = [
      {
        id: "hitung",
        q: "Nilai dari (2027^2 - 2023^2) / (2027 + 2023) + 37,5% x 64 adalah...",
        o: ["24", "26", "28", "30", "32"],
        a: 2,
        e: "Langkah 1: Pakai selisih kuadrat (a^2 - b^2)/(a + b) = a - b = 2027 - 2023 = 4. Langkah 2: Ubah 37,5% = 3/8, maka (3/8) x 64 = 3 x 8 = 24. Langkah 3: Jumlahkan 4 + 24 = 28. Kunci C."
      },
      {
        id: "deret",
        q: "Tentukan dua angka berikutnya pada deret: 4, 7, 13, 22, 34, 49, ..., ...",
        o: ["65 dan 84", "67 dan 88", "66 dan 86", "68 dan 90", "64 dan 82"],
        a: 1,
        e: "Langkah 1: Cek selisih tingkat 1 -> +3, +6, +9, +12, +15 (kelipatan 3 naik konstan +3). Langkah 2: Selisih berikutnya +18 -> 49 + 18 = 67. Langkah 3: Selisih berikutnya +21 -> 67 + 21 = 88. Kunci B."
      },
      {
        id: "banding",
        q: "Diketahui 0 < x < 1. Manakah hubungan yang tepat antara P = x^2 dan Q = x^3?",
        o: [
          "P > Q",
          "P < Q",
          "P = Q",
          "P = 2Q",
          "Hubungan P dan Q tidak dapat ditentukan"
        ],
        a: 0,
        e: "Langkah 1: Uji angka di antara 0 dan 1, misal x = 1/2. Langkah 2: P = (1/2)^2 = 1/4 = 0,25 dan Q = (1/2)^3 = 1/8 = 0,125. Langkah 3: Karena untuk setiap 0 < x < 1 pangkat makin besar nilainya makin kecil, maka P > Q pasti benar. Kunci A."
      },
      {
        id: "analitis",
        q: "Lima loket layanan (1 sampai 5 dari kiri ke kanan) melayani jenis berkas berbeda: KTP, KK, Akta, Paspor, dan NPWP. Loket Paspor berada tepat di tengah. Loket KTP berada di sebelah kiri KK, tetapi bukan di loket 1. Loket Akta berada di paling kanan. Di nomor berapakah loket NPWP?",
        o: ["Loket 1", "Loket 2", "Loket 3", "Loket 4", "Loket 5"],
        a: 0,
        e: "Langkah 1: Masukkan yang pasti -> Paspor = 3, Akta = 5. Sisa slot: 1, 2, 4. Langkah 2: KTP di kiri KK dan KTP bukan di 1 -> KTP wajib di 2 dan KK di 4 (karena 3 sudah Paspor). Langkah 3: Satu-satunya slot tersisa untuk NPWP adalah Loket 1. Kunci A."
      },
      {
        id: "cerita",
        q: "Sebuah tim berisi 8 analis mampu merampungkan audit berkas dalam 15 hari. Setelah bekerja selama 5 hari, audit terpaksa berhenti selama 2 hari karena pemeliharaan server. Berapa tambahan analis yang dibutuhkan agar audit selesai tepat waktu?",
        o: ["2 orang", "3 orang", "4 orang", "5 orang", "6 orang"],
        a: 0,
        e: "Langkah 1: Sisa beban normal setelah 5 hari = 8 orang x (15 - 5) hari = 80 orang-hari. Langkah 2: Sisa waktu nyata = 10 - 2 = 8 hari. Langkah 3: Total orang dibutuhkan = 80 / 8 = 10 orang. Tambahan analis = 10 - 8 = 2 orang. Kunci A."
      },
      {
        id: "silo",
        q: "Premis 1: Jika berkas pelamar lengkap, maka pelamar lolos verifikasi administrasi. Premis 2: Raka tidak lolos verifikasi administrasi, atau ia mendapat jadwal ujian susulan. Diketahui Raka tidak mendapat jadwal ujian susulan. Kesimpulan yang PASTI benar adalah...",
        o: [
          "Berkas pelamar milik Raka sudah lengkap sejak awal pendaftaran",
          "Berkas pelamar milik Raka tidak lengkap saat verifikasi",
          "Raka lolos verifikasi administrasi namun terlambat mendaftar",
          "Semua pelamar yang berkasnya lengkap mendapat ujian susulan",
          "Tidak dapat ditarik kesimpulan karena premis tidak saling terkait"
        ],
        a: 1,
        e: "Langkah 1: Dari Premis 2 (~L v S) dan fakta ~S, dengan silogisme disjungtif diperoleh ~L (Raka tidak lolos verifikasi). Langkah 2: Gabungkan dengan Premis 1 (B -> L) dan ~L memakai Modus Tollens -> diperoleh ~B (berkas Raka tidak lengkap). Kunci B."
      },
      {
        id: "induktif",
        q: "Sebuah kota memasang kamera tilang elektronik di 15 persimpangan utama. Enam bulan kemudian, angka pelanggaran lampu merah di kota itu turun 35%. Kepala dinas menyimpulkan bahwa kamera tilang adalah penyebab utama penurunan tersebut. Pernyataan mana yang PALING MEMPERLEMAH kesimpulan itu?",
        o: [
          "Warga kota mengaku lebih tenang saat melintasi persimpangan utama",
          "Pada periode yang sama, polisi menggandakan petugas jaga di 15 persimpangan itu",
          "Kota tetangga yang juga memasang kamera mencatat penurunan 30%",
          "Sebagian besar pelanggaran sebelum program terjadi pada jam berangkat kerja",
          "Biaya perawatan kamera tilang elektronik dinilai cukup terjangkau APBD"
        ],
        a: 1,
        e: "Langkah 1: Kesimpulan menyebut 'kamera tilang -> pelanggaran turun'. Langkah 2: Untuk memperlemah, cari penyebab alternatif yang terjadi pada waktu dan tempat yang sama. Langkah 3: Penggandaan petugas jaga di 15 persimpangan yang sama pada periode yang sama memberi penyebab lain atas turunnya pelanggaran. Kunci B."
      },
      {
        id: "ctabel",
        q: "Jumlah pemohon layanan online di Dinas A meningkat dari 240 orang pada bulan Januari menjadi 300 orang pada bulan Februari. Sementara di Dinas B meningkat dari 400 orang menjadi 480 orang. Persentase kenaikan pemohon yang lebih tinggi terjadi di...",
        o: [
          "Dinas A sebesar 25%, lebih tinggi dibanding Dinas B sebesar 20%",
          "Dinas B sebesar 25%, lebih tinggi dibanding Dinas A sebesar 20%",
          "Dinas B sebesar 80 orang, sehingga persentasenya pasti lebih besar",
          "Keduanya sama persis karena sama-sama mengalami peningkatan tinggi",
          "Dinas A sebesar 20%, sedangkan Dinas B sebesar 25%"
        ],
        a: 0,
        e: "Langkah 1: Cek Dinas A = (300 - 240) / 240 x 100% = 60 / 240 = 1/4 = 25%. Langkah 2: Cek Dinas B = (480 - 400) / 400 x 100% = 80 / 400 = 1/5 = 20%. Langkah 3: Meski selisih orang Dinas B lebih besar (80 vs 60), persentase kenaikan Dinas A (25%) lebih tinggi dari Dinas B (20%). Kunci A."
      },
      {
        id: "hitung",
        q: "Hasil dari 62,5% x 160 - 1/6 x 72 + 12,5% x 80 adalah...",
        o: ["96", "98", "100", "102", "104"],
        a: 1,
        e: "Langkah 1: Ubah ke pecahan istimewa -> 62,5% = 5/8, 12,5% = 1/8. Langkah 2: Hitung masing-masing -> (5/8)x160 = 100; (1/6)x72 = 12; (1/8)x80 = 10. Langkah 3: Gabungkan -> 100 - 12 + 10 = 98. Kunci B."
      },
      {
        id: "deret",
        q: "Tentukan dua angka berikutnya pada deret: 2, 18, 6, 15, 18, 12, ..., ...",
        o: ["54 dan 9", "36 dan 9", "54 dan 6", "30 dan 9", "48 dan 8"],
        a: 0,
        e: "Langkah 1: Angka naik-turun, berarti deret lompat 2 jalur. Langkah 2: Jalur ganjil (suku 1, 3, 5): 2 -> 6 -> 18 (dikali 3) -> berikutnya 18 x 3 = 54. Langkah 3: Jalur genap (suku 2, 4, 6): 18 -> 15 -> 12 (dikurang 3) -> berikutnya 12 - 3 = 9. Kunci A."
      },
      {
        id: "banding",
        q: "Diketahui x adalah bilangan bulat dengan -3 < x < 3. Bandingkan P = x^2 dan Q = 2x.",
        o: [
          "P > Q",
          "P < Q",
          "P = Q",
          "P = Q + 1",
          "Hubungan P dan Q tidak dapat ditentukan"
        ],
        a: 4,
        e: "Langkah 1: Uji x = -1 -> P = (-1)^2 = 1, Q = 2(-1) = -2 (di sini P > Q). Langkah 2: Uji x = 1 -> P = 1^2 = 1, Q = 2(1) = 2 (di sini P < Q). Langkah 3: Karena hasil berubah tergantung nilai x, hubungan P dan Q tidak dapat ditentukan. Kunci E."
      },
      {
        id: "analitis",
        q: "Enam peserta (A, B, C, D, E, F) duduk melingkar menghadap pusat meja. A duduk tepat di seberang D. B duduk tepat di sebelah kanan A. E duduk di antara D dan C, dan C tepat di sebelah kiri A. Siapakah yang duduk tepat di sebelah kanan D?",
        o: ["F", "B", "C", "E", "A"],
        a: 0,
        e: "Langkah 1: Kunci A di jam 12 -> D di jam 6 (seberang A). Langkah 2: Menghadap pusat meja, kanan A = jam 10 (B), kiri A = jam 2 (C). Langkah 3: E di antara D (jam 6) dan C (jam 2) -> E di jam 4. Sisa kursi jam 8 = F. Menghadap pusat meja dari jam 6 (D), kanan D adalah jam 8 yaitu F. Kunci A."
      },
      {
        id: "cerita",
        q: "Sebuah toko menaikkan harga barang sebesar 20%, kemudian pada akhir pekan memberikan diskon 20% dari harga baru tersebut. Dibandingkan harga mula-mula, harga akhir barang menjadi...",
        o: [
          "Turun 4% dari harga mula-mula",
          "Sama persis dengan harga mula-mula",
          "Naik 4% dari harga mula-mula",
          "Turun 2% dari harga mula-mula",
          "Turun 10% dari harga mula-mula"
        ],
        a: 0,
        e: "Langkah 1: Misalkan harga awal = 100. Langkah 2: Naik 20% -> 120. Diskon 20% dari 120 = 24 -> harga akhir = 120 - 24 = 96. Langkah 3: Dari 100 menjadi 96 berarti turun 4% (rumus cepat: naik x% lalu turun x% selalu turun (x^2/100)% = 400/100 = 4%). Kunci A."
      },
      {
        id: "hitung",
        q: "Nilai dari 33,33% x 240 + 16,67% x 180 - 25% x 120 adalah...",
        o: ["70", "75", "80", "85", "90"],
        a: 2,
        e: "Langkah 1: Ubah ke pecahan istimewa -> 33,33% = 1/3, 16,67% = 1/6, 25% = 1/4. Langkah 2: Hitung -> (1/3)x240 = 80; (1/6)x180 = 30; (1/4)x120 = 30. Langkah 3: 80 + 30 - 30 = 80. Kunci C."
      },
      {
        id: "deret",
        q: "Tentukan angka berikutnya pada deret: 3, 5, 9, 17, 33, 65, ...",
        o: ["97", "113", "129", "131", "135"],
        a: 2,
        e: "Langkah 1: Cek selisih antar suku -> +2, +4, +8, +16, +32 (selalu dikali 2). Langkah 2: Selisih berikutnya adalah 32 x 2 = +64. Langkah 3: 65 + 64 = 129 (atau pola 2n - 1 -> 2(65) - 1 = 129). Kunci C."
      },
      {
        id: "silo",
        q: "Semua peserta yang lulus SKD wajib mengikuti tes SKB. Sebagian peserta yang hadir di aula hari ini tidak wajib mengikuti tes SKB. Kesimpulan yang PASTI benar adalah...",
        o: [
          "Sebagian peserta yang hadir di aula hari ini tidak lulus SKD",
          "Semua peserta yang hadir di aula hari ini tidak lulus SKD",
          "Sebagian peserta yang lulus SKD tidak hadir di aula hari ini",
          "Tidak ada peserta di aula hari ini yang lulus SKD",
          "Semua peserta yang tidak lulus SKD hadir di aula hari ini"
        ],
        a: 0,
        e: "Langkah 1: Premis 1: Lulus SKD -> Wajib SKB. Kontraposisinya: Tidak Wajib SKB -> Tidak Lulus SKD. Langkah 2: Premis 2: Sebagian peserta di aula adalah Tidak Wajib SKB. Langkah 3: Gabungkan -> Sebagian peserta yang hadir di aula hari ini tidak lulus SKD. Kunci A."
      },
      {
        id: "banding",
        q: "Sebuah mobil melaju dari kota A ke kota B sejauh 180 km dalam 3 jam. Jika P adalah kecepatan mobil dalam km/jam dan Q adalah jarak yang ditempuh motor berkecepatan 45 km/jam selama 1 jam 20 menit (dalam km), maka hubungan P dan Q adalah...",
        o: [
          "P = Q",
          "P > Q",
          "P < Q",
          "P = 2Q",
          "Hubungan P dan Q tidak dapat ditentukan"
        ],
        a: 0,
        e: "Langkah 1: Hitung P = 180 / 3 = 60 km/jam. Langkah 2: Ubah 1 jam 20 menit = 1 + 1/3 = 4/3 jam, maka Q = 45 x (4/3) = 60 km. Langkah 3: Nilai P = 60 dan Q = 60, sehingga P = Q. Kunci A."
      },
      {
        id: "cerita",
        q: "Rata-rata nilai 4 peserta tryout adalah 380. Setelah nilai peserta ke-5 digabungkan, rata-ratanya naik menjadi 392. Berapakah nilai peserta ke-5 tersebut?",
        o: ["420", "430", "440", "448", "452"],
        a: 2,
        e: "Langkah 1: Jumlah nilai 4 orang = 4 x 380 = 1.520. Langkah 2: Jumlah nilai 5 orang = 5 x 392 = 1.960. Langkah 3: Nilai peserta ke-5 = 1.960 - 1.520 = 440 (cara cepat: 392 + 4 x 12 = 440). Kunci C."
      },
      {
        id: "hitung",
        q: "Nilai dari (87,5% x 72) + (1/9 x 81) - (14,29% x 49) adalah...",
        o: ["63", "65", "67", "69", "71"],
        a: 1,
        e: "Langkah 1: Ubah ke pecahan istimewa -> 87,5% = 7/8, 14,29% = 1/7. Langkah 2: Hitung -> (7/8)x72 = 63; (1/9)x81 = 9; (1/7)x49 = 7. Langkah 3: 63 + 9 - 7 = 65. Kunci B."
      },
      {
        id: "deret",
        q: "Tentukan angka berikutnya pada deret: 1, 2, 6, 24, 120, ...",
        o: ["360", "480", "600", "720", "840"],
        a: 3,
        e: "Langkah 1: Angka melonjak sangat cepat -> curigai pola perkalian/faktorial. Langkah 2: Cek rasio berurutan: x2, x3, x4, x5. Langkah 3: Berikutnya x6 -> 120 x 6 = 720 (6!). Kunci D."
      },
      {
        id: "induktif",
        q: "Hasil survei terhadap 400 pengguna transportasi umum di Kota X menunjukkan 78% responden merasa waktu tunggu bus lebih singkat setelah jalur khusus dibuka. Kesimpulan yang PALING BERPELUANG BENAR adalah...",
        o: [
          "Mayoritas pengguna transportasi umum yang disurvei di Kota X merasakan waktu tunggu lebih singkat",
          "Seluruh warga Kota X kini pasti beralih menggunakan transportasi umum setiap hari",
          "Jalur khusus adalah satu-satunya penyebab kelancaran lalu lintas di seluruh Indonesia",
          "Sebanyak 22% responden menolak keras keberadaan jalur khusus bus di Kota X",
          "Pemerintah pusat wajib menerapkan sistem jalur khusus yang sama di semua kabupaten"
        ],
        a: 0,
        e: "Langkah 1: Coret opsi mutlak ('seluruh', 'pasti', 'satu-satunya') dan saran ('wajib'). Langkah 2: 78% melaporkan lebih singkat tidak otomatis berarti 22% menolak (bisa saja biasa saja/netral). Langkah 3: Opsi A tepat karena terbatas pada sampel responden Kota X. Kunci A."
      },
      {
        id: "analitis",
        q: "Empat berkas (P, Q, R, S) harus diverifikasi berurutan dari urutan 1 sampai 4. Berkas Q harus diverifikasi tepat setelah P. Berkas S tidak boleh di urutan terakhir. Jika R berada di urutan 4, berkas manakah yang berada di urutan 1?",
        o: ["Berkas S", "Berkas P", "Berkas Q", "Berkas R", "Berkas P atau S sama-sama mungkin"],
        a: 4,
        e: "Langkah 1: Masukkan yang pasti -> R = 4. Sisa slot: 1, 2, 3. Langkah 2: Blok [PQ] harus berdampingan (bisa di 1-2 atau 2-3). Jika [PQ] di 1-2 maka S di 3; jika [PQ] di 2-3 maka S di 1. Kedua susunan memenuhi semua syarat (S tidak di 4). Jadi Berkas P atau S sama-sama mungkin di urutan 1. Kunci E."
      },
      {
        id: "ctabel",
        q: "Dalam sebuah instansi, jumlah arsip yang didigitalisasi pada Triwulan I adalah 1.200 dokumen, Triwulan II sebanyak 1.500 dokumen, dan Triwulan III sebanyak 1.800 dokumen. Jika target tahunan adalah 6.000 dokumen, persentase dokumen yang MASIH HARUS diselesaikan pada Triwulan IV dari total target tahunan adalah...",
        o: ["20%", "25%", "30%", "35%", "40%"],
        a: 1,
        e: "Langkah 1: Jumlah Triwulan I-III = 1.200 + 1.500 + 1.800 = 4.500 dokumen. Langkah 2: Sisa target Triwulan IV = 6.000 - 4.500 = 1.500 dokumen. Langkah 3: Persentase terhadap total target = (1.500 / 6.000) x 100% = 1/4 = 25%. Kunci B."
      },
      {
        id: "hitung",
        q: "Nilai dari (2026^2 - 2025^2) - (2024^2 - 2023^2) adalah...",
        o: ["2", "4", "6", "8", "10"],
        a: 1,
        e: "Langkah 1: Pakai selisih kuadrat a^2 - b^2 = (a - b)(a + b). Langkah 2: 2026^2 - 2025^2 = 1 x 4.051 = 4.051; dan 2024^2 - 2023^2 = 1 x 4.047 = 4.047. Langkah 3: 4.051 - 4.047 = 4. Kunci B."
      },
      {
        id: "silo",
        q: "Ingkaran (negasi) yang tepat dari pernyataan 'Jika semua berkas valid, maka peserta lulus administrasi' adalah...",
        o: [
          "Semua berkas valid dan peserta tidak lulus administrasi",
          "Jika tidak semua berkas valid, maka peserta tidak lulus administrasi",
          "Ada berkas tidak valid dan peserta tetap lulus administrasi",
          "Semua berkas tidak valid dan peserta tidak lulus administrasi",
          "Jika peserta tidak lulus administrasi, maka ada berkas tidak valid"
        ],
        a: 0,
        e: "Langkah 1: Ingat rumus negasi implikasi ~(P -> Q) = P dan ~Q. Langkah 2: P = 'Semua berkas valid', ~Q = 'peserta tidak lulus administrasi'. Langkah 3: Gabungkan menjadi 'Semua berkas valid dan peserta tidak lulus administrasi'. Kunci A."
      },
      {
        id: "cerita",
        q: "Sebuah mesin fotokopi A mencetak 300 lembar dalam 10 menit, sedangkan mesin B mencetak 300 lembar dalam 15 menit. Jika kedua mesin dijalankan bersama-sama, berapa menit waktu yang dibutuhkan untuk mencetak 300 lembar?",
        o: ["5 menit", "6 menit", "7 menit", "7,5 menit", "8 menit"],
        a: 1,
        e: "Langkah 1: Laju A = 30 lembar/menit, laju B = 20 lembar/menit. Langkah 2: Laju gabungan = 30 + 20 = 50 lembar/menit. Langkah 3: Waktu = 300 / 50 = 6 menit (atau rumus cepat (10 x 15)/(10 + 15) = 150/25 = 6 menit). Kunci B."
      },
      {
        id: "banding",
        q: "Suatu proyek renovasi gedung dijadwalkan selesai dalam 40 hari oleh 24 pekerja. Setelah bekerja selama 10 hari, proyek terpaksa dihentikan selama 6 hari karena hujan deras. Agar proyek selesai tepat waktu, berapa banyak TAMBAHAN pekerja yang diperlukan?",
        o: ["4 orang", "6 orang", "8 orang", "10 orang", "12 orang"],
        a: 1,
        e: "Kunci B. Sisa beban kerja = 24 x (40 - 10) = 720 orang-hari. Sisa hari = 40 - 10 - 6 = 24 hari. Pekerja dibutuhkan = 720 / 24 = 30 orang, sehingga tambahan = 30 - 24 = 6 orang. Trik Cepat: Tambahan pekerja = (Pekerja awal x Hari berhenti) / Sisa hari = (24 x 6) / 24 = 6 orang."
      },
      {
        id: "banding",
        q: "Sebanyak 8 staf administrasi dapat memverifikasi 240 berkas dalam waktu 6 hari. Jika tersedia 12 staf dengan kecepatan kerja sama dan harus memverifikasi 540 berkas, berapa hari waktu yang dibutuhkan?",
        o: ["6 hari", "8 hari", "9 hari", "10 hari", "12 hari"],
        a: 2,
        e: "Kunci C. Laju 1 staf = 240 / (8 x 6) = 5 berkas/hari. Maka 12 staf memverifikasi 12 x 5 = 60 berkas/hari. Waktu untuk 540 berkas = 540 / 60 = 9 hari. Trik Cepat: Gunakan rumus perbandingan campuran H2 = H1 x (Berkas2/Berkas1) x (Staf1/Staf2) = 6 x (540/240) x (8/12) = 9 hari."
      },
      {
        id: "banding",
        q: "Persediaan logistik di sebuah posko cukup untuk 60 pengungsi selama 15 hari. Setelah 3 hari berjalan, datang 20 pengungsi baru. Berapa hari lagi sisa persediaan logistik tersebut akan habis?",
        o: ["8 hari", "9 hari", "10 hari", "11 hari", "12 hari"],
        a: 1,
        e: "Kunci B. Setelah 3 hari, sisa logistik cukup untuk 60 orang selama 15 - 3 = 12 hari (total 60 x 12 = 720 porsi-hari). Kini ada 60 + 20 = 80 orang, sehingga logistik habis dalam 720 / 80 = 9 hari. Trik Cepat: Langsung kalikan (Orang awal x Sisa hari) lalu bagi Total orang baru: (60 x 12) / 80 = 9 hari."
      },
      {
        id: "banding",
        q: "Perbandingan anggaran bidang A dan B adalah 3 : 4, sedangkan perbandingan anggaran bidang B dan C adalah 6 : 5. Jika selisih anggaran bidang A dan C sebesar Rp12 juta, berapakah total anggaran ketiga bidang tersebut?",
        o: ["Rp310 juta", "Rp348 juta", "Rp360 juta", "Rp372 juta", "Rp384 juta"],
        a: 3,
        e: "Kunci D. Samakan rasio B (KPK 4 dan 6 = 12): A : B = 9 : 12 dan B : C = 12 : 10, jadi A : B : C = 9 : 12 : 10. Selisih C - A = 1 bagian = Rp12 juta. Total = (9 + 12 + 10) x 12 = 31 x 12 = Rp372 juta. Trik Cepat: Samakan variabel penghubung (B) dulu pakai KPK, lalu hitung (Total rasio / Selisih rasio) x Nilai selisih."
      },
      {
        id: "banding",
        q: "Mesin cetak P, Q, dan R masing-masing dapat menyelesaikan 1 paket modul dalam 12 jam, 15 jam, dan 20 jam jika bekerja sendiri. Ketiganya dinyalakan bersama selama 3 jam, lalu mesin P dan Q dimatikan. Berapa jam lagi mesin R menyelesaikan sisa pekerjaan tersebut?",
        o: ["6 jam", "7 jam", "8 jam", "9 jam", "10 jam"],
        a: 2,
        e: "Kunci C. Misalkan total beban kerja = KPK(12, 15, 20) = 60 unit. Laju P = 5, Q = 4, R = 3 unit/jam (gabungan = 12 unit/jam). Dalam 3 jam selesai 3 x 12 = 36 unit, sisa 24 unit. Waktu R = 24 / 3 = 8 jam. Trik Cepat: Hindari pecahan; ubah pekerjaan jadi angka KPK(12,15,20)=60 unit supaya hitungannya bulat dan super cepat!"
      },
      {
        id: "banding",
        q: "[Kecukupan Data] Apakah bilangan bulat x lebih besar dari 5? Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut. (1) x^2 > 25   (2) x > 0",
        o: [
          "Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup",
          "Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup",
          "DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU pernyataan SAJA tidak cukup",
          "Pernyataan (1) SAJA cukup atau pernyataan (2) SAJA cukup",
          "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab"
        ],
        a: 2,
        e: "Kunci C. Dari (1) saja, x bisa -6 (tidak > 5) atau 6 (> 5), belum pasti. Dari (2) saja, x bisa 1 atau 10, belum pasti. Jika (1) dan (2) digabung, x positif dan x^2 > 25, maka PASTI x > 5. Trik Cepat: Di soal kuadrat x^2 > a^2, selalu cek bilangan negatif sebagai jebakan!"
      },
      {
        id: "banding",
        q: "[Kecukupan Data] Berapakah nilai rata-rata gabungan 30 peserta kelas A dan 20 peserta kelas B? Putuskan kecukupan pernyataan berikut: (1) Rata-rata kelas A adalah 410 dan kelas B adalah 435. (2) Jumlah total nilai seluruh 50 peserta kedua kelas adalah 21.000.",
        o: [
          "Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup",
          "Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup",
          "DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU pernyataan SAJA tidak cukup",
          "Pernyataan (1) SAJA cukup atau pernyataan (2) SAJA cukup",
          "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab"
        ],
        a: 3,
        e: "Kunci D. Dari (1) saja, rata-rata gabungan = (30x410 + 20x435)/50 = 420 (CUKUP). Dari (2) saja, rata-rata gabungan = 21.000 / 50 = 420 (CUKUP). Karena masing-masing cukup sendiri, jawabannya D. Trik Cepat: Di Kecukupan Data, tidak wajib menghitung hasil akhir sampai tuntas, cukup pastikan datanya bisa menghasilkan 1 angka pasti."
      },
      {
        id: "banding",
        q: "[Kecukupan Data] Berapakah luas ruang ujian berbentuk persegi panjang? Putuskan kecukupan pernyataan berikut: (1) Keliling ruang ujian tersebut 44 meter. (2) Selisih panjang dan lebar ruang ujian tersebut 4 meter.",
        o: [
          "Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup",
          "Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup",
          "DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU pernyataan SAJA tidak cukup",
          "Pernyataan (1) SAJA cukup atau pernyataan (2) SAJA cukup",
          "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab"
        ],
        a: 2,
        e: "Kunci C. (1) saja memberi p + l = 22 (masih banyak kemungkinan). (2) saja memberi p - l = 4 (masih banyak kemungkinan). Digabung: p + l = 22 dan p - l = 4 menghasilkan p = 13 m dan l = 9 m, luas = 117 m^2 (CUKUP). Trik Cepat: Untuk mencari 2 variabel (p dan l), butuh minimal 2 persamaan linear yang berbeda."
      },
      {
        id: "banding",
        q: "[Kecukupan Data] Berapakah harga 1 buku modul SKD? Putuskan kecukupan pernyataan berikut: (1) Harga 2 buku modul dan 4 pulpen adalah Rp100.000. (2) Harga 1 buku modul dan 2 pulpen adalah Rp50.000.",
        o: [
          "Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup",
          "Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup",
          "DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU pernyataan SAJA tidak cukup",
          "Pernyataan (1) SAJA cukup atau pernyataan (2) SAJA cukup",
          "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab"
        ],
        a: 4,
        e: "Kunci E. Persamaan (1) adalah 2b + 4p = 100.000; jika dibagi 2 hasilnya b + 2p = 50.000, yang persis sama dengan persamaan (2)! Karena kedua persamaan identik, nilai b tidak bisa ditentukan. Trik Cepat: Selalu cek apakah persamaan (1) hanya kelipatan dari (2); jika ya, pasti E (tidak cukup)!"
      },
      {
        id: "banding",
        q: "[Kecukupan Data] Berapakah usia Raka saat ini? Putuskan kecukupan pernyataan berikut: (1) Lima tahun lagi, usia Raka sama dengan dua kali usianya 4 tahun yang lalu. (2) Usia Raka saat ini 3 tahun lebih muda daripada kakaknya.",
        o: [
          "Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup",
          "Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup",
          "DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU pernyataan SAJA tidak cukup",
          "Pernyataan (1) SAJA cukup atau pernyataan (2) SAJA cukup",
          "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab"
        ],
        a: 0,
        e: "Kunci A. Dari (1) saja: R + 5 = 2(R - 4) -> R + 5 = 2R - 8 -> R = 13 tahun (CUKUP). Dari (2) saja, usia kakak tidak diketahui sehingga tidak cukup. Trik Cepat: Jika satu pernyataan cuma memuat 1 variabel (R saja) dalam persamaan linear, langsung pasti cukup!"
      },
      {
        id: "cerita",
        q: "Sebuah laptop pengadaan kantor berharga Rp10.000.000 mendapat diskon toko 20%, lalu diskon tambahan 10% dari harga setelah diskon pertama. Setelah itu dikenakan PPN 10% dari harga akhir setelah diskon. Berapakah total yang harus dibayar?",
        o: ["Rp7.700.000", "Rp7.800.000", "Rp7.920.000", "Rp8.000.000", "Rp8.100.000"],
        a: 2,
        e: "Kunci C. Diskon 20% -> Rp8.000.000. Diskon lagi 10% -> Rp8.000.000 x 0,9 = Rp7.200.000. Ditambah PPN 10% -> Rp7.200.000 x 1,1 = Rp7.920.000. Trik Cepat: Jangan jumlahkan persen secara langsung; kalikan faktornya beruntun: 10 juta x 0,8 x 0,9 x 1,1 = Rp7.920.000."
      },
      {
        id: "cerita",
        q: "Rata-rata nilai tryout SKD kelompok putra adalah 390 dan kelompok putri adalah 420. Jika rata-rata gabungan seluruh 45 peserta adalah 402, berapakah banyak peserta putri?",
        o: ["15 orang", "18 orang", "20 orang", "24 orang", "27 orang"],
        a: 1,
        e: "Kunci B. Selisih rata-rata putra ke gabungan = 402 - 390 = 12; selisih putri ke gabungan = 420 - 402 = 18. Perbandingan jumlahnya dibalik: Putra : Putri = 18 : 12 = 3 : 2. Banyak putri = (2 / 5) x 45 = 18 orang. Trik Cepat: Pakai aturan jungkat-jungkit (selisih dibalik): rasio jumlah = selisih lawan = 18 : 12 = 3 : 2."
      },
      {
        id: "cerita",
        q: "Mobil A berangkat dari kantor pukul 07.00 WIB dengan kecepatan 60 km/jam. Pukul 07.40 WIB, mobil B menyusul melalui rute yang sama dengan kecepatan 80 km/jam. Pada pukul berapakah mobil B tepat menyusul mobil A?",
        o: ["09.00 WIB", "09.20 WIB", "09.40 WIB", "10.00 WIB", "10.20 WIB"],
        a: 2,
        e: "Kunci C. Selisih waktu berangkat = 40 menit = 2/3 jam. Jarak yang sudah ditempuh A = 60 x 2/3 = 40 km. Waktu menyusul = Jarak selisih / Selisih kecepatan = 40 / (80 - 60) = 2 jam setelah B berangkat, yaitu pukul 07.40 + 2 jam = 09.40 WIB. Trik Cepat: t susul = (V1 x selisih waktu) / (V2 - V1), lalu tambahkan ke jam berangkat yang KEDUA."
      },
      {
        id: "cerita",
        q: "Tim audit A memeriksa berkas setiap 6 hari sekali, tim B setiap 8 hari sekali, dan tim C setiap 12 hari sekali. Jika ketiganya melakukan pemeriksaan bersama pada hari Selasa, pada hari apakah mereka akan memeriksa bersama lagi berikutnya?",
        o: ["Kamis", "Jumat", "Sabtu", "Minggu", "Senin"],
        a: 1,
        e: "Kunci B. KPK(6, 8, 12) = 24 hari. Karena 1 minggu = 7 hari, hitung sisa bagi 24 : 7 = 3 sisa 3. Hitung 3 hari setelah Selasa: Rabu (1), Kamis (2), Jumat (3). Trik Cepat: Cari KPK -> bagi 7 -> ambil sisanya saja, lalu majukan dari hari awal!"
      },
      {
        id: "silo",
        q: "Premis 1: Jika anggaran disetujui, maka seluruh gedung direnovasi. Premis 2: Jika seluruh gedung direnovasi, maka jadwal proyek dipercepat. Premis 3: Jadwal proyek tidak dipercepat. Kesimpulan yang PASTI BENAR adalah...",
        o: [
          "Anggaran disetujui tetapi sebagian gedung tidak direnovasi",
          "Anggaran tidak disetujui",
          "Sebagian gedung tetap direnovasi sesuai rencana awal",
          "Anggaran disetujui namun jadwal proyek ditunda",
          "Tidak dapat ditarik kesimpulan yang pasti"
        ],
        a: 1,
        e: "Kunci B. Gunakan modus tollens berantai: dari Premis 1 (A -> B) dan Premis 2 (B -> C), kita dapat rantai A -> C (Jika anggaran disetujui, jadwal dipercepat). Karena Premis 3 menyatakan ~C (jadwal tidak dipercepat), maka PASTI ~A (Anggaran tidak disetujui). Trik Cepat: Panah berantai A -> B -> C; kalau ujung belakang ingkar (~C), ujung depan pasti ingkar (~A)!"
      },
      {
        id: "analitis",
        q: "Lima peserta (P, Q, R, S, T) memperoleh skor tryout berbeda. Skor P lebih tinggi daripada Q tetapi lebih rendah daripada R. Skor T lebih tinggi daripada S tetapi lebih rendah daripada Q. Peserta yang berada di peringkat ke-2 dan ke-4 dari yang tertinggi adalah...",
        o: ["R dan Q", "P dan T", "Q dan S", "P dan Q", "R dan T"],
        a: 1,
        e: "Kunci B. Susun dari kalimat pertama: R > P > Q. Susun dari kalimat kedua: Q > T > S. Gabungkan keduanya lewat penghubung Q menjadi urutan lengkap: (1) R > (2) P > (3) Q > (4) T > (5) S. Jadi peringkat ke-2 adalah P dan ke-4 adalah T. Trik Cepat: Langsung tulis tanda '>' di kertas coretan dan sambungkan lewat huruf yang kembar (Q)."
      },
      {
        id: "deret",
        q: "Tentukan dua bilangan berikutnya dari deret: 4, 100, 9, 90, 16, 80, 25, 70, ..., ...",
        o: ["32 dan 60", "36 dan 60", "36 dan 65", "34 dan 60", "49 dan 60"],
        a: 1,
        e: "Kunci B. Ini deret 2-larik (lompat 1 angka). Larik ganjil adalah bilangan kuadrat berurutan: 2^2=4, 3^2=9, 4^2=16, 5^2=25 -> berikutnya 6^2 = 36. Larik genap turun tetap -10: 100, 90, 80, 70 -> berikutnya 60. Trik Cepat: Kalau angka naik-turun drastis (kecil-besar-kecil-besar), langsung curigai deret lompat 1 (2 larik)!"
      },
      {
        id: "hitung",
        q: "Diketahui dua bilangan real a dan b memenuhi a + b = 12 dan a x b = 35. Berapakah nilai dari a^2 + b^2?",
        o: ["64", "70", "74", "84", "109"],
        a: 2,
        e: "Kunci C. Pakai identitas kuadrat: (a + b)^2 = a^2 + 2ab + b^2. Pindahkan 2ab ke kiri sehingga a^2 + b^2 = (a + b)^2 - 2ab. Masukkan angkanya: 12^2 - 2(35) = 144 - 70 = 74. Trik Cepat: Hafalkan rumus sakti a^2 + b^2 = (a + b)^2 - 2ab, tidak perlu repot cari nilai a dan b satu per satu!"
      },
      {
        id: "cerita",
        q: "Sebuah instansi akan membentuk tim verifikasi beranggotakan 3 orang yang dipilih dari 5 pegawai laki-laki dan 3 pegawai perempuan. Banyaknya cara menyusun tim jika minimal harus terdapat 2 pegawai perempuan adalah...",
        o: ["12 cara", "15 cara", "16 cara", "18 cara", "24 cara"],
        a: 2,
        e: "Kunci C. Syarat minimal 2 perempuan dari 3 anggota berarti ada 2 kemungkinan: (1) 2 perempuan + 1 laki-laki = C(3,2) x C(5,1) = 3 x 5 = 15 cara; (2) 3 perempuan + 0 laki-laki = C(3,3) x C(5,0) = 1 x 1 = 1 cara. Total = 15 + 1 = 16 cara. Opsi B (15) jebakan lupa menghitung kasus 3 perempuan semua. Trik Cepat: Kata 'minimal 2 dari 3' = hitung kasus 'tepat 2' lalu tambah kasus 'tepat 3'."
      },
      {
        id: "cerita",
        q: "Rata-rata skor Tryout SKD dari 18 peserta kelas A adalah 410, sedangkan rata-rata skor dari 12 peserta kelas B adalah 435. Berapakah rata-rata skor gabungan seluruh peserta kedua kelas tersebut?",
        o: ["418", "420", "422,5", "425", "428"],
        a: 1,
        e: "Kunci B. Gunakan perbandingan jumlah peserta A : B = 18 : 12 = 3 : 2 (total 5 bagian). Selisih rata-rata = 435 - 410 = 25. Rata-rata gabungan = 410 + (2/5) x 25 = 410 + 10 = 420. Opsi C (422,5) jebakan merata-rata langsung tanpa bobot jumlah peserta. Trik Cepat: Sederhanakan jumlah peserta jadi rasio (3:2), lalu geser dari nilai kecil sebesar (porsi besar / total rasio) x selisih."
      },
      {
        id: "silo",
        q: "Jika seorang pelamar memenuhi nilai ambang batas TWK, TIU, dan TKP sekaligus, maka ia masuk daftar pemeringkatan SKB. Diketahui Raka tidak masuk daftar pemeringkatan SKB. Kesimpulan yang paling tepat adalah...",
        o: [
          "Raka tidak memenuhi nilai ambang batas TWK, TIU, dan TKP secara bersamaan",
          "Raka tidak memenuhi nilai ambang batas pada minimal salah satu subtes TWK, TIU, atau TKP",
          "Raka pasti gagal pada subtes TIU karena bobot soalnya paling sulit",
          "Raka memenuhi ambang batas TWK dan TIU tetapi pasti gagal pada subtes TKP",
          "Tidak dapat ditarik kesimpulan karena nilai masing-masing subtes Raka tidak diketahui"
        ],
        a: 1,
        e: "Kunci B. Misalkan P = (TWK dan TIU dan TKP lolos) dan Q = masuk pemeringkatan SKB. Premis: P -> Q dan ~Q. Dengan Modus Tollens didapat ~P. Menurut Hukum De Morgan, ingkaran dari (A dan B dan C) adalah (~A atau ~B atau ~C), artinya minimal salah satu subtes tidak memenuhi ambang batas. Opsi A salah karena tidak harus gagal di ketiganya sekaligus. Trik Cepat: Ingkaran syarat 'A dan B dan C' selalu berarti 'gagal di minimal satu di antaranya'."
      },
      {
        id: "analitis",
        q: "Enam agenda rapat (A, B, C, D, E, F) dijadwalkan dari Senin sampai Sabtu, masing-masing 1 agenda per hari. Agenda C tepat sehari setelah A. Agenda D dijadwalkan pada hari Kamis. Agenda B bukan di hari Senin atau Sabtu, dan harus sebelum D. Agenda E dilaksanakan setelah F. Jika agenda A jatuh pada hari Senin, maka agenda pada hari Jumat dan Sabtu berturut-turut adalah...",
        o: ["B dan E", "F dan E", "E dan F", "C dan E", "F dan B"],
        a: 1,
        e: "Kunci B. Isi slot Senin-Sabtu langkah demi langkah: Senin = A (diketahui); Selasa = C (tepat setelah A); Kamis = D (diketahui). Sisa slot sebelum D tinggal Rabu, maka Rabu = B (memenuhi syarat bukan Senin/Sabtu dan sebelum D). Sisa slot Jumat dan Sabtu untuk E dan F. Karena E setelah F, maka Jumat = F dan Sabtu = E. Trik Cepat: Kunci dulu hari pasti (Senin=A, Kamis=D), lalu ikat pasangan wajib (A-C) sebelum mengisi sisanya."
      },
      {
        id: "hitung",
        q: "Nilai dari (87,5% x 48) + (55^2 - 45^2) / 100 adalah...",
        o: ["48", "50", "52", "54", "56"],
        a: 2,
        e: "Kunci C. Langkah 1: Ingat pecahan istimewa 87,5% = 7/8, maka (7/8) x 48 = 7 x 6 = 42. Langkah 2: Pakai rumus selisih kuadrat a^2 - b^2 = (a + b)(a - b), jadi (55 + 45)(55 - 45) / 100 = (100 x 10) / 100 = 10. Langkah 3: Jumlahkan 42 + 10 = 52. Trik Cepat: Jangan pernah kuadratkan 55 dan 45 manual! Langsung ubah 87,5% = 7/8 dan pakai (a+b)(a-b)."
      },
      {
        id: "deret",
        q: "Tentukan bilangan berikutnya dari barisan: 3, 7, 14, 24, 37, ...",
        o: ["50", "51", "52", "53", "55"],
        a: 3,
        e: "Kunci D. Hitung selisih antar suku (tingkat 1): 7-3 = +4, 14-7 = +7, 24-14 = +10, 37-24 = +13. Terlihat selisihnya naik tetap +3 setiap langkah (tingkat 2). Maka selisih berikutnya adalah 13 + 3 = +16. Jadi angka berikutnya = 37 + 16 = 53. Trik Cepat: Begitu selisih pertama tidak sama (+4, +7, +10, +13), langsung cek selisih dari selisihnya (+3 tetap)!"
      },
      {
        id: "banding",
        q: "Suatu proyek renovasi direncanakan selesai dalam 20 hari oleh 18 pekerja. Setelah dikerjakan 8 hari, proyek terhenti selama 4 hari karena hujan lebat. Agar proyek selesai tepat waktu, banyak pekerja tambahan yang dibutuhkan adalah...",
        o: ["6 orang", "8 orang", "9 orang", "12 orang", "27 orang"],
        a: 2,
        e: "Kunci C. Langkah 1: Sisa hari rencana = 20 - 8 = 12 hari (oleh 18 pekerja). Langkah 2: Karena terhenti 4 hari, sisa waktu efektif = 12 - 4 = 8 hari. Langkah 3 (berbalik nilai): Total pekerja = (18 x 12) / 8 = 216 / 8 = 27 orang. Langkah 4: Yang ditanya TAMBAHAN pekerja = 27 - 18 = 9 orang. Opsi E (27) jebakan lupa dikurangi 18. Trik Cepat: Rumus instan tambahan pekerja = (Pekerja awal x Hari libur) / Sisa hari efektif = (18 x 4) / 8 = 9!"
      },
      {
        id: "cerita",
        q: "Mesin cetak A mampu menyelesaikan 1 paket modul dalam 6 jam, sedangkan Mesin cetak B mampu menyelesaikan paket yang sama dalam 3 jam. Jika kedua mesin dioperasikan bersama-sama, waktu yang dibutuhkan untuk menyelesaikan 1 paket modul adalah...",
        o: ["1,5 jam", "2 jam", "2,5 jam", "4,5 jam", "9 jam"],
        a: 1,
        e: "Kunci B. Gunakan rumus kerja bersama 2 pihak: t = (A x B) / (A + B) = (6 x 3) / (6 + 3) = 18 / 9 = 2 jam. Opsi D (4,5 jam) adalah jebakan rata-rata biasa yang salah kaprah karena kerja bareng pasti lebih cepat dari mesin tercepat (3 jam). Trik Cepat: Kerja bareng 2 mesin/orang = Kali dibagi Tambah -> (6x3)/(6+3) = 2 jam!"
      },
      {
        id: "cerita",
        q: "Sebuah kemeja kerja berharga Rp200.000 mendapat diskon 20%, lalu di kasir mendapat tambahan diskon 10% dari harga setelah diskon pertama. Berapakah harga akhir yang harus dibayar?",
        o: ["Rp140.000", "Rp144.000", "Rp148.000", "Rp150.000", "Rp160.000"],
        a: 1,
        e: "Kunci B. Diskon 20% artinya bayar 80% (0,8). Diskon tambahan 10% artinya bayar 90% (0,9). Maka harga akhir = Rp200.000 x 0,8 x 0,9 = Rp200.000 x 0,72 = Rp144.000. Opsi A (Rp140.000) adalah jebakan menjumlahkan diskon langsung jadi 30%! Trik Cepat: Diskon bertingkat TIDAK boleh dijumlahkan langsung; langsung kalikan persentase bayarnya (0,8 x 0,9 = 0,72)."
      },
      {
        id: "silo",
        q: "Semua peserta yang lolos ambang batas SKD memperoleh kartu ujian SKB. Sebagian peserta dari Instansi X tidak memperoleh kartu ujian SKB. Kesimpulan yang sah adalah...",
        o: [
          "Semua peserta dari Instansi X tidak lolos ambang batas SKD",
          "Sebagian peserta dari Instansi X tidak lolos ambang batas SKD",
          "Sebagian peserta yang lolos SKD berasal dari Instansi X",
          "Tidak ada peserta dari Instansi X yang memperoleh kartu ujian SKB",
          "Semua peserta yang memperoleh kartu ujian SKB berasal dari Instansi X"
        ],
        a: 1,
        e: "Kunci B. Premis 1: Lolos SKD -> Dapat Kartu SKB. Kontraposisinya yang setara: Tidak Dapat Kartu SKB -> Tidak Lolos SKD. Premis 2: Sebagian Instansi X tidak dapat kartu SKB. Gabungkan: Sebagian peserta dari Instansi X tidak lolos ambang batas SKD. Opsi A dan D salah karena premis kedua hanya menyebut 'sebagian'. Trik Cepat: Ada premis 'Semua' + 'Sebagian' -> kesimpulan wajib mengandung 'Sebagian'!"
      },
      {
        id: "analitis",
        q: "Enam orang (A, B, C, D, E, F) duduk melingkar menghadap pusat meja bundar dengan jarak sama. A duduk berhadapan dengan D. B duduk tepat di sebelah kanan A, sedangkan E tepat di sebelah kiri D. Jika C duduk tepat di sebelah kiri A, maka orang yang duduk tepat di sebelah kanan D adalah...",
        o: ["B", "C", "E", "F", "A"],
        a: 3,
        e: "Kunci D. Gambar cepat jam dinding (menghadap pusat meja): taruh A di jam 12, maka D di jam 6 (berhadapan). Duduk di jam 12 menghadap pusat: tangan kanan = jam 10 (B), tangan kiri = jam 2 (C). Duduk di jam 6 menghadap pusat: tangan kiri = jam 8 (E). Sisa 1 kursi kosong hanya jam 4 = F, yang tepat berada di sebelah kanan D! Trik Cepat: Meja bundar 6 orang = pakai posisi jam 12, 2, 4, 6, 8, 10 dan selalu bayangkan menghadap ke tengah."
      },
      {
        id: "ctabel",
        q: "Berapakah luas persegi panjang ABCD? Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) Keliling persegi panjang ABCD adalah 28 cm.\n(2) Selisih panjang dan lebar persegi panjang ABCD adalah 2 cm.",
        o: [
          "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) saja tidak cukup",
          "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) saja tidak cukup",
          "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan saja tidak cukup",
          "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup",
          "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan"
        ],
        a: 2,
        e: "Kunci C. Cek (1) saja: 2(p + l) = 28 -> p + l = 14 (masih banyak kemungkinan pasangan p dan l, belum cukup). Cek (2) saja: p - l = 2 (belum cukup). Gabungkan (1) dan (2): (p + l) + (p - l) = 16 -> p = 8 cm dan l = 6 cm, sehingga Luas = 8 x 6 = 48 cm^2 (nilai tunggal, CUKUP!). Trik Cepat Kecukupan Data: Ada 2 variabel (p dan l) butuh 2 persamaan bebas!"
      },
      {
        id: "hitung",
        q: "Jika 15% dari suatu bilangan P adalah 45, maka nilai dari 40% x P + 1/5 x P adalah...",
        o: ["120", "150", "180", "210", "240"],
        a: 2,
        e: "Kunci C. Langkah 1: 15% x P = 45 -> 1% x P = 3 -> P = 300. Langkah 2: Ubah 1/5 = 20%, jadi yang ditanya adalah (40% + 20%) x P = 60% x 300 = 180. Trik Cepat: Langsung gabungkan persennya (40% + 20% = 60%), lalu lihat rasio 60% / 15% = 4 kali -> 4 x 45 = 180 tanpa perlu cari P!"
      },
      {
        id: "cerita",
        q: "Kota A dan Kota B berjarak 210 km. Andi berangkat dari A pukul 07.00 dengan kecepatan 60 km/jam menuju B, sedangkan Budi berangkat dari B pukul 07.00 dengan kecepatan 80 km/jam menuju A melalui jalan yang sama. Pukul berapakah mereka berpapasan?",
        o: ["08.15", "08.30", "08.45", "09.00", "09.30"],
        a: 1,
        e: "Kunci B. Karena berangkat di waktu yang sama (07.00), pakai rumus berpapasan: t = Jarak / (v1 + v2) = 210 / (60 + 80) = 210 / 140 = 1,5 jam = 1 jam 30 menit. Jadi mereka berpapasan pukul 07.00 + 1 jam 30 menit = 08.30. Trik Cepat: Berpapasan = kecepatan DITAMBAH (60+80=140), lalu 210/140 = 1,5 jam!"
      },
      {
        id: "hitung",
        q: "Nilai dari (3/4 + 0,25) x 36 - (62,5% x 32) adalah...",
        o: ["12", "14", "16", "18", "20"],
        a: 2,
        e: "Kunci C. Langkah 1: Hitung kurung pertama. Ingat 3/4 = 0,75, jadi 0,75 + 0,25 = 1. Lalu 1 x 36 = 36. Langkah 2: Hitung kurung kedua. Ingat pecahan istimewa 62,5% = 5/8, maka (5/8) x 32 = 5 x (32 / 8) = 5 x 4 = 20. Langkah 3: Kurangkan kedua hasil: 36 - 20 = 16. Trik Cepat: Ubah 3/4 jadi 0,75 dan 62,5% jadi 5/8 supaya semua langsung habis dibagi tanpa desimal!"
      },
      {
        id: "hitung",
        q: "Jika x = 1/16 dan y = 6,25%, maka nilai dari (x + y) x 80 adalah...",
        o: ["5", "8", "10", "12", "16"],
        a: 2,
        e: "Kunci C. Langkah 1: Ubah y ke pecahan biasa. Ingat 12,5% = 1/8, maka separuhnya 6,25% = 1/16. Langkah 2: Jumlahkan x + y = 1/16 + 1/16 = 2/16 = 1/8. Langkah 3: Kalikan dengan 80 -> (1/8) x 80 = 10. Trik Cepat: Hafalkan 1/16 = 6,25%, jadi x dan y nilainya kembar, tinggal 2 x (1/16) x 80 = 10!"
      },
      {
        id: "deret",
        q: "Tentukan bilangan berikutnya dari deret: 2, 5, 11, 23, 47, ...",
        o: ["71", "85", "93", "95", "96"],
        a: 3,
        e: "Kunci D. Langkah 1: Cek pola lompatan antar angka: dari 2 ke 5 (+3), dari 5 ke 11 (+6), dari 11 ke 23 (+12), dari 23 ke 47 (+24). Langkah 2: Terlihat setiap selisih selalu dikali 2 (3, 6, 12, 24). Langkah 3: Maka selisih berikutnya adalah 24 x 2 = +48, sehingga angka berikutnya = 47 + 48 = 95. Trik Cepat: Bisa juga pakai rumus 'kali 2 tambah 1' -> (47 x 2) + 1 = 94 + 1 = 95!"
      },
      {
        id: "banding",
        q: "Sebuah konveksi mampu menjahit 120 seragam dalam 6 hari dengan 5 mesin. Jika mesin ditambah menjadi 10 mesin dan waktu pengerjaan 9 hari, banyak seragam yang dapat dijahit adalah...",
        o: ["240 seragam", "300 seragam", "360 seragam", "400 seragam", "420 seragam"],
        a: 2,
        e: "Kunci C. Langkah 1: Cari kemampuan 1 mesin dalam 1 hari. Total hasil 120 seragam dibagi (5 mesin x 6 hari) = 120 / 30 = 4 seragam per mesin per hari. Langkah 2: Kalikan dengan kondisi baru: 4 seragam x 10 mesin x 9 hari = 360 seragam. Trik Cepat: Pakai rasio langsung: mesin naik 2x (5->10), hari naik 1,5x (6->9), maka hasil = 120 x 2 x 1,5 = 360!"
      },
      {
        id: "banding",
        q: "Diketahui bilangan bulat a dan b memenuhi a > 2 dan b < -3. Jika P = a - b dan Q = 5, maka hubungan yang tepat antara P dan Q adalah...",
        o: ["P > Q", "P < Q", "P = Q", "P = 2Q", "Hubungan P dan Q tidak dapat ditentukan"],
        a: 0,
        e: "Kunci A. Langkah 1: Ambil nilai paling kecil untuk a > 2 (misal a = 3) dan nilai paling besar untuk b < -3 (misal b = -4). Langkah 2: Ingat mengurang dengan bilangan negatif sama dengan menambah: P = a - b = 3 - (-4) = 3 + 4 = 7. Langkah 3: Karena bahkan nilai terkecilnya saja sudah lebih dari 5 (a > 2 dan -b > 3 -> a - b > 5), maka P pasti selalu lebih besar dari Q (5). Trik Cepat: Ubah b < -3 menjadi -b > 3, lalu jumlahkan dengan a > 2 -> a - b > 5!"
      },
      {
        id: "cerita",
        q: "Seorang pedagang membeli 1 lusin buku seharga Rp72.000. Jika ia ingin memperoleh keuntungan sebesar 25%, berapakah harga jual per 1 buah buku?",
        o: ["Rp6.500", "Rp7.000", "Rp7.500", "Rp8.000", "Rp8.500"],
        a: 2,
        e: "Kunci C. Langkah 1: Cari harga beli 1 buku. 1 lusin = 12 buah, maka harga beli 1 buku = Rp72.000 / 12 = Rp6.000. Langkah 2: Hitung keuntungan 25% (= 1/4) dari Rp6.000 = (1/4) x Rp6.000 = Rp1.500. Langkah 3: Harga jual = Harga beli + Untung = Rp6.000 + Rp1.500 = Rp7.500. Trik Cepat: Untung 25% = kalikan 5/4 -> (5/4) x Rp6.000 = Rp7.500!"
      },
      {
        id: "cerita",
        q: "Perbandingan uang Dika dan Rani adalah 3 : 5. Jika selisih uang mereka adalah Rp40.000, berapakah jumlah uang mereka berdua?",
        o: ["Rp120.000", "Rp140.000", "Rp160.000", "Rp180.000", "Rp200.000"],
        a: 2,
        e: "Kunci C. Langkah 1: Cari selisih angka perbandingan: 5 - 3 = 2 bagian. Langkah 2: Karena 2 bagian bernilai Rp40.000, maka 1 bagian = Rp40.000 / 2 = Rp20.000. Langkah 3: Jumlah angka perbandingan = 3 + 5 = 8 bagian, jadi jumlah uang mereka = 8 x Rp20.000 = Rp160.000. Trik Cepat: Yang ditanya / Yang diketahui x Nilai = (8 / 2) x Rp40.000 = 4 x Rp40.000 = Rp160.000!"
      },
      {
        id: "silo",
        q: "Jika hari ini hujan deras, maka apel pagi dilaksanakan di aula. Apel pagi hari ini tidak dilaksanakan di aula. Kesimpulan yang sah adalah...",
        o: [
          "Hari ini hujan deras namun aula sedang diperbaiki",
          "Hari ini tidak hujan deras",
          "Sebagian pegawai tidak mengikuti apel pagi",
          "Apel pagi dibatalkan karena cuaca cerah",
          "Hari ini pasti hujan gerimis"
        ],
        a: 1,
        e: "Kunci B. Langkah 1: Tulis premis 1 sebagai panah: Hujan deras (P) -> Apel di aula (Q). Langkah 2: Premis 2 menyatakan apel TIDAK di aula (~Q). Langkah 3: Menurut aturan Modus Tollens (belakang salah -> depan pasti salah), maka kesimpulannya adalah ~P: Hari ini tidak hujan deras. Opsi E salah karena 'tidak hujan deras' belum tentu gerimis (bisa saja cerah). Trik Cepat: Rumus Modus Tollens: P -> Q dan ~Q selalu menghasilkan ~P!"
      },
      {
        id: "hitung",
        q: "Nilai dari (33,33% x 45) + (16,67% x 42) adalah...",
        o: ["18", "20", "22", "24", "26"],
        a: 2,
        e: "Kunci C. Langkah 1: Ubah persen berulang ke pecahan istimewa: 33,33% = 1/3 dan 16,67% = 1/6. Langkah 2: Hitung masing-masing: (1/3) x 45 = 15, dan (1/6) x 42 = 7. Langkah 3: Jumlahkan 15 + 7 = 22. Trik Cepat: Hafalkan 33,33% = 1/3 dan 16,67% = 1/6, langsung bagi 3 dan bagi 6 dalam 5 detik!"
      },
      {
        id: "cerita",
        q: "Harga sebuah tas setelah mendapat diskon 20% adalah Rp240.000. Berapakah harga awal tas tersebut sebelum diskon?",
        o: ["Rp280.000", "Rp288.000", "Rp300.000", "Rp310.000", "Rp320.000"],
        a: 2,
        e: "Kunci C. Langkah 1: Diskon 20% berarti harga yang dibayar adalah 100% - 20% = 80% (= 4/5) dari harga awal. Langkah 2: Jadi 80% x Harga Awal = Rp240.000. Langkah 3: Harga Awal = Rp240.000 x (100 / 80) = Rp240.000 x (5 / 4) = Rp60.000 x 5 = Rp300.000. Opsi B (Rp288.000) jebakan mengalikan Rp240.000 x 1,2! Trik Cepat: Cari harga SEBELUM diskon = Harga akhir dibagi % bayar (240.000 / 0,8 = 300.000)."
      },
      {
        id: "silo",
        q: "Di sebuah kementerian, setiap pegawai yang mengikuti diklat kepemimpinan tingkat lanjut wajib telah lulus evaluasi kinerja minimal berpredikat Baik dan telah mengabdi paling singkat empat tahun. Tidak ada pegawai berstatus CPNS yang telah mengabdi empat tahun. Sementara itu, seluruh peserta proyek transformasi layanan digital tahun ini berasal dari peserta diklat kepemimpinan tingkat lanjut. Berdasarkan rangkaian informasi tersebut, simpulan yang paling sah adalah...",
        o: [
          "Sebagian pegawai berstatus CPNS ikut dalam proyek transformasi layanan digital tahun ini",
          "Tidak ada pegawai berstatus CPNS yang menjadi peserta proyek transformasi layanan digital tahun ini",
          "Semua pegawai yang berpredikat kinerja Baik pasti mengikuti proyek transformasi layanan digital",
          "Sebagian peserta proyek transformasi layanan digital belum lulus evaluasi kinerja berpredikat Baik",
          "Semua pegawai yang telah mengabdi empat tahun pasti mengikuti diklat kepemimpinan tingkat lanjut"
        ],
        a: 1,
        e: "Kunci B. Langkah 1: Susun rantai panahnya: Proyek Digital -> Diklat -> (Kinerja Baik DAN Abdi >= 4 thn). Langkah 2: CPNS -> TIDAK Abdi >= 4 thn. Langkah 3: Karena CPNS gagal di syarat 4 tahun, maka CPNS tidak mungkin ikut Diklat, dan otomatis tidak mungkin ikut Proyek Digital! Opsi C dan E salah karena membalik arah panah. Trik Cepat: Tarik rantai dari belakang ke depan: Proyek -> Diklat -> 4 thn; CPNS gagal di 4 thn = pasti gugur dari Proyek."
      },
      {
        id: "analitis",
        q: "Sebuah panitia seleksi mengatur jadwal wawancara 5 kandidat (Lia, Miko, Nanda, Oki, dan Putra) secara berurutan dari sesi 1 sampai sesi 5 tanpa jeda. Diketahui: Miko dijadwalkan tepat sebelum Oki. Putra tidak boleh di sesi pertama maupun sesi terakhir. Lia dijadwalkan dua sesi lebih awal daripada Nanda (artinya ada tepat satu orang di antara Lia dan Nanda). Jika Oki berada di sesi ke-5, maka kandidat yang pasti mendapat jadwal sesi ke-2 adalah...",
        o: ["Lia", "Miko", "Nanda", "Oki", "Putra"],
        a: 4,
        e: "Kunci E. Langkah 1: Kunci posisi pasti: Sesi 5 = Oki. Karena Miko tepat sebelum Oki, maka Sesi 4 = Miko. Langkah 2: Sisa kursi tinggal Sesi 1, 2, 3 untuk Lia, Nanda, dan Putra. Langkah 3: Syarat 'Lia dua sesi lebih awal dari Nanda' di slot (1, 2, 3) hanya punya satu kemungkinan: Sesi 1 = Lia dan Sesi 3 = Nanda! Langkah 4: Satu-satunya kursi tersisa adalah Sesi 2 = Putra (pas dengan syarat Putra bukan di 1 atau 5). Trik Cepat: Kunci dulu pasangan ujung (4=Miko, 5=Oki), lalu sisanya langsung terkunci otomatis!"
      },
      {
        id: "cerita",
        q: "Sebuah gudang logistik bantuan bencana memiliki persediaan beras yang cukup untuk memberi makan 60 pengungsi selama 15 hari. Setelah 5 hari berjalan, datang 15 pengungsi baru dari desa tetangga yang juga harus ditanggung dari sisa persediaan beras yang sama. Dengan asumsi porsi makan per orang tetap sama, berapa hari lagi sisa persediaan beras tersebut akan habis terpakai?",
        o: ["6 hari", "7 hari", "8 hari", "9 hari", "10 hari"],
        a: 2,
        e: "Kunci C. Langkah 1: Hitung sisa hari jatah awal setelah dipakai 5 hari -> 15 - 5 = 10 hari (untuk 60 orang). Langkah 2: Jumlah pengungsi sekarang bertambah jadi 60 + 15 = 75 orang. Langkah 3: Pakai perbandingan berbalik nilai (makin banyak orang, makin cepat habis): 60 x 10 = 75 x t -> 600 = 75t -> t = 600 / 75 = 8 hari. Opsi E (10 hari) jebakan lupa menghitung tambahan 15 orang. Trik Cepat: Sisa stok = (Orang awal x Sisa hari) / Orang baru = (60 x 10) / 75 = 8 hari!"
      },
      {
        id: "banding",
        q: "Sebuah unit percetakan kantor memiliki dua printer kecepatan tinggi. Printer X mencetak 45 halaman dalam 3 menit, sedangkan Printer Y mencetak 120 halaman dalam 6 menit. Jika P adalah waktu (dalam menit) yang dibutuhkan kedua printer secara bersama-sama untuk mencetak 350 halaman, dan Q = 11 menit, maka hubungan antara P dan Q adalah...",
        o: ["P > Q", "P < Q", "P = Q", "P = 2Q", "Hubungan P dan Q tidak dapat ditentukan"],
        a: 1,
        e: "Kunci B. Langkah 1: Cari kecepatan tiap printer per 1 menit. Printer X = 45 / 3 = 15 halaman/menit. Printer Y = 120 / 6 = 20 halaman/menit. Langkah 2: Kalau dipakai bareng, kecepatan total = 15 + 20 = 35 halaman/menit. Langkah 3: Waktu cetak 350 halaman -> P = 350 / 35 = 10 menit. Karena Q = 11 menit, maka P < Q (10 < 11). Trik Cepat: Selalu ubah dulu ke satuan 'per 1 menit' sebelum dijumlahkan!"
      },
      {
        id: "induktif",
        q: "Sebuah survei terhadap 300 pegawai di tiga kantor pelayanan kota besar menunjukkan bahwa 78% pegawai yang tidur kurang dari 6 jam per malam mengalami penurunan ketelitian input data pada pukul 13.00-15.00. Sementara itu, di kelompok pegawai yang tidur 7-8 jam, hanya 19% yang mengalami penurunan ketelitian pada jam yang sama. Survei tidak mengukur faktor beban antrean maupun asupan kafein masing-masing pegawai. Simpulan yang paling hati-hati dan didukung data tersebut adalah...",
        o: [
          "Kurang tidur terbukti secara mutlak menjadi satu-satunya penyebab kesalahan input data di seluruh instansi pemerintah",
          "Pegawai yang tidur 7-8 jam dipastikan tidak akan pernah melakukan kesalahan input data pada siang hari",
          "Di antara sampel yang diamati, tidur kurang dari 6 jam berkaitan erat dengan kecenderungan turunnya ketelitian di siang hari",
          "Beban antrean dan konsumsi kafein tidak berpengaruh sama sekali terhadap ketelitian kerja pegawai pelayanan",
          "Seluruh kantor pelayanan di Indonesia wajib memajukan jam pulang menjadi pukul 13.00 agar bebas kesalahan"
        ],
        a: 2,
        e: "Kunci C. Ini tipe penalaran induktif favorit BKN. Opsi A ('mutlak', 'satu-satunya', 'seluruh instansi'), B ('dipastikan tidak pernah'), D ('tidak berpengaruh sama sekali' padahal tidak diukur), dan E ('seluruh Indonesia wajib') semuanya gugur karena klaim ekstrem melebihi data sampel. Opsi C pas: pakai bahasa peluang/kecenderungan ('berkaitan erat', 'di antara sampel'). Trik Cepat Induktif: Langsung coret semua opsi yang pakai kata mutlak (pasti, satu-satunya, seluruh, tidak pernah)!"
      },
      {
        id: "hitung",
        q: "Nilai dari (125% x 32) - (0,75 x 24) + (42^2 - 38^2) / 80 adalah...",
        o: ["22", "24", "26", "28", "30"],
        a: 2,
        e: "Kunci C. Langkah 1: Ubah 125% = 5/4, maka (5/4) x 32 = 5 x 8 = 40. Langkah 2: Ubah 0,75 = 3/4, maka (3/4) x 24 = 3 x 6 = 18. Langkah 3: Pakai selisih kuadrat (42 + 38)(42 - 38) / 80 = (80 x 4) / 80 = 4. Langkah 4: Gabungkan 40 - 18 + 4 = 26. Trik Cepat: Pecah semua ke pecahan 1/4 dan coret angka 80 langsung!"
      },
      {
        id: "deret",
        q: "Tentukan dua bilangan berikutnya dari barisan: 5, 8, 13, 20, 29, ..., ...",
        o: ["38 dan 49", "40 dan 53", "40 dan 51", "39 dan 51", "41 dan 55"],
        a: 1,
        e: "Kunci B. Langkah 1: Hitung beda antar suku: 8-5 = +3, 13-8 = +5, 20-13 = +7, 29-20 = +9. Langkah 2: Terlihat bedanya adalah bilangan ganjil berurutan (naik +2 tiap langkah). Langkah 3: Maka beda selanjutnya adalah +11 dan +13 -> 29 + 11 = 40, lalu 40 + 13 = 53. Trik Cepat: Begitu lihat beda +3, +5, +7, +9, langsung teruskan +11 lalu +13!"
      },
      {
        id: "cerita",
        q: "Sebuah mobil menempuh jarak 180 km dari Kota P ke Kota Q dengan kecepatan rata-rata 60 km/jam. Saat pulang dari Kota Q ke Kota P lewat jalur yang sama, mobil melaju lebih lambat dengan kecepatan 45 km/jam. Berapakah total waktu tempuh perjalanan pergi dan pulang mobil tersebut?",
        o: ["5 jam", "6 jam", "7 jam", "7,5 jam", "8 jam"],
        a: 2,
        e: "Kunci C. Langkah 1: Hitung waktu berangkat = Jarak / Kecepatan = 180 / 60 = 3 jam. Langkah 2: Hitung waktu pulang = 180 / 45 = 4 jam. Langkah 3: Total waktu pergi-pulang = 3 + 4 = 7 jam. Trik Cepat: Jangan rata-ratakan kecepatan lalu dibagi! Langsung hitung waktu pergi + waktu pulang satu per satu."
      },
      {
        id: "silo",
        q: "Semua arsip keuangan tahun 2025 telah dipindai ke server cloud instansi. Sebagian berkas di lemari ruang rapat adalah arsip keuangan tahun 2025. Simpulan yang paling sah adalah...",
        o: [
          "Semua berkas di lemari ruang rapat telah dipindai ke server cloud instansi",
          "Sebagian berkas di lemari ruang rapat telah dipindai ke server cloud instansi",
          "Tidak ada berkas di lemari ruang rapat yang belum dipindai ke server cloud",
          "Semua arsip di server cloud instansi berasal dari lemari ruang rapat",
          "Sebagian arsip keuangan tahun 2025 belum dipindai ke server cloud instansi"
        ],
        a: 1,
        e: "Kunci B. Langkah 1: Premis 1 (Semua): Arsip 2025 -> Sudah dipindai cloud. Langkah 2: Premis 2 (Sebagian): Sebagian berkas lemari = Arsip 2025. Langkah 3: Gabungkan: Sebagian berkas lemari ruang rapat telah dipindai ke server cloud. Opsi A dan C salah karena melompat jadi 'semua', Opsi D membalik arah himpunan. Trik Cepat: Premis 'Semua' + 'Sebagian' selalu menghasilkan kesimpulan 'Sebagian'!"
      }
    ];

    var TKP_ITEMS = [
      {
        id: "pel",
        q: "Loket layanan Anda sudah tutup pukul 16.00 WIB dan sistem antrean otomatis terkunci. Pukul 16.05 datang seorang warga penyandang disabilitas yang kehujanan membawa berkas lengkap untuk syarat berobat besok pagi. Tindakan paling tepat Anda adalah...",
        o: [
          "Meminta izin atasan untuk memproses berkasnya secara manual/tercatat",
          "Menerima berkasnya hari ini lalu memprioritaskannya pertama esok pagi",
          "Menjelaskan jam layanan sudah tutup sambil memberi nomor kontak resmi",
          "Mengarahkannya kembali besok pagi agar tetap sesuai jadwal sistem",
          "Menutup pintu loket segera karena jam kerja sudah resmi berakhir"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Empatik terhadap kondisi mendesak & disabilitas sekaligus tetap akuntabel karena meminta izin atasan dan tercatat resmi. Skor 4 (B): Solutif tetapi belum menuntaskan kebutuhan mendesak besok pagi. Skor 3 (C): Informatif tapi pasif."
      },
      {
        id: "jej",
        q: "Anda ditugaskan mengoordinasikan program lintas dinas, namun perwakilan satu dinas terus menunda pengiriman data sehingga jadwal tim terancam mundur dua minggu. Langkah paling efektif yang Anda ambil adalah...",
        o: [
          "Menghubungi langsung PIC terkait untuk memetakan kendala dan solusi",
          "Mengirim surat pengingat resmi dengan tenggat waktu baru yang jelas",
          "Meminta pimpinan menindaklanjuti langsung ke kepala dinas tersebut",
          "Mengerjakan bagian dinas lain dulu sambil menunggu datanya masuk",
          "Mencatat keterlambatan dinas itu di laporan agar tim Anda tidak disalahkan"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Proaktif membangun komunikasi jejaring kerja langsung dengan PIC untuk mencari akar hambatan dan solusi bersama. Skor 4 (B): Tertib administrasi tetapi kurang menggali kendala lapangan. Skor 3 (C): Terlalu cepat eskalasi sebelum dialog."
      },
      {
        id: "tik",
        q: "Instansi Anda beralih ke aplikasi persuratan digital baru. Beberapa pegawai senior kesulitan memakainya dan berencana tetap memakai surat kertas agar pekerjaan tidak terhambat. Sikap Anda sebagai rekan satu tim adalah...",
        o: [
          "Membuat panduan ringkas bergambar dan mendampingi mereka saat praktik",
          "Mengusulkan pelatihan singkat ke bagian TI agar semua pegawai paham",
          "Membantu menginputkan surat mereka sementara waktu sampai terbiasa",
          "Mengingatkan mereka bahwa aturan pimpinan mewajibkan aplikasi baru",
          "Membiarkan mereka memakai kertas asalkan target kerja tetap tercapai"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Adaptif teknologi sekaligus memberdayakan rekan kerja lewat panduan sederhana dan pendampingan langsung agar mandiri. Skor 4 (B): Solutif namun menunggu jadwal pelatihan. Skor 3 (C): Membantu tetapi tidak mentransfer kemampuan."
      },
      {
        id: "prof",
        q: "Dua jam sebelum presentasi laporan anggaran ke pimpinan, Anda menemukan kesalahan hitung pada grafik yang sudah dicetak dan dibagikan rekan tim. Jika diperbaiki sekarang, waktu sangat mepet. Tindakan paling profesional Anda adalah...",
        o: [
          "Segera merevisi data bersama rekan dan menyerahkan ralat sebelum rapat",
          "Melaporkan temuan ke ketua tim lalu menyiapkan slide koreksi cepat",
          "Menjelaskan angka yang benar secara lisan ketika sesi presentasi tiba",
          "Menandai bagian yang keliru dan memperbaikinya setelah rapat selesai",
          "Melanjutkan presentasi sesuai cetakan agar tidak membuat tim panik"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Akuntabilitas dan kualitas kerja tinggi, langsung memperbaiki sumber kesalahan secara kolaboratif sebelum keputusan pimpinan diambil berdasarkan data keliru. Skor 4 (B): Responsif namun masih menyisakan cetakan salah."
      },
      {
        id: "anti",
        q: "Di grup chat tidak resmi sesama pegawai, seseorang membagikan potongan video ceramah yang merendahkan kelompok agama tertentu disertai ajakan menolak pemimpin dari kelompok tersebut. Sikap Anda yang paling tepat adalah...",
        o: [
          "Mengingatkan netralitas ASN dengan santun dan melapor ke admin/atasan",
          "Menyampaikan secara tenang bahwa konten tersebut melanggar etika ASN",
          "Menghubungi pengirim secara pribadi agar segera menghapus unggahannya",
          "Tidak menanggapi pesan tersebut dan segera keluar dari grup chat",
          "Membaca saja tanpa berkomentar agar tidak memicu perdebatan di grup"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Tegas melawan intoleransi/radikalisme di ruang digital dengan cara santun sekaligus memastikan tindak lanjut resmi lewat admin/atasan agar tidak menyebar luas. Skor 4 (B): Berani menegur secara terbuka tetapi belum ada langkah pencegahan sistemik."
      },
      {
        id: "sos",
        q: "Anda baru ditempatkan sebagai ASN di daerah terpencil dengan adat dan bahasa daerah yang sangat berbeda dari kampung halaman Anda. Pada rapat warga pertama, sebagian tokoh adat tampak ragu menerima program digitalisasi layanan. Sikap terbaik Anda adalah...",
        o: [
          "Mempelajari adat setempat, berdialog dengan tokoh adat, dan menjelaskan manfaat program secara sederhana",
          "Menjelaskan secara rinci aturan pemerintah pusat agar tokoh adat memahami kewajiban program",
          "Menyerahkan sosialisasi sepenuhnya kepada rekan kerja putra daerah agar tidak salah bicara",
          "Menjalankan program langsung ke warga muda saja karena mereka lebih cepat memahami teknologi",
          "Menunda pelaksanaan program sampai seluruh tokoh adat menyatakan setuju secara tertulis"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Adaptif secara sosial budaya, menghormati kearifan lokal, dan membangun jembatan komunikasi yang membumi agar program diterima inklusif. Skor 4 (B): Benar secara regulasi namun kurang luwes secara budaya."
      },
      {
        id: "pel",
        q: "Saat antrean loket sedang padat, aplikasi antrean online tiba-tiba mengalami error sehingga beberapa warga yang sudah mendaftar dari rumah nomornya tidak terbaca di layar. Mereka mulai protes kepada Anda. Langkah paling tepat adalah...",
        o: [
          "Menenangkan warga, memverifikasi bukti daftar di HP mereka, lalu mengatur antrean cadangan yang adil",
          "Menjelaskan bahwa sistem sedang gangguan pusat dan meminta warga menunggu sampai pulih",
          "Melaporkan gangguan ke tim TI terlebih dahulu baru melayani kembali setelah layar normal",
          "Meminta warga yang nomornya tidak terbaca mengambil nomor antrean manual baru dari awal",
          "Menutup loket sementara selama 30 menit agar tidak terjadi keributan di ruang tunggu"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Solutif, menjaga keadilan antrean, dan tetap melayani tanpa merugikan warga yang sudah mendaftar online meski sistem sedang error. Skor 4 (B): Informatif namun belum memberi jalan keluar cepat."
      },
      {
        id: "prof",
        q: "Atasan meminta Anda mempercepat laporan survei kepuasan masyarakat dengan membulatkan naik angka kepuasan agar terlihat melampaui target tahunan sebelum rapat evaluasi besok pagi. Tindakan paling berintegritas dan profesional adalah...",
        o: [
          "Menyajikan data asli secara objektif disertai analisis akar masalah dan rencana perbaikannya",
          "Menolak permintaan tersebut secara halus lalu menyerahkan draf data mentah kepada atasan",
          "Meminta pendapat rekan senior terlebih dahulu sebelum memutuskan mengubah angka laporan",
          "Menaikkan angka sedikit saja pada indikator minor agar tidak terlalu jauh dari fakta lapangan",
          "Mengikuti arahan atasan sepenuhnya karena tanggung jawab akhir laporan berada di pimpinan"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Menjaga kejujuran data dan profesionalisme ASN sekaligus tetap konstruktif membantu pimpinan dengan analisis akar masalah & rencana perbaikan nyata. Skor 4 (B): Jujur tetapi belum memberi nilai tambah solutif."
      },
      {
        id: "pel",
        q: "Seorang warga mengirim pesan keluhan bernada kecewa di kanal aduan resmi instansi karena pengajuan suratnya belum selesai melewati batas waktu layanan. Setelah dicek, ternyata berkasnya terselip di meja unit lain. Sikap terbaik Anda adalah...",
        o: [
          "Meminta maaf dengan tulus, segera mengoordinasikan penuntasan berkasnya, dan memberi kepastian jadwal selesai",
          "Menjelaskan secara jujur bahwa keterlambatan terjadi di unit lain agar warga memahami posisi unit Anda",
          "Meminta warga datang langsung ke kantor besok pagi untuk melacak sendiri berkasnya di unit terkait",
          "Meneruskan pesan keluhan tersebut ke unit terkait tanpa membalas warga agar tidak terjadi salah informasi",
          "Menyampaikan bahwa antrean berkas bulan ini memang sangat padat sehingga keterlambatan hal yang wajar"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Bertanggung jawab atas nama instansi (tidak lempar kesalahan antarunit), langsung mengurus penyelesaian, dan memberi kepastian waktu kepada warga. Skor 4 (B): Transparan tetapi terkesan melempar tanggung jawab."
      },
      {
        id: "jej",
        q: "Saat rapat koordinasi lintas bidang, usulan teknis Anda dikritik cukup tajam oleh rekan dari bidang lain di depan forum sehingga suasana menjadi tegang. Respons paling konstruktif yang Anda tunjukkan adalah...",
        o: [
          "Menyimak poin kritiknya dengan tenang, mengapresiasi masukan objektif, dan mengajak menyepakati opsi terbaik bersama",
          "Mempertahankan usulan Anda secara rinci dengan data lengkap agar forum melihat bahwa usulan Anda sudah matang",
          "Meminta pimpinan rapat menengahi diskusi agar pembicaraan tidak berlarut-larut dan cepat selesai",
          "Menyetujui saja semua koreksi rekan tersebut agar suasana rapat segera kembali cair tanpa perdebatan",
          "Menghentikan paparan sementara dan mengusulkan pembahasan teknis dilanjutkan melalui surat resmi"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Dewasa dalam berjejaring, terbuka terhadap kritik berbasis data, menjaga iklim kolaborasi tetap sehat, dan fokus pada solusi bersama. Skor 4 (B): Berbasis data tetapi kurang merangkul masukan mitra."
      },
      {
        id: "tik",
        q: "Anda menemukan celah keamanan pada formulir pendaftaran online instansi yang membuat data NIK pelamar lain bisa terlihat jika tautan diubah sedikit. Tindakan paling tepat dan bertanggung jawab adalah...",
        o: [
          "Segera mendokumentasikan bukti celah secara terbatas dan melaporkannya langsung ke tim TI serta pimpinan terkait",
          "Menyarankan di grup besar kantor agar seluruh pegawai berhati-hati saat membagikan tautan pendaftaran tersebut",
          "Mencoba menguji celah itu pada beberapa data pelamar lain terlebih dahulu untuk memastikan tingkat bahayanya",
          "Menghentikan sendiri akses formulir dari akun admin Anda tanpa memberi tahu tim pengembang sistem",
          "Membiarkannya dulu sampai jadwal pemeliharaan sistem bulanan tiba karena pendaftaran masih berlangsung"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Respons cepat, menjaga kerahasiaan data pribadi (UU PDP), dan melapor melalui jalur resmi ke tim TI/pimpinan agar celah segera ditutup tanpa menyebarkan informasi kerentanan ke publik."
      },
      {
        id: "prof",
        q: "Di hari terakhir batas pengumpulan laporan kinerja triwulan, rekan satu tim Anda jatuh sakit mendadak padahal bagian datanya belum dirangkum. Sementara tugas pribadi Anda sendiri baru selesai 80%. Langkah paling profesional adalah...",
        o: [
          "Menyusun skala prioritas, menuntaskan bagian Anda segera, lalu membantu merangkum data rekan agar laporan tim tepat waktu",
          "Melaporkan kondisi rekan kepada atasan dan meminta perpanjangan waktu pengumpulan laporan bagi seluruh tim",
          "Mengumpulkan bagian laporan Anda tepat waktu dulu sambil melampirkan catatan bahwa bagian rekan menyusul",
          "Menghubungi rekan yang sedang sakit agar tetap mengirimkan rangkuman datanya dari rumah sebelum sore",
          "Menunggu rekan pulih sepenuhnya karena setiap anggota bertanggung jawab penuh atas porsi masing-masing"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Memadukan manajemen prioritas, tanggung jawab hasil tim, dan empati terhadap rekan yang sakit agar target organisasi tetap terpenuhi tepat waktu."
      },
      {
        id: "anti",
        q: "Dalam sebuah diskusi santai di ruang istirahat kantor, seorang rekan baru melontarkan pernyataan bahwa ideologi Pancasila sudah tidak cocok lagi dan sebaiknya diganti dengan sistem lain. Sikap terbaik Anda adalah...",
        o: [
          "Meluruskan secara tenang berbasis konstitusi & sumpah ASN, lalu melaporkan ke pembina kepegawaian jika terus berulang",
          "Menyampaikan dengan tegas di depan semua orang bahwa pernyataan tersebut melanggar hukum dan harus dihentikan",
          "Mengalihkan topik pembicaraan ke urusan pekerjaan agar diskusi tidak berkembang menjadi perdebatan panjang",
          "Mencatat ucapannya diam-diam tanpa menegur lalu memantau sikapnya pada hari-hari kerja berikutnya",
          "Tidak ikut campur karena menganggap hal itu sekadar pendapat pribadi di luar jam rapat resmi"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Aktif menjaga komitmen ideologi Pancasila & NKRI dengan cara dialogis, edukatif, dan terukur melalui jalur pembinaan resmi jika berlanjut. Skor 4 (B): Tegas namun berisiko memicu konflik terbuka tanpa pembinaan."
      },
      {
        id: "pel",
        q: "Anda bertugas di loket informasi rumah sakit daerah. Seorang keluarga pasien datang dengan panik karena bingung alur rujukan BPJS, sementara di belakangnya ada beberapa warga lain yang juga menunggu dilayani. Langkah terbaik Anda adalah...",
        o: [
          "Menenangkannya dengan empati, memberi penjelasan alur yang singkat-jelas, dan tetap menjaga antrean berjalan tertib",
          "Memintanya membaca papan alur rujukan di dinding dulu agar antrean di belakangnya tidak menunggu lama",
          "Mengarahkannya langsung ke bagian pendaftaran lain agar bisa ditangani petugas yang sedang tidak sibuk",
          "Memintanya menunggu di kursi sampai seluruh antrean di loket informasi selesai baru dibantu rinci",
          "Memberikan nomor telepon call center pusat agar ia bisa menanyakan prosedur BPJS dari rumah"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Cepat menenangkan emosi warga yang panik, memberi informasi jelas-ringkas yang langsung bisa diikuti, sekaligus tetap adil menjaga kelancaran antrean di belakangnya."
      },
      {
        id: "jej",
        q: "Dalam proyek pelayanan terpadu bersama dua instansi lain, terjadi salah paham pembagian tugas sehingga satu tahapan penting belum dikerjakan siapa pun. Sikap paling tepat Anda adalah...",
        o: [
          "Mengajak perwakilan kedua instansi berkoordinasi cepat untuk membagi ulang tahapan itu secara jelas dan tertulis",
          "Mengerjakan sendiri seluruh tahapan yang tertinggal tanpa memberi tahu instansi lain agar tidak memicu konflik",
          "Mengirim laporan ke atasan bahwa kedua instansi mitra lalai menjalankan kesepakatan awal rapat",
          "Menunggu instansi lain menyadari kekurangannya agar pembagian tanggung jawab tetap sesuai rencana semula",
          "Menunda peluncuran proyek hingga instansi mitra mengajukan usulan pembagian tugas baru secara resmi"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Proaktif memfasilitasi koordinasi lintas instansi tanpa saling menyalahkan, memperjelas pembagian tugas tertulis agar masalah tidak terulang dan proyek tetap jalan."
      },
      {
        id: "sos",
        q: "Pada acara syukuran kantor, panitia menyediakan menu makanan yang ternyata sebagian tidak dapat dikonsumsi rekan kerja dengan pantangan agama/alergi tertentu. Sebagai anggota panitia, tindakan terbaik Anda adalah...",
        o: [
          "Segera meminta maaf, mencarikan menu alternatif yang aman dan halal bagi mereka, lalu mencatatnya sebagai standar acara berikutnya",
          "Mempersilakan mereka memilih lauk lain yang tersedia di meja prasmanan sambil menjelaskan keterbatasan panitia",
          "Mengusulkan agar pada acara tahun depan peserta membawa makanan masing-masing dari rumah",
          "Menyerahkan penanganan keluhan tersebut sepenuhnya kepada ketua panitia karena bukan bagian seksi Anda",
          "Membiarkannya karena sebagian besar pegawai lain sudah merasa puas dengan hidangan yang disajikan"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Inklusif, responsif terhadap kebutuhan beragam rekan kerja, memberi solusi nyata saat itu juga, dan memperbaiki standar panitia ke depan."
      },
      {
        id: "tik",
        q: "Anda menerima pesan di aplikasi chat dari nomor tak dikenal yang mengaku pejabat pusat, memakai foto profil pimpinan, dan meminta Anda segera mengirim file rekap data pegawai hari ini juga. Tindakan paling tepat adalah...",
        o: [
          "Memverifikasi langsung lewat saluran resmi instansi/atasan dan tidak mengirim data apa pun sebelum terkonfirmasi sah",
          "Menanyakan surat tugas resmi melalui chat tersebut terlebih dahulu baru mengirimkan sebagian data umum",
          "Mengirimkan data pegawai yang tidak memuat nomor induk kependudukan agar terlihat tetap responsif",
          "Langsung memblokir nomor tersebut tanpa memberi tahu atasan maupun rekan kerja lain di kantor",
          "Meneruskan permintaan tersebut ke grup pegawai agar ada rekan lain yang membantu mengirimkannya"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Cerdas literasi digital dan keamanan data (anti social engineering/impersonation): verifikasi out-of-band lewat jalur resmi sebelum berbagi data internal."
      },
      {
        id: "prof",
        q: "Anda ditugaskan menyusun analisis kebijakan baru yang bidangnya belum pernah Anda tangani sebelumnya dengan tenggat satu minggu. Sikap paling profesional Anda adalah...",
        o: [
          "Mempelajari regulasi terkait, berdiskusi dengan rekan berpengalaman, dan menyusun jadwal kerja terukur agar selesai tepat waktu",
          "Mengerjakan sesuai pengetahuan yang Anda miliki sekarang saja karena waktunya dinilai terlalu singkat",
          "Meminta atasan memindahkan tugas tersebut kepada pegawai lain yang sudah berpengalaman di bidang itu",
          "Menyalin kerangka laporan dari instansi lain lalu mengganti nama daerahnya agar cepat selesai",
          "Menunggu arahan teknis langkah demi langkah dari atasan sebelum mulai menyusun draf awal"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Kompeten, adaptif belajar cepat dari regulasi dan kolaborasi, serta disiplin mengelola waktu untuk menuntaskan tugas baru secara berkualitas."
      },
      {
        id: "pel",
        q: "Seorang warga datang menanyakan status permohonan izinnya dengan nada tinggi karena sudah menunggu dua minggu tanpa kabar. Setelah dicek, berkasnya tertahan karena masih kurang satu dokumen pendukung yang belum diunggah warga. Sikap terbaik Anda adalah...",
        o: [
          "Mendengarkan keluhannya dengan tenang, menunjukkan kekurangan dokumen secara ramah, dan membantunya mengunggah di tempat",
          "Menjelaskan secara tegas bahwa keterlambatan murni akibat kelalaian warga sendiri yang belum melengkapi syarat",
          "Memintanya membaca ulang panduan persyaratan di situs resmi lalu mengajukan permohonan baru dari awal",
          "Meneruskan berkas tersebut ke atasan agar diputuskan apakah bisa diloloskan tanpa dokumen pendukung",
          "Memintanya menurunkan nada suara terlebih dahulu sebelum Anda bersedia mengecek status berkasnya"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Sabar menghadapi emosi warga, tidak menyalahkan, transparan soal kendala dokumen, dan langsung memberi bantuan nyata agar berkas tuntas sesuai prosedur."
      },
      {
        id: "jej",
        q: "Anda ditunjuk mewakili unit kerja dalam forum kolaborasi dengan komunitas masyarakat sipil. Beberapa peserta forum tampak skeptis terhadap kinerja pemerintah. Pendekatan terbaik Anda adalah...",
        o: [
          "Membuka ruang dialog yang setara, mendengarkan masukan mereka secara terbuka, dan menyepakati langkah tindak lanjut nyata",
          "Memaparkan daftar penghargaan dan capaian instansi secara lengkap agar mereka mengubah pandangannya",
          "Menjawab singkat pertanyaan teknis saja agar diskusi tidak melebar ke kritik terhadap kebijakan instansi",
          "Mencatat semua kritik mereka secara diam-diam untuk dilaporkan ke pimpinan tanpa perlu menanggapi di forum",
          "Menyarankan agar forum diprioritaskan bagi komunitas yang telah selaras dengan program instansi"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Membangun kepercayaan jejaring eksternal lewat sikap terbuka, empatik, tidak defensif, dan fokus pada aksi kolaborasi nyata."
      },
      {
        id: "sos",
        q: "Di ruang kerja yang terdiri atas pegawai lintas generasi dan latar belakang daerah, muncul candaan soal logat bicara rekan baru yang membuatnya terlihat tidak nyaman. Sikap paling tepat Anda adalah...",
        o: [
          "Mengingatkan rekan-rekan secara santun agar menjaga kenyamanan bersama dan mengajak rekan baru tetap merasa diterima",
          "Menghibur rekan baru tersebut secara pribadi setelah jam kerja selesai tanpa menegur rekan lainnya",
          "Ikut tersenyum sekadarnya agar tidak dianggap kaku lalu segera mengalihkan pembicaraan ke pekerjaan",
          "Menegur keras rekan yang bercanda di depan seluruh ruangan agar tidak ada lagi yang berani mengulanginya",
          "Membiarkannya karena menganggap hal itu sekadar candaan biasa untuk mencairkan suasana kantor"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Menjaga iklim kerja inklusif dan saling menghormati dengan cara santun namun tegas, sekaligus merangkul rekan baru."
      },
      {
        id: "tik",
        q: "Instansi Anda meluncurkan fitur layanan berbasis kecerdasan buatan (AI) untuk membantu draf surat rutin. Rekan Anda berencana langsung menyalin data pribadi warga ke layanan AI publik gratis di luar sistem kantor agar lebih cepat. Sikap Anda adalah...",
        o: [
          "Mengingatkannya soal risiko kebocoran data pribadi (UU PDP) dan mengarahkan penggunaan kanal AI internal/resmi yang aman",
          "Membiarkannya selama nama lengkap warga disingkat agar tidak mudah dikenali pihak luar",
          "Ikut mencobanya terlebih dahulu untuk melihat apakah hasilnya memang jauh lebih cepat dari sistem kantor",
          "Melaporkannya langsung ke bagian sanksi disiplin tanpa memberi tahu terlebih dahulu soal risikonya",
          "Menolak seluruh penggunaan teknologi AI di kantor dan mengusulkan kembali ke pengetikan manual"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Adaptif terhadap AI tetapi tetap disiplin melindungi data pribadi warga (UU PDP) dengan mengarahkan rekan ke sarana resmi yang aman."
      },
      {
        id: "anti",
        q: "Anda mendapati tautan artikel berisi propaganda kebencian dan ajakan menolak aturan negara dibagikan di grup alumni kampus yang di dalamnya terdapat banyak ASN muda. Tindakan paling bijak Anda adalah...",
        o: [
          "Menyampaikan klarifikasi tenang berbasis fakta & nilai kebangsaan serta mengingatkan etika bermedia sosial bagi ASN",
          "Langsung keluar dari grup alumni tersebut tanpa berkomentar agar nama Anda tidak ikut terbawa",
          "Membalas dengan komentar pedas dan mempermalukan pengirim tautan di hadapan seluruh anggota grup",
          "Membagikan balik tautan tersebut ke grup kantor lain untuk menanyakan pendapat rekan kerja",
          "Membiarkan pesan tersebut tenggelam sendiri karena merasa bukan tanggung jawab admin grup"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Menjadi agen moderasi & perekat bangsa di ruang digital dengan klarifikasi tenang berbasis fakta serta mengingatkan etika ASN tanpa memicu provokasi."
      },
      {
        id: "pel",
        q: "Seorang ibu hamil tua datang ke loket layanan kependudukan saat antrean masih panjang dan ruang tunggu penuh. Loket prioritas khusus sedang kosong sementara petugasnya izin sebentar. Tindakan paling tepat Anda adalah...",
        o: [
          "Mempersilakannya duduk nyaman lalu memfasilitasi layanan prioritas sesuai prosedur tanpa mengganggu antrean reguler",
          "Memintanya menunggu di kursi biasa sampai petugas loket prioritas kembali dari izinnya",
          "Menyarankannya datang kembali esok pagi lebih awal agar mendapat nomor antrean pertama",
          "Meminta warga lain yang sedang berdiri di depan untuk memberikan gilirannya tanpa penjelasan",
          "Tetap melayani sesuai nomor urut antrean reguler agar tidak ada warga lain yang merasa iri"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Responsif terhadap kelompok rentan (ibu hamil/lansia/disabilitas) dengan solusi cepat, ramah, dan tetap tertib menjaga keadilan antrean."
      },
      {
        id: "prof",
        q: "Saat sedang cuti tahunan bersama keluarga, rekan satu tim menelepon karena mendadak kesulitan menemukan letak arsip digital penting untuk rapat pimpinan siang itu. Sikap paling profesional Anda adalah...",
        o: [
          "Menjelaskan secara singkat dan jelas lokasi folder arsip di sistem resmi agar tim segera terbantu tanpa mengganggu waktu cuti terlalu lama",
          "Menolak mengangkat telepon sama sekali karena merasa cuti adalah hak penuh yang tidak boleh diganggu",
          "Memintanya menunda rapat pimpinan sampai Anda masuk kerja kembali minggu depan",
          "Memberikan kata sandi akun pribadi kantor Anda melalui pesan singkat agar ia bisa mencarinya sendiri",
          "Mengirimkan pesan singkat bahwa Anda sedang cuti lalu mematikan ponsel sepanjang hari"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Tetap kolaboratif dan peduli kelancaran tugas organisasi dengan panduan singkat-aman tanpa membocorkan kredensial akun pribadi."
      },
      {
        id: "tik",
        q: "Tim Anda masih merekap data kunjungan warga secara manual di buku tulis lalu mengetik ulang ke komputer tiap akhir bulan, sehingga sering terjadi salah ketik. Langkah inovatif paling tepat Anda adalah...",
        o: [
          "Merancang formulir input digital sederhana, mengujicobakannya, dan mengusulkan penggunaannya ke pimpinan agar rekap otomatis",
          "Mengetik ulang buku kunjungan tersebut seorang diri setiap hari agar tidak menumpuk di akhir bulan",
          "Tetap mengikuti cara manual yang sudah berjalan bertahun-tahun agar tidak merepotkan rekan senior",
          "Langsung mengganti buku tulis dengan aplikasi buatan sendiri tanpa meminta persetujuan pimpinan",
          "Mengeluhkan ketidakefisienan cara kerja manual tersebut di grup chat internal pegawai"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Inisiatif transformasi digital yang terukur (buat purwarupa sederhana, uji coba, dan ajukan secara resmi ke pimpinan) agar efisien sekaligus sesuai prosedur."
      },
      {
        id: "pel",
        q: "Saat antrean loket sedang sangat panjang, sistem cetak nomor antrean tiba-tiba macet dan beberapa warga mulai kesal serta saling menyerobot. Tindakan paling tepat Anda sebagai petugas adalah...",
        o: [
          "Menenangkan warga dengan sopan, membagikan nomor antrean manual sementara agar tertib, dan melapor ke tim IT agar mesin segera diperbaiki",
          "Menghentikan seluruh layanan loket sampai teknisi IT datang memperbaiki mesin cetak antrean",
          "Tetap melayani warga yang paling dekat dengan loket terlebih dahulu tanpa memperhatikan urutan datang",
          "Meminta warga menulis sendiri nomor urutnya di kertas sambil menunggu sistem menyala kembali",
          "Menegur warga yang ribut dengan suara keras agar suasana ruang tunggu kembali tenang"
        ],
        a: 0,
        s: [5, 2, 1, 4, 3],
        e: "Skor 5 (A): Pelayanan publik tetap berjalan tertib lewat solusi cepat (nomor manual sementara), komunikasi santun meredakan emosi, sekaligus eskalasi perbaikan mesin ke IT. Trik Cepat TKP Pelayanan: Cari opsi yang menjaga layanan tetap jalan + tertib + proaktif perbaiki akar masalah."
      },
      {
        id: "jej",
        q: "Anda ditunjuk menjadi koordinator proyek lintas dinas. Salah satu dinas mitra lambat mengirim data penting karena staf penanggung jawabnya baru saja dimutasi. Sikap Anda adalah...",
        o: [
          "Menghubungi pimpinan dinas mitra dengan santun untuk menanyakan pengganti PIC dan menawarkan bantuan teknis agar data cepat selesai",
          "Menunggu sampai dinas mitra menunjuk pengganti baru dan mengirim data secara sukarela",
          "Melaporkan keterlambatan dinas mitra tersebut dalam rapat evaluasi agar tim Anda tidak disalahkan",
          "Mengerjakan proyek tanpa data dari dinas mitra tersebut supaya jadwal tidak mundur",
          "Mengirim surat teguran formal bernada keras agar mereka segera memprioritaskan permintaan Anda"
        ],
        a: 0,
        s: [5, 2, 3, 1, 4],
        e: "Skor 5 (A): Jejaring kerja unggul ditunjukkan lewat komunikasi proaktif, santun, dan kolaboratif (bantu teknis) untuk mencari solusi bersama tanpa saling menyalahkan. Trik Cepat TKP Jejaring: Hindari sikap pasif menunggu atau menyalahkan mitra; pilih koordinasi + bantu solusi."
      },
      {
        id: "prof",
        q: "Anda mendapat dua tugas mendesak dengan tenggat bersamaan: satu dari atasan langsung dan satu lagi permintaan bantuan mendadak dari rekan unit lain. Langkah paling profesional adalah...",
        o: [
          "Memprioritaskan tugas utama dari atasan, lalu mengomunikasikan estimasi waktu kapan Anda bisa membantu rekan tersebut secara jujur",
          "Mengerjakan permintaan rekan terlebih dahulu karena pekerjaannya terlihat lebih singkat",
          "Menerima keduanya tanpa memberi tahu kondisi beban kerja meski berisiko terlambat",
          "Menolak mentah-mentah permintaan rekan karena bukan tanggung jawab unit Anda",
          "Melimpahkan tugas utama dari atasan kepada staf junior agar keduanya selesai bersamaan"
        ],
        a: 0,
        s: [5, 2, 3, 4, 1],
        e: "Skor 5 (A): Profesionalisme berarti memahami skala prioritas tugas pokok sekaligus menjaga komunikasi transparan dan kooperatif terhadap rekan kerja. Trik Cepat TKP Profesionalisme: Utamakan tugas pokok/prioritas + komunikasikan dengan jujur dan santun."
      },
      {
        id: "anti",
        q: "Di grup chat komunitas warga tempat Anda tinggal, seseorang rutin membagikan narasi yang mengajak menolak upacara bendera dan menyebut sistem negara tidak sah. Sikap paling tepat Anda sebagai ASN adalah...",
        o: [
          "Menyampaikan klarifikasi santun berbasis fakta kebangsaan, tidak ikut menyebarkan provokasi, dan melaporkan konten berindikasi radikalisme ke kanal resmi",
          "Langsung keluar dari grup chat tanpa berkomentar apa pun agar tidak terlibat masalah",
          "Membalas dengan kata-kata kasar dan mengancam akan memviralkan identitas pengirimnya",
          "Membiarkan pesan tersebut berlalu karena menganggap itu sekadar kebebasan berpendapat",
          "Menyimpan tangkapan layarnya lalu menyebarkannya ke grup lain untuk mempermalukan pengirim"
        ],
        a: 0,
        s: [5, 3, 1, 2, 4],
        e: "Skor 5 (A): Anti radikalisme menuntut sikap tegas menolak paham anti-NKRI lewat counter-narasi santun dan pelaporan melalui jalur resmi, bukan main hakim sendiri atau diam membiarkan. Trik Cepat TKP Anti Radikalisme: Tegas tolak + edukasi santun + lapor jalur resmi."
      },
      {
        id: "pel",
        q: "Menjelang jam istirahat siang, antrean loket perizinan masih cukup panjang. Seorang warga lansia tiba di loket Anda dengan berkas kurang satu lembar fotokopi KTP dan tampak kebingungan mencari tempat fotokopi. Sikap paling tepat Anda adalah...",
        o: [
          "Meminta beliau kembali lagi besok pagi setelah seluruh berkas persyaratan lengkap dibawa dari rumah",
          "Membantu memfotokopi KTP di mesin kantor jika tersedia atau mengarahkan dengan sabar lalu memprioritaskan saat kembali",
          "Menjelaskan secara singkat bahwa berkas kurang lalu segera memanggil nomor antrean berikutnya agar tidak macet",
          "Meminta satpam di pintu depan untuk mengurus kekurangan berkas warga lansia tersebut sampai selesai",
          "Menerima berkas apa adanya tanpa fotokopi KTP agar warga tersebut tidak perlu repot melengkapi syarat"
        ],
        a: 1,
        s: [2, 5, 3, 4, 1],
        e: "Skor 5 (B): Pelayanan publik yang inklusif mengutamakan empati bagi kelompok rentan (lansia) tanpa melanggar prosedur kelengkapan berkas. Skor 4 (D) membantu tapi melimpahkan tugas, Skor 3 (C) sesuai aturan tapi minim empati, Skor 2 (A) menolak kaku, Skor 1 (E) melanggar SOP. Trik Cepat TKP Pelayanan Publik: Solutif + ramah pada lansia/disabilitas + tetap taat SOP."
      },
      {
        id: "prof",
        q: "Dua jam sebelum tenggat pengiriman laporan anggaran bulanan ke kantor pusat, Anda baru menyadari ada salah ketik satu angka nol pada dokumen yang sudah ditandatangani atasan. Langkah paling profesional yang Anda ambil adalah...",
        o: [
          "Tetap mengirim laporan tersebut tepat waktu lalu meralatnya pada laporan bulan depan agar tidak ditegur",
          "Segera melapor ke atasan dengan membawa draf revisi yang benar untuk ditandatangani ulang sebelum dikirim",
          "Mengubah angka pada berkas PDF secara diam-diam tanpa melapor karena tanda tangan atasan sudah terpasang",
          "Menunda pengiriman laporan sampai besok pagi sambil menunggu atasan menanyakan perkembangan berkasnya",
          "Menyampaikan kesalahan tersebut kepada rekan satu tim agar ikut membantu memikirkan alasan kepada atasan"
        ],
        a: 1,
        s: [2, 5, 1, 3, 4],
        e: "Skor 5 (B): Profesionalisme dan akuntabilitas menuntut keberanian mengakui kesalahan dengan cepat sekaligus membawa solusi siap eksekusi (draf revisi) sebelum data keliru terkirim. Opsi C melanggar etika/pemalsuan dokumen, opsi A membiarkan data salah. Trik Cepat TKP Profesionalisme: Jujur lapor cepat + bawa draf solusi, jangan tutupi atau edit sepihak."
      },
      {
        id: "anti",
        q: "Saat makan siang di ruang istirahat kantor, seorang pegawai baru melontarkan candaan yang merendahkan suku dan adat daerah rekan kerja lain hingga suasana menjadi canggung dan tegang. Sikap Anda yang paling tepat adalah...",
        o: [
          "Ikut tertawa pelan agar pegawai baru tersebut tidak merasa dikucilkan pada minggu pertama kerjanya",
          "Mengalihkan topik pembicaraan secara halus di forum lalu mengingatkan pegawai baru itu secara personal dan santun",
          "Memarahi pegawai baru tersebut di depan semua orang agar jera dan tidak mengulangi ucapan serupa",
          "Memilih tetap tenang dan meninggalkan ruang istirahat lebih awal agar tidak terlibat perdebatan pribadi",
          "Menceritakan sikap pegawai baru tersebut di grup obrolan pegawai lain agar semua orang berhati-hati"
        ],
        a: 1,
        s: [1, 5, 4, 3, 2],
        e: "Skor 5 (B): Mencegah intoleransi di lingkungan kerja membutuhkan ketegasan menjaga kebinekaan secara elegan: meredakan ketegangan di tempat umum lalu menegur/mengedukasi secara personal tanpa mempermalukan. Opsi C memperkeruh suasana, D pasif, E bergosip, A menormalisasi diskriminasi. Trik Cepat TKP Anti Radikalisme & Sosial Budaya: Redam suasana + edukasi personal yang tegas namun santun."
      },
      {
        id: "tik",
        q: "Saat jam pelayanan ramai, aplikasi antrean dan input data daring di loket Anda mendadak mengalami gangguan jaringan sehingga layanan terhenti sementara. Langkah paling tepat yang Anda lakukan adalah...",
        o: [
          "Menutup loket pelayanan sampai siang dan meminta seluruh pemohon pulang menunggu pengumuman lanjutan",
          "Mengaktifkan pencatatan manual sesuai prosedur cadangan, menginformasikan kondisi ke warga, dan melapor ke tim TI",
          "Duduk diam menunggu jaringan pulih sendiri sambil memainkan ponsel karena gangguan berasal dari server pusat",
          "Menyuruh warga mengurus layanan ke kantor cabang lain tanpa membantu mengecek status sistem di sana",
          "Mencoba mengutak-atik pengaturan server jaringan sendiri meskipun bukan kewenangan maupun keahlian Anda"
        ],
        a: 1,
        s: [2, 5, 1, 3, 4],
        e: "Skor 5 (B): Adaptasi TIK menuntut kesinambungan layanan saat sistem terkendala: pakai SOP cadangan (fallback manual), komunikasikan transparan ke warga, dan eskalasi ke tim TI. Opsi E berisiko merusak sistem, A/C/D merugikan pemohon. Trik Cepat TKP TIK: Saat sistem down = jalankan SOP cadangan + info transparan + lapor tim TI."
      },
      {
        id: "jej",
        q: "Tenggat laporan lintas bidang tinggal satu hari lagi, namun rekan dari divisi lain belum mengirim data pendukung karena beban pekerjaannya sedang menumpuk. Sikap paling tepat untuk menjaga jejaring kerja adalah...",
        o: [
          "Langsung melaporkan keterlambatan rekan tersebut kepada pimpinan tinggi agar Anda tidak ikut disalahkan",
          "Menghubungi rekan tersebut dengan santun, menyepakati format data inti yang paling mendesak, dan memantau bersama",
          "Menunggu secara pasif sampai rekan tersebut mengirim data sendiri meskipun batas waktu laporan terlewati",
          "Membuat angka perkiraan sendiri tanpa konfirmasi divisi terkait agar laporan bisa langsung dikirim tepat waktu",
          "Mengirim pesan bernada sindiran di grup kantor supaya rekan tersebut merasa malu dan segera bekerja"
        ],
        a: 1,
        s: [3, 5, 2, 1, 4],
        e: "Skor 5 (B): Jejaring kerja efektif mengutamakan komunikasi asertif, empati, dan solusi kolaboratif (memprioritaskan data inti bersama) tanpa memotong wewenang atau menyudutkan rekan. Opsi D memalsukan data, A/E merusak sinergi, C pasif. Trik Cepat TKP Jejaring Kerja: Dialog santun dulu + cari jalan tengah kolaboratif + jaga integritas data."
      },
      {
        id: "pel",
        q: "Seorang pemohon layanan menyampaikan keluhan dengan nada tinggi di ruang tunggu karena berkasnya belum selesai sesuai estimasi awal, sehingga warga lain mulai merasa tidak nyaman. Sikap paling tepat Anda adalah...",
        o: [
          "Meminta petugas keamanan membawa warga tersebut keluar ruang tunggu agar suasana kembali tenang",
          "Mengajak warga tersebut ke ruang konsultasi, mendengarkan keluhannya dengan tenang, dan memberi kepastian tindak lanjut",
          "Menjelaskan dengan suara lantang di ruang tunggu bahwa keterlambatan disebabkan gangguan sistem pusat",
          "Meminta warga tersebut menulis pengaduan di kotak saran lalu menunggu balasan resmi lewat surat",
          "Mengabaikan keluhannya terlebih dahulu sambil terus melayani antrean berikutnya agar pekerjaan tidak tertunda"
        ],
        a: 1,
        s: [2, 5, 1, 3, 4],
        e: "Skor 5 (B): Menangani komplain di ruang publik butuh de-eskalasi cepat: pisahkan dari keramaian dengan santun agar warga lain nyaman, dengarkan keluhan, dan beri solusi/kepastian. Opsi C memperkeruh suasana, A represif, D birokratis pasif. Trik Cepat TKP Pelayanan Publik: Redam di ruang terpisah + dengarkan + beri kepastian solusi."
      },
      {
        id: "sos",
        q: "Anda baru ditugaskan di daerah dengan adat musyawarah kampung yang kuat. Saat sosialisasi program pemerintah, warga mengusulkan penyesuaian jadwal kegiatan agar tidak berbenturan dengan tradisi lokal setempat. Sikap paling tepat Anda adalah...",
        o: [
          "Tetap memaksakan jadwal dari kantor pusat tanpa perubahan agar seluruh daerah seragam pelaksanaannya",
          "Menghormati usulan adat tersebut dan menyesuaikan jadwal sosialisasi selama target program dan aturan tetap terpenuhi",
          "Menyerahkan seluruh keputusan jadwal dan isi program sepenuhnya kepada tokoh adat tanpa pedoman instansi",
          "Menunda pelaksanaan program sampai tahun anggaran berikutnya agar tidak menimbulkan gesekan dengan warga",
          "Menjalankan sosialisasi hanya bersama perangkat desa tanpa mengundang masyarakat umum yang sibuk tradisi"
        ],
        a: 1,
        s: [2, 5, 3, 1, 4],
        e: "Skor 5 (B): Sosial budaya ASN menuntut kepekaan dan adaptasi terhadap kearifan lokal tanpa mengorbankan tujuan maupun aturan program negara. Opsi A kaku, C lepas kendali aturan, D pasif, E tidak inklusif. Trik Cepat TKP Sosial Budaya: Adaptif adat lokal + tetap jaga target & aturan negara."
      },
      {
        id: "prof",
        q: "Atasan menugaskan Anda menyusun laporan evaluasi mendadak yang harus selesai sore ini, padahal Anda sedang menyelesaikan berkas pelayanan publik yang juga jatuh tempo hari ini. Sikap paling profesional Anda adalah...",
        o: [
          "Langsung meninggalkan berkas pelayanan publik dan hanya mengerjakan tugas mendadak dari atasan",
          "Mengomunikasikan beban prioritas secara objektif ke atasan dan menyusun jadwal penyelesaian keduanya tepat waktu",
          "Menolak tugas mendadak tersebut secara langsung karena tidak tercantum dalam rencana kerja pagi tadi",
          "Mengerjakan kedua tugas seadanya tanpa pemeriksaan ulang agar sama-sama selesai sebelum jam pulang",
          "Meminta rekan lain mengerjakan seluruh berkas pelayanan Anda tanpa melapor kepada pimpinan"
        ],
        a: 1,
        s: [3, 5, 1, 2, 4],
        e: "Skor 5 (B): Profesionalisme berarti transparan soal kapasitas/prioritas, menjaga mutu layanan publik, dan mencari solusi jadwal terukur bersama pimpinan. Opsi A mengorbankan warga, C tidak adaptif, D menurunkan kualitas, E melempar tanggung jawab. Trik Cepat TKP Profesionalisme: Komunikasikan prioritas + atur strategi agar keduanya tuntas berkualitas."
      },
      {
        id: "tik",
        q: "Anda menerima surel resmi yang mengaku dari bagian kepegawaian meminta Anda mengklik tautan dan mengisi NIP serta kata sandi akun ASN untuk pembaruan data cepat. Sikap paling tepat Anda adalah...",
        o: [
          "Segera mengisi NIP dan kata sandi agar data kepegawaian Anda tidak terhapus oleh sistem",
          "Tidak mengklik tautan, memverifikasi keaslian informasi langsung ke bagian kepegawaian, dan melaporkan indikasi phishing",
          "Meneruskan surel tersebut ke grup kantor agar rekan kerja lain ikut mengecek kebenarannya dengan mengklik",
          "Menghapus surel tersebut diam-diam tanpa memberi tahu tim TI meskipun rekan lain berisiko tertipu",
          "Membalas surel tersebut dengan menanyakan identitas pengirim sambil melampirkan tangkapan layar akun Anda"
        ],
        a: 1,
        s: [1, 5, 2, 4, 3],
        e: "Skor 5 (B): Keamanan informasi ASN melarang keras membagikan kata sandi lewat tautan mencurigakan. Langkah terbaik adalah jangan klik, verifikasi ke kanal resmi, dan lapor tim TI agar rekan lain terlindungi. Opsi D lumayan aman (Skor 4) tapi belum melindungi rekan lain. Trik Cepat TKP TIK: Curiga phishing = JANGAN KLIK + verifikasi resmi + lapor tim TI."
      },
      {
        id: "pel",
        q: "Hari Jumat pukul 11.40, tepat 20 menit sebelum jam istirahat salat Jumat, antrean loket catatan sipil masih menyisakan 6 pemohon. Salah satunya adalah seorang ibu dari desa terpencil yang baru tiba setelah menempuh perjalanan perahu 3 jam untuk mengurus akta kelahiran anaknya yang dibutuhkan Senin pagi, namun berkas pengantar RT-nya tertinggal di rumah. Di sisi lain, warga lain di belakangnya mulai mengeluh kepanasan dan mendesak loket segera jalan cepat. Tindakan paling tepat yang Anda ambil sebagai petugas loket adalah...",
        o: [
          "Meminta ibu tersebut pulang dulu melengkapi surat pengantar lalu kembali lagi minggu depan sesuai jadwal antrean",
          "Menjelaskan dengan tenang kekurangan berkas, mengecek apakah pengantar bisa dikirim fotonya via layanan resmi desa, lalu memproses warga lain sambil menunggu",
          "Langsung menerbitkan akta kelahiran tanpa surat pengantar karena merasa kasihan dengan perjalanan jauh ibu tersebut",
          "Menutup loket lebih awal pada pukul 11.45 agar semua warga bisa istirahat dan meminta mereka datang lagi jam 13.30",
          "Meminta rekan di loket sebelah mengambil alih seluruh antrean Anda sementara Anda menelepon kepala desa ibu tersebut"
        ],
        a: 1,
        s: [2, 5, 1, 3, 4],
        e: "Skor 5 (B): Ini dilema klasik TKP BKN: empati vs SOP vs antrean lain. Opsi B dapet semua: tetap ramah, cari jalan keluar legal (cek pengiriman digital resmi desa), nggak melanggar SOP (beda dengan C yang skor 1), dan nggak bikin antrean belakang macet. Opsi E (skor 4) niatnya bagus tapi bikin beban loket sebelah numpuk. Trik Cepat: Cari solusi kreatif yang legal + antrean lain tetap jalan!"
      },
      {
        id: "jej",
        q: "Anda ditugaskan menjadi koordinator penyusunan dashboard data bantuan sosial yang menggabungkan data dari tiga dinas berbeda dalam waktu lima hari kerja. Pada hari kedua, perwakilan dari Dinas B belum mengirim data dan saat dihubungi justru menyinggung bahwa format tabel yang Anda kirim terlalu rumit serta menambah beban stafnya yang sedang sibuk audit. Sementara itu, atasan Anda meminta progres awal dipresentasikan besok pagi. Langkah paling efektif yang Anda lakukan adalah...",
        o: [
          "Melaporkan sikap kurang kooperatif perwakilan Dinas B kepada pimpinan agar segera diberikan teguran dinas",
          "Mengajak perwakilan Dinas B berdiskusi singkat 15 menit, menyederhanakan kolom wajib dulu, dan menawarkan bantuan teknis penyesuaian format",
          "Menyusun dashboard sementara hanya dari dua dinas lain lalu memberi catatan merah besar bahwa Dinas B menghambat proyek",
          "Meminta data mentah seadanya dari Dinas B tanpa koordinasi ulang lalu mengolah asumsi kolom kosong sendiri agar besok siap",
          "Mengirim ulang panduan format yang sama lewat surat resmi sambil menekankan batas waktu ketat dari pimpinan"
        ],
        a: 1,
        s: [2, 5, 3, 1, 4],
        e: "Skor 5 (B): Jejaring lintas dinas sering mentok di ego dan beban kerja. Opsi B langsung turun tangan cari titik tengah: diskusi singkat, pangkas dulu ke kolom paling penting buat presentasi besok, dan bantu teknisnya. Opsi E (skor 4) rapi secara surat tapi nggak nyelesain keluhan 'format rumit'; Opsi D (skor 1) nekat bikin asumsi data bansos. Trik Cepat: Beda instansi macet = ajak ngobrol singkat + sederhanakan target + bantu teknis!"
      },
      {
        id: "sos",
        q: "Anda baru dipindahtugaskan ke kantor pelayanan di daerah yang mayoritas warganya menggunakan bahasa daerah dalam percakapan sehari-hari. Saat melayani seorang warga sepuh yang kesulitan menjelaskan keperluannya dalam bahasa Indonesia, beberapa warga di antrean mulai berbisik karena merasa pelayanan berjalan lambat. Anda sendiri baru mengerti sedikit kosakata bahasa daerah setempat. Sikap paling tepat yang Anda tunjukkan adalah...",
        o: [
          "Meminta warga sepuh tersebut membawa anggota keluarga yang fasih berbahasa Indonesia lalu mengantre ulang besok",
          "Tetap tersenyum sabar, meminta bantuan rekan lokal di kantor untuk menerjemahkan agar maksudnya akurat, dan tetap menjaga ritme antrean",
          "Menebak-nebak sendiri maksud warga tersebut berdasarkan berkas yang dibawa agar antrean cepat bergerak",
          "Menjelaskan kepada antrean bahwa bahasa resmi pelayanan negara adalah bahasa Indonesia sehingga warga harus menyesuaikan",
          "Meminta warga di antrean belakang untuk membantu menerjemahkan data pribadi warga sepuh tersebut di depan loket"
        ],
        a: 1,
        s: [2, 5, 1, 3, 4],
        e: "Skor 5 (B): Adaptif budaya + jaga akurasi + jaga privasi data warga. Minta bantuan rekan kantor yang paham bahasa daerah bikin layanan tepat tanpa melanggar privasi (beda dengan Opsi E skor 4 yang melibatkan orang asing di antrean terhadap data pribadi warga). Opsi C (skor 1) bahaya salah input data. Trik Cepat: Kendala bahasa lokal = tetap ramah + libatkan rekan internal yang paham + jaga privasi!"
      },
      {
        id: "tik",
        q: "Unit kerja Anda baru menerapkan sistem tanda tangan elektronik (TTE) dan arsip cloud untuk menggantikan berkas kertas. Dua pegawai senior di tim Anda tampak cemas dan diam-diam masih mencetak semua dokumen lalu meminta staf muda mengunggahkannya setiap sore karena takut salah klik dan menghapus data penting. Akibatnya, beban staf muda menumpuk dan pemborosan kertas tetap terjadi. Sebagai rekan satu tim yang cukup mahir memakai sistem baru tersebut, langkah terbaik Anda adalah...",
        o: [
          "Melaporkan kebiasaan dua pegawai senior tersebut ke kepala bagian agar diberi peringatan tertulis karena boros kertas",
          "Menawarkan sesi pendampingan santai 20 menit dengan panduan langkah bergambar dan mendampingi mereka mencoba langsung sampai percaya diri",
          "Tetap membantu mengunggahkan berkas mereka setiap sore sebagai bentuk rasa hormat kepada pegawai yang lebih senior",
          "Membiarkan mereka memakai cara manual sampai masa pensiun tiba agar tidak menimbulkan ketegangan di ruangan",
          "Mengirimkan tautan video tutorial berdurasi dua jam di grup kerja dan meminta mereka mempelajarinya sendiri di rumah"
        ],
        a: 1,
        s: [2, 5, 3, 1, 4],
        e: "Skor 5 (B): Ciri khas soal TKP TIK + rekan gaptek: JANGAN dikerjain terus-terusan (Opsi C skor 3 bikin ketergantungan) dan JANGAN langsung dilaporin/dibiarkan. Ajak latihan bareng pelan-pelan pakai panduan simpel sampai mereka mandiri! Opsi E (skor 4) niatnya bantu tapi video 2 jam terlalu berat buat pegawai yang sedang cemas. Trik Cepat: Rekan gagap teknologi = dampingi praktik langsung sampai mandiri!"
      },
      {
        id: "prof",
        q: "Anda sedang cuti tahunan bersama keluarga di luar kota selama tiga hari dan sudah menyerahkan seluruh berkas serah terima tugas kepada rekan pengganti sebelum berangkat. Pada hari kedua cuti, rekan pengganti menghubungi Anda dengan panik karena ada satu berkas lampiran kontrak penting yang ternyata belum ikut tersalin ke folder bersama dan dibutuhkan untuk rapat pimpinan dua jam lagi. Kebetulan salinan cadangannya ada di laptop kerja yang Anda bawa. Sikap paling profesional Anda adalah...",
        o: [
          "Mematikan notifikasi ponsel kerja karena Anda sedang dalam masa cuti resmi dan seluruh tugas sudah diserahterimakan",
          "Meluangkan waktu sejenak untuk segera mengirim berkas lampiran tersebut via kanal resmi kantor lalu kembali melanjutkan waktu bersama keluarga",
          "Meminta rekan pengganti menunda rapat pimpinan sampai Anda pulang cuti dua hari lagi agar tidak ada kesalahan dokumen",
          "Meminta rekan pengganti membuat ulang lampiran perkiraan sendiri berdasarkan kontrak tahun lalu supaya cepat selesai",
          "Menjelaskan secara panjang lebar lewat telepon bahwa kelalaian tersebut bukan tanggung jawab Anda lagi karena sudah cuti"
        ],
        a: 1,
        s: [2, 5, 3, 1, 4],
        e: "Skor 5 (B): Profesionalisme berarti tetap bertanggung jawab menuntaskan celah serah terima dari sisi kita seimbang: kirim berkasnya sebentar lewat kanal resmi (cuma 5 menit), rapat pimpinan aman, lalu lanjut cuti dengan tenang. Opsi D (skor 1) fatal karena nyuruh bikin data perkiraan di kontrak! Opsi A/E terlalu kaku saat kesalahan kecil berasal dari berkas yang lupa tersalin. Trik Cepat: Ada kendala darurat kecil saat cuti & solusinya di tangan kita = bantu cepat via kanal resmi, lalu lanjut istirahat!"
      },
      {
        id: "pel",
        q: "Di mal pelayanan publik, seorang pelaku UMKM datang menanyakan mengapa pengajuan izin usahanya berstatus revisi di sistem OSS, padahal menurutnya seluruh dokumen sudah diunggah lengkap pekan lalu. Setelah Anda telusuri, ternyata ada satu lampiran denah lokasi yang format berkasnya tidak terbaca sistem. Di saat bersamaan, beberapa pemohon lain juga sedang menunggu giliran konsultasi di ruang tunggu. Langkah pelayanan publik paling tepat sesuai Kepmen PANRB 674/2026 adalah...",
        o: [
          "Menjelaskan letak kendala format berkas secara runtut, membantunya mengonversi dan mengunggah ulang di loket pendampingan, lalu memastikan statusnya berubah terverifikasi",
          "Menjelaskan secara ramah bagian lampiran yang belum terbaca sistem dan menyerahkan lembar panduan tertulis agar ia dapat mengunggah ulang dari rumah",
          "Mencatat nomor tiket pengajuannya lalu menjadwalkan sesi konsultasi teknis lanjutan keesokan pagi supaya antrean pemohon lain tetap bergerak cepat",
          "Mengarahkan pemohon menghubungi pusat bantuan daring sistem OSS melalui saluran telepon resmi agar mendapatkan penanganan dari tim teknis pusat",
          "Meminta pemohon mencetak seluruh dokumen fisiknya terlebih dahulu untuk diverifikasi ulang secara manual oleh petugas verifikator di ruang belakang"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Kelima opsi terdengar sopan, tapi cek ketuntasannya! Opsi A langsung beresin akar kendalanya di tempat (first-contact resolution) tanpa nyuruh warga bolak-balik. Opsi B (skor 4) ramah dan informatif tapi masih membebani warga ulang di rumah; C (skor 3) menunda ke besok; D (skor 2) lempar ke pusat; E (skor 1) bikin birokrasi manual berbelit."
      },
      {
        id: "jej",
        q: "Anda mewakili bidang perencanaan dalam rapat sinkronisasi program lintas instansi daerah untuk menurunkan angka stunting. Di tengah rapat, perwakilan dinas kesehatan dan dinas sosial berbeda pendapat mengenai indikator penerima manfaat yang harus dijadikan acuan utama sehingga diskusi mulai berjalan buntu, padahal berita acara kesepakatan harus ditandatangani hari itu juga. Peran jejaring kerja paling konstruktif yang dapat Anda lakukan adalah...",
        o: [
          "Mengusulkan pemetaan irisan indikator yang sama-sama disepakati kedua dinas sebagai dasar awal lalu menyusun mekanisme verifikasi lapangan bersama untuk poin yang berbeda",
          "Mendengarkan seluruh argumen kedua dinas secara saksama lalu mengusulkan pemungutan suara terbuka di antara peserta rapat agar keputusan segera diperoleh",
          "Mencatat seluruh poin perbedaan kedua dinas secara objektif dalam notula rapat lalu menyerahkan keputusan finalnya kepada pimpinan daerah setelah rapat selesai",
          "Mengajak kedua perwakilan beristirahat sejenak selama lima belas menit sambil berharap suasana mereda sehingga masing-masing pihak bersedia melunakkan sikapnya",
          "Mengusulkan agar masing-masing dinas tetap menjalankan program dengan indikator sendiri terlebih dahulu sambil dievaluasi kembali pada triwulan berikutnya"
        ],
        a: 0,
        s: [5, 3, 4, 2, 1],
        e: "Skor 5 (A): Semua opsi tampak diplomatis, bedakan dampaknya! Opsi A nyatuin titik temu nyata + bikin langkah verifikasi bersama biar berita acara kelar hari ini. Opsi C (skor 4) rapi secara administrasi tapi nunda keputusan; B (skor 3) voting bisa bikin satu pihak merasa kalah; D (skor 2) cuma jeda tanpa solusi; E (skor 1) malah jalan sendiri-sendiri (ego sektoral)."
      },
      {
        id: "sos",
        q: "Instansi Anda membuka layanan kesehatan keliling di wilayah kepulauan yang masyarakatnya memiliki beragam keyakinan dan kebiasaan lokal. Saat sosialisasi jadwal imunisasi anak, beberapa tokoh adat menyampaikan kekhawatiran sebagian warga terhadap prosedur medis modern karena kurangnya informasi yang mereka pahami. Sebagai ASN yang bertugas sebagai perekat bangsa di lapangan, pendekatan sosial budaya yang paling tepat adalah...",
        o: [
          "Berdialog hangat bersama tokoh adat dan tokoh agama setempat untuk mendengarkan kekhawatiran warga, lalu menjelaskan manfaat medisnya dengan bahasa sederhana yang mudah diterima",
          "Membagikan brosur resmi dari kementerian kesehatan yang memuat data ilmiah lengkap agar warga dapat membaca sendiri jaminan keamanan program imunisasi tersebut",
          "Menjelaskan secara tegas bahwa program imunisasi merupakan kebijakan nasional yang telah melalui uji klinis sehingga seluruh warga diimbau mengikutinya sesuai jadwal",
          "Memfokuskan layanan imunisasi kepada keluarga yang sudah bersedia terlebih dahulu sambil menunggu warga lainnya tertarik setelah melihat hasilnya secara langsung",
          "Melaporkan adanya resistensi warga tersebut kepada pemerintah kecamatan agar penjadwalan ulang kegiatan dikoordinasikan melalui aparat keamanan wilayah"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Kunci Sosial Budaya Kepmen 674/2026 = dialog partisipatif + hormati tokoh lokal + edukasi yang membumi. Opsi B (skor 4) bagus tapi komunikasi satu arah (brosur kurang menjawab keresahan); C (skor 3) terlalu normatif/kaku; D (skor 2) kurang menjangkau semua kelompok; E (skor 1) pendekatan keamanan untuk isu edukasi malah bikin jarak."
      },
      {
        id: "tik",
        q: "Bidang Anda baru saja beralih menggunakan platform kolaborasi awan resmi pemerintah untuk menyusun laporan anggaran triwulanan secara bersamaan. Menjelang tenggat pengiriman, Anda melihat salah satu rekan masih mengedit versi berkas lama di komputernya sendiri lalu mengirimkannya lewat aplikasi pesan singkat karena khawatir format tabel berubah di platform awan. Sikap adaptasi TIK paling tepat yang Anda ambil adalah...",
        o: [
          "Menghubunginya dengan ramah untuk menyinkronkan revisinya ke dokumen awan resmi, lalu menunjukkan cara menjaga format tabel agar tidak bergeser saat diedit bersama",
          "Memasukkan hasil revisi dari berkas yang ia kirim ke dokumen awan resmi terlebih dahulu supaya laporan segera rampung sesuai tenggat yang ditetapkan",
          "Mengingatkannya melalui pesan pribadi mengenai surat edaran kantor yang mewajibkan seluruh penyuntingan dilakukan langsung pada platform awan resmi",
          "Menyimpan kedua versi berkas tersebut dalam folder terpisah sementara waktu untuk dibandingkan kembali bersama ketua tim setelah jam rapat selesai",
          "Mengirimkan tautan dokumen panduan penggunaan platform kolaborasi awan resmi agar ia dapat mempelajarinya secara mandiri sebelum periode laporan berikutnya"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Opsi A menggabungkan 2 hal penting: beresin sinkronisasi data sekarang DAN ajarin triknya biar next time rekan nggak takut format berantakan lagi. Opsi B (skor 4) cepat selesai tapi rekan tetap nggak belajar; C (skor 3) cuma ingetin aturan tanpa bantu teknis; D (skor 2) malah bikin duplikasi versi; E (skor 1) nunda solusi padahal tenggat sudah mepet."
      },
      {
        id: "prof",
        q: "Anda sedang menyusun kajian kebijakan strategis yang menjadi indikator kinerja utama unit kerja dengan tenggat akhir pekan ini. Pada Rabu siang, pimpinan meminta bantuan Anda mendampingi tim tamu dari instansi pusat selama satu hari penuh pada hari Kamis karena petugas protokol utama sedang sakit mendadak. Sikap profesionalisme paling tepat yang Anda tunjukkan adalah...",
        o: [
          "Menyanggupi penugasan pendampingan tamu dengan baik sambil memetakan ulang jadwal penyelesaian kajian serta berkoordinasi dengan tim agar kedua agenda tuntas tepat waktu",
          "Menyampaikan kondisi tenggat kajian secara terbuka kepada pimpinan lalu meminta penyesuaian batas waktu pengumpulan kajian selama satu hari kerja",
          "Menerima tugas pendampingan tamu pada hari Kamis lalu merencanakan penyelesaian sisa kajian secara mandiri di akhir pekan tanpa merepotkan rekan tim",
          "Menyarankan kepada pimpinan agar menunjuk pegawai lain yang beban tugas mingguannya lebih ringan supaya fokus penyelesaian kajian strategis tetap terjaga",
          "Meminta izin membagi waktu pada hari Kamis dengan mendampingi tamu setengah hari pertama lalu kembali mengerjakan kajian strategis pada setengah hari berikutnya"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Profesionalisme ASN modern menuntut fleksibilitas saat ada situasi darurat organisasi TANPA mengorbankan target utama, caranya lewat manajemen waktu & koordinasi tim. Opsi B (skor 4) komunikatif dan jujur tapi langsung minta undur tenggat; C (skor 3) kerja sendiri tanpa koordinasi; D (skor 2) terkesan menghindar; E (skor 1) bikin pendampingan tamu setengah-setengah."
      },
      {
        id: "anti",
        q: "Dalam sebuah forum pelatihan lintas unit kerja, salah satu peserta dari luar unit Anda berulang kali menyelipkan narasi yang mempertanyakan relevansi Pancasila sebagai dasar negara dan mengajak peserta lain bergabung ke kelompok kajian tertutup di luar instansi. Suasana diskusi mulai canggung karena beberapa peserta merasa tidak nyaman namun ragu menyela. Langkah pencegahan radikalisme paling tepat yang Anda lakukan adalah...",
        o: [
          "Mengembalikan arah diskusi ke tujuan pelatihan secara tenang berbasis nilai kebangsaan, tidak mengikuti ajakan tersebut, dan melaporkan temuan itu melalui kanal resmi penyelenggara/PPK",
          "Mengajak peserta yang merasa tidak nyaman untuk tetap fokus pada materi pelatihan sambil mencatat isi pernyataan tersebut sebagai bahan diskusi pribadi dengan atasan setelah acara",
          "Menyampaikan sanggahan singkat bahwa forum pelatihan bukan tempat membahas pandangan ideologis di luar materi lalu menyerahkan pengaturan jalannya diskusi kepada moderator",
          "Mendekati peserta tersebut secara personal saat jam istirahat untuk menanyakan latar belakang pemikirannya tanpa perlu melibatkan pihak penyelenggara pelatihan",
          "Memilih menjaga ketenangan forum dengan tidak menanggapi pernyataannya agar pelatihan tetap selesai tepat waktu sesuai susunan acara yang telah ditetapkan"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Dalam Kepmen PANRB 674/2026 (Anti Radikalisme), respons terbaik menggabungkan ketenangan menjaga ruang publik (counter-narasi santun), menolak ajakan jaringan tertutup, DAN melapor lewat jalur resmi penyelenggara/PPK agar terdeteksi dini. Opsi B (skor 4) bagus tapi belum meredam forum saat itu; C (skor 3) belum ada langkah pelaporan dini; D (skor 2) berisiko tanpa kanal resmi; E (skor 1) membiarkan paham anti-Pancasila berkembang di forum ASN."
      },
      {
        id: "pel",
        q: "Di loket pencatatan sipil yang sedang ramai, datang seorang warga penyandang tuli yang hendak mengurus pembaruan Kartu Keluarga karena ada anggota keluarga baru. Ia tampak kesulitan menangkap penjelasan lisan Anda, sementara warga di belakang mulai gelisah melihat antrean melambat. Tindakan pelayanan yang paling tepat Anda lakukan adalah...",
        o: [
          "Menyiapkan papan tulis kecil atau catatan teks di layar untuk memandu syaratnya dengan sabar sampai berkas selesai diproses",
          "Meminta bantuan rekan petugas yang lebih senior di ruang belakang untuk menemui warga tersebut sambil memanggil nomor antrean selanjutnya",
          "Menyerahkan brosur persyaratan lengkap beserta nomor layanan pesan singkat resmi kantor agar ia dapat membacanya perlahan di kursi tunggu",
          "Berbicara lebih pelan dengan gerakan bibir yang diperjelas agar warga tersebut dapat menangkap maksud penjelasan tanpa perlu menulis ulang",
          "Menyarankan warga tersebut datang kembali bersama pendamping keluarga yang bisa menerjemahkan agar proses pengisian formulir berjalan lebih cepat"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Pelayanan inklusif langsung menyesuaikan cara komunikasi (tulisan/visual) supaya warga tuli terlayani tuntas saat itu juga tanpa disuruh pulang. Opsi B (skor 4) membantu tapi memindahkan tanggung jawab; C (skor 3) kurang langsung; D (skor 2) berisiko salah paham; E (skor 1) membebani warga bolak-balik."
      },
      {
        id: "pel",
        q: "Sebuah layanan perizinan daring instansi Anda mendapat ulasan bintang satu dan keluhan panjang di kanal pengaduan publik karena warga merasa balasan pesan otomatis tidak menjawab pertanyaannya soal syarat teknis. Anda ditugaskan sebagai admin layanan hari itu. Langkah paling tepat yang Anda ambil adalah...",
        o: [
          "Menghubungi pemohon lewat kanal resmi untuk menjawab detail teknisnya lalu memperbarui daftar jawaban umum di sistem",
          "Membalas komentarnya di kanal pengaduan publik dengan permohonan maaf resmi sekaligus menautkan dokumen peraturan teknis perizinan yang berlaku",
          "Meneruskan tangkapan layar ulasan tersebut kepada kepala seksi pelayanan agar dibahas pada rapat evaluasi bulanan bersama tim pengembang",
          "Menjelaskan secara sopan bahwa pesan otomatis memang dipakai untuk menyaring antrean awal sebelum pemohon memilih menu konsultasi petugas",
          "Menyimpan data pengaduan tersebut dalam rekap mingguan terlebih dahulu untuk melihat apakah pemohon lain juga mengalami kendala yang sama"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Bereskan masalah pemohonnya langsung lewat jawaban spesifik DAN perbaiki FAQ sistemnya biar nggak kejadian lagi ke warga lain. Opsi B (skor 4) ramah tapi belum tentu menjawab detail kasusnya; C (skor 3) nunggu rapat bulanan terlalu lama; D (skor 2) terkesan membela sistem; E (skor 1) pasif menunda."
      },
      {
        id: "pel",
        q: "Menjelang batas akhir pelaporan pajak daerah, antrean di aula pelayanan membeludak hingga keluar ruangan karena banyak wajib pajak baru datang di hari terakhir. Sebagai koordinator lapangan, Anda melihat sebagian warga berdiri kebingungan mencari loket yang sesuai jenis layanannya. Langkah paling tepat Anda adalah...",
        o: [
          "Menempatkan petugas pemandu di pintu masuk untuk memilah berkas lebih awal, memasang penunjuk loket jelas, dan mengatur kursi prioritas",
          "Membuka satu meja informasi tambahan di bagian depan aula agar warga yang kebingungan dapat bertanya langsung sebelum mengambil nomor antrean",
          "Mengumumkan alur pelayanan secara berkala melalui pengeras suara aula supaya seluruh wajib pajak mengetahui urutan loket yang harus dituju",
          "Meminta petugas loket mempercepat waktu verifikasi tiap berkas agar panjang antrean di luar ruangan dapat segera berkurang secara bertahap",
          "Membagikan nomor antrean khusus untuk hari berikutnya bagi warga yang baru tiba menjelang sore agar kepadatan ruangan tetap terkendali"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Mengurai antrean efektif dimulai dari hulu: pilah berkas di pintu masuk, pasang penunjuk jelas, dan sediakan tempat duduk prioritas. Opsi B (skor 4) bagus tapi belum memilah berkas di awal; C (skor 3) pengumuman suara sering kurang jelas di ruang ramai; D (skor 2) berisiko verifikasi kurang teliti; E (skor 1) mengecewakan warga di hari tenggat."
      },
      {
        id: "jej",
        q: "Anda bergabung dalam tim satuan tugas lintas generasi untuk merancang kampanye layanan publik digital. Anggota muda mengusulkan konten video pendek yang dinamis, sedangkan anggota senior menilai format surat edaran dan sosialisasi tatap muka jauh lebih formal dan terukur. Diskusi mulai memanas. Peran terbaik Anda adalah...",
        o: [
          "Mengusulkan strategi gabungan: video pendek bagi warga muda dan sosialisasi tatap muka bagi kelompok yang nyaman luring",
          "Mengajak kedua pihak memaparkan data jangkauan dari masing-masing metode lalu meminta ketua tim menentukan satu jalur yang paling efisien",
          "Mencatat kelebihan dan kekurangan kedua usulan tersebut dalam matriks perbandingan untuk dibahas kembali pada pertemuan tim pekan depan",
          "Menyarankan agar tim mencoba format video pendek lebih dahulu sebagai uji coba terbatas di satu kecamatan sebelum diputuskan secara penuh",
          "Mendukung format surat edaran resmi terlebih dahulu karena sesuai kebiasaan instansi, sambil menyiapkan rencana konten digital di tahap akhir"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Kolaborasi lintas generasi paling kuat ketika menggabungkan keunggulan kedua cara sesuai segmen warga, bukan mempertentangkannya. Opsi B (skor 4) objektif tapi masih mengarah ke memilih salah satu; C (skor 3) menunda keputusan; D dan E condong memihak satu sisi."
      },
      {
        id: "jej",
        q: "Dalam rapat penyusunan anggaran kegiatan bersama tiga bidang lain, usulan program bidang Anda dipangkas cukup besar karena prioritas pimpinan bergeser ke penanganan banjir darurat di wilayah selatan. Beberapa rekan di bidang Anda tampak kecewa dan ingin mempertahankan seluruh pos kegiatan awal. Sikap jejaring kerja paling tepat Anda adalah...",
        o: [
          "Menerima penyesuaian prioritas organisasi, menyaring ulang kegiatan bidang yang paling berdampak, dan menawarkan dukungan data untuk tim banjir",
          "Menyampaikan secara terbuka kegiatan inti bidang yang tetap perlu berjalan lalu berdiskusi dengan bagian keuangan mencari skema penyesuaian",
          "Meminta waktu tambahan dua hari kepada pimpinan rapat untuk menyusun ulang rincian anggaran bidang bersama seluruh anggota tim internal",
          "Menyetujui pemangkasan tersebut dalam rapat sambil mengusulkan agar kekurangan anggaran bidang diprioritaskan kembali pada perubahan anggaran mendatang",
          "Mengusulkan pemangkasan dilakukan merata dengan persentase yang sama di seluruh bidang agar tidak ada unit yang merasa dirugikan sendiri"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Menaruh kepentingan publik dan tujuan organisasi di atas ego bidang, tetap cerdas memprioritaskan kegiatan inti, sekaligus ikut bantu tim darurat. Opsi B (skor 4) konstruktif tapi masih fokus ke bidang sendiri; C (skor 3) minta tunda; D (skor 2) pasif menunggu; E (skor 1) mengabaikan urgensi bencana."
      },
      {
        id: "jej",
        q: "Pemerintah kabupaten sedang mengintegrasikan data penerima beasiswa dari seluruh desa ke portal dinas pendidikan. Namun, beberapa operator desa mengeluh kesulitan menyamakan format kolom karena perangkat komputer mereka berbeda versi. Sebagai penanggung jawab integrasi di dinas, tindakan paling efektif Anda adalah...",
        o: [
          "Menyiapkan templat sederhana yang kompatibel di semua versi, membuka grup bantuan cepat, dan memandu operator desa yang masih terkendala",
          "Mengadakan sesi bimbingan teknis daring selama satu jam bagi seluruh operator desa untuk menjelaskan langkah pengisian kolom satu per satu",
          "Mengirimkan berkas contoh yang sudah terisi benar beserta catatan kesalahan umum agar operator desa dapat menyesuaikan datanya secara mandiri",
          "Meminta staf di dinas membantu merapikan format berkas mentah yang dikirim dari desa tertentu agar jadwal integrasi data tetap tepat waktu",
          "Memperpanjang batas waktu pengumpulan data desa selama lima hari kerja agar para operator memiliki waktu cukup menyesuaikan perangkatnya"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Beresin akar kendalanya (templat kompatibel lintas versi) + buka saluran bantu cepat biar operator desa makin mandiri dan data masuk rapi. Opsi B (skor 4) bagus tapi belum mengatasi beda versi perangkat; C (skor 3) satu arah; D (skor 2) bikin ketergantungan; E (skor 1) cuma mundurin tenggat tanpa solusi teknis."
      },
      {
        id: "sos",
        q: "Tim Anda yang beranggotakan pegawai lintas agama sedang mengerjakan target audit lapangan di luar kota bertepatan dengan bulan puasa. Sebagian rekan menjalankan ibadah puasa, sementara sebagian lainnya tidak berpuasa dan membutuhkan makan siang tepat waktu agar tetap bugar. Sikap sosial budaya paling tepat Anda adalah...",
        o: [
          "Mengatur jadwal istirahat yang nyaman bagi semua, saling menghormati kebutuhan ibadah maupun makan siang, dan menjaga kekompakan target tim",
          "Menanyakan langsung preferensi rekan yang berpuasa agar anggota lain mengetahui apakah mereka nyaman bila tetap makan bersama di ruang istirahat",
          "Mengusulkan agar seluruh rapat lapangan dipadatkan pada pagi hari sehingga sore hari seluruh anggota tim bisa lebih cepat beristirahat di penginapan",
          "Menyarankan rekan yang tidak berpuasa mencari tempat makan agak jauh dari lokasi kerja agar tidak mengganggu kekhusyukan rekan lainnya",
          "Menjalankan jadwal kerja seperti bulan biasa tanpa perubahan khusus karena seluruh anggota tim dianggap sudah memahami rutinitas kerja lapangan"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Toleransi aktif = sama-sama nyaman, menghargai yang berpuasa sekaligus menjaga hak makan rekan lain tanpa bikin canggung, target tim tetap aman. Opsi B (skor 4) sopan dan komunikatif; C (skor 3) cukup membantu ritme; D (skor 2) malah memisahkan tim; E (skor 1) kurang peka situasi."
      },
      {
        id: "sos",
        q: "Anda menerima kunjungan studi banding dari perwakilan pemerintah daerah luar pulau di kantor pusat. Saat jamuan penyambutan, Anda melihat seorang tamu tampak ragu menyentuh hidangan karena belum yakin apakah menu tersebut sesuai pantangan makanan keyakinannya. Sikap paling tepat yang Anda lakukan adalah...",
        o: [
          "Menghampiri tamu tersebut dengan ramah, menjelaskan bahan tiap hidangan secara jujur, dan segera menyiapkan alternatif menu yang aman baginya",
          "Meminta panitia konsumsi memasang label keterangan bahan dan status halal di depan setiap meja saji agar seluruh tamu merasa lebih tenang",
          "Menanyakan langsung kepada tamu tersebut jenis makanan yang biasa ia konsumsi lalu menunjukkan beberapa pilihan buah atau minuman yang tersedia",
          "Menyampaikan permohonan maaf kepada tamu tersebut atas kurang lengkapnya informasi menu lalu mencatatnya sebagai bahan evaluasi acara berikutnya",
          "Mempersilakan tamu tersebut memilih hidangan lain yang terlihat aman sambil meyakinkannya bahwa katering kantor sudah biasa melayani tamu resmi"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Peka, ramah, jujur soal komposisi makanan, dan langsung kasih alternatif aman saat itu juga. Opsi B (skor 4) bagus untuk seluruh tamu tapi butuh waktu pasang; C (skor 3) membantu sebagian; D (skor 2) cuma minta maaf; E (skor 1) kurang memastikan keamanan keyakinan tamu."
      },
      {
        id: "sos",
        q: "Di lingkungan kerja baru Anda, terdapat kebiasaan warga sekitar kantor menggelar kerja bakti rutin setiap hari Minggu pagi yang kadang berdekatan dengan akses parkir instansi. Sebagai pegawai baru yang ditugaskan membina hubungan masyarakat, sikap terbaik Anda adalah...",
        o: [
          "Ikut berpartisipasi dalam kerja bakti warga sambil berkoordinasi santun soal akses parkir bila ada kegiatan dinas",
          "Menyampaikan salam perkenalan kepada ketua lingkungan setempat dan menyediakan minuman ringan bagi warga yang sedang bekerja bakti",
          "Memasang papan informasi jadwal kegiatan dinas akhir pekan di gerbang kantor agar warga mengetahui waktu penggunaan area parkir instansi",
          "Berkoordinasi dengan petugas keamanan kantor untuk membantu mengatur lalu lintas kendaraan warga selama kegiatan kerja bakti berlangsung",
          "Menyerahkan sepenuhnya pengaturan hubungan dengan lingkungan sekitar kepada bagian rumah tangga kantor yang lebih lama mengenal warga"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Membaur aktif dengan warga sekitar sambil tetap menjaga koordinasi operasional kantor secara santun. Opsi B (skor 4) ramah dan membangun kedekatan; C (skor 3) informatif tapi agak kaku; D (skor 2) belum terlibat langsung; E (skor 1) melempar peran."
      },
      {
        id: "tik",
        q: "Instansi Anda mewajibkan pengisian laporan kinerja harian melalui aplikasi e-Kinerja versi terbaru mulai bulan ini. Pada minggu pertama, sistem sempat melambat di jam pulang kerja sehingga beberapa rekan memilih menunda pengisian sampai akhir bulan. Sikap adaptif TIK yang paling tepat Anda lakukan adalah...",
        o: [
          "Membiasakan mengisi catatan kinerja di jam longgar sebelum pulang, mencatat kendala waktu sistem melambat, dan melaporkannya ke tim TI",
          "Tetap mengisi laporan harian pada malam hari dari rumah saat beban server sudah lebih ringan agar catatan kinerja harian tidak terlewat",
          "Membuat catatan harian sementara di berkas komputer pribadi lalu memindahkannya ke aplikasi e-Kinerja setiap akhir pekan saat sistem lancar",
          "Mengusulkan kepada pimpinan unit agar kewajiban pengisian harian ditunda sementara sampai tim TI memastikan kapasitas server benar-benar stabil",
          "Menunggu pengumuman pembaruan aplikasi dari bagian kepegawaian agar tidak mengalami kegagalan simpan data saat jam sibuk kantor"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Tetap disiplin isi harian dengan cari jam sepi di waktu kerja PLUS kasih umpan balik konkret ke tim TI supaya server bisa dioptimalkan. Opsi B (skor 4) disiplin tapi belum bantu perbaikan sistem; C (skor 3) jadi kerja dua kali; D (skor 2) minta tunda kebijakan; E (skor 1) pasif menunda."
      },
      {
        id: "tik",
        q: "Saat Anda sedang dinas luar kota, seorang rekan satu tim menelepon meminta nama pengguna dan kata sandi akun portal verifikasi Anda karena ada satu berkas mendesak yang perlu disetujui sore itu juga. Ia berjanji akan langsung keluar dari akun setelah selesai. Tindakan keamanan informasi paling tepat Anda adalah...",
        o: [
          "Menolak membagikan kata sandi dengan santun, lalu masuk sendiri lewat perangkat aman atau mengarahkan pengalihan persetujuan resmi ke atasan",
          "Menjelaskan bahwa aturan keamanan melarang berbagi akun, lalu meminta rekan tersebut menunggu hingga Anda kembali ke kantor keesokan pagi",
          "Meminta rekan tersebut mengirimkan seluruh rincian berkas lewat pesan dinas agar Anda dapat memverifikasinya lebih dulu sebelum memberi arahan",
          "Menyarankan rekan tersebut menghubungi admin sistem untuk meminta izin akses sementara atas nama akunnya sendiri sesuai prosedur instansi",
          "Memberikan akses sementara dengan syarat Anda langsung mengganti kata sandi akun begitu rekan tersebut selesai menyetujui berkas mendesak"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Prinsip keamanan akun ASN: kata sandi TIDAK BOLEH dibagi ke siapa pun (Opsi E = skor 1, fatal!). Opsi A tegas jaga kredensial sekaligus tetap kasih solusi cepat lewat akses sendiri yang aman atau delegasi resmi atasan. Opsi D (skor 4) sesuai prosedur tapi bisa lebih lambat; C (skor 3) membantu sebagian; B (skor 2) menunda berkas mendesak."
      },
      {
        id: "tik",
        q: "Bidang Anda diminta memublikasikan data statistik penerima bantuan pendidikan di portal data terbuka daerah agar publik bisa memantau transparansi anggaran. Saat memeriksa tabel draf sebelum diunggah, Anda melihat kolom alamat lengkap rumah dan nomor telepon pribadi siswa masih tercantum. Langkah paling tepat Anda adalah...",
        o: [
          "Menyaring dan menyamarkan data pribadi sensitif menjadi rekap agregat per wilayah sesuai UU PDP sebelum mengunggahnya ke portal publik",
          "Menunda pengunggahan berkas tersebut dan mengembalikannya ke tim penyusun data untuk dibersihkan sesuai standar keterbukaan informasi",
          "Mengonsultasikan daftar kolom yang boleh dibuka kepada pejabat pengelola informasi dan dokumentasi (PPID) sebelum mengambil keputusan unggah",
          "Menghapus kolom nomor telepon siswa terlebih dahulu lalu tetap menampilkan nama sekolah dan alamat kecamatan agar data tetap transparan",
          "Mengunggah tabel sesuai draf yang diterima karena publikasi daftar penerima bantuan memang bertujuan untuk keterbukaan pengawasan masyarakat"
        ],
        a: 0,
        s: [5, 3, 4, 2, 1],
        e: "Skor 5 (A): Transparansi publik harus tetap tunduk pada perlindungan data pribadi (UU PDP). Opsi A langsung merapikan ke data agregat/teranonimisasi yang aman sebelum tayang. Opsi C (skor 4) hati-hati dengan konsultasi PPID; B (skor 3) membalikkan ke tim tanpa bantu selesaikan; D (skor 2) belum aman penuh; E (skor 1) membocorkan data pribadi anak."
      },
      {
        id: "prof",
        q: "Anda baru menyadari telah salah mencantumkan satu lampiran tabel anggaran pada surat dinas elektronik yang sudah terlanjur terkirim ke instansi mitra sepuluh menit lalu. Kesalahan tersebut belum disadari oleh penerima maupun atasan Anda. Langkah paling profesional yang Anda lakukan adalah...",
        o: [
          "Segera melapor ke atasan, menyiapkan surat ralat resmi beserta lampiran benar, dan menghubungi narahubung mitra agar memakai berkas revisi",
          "Langsung mengirim ulang lampiran yang benar kepada narahubung instansi mitra lewat surel resmi baru kemudian melapor ke atasan di sore hari",
          "Mengecek lebih dulu apakah instansi mitra sudah membuka surat tersebut sebelum memutuskan perlu tidaknya menerbitkan surat ralat resmi",
          "Menyiapkan berkas lampiran yang benar untuk dibawa saat rapat pembahasan bersama mitra besok pagi agar dapat dijelaskan langsung di tempat",
          "Menunggu konfirmasi atau pertanyaan dari pihak instansi mitra terlebih dahulu supaya tidak menimbulkan kesan kurang teliti pada awal koordinasi"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Akuntabilitas ASN = cepat akui, lapor atasan, kirim ralat resmi, dan konfirmasi langsung ke mitra biar nggak keburu dipakai data yang keliru. Opsi B (skor 4) cepat tapi melapor ke atasan belakangan; C (skor 3) buang waktu; D (skor 2) keburu dibaca data salah; E (skor 1) pasif menutupi."
      },
      {
        id: "prof",
        q: "Pada sesi evaluasi kinerja triwulanan, atasan menilai laporan analisis kebijakan yang Anda susun masih kurang tajam pada bagian rekomendasi lapangan, padahal Anda merasa sudah bekerja lembur menyelesaikan data statistiknya. Sikap profesional paling tepat yang Anda tunjukkan adalah...",
        o: [
          "Menerima masukan dengan terbuka, menanyakan contoh indikator rekomendasi yang diharapkan, dan menyusun perbaikan berbasis kondisi lapangan",
          "Menjelaskan secara sopan proses pengolahan data yang sudah dilakukan lalu berjanji memperbaiki bagian rekomendasi pada laporan triwulan berikutnya",
          "Mencatat seluruh catatan evaluasi dari atasan lalu meminta rekan senior meninjau ulang draf laporan Anda untuk mencari bagian yang kurang",
          "Meminta izin kepada atasan untuk menambahkan lampiran hasil wawancara singkat petugas lapangan tanpa mengubah struktur analisis awal",
          "Menyampaikan bahwa keterbatasan waktu pengumpulan data di lapangan membuat analisis memang lebih difokuskan pada data statistik yang tersedia"
        ],
        a: 0,
        s: [5, 3, 4, 2, 1],
        e: "Skor 5 (A): Growth mindset ASN: tidak defensif saat dikritik, langsung klarifikasi standar kualitas yang diharapkan, dan segera perbaiki laporannya. Opsi C (skor 4) mau belajar lewat rekan senior; B (skor 3) baru diperbaiki triwulan depan; D (skor 2) tambal sulam; E (skor 1) defensif mencari pembenaran."
      },
      {
        id: "prof",
        q: "Seorang teman lama menawarkan kerja sama konsultasi swasta dengan honor cukup besar yang jadwal rapat kliennya beberapa kali berbenturan dengan jam kerja kantor Anda, namun ia meyakinkan Anda bisa hadir singkat lewat panggilan video dari meja kerja. Sikap profesional paling tepat Anda adalah...",
        o: [
          "Menolak tawaran yang berbenturan dengan jam dinas dan potensi konflik kepentingan agar fokus penuh menjalankan amanah tugas ASN",
          "Mempertimbangkan tawaran tersebut apabila seluruh jadwal rapat klien dapat dipindahkan sepenuhnya ke akhir pekan tanpa memakai fasilitas kantor",
          "Menanyakan terlebih dahulu kepada bagian kepegawaian apakah pekerjaan sampingan tersebut diperbolehkan secara aturan sebelum memberi jawaban",
          "Menyarankan teman lama tersebut untuk mencari konsultan lain dari kalangan non-ASN yang memiliki waktu fleksibel pada jam kerja harian",
          "Menerima kerja sama tersebut secara terbatas pada hari ketika beban tugas di kantor sedang lenggang agar target pekerjaan tetap tercapai"
        ],
        a: 0,
        s: [5, 3, 4, 2, 1],
        e: "Skor 5 (A): Integritas dan disiplin ASN melarang tegas mengambil pekerjaan swasta di jam kerja kantor atau memakai fasilitas negara. Opsi C (skor 4) hati-hati cek aturan dulu; B (skor 3) masih membuka peluang tanpa cek potensi konflik kepentingan; D (skor 2) kurang tegas soal prinsip; E (skor 1) melanggar disiplin jam kerja."
      },
      {
        id: "anti",
        q: "Di ruang kerja bersama, seorang rekan baru sering melontarkan komentar sinis yang menyebut sistem demokrasi dan hukum Indonesia tidak sah serta mengajak diskusi soal penggantian ideologi negara setiap kali ada berita kebijakan publik. Rekan lain memilih menghindar agar tidak berdebat. Tindakan paling tepat Anda adalah...",
        o: [
          "Mengingatkan secara tenang soal sumpah setia ASN pada Pancasila dan UUD 1945 lalu melaporkannya ke atasan secara resmi",
          "Mengalihkan topik pembicaraan kembali ke urusan pekerjaan setiap kali ia mulai membahas isu tersebut agar suasana ruangan tetap kondusif",
          "Mengajak rekan tersebut berdiskusi empat mata di luar jam kerja untuk meluruskan pandangannya mengenai peran ASN dalam menjaga NKRI",
          "Mencatat waktu dan isi komentar yang sering ia ucapkan sebagai bahan dokumentasi pribadi apabila suatu saat diminta oleh tim pengawas",
          "Menyarankan rekan-rekan lain untuk tidak menanggapi ucapannya agar ia berhenti sendiri karena merasa tidak mendapat perhatian di ruangan"
        ],
        a: 0,
        s: [5, 3, 4, 2, 1],
        e: "Skor 5 (A): Paparan paham yang menolak Pancasila dan hukum negara di lingkungan ASN tidak cukup didiamkan; harus diingatkan tegas soal sumpah ASN dan dilaporkan resmi ke atasan/PPK agar ditangani pembinaan. Opsi C (skor 4) baik lewat dialog personal tapi belum ada pelaporan resmi; B (skor 3) cuma mengalihkan; D (skor 2) pasif; E (skor 1) pembiaran."
      },
      {
        id: "anti",
        q: "Anda menerima pesan berantai di grup alumni kampus yang berisi ajakan memboikot peringatan hari kemerdekaan dan menyebut penghormatan bendera bertentangan dengan nilai tertentu, disertai ajakan menyebarkannya ke grup kantor. Sebagai ASN, langkah paling tepat yang Anda lakukan adalah...",
        o: [
          "Tidak ikut menyebarkan, meluruskan secara santun makna penghormatan bendera, dan melaporkan akun provokatif bila berulang",
          "Langsung menghapus pesan tersebut dari perangkat pribadi dan mengingatkan admin grup alumni agar menertibkan konten bermuatan provokasi",
          "Membagikan tautan penjelasan resmi dari tokoh kebangsaan dan kementerian terkait di grup alumni agar anggota lain memperoleh informasi berimbang",
          "Memilih tidak berkomentar di grup alumni tersebut karena khawatir memicu perdebatan panjang, sambil memastikan pesan tidak masuk ke grup kantor",
          "Meninggalkan grup alumni tersebut secara diam-diam tanpa memberi tanggapan apa pun agar terhindar dari paparan konten serupa di kemudian hari"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Putus rantai penyebaran + beri edukasi santun berbasis fakta kebangsaan + siap lapor jalur resmi bila provokasi berlanjut. Opsi B (skor 4) aktif minta admin tertibkan; C (skor 3) informatif tapi kurang tegas menolak; D dan E terlalu pasif."
      },
      {
        id: "anti",
        q: "Saat tim Anda menyiapkan konten publikasi Hari Lahir Pancasila untuk media sosial resmi instansi, seseorang di kolom komentar menuliskan ujaran kebencian yang memprovokasi perpecahan antarumat beragama dan menandai akun resmi kantor. Sebagai pengelola media sosial instansi, tindakan paling tepat Anda adalah...",
        o: [
          "Menyembunyikan komentar provokatif sesuai pedoman moderasi, menyimpan bukti laporan, dan tetap menjaga narasi persatuan",
          "Membalas komentar tersebut secara sopan dengan kutipan pesan persatuan Pancasila lalu membiarkannya tetap tampil sebagai bentuk keterbukaan",
          "Langsung memblokir akun tersebut tanpa menyimpan bukti tangkapan layar agar kolom komentar media sosial instansi segera bersih kembali",
          "Menonaktifkan seluruh kolom komentar pada semua unggahan media sosial instansi selama sepekan untuk mencegah munculnya komentar serupa",
          "Membiarkan komentar tersebut tetap terbuka agar warganet lain yang memberikan tanggapan balik terhadap ujaran kebencian tersebut"
        ],
        a: 0,
        s: [5, 3, 4, 2, 1],
        e: "Skor 5 (A): Moderasi konten resmi sesuai SOP: redam dampak ujaran kebencian (sembunyikan/hapus), simpan bukti untuk eskalasi bila perlu, dan jaga pesan persatuan tetap kuat. Opsi C (skor 4) cepat tapi kehilangan jejak bukti; B (skor 3) membiarkan provokasi tetap terpampang; D (skor 2) menutup ruang partisipasi publik; E (skor 1) membiarkan keributan SARA."
      },
      {
        id: "pel",
        q: "Saat sistem antrean daring di loket pelayanan publik mengalami gangguan selama lima belas menit, seorang pemohon mulai merekam suasana ruang tunggu dengan ponselnya sambil mengeluh keras bahwa ia akan mengunggah video tersebut ke media sosial agar viral. Beberapa petugas lain tampak tegang dan ingin meminta warga tersebut berhenti merekam. Sikap pelayanan publik paling tepat Anda adalah...",
        o: [
          "Menyapa warga dengan tenang, menjelaskan kendala sistem dan estimasi pulih, lalu membantu cek berkasnya secara manual",
          "Meminta petugas keamanan mendampingi warga tersebut ke ruang pengaduan tertutup agar proses perekaman tidak mengganggu kenyamanan pemohon lain",
          "Menjelaskan secara sopan bahwa ruang pelayanan memiliki aturan perlindungan privasi pemohon lain sehingga ia dimohon tidak merekam wajah warga sekitar",
          "Memprioritaskan pemeriksaan berkas warga yang sedang merekam tersebut lebih awal agar keluhannya segera mereda dan video tidak jadi diunggah",
          "Tetap duduk di belakang meja loket fokus memantau pemulihan sistem komputer tanpa menanggapi perekaman agar tidak memicu perdebatan di depan umum"
        ],
        a: 0,
        s: [5, 3, 4, 2, 1],
        e: "Skor 5 (A): Menghadapi keluhan yang berpotensi viral di medsos butuh ketenangan, transparansi estimasi, dan solusi nyata (cek berkas manual dulu) tanpa melanggar antrean. Opsi C (skor 4) sopan menjaga privasi warga lain tapi belum jawab kendala antreannya; B (skor 3) bisa terasa defensif; D (skor 2) tidak adil ke antrean depan; E (skor 1) cuek."
      },
      {
        id: "jej",
        q: "Pemerintah pusat dan daerah sedang menyinkronkan data penerima subsidi tepat sasaran berbasis NIK agar tidak ada warga mampu yang tercatat menerima bantuan. Dalam rapat lintas instansi, dinas kependudukan dan dinas sosial saling melempar tanggung jawab soal ribuan data ganda yang belum terverifikasi di tingkat kelurahan. Peran jejaring kerja paling konstruktif Anda adalah...",
        o: [
          "Mengusulkan tim verifikasi gabungan lintas dinas untuk membagi klaster kelurahan prioritas dan menyepakati jadwal pemutakhiran data bersama",
          "Mengusulkan agar masing-masing dinas menyampaikan laporan resmi mengenai kendala teknis validasi data kepada sekretaris daerah sebagai penengah",
          "Menawarkan bantuan staf dari bidang Anda untuk memeriksa ulang sebagian berkas data ganda yang paling mendesak sebelum batas waktu laporan pekan depan",
          "Meminta ketua rapat menetapkan tenggat pembersihan data secara terpisah bagi kedua dinas agar tanggung jawab administrasinya tercatat lebih jelas",
          "Menyarankan penggunaan data hasil verifikasi tahun sebelumnya terlebih dahulu sambil menunggu kedua dinas menyelesaikan pemutakhiran data NIK"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Integrasi Satu Data Indonesia macet kalau tiap dinas jalan sendiri. Opsi A langsung bentuk kerja bareng lintas dinas dengan pembagian klaster dan jadwal jelas. Opsi B (skor 4) rapi jalur eskalasi tapi butuh waktu; C (skor 3) bantu parsial; D (skor 2) tetap terpisah; E (skor 1) pakai data lama yang nggak akurat."
      },
      {
        id: "sos",
        q: "Menjelang rangkaian cuti bersama panjang yang berdekatan dengan dua hari besar keagamaan berbeda, unit pelayanan Anda tetap wajib menyiagakan petugas piket bergilir setiap hari. Beberapa pegawai ingin mengambil cuti penuh di minggu yang sama sehingga penyusunan jadwal piket mulai memicu perdebatan kecil di ruangan. Sikap sosial budaya paling tepat Anda adalah...",
        o: [
          "Mengusulkan jadwal piket bergilir yang memprioritaskan cuti pegawai yang sedang merayakan hari besarnya dan membagi sisa jadwal secara adil",
          "Mengajak seluruh anggota tim berdiskusi terbuka untuk menukar jadwal piket secara sukarela sesuai kebutuhan perjalanan mudik masing-masing pegawai",
          "Menyarankan pimpinan unit menggunakan sistem undian acak untuk menentukan petugas piket harian agar seluruh pegawai merasa diperlakukan sama rata",
          "Menawarkan diri mengambil sebagian jadwal piket pada hari biasa di awal cuti bersama agar rekan yang merayakan hari besar mendapat ruang lebih lega",
          "Meminta bagian kepegawaian menerbitkan surat penugasan piket langsung dari atas tanpa diskusi ruangan supaya tidak menimbulkan perdebatan baru"
        ],
        a: 0,
        s: [5, 4, 2, 3, 1],
        e: "Skor 5 (A): Keadilan sosial budaya di tempat kerja = peka pada kebutuhan ibadah hari besar tiap agama, lalu membagi sisanya secara adil & transparan. Opsi B (skor 4) bagus tapi tukar sukarela belum tentu rata; D (skor 3) baik secara pribadi tapi belum beresin sistem tim; C (skor 2) undian acak bisa merugikan yang sedang hari raya; E (skor 1) kaku."
      },
      {
        id: "tik",
        q: "Di tengah maraknya penipuan menggunakan rekaman suara dan video tiruan berbasis AI (deepfake), Anda menerima pesan singkat disertai rekaman suara yang sangat mirip dengan kepala dinas Anda. Pesan tersebut meminta Anda segera mengirim rekap data rekening pegawai dan mentransfer dana operasional darurat dalam waktu lima belas menit. Langkah keamanan digital paling tepat Anda adalah...",
        o: [
          "Menahan pengiriman data dan dana, memverifikasi langsung ke nomor resmi pimpinan atau sekretaris, lalu memperingatkan grup kantor soal modus itu",
          "Menghubungi staf tata usaha di ruangan pimpinan untuk memastikan apakah kepala dinas benar-benar sedang mengeluarkan instruksi darurat tersebut",
          "Membalas pesan tersebut dengan menanyakan nomor surat tugas resmi serta dasar pencairan dana operasional sebelum memproses permintaan lebih lanjut",
          "Mengabaikan pesan mencurigakan tersebut dan langsung memblokir nomor pengirim tanpa perlu meneruskannya ke rekan kerja lain di lingkungan kantor",
          "Menyiapkan draf rekap data pegawai terlebih dahulu sambil menunggu konfirmasi lanjutan dari kepala dinas melalui panggilan telepon pada sore hari"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Modus deepfake suara/video pimpinan sedang marak! Jangan pernah percaya pesan mendadak: tahan data/dana, cek silang lewat kanal resmi (out-of-band verification), dan segera ingatkan grup kantor biar rekan lain nggak kena tipu. Opsi B (skor 4) sudah cek silang tapi belum ingatkan tim; C (skor 3) malah meladeni penipu; D (skor 2) rekan lain tetap berisiko; E (skor 1) bahaya menyiapkan data."
      },
      {
        id: "prof",
        q: "Menindaklanjuti kebijakan efisiensi anggaran perjalanan dinas tahun ini, instansi Anda mengalihkan sebagian besar rapat koordinasi dengan pemerintah daerah menjadi pertemuan daring dan hybrid. Beberapa rekan tim mengeluh kualitas koordinasi akan menurun karena sudah terbiasa melakukan kunjungan lapangan langsung setiap bulan. Sikap profesional paling tepat Anda adalah...",
        o: [
          "Mendukung kebijakan efisiensi, menyusun agenda rapat daring yang padat serta terukur, dan memfokuskan kunjungan fisik pada lokasi paling prioritas",
          "Mengusulkan pelatihan singkat penggunaan alat kolaborasi daring bagi seluruh anggota tim agar efektivitas rapat jarak jauh tetap terjaga dengan baik",
          "Mencoba menjalankan rapat koordinasi daring terlebih dahulu selama satu triwulan lalu menyusun laporan evaluasi perbandingan hasilnya bagi pimpinan",
          "Meminta izin pimpinan agar jadwal kunjungan lapangan tetap dipertahankan minimal dua bulan sekali dengan mengurangi jumlah personel yang berangkat",
          "Menyesuaikan diri mengikuti jadwal rapat daring yang ditetapkan pimpinan sambil tetap berharap alokasi perjalanan dinas kembali normal tahun depan"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Adaptif terhadap kebijakan efisiensi anggaran negara: bukan mengeluh, tapi langsung ubah cara kerja jadi rapat daring yang terukur & fokuskan kunjungan fisik hanya ke titik paling krusial. Opsi B (skor 4) proaktif bantu skill tim; C (skor 3) cukup objektif; D (skor 2) masih bertahan di pola lama; E (skor 1) pasif."
      },
      {
        id: "anti",
        q: "Usai masa pemilihan kepala daerah, polarisasi pilihan politik masih terasa di grup obrolan informal beberapa pegawai kantor. Anda melihat seorang rekan mulai melabeli pegawai lain dengan sebutan bermuatan politik dan enggan melibatkannya dalam pembagian tugas panitia kegiatan kantor karena beda pilihan saat pilkada. Sikap menjaga netralitas dan keutuhan ASN paling tepat Anda adalah...",
        o: [
          "Mengingatkan secara santun soal netralitas ASN dan profesionalisme kerja, lalu mengajak seluruh tim kembali kompak tanpa membawa sentimen politik",
          "Berbicara secara pribadi dengan rekan tersebut di luar jam rapat untuk menjelaskan bahwa perbedaan pilihan politik tidak boleh memengaruhi pembagian tugas",
          "Mengusulkan kepada ketua panitia agar pembagian tugas kegiatan ditetapkan langsung berdasarkan kompetensi jabatan tanpa mempertimbangkan kedekatan pribadi",
          "Menjaga sikap netral di ruangan dengan tetap bekerja sama secara baik bersama semua rekan tanpa ikut mengomentari percakapan bernuansa politik tersebut",
          "Melaporkan langsung isi percakapan grup informal tersebut kepada atasan unit agar rekan yang bersangkutan segera mendapatkan pembinaan netralitas"
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 (A): Netralitas dan perekat bangsa ASN diuji pasca-pilkada/pemilu: jangan biarkan polarisasi merusak tim kerja. Opsi A langsung ingatkan santun soal asas netralitas dan merajut kekompakan tim. Opsi B (skor 4) bagus lewat dialog personal; C (skor 3) merapikan sistem panitia; D (skor 2) pasif membiarkan rekan disisihkan; E (skor 1) langsung eskalasi tanpa tegur santun dulu."
      }
    ];

    function pushQZ(list) {
      if (typeof QZ === "undefined") return;
      list.forEach(function (it) {
        if (!Array.isArray(QZ[it.id])) QZ[it.id] = [];
        var dup = QZ[it.id].some(function (x) { return x && x.q === it.q; });
        if (!dup) {
          var rec = { q: it.q, o: it.o, a: it.a, e: it.e, _hots435: 1 };
          if (it.s) rec.s = it.s;
          QZ[it.id].push(rec);
        }
      });
    }

    pushQZ(TWK_ITEMS);
    pushQZ(TIU_ITEMS);
    pushQZ(TKP_ITEMS);

    if (window.__ARENA_NEW) {
      function pushArena(sec, list) {
        if (!Array.isArray(window.__ARENA_NEW[sec])) return;
        var seen = new Set(window.__ARENA_NEW[sec].map(function (r) { return String(r[1] || ""); }));
        list.forEach(function (it) {
          if (seen.has(it.q)) return;
          if (sec === "tkp") window.__ARENA_NEW.tkp.push([it.id, it.q, it.o, it.s, it.e]);
          else window.__ARENA_NEW[sec].push([it.id, it.q, it.o, it.a, it.e]);
        });
      }
      pushArena("twk", TWK_ITEMS);
      pushArena("tiu", TIU_ITEMS);
      pushArena("tkp", TKP_ITEMS);
    }

    var DGMAP = {
      nas: "TWK · Nasionalisme (HOTS 2026)", int: "TWK · Integritas (HOTS 2026)", bela: "TWK · Bela Negara (HOTS 2026)",
      pancasila: "TWK · Pancasila (HOTS 2026)", uud: "TWK · UUD 1945 (HOTS 2026)", nkri: "TWK · NKRI (HOTS 2026)",
      bti: "TWK · Bhinneka (HOTS 2026)", bhs: "TWK · Bahasa Indonesia (HOTS 2026)",
      silo: "TIU · Silogisme (HOTS 2026)", induktif: "TIU · Induktif (HOTS 2026)", analitis: "TIU · Analitis (HOTS 2026)",
      hitung: "TIU · Berhitung (HOTS 2026)", deret: "TIU · Deret Angka (HOTS 2026)", banding: "TIU · Perbandingan (HOTS 2026)",
      cerita: "TIU · Soal Cerita (HOTS 2026)", ctabel: "TIU · Tabel & Grafik (HOTS 2026)",
      pel: "TKP · Pelayanan Publik (HOTS 2026)", jej: "TKP · Jejaring Kerja (HOTS 2026)", sos: "TKP · Sosial Budaya (HOTS 2026)",
      tik: "TKP · TIK & Digital (HOTS 2026)", prof: "TKP · Profesionalisme (HOTS 2026)", anti: "TKP · Anti Radikalisme (HOTS 2026)"
    };
    window.SKD_DRILL_HOTS_435 = TWK_ITEMS.slice().reverse().concat(TIU_ITEMS.slice().reverse(), TKP_ITEMS.slice().reverse()).map(function (it) {
      var rec = { g: DGMAP[it.id] || "SKD · HOTS 2026", q: it.q, o: it.o, a: it.a, e: it.e };
      if (it.s) rec.s = it.s;
      return rec;
    });
    window.__HOTS_435_ADDED = TWK_ITEMS.length + TIU_ITEMS.length + TKP_ITEMS.length;
  } catch (e) {
    console.error("hots-update-v435", e);
  }
})();
