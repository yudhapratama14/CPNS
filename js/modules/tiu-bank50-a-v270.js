/* ==========================================================================
   Saku CPNS - Bank Latihan Soal Super-HOTS TIU Verbal (Kepmen PANRB 674/2026)
   76 soal baru: silo (26), induktif (36), analitis (14).
   Prinsip: anti panjang = benar, distribusi kunci merata, tanpa em-dash.
   ========================================================================== */
(function () {
  "use strict";
  try {
    if (typeof QZ === "undefined") return;
    var mkQ = function (q, o, a, e) { return { q: q, o: o, a: a, e: e }; };

    var TIU_BANK50_A = {
      silo: [
        mkQ(
          "Jika anggaran daerah disahkan tepat waktu, maka proyek infrastruktur berjalan sesuai jadwal. Jika proyek infrastruktur berjalan sesuai jadwal, maka serapan belanja modal melampaui 90%. Ternyata serapan belanja modal tidak melampaui 90%. Simpulan yang sah adalah...",
          [
            "Anggaran daerah tidak disahkan tepat waktu",
            "Proyek infrastruktur tetap berjalan meski anggaran daerah terlambat disahkan",
            "Anggaran daerah disahkan tepat waktu namun pengawasan proyek kurang optimal",
            "Sebagian proyek infrastruktur sudah selesai sebelum batas waktu penyerapan",
            "Tidak dapat ditarik simpulan mengenai waktu pengesahan anggaran daerah"
          ],
          0,
          "Kunci A. Rantai silogisme hipotetis: P -> Q dan Q -> R menghasilkan P -> R. Karena ~R terjadi, modus tollens menyimpulkan ~P (anggaran daerah tidak disahkan tepat waktu)."
        ),
        mkQ(
          "Semua auditor internal memiliki sertifikasi kompetensi. Sebagian pegawai biro pengawasan tidak memiliki sertifikasi kompetensi. Simpulan yang paling tepat adalah...",
          [
            "Semua pegawai biro pengawasan bukan merupakan auditor internal instansi",
            "Sebagian pegawai biro pengawasan bukan auditor internal",
            "Sebagian auditor internal tidak bertugas di biro pengawasan daerah",
            "Tidak ada pegawai biro pengawasan yang lulus sertifikasi kompetensi",
            "Semua pemegang sertifikasi kompetensi bekerja sebagai auditor internal"
          ],
          1,
          "Kunci B. Karena semua auditor internal bersertifikasi, maka sebagian pegawai biro pengawasan yang tidak bersertifikasi pasti bukan auditor internal."
        ),
        mkQ(
          "Pernyataan 'Jika sistem layanan daring diperbarui, maka antrean loket berkurang' secara logis ekuivalen dengan...",
          [
            "Jika antrean loket berkurang, maka sistem layanan daring pasti telah diperbarui",
            "Sistem layanan daring tidak diperbarui dan antrean loket tidak berkurang",
            "Jika antrean loket tidak berkurang, maka sistem layanan daring tidak diperbarui",
            "Antrean loket berkurang hanya apabila seluruh petugas loket ditambah jumlahnya",
            "Sistem layanan daring diperbarui tetapi antrean loket tidak mengalami penurunan"
          ],
          2,
          "Kunci C. Implikasi P -> Q ekuivalen dengan kontraposisinya ~Q -> ~P: jika antrean loket tidak berkurang, maka sistem layanan daring tidak diperbarui."
        ),
        mkQ(
          "Negasi yang tepat dari pernyataan 'Semua peserta pelatihan kepemimpinan wajib menyusun proyek perubahan dan mempresentasikannya di depan penguji' adalah...",
          [
            "Semua peserta pelatihan kepemimpinan tidak wajib menyusun proyek perubahan maupun presentasi",
            "Sebagian peserta pelatihan kepemimpinan tidak menyusun proyek perubahan tetapi tetap presentasi",
            "Tidak ada peserta pelatihan kepemimpinan yang wajib menyusun proyek perubahan secara mandiri",
            "Ada peserta pelatihan yang tidak wajib menyusun proyek atau tidak presentasi",
            "Semua peserta pelatihan kepemimpinan boleh memilih antara menyusun proyek perubahan atau presentasi saja"
          ],
          3,
          "Kunci D. Negasi dari (Semua x, P(x) dan Q(x)) adalah (Ada x, ~P(x) atau ~Q(x)) sesuai hukum De Morgan dan negasi kuantor universal."
        ),
        mkQ(
          "Semua berkas hibah yang lolos verifikasi administrasi diteruskan ke tim penilai. Sebagian berkas yang diteruskan ke tim penilai berasal dari koperasi desa. Simpulan yang sah dari kedua premis tersebut adalah...",
          [
            "Semua berkas dari koperasi desa pasti lolos verifikasi administrasi",
            "Sebagian berkas dari koperasi desa pasti lolos verifikasi administrasi",
            "Semua berkas yang lolos verifikasi administrasi berasal dari koperasi desa",
            "Sebagian berkas yang tidak lolos verifikasi bukan dari koperasi desa",
            "Tidak dapat disimpulkan apakah berkas koperasi desa lolos verifikasi"
          ],
          4,
          "Kunci E. Term tengah 'diteruskan ke tim penilai' tidak terdistribusi pada kedua premis (fallacy of undistributed middle), sehingga hubungan berkas koperasi desa dengan verifikasi administrasi tidak dapat disimpulkan."
        ),
        mkQ(
          "Jika curah hujan tinggi, maka debit sungai meningkat. Jika debit sungai meningkat, maka pintu air dibuka. Jika pintu air dibuka, maka petugas siaga penuh. Hari ini petugas tidak siaga penuh. Simpulan yang sah adalah...",
          [
            "Curah hujan hari ini tidak tinggi",
            "Debit sungai meningkat tetapi pintu air belum sempat dibuka oleh petugas",
            "Curah hujan hari ini tinggi namun tidak memengaruhi ketinggian debit sungai",
            "Pintu air tetap dibuka sebagian meskipun petugas sedang tidak siaga penuh",
            "Tidak dapat disimpulkan kondisi curah hujan berdasarkan status siaga petugas"
          ],
          0,
          "Kunci A. Rantai 3 premis: Hujan tinggi -> Debit naik -> Pintu dibuka -> Siaga penuh. Karena tidak siaga penuh (~S), modus tollens berantai memastikan curah hujan tidak tinggi (~H)."
        ),
        mkQ(
          "Tidak ada pegawai kontrak yang diperbolehkan menandatangani surat keputusan mutasi. Sebagian staf bagian kepegawaian adalah pegawai kontrak. Simpulan yang paling tepat adalah...",
          [
            "Semua staf bagian kepegawaian dilarang menandatangani surat keputusan mutasi",
            "Sebagian staf bagian kepegawaian tidak boleh menandatangani SK mutasi",
            "Sebagian pegawai kontrak bukan merupakan staf di bagian kepegawaian pusat",
            "Semua penandatangan surat keputusan mutasi bukan berasal dari bagian kepegawaian",
            "Tidak ada staf bagian kepegawaian yang memiliki wewenang mutasi pegawai"
          ],
          1,
          "Kunci B. Silogisme kategoris bentuk Ferio (E-I-O): sebagian staf kepegawaian adalah pegawai kontrak, dan tidak ada pegawai kontrak yang boleh menandatangani SK mutasi."
        ),
        mkQ(
          "Apabila arsip digital terenkripsi, maka kebocoran data dapat dicegah. Apabila kebocoran data dapat dicegah, maka kepercayaan publik meningkat. Namun, arsip digital tidak terenkripsi. Simpulan yang sah adalah...",
          [
            "Kebocoran data pasti terjadi sehingga kepercayaan publik langsung menurun drastis",
            "Kepercayaan publik tetap meningkat meskipun arsip digital tidak terenkripsi",
            "Tidak dapat disimpulkan apakah kepercayaan publik meningkat",
            "Kebocoran data tidak dapat dicegah oleh mekanisme keamanan informasi lainnya",
            "Arsip digital harus segera dicetak ulang agar kepercayaan publik tidak merosot"
          ],
          2,
          "Kunci C. Dari P -> R dan premis ~P, menyimpulkan ~R merupakan sesat pikir menyangkal anteseden (denying the antecedent). Maka status R tidak dapat disimpulkan."
        ),
        mkQ(
          "Negasi dari pernyataan 'Jika tarif parkir progresif diterapkan, maka kepadatan kendaraan pribadi di pusat kota menurun' adalah...",
          [
            "Jika tarif parkir progresif tidak diterapkan, maka kepadatan kendaraan tidak menurun",
            "Tarif parkir progresif tidak diterapkan dan kepadatan kendaraan pribadi tetap menurun",
            "Jika kepadatan kendaraan tidak menurun, maka tarif parkir progresif tidak diterapkan",
            "Tarif parkir progresif diterapkan, tetapi kepadatan kendaraan pribadi tidak menurun",
            "Kepadatan kendaraan pribadi di pusat kota menurun tanpa adanya tarif parkir progresif"
          ],
          3,
          "Kunci D. Negasi dari implikasi (P -> Q) adalah (P dan ~Q): tarif parkir progresif diterapkan, tetapi kepadatan kendaraan pribadi tidak menurun."
        ),
        mkQ(
          "Setiap usulan inovasi daerah harus disertai kajian dampak atau uji coba terbatas. Usulan inovasi dari Kecamatan Maju tidak disertai kajian dampak. Simpulan yang sah adalah...",
          [
            "Usulan inovasi Kecamatan Maju otomatis gugur dalam seleksi tahap awal",
            "Usulan inovasi Kecamatan Maju disertai kajian dampak dan uji coba terbatas",
            "Sebagian usulan inovasi daerah tidak memerlukan kajian dampak maupun uji coba",
            "Kecamatan Maju belum pernah mengajukan usulan inovasi daerah sebelumnya",
            "Usulan inovasi Kecamatan Maju harus disertai uji coba terbatas"
          ],
          4,
          "Kunci E. Langkah 1: Premis pertama memberi dua pilihan wajib (kajian dampak ATAU uji coba terbatas). Langkah 2: Premis kedua menyatakan pilihan pertama (kajian dampak) tidak tersedia. Langkah 3: Karena salah satu wajib terpenuhi dan pilihan pertama gugur, maka pilihan kedua (harus disertai uji coba terbatas) pasti berlaku."
        ),
        mkQ(
          "Semua dosen tetap wajib meneliti dan mengabdi kepada masyarakat. Sebagian pengajar di Fakultas Teknik tidak melakukan pengabdian masyarakat semester ini. Simpulan yang pasti benar adalah...",
          [
            "Sebagian pengajar di Fakultas Teknik bukan dosen tetap",
            "Semua pengajar di Fakultas Teknik tidak berstatus sebagai dosen tetap aktif",
            "Sebagian dosen tetap di Fakultas Teknik tidak melaksanakan kewajiban meneliti",
            "Tidak ada pengajar di Fakultas Teknik yang meneliti pada semester ini",
            "Semua pengajar yang meneliti pasti juga melakukan pengabdian kepada masyarakat"
          ],
          0,
          "Kunci A. Karena dosen tetap wajib meneliti DAN mengabdi, siapa pun yang tidak mengabdi pasti bukan dosen tetap. Jadi sebagian pengajar Fakultas Teknik bukan dosen tetap."
        ),
        mkQ(
          "Pernyataan 'Hanya peserta yang membawa kartu ujian asli yang diizinkan memasuki ruang seleksi' memiliki makna logis yang sama dengan...",
          [
            "Semua peserta yang membawa kartu ujian asli pasti lulus seleksi ruang",
            "Jika seseorang diizinkan masuk ruang seleksi, maka ia membawa kartu ujian asli",
            "Jika seseorang membawa kartu ujian asli, maka ia pasti langsung masuk ruangan",
            "Sebagian peserta yang tidak membawa kartu ujian asli tetap boleh masuk ruangan",
            "Membawa kartu ujian asli bukan merupakan syarat wajib memasuki ruang seleksi"
          ],
          1,
          "Kunci B. Pola 'Hanya P yang Q' berarti Q -> P (membawa kartu ujian asli adalah syarat perlu untuk diizinkan masuk ruang seleksi)."
        ),
        mkQ(
          "Jika pajak karbon diberlakukan, maka industri berat beralih ke energi bersih. Jika industri berat beralih ke energi bersih, maka emisi tahunan turun. Jika emisi tahunan turun, maka kualitas udara membaik. Diketahui kualitas udara membaik. Simpulan yang sah adalah...",
          [
            "Pajak karbon pasti telah diberlakukan oleh pemerintah pusat tahun ini",
            "Industri berat sudah sepenuhnya meninggalkan bahan bakar fosil secara bertahap",
            "Tidak dapat disimpulkan apakah pajak karbon diberlakukan",
            "Emisi tahunan pasti turun akibat penerapan pajak karbon yang sangat ketat",
            "Pajak karbon tidak perlu diberlakukan karena kualitas udara sudah membaik"
          ],
          2,
          "Kunci C. Dari rantai P -> Q -> R -> S dan fakta S, menyimpulkan P adalah sesat pikir menegaskan konsekuen (affirming the consequent). Kualitas udara bisa membaik karena faktor lain."
        ),
        mkQ(
          "Semua anggota komite etik berasal dari unsur akademisi atau praktisi hukum. Tidak ada praktisi hukum yang merangkap pengurus partai politik. Faris adalah pengurus partai politik sekaligus anggota komite etik. Simpulan yang sah adalah...",
          [
            "Faris bukan merupakan anggota komite etik yang sah secara prosedural",
            "Sebagian praktisi hukum diperbolehkan merangkap sebagai pengurus partai politik",
            "Semua unsur akademisi di komite etik merupakan pengurus partai politik aktif",
            "Faris berasal dari unsur akademisi",
            "Faris berasal dari unsur akademisi sekaligus praktisi hukum independen"
          ],
          3,
          "Kunci D. Faris pengurus partai -> bukan praktisi hukum. Karena anggota komite etik harus akademisi atau praktisi hukum, silogisme disjungtif menyimpulkan Faris berasal dari unsur akademisi."
        ),
        mkQ(
          "Negasi dari pernyataan 'Ada penerima beasiswa yang tidak menyelesaikan studi tepat waktu' adalah...",
          [
            "Sebagian penerima beasiswa berhasil menyelesaikan studi tepat waktu",
            "Tidak ada penerima beasiswa yang menyelesaikan studi tepat waktu",
            "Ada penerima beasiswa yang menyelesaikan studi tepat waktu",
            "Semua mahasiswa yang menyelesaikan studi tepat waktu adalah penerima beasiswa",
            "Semua penerima beasiswa menyelesaikan studi tepat waktu"
          ],
          4,
          "Kunci E. Langkah 1: Pernyataan awal berbunyi 'Ada sebagian yang TIDAK memenuhi syarat'. Langkah 2: Ingkaran (lawan logis) dari 'Ada/Sebagian tidak...' adalah 'Semua memenuhi...'. Langkah 3: Jadi negasinya adalah semua peserta/pegawai memenuhi syarat tersebut (bukan 'tidak ada' atau 'sebagian lain')."
        ),
        mkQ(
          "Semua kendaraan operasional dinas memakai pelat merah. Sebagian kendaraan yang parkir di halaman kantor bukan berpelat merah. Simpulan yang sah adalah...",
          [
            "Sebagian kendaraan di halaman kantor bukan kendaraan operasional dinas",
            "Semua kendaraan yang parkir di halaman kantor milik pegawai non-ASN",
            "Sebagian kendaraan operasional dinas tidak parkir di halaman kantor",
            "Tidak ada kendaraan berpelat merah yang parkir di halaman kantor",
            "Semua kendaraan berpelat merah pasti terparkir di halaman kantor dinas"
          ],
          0,
          "Kunci A. Karena semua kendaraan dinas berpelat merah, kendaraan di halaman kantor yang bukan berpelat merah pasti bukan kendaraan operasional dinas."
        ),
        mkQ(
          "Jika suatu peraturan daerah bertentangan dengan undang-undang, maka peraturan tersebut dapat dibatalkan. Peraturan Daerah X tidak dapat dibatalkan. Simpulan yang sah adalah...",
          [
            "Peraturan Daerah X sudah disahkan lebih dulu daripada undang-undang terkait",
            "Peraturan Daerah X tidak bertentangan dengan undang-undang",
            "Sebagian pasal dalam Peraturan Daerah X tetap bertentangan dengan undang-undang",
            "Undang-undang terkait harus direvisi agar selaras dengan Peraturan Daerah X",
            "Tidak dapat disimpulkan apakah Peraturan Daerah X selaras dengan undang-undang"
          ],
          1,
          "Kunci B. Langkah 1: Aturan awal berbentuk sebab -> akibat (Jika bertentangan dengan UU, maka dibatalkan). Langkah 2: Fakta di soal menyatakan akibatnya TIDAK terjadi (tidak dibatalkan). Langkah 3: Maka sebabnya pasti tidak terjadi juga, sehingga Peraturan Daerah X tidak bertentangan dengan undang-undang."
        ),
        mkQ(
          "Semua tenaga kesehatan di posko bencana mendapatkan vaksinasi tambahan. Sebagian relawan logistik mendapatkan vaksinasi tambahan. Simpulan yang paling tepat adalah...",
          [
            "Sebagian relawan logistik merangkap sebagai tenaga kesehatan di posko bencana",
            "Semua relawan logistik bukan merupakan tenaga kesehatan di posko bencana",
            "Tidak dapat disimpulkan apakah ada relawan logistik yang juga tenaga kesehatan",
            "Sebagian tenaga kesehatan di posko bencana membantu distribusi relawan logistik",
            "Semua penerima vaksinasi tambahan adalah tenaga kesehatan atau relawan logistik"
          ],
          2,
          "Kunci C. Term tengah 'mendapatkan vaksinasi tambahan' tidak terdistribusi pada kedua premis (A-I tanpa distribusi term tengah), sehingga tidak ada simpulan sah antara relawan logistik dan tenaga kesehatan."
        ),
        mkQ(
          "Pernyataan 'Tidak benar bahwa jika inflasi terkendali, maka daya beli masyarakat melemah' ekuivalen dengan...",
          [
            "Inflasi tidak terkendali dan daya beli masyarakat tidak melemah",
            "Jika inflasi tidak terkendali, maka daya beli masyarakat melemah",
            "Jika daya beli masyarakat melemah, maka inflasi tidak terkendali",
            "Inflasi terkendali dan daya beli masyarakat tidak melemah",
            "Inflasi tidak terkendali atau daya beli masyarakat melemah secara bertahap"
          ],
          3,
          "Kunci D. Pernyataan tersebut adalah negasi dari (P -> Q), yang secara logis ekuivalen dengan (P dan ~Q): inflasi terkendali dan daya beli masyarakat tidak melemah."
        ),
        mkQ(
          "Jika audit keuangan menemukan selisih kas, maka bendahara dimintai klarifikasi. Bendahara tidak dimintai klarifikasi atau laporan keuangan ditunda pengesahannya. Diketahui laporan keuangan tidak ditunda pengesahannya. Simpulan yang sah adalah...",
          [
            "Audit keuangan menemukan selisih kas dalam jumlah yang sangat kecil",
            "Bendahara dimintai klarifikasi meskipun laporan keuangan sudah disahkan",
            "Laporan keuangan disahkan setelah bendahara mengembalikan selisih kas",
            "Tidak dapat disimpulkan hasil audit keuangan terhadap bendahara instansi",
            "Audit keuangan tidak menemukan selisih kas"
          ],
          4,
          "Kunci E. Dari (~K atau T) dan ~T diperoleh ~K (bendahara tidak dimintai klarifikasi). Dengan modus tollens pada (S -> K) dan ~K, disimpulkan ~S (audit tidak menemukan selisih kas)."
        ),
        mkQ(
          "Semua peserta magang yang rajin menyelesaikan modul tepat waktu. Sebagian mahasiswa tingkat akhir adalah peserta magang yang rajin. Simpulan yang sah adalah...",
          [
            "Sebagian mahasiswa tingkat akhir menyelesaikan modul tepat waktu",
            "Semua mahasiswa tingkat akhir wajib mengikuti program magang yang rajin",
            "Semua penyelesai modul tepat waktu adalah mahasiswa tingkat akhir magang",
            "Sebagian peserta magang yang tidak rajin bukan mahasiswa tingkat akhir",
            "Tidak ada mahasiswa tingkat akhir yang terlambat menyelesaikan modul magang"
          ],
          0,
          "Kunci A. Langkah 1: Kelompok besar (semua M) pasti punya sifat P. Langkah 2: Sebagian anggota S termasuk ke dalam kelompok M. Langkah 3: Karena sebagian S itu ada di dalam M, maka sebagian S tersebut otomatis ikut memiliki sifat P (bukan semua S, karena sisanya belum tentu masuk M)."
        ),
        mkQ(
          "Bila suhu ruang server melebihi 28 derajat, maka alarm berbunyi. Bila alarm berbunyi, maka pendingin cadangan aktif. Pendingin cadangan aktif, namun listrik gedung utama padam. Simpulan yang sah mengenai suhu ruang server adalah...",
          [
            "Suhu ruang server pasti telah melebihi 28 derajat sebelum listrik padam",
            "Tidak dapat disimpulkan apakah suhu ruang server melebihi 28 derajat",
            "Suhu ruang server pasti di bawah 28 derajat karena pendingin cadangan aktif",
            "Alarm pasti berbunyi akibat padamnya listrik gedung utama secara mendadak",
            "Pendingin cadangan hanya aktif apabila suhu ruang server tepat 28 derajat"
          ],
          1,
          "Kunci B. Diketahui rantai Suhu > 28 -> Alarm -> Pendingin aktif. Fakta pendingin aktif adalah konsekuen; menegaskan konsekuen tidak menjamin anteseden terjadi (pendingin bisa diaktifkan manual)."
        ),
        mkQ(
          "Semua arsip rahasia disimpan di lemari besi. Beberapa dokumen tender adalah arsip rahasia. Tidak ada dokumen yang disimpan di lemari besi yang boleh difotokopi. Simpulan yang sah adalah...",
          [
            "Semua dokumen tender tidak boleh difotokopi oleh pihak mana pun",
            "Tidak ada dokumen tender yang disimpan di luar lemari besi kantor",
            "Beberapa dokumen tender tidak boleh difotokopi",
            "Beberapa arsip rahasia boleh difotokopi atas izin kepala bagian arsip",
            "Semua dokumen yang tidak boleh difotokopi pasti merupakan dokumen tender"
          ],
          2,
          "Kunci C. Beberapa dokumen tender adalah arsip rahasia -> tersimpan di lemari besi -> tidak boleh difotokopi. Maka beberapa dokumen tender tidak boleh difotokopi."
        ),
        mkQ(
          "Pernyataan 'Jika tidak ada revisi anggaran, maka pengadaan alat laboratorium dilaksanakan bulan depan' ekuivalen dengan...",
          [
            "Jika ada revisi anggaran, maka pengadaan alat laboratorium dibatalkan seluruhnya",
            "Pengadaan alat laboratorium dilaksanakan bulan depan hanya jika ada revisi anggaran",
            "Tidak ada revisi anggaran dan pengadaan alat laboratorium dilakukan bulan depan",
            "Ada revisi anggaran atau pengadaan alat laboratorium dilaksanakan bulan depan",
            "Jika pengadaan alat laboratorium dilaksanakan bulan depan, maka tidak ada revisi"
          ],
          3,
          "Kunci D. Ekuivalensi implikasi (~P -> Q) setara dengan (~~P atau Q), yaitu (P atau Q): ada revisi anggaran atau pengadaan alat laboratorium dilaksanakan bulan depan."
        ),
        mkQ(
          "Semua gedung cagar budaya dilindungi undang-undang. Tidak ada bangunan yang dilindungi undang-undang yang boleh dibongkar tanpa izin menteri. Sebagian bangunan tua di kota lama tidak boleh dibongkar tanpa izin menteri. Simpulan yang sah adalah...",
          [
            "Sebagian bangunan tua di kota lama pasti merupakan gedung cagar budaya",
            "Semua bangunan tua di kota lama telah ditetapkan sebagai gedung cagar budaya",
            "Sebagian gedung cagar budaya boleh dibongkar jika usianya belum terlalu tua",
            "Semua bangunan yang tidak boleh dibongkar tanpa izin menteri adalah cagar budaya",
            "Tidak dapat disimpulkan apakah bangunan tua di kota lama adalah cagar budaya"
          ],
          4,
          "Kunci E. Dari Semua C -> L dan Semua L -> ~B diperoleh Semua C -> ~B. Fakta 'Sebagian T adalah ~B' memiliki term tengah (~B) tidak terdistribusi, sehingga T dan C tidak dapat dihubungkan."
        ),
        mkQ(
          "Jika pelatihan daring dibuka untuk umum, maka kapasitas server ditingkatkan. Jika kapasitas server ditingkatkan, maka biaya pemeliharaan naik. Nyatanya biaya pemeliharaan tidak naik atau jumlah peserta dibatasi. Jika jumlah peserta tidak dibatasi, simpulan yang sah adalah...",
          [
            "Pelatihan daring tidak dibuka untuk umum",
            "Kapasitas server tetap ditingkatkan tanpa menaikkan biaya pemeliharaan",
            "Pelatihan daring dibuka untuk umum dengan peserta yang tidak dibatasi",
            "Biaya pemeliharaan naik karena jumlah peserta tidak dibatasi sama sekali",
            "Tidak dapat disimpulkan status pembukaan pelatihan daring untuk umum"
          ],
          0,
          "Kunci A. Dari (~B atau J) dan ~J diperoleh ~B (biaya tidak naik). Dengan modus tollens berantai pada (D -> K -> B), disimpulkan ~D (pelatihan daring tidak dibuka untuk umum)."
        )
      ],

      induktif: [
        mkQ(
          "Data dinas kesehatan menunjukkan bahwa kecamatan dengan jumlah taman bermain anak paling banyak juga memiliki tingkat penjualan es krim tertinggi. Seorang pengamat menyimpulkan bahwa pembangunan taman bermain langsung meningkatkan konsumsi es krim warga. Kelemahan utama penalaran tersebut adalah...",
          [
            "Mengabaikan variabel pengganggu seperti kepadatan penduduk atau suhu wilayah",
            "Tidak menyebutkan merek es krim yang paling banyak dibeli anak-anak setempat",
            "Menggunakan data dinas kesehatan alih-alih data kementerian perdagangan daerah",
            "Menghitung jumlah taman bermain tanpa mengukur luas lapangan parkir di sekitarnya",
            "Menyamakan preferensi konsumsi makanan manis antara anak-anak dan orang dewasa"
          ],
          0,
          "Kunci A. Korelasi bukan kausalitas. Kepadatan penduduk atau jumlah keluarga muda (confounding variable) dapat menyebabkan baik jumlah taman maupun penjualan es krim sama-sama tinggi."
        ),
        mkQ(
          "Sebuah survei daring di situs resmi pemerintah menyimpulkan bahwa 92% warga puas dengan layanan administrasi digital karena 1.840 dari 2.000 responden memberi nilai baik. Faktor yang paling melemahkan validitas generalisasi survei tersebut adalah...",
          [
            "Jumlah responden sebanyak 2.000 orang terlalu sedikit untuk survei layanan publik",
            "Bias seleksi karena warga yang tidak melek digital tidak tercakup dalam survei",
            "Pertanyaan survei seharusnya menggunakan skala angka satu sampai sepuluh saja",
            "Survei dilakukan pada hari kerja sehingga hanya sedikit pegawai yang mengisi",
            "Hasil kepuasan 92% terlalu tinggi dibandingkan rata-rata survei sektor swasta"
          ],
          1,
          "Kunci B. Survei daring hanya menjangkau pengguna yang sudah terbiasa mengakses internet (selection bias), sehingga kelompok yang kesulitan memakai layanan digital tidak terwakili."
        ),
        mkQ(
          "Pemerintah kota melarang penggunaan kantong plastik sekali pakai di pasar modern. Enam bulan kemudian, volume sampah plastik di TPA hanya turun 3%. Manakah pernyataan berikut yang PALING MEMPERLEMAH kesimpulan bahwa kebijakan tersebut gagal total?",
          [
            "Harga tas belanja kain di pasar modern meningkat 15% selama enam bulan terakhir",
            "Jumlah gerai pasar modern di kota tersebut bertambah dua lokasi baru tahun ini",
            "Kontribusi sampah plastik pasar modern sejak awal hanya sekitar 4% dari TPA",
            "Sebagian besar pengunjung pasar modern sudah membawa tas belanja dari rumah sebelumnya",
            "Dinas kebersihan belum menambah armada truk pengangkut sampah organik di pasar tradisional"
          ],
          2,
          "Kunci C. Jika kontribusi awal pasar modern hanya 4% dari total TPA, penurunan 3% berarti kebijakan memangkas sekitar 75% target sumbernya, sehingga tidak dapat disebut gagal total."
        ),
        mkQ(
          "Dalam lima tahun terakhir, rata-rata nilai ujian matematika di Kabupaten X naik 12 poin setelah program jam belajar tambahan sore diterapkan. Kepala dinas menyatakan program tersebut terbukti efektif. Pernyataan manakah yang PALING MEMPERKUAT argumen kepala dinas?",
          [
            "Anggaran pendidikan Kabupaten X pada tahun kelima lebih besar dibanding tahun pertama",
            "Sebagian besar orang tua siswa di Kabupaten X mendukung kegiatan ekstrakurikuler sore",
            "Jumlah guru matematika di Kabupaten X tetap sama sepanjang lima tahun terakhir",
            "Kabupaten tetangga tanpa jam tambahan tidak mengalami kenaikan nilai serupa",
            "Rata-rata kehadiran siswa pada jam belajar tambahan sore mencapai lebih dari 80%"
          ],
          3,
          "Kunci D. Adanya kelompok pembanding (control group) serupa yang tidak mendapat intervensi dan tidak naik nilainya menguatkan hubungan sebab-akibat program jam tambahan."
        ),
        mkQ(
          "Sebuah studi mencatat bahwa pegawai yang rutin minum kopi di kantor memiliki produktivitas 18% lebih tinggi daripada yang tidak minum kopi. Kesimpulan bahwa kafein secara langsung menaikkan produktivitas paling tepat dikritik dengan argumen...",
          [
            "Harga kopi di kantin kantor belum tentu terjangkau oleh seluruh golongan pegawai",
            "Produktivitas pegawai seharusnya diukur berdasarkan jumlah jam lembur setiap bulan",
            "Jenis biji kopi yang dikonsumsi para pegawai tidak dicatat secara terperinci",
            "Sebagian pegawai yang minum kopi juga rutin berolahraga ringan pada akhir pekan",
            "Kausalitas terbalik: pegawai berbeban tinggi cenderung minum kopi agar terjaga"
          ],
          4,
          "Kunci E. Masalah reverse causality: bukan kopi yang otomatis membuat produktif, melainkan pegawai yang sudah memiliki target kerja tinggi cenderung mengonsumsi kopi."
        ),
        mkQ(
          "Dari 50 UMKM kuliner yang bertahan lebih dari 10 tahun di Kota Y, 44 di antaranya tidak pernah menggunakan iklan berbayar di media sosial. Seorang konsultan menyimpulkan bahwa iklan berbayar tidak berguna bagi ketahanan UMKM. Kesalahan logis utama konsultan tersebut adalah...",
          [
            "Bias penyintas karena tidak meneliti UMKM yang bangkrut tanpa iklan berbayar",
            "Mengabaikan perbedaan jenis menu makanan yang dijual masing-masing UMKM",
            "Menggunakan batas waktu 10 tahun yang terlalu panjang untuk industri kuliner",
            "Tidak membandingkan biaya iklan media sosial dengan biaya sewa tempat usaha",
            "Menganggap semua pemilik UMKM di Kota Y memiliki keterampilan pemasaran sama"
          ],
          0,
          "Kunci A. Survivorship bias: analisis hanya melihat kelompok yang bertahan hidup, tanpa mengetahui berapa banyak UMKM tanpa iklan yang justru gagal atau bangkrut."
        ),
        mkQ(
          "Pemasangan kamera tilang elektronik di Jalan Merdeka menurunkan jumlah pelanggaran terekam sebesar 40% dalam tiga bulan. Namun, jumlah kecelakaan lalu lintas di jalan yang sama tetap stabil. Penjelasan yang paling logis atas fenomena ini adalah...",
          [
            "Kamera tilang elektronik yang dipasang belum memiliki resolusi gambar memadai",
            "Pelanggaran turun di titik kamera, sedangkan kecelakaan dipicu faktor lain",
            "Pengendara sengaja melanggar aturan lalu lintas di luar jam operasional kamera tilang",
            "Jumlah kendaraan yang melintas di Jalan Merdeka turun drastis selama tiga bulan",
            "Masyarakat belum mengetahui besaran denda tilang elektronik yang baru diberlakukan"
          ],
          1,
          "Kunci B. Penurunan pelanggaran spesifik yang terekam kamera tidak otomatis menurunkan kecelakaan jika kecelakaan disebabkan faktor lain (jalan rusak, kantuk, atau titik buta di luar kamera)."
        ),
        mkQ(
          "Sebuah laporan menyatakan: 'Daerah yang memiliki lebih banyak puskesmas cenderung mencatat angka kasus demam berdarah lebih tinggi. Oleh karena itu, keberadaan puskesmas memperburuk penyebaran penyakit.' Evaluasi yang paling tepat terhadap pernyataan tersebut adalah...",
          [
            "Kesimpulan sah karena didukung data korelasi positif dari seluruh wilayah pengamatan",
            "Kesimpulan lemah karena puskesmas hanya melayani pengobatan pasien rawat jalan saja",
            "Keliru karena lebih banyak puskesmas meningkatkan deteksi dan pelaporan kasus",
            "Kesimpulan perlu diuji ulang dengan menambahkan data jumlah apotek swasta di setiap desa",
            "Kesimpulan benar sebagian apabila puskesmas tidak dilengkapi fasilitas fogging nyamuk"
          ],
          2,
          "Kunci C. Bias pelaporan/deteksi (detection bias): lebih banyak puskesmas membuat lebih banyak kasus terdiagnosis dan tercatat, bukan menyebabkan penyebaran penyakit meningkat."
        ),
        mkQ(
          "Untuk menekan polusi udara, pemerintah mewajibkan uji emisi berkala bagi kendaraan berusia di atas lima tahun. Argumen kebijakan ini bergantung pada asumsi tersembunyi bahwa...",
          [
            "Pemilik kendaraan baru tidak pernah melakukan modifikasi pada saluran pembuangan gas",
            "Biaya uji emisi berkala dapat ditanggung sepenuhnya oleh anggaran pendapatan daerah",
            "Seluruh bengkel resmi di perkotaan sudah memiliki alat pengukur emisi standar nasional",
            "Kendaraan berusia di atas lima tahun merupakan penyumbang signifikan polusi udara",
            "Masyarakat akan segera menjual kendaraan lama mereka setelah aturan uji emisi berlaku"
          ],
          3,
          "Kunci D. Agar kewajiban uji emisi pada kendaraan >5 tahun efektif menekan polusi, harus diasumsikan bahwa kelompok kendaraan tersebut berkontribusi signifikan terhadap polusi udara."
        ),
        mkQ(
          "Di Provinsi A, tingkat kelulusan uji kompetensi guru mencapai 85%, sedangkan di Provinsi B hanya 65%. Seorang analis menyimpulkan bahwa kualitas pelatihan guru di Provinsi A jauh lebih unggul. Data tambahan manakah yang PALING dapat mengubah kesimpulan tersebut?",
          [
            "Jumlah peserta uji kompetensi di Provinsi A lebih banyak dibandingkan di Provinsi B",
            "Uji kompetensi di kedua provinsi dilaksanakan pada bulan yang berbeda dalam satu tahun",
            "Sebagian besar guru di Provinsi A mengajar di sekolah negeri berakreditasi baik",
            "Anggaran pelatihan guru di Provinsi B baru cair pada pertengahan semester berjalan",
            "Ambang batas kelulusan di Provinsi B jauh lebih tinggi daripada Provinsi A"
          ],
          4,
          "Kunci E. Jika ambang batas kelulusan (passing grade) di Provinsi B jauh lebih ketat, perbandingan persentase kelulusan mentah tidak valid untuk menilai keunggulan kualitas pelatihan."
        ),
        mkQ(
          "Sebuah perusahaan rintisan mengklaim aplikasi belajar mereka menaikkan skor tes CPNS rata-rata 35 poin. Klaim ini didasarkan pada nilai 300 pengguna yang secara sukarela melaporkan skor resmi mereka ke admin aplikasi. Kelemahan metodologis utamanya adalah...",
          [
            "Bias pelaporan diri karena pengguna berskor tinggi lebih termotivasi melapor",
            "Jumlah 300 pengguna tidak cukup mewakili seluruh pelamar CPNS secara nasional",
            "Aplikasi belajar tersebut belum tentu menyediakan latihan soal untuk semua subtes",
            "Pengguna kemungkinan juga membaca buku cetak selain memakai aplikasi daring",
            "Admin aplikasi tidak mencantumkan durasi belajar harian dari setiap pelapor skor"
          ],
          0,
          "Kunci A. Self-reporting / non-response bias: peserta yang nilainya naik tinggi jauh lebih cenderung melaporkan hasilnya secara sukarela dibanding peserta yang nilainya turun atau stagnan."
        ),
        mkQ(
          "Setelah subsidi pupuk dialihkan menjadi bantuan tunai langsung kepada petani, produktivitas padi di Desa Sukamaju tetap stabil sementara keluhan kelangkaan pupuk turun 70%. Simpulan induktif yang paling hati-hati dan sah adalah...",
          [
            "Bantuan tunai langsung pasti meningkatkan produktivitas padi di seluruh wilayah Indonesia",
            "Skema baru di Desa Sukamaju menurunkan keluhan kelangkaan tanpa menurunkan hasil",
            "Petani di Desa Sukamaju kini lebih memilih membeli pupuk impor dibandingkan pupuk lokal",
            "Skema subsidi pupuk lama terbukti menyebabkan penurunan drastis hasil panen nasional",
            "Keluhan kelangkaan pupuk di seluruh provinsi akan hilang jika bantuan tunai diterapkan"
          ],
          1,
          "Kunci B. Simpulan induktif yang baik tidak melompat melampaui cakupan data (tidak langsung menggeneralisasi ke seluruh Indonesia dan tidak mengklaim kenaikan hasil yang tidak terjadi)."
        ),
        mkQ(
          "Penelitian di 12 kota menunjukkan bahwa setiap penambahan 10% jalur sepeda diikuti peningkatan 8% pengguna sepeda komuter. Namun, di Kota Z yang baru membangun jalur sepeda sepanjang 15 km, jumlah pesepeda tidak bertambah. Faktor pembeda yang paling mungkin menjelaskan anomali Kota Z adalah...",
          [
            "Warna cat penanda jalur sepeda di Kota Z berbeda dari standar 12 kota lainnya",
            "Harga sepeda lipat di toko olahraga Kota Z naik tipis menjelang akhir tahun",
            "Jalur sepeda terputus dan tidak menghubungkan rumah dengan pusat kerja",
            "Pemerintah Kota Z belum mengadakan lomba bersepeda santai pada akhir pekan",
            "Jumlah penduduk Kota Z lebih sedikit dibandingkan rata-rata penduduk di 12 kota"
          ],
          2,
          "Kunci C. Untuk pekerja komuter, konektivitas jalur dari permukiman ke pusat kerja adalah syarat fungsional utama; jalur yang terputus tidak bisa dipakai untuk mobilitas harian."
        ),
        mkQ(
          "Sebuah klinik menguji suplemen peningkat daya tahan tubuh pada 100 sukarelawan selama 30 hari tanpa kelompok pembanding. Hasilnya, 78% peserta merasa lebih bugar. Mengapa bukti ini belum memadai untuk membuktikan khasiat suplemen?",
          [
            "Durasi pengujian selama 30 hari terlalu singkat untuk menilai efek jangka panjang",
            "Sebagian sukarelawan mungkin tidak menyukai rasa suplemen yang diberikan klinik",
            "Pengujian dilakukan oleh klinik swasta dan bukan oleh rumah sakit pendidikan negeri",
            "Tidak ada kelompok plasebo untuk memisahkan efek sugesti dari khasiat sebenarnya",
            "Jumlah 100 sukarelawan seharusnya dibagi rata antara pekerja kantor dan atlet"
          ],
          3,
          "Kunci D. Tanpa kelompok kontrol/plasebo, rasa lebih bugar (penilaian subjektif) sangat rentan dipengaruhi efek plasebo atau perubahan pola hidup selama ikut penelitian."
        ),
        mkQ(
          "Dalam sebuah rapat, Kepala Bagian mengatakan: 'Angka keterlambatan pegawai turun drastis sejak absensi sidik jari diganti pemindai wajah. Jadi, pemindai wajah lebih disiplin membuat pegawai datang tepat waktu.' Pernyataan manakah yang PALING MEMPERLEMAH argumen tersebut?",
          [
            "Biaya pemeliharaan mesin pemindai wajah lebih mahal 20% daripada mesin sidik jari",
            "Sebagian pegawai baru memerlukan waktu dua hari untuk mendaftarkan data wajahnya",
            "Pemindai wajah membutuhkan pencahayaan lobi yang lebih terang pada pagi hari",
            "Beberapa instansi lain masih menggunakan kartu akses magnetik untuk absensi masuk",
            "Bersamaan dengan pergantian mesin, jam masuk kerja diundur 30 menit lebih siang"
          ],
          4,
          "Kunci E. Adanya perubahan kebijakan lain secara bersamaan (jam masuk diundur 30 menit) menjadi penyebab alternatif kuat yang melemahkan klaim efektivitas pemindai wajah."
        ),
        mkQ(
          "Data nasional menunjukkan bahwa 80% kecelakaan lalu lintas berat melibatkan pengemudi yang tidur kurang dari enam jam. Oleh karena itu, mewajibkan istirahat cukup bagi pengemudi jarak jauh akan menghapus kecelakaan berat. Kekeliruan penalaran ini terletak pada...",
          [
            "Menganggap satu faktor dominan sebagai penyebab tunggal semua kecelakaan",
            "Menggunakan data persentase tanpa mencantumkan jumlah total kendaraan bermotor",
            "Tidak membedakan antara pengemudi truk barang dan pengemudi bus antarkota",
            "Mengabaikan fakta bahwa sebagian pengemudi tidur lebih dari delapan jam sehari",
            "Menyamakan durasi tidur di rumah dengan kualitas tidur di tempat istirahat tol"
          ],
          0,
          "Kunci A. Meski 80% terkait kurang tidur, masih ada 20% kecelakaan berat akibat faktor lain (rem blong, cuaca, jalan rusak), sehingga tidak mungkin 'menghapus' seluruh kecelakaan berat."
        ),
        mkQ(
          "Sebuah uji coba kebijakan kerja fleksibel di dua direktorat menghasilkan kenaikan kepuasan kerja 25% dan penurunan penggunaan listrik kantor 18%. Namun, tim evaluasi menyarankan uji coba diperluas dulu sebelum diterapkan ke seluruh kementerian karena...",
          [
            "Penghematan listrik 18% belum cukup untuk menutupi biaya langganan internet kantor",
            "Kedua direktorat bersifat administratif dan belum mewakili unit lapangan",
            "Kepuasan kerja pegawai seharusnya diukur setiap lima tahun sekali agar lebih stabil",
            "Tidak semua pegawai memiliki ruang kerja khusus yang tenang di rumah masing-masing",
            "Kementerian lain di tingkat pusat belum tentu menyetujui kebijakan kerja fleksibel"
          ],
          1,
          "Kunci B. Masalah keterwakilan sampel (representativeness): unit administratif sangat berbeda karakteristiknya dengan unit pelayanan langsung atau lapangan."
        ),
        mkQ(
          "Grafik belanja daerah memperlihatkan bahwa setiap kali belanja iklan pariwisata naik, kunjungan wisatawan pada kuartal berikutnya ikut meningkat. Namun, pada tahun ke-4, belanja iklan naik 50% tetapi kunjungan justru turun 15%. Penjelasan paling masuk akal yang konsisten dengan pola tersebut adalah...",
          [
            "Iklan pariwisata pada dasarnya tidak pernah memiliki dampak terhadap minat wisatawan",
            "Data kunjungan wisatawan pada tiga tahun sebelumnya pasti mengalami kesalahan pencatatan",
            "Terjadi guncangan eksternal seperti bencana alam atau lonjakan tarif angkutan",
            "Dinas pariwisata seharusnya memotong anggaran iklan agar jumlah wisatawan kembali naik",
            "Wisatawan cenderung bosan mengunjungi daerah yang terlalu sering memasang iklan"
          ],
          2,
          "Kunci C. Dalam penalaran induktif berbasis data, anomali tajam di satu periode di tengah tren positif konsisten paling logis dijelaskan oleh guncangan eksternal (external shock)."
        ),
        mkQ(
          "Seorang pengamat kebijakan berkata: 'Negara X berhasil menurunkan angka pengangguran dengan memangkas pajak korporasi. Maka, Indonesia pasti memperoleh hasil serupa jika menerapkan kebijakan identik.' Argumen ini menggunakan analogi yang lemah apabila...",
          [
            "Jumlah penduduk usia kerja di Negara X lebih kecil dibandingkan jumlah penduduk Indonesia",
            "Bahasa resmi yang digunakan dalam regulasi perpajakan kedua negara berbeda",
            "Negara X menerapkan pemangkasan pajak korporasi pada awal dekade lalu",
            "Mayoritas tenaga kerja Indonesia di sektor informal yang tak kena pajak korporasi",
            "Tarif pajak pertambahan nilai di Negara X lebih tinggi dibandingkan di Indonesia"
          ],
          3,
          "Kunci D. Analogi kebijakan gugur jika variabel struktural yang relevan secara kausal berbeda tajam: dominasi sektor informal membuat pemangkasan pajak korporasi tidak menyentuh mayoritas tenaga kerja."
        ),
        mkQ(
          "Laporan rumah sakit menunjukkan tingkat kematian pasien di RS Rujukan Utama lebih tinggi (6%) dibanding RS Tipe C (2%). Seorang jurnalis menulis bahwa mutu layanan RS Rujukan Utama lebih buruk. Kesalahan analisis jurnalis tersebut adalah...",
          [
            "Tidak membandingkan jumlah tempat tidur rawat inap di kedua rumah sakit tersebut",
            "Menggunakan satuan persentase alih-alih jumlah absolut pasien yang meninggal",
            "Tidak mewawancarai keluarga pasien yang sembuh di kedua rumah sakit tersebut",
            "Mengabaikan perbedaan tarif layanan medis antara RS Rujukan dan RS Tipe C",
            "Mengabaikan perbedaan tingkat keparahan awal pasien kedua rumah sakit"
          ],
          4,
          "Kunci E. Confounding by severity (kasus rujukan): RS Rujukan Utama menerima pasien dengan kondisi paling kritis dari berbagai RS lain, sehingga angka mortalitas mentahnya wajar lebih tinggi."
        ),
        mkQ(
          "Program literasi keuangan di 20 desa mencatat rata-rata tabungan warga naik 30% dalam setahun. Akan tetapi, data rinci menunjukkan hanya 3 desa yang melonjak 180%, sementara 17 desa lainnya justru stagnan di 0% sampai 2%. Kesimpulan evaluasi yang paling tepat adalah...",
          [
            "Nilai rata-rata terdistorsi oleh pencilan sehingga program belum efektif secara merata",
            "Program literasi keuangan terbukti berhasil baik karena rata-rata melampaui target 25%",
            "Tujuh belas desa yang stagnan sebaiknya dikeluarkan dari laporan evaluasi tahunan",
            "Warga di tiga desa yang melonjak tabungannya memiliki pendapatan awal paling rendah",
            "Program literasi keuangan harus dihentikan seluruhnya karena tidak berdampak apa pun"
          ],
          0,
          "Kunci A. Rata-rata (mean) sangat sensitif terhadap outlier (pencilan). Lonjakan ekstrem di 3 desa menutupi stagnasi di 85% desa peserta lainnya."
        ),
        mkQ(
          "Suatu instansi membandingkan kinerja dua divisi. Divisi A menyelesaikan 400 berkas dengan 20 kesalahan, sedangkan Divisi B menyelesaikan 100 berkas dengan 8 kesalahan. Kepala instansi menegur Divisi A karena jumlah kesalahannya lebih banyak. Kritik paling tepat terhadap penilaian tersebut adalah...",
          [
            "Divisi A seharusnya diberi tambahan pegawai agar jumlah kesalahannya bisa ditekan",
            "Mengabaikan rasio: akurasi Divisi A (95%) lebih tinggi dari Divisi B (92%)",
            "Divisi B menangani jenis berkas yang pasti lebih rumit daripada berkas di Divisi A",
            "Jumlah kesalahan di bawah 25 berkas per bulan masih tergolong wajar dalam administrasi",
            "Kepala instansi belum memeriksa lama waktu kerja lembur di kedua divisi tersebut"
          ],
          1,
          "Kunci B. Base-rate neglect: membandingkan angka absolut tanpa penyebut (volume berkas). Rasio kesalahan Divisi A = 20/400 (5%), lebih rendah dari Divisi B = 8/100 (8%)."
        ),
        mkQ(
          "Hasil jajak pendapat telepon rumah terhadap 1.200 warga kota menyimpulkan bahwa mayoritas masyarakat menolak perluasan layanan transportasi berbasis aplikasi. Sumber bias terbesar dalam jajak pendapat tersebut adalah...",
          [
            "Jumlah sampel 1.200 orang belum mencukupi untuk wilayah perkotaan berukuran sedang",
            "Pewawancara telepon tidak dapat melihat ekspresi wajah responden saat menjawab",
            "Bias cakupan karena pemilik telepon rumah didominasi kelompok usia lanjut",
            "Jajak pendapat tidak menanyakan tarif ideal layanan transportasi berbasis aplikasi",
            "Sebagian warga kota mungkin sedang berada di luar kota saat dihubungi telepon"
          ],
          2,
          "Kunci C. Coverage bias: kerangka sampel telepon rumah (landline) runtut menyaring generasi muda/pekerja mobile yang justru pengguna utama transportasi berbasis aplikasi."
        ),
        mkQ(
          "Sebuah dinas lingkungan menguji hipotesis bahwa penanaman mangrove mengurangi abrasi pantai. Setelah dua tahun menanam mangrove di Pantai Utara, laju abrasi turun 45%. Temuan manakah yang PALING MEMPERKUAT hipotesis tersebut?",
          [
            "Biaya penanaman bibit mangrove lebih murah dibandingkan pembangunan tembok pemecah ombak",
            "Populasi kepiting bakau di kawasan Pantai Utara ikut meningkat setelah dua tahun",
            "Nelayan setempat mendukung penuh program pelestarian ekosistem pesisir utara",
            "Bagian Pantai Utara yang tidak ditanami mangrove tetap mengalami abrasi pada laju semula",
            "Curah hujan di kawasan pesisir utara menurun tipis pada tahun kedua pengamatan"
          ],
          3,
          "Kunci D. Area kontrol pada garis pantai yang sama tanpa mangrove tetap terabrasi pada laju semula, menyingkirkan faktor perubahan arus laut atau cuaca umum."
        ),
        mkQ(
          "Dalam sebuah analisis pasar kerja, ditemukan bahwa lulusan pelatihan vokasi A memiliki tingkat serapan kerja 90%, sedangkan pelatihan vokasi B hanya 60%. Sebelum menyimpulkan kurikulum A lebih baik, variabel pengganggu yang paling penting diperiksa adalah...",
          [
            "Lokasi gedung tempat penyelenggaraan pelatihan vokasi A dan vokasi B",
            "Jumlah instruktur yang memiliki latar belakang pendidikan pascasarjana",
            "Warna seragam praktik yang digunakan peserta selama masa pelatihan",
            "Apakah sertifikat kelulusan kedua pelatihan dicetak dalam format digital",
            "Apakah pelatihan A hanya menerima peserta yang sudah berpengalaman"
          ],
          4,
          "Kunci E. Selection bias pada input peserta: jika vokasi A menyaring kandidat yang sudah berpengalaman kerja (cream-skimming), tingginya serapan kerja bukan semata jasa kurikulum."
        ),
        mkQ(
          "Sebuah peraturan mewajibkan setiap restoran mencantumkan jumlah kalori pada daftar menu untuk menurunkan angka obesitas. Evaluasi enam bulan menunjukkan rata-rata kalori per pesanan tidak berubah. Manakah hipotesis lanjutan yang paling tepat diuji untuk menjelaskan hasil ini?",
          [
            "Pelanggan sudah menentukan pilihan makanan sebelum membaca informasi kalori di menu",
            "Restoran sengaja menaikkan harga menu rendah kalori untuk mengejar keuntungan besar",
            "Angka obesitas di wilayah tersebut tidak ada kaitannya dengan pola makan masyarakat",
            "Pemerintah gagal memberikan sanksi pidana bagi pelanggan yang memesan makanan berkalori tinggi",
            "Sebagian besar restoran tidak memiliki timbangan digital untuk mengukur porsi sajian"
          ],
          0,
          "Kunci A. Hipotesis perilaku yang masuk akal dan dapat diuji: informasi kalori gagal mengubah pilihan karena keputusan makan dibuat berdasarkan kebiasaan/preferensi sebelum melihat label."
        ),
        mkQ(
          "Data kepolisian menunjukkan jumlah pencurian sepeda motor meningkat setiap bulan Desember dalam lima tahun terakhir. Seorang analis menyimpulkan bahwa cuaca hujan di bulan Desember mendorong pelaku kejahatan beraksi. Pernyataan manakah yang paling tepat mengevaluasi simpulan tersebut?",
          [
            "Simpulan tepat karena bulan Desember selalu identik dengan puncak musim hujan",
            "Terburu-buru karena mengabaikan faktor lain seperti lonjakan liburan akhir tahun",
            "Simpulan sah apabila peningkatan pencurian terjadi merata di seluruh wilayah perkotaan",
            "Simpulan keliru karena pencuri sepeda motor tidak mungkin beraksi saat jalanan licin",
            "Simpulan perlu diperkuat dengan menghitung jumlah jas hujan yang terjual di pasar"
          ],
          1,
          "Kunci B. Bulan Desember mengandung banyak faktor pengganggu (liburan panjang, mobilitas tinggi, pusat belanja ramai, kebutuhan uang akhir tahun) selain curah hujan."
        ),
        mkQ(
          "Sebuah kementerian meluncurkan aplikasi pengaduan publik baru. Pada kuartal pertama, jumlah laporan masyarakat melonjak tiga kali lipat dibanding sistem lama. Kesimpulan yang paling logis dan berhati-hati dari data tersebut adalah...",
          [
            "Kualitas pelayanan publik kementerian tersebut mengalami kemerosotan tajam secara mendadak",
            "Masyarakat menjadi semakin tidak puas terhadap kinerja seluruh aparatur sipil negara",
            "Akses melapor menjadi lebih mudah, sehingga rasio masalah aktual perlu dicek",
            "Aplikasi pengaduan baru sebaiknya segera ditutup agar jumlah keluhan kembali menurun",
            "Sistem pengaduan lama jauh lebih efektif dalam menyelesaikan permasalahan di lapangan"
          ],
          2,
          "Kunci C. Lonjakan laporan setelah peluncuran kanal yang lebih mudah diakses sering kali mencerminkan turunnya hambatan melapor (lower reporting friction), bukan otomatis memburuknya layanan."
        ),
        mkQ(
          "Dalam sebuah survei internal, 70% pegawai menyatakan setuju dengan sistem kerja hibrida. Namun, saat dipecah per unit, 90% pegawai kantor pusat setuju sementara 80% pegawai cabang menolak. Mengapa angka agregat 70% dapat menyesatkan pengambilan keputusan?",
          [
            "Persentase pegawai kantor pusat yang setuju belum mencapai angka mutlak 100%",
            "Survei internal tidak boleh menggunakan pertanyaan tertutup berbentuk setuju atau tidak setuju",
            "Pegawai kantor cabang biasanya kurang memahami manfaat efisiensi teknologi informasi",
            "Proporsi responden kantor pusat jauh lebih besar sehingga menutupi penolakan mayoritas cabang",
            "Keputusan kebijakan kepegawaian seharusnya tidak pernah mempertimbangkan hasil survei"
          ],
          3,
          "Kunci D. Efek komposisi/agregasi (mirip Paradoks Simpson): dominasi jumlah responden kantor pusat menyamarkan realitas bahwa mayoritas pegawai cabang justru menolak."
        ),
        mkQ(
          "Sebuah sekolah menerapkan larangan membawa ponsel di lingkungan kelas. Satu semester kemudian, rata-rata nilai rapor naik 4 poin dan laporan perundungan turun 30%. Untuk memastikan larangan ponsel sebagai penyebab utama, hal terpenting yang perlu diverifikasi adalah...",
          [
            "Apakah seluruh siswa telah memiliki loker penyimpanan ponsel yang aman di sekolah",
            "Apakah guru juga ikut dilarang menggunakan ponsel selama jam istirahat di ruang guru",
            "Apakah merek ponsel yang dimiliki siswa memengaruhi tingkat konsentrasi belajar mereka",
            "Apakah orang tua siswa merasa lebih tenang saat anak mereka tidak membawa ponsel",
            "Apakah tidak ada intervensi lain seperti program konseling di semester sama"
          ],
          4,
          "Kunci E. Untuk mengisolasi efek kausal, harus dipastikan tidak ada intervensi lain yang berjalan bersamaan (confounding intervention) pada semester tersebut."
        ),
        mkQ(
          "Peneliti menemukan bahwa daerah dengan tingkat partisipasi posyandu tinggi memiliki angka stunting lebih rendah. Pernyataan manakah yang PALING MEMPERLEMAH kesimpulan bahwa kehadiran di posyandu secara langsung mencegah stunting?",
          [
            "Keluarga yang rutin ke posyandu umumnya berpendidikan dan bergizi lebih baik",
            "Sebagian posyandu di daerah terpencil hanya beroperasi satu kali setiap bulan pada pekan pertama",
            "Kader posyandu sebagian besar merupakan sukarelawan warga setempat yang belum bergaji tetap",
            "Menu makanan tambahan di setiap posyandu berbeda sesuai ketersediaan pangan lokal desa",
            "Jarak rumah warga ke lokasi posyandu memengaruhi ketepatan waktu kedatangan peserta"
          ],
          0,
          "Kunci A. Faktor sosial-ekonomi dan pendidikan keluarga bertindak sebagai variabel pengganggu yang mendorong baik kepatuhan ke posyandu maupun kecukupan gizi anak."
        ),
        mkQ(
          "Suatu daerah menerapkan denda tinggi bagi pembuang sampah sembarangan di sungai. Setelah tiga bulan, kualitas air sungai membaik signifikan di sektor hulu, tetapi tidak berubah di sektor hilir. Hipotesis yang paling masuk akal untuk diteliti lebih lanjut adalah...",
          [
            "Denda uang sama sekali tidak efektif untuk mengubah perilaku masyarakat di pinggir sungai",
            "Pencemaran hilir didominasi limbah industri atau kiriman hulu di luar razia",
            "Air sungai di sektor hulu secara alami selalu lebih bersih daripada air di sektor hilir",
            "Besaran denda di sektor hilir seharusnya diturunkan agar warga bersedia membayarnya",
            "Pengukuran kualitas air di sektor hilir dilakukan menggunakan alat laboratorium yang berbeda"
          ],
          1,
          "Kunci B. Perbedaan dampak hulu vs hilir mengindikasikan sumber pencemar berbeda (misalnya limbah industri atau aliran lintas batas) yang tidak tersentuh aturan sampah rumah tangga."
        ),
        mkQ(
          "Seorang pimpinan proyek menyimpulkan bahwa pelatihan daring kurang efektif dibanding tatap muka karena rata-rata nilai post-test kelas daring (74) lebih rendah dari kelas tatap muka (82). Fakta manakah yang PALING MEMPERLEMAH simpulan tersebut?",
          [
            "Durasi setiap sesi pada kelas daring dibuat lebih singkat 15 menit agar peserta tidak lelah",
            "Materi salindia yang dibagikan pada kelas daring dan kelas tatap muka identik seluruhnya",
            "Pre-test kelas daring 60 (naik 14 poin), sedangkan tatap muka 78 (naik 4 poin)",
            "Peserta kelas daring berasal dari berbagai daerah dengan kualitas jaringan internet beragam",
            "Instruktur yang mengajar di kelas tatap muka memiliki pengalaman mengajar lebih lama"
          ],
          2,
          "Kunci C. Melihat nilai akhir tanpa baseline (pre-test) menyesatkan! Peningkatan (gain score) kelas daring justru +14 poin, jauh melampaui kelas tatap muka (+4 poin)."
        ),
        mkQ(
          "Dalam sebuah audit layanan publik, 95% pemohon izin usaha mengaku puas dengan kecepatan proses. Namun, catatan sistem menunjukkan 30% pemohon membatalkan pengajuan di tengah jalan dan tidak ikut disurvei. Implikasi paling tepat dari temuan ini adalah...",
          [
            "Tingkat kepuasan 95% sudah sah karena 30% pemohon yang batal bukan pengguna resmi",
            "Sistem perizinan perlu mempercepat tahap akhir agar kepuasan naik menjadi 100%",
            "Pemohon yang membatalkan pengajuan pasti tidak memenuhi syarat modal usaha minimal",
            "Angka 95% terlalu optimistis karena mengabaikan kelompok yang batal atau gagal",
            "Survei kepuasan sebaiknya hanya diberikan kepada pemohon yang mengurus izin perpanjangan"
          ],
          3,
          "Kunci D. Bias attrition/seleksi: pemohon yang batal di tengah jalan sangat mungkin mengalami kendala prosedur rumit; mengeluarkan mereka membuat skor kepuasan tampak jauh lebih tinggi dari kenyataan."
        ),
        mkQ(
          "Kota M menaikkan tarif parkir pusat kota sebesar 100% agar warga beralih ke bus kota. Setelah enam bulan, jumlah penumpang bus kota tetap stagnan sementara kemacetan di jalan pinggiran pusat kota meningkat. Simpulan evaluatif yang paling tepat adalah...",
          [
            "Kenaikan tarif parkir sebesar 100% masih terlalu rendah untuk memengaruhi pengendara",
            "Warga Kota M pada dasarnya tidak menyukai penggunaan transportasi umum jenis bus",
            "Kebijakan tarif parkir tidak memiliki dampak apa pun terhadap pola pergerakan kendaraan",
            "Pemerintah Kota M harus membangun lebih banyak gedung parkir bertingkat di pusat kota",
            "Kebijakan memicu pergeseran lokasi parkir tanpa mendorong pindah ke bus"
          ],
          4,
          "Kunci E. Pola data (penumpang bus stagnan + macet pindah ke pinggiran) menunjukkan efek substitusi/displacement: pengendara hanya memindahkan lokasi parkir, bukan beralih ke bus."
        ),
        mkQ(
          "Sebuah laporan menyebut bahwa 60% aparatur yang menerima promosi jabatan tahun ini adalah lulusan program mentoring internal. Kepala SDM menyimpulkan program mentoring menjamin promosi jabatan. Kesalahan logika utama dalam simpulan tersebut adalah...",
          [
            "Mengabaikan fakta bahwa 40% penerima promosi lainnya berasal dari jalur seleksi terbuka eksternal",
            "Tidak menyebutkan durasi pelaksanaan program mentoring internal yang diikuti para pegawai",
            "Menyamakan kriteria penilaian promosi jabatan struktural dengan jabatan fungsional tertentu",
            "Menggunakan data satu tahun anggaran tanpa membandingkannya dengan target kinerja instansi",
            "Menukar peluang bersyarat: 60% pejabat dari mentoring tak berarti peserta pasti promosi"
          ],
          4,
          "Kunci E. Fallacy of transposed conditional: P(Mentoring | Promosi) = 60% tidak sama dengan P(Promosi | Mentoring). Jika peserta mentoring sangat banyak, peluang promosi tiap peserta bisa saja kecil."
        )
      ],

      analitis: [
        mkQ(
          "Lima pegawai (Ardi, Bima, Citra, Dimas, Eka) dijadwalkan piket bergantian dari Senin hingga Jumat, masing-masing satu hari. Syarat: (1) Jika Ardi piket Senin, maka Bima piket Rabu. (2) Citra piket tepat sehari setelah Dimas. (3) Eka tidak piket Senin maupun Jumat. (4) Ardi piket pada hari Senin. Siapakah yang piket pada hari Selasa?",
          [
            "Eka",
            "Bima",
            "Dimas",
            "Citra",
            "Ardi"
          ],
          0,
          "Kunci A. Ardi=Senin -> syarat (1) Bima=Rabu. Sisa hari: Selasa, Kamis, Jumat. Karena Citra tepat setelah Dimas, pasangan berurutan hanya Kamis-Jumat (Dimas=Kamis, Citra=Jumat). Maka Selasa pasti Eka."
        ),
        mkQ(
          "Enam peserta rapat (Farhan, Gita, Hendra, Intan, Joko, Kirana) duduk melingkar di 6 kursi bernomor 1 sampai 6 searah jarum jam (1 berhadapan dengan 4, 2 dengan 5, 3 dengan 6). Syarat: (1) Farhan di kursi 1 berhadapan dengan Intan. (2) Gita tepat satu kursi searah jarum jam dari Farhan. (3) Hendra berhadapan dengan Gita. (4) Joko tidak duduk bersebelahan dengan Farhan. Siapakah yang duduk berhadapan dengan Joko?",
          [
            "Gita",
            "Kirana",
            "Hendra",
            "Farhan",
            "Intan"
          ],
          1,
          "Kunci B. 1=Farhan, 4=Intan, 2=Gita, 5=Hendra. Sisa kursi 3 dan 6. Karena Joko tidak bersebelahan dengan Farhan (kursi 1), Joko di kursi 3, dan Kirana di kursi 6. Kursi 3 berhadapan dengan kursi 6 (Kirana)."
        ),
        mkQ(
          "Enam peserta SKD (Lutfi, Mahendra, Nabila, Oki, Pramudya, Qori) memperoleh skor yang berbeda-beda. Syarat: (1) Skor Nabila lebih tinggi dari Lutfi, tetapi lebih rendah dari Qori. (2) Skor Mahendra tepat satu tingkat di bawah Oki. (3) Skor Pramudya paling rendah. (4) Skor Lutfi lebih tinggi dari Oki. Siapakah yang menempati peringkat keempat tertinggi?",
          [
            "Lutfi",
            "Mahendra",
            "Oki",
            "Nabila",
            "Qori"
          ],
          2,
          "Kunci C. Rantai urutan skor dari tertinggi: Qori > Nabila > Lutfi > Oki > Mahendra > Pramudya. Peringkat keempat tertinggi adalah Oki."
        ),
        mkQ(
          "Dari enam calon anggota tim evaluasi (Rafi, Salsabila, Teguh, Ulfa, Viona, Wahyu), akan dipilih tepat empat orang. Syarat: (1) Jika Rafi dipilih, Salsabila tidak dipilih. (2) Jika Teguh dipilih, Ulfa wajib dipilih. (3) Viona dan Wahyu tidak boleh dipilih bersamaan. (4) Teguh pasti dipilih. Pernyataan manakah yang PASTI BENAR?",
          [
            "Rafi dan Viona pasti terpilih bersama dalam tim evaluasi",
            "Wahyu pasti tidak terpilih sebagai anggota tim evaluasi",
            "Salsabila dan Ulfa tidak mungkin terpilih secara bersamaan",
            "Salah satu dari Rafi atau Salsabila pasti terpilih",
            "Viona pasti terpilih untuk menggantikan posisi Rafi"
          ],
          3,
          "Kunci D. Teguh terpilih -> Ulfa wajib terpilih (2 orang). Butuh 2 orang lagi dari {Rafi, Salsabila} dan {Viona, Wahyu}. Karena tiap pasangan maksimal dipilih 1 orang, wajib terpilih tepat 1 dari {Rafi, Salsabila} dan tepat 1 dari {Viona, Wahyu}."
        ),
        mkQ(
          "Lima bidang (Anggaran, Hukum, Kepegawaian, Logistik, Perencanaan) akan presentasi bergantian dari urutan ke-1 sampai ke-5. Syarat: (1) Perencanaan tampil lebih dulu dari Anggaran, tetapi setelah Hukum. (2) Kepegawaian tidak tampil pertama maupun terakhir. (3) Logistik tampil tepat sebelum Hukum. Bidang manakah yang PASTI tampil paling akhir?",
          [
            "Perencanaan",
            "Kepegawaian",
            "Hukum",
            "Logistik",
            "Anggaran"
          ],
          4,
          "Kunci E. Urutan relatif wajib: (Logistik, Hukum) lalu Perencanaan lalu Anggaran. Karena Kepegawaian tidak di posisi 1 atau 5 dan tidak bisa menyisip di antara Logistik-Hukum, maka Logistik=1, Hukum=2, dan Anggaran pasti di posisi 5."
        ),
        mkQ(
          "Lima pegawai (Bagas, Dinda, Erlangga, Yuda, Zahra) menempati ruang kerja di lantai 1 sampai 5, masing-masing satu lantai. Syarat: (1) Yuda di lantai 3. (2) Zahra di lantai yang lebih tinggi dari Bagas, tetapi lebih rendah dari Dinda. (3) Erlangga tidak di lantai 1 maupun lantai 5. Siapakah yang PASTI menempati lantai 1 dan lantai 5 berturut-turut?",
          [
            "Bagas dan Dinda",
            "Bagas dan Zahra",
            "Erlangga dan Dinda",
            "Zahra dan Dinda",
            "Bagas dan Erlangga"
          ],
          0,
          "Kunci A. Yuda=3. Erlangga hanya bisa di lantai 2 atau 4. Apa pun pilihan lantai Erlangga, sisa lantai untuk urutan Bagas < Zahra < Dinda selalu memuat lantai 1 (paling bawah = Bagas) dan lantai 5 (paling atas = Dinda)."
        ),
        mkQ(
          "Enam dinas (Kesehatan, Pendidikan, Sosial, Perhubungan, Pertanian, Pariwisata) dijadwalkan rapat evaluasi dari Senin hingga Sabtu, masing-masing satu hari. Syarat: (1) Kesehatan tepat dua hari sebelum Pendidikan. (2) Sosial pada hari Kamis. (3) Perhubungan tepat sehari setelah Pariwisata. (4) Pertanian tidak pada hari Senin maupun Sabtu. Dinas apakah yang dijadwalkan pada hari Selasa?",
          [
            "Pariwisata",
            "Pertanian",
            "Kesehatan",
            "Perhubungan",
            "Pendidikan"
          ],
          1,
          "Kunci B. Sosial=Kamis (4). Pasangan (Kesehatan, Pendidikan) berjarak 2 hari: jika (3,5), sisa (1,2,6) memaksa Pariwisata-Perhubungan di (1,2) dan Pertanian=Sabtu (melanggar syarat 4). Maka Kesehatan=Senin, Pendidikan=Rabu, Pariwisata=Jumat, Perhubungan=Sabtu, dan Pertanian=Selasa."
        ),
        mkQ(
          "Enam peserta duduk sejajar di kursi bernomor 1 sampai 6 dari kiri ke kanan (Aditya, Candra, Fajar, Hana, Iqbal, Jihan). Syarat: (1) Aditya di kursi 1. (2) Ada tepat dua kursi di antara Candra dan Fajar. (3) Hana tepat di sebelah kanan Fajar. (4) Iqbal di kursi 4. (5) Candra tidak duduk di sebelah Aditya. Siapakah yang duduk di kursi nomor 3?",
          [
            "Fajar",
            "Candra",
            "Hana",
            "Jihan",
            "Iqbal"
          ],
          2,
          "Kunci C. 1=Aditya, 4=Iqbal. Sisa {2,3,5,6}. Pasangan berjarak dua kursi (selisih 3): (2,5) atau (3,6). Karena Hana tepat di kanan Fajar dan Candra tidak di kursi 2, maka Fajar=2, Hana=3, Candra=5, Jihan=6."
        ),
        mkQ(
          "Lima berkas proyek (P, Q, R, S, T) dibagikan kepada tiga analis (Kemala, Laras, Mirza). Syarat: (1) Setiap analis menangani minimal 1 dan maksimal 2 berkas. (2) P dan Q harus ditangani analis yang sama. (3) R dan S tidak boleh ditangani analis yang sama. (4) Kemala menangani T. (5) Laras tidak menangani P maupun Q. Pernyataan manakah yang PASTI BENAR?",
          [
            "Kemala menangani berkas P dan T secara bersamaan",
            "Mirza menangani berkas R bersama berkas P dan Q",
            "Laras menangani berkas R dan S secara bersamaan",
            "Laras tepat menangani satu berkas proyek",
            "Kemala hanya menangani satu berkas yaitu T"
          ],
          3,
          "Kunci D. Kemala sudah memegang T (maks 2), Laras tidak pegang P/Q, maka Mirza wajib memegang P dan Q (2 berkas). Sisa R dan S harus dipisah ke Kemala dan Laras. Jadi Kemala pegang 2 berkas (T + R/S) dan Laras tepat 1 berkas (S/R)."
        ),
        mkQ(
          "Lima perawat (Novi, Pandu, Ratih, Satria, Tiara) bertugas bergantian dari Senin hingga Jumat, masing-masing satu hari. Syarat: (1) Jika Novi bertugas Selasa, maka Pandu bertugas Senin. (2) Ratih bertugas tepat sehari sebelum Satria. (3) Tiara bertugas pada hari Jumat. (4) Novi tidak bertugas Senin, Rabu, maupun Kamis. Siapakah yang bertugas pada hari Rabu?",
          [
            "Satria",
            "Pandu",
            "Novi",
            "Tiara",
            "Ratih"
          ],
          4,
          "Kunci E. Tiara=Jumat. Karena Novi bukan Senin/Rabu/Kamis/Jumat, Novi=Selasa. Syarat (1) memaksa Pandu=Senin. Sisa Rabu dan Kamis diisi pasangan berurutan Ratih (Rabu) dan Satria (Kamis)."
        ),
        mkQ(
          "Lima pelari (Umar, Vera, Wisnu, Yuni, Zaki) finis pada urutan ke-1 sampai ke-5 tanpa ada yang bersamaan. Syarat: (1) Umar lebih cepat dari Wisnu, tetapi lebih lambat dari Vera. (2) Zaki tidak finis pertama maupun terakhir. (3) Wisnu bukan yang paling lambat. (4) Yuni finis setelah Zaki. Siapakah yang PASTI finis di urutan pertama dan kelima berturut-turut?",
          [
            "Vera dan Yuni",
            "Vera dan Wisnu",
            "Umar dan Yuni",
            "Vera dan Zaki",
            "Umar dan Wisnu"
          ],
          0,
          "Kunci A. Urutan Vera > Umar > Wisnu. Karena Wisnu bukan ke-5 dan Zaki bukan ke-5, maka Yuni pasti ke-5. Karena Umar dan Wisnu di bawah Vera, Zaki bukan ke-1, dan Yuni ke-5, maka Vera pasti ke-1."
        ),
        mkQ(
          "Enam mata diklat (Etika, Integritas, Kepemimpinan, Komunikasi, Pelayanan, Regulasi) dibagi ke 3 hari (Hari 1, Hari 2, Hari 3), masing-masing tepat 2 mata diklat. Syarat: (1) Etika dan Integritas pada hari yang sama. (2) Regulasi pada Hari 1. (3) Kepemimpinan tepat sehari sebelum Pelayanan. (4) Komunikasi tidak pada Hari 1. Mata diklat apa saja yang dijadwalkan pada Hari 2?",
          [
            "Etika dan Integritas",
            "Pelayanan dan Komunikasi",
            "Kepemimpinan dan Komunikasi",
            "Pelayanan dan Regulasi",
            "Kepemimpinan dan Pelayanan"
          ],
          1,
          "Kunci B. Hari 1 sudah berisi Regulasi (sisa 1 slot), sehingga (Etika, Integritas) hanya bisa di Hari 2 atau Hari 3. Jika di Hari 2, Kepemimpinan tidak bisa tepat sehari sebelum Pelayanan. Maka (Etika, Integritas) di Hari 3, Kepemimpinan di Hari 1, Pelayanan di Hari 2, dan Komunikasi (bukan Hari 1) di Hari 2."
        ),
        mkQ(
          "Akan dipilih 3 kota delegasi dari 5 kota (Bandung, Denpasar, Makassar, Medan, Surabaya). Syarat: (1) Jika Bandung dipilih, Surabaya tidak dipilih. (2) Jika Medan dipilih, Makassar wajib dipilih. (3) Denpasar tidak boleh dipilih bersamaan dengan Makassar. (4) Medan pasti dipilih. Kota manakah yang PASTI TIDAK dipilih?",
          [
            "Bandung",
            "Surabaya",
            "Denpasar",
            "Makassar",
            "Medan"
          ],
          2,
          "Kunci C. Medan terpilih -> syarat (2) Makassar wajib terpilih -> syarat (3) Denpasar pasti tidak terpilih. Satu kursi tersisa dapat diisi Bandung atau Surabaya."
        ),
        mkQ(
          "Enam pemohon layanan (Alif, Bella, Dito, Farah, Gilang, Nadia) mengantre di urutan ke-1 sampai ke-6. Syarat: (1) Alif tepat di depan Bella. (2) Dito di urutan terakhir (ke-6). (3) Ada tepat dua orang di antara Farah dan Gilang. (4) Nadia di urutan pertama (ke-1). (5) Farah lebih depan dari Gilang. Siapakah yang berada di urutan ke-4?",
          [
            "Alif",
            "Farah",
            "Gilang",
            "Bella",
            "Dito"
          ],
          3,
          "Kunci D. 1=Nadia, 6=Dito. Sisa {2,3,4,5}. Karena ada dua orang di antara Farah dan Gilang (selisih posisi 3) dengan Farah di depan, maka Farah=2 dan Gilang=5. Sisa posisi 3 dan 4 diisi Alif=3 dan Bella=4."
        )
      ]
    };

    Object.keys(TIU_BANK50_A).forEach(function (id) {
      if (!Array.isArray(QZ[id])) QZ[id] = [];
      TIU_BANK50_A[id].forEach(function (it) {
        if (!QZ[id].some(function (ex) { return ex && ex.q === it.q; })) QZ[id].push(it);
      });
    });
  } catch (e) {}
})();
