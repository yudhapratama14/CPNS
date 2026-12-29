/* ==========================================================================
   Saku CPNS v405 - 12 Soal TWK Penalaran HOTS 2026 (Semua Opsi Terdengar Baik!)
   Terinspirasi pola tokoh sejarah + dilema ASN (Taman Siswa/Trikon, Bung Hatta,
   R.A. Kartini, Bela Negara ekologis & digital, serta Pilar Negara).
   Terhubung otomatis ke QZ (nas, int, bela, bti) dan __ARENA_NEW.twk.
   ========================================================================== */
(function () {
  "use strict";
  try {
    var ITEMS = [
      /* ==================== NASIONALISME (3 soal) ==================== */
      {
        id: "nas",
        q: "Semangat Taman Siswa menekankan pendidikan yang berakar pada kebudayaan bangsa namun tetap terbuka pada kemajuan zaman. Saat merancang kurikulum kegiatan pemuda daerah, Anda melihat pelajar lebih akrab dengan tren budaya asing daripada kearifan lokal. Langkah paling tepat adalah...",
        o: [
          "Membuat kegiatan pameran seni daerah rutin agar pelajar semakin mengenal tradisi setempat.",
          "Menyusun konten budaya lokal melalui kanal media sosial agar tampil lebih dekat dengan pelajar.",
          "Mengintegrasikan nilai budaya lokal ke pembelajaran yang selaras wawasan global.",
          "Menjalin kerja sama dengan komunitas adat setempat untuk menyelenggarakan lokakarya budaya.",
          "Mengadakan lomba kreativitas seni tradisi antarsekolah guna menumbuhkan kebanggaan daerah."
        ],
        a: 2,
        e: "Kunci C. Kelima opsi sama-sama positif, tetapi soal secara spesifik merujuk asas Trikon Taman Siswa (Ki Hajar Dewantara): berakar pada budaya sendiri sekaligus terbuka pada kemajuan global (konvergen & konsentris). Opsi A, B, D, dan E baru menyentuh kegiatan promosi atau event semata, belum mengintegrasikan budaya nasional dengan perkembangan pengetahuan global dalam pembelajaran."
      },
      {
        id: "nas",
        q: "Sumpah Pemuda 1928 lahir dari kesadaran pemuda lintas daerah untuk menanggalkan ego kedaerahan demi persatuan. Di instansi Anda, dua unit kerja dari latar belakang daerah berbeda sering bersaing tidak sehat hingga menghambat layanan lintas wilayah. Tindakan paling tepat adalah...",
        o: [
          "Menyelenggarakan kegiatan kebersamaan pegawai agar suasana kerja antarunit menjadi lebih akrab.",
          "Membangun forum koordinasi lintas unit yang berorientasi pada target pelayanan bersama.",
          "Mengusulkan rotasi pegawai secara berkala supaya tiap unit mengenal budaya kerja wilayah lain.",
          "Memberikan apresiasi kepada unit kerja yang mampu menjaga keharmonisan di lingkungan kantor.",
          "Menyusun pedoman komunikasi internal agar penyampaian pendapat antarunit berjalan lebih santun."
        ],
        a: 1,
        e: "Kunci B. Inti Sumpah Pemuda adalah menyatukan perbedaan dalam satu tujuan bersama. Karena hambatan utamanya menyangkut layanan lintas wilayah, solusi paling tepat dan langsung ke akar masalah adalah membangun forum koordinasi lintas unit berbasis target bersama, bukan sekadar acara kebersamaan (A), rotasi (C), apresiasi (D), atau pedoman tata bicara (E)."
      },
      {
        id: "nas",
        q: "Kebangkitan Nasional 1908 menandai peralihan dari perjuangan sporadis menuju gerakan terorganisasi berbasis pendidikan. Sebagai ASN di bidang pemberdayaan masyarakat, Anda menghadapi warga yang semangat gotong royongnya tinggi namun kegiatan ekonominya belum terarah. Sikap paling tepat adalah...",
        o: [
          "Memberikan bantuan modal usaha secara merata kepada seluruh kelompok warga yang aktif.",
          "Mengadakan sosialisasi mengenai pentingnya semangat kebersamaan dalam membangun ekonomi desa.",
          "Memfasilitasi pendampingan manajemen usaha agar potensi warga tumbuh terarah.",
          "Mendorong warga membentuk panitia kegiatan rutin untuk mempromosikan produk unggulan desa.",
          "Mengajak tokoh masyarakat ikut mengawasi pelaksanaan kegiatan ekonomi agar tetap kondusif."
        ],
        a: 2,
        e: "Kunci C. Nilai utama Kebangkitan Nasional adalah pengorganisasian yang terarah dan berbasis peningkatan kapasitas (pendidikan). Pendampingan manajemen usaha terstruktur menjawab langsung masalah 'belum terarah' secara berkelanjutan, sedangkan bantuan modal (A) atau promosi (D) tanpa penguatan tata kelola kurang tepat sasaran."
      },

      /* ==================== INTEGRITAS (4 soal) ==================== */
      {
        id: "int",
        q: "Mohammad Hatta dikenal sangat disiplin menjaga batas antara kepentingan pribadi dan fasilitas negara. Selepas menyelesaikan tugas perjalanan dinas, Anda mendapati masih terdapat sisa dana perjalanan dinas yang belum terpakai. Sikap paling tepat adalah...",
        o: [
          "Mengembalikan sisa dana dinas sesuai prosedur administrasi keuangan yang berlaku.",
          "Melaporkan adanya sisa dana kepada atasan langsung untuk menunggu petunjuk pemanfaatannya.",
          "Mengalokasikan sisa dana untuk pembelian perlengkapan rapat kantor atas seizin pimpinan.",
          "Mencantumkan rincian sisa dana tersebut di dalam berkas laporan akhir kegiatan dinas.",
          "Menanyakan tata cara pencatatan sisa dana kepada bendahara sebelum menyusun laporan dinas."
        ],
        a: 0,
        e: "Kunci A. Teladan integritas Bung Hatta adalah kejujuran tegas atas uang negara tanpa celah abu-abu. Sisa anggaran perjalanan dinas bukan hak pegawai dan tidak boleh dialihkan sepihak ke pos lain (C), juga tidak cukup hanya dicatat (D) atau menunggu arahan (B); tindakan berintegritas tertinggi adalah langsung mengembalikannya sesuai prosedur resmi."
      },
      {
        id: "int",
        q: "R.A. Kartini memperjuangkan kesempatan belajar yang setara bagi semua kalangan tanpa pembedaan. Sebagai ASN pengelola program pelatihan masyarakat, Anda menemukan kelompok warga rentan belum memperoleh akses yang sama dengan peserta lain. Tindakan Anda adalah...",
        o: [
          "Mengusulkan penyesuaian jadwal pelatihan agar lebih sesuai dengan kondisi masyarakat setempat.",
          "Memperluas informasi pendaftaran melalui berbagai saluran agar warga mengetahui program tersebut.",
          "Mengajak perwakilan masyarakat ikut memberi masukan dalam penyusunan materi pelatihan.",
          "Memastikan pelaksanaan program membuka kesempatan setara sesuai kriteria penerima manfaat.",
          "Menjalin kemitraan dengan lembaga pendidikan lokal untuk menambah kuota peserta pelatihan."
        ],
        a: 3,
        e: "Kunci D. Inti keteladanan R.A. Kartini adalah kesetaraan akses. Meskipun A, B, C, dan E terdengar baik, opsi D paling langsung menjawab akar masalah ('belum memperoleh akses yang sama') sekaligus tetap menjaga akuntabilitas ('sesuai kriteria penerima manfaat')."
      },
      {
        id: "int",
        q: "Baharuddin Lopa dikenal teguh memegang prinsip kejujuran dan menolak segala bentuk keistimewaan jabatan. Ketika Anda bertugas memeriksa berkas pengadaan barang, seorang rekan lama menitipkan pesan halus agar berkas perusahaannya diprioritaskan. Sikap paling tepat adalah...",
        o: [
          "Menjelaskan secara sopan bahwa seluruh berkas diperiksa berdasarkan urutan dan syarat objektif.",
          "Meminta rekan lain di tim untuk mengambil alih pemeriksaan berkas milik kenalan tersebut.",
          "Menyampaikan pesan rekan lama tersebut kepada ketua panitia sebagai bahan pertimbangan tim.",
          "Menunda pemeriksaan berkas perusahaan rekan lama agar tidak menimbulkan kecurigaan pihak lain.",
          "Mengingatkan rekan lama tentang pentingnya menjaga hubungan baik tanpa mencampuri urusan dinas."
        ],
        a: 0,
        e: "Kunci A. Semua opsi terdengar halus, tetapi integritas menuntut kejelasan sikap berbasis aturan objektif tanpa diskriminasi positif maupun negatif. Menunda (D) justru tidak adil, melaporkan tanpa sikap tegas (C) terkesan pasif; menjelaskan secara santun bahwa evaluasi murni mengikuti syarat dan urutan objektif mencerminkan integritas sekaligus profesionalisme."
      },
      {
        id: "int",
        q: "Hoegeng Iman Santoso dikenal menolak bingkisan dari pihak yang berkepentingan dengan tugasnya. Setelah Anda membantu menyelesaikan perizinan usaha warga tepat waktu sesuai SOP, pemohon mengirimkan bingkisan makanan mahal ke ruang kerja Anda. Tindakan paling tepat adalah...",
        o: [
          "Mengucapkan terima kasih lalu membagikan bingkisan tersebut kepada seluruh pegawai di unit kerja.",
          "Menolak bingkisan secara santun karena layanan tepat waktu memang kewajiban ASN.",
          "Menerima bingkisan sementara lalu segera meminta pertimbangan atasan mengenai tindak lanjutnya.",
          "Mengembalikan bingkisan melalui petugas keamanan kantor agar pemohon tidak merasa tersinggung.",
          "Mencatat penerimaan bingkisan dalam buku tamu unit kerja sebagai bentuk transparansi kantor."
        ],
        a: 1,
        e: "Kunci B. Gratifikasi yang berhubungan dengan jabatan wajib dicegah sejak awal. Membagikan ke rekan kantor (A) atau sekadar mencatat di buku tamu (E) tetap melanggar prinsip anti-gratifikasi. Menolak secara santun disertai edukasi bahwa layanan cepat adalah kewajiban ASN merupakan wujud integritas tertinggi."
      },

      /* ==================== BELA NEGARA (3 soal) ==================== */
      {
        id: "bela",
        q: "Kerusakan hutan bakau akibat pembukaan lahan usaha pesisir mulai mengancam hasil tangkapan nelayan setempat. Sebagai ASN di dinas terkait, tindakan bela negara yang paling tepat adalah...",
        o: [
          "Mengusulkan penutupan total seluruh kegiatan usaha pesisir hingga ekosistem pulih sepenuhnya.",
          "Mendorong edukasi lingkungan agar warga memanfaatkan sumber daya pesisir secara bertanggung jawab.",
          "Memprioritaskan peningkatan pendapatan nelayan melalui perluasan zona usaha ekonomi pesisir.",
          "Mengusulkan pembangunan fasilitas wisata pesisir baru dengan tetap mengikuti peta tata ruang.",
          "Mengajak warga melaksanakan kerja bakti bersih pantai secara berkala setiap akhir pekan."
        ],
        a: 1,
        e: "Kunci B. Bela negara nonmiliter mencakup menjaga kelestarian lingkungan sekaligus ketahanan ekonomi warga. Menutup total ekonomi (A) merugikan warga, memperluas eksploitasi (C) memperparah kerusakan, sedangkan kerja bakti saja (E) tidak menyentuh akar masalah alih fungsi lahan. Edukasi pemanfaatan bertanggung jawab menyeimbangkan ekonomi dan ekologi."
      },
      {
        id: "bela",
        q: "Di tengah maraknya produk impor murah, pelaku UMKM kerajinan di daerah Anda kesulitan bersaing karena kemasan dan pemasaran digital masih sederhana. Wujud bela negara paling tepat sesuai peran Anda sebagai ASN adalah...",
        o: [
          "Mengimbau masyarakat melalui media sosial agar tidak lagi membeli produk buatan luar negeri.",
          "Membeli produk kerajinan lokal secara pribadi setiap kali instansi mengadakan acara seremonial.",
          "Memfasilitasi pelatihan mutu, kemasan, dan pemasaran digital bagi pelaku UMKM.",
          "Mengusulkan pembatasan peredaran barang impor di pasar tradisional wilayah setempat.",
          "Mengadakan pameran kerajinan daerah satu kali setahun pada peringatan hari jadi kabupaten."
        ],
        a: 2,
        e: "Kunci C. Cinta tanah air dan bela negara di era global bukan dengan menutup diri secara ekstrem (A, D), melainkan memperkuat daya saing produk bangsa sendiri. Fasilitasi pelatihan mutu, kemasan, dan pemasaran digital langsung menjawab akar masalah UMKM secara berkelanjutan."
      },
      {
        id: "bela",
        q: "Jelang musim panen, beredar pesan berantai provokatif di grup warga yang menuduh instansi pemerintah menimbun pupuk bersubsidi sehingga memicu keresahan. Sebagai ASN yang memahami isu tersebut, sikap bela negara paling tepat adalah...",
        o: [
          "Menyampaikan klarifikasi data distribusi resmi lewat kanal informasi instansi.",
          "Meminta pengurus grup pesan segera menghapus unggahan tersebut agar tidak dibaca warga lain.",
          "Mengajak rekan sekantor ikut membantah isu tersebut melalui kolom komentar akun media sosial.",
          "Menunggu arahan tertulis dari pimpinan pusat sebelum memberikan tanggapan apa pun kepada warga.",
          "Mengimbau warga agar lebih berhati-hati menggunakan media sosial selama masa musim panen."
        ],
        a: 0,
        e: "Kunci A. Disinformasi pemecah belah termasuk ancaman nonmiliter. Cara bela negara paling efektif dan terukur adalah klarifikasi terbuka berbasis data resmi melalui kanal instansi, bukan debat emosional di komentar (C), sekadar menghapus tanpa penjelasan (B), atau pasif menunggu terlalu lama saat keresahan meluas (D)."
      },

      /* ==================== PILAR NEGARA / BHINNEKA (2 soal) ==================== */
      {
        id: "bti",
        q: "Sebuah kelurahan memiliki warga dari beragam latar belakang agama dan adat. Saat menyusun jadwal kegiatan kerja bakti lingkungan, panitia hampir menetapkannya bertepatan dengan waktu ibadah rutin salah satu kelompok warga. Sikap paling tepat sebagai ASN adalah...",
        o: [
          "Mengusulkan penetapan jadwal berdasarkan suara terbanyak warga yang hadir dalam rapat.",
          "Menyesuaikan jadwal lewat musyawarah agar semua warga bisa ikut tanpa terganggu.",
          "Mengizinkan kelompok warga yang sedang beribadah untuk tidak hadir pada kegiatan kerja bakti.",
          "Mengusulkan agar kerja bakti dibagi menjadi dua lokasi terpisah sesuai kebiasaan tiap kelompok.",
          "Menyerahkan sepenuhnya keputusan jadwal kepada ketua panitia agar rapat segera selesai."
        ],
        a: 1,
        e: "Kunci B. Bhinneka Tunggal Ika menuntut harmoni dan inklusivitas, bukan dominasi suara terbanyak (A) atau pemisahan kelompok (D). Penyesuaian jadwal lewat musyawarah menjaga hak ibadah sekaligus memperkuat partisipasi seluruh warga."
      },
      {
        id: "bti",
        q: "Dalam sebuah program bantuan sosial daerah, terdapat warga pendatang yang sudah berdomisili sah dan memenuhi syarat, namun sebagian pengurus lingkungan mengusulkan agar bantuan didahulukan bagi warga asli setempat. Tindakan paling tepat adalah...",
        o: [
          "Menyetujui usulan pengurus lingkungan demi menjaga keharmonisan sosial di wilayah tersebut.",
          "Membagi nominal bantuan menjadi lebih kecil agar seluruh warga asli dan pendatang kebagian.",
          "Menjelaskan secara santun bahwa bantuan mengacu pada kriteria sah tanpa beda asal.",
          "Mengusulkan pengadaan program bantuan terpisah khusus bagi warga pendatang pada anggaran berikutnya.",
          "Meminta warga pendatang mengurus surat rekomendasi tambahan dari tokoh adat setempat."
        ],
        a: 2,
        e: "Kunci C. Prinsip non-diskriminasi (Pasal 28I ayat 2 UUD 1945) dan Bhinneka Tunggal Ika melarang pembedaan layanan berdasarkan asal-usul daerah selama syarat hukum terpenuhi. Opsi A, D, dan E bersifat diskriminatif halus, sedangkan B melanggar besaran ketentuan program."
      }
    ];

    if (typeof QZ !== "undefined") {
      ITEMS.forEach(function (it) {
        if (!Array.isArray(QZ[it.id])) QZ[it.id] = [];
        var dup = QZ[it.id].some(function (x) { return x && x.q === it.q; });
        if (!dup) QZ[it.id].push({ q: it.q, o: it.o, a: it.a, e: it.e, _twk405: 1 });
      });
    }
    if (window.__ARENA_NEW && Array.isArray(window.__ARENA_NEW.twk)) {
      var existing = new Set(window.__ARENA_NEW.twk.map(function (r) { return String(r[1] || ""); }));
      ITEMS.forEach(function (it) {
        if (!existing.has(it.q)) window.__ARENA_NEW.twk.push([it.id, it.q, it.o, it.a, it.e]);
      });
    }
    /* Wire juga ke bank Drilling (TWK HOTS, Kasus Super-HOTS, & Gabungan) */
    var GMAP = { nas: "TWK · Nasionalisme (HOTS)", int: "TWK · Integritas (HOTS)", bela: "TWK · Bela Negara (HOTS)", bti: "TWK · Pilar Negara (HOTS)" };
    if (!Array.isArray(window.SKD_DRILL_HARD)) window.SKD_DRILL_HARD = [];
    ITEMS.forEach(function (it) {
      var dup = window.SKD_DRILL_HARD.some(function (x) { return x && x.q === it.q; });
      if (!dup) window.SKD_DRILL_HARD.push({ g: GMAP[it.id] || "TWK · Penalaran (HOTS)", q: it.q, o: it.o, a: it.a, e: it.e });
    });
  } catch (e) {
    console.error("twk-penalaran-hots-v405", e);
  }
})();
