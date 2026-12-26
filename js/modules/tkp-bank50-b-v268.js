/* ==========================================================================
   Saku CPNS: Bank 50-B Super-HOTS TKP (Kepmen PANRB 674/2026)
   54 soal baru: 28 Sosial Budaya (sos) + 26 Teknologi Informasi & Komunikasi (tik).
   Prinsip: anti panjang = benar, jebakan skor 4 vs 5 tajam, distribusi kunci merata.
   ========================================================================== */
(function () {
  "use strict";
  try {
    if (typeof QZ === "undefined") return;

    var DATA = {
      /* ===================== SOSIAL BUDAYA (28 soal) ===================== */
      sos: [
        {
          q: "Anda ditugaskan memimpin layanan terpadu di kecamatan daerah 3T. Warga lokal lebih nyaman menggunakan bahasa daerah dan enggan mendekati loket karena merasa kaku dengan bahasa birokrasi. Langkah paling efektif yang Anda ambil adalah...",
          o: [
            "Menyiapkan penerjemah warga lokal dan panduan layanan dwibahasa",
            "Tetap memakai bahasa Indonesia baku secara konsisten agar warga terbiasa mengikuti standar administrasi nasional",
            "Meminta tokoh desa saja yang mewakili seluruh warga mengurus berkas agar antrean loket lebih cepat",
            "Menunda pembukaan loket sementara hingga seluruh petugas selesai mengikuti kursus bahasa daerah setempat",
            "Mengalihkan warga yang tidak fasih berbahasa Indonesia ke antrean khusus paling akhir setiap harinya"
          ],
          a: 0,
          s: [5, 3, 4, 2, 1],
          e: "Skor 5 (A) menjembatani kesenjangan bahasa tanpa menghilangkan hak layanan langsung warga 3T. Jebakan skor 4 (C) tampak praktis melalui tokoh desa, tetapi berisiko memunculkan perantara tidak resmi dan mengurangi kemandirian warga."
        },
        {
          q: "Di wilayah penempatan Anda, lembaga adat menetapkan sanksi denda terhadap warga yang melanggar larangan hutan, sementara kasus tersebut juga masuk ranah pidana kehutanan. Sebagai pejabat pendamping, sikap paling tepat adalah...",
          o: [
            "Menyerahkan sepenuhnya penyelesaian kepada sidang adat demi menjaga harmoni sosial masyarakat setempat",
            "Menghormati proses adat sekaligus memastikan penegakan hukum negara tetap berjalan",
            "Membatalkan keputusan dewan adat secara terbuka di balai desa karena hukum negara lebih tinggi",
            "Menunggu situasi mereda beberapa bulan lalu melaporkan secara diam-diam kepada aparat penegak hukum pusat",
            "Menyuruh warga pelaku membayar denda adat lebih besar agar aparat tidak perlu mengusut kasusnya"
          ],
          a: 1,
          s: [3, 5, 2, 4, 1],
          e: "Skor 5 (B) menerapkan sinergi hukum negara dan kearifan lokal sesuai prinsip negara hukum yang inklusif. Jebakan skor 4 (D) menunda kepastian hukum dan terkesan menyembunyikan prosedur resmi dari masyarakat."
        },
        {
          q: "Menjelang hari besar keagamaan, sekelompok pegawai mengusulkan agar dekorasi dan ucapan di lobi kantor hanya menampilkan simbol agama mayoritas demi efisiensi anggaran. Sebagai ketua panitia ruang publik kantor, Anda sebaiknya...",
          o: [
            "Menyetujui usulan tersebut karena mayoritas pegawai memang merayakannya dan anggaran sedang ketat",
            "Menghapus seluruh dekorasi hari besar keagamaan sepanjang tahun agar tidak memicu perdebatan di kantor",
            "Menampilkan ucapan lintas hari besar secara proporsional sesuai kalender nasional",
            "Mengadakan pemungutan suara tertutup di grup kantor agar keputusan dianggap demokratis dan tidak memihak",
            "Membiarkan tiap bidang memasang dekorasi masing-masing sesuai keyakinan kepala bidangnya di area lobi"
          ],
          a: 2,
          s: [2, 3, 5, 4, 1],
          e: "Skor 5 (C) mencerminkan moderasi beragama dan netralitas ruang publik ASN yang menghargai seluruh agama resmi. Jebakan skor 4 (D) keliru karena hak kesetaraan dan toleransi tidak boleh ditentukan oleh suara mayoritas semata."
        },
        {
          q: "Seorang pemohon layanan penyandang tuli datang tanpa pendamping dan kesulitan memahami instruksi suara dari petugas loket. Antrean di belakangnya mulai gaduh. Tindakan paling tepat yang Anda lakukan adalah...",
          o: [
            "Meminta pemohon pulang terlebih dahulu lalu kembali besok bersama anggota keluarga yang bisa berbahasa isyarat",
            "Berbicara lebih keras sambil menunjuk papan pengumuman agar pemohon dapat membaca gerak bibir dengan jelas",
            "Mempersilakan pemohon menunggu di kursi samping sampai seluruh antrean warga lain selesai dilayani",
            "Menggunakan media tulis atau teks digital dengan sikap tenang dan setara",
            "Menegur antrean di belakang secara tegas lalu menanyakan langsung data pribadi pemohon dengan suara lantang"
          ],
          a: 3,
          s: [2, 3, 4, 5, 1],
          e: "Skor 5 (D) menghadirkan akomodasi layanan disabilitas secara cepat, bermartabat, dan setara tanpa menunda hak pemohon. Jebakan skor 4 (C) terkesan mengalah demi ketertiban antrean, tetapi justru mendiskriminasi pemohon difabel."
        },
        {
          q: "Program pelatihan UMKM di daerah Anda memiliki peserta dari beragam latar belakang. Seorang narasumber melontarkan candaan bernada merendahkan peran perempuan dalam bisnis sehingga suasana menjadi canggung. Sebagai moderator ASN, Anda...",
          o: [
            "Tertawa kecil agar suasana mencair lalu segera mengganti topik diskusi tanpa menyinggung perasaan narasumber",
            "Membiarkan candaan tersebut berlalu karena narasumber adalah tokoh senior yang sangat dihormati di daerah itu",
            "Menghentikan sesi pelatihan seketika dan meminta panitia membatalkan honor narasumber di depan peserta",
            "Mencatat kejadian tersebut dalam laporan evaluasi internal panitia tanpa memberi klarifikasi apa pun di forum",
            "Meluruskan secara santun bahwa peluang usaha setara bagi semua gender"
          ],
          a: 4,
          s: [2, 1, 3, 4, 5],
          e: "Skor 5 (E) menegakkan sensitivitas gender secara elegan di ruang publik tanpa mempermalukan narasumber secara berlebihan. Jebakan skor 4 (D) hanya mencatat di laporan belakang layar sehingga bias di forum tidak terkoreksi."
        },
        {
          q: "Instansi Anda merancang program revitalisasi desa wisata. Tim perencana dari pusat mengusulkan seluruh rumah adat diubah total menjadi penginapan modern minimalis agar menarik wisatawan mancanegara. Sikap Anda dalam rapat koordinasi adalah...",
          o: [
            "Mengusulkan adaptasi fasilitas modern tanpa menghilangkan arsitektur dan nilai adat",
            "Mendukung penuh desain modern dari tim pusat karena standar internasional pasti meningkatkan pendapatan asli daerah",
            "Menolak seluruh sentuhan modernisasi termasuk sanitasi layak demi menjaga keaslian desa secara mutlak",
            "Menyerahkan keputusan sepenuhnya kepada investor swasta yang membiayai proyek revitalisasi desa wisata tersebut",
            "Meminta proyek ditunda hingga seluruh warga desa menandatangani surat persetujuan perubahan bentuk bangunan"
          ],
          a: 0,
          s: [5, 2, 3, 1, 4],
          e: "Skor 5 (A) menerapkan akulturasi sehat: meningkatkan kenyamanan wisata sambil melestarikan identitas budaya lokal. Jebakan skor 4 (E) tampak partisipatif, tetapi tetap mengarah pada asimilasi paksa jika desainnya menghapus arsitektur adat."
        },
        {
          q: "Dua dusun di wilayah kerja Anda bersitegang akibat hoaks di media sosial yang mengadu domba asal suku terkait pembagian irigasi pertanian. Sebagai camat, langkah awal paling strategis adalah...",
          o: [
            "Menutup sementara saluran irigasi untuk kedua dusun hingga warga menyadari pentingnya menjaga kerukunan bersama",
            "Mempertemukan tokoh kedua dusun dengan data pembagian air yang transparan",
            "Membuat klarifikasi singkat di akun pribadi lalu menyerahkan penanganan konflik sepenuhnya kepada kepolisian",
            "Mengumpulkan tokoh dari dusun yang lebih dahulu melapor agar segera tercapai kesepakatan sepihak yang cepat",
            "Meminta seluruh kepala keluarga menandatangani pernyataan damai tertulis sebelum memverifikasi penyebab masalahnya"
          ],
          a: 1,
          s: [2, 5, 4, 1, 3],
          e: "Skor 5 (B) memutus rantai hoaks dengan dialog inklusif berbasis data objektif yang adil bagi kedua pihak. Jebakan skor 4 (C) kurang proaktif sebagai pemimpin wilayah yang wajib memfasilitasi mediasi sosial sejak dini."
        },
        {
          q: "Sebuah paguyuban daerah asal Anda di kantor mengajak seluruh pegawai satu suku untuk selalu duduk bersama saat rapat lintas bidang dan saling mendukung usulan internal. Respons profesional Anda adalah...",
          o: [
            "Bergabung aktif demi menjaga solidaritas perantauan sekaligus memudahkan koordinasi pekerjaan sehari-hari di kantor",
            "Keluar dari grup paguyuban secara sepihak lalu melaporkan seluruh anggotanya kepada inspektorat sebagai kelompok eksklusif",
            "Menjaga silaturahmi paguyuban sambil tetap objektif dan berbaur lintas bidang",
            "Tetap mengikuti kegiatan sosial paguyuban di luar jam kerja namun menolak menyapa anggotanya saat berada di kantor",
            "Mengusulkan pembentukan paguyuban tandingan dari suku lain agar kekuatan lobi di dalam rapat menjadi berimbang"
          ],
          a: 2,
          s: [2, 3, 5, 4, 1],
          e: "Skor 5 (C) menyeimbangkan kekerabatan budaya dengan profesionalisme dan netralitas ASN tanpa membentuk klik eksklusif. Jebakan skor 4 (D) justru menciptakan kekakuan sosial yang tidak perlu di lingkungan kerja."
        },
        {
          q: "Anda baru dimutasi ke provinsi dengan budaya komunikasi sangat halus dan tidak langsung, sementara gaya bicara Anda terbiasa lugas dan cepat. Beberapa staf tampak tertekan saat evaluasi kinerja. Langkah paling bijak adalah...",
          o: [
            "Mempertahankan gaya lugas Anda sepenuhnya karena efektivitas birokrasi menuntut penyampaian kritik secara blak-blakan",
            "Berhenti memberikan catatan evaluasi kritis kepada staf agar tidak menyinggung perasaan budaya setempat",
            "Meminta wakil Anda yang asli daerah tersebut untuk mengambil alih seluruh sesi pengarahan dan evaluasi staf",
            "Menyesuaikan intonasi dan cara penyampaian tanpa mengurangi ketegasan substansi",
            "Menggelar sosialisasi khusus agar seluruh staf di kantor baru menyesuaikan diri dengan gaya komunikasi Anda"
          ],
          a: 3,
          s: [2, 1, 4, 5, 3],
          e: "Skor 5 (D) menunjukkan kecerdasan budaya (cultural intelligence): adaptif terhadap norma komunikasi lokal namun tetap menjaga standar kinerja. Jebakan skor 4 (C) melempar tanggung jawab kepemimpinan kepada orang lain."
        },
        {
          q: "Saat menyalurkan bantuan sosial di wilayah rawan konflik, seorang tokoh ormas besar meminta jatah tambahan bagi anggotanya dengan alasan mereka membantu pengamanan distribusi. Sikap Anda yang paling tepat adalah...",
          o: [
            "Memberikan sebagian kecil bantuan cadangan kepada ormas tersebut agar proses penyaluran tidak diganggu massa",
            "Menolak permintaan tersebut dengan nada tinggi di depan warga agar terlihat tegas dan berwibawa",
            "Menunda seluruh penyaluran bantuan hingga ormas tersebut menarik kembali seluruh anggotanya dari lokasi",
            "Mencatat nama anggota ormas tersebut untuk diprioritaskan pada tahap penyaluran bantuan sosial bulan berikutnya",
            "Menjelaskan secara santun bahwa penyaluran ketat mengikuti data penerima resmi"
          ],
          a: 4,
          s: [1, 3, 4, 2, 5],
          e: "Skor 5 (E) menjaga netralitas sosial, integritas data, dan komunikasi persuasif tanpa memicu eskalasi konflik di lapangan. Jebakan skor 4 (C) justru merugikan warga penerima sah yang membutuhkan bantuan tepat waktu."
        },
        {
          q: "Di unit kerja Anda terjadi ketegangan antargenerasi: pegawai muda mengusulkan rapat singkat berdiri, sedangkan pegawai senior menganggap tradisi rapat duduk bersama sambil beramah-tamah penting untuk kekompakan. Sebagai ketua tim, Anda...",
          o: [
            "Mengombinasikan rapat harian singkat dengan sesi diskusi santai berkala",
            "Mewajibkan rapat singkat berdiri setiap hari karena metode modern terbukti jauh lebih efisien bagi instansi",
            "Mempertahankan tradisi rapat duduk panjang demi menghormati pegawai senior yang lebih lama mengabdi",
            "Memisahkan jadwal rapat pegawai muda dan pegawai senior agar masing-masing merasa nyaman bekerja",
            "Meminta setiap anggota tim bergantian memimpin rapat dengan aturan bebas tanpa pedoman kerja bersama"
          ],
          a: 0,
          s: [5, 3, 2, 1, 4],
          e: "Skor 5 (A) merangkul efektivitas kerja sekaligus nilai kebersamaan lintas generasi melalui kompromi yang terstruktur. Jebakan skor 4 (E) tampak demokratis, tetapi ketiadaan pedoman bersama justru menimbulkan kebingungan koordinasi."
        },
        {
          q: "Seorang ibu menyusui datang mengurus dokumen kependudukan dan bayinya menangis terus-menerus, sementara ruang laktasi kantor sedang dipakai menyimpan kardus arsip oleh staf umum. Tindakan Anda yang paling tepat adalah...",
          o: [
            "Menyarankan ibu tersebut menyusui di ruang tunggu umum dengan menutupinya menggunakan kain selendang pribadi",
            "Segera mengosongkan ruang laktasi agar dapat digunakan kembali sebagaimana fungsinya",
            "Meminta staf umum merapikan ruang laktasi pekan depan setelah proses pemindahan arsip bulanan selesai",
            "Mendahulukan berkas ibu tersebut lalu mempersilakannya segera pulang agar bayinya tenang di rumah",
            "Membiarkan situasi berjalan karena penataan ruang penyimpanan arsip bukan termasuk uraian tugas bidang Anda"
          ],
          a: 1,
          s: [2, 5, 3, 4, 1],
          e: "Skor 5 (B) mengembalikan hak fasilitas ramah kelompok rentan sekaligus memperbaiki tata kelola ruang layanan secara langsung. Jebakan skor 4 (D) membantu antrean, tetapi membiarkan penyalahgunaan ruang laktasi terus berlanjut."
        },
        {
          q: "Pemerintah daerah mengeluarkan kebijakan afirmatif kuota khusus pelatihan kerja bagi pemuda dari kecamatan tertinggal. Sebagian warga kota memprotes karena menganggap kebijakan itu tidak adil. Cara Anda menjelaskan kebijakan tersebut adalah...",
          o: [
            "Menegaskan bahwa keputusan kepala daerah bersifat final sehingga warga kota tidak perlu mempersoalkannya lagi",
            "Mengusulkan penghapusan kuota khusus tersebut agar tidak menimbulkan kecemburuan sosial di masyarakat kota",
            "Menjelaskan data ketimpangan akses dan jaminan kuota reguler bagi warga kota",
            "Menghindari forum dialog terbuka dan cukup mengunggah salinan peraturan daerah di papan pengumuman kantor",
            "Menjanjikan penambahan kuota khusus bagi warga kota yang ikut memprotes agar ketegangan segera berhenti"
          ],
          a: 2,
          s: [2, 1, 5, 4, 3],
          e: "Skor 5 (C) mengedukasi publik tentang prinsip keadilan proporsional berbasis data sambil menjamin hak warga kota tetap terlindungi. Jebakan skor 4 (D) terlalu pasif sehingga kesalahpahaman sosial berpotensi meluas."
        },
        {
          q: "Saat upacara adat panen raya di wilayah binaan, panitia mengundang Anda hadir dan mencicipi hidangan tradisional yang mengandung bahan tidak sesuai keyakinan agama Anda. Sikap paling tepat yang Anda tunjukkan adalah...",
          o: [
            "Menolak hadir sejak awal dengan alasan agenda dinas mendadak agar tidak berada dalam posisi canggung",
            "Tetap mencicipi sedikit hidangan tersebut demi menghormati tuan rumah agar tidak dianggap sombong",
            "Menegur panitia di depan tamu undangan karena tidak menyediakan menu terpisah bagi tamu berbeda keyakinan",
            "Tetap hadir penuh hormat dan menolak santun hidangan tersebut sambil memilih menu lain",
            "Hadir sebentar untuk berfoto bersama tokoh adat lalu langsung meninggalkan acara sebelum jamuan makan dimulai"
          ],
          a: 3,
          s: [3, 1, 2, 5, 4],
          e: "Skor 5 (D) memadukan penghormatan tulus terhadap budaya lokal dengan keteguhan keyakinan pribadi secara santun. Jebakan skor 4 (E) terkesan hanya mengejar formalitas foto tanpa keterlibatan sosial yang hangat."
        },
        {
          q: "Dalam tim penyusun modul edukasi publik, seorang rekan menggunakan contoh ilustrasi keluarga yang selalu menempatkan satu suku tertentu sebagai pelaku pelanggaran aturan. Sebagai anggota tim penelaah, Anda sebaiknya...",
          o: [
            "Membiarkannya saja karena itu hanya ilustrasi fiktif yang tidak dimaksudkan untuk menghina suku mana pun",
            "Menghapus seluruh bagian ilustrasi dari modul agar dokumen hanya berisi teks peraturan tanpa gambar",
            "Menyebarkan draf modul tersebut ke grup pegawai lain untuk menanyakan apakah ilustrasi itu menyinggung",
            "Mengganti suku dalam ilustrasi tersebut dengan suku asal Anda sendiri agar tidak ada pihak yang tersinggung",
            "Mengusulkan penggantian ilustrasi yang netral dan merepresentasikan keberagaman Indonesia"
          ],
          a: 4,
          s: [1, 3, 2, 4, 5],
          e: "Skor 5 (E) mencegah stereotip etnis dalam produk resmi negara sekaligus menanamkan representasi inklusif. Jebakan skor 4 (D) tetap mempertahankan stereotip berbasis suku, hanya memindahkan targetnya."
        },
        {
          q: "Warga pendatang baru di sekitar kantor kelurahan mengeluhkan kesulitan mengurus surat pengantar karena ketua RT setempat cenderung mendahulukan warga asli yang sudah dikenalnya lama. Sebagai lurah, tindakan Anda adalah...",
          o: [
            "Membina ketua RT tentang standar layanan setara dan membuka kanal pengaduan",
            "Meminta warga pendatang lebih aktif mengikuti kegiatan warga dulu agar cepat akrab dengan ketua RT",
            "Mengambil alih seluruh kewenangan tanda tangan pengantar RT ke kelurahan tanpa berdiskusi dengan pengurus RT",
            "Menyarankan warga pendatang meminta bantuan tetangga asli setempat saat mengurus surat pengantar RT",
            "Membiarkan dinamika tersebut karena pemilihan ketua RT merupakan urusan internal warga lingkungan setempat"
          ],
          a: 0,
          s: [5, 3, 4, 2, 1],
          e: "Skor 5 (A) memperbaiki akar perilaku diskriminatif melalui pembinaan sekaligus memberi perlindungan kanal pengaduan bagi warga. Jebakan skor 4 (C) memotong koordinasi kelembagaan tanpa menyelesaikan bias layanan di tingkat RT."
        },
        {
          q: "Saat banjir melanda dua kelurahan bertetangga, posko pengungsian dipadati warga dari berbagai latar agama dan kelompok usia. Terjadi rebutan tempat istirahat yang nyaman di aula utama. Sebagai koordinator posko, Anda...",
          o: [
            "Membagi area aula berdasarkan kedatangan tercepat sehingga warga yang datang lebih awal berhak memilih tempat",
            "Menata zona prioritas bagi lansia, anak, disabilitas, dan ruang ibadah bersama",
            "Mengelompokkan pengungsi berdasarkan asal RT dan kesamaan agama agar mereka merasa lebih akrab",
            "Membiarkan warga mengatur sendiri penempatan tikarnya asalkan tidak terjadi keributan fisik di dalam aula",
            "Meminta seluruh kepala keluarga dewasa mengalah tidur di tenda luar tanpa memeriksa kondisi kesehatan mereka"
          ],
          a: 1,
          s: [2, 5, 3, 1, 4],
          e: "Skor 5 (B) menerapkan inklusivitas berbasis kerentanan dan kebutuhan dasar lintas identitas saat darurat. Jebakan skor 4 (E) tampak mengutamakan kelompok rentan, tetapi mengabaikan kondisi kesehatan orang dewasa yang mungkin sakit."
        },
        {
          q: "Instansi Anda menerima mahasiswa magang dari berbagai daerah di Indonesia. Beberapa pegawai sering menirukan logat bicara salah satu mahasiswa magang sebagai bahan candaan harian di ruang kerja. Sikap Anda adalah...",
          o: [
            "Ikut tersenyum sekadarnya agar tidak dianggap kaku oleh rekan kerja di ruangan tersebut",
            "Menasihati mahasiswa magang tersebut agar segera berlatih menghilangkan logat daerahnya supaya tidak diejek",
            "Mengingatkan rekan kerja secara persuasif bahwa logat daerah adalah kekayaan bangsa",
            "Memindahkan meja kerja mahasiswa magang ke ruangan lain yang lebih sepi agar tidak sering bertemu mereka",
            "Melaporkan langsung seluruh rekan kerja tersebut ke bagian kepegawaian tanpa pernah menegur mereka terlebih dahulu"
          ],
          a: 2,
          s: [1, 2, 5, 4, 3],
          e: "Skor 5 (C) menghentikan mikroagresi budaya secara konstruktif dan membangun iklim kerja yang saling menghormati. Jebakan skor 4 (D) justru mengisolasi korban alih-alih memperbaiki perilaku rekan kerja."
        },
        {
          q: "Anda ditugaskan menyosialisasikan program imunisasi di kampung adat yang memiliki kepercayaan turun-temurun terhadap pengobatan herbal lokal. Sebagian warga menolak karena mengira program pemerintah akan menghapus tradisi mereka. Strategi terbaik Anda adalah...",
          o: [
            "Menyampaikan ancaman sanksi administratif bagi keluarga yang menolak mengikuti program imunisasi nasional",
            "Menghentikan sosialisasi sementara lalu melaporkan kampung tersebut sebagai wilayah tidak kooperatif kepada dinas",
            "Membagikan brosur medis berbahasa ilmiah sebanyak-banyaknya kepada warga tanpa perlu melibatkan tokoh adat",
            "Menggandeng tokoh adat untuk menjelaskan imunisasi sebagai pelengkap penjagaan kesehatan",
            "Menjanjikan hadiah sembako dalam jumlah besar kepada setiap warga yang bersedia hadir tanpa menjelaskan manfaatnya"
          ],
          a: 3,
          s: [1, 2, 3, 5, 4],
          e: "Skor 5 (D) membangun kepercayaan melalui tokoh lokal dan memosisikan program negara secara harmonis tanpa merendahkan kearifan setempat. Jebakan skor 4 (E) mengandalkan insentif materi tanpa edukasi sehingga rawan penolakan berulang."
        },
        {
          q: "Di lingkungan kantor, sebuah kelompok kajian internal mulai sering menyebarkan materi yang merendahkan kelompok berbeda paham di grup pesan resmi dinas. Sebagai sesama pegawai yang melihat hal itu, langkah tepat Anda adalah...",
          o: [
            "Keluar dari grup pesan dinas secara diam-diam agar tidak ikut terlibat dalam perdebatan yang memanas",
            "Membalas unggahan tersebut dengan argumen panjang yang menyerang balik kelompok pengirim di grup dinas",
            "Menyimpan tangkapan layar lalu menyebarkannya ke media sosial publik agar instansi segera bertindak",
            "Membiarkannya karena setiap pegawai memiliki kebebasan berpendapat tentang keyakinan di ruang obrolan bersama",
            "Mengingatkan etika grup dinas dan melapor kepada pimpinan atau pembina kepegawaian"
          ],
          a: 4,
          s: [4, 2, 1, 3, 5],
          e: "Skor 5 (E) menjaga ruang komunikasi resmi tetap profesional dan bebas intoleransi melalui jalur pengawasan yang sah. Jebakan skor 4 (A) bersifat menghindar sehingga penyebaran paham intoleran di kanal dinas tetap berlanjut."
        },
        {
          q: "Kantor pelayanan Anda kerap dikunjungi warga lanjut usia dari desa terpencil yang belum terbiasa memakai mesin antrean layar sentuh. Beberapa petugas merasa terganggu karena harus terus-menerus membantu. Sebagai kepala seksi, Anda...",
          o: [
            "Menugaskan petugas pendamping bergilir dan menyederhanakan petunjuk visual loket",
            "Menghapus mesin antrean digital dan kembali sepenuhnya ke sistem buku tulis manual bagi seluruh pengunjung",
            "Meminta warga lansia selalu datang didampingi anggota keluarga muda setiap kali mengurus layanan kantor",
            "Memasang papan peringatan agar pengunjung membaca instruksi mesin dengan cermat sebelum memanggil petugas",
            "Mewajibkan satu petugas termuda saja yang membantu lansia setiap hari agar petugas senior fokus di loket"
          ],
          a: 0,
          s: [5, 3, 2, 1, 4],
          e: "Skor 5 (A) memadukan empati layanan inklusif, pemerataan beban tim, dan perbaikan desain petunjuk visual. Jebakan skor 4 (E) membebankan tugas pendampingan hanya pada satu orang sehingga tidak adil dan kurang berkelanjutan."
        },
        {
          q: "Dalam rapat penyusunan jadwal kerja lapangan, bertepatan dengan hari ibadah rutin salah satu anggota tim yang beragama minoritas di kantor. Mayoritas anggota tetap mendorong jadwal tersebut demi target cepat. Sebagai ketua tim, Anda...",
          o: [
            "Menyetujui jadwal mayoritas dan meminta anggota tersebut menyesuaikan diri demi kepentingan target instansi",
            "Mengatur ulang jadwal atau pembagian shift agar ibadah dan target tetap terjaga",
            "Membatalkan seluruh kegiatan lapangan pekan itu tanpa mencari alternatif waktu pengganti yang efektif",
            "Mengizinkan anggota tersebut tidak ikut lapangan sama sekali lalu membebankan tugasnya ke anggota lain",
            "Meminta anggota tersebut memilih antara mengikuti ibadah rutinnya atau mendapatkan nilai kinerja yang berkurang"
          ],
          a: 1,
          s: [2, 5, 3, 4, 1],
          e: "Skor 5 (B) menghormati hak beribadah setiap pegawai sekaligus menjaga pencapaian target secara adil melalui penjadwalan adaptif. Jebakan skor 4 (D) terkesan toleran, tetapi memicu ketidakadilan beban kerja bagi rekan lainnya."
        },
        {
          q: "Saat bertugas di daerah perbatasan negara, Anda mendapati sebagian warga lebih sering bertransaksi menggunakan mata uang negara tetangga karena keterbatasan akses penukaran rupiah. Sikap ASN yang paling konstruktif adalah...",
          o: [
            "Melaporkan langsung warga tersebut kepada aparat hukum agar diberikan sanksi tegas atas pelanggaran mata uang",
            "Memaklumi sepenuhnya kebiasaan tersebut karena kondisi ekonomi perbatasan memang sulit diubah oleh pemerintah",
            "Berkoordinasi dengan instansi terkait untuk memperluas akses rupiah sekaligus edukasi warga",
            "Mengimbau warga melalui spanduk saja agar mencintai rupiah tanpa menanyakan kendala transaksi di lapangan",
            "Melarang pedagang pasar tradisional melayani pembeli dari negara tetangga selama masa penugasan Anda berlangsung"
          ],
          a: 2,
          s: [2, 1, 5, 4, 3],
          e: "Skor 5 (C) mengatasi persoalan kebangsaan di perbatasan dari akar masalahnya melalui kolaborasi lintas instansi dan edukasi persuasif. Jebakan skor 4 (D) hanya berhenti pada imbauan simbolis tanpa solusi akses finansial."
        },
        {
          q: "Sebuah komunitas seni lokal mengusulkan penampilan tarian tradisional dalam pembukaan acara resmi instansi, tetapi sebagian panitia menganggapnya kuno dan lebih memilih hiburan musik modern. Sebagai penanggung jawab acara, Anda...",
          o: [
            "Menolak usulan komunitas seni lokal karena acara kementerian harus selalu tampil serba modern dan ringkas",
            "Menyetujui seluruh permintaan komunitas lokal tanpa menyesuaikan durasi dengan susunan protokol acara resmi",
            "Mengalihkan penampilan seni lokal ke area parkir luar gedung agar tidak mengganggu jalannya acara utama",
            "Memadukan pertunjukan seni lokal secara proporsional dalam susunan acara resmi",
            "Meminta komunitas seni lokal tampil secara sukarela pada sesi penutupan setelah seluruh pejabat pulang"
          ],
          a: 3,
          s: [2, 4, 1, 5, 3],
          e: "Skor 5 (D) mengapresiasi pelestarian budaya lokal secara bermartabat sambil tetap menjaga ketertiban protokol acara. Jebakan skor 4 (B) kurang mempertimbangkan manajemen waktu dan tata upacara resmi instansi."
        },
        {
          q: "Ketika terjadi bencana alam, Anda melihat rekan ASN mengunggah foto korban bencana dalam kondisi kurang layak ke media sosial pribadinya dengan alasan menggugah simpati donatur. Tindakan paling tepat Anda adalah...",
          o: [
            "Ikut membagikan unggahan tersebut agar bantuan donasi dari masyarakat luas semakin cepat terkumpul",
            "Membiarkannya karena niat rekan Anda baik untuk membantu mempercepat penggalangan bantuan bagi korban",
            "Menulis komentar teguran keras di kolom komentar unggahan tersebut agar menjadi pelajaran bagi pegawai lain",
            "Melaporkan akun media sosial rekan Anda ke platform terkait secara anonim tanpa pernah berbicara dengannya",
            "Mengingatkan secara pribadi agar menghapus foto demi menjaga martabat korban"
          ],
          a: 4,
          s: [1, 2, 3, 4, 5],
          e: "Skor 5 (E) melindungi martabat dan sensitivitas kemanusiaan korban bencana dengan teguran pribadi yang santun dan cepat. Jebakan skor 4 (D) lambat menghentikan penyebaran foto dan mengabaikan komunikasi kolegial yang efektif."
        },
        {
          q: "Seorang rekan kerja baru berasal dari daerah dengan tradisi keluarga besar yang sangat erat dan kerap menerima telepon keluarga saat jam kerja. Beberapa rekan mulai bergosip negatif tentang etos kerjanya. Sebagai rekan satu tim, Anda...",
          o: [
            "Berdiskusi hangat dengannya tentang batas jam kerja sekaligus meredam gosip tim",
            "Menegur rekan-rekan yang bergosip dengan keras lalu membiarkan kebiasaan menelepon tersebut tetap berlangsung",
            "Langsung melaporkan kebiasaan rekan baru tersebut kepada atasan agar segera diberikan surat peringatan disiplin",
            "Ikut menjaga jarak dengannya hingga ia menyadari sendiri bahwa kebiasaannya mengganggu konsentrasi ruang kerja",
            "Mengusulkan kepada kepala bagian agar seluruh pegawai dilarang membawa ponsel pribadi ke dalam ruangan kerja"
          ],
          a: 0,
          s: [5, 3, 4, 1, 2],
          e: "Skor 5 (A) menunjukkan empati lintas budaya sekaligus menjaga profesionalisme kerja dan keharmonisan tim. Jebakan skor 4 (C) langsung memilih jalur sanksi tanpa memberi kesempatan pembinaan kolegial yang persuasif."
        },
        {
          q: "Pemerintah pusat meluncurkan aplikasi survei kepuasan publik, tetapi sebagian masyarakat adat di wilayah kerja Anda tidak memiliki ponsel pintar dan lebih percaya musyawarah tatap muka. Sebagai penanggung jawab survei daerah, Anda...",
          o: [
            "Hanya mengumpulkan data dari warga yang memiliki ponsel pintar agar target pelaporan digital cepat selesai",
            "Menyediakan formulir fisik dan fasilitasi tatap muka lalu merekapnya ke sistem",
            "Mengisikan sendiri jawaban survei atas nama warga adat berdasarkan perkiraan umum kondisi layanan setempat",
            "Meminta warga adat meminjam ponsel milik perangkat desa secara bergantian tanpa pendampingan penjelasan pertanyaan",
            "Menyatakan wilayah masyarakat adat sebagai pengecualian permanen dari seluruh program evaluasi layanan pemerintah"
          ],
          a: 1,
          s: [2, 5, 1, 4, 3],
          e: "Skor 5 (B) menjamin suara masyarakat adat tetap terwakili secara inklusif dan akurat tanpa melanggar kewajiban pelaporan digital. Jebakan skor 4 (D) rawan bias pengisian karena warga tidak mendapat penjelasan yang memadai."
        },
        {
          q: "Dalam sebuah forum lintas sektor, muncul usulan mengganti nama gedung layanan publik yang selama ini memakai nama tokoh budaya lokal dengan singkatan bahasa asing agar terdengar kekinian. Pendapat profesional Anda adalah...",
          o: [
            "Mendukung penuh pergantian nama asing karena lebih mudah dipasarkan kepada generasi muda dan investor",
            "Menolak usulan tersebut secara emosional sambil menuduh pengusul tidak memiliki rasa cinta terhadap budaya daerah",
            "Mempertahankan nama tokoh lokal sebagai identitas sambil meningkatkan mutu layanan",
            "Mengusulkan penghapusan seluruh nama tokoh dari gedung pemerintah agar diganti dengan nomor blok saja",
            "Menyerahkan keputusan nama gedung kepada konsultan pemasaran swasta yang berpengalaman menangani citra publik"
          ],
          a: 2,
          s: [2, 3, 5, 4, 1],
          e: "Skor 5 (C) menghargai memori kolektif dan identitas budaya lokal sambil mengarahkan fokus pada esensi modernisasi, yaitu mutu layanan. Jebakan skor 4 (D) menghilangkan nilai historis ruang publik yang mempererat kebanggaan warga."
        }
      ],

      /* =========== TEKNOLOGI INFORMASI & KOMUNIKASI (26 soal) =========== */
      tik: [
        {
          q: "Unit kerja Anda berencana membuat aplikasi pelaporan internal baru, padahal instansi induk sudah memiliki sistem SPBE terintegrasi yang fiturnya serupa. Sebagai anggota tim perencana TIK, sikap paling tepat Anda adalah...",
          o: [
            "Tetap membangun aplikasi terpisah agar unit kerja memiliki kendali penuh atas tampilan dan penyimpanan datanya",
            "Mengusulkan integrasi atau pengembangan modul pada sistem SPBE yang sudah ada",
            "Membeli aplikasi komersial siap pakai dari vendor luar tanpa perlu memeriksa keterhubungannya dengan sistem induk",
            "Menunda seluruh proses digitalisasi pelaporan hingga seluruh aplikasi di kementerian dilebur menjadi satu versi",
            "Membuat dua sistem berjalan bersamaan agar pegawai bebas memilih aplikasi mana yang dirasa paling nyaman"
          ],
          a: 1,
          s: [2, 5, 1, 4, 3],
          e: "Skor 5 (B) selaras dengan Perpres 95/2018 tentang SPBE yang mencegah silo aplikasi, pemborosan anggaran, dan fragmentasi data. Jebakan skor 4 (D) terlalu pasif karena menunda perbaikan layanan sambil menunggu peleburan total."
        },
        {
          q: "Seorang rekan kerja meminta Anda mengirimkan file Excel berisi NIK, nomor telepon, dan alamat ratusan penerima bantuan melalui grup WhatsApp tidak resmi agar cepat dicek bersama. Tindakan sesuai UU 27/2022 PDP adalah...",
          o: [
            "Langsung mengirimkan file tersebut ke grup WhatsApp lalu menghapusnya setelah lima menit agar aman",
            "Mengirimkan file tersebut lewat pesan pribadi WhatsApp saja karena lebih tertutup dibanding grup kantor",
            "Menolak pengiriman lewat grup bebas dan memakai kanal resmi terenkripsi dengan akses terbatas",
            "Mengubah format file Excel menjadi gambar tangkapan layar agar datanya tidak mudah disalin oleh anggota grup",
            "Menolak seluruh permintaan data tersebut secara mutlak meskipun rekan Anda membutuhkannya untuk verifikasi tugas"
          ],
          a: 2,
          s: [2, 3, 5, 1, 4],
          e: "Skor 5 (C) mematuhi prinsip keamanan dan pembatasan akses data pribadi sesuai UU PDP tanpa menghambat kelancaran tugas verifikasi. Jebakan skor 4 (E) menghambat kolaborasi kerja sah karena tidak menawarkan kanal resmi yang aman."
        },
        {
          q: "Untuk mempercepat penyusunan naskah akademik kebijakan, seorang rekan menyalin draf rahasia instansi yang memuat data sensitif warga ke layanan AI generatif publik gratis. Sikap paling tepat Anda adalah...",
          o: [
            "Ikut menggunakan AI publik tersebut untuk bagian lain dokumen asalkan nama instansi dihapus terlebih dahulu",
            "Membiarkannya karena teknologi AI memang dianjurkan pemerintah untuk mempercepat efisiensi pekerjaan ASN",
            "Melarang keras seluruh penggunaan teknologi AI di kantor termasuk untuk belajar kerangka penulisan umum",
            "Mengingatkan bahaya kebocoran data dan menyarankan anonimisasi serta verifikasi manusia",
            "Menyalin langsung hasil tulisan AI publik ke dokumen resmi tanpa memeriksanya ulang agar target rapat tercapai"
          ],
          a: 3,
          s: [3, 2, 4, 5, 1],
          e: "Skor 5 (D) menerapkan tata kelola AI yang bertanggung jawab: melindungi data rahasia/pribadi sekaligus menjaga akurasi dari risiko halusinasi AI. Jebakan skor 4 (C) bersifat anti-inovasi dan menolak pemanfaatan AI secara aman."
        },
        {
          q: "Saat memeriksa laporan yang disusun menggunakan bantuan AI generatif, Anda menemukan dua nomor pasal undang-undang yang terdengar meyakinkan namun belum pernah Anda dengar sebelumnya. Langkah paling tepat adalah...",
          o: [
            "Tetap mencantumkannya karena AI generatif versi terbaru biasanya sudah terhubung dengan basis data hukum",
            "Menghapus saja kedua pasal tersebut dari laporan tanpa perlu mencari dasar hukum pengganti yang benar",
            "Mengubah redaksi kalimatnya sedikit agar tidak terlalu mencolok jika suatu saat diperiksa oleh pimpinan",
            "Menanyakan kembali kepada AI yang sama apakah kedua pasal tersebut benar ada sebelum mengirimkannya ke atasan",
            "Memverifikasi langsung pada situs JDIH resmi sebelum naskah digunakan"
          ],
          a: 4,
          s: [1, 3, 2, 4, 5],
          e: "Skor 5 (E) memitigasi risiko halusinasi AI dengan verifikasi silang pada sumber hukum otoritatif (JDIH). Jebakan skor 4 (D) keliru karena menanyakan ulang pada AI yang sama sering kali tetap menghasilkan pembenaran fiktif."
        },
        {
          q: "Anda menerima surel berlogo instansi kepegawaian yang meminta pembaruan kata sandi akun SSO dalam dua jam melalui tautan beralamat domain tidak resmi. Rekan sebelah meja mengaku sudah mengkliknya. Tindakan tercepat Anda adalah...",
          o: [
            "Tidak mengklik tautan, melapor ke tim IT, dan meminta rekan segera ganti sandi",
            "Menghapus surel tersebut dari kotak masuk Anda sendiri tanpa perlu memberi tahu rekan kerja lain",
            "Membuka tautannya lewat mode penyamaran peramban untuk memastikan apakah situs tersebut benar-benar palsu",
            "Membalas surel pengirim tersebut untuk menanyakan kebenaran identitas dan nomor surat tugas resminya",
            "Meneruskan surel tersebut ke seluruh grup kantor agar pegawai lain ikut menilai apakah tampilannya mencurigakan"
          ],
          a: 0,
          s: [5, 3, 2, 1, 4],
          e: "Skor 5 (A) memutus serangan phishing secara menyeluruh: melindungi akun sendiri, memitigasi akun rekan yang terpapar, dan mengaktifkan respons insiden tim IT. Jebakan skor 4 (E) justru berisiko membuat lebih banyak pegawai tidak sengaja mengklik tautan berbahaya."
        },
        {
          q: "Komputer di meja pelayanan tiba-tiba menampilkan layar terkunci bertuliskan permintaan tebusan untuk membuka seluruh file dokumen yang terenkripsi. Sebagai petugas pertama yang melihatnya, langkah darurat paling tepat adalah...",
          o: [
            "Segera memindahkan file tersisa menggunakan flashdisk pribadi agar data penting tidak ikut hilang",
            "Memutus koneksi jaringan komputer tersebut lalu segera melapor ke tim keamanan siber",
            "Memulai ulang komputer berkali-kali sambil mencoba mengunduh alat pembuka kunci gratis dari internet",
            "Memotret layar ancaman tersebut lalu menanyakan solusinya di forum teknologi terbuka media sosial",
            "Mendiskusikan dengan rekan loket untuk membayar sebagian kecil tebusan agar layanan warga tidak terhenti"
          ],
          a: 1,
          s: [2, 5, 3, 4, 1],
          e: "Skor 5 (B) menerapkan isolasi segera untuk mencegah penyebaran ransomware ke jaringan kantor sekaligus memicu penanganan forensik tim CSIRT/IT. Jebakan skor 4 (D) membuang waktu kritis isolasi dan membuka informasi kerentanan sistem ke publik."
        },
        {
          q: "Kepala bidang meminta Anda menempelkan gambar hasil pindai tanda tangan basahnya ke surat keputusan digital agar cepat dikirim, padahal instansi sudah menerapkan Tanda Tangan Elektronik (TTE) tersertifikasi BSrE. Sikap Anda adalah...",
          o: [
            "Menuruti permintaan tersebut karena sifatnya mendesak dan sudah mendapat persetujuan lisan dari kepala bidang",
            "Menempelkan pindai tanda tangan basah terlebih dahulu lalu meminta TTE menyusul pekan depan jika sempat",
            "Menjelaskan secara santun pentingnya keabsahan TTE BSrE dan membantu prosesnya",
            "Menolak tegas tanpa menawarkan bantuan apa pun lalu membiarkan surat keputusan tersebut tertunda",
            "Meminta staf lain yang menempelkan gambar tanda tangan tersebut agar Anda tidak menanggung risikonya"
          ],
          a: 2,
          s: [2, 3, 5, 4, 1],
          e: "Skor 5 (C) menjaga keabsahan hukum, integritas dokumen, dan nirsangkal TTE tersertifikasi BSrE sekaligus memberi solusi cepat bagi pimpinan. Jebakan skor 4 (D) patuh aturan namun kaku dan tidak solutif."
        },
        {
          q: "Instansi Anda resmi bermigrasi ke sistem persuratan elektronik baru. Beberapa pegawai senior kesulitan beradaptasi sehingga kerap menumpuk surat fisik di meja dan memperlambat disposisi. Sebagai agen perubahan digital, Anda...",
          o: [
            "Mengusulkan kepada pimpinan agar pegawai senior dibebaskan sementara dari kewajiban memakai sistem digital baru",
            "Mengerjakan seluruh input surat milik pegawai senior setiap hari agar target kinerja bidang tetap hijau",
            "Melaporkan keterlambatan pegawai senior tersebut dalam rapat evaluasi bulanan agar mereka merasa termotivasi",
            "Menyusun panduan ringkas visual dan mendampingi praktik langsung secara berkala",
            "Menyarankan mereka menonton video tutorial teknis berdurasi dua jam dari vendor di luar jam kerja"
          ],
          a: 3,
          s: [2, 3, 1, 5, 4],
          e: "Skor 5 (D) membangun kemandirian literasi digital lintas generasi melalui pendampingan terstruktur dan ramah pengguna. Jebakan skor 4 (E) kurang efektif bagi pemula karena terlalu panjang dan tidak interaktif."
        },
        {
          q: "Saat dinas luar di kedai kopi umum, Anda perlu segera mengakses portal kepegawaian dan mengunduh dokumen anggaran dinas menggunakan Wi-Fi gratis yang tersedia. Praktik keamanan siber paling tepat adalah...",
          o: [
            "Langsung terhubung ke Wi-Fi gratis tersebut asalkan nama jaringannya sama dengan nama kedai kopi",
            "Menggunakan Wi-Fi gratis tersebut cukup dengan mengaktifkan mode penyamaran pada peramban laptop dinas",
            "Meminta rekan di kantor membacakan isi dokumen anggaran melalui panggilan suara di tengah keramaian kedai",
            "Menunda seluruh pekerjaan hingga esok hari meskipun tenggat pengiriman dokumen anggaran jatuh pada malam ini",
            "Menggunakan tethering seluler pribadi atau VPN resmi instansi serta autentikasi MFA"
          ],
          a: 4,
          s: [1, 2, 3, 4, 5],
          e: "Skor 5 (E) melindungi lalu lintas data dinas dari penyadapan jaringan publik (man-in-the-middle) sekaligus menjaga ketepatan tenggat kerja. Jebakan skor 4 (D) menghindari risiko siber namun gagal memenuhi tenggat dinas."
        },
        {
          q: "Tim Anda menemukan adanya celah kebocoran data pribadi warga pada portal layanan daring instansi. Sesuai semangat UU 27/2022 tentang Pelindungan Data Pribadi, langkah prioritas paling tepat yang Anda rekomendasikan adalah...",
          o: [
            "Menutup celah segera, melapor pimpinan, dan menyiapkan notifikasi resmi maksimal 3x24 jam",
            "Memperbaiki celah secara diam-diam tanpa memberi tahu publik agar citra pelayanan instansi tetap terjaga",
            "Menunggu hasil audit eksternal bulan depan sebelum menyampaikan pemberitahuan kepada pihak mana pun",
            "Menghapus log akses server agar tidak ada pihak luar yang mengetahui kapan celah tersebut pertama kali muncul",
            "Mengumumkan langsung detail celah teknis server di media sosial kantor agar warga segera mengganti sandinya"
          ],
          a: 0,
          s: [5, 3, 4, 1, 2],
          e: "Skor 5 (A) mematuhi kewajiban mitigasi cepat dan pemberitahuan tertulis kebocoran data pribadi maksimal 3x24 jam sesuai UU PDP. Jebakan skor 4 (C) melanggar batas waktu pelaporan dan merugikan subjek data."
        },
        {
          q: "Seorang warga mengunggah keluhan bernada marah di media sosial mengenai layanan aplikasi instansi Anda yang sering gagal unggah dokumen. Sebagai admin pengelola kanal resmi, respons paling profesional Anda adalah...",
          o: [
            "Menghapus komentar warga tersebut agar tidak memengaruhi penilaian masyarakat lain terhadap aplikasi instansi",
            "Menanggapi santun, meminta detail kendala lewat pesan resmi, dan meneruskan ke tim teknis",
            "Membalas bahwa aplikasi sebenarnya lancar dan kemungkinan besar ponsel atau sinyal warga yang bermasalah",
            "Mengabaikan keluhan di media sosial karena instansi sudah menyediakan formulir pengaduan resmi di situs web",
            "Meminta warga tersebut mengirimkan foto KTP dan kata sandi akunnya di kolom komentar agar segera dicek"
          ],
          a: 1,
          s: [2, 5, 3, 4, 1],
          e: "Skor 5 (B) menggabungkan komunikasi publik empatik, perlindungan data pribadi via kanal privat, dan tindak lanjut teknis nyata. Jebakan skor 4 (D) terlalu kaku dan mengabaikan kecepatan respons layanan publik digital."
        },
        {
          q: "Anda menemukan sebuah flashdisk tidak bertuan tergeletak di lobi kantor pelayanan publik. Rekan Anda menyarankan mencolokkannya ke komputer kerja untuk melihat isi filenya supaya tahu siapa pemiliknya. Sikap Anda adalah...",
          o: [
            "Mencolokkannya ke komputer kerja yang sedang tidak terhubung ke internet lalu membuka file daftar isinya",
            "Membawanya pulang untuk diperiksa di laptop pribadi agar komputer kantor tidak ikut terkena virus",
            "Tidak mencolokkannya dan menyerahkannya kepada petugas keamanan atau tim IT",
            "Membuangnya langsung ke tempat sampah di lobi agar tidak ada pegawai lain yang tergoda menggunakannya",
            "Membiarkannya tetap tergeletak di lantai lobi hingga pemiliknya datang mencari sendiri nanti sore"
          ],
          a: 2,
          s: [2, 1, 5, 4, 3],
          e: "Skor 5 (C) mencegah serangan malware berbasis USB drop sekaligus menjaga prosedur barang temuan secara aman melalui tim berwenang. Jebakan skor 4 (D) menghilangkan barang yang mungkin milik warga atau bukti insiden keamanan."
        },
        {
          q: "Instansi Anda mewajibkan pengisian satu formulir daring untuk pendaftaran bantuan, tetapi beberapa desa binaan berada di wilayah blank spot sinyal seluler. Sebagai penanggung jawab program lapangan, solusi terbaik Anda adalah...",
          o: [
            "Meminta warga desa blank spot berjalan menuju ibu kota kecamatan sendiri untuk mengisi formulir daring",
            "Menghapus persyaratan pendaftaran daring bagi seluruh kecamatan agar tidak terkesan pilih kasih",
            "Mengalokasikan anggaran bantuan hanya untuk desa yang sudah memiliki jaringan internet stabil terlebih dahulu",
            "Menyediakan pencatatan luring terverifikasi oleh petugas untuk disinkronkan saat tersambung jaringan",
            "Memperpanjang tenggat pendaftaran daring satu minggu tanpa menyediakan fasilitas bantuan penginputan di lapangan"
          ],
          a: 3,
          s: [2, 3, 1, 5, 4],
          e: "Skor 5 (D) mengatasi kesenjangan infrastruktur digital (digital divide) tanpa mengorbankan integrasi data digital instansi. Jebakan skor 4 (E) tidak menyelesaikan hambatan utama berupa ketiadaan sinyal."
        },
        {
          q: "Dalam proyek Satu Data Daerah, dua dinas memakai format kode wilayah dan definisi indikator kemiskinan yang berbeda sehingga data sulit digabungkan di dasbor pimpinan. Langkah kolaboratif paling tepat adalah...",
          o: [
            "Memilih salah satu format dinas yang paling senior tanpa perlu mengubah sistem milik dinas lainnya",
            "Membuat dua grafik terpisah di dasbor pimpinan agar kedua dinas sama-sama merasa hasil kerjanya dihargai",
            "Meminta staf honorer menyalin dan mencocokkan ribuan baris data secara manual setiap akhir bulan",
            "Menunda peluncuran dasbor pimpinan hingga salah satu dinas bersedia mengalah mengganti seluruh arsip lamanya",
            "Memfasilitasi penyelarasan standar metadata dan interoperabilitas bersama walidata"
          ],
          a: 4,
          s: [2, 3, 4, 1, 5],
          e: "Skor 5 (E) menerapkan prinsip Satu Data Indonesia melalui standar data, metadata baku, dan peran walidata untuk interoperabilitas berkelanjutan. Jebakan skor 4 (C) tidak efisien, rawan salah manusia, dan tidak menyelesaikan akar masalah."
        },
        {
          q: "Rekan kerja Anda senang mengunggah swafoto di meja kantor ke media sosial pribadinya. Tanpa sadar, layar monitor di belakangnya memperlihatkan daftar nama dan NIK pemohon layanan dengan jelas. Tindakan Anda adalah...",
          o: [
            "Mengingatkannya secara pribadi untuk segera menghapus atau memburamkan layar di foto tersebut",
            "Membiarkannya karena tulisan di layar monitor terlihat cukup kecil jika dilihat dari layar ponsel biasa",
            "Mengunduh foto tersebut lalu melaporkannya langsung ke inspektorat sebagai pelanggaran berat disiplin ASN",
            "Menuliskan komentar di unggahan media sosialnya bahwa di belakangnya terdapat data pribadi warga",
            "Mengingatkannya pekan depan saat rapat evaluasi berkala agar seluruh pegawai sekaligus ikut mendengarkan"
          ],
          a: 0,
          s: [5, 1, 4, 2, 3],
          e: "Skor 5 (A) menghentikan paparan data pribadi (oversharing) secara cepat, efektif, dan kolegial sebelum meluas. Jebakan skor 4 (C) memperlambat penghapusan foto karena melewati jalur birokrasi tanpa tindakan pencegahan langsung."
        },
        {
          q: "Menjelang pemeliharaan server sistem layanan daring selama empat jam pada akhir pekan, Anda bertugas menyiapkan komunikasi publik. Praktik layanan digital yang paling bertanggung jawab adalah...",
          o: [
            "Langsung mematikan server saat jam pemeliharaan tiba karena akhir pekan biasanya jarang diakses warga",
            "Mengumumkan jadwal gangguan jauh hari, menyediakan estimasi selesai, dan kanal darurat",
            "Menampilkan halaman eror standar bawaan sistem tanpa penjelasan agar warga mengira jaringan sedang sibuk",
            "Mengumumkan pemeliharaan hanya di grup internal pegawai supaya tidak menimbulkan keluhan warga di media sosial",
            "Menunda pemeliharaan keamanan kritis tersebut tanpa batas waktu agar aplikasi tidak pernah mengalami jeda akses"
          ],
          a: 1,
          s: [2, 5, 1, 3, 4],
          e: "Skor 5 (B) menjaga transparansi, kepercayaan publik, dan kesiapan layanan alternatif selama pemeliharaan sistem terjadwal. Jebakan skor 4 (E) justru meningkatkan risiko serangan siber atau kerusakan sistem yang lebih parah."
        },
        {
          q: "Agar lebih cepat bekerja, beberapa pegawai di seksi Anda membagikan satu akun login sistem keuangan beserta kata sandinya di kertas tempel dekat monitor. Sebagai koordinator seksi yang baru menjabat, Anda...",
          o: [
            "Membiarkan kebiasaan itu sementara waktu asalkan kertas tempel kata sandi dipindahkan ke dalam laci meja",
            "Mengganti kata sandi akun bersama tersebut setiap sebulan sekali lalu membagikannya di grup pesan seksi",
            "Mewajibkan akun individual sesuai kewenangan dan mengaktifkan autentikasi dua faktor",
            "Menyita seluruh kertas tempel tersebut lalu memegang sendiri akun bersama untuk seluruh pegawai seksi",
            "Meminta pegawai menghafal kata sandi akun bersama tersebut tanpa perlu menulisnya di kertas tempel mana pun"
          ],
          a: 2,
          s: [1, 3, 5, 4, 2],
          e: "Skor 5 (C) menegakkan prinsip akuntabilitas jejak audit (audit trail) dan akses berbasis peran (RBAC) serta MFA. Jebakan skor 4 (D) menciptakan hambatan operasional dan tetap melanggar prinsip akun personal."
        },
        {
          q: "Tim pengembang situs web layanan publik instansi Anda hampir selesai membuat tampilan baru yang sangat modern, tetapi kontras warnanya rendah dan belum mendukung pembaca layar bagi tunanetra. Sebagai penguji layanan, Anda...",
          o: [
            "Menyetujui peluncuran situs web terlebih dahulu agar target serapan anggaran triwulan segera tercapai tepat waktu",
            "Meminta warga tunanetra tetap datang langsung ke loket fisik karena situs web ditujukan bagi pengguna umum",
            "Menambahkan satu kalimat permohonan maaf di bagian bawah situs web bahwa fitur disabilitas belum tersedia",
            "Merekomendasikan perbaikan kontras warna dan dukungan pembaca layar sebelum rilis",
            "Meminta tim pengembang menghapus seluruh elemen visual agar halaman hanya berisi teks polos hitam putih"
          ],
          a: 3,
          s: [2, 1, 3, 5, 4],
          e: "Skor 5 (D) memastikan transformasi digital pemerintah bersifat inklusif dan memenuhi standar aksesibilitas web bagi penyandang disabilitas. Jebakan skor 4 (E) mengorbankan kemudahan navigasi visual secara berlebihan."
        },
        {
          q: "Di grup pesan lintas instansi beredar informasi berantai tentang tautan pencairan tunjangan ASN yang mencantumkan nama kementerian, namun sumber situsnya tidak jelas. Sikap literasi digital paling tepat adalah...",
          o: [
            "Langsung meneruskannya ke grup kantor Anda dengan tambahan catatan agar rekan lain mengecek sendiri kebenarannya",
            "Mengklik tautannya terlebih dahulu menggunakan ponsel dinas untuk memastikan apakah benar ada formulir pencairan",
            "Mendiamkan pesan tersebut di grup lintas instansi agar tidak terkesan menggurui pegawai dari instansi lain",
            "Menyimpan tautan tersebut untuk dicoba pada malam hari saat lalu lintas jaringan internet kantor sedang lengang",
            "Memverifikasi ke kanal resmi kementerian lalu mengingatkan grup agar tidak menyebarkannya"
          ],
          a: 4,
          s: [2, 1, 4, 3, 5],
          e: "Skor 5 (E) mempraktikkan prinsip saring sebelum sharing sekaligus melindungi sesama ASN dari jebakan hoaks dan phishing. Jebakan skor 4 (C) bersifat pasif sehingga membiarkan pegawai lain berisiko menjadi korban."
        },
        {
          q: "Seorang rekan meminta Anda menuliskan ringkasan rapat strategis berstatus terbatas menggunakan alat perekam dan transkripsi cloud gratis milik pihak ketiga yang servernya tidak diketahui. Respons terbaik Anda adalah...",
          o: [
            "Menolak layanan cloud tak terverifikasi dan mencatat manual atau memakai aplikasi resmi",
            "Tetap memakai aplikasi transkripsi gratis tersebut lalu segera menghapus rekamannya setelah teks selesai disalin",
            "Mengizinkan perekaman hanya pada separuh durasi rapat yang dianggap tidak terlalu sensitif oleh panitia",
            "Meminta peserta rapat berbicara menggunakan kode samaran agar tetap aman direkam oleh aplikasi cloud gratis",
            "Membiarkan rekan tersebut merekamnya sendiri selama akun yang dipakai bukan atas nama pribadi Anda"
          ],
          a: 0,
          s: [5, 3, 2, 4, 1],
          e: "Skor 5 (A) melindungi kerahasiaan informasi negara dari risiko penyimpanan pihak ketiga yang tidak sesuai standar keamanan SPBE. Jebakan skor 4 (D) tetap membuka metadata dan isi pembicaraan ke server eksternal tidak resmi."
        },
        {
          q: "Saat menyusun formulir pendaftaran daring kegiatan seminar publik, seorang staf mengusulkan penambahan kolom nomor KK, nama ibu kandung, dan penghasilan bulanan agar data instansi semakin lengkap. Sebagai penelaah, Anda...",
          o: [
            "Menyetujui usulan tersebut karena data tambahan mungkin suatu saat berguna untuk analisis demografi instansi",
            "Menghapus kolom yang tidak relevan dengan tujuan seminar sesuai prinsip minimisasi data",
            "Mempertahankan seluruh kolom tersebut namun menjadikannya bersifat opsional tanpa penjelasan tujuannya kepada peserta",
            "Mengganti kolom nama ibu kandung saja dengan unggahan foto KTP asli agar validasi peserta lebih meyakinkan",
            "Menyimpan seluruh data tambahan tersebut di folder komputer pribadi Anda agar tidak diakses pegawai lain"
          ],
          a: 1,
          s: [2, 5, 4, 1, 3],
          e: "Skor 5 (B) menerapkan prinsip minimisasi data dalam UU 27/2022 PDP: hanya mengumpulkan data pribadi yang relevan dan proporsional dengan tujuan layanan. Jebakan skor 4 (C) tetap berisiko mengumpulkan data sensitif berlebih tanpa dasar kebutuhan jelas."
        },
        {
          q: "Instansi Anda hendak mengadopsi dashboard analitik berbasis data real-time, tetapi sebagian unit masih enggan memperbarui data karena takut kekurangan kinerjanya terlihat transparan. Langkah strategis Anda dalam rapat adalah...",
          o: [
            "Mewajibkan pembaruan data disertai ancaman pemotongan tunjangan kinerja secara langsung bagi unit yang terlambat",
            "Menyembunyikan grafik unit yang kinerjanya masih merah agar tidak menimbulkan rasa malu di hadapan pimpinan",
            "Menjelaskan manfaat dasbor untuk perbaikan cepat dan menyepakati jadwal pembaruan realistis",
            "Mengisi angka perkiraan sementara pada unit yang belum melapor agar tampilan dasbor selalu terlihat penuh",
            "Mengembalikan sistem pelaporan ke format berkas tahunan saja hingga seluruh unit siap terbuka secara sukarela"
          ],
          a: 2,
          s: [4, 2, 5, 1, 3],
          e: "Skor 5 (C) membangun budaya kerja berbasis data melalui edukasi manfaat perbaikan berkelanjutan dan kesepakatan implementasi yang terukur. Jebakan skor 4 (A) hanya mengandalkan tekanan sanksi tanpa membangun kesadaran kolaboratif."
        },
        {
          q: "Laptop dinas Anda mengalami pembaruan sistem keamanan otomatis tepat sebelum rapat daring penting dimulai, tetapi sebelumnya Anda sering menunda pembaruan itu selama berminggu-minggu. Pembelajaran praktik digital paling tepat adalah...",
          o: [
            "Mematikan fitur pembaruan otomatis sistem operasi secara permanen agar tidak pernah mengganggu jadwal rapat",
            "Menggunakan laptop pribadi tanpa antivirus resmi untuk seluruh rapat dinas agar tidak terganggu aturan IT",
            "Meminta tim IT menghapus kebijakan pembaruan keamanan berkala pada seluruh perangkat milik pegawai bidang Anda",
            "Menjadwalkan pembaruan rutin di luar jam sibuk serta menyiapkan perangkat cadangan resmi",
            "Menunda pembaruan keamanan hingga akhir tahun saat seluruh kegiatan rapat besar instansi sudah selesai"
          ],
          a: 3,
          s: [2, 3, 1, 5, 4],
          e: "Skor 5 (D) memadukan disiplin keamanan perangkat (patch management) dengan kesiapan kontinjensi operasional. Jebakan skor 4 (E) membiarkan kerentanan siber terbuka terlalu lama."
        },
        {
          q: "Dalam koordinasi proyek lintas instansi, Anda menerima dokumen PDF hasil pemindaian yang berisi tabel ribuan data sehingga sulit diolah ulang oleh tim analitik. Untuk mendorong keterbukaan dan efisiensi data, usulan Anda adalah...",
          o: [
            "Menerima saja file PDF tersebut lalu memerintahkan seluruh staf mengetik ulang datanya secara bergantian",
            "Mengembalikan dokumen tersebut dengan surat keberatan keras tanpa memberikan rekomendasi format yang diharapkan",
            "Mengunggah file PDF tersebut ke situs konverter daring gratis tidak dikenal agar cepat berubah menjadi Excel",
            "Meminta instansi pengirim membacakan ringkasan angka utamanya saja saat rapat tanpa perlu menyerahkan tabelnya",
            "Meminta format terbuka terstruktur (seperti CSV atau Excel) melalui kanal pertukaran resmi"
          ],
          a: 4,
          s: [3, 2, 1, 4, 5],
          e: "Skor 5 (E) menerapkan prinsip data terbuka dan machine-readable sesuai Satu Data Indonesia sambil tetap menjaga keamanan kanal pertukaran. Jebakan skor 4 (D) mengurangi akurasi analisis karena tidak memperoleh data mentah terstruktur."
        },
        {
          q: "Seorang warga mengadukan bahwa nomor teleponnya terus menerima pesan penawaran produk swasta tak lama setelah ia mengisi formulir layanan daring di instansi Anda. Sebagai pejabat pengelola layanan digital, tindakan Anda adalah...",
          o: [
            "Mengaudit akses data, menelusuri dugaan kebocoran, dan menindaklanjuti pengaduan secara transparan",
            "Menyampaikan kepada warga bahwa kebocoran nomor telepon bisa terjadi dari aplikasi lain di luar instansi Anda",
            "Mengganti seluruh tampilan formulir daring tanpa memeriksa siapa saja pegawai yang mengunduh basis datanya",
            "Meminta warga memblokir sendiri nomor pengirim pesan promosi tersebut karena hal itu umum terjadi sekarang",
            "Menutup sementara formulir pengaduan warga agar laporan serupa tidak semakin banyak masuk ke sistem"
          ],
          a: 0,
          s: [5, 3, 4, 2, 1],
          e: "Skor 5 (A) menunjukkan akuntabilitas pengendali data pribadi melalui audit akses, investigasi, dan komunikasi transparan kepada pelapor. Jebakan skor 4 (C) hanya mengubah tampilan luar tanpa menelusuri potensi penyalahgunaan internal."
        },
        {
          q: "Instansi Anda mengembangkan asisten chatbot layanan publik 24 jam. Setelah uji coba, chatbot sering memberi jawaban keliru untuk kasus pengaduan khusus yang rumit. Sebagai ketua tim pengembangan, perbaikan paling tepat adalah...",
          o: [
            "Tetap meluncurkan chatbot penuh tanpa perubahan karena mayoritas pertanyaan warga biasanya bersifat sederhana",
            "Menambahkan eskalasi mulus ke petugas manusia dan memperbarui basis pengetahuan secara berkala",
            "Mematikan proyek chatbot secara permanen karena teknologi otomatis dianggap tidak cocok untuk layanan publik",
            "Memasang pernyataan bahwa instansi tidak bertanggung jawab atas segala kesalahan informasi yang diberikan chatbot",
            "Membatasi chatbot hanya menjawab salam pembuka lalu menyuruh semua warga langsung datang ke kantor fisik"
          ],
          a: 1,
          s: [2, 5, 3, 1, 4],
          e: "Skor 5 (B) menerapkan desain layanan digital human-in-the-loop: otomatisasi untuk pertanyaan rutin dengan eskalasi tepat ke petugas manusia untuk kasus kompleks. Jebakan skor 4 (E) menggagalkan tujuan utama efisiensi layanan digital."
        }
      ]
    };

    Object.keys(DATA).forEach(function (id) {
      if (!Array.isArray(QZ[id])) QZ[id] = [];
      DATA[id].forEach(function (item) {
        var dup = QZ[id].some(function (ex) {
          return ex && ex.q === item.q;
        });
        if (!dup && QZ[id].length < 50) QZ[id].push(item);
      });
    });

    if (typeof window !== "undefined") {
      window.__TKP_BANK50_B_V268 = {
        sos: DATA.sos.length,
        tik: DATA.tik.length,
        total: DATA.sos.length + DATA.tik.length
      };
    }
  } catch (e) {}
})();
