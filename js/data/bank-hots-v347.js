/* ==========================================================================
   Saku CPNS v347 — Bank Soal HOTS Tambahan (#19 TWK Teks Panjang, #20 TIU Silogisme 3 Premis & Analitis)
   Tervalidasi anti-panjang=benar, bebas em-dash, sinkron ke QZ & Drilling HOTS
   ========================================================================== */
(function () {
  "use strict";
  var Q = (typeof QZ !== "undefined" ? QZ : (window.QZ = window.QZ || {}));
  var add = function (sid, list) {
    Q[sid] = Q[sid] || [];
    list.forEach(function (it) { Q[sid].push(it); });
  };

  /* ---- #19: TWK Penalaran Teks Panjang (2 Paragraf ala FR BKN Terbaru) ---- */
  var TWK_LONG = [
    ["nas", {
      q: "Pemerintah daerah X meluncurkan aplikasi layanan terpadu yang mewajibkan seluruh warga mengurus dokumen kependudukan secara daring. Kebijakan itu memang mempercepat antrean di pusat kota, namun warga kepulauan yang belum terjangkau internet stabil terpaksa menyewa perahu dan membayar perantara agar berkasnya bisa diunggah.<br><br>Di sisi lain, sebagian pejabat daerah beralasan bahwa modernisasi pasti menyisakan kelompok yang tertinggal sementara waktu. Ditinjau dari semangat nasionalisme dan keadilan sosial dalam penyelenggaraan negara, langkah korektif yang paling tepat adalah ...",
      o: [
        "Menunda seluruh layanan digital di pusat kota sampai seluruh desa memiliki jaringan serat optik",
        "Menyediakan layanan jemput bola dan loket luring bagi wilayah yang belum terjangkau",
        "Mewajibkan pemerintah desa membiayai tarif perantara daring warga melalui iuran swadaya lokal",
        "Membatasi pengurusan dokumen warga kepulauan hanya dua kali setahun agar lebih efisien",
        "Menyerahkan urusan akses internet warga sepenuhnya kepada penyedia layanan telekomunikasi swasta"
      ],
      a: 1,
      e: "Nasionalisme berkeadilan tidak menyingkirkan warga daerah 3T. Transformasi digital tetap berjalan di kota, sementara negara hadir memberi akses setara (loket luring/jemput bola) bagi wilayah belum terjangkau."
    }],
    ["int", {
      q: "Rina adalah pejabat pembuat komitmen di sebuah instansi pusat. Menjelang akhir tahun anggaran, seorang rekanan yang proyeknya selesai tepat waktu mengirimkan parsel buah dan voucer menginap di hotel atas nama pribadi Rina, dengan catatan ucapan terima kasih atas kerja sama profesional selama setahun.<br><br>Rina merasa tidak pernah meminta imbalan dan proses lelang sebelumnya sudah sesuai aturan e-katalog. Menurut ketentuan pengendalian gratifikasi UU Tipikor dan integritas ASN, tindakan yang paling tepat adalah ...",
      o: [
        "Menerima parsel buahnya saja lalu mengembalikan voucer hotel karena nilainya lebih besar",
        "Menolak seluruh pemberian atau melaporkannya ke UPG/KPK maksimal 30 hari kerja",
        "Membagikan parsel dan voucer tersebut kepada staf honorer kantor agar tidak dinikmati pribadi",
        "Menyimpan voucer tersebut sampai kontrak kerja sama dengan rekanan benar-benar berakhir",
        "Meminta izin lisan kepada atasan langsung agar pemberian tersebut dicatat sebagai hadiah biasa"
      ],
      a: 1,
      e: "Pemberian dari rekanan selalu berhubungan dengan jabatan dan berpotensi konflik kepentingan. Integritas menuntut menolak langsung, atau jika telanjur diterima wajib lapor UPG/KPK maksimal 30 hari kerja."
    }],
    ["bela", {
      q: "Menjelang musim panen raya, beredar narasi terkoordinasi di media sosial yang menuduh beras produksi petani lokal daerah Y mengandung bahan berbahaya, disertai potongan video lama dari negara lain. Dampaknya, harga gabah petani lokal anjlok tajam dalam sepekan dan konsumen beralih membeli produk impor.<br><br>Ancaman semacam ini tidak menggunakan senjata, tetapi langsung melemahkan ketahanan pangan dan ekonomi nasional. Dalam kerangka bela negara sesuai UU 23/2019, peran paling relevan yang dilakukan seorang ASN di bidang komunikasi publik adalah ...",
      o: [
        "Menunggu hasil investigasi militer sebelum menyampaikan informasi apa pun kepada masyarakat luas",
        "Memverifikasi fakta lewat uji lab resmi, menerbitkan klarifikasi cepat, dan edukasi digital",
        "Memblokir seluruh akun media sosial milik warga yang pernah membagikan unggahan tersebut secara massal",
        "Membuat unggahan balasan yang menjelekkan kualitas beras impor agar konsumen kembali membeli lokal",
        "Menyerahkan penanganan isu sepenuhnya kepada asosiasi petani karena berada di luar urusan pertahanan"
      ],
      a: 1,
      e: "Disinformasi ekonomi adalah ancaman nonmiliter. Bela negara melalui pengabdian profesi ASN dilakukan dengan verifikasi berbasis bukti, klarifikasi resmi cepat, dan literasi digital."
    }],
    ["uud", {
      q: "Dalam sebuah sengketa kewenangan antara dua lembaga negara, salah satu pihak mengajukan permohonan uji materiil terhadap Peraturan Pemerintah yang dianggap bertentangan dengan Undang-Undang, sekaligus meminta pembatalan pasal dalam Undang-Undang yang dinilai bertentangan dengan UUD NRI Tahun 1945.<br><br>Kedua permohonan tersebut diajukan dalam satu berkas kepada Mahkamah Konstitusi agar putusan keluar serentak. Berdasarkan pembagian kewenangan kekuasaan kehakiman Pasal 24A dan Pasal 24C UUD NRI Tahun 1945, penilaian konstitusional yang tepat adalah ...",
      o: [
        "Mahkamah Konstitusi berwenang memutus keduanya sekaligus demi asas peradilan cepat dan sederhana",
        "Mahkamah Agung berwenang memutus keduanya karena merupakan puncak peradilan umum di Indonesia",
        "Uji UU terhadap UUD menjadi kewenangan MK, sedangkan uji PP terhadap UU menjadi kewenangan MA",
        "DPR dan Presiden harus mencabut dulu PP tersebut sebelum MK atau MA boleh memeriksa perkaranya",
        "Komisi Yudisial berwenang mengambil alih perkara agar tidak terjadi tumpang tindih antarlembaga"
      ],
      a: 2,
      e: "Pasal 24C ayat (1): MK menguji UU terhadap UUD 1945. Pasal 24A ayat (1): MA menguji peraturan perundang-undangan di bawah UU (seperti PP, Perpres, Perda) terhadap UU."
    }],
    ["pancasila", {
      q: "Sebuah kabupaten merencanakan pembangunan kawasan industri baru di atas lahan pertanian produktif. Dalam rapat konsultasi publik, mayoritas pemilik modal mendukung proyek karena menjanjikan peningkatan PAD, sedangkan kelompok petani kecil menyuarakan kekhawatiran hilangnya mata pencaharian.<br><br>Kepala daerah lalu mengambil jalan tengah dengan mewajibkan analisis dampak lingkungan yang transparan, skema ganti untung dan pelatihan kerja bagi petani terdampak, serta zonasi yang tetap melindungi lahan pangan utama. Penerapan nilai Pancasila yang paling tergambar dari keputusan itu adalah ...",
      o: [
        "Sila ke-1 dan ke-3 karena seluruh peserta rapat mengutamakan kepentingan nasional di atas daerah",
        "Sila ke-4 dan ke-5 karena keputusan lahir dari musyawarah adil yang melindungi kelompok rentan",
        "Sila ke-2 dan ke-3 karena proyek industri mempererat kerja sama antarkelompok lintas provinsi",
        "Sila ke-1 dan ke-4 karena kepala daerah berhak memutus sepihak demi mempercepat pembangunan",
        "Sila ke-3 saja karena peningkatan PAD menjadi simbol kemandirian ekonomi wilayah kabupaten"
      ],
      a: 1,
      e: "Musyawarah terbuka yang mendengar semua pihak (Sila 4) dipadukan dengan perlindungan keadilan sosial bagi petani kecil (Sila 5)."
    }],
    ["nkri", {
      q: "Pemerintah Provinsi Z menerbitkan Peraturan Daerah yang memungut bea masuk khusus bagi komoditas hasil laut yang datang dari provinsi tetangga dengan alasan melindungi nelayan lokal dan menaikkan pendapatan asli daerah.<br><br>Setelah dievaluasi Kementerian Dalam Negeri, Perda tersebut diminta untuk direvisi karena dinilai menghambat arus barang antarwilayah dalam satu kesatuan ekonomi nasional. Prinsip penyelenggaraan NKRI menurut UU 23/2014 yang dilanggar Perda tersebut adalah ...",
      o: [
        "Daerah otonom tidak memiliki kewenangan sama sekali untuk mengelola sektor kelautan dan perikanan",
        "Otonomi daerah dijalankan dalam kerangka NKRI dan dilarang menghambat arus barang antarwilayah",
        "Seluruh pungutan daerah hanya boleh ditetapkan melalui Peraturan Presiden tanpa persetujuan DPRD",
        "Kebijakan perdagangan antardaerah sepenuhnya menjadi urusan pemerintah desa di wilayah pesisir",
        "Pemerintah provinsi tidak berhak memperoleh pendapatan asli daerah dari sektor sumber daya alam"
      ],
      a: 1,
      e: "NKRI adalah satu kesatuan ekonomi; otonomi daerah tidak boleh menciptakan hambatan perdagangan antardaerah (tariff barrier domestik) yang melanggar kepentingan umum."
    }],
    ["bti", {
      q: "Di sebuah sekolah negeri di wilayah perbatasan, siswa berasal dari enam suku dan empat agama yang berbeda. Sekolah mewajibkan penggunaan bahasa Indonesia dalam pembelajaran formal, tetapi menyediakan hari khusus pekan budaya daerah agar setiap siswa dapat memperkenalkan bahasa ibu dan tarian daerahnya.<br><br>Sebagian pengamat menilai program bahasa daerah itu berpotensi mengikis persatuan, namun pihak sekolah menilai justru memperkuat saling menghargai. Analisis yang paling selaras dengan Bhinneka Tunggal Ika dan Pasal 32 UUD 1945 adalah ...",
      o: [
        "Program itu keliru karena hanya bahasa Indonesia yang boleh dikenalkan di lingkungan sekolah negeri",
        "Program itu tepat karena negara memelihara bahasa daerah sebagai kekayaan budaya nasional",
        "Program itu hanya boleh diikuti oleh siswa yang berasal dari suku mayoritas di kabupaten tersebut",
        "Bahasa daerah sebaiknya menggantikan bahasa Indonesia pada seluruh mata pelajaran ilmu sosial",
        "Keberagaman budaya cukup dipelajari di lingkungan keluarga tanpa perlu difasilitasi oleh sekolah"
      ],
      a: 1,
      e: "Pasal 32 ayat (2) UUD 1945 menegaskan negara menghormati dan memelihara bahasa daerah sebagai kekayaan budaya nasional, berdampingan dengan bahasa Indonesia sebagai bahasa persatuan."
    }],
    ["bhs", {
      q: "Bacalah paragraf berikut dengan saksama!<br>(1) Perubahan pola kerja pascapandemi mendorong banyak instansi pemerintah menerapkan sistem kerja fleksibel berbasis kinerja. (2) Namun, penerapan tersebut menuntut indikator capaian yang terukur agar pelayanan publik tidak menurun mutunya. (3) Selain itu, keamanan data internal juga harus diperkuat ketika pegawai mengakses sistem kantor dari luar jaringan. (4) Oleh karena itu, transformasi digital ASN bukan sekadar memindahkan rapat ke ruang daring, melainkan menata ulang budaya akuntabilitas.<br><br>Gagasan utama paragraf tersebut adalah ...",
      o: [
        "Rapat daring menjadi satu-satunya ciri utama keberhasilan transformasi digital ASN",
        "Keamanan data internal adalah satu-satunya hambatan sistem kerja fleksibel instansi",
        "Kerja fleksibel ASN menuntut indikator terukur, keamanan data, dan budaya akuntabilitas",
        "Pelayanan publik pasti mengalami penurunan mutu sejak sistem kerja fleksibel diberlakukan",
        "Seluruh instansi pemerintah telah selesai menata ulang budaya kerja pascapandemi"
      ],
      a: 2,
      e: "Paragraf bersifat campuran (deduktif-induktif) yang menyimpulkan bahwa kerja fleksibel berbasis kinerja membutuhkan indikator terukur, keamanan data, dan budaya akuntabilitas."
    }]
  ];

  /* ---- #20: TIU Silogisme 3 Premis & Analitis Meja Bundar / Jadwal (HOTS) ---- */
  var TIU_HOTS = [
    ["silo", {
      q: "P1: Semua peserta yang lulus SKD memiliki skor TKP minimal 166.<br>P2: Tidak ada peserta yang terlambat registrasi yang diperbolehkan mengikuti ujian SKD.<br>P3: Sebagian pelamar formasi Pranata Komputer adalah peserta yang lulus SKD.<br>Simpulan yang pasti benar adalah ...",
      o: [
        "Semua pelamar formasi Pranata Komputer tidak terlambat registrasi saat hari ujian berlangsung",
        "Sebagian pelamar Pranata Komputer berskor TKP minimal 166 dan tidak terlambat registrasi",
        "Semua peserta yang memiliki skor TKP minimal 166 pasti dinyatakan lulus tahap seleksi SKD",
        "Sebagian peserta yang terlambat registrasi tetap memiliki skor TKP minimal 166",
        "Tidak ada pelamar formasi Pranata Komputer yang gagal pada tahap SKD"
      ],
      a: 1,
      e: "Sebagian pelamar Prakom lulus SKD → berarti mereka ikut ujian (tidak terlambat registrasi) DAN memenuhi syarat lulus SKD (TKP ≥ 166). Jadi opsi B pasti benar."
    }],
    ["silo", {
      q: "P1: Jika laporan keuangan diaudit tepat waktu, maka opini WTP dapat dipertahankan.<br>P2: Jika opini WTP dapat dipertahankan, maka tunjangan kinerja instansi naik 10%.<br>P3: Jika sistem arsip digital belum siap, maka laporan keuangan tidak diaudit tepat waktu.<br>Diketahui tunjangan kinerja instansi TIDAK naik 10%. Simpulan yang sah adalah ...",
      o: [
        "Sistem arsip digital instansi sudah pasti belum siap digunakan",
        "Laporan keuangan tidak diaudit tepat waktu",
        "Opini WTP tetap dipertahankan meskipun tunjangan tidak naik",
        "Sistem arsip digital siap namun auditor terlambat bekerja",
        "Tunjangan kinerja akan naik 10% pada tahun anggaran berikutnya"
      ],
      a: 1,
      e: "Rantai: Audit tepat waktu (A) → WTP (B) → Tukin naik (C). Diketahui ¬C. Modus Tollens berantai: ¬C ⇒ ¬B ⇒ ¬A (laporan keuangan tidak diaudit tepat waktu). Catatan jebakan A: ¬A tidak otomatis membuktikan arsip belum siap (affirming consequent dari P3)."
    }],
    ["silo", {
      q: "P1: Semua pegawai di Bidang Perencanaan wajib menguasai aplikasi e-Budgeting.<br>P2: Sebagian pegawai yang menguasai e-Budgeting ditugaskan ke tim penyusun APBD.<br>P3: Tidak ada anggota tim penyusun APBD yang boleh merangkap panitia pengadaan.<br>Simpulan yang paling tepat adalah ...",
      o: [
        "Tidak ada pegawai Bidang Perencanaan yang boleh menjadi panitia pengadaan barang dan jasa",
        "Sebagian penguasa e-Budgeting tidak boleh merangkap sebagai panitia pengadaan",
        "Semua anggota tim penyusun APBD berasal dari Bidang Perencanaan instansi daerah tersebut",
        "Sebagian panitia pengadaan adalah anggota tim penyusun APBD",
        "Semua pegawai yang menguasai e-Budgeting masuk tim penyusun APBD"
      ],
      a: 1,
      e: "Dari P2 + P3: sebagian penguasa e-Budgeting masuk tim APBD, dan tidak ada anggota tim APBD yang merangkap panitia pengadaan → sebagian penguasa e-Budgeting tidak boleh merangkap panitia pengadaan."
    }],
    ["silo", {
      q: "P1: Semua dokumen bertanda rahasia disimpan di lemari besi.<br>P2: Sebagian berkas kontrak proyek tidak disimpan di lemari besi.<br>P3: Semua berkas yang disimpan di lemari besi tercatat dalam buku register.<br>Simpulan yang pasti benar adalah ...",
      o: [
        "Semua berkas kontrak proyek tercatat dalam buku register",
        "Sebagian berkas kontrak proyek bukan dokumen bertanda rahasia",
        "Tidak ada berkas kontrak proyek yang bertanda rahasia",
        "Semua dokumen yang tercatat di buku register bertanda rahasia",
        "Sebagian dokumen bertanda rahasia tidak tercatat di buku register"
      ],
      a: 1,
      e: "Kontraposisi P1: tidak disimpan di lemari besi ⇒ bukan dokumen rahasia. Karena sebagian berkas kontrak proyek tidak di lemari besi (P2), maka sebagian berkas kontrak proyek pasti bukan dokumen bertanda rahasia."
    }],
    ["analitis", {
      q: "Enam peserta rapat (A, B, C, D, E, F) duduk melingkar menghadap meja bundar dengan jarak sama.<br>• A duduk tepat berseberangan dengan D.<br>• B duduk tepat di sebelah kanan A.<br>• E tidak bersebelahan dengan A maupun D.<br>• C duduk tepat di sebelah kiri D.<br>Siapakah yang duduk tepat di sebelah kanan C?",
      o: ["A", "B", "D", "E", "F"],
      a: 2,
      e: "Posisi melingkar menghadap pusat: taruh A di posisi 1 dan D di posisi 4 (berseberangan). Tepat di kiri D adalah C (posisi 3). Karena C berada tepat di sebelah kiri D, maka yang duduk tepat di sebelah kanan C adalah D."
    }],
    ["analitis", {
      q: "Lima pelamar (P, Q, R, S, T) dijadwalkan wawancara bergiliran hari Senin sampai Jumat (1 orang per hari).<br>• Q diwawancarai tepat sehari sebelum S.<br>• P tidak boleh pada hari Senin atau Jumat.<br>• R diwawancarai dua hari sebelum T.<br>• S bukan pada hari Jumat.<br>Jika Q diwawancarai pada hari Senin, siapakah yang diwawancarai pada hari Kamis?",
      o: ["P", "Q", "R", "S", "T"],
      a: 0,
      e: "Q = Senin → S = Selasa. Sisa hari: Rabu, Kamis, Jumat untuk P, R, T. Karena R dua hari sebelum T, satu-satunya pasangan dari {Rabu, Kamis, Jumat} adalah R = Rabu dan T = Jumat. Maka P = Kamis (memenuhi syarat P bukan Senin/Jumat)."
    }],
    ["analitis", {
      q: "Enam pegawai (K, L, M, N, O, P) duduk melingkar di meja bundar.<br>• K duduk tepat di antara L dan M.<br>• N duduk tepat berhadapan dengan K.<br>• O duduk tepat di sebelah kanan N.<br>Siapakah yang pasti duduk tepat berhadapan dengan O?",
      o: [
        "K",
        "N",
        "P",
        "Salah satu dari L atau M",
        "Tidak dapat ditentukan tanpa posisi L"
      ],
      a: 3,
      e: "K dan N berhadapan (posisi 1 dan 4). K diapit L dan M (posisi 2 dan 6). O di sebelah kanan N (posisi 5 atau 3 tergantung arah, yang pasti berhadapan dengan posisi 2 atau 6). Karena posisi 2 dan 6 ditempati L dan M, maka yang berhadapan dengan O pasti salah satu dari L atau M."
    }],
    ["analitis", {
      q: "Lima loket layanan (1 sampai 5 berurutan dari kiri ke kanan) menangani: KTP, KK, Akta, Paspor, dan NPWP.<br>• Loket NPWP berada di loket 1 dan loket Akta berada di loket 3.<br>• Loket Paspor berada tepat di sebelah kanan loket KTP.<br>• Setiap loket hanya menangani satu jenis layanan.<br>Layanan apakah yang pasti berada di loket 5?",
      o: ["KTP", "KK", "Akta", "Paspor", "NPWP"],
      a: 3,
      e: "Loket 1 = NPWP dan Loket 3 = Akta. Sisa loket kosong adalah 2, 4, dan 5. Pasangan bersebelahan (KTP diikuti Paspor di kanannya) hanya bisa menempati loket 4 dan 5. Otomatis loket 2 = KK, loket 4 = KTP, dan loket 5 = Paspor."
    }]
  ];

  TWK_LONG.forEach(function (pair) { add(pair[0], [pair[1]]); });
  TIU_HOTS.forEach(function (pair) { add(pair[0], [pair[1]]); });

  // Export juga ke Drilling HOTS agar ikut berotasi di Drilling Harian & Kasus Super-HOTS
  window.SKD_DRILL_HOTS_V347 = TWK_LONG.map(function (p) {
    return { g: "TWK · Teks Panjang (HOTS)", q: p[1].q, o: p[1].o, a: p[1].a, e: p[1].e };
  }).concat(TIU_HOTS.map(function (p) {
    return { g: "TIU · " + (p[0] === "silo" ? "Silogisme 3 Premis" : "Analitis HOTS"), q: p[1].q, o: p[1].o, a: p[1].a, e: p[1].e };
  }));
})();
