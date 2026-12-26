/* ==========================================================================
   Saku CPNS - Bank Soal Super-HOTS TKP (Kepmen PANRB 674/2026)
   Paket A v268: Pelayanan Publik (pel: 34) & Jejaring Kerja (jej: 31)
   ========================================================================== */
(function () {
  "use strict";
  try {
    if (typeof QZ === "undefined") return;

    function pushUnique(arr, items) {
      if (!Array.isArray(arr)) return;
      var seen = {};
      for (var i = 0; i < arr.length; i++) {
        if (arr[i] && arr[i].q) seen[arr[i].q] = true;
      }
      for (var j = 0; j < items.length; j++) {
        var it = items[j];
        if (it && it.q && !seen[it.q]) {
          arr.push(it);
          seen[it.q] = true;
        }
      }
    }

    var PEL = [
      {
        q: "Di loket Mal Pelayanan Publik, server verifikasi kependudukan pusat mengalami gangguan nasional sehingga antrean memanjang dan warga mulai gelisah. Tindakan paling tepat Anda adalah...",
        o: [
          "Menjelaskan kendala terbuka, mencatat antrean manual, dan memberi kepastian estimasi.",
          "Menutup loket sementara sambil menempel pengumuman gangguan sistem agar warga bisa pulang dan kembali esok hari.",
          "Meminta warga menunggu di kursi karena gangguan bukan kesalahan unit Anda.",
          "Menerima seluruh berkas warga dengan janji selesai sore ini meskipun belum ada kepastian kapan server pusat pulih.",
          "Menyalurkan antrean ke loket lain agar tidak menumpuk di depan meja Anda."
        ],
        a: 0,
        s: [5, 3, 2, 4, 1],
        e: "Pelayanan publik menuntut transparansi kendala, mitigasi administratif yang terukur, dan kepastian informasi bagi warga. Menjanjikan selesai tanpa kepastian teknis justru berisiko melanggar maklumat layanan dan memicu kekecewaan lebih besar."
      },
      {
        q: "Seorang ibu lansia penyandang tunanetra datang sendirian mengurus aktivasi Identitas Kependudukan Digital (IKD) di kantor kecamatan, namun ponselnya belum terpasang aplikasi. Sikap terbaik Anda adalah...",
        o: [
          "Menyarankan ibu tersebut pulang dulu dan kembali bersama anggota keluarga yang paham ponsel agar prosesnya lebih aman.",
          "Memandu pemasangan di loket prioritas secara lisan tanpa mencatat PIN pribadinya.",
          "Meminjam ponselnya, memasangkan aplikasi hingga selesai di belakang meja agar cepat, lalu menyerahkan ponsel beserta catatan PIN.",
          "Memberikan brosur panduan IKD lalu mengarahkannya menunggu di antrean reguler biasa.",
          "Menolak pengurusan IKD karena layanan digital kurang cocok bagi lansia tunanetra."
        ],
        a: 1,
        s: [3, 5, 4, 2, 1],
        e: "Kelompok rentan berhak atas layanan prioritas yang inklusif sekaligus perlindungan data pribadi. Mengambil alih ponsel dan mencatat PIN secara sepihak memang tampak cepat, tetapi melanggar prinsip keamanan data serta kemandirian pemohon."
      },
      {
        q: "Sepuluh menit sebelum jam pelayanan loket berakhir, seorang warga dari pulau terluar tiba dengan dokumen lengkap setelah perjalanan laut tiga jam. Rekan Anda sudah mulai membereskan meja. Anda akan...",
        o: [
          "Menerima berkasnya sebagai titipan pribadi agar besok pagi langsung diproses tanpa perlu mengambil nomor antrean baru.",
          "Menolak halus karena waktu tersisa tidak cukup untuk input data hari ini.",
          "Tetap melayaninya hingga tuntas sesuai prosedur karena tiba dalam jam operasional.",
          "Melayani hanya jika warga bersedia menunggu sambil Anda menyelesaikan laporan harian internal terlebih dahulu di meja.",
          "Meminta satpam mengarahkan warga tersebut ke pos karena loket segera tutup."
        ],
        a: 2,
        s: [4, 2, 5, 3, 1],
        e: "Selama pemohon hadir dalam jam operasional resmi dan syarat lengkap, petugas wajib menuntaskan layanan tanpa diskriminasi. Menjadikan berkas sebagai titipan pribadi di luar alur resmi berisiko menimbulkan maladministrasi dan hilangnya dokumen."
      },
      {
        q: "Warga yang sangat terbantu atas kecepatan pengurusan izin usahanya menyelipkan amplop berisi uang terima kasih di balik map berkas saat hendak pamit. Langkah paling berintegritas adalah...",
        o: [
          "Menerima amplop agar warga tidak tersinggung, lalu menyumbangkannya ke kotak amal.",
          "Menolak secara tegas dengan nada tinggi agar warga lain di ruang tunggu paham bahwa loket Anda bebas suap.",
          "Menyimpan amplop tersebut dan melaporkannya ke Unit Pengendali Gratifikasi pada akhir bulan bersama laporan rutin.",
          "Menolak santun, menjelaskan layanan gratis, dan mengembalikan amplop di hadapannya.",
          "Meminta warga menukar uang itu menjadi makanan ringan bagi seluruh petugas loket."
        ],
        a: 3,
        s: [2, 4, 3, 5, 1],
        e: "Penolakan langsung secara santun dan edukatif menjaga integritas sekaligus kualitas relasi dengan warga. Menolak dengan nada tinggi dapat mempermalukan pemohon, sedangkan menerima dengan dalih disumbangkan tetap melanggar larangan gratifikasi."
      },
      {
        q: "Sebuah keluhan warga mengenai lambatnya penerbitan akta kelahiran viral di media sosial, padahal warga belum melapor lewat kanal SP4N-LAPOR!. Sebagai petugas pengelola pengaduan, Anda...",
        o: [
          "Menunggu warga melapor resmi ke SP4N-LAPOR! terlebih dahulu karena medsos bukan kanal pengaduan formal instansi.",
          "Menghapus komentar warga di akun resmi agar tidak memicu opini negatif publik.",
          "Membuat klarifikasi panjang di kolom komentar bahwa keterlambatan terjadi karena pemohon kurang teliti melengkapi syarat.",
          "Melaporkan unggahan warga ke bagian hukum atas dugaan pencemaran nama baik.",
          "Memverifikasi berkas, menghubungi warga untuk solusi, dan mencatatnya di sistem pengaduan."
        ],
        a: 4,
        s: [3, 1, 4, 2, 5],
        e: "Pengelolaan pengaduan modern bersifat responsif lintas kanal tanpa defensif, lalu tetap ditertibkan dalam pencatatan resmi. Berdebat di kolom komentar atau menunggu laporan formal justru memperpanjang ketidakpastian hak layanan warga."
      },
      {
        q: "Pemohon datang mengurus surat rujukan bantuan kesehatan darurat untuk anaknya yang dirawat di IGD, namun lupa membawa fotokopi kartu keluarga asli. Langkah paling tepat Anda adalah...",
        o: [
          "Memverifikasi data lewat basis kependudukan resmi lalu segera memproses surat rujukan.",
          "Menolak permohonan sepenuhnya hingga pemohon pulang mengambil fotokopi fisik demi mematuhi daftar periksa SOP loket.",
          "Langsung menerbitkan surat rujukan tanpa verifikasi data karena kondisi darurat medis.",
          "Meminta pemohon menulis surat pernyataan bermeterai terlebih dahulu lalu menyuruhnya antre ulang dari loket pendaftaran.",
          "Menyarankan pemohon meminjam biaya keluarga sambil menunggu kelengkapan besok pagi."
        ],
        a: 0,
        s: [5, 3, 2, 4, 1],
        e: "Empati pelayanan darurat harus berjalan beriringan dengan akuntabilitas melalui pemanfaatan verifikasi data resmi yang sah. Menerbitkan dokumen tanpa verifikasi berisiko cacat hukum, sedangkan kaku pada fotokopi fisik menghambat keselamatan warga."
      },
      {
        q: "Anda menemukan kesalahan penulisan nama pada izin operasional yang baru diterbitkan unit Anda akibat kelalaian input rekan kerja, sementara pemohon belum menyadarinya. Sikap Anda adalah...",
        o: [
          "Membiarkan dulu sampai pemohon datang melapor agar unit tidak terlihat ceroboh.",
          "Segera menghubungi pemohon, meminta maaf, dan menerbitkan revisi gratis secepatnya.",
          "Menyuruh rekan yang salah input menghubungi pemohon secara pribadi tanpa perlu dicatat dalam log perbaikan layanan.",
          "Meminta pemohon mengajukan permohonan ulang dari awal secara daring agar jejak revisi tercatat rapi di aplikasi.",
          "Mencoret nama yang salah dengan pulpen lalu membubuhkan paraf dan stempel basah."
        ],
        a: 1,
        s: [1, 5, 4, 3, 2],
        e: "Kesalahan internal menjadi tanggung jawab penyelenggara layanan untuk segera dikoreksi secara proaktif tanpa membebani warga. Menyerahkan ke rekan secara informal tanpa log koreksi tidak memperbaiki mutu dan akuntabilitas sistem."
      },
      {
        q: "Seorang kerabat dekat kepala dinas mendatangi loket Anda dan meminta berkas perizinannya didahulukan karena mengaku sudah berbicara langsung dengan pimpinan. Respons profesional Anda adalah...",
        o: [
          "Langsung memproses berkasnya di urutan terdepan demi menjaga hubungan dengan pimpinan.",
          "Menolak berkasnya dan menyuruhnya kembali setelah membawa surat disposisi tertulis langsung dari kepala dinas.",
          "Menjelaskan secara sopan semua pemohon mengikuti antrean resmi, lalu memeriksa berkasnya.",
          "Menerima berkasnya diam-diam di luar loket lalu memasukkannya saat jam istirahat.",
          "Meminta bantuan rekan di loket sebelah untuk melayaninya agar Anda tidak disalahkan pimpinan maupun warga."
        ],
        a: 2,
        s: [1, 4, 5, 2, 3],
        e: "Asas kesamaan perlakuan dalam UU Pelayanan Publik melarang privilese antrean berbasis kedekatan personal. Meminta disposisi tertulis seolah-olah membuka celah jalur khusus, padahal prinsip keadilan antrean berlaku untuk semua."
      },
      {
        q: "Atasan meminta Anda mengarahkan pemohon yang tampak puas agar mengisi Survei Kepuasan Masyarakat (SKM), sementara warga yang sempat mengeluh tidak perlu diberi tautan survei. Anda akan...",
        o: [
          "Mengikuti arahan atasan demi menjaga nilai IKM unit kerja tetap tinggi.",
          "Mengabaikan arahan atasan tanpa berkomunikasi dengannya, lalu membagikan tautan SKM hanya kepada warga yang mengeluh.",
          "Mengisi sebagian formulir SKM sendiri dengan nilai rata-rata agar hasil seimbang.",
          "Tetap membuka akses SKM bagi semua pemohon sambil memberi masukan objektif ke atasan.",
          "Menunda pelaksanaan SKM sampai seluruh kendala antrean selesai dibenahi agar hasil survei tidak merusak citra unit."
        ],
        a: 3,
        s: [2, 4, 1, 5, 3],
        e: "SKM adalah instrumen perbaikan mutu layanan, bukan sekadar angka kosmetik laporan. Memilih responden secara bias merusak validitas evaluasi, sedangkan menyampaikan masukan objektif sambil menjaga keterbukaan survei menjaga integritas layanan."
      },
      {
        q: "Sistem pembayaran retribusi non-tunai melalui QRIS sedang gangguan sementara, padahal beberapa warga hanya membawa uang tunai dan membutuhkan bukti setor resmi hari itu juga. Anda...",
        o: [
          "Menerima uang tunai pribadi lalu mentransferkannya ke kas daerah setelah gangguan pulih.",
          "Menunda seluruh pelayanan pembayaran hingga QRIS kembali normal tanpa memberikan alternatif lain bagi pemohon.",
          "Menerbitkan izin terlebih dahulu tanpa pembayaran retribusi dengan syarat warga berjanji melunasi melalui transfer minggu depan.",
          "Meminta warga menukar uang tunainya kepada calo di sekitar halaman kantor.",
          "Mengarahkan dan memandu warga memakai kanal setor resmi alternatif yang aktif."
        ],
        a: 4,
        s: [2, 4, 3, 1, 5],
        e: "Transparansi dan akuntabilitas PNBP/retribusi melarang penerimaan tunai pribadi di luar mekanisme bendahara resmi. Menyediakan alternatif kanal setor sah sekaligus memandu warga menjaga kepatuhan keuangan tanpa memutus pelayanan."
      },
      {
        q: "Seorang warga datang marah-marah dengan suara keras di ruang tunggu karena permohonan izinnya ditolak sistem, padahal kesalahan berasal dari dokumen tidak valid yang ia unggah sendiri. Anda...",
        o: [
          "Menenangkan warga di ruang konsultasi dan menunjukkan bagian dokumen yang perlu diperbaiki.",
          "Meminta satpam segera mengeluarkan warga tersebut karena mengganggu ketenangan ruang tunggu.",
          "Langsung membantah dengan menunjukkan log sistem di depan umum agar warga lain tahu bahwa unit Anda tidak bersalah.",
          "Meminta maaf lalu meloloskan berkasnya kali ini saja agar keributan cepat reda.",
          "Mengabaikan kemarahannya dan tetap memanggil nomor antrean berikutnya sampai warga tersebut lelah sendiri."
        ],
        a: 0,
        s: [5, 2, 4, 1, 3],
        e: "Penanganan komplain membutuhkan de-eskalasi empatik dan penjelasan berbasis bukti di ruang yang tepat. Membantah di depan umum memperkeruh emosi, sementara meloloskan berkas tidak valid melanggar hukum dan standar pelayanan."
      },
      {
        q: "Seorang pelaku UMKM kebingungan menentukan kode KBLI pada sistem OSS-RBA dan meminta rekomendasi konsultan swasta berbayar agar pengurusannya cepat beres. Sikap terbaik Anda adalah...",
        o: [
          "Memberikan kontak konsultan kenalan Anda agar pemohon tidak salah memilih kode.",
          "Memandu langsung pemohon mencocokkan kode KBLI resmi di meja pendampingan gratis.",
          "Menjelaskan bahwa petugas dilarang membantu pengisian OSS sehingga pemohon harus mempelajari panduan sendiri di rumah.",
          "Mengisikan seluruh data usaha pemohon menggunakan akun pribadinya di komputer Anda tanpa menjelaskan maknanya.",
          "Menyarankan pemohon memilih kode KBLI risiko rendah saja meski tidak sesuai."
        ],
        a: 1,
        s: [2, 5, 3, 4, 1],
        e: "Petugas layanan wajib mendampingi secara netral, edukatif, dan bebas konflik kepentingan. Mengisikan tanpa edukasi membuat pemohon tetap bergantung dan rawan salah paham, sedangkan merekomendasikan konsultan swasta berpotensi memicu praktik percaloan."
      },
      {
        q: "Seseorang datang mengatasnamakan tetangganya untuk meminta salinan data kependudukan lengkap tanpa surat kuasa tertulis dengan alasan tetangganya sedang sakit. Tindakan Anda adalah...",
        o: [
          "Memberikan salinan data atas alasan kemanusiaan karena keduanya tinggal satu RT.",
          "Meminta pelapor menghubungi tetangganya lewat panggilan video sebagai pengganti surat kuasa agar berkas cepat diberikan.",
          "Menolak sopan sesuai aturan privasi, lalu menawarkan mekanisme kuasa atau jemput bola.",
          "Menolak secara singkat tanpa menjelaskan alasan hukum agar proses antrean pemohon di belakangnya tidak terhambat.",
          "Menyerahkan data asalkan pelapor meninggalkan fotokopi KTP pribadinya sebagai jaminan."
        ],
        a: 2,
        s: [1, 4, 5, 3, 2],
        e: "Data kependudukan dilindungi undang-undang sehingga tidak boleh diserahkan kepada pihak ketiga tanpa dasar hukum sah. Menolak sambil menawarkan mekanisme surat kuasa atau jemput bola menyeimbangkan kepatuhan regulasi dengan empati."
      },
      {
        q: "Warga penyandang tuli datang mengurus layanan administrasi, sementara di loket tidak ada petugas yang fasih bahasa isyarat. Langkah paling solutif yang Anda lakukan adalah...",
        o: [
          "Meminta warga tersebut kembali besok bersama pendamping yang paham bahasa isyarat.",
          "Berbicara lebih keras dan lambat tepat di depan wajah pemohon agar ia dapat membaca gerak bibir Anda.",
          "Meminta satpam mencari pengunjung lain di ruang tunggu yang kebetulan bisa berbahasa isyarat untuk membantu.",
          "Berkomunikasi ramah melalui tulisan jelas, layar teks, dan bahasa tubuh sopan.",
          "Memproses dokumennya berdasarkan perkiraan berkas tanpa mengonfirmasi kebutuhannya dulu."
        ],
        a: 3,
        s: [2, 3, 4, 5, 1],
        e: "Keterbatasan bahasa isyarat tidak boleh menjadi alasan menunda hak layanan penyandang disabilitas. Memanfaatkan media tulis atau teks digital menjaga privasi dan akurasi komunikasi lebih baik daripada melibatkan pengunjung asing."
      },
      {
        q: "Anda melihat seseorang berseragam mirip petugas kantor menawarkan jasa percepatan pengurusan dokumen dengan biaya tambahan kepada warga di area parkir kantor. Anda akan...",
        o: [
          "Membiarkannya karena area parkir bukan bagian dari tanggung jawab loket Anda.",
          "Menegur orang tersebut dengan keras di depan warga parkir agar semua pengunjung menjauhi praktik percaloan.",
          "Mengambil foto diam-diam lalu mengunggahnya ke media sosial sebagai peringatan warga.",
          "Mencatat ciri-cirinya saja untuk dibahas pada rapat evaluasi bulanan unit kerja minggu depan bersama pimpinan.",
          "Mengingatkan warga agar ke loket resmi gratis dan melapor ke pimpinan serta keamanan."
        ],
        a: 4,
        s: [1, 4, 2, 3, 5],
        e: "Pemberantasan calo memerlukan perlindungan langsung bagi warga sekaligus pelaporan berjenjang agar ditindak tegas. Mengunggah ke medsos pribadi tidak menyelesaikan masalah di lokasi, sedangkan menunda sampai rapat bulanan membiarkan warga terus dirugikan."
      },
      {
        q: "Dalam standar pelayanan ditetapkan waktu penyelesaian dokumen 3 hari kerja, namun karena lonjakan permohonan musiman, antrean verifikasi diperkirakan baru selesai pada hari ke-5. Tindakan Anda...",
        o: [
          "Mengusulkan tambahan verifikator, memberi estimasi realistis, dan menyediakan akses pemantauan status berkas.",
          "Tetap menulis janji selesai 3 hari di tanda terima sesuai SOP standar.",
          "Menyuruh pemohon menelepon kantor setiap pagi mulai hari ketiga untuk menanyakan apakah dokumennya sudah jadi.",
          "Memperlambat penerimaan berkas baru dengan membatasi kuota harian secara sepihak tanpa persetujuan pimpinan.",
          "Meminta pemohon yang butuh cepat datang kembali setelah musim sibuk selesai."
        ],
        a: 0,
        s: [5, 2, 3, 4, 1],
        e: "Ketika beban melampaui kapasitas, ASN harus mencari solusi internal sekaligus menjaga transparansi informasi kepada warga. Membatasi kuota sepihak melanggar hak layanan, sedangkan memberi janji palsu 3 hari merusak kepercayaan publik."
      },
      {
        q: "Seorang warga penerima bantuan sosial mengadu bahwa namanya tiba-tiba terhapus dari daftar penerima, padahal kondisi ekonominya masih rentan. Sebagai petugas layanan sosial, Anda...",
        o: [
          "Menjelaskan penghapusan adalah wewenang pusat sehingga daerah tidak bisa berbuat apa-apa.",
          "Mengecek data DTKS, menjelaskan penyebabnya, dan memandu pengajuan verifikasi ulang.",
          "Berjanji memasukkan kembali namanya bulan depan agar warga merasa tenang dan tidak membuat keributan di kantor.",
          "Menyarankan warga menemui ketua RT saja karena seluruh usulan bantuan sosial sepenuhnya ditentukan di tingkat lingkungan.",
          "Memberikan uang pribadi sekadarnya sambil memintanya tidak lagi mengadu ke dinas."
        ],
        a: 1,
        s: [2, 5, 4, 3, 1],
        e: "Pelayanan sosial yang akuntabel bertumpu pada pengecekan data objektif dan pendampingan mekanisme pemutakhiran resmi. Memberi janji sepihak tanpa verifikasi justru melanggar aturan ketepatan sasaran bantuan."
      },
      {
        q: "Warga lanjut usia di desa terpencil kesulitan datang ke kecamatan untuk perekaman biometrik e-KTP karena sakit menahun. Program inovasi yang paling tepat Anda usulkan adalah...",
        o: [
          "Mengeluarkan surat keterangan domisili sementara setiap enam bulan agar warga tidak perlu merekam e-KTP.",
          "Meminta keluarga menyewa ambulans desa untuk membawa lansia tersebut ke kantor kecamatan pada hari Sabtu.",
          "Menjadwalkan layanan jemput bola perekaman keliling bersama desa bagi warga sakit.",
          "Mengizinkan keluarga menyerahkan pasfoto terbaru untuk dicetak tanpa perekaman biometrik.",
          "Menunggu kondisi warga pulih total agar perekaman dilakukan sesuai standar kantor."
        ],
        a: 2,
        s: [3, 4, 5, 1, 2],
        e: "Pelayanan proaktif jemput bola menghadirkan negara bagi warga rentan tanpa melanggar syarat biometrik kependudukan. Memaksa warga sakit datang atau menerbitkan KTP tanpa biometrik sama-sama bertentangan dengan prinsip layanan berkualitas."
      },
      {
        q: "Seorang jurnalis meminta data statistik capaian layanan instansi Anda untuk bahan berita melalui Pejabat Pengelola Informasi dan Dokumentasi (PPID). Sikap paling tepat Anda adalah...",
        o: [
          "Langsung mengirimkan seluruh file mentah dari komputer kerja Anda via pesan instan agar berita cepat terbit.",
          "Menolak memberi data sebelum ada jaminan tertulis berita akan bernada positif.",
          "Menunda tanggapan selama mungkin hingga jurnalis beralih meliput instansi lain.",
          "Memastikan klasifikasi datanya lalu memfasilitasi data terverifikasi sesuai prosedur PPID.",
          "Mengarahkan jurnalis mencari sendiri data yang dibutuhkan di internet agar tidak menambah beban kerja tim Anda."
        ],
        a: 3,
        s: [3, 1, 2, 5, 4],
        e: "UU Keterbukaan Informasi Publik mewajibkan pelayanan informasi yang cepat, akurat, dan terverifikasi melalui mekanisme PPID. Mengirim file mentah berisiko membocorkan data dikecualikan, sedangkan menahan informasi melanggar hak publik."
      },
      {
        q: "Di ruang tunggu pelayanan yang penuh, seorang ibu menyusui tampak kesulitan menenangkan bayinya karena ruang laktasi kantor sedang dipakai menyimpan kardus arsip. Anda akan...",
        o: [
          "Meminta ibu tersebut menyusui di musala karena ruang laktasi sedang penuh.",
          "Menawarkan nomor antrean prioritas saja tanpa perlu membereskan ruang laktasi karena arsip baru akan dipindah minggu depan.",
          "Menjelaskan secara sopan bahwa ruang laktasi belum bisa dipakai hari ini akibat keterbatasan gudang penyimpanan kantor.",
          "Meminta petugas kebersihan mengunci ruang laktasi agar tidak terlihat berantakan.",
          "Mengoordinasikan pemindahan arsip segera dan menawarkan ruang privat sementara."
        ],
        a: 4,
        s: [2, 4, 3, 1, 5],
        e: "Fasilitas bagi kelompok rentan seperti ibu menyusui adalah komponen wajib standar pelayanan publik, bukan ruang cadangan gudang. Memberi solusi cepat sekaligus memulihkan fungsi ruang menunjukkan orientasi pelayanan yang utuh."
      },
      {
        q: "Saudara kandung Anda mengajukan permohonan izin pendirian usaha di loket tempat Anda bertugas sebagai verifikator berkas. Langkah paling profesional adalah...",
        o: [
          "Melapor potensi konflik kepentingan ke atasan dan mengalihkan verifikasi ke rekan.",
          "Memproses berkasnya seperti biasa asalkan seluruh syarat lengkap agar tidak dianggap membeda-bedakan pemohon.",
          "Memeriksa berkasnya secara lebih ketat daripada pemohon lain agar tidak ada tudingan nepotisme dari rekan kerja.",
          "Meminta saudara Anda datang saat Anda cuti agar tidak bertemu di loket.",
          "Menolak permohonannya dan menyuruhnya mengurus izin di kabupaten tetangga."
        ],
        a: 0,
        s: [5, 4, 3, 2, 1],
        e: "Menghindari konflik kepentingan tidak cukup hanya dengan niat objektif, tetapi juga harus transparan secara prosedural dengan mengalihkan pemeriksaan. Melibatkan diri langsung tetap rawan menimbulkan syak wasangka dan cacat etika."
      },
      {
        q: "Pemohon datang membawa dokumen berbahasa daerah yang sangat kental dan kesulitan memahami istilah hukum berbahasa Indonesia pada formulir perizinan. Sikap terbaik Anda adalah...",
        o: [
          "Tetap menggunakan istilah baku peraturan agar pemohon terbiasa memahami bahasa administrasi negara secara resmi.",
          "Menjelaskan isi formulir dengan bahasa sederhana atau dibantu rekan berbahasa daerah.",
          "Meminta pemohon mencari penerjemah berbayar di luar kantor lalu kembali lagi.",
          "Mengisikan formulir atas nama pemohon lalu langsung memintanya menandatangani tanpa perlu membaca ulang isinya.",
          "Menyarankan pemohon menunda pengajuan sampai anaknya yang bersekolah bisa mendampingi."
        ],
        a: 1,
        s: [3, 5, 2, 4, 1],
        e: "Komunikasi pelayanan harus adaptif agar warga benar-benar memahami hak dan kewajibannya sebelum menandatangani dokumen. Mengisikan tanpa memastikan pemahaman pemohon berisiko menimbulkan sengketa administratif di kemudian hari."
      },
      {
        q: "Setelah badai besar melanda wilayah kerja Anda, banyak warga kehilangan dokumen kependudukan dan sertifikat penting, sementara jaringan listrik kantor belum stabil. Langkah prioritas Anda...",
        o: [
          "Menunggu seluruh jaringan listrik dan internet pulih normal sebelum membuka layanan pencetakan ulang dokumen.",
          "Hanya melayani warga yang masih memiliki fotokopi dokumen lama agar proses pencetakan ulang tidak memakan waktu.",
          "Membuka pos layanan darurat terpadu memakai genset atau pendataan luring terverifikasi.",
          "Mengarahkan warga terdampak mengurus dokumen ke dinas di kabupaten tetangga.",
          "Mengumumkan libur pelayanan sepekan agar pegawai fokus memulihkan rumah masing-masing."
        ],
        a: 2,
        s: [3, 4, 5, 2, 1],
        e: "Dalam kondisi bencana, penyelenggara layanan wajib mengaktifkan skema darurat yang adaptif agar hak dasar warga tetap terpenuhi. Membatasi layanan hanya bagi pemilik fotokopi justru menyulitkan korban yang kehilangan seluruh hartanya."
      },
      {
        q: "Seorang warga menuntut kompensasi sesuai maklumat layanan karena dokumennya terlambat terbit dua hari akibat kesalahan distribusi berkas internal. Sikap paling akuntabel adalah...",
        o: [
          "Meminta maaf saja sambil menjelaskan bahwa keterlambatan dua hari masih wajar mengingat tingginya volume berkas.",
          "Menyalahkan bagian ekspedisi internal di hadapan warga agar loket tidak disalahkan.",
          "Menolak pemberian kompensasi dengan alasan aturan kompensasi hanya berlaku untuk keterlambatan di atas tujuh hari.",
          "Mengakui keterlambatan, menuntaskan dokumen, dan memproses kompensasi sesuai maklumat.",
          "Memberikan uang pribadi sekadarnya agar warga tidak melapor ke Ombudsman."
        ],
        a: 3,
        s: [3, 2, 4, 5, 1],
        e: "Maklumat pelayanan adalah janji hukum penyelenggara kepada masyarakat, termasuk komitmen kompensasi saat SLA terlampaui. Mengelak dengan dalih sepihak atau menyalahkan unit internal mencederai akuntabilitas instansi."
      },
      {
        q: "Unit Anda meluncurkan aplikasi antrean daring baru, namun pada minggu pertama banyak warga lansia datang langsung tanpa mendaftar di aplikasi sehingga terjadi penumpukan. Solusi terbaik Anda...",
        o: [
          "Menolak warga yang belum mendaftar daring agar disiplin aplikasi segera terbentuk.",
          "Menghentikan sementara aplikasi baru dan kembali sepenuhnya ke sistem antrean kertas seperti sebelumnya.",
          "Meminta warga yang tidak paham aplikasi mengantre di urutan paling belakang.",
          "Menempelkan poster panduan panjang di pintu masuk agar warga membaca dan mempelajari sendiri cara mendaftar.",
          "Membuka loket bantu daftar daring dan kuota langsung bagi rentan selama transisi."
        ],
        a: 4,
        s: [2, 4, 1, 3, 5],
        e: "Transformasi digital pelayanan publik harus inklusif dan tidak boleh menyingkirkan warga dengan keterbatasan akses digital. Menghentikan aplikasi menghambat inovasi, sedangkan menolak warga lansia melanggar asas keadilan layanan."
      },
      {
        q: "Seorang pemohon mengeluhkan hasil verifikasi lapangan tim Anda tidak sesuai fakta karena menurutnya petugas hanya memotret dari luar pagar. Tindakan paling profesional adalah...",
        o: [
          "Menerima keberatan terbuka, memeriksa bukti tim, dan menjadwalkan verifikasi ulang bersama pemohon.",
          "Mempertahankan laporan tim karena petugas lapangan sudah disumpah bekerja secara objektif.",
          "Langsung menyalahkan petugas lapangan lalu meloloskan berkas tanpa pengecekan ulang.",
          "Meminta pemohon mengirimkan foto kondisi lokasi sendiri melalui pesan instan sebagai dasar revisi.",
          "Mengarahkan pemohon menggugat ke PTUN jika tidak puas dengan hasil verifikasi."
        ],
        a: 0,
        s: [5, 3, 2, 4, 1],
        e: "Keberatan warga atas fakta lapangan harus dijawab dengan audit bukti dan verifikasi ulang yang transparan. Mengandalkan foto sepihak pemohon rawan manipulasi, sedangkan bersikap defensif menutup ruang koreksi objektif."
      },
      {
        q: "Saat antrean rumah sakit daerah membludak, seorang pasien peserta BPJS merasa dibedakan karena melihat pasien umum dipanggil lebih cepat di poli berbeda. Penjelasan terbaik Anda adalah...",
        o: [
          "Meminta pasien tidak membandingkan karena pasien umum membayar biaya pribadi.",
          "Menjelaskan ramah bahwa perbedaan waktu panggil akibat beda poli, bukan status BPJS.",
          "Meminta maaf dan segera memajukan antrean pasien BPJS tersebut mendahului pasien lain agar suasana tetap tenang.",
          "Menyarankan pasien beralih ke jalur umum jika ingin waktu tunggu singkat.",
          "Mengabaikan keluhan tersebut karena papan layar antrean sudah menampilkan informasi urutan secara otomatis."
        ],
        a: 1,
        s: [1, 5, 4, 2, 3],
        e: "Transparansi informasi alur layanan mencegah persepsi diskriminasi tanpa melanggar keadilan antrean. Memajukan antrean demi meredam protes justru merugikan pasien lain yang sudah menunggu tertib."
      },
      {
        q: "Warga menanyakan perkembangan berkasnya melalui kanal resmi WhatsApp pelayanan, namun pesan masuk saat jam istirahat siang. Standar respons paling profesional adalah...",
        o: [
          "Membalas singkat bahwa Anda sedang istirahat dan memintanya mengirim ulang pesan nanti sore setelah jam dua.",
          "Langsung menjawab perkiraan status berkas tanpa mengecek sistem agar warga terkesan dengan kecepatan balasan.",
          "Memakai balasan otomatis jam layanan lalu menjawab akurat saat layanan buka kembali.",
          "Membiarkan pesan hingga besok agar warga tidak menghubungi di luar jam.",
          "Memblokir nomor warga jika ia mengirim pesan berulang saat jam istirahat."
        ],
        a: 2,
        s: [3, 4, 5, 2, 1],
        e: "Balasan otomatis yang informatif menjaga kepastian layanan sekaligus akurasi data saat petugas kembali memeriksa sistem. Menjawab cepat berdasarkan perkiraan tanpa verifikasi berpotensi memberi informasi keliru."
      },
      {
        q: "Anda mendapati rekan sekantor memfoto KTP pemohon menggunakan ponsel pribadinya untuk dibagikan ke grup percakapan tidak resmi demi mempercepat pengecekan. Sikap Anda adalah...",
        o: [
          "Membiarkannya karena tujuannya baik demi mempercepat layanan bagi warga menunggu.",
          "Ikut memakai cara sama saat padat asalkan foto KTP dihapus sore.",
          "Langsung melaporkan rekan tersebut ke inspektorat tanpa pernah mengingatkannya terlebih dahulu secara langsung.",
          "Mengingatkan risiko bocornya data pribadi dan mengarahkannya ke sistem resmi.",
          "Meminta izin lisan kepada pemohon agar fotonya boleh dikirim ke grup percakapan pribadi pegawai."
        ],
        a: 3,
        s: [2, 1, 4, 5, 3],
        e: "Keamanan data pribadi warga wajib dijaga pada setiap tahapan layanan melalui kanal resmi yang terenkripsi. Mengingatkan secara langsung dan mengarahkan ke sistem resmi mencegah pelanggaran berulang secara konstruktif."
      },
      {
        q: "Seorang warga datang meminta legalisir ijazah mendadak untuk syarat melamar kerja sore itu juga, namun pejabat penandatangan sedang rapat di luar kantor. Langkah paling solutif Anda...",
        o: [
          "Menolak permohonan karena pejabat tidak di tempat dan menyuruh warga kembali dua hari lagi saat beliau ada.",
          "Menirukan tanda tangan pejabat dengan izin telepon agar warga tetap melamar.",
          "Menyimpan berkasnya tanpa kepastian waktu karena jadwal rapat sering berubah mendadak.",
          "Meminta warga menyusul sendiri pejabat yang sedang rapat di hotel untuk meminta tanda tangan langsung.",
          "Memverifikasi berkas lalu memprosesnya lewat pelaksana tugas atau tanda tangan elektronik."
        ],
        a: 4,
        s: [3, 1, 2, 4, 5],
        e: "Keberlanjutan layanan dijaga melalui pendelegasian wewenang sah atau tanda tangan elektronik tersertifikasi. Menyuruh warga mengejar pejabat ke lokasi rapat tidak profesional, sedangkan memalsukan tanda tangan merupakan pelanggaran pidana."
      },
      {
        q: "Di loket pertanahan, seorang warga mengeluh bingung karena persyaratan pendaftaran tanah yang tertulis di situs web berbeda dengan informasi petugas loket. Tindakan Anda adalah...",
        o: [
          "Meminta maaf, menjelaskan syarat sesuai regulasi resmi, dan melaporkan pembaruan web.",
          "Menyatakan bahwa informasi di situs web sudah lama sehingga warga wajib mengikuti ketentuan terbaru di loket saja.",
          "Memproses berkas memakai syarat lama di web agar warga tidak kecewa.",
          "Menyuruh warga mengadu ke bagian humas karena pembaruan situs web bukan tugas petugas loket pelayanan.",
          "Menunda penerimaan berkas hingga situs web resmi selesai diperbarui tim TI."
        ],
        a: 0,
        s: [5, 3, 2, 4, 1],
        e: "Kepastian hukum dan kejelasan informasi menuntut sinkronisasi antar-kanal layanan. Memperjelas dasar regulasi kepada warga sekaligus mendorong pembaruan situs web menyelesaikan masalah saat ini dan mencegah korban berikutnya."
      },
      {
        q: "Seorang pemohon yang permohonan izin lingkungannya belum memenuhi baku mutu meminta Anda memberi tahu celah agar dokumennya bisa lolos verifikasi. Sikap berintegritas Anda adalah...",
        o: [
          "Menolak permintaannya dengan tegas tanpa menjelaskan bagian mana yang perlu diperbaiki karena itu tanggung jawab pemohon.",
          "Menunjukkan kekurangan teknis objektif dan memandu perbaikan sesuai ketentuan baku mutu.",
          "Memberikan contoh dokumen milik perusahaan lain yang sudah lolos agar pemohon bisa meniru format dan isinya.",
          "Meloloskan bersyarat dengan janji lisan pemohon memperbaiki limbah setelah izin terbit.",
          "Mengarahkan pemohon menemui oknum konsultan yang biasa mengurus dokumen serupa."
        ],
        a: 1,
        s: [4, 5, 3, 2, 1],
        e: "Pelayanan publik yang berkualitas memadukan ketegasan regulasi dengan pembinaan teknis yang transparan. Menolak tanpa memberi arah perbaikan kurang solutif, sedangkan membagikan dokumen pihak lain melanggar kerahasiaan data usaha."
      },
      {
        q: "Anggaran pengadaan mesin antrean elektronik baru di unit pelayanan Anda belum disetujui tahun ini, padahal warga sering mengeluhkan antrean yang tidak tertib. Inisiatif terbaik Anda...",
        o: [
          "Menunggu anggaran tahun depan disetujui sambil menjelaskan keterbatasan sarana kepada warga yang mengeluh.",
          "Meminta iuran sukarela dari pemohon usaha besar untuk membeli mesin antrean.",
          "Merancang nomor antrean manual teratur beserta papan informasi status layanan.",
          "Mengurangi jumlah pemohon harian drastis agar ruang tunggu sepi tanpa mesin.",
          "Menugaskan seluruh staf administrasi berdiri di ruang tunggu untuk mengatur barisan warga secara bergantian."
        ],
        a: 2,
        s: [3, 1, 5, 2, 4],
        e: "Keterbatasan anggaran tidak menghalangi inovasi layanan yang efektif dan tertib. Merancang tata kelola antrean sederhana yang transparan jauh lebih tepat daripada memungut iuran ilegal atau mengorbankan produktivitas seluruh staf."
      },
      {
        q: "Seorang warga penyandang kursi roda datang ke kantor pelayanan, namun jalur landai (ramp) terhalang sepeda motor pegawai yang diparkir sembarangan. Tindakan segera Anda adalah...",
        o: [
          "Menegur petugas parkir setelah jam pelayanan selesai agar kejadian serupa tidak terulang pada hari berikutnya.",
          "Menawarkan menggendong kursi roda melewati tangga agar tidak repot memindahkan motor.",
          "Melayani warga tersebut di luar gedung dekat area parkir saja supaya ia tidak perlu menaiki jalur landai.",
          "Segera membebaskan jalur landai, memastikan akses aman, dan mengusulkan penertiban parkir pegawai.",
          "Mengirim pesan di grup kantor lalu menunggu pemilik motor memindahkan sendiri."
        ],
        a: 3,
        s: [3, 2, 4, 5, 1],
        e: "Aksesibilitas fisik yang aman dan bermartabat adalah hak penyandang disabilitas. Membebaskan jalur secara langsung sekaligus menertibkan disiplin parkir mencegah insiden berulang, lebih tepat daripada melayani di luar ruangan."
      }
    ];

    var JEJ = [
      {
        q: "Dalam proyek integrasi data stunting lintas dinas, dinas lain enggan membagikan data terpilah karena khawatir datanya disalahgunakan. Langkah paling efektif membangun kolaborasi adalah...",
        o: [
          "Melaporkan dinas tersebut kepada kepala daerah agar segera diperintahkan menyerahkan seluruh data mentah mereka.",
          "Mengumpulkan data ulang mandiri oleh tim meski butuh anggaran ganda.",
          "Meminta data informal ke kenalan staf di dinas tersebut agar cepat.",
          "Menunda seluruh program penurunan stunting sampai dinas tersebut bersedia membuka akses data secara sukarela.",
          "Menyusun perjanjian berbagi data resmi dengan batas akses dan jaminan keamanan jelas."
        ],
        a: 4,
        s: [4, 2, 1, 3, 5],
        e: "Jejaring kerja lintas sektor bertumpu pada kepercayaan dan tata kelola resmi yang saling melindungi. Langsung mengadu ke pimpinan dapat memicu resistensi sektoral, sedangkan meminta data secara informal melanggar keamanan informasi."
      },
      {
        q: "Dua instansi mitra saling menyalahkan di tengah rapat koordinasi lintas sektor terkait keterlambatan penyaluran bantuan logistik bencana. Sebagai fasilitator rapat, Anda...",
        o: [
          "Menengahi netral, fokus pada data hambatan lapangan, dan menyepakati pembagian tugas.",
          "Menutup rapat lebih awal agar ketegangan mereda, lalu menjadwalkan ulang pertemuan koordinasi pada minggu depan.",
          "Meminta kedua pihak menyampaikan kronologi lengkap guna menentukan siapa paling bersalah.",
          "Mengambil alih seluruh pekerjaan kedua instansi tersebut oleh unit Anda agar bantuan logistik segera tersalurkan.",
          "Membiarkan perdebatan berjalan sampai kedua pihak lelah dan sepakat sendiri."
        ],
        a: 0,
        s: [5, 3, 2, 4, 1],
        e: "Kolaborasi efektif mengutamakan penyelesaian masalah bersama daripada mencari pihak yang salah. Mengambil alih seluruh tugas justru merusak pembagian peran antar-instansi dan tidak berkelanjutan."
      },
      {
        q: "Unit kerja Anda membutuhkan dukungan analisis cepat dari unit lain yang juga sedang menghadapi tenggat audit internal. Pendekatan komunikasi jejaring terbaik adalah...",
        o: [
          "Mengirim surat permintaan mendadak dengan tenggat ketat karena program unit Anda masuk daftar prioritas pimpinan.",
          "Berdiskusi dengan pimpinan unit mitra untuk menyelaraskan prioritas dan ruang lingkup minimal.",
          "Meminta bantuan langsung kepada staf pelaksana di luar sepengetahuan atasannya.",
          "Mengurangi kualitas analisis dengan mengerjakannya sendiri tanpa melibatkan unit terkait demi mengejar tenggat waktu.",
          "Menyatakan program tidak lanjut karena unit pendukung gagal memenuhi permintaan."
        ],
        a: 1,
        s: [3, 5, 1, 4, 2],
        e: "Koordinasi yang sehat menghormati beban kerja mitra dan menjaga jalur hierarki resmi. Menyepakati ruang lingkup prioritas bersama menjaga mutu hasil lebih baik daripada bekerja sepihak atau memintas pimpinan unit lain."
      },
      {
        q: "Dalam kemitraan pentahelix pengembangan desa wisata bersama kampus, swasta, komunitas, dan media, pihak swasta menuntut promosi merek secara dominan di luar perjanjian. Anda akan...",
        o: [
          "Menyetujui permintaan swasta agar dukungan pendanaan desa wisata tetap berjalan lancar.",
          "Memutus kerja sama dengan pihak swasta seketika karena dianggap tidak menghormati semangat kolaborasi publik.",
          "Meninjau ulang perjanjian bersama seluruh unsur untuk format apresiasi yang proporsional.",
          "Membiarkan swasta memasang logo tanpa memberitahu komunitas agar tidak ribut.",
          "Menyerahkan keputusan sepenuhnya kepada komunitas desa agar instansi pemerintah tidak terlibat konflik kepentingan."
        ],
        a: 2,
        s: [2, 3, 5, 1, 4],
        e: "Kemitraan pentahelix menuntut keseimbangan kepentingan publik dan mitra berdasarkan kesepakatan tertulis. Memutus hubungan secara emosional menutup potensi kolaborasi, sementara melepas tanggung jawab melemahkan peran pemerintah sebagai regulator."
      },
      {
        q: "Seorang rekan dari kementerian lain menghubungi Anda lewat pesan pribadi meminta draf kebijakan yang belum disahkan untuk bahan paparan pimpinannya. Sikap paling tepat adalah...",
        o: [
          "Mengirimkan draf segera demi menjaga hubungan baik antar-instansi pusat.",
          "Menolak tanpa penjelasan dan memutus komunikasi agar tidak dituduh membocorkan rahasia jabatan negara.",
          "Mengirim sebagian isi draf lewat tangkapan layar dengan syarat tidak disebarkan.",
          "Menjelaskan sopan dokumen masih draf, lalu menyarankan surat resmi atau ringkasan publik.",
          "Menyarankan rekan tersebut meminta langsung kepada staf arsip agar bukan Anda yang menanggung risiko."
        ],
        a: 3,
        s: [1, 3, 2, 5, 4],
        e: "Jejaring kerja profesional menjaga relasi tetap hangat tanpa mengorbankan tata kelola dan kerahasiaan dokumen negara. Menawarkan jalur resmi atau informasi yang sudah sah dibagikan menunjukkan sikap kolaboratif sekaligus akuntabel."
      },
      {
        q: "Anda baru dimutasi memimpin proyek lintas unit, namun anggota tim dari unit lain tampak pasif karena pengalaman buruk pada kolaborasi sebelumnya. Langkah awal terbaik Anda...",
        o: [
          "Langsung menetapkan target ketat dan sanksi keterlambatan sejak rapat perdana agar semua anggota bekerja disiplin.",
          "Mengerjakan sebagian besar tugas bersama staf unit asal saja agar tidak terhambat.",
          "Mengusulkan penggantian seluruh anggota tim dari unit lain dengan pegawai baru yang lebih kooperatif di kantor.",
          "Menunggu anggota tim aktif sendiri tanpa pernah membahas pengalaman kolaborasi lama.",
          "Membangun dialog terbuka mendengar kendala lalu dan menyepakati pembagian peran adil."
        ],
        a: 4,
        s: [3, 2, 4, 1, 5],
        e: "Memulihkan kepercayaan dalam jejaring kerja dimulai dari mendengarkan hambatan nyata dan menyepakati aturan main bersama. Mengganti seluruh anggota tanpa dialog justru memperlebar jarak antar-unit."
      },
      {
        q: "Saat konferensi pers program bersama, jurnalis menanyakan penyebab keterlambatan fitur aplikasi yang sebenarnya berasal dari kendala teknis instansi mitra. Respons profesional Anda...",
        o: [
          "Menjelaskan tim gabungan sedang menyelaraskan integrasi dan menyampaikan target bersama.",
          "Menyebutkan nama instansi mitra yang lambat agar unit Anda dinilai baik.",
          "Mengalihkan pertanyaan kepada perwakilan mitra di ruangan itu tanpa briefing sebelumnya agar mereka menjawab sendiri.",
          "Mengatakan tidak ada keterlambatan meski jadwal peluncuran mundur dua minggu.",
          "Menolak menjawab seluruh pertanyaan terkait fitur aplikasi karena bukan kewenangan langsung unit kerja Anda."
        ],
        a: 0,
        s: [5, 1, 3, 2, 4],
        e: "Menjaga solidaritas dan reputasi kemitraan di ruang publik adalah fondasi kepercayaan jangka panjang. Saling melempar kesalahan di depan media merusak sinergi, sementara evaluasi internal tetap dilakukan secara terstruktur di balik layar."
      },
      {
        q: "Atasan unit lain memberikan instruksi teknis yang berbeda dari arahan atasan langsung Anda dalam sebuah tim tugas gabungan. Tindakan paling tepat adalah...",
        o: [
          "Mengikuti arahan atasan langsung Anda saja dan mengabaikan instruksi pimpinan unit lain tersebut.",
          "Menyampaikan perbedaan arahan ke atasan Anda untuk diselaraskan dengan pimpinan mitra.",
          "Langsung mengikuti arahan pimpinan unit lain karena jabatannya lebih tinggi.",
          "Menjalankan kedua arahan secara bersamaan dengan membagi hasil kerja menjadi dua versi dokumen berbeda.",
          "Meminta rekan tim memilih arahan termudah agar rapat cepat selesai."
        ],
        a: 1,
        s: [3, 5, 2, 4, 1],
        e: "Penyelarasan hierarki secara transparan mencegah tumpang tindih kerja dan konflik antar-pimpinan. Membuat dua versi atau memilih sepihak memboroskan sumber daya dan berisiko merusak kesatuan komando tim gabungan."
      },
      {
        q: "PIC dari pemerintah daerah mitra yang selama ini sangat kooperatif tiba-tiba dimutasi di tengah pelaksanaan proyek strategis bersama. Langkah proaktif Anda adalah...",
        o: [
          "Menunggu surat resmi penunjukan PIC baru dari pemda mitra sebelum melakukan koordinasi lanjutan proyek.",
          "Tetap menghubungi PIC lama secara pribadi agar membantu dari unit barunya.",
          "Menghubungi pimpinan mitra mengenal PIC baru dan memfasilitasi alih pengetahuan proyek.",
          "Menghentikan kegiatan lapangan sampai PIC baru memahami dokumen secara mandiri.",
          "Mengirimkan seluruh dokumen tebal proyek lewat surat elektronik tanpa menjadwalkan diskusi penyelarasan."
        ],
        a: 2,
        s: [3, 2, 5, 1, 4],
        e: "Keberlanjutan jejaring kerja tidak boleh bergantung pada satu individu, melainkan pada sistem dan transisi yang terkelola. Memfasilitasi alih pengetahuan mempercepat adaptasi PIC baru dibanding sekadar mengirim dokumen pasif."
      },
      {
        q: "Dalam tim proyek lintas wilayah dengan perbedaan zona waktu, sering terjadi salah paham akibat pesan singkat yang terkesan kaku dan respons lambat. Solusi kolaboratif Anda...",
        o: [
          "Mewajibkan seluruh anggota membalas pesan maksimal sepuluh menit kapan pun.",
          "Memindahkan seluruh komunikasi ke panggilan telepon mendadak setiap kali muncul pertanyaan kecil di tim.",
          "Mengurangi interaksi dengan anggota tim di zona waktu berbeda dan membagi pekerjaan secara terpisah total.",
          "Menyepakati jam koordinasi inti, papan kerja daring, dan etika komunikasi tertulis.",
          "Membiarkan pola komunikasi apa adanya karena setiap anggota sudah dewasa."
        ],
        a: 3,
        s: [2, 3, 4, 5, 1],
        e: "Kolaborasi jarak jauh membutuhkan ritme kerja dan dokumentasi asinkron yang disepakati bersama. Memisahkan pekerjaan secara total menghilangkan sinergi, sedangkan menuntut balasan instan mengabaikan konteks zona waktu."
      },
      {
        q: "Setelah program kolaborasi lintas OPD meraih penghargaan nasional, panitia meminta satu perwakilan memaparkan kisah sukses di forum publik. Sikap paling tepat Anda...",
        o: [
          "Menonjolkan peran dominan unit Anda agar pimpinan melihat kontribusi besar tim.",
          "Menolak menjadi pembicara agar tidak dianggap mencari panggung oleh rekan kerja dari instansi lain.",
          "Hanya menyebut nama instansi mitra secara singkat di bagian penutup agar durasi presentasi fokus pada unit Anda.",
          "Meminta seluruh pimpinan OPD naik panggung bersama meski menyalahi susunan acara.",
          "Memaparkan capaian sebagai hasil bersama sambil menyebut kontribusi nyata tiap mitra."
        ],
        a: 4,
        s: [1, 3, 4, 2, 5],
        e: "Berbagi pengakuan secara tulus memperkuat modal sosial untuk kolaborasi berikutnya. Mengklaim kredit secara sepihak atau mengecilkan peran mitra akan menurunkan komitmen mereka pada proyek masa depan."
      },
      {
        q: "Seorang rekan kerja di tim lintas fungsi selalu menyimpan informasi teknis untuk dirinya sendiri sehingga proses kerja terhambat setiap kali ia berhalangan hadir. Anda akan...",
        o: [
          "Mengajaknya berdiskusi apresiatif dan membangun repositori dokumentasi kerja bersama seluruh tim.",
          "Melaporkan sikap tertutupnya kepada atasan agar ia segera dikeluarkan dari keanggotaan tim proyek bersama.",
          "Menyimpan juga informasi bagian Anda agar posisi tawar tetap seimbang.",
          "Menunggu terjadi masalah besar agar pimpinan menyadari pola kerjanya sendiri.",
          "Meminta anggota tim lain menanyakan informasi bergantian sampai ia mau berbagi."
        ],
        a: 0,
        s: [5, 4, 1, 2, 3],
        e: "Mengatasi mentalitas silo memerlukan rasa aman psikologis dan sistem berbagi pengetahuan yang rapi. Langsung meminta pemecatan dari tim tanpa dialog dapat memicu sikap defensif dan memperburuk iklim kerja."
      },
      {
        q: "Sebuah perguruan tinggi mitra menawarkan hasil riset kebijakan yang sangat relevan, namun rekomendasi mereka belum mempertimbangkan keterbatasan regulasi dan anggaran daerah. Anda...",
        o: [
          "Menolak hasil riset tersebut karena terlalu teoretis bagi praktik birokrasi.",
          "Menggelar lokakarya bersama untuk menerjemahkan riset menjadi aksi realistis sesuai regulasi.",
          "Menerima seluruh rekomendasi riset apa adanya untuk dimasukkan ke dokumen perencanaan meski sulit dijalankan.",
          "Mengubah sendiri isi laporan riset tanpa berdiskusi dengan tim peneliti agar sesuai dengan anggaran tersedia.",
          "Menyimpan laporan riset di arsip kantor sebagai bukti formal kerja sama."
        ],
        a: 1,
        s: [2, 5, 3, 4, 1],
        e: "Kolaborasi pemerintah dan akademisi bernilai tinggi ketika temuan ilmiah dipadukan dengan kelayakan regulasi melalui dialog setara. Mengubah hasil riset sepihak melanggar etika kemitraan, sedangkan menolaknya menyia-nyiakan masukan berbasis bukti."
      },
      {
        q: "Dalam forum Musrenbang, tokoh masyarakat dan perwakilan dinas teknis bersikeras pada usulan pembangunan masing-masing dengan keterbatasan pagu anggaran. Peran jejaring terbaik Anda...",
        o: [
          "Memenangkan usulan dinas teknis karena disusun berdasarkan kajian standar yang dinilai lebih terukur.",
          "Mengakomodasi seluruh usulan secara merata dengan memotong anggaran tiap kegiatan meski hasilnya tidak optimal.",
          "Memfasilitasi dialog berbasis data kebutuhan warga dan pagu agar lahir prioritas bertahap.",
          "Menyerahkan keputusan lewat pemungutan suara cepat agar rapat selesai tepat waktu.",
          "Menunda penetapan prioritas dan meminta pimpinan daerah memutuskan sendiri di luar."
        ],
        a: 2,
        s: [3, 4, 5, 2, 1],
        e: "Musyawarah kolaboratif mencari titik temu berbasis data dampak dan keterbatasan sumber daya, bukan kompromi semu yang merusak mutu. Memotong rata semua anggaran justru menghasilkan program yang tidak efektif."
      },
      {
        q: "Anda mendapat informasi bahwa daerah lain berhasil memangkas waktu perizinan hingga separuh melalui inovasi lintas dinas. Langkah paling produktif Anda adalah...",
        o: [
          "Menyalin langsung SOP daerah tersebut lalu menerapkannya di unit Anda tanpa melibatkan dinas terkait lainnya.",
          "Menganggap keberhasilan mereka semata karena anggaran daerahnya jauh lebih besar.",
          "Mengusulkan studi banding massal seluruh pegawai kantor agar semua pihak merasakan pengalaman langsung di sana.",
          "Menginisiasi sesi berbagi praktik baik lintas unit untuk mengadaptasi model lokalnya.",
          "Menunggu arahan resmi kementerian sebelum mempelajari inovasi layanan daerah lain."
        ],
        a: 3,
        s: [3, 1, 4, 5, 2],
        e: "Benchmarking yang efektif memanfaatkan jejaring antar-instansi secara efisien dan adaptif terhadap konteks lokal. Studi banding massal memboroskan anggaran, sementara menyalin mentah tanpa koordinasi lintas unit rawan gagal diterapkan."
      },
      {
        q: "Seorang mitra dari LSM lokal yang kritis terhadap kebijakan instansi Anda meminta jadwal audiensi untuk membahas temuan lapangan mereka. Sikap profesional Anda adalah...",
        o: [
          "Menolak audiensi karena LSM tersebut sering mengkritik pemerintah di media.",
          "Menerima audiensi sekadar formalitas tanpa menindaklanjuti masukan agar citra instansi terlihat demokratis.",
          "Meminta LSM menandatangani janji tidak memublikasikan kritik sebelum audiensi berlangsung.",
          "Mengarahkan mereka mengirim surat tertulis saja agar tidak terjadi perdebatan langsung di ruang kantor.",
          "Menerima audiensi terbuka, mencatat bukti temuan, dan mengoordinasikan tindak lanjut teknis."
        ],
        a: 4,
        s: [1, 3, 2, 4, 5],
        e: "Jejaring kerja yang dewasa melihat masukan kritis masyarakat sipil sebagai sumber perbaikan kebijakan. Menerima secara substansial dan menindaklanjuti berbasis bukti membangun kepercayaan publik, bukan sekadar formalitas."
      },
      {
        q: "Nota Kesepahaman (MoU) antara instansi Anda dan perbankan untuk pendampingan UMKM sudah ditandatangani enam bulan lalu, namun belum ada kegiatan nyata. Tindakan Anda...",
        o: [
          "Menginisiasi rapat operasional menyusun rencana aksi terukur, PIC jelas, dan jadwal evaluasi.",
          "Membiarkannya karena penandatanganan MoU sudah memenuhi indikator kinerja kerja sama.",
          "Mengusulkan pembatalan MoU karena mitra dianggap tidak serius menjalankan komitmen tertulis bersama.",
          "Menjalankan pelatihan sendiri tanpa perbankan lalu tetap mencantumkan logo mereka.",
          "Menunggu pihak perbankan menghubungi terlebih dahulu karena mereka yang lebih membutuhkan nasabah UMKM."
        ],
        a: 0,
        s: [5, 1, 3, 2, 4],
        e: "Kemitraan strategis diukur dari dampak implementasi, bukan sekadar seremonial dokumen. Menggerakkan rencana aksi bersama dengan pembagian peran dan evaluasi memastikan MoU benar-benar bermanfaat bagi masyarakat."
      },
      {
        q: "Dalam tim pemeriksa gabungan lintas instansi, Anda menemukan ketidaksesuaian data pada bagian yang dikerjakan rekan dari instansi lain. Cara penyampaian terbaik adalah...",
        o: [
          "Langsung menuliskannya sebagai catatan kesalahan rekan tersebut di laporan final tanpa konfirmasi terlebih dahulu.",
          "Mengonfirmasi temuan secara objektif dengan bukti data agar koreksi disepakati bersama.",
          "Mengabaikan ketidaksesuaian kecil demi menjaga perasaan dan hubungan instansi mitra.",
          "Meminta ketua tim menegur rekan tersebut di depan seluruh anggota rapat.",
          "Memperbaiki bagian rekan tersebut secara diam-diam tanpa memberitahunya agar tidak menimbulkan perdebatan."
        ],
        a: 1,
        s: [3, 5, 1, 2, 4],
        e: "Komunikasi asertif berbasis data menjaga akurasi hasil tim sekaligus keharmonisan jejaring. Memperbaiki diam-diam menghilangkan pembelajaran bersama dan rawan memicu kesalahpahaman saat verifikasi akhir."
      },
      {
        q: "Mitra kerja yang selama ini sangat membantu program unit Anda menitipkan keponakannya agar diloloskan pada seleksi tenaga pendukung proyek. Sikap paling tepat Anda...",
        o: [
          "Membantu meloloskannya sebagai balas budi agar kelancaran kerja sama terjaga.",
          "Memutus hubungan kerja sama dengan mitra tersebut karena dianggap mencoba merusak integritas instansi Anda.",
          "Menolak santun sesuai prinsip seleksi objektif sambil menjaga relasi kerja sama profesional.",
          "Menerima berkasnya lalu memberi tanda khusus agar diperhatikan panitia seleksi.",
          "Menghindari panggilan telepon mitra tersebut sampai seluruh proses seleksi tenaga proyek selesai diumumkan."
        ],
        a: 2,
        s: [1, 3, 5, 2, 4],
        e: "Integritas tidak boleh dikompromikan demi jejaring, namun penolakan tetap disampaikan secara dewasa agar relasi profesional terjaga. Menghindari komunikasi atau memutus mitra secara emosional tidak mencerminkan kecerdasan relasional."
      },
      {
        q: "Unit Anda diminta berbagi anggaran dan personel dengan dua OPD lain untuk membangun portal layanan terpadu, namun salah satu OPD merasa kontribusinya terlalu besar. Anda...",
        o: [
          "Meminta OPD yang keberatan mundur saja sehingga portal dibangun dua instansi.",
          "Tetap mempertahankan rancangan awal karena sudah disetujui bersama dalam rapat pembukaan sebelumnya.",
          "Menawarkan unit Anda menanggung seluruh biaya tambahan tanpa persetujuan bagian keuangan agar cepat selesai.",
          "Menghitung ulang pembagian kontribusi dan manfaat secara transparan agar terasa adil.",
          "Mengusulkan penundaan portal sampai ada dana hibah penuh dari pusat."
        ],
        a: 3,
        s: [2, 3, 4, 5, 1],
        e: "Kolaborasi sumber daya bertahan lama jika setiap mitra melihat keadilan antara kontribusi dan manfaat. Menanggung biaya sepihak di luar persetujuan keuangan melanggar tata kelola, sementara menyingkirkan OPD merusak integrasi."
      },
      {
        q: "Pada rapat koordinasi lintas generasi, usulan inovasi digital dari pegawai muda langsung dipotong oleh pejabat senior dari unit lain karena dianggap belum teruji. Sebagai moderator, Anda...",
        o: [
          "Menyetujui pendapat pejabat senior demi menjaga tata krama birokrasi rapat.",
          "Membela pegawai muda secara terbuka dan meminta pejabat senior lebih terbuka terhadap perkembangan zaman.",
          "Menghentikan pembahasan inovasi tersebut dan melanjutkan ke agenda rapat berikutnya yang tidak kontroversial.",
          "Meminta pegawai muda mengirim usulan lewat email agar tidak memicu perdebatan.",
          "Memberi ruang paparan data singkat lalu memadukannya dengan kehati-hatian pejabat senior."
        ],
        a: 4,
        s: [2, 3, 4, 1, 5],
        e: "Jejaring kerja inklusif menjembatani energi inovasi dengan kearifan pengalaman lintas generasi. Memfasilitasi sintesis kedua pandangan menghasilkan solusi yang inovatif sekaligus aman secara regulasi."
      },
      {
        q: "Instansi Anda menghadapi krisis disinformasi terkait kebijakan baru yang melibatkan tiga kementerian, sementara narasi humas tiap kementerian masih berbeda-beda. Langkah terbaik Anda...",
        o: [
          "Menginisiasi rapat cepat humas lintas kementerian untuk menyusun pesan kunci tunggal.",
          "Segera menerbitkan siaran pers versi instansi Anda sendiri lebih dulu agar posisi unit Anda aman.",
          "Menunggu salah satu kementerian lain mengeluarkan klarifikasi terlebih dahulu baru menyesuaikan pernyataan.",
          "Meminta media tidak memberitakan kebijakan tersebut sampai koordinasi selesai pekan depan.",
          "Menyampaikan klarifikasi lewat akun pribadi pegawai agar informasi cepat menyebar."
        ],
        a: 0,
        s: [5, 3, 4, 1, 2],
        e: "Saat krisis informasi lintas instansi, keselarasan pesan tunggal mencegah kebingungan publik dan konflik narasi. Menunggu pasif atau bergerak sendiri-sendiri justru memberi ruang bagi disinformasi berkembang."
      },
      {
        q: "Dalam tim tanggap darurat gabungan antara pemerintah, TNI/Polri, dan relawan sipil, muncul tumpang tindih distribusi logistik di satu kecamatan sementara wilayah lain kekurangan. Anda...",
        o: [
          "Mengarahkan relawan sipil menarik diri agar distribusi hanya dikelola aparat.",
          "Mengaktifkan pos data bersama untuk memetakan kebutuhan dan membagi zona distribusi.",
          "Memfokuskan distribusi tim Anda ke wilayah yang paling mudah dijangkau agar laporan capaian harian tinggi.",
          "Membiarkan tiap kelompok bekerja sesuai jaringannya masing-masing yang penting bantuan tetap sampai ke warga.",
          "Menunggu laporan akhir minggu para camat sebelum mengatur ulang jalur logistik."
        ],
        a: 1,
        s: [2, 5, 3, 4, 1],
        e: "Sinergi kebencanaan bertumpu pada satu peta data dan pembagian zona yang jelas agar bantuan tepat sasaran. Menyingkirkan relawan mengurangi kapasitas respon, sedangkan bekerja tanpa koordinasi menimbulkan ketimpangan distribusi."
      },
      {
        q: "Vendor teknologi informasi yang mengembangkan sistem integrasi antar-dinas mengalami keterlambatan pengiriman modul kunci akibat perubahan spesifikasi mendadak dari beberapa unit. Anda...",
        o: [
          "Langsung menjatuhkan denda penuh kepada vendor tanpa membahas sumber perubahan spesifikasi internal unit.",
          "Meminta vendor mengerjakan seluruh tambahan fitur gratis di luar kontrak.",
          "Menyelaraskan seluruh unit dan vendor guna mengunci spesifikasi serta jadwal sesuai kontrak.",
          "Menyetujui perpanjangan waktu tanpa syarat dan tanpa evaluasi agar proyek sistem tidak putus kontrak.",
          "Menyalahkan unit pengguna di hadapan vendor agar vendor tetap semangat."
        ],
        a: 2,
        s: [3, 2, 5, 4, 1],
        e: "Pengelolaan kemitraan vendor harus adil, berbasis kontrak, dan menertibkan disiplin internal pengguna. Memperpanjang waktu tanpa mengunci spesifikasi tidak akan menyelesaikan akar keterlambatan."
      },
      {
        q: "Anda diundang bergabung dalam forum komunitas profesi ASN lintas instansi yang membahas inovasi tata kelola pelayanan publik di luar tugas harian. Sikap paling produktif adalah...",
        o: [
          "Menolak bergabung karena khawatir menyita waktu tanpa tambahan tunjangan kinerja.",
          "Hadir hanya saat ada kunjungan pejabat tinggi agar nama Anda dikenal luas di lingkungan kementerian.",
          "Menggunakan forum tersebut untuk mengeluhkan kebijakan pimpinan unit Anda saat ini.",
          "Berpartisipasi aktif proporsional tanpa mengganggu tugas utama lalu mengadopsi wawasannya.",
          "Bergabung secara administratif saja tanpa pernah berkontribusi gagasan dalam diskusi forum profesi."
        ],
        a: 3,
        s: [2, 3, 1, 5, 4],
        e: "Jejaring profesional memperluas wawasan dan inovasi lintas batas organisasi selama dikelola proporsional dengan tugas pokok. Kehadiran pasif atau bermotif pencitraan tidak memberi nilai tambah bagi organisasi."
      },
      {
        q: "Saat menyusun regulasi daerah terkait tata ruang, terjadi perbedaan tajam antara dinas lingkungan hidup dan dinas penanaman modal. Sebagai koordinator tim penyusun, Anda...",
        o: [
          "Mengutamakan pandangan penanaman modal agar target investasi tahun ini tercapai.",
          "Mengutamakan dinas lingkungan hidup sepenuhnya dan menunda seluruh pembahasan kemudahan perizinan usaha.",
          "Menyusun draf berbahasa umum agar kedua dinas bebas menafsirkannya masing-masing.",
          "Mengembalikan draf kepada sekretaris daerah agar pimpinan langsung memilih salah satu versi rancangan.",
          "Memfasilitasi pertemuan teknis berbasis daya dukung lingkungan dan kepastian usaha seimbang."
        ],
        a: 4,
        s: [2, 3, 1, 4, 5],
        e: "Koordinasi lintas sektor menghasilkan kebijakan berkualitas bila memadukan kepentingan pembangunan dan keberlanjutan secara objektif. Rumusan yang ambigu justru memicu konflik implementasi, sedangkan melempar ke pimpinan sebelum mediasi teknis kurang efektif."
      },
      {
        q: "Sebuah lembaga donor internasional mensyaratkan pelaporan capaian program menggunakan standar indikator khusus yang berbeda dari format pelaporan internal instansi Anda. Langkah Anda...",
        o: [
          "Menyelaraskan pemetaan indikator bersama agar satu basis data menghasilkan kedua format secara akurat.",
          "Menolak dana hibah tersebut karena format pelaporannya merepotkan administrasi pegawai.",
          "Membuat dua data capaian berbeda agar laporan internal dan donor sama-sama puas.",
          "Meminta mitra donor mengubah standar global mereka agar sama persis dengan format laporan kantor.",
          "Mengerjakan laporan donor sendiri secara manual pada akhir tahun tanpa unit pengolah data."
        ],
        a: 0,
        s: [5, 2, 1, 3, 4],
        e: "Interoperabilitas pelaporan dalam kerja sama internasional dicapai dengan menyelaraskan indikator pada satu sumber data tepercaya. Membuat data berbeda merusak integritas, sementara kerja manual terpisah tidak efisien."
      },
      {
        q: "Tim Anda menyelesaikan proyek kolaborasi besar bersama tiga instansi lain, namun sempat terjadi banyak gesekan selama pelaksanaan. Hal paling penting dilakukan setelah proyek selesai adalah...",
        o: [
          "Segera membubarkan tim agar seluruh anggota bisa melupakan ketegangan dan kembali ke tugas masing-masing.",
          "Menggelar refleksi bersama mitra untuk mendokumentasikan pembelajaran dan perbaikan koordinasi.",
          "Membuat catatan evaluasi internal khusus unit Anda saja mengenai kelemahan instansi mitra selama proyek.",
          "Mengadakan acara perayaan seremonial saja tanpa membahas kendala teknis terjadi.",
          "Menghindari kerja sama dengan instansi sama pada proyek berikutnya agar tenang."
        ],
        a: 1,
        s: [3, 5, 4, 2, 1],
        e: "Evaluasi bersama pasca-kolaborasi mengubah gesekan menjadi modal perbaikan sistem kerja di masa depan. Mencatat kelemahan mitra secara sepihak tanpa dialog tidak membangun kematangan jejaring."
      },
      {
        q: "Seorang rekan dari unit lain meminta Anda menandatangani berita acara serah terima pekerjaan lintas unit yang sebenarnya belum selesai sepenuhnya dengan alasan mengejar serapan anggaran. Anda...",
        o: [
          "Menandatanganinya demi solidaritas asalkan rekan berjanji menyelesaikan minggu depan.",
          "Menolak dengan keras dan langsung menyebarkan kabar tersebut ke unit lain sebagai peringatan disiplin.",
          "Menolak profesional sesuai akuntabilitas dan membantu menyusun langkah percepatan riil.",
          "Meminta rekan tersebut meminta tanda tangan atasan Anda langsung agar Anda tidak terlibat risiko hukum.",
          "Menandatangani dengan catatan kecil bahwa pekerjaan masih dalam proses."
        ],
        a: 2,
        s: [1, 3, 5, 4, 2],
        e: "Jejaring kerja yang sehat berlandaskan akuntabilitas, bukan kompromi terhadap kepatuhan hukum dan keuangan. Menolak secara tegas sambil membantu mencari solusi percepatan nyata menjaga integritas sekaligus dukungan kolaboratif."
      },
      {
        q: "Beban kerja tim Anda mendadak melonjak karena penugasan nasional berbatas waktu, sementara unit sebelah terlihat memiliki kapasitas personel yang bisa membantu. Langkah tepat Anda...",
        o: [
          "Mengajak langsung beberapa staf unit sebelah membantu di ruang Anda agar koordinasi tidak terhambat birokrasi surat.",
          "Memaksa seluruh anggota tim Anda lembur setiap malam tanpa meminta dukungan agar terlihat mandiri di kantor.",
          "Mengeluhkan ketimpangan beban kerja di forum rapat agar tugas dipindahkan.",
          "Mengajukan permohonan resmi lewat pimpinan beserta rincian tugas dan durasinya.",
          "Mengurangi standar ketelitian hasil agar selesai sendiri tepat sesuai tenggat."
        ],
        a: 3,
        s: [3, 4, 2, 5, 1],
        e: "Meminta dukungan lintas unit melalui jalur resmi dengan ruang lingkup jelas menjaga akuntabilitas dan menghormati kewenangan pimpinan unit lain. Memaksakan lembur tanpa batas berisiko menurunkan mutu dan kesehatan tim."
      },
      {
        q: "Dalam sebuah proyek bersama BUMN dan pemerintah daerah, terjadi perbedaan budaya kerja di mana BUMN menuntut keputusan cepat sementara birokrasi memerlukan telaah regulasi. Anda...",
        o: [
          "Meminta pihak BUMN mengikuti seluruh ritme birokrasi secara pasif karena proyek berada di wilayah kewenangan pemerintah.",
          "Mempercepat persetujuan dengan memangkas telaah hukum agar tidak dianggap lamban.",
          "Menyerahkan keputusan operasional kepada BUMN selama tanggung jawab hukum di mereka.",
          "Mengusulkan kerja sama dilakukan secara terpisah agar masing-masing pihak bisa bekerja dengan ritmenya sendiri.",
          "Menjelaskan alur regulasi awal, menyepakati jadwal paralel realistis, dan menunjuk penghubung."
        ],
        a: 4,
        s: [3, 1, 2, 4, 5],
        e: "Menjembatani perbedaan budaya kerja memerlukan transparansi alur regulasi dan manajemen waktu yang terukur. Memangkas telaah hukum membahayakan kepatuhan, sementara memisahkan pekerjaan menghilangkan nilai sinergi."
      }
    ];

    if (!Array.isArray(QZ.pel)) QZ.pel = [];
    if (!Array.isArray(QZ.jej)) QZ.jej = [];
    pushUnique(QZ.pel, PEL);
    pushUnique(QZ.jej, JEJ);
  } catch (e) {}
})();
