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
        q: "Seorang pejabat pembuat komitmen menerima voucer belanja digital senilai Rp750.000 dari vendor yang baru saja menang tender terbuka. Nilai voucer dianggap kecil oleh rekan kerjanya karena proses lelang sudah bersih. Sikap berintegritas sesuai UU Tipikor & aturan KPK adalah...",
        o: [
          "Menolak voucer atau melaporkannya ke UPG/KPK maksimal 30 hari kerja",
          "Menggunakan voucer tersebut untuk membeli perlengkapan rapat seluruh tim",
          "Menyimpan voucer terlebih dahulu sampai proyek selesai tanpa masalah",
          "Mengembalikan voucer secara lisan tanpa perlu membuat catatan apa pun",
          "Menyerahkan voucer kepada staf honorer sebagai bentuk kepedulian sosial"
        ],
        a: 0,
        e: "Kunci A. Berdasarkan Pasal 12B UU Tipikor, pemberian dalam bentuk apa pun (termasuk voucer digital) yang berhubungan dengan jabatan dan berlawanan dengan kewajiban wajib ditolak, atau jika terlanjur diterima wajib dilaporkan ke KPK/UPG maksimal 30 hari kerja agar tidak menjadi pidana suap/gratifikasi."
      },
      {
        id: "uud",
        q: "Apabila DPR dan Presiden telah menyetujui bersama suatu Rancangan Undang-Undang, namun hingga hari ke-30 Presiden belum menandatanganinya karena perbedaan catatan teknis di akhir sidang, status hukum RUU tersebut menurut Pasal 20 ayat (5) UUD NRI 1945 adalah...",
        o: [
          "Batal demi hukum dan tidak boleh diajukan lagi pada masa sidang itu",
          "Sah menjadi undang-undang dan wajib diundangkan pada hari ke-31",
          "Dikembalikan ke Mahkamah Konstitusi untuk dinilai konstitusionalitasnya",
          "Ditunda otomatis hingga Presiden mengeluarkan Perppu pengganti RUU",
          "Dibahas ulang dari tingkat pertama oleh DPD bersama komisi terkait"
        ],
        a: 1,
        e: "Kunci B. Pasal 20 ayat (5) UUD NRI 1945 menegaskan bahwa jika RUU yang telah disetujui bersama tidak disahkan Presiden dalam waktu 30 hari, RUU tersebut sah menjadi undang-undang dan wajib diundangkan."
      },
      {
        id: "nkri",
        q: "Pemerintah kabupaten melarang seluruh kendaraan logistik berpelat luar daerah melintas di jalan nasional wilayahnya dengan alasan menjaga ketertiban lokal, sehingga distribusi pangan antarprovinsi terhambat. Kebijakan ini keliru karena...",
        o: [
          "Pemerintah daerah hanya berwenang mengatur retribusi pasar tradisional",
          "Distribusi pangan sepenuhnya menjadi tugas aparat keamanan perbatasan",
          "Jalan nasional dan kelancaran lalu lintas barang adalah urusan pusat",
          "Setiap bupati wajib meminta izin tertulis ke seluruh gubernur tetangga",
          "Kendaraan logistik tidak boleh dikenai aturan lalu lintas di daerah"
        ],
        a: 2,
        e: "Kunci C. Dalam prinsip NKRI dan UU 23/2014 tentang Pemda, otonomi daerah tidak boleh menghambat lalu lintas barang/jasa antardaerah maupun mengambil alih kewenangan jalan nasional yang menjadi urusan pemerintah pusat."
      },
      {
        id: "pancasila",
        q: "Dalam musyawarah penentuan lokasi fasilitas kesehatan desa, dua dusun bersikeras ingin lokasi di wilayah masing-masing. Kepala desa memetakan jarak tempuh seluruh warga secara objektif lalu mengajak kedua pihak menyepakati titik tengah yang paling mudah dijangkau. Praktik ini paling mencerminkan perpaduan sila...",
        o: [
          "Ketuhanan Yang Maha Esa dan Persatuan Indonesia",
          "Kemanusiaan yang Adil dan Beradab serta Persatuan Indonesia",
          "Kerakyatan (Sila ke-4) dan Keadilan Sosial (Sila ke-5)",
          "Persatuan Indonesia dan Ketuhanan Yang Maha Esa",
          "Kemanusiaan yang Adil dan Beradab serta Ketuhanan Yang Maha Esa"
        ],
        a: 2,
        e: "Kunci C. Proses musyawarah mufakat tanpa memaksakan kehendak mencerminkan Sila ke-4, sedangkan penentuan lokasi yang merata dan objektif demi akses seluruh warga mencerminkan Sila ke-5 (Keadilan Sosial)."
      },
      {
        id: "bela",
        q: "Menjelang pengumuman hasil seleksi CPNS, beredar tautan palsu mirip portal resmi yang meminta NIK dan nomor rekening pelamar. Seorang ASN yang sedang libur langsung memverifikasi ke humas instansi, melaporkan domain phishing ke BSSN/Komdigi, lalu membagikan imbauan resmi. Tindakan tersebut wujud bela negara pada aspek...",
        o: [
          "Kesadaran berbangsa melalui keamanan siber dan perlindungan publik",
          "Kesiapan wajib militer cadangan untuk operasi pertahanan darat",
          "Pengawasan administratif internal khusus pegawai di unit kerjanya",
          "Penerapan netralitas birokrasi menjelang pemilihan kepala daerah",
          "Pelestarian budaya daerah melalui konten informasi di media sosial"
        ],
        a: 0,
        e: "Kunci A. Di era digital, ancaman nonmiliter mencakup serangan siber dan penipuan data publik. Melaporkan phishing ke otoritas resmi dan mengedukasi masyarakat merupakan implementasi nyata bela negara nonfisik."
      },
      {
        id: "nas",
        q: "Sebuah komunitas pemuda mempromosikan produk UMKM lokal di media sosial sambil mengejek dan mengajak memboikot produk negara lain dengan narasi merendahkan martabat bangsa tersebut. Ditinjau dari nilai nasionalisme Pancasila, tindakan itu keliru karena mengarah pada...",
        o: [
          "Patriotisme modern yang wajar di tengah persaingan dagang global",
          "Chauvinisme yang merendahkan bangsa lain dan melanggar kemanusiaan",
          "Primordialisme kedaerahan yang hanya mementingkan satu suku saja",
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
          "Menghentikan paparan dan mengusulkan agar pembahasan teknis dilanjutkan lewat surat resmi saja"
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
    window.SKD_DRILL_HOTS_435 = TWK_ITEMS.concat(TIU_ITEMS, TKP_ITEMS).map(function (it) {
      var rec = { g: DGMAP[it.id] || "SKD · HOTS 2026", q: it.q, o: it.o, a: it.a, e: it.e };
      if (it.s) rec.s = it.s;
      return rec;
    });
    window.__HOTS_435_ADDED = TWK_ITEMS.length + TIU_ITEMS.length + TKP_ITEMS.length;
  } catch (e) {
    console.error("hots-update-v435", e);
  }
})();
