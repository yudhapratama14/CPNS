(function(){
  "use strict";
  try {
    if (typeof QZ === "undefined") return;

    function pushDedup(key, items) {
      if (!Array.isArray(QZ[key])) QZ[key] = [];
      var seen = Object.create(null);
      for (var i = 0; i < QZ[key].length; i++) {
        if (QZ[key][i] && QZ[key][i].q) seen[QZ[key][i].q] = true;
      }
      for (var j = 0; j < items.length; j++) {
        var it = items[j];
        if (it && it.q && !seen[it.q]) {
          seen[it.q] = true;
          QZ[key].push(it);
        }
      }
    }

    var prof = [
      {
        q: "Menjelang Pilkada, akun media sosial pribadi Anda ditandai rekan lama pada unggahan kampanye pasangan calon tertentu dengan kalimat dukungan yang mencantumkan jabatan ASN Anda. Sikap paling profesional adalah...",
        o: [
          "Menghapus tanda tag segera lalu melaporkan insiden tersebut secara resmi kepada atasan.",
          "Menghapus tanda tag segera lalu mengunci pengaturan privasi akun agar tidak terulang di masa mendatang.",
          "Tidak mengambil tindakan atas unggahan tersebut karena Anda tidak ikut mengomentari atau menyukai postingan itu.",
          "Membalas di kolom komentar dengan pernyataan panjang bahwa akun Anda hanya dipakai untuk kepentingan pribadi.",
          "Menonaktifkan seluruh akun pribadi secara permanen agar tidak pernah terseret isu politik."
        ],
        a: 0,
        s: [5, 4, 2, 3, 1],
        e: "Skor 5 memutus afiliasi publik sekaligus membangun dokumentasi preventif ke atasan sesuai asas netralitas UU 20/2023. Jebakan skor 4 hanya mengamankan akun tanpa pemberitahuan kedinasan sehingga rentan disalahartikan bila tangkapan layar terlanjur beredar."
      },
      {
        q: "Anda ditunjuk menjadi anggota pokja pengadaan alat kesehatan, lalu mendapati perusahaan milik adik ipar Anda ikut mendaftar sebagai peserta tender. Tindakan terbaik Anda adalah...",
        o: [
          "Tetap menilai seluruh peserta secara objektif sesuai dokumen penawaran tanpa memberi perlakuan khusus pada keluarga.",
          "Mengajukan deklarasi benturan kepentingan tertulis kepada pimpinan dan mundur dari keanggotaan pokja.",
          "Meminta adik ipar menarik berkas pendaftarannya diam-diam agar posisi Anda di pokja tetap aman.",
          "Melanjutkan proses evaluasi tetapi menyerahkan penilaian berkas perusahaan adik ipar kepada anggota pokja lain.",
          "Memberi tahu rekan pokja secara lisan agar mereka lebih ketat mengawasi penilaian Anda."
        ],
        a: 1,
        s: [3, 5, 2, 4, 1],
        e: "Skor 5 memenuhi kewajiban deklarasi konflik kepentingan dan penarikan diri agar integritas pengadaan bebas dari potensi bias. Jebakan skor 4 tampak solutif, tetapi kehadiran Anda di pokja tetap melanggar prinsip independensi pengadaan."
      },
      {
        q: "Setelah sosialisasi program daerah selesai, panitia lokal menitipkan amplop berisi uang saku di luar SPPD resmi yang baru Anda temukan setibanya di kantor. Langkah paling tepat adalah...",
        o: [
          "Menyimpan amplop tersebut di brankas kantor sambil menunggu kesempatan bertemu panitia pada kunjungan berikutnya.",
          "Mengembalikan uang tersebut melalui transfer pribadi kepada panitia disertai pesan penolakan yang sopan.",
          "Melaporkan penerimaan gratifikasi ke UPG atau KPK maksimal 30 hari kerja sejak diterima.",
          "Menyerahkan uang tersebut ke kas sosial unit kerja agar bermanfaat bagi pegawai yang sedang terkena musibah.",
          "Meminta arahan rekan senior terlebih dahulu apakah nominal tersebut masih tergolong wajar diterima."
        ],
        a: 2,
        s: [3, 4, 5, 2, 1],
        e: "Skor 5 taat pada rezim pelaporan gratifikasi paling lambat 30 hari kerja melalui UPG atau KPK agar status hukumnya jelas. Jebakan skor 4 tampak berintegritas, namun pengembalian pribadi tanpa pencatatan resmi menghilangkan jejak akuntabilitas gratifikasi."
      },
      {
        q: "Menjelang akhir tahun anggaran, bendahara menyarankan pembuatan kuitansi fiktif sementara agar serapan anggaran unit mencapai 95 persen sebelum barang benar-benar dikirim. Sikap Anda adalah...",
        o: [
          "Menyetujui sementara asalkan barang dipastikan tiba pada pekan pertama tahun anggaran berikutnya sesuai kontrak.",
          "Meminta rekan lain menandatangani berita acara serah terima agar Anda tidak menanggung risiko hukum.",
          "Menunda penandatanganan hingga barang tiba sambil meminta bendahara menyiapkan alasan administratif keterlambatan.",
          "Menolak tegas pembuatan SPJ fiktif dan mencatat realisasi anggaran sesuai kondisi barang sebenarnya.",
          "Mengajukan keberatan panjang dalam rapat unit lalu mengikuti keputusan suara terbanyak agar tidak memecah tim."
        ],
        a: 3,
        s: [1, 2, 4, 5, 3],
        e: "Skor 5 menjaga prinsip akuntabilitas keuangan negara karena SPJ fiktif melanggar hukum meski demi target serapan. Jebakan skor 4 masih membuka celah rekayasa alasan administratif, padahal pelaporan wajib berbasis realisasi riil."
      },
      {
        q: "Seorang jurnalis menghubungi Anda secara pribadi untuk meminta salinan draf kebijakan tarif layanan yang belum disahkan pimpinan dengan dalih transparansi publik. Respons Anda adalah...",
        o: [
          "Memberikan ringkasan poin utama secara lisan saja dengan syarat tidak mencantumkan nama Anda sebagai sumber.",
          "Mengabaikan pesan jurnalis tersebut agar Anda tidak terlibat dalam polemik pemberitaan media massa.",
          "Menjelaskan secara panjang lebar isi draf kebijakan agar media tidak menulis berita yang keliru.",
          "Meminta izin rekan satu tim terlebih dahulu sebelum memutuskan bagian mana yang boleh dibagikan.",
          "Menolak sopan karena bersifat rahasia jabatan dan mengarahkan konfirmasi ke PPID resmi instansi."
        ],
        a: 4,
        s: [2, 4, 1, 3, 5],
        e: "Skor 5 menegakkan kewajiban menjaga rahasia jabatan sekaligus tetap menghormati keterbukaan informasi lewat kanal PPID resmi. Jebakan skor 4 menghindar tanpa memberi jalur informasi sah, sedangkan membocorkan draf melanggar UU 20/2023."
      },
      {
        q: "Pimpinan menuntut laporan evaluasi program selesai hari ini juga, tetapi data dari dua kecamatan masih mengandung anomali angka yang belum terverifikasi. Langkah profesional Anda adalah...",
        o: [
          "Menyerahkan data terverifikasi kepada pimpinan disertai laporan anomali dan jadwal susulan revisinya.",
          "Tetap memasukkan angka sementara dari dua kecamatan tersebut dengan catatan kaki kecil agar laporan selesai tepat waktu.",
          "Menunda pengiriman seluruh laporan tanpa memberi kabar kepada pimpinan sampai seluruh data benar-benar bersih.",
          "Mengoreksi sendiri angka yang janggal berdasarkan tren bulan lalu agar laporan terlihat rapi dan konsisten.",
          "Mengirimkan laporan apa adanya lalu mengirim surat klarifikasi kepada kepala kecamatan setelah rapat pimpinan selesai."
        ],
        a: 0,
        s: [5, 4, 3, 1, 2],
        e: "Skor 5 menyeimbangkan ketepatan waktu dan integritas data melalui komunikasi transparan kepada pimpinan. Jebakan skor 4 tetap memasukkan data tak terverifikasi yang berisiko menyesatkan pengambilan keputusan strategis."
      },
      {
        q: "Rekan satu ruangan sering pulang dua jam lebih awal tanpa izin dan meminta Anda menutupi ketidakhadirannya bila atasan menanyakan keberadaannya. Sikap Anda sesuai PP 94/2021 adalah...",
        o: [
          "Mengingatkan rekan tersebut secara kekeluargaan berkali-kali agar sadar sendiri tanpa pernah melaporkannya ke atasan.",
          "Menolak menutupi ketidakhadiran serta mengingatkan rekan sebelum melapor berjenjang bila terus berulang.",
          "Mengatakan kepada atasan bahwa Anda tidak tahu keberadaannya agar terhindar dari konflik antarteman.",
          "Membantu menyelesaikan sebagian tugasnya agar pelayanan unit tidak terganggu akibat ketidakhadirannya.",
          "Mengambil foto mejanya yang kosong lalu menyebarkannya ke grup pegawai agar menimbulkan efek jera."
        ],
        a: 1,
        s: [4, 5, 3, 2, 1],
        e: "Skor 5 menegakkan disiplin ASN secara tegas, objektif, dan berjenjang sesuai PP 94/2021. Jebakan skor 4 berhenti pada teguran informal tanpa eskalasi sehingga membiarkan pelanggaran jam kerja merusak kinerja kolektif."
      },
      {
        q: "Anda baru menerima surat penugasan mendadak untuk audit lapangan luar kota pada hari yang sama dengan acara ulang tahun keluarga yang sudah lama direncanakan. Keputusan Anda adalah...",
        o: [
          "Meminta rekan menggantikan tugas luar kota tersebut dengan janji Anda akan mengganti jadwalnya bulan depan.",
          "Berangkat ke lokasi audit tetapi meminta izin pulang lebih awal sebelum seluruh berkas selesai diperiksa.",
          "Memenuhi penugasan dinas secara penuh dan mengomunikasikan penjadwalan ulang acara kepada keluarga.",
          "Mengajukan cuti mendadak pada hari keberangkatan karena acara keluarga sudah dipersiapkan sejak jauh hari.",
          "Menanyakan kepada atasan apakah audit lapangan bisa diubah menjadi pemeriksaan berkas secara daring saja."
        ],
        a: 2,
        s: [3, 2, 5, 1, 4],
        e: "Skor 5 mendahulukan kepentingan dinas dan akuntabilitas penugasan resmi di atas agenda pribadi yang dapat dijadwal ulang. Jebakan skor 4 mencoba menegosiasikan metode audit demi kepentingan pribadi, padahal verifikasi lapangan dibutuhkan untuk validitas temuan."
      },
      {
        q: "Saat menyusun penilaian kinerja (SKP) bawahan, Anda menemukan staf yang sangat ramah dan rajin membantu urusan pribadi Anda, tetapi capaian target utamanya di bawah standar. Tindakan Anda adalah...",
        o: [
          "Memberi nilai baik agar motivasi kerjanya terjaga sambil memberinya teguran lisan secara tertutup.",
          "Menyamakan nilainya dengan rata-rata tim agar tidak menimbulkan kecemburuan sosial di lingkungan kerja.",
          "Menurunkan nilainya drastis tanpa penjelasan rinci agar ia segera menyadari kelemahan kinerjanya.",
          "Menilai objektif berbasis capaian bukti kinerja dan menyusun rencana pembinaan perbaikan target.",
          "Meminta rekan sejawatnya ikut menilai supaya Anda tidak merasa canggung menyampaikan nilai sebenarnya."
        ],
        a: 3,
        s: [2, 1, 3, 5, 4],
        e: "Skor 5 menerapkan sistem merit yang objektif berbasis bukti sekaligus menjalankan fungsi pembinaan atasan. Jebakan skor 4 mengalihkan tanggung jawab penilaian yang seharusnya menjadi kewenangan penuh pejabat penilai kinerja."
      },
      {
        q: "Anda memiliki usaha daring kecil-kecilan di luar jam kantor. Suatu hari, klien usaha Anda adalah pemohon izin yang berkasnya kebetulan masuk ke meja verifikasi Anda. Sikap paling tepat adalah...",
        o: [
          "Memproses berkas izinnya sesuai urutan antrean biasa tanpa menyinggung transaksi usaha pribadi Anda.",
          "Menunda proses verifikasi berkasnya beberapa hari agar tidak dicurigai rekan kerja sebagai perlakuan istimewa.",
          "Meminta klien membatalkan pesanan usaha Anda terlebih dahulu sebelum berkas izinnya mulai diverifikasi.",
          "Menyampaikan secara lisan kepada pemohon bahwa urusan bisnis dan pelayanan publik harus dipisahkan secara tegas.",
          "Melaporkan potensi konflik kepentingan ke atasan dan meminta pengalihan verifikasi berkas ke petugas lain."
        ],
        a: 4,
        s: [3, 2, 1, 4, 5],
        e: "Skor 5 mencegah bias dan persepsi benturan kepentingan lewat pelaporan formal serta pengalihan berkas. Jebakan skor 4 hanya mengandalkan pernyataan lisan, padahal hubungan transaksional tetap melekat bila Anda sendiri yang memverifikasi."
      },
      {
        q: "Inspektorat sedang mengaudit unit Anda dan meminta dokumen pengadaan tahun lalu yang ternyata terselip akibat perpindahan arsip. Reaksi paling akuntabel adalah...",
        o: [
          "Menyampaikan kendala pencarian secara jujur dalam berita acara sementara sambil melacak arsip bersama tim.",
          "Meminta tim arsip membuat ulang salinan dokumen dari file komputer agar auditor segera menerima berkas lengkap.",
          "Menyerahkan dokumen lain yang mirip terlebih dahulu sambil mencari berkas asli agar tidak mendapat catatan temuan.",
          "Menjelaskan secara panjang bahwa kehilangan berkas adalah kesalahan petugas arsip lama sebelum Anda bergabung.",
          "Menunda pertemuan dengan auditor hingga seluruh berkas berhasil ditemukan walaupun melewati tenggat audit."
        ],
        a: 0,
        s: [5, 2, 1, 3, 4],
        e: "Skor 5 mengedepankan transparansi, kooperatif terhadap pengawasan internal, dan pencarian terstruktur. Jebakan skor 4 menghambat jadwal audit resmi tanpa pelaporan kondisi riil, sedangkan mencetak ulang tanpa keterangan melanggar integritas bukti."
      },
      {
        q: "Atasan memberikan tugas baru yang membutuhkan keterampilan analisis data tingkat lanjut yang belum Anda kuasai, sementara tenggat waktunya dua pekan. Langkah terbaik Anda adalah...",
        o: [
          "Menolak penugasan tersebut secara halus dan mengusulkan rekan lain yang latar pendidikannya lebih sesuai.",
          "Mempelajari metode analisis secara mandiri bersama ahli internal sambil melaporkan progres berkala.",
          "Mengerjakan menggunakan rumus sederhana yang Anda kuasai saja asalkan tabel laporan tetap tersaji rapi.",
          "Meminta perpanjangan tenggat satu bulan di awal agar Anda bisa mengikuti kursus berbayar terlebih dahulu.",
          "Menyerahkan seluruh pengolahan data mentah kepada staf magang yang lebih paham perangkat lunak statistik."
        ],
        a: 1,
        s: [3, 5, 2, 4, 1],
        e: "Skor 5 mencerminkan nilai Kompeten dalam BerAKHLAK: belajar mandiri cepat, memanfaatkan kolaborasi internal, dan menjaga akuntabilitas progres. Jebakan skor 4 langsung meminta mundur tenggat tanpa upaya belajar dan asesmen kapasitas awal."
      },
      {
        q: "Anda menemukan celah dalam SOP pelayanan yang memungkinkan pemohon memanfaatkan calo untuk mempercepat penerbitan dokumen. Tindakan profesional Anda adalah...",
        o: [
          "Memperketat pemeriksaan hanya pada berkas yang masuk ke loket Anda sendiri agar tetap bersih.",
          "Membahas celah SOP tersebut di grup obrolan tidak resmi pegawai agar semua orang lebih waspada.",
          "Mendokumentasikan celah SOP dan mengajukan usulan revisi alur verifikasi resmi kepada pimpinan.",
          "Memasang pengumuman peringatan anticolo buatan sendiri di dinding loket tanpa persetujuan kepala unit.",
          "Menunggu adanya laporan pengaduan masyarakat terlebih dahulu sebelum mengusulkan perbaikan prosedur."
        ],
        a: 2,
        s: [4, 3, 5, 2, 1],
        e: "Skor 5 menyelesaikan masalah secara sistemik melalui usulan revisi SOP berbasis bukti kepada pimpinan. Jebakan skor 4 hanya berdampak lokal pada loket sendiri sehingga celah sistem di loket lain tetap terbuka."
      },
      {
        q: "Kendaraan dinas operasional yang Anda pegang diminta pinjam oleh saudara dekat untuk mengantar keperluan hajatan keluarga pada akhir pekan. Sikap Anda adalah...",
        o: [
          "Mengizinkan pemakaian hanya di dalam kota dengan syarat saudara menanggung seluruh biaya bahan bakar.",
          "Meminjamkannya sebentar setelah melepas pelat dinas merah agar tidak menjadi sorotan masyarakat sekitar.",
          "Meminta izin lisan kepada kepala subbagian umum apakah kendaraan boleh dipakai saat hari libur.",
          "Menolak permintaan secara santun karena aset negara khusus dinas, lalu membantu mencarikan sewa mobil.",
          "Mengantar sendiri keluarga dengan kendaraan dinas tersebut agar keamanan dan perawatannya tetap terpantau."
        ],
        a: 3,
        s: [2, 1, 3, 5, 4],
        e: "Skor 5 mematuhi larangan penggunaan barang milik negara untuk kepentingan pribadi tanpa memutus empati keluarga. Jebakan skor 4 tetap menyalahgunakan aset negara meski dikemudikan sendiri oleh pemegang kendaraan."
      },
      {
        q: "Dalam rapat evaluasi lintas bidang, usulan inovasi Anda dikritik tajam oleh kepala bidang lain karena dinilai belum memperhitungkan beban administrasi di unitnya. Respons Anda adalah...",
        o: [
          "Mempertahankan konsep awal secara penuh karena rancangan Anda sudah disetujui oleh atasan langsung.",
          "Menarik kembali seluruh usulan inovasi tersebut agar rapat tidak berlarut dalam perdebatan terbuka.",
          "Mencatat keberatannya lalu menyampaikan pembelaan tertulis kepada pimpinan setelah rapat berakhir.",
          "Menanyakan balik apa kontribusi unitnya selama ini sebelum menilai kelemahan rancangan Anda.",
          "Menerima masukan dengan tenang lalu menyempurnakan rancangan berbasis data beban kerjanya."
        ],
        a: 4,
        s: [2, 3, 4, 1, 5],
        e: "Skor 5 menunjukkan kedewasaan profesional, kolaborasi, dan orientasi solusi berbasis data. Jebakan skor 4 memindahkan diskusi menjadi pembelaan sepihak ke pimpinan, bukan sinkronisasi operasional antarunit."
      },
      {
        q: "Anda mendelegasikan penyusunan laporan bulanan kepada staf baru, lalu saat presentasi pimpinan ditemukan kesalahan tabel yang cukup fatal. Sikap akuntabel Anda adalah...",
        o: [
          "Mengakui kelalaian supervisi secara terbuka lalu segera mengirimkan revisi laporan terverifikasi.",
          "Menjelaskan di hadapan pimpinan bahwa tabel tersebut disusun staf baru yang masih dalam tahap penyesuaian.",
          "Meminta staf baru tersebut langsung menjelaskan kesalahannya di depan forum agar ia belajar bertanggung jawab.",
          "Mengakui kekurangan laporan namun mengusulkan penundaan evaluasi hingga staf baru mendapat pelatihan khusus.",
          "Menjelaskan bahwa aplikasi pengolah data sempat bermasalah saat proses penggabungan berkas terakhir."
        ],
        a: 0,
        s: [5, 2, 3, 4, 1],
        e: "Skor 5 menegaskan prinsip akuntabilitas delegasi: tugas dapat didelegasikan, tetapi tanggung jawab mutu tetap pada pemberi tugas. Jebakan skor 4 menunda solusi revisi cepat dan mengalihkan fokus ke pelatihan staf."
      },
      {
        q: "Sebuah vendor perangkat lunak menawarkan fasilitas liburan keluarga berkedok seminar teknologi di luar kota bagi pejabat penentu spesifikasi teknis. Tindakan Anda adalah...",
        o: [
          "Menghadiri seminarnya saja tanpa membawa keluarga agar tetap bisa mempelajari produk terbaru secara gratis.",
          "Menolak undangan tersebut dan meminta vendor memaparkan spesifikasi produk di kantor secara resmi.",
          "Meminta rekan lain yang tidak terlibat penentuan spesifikasi agar menggantikan kehadiran Anda di acara itu.",
          "Menyetujui undangan setelah memastikan tidak ada kewajiban tertulis untuk memenangkan vendor tersebut.",
          "Menerima undangan terlebih dahulu lalu melaporkan seluruh biaya akomodasinya ke UPG setelah acara selesai."
        ],
        a: 1,
        s: [3, 5, 2, 1, 4],
        e: "Skor 5 mencegah potensi gratifikasi dan konflik kepentingan sejak hulu tanpa menutup ruang evaluasi produk secara profesional. Jebakan skor 4 keliru karena gratifikasi yang jelas berpotensi benturan kepentingan wajib ditolak sejak awal, bukan dinikmati dulu lalu dilaporkan."
      },
      {
        q: "Unit kerja Anda menerapkan kebijakan baru yang memperketat verifikasi berkas sehingga sempat dikeluhkan sebagian pegawai karena menambah beban kerja. Sikap Anda adalah...",
        o: [
          "Menjalankan kebijakan baru hanya pada berkas bernilai besar agar beban kerja harian tetap terkendali.",
          "Ikut menyampaikan keluhan kepada serikat pegawai sebelum mencoba menerapkan prosedur baru selama sebulan.",
          "Mematuhi standar baru secara konsisten sambil mendata hambatan teknis untuk bahan evaluasi resmi.",
          "Mengajak rekan kerja menyepakati penyederhanaan langkah verifikasi secara internal tanpa mengubah hasil akhir.",
          "Menunggu arahan tambahan dari pimpinan pusat karena aturan baru tersebut dianggap belum siap diterapkan."
        ],
        a: 2,
        s: [2, 3, 5, 4, 1],
        e: "Skor 5 memadukan loyalitas pada regulasi dengan sikap konstruktif berbasis data evaluasi. Jebakan skor 4 mengubah prosedur resmi secara sepihak di luar kewenangan yang justru mencederai standar kepatuhan."
      },
      {
        q: "Seorang anggota DPRD menghubungi Anda untuk menanyakan status permohonan izin usaha milik konstituennya dan meminta agar berkas tersebut didahulukan dari antrean. Respons Anda adalah...",
        o: [
          "Mempercepat berkasnya secara diam-diam agar hubungan kelembagaan dengan legislatif tetap harmonis.",
          "Menolak memberikan informasi apa pun karena seluruh data pemohon bersifat rahasia bagi pihak luar.",
          "Mengalihkan panggilan teleponnya langsung ke atasan Anda tanpa memberi penjelasan prosedur sama sekali.",
          "Menjelaskan posisi antrean sesuai SOP secara santun dan menegaskan layanan berjalan tanpa diskriminasi.",
          "Berjanji akan memeriksa berkasnya lebih dahulu pada hari itu juga sepanjang seluruh persyaratannya lengkap."
        ],
        a: 3,
        s: [1, 3, 4, 5, 2],
        e: "Skor 5 menegakkan kesetaraan pelayanan dan integritas birokrasi secara komunikatif dan profesional. Jebakan skor 4 memindahkan beban komunikasi ke atasan tanpa berani menyampaikan prinsip SOP secara santun."
      },
      {
        q: "Di tengah padatnya target triwulan, Anda menemukan ketidaksesuaian kecil antara nota belanja ATK dan daftar barang yang diterima gudang sebesar Rp150.000. Tindakan Anda adalah...",
        o: [
          "Menunda penelusuran selisih kecil tersebut agar waktu Anda terfokus mengejar target program utama.",
          "Menutup selisih tersebut menggunakan uang pribadi Anda agar proses pelaporan keuangan segera tuntas.",
          "Mencatat selisihnya di buku catatan pribadi untuk digabungkan saat pemeriksaan akhir tahun nanti.",
          "Menegur penyedia secara lisan dan memintanya mengganti selisih barang pada pemesanan bulan depan.",
          "Menahan pengesahan penerimaan untuk verifikasi ulang bersama penyedia serta koreksi nota resmi."
        ],
        a: 4,
        s: [1, 2, 3, 4, 5],
        e: "Skor 5 membuktikan integritas tidak mengenal batas nominal kecil: verifikasi dan koreksi dokumen wajib tuntas sebelum pengesahan. Jebakan skor 4 membiarkan dokumen tidak akurat disahkan dengan janji lisan yang rentan menjadi temuan audit."
      },
      {
        q: "Anda diundang menjadi narasumber seminar berbayar oleh universitas swasta pada jam kerja dinas dengan topik yang berkaitan langsung dengan tugas jabatan Anda. Langkah tepat adalah...",
        o: [
          "Meminta izin tertulis atasan dengan memastikan tugas utama aman sesuai ketentuan honorarium ASN.",
          "Mengambil cuti tahunan satu hari penuh agar Anda bebas menerima honorarium tanpa terikat aturan dinas.",
          "Datang memenuhi undangan secara gratis tanpa surat tugas supaya tidak melanggar ketentuan gratifikasi.",
          "Mengirimkan materi presentasi saja kepada panitia dan meminta rekan lain hadir mewakili Anda.",
          "Menerima undangan langsung karena berbagi ilmu di kampus merupakan bagian dari pengabdian masyarakat."
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 memastikan legalitas penugasan, keberlangsungan tugas pokok, dan kepatuhan regulasi honorarium resmi. Jebakan skor 4 mengambil cuti untuk menghindari aturan dinas, padahal topik berkaitan langsung dengan jabatan sehingga tetap perlu izin dan kepatuhan kode etik."
      },
      {
        q: "Menjelang rotasi jabatan, Anda diminta menyerahkan seluruh pekerjaan kepada pengganti yang baru akan bergabung pekan depan. Agar transisi berjalan profesional, Anda...",
        o: [
          "Menyimpan seluruh file kerja di folder bersama lalu menyerahkan tautannya pada hari terakhir kerja.",
          "Menyusun dokumen serah terima berisi status berkas beserta tenggat kritis dan kontak pentingnya.",
          "Menyelesaikan hanya berkas yang mudah dan menyerahkan berkas bermasalah agar ditangani pejabat baru.",
          "Mengajak pengganti makan siang santai untuk menceritakan dinamika internal kantor secara informal.",
          "Menunggu pengganti menghubungi Anda terlebih dahulu bila ia mengalami kesulitan memahami pekerjaan lama."
        ],
        a: 1,
        s: [4, 5, 1, 3, 2],
        e: "Skor 5 menjamin kesinambungan layanan publik melalui dokumentasi serah terima yang sistematis dan akuntabel. Jebakan skor 4 hanya memindahkan file mentah tanpa peta prioritas, risiko, dan status tindak lanjut."
      },
      {
        q: "Anda menyadari aplikasi layanan publik yang Anda kelola mengalami galat sehingga 40 pemohon menerima notifikasi jadwal yang salah. Langkah pertama paling bertanggung jawab adalah...",
        o: [
          "Memperbaiki galat sistem diam-diam terlebih dahulu lalu berharap pemohon mengecek ulang jadwalnya sendiri.",
          "Menunggu laporan pengaduan masuk dari pemohon agar Anda tahu siapa saja yang benar-benar terdampak.",
          "Memperbaiki galat bersama tim TI dan mengirim koreksi resmi ke pemohon terdampak.",
          "Membuat pengumuman singkat di papan informasi kantor tanpa mengirimkan pemberitahuan ulang secara daring.",
          "Melaporkan galat tersebut kepada pimpinan lalu menunggu surat keputusan sebelum menghubungi para pemohon."
        ],
        a: 2,
        s: [2, 1, 5, 3, 4],
        e: "Skor 5 memadukan perbaikan akar masalah teknis dan pemulihan layanan secara proaktif kepada warga terdampak. Jebakan skor 4 terlalu birokratis sehingga menunda informasi koreksi yang sangat mendesak bagi pemohon."
      },
      {
        q: "Rekan satu tim menyalin sebagian besar naskah kajian milik instansi lain tanpa mencantumkan sumber untuk mengejar tenggat laporan kebijakan. Sikap Anda sebagai ketua tim adalah...",
        o: [
          "Tetap mengirimkan naskah tersebut dahulu lalu memperbaiki daftar pustakanya bila diminta oleh pimpinan.",
          "Menghapus sendiri bagian yang disalin tanpa memberi tahu rekan agar hubungan tim tetap terjaga.",
          "Mempertahankan bagian tersebut karena dokumen kajian hanya digunakan untuk konsumsi internal pimpinan.",
          "Meminta revisi sitasi dan parafrasa berbasis data lokal, serta memberi pembinaan etika penulisan.",
          "Melaporkan tindakan plagiarisme rekan tersebut ke bagian kepegawaian sebelum mendiskusikannya di tim."
        ],
        a: 3,
        s: [2, 3, 1, 5, 4],
        e: "Skor 5 menjaga integritas akademik dan profesionalisme dokumen kebijakan sekaligus membina anggota tim secara tepat. Jebakan skor 4 langsung melakukan eskalasi sanksi tanpa memberi kesempatan koreksi dan pembinaan oleh ketua tim."
      },
      {
        q: "Saat melakukan survei kepuasan masyarakat, seorang kolega menyarankan agar kuesioner hanya dibagikan kepada warga yang terlihat senang supaya indeks kepuasan unit meningkat. Sikap Anda adalah...",
        o: [
          "Membagikan kuesioner kepada warga yang senang lebih banyak agar hasil survei tetap terlihat stabil.",
          "Menyetujui usulan tersebut hanya untuk triwulan ini karena unit sedang mengejar predikat wilayah bebas korupsi.",
          "Menyerahkan sepenuhnya pembagian kuesioner kepada kolega tersebut agar Anda tidak terlibat langsung.",
          "Menolak usulan tersebut secara halus namun membiarkan kolega menerapkan cara itu di loket pelayanannya.",
          "Menolak manipulasi sampel dan menjalankan survei acak sesuai metodologi agar perbaikan layanan tepat sasaran."
        ],
        a: 4,
        s: [2, 1, 3, 4, 5],
        e: "Skor 5 menegakkan akuntabilitas data dan esensi survei kepuasan sebagai cermin perbaikan layanan, bukan sekadar angka kosmetik. Jebakan skor 4 menolak secara pasif tanpa mencegah praktik bias di unit yang sama."
      },
      {
        q: "Atasan langsung Anda memberi disposisi lisan untuk mencairkan dana bantuan sebelum hasil verifikasi lapangan selesai karena pemohon merupakan tokoh berpengaruh. Tindakan paling profesional adalah...",
        o: [
          "Menyampaikan keberatan berbasis aturan dan mempercepat verifikasi lapangan secara sah.",
          "Meminta atasan menuliskan disposisi tersebut di atas kertas bermeterai agar tanggung jawab ada padanya.",
          "Mencairkan sebagian dana terlebih dahulu sebagai jalan tengah sambil menunggu tim verifikasi pulang.",
          "Menunda pencairan tanpa memberi kabar kepada atasan sampai seluruh berkas verifikasi selesai ditandatangani.",
          "Melaksanakan perintah lisan tersebut karena kepatuhan kepada atasan merupakan kewajiban utama ASN."
        ],
        a: 0,
        s: [5, 4, 2, 3, 1],
        e: "Skor 5 menjaga kepatuhan hukum sekaligus memberi solusi percepatan verifikasi yang sah tanpa melanggar prosedur. Jebakan skor 4 hanya mencari tameng tertulis atas tindakan yang tetap melanggar regulasi pencairan."
      },
      {
        q: "Anda diberi mandat menjadi pembina apel pagi, tetapi semalam Anda lembur menyelesaikan laporan nasional sehingga bangun sedikit terlambat. Keputusan terbaik Anda adalah...",
        o: [
          "Meminta rekan menggantikan tanpa melapor ke pimpinan agar apel tetap berjalan seperti biasa.",
          "Segera mengabari pimpinan untuk pelimpahan sementara lalu menyusul hadir ke kantor secepatnya.",
          "Mengajukan izin sakit mendadak agar tidak tercatat terlambat pada daftar hadir apel pagi.",
          "Datang langsung setelah apel selesai lalu menjelaskan alasan lembur kepada seluruh staf di ruangan.",
          "Meminta jadwal apel diundur 20 menit agar Anda tetap bisa memimpin sesuai jadwal semula."
        ],
        a: 1,
        s: [4, 5, 1, 3, 2],
        e: "Skor 5 mengedepankan transparansi, akuntabilitas kehadiran, dan kesinambungan agenda kedinasan. Jebakan skor 4 melimpahkan mandat secara informal tanpa sepengetahuan pimpinan yang memberi tugas."
      },
      {
        q: "Dalam sebuah proyek lintas kementerian, mitra kerja mengirim draf perjanjian yang mengandung klausul merugikan kepentingan instansi Anda jika terjadi sengketa. Sikap Anda adalah...",
        o: [
          "Menandatangani draf tersebut karena jadwal peluncuran program sudah diumumkan kepada media nasional.",
          "Mencoret langsung klausul yang merugikan lalu mengirim balik tanpa catatan diskusi resmi.",
          "Mengkaji ulang bersama bagian hukum instansi dan mengajukan revisi klausul secara terukur ke mitra.",
          "Menolak seluruh kerja sama tersebut karena mitra dianggap tidak memiliki iktikad baik sejak awal.",
          "Menyetujui klausul tersebut dengan asumsi sengketa antarinstansi pemerintah jarang sekali terjadi."
        ],
        a: 2,
        s: [1, 4, 5, 3, 2],
        e: "Skor 5 melindungi kepentingan negara melalui telaah hukum formal dan negosiasi profesional yang menjaga sinergi. Jebakan skor 4 bertindak sepihak tanpa pelibatan bagian hukum dan tata krama korespondensi kelembagaan."
      },
      {
        q: "Anda menemukan akun media sosial pegawai di unit Anda kerap mengunggah keluhan bernada menghina masyarakat pemohon layanan di jam kerja. Tindakan Anda sebagai rekan sejawat adalah...",
        o: [
          "Mengambil tangkapan layar unggahannya lalu membagikannya ke grup kantor agar ia merasa malu.",
          "Tidak menanggapi unggahan tersebut karena akun pribadi dianggap ranah kebebasan berekspresi.",
          "Memberi komentar teguran keras secara terbuka di unggahan tersebut agar masyarakat tahu itu sikap pribadi.",
          "Mengingatkannya secara pribadi tentang kode etik ASN dan melapor ke atasan bila tetap berlanjut.",
          "Memutus pertemanan daring dengan rekan tersebut agar Anda tidak ikut terseret bila unggahannya viral."
        ],
        a: 3,
        s: [1, 2, 4, 5, 3],
        e: "Skor 5 menjaga martabat korps ASN dan etika komunikasi dengan teguran persuasif terlebih dahulu lalu eskalasi berjenjang bila diabaikan. Jebakan skor 4 menegur di ruang publik yang justru memperluas eskalasi krisis citra instansi."
      },
      {
        q: "Program pelatihan peningkatan kompetensi dari BPSDM ditawarkan bertepatan dengan masa kerja normal yang cukup sibuk di unit Anda. Sikap profesional Anda adalah...",
        o: [
          "Menolak kesempatan pelatihan karena khawatir pekerjaan rutin di meja Anda akan menumpuk banyak.",
          "Mendaftar pelatihan secara daring lalu memutar materinya tanpa menyimak sambil mengerjakan tugas harian.",
          "Mengikuti pelatihan penuh dan menyerahkan seluruh pekerjaan rutin Anda kepada rekan tanpa koordinasi.",
          "Meminta pimpinan menunda seluruh target kerja unit selama Anda mengikuti pelatihan tersebut.",
          "Mengatur prioritas tugas, koordinasi serah sementara ke atasan, lalu ikut pelatihan."
        ],
        a: 4,
        s: [2, 3, 1, 4, 5],
        e: "Skor 5 menyeimbangkan kewajiban pengembangan kompetensi UU 20/2023 dengan kesinambungan operasional unit. Jebakan skor 4 membebankan penundaan target organisasi, padahal pengaturan prioritas dan koordinasi transisi bisa menjaga keduanya."
      }
    ];

    var anti = [
      {
        q: "Dalam grup WhatsApp resmi bidang, seorang pegawai meneruskan video berdurasi pendek yang mengajak menolak upacara bendera karena dianggap bertentangan dengan tafsir keyakinan tertentu. Langkah paling tepat adalah...",
        o: [
          "Mengingatkan sopan fungsi grup dinas sambil meluruskan nilai kebangsaan lalu melapor ke atasan.",
          "Mengeluarkan pegawai tersebut dari grup secara langsung tanpa pemberitahuan agar pesan tidak dibaca anggota lain.",
          "Membalas dengan perdebatan teologis panjang di dalam grup supaya anggota lain memahami kesalahannya.",
          "Menghapus pesan di perangkat pribadi Anda dan memilih diam agar suasana kerja tetap tenang.",
          "Mengambil tangkapan layar lalu menyebarkannya ke ruang publik daring sebagai bentuk peringatan."
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 meredam penyebaran narasi intoleran secara santun, menjaga fungsi ruang dinas, dan mengaktifkan pembinaan berjenjang. Jebakan skor 4 memutus komunikasi secara sepihak tanpa pelaporan pembinaan yang terukur."
      },
      {
        q: "Seorang rekan kerja baru secara konsisten menolak berjabat tangan dan menolak satu tim dengan pegawai berbeda agama bahkan untuk rapat proyek rutin. Sikap profesional Anda adalah...",
        o: [
          "Membiarkannya bekerja sendiri di proyek terpisah agar target unit tetap tercapai tanpa gesekan sosial.",
          "Berdialog empatik soal kerja tim profesional, lalu melapor ke atasan bila tetap eksklusif.",
          "Menyindir sikap eksklusifnya di forum rapat mingguan agar ia sadar keberagaman di lingkungan ASN.",
          "Memaksanya tetap berjabat tangan dengan seluruh anggota tim sebagai simbol komitmen toleransi.",
          "Mengusulkan kepada rekan lain agar tidak mengajaknya makan siang atau berdiskusi bersama lagi."
        ],
        a: 1,
        s: [3, 5, 2, 4, 1],
        e: "Skor 5 membedakan ranah keyakinan pribadi (seperti berjabat tangan) dengan kewajiban kolaborasi profesional lintas keyakinan serta menempuh pembinaan berjenjang. Jebakan skor 4 keliru karena memaksakan gestur fisik bukan esensi moderasi; yang wajib ditegakkan adalah kerja sama non-diskriminatif."
      },
      {
        q: "Menjelang hari besar keagamaan, beredar rekaman suara berbasis AI (deepfake) yang mencatut tokoh masyarakat setempat seolah menyerukan pengusiran warga pendatang. Tindakan Anda sebagai ASN adalah...",
        o: [
          "Meneruskan rekaman itu ke grup keluarga dengan tambahan keterangan agar semua orang berhati-hati.",
          "Menyimpan rekaman tersebut untuk bahan diskusi internal kantor sambil menunggu klarifikasi resmi dari media.",
          "Menahan penyebaran lalu memverifikasi lewat kanal cek fakta resmi dan melaporkannya ke aparat atau Komdigi.",
          "Membuat unggahan balasan bernada keras di akun pribadi untuk mengecam pembuat rekaman tersebut.",
          "Menghapus rekaman dari ponsel Anda tanpa memberi tahu siapa pun karena khawatir ikut diperiksa."
        ],
        a: 2,
        s: [2, 3, 5, 4, 1],
        e: "Skor 5 memutus rantai hoaks deepfake sekaligus mengaktifkan mekanisme verifikasi dan pelaporan resmi guna mencegah konflik horizontal. Jebakan skor 4 emosional dan berisiko ikut memviralkan narasi provokatif."
      },
      {
        q: "Anda mendapati mading di mushola kantor dipasangi selebaran anonim yang mendiskreditkan Pancasila dan mengajak pegawai mengikuti kajian tertutup di luar instansi. Langkah paling tepat adalah...",
        o: [
          "Membiarkan selebaran tersebut terpasang sementara sambil mengamati siapa pegawai yang membacanya paling lama.",
          "Merobek selebaran tersebut di depan jamaah lain lalu membuangnya ke tempat sampah tanpa melapor.",
          "Memotret selebaran itu lalu menyebarkannya ke seluruh grup pegawai untuk menanyakan siapa pemasangnya.",
          "Mendokumentasikan selebaran sebagai bukti, menurunkannya, lalu melapor ke pengelola fasilitas dan atasan.",
          "Menempelkan poster Pancasila tepat di atas selebaran tersebut tanpa melaporkan kejadian ke pihak mana pun."
        ],
        a: 3,
        s: [2, 3, 1, 5, 4],
        e: "Skor 5 mengamankan netralitas fasilitas negara dari propaganda anti-Pancasila sekaligus menyediakan bukti bagi pembinaan instansi. Jebakan skor 4 sekadar menutup gejala visual tanpa memberi informasi deteksi dini kepada pimpinan."
      },
      {
        q: "Saat melayani warga di loket, seorang pemohon melontarkan ujaran kebencian yang merendahkan suku pemohon lain di antrean sehingga suasana memanas. Respons Anda adalah...",
        o: [
          "Menghentikan seluruh layanan loket hari itu sampai kedua pihak sepakat berdamai di luar gedung.",
          "Meminta pemohon yang dihina agar bersabar dan pindah ke ruang tunggu lain demi meredam keributan.",
          "Memarahi pelaku ujaran kebencian dengan suara keras agar pengunjung lain melihat ketegasan petugas.",
          "Tetap memproses berkas tanpa berkomentar apa pun karena petugas hanya berwenang soal administrasi.",
          "Menengahi tenang sambil menegakkan aturan antidiskriminasi serta melibatkan keamanan bila perlu."
        ],
        a: 4,
        s: [2, 3, 4, 1, 5],
        e: "Skor 5 melindungi martabat semua warga secara tegas namun santun sambil menjaga kelancaran dan keamanan ruang publik. Jebakan skor 4 bereaksi keras secara emosional yang justru berpotensi memicu eskalasi kericuhan."
      },
      {
        q: "Rekan kerja Anda mengajak seluruh staf menyumbang dana kemanusiaan melalui rekening pribadi sebuah lembaga yang tidak terdaftar resmi dan diduga terafiliasi kelompok ekstrem. Sikap Anda adalah...",
        o: [
          "Menolak santun sambil menyarankan penyaluran lewat lembaga resmi serta melapor risiko ke atasan.",
          "Menolak ikut menyumbang secara pribadi tanpa memperingatkan rekan lain agar tidak terjadi perdebatan.",
          "Menyumbang nominal kecil saja demi menjaga kerukunan tim asalkan niat Anda murni untuk kemanusiaan.",
          "Menuduh rekan tersebut terlibat jaringan terorisme di depan pegawai lain agar semua orang menjauhinya.",
          "Memeriksa sendiri latar belakang lembaga tersebut berbulan-bulan sebelum memutuskan apakah perlu melapor."
        ],
        a: 0,
        s: [5, 4, 1, 2, 3],
        e: "Skor 5 mencegah risiko pendanaan ilegal secara persuasif dengan alternatif resmi (seperti Baznas/PMI) dan pelaporan dini. Jebakan skor 4 hanya menyelamatkan diri sendiri sementara rekan kerja lain tetap rentan terpapar."
      },
      {
        q: "Dalam rapat penyusunan program pemberdayaan desa, seorang peserta mengusulkan agar bantuan hanya diberikan kepada warga yang berasal dari kelompok mayoritas setempat. Tanggapan Anda adalah...",
        o: [
          "Mencatat usulan tersebut untuk dibahas tertutup bersama tokoh mayoritas agar tidak memicu penolakan.",
          "Menolak usulan secara santun dan menegaskan bantuan negara wajib inklusif berbasis kebutuhan warga.",
          "Menyetujui pembagian porsi lebih besar bagi mayoritas sebagai bentuk kompromi agar program cepat berjalan.",
          "Menunda rapat tanpa batas waktu sampai seluruh peserta memiliki kesadaran toleransi yang sama.",
          "Menyerahkan keputusan sepenuhnya kepada pemungutan suara peserta rapat agar terlihat demokratis."
        ],
        a: 1,
        s: [2, 5, 1, 4, 3],
        e: "Skor 5 menegakkan prinsip keadilan sosial dan non-diskriminasi konstitusional secara langsung namun elegan. Jebakan skor 4 justru menghambat layanan masyarakat tanpa memberikan pelurusan prinsip yang tegas."
      },
      {
        q: "Anda menemukan akun media sosial milik bawahan Anda rutin menyukai dan membagikan konten kelompok terlarang yang menyerukan penggantian bentuk NKRI. Tindakan paling tepat adalah...",
        o: [
          "Langsung mengusulkan pemecatan tidak hormat tanpa perlu melakukan klarifikasi kepada pegawai tersebut.",
          "Mengabaikan aktivitas tersebut selama kinerja hariannya di kantor masih memenuhi target SKP.",
          "Mengumpulkan bukti, melakukan klarifikasi awal, lalu meneruskan ke BKPSDM untuk pembinaan.",
          "Meminta bawahan tersebut menghapus akun media sosialnya saja agar tidak terdeteksi tim pengawas siber.",
          "Membahas temuan tersebut bersama staf lain di ruangan untuk memastikan apakah mereka melihat hal sama."
        ],
        a: 2,
        s: [4, 1, 5, 3, 2],
        e: "Skor 5 menerapkan deteksi dini berbasis bukti, klarifikasi proporsional, dan eskalasi prosedural ke BKPSDM/Inspektorat tanpa main hakim sendiri. Jebakan skor 4 melompati mekanisme pemeriksaan disiplin dan pembinaan berjenjang."
      },
      {
        q: "Di sebuah forum diskusi pemuda binaan dinas, seorang peserta menyebarkan narasi bahwa demokrasi dan UUD 1945 adalah sumber kegagalan bangsa. Cara paling efektif meresponsnya adalah...",
        o: [
          "Mengusir peserta tersebut keluar ruangan saat itu juga agar pemikirannya tidak menular ke peserta lain.",
          "Mengalihkan topik diskusi ke materi teknis lain agar forum tidak berubah menjadi debat ideologi.",
          "Menyerahkan bantahan kepada peserta lain sementara Anda bertindak pasif sebagai pengamat saja.",
          "Mendengar tenang, lalu meluruskan fungsi konstitusi lewat dialog kritis berbasis data.",
          "Mencatat identitasnya secara sepihak lalu menyerahkannya ke kepolisian setempat tanpa membuka dialog."
        ],
        a: 3,
        s: [2, 4, 3, 5, 1],
        e: "Skor 5 menggunakan pendekatan kontra-narasi dialogis yang cerdas untuk memperkuat literasi konstitusi seluruh peserta forum. Jebakan skor 4 membiarkan narasi anti-konstitusi menggantung tanpa pelurusan yang mencerahkan."
      },
      {
        q: "Saat perayaan hari kemerdekaan, sebagian warga di wilayah binaan Anda enggan memasang bendera Merah Putih karena terpengaruh ceramah provokatif di media sosial. Langkah Anda adalah...",
        o: [
          "Melaporkan daftar rumah yang tidak memasang bendera ke aparat agar segera diberikan sanksi tegas.",
          "Memasang bendera sendiri di depan rumah mereka pada malam hari tanpa persetujuan pemilik rumah.",
          "Membiarkan pilihan mereka karena pemasangan bendera dianggap sekadar simbol seremonial tahunan.",
          "Mengirim surat peringatan resmi bernada ancaman pencabutan bantuan sosial bagi warga yang menolak.",
          "Menggandeng tokoh agama dan masyarakat setempat untuk berdialog hangat mengenai makna persatuan."
        ],
        a: 4,
        s: [4, 2, 1, 3, 5],
        e: "Skor 5 menerapkan pendekatan persuasif dan kolaboratif bersama tokoh lokal yang paling efektif memulihkan rasa kebangsaan. Jebakan skor 4 dan 3 bersifat koersif sehingga berisiko memperdalam polarisasi dan resistensi."
      },
      {
        q: "Sebuah komunitas di kantor meminta izin memakai ruang rapat resmi untuk mengundang penceramah yang dikenal sering melontarkan ujaran kebencian terhadap agama lain. Sikap Anda sebagai pengelola ruangan adalah...",
        o: [
          "Menolak izin santun sesuai aturan netralitas ruang dan menyarankan penceramah moderat.",
          "Memberikan izin dengan syarat panitia menandatangani surat pernyataan bahwa materi tidak akan menyinggung SARA.",
          "Menyetujui pemakaian ruangan asalkan acara tersebut digelar di luar jam kerja dan tertutup bagi umum.",
          "Mengabulkan permohonan sementara sambil merekam jalannya ceramah sebagai bukti bila nanti terjadi pelanggaran.",
          "Menolak permohonan secara sepihak tanpa penjelasan alasan agar tidak memicu perdebatan dengan panitia."
        ],
        a: 0,
        s: [5, 4, 2, 3, 1],
        e: "Skor 5 menjalankan prinsip pencegahan dini dan menjaga fasilitas negara tetap inklusif sekaligus memberi solusi konstruktif. Jebakan skor 4 tetap membuka ruang publik negara bagi figur intoleran yang rekam jejaknya sudah jelas bermasalah."
      },
      {
        q: "Anda melihat rekan kerja mengunggah meme yang mengejek tradisi budaya daerah tertentu di status pesan pribadinya yang terhubung dengan banyak mitra kerja. Tindakan Anda adalah...",
        o: [
          "Membalas statusnya dengan meme balasan yang menyindir daerah asalnya agar ia merasakan hal sama.",
          "Mengingatkan secara pribadi dan santun soal kepekaan Bhinneka Tunggal Ika serta etika ASN.",
          "Membiarkan unggahan tersebut karena ia hanya berniat bercanda dan bukan di akun resmi instansi.",
          "Melaporkan langsung status tersebut ke badan kepegawaian tanpa pernah menegurnya lebih dahulu.",
          "Mengambil tangkapan layar lalu mendiskusikannya di grup rekan sedaerah agar mereka ikut menegur."
        ],
        a: 1,
        s: [1, 5, 2, 4, 3],
        e: "Skor 5 mengedepankan pembinaan sejawat yang santun, proporsional, dan menjaga harmoni keberagaman. Jebakan skor 4 langsung melakukan eskalasi formal untuk pelanggaran awal yang masih dapat diluruskan lewat teguran pribadi."
      },
      {
        q: "Di sekolah mitra binaan dinas, ditemukan buku bacaan sumbangan luar yang berisi ajaran kekerasan terhadap kelompok berbeda pandangan. Langkah pertama paling tepat adalah...",
        o: [
          "Membakar seluruh buku sumbangan tersebut di halaman sekolah agar tidak pernah dibaca oleh siswa.",
          "Meminta guru menyembunyikan buku tersebut di gudang sekolah tanpa melaporkan kepada dinas terkait.",
          "Mengamankan buku sebagai bukti untuk melacak sumbernya lalu melapor ke pimpinan dan aparat.",
          "Mengembalikan buku tersebut langsung kepada penyumbang disertai pesan agar tidak mengirim lagi.",
          "Tetap mengizinkan siswa membacanya dengan pendampingan guru sebagai latihan berpikir kritis."
        ],
        a: 2,
        s: [2, 3, 5, 4, 1],
        e: "Skor 5 memutus paparan materi ekstremis sekaligus menjaga rantai pelacakan sumber melalui koordinasi resmi. Jebakan skor 4 menghilangkan barang bukti dan tidak menghentikan potensi penyebaran ke sekolah lain."
      },
      {
        q: "Seorang warga penerima layanan menolak dilayani oleh petugas loket karena alasan perbedaan gender dan keyakinan, lalu meminta diganti petugas lain secara kasar. Sikap Anda sebagai koordinator loket adalah...",
        o: [
          "Langsung mengganti petugas sesuai kemauan warga tersebut agar antrean tidak terhambat dan cepat selesai.",
          "Menolak melayani warga tersebut sama sekali dan memintanya pulang sampai sikapnya berubah sopan.",
          "Meminta petugas loket yang ditolak untuk mengalah demi menjaga citra keramahan instansi di depan umum.",
          "Menjelaskan tegas namun santun bahwa seluruh petugas kompeten dan layanan berjalan tanpa diskriminasi.",
          "Memindahkan warga tersebut ke ruangan tertutup agar tidak mengganggu pemohon lain sambil mencari petugas pengganti."
        ],
        a: 3,
        s: [2, 3, 1, 5, 4],
        e: "Skor 5 menegakkan martabat ASN dan prinsip pelayanan inklusif tanpa tunduk pada permintaan diskriminatif. Jebakan skor 4 tetap mengakomodasi sikap diskriminatif dengan mencarikan petugas pengganti sesuai preferensi SARA/gender."
      },
      {
        q: "Beredar tautan petisi daring yang mengatasnamakan solidaritas ASN untuk menolak kebijakan pemerintah pusat dengan narasi provokatif memecah belah bangsa. Sikap Anda adalah...",
        o: [
          "Menandatangani petisi menggunakan nama samaran agar aspirasi tetap tersampaikan tanpa risiko sanksi.",
          "Membagikan tautan petisi tersebut ke grup alumni sekadar untuk mengetahui pendapat teman-teman lain.",
          "Tidak menanggapi tautan di grup kantor karena setiap pegawai berhak menentukan sikap masing-masing.",
          "Menuliskan komentar penolakan yang keras di halaman petisi agar publik melihat loyalitas Anda.",
          "Menolak ikut serta mengingatkan rekan tentang loyalitas NKRI lalu melapor ke saluran resmi."
        ],
        a: 4,
        s: [1, 2, 3, 4, 5],
        e: "Skor 5 menjaga soliditas ASN sebagai perekat dan pemersatu bangsa serta memutus penyebaran provokasi lewat kanal resmi. Jebakan skor 4 justru meningkatkan interaksi publik pada tautan provokatif tersebut."
      },
      {
        q: "Dalam kegiatan pelatihan CPNS, seorang peserta menolak mengikuti sesi wawasan kebangsaan karena menganggap materi tersebut tidak relevan dengan tugas teknisnya. Sikap Anda sebagai rekan satu kelompok adalah...",
        o: [
          "Mengajaknya berdiskusi santai tentang peran ASN perekat bangsa dan mendorongnya mengikuti sesi penuh.",
          "Melaporkan sikapnya langsung ke panitia penyelenggara agar nilainya dikurangi pada tahap evaluasi akhir.",
          "Menyetujui pendapatnya bahwa materi teknis lebih penting asalkan ia tetap mengisi daftar hadir kelas.",
          "Membiarkannya tidak hadir karena konsekuensi ketidaklulusan pelatihan akan ditanggung oleh dirinya sendiri.",
          "Menegurnya dengan nada tinggi di depan kelas supaya peserta lain tidak meniru sikap apatisnya."
        ],
        a: 0,
        s: [5, 4, 1, 3, 2],
        e: "Skor 5 menumbuhkan kesadaran ideologis secara persuasif dan kolaboratif tanpa mempermalukan rekan. Jebakan skor 4 langsung mencari sanksi tanpa upaya pendampingan sejawat terlebih dahulu."
      },
      {
        q: "Unit kerja Anda menerima usulan pemasangan simbol kelompok keagamaan tertentu secara permanen di ruang pelayanan utama yang digunakan masyarakat lintas agama. Keputusan terbaik adalah...",
        o: [
          "Menyetujui pemasangan simbol tersebut selama mayoritas pegawai di unit kerja menyepakatinya secara lisan.",
          "Menolak halus dan menjaga ruang layanan tetap netral dengan simbol negara agar inklusif bagi semua.",
          "Memasang seluruh simbol dari enam agama secara berjejer di meja loket agar terlihat seimbang.",
          "Menunda keputusan dengan alasan keterbatasan anggaran dekorasi ruangan pada tahun berjalan ini.",
          "Menyerahkan keputusan pemasangan kepada petugas kebersihan dan keamanan ruang tunggu saja."
        ],
        a: 1,
        s: [2, 5, 4, 3, 1],
        e: "Skor 5 menjaga netralitas ruang pelayanan publik sebagai representasi negara bagi seluruh warga tanpa kecuali. Jebakan skor 4 kurang tepat karena ruang layanan resmi negara cukup menampilkan simbol kenegaraan yang mempersatukan."
      },
      {
        q: "Anda mendengar kabar adanya pengajian rutin tertutup di lingkungan perumahan dinas yang kerap melarang anak-anak penghuni mengikuti kegiatan pramuka dan upacara sekolah. Langkah Anda adalah...",
        o: [
          "Mendatangi lokasi pengajian bersama beberapa tetangga untuk membubarkan kegiatan secara langsung.",
          "Menjauhi seluruh keluarga yang mengikuti kegiatan tersebut agar anak-anak Anda tidak ikut terpengaruh.",
          "Memverifikasi fakta bersama RT dan atasan lalu melibatkan FKPT apabila indikasi tersebut terbukti.",
          "Menyebarkan peringatan tentang kelompok tersebut di grup warga agar semua orang segera melapor polisi.",
          "Tidak menindaklanjuti kabar tersebut karena kegiatan ibadah di rumah dianggap urusan pribadi."
        ],
        a: 2,
        s: [1, 3, 5, 2, 4],
        e: "Skor 5 memadukan verifikasi fakta, koordinasi lingkungan, dan sinergi lembaga pencegahan terorisme (FKPT/BNPT) tanpa main hakim sendiri. Jebakan skor 4 permisif terhadap indikasi penolakan simbol kebangsaan pada generasi muda."
      },
      {
        q: "Saat menyusun konten kampanye media sosial instansi, seorang desainer menyisipkan istilah slang yang secara halus menstigma kelompok minoritas tertentu. Tindakan Anda sebagai editor adalah...",
        o: [
          "Tetap mengunggah konten tersebut terlebih dahulu dan baru menghapusnya bila ada protes dari warganet.",
          "Mengganti istilah tersebut diam-diam tanpa memberi tahu desainer agar proyek segera selesai tepat waktu.",
          "Meminta desainer menambahkan catatan kaki bahwa unggahan tersebut hanya bersifat hiburan semata.",
          "Meminta revisi dengan bahasa inklusif dan memberi pemahaman tentang dampak stigma SARA pada publik.",
          "Menghentikan kerja sama dengan desainer tersebut secara sepihak tanpa menjelaskan kesalahan redaksinya."
        ],
        a: 3,
        s: [1, 4, 2, 5, 3],
        e: "Skor 5 memastikan komunikasi publik negara bebas stigma sekaligus mengedukasi tim agar kesalahan serupa tidak berulang. Jebakan skor 4 memperbaiki hasil akhir tetapi gagal membangun literasi inklusivitas pada pembuat konten."
      },
      {
        q: "Seorang rekan kerja yang baru pulang dari luar daerah mulai menunjukkan perubahan drastis: menutup diri, menyebut sistem pemerintahan thaghut, dan menolak menyanyikan lagu Indonesia Raya. Tindakan Anda adalah...",
        o: [
          "Meminta seluruh pegawai di ruangan mengucilkannya agar pemikirannya tidak menyebar ke orang lain.",
          "Memaklumi perubahan sikapnya selama ia masih mau mengerjakan tugas administrasi harian di kantor.",
          "Mendebatnya keras di ruang makan kantor untuk membuktikan bahwa pandangan politiknya keliru besar.",
          "Menyarankannya mengambil cuti panjang supaya ia bisa menenangkan diri dari tekanan pekerjaan.",
          "Menjaga komunikasi empatik sambil melapor indikasi radikalisme berjenjang ke atasan."
        ],
        a: 4,
        s: [1, 2, 3, 4, 5],
        e: "Skor 5 menerapkan prinsip deteksi dini sekaligus mencegah isolasi sosial yang justru mempercepat radikalisasi. Jebakan skor 4 dan 1 mendorong penghindaran atau penolakan sosial yang memperlebar jarak pegawai dari pembinaan negara."
      },
      {
        q: "Menjelang hari raya keagamaan, seorang rekan menolak bertugas piket pelayanan pada hari libur agama lain dengan alasan tidak mau dianggap ikut merayakan. Sikap Anda sebagai koordinator jadwal adalah...",
        o: [
          "Menjelaskan piket adalah tugas pelayanan negara yang netral, lalu menyusun jadwal adil bergilir.",
          "Membebaskannya dari seluruh jadwal piket hari besar agama lain agar ia tidak merasa terpaksa.",
          "Memaksanya mengambil seluruh jadwal piket hari raya tanpa kompromi sebagai bentuk pembinaan disiplin.",
          "Meminta rekan beragama lain menggantikan tugasnya secara sukarela setiap kali hari raya tiba.",
          "Melaporkan penolakannya ke inspektorat sebelum menjelaskan konsep pelayanan publik lintas keyakinan."
        ],
        a: 0,
        s: [5, 1, 2, 4, 3],
        e: "Skor 5 meluruskan batas tegas antara ritual keagamaan dan tugas pelayanan publik serta menjamin keadilan jadwal tim. Jebakan skor 4 membiarkan beban tidak adil menumpuk pada pegawai lain demi menghindari diskusi."
      },
      {
        q: "Dalam sebuah seminar nasional, seorang narasumber eksternal mendadak menyisipkan kampanye kebencian terhadap etnis tertentu di luar materi yang disepakati panitia. Sebagai moderator ASN, Anda...",
        o: [
          "Menunggu narasumber menyelesaikan paparannya agar tetap menjaga kesopanan terhadap tamu undangan.",
          "Menginterupsi secara sopan untuk mengembalikan diskusi ke koridor materi dan netralitas forum.",
          "Langsung mematikan mikrofon narasumber tanpa bicara apa pun lalu menutup acara secara mendadak.",
          "Menunggu sesi tanya jawab selesai baru meminta maaf kepada peserta atas pernyataan narasumber itu.",
          "Menuliskan sanggahan panjang melalui kanal pribadi Anda setelah acara seminar resmi berakhir."
        ],
        a: 1,
        s: [1, 5, 3, 4, 2],
        e: "Skor 5 bertindak sigap, santun, dan tegas menghentikan ujaran kebencian di ruang publik sebelum memperkeruh suasana. Jebakan skor 4 terlambat merespons sehingga narasi kebencian terlanjur tersampaikan utuh tanpa koreksi langsung."
      },
      {
        q: "Anda menemukan grup obrolan tidak resmi berisi sejumlah pegawai lintas unit yang kerap membagikan potongan ceramah yang menyulut kebencian terhadap kelompok agama lain. Langkah terbaik Anda adalah...",
        o: [
          "Keluar dari grup tanpa pemberitahuan agar nama Anda tidak tercatat bila suatu saat grup diperiksa.",
          "Tetap berada di grup tanpa berkomentar apa pun sambil menyimpan seluruh riwayat pesan di ponsel.",
          "Mengingatkan secara sopan lalu keluar bila tidak diindahkan dan melapor ke atasan atau BKPSDM.",
          "Mengirimkan pesan kemarahan yang menandai seluruh admin grup sebelum meninggalkan obrolan tersebut.",
          "Membagikan berita hiburan setiap hari di grup itu untuk mengalihkan perhatian dari konten provokatif."
        ],
        a: 2,
        s: [3, 4, 5, 1, 2],
        e: "Skor 5 berani mengingatkan secara santun sekaligus memastikan risiko radikalisasi di lingkungan ASN dilaporkan ke jalur pembinaan resmi. Jebakan skor 4 hanya mengumpulkan bukti secara pasif tanpa pelaporan maupun pencegahan."
      },
      {
        q: "Di wilayah kerja yang baru Anda tempati, terjadi ketegangan antarwarga dua kampung akibat isu SARA yang belum jelas kebenarannya. Sebagai ASN pembina wilayah, langkah awal Anda adalah...",
        o: [
          "Mengunggah pernyataan di media sosial kantor bahwa kedua kampung harus segera berdamai tanpa syarat.",
          "Menunggu situasi mereda dengan sendirinya agar Anda tidak dianggap mencampuri urusan adat warga.",
          "Meminta aparat keamanan menutup akses kedua kampung sebelum mencari tahu akar isu yang beredar.",
          "Berkoordinasi dengan aparat dan tokoh kedua kampung untuk memverifikasi fakta serta meredam provokasi.",
          "Mendatangi salah satu kampung yang lebih dekat lokasinya untuk mendengar kronologi sepihak terlebih dahulu."
        ],
        a: 3,
        s: [3, 1, 4, 5, 2],
        e: "Skor 5 mengedepankan sinergi multipihak, keadilan dengar pendapat, dan klarifikasi fakta cepat untuk mencegah konflik meluas. Jebakan skor 4 langsung mengambil langkah represif tanpa verifikasi dan dialog tokoh lokal."
      },
      {
        q: "Seorang mahasiswa magang di unit Anda mengunggah tulisan opini di blog pribadinya yang membenarkan aksi kekerasan terhadap kelompok minoritas. Tindakan Anda sebagai pembimbing lapangan adalah...",
        o: [
          "Langsung memulangkan mahasiswa tersebut ke kampusnya tanpa memberi tahu alasan pembatalan magang.",
          "Tidak menindaklanjuti tulisan tersebut karena dibuat di luar jam magang dengan perangkat pribadi.",
          "Memintanya menghapus tulisan tersebut secara tertutup agar nama baik instansi tempat magang tidak tercoreng.",
          "Memintanya menulis ulang artikel tentang toleransi sebagai syarat tambahan nilai kelulusan magang.",
          "Mengajaknya berdialog meluruskan bahaya kekerasan dan berkoordinasi dengan dosen pembimbing kampusnya."
        ],
        a: 4,
        s: [2, 1, 3, 4, 5],
        e: "Skor 5 menjalankan fungsi edukasi moderasi sekaligus melibatkan institusi pendidikan untuk pembinaan berkelanjutan. Jebakan skor 4 hanya memberi tugas formalitas tanpa menyentuh akar pemikiran dan koordinasi kampus."
      },
      {
        q: "Pada rapat panitia kegiatan sosial kantor, muncul usulan agar paket bantuan hanya dibagikan di lingkungan sekitar rumah ibadah tertentu saja. Sikap Anda adalah...",
        o: [
          "Mengusulkan penyaluran berbasis data warga paling membutuhkan tanpa membedakan latar agama atau suku.",
          "Menyetujui lokasi tersebut tahun ini dengan syarat tahun depan bergantian di rumah ibadah agama lain.",
          "Menolak ikut menyumbang dana pribadi bila lokasi penyaluran tidak mencakup seluruh kelompok masyarakat.",
          "Membiarkan panitia memutuskan lokasi sesuai keinginan mayoritas penyumbang terbesar di kantor.",
          "Mengusulkan pembatalan kegiatan bakti sosial agar tidak menimbulkan perdebatan sensitif di antara pegawai."
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Skor 5 menempatkan nilai kemanusiaan dan keadilan sosial Pancasila sebagai dasar penyaluran bantuan secara inklusif. Jebakan skor 4 tetap menggunakan sekat identitas dalam program sosial kedinasan yang seharusnya universal."
      },
      {
        q: "Seorang pemohon layanan memakai atribut simbol organisasi terlarang saat datang mengurus dokumen kependudukan di kantor Anda. Langkah paling tepat adalah...",
        o: [
          "Menolak melayani permohonan dokumennya dan memintanya segera meninggalkan gedung pelayanan.",
          "Tetap melayani administrasinya sesuai prosedur dan melaporkan koordinasi ke aparat.",
          "Memotret pemohon tersebut tanpa izin lalu menyebarkannya ke ruang daring agar segera ditindak.",
          "Tidak mencatat atribut tersebut karena petugas loket merasa cukup fokus pada urusan administrasi warga.",
          "Menegurnya dengan suara keras di depan antrean dan memintanya melepas atribut sebelum dilayani."
        ],
        a: 1,
        s: [3, 5, 1, 2, 4],
        e: "Skor 5 memisahkan pemenuhan hak dasar administrasi warga negara dengan kewaspadaan dini melalui pelaporan resmi ke aparat berwenang. Jebakan skor 4 berisiko memicu keributan di ruang layanan dan melampaui kewenangan petugas loket."
      },
      {
        q: "Instansi Anda meluncurkan program moderasi beragama, tetapi sebagian pegawai menganggapnya tidak penting karena merasa lingkungan kantor sudah cukup rukun. Sikap Anda adalah...",
        o: [
          "Menyetujui pendapat mereka dan mengusulkan agar anggaran program dialihkan untuk kegiatan rekreasi pegawai.",
          "Mengikuti kegiatan tersebut hanya untuk menggugurkan kewajiban absensi pelatihan tahunan ASN.",
          "Aktif berpartisipasi dan mengajak rekan memaknai program sebagai pencegahan dini menjaga harmoni.",
          "Menegur pegawai yang bersikap apatis secara terbuka agar mereka merasa wajib hadir di seluruh sesi.",
          "Membiarkan rekan yang enggan ikut karena partisipasi moderasi sebaiknya murni kesadaran masing-masing."
        ],
        a: 2,
        s: [1, 3, 5, 4, 2],
        e: "Skor 5 menunjukkan keteladanan aktif dan kesadaran bahwa kerukunan perlu dirawat terus-menerus melalui literasi pencegahan dini. Jebakan skor 4 memakai pendekatan konfrontatif yang kurang efektif menumbuhkan kesadaran."
      },
      {
        q: "Saat memeriksa konten pustaka digital instansi, Anda menemukan satu artikel opini lama yang memuat generalisasi negatif terhadap pemeluk agama tertentu. Tindakan Anda adalah...",
        o: [
          "Membiarkannya tetap tayang sebagai arsip sejarah pemikiran agar tidak dianggap menyensor pendapat.",
          "Menghapus artikel tersebut diam-diam dari server tanpa mencatat alasan penghapusan di log sistem.",
          "Menambahkan catatan penyangkalan kecil di bagian bawah artikel bahwa isi tulisan tanggung jawab penulis.",
          "Mengusulkan penarikan artikel berbasis pedoman inklusivitas dan mencatat perbaikannya.",
          "Menghubungi penulis lama artikel tersebut untuk berdebat mengenai isi tulisannya di masa lalu."
        ],
        a: 3,
        s: [2, 4, 3, 5, 1],
        e: "Skor 5 membersihkan kanal resmi negara dari konten diskriminatif secara akuntabel dan terdokumentasi sesuai tata kelola. Jebakan skor 4 menghapus sepihak tanpa prosedur dan jejak audit pengelolaan konten."
      },
      {
        q: "Seorang rekan kerja meminta Anda menyebarkan tautan penggalangan tanda tangan yang menuntut penutupan rumah ibadah kelompok minoritas di daerah lain. Respons Anda adalah...",
        o: [
          "Menerima tautannya tanpa berkomentar agar hubungan pertemanan di kantor tetap berjalan baik.",
          "Menjelaskan panjang lebar tentang sejarah toleransi dunia tanpa secara tegas menolak permintaannya.",
          "Memblokir nomor kontak rekan tersebut dan menolak bekerja sama dengannya di proyek kantor.",
          "Meminta pendapat rekan lain dulu apakah penutupan rumah ibadah tersebut memiliki alasan kuat.",
          "Menolak tegas dan santun berbasis UUD 1945 serta mengingatkan risiko intoleransi."
        ],
        a: 4,
        s: [2, 4, 1, 3, 5],
        e: "Skor 5 menyampaikan penolakan tegas, santun, dan berlandaskan Pasal 29 UUD 1945 sekaligus mengedukasi rekan. Jebakan skor 4 bertele-tele tanpa sikap penolakan tegas terhadap ajakan intoleran."
      },
      {
        q: "Dalam kegiatan orientasi pegawai baru, Anda ditunjuk menjadi mentor. Salah satu mentee mengaku sering mendapat ajakan masuk grup daring tertutup yang menjelekkan pemerintah dan Pancasila. Langkah Anda adalah...",
        o: [
          "Mengapresiasi keterbukaannya sambil menguatkan wawasan kebangsaan lalu melapor berjenjang.",
          "Memintanya tetap berada di grup tersebut secara tertutup untuk memantau seluruh rencana kegiatan mereka.",
          "Menasihatinya agar langsung memblokir nomor pengajak tanpa perlu menceritakan hal ini kepada pimpinan.",
          "Mengganti topik pembicaraan karena tugas mentor hanya membimbing penguasaan keterampilan teknis pekerjaan.",
          "Melaporkannya langsung ke tim disiplin karena dianggap sudah pernah berinteraksi dengan kelompok radikal."
        ],
        a: 0,
        s: [5, 2, 4, 1, 3],
        e: "Skor 5 melindungi mentee, memperkuat ketahanan ideologis, memutus paparan, serta melaporkan potensi infiltrasi secara berjenjang. Jebakan skor 4 melewatkan pelaporan dini yang penting untuk melindungi pegawai baru lainnya."
      },
      {
        q: "Sebuah akun anonim di media sosial memicu perdebatan sengit di kolom komentar unggahan resmi instansi dengan menyebarkan fitnah bernuansa SARA. Sebagai admin media sosial instansi, Anda...",
        o: [
          "Menutup kolom komentar seluruh unggahan instansi secara permanen agar tidak ada lagi perdebatan.",
          "Menyembunyikan komentar SARA sesuai pedoman sambil mengarsipkan bukti lalu merespons tenang.",
          "Membalas komentar akun anonim tersebut dengan nada sindiran tajam agar warganet lain mendukung instansi.",
          "Tetap menayangkan komentar tersebut agar masyarakat sendiri yang menilai dan menanggapi isinya.",
          "Menghapus unggahan resmi instansi tersebut supaya perdebatan di kolom komentar segera berhenti."
        ],
        a: 1,
        s: [4, 5, 2, 1, 3],
        e: "Skor 5 menjaga ruang digital instansi tetap sehat, terdokumentasi, dan tetap terbuka terhadap partisipasi publik yang konstruktif. Jebakan skor 4 mematikan seluruh kanal aspirasi warga hanya karena ulah satu akun provokatif."
      },
      {
        q: "Saat bertugas di daerah terpencil dengan adat istiadat kuat, Anda menemukan sebagian warga curiga terhadap program nasional karena termakan isu bahwa program itu akan menghapus budaya lokal. Sikap Anda adalah...",
        o: [
          "Tetap menjalankan program sesuai petunjuk teknis pusat tanpa perlu menjelaskan keterkaitannya dengan adat.",
          "Menghentikan sementara seluruh program nasional di daerah tersebut sampai warga meminta sendiri.",
          "Berdialog dengan tokoh adat meluruskan isu dan menyelaraskan kearifan lokal.",
          "Meminta pemerintah pusat mengirim tim sosialisasi khusus karena persoalan adat bukan keahlian Anda.",
          "Mengajak warga yang setuju saja untuk mengikuti program agar target capaian awal tetap terpenuhi."
        ],
        a: 2,
        s: [2, 1, 5, 4, 3],
        e: "Skor 5 mengamalkan Bhinneka Tunggal Ika melalui dialog budaya yang memutus kecurigaan dan menyatukan program negara dengan kearifan lokal. Jebakan skor 4 menunda solusi dengan melemparkan tanggung jawab komunikasi ke pusat."
      },
      {
        q: "Menjelang tahun politik, seorang pegawai membagikan poster yang mengaitkan pilihan politik tertentu dengan keimanan seseorang di papan pengumuman ruang istirahat kantor. Tindakan Anda adalah...",
        o: [
          "Menempelkan poster balasan yang mendukung toleransi di sebelahnya tanpa menurunkan poster provokatif itu.",
          "Menunggu hingga jam pulang kerja baru mencopot poster tersebut tanpa membuat catatan resmi.",
          "Menanyakan kepada seluruh pegawai di ruang istirahat siapa yang setuju dengan isi poster tersebut.",
          "Mendokumentasikan bukti lalu menurunkan poster sambil mengingatkan pelaku santun dan melapor ke atasan.",
          "Memotret poster tersebut lalu mengirimkannya ke media lokal agar instansi segera mengambil tindakan."
        ],
        a: 3,
        s: [4, 3, 1, 5, 2],
        e: "Skor 5 membersihkan fasilitas negara dari politisasi identitas sekaligus menempuh pembinaan berjenjang berbasis bukti. Jebakan skor 4 tetap membiarkan materi politisasi agama terpampang di ruang kerja resmi ASN."
      }
    ];

    pushDedup("prof", prof);
    pushDedup("anti", anti);
  } catch (e) {}
})();
