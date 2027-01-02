/* ==========================================================================
   Saku CPNS — Bank Latihan Soal HOTS TWK & TKP (Kepmen PANRB 674/2026)
   42 soal baru: 8 materi TWK × 3 soal (24) + 6 aspek TKP × 3 soal (18).
   Prinsip: opsi pendek/seimbang (anti panjang = benar), jebakan tajam,
   distribusi kunci A–E merata, dan pembahasan membedah jebakan utama.
   ========================================================================== */
(function () {
  "use strict";
  try {
    if (typeof QZ === "undefined") return;
    var mkQ = function (q, o, a, e) {
      return { q: q, o: o, a: a, e: e, _h674: 1 };
    };
    var L = ["A", "B", "C", "D", "E"];

    var NEW_QS = {
      /* ===================== TWK (8 × 3 = 24 soal) ===================== */
      nas: [
        mkQ(
          "Seorang dokter ASN menolak gaji 3× lipat di luar negeri untuk mengabdi di pulau terpencil, namun tetap aktif berkolaborasi riset medis dengan peneliti asing. Sikap tersebut paling tepat mencerminkan perpaduan...",
          [
            "Chauvinisme sehat dan internasionalisme murni",
            "Patriotisme dan nasionalisme terbuka",
            "Etnosentrisme profesi dan proteksionisme medis",
            "Primordialisme daerah dan netralitas aparatur",
            "Cinta tanah air pasif dan isolasionisme riset"
          ],
          1,
          "Kunci B. Rela mengabdi di daerah terpencil adalah patriotisme, sedangkan kolaborasi riset setara lintas negara adalah nasionalisme terbuka (bukan chauvinisme yang merendahkan bangsa lain)."
        ),
        mkQ(
          "Pemda mewajibkan seluruh papan nama usaha di kota wisata memakai Bahasa Indonesia yang utama dan mencantumkan aksara lokal sebagai pendamping, sementara bahasa asing diletakkan lebih kecil di bawahnya. Kebijakan ini paling selaras dengan prinsip...",
          [
            "Asimilasi paksa agar budaya asing hilang total",
            "Eksklusivitas kedaerahan dalam otonomi khusus",
            "Nasionalisme kultural sesuai UU 24/2009",
            "Xenofobia halus demi menekan kunjungan wisatawan lokal",
            "Sentralisasi budaya guna menghapus seluruh bahasa daerah"
          ],
          2,
          "Kunci C. UU 24/2009 mengutamakan Bahasa Indonesia di ruang publik tanpa melarang aksara lokal maupun bahasa asing sebagai pendamping (bukan asimilasi paksa/xenofobia)."
        ),
        mkQ(
          "Dalam rapat evaluasi proyek desa, seorang tokoh mengusulkan agar tenaga kerja dari luar provinsi tidak boleh direkrut sama sekali demi melindungi warga lokal. Ditinjau dari semangat kebangsaan, usulan tersebut...",
          [
            "Tepat karena memperkuat kemandirian putra daerah",
            "Netral selama disahkan melalui peraturan desa",
            "Wajib didukung demi menurunkan angka kemiskinan lokal",
            "Sesuai sila ke-4 jika disepakati mayoritas peserta rapat",
            "Bertentangan dengan kesetaraan warga NKRI"
          ],
          4,
          "Kunci E. Otonomi daerah tidak boleh mendiskriminasi sesama WNI berdasarkan asal daerah. Jebakan D keliru karena musyawarah tidak boleh menabrak konstitusi."
        ),
        mkQ(
          "Ketika produk UMKM lokal kalah bersaing karena desain kemasan kurang rapi, sikap nasionalisme ekonomi paling rasional yang dilakukan seorang pembina UMKM daerah adalah...",
          [
            "Meminta pemda melarang seluruh produk impor masuk ke pasar lokal",
            "Mendampingi peningkatan mutu dan pemasaran digital",
            "Mengimbau warga membeli produk lokal walau mutunya rendah",
            "Menutup akses toko daring dari luar provinsi di wilayah kerja",
            "Memberi subsidi tunai permanen tanpa syarat peningkatan mutu"
          ],
          1,
          "Kunci B. Nasionalisme modern bersifat konstruktif dan berdaya saing: meningkatkan kualitas produk serta akses pasar digital, bukan proteksionisme kaku atau menutup perdagangan."
        ),
        mkQ(
          "Seorang ASN ditugaskan di daerah perbatasan yang mayoritas warganya memakai bahasa daerah dan bertransaksi di negara tetangga. Langkah paling tepat untuk memperkuat nasionalisme di wilayah tersebut adalah...",
          [
            "Melarang warga memakai bahasa daerah saat mengurus layanan kantor",
            "Hadirkan layanan publik prima dan akses ekonomi nasional",
            "Meminta warga menandatangani surat pernyataan cinta tanah air",
            "Menutup seluruh pos lintas batas tradisional secara permanen",
            "Mewajibkan seluruh toko memutar lagu kebangsaan tiap satu jam"
          ],
          1,
          "Kunci B. Nasionalisme di wilayah 3T/perbatasan tumbuh kuat saat negara hadir nyata lewat pelayanan publik, infrastruktur, dan akses ekonomi yang adil, bukan sekadar simbolik atau larangan kaku."
        ),
        mkQ(
          "Dalam sebuah festival budaya internasional, delegasi Indonesia menampilkan tarian tradisional modern yang dikolaborasikan dengan musik kontemporer agar diminati generasi muda dunia. Sikap kebangsaan yang tercermin adalah...",
          [
            "Pengikisan jati diri bangsa akibat pengaruh globalisasi bebas",
            "Diplomasi budaya adaptif tanpa kehilangan akar lokal",
            "Upaya mengganti seluruh kesenian daerah dengan budaya asing",
            "Bentuk chauvinisme halus untuk menguasai panggung internasional",
            "Komersialisasi tradisi yang bertentangan dengan nilai luhur"
          ],
          1,
          "Kunci B. Nasionalisme kultural yang sehat bersifat adaptif dan terbuka: memperkenalkan budaya asli secara kreatif ke dunia internasional tanpa menghilangkan nilai akarnya."
        ),
        mkQ(
          "Organisasi pergerakan nasional pertama yang secara tegas merumuskan tujuan Indonesia merdeka secara politik dan terbuka bagi seluruh golongan tanpa memandang suku atau keturunan adalah...",
          [
            "Budi Utomo yang berfokus pada pendidikan Jawa",
            "Sarekat Dagang Islam yang melindungi pedagang lokal",
            "Indische Partij yang digagas Tiga Serangkai",
            "Jong Java yang menghimpun pelajar sekolah menengah",
            "Taman Siswa yang bergerak di jalur pendidikan rakyat"
          ],
          2,
          "Kunci C. Indische Partij (1912) oleh Douwes Dekker, Cipto Mangunkusumo, dan Suwardi Suryaningrat adalah partai politik pertama yang inklusif lintas golongan dan tegas menuntut kemerdekaan."
        )
      ],

      int: [
        mkQ(
          "Setelah tender selesai dan vendor dinyatakan menang secara sah, vendor mengirim parsel hari raya senilai Rp1,5 juta ke rumah pejabat pembuat komitmen tanpa permintaan apa pun. Langkah yang paling tepat sesuai UU Tipikor adalah...",
          [
            "Tolak atau lapor KPK maksimal 30 hari kerja",
            "Menyimpan parsel karena proses tender sudah resmi selesai",
            "Menyerahkan parsel ke panti asuhan agar tidak dimiliki pribadi",
            "Melapor ke atasan langsung dan menunggu setahun",
            "Mengembalikan sebagian nilainya agar dianggap wajar"
          ],
          0,
          "Kunci A. Gratifikasi yang berhubungan dengan jabatan wajib dilaporkan ke KPK maksimal 30 hari kerja sejak diterima (Pasal 12C UU 20/2001). Jebakan C tetap salah bila tanpa pelaporan resmi."
        ),
        mkQ(
          "Atasan meminta staf mengubah tanggal tanda tangan berita acara pemeriksaan barang agar anggaran tidak hangus di akhir tahun, dan berjanji menanggung seluruh risiko bila ada audit. Sikap berintegritas adalah...",
          [
            "Menurut karena atasan bersedia menanggung risiko",
            "Menyetujui perubahan sambil menyimpan salinan dokumen asli",
            "Menolak tegas sesuai prosedur resmi",
            "Mengubah tanggal hanya pada salinan berkas arsip internal",
            "Menyebarkan memo perintah atasan ke grup publik agar viral"
          ],
          2,
          "Kunci C. Integritas menuntut keberanian menolak manipulasi dokumen meski atas perintah atasan. Jebakan B tetap membuat staf turut serta memalsukan dokumen, sementara E melanggar etika/jalur resmi."
        ),
        mkQ(
          "Perbedaan mendasar antara tindak pidana suap dan gratifikasi menurut regulasi pemberantasan korupsi di Indonesia terletak pada ada tidaknya...",
          [
            "Bentuk barang yang diberikan oleh pihak ketiga",
            "Jabatan penerima di lingkungan instansi pemerintah",
            "Nominal uang di atas Rp10 juta per pemberian",
            "Kesepakatan timbal balik (transaksional) sebelumnya",
            "Keterlibatan pejabat eselon tinggi secara langsung di instansi"
          ],
          3,
          "Kunci D. Suap selalu bersifat transaksional (ada meeting of minds/janji timbal balik), sedangkan gratifikasi bisa diberikan tanpa kesepakatan awal namun tetap terkait jabatan."
        ),
        mkQ(
          "Seorang bendahara menemukan bukti kuitansi perjalanan dinas fiktif yang dibuat rekan dekatnya di satu ruangan. Langkah paling sesuai prinsip integritas dan tata kelola ASN adalah...",
          [
            "Menyimpan bukti tersebut agar hubungan pertemanan tetap rukun",
            "Mengingatkan secara lisan lalu tetap mencairkan dana dinas",
            "Menolak pencairan dan melaporkan lewat jalur resmi",
            "Memotong setengah nilai kuitansi agar tidak mencolok saat audit",
            "Membagikan foto kuitansi ke grup media sosial umum agar viral"
          ],
          2,
          "Kunci C. Integritas menuntut keberanian menolak penyimpangan anggaran negara dan melaporkannya melalui mekanisme resmi (atasan/APIP/WBS), bukan menutupi atau memviralkan."
        ),
        mkQ(
          "Menjelang pilkada, seorang pejabat instansi mengajak pegawai di grup kerja untuk menyukai unggahan kampanye salah satu pasangan calon yang dianggap berjasa pada daerah. Sikap ASN berintegritas adalah...",
          [
            "Menyukai unggahan dari akun cadangan agar tidak terdeteksi",
            "Menjaga netralitas dan tidak mengikuti ajakan tersebut",
            "Ikut menyukai semua pasangan calon agar terlihat seimbang",
            "Keluar dari grup kerja tanpa memberitahu atasan langsung",
            "Menyebarkan tangkapan layar ajakan tersebut ke forum anonim"
          ],
          1,
          "Kunci B. UU ASN 20/2023 dan PP 94/2021 mewajibkan netralitas penuh ASN termasuk di media sosial (tidak memberi like/komentar/dukungan pada paslon). Opsi A dan C tetap melanggar."
        ),
        mkQ(
          "Seorang pegawai melihat mobil dinas kantor dipakai kerabat pejabat untuk wisata keluarga pada akhir pekan. Menurut prinsip integritas dan pengelolaan Barang Milik Negara (BMN), hal tersebut...",
          [
            "Wajar selama bahan bakar dibayar sendiri oleh pemakai",
            "Boleh dilakukan jika pejabat tersebut sedang mengambil cuti",
            "Melanggar aturan karena BMN khusus kepentingan dinas",
            "Diperbolehkan asal tidak menabrak atau merusak kendaraan",
            "Sah apabila telah mendapat persetujuan satpam kantor"
          ],
          2,
          "Kunci C. Barang Milik Negara (kendaraan dinas) hanya boleh digunakan untuk tugas kedinasan. Penggunaan pribadi termasuk penyalahgunaan fasilitas negara."
        )
      ],

      bela: [
        mkQ(
          "Ketika beredar video hoaks yang mengadu domba dua kelompok warga di wilayah kerjanya, wujud bela negara nonfisik paling tepat yang dilakukan seorang ASN adalah...",
          [
            "Menunggu situasi mereda agar tidak ikut terseret",
            "Mengirim pesan balasan keras di kolom komentar",
            "Memviralkan ulang video itu disertai tanda tanya",
            "Verifikasi fakta lalu klarifikasi resmi",
            "Membentuk kelompok ronda daring tanpa koordinasi aparat"
          ],
          3,
          "Kunci D. Bela negara nonfisik saat ini di dunia digital menuntut verifikasi fakta, pelaporan ke kanal resmi/aparat, dan klarifikasi terukur. Jebakan C justru memperluas penyebaran hoaks."
        ),
        mkQ(
          "Seorang guru honorer mengembangkan aplikasi belajar aksara daerah gratis untuk siswa pelosok dan melatih guru lain memakainya. Aktivitas tersebut paling tepat mencerminkan nilai dasar bela negara...",
          [
            "Kesadaran berbangsa lewat profesi",
            "Kemampuan awal bela negara secara fisik dan kemiliteran",
            "Rela berkorban demi kepentingan pribadi dan keluarga",
            "Kepatuhan mutlak pada aturan seragam sekolah",
            "Ketergantungan penuh pada bantuan perangkat asing"
          ],
          0,
          "Kunci A. Bela negara modern (UU 23/2019) dilakukan sesuai profesi masing-masing untuk memperkuat ketahanan pendidikan dan budaya bangsa."
        ),
        mkQ(
          "Tindakan berikut ini yang secara hukum BUKAN merupakan bentuk keikutsertaan warga negara dalam upaya bela negara menurut Pasal 9 ayat (2) UU 3/2002 adalah...",
          [
            "Pendidikan kewarganegaraan",
            "Pelatihan dasar kemiliteran secara wajib bagi warga negara",
            "Pengabdian sebagai prajurit TNI",
            "Pengabdian sesuai profesi",
            "Aksi sweeping pribadi terhadap pelanggar hukum"
          ],
          4,
          "Kunci E. Pasal 9 ayat (2) UU 3/2002 memuat 4 jalur resmi (PKn, Latsarmil, TNI, profesi). Sweeping pribadi adalah main hakim sendiri dan melanggar hukum."
        ),
        mkQ(
          "Saat layanan publik daring instansi mengalami serangan siber yang mengancam kebocoran data kependudukan, bentuk bela negara sesuai profesi bagi pranata komputer ASN adalah...",
          [
            "Mematikan komputer pribadi dan menunggu perintah esok hari",
            "Mengamankan sistem serta melaporkan insiden ke tim CSIRT",
            "Menghapus log akses server agar pimpinan tidak mengetahui celah",
            "Menyebarkan daftar data yang bocor supaya warga waspada sendiri",
            "Menyalahkan vendor perangkat lunak di forum publik sebelum audit"
          ],
          1,
          "Kunci B. Ketahanan siber adalah bagian dari bela negara nonmiliter sesuai profesi: segera lakukan isolasi/mitigasi teknis dan eskalasi ke tim CSIRT/BSSN, bukan menyembunyikan log."
        )
      ],

      pancasila: [
        mkQ(
          "Seorang pengusaha membagi dividen secara transparan, membayar gaji karyawan sesuai UMK tanpa membedakan asal suku, dan menanggung iuran jaminan sosial seluruh pekerja. Perilaku tersebut paling kuat mencerminkan Sila...",
          [
            "Kedua, karena menonjolkan rasa iba personal",
            "Kelima, keadilan proporsional",
            "Ketiga, karena menyatukan seluruh pekerja di berbagai daerah",
            "Keempat, karena selalu diambil lewat voting",
            "Pertama, karena didasari ibadah pribadi pemilik"
          ],
          1,
          "Kunci B. Jebakan klasik TWK: banyak peserta mengira semua kebaikan = Sila 2. Keadilan hak pekerja, gaji layak, dan jaminan sosial adalah esensi Keadilan Sosial (Sila 5)."
        ),
        mkQ(
          "Warga menolak pembangunan jalan tol sebelum dilakukan musyawarah terbuka terkait nilai ganti rugi tanah, lalu tetap mematuhi hasil akhir setelah kesepakatan dicapai secara adil. Urutan nilai sila yang tampak adalah...",
          [
            "Sila 3 lalu Sila 1",
            "Sila 2 lalu Sila 3",
            "Sila 4 lalu Sila 5",
            "Sila 5 lalu Sila 2",
            "Sila 1 lalu Sila 4"
          ],
          2,
          "Kunci C. Musyawarah terbuka = Sila 4; kepatuhan dan keadilan atas nilai ganti rugi = Sila 5."
        ),
        mkQ(
          "Kedudukan Pancasila sebagai sumber dari segala sumber hukum negara secara tegas dinyatakan dalam...",
          [
            "Pasal 1 ayat (3) UUD NRI 1945",
            "Tap MPR Nomor II/MPR/1978",
            "Pasal 2 UU Nomor 12 Tahun 2011",
            "Pasal 36A UUD NRI 1945",
            "Pasal 29 ayat (1) UUD NRI 1945"
          ],
          2,
          "Kunci C. Pasal 2 UU 12/2011 secara eksplisit menyatakan Pancasila merupakan sumber segala sumber hukum negara. Jebakan A hanya mengatur negara hukum, bukan Pancasila sebagai sumber hukum."
        ),
        mkQ(
          "Dalam sebuah musyawarah RT mengenai iuran kebersihan, usulan seorang warga ditolak mayoritas karena dinilai memberatkan keluarga berpenghasilan rendah. Sikap paling sesuai Sila ke-4 Pancasila adalah...",
          [
            "Menerima keputusan bersama dengan lapang dada",
            "Keluar dari rapat dan menolak membayar iuran bulanan berikutnya",
            "Tetap memaksakan usulan dengan menggalang dukungan diam-diam",
            "Menunda rapat tanpa batas waktu sampai usulannya disetujui penuh",
            "Mengadu ke media sosial agar warga lain merasa bersalah"
          ],
          0,
          "Kunci A. Pengamalan Sila ke-4 menuntut penghormatan terhadap hasil musyawarah mufakat dan melaksanakannya dengan itikad baik serta tanggung jawab meski berbeda dari usulan awal."
        )
      ],

      uud: [
        mkQ(
          "Dalam situasi kegentingan memaksa, Presiden menetapkan Perppu yang mengatur sanksi pidana baru. Jika pada masa sidang berikutnya DPR menolak menyetujui Perppu tersebut, akibat hukumnya menurut Pasal 22 ayat (3) UUD NRI 1945 adalah...",
          [
            "Perppu tetap berlaku sementara selama 30 hari",
            "Perppu berubah otomatis menjadi Peraturan Pemerintah",
            "Mahkamah Agung membatalkan Perppu lewat kasasi",
            "Perppu tersebut wajib dicabut",
            "DPR wajib meminta persetujuan MPR lebih dulu"
          ],
          3,
          "Kunci D. Pasal 22 ayat (3) menegaskan: jika tidak mendapat persetujuan DPR, Perppu wajib dicabut. Jebakan A meniru aturan RUU Pasal 20 ayat (5) (30 hari)."
        ),
        mkQ(
          "Berdasarkan Pasal 24C ayat (1) UUD NRI 1945, pengujian peraturan perundang-undangan di bawah undang-undang terhadap undang-undang menjadi kewenangan...",
          [
            "Mahkamah Agung",
            "Mahkamah Konstitusi",
            "Komisi Yudisial",
            "Dewan Perwakilan Rakyat",
            "Badan Pemeriksa Keuangan"
          ],
          0,
          "Kunci A. Jebakan kembar paling sering keluar: UU terhadap UUD → MK (Pasal 24C). Peraturan di bawah UU terhadap UU → MA (Pasal 24A)."
        ),
        mkQ(
          "Hak DPR untuk melakukan penyelidikan terhadap pelaksanaan undang-undang atau kebijakan pemerintah yang penting dan strategis serta diduga bertentangan dengan peraturan disebut hak...",
          [
            "Interpelasi",
            "Angket",
            "Menyatakan pendapat",
            "Imunitas",
            "Budget"
          ],
          1,
          "Kunci B. Interpelasi = meminta keterangan; Angket = menyelidiki dugaan pelanggaran; Menyatakan pendapat = menindaklanjuti hasil interpelasi/angket atau kejadian luar biasa."
        ),
        mkQ(
          "Dalam sistem ketatanegaraan Indonesia pasca-amandemen UUD NRI 1945, pemberian grasi dan rehabilitasi oleh Presiden harus memperhatikan pertimbangan dari...",
          [
            "Dewan Perwakilan Rakyat secara langsung",
            "Mahkamah Konstitusi dalam sidang pleno",
            "Majelis Permusyawaratan Rakyat",
            "Mahkamah Agung",
            "Komisi Yudisial dan Kejaksaan Agung"
          ],
          3,
          "Kunci D. Pasal 14 UUD NRI 1945 membedakan dua pasangan: Grasi & Rehabilitasi = pertimbangan MA (ayat 1); Amnesti & Abolisi = pertimbangan DPR (ayat 2). Trik hafal: GR-MA, AA-DPR."
        ),
        mkQ(
          "Menurut Pasal 23E UUD NRI 1945, hasil pemeriksaan pengelolaan dan tanggung jawab keuangan negara oleh BPK diserahkan kepada lembaga berikut, KECUALI...",
          [
            "Dewan Perwakilan Rakyat",
            "Dewan Perwakilan Daerah",
            "Dewan Perwakilan Rakyat Daerah",
            "Mahkamah Konstitusi",
            "Semua lembaga perwakilan sesuai kewenangannya"
          ],
          3,
          "Kunci D. Pasal 23E ayat (2) UUD 1945 tegas menyebut hasil pemeriksaan BPK diserahkan kepada DPR, DPD, dan DPRD sesuai kewenangannya (bukan Mahkamah Konstitusi)."
        ),
        mkQ(
          "Batas waktu pengesahan RUU yang telah disetujui bersama DPR dan Presiden agar otomatis sah menjadi UU meski tidak ditandatangani Presiden menurut Pasal 20 ayat (5) UUD NRI 1945 adalah...",
          [
            "14 hari kerja sejak sidang paripurna",
            "30 hari sejak RUU disetujui bersama",
            "45 hari kalender sejak diterima sekretariat",
            "60 hari sejak masa reses berakhir",
            "90 hari setelah evaluasi Mahkamah Agung"
          ],
          1,
          "Kunci B. Pasal 20 ayat (5) UUD 1945: apabila dalam waktu 30 hari semenjak RUU disetujui bersama tidak disahkan Presiden, RUU tersebut sah menjadi UU dan wajib diundangkan."
        )
      ],

      nkri: [
        mkQ(
          "Penyerahan urusan pemerintahan oleh pemerintah pusat kepada daerah otonom berdasarkan asas otonomi untuk mengatur dan mengurus sendiri disebut...",
          [
            "Dekonsentrasi",
            "Tugas pembantuan",
            "Sentralisasi fiskal",
            "Desentralisasi",
            "Otonomi khusus penuh"
          ],
          3,
          "Kunci D. Desentralisasi = penyerahan ke daerah otonom; Dekonsentrasi = pelimpahan ke gubernur sebagai wakil pusat; Tugas pembantuan = penugasan pusat ke daerah dengan biaya pusat."
        ),
        mkQ(
          "Menurut UU Nomor 23 Tahun 2014 tentang Pemerintahan Daerah, urusan pemerintahan yang sepenuhnya menjadi kewenangan pemerintah pusat (absolut) adalah...",
          [
            "Pendidikan dasar dan kesehatan masyarakat",
            "Pekerjaan umum dan penataan ruang kota",
            "Moneter, fiskal nasional, dan pertahanan",
            "Pariwisata daerah dan kebudayaan lokal",
            "Lingkungan hidup dan perhubungan antar desa"
          ],
          2,
          "Kunci C. 6 urusan absolut pusat: politik luar negeri, pertahanan, keamanan, yustisi, moneter & fiskal nasional, serta agama."
        ),
        mkQ(
          "Batas wilayah laut teritorial Indonesia yang ditarik sejauh 12 mil laut dari garis pangkal kepulauan diatur dalam...",
          [
            "Deklarasi Djuanda 1957 dan UNCLOS 1982",
            "Perjanjian Renville 1948",
            "Konferensi Meja Bundar 1949",
            "Traktat London 1824",
            "Ordonansi 1939 warisan hukum kolonial Belanda"
          ],
          0,
          "Kunci A. Deklarasi Djuanda (13 Des 1957) menghapus Ordonansi 1939 (3 mil) dan dikukuhkan secara internasional lewat UNCLOS 1982 (UU 17/1985)."
        ),
        mkQ(
          "Sebuah pemerintah daerah menerbitkan peraturan yang mewajibkan seluruh proyek infrastruktur lokal hanya boleh dikerjakan kontraktor asal provinsi tersebut dengan alasan memberdayakan ekonomi daerah. Ditinjau dari prinsip NKRI dan keadilan, kebijakan ini...",
          [
            "Sah karena otonomi daerah memberi wewenang mutlak atas pasar lokal",
            "Keliru karena bertentangan dengan kesatuan ekonomi nasional NKRI",
            "Sah selama disetujui oleh seluruh fraksi DPRD setempat",
            "Keliru hanya jika proyek dibiayai dana pinjaman luar negeri",
            "Sah apabila diterapkan khusus pada proyek bernilai kecil saja"
          ],
          1,
          "Kunci B. Otonomi daerah dijalankan dalam kerangka NKRI (Pasal 18 UUD 1945). Diskriminasi pelaku usaha berdasarkan asal daerah melanggar asas kesatuan ekonomi dan persamaan hak warga negara."
        ),
        mkQ(
          "Seorang panitia pengadaan barang mengetahui adiknya ikut mendaftar sebagai direktur salah satu perusahaan peserta tender. Langkah paling tepat sesuai prinsip integritas ASN adalah...",
          [
            "Tetap menilai secara objektif tanpa memberi tahu ketua panitia",
            "Menyatakan konflik kepentingan dan mengundurkan diri dari panitia",
            "Meminta adiknya mundur diam-diam tanpa melapor ke pimpinan",
            "Tetap ikut menilai tetapi menyerahkan skor perusahaan adiknya ke rekan",
            "Menunda pengumuman pemenang sampai kontrak adiknya dialihkan"
          ],
          1,
          "Kunci B. Integritas menuntut keterbukaan konflik kepentingan sejak awal dan mengundurkan diri dari tim penilai agar keputusan pengadaan bebas bias dan akuntabel."
        ),
        mkQ(
          "Dalam rapat evaluasi, seorang kepala bidang meminta staf menghapus temuan keterlambatan layanan dari laporan publik agar citra instansi tetap baik di media. Sikap ASN berintegritas adalah...",
          [
            "Mengikuti arahan pimpinan demi menjaga nama baik instansi di publik",
            "Menghapus sebagian angka sambil menyimpan catatan asli pribadi",
            "Mempertahankan data riil disertai rencana perbaikan layanan konkret",
            "Menyebarkan draf laporan mentah ke media sosial agar publik tahu",
            "Menolak menandatangani laporan tanpa mengusulkan langkah perbaikan"
          ],
          2,
          "Kunci C. Akuntabilitas publik melarang manipulasi data kinerja. Data riil harus disampaikan jujur lengkap dengan analisis penyebab dan solusi perbaikan."
        ),
        mkQ(
          "Ketika DPR dan Presiden tidak mencapai persetujuan bersama atas suatu rancangan undang-undang, konsekuensi konstitusional menurut Pasal 20 ayat (3) UUD NRI 1945 adalah...",
          [
            "RUU langsung disahkan Presiden lewat peraturan pengganti UU",
            "RUU tidak boleh diajukan lagi pada masa sidang DPR saat itu",
            "RUU otomatis berlaku setelah tiga puluh hari kerja berikutnya",
            "RUU diserahkan kepada Mahkamah Konstitusi untuk diputuskan",
            "RUU wajib disahkan ulang melalui sidang paripurna MPR"
          ],
          1,
          "Kunci B. Pasal 20 ayat (3) UUD 1945: RUU yang tidak mendapat persetujuan bersama tidak boleh diajukan lagi dalam persidangan DPR masa itu."
        ),
        mkQ(
          "Seorang ASN aktif menyebarkan artikel provokatif yang menjelekkan kebijakan pemerintah pusat di akun media sosial publik dengan mencantumkan identitas instansi. Tindakan ini terutama melanggar nilai BerAKHLAK...",
          [
            "Berorientasi Pelayanan",
            "Kompeten",
            "Loyal",
            "Adaptif",
            "Kolaboratif"
          ],
          2,
          "Kunci C. Panduan perilaku Loyal meliputi setia pada NKRI dan pemerintahan yang sah serta menjaga nama baik sesama ASN, pimpinan, instansi, dan negara."
        )
      ],

      bti: [
        mkQ(
          "Dasar hukum yang secara khusus mengakui dan menghormati kesatuan masyarakat hukum adat beserta hak tradisionalnya sepanjang masih hidup dan sesuai prinsip NKRI adalah...",
          [
            "Pasal 18B ayat (2) UUD NRI 1945",
            "Pasal 36B UUD NRI 1945",
            "Pasal 27 ayat (3) UUD NRI Tahun 1945",
            "Pasal 30 ayat (1) UUD NRI 1945",
            "Pasal 33 ayat (3) UUD NRI 1945"
          ],
          0,
          "Kunci A. Jebakan klasik: Pasal 18B ayat (2) mengatur masyarakat hukum adat; Pasal 36B lagu kebangsaan; Pasal 27(3) & 30(1) bela negara."
        ),
        mkQ(
          "Di sebuah kantor pelayanan publik yang beragam latar belakang agama dan suku, panitia acara menyusun jadwal rapat besar tepat pada jam ibadah utama salah satu agama padahal hari lain masih longgar. Tindakan terbaik sesuai Bhinneka Tunggal Ika adalah...",
          [
            "Tetap memakai jadwal awal agar tidak terkesan memihak minoritas",
            "Mengatur ulang jam rapat agar seluruh pegawai dapat ikut",
            "Meminta pegawai yang beribadah izin tidak usah mengikuti rapat",
            "Membatalkan rapat evaluasi tahunan sampai bulan depan",
            "Memisahkan ruang rapat berdasarkan kelompok agama pegawai"
          ],
          1,
          "Kunci B. Moderasi dan kebinekaan menuntut penyesuaian jadwal yang inklusif saat opsi waktu tersedia, sehingga hak beribadah dan partisipasi kerja sama-sama terjaga."
        ),
        mkQ(
          "Sebuah perumahan mayoritas menolak pembangunan rumah ibadah kelompok minoritas meskipun seluruh izin administratif sudah lengkap sesuai aturan. Sikap paling selaras dengan Bhinneka Tunggal Ika adalah...",
          [
            "Menghormati penolakan demi menjaga ketenangan warga mayoritas",
            "Melindungi hak hukum lewat dialog",
            "Mengimbau kelompok minoritas melaksanakan ibadah secara tertutup untuk meredam gejolak",
            "Menyerahkan keputusan akhir pada voting RT semata",
            "Menutup seluruh fasilitas ibadah lain di perumahan"
          ],
          1,
          "Kunci B. Hak beragama dijamin Pasal 29 ayat (2) UUD 1945 dan tidak boleh dibatalkan oleh suara mayoritas RT bila persyaratan hukum telah terpenuhi."
        ),
        mkQ(
          "Makna semboyan 'Tan Hana Dharma Mangrwa' dalam kitab Sutasoma karya Mpu Tantular yang melandasi Bhinneka Tunggal Ika adalah...",
          [
            "Satu bangsa harus menghapus seluruh perbedaan",
            "Mayoritas berhak menentukan kebenaran bersama",
            "Tidak ada kebenaran yang mendua",
            "Perbedaan budaya hanya boleh diakui di tingkat desa adat",
            "Kesatuan wilayah hanya tercapai dengan kekerasan"
          ],
          2,
          "Kunci C. Bhinneka Tunggal Ika, Tan Hana Dharma Mangrwa artinya berbeda-beda tetapi tetap satu, tidak ada kebenaran/pengabdian yang mendua."
        )
      ],

      bhs: [
        mkQ(
          "Manakah di antara kalimat berikut yang paling EFEKTIF menurut kaidah EYD V dan tata kalimat baku Bahasa Indonesia?",
          [
            "Para hadirin sekalian dimohon untuk berdiri.",
            "Bagi peserta yang terlambat tidak diperbolehkan masuk.",
            "Rapat itu membahas mengenai rencana anggaran baru.",
            "Walaupun hujan deras, namun panitia tetap hadir.",
            "Peserta terlambat dilarang masuk ruang ujian."
          ],
          4,
          "Kunci E. A pleonasme (para + sekalian); B tanpa subjek karena kata 'Bagi'; C mubazir 'membahas mengenai'; D konjungsi ganda (walaupun... namun)."
        ),
        mkQ(
          "Penulisan gabungan kata dan imbuhan yang seluruhnya BAKU menurut EYD V adalah...",
          [
            "bertanggung jawab, pascasarjana, di luar",
            "bertanggungjawab, pasca sarjana, diluar",
            "bertanggung jawab, pasca sarjana, diluar",
            "tanggungjawab, pascasarjana, di luar",
            "pertanggung jawaban, pascasarjana, di luar"
          ],
          0,
          "Kunci A. 'Tanggung jawab' dipisah jika tanpa konfiks; bentuk terikat 'pasca-' dirangkai ('pascasarjana'); kata depan 'di' pada tempat dipisah ('di luar')."
        ),
        mkQ(
          "Dalam paragraf berikut: 'Sistem layanan digital memangkas antrean panjang. Hal ini terlihat dari penurunan waktu tunggu dari 45 menit menjadi 12 menit. Warga pun merasa lebih puas.' Gagasan utama paragraf tersebut terletak pada...",
          [
            "Kalimat kedua karena memuat angka statistik",
            "Kalimat pertama karena bersifat umum",
            "Kalimat ketiga sebagai kesimpulan akhir",
            "Gabungan kalimat kedua dan ketiga saja",
            "Tersirat di luar ketiga kalimat tersebut"
          ],
          1,
          "Kunci B. Paragraf deduktif: kalimat pertama adalah gagasan utama, sedangkan kalimat kedua & ketiga merupakan bukti penjelas."
        ),
        mkQ(
          "Manakah deretan kata berikut yang seluruhnya merupakan bentuk BAKU menurut KBBI dan EYD V?",
          [
            "apotek, praktik, sistem, analisis",
            "apotik, praktek, sistim, analisa",
            "apotek, praktek, sistem, analisa",
            "apotik, praktik, sistem, analisis",
            "apotek, praktik, sistim, analisis"
          ],
          0,
          "Kunci A. Bentuk baku KBBI: apotek (bukan apotik), praktik (bukan praktek), sistem (bukan sistim), analisis (bukan analisa)."
        ),
        mkQ(
          "Penggunaan tanda baca koma (,) yang TEPAT sesuai EYD V terdapat pada kalimat...",
          [
            "Meskipun hujan deras panitia, tetap membuka loket ujian.",
            "Oleh karena itu, seluruh peserta wajib hadir tepat waktu.",
            "Peserta membawa kartu ujian, KTP dan, pensil kayu.",
            "Kepala dinas mengatakan, bahwa layanan dibuka pukul delapan.",
            "Rapat evaluasi dilaksanakan di, ruang aula lantai dua."
          ],
          1,
          "Kunci B. Ungkapan penghubung antarkalimat seperti 'Oleh karena itu,' wajib diikuti tanda koma. Sebelum 'bahwa' (D) tidak memakai koma."
        ),
        mkQ(
          "Kalimat berikut yang TIDAK mengandung kesalahan pleonasme (pemborosan kata) adalah...",
          [
            "Para tamu undangan sekalian dipersilakan duduk kembali di aula.",
            "Gedung layanan baru itu naik ke atas hingga lima lantai.",
            "Seluruh berkas pelamar wajib diunggah sebelum pukul 17.00.",
            "Ia hanya membutuhkan waktu singkat saja untuk melapor.",
            "Kedua belah pihak saling berjabat tangan satu sama lain."
          ],
          2,
          "Kunci C. Opsi A (para+sekalian), B (naik+ke atas), D (hanya+saja), dan E (saling+satu sama lain) semuanya mengandung pemborosan makna."
        )
      ],

      /* ===================== TKP (6 × 3 = 18 soal) ===================== */
      pel: [
        mkQ(
          "Dua menit sebelum loket tutup, seorang ibu membawa berkas yang kurang satu fotokopi KTP padahal ia menempuh perjalanan dua jam dari desa terpencil. Antrean tersisa tiga orang. Tindakan paling tepat Anda adalah...",
          [
            "Menolak tegas karena waktu layanan loket segera habis",
            "Menyuruhnya pulang dan kembali besok pagi lebih awal",
            "Bantu fotokopi lalu proses sebelum tutup",
            "Menerima berkas tanpa fotokopi KTP sebagai pengecualian khusus",
            "Menyarankannya mencari fotokopi sendiri lalu antre lagi besok pagi"
          ],
          2,
          "Kunci C (skor 5). Solutif, empatik, dan tetap patuh prosedur (berkas lengkap). D salah karena melanggar syarat dokumen; A/B/E kaku dan kurang berorientasi pelayanan."
        ),
        mkQ(
          "Seorang warga penyandang tunarungu datang ke loket layanan kependudukan dan kesulitan memahami penjelasan lisan petugas. Langkah pelayanan publik paling tepat (skor 5) adalah...",
          [
            "Meminta warga tersebut membawa pendamping keluarga besok",
            "Gunakan tulisan jelas atau panduan visual secara sabar",
            "Menunjuk papan pengumuman di dinding agar dibaca sendiri",
            "Berbicara lebih keras agar warga tersebut bisa mendengar",
            "Meminta rekan lain menggantikan tugas loket sementara"
          ],
          1,
          "Kunci B (skor 5). Pelayanan publik inklusif: segera adaptasi cara komunikasi memakai teks tertulis/visual yang jelas dengan sikap ramah tanpa menyuruh pulang."
        ),
        mkQ(
          "Anda diminta menyusun ringkasan kebijakan publik menggunakan bantuan AI generatif, tetapi draf yang dihasilkan AI memuat kutipan pasal UU yang ternyata tidak ada. Tindakan paling tepat (skor 5) adalah...",
          [
            "Tetap memakai draf AI karena bahasanya sudah sangat rapi",
            "Verifikasi seluruh pasal ke naskah UU resmi lalu revisi",
            "Menghapus semua rujukan pasal tanpa mengecek aturan asli",
            "Mengirim draf mentah ke atasan agar atasan yang mengoreksi",
            "Menyalahkan aplikasi AI di laporan akhir kegiatan tim"
          ],
          1,
          "Kunci B (skor 5). Isu ASN 2026 (TIK & Profesionalisme): AI hanyalah alat bantu; ASN wajib memverifikasi keakuratan data/hukum ke sumber resmi sebelum digunakan."
        ),
        mkQ(
          "Rekan kerja mengunggah dokumen berisi NIK dan nomor telepon pemohon layanan ke layanan AI publik gratis agar cepat dirapikan tabelnya. Sikap terbaik Anda sesuai UU PDP adalah...",
          [
            "Membiarkannya karena dokumen hanya dipakai untuk keperluan kerja",
            "Ingatkan risiko kebocoran data, minta hapus & pakai alat resmi",
            "Ikut memakai cara yang sama supaya pekerjaan lebih cepat",
            "Melaporkan langsung ke media massa agar jadi pelajaran",
            "Meminta rekan menyamarkan nama depan saja tanpa hapus NIK"
          ],
          1,
          "Kunci B (skor 5). UU PDP 27/2022 melarang pengunggahan data pribadi warga (NIK, nomor HP) ke platform pihak ketiga tidak resmi. Edukasi langsung dan arahkan ke perangkat resmi."
        ),
        mkQ(
          "Layanan pengaduan daring instansi Anda mendapat ulasan bintang satu yang viral karena kesalahan miskomunikasi jadwal. Sebagai admin layanan, langkah terbaik Anda adalah...",
          [
            "Menghapus ulasan warga tersebut agar reputasi tetap bersih",
            "Tanggapi sopan, klarifikasi jadwal, dan tindak lanjuti keluhan",
            "Membalas dengan nada tegas bahwa warga kurang teliti membaca info",
            "Mengabaikan komentar viral sampai ramai sendiri mereda",
            "Menonaktifkan kolom ulasan publik selama satu bulan penuh"
          ],
          1,
          "Kunci B (skor 5). Pelayanan publik responsif: akui kendala komunikasi secara santun, berikan klarifikasi jelas, dan pastikan kebutuhan warga terselesaikan."
        ),
        mkQ(
          "Saat antrean layanan sedang padat, seorang kenalan lama datang langsung ke samping meja Anda dan meminta berkasnya didahulukan karena terburu-buru. Sikap paling tepat adalah...",
          [
            "Mendahulukannya diam-diam agar tidak terlihat warga lain",
            "Sapa ramah lalu arahkan mengambil nomor antrean sesuai aturan",
            "Memproses berkasnya saat jam istirahat tanpa mencatat antrean",
            "Menegurnya keras di depan umum agar warga lain terkesan",
            "Meminta rekan sebelah meja memproses berkas kenalan itu"
          ],
          1,
          "Kunci B (skor 5). Keadilan layanan dan integritas: tetap ramah secara personal namun tegas menjalankan sistem antrean tanpa privilese."
        ),
        mkQ(
          "Seorang warga marah-marah dan merekam Anda di loket karena mengira berkasnya sengaja diperlambat, padahal keterlambatan terjadi akibat gangguan jaringan pusat. Respons terbaik Anda adalah...",
          [
            "Memintanya menghapus rekaman sebelum berkas dilayani",
            "Menjelaskan kendala jaringan secara tenang beserta estimasi waktu",
            "Menjelaskan dengan nada tinggi agar warga lain memahami duduk perkara",
            "Menunda layanan sementara hingga suasana di depan loket lebih tenang",
            "Mengalihkan warga tersebut ke loket sebelah agar ditangani rekan lain"
          ],
          1,
          "Kunci B (skor 5). Mengendalikan emosi, transparan soal kendala sistem, dan memberi kepastian waktu layanan. A memicu konflik baru meski aturan memang bisa dijelaskan belakangan."
        ),
        mkQ(
          "Anda menemukan warga lansia bingung mengisi formulir digital di mesin antrean, sedangkan loket Anda masih memiliki antrean normal. Sikap Anda yang paling tepat adalah...",
          [
            "Mengabaikan karena ada petugas satpam di dekat pintu",
            "Memintanya menonton video tutorial di layar mesin",
            "Mengarahkan ke kursi tunggu sampai antrean benar-benar kosong",
            "Minta bantuan rekan tanpa ganggu antrean",
            "Meninggalkan loket 20 menit untuk mengisikan seluruh data pribadinya"
          ],
          3,
          "Kunci D (skor 5). Responsif membantu kelompok rentan sekaligus menjaga alur layanan bagi antrean lain. Jebakan E terlihat baik tapi mengganggu seluruh antrean."
        )
      ],

      jej: [
        mkQ(
          "Anda ditugaskan menjadi ketua tim lintas bidang untuk menyelesaikan laporan strategis dalam 5 hari. Dua anggota dari bidang lain menolak hadir rapat karena merasa bukan tugas utamanya. Langkah terbaik Anda adalah...",
          [
            "Mengerjakan seluruh bagian mereka sendirian agar cepat selesai",
            "Melaporkan keduanya langsung ke inspektorat hari itu juga",
            "Menghapus bagian mereka dari laporan akhir tim",
            "Menunggu mereka berubah pikiran sambil menunda rapat",
            "Koordinasi pimpinan untuk samakan prioritas"
          ],
          4,
          "Kunci E (skor 5). Membangun jejaring kerja lintas unit lewat keselarasan tugas & koordinasi pimpinan terkait. Jebakan A tampak rajin tapi gagal membangun kolaborasi tim."
        ),
        mkQ(
          "Rekan satu tim baru selalu terlambat mengirim data yang dibutuhkan tim lain, namun ia sebenarnya sangat teliti saat bekerja. Tindakan Anda yang paling membangun adalah...",
          [
            "Mengambil alih seluruh tugasnya tanpa memberi tahu",
            "Menyindirnya dalam grup chat besar agar sadar diri",
            "Bicara empat mata, atur tenggat jelas",
            "Membiarkannya agar mendapat teguran resmi dari atasan langsung",
            "Mengirim laporan tidak lengkap ke atasan agar terlihat cepat"
          ],
          2,
          "Kunci C (skor 5). Komunikasi asertif empat mata, solutif terhadap hambatan, dan menjaga akuntabilitas tim."
        ),
        mkQ(
          "Dua vendor mitra kerja berbeda pendapat mengenai spesifikasi teknis di tengah pelaksanaan kegiatan. Sebagai ASN penghubung, sikap paling tepat Anda adalah...",
          [
            "Memfasilitasi rapat bersama dengan acuan kontrak resmi",
            "Memihak vendor yang sudah lama bekerja sama dengan kantor",
            "Meminta keduanya berdebat sendiri sampai menemukan solusi",
            "Menghentikan kegiatan tanpa pemberitahuan tertulis",
            "Menyetujui usulan keduanya meski saling bertentangan"
          ],
          0,
          "Kunci A (skor 5). Netral, berbasis dokumen kontrak, dan menjaga hubungan kemitraan profesional."
        )
      ],

      sos: [
        mkQ(
          "Anda ditempatkan di daerah baru yang mayoritas warganya menggunakan bahasa lokal dan memiliki tradisi gotong royong akhir pekan. Sebagai ASN pendatang, sikap paling tepat adalah...",
          [
            "Tetap memakai bahasa Indonesia kaku di semua acara santai",
            "Menghindari kegiatan kampung karena lelah bekerja di kantor",
            "Ikut gotong royong dan belajar sapaan dasar lokal",
            "Mengkritik tradisi lokal yang dianggap tidak efisien",
            "Hanya bergaul dengan sesama rekan pendatang dari kota asal"
          ],
          2,
          "Kunci C (skor 5). Adaptif terhadap budaya lokal dan aktif membangun harmoni sosial tanpa kehilangan jati diri ASN."
        ),
        mkQ(
          "Di kantor, rekan berbeda agama sedang menjalani ibadah hari raya dan meminta penyesuaian jam istirahat singkat, sementara beban pekerjaan sedang tinggi. Respons terbaik Anda adalah...",
          [
            "Menolak karena aturan jam kerja harus seragam tanpa kecuali",
            "Mengizinkan penuh tanpa membagi tugas mendesak yang ada",
            "Membiarkannya mengatur sendiri sambil menggerutu di belakang",
            "Menyuruhnya mengambil cuti penuh walau hanya butuh satu jam",
            "Atur pergantian agar ibadah & layanan jalan"
          ],
          4,
          "Kunci E (skor 5). Toleransi nyata yang tetap menjaga target kerja dan pelayanan publik."
        ),
        mkQ(
          "Saat rapat desa, dua kubu warga saling menyalahkan soal lokasi pembangunan posyandu hingga suasana memanas. Sikap sosial budaya paling tepat Anda adalah...",
          [
            "Memilih lokasi terdekat rumah kepala desa agar cepat",
            "Dengar kedua kubu, cari titik temu data",
            "Menunda rapat panjang tanpa kepastian jadwal pertemuan berikutnya",
            "Meninggalkan ruangan sampai warga tenang sendiri",
            "Mengikuti suara kelompok yang paling keras berteriak"
          ],
          1,
          "Kunci B (skor 5). Menjadi penengah yang adil, empatik, dan objektif berbasis data aksesibilitas warga."
        )
      ],

      tik: [
        mkQ(
          "Anda menerima email tampak resmi dari 'Admin Kepegawaian' yang meminta Anda segera mengklik tautan dan mengisi NIP serta kata sandi portal ASN untuk pembaruan data. Tindakan paling aman adalah...",
          [
            "Segera mengisi agar data kepegawaian tidak terblokir",
            "Meneruskan email tersebut ke grup kantor agar ikut mengisi",
            "Membalas email menanyakan apakah benar dari kantor",
            "Verifikasi kanal resmi, lapor tim TI",
            "Menghapus email tersebut tanpa memberi tahu pegawai lain di kantor"
          ],
          3,
          "Kunci D (skor 5). Phishing tidak cukup hanya dihapus diam-diam, verifikasi lewat kanal resmi dan lapor tim TI agar pegawai lain terlindungi."
        ),
        mkQ(
          "Kantor baru menerapkan aplikasi arsip cloud menggantikan tumpukan map fisik. Rekan senior tampak kewalahan dan tetap ingin mencetak semua berkas. Sikap terbaik Anda adalah...",
          [
            "Menghormati pilihannya untuk tetap memakai arsip cetak sementara",
            "Membantu mengunggah versi digitalnya sendiri tanpa merepotkan beliau",
            "Melaporkan kepada atasan bahwa transisi arsip digital belum merata",
            "Menyarankannya mempelajari fitur aplikasi lewat buku panduan kantor",
            "Membimbingnya secara bertahap dengan panduan ringkas yang praktis"
          ],
          4,
          "Kunci E (skor 5). Kolaboratif mendorong adopsi TIK lintas generasi tanpa merendahkan rekan senior."
        ),
        mkQ(
          "Dalam upaya mempercepat rekap data bulanan yang biasanya memakan waktu dua hari secara manual, langkah paling tepat yang menunjukkan literasi TIK adalah...",
          [
            "Tetap memakai cara manual karena sudah terbiasa bertahun-tahun",
            "Pakai template otomatis yang teruji",
            "Mengunggah data rahasia kantor ke situs publik yang tidak resmi",
            "Menyuruh peserta magang mengetik ulang seluruh data malam hari",
            "Menghapus sebagian kolom agar proses rekap selesai cepat"
          ],
          1,
          "Kunci B (skor 5). Memanfaatkan otomasi yang aman dan akurat. Jebakan C sangat berbahaya karena membocorkan data rahasia instansi."
        )
      ],

      prof: [
        mkQ(
          "Pimpinan meminta Anda memprioritaskan dua tugas sekaligus yang sama-sama mendesak, sementara Anda tidak mungkin menyelesaikan keduanya sempurna dalam dua jam. Langkah profesional terbaik adalah...",
          [
            "Mengerjakan keduanya tergesa-gesa meski banyak salah ketik",
            "Memilih salah satu secara acak tanpa memberi tahu atasan",
            "Menolak kedua tugas karena waktu terlalu sempit",
            "Konfirmasi prioritas dan estimasi waktu",
            "Menyerahkan semua tugas tersebut kepada rekan baru yang belum dilatih"
          ],
          3,
          "Kunci D (skor 5). Profesionalisme mencakup komunikasi ekspektasi, penentuan prioritas jelas, dan menjaga mutu hasil kerja."
        ),
        mkQ(
          "Anda menyadari ada kesalahan perhitungan kecil pada laporan yang sudah telanjur dikirimkan ke pimpinan kemarin. Sikap paling bertanggung jawab adalah...",
          [
            "Menyiapkan catatan koreksi mandiri bila nanti ditanyakan saat rapat",
            "Segera melapor kepada pimpinan dan mengirim versi revisi yang akurat",
            "Memperbarui berkas di server bersama tanpa mengirim pemberitahuan ulang",
            "Meminta rekan pemasok data mentah mengklarifikasi angka tersebut dulu",
            "Menunggu hasil pemeriksaan pimpinan sebelum mengajukan perbaikan berkas"
          ],
          1,
          "Kunci B (skor 5). Transparan, berani bertanggung jawab, dan proaktif memberi solusi perbaikan sebelum kesalahan membesar."
        ),
        mkQ(
          "Di tengah rutinitas pekerjaan yang stabil, tersedia pelatihan daring gratis tentang analisis data kebijakan di luar jam sibuk kantor. Sikap profesional Anda adalah...",
          [
            "Ikut di luar jam sibuk kantor",
            "Melewatkannya karena merasa kemampuan saat ini sudah sangat cukup",
            "Mengikuti saat jam layanan hingga antrean warga tertunda",
            "Mendaftar saja demi sertifikat tanpa benar-benar belajar",
            "Menunggu diperintah tertulis oleh pimpinan terlebih dahulu"
          ],
          0,
          "Kunci A (skor 5). Berinisiatif meningkatkan kompetensi berkelanjutan tanpa mengganggu tugas utama."
        )
      ],

      anti: [
        mkQ(
          "Di grup pesan lintas alumni kantor, seorang anggota rutin membagikan potongan video bernuansa kebencian terhadap suku tertentu dan mengajak memboikot pegawai dari daerah itu. Tindakan terbaik Anda adalah...",
          [
            "Menyimpan diam-diam karena malas berdebat dengan teman lama",
            "Membalas dengan hinaan serupa terhadap kelompoknya",
            "Menyebarkan ulang ke grup lain untuk menanyakan pendapat",
            "Tegur santun lalu lapor berwenang",
            "Langsung keluar dari grup tanpa memberikan pesan klarifikasi apa pun"
          ],
          3,
          "Kunci D (skor 5). Anti-radikalisme menuntut sikap tegas namun proporsional: tidak menyulut konflik, tidak diam membiarkan provokasi, dan melapor lewat jalur berwenang."
        ),
        mkQ(
          "Seorang rekan kerja menolak mengikuti upacara bendera dan menghormati lambang negara dengan alasan keyakinan pribadi. Sebagai sesama ASN, langkah paling tepat Anda adalah...",
          [
            "Mengucilkannya dari seluruh kegiatan makan siang kantor",
            "Memaklumi sepenuhnya karena itu urusan pribadi belaka",
            "Diskusi tenang, koordinasi BKPSDM",
            "Menyebarkan fotonya saat tidak ikut upacara ke media sosial pribadi",
            "Memaksanya ikut secara fisik di depan seluruh pegawai"
          ],
          2,
          "Kunci C (skor 5). ASN terikat sumpah setia pada Pancasila, UUD 1945, NKRI, dan Bhinneka Tunggal Ika. Pendekatan dialogis dan pelaporan ke pembina kepegawaian adalah jalur resmi."
        ),
        mkQ(
          "Ketika melihat poster ajakan demonstrasi anarkis yang mengatasnamakan instansi pemerintah ditempel di papan pengumuman umum, sikap Anda yang paling tepat adalah...",
          [
            "Mengambil foto untuk status media sosial pribadi",
            "Melapor kepada keamanan/atasan agar ditertibkan resmi",
            "Membiarkannya karena bukan di dalam ruang kerja Anda",
            "Mencoret-coret poster dengan kalimat balasan emosional",
            "Membagikan fotonya ke grup keluarga besar"
          ],
          1,
          "Kunci B (skor 5). Cepat melapor ke pihak berwenang mencegah penyalahgunaan nama instansi dan menjaga ketertiban umum tanpa bertindak di luar prosedur."
        ),
        mkQ(
          "Aplikasi layanan perizinan daring mendadak error saat antrean pemohon menumpuk di loket, sementara sebagian warga sudah datang dari desa jauh. Langkah terbaik Anda adalah...",
          [
            "Meminta seluruh warga pulang sampai sistem pulih esok hari",
            "Catat berkas manual, lapor tim TI, kabari warga",
            "Menunggu teknisi datang tanpa memberi kepastian kepada warga",
            "Menyalahkan penyedia aplikasi di depan para pemohon layanan",
            "Hanya melayani pemohon yang membawa berkas dari kota terdekat"
          ],
          1,
          "Kunci B (skor 5). Pelayanan publik + TIK menuntut solusi darurat yang tetap melayani warga (pencatatan manual sementara), eskalasi cepat ke tim TI, dan komunikasi transparan."
        ),
        mkQ(
          "Rekan satu divisi sering terlambat menyerahkan bagian datanya sehingga jadwal laporan mingguan tim selalu mepet tenggat. Sikap paling tepat Anda adalah...",
          [
            "Mengerjakan bagiannya diam-diam setiap pekan agar cepat beres",
            "Ajak diskusi cari kendala dan sepakati tenggat bantu",
            "Langsung melaporkan keterlambatannya ke pimpinan tanpa bicara dulu",
            "Menegurnya dengan nada tinggi di grup kerja seluruh kantor",
            "Membiarkan laporan terlambat supaya ia sadar akan kesalahannya"
          ],
          1,
          "Kunci B (skor 5). Jejaring kerja dan profesionalisme mengedepankan komunikasi konstruktif untuk menemukan akar kendala dan menyepakati alur kerja bersama."
        ),
        mkQ(
          "Saat Anda sedang mengejar tenggat laporan penting, seorang warga lansia tampak kebingungan membaca formulir pengajuan di ruang tunggu. Tindakan paling tepat Anda adalah...",
          [
            "Tetap fokus di meja karena membantu formulir bukan tugas pokok",
            "Bantu jelaskan singkat atau arahkan ke petugas loket",
            "Menyuruhnya meminta bantuan warga lain yang sedang mengantre",
            "Meninggalkan laporan seharian penuh untuk mengurus berkasnya",
            "Memberikan brosur aturan tebal agar dibaca sendiri di rumah"
          ],
          1,
          "Kunci B (skor 5). Responsif membantu warga rentan dengan cara yang proporsional (pandu singkat atau sambungkan ke petugas loket) tanpa mengorbankan tanggung jawab utama."
        ),
        mkQ(
          "Anda menerima tautan pembaruan data kepegawaian yang dikirim lewat nomor asing dengan ancaman akun diblokir dalam 2 jam. Langkah terbaik Anda adalah...",
          [
            "Segera mengisi NIP dan kata sandi agar akun tidak diblokir",
            "Abaikan tautan, konfirmasi ke tim TI resmi instansi",
            "Meneruskan tautan ke grup pegawai agar teman lain ikut cek",
            "Membalas pesan dengan menanyakan identitas lengkap pengirim",
            "Membuka tautan dari ponsel pribadi untuk melihat tampilannya"
          ],
          1,
          "Kunci B (skor 5). Literasi keamanan digital (TIK): waspada phishing bermodus urgensi, jangan klik tautan asing, dan selalu verifikasi melalui kanal resmi tim TI."
        ),
        mkQ(
          "Dalam rapat penyusunan program kerja, usulan Anda ditolak mayoritas peserta dan rapat memilih konsep milik rekan lain yang lebih efisien. Sikap Anda adalah...",
          [
            "Menarik diri dari kepanitiaan karena ide tidak dipakai",
            "Terima keputusan rapat dan dukung pelaksanaannya penuh",
            "Menjalankan tugas seadanya sambil menunggu program itu gagal",
            "Mengajak beberapa rekan dekat untuk menolak hasil rapat",
            "Meminta pimpinan membatalkan keputusan rapat secara sepihak"
          ],
          1,
          "Kunci B (skor 5). Profesionalisme & kolaborasi menuntut kedewasaan menerima keputusan bersama dan berkomitmen penuh menyukseskan target tim."
        ),
        mkQ(
          "Seorang warga memprotes keras karena berkasnya ditolak sistem daring, padahal setelah dicek ia hanya salah mengunggah format lampiran. Sikap pelayanan terbaik Anda adalah...",
          [
            "Meminta warga membaca ulang panduan sendiri di situs web",
            "Dengarkan keluhan, tunjukkan cara unggah yang benar",
            "Menyampaikan bahwa kesalahan unggah sepenuhnya tanggung jawab pemohon",
            "Meminta warga datang kembali pekan depan saat antrean sepi",
            "Menyuruh warga meminta bantuan calo di luar kantor layanan"
          ],
          1,
          "Kunci B (skor 5). Pelayanan publik berorientasi solusi: tetap tenang mendengar keluhan lalu membantu langsung menunjukkan langkah perbaikan sesuai prosedur."
        ),
        mkQ(
          "Atasan menugaskan Anda mengelola data sensitif penerima bantuan sosial yang masih dalam tahap verifikasi. Seorang jurnalis meminta bocoran daftar nama sebelum diumumkan resmi. Tindakan Anda adalah...",
          [
            "Memberikan sebagian nama dengan syarat tidak disebut sumbernya",
            "Tolak sopan, arahkan ke saluran humas setelah resmi",
            "Mengirim daftar lengkap karena menyangkut kepentingan informasi publik",
            "Meminta izin rekan satu meja untuk membagikan draf data",
            "Mengunggah draf sementara ke akun pribadi agar lebih transparan"
          ],
          1,
          "Kunci B (skor 5). Data pribadi yang belum final wajib dijaga kerahasiaannya (UU PDP & nilai Loyal/TIK), sambil tetap santun mengarahkan ke kanal humas resmi."
        ),
        mkQ(
          "Di unit kerja baru, Anda mendapati kebiasaan lama pencatatan berkas masih manual sehingga pencarian dokumen sering memakan waktu lama. Langkah adaptif terbaik Anda adalah...",
          [
            "Mengikuti cara lama sepenuhnya agar tidak menyinggung senior",
            "Susun usulan alur digital sederhana dan uji bertahap",
            "Langsung menghapus semua buku catatan manual tanpa koordinasi",
            "Mengeluhkan cara kerja unit tersebut di grup pesan lintas dinas",
            "Mengerjakan arsip sendiri secara digital tanpa berbagi ke tim"
          ],
          1,
          "Kunci B (skor 5). Nilai Adaptif & Kolaboratif: membawa inovasi digital secara terukur, komunikatif, dan bertahap bersama tim."
        ),
        mkQ(
          "Pemerintah menetapkan kebijakan pembatasan ekspor bahan mentah agar diolah di dalam negeri terlebih dahulu guna meningkatkan nilai tambah ekonomi rakyat. Kebijakan ini paling erat mencerminkan...",
          [
            "Pasal 33 ayat (3) UUD 1945 dan sila kelima Pancasila",
            "Pasal 28E ayat (1) UUD 1945 dan sila pertama Pancasila",
            "Pasal 30 ayat (1) UUD 1945 dan sila kedua Pancasila",
            "Pasal 27 ayat (1) UUD 1945 dan sila keempat Pancasila",
            "Pasal 31 ayat (2) UUD 1945 dan sila ketiga Pancasila"
          ],
          0,
          "Kunci A. Pengelolaan sumber daya alam untuk sebesar-besar kemakmuran rakyat diatur Pasal 33 ayat (3) UUD 1945 dan selaras dengan keadilan sosial (sila ke-5)."
        ),
        mkQ(
          "Ketika muncul perbedaan pendapat tajam antarwarga mengenai lokasi pembangunan fasilitas umum desa, pendekatan yang paling mencerminkan sila keempat Pancasila adalah...",
          [
            "Menyerahkan keputusan penuh kepada donatur terbesar proyek",
            "Menggelar musyawarah terbuka dengan data manfaat demi mufakat",
            "Memilih lokasi dekat rumah tokoh yang paling berpengaruh",
            "Langsung membatalkan pembangunan agar tidak ada perdebatan",
            "Menentukan lokasi secara tertutup tanpa melibatkan perwakilan warga"
          ],
          1,
          "Kunci B. Sila keempat mengutamakan musyawarah yang partisipatif dan berbasis data untuk mencapai mufakat demi kepentingan bersama."
        ),
        mkQ(
          "Saat sistem antrean daring loket pelayanan mendadak macet di jam sibuk sementara warga mulai gelisah, tindakan TKP paling tepat (skor 5) adalah...",
          [
            "Menutup loket sementara sampai teknisi selesai memperbaiki server",
            "Informasikan kendala, alihkan manual tertib, lapor IT",
            "Meminta warga pulang dulu dan mendaftar ulang besok pagi",
            "Tetap diam di meja kerja menunggu sistem pulih sendiri",
            "Menyalahkan bagian IT di depan warga agar mereka maklum"
          ],
          1,
          "Kunci B (skor 5). Trik TKP Pelayanan Publik: pilih opsi yang transparan ke warga, langsung memberi solusi darurat (manual tertib), sekaligus eskalasi ke tim teknis tanpa saling menyalahkan."
        ),
        mkQ(
          "Anda mendapat tawaran kerja sama lintas dinas untuk proyek percepatan layanan warga, tetapi jadwalnya berdekatan dengan tenggat laporan rutin Anda. Sikap jejaring kerja paling tepat adalah...",
          [
            "Menolak kerja sama agar fokus penuh pada laporan rutin saja",
            "Terima tugas, atur prioritas jadwal, dan koordinasi tim",
            "Menerima proyek lalu menunda laporan rutin tanpa izin atasan",
            "Menyerahkan seluruh laporan rutin kepada pegawai magang baru",
            "Menunggu dinas lain membatalkan proyek karena jadwal padat"
          ],
          1,
          "Kunci B (skor 5). Trik TKP Jejaring Kerja: selalu utamakan kolaborasi produktif yang terencana (atur prioritas & koordinasi atasan/tim), bukan menolak mentah-mentah atau mengorbankan tugas utama."
        ),
        mkQ(
          "Di grup pesan instansi, seorang rekan membagikan tautan aplikasi tidak resmi yang mengklaim bisa mempercepat pencairan tunjangan jika memasukkan NIP dan kata sandi portal ASN. Respons terbaik Anda adalah...",
          [
            "Mengabaikan pesan tersebut agar tidak memicu perdebatan",
            "Ingatkan risiko phishing dan laporkan ke admin IT",
            "Mencoba membuka tautan dulu untuk mengecek kebenarannya",
            "Meneruskan tautan ke grup lain sambil menanyakan keasliannya",
            "Meminta rekan lain menguji tautan memakai akun cadangan"
          ],
          1,
          "Kunci B (skor 5). Trik TKP TIK: jangan pernah klik atau teruskan tautan mencurigakan. Segera edukasi grup soal risiko phishing dan laporkan ke pengelola keamanan informasi/IT instansi."
        ),
        mkQ(
          "Seorang rekan baru di kantor menyampaikan pandangan ekstrem yang merendahkan kelompok agama tertentu saat jam istirahat. Sikap paling tepat sesuai aspek Anti Radikalisme adalah...",
          [
            "Membiarkannya karena itu hak berpendapat di luar jam kerja",
            "Ajak dialog santun soal toleransi, lapor jika berulang",
            "Membalas dengan ucapan keras di depan seluruh pegawai ruangan",
            "Mengucilkan rekan tersebut dari seluruh kegiatan kerja tim",
            "Merekam diam-diam lalu menyebarkannya ke media sosial publik"
          ],
          1,
          "Kunci B (skor 5). Trik TKP Anti Radikalisme: tanggapi secara tegas namun humanis dan edukatif (ajak dialog nilai toleransi & kode etik ASN), lalu eskalasi lewat jalur resmi bila tetap berulang."
        ),
        mkQ(
          "Sebuah unggahan deepfake AI yang meniru suara pejabat instansi Anda beredar di grup warga dan memicu kepanikan soal penutupan layanan gratis. Langkah paling tepat (skor 5) adalah...",
          [
            "Menunggu klarifikasi pusat tanpa melapor ke pimpinan unit",
            "Laporkan ke humas/IT dan bantu sebarkan klarifikasi resmi",
            "Membalas pesan di grup dengan opini pribadi tanpa data",
            "Meneruskan rekaman itu ke grup lain agar warga hati-hati",
            "Menghapus diri dari seluruh grup warga agar tidak ditanya"
          ],
          1,
          "Kunci B (skor 5). Isu disinformasi AI 2026: segera eskalasi ke humas/CSIRT untuk verifikasi dan bantu sebarluaskan klarifikasi resmi agar hoaks cepat terhenti."
        ),
        mkQ(
          "Anda baru dipindahkan ke unit kerja di daerah dengan bahasa dan adat yang berbeda dari asal Anda, sehingga awalnya rekan kerja terlihat canggung. Langkah sosial budaya terbaik adalah...",
          [
            "Tetap bergaul hanya dengan pegawai yang berasal dari daerah sama",
            "Aktif menyapa, belajar adat setempat, dan jaga sikap inklusif",
            "Menunggu rekan kerja di unit baru yang lebih dulu mengajak akrab",
            "Meminta mutasi kembali ke kota asal pada bulan berikutnya",
            "Membatasi komunikasi sebatas surat dinas formal saja"
          ],
          1,
          "Kunci B (skor 5). Aspek Sosial Budaya: proaktif beradaptasi, menghormati kearifan lokal, dan membangun komunikasi hangat lintas latar belakang."
        ),
        mkQ(
          "Dalam rapat tim lintas generasi, pegawai senior enggan memakai aplikasi pelaporan baru karena merasa rumit, sementara tenggat pelaporan tinggal tiga hari. Tindakan paling tepat adalah...",
          [
            "Mengambil alih semua tugas senior agar cepat selesai sendiri",
            "Dampingi bertahap dengan panduan singkat yang mudah diikuti",
            "Melaporkan pegawai senior tersebut karena menghambat kerja",
            "Membiarkannya memakai kertas manual meski melanggar aturan",
            "Menyuruhnya belajar sendiri lewat video daring di luar kantor"
          ],
          1,
          "Kunci B (skor 5). Kolaborasi & Adaptif: pendampingan empatik dengan panduan praktis menyelesaikan target tepat waktu sekaligus meningkatkan kapasitas tim."
        ),
        mkQ(
          "Atasan memberi tugas mendadak di luar jam kerja pada hari Jumat sore untuk menyiapkan bahan paparan rapat darurat besok pagi, padahal Anda sudah punya agenda santai bersama teman. Sikap profesional adalah...",
          [
            "Menolak tegas karena sudah melewati batas jam kerja resmi kantor",
            "Selesaikan bahan paparan prioritas lalu kabari teman baik-baik",
            "Menyanggupi tugas tetapi mengerjakannya seadanya saja",
            "Tidak membalas pesan atasan sampai hari Senin pagi tiba",
            "Melimpahkan tugas tersebut ke pegawai baru tanpa izin atasan"
          ],
          1,
          "Kunci B (skor 5). Profesionalisme & Komitmen: untuk kepentingan dinas darurat, utamakan tanggung jawab tugas dengan mutu baik sambil berkomunikasi santun soal agenda pribadi."
        ),
        mkQ(
          "Anda menemukan rekan satu tim rutin memotong waktu kerja dua jam lebih awal setiap hari tanpa izin sehingga beban loket menumpuk di rekan lain. Langkah terbaik Anda adalah...",
          [
            "Ikut pulang lebih awal agar pembagian kerja terasa adil",
            "Ajak bicara empat mata baik-baik, eskalasi bila tak berubah",
            "Menyindir kebiasaan rekan tersebut di grup pesan kantor",
            "Diam saja dan menanggung seluruh beban kerja loket setiap hari",
            "Langsung menyebarkan catatan absensinya ke unit lain"
          ],
          1,
          "Kunci B (skor 5). Profesionalisme & Harmonis: komunikasikan secara konstruktif empat mata terlebih dahulu, lalu gunakan jalur atasan resmi jika pelanggaran disiplin berlanjut."
        )
      ]
    };

    Object.keys(NEW_QS).forEach(function (id) {
      if (!Array.isArray(QZ[id])) QZ[id] = [];
      NEW_QS[id].forEach(function (item) {
        if (!QZ[id].some(function (ex) { return ex && ex.q === item.q; })) QZ[id].push(item);
      });
    });

    /* Pastikan global reference tersedia untuk audit */
    window.__HOTS_674_ADDED = Object.keys(NEW_QS).reduce(function (s, k) { return s + NEW_QS[k].length; }, 0);
  } catch (e) {
    try { console.error("twk-tkp-hots-674", e); } catch (_) {}
  }
})();
