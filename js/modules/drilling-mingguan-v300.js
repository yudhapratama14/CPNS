/* ==========================================================================
   Saku CPNS - Mode Ringan (HP Kentang) + Drilling Soal Segar & Mingguan (v300)
   1. Auto-detect HP kentang (RAM <= 4GB / CPU <= 4 core / layar HP) -> matikan
      animasi berat, backdrop-filter, dan SVG <animate> agar mulus & anti force close.
   2. Menu Drilling Soal Segar dengan 3 mode berbeda dari Latihan Soal reguler:
      - Drilling Mingguan (20 soal rotasi otomatis tiap pekan)
      - Drilling Numerik & Deret Fresh (generator prosedural tak terbatas)
      - Drilling Kasus HOTS Baru TWK & TKP (bank soal khusus non-duplikat)
   ========================================================================== */
(function () {
  "use strict";

  function lsGet(k, fb) { try { var v = localStorage.getItem(k); return v === null ? fb : v; } catch (e) { return fb; } }
  function lsSet(k, v) { try { localStorage.setItem(k, String(v)); } catch (e) {} }
  function lsJson(k, fb) { try { var v = lsGet(k, null); return v ? JSON.parse(v) : fb; } catch (e) { return fb; } }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }

  /* ========================================================================
     1. MODE RINGAN (HP KENTANG) - Auto-Detect + Toggle Manual
     ======================================================================== */
  var LITE_KEY = "skd-lite-mode";
  function isLowEndDevice() {
    var mem = typeof navigator.deviceMemory === "number" ? navigator.deviceMemory : 0;
    var cores = typeof navigator.hardwareConcurrency === "number" ? navigator.hardwareConcurrency : 0;
    var isMob = window.innerWidth <= 899;
    var conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    var saveData = !!(conn && conn.saveData);
    var slowNet = !!(conn && /^(slow-2g|2g|3g)$/.test(String(conn.effectiveType || "")));
    var reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    return (mem > 0 && mem <= 4) || (isMob && cores > 0 && cores <= 4) || saveData || slowNet || reduceMotion;
  }
  function getLitePref() {
    var saved = lsGet(LITE_KEY, "");
    if (saved === "1") return true;
    if (saved === "0") return false;
    var ecoSaved = lsGet("skd-eco-cpu", "");
    if (ecoSaved === "1") return true;
    if (ecoSaved === "0") return false;
    return isLowEndDevice();
  }
  function stripHeavySvgAnim() {
    try {
      document.querySelectorAll("svg animate, svg animateTransform, svg animateMotion").forEach(function (n) { n.remove(); });
    } catch (e) {}
  }
  function applyLite(on, manual) {
    var root = document.documentElement;
    root.classList.toggle("skd-lite", !!on);
    root.classList.toggle("skd-lite-off", !on);
    if (on) {
      root.classList.add("eco-cpu");
      stripHeavySvgAnim();
    } else {
      root.classList.remove("eco-cpu");
    }
    if (manual) {
      lsSet(LITE_KEY, on ? "1" : "0");
      lsSet("skd-eco-cpu", on ? "1" : "0");
    }
    document.querySelectorAll(".skd-lite-btn").forEach(function (b) {
      b.classList.toggle("is-on", !!on);
      b.setAttribute("aria-pressed", String(!!on));
      var st = b.querySelector("b");
      if (st) st.textContent = on ? "ON" : "OFF";
    });
  }
  window.__skdSetLite = applyLite;
  applyLite(getLitePref(), false);
  document.addEventListener("visibilitychange", function () {
    document.documentElement.classList.toggle("skd-tab-hidden", !!document.hidden);
  });

  /* ========================================================================
     2. BANK DRILLING KHUSUS TWK & TKP HOTS BARU (Berbeda dari Latihan Reguler!)
        - 5 opsi seimbang (0% panjang = benar)
        - Mengacu Kepmen PANRB 674/2026
     ======================================================================== */
  var FRESH_HOTS = [
    { g: "TWK · Integritas", q: "Seorang bendahara pengeluaran di dinas daerah baru saja merampungkan rekapitulasi perjalanan dinas luar kota dan menemukan sisa uang muka Rp1.200.000 yang tidak terpakai karena jadwal rapat lebih cepat selesai. Dua rekan tim menyarankan agar uang sisa tersebut disimpan di laci ruangan sebagai dana darurat operasional untuk beli konsumsi lembur, dengan alasan toh tetap dipakai buat urusan kantor. Ditinjau dari prinsip integritas dan tata kelola keuangan negara, tindakan paling tepat yang wajib dilakukan bendahara tersebut adalah...", o: ["Menyimpan dana tersebut di rekening terpisah sementara sampai akhir tahun anggaran", "Mengembalikan sisa dana ke kas negara melalui mekanisme penyetoran resmi", "Membagi rata sisa dana kepada seluruh peserta perjalanan sebagai kompensasi lelah", "Menggunakan sisa dana untuk membeli perlengkapan rapat agar tetap bermanfaat", "Mencatatnya sebagai pengeluaran habis pakai supaya laporan cepat ditandatangani"], a: 1, e: "Jangan terkecoh alasan buat keperluan kantor juga! Sisa dana APBN/APBD yang tidak terpakai HARUS disetor balik ke kas negara lewat jalur resmi. Menahan jadi kas tak resmi ruangan (Opsi A/D) atau bikin catatan fiktif (Opsi E) tetap melanggar aturan akuntabilitas keuangan negara." },
    { g: "TWK · UUD 1945", q: "Dalam pelaksanaan otonomi khusus, terjadi tarik-menarik kewenangan antara sebuah lembaga negara yang kewenangannya diberikan langsung oleh UUD NRI 1945 dengan lembaga negara lain yang juga diatur dalam konstitusi terkait pelaksanaan pengawasan anggaran. Kedua pihak sudah menggelar rapat koordinasi tetapi tetap bersikukuh pada tafsir masing-masing sehingga layanan publik ikut terhambat. Jalur penyelesaian konstitusional yang paling tepat menurut Pasal 24C ayat (1) UUD NRI 1945 adalah...", o: ["Mengajukan permohonan pemutusan sengketa ke Mahkamah Konstitusi", "Meminta Mahkamah Agung menerbitkan fatwa yang mengikat kedua lembaga", "Menyerahkan penyelesaian kepada Komisi Yudisial sebagai pengawas lembaga hukum", "Membentuk panitia khusus di DPR untuk membatalkan salah satu kewenangan", "Mengadakan sidang istimewa MPR guna menerbitkan ketetapan pembagian tugas"], a: 0, e: "Kuncinya ada di kalimat kewenangannya diberikan langsung oleh UUD 1945. Pasal 24C ayat (1) UUD 1945 tegas menunjuk Mahkamah Konstitusi (MK) sebagai pemutus sengketa kewenangan antarlembaga negara tersebut. MA, KY, DPR, dan MPR bukan lembaga pemutus sengketa konstitusi." },
    { g: "TWK · NKRI", q: "Sebuah pemerintah kabupaten menerbitkan peraturan bupati yang menetapkan syarat izin khusus pendirian rumah ibadah berbasis kuota penduduk asli setempat dengan alasan menjaga ketertiban wilayah. Kebijakan tersebut memicu keberatan sebagian warga karena dinilai membatasi hak beribadah sekaligus melampaui kewenangan daerah. Ditinjau dari pembagian urusan pemerintahan dalam UU 23/2014 dan prinsip NKRI, aturan daerah tersebut keliru karena...", o: ["Peraturan bupati harus disahkan terlebih dahulu melalui persetujuan tertulis MPR", "Urusan agama merupakan kewenangan absolut pemerintah pusat dan jaminan konstitusi", "Kuota penduduk asli hanya boleh diatur melalui peraturan desa yang disepakati warga", "Pemerintah kabupaten seharusnya menyerahkan pengaturan izin kepada pihak swasta", "Pengaturan syarat izin ibadah hanya berlaku bagi provinsi berstatus otonomi khusus"], a: 1, e: "Ingat 6 urusan absolut Pemerintah Pusat di UU 23/2014 (PO-HAN-KAM-YUS-MON-AG): Politik luar negeri, Pertahanan, Keamanan, Yustisi, Moneter-Fiskal, dan Agama. Daerah tidak boleh bikin aturan sendiri soal urusan agama, apalagi yang menabrak jaminan kebebasan beribadah Pasal 29 UUD 1945." },
    { g: "TWK · Nasionalisme", q: "Di sebuah kecamatan perbatasan darat yang jauh dari pusat kota, banyak anak pekerja migran kesulitan mengikuti pelajaran karena keterbatasan buku dan guru bahasa Indonesia. Sekelompok pemuda setempat lalu patungan menyewa ruang kecil dan membuka kelas membaca, bahasa Indonesia, serta sejarah bangsa setiap akhir pekan tanpa menunggu bantuan proyek pemerintah. Nilai kebangsaan yang paling kuat tercermin dari inisiatif nyata para pemuda tersebut adalah...", o: ["Chauvinisme budaya untuk menolak pengaruh sekolah negara tetangga setempat", "Bela negara nonfisik lewat kepedulian nyata menjaga identitas bangsa", "Primordialisme daerah demi mempertahankan bahasa ibu di perbatasan negara", "Patriotisme militer dalam mempertahankan kedaulatan garis batas negara", "Etnosentrisme positif untuk membuktikan keunggulan kurikulum nasional"], a: 1, e: "Aksi nyata warga merawat bahasa dan identitas kebangsaan tanpa menunggu disuruh adalah wujud bela negara nonfisik (Pasal 27 ayat 3 UUD 1945). Hati-hati jebakan istilah: chauvinisme, primordialisme, dan etnosentrisme semuanya berkonotasi sempit/negatif." },
    { g: "TWK · Bahasa Indonesia", q: "Dalam surat edaran resmi panitia seleksi instansi, tertulis kalimat berikut: Bagi seluruh peserta seleksi diwajibkan membawa kartu ujian asli serta fotokopi ijasah yang sudah dilegalisir. Kepala bagian meminta Anda memperbaiki kalimat tersebut agar tidak melanggar struktur subjek-predikat serta sesuai ejaan baku EYD V dan KBBI. Bentuk perbaikan yang paling tepat adalah...", o: ["Seluruh peserta seleksi wajib membawa kartu ujian asli dan fotokopi ijazah berlegalisasi.", "Bagi peserta seleksi diwajibkan membawa kartu ujian asli dan fotokopi ijasah legalisir.", "Peserta seleksi wajib membawa kartu ujian asli serta foto kopi ijazah yang dilegalisir.", "Untuk seluruh peserta seleksi agar membawa kartu ujian asli dan fotokopi ijazah resmi.", "Seluruh peserta seleksi diwajibkan membawa kartu ujian asli dan fotokopi ijazah legalisasi."], a: 0, e: "Cek 3 jebakan klasik Bahasa Negara: (1) Jangan taruh kata depan Bagi/Untuk di depan subjek, langsung Seluruh peserta seleksi...; (2) Kata baku KBBI adalah ijazah (bukan ijasah), fotokopi (digabung, bukan dipisah), dan legalisasi (bukan legalisir)." },
    { g: "TWK · Pancasila", q: "Di sebuah desa agraris, pemerintah menyalurkan bantuan 10 unit mesin panen padi. Saat rapat desa berlangsung, kelompok pemilik lahan luas mengusulkan mesin dibagikan berdasarkan luas sawah masing-masing, sementara petani penggarap kecil mengeluhkan biaya sewa alat yang mahal. Setelah berdiskusi terbuka, seluruh peserta rapat akhirnya sepakat memprioritaskan kelompok tani kecil lewat sistem pinjam bergilir yang adil. Keputusan tersebut paling tepat mencerminkan perpaduan pengamalan sila...", o: ["Sila pertama dan sila kedua karena mengutamakan ketulusan ibadah dan empati", "Sila keempat dan sila kelima karena diputuskan bermusyawarah demi keadilan sosial", "Sila kedua dan sila ketiga karena menjaga persatuan seluruh kelompok tani desa", "Sila pertama dan sila keempat karena musyawarah dipimpin langsung oleh tokoh adat", "Sila ketiga dan sila keempat karena mencegah perpecahan antarkelompok tani lokal"], a: 1, e: "Pisahkan dua intinya: cara ngambil keputusan lewat rapat terbuka sampai mufakat = Sila ke-4; hasilnya yang memprioritaskan pemerataan kesejahteraan petani kecil = Sila ke-5 (Keadilan Sosial)." },
    { g: "TWK · UUD 1945", q: "Dalam rangka rekonsiliasi nasional dan pemulihan nama baik warga negara, Presiden berencana memberikan amnesti kepada sekelompok terpidana kasus tertentu sekaligus memberikan rehabilitasi kepada seorang warga yang terbukti tidak bersalah melalui putusan pengadilan. Agar tidak melanggar mekanisme checks and balances pada Pasal 14 UUD NRI 1945, lembaga yang wajib dimintai pertimbangan Presiden secara berurutan adalah...", o: ["Mahkamah Agung untuk amnesti, lalu DPR untuk rehabilitasi", "DPR untuk amnesti, lalu Mahkamah Agung untuk rehabilitasi", "MPR untuk amnesti, lalu Mahkamah Konstitusi untuk rehabilitasi", "Komisi Yudisial untuk amnesti, lalu Mahkamah Agung untuk rehabilitasi", "DPR untuk amnesti sekaligus DPR untuk pemberian rehabilitasi"], a: 1, e: "Hafalkan singkatan sakti Pasal 14 UUD 1945: AA-DPR (Amnesti & Abolisi butuh pertimbangan DPR) dan GR-MA (Grasi & Rehabilitasi butuh pertimbangan MA). Karena yang ditanya urutannya Amnesti dulu baru Rehabilitasi, maka jawabannya DPR lalu MA." },
    { g: "TWK · Bhinneka", q: "Sepasang suami istri berkewarganegaraan negara Y yang menganut asas keturunan (Ius Sanguinis) sedang bertugas studi di negara X yang menganut asas tempat kelahiran (Ius Soli). Saat berada di negara X, lahirlah anak pertama mereka. Berdasarkan pertemuan dua asas kewarganegaraan yang berbeda tersebut, status kewarganegaraan yang langsung melekat pada anak itu adalah...", o: ["Apatride karena kedua negara menolak memberikan status kewarganegaraan", "Bipatride karena memperoleh kewarganegaraan dari tempat lahir dan keturunan", "Naturalisasi biasa karena anak lahir di luar wilayah negara asal orang tuanya", "Kewarganegaraan tunggal negara X karena asas tempat lahir lebih kuat", "Kewarganegaraan tunggal negara Y karena mengikuti darah kedua orang tuanya"], a: 1, e: "Negara X (Ius Soli) mengakui anak itu karena lahir di wilayahnya, sedangkan Negara Y (Ius Sanguinis) juga mengakuinya karena darah orang tuanya. Dapat 2 kewarganegaraan = Bipatride (ingat Bi = dua; kalau tidak punya sama sekali = Apatride)." },
    { g: "TKP · Pelayanan Publik", q: "Saat jam pelayanan hampir tutup, seorang ibu dari desa terpencil datang mengurus surat rujukan darurat tetapi kurang satu salinan fotokopi KK. Sikap Anda sebagai petugas loket yang paling tepat adalah...", o: ["Menjelaskan jam layanan sudah hampir selesai lalu memintanya datang pagi besok", "Menerima berkasnya dulu lalu membantu verifikasi dan cetak data KK dari sistem", "Menyarankan ibu tersebut mencari warung fotokopi terdekat lalu antre ulang dari awal", "Meminta rekan loket lain yang sedang senggang untuk mengambil alih seluruh berkas", "Menolak berkas secara sopan karena standar operasional mensyaratkan dokumen fisik lengkap"], a: 1, e: "Skor 5: Solutif dan empatik pada kondisi darurat/rentan tanpa melanggar verifikasi (memanfaatkan data resmi di sistem terintegrasi). Menolak pasif (A, E) atau menyuruh antre ulang (C) hanya skor rendah." },
    { g: "TKP · TIK", q: "Unit Anda baru meluncurkan portal pelaporan daring, tetapi dua rekan senior masih mencetak laporan manual karena takut salah klik. Sebagai ASN muda yang menguasai aplikasi tersebut, langkah paling tepat adalah...", o: ["Mengerjakan seluruh input daring milik kedua rekan senior agar laporan cepat rampung", "Melaporkan ke atasan agar kedua rekan senior diberi surat peringatan kedisiplinan", "Membuat panduan singkat bergambar lalu mendampingi praktik mereka sampai mandiri", "Membiarkan mereka memakai cara manual sampai masa adaptasi kantor benar-benar habis", "Mengirimkan tautan video tutorial panjang di grup kantor lalu menunggu mereka mencoba"], a: 2, e: "Skor 5: Memberdayakan rekan (sustainable) melalui panduan ringkas + pendampingan langsung sampai mandiri. Mengerjakan terus-menerus (A) bikin ketergantungan (Skor 4), melapor/membiarkan (B, D) skor rendah." },
    { g: "TKP · Profesionalisme", q: "Anda menjadi anggota tim verifikasi bantuan UMKM dan mendapati berkas usaha milik sepupu Anda tidak memenuhi syarat omzet, lalu ia mengirim pesan pribadi meminta kelonggaran. Sikap terbaik Anda adalah...", o: ["Meloloskan berkasnya kali ini saja sambil mengingatkan agar tahun depan lebih jujur", "Menolak kelonggaran dengan santun lalu melaporkan potensi konflik kepentingan ke tim", "Memindahkan berkas sepupu ke meja rekan tanpa memberi tahu adanya hubungan keluarga", "Tidak membalas pesannya dan menunda pemeriksaan berkas sampai mendekati batas akhir", "Meminta sepupu memperbarui angka omzet di formulir agar terlihat memenuhi persyaratan"], a: 1, e: "Skor 5: Menjaga integritas secara struktural dengan menolak santun, bersikap objektif, dan melaporkan potensi benturan kepentingan ke atasan/ketua tim." },
    { g: "TKP · Jejaring Kerja", q: "Proyek layanan terpadu lintas dinas terhambat karena dinas mitra belum mengirim pembaruan data selama sepekan. Langkah kolaboratif yang paling efektif Anda lakukan adalah...", o: ["Mengirim surat teguran resmi agar keterlambatan tercatat bukan kesalahan dinas Anda", "Menghubungi PIC dinas mitra, tanyakan kendala teknis, lalu sepakati format bantu", "Menjalankan proyek memakai data tahun lalu agar tenggat laporan kantor tidak terlewat", "Menunggu dinas mitra menyelesaikan datanya sendiri supaya tidak terkesan mencampuri", "Melaporkan kelambatan dinas mitra di grup koordinasi besar agar segera merasa malu"], a: 1, e: "Skor 5: Jemput bola asertif, mencari akar hambatan mitra, dan menawarkan solusi kolaboratif tanpa ego sektoral." },
    { g: "TKP · Sosial Budaya", q: "Anda ditugaskan di daerah baru yang mayoritas warganya menggunakan bahasa daerah saat datang ke kantor layanan, sehingga beberapa warga sungkan berbicara dengan Anda. Langkah adaptif terbaik adalah...", o: ["Memasang pengumuman besar bahwa seluruh warga wajib berbahasa Indonesia di loket", "Mempelajari sapaan dasar bahasa setempat dan tetap melayani hangat secara inklusif", "Meminta rekan putra daerah menggantikan posisi Anda di meja layanan setiap hari", "Menggunakan bahasa isyarat seperlunya tanpa perlu mempelajari kosakata daerah setempat", "Meminta warga selalu membawa pendamping yang fasih berbahasa Indonesia ke loket"], a: 1, e: "Skor 5: Proaktif beradaptasi budaya (belajar sapaan dasar lokal) sambil menjaga kualitas layanan ramah dan inklusif." },
    { g: "TKP · Anti Radikalisme", q: "Seorang rekan kerja rutin membagikan tautan artikel bernada intoleran yang merendahkan kelompok agama tertentu di grup pesan informal kantor. Sikap Anda yang paling tepat adalah...", o: ["Langsung keluar dari grup tersebut tanpa berbicara sepatah kata pun kepada anggota lain", "Membalas dengan komentar keras di grup agar semua rekan kerja tahu sikap tegas Anda", "Mengingatkan santun soal etika ASN, lalu melapor jalur resmi jika tetap berlanjut", "Tidak menanggapi unggahan tersebut karena dikirim di luar jam operasional kantor resmi", "Menyimpan tangkapan layar unggahan tersebut sebagai arsip pribadi tanpa menegurnya dulu"], a: 2, e: "Skor 5: Tegas, elegan, edukatif berbasis etika ASN, dan menempuh jalur pelaporan resmi atasan/PPK bila perilaku tetap berlanjut (bukan diam pasif atau debat kasar)." },
    { g: "TKP · TIK & AI", q: "Rekan kerja menyarankan mengunggah daftar lengkap NIK dan alamat warga penerima bantuan ke layanan AI publik agar analisis sebaran kemiskinan selesai dalam lima menit. Sikap Anda adalah...", o: ["Setuju mengunggah langsung asalkan nama layanan AI tersebut sudah populer digunakan", "Menolak unggah data warga ke AI publik lalu memakai anonimisasi atau sistem resmi", "Mengunggah separuh data terlebih dahulu untuk menguji keamanan layanan AI publik itu", "Menyerahkan keputusan sepenuhnya kepada rekan kerja karena ia lebih paham teknologi", "Menghapus kolom nama warga saja namun tetap mengunggah NIK dan nomor telepon lengkap"], a: 1, e: "Skor 5: Melindungi data pribadi warga (UU PDP & keamanan informasi negara) sambil tetap menawarkan cara kerja aman (anonimisasi / perangkat internal resmi)." }
  ];

  /* ========================================================================
     3. PROCEDURAL TIU GENERATOR (Soal Numerik, Deret, Aljabar & P vs Q FRESH!)
        Menghasilkan soal 100% baru & berbeda di setiap sesi!
     ======================================================================== */
  function mulberry32(seed) {
    return function () {
      var t = (seed += 0x6D2B79F5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function makeUniqueOpts(correct, deltas, rng, fmt) {
    var vals = [correct];
    for (var i = 0; i < deltas.length && vals.length < 5; i++) {
      var v = correct + deltas[i];
      if (vals.indexOf(v) === -1 && v >= 0) vals.push(v);
    }
    var step = 1;
    while (vals.length < 5) {
      var cand = correct + step * 3;
      if (vals.indexOf(cand) === -1) vals.push(cand);
      step++;
    }
    // Shuffle
    for (var j = vals.length - 1; j > 0; j--) {
      var k = Math.floor(rng() * (j + 1));
      var tmp = vals[j]; vals[j] = vals[k]; vals[k] = tmp;
    }
    var a = vals.indexOf(correct);
    return { o: vals.map(fmt || function (x) { return String(x); }), a: a };
  }

  function getAllHotsBank() {
    var extra = Array.isArray(window.SKD_DRILL_EXTRA) ? window.SKD_DRILL_EXTRA : [];
    var hard = Array.isArray(window.SKD_DRILL_HARD) ? window.SKD_DRILL_HARD : [];
    var v347 = Array.isArray(window.SKD_DRILL_HOTS_V347) ? window.SKD_DRILL_HOTS_V347 : [];
    var v405 = Array.isArray(window.SKD_DRILL_TWK_405) ? window.SKD_DRILL_TWK_405 : [];
    var v418 = Array.isArray(window.SKD_DRILL_TIU_418) ? window.SKD_DRILL_TIU_418 : [];
    var v435 = Array.isArray(window.SKD_DRILL_HOTS_435) ? window.SKD_DRILL_HOTS_435 : [];
    return FRESH_HOTS.concat(extra, hard, v347, v405, v418, v435);
  }
  function getSuperHotsBank() {
    var hard = Array.isArray(window.SKD_DRILL_HARD) ? window.SKD_DRILL_HARD : [];
    var v347 = Array.isArray(window.SKD_DRILL_HOTS_V347) ? window.SKD_DRILL_HOTS_V347 : [];
    var v405 = Array.isArray(window.SKD_DRILL_TWK_405) ? window.SKD_DRILL_TWK_405 : [];
    var v418 = Array.isArray(window.SKD_DRILL_TIU_418) ? window.SKD_DRILL_TIU_418 : [];
    var v435 = Array.isArray(window.SKD_DRILL_HOTS_435) ? window.SKD_DRILL_HOTS_435 : [];
    return hard.concat(v347, v405, v418, v435);
  }
  function shuffleOpts(q) {
    if (!q || !Array.isArray(q.o) || q.o.length !== 5 || q.fig) return q;
    if (/\b[A-E]\.\s|\bopsi\s+[A-E]\b|\b[A-E]\s+(?:benar|salah)\b|\bkunci\s+[A-E]\b|\([A-E]\s+(?:benar|salah)\)/i.test(String(q.e || ""))) {
      return q;
    }
    var hasS = Array.isArray(q.s) && q.s.length === 5;
    var hasR = Array.isArray(q.r) && q.r.length === 5;
    var isTkp = /TKP/i.test(q.g || "");
    var fbScores = [4, 3, 2, 1], fbIdx = 0;
    var pairs = q.o.map(function (txt, i) {
      var sc = hasS ? q.s[i] : (isTkp ? (i === q.a ? 5 : fbScores[fbIdx++]) : null);
      var rs = hasR ? q.r[i] : "";
      return { txt: txt, ok: i === q.a, sc: sc, rs: rs };
    });
    for (var i = pairs.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = pairs[i]; pairs[i] = pairs[j]; pairs[j] = tmp;
    }
    var na = 0;
    pairs.forEach(function (p, i) { if (p.ok) na = i; });
    var out = Object.assign({}, q, { o: pairs.map(function (p) { return p.txt; }), a: na });
    if (isTkp) out.s = pairs.map(function (p) { return p.sc; });
    if (hasR) out.r = pairs.map(function (p) { return p.rs; });
    return out;
  }

  function frac(n, d) {
    return '<span class="skd-frac" aria-label="' + esc(String(n)) + ' per ' + esc(String(d)) + '"><span class="fn">' + n + '</span><span class="fd">' + d + '</span></span>';
  }

  function genFreshNumericSet(seed, count) {
    var rng = mulberry32(seed);
    var out = [];
    var offset = Math.floor(rng() * 15);
    for (var i = 0; i < count; i++) {
      var type = (i + offset) % 15;
      if (type === 0) {
        // Pecahan Istimewa: (3/8 atau 5/8 atau 7/8 atau 1/6) dari kelipatan
        var fracs = [
          { p: "37,5%", n: 3, d: 8 },
          { p: "62,5%", n: 5, d: 8 },
          { p: "87,5%", n: 7, d: 8 },
          { p: "16,67%", n: 1, d: 6 },
          { p: "83,33%", n: 5, d: 6 }
        ];
        var f = fracs[Math.floor(rng() * fracs.length)];
        var mult = 20 + Math.floor(rng() * 55);
        var base = f.d * mult;
        var addN = 10 + Math.floor(rng() * 40);
        var ans = f.n * mult + addN;
        var built = makeUniqueOpts(ans, [-16, -8, 8, 16, 24], rng);
        out.push({
          g: "TIU · Berhitung Fresh",
          q: "Nilai dari " + f.p + " × " + base + " + " + addN + " adalah ...",
          o: built.o, a: built.a,
          e: "Ubah " + f.p + " menjadi pecahan istimewa " + frac(f.n, f.d) + ". Maka " + frac(f.n, f.d) + " × " + base + " = " + (f.n * mult) + ". Lalu " + (f.n * mult) + " + " + addN + " = " + ans + "."
        });
      } else if (type === 1) {
        // Identitas Aljabar Selisih Kubus
        var a = 2020 + Math.floor(rng() * 15);
        var diff = 2 + Math.floor(rng() * 6);
        var b = a - diff;
        var c = 5 + Math.floor(rng() * 15);
        var ans = diff + c;
        var built = makeUniqueOpts(ans, [-3, -1, 2, 4, 6], rng);
        out.push({
          g: "TIU · Aljabar Kilat Fresh",
          q: "Nilai dari " + frac(a + "³ − " + b + "³", a + "² + " + a + "×" + b + " + " + b + "²") + " + " + c + " adalah ...",
          o: built.o, a: built.a,
          e: "Gunakan identitas selisih kubus: " + frac("a³ − b³", "a² + ab + b²") + " = a − b = " + a + " − " + b + " = " + diff + ". Kemudian " + diff + " + " + c + " = " + ans + "."
        });
      } else if (type === 2) {
        // Deret Bertingkat 2 Fresh
        var s0 = 2 + Math.floor(rng() * 12);
        var d0 = 2 + Math.floor(rng() * 5);
        var step = 2 + Math.floor(rng() * 3);
        var seq = [s0];
        for (var k = 0; k < 5; k++) seq.push(seq[k] + d0 + k * step);
        var ans = seq[5];
        var built = makeUniqueOpts(ans, [-4, -2, 2, 5, 7], rng);
        out.push({
          g: "TIU · Deret Fresh",
          q: "Angka yang tepat untuk melengkapi deret berikut: " + seq.slice(0, 5).join(", ") + ", ... adalah ...",
          o: built.o, a: built.a,
          e: "Pola deret bertingkat 2 dengan selisih awal +" + d0 + " yang bertambah +" + step + " tiap langkah. Selisih terakhir +" + (d0 + 4 * step) + ", sehingga " + seq[4] + " + " + (d0 + 4 * step) + " = " + ans + "."
        });
      } else if (type === 3) {
        // Diskon Ganda Fresh
        var d1 = [20, 25, 30, 40, 50][Math.floor(rng() * 5)];
        var d2 = [10, 20, 25][Math.floor(rng() * 3)];
        var tot = d1 + d2 - (d1 * d2) / 100;
        var built = makeUniqueOpts(tot, [-5, -2, 3, 5, (d1 + d2 - tot)], rng, function (x) { return String(x).replace(".", ",") + "%"; });
        out.push({
          g: "TIU · Aritmetika Sosial Fresh",
          q: "Sebuah toko memberikan diskon ganda " + d1 + "% + " + d2 + "%. Total diskon tunggal yang setara adalah ...",
          o: built.o, a: built.a,
          e: "Rumus diskon ganda: a + b − " + frac("a × b", "100") + " = " + d1 + " + " + d2 + " − " + frac(d1 + " × " + d2, "100") + " = " + tot + "%. Jebakan klasik adalah menjumlahkan langsung jadi " + (d1 + d2) + "%."
        });
      } else if (type === 4) {
        // Proyek Berbalik Nilai Fresh
        var p1 = [12, 15, 18, 20, 24][Math.floor(rng() * 5)];
        var h1 = [10, 12, 15, 20][Math.floor(rng() * 4)];
        var prod = p1 * h1;
        var divs = [6, 8, 9, 10, 12, 15, 20, 24, 30].filter(function (x) { return prod % x === 0 && x !== h1 && x < h1; });
        var h2 = divs.length ? divs[Math.floor(rng() * divs.length)] : Math.max(4, Math.floor(h1 / 2));
        var p2 = Math.round(prod / h2);
        var addP = Math.max(1, p2 - p1);
        var built = makeUniqueOpts(addP, [-3, -1, 2, 4, p2 - addP], rng, function (x) { return x + " orang"; });
        out.push({
          g: "TIU · Soal Cerita Fresh",
          q: "Suatu pekerjaan dapat diselesaikan " + p1 + " pekerja dalam " + h1 + " hari. Jika pekerjaan harus selesai dalam " + h2 + " hari, tambahan pekerja yang dibutuhkan adalah ...",
          o: built.o, a: built.a,
          e: "Perbandingan berbalik nilai: P₂ = " + frac(p1 + " × " + h1, h2) + " = " + p2 + " pekerja. Tambahan pekerja = " + p2 + " − " + p1 + " = " + addP + " orang."
        });
      } else if (type === 5) {
        // Identitas Aljabar Selisih Kuadrat: (a^2 - b^2) / (a + b) + c
        var a2 = 2021 + Math.floor(rng() * 12);
        var df2 = 4 + Math.floor(rng() * 11);
        var b2 = a2 - df2;
        var c2 = 6 + Math.floor(rng() * 15);
        var ans2 = df2 + c2;
        var built2 = makeUniqueOpts(ans2, [-4, -2, 2, 5, 8], rng);
        out.push({
          g: "TIU · Aljabar Kilat Fresh",
          q: "Nilai dari " + frac(a2 + "² − " + b2 + "²", a2 + " + " + b2) + " + " + c2 + " adalah ...",
          o: built2.o, a: built2.a,
          e: "Gunakan identitas selisih kuadrat: " + frac("a² − b²", "a + b") + " = a − b = " + a2 + " − " + b2 + " = " + df2 + ". Maka " + df2 + " + " + c2 + " = " + ans2 + "."
        });
      } else if (type === 6) {
        // Waktu Papasan (Jarak / (v1 + v2))
        var v1 = [40, 45, 50, 55, 60][Math.floor(rng() * 5)];
        var v2 = [50, 55, 60, 65, 70][Math.floor(rng() * 5)];
        var hrs = [2, 3, 4][Math.floor(rng() * 3)];
        var jarak = (v1 + v2) * hrs;
        var mins = hrs * 60;
        var built6 = makeUniqueOpts(mins, [-30, -15, 15, 30, 45], rng, function (x) { return x + " menit"; });
        out.push({
          g: "TIU · Jarak & Kecepatan Fresh",
          q: "Dua mobil berangkat bersamaan dari dua kota berjarak " + jarak + " km saling mendekat dengan kecepatan " + v1 + " km/jam dan " + v2 + " km/jam. Keduanya akan berpapasan setelah ...",
          o: built6.o, a: built6.a,
          e: "Waktu papasan = " + frac("Jarak", "v₁ + v₂") + " = " + frac(jarak, v1 + " + " + v2) + " = " + hrs + " jam = " + mins + " menit."
        });
      } else if (type === 7) {
        // Perbandingan Rasio (Selisih diketahui -> cari Jumlah)
        var pairs = [[3, 5], [4, 7], [5, 8], [3, 7], [2, 5]];
        var pr = pairs[Math.floor(rng() * pairs.length)];
        var unit = 4 + Math.floor(rng() * 9);
        var sel = (pr[1] - pr[0]) * unit;
        var jml = (pr[1] + pr[0]) * unit;
        var built7 = makeUniqueOpts(jml, [-12, -6, 6, 12, 18], rng);
        out.push({
          g: "TIU · Perbandingan Fresh",
          q: "Perbandingan kelereng Andi dan Budi adalah " + pr[0] + " : " + pr[1] + ". Jika selisih kelereng mereka " + sel + " butir, jumlah seluruh kelereng mereka adalah ...",
          o: built7.o, a: built7.a,
          e: "Jumlah = " + frac(pr[0] + " + " + pr[1], pr[1] + " − " + pr[0]) + " × " + sel + " = " + frac(pr[0] + pr[1], pr[1] - pr[0]) + " × " + sel + " = " + jml + " butir."
        });
      } else if (type === 8) {
        // Balik Harga Beli dari Harga Jual & Untung
        var pcts = [10, 20, 25];
        var up = pcts[Math.floor(rng() * pcts.length)];
        var hb = [80, 100, 120, 160, 200][Math.floor(rng() * 5)] * 1000;
        var hj = Math.round(hb * (100 + up) / 100);
        var fmtRp = function (x) { return "Rp" + String(x).replace(/\B(?=(\d{3})+(?!\d))/g, "."); };
        var built8 = makeUniqueOpts(hb, [-20000, -10000, 10000, 20000, 30000], rng, fmtRp);
        out.push({
          g: "TIU · Aritmetika Sosial Fresh",
          q: "Sebuah barang dijual seharga " + fmtRp(hj) + " dengan keuntungan " + up + "%. Harga beli awal barang tersebut adalah ...",
          o: built8.o, a: built8.a,
          e: "Harga Beli = " + frac("100", 100 + up) + " × " + fmtRp(hj) + " = " + fmtRp(hb) + ". Jangan langsung potong " + up + "% dari harga jual."
        });
      } else if (type === 9) {
        // Perbandingan Kuantitatif P vs Q Fresh (Pecahan silang)
        var pairsQ = [
          { pn: 5, pd: 8, qn: 7, qd: 11 },
          { pn: 7, pd: 9, qn: 5, qd: 7 },
          { pn: 4, pd: 7, qn: 5, qd: 9 },
          { pn: 3, pd: 8, qn: 6, qd: 16 },
          { pn: 5, pd: 6, qn: 7, qd: 8 }
        ];
        var pq = pairsQ[Math.floor(rng() * pairsQ.length)];
        var lhs = pq.pn * pq.qd, rhs = pq.qn * pq.pd;
        var ansIdx = lhs > rhs ? 0 : (lhs < rhs ? 1 : 2);
        var relStr = lhs > rhs ? "P > Q" : (lhs < rhs ? "P < Q" : "P = Q");
        out.push({
          g: "TIU · Perbandingan Kuantitatif",
          q: "Diketahui P = " + frac(pq.pn, pq.pd) + " dan Q = " + frac(pq.qn, pq.qd) + ". Hubungan yang tepat antara kuantitas P dan Q adalah ...",
          o: ["P > Q", "P < Q", "P = Q", "2P = Q", "Hubungan P dan Q tidak dapat ditentukan"],
          a: ansIdx,
          e: "Kali silang pembilang dan penyebut: P × penyebut Q = " + pq.pn + " × " + pq.qd + " = " + lhs + ", sedangkan Q × penyebut P = " + pq.qn + " × " + pq.pd + " = " + rhs + ". Karena " + lhs + (lhs > rhs ? " > " : (lhs < rhs ? " < " : " = ")) + rhs + ", maka " + relStr + "."
        });
      } else if (type === 10) {
        // 11. HARD: Deret 2-Larik Selang-Seling (Interleaved Series)
        var a1 = 4 + Math.floor(rng() * 10), da = 3 + Math.floor(rng() * 5);
        var b1 = 30 + Math.floor(rng() * 20), db = 2 + Math.floor(rng() * 4);
        var sArr = [a1, b1, a1 + da, b1 - db, a1 + 2 * da, b1 - 2 * db];
        var ans10 = a1 + 3 * da;
        var built10 = makeUniqueOpts(ans10, [-4, -2, 2, 4, (b1 - 3 * db) - ans10], rng);
        out.push({
          g: "TIU · Deret 2-Larik (HOTS)",
          q: "Angka selanjutnya pada deret selang-seling berikut: " + sArr.join(", ") + ", ... adalah ...",
          o: built10.o, a: built10.a,
          e: "Deret 2-larik: posisi ganjil (1, 3, 5, 7) naik tetap +" + da + " (" + a1 + ", " + (a1 + da) + ", " + (a1 + 2 * da) + ", " + ans10 + "), sedangkan posisi genap (2, 4, 6) turun tetap −" + db + ". Suku ke-7 mengikuti larik ganjil = " + ans10 + "."
        });
      } else if (type === 11) {
        // 12. HARD: Silogisme Rantai Modus Tollens & Jebakan Konvers/Sebagian
        var silos = [
          {
            q: "P1: Jika anggaran disetujui tepat waktu, maka proyek jembatan dimulai bulan Maret. P2: Jika proyek dimulai bulan Maret, maka jalan alternatif ditutup sementara. P3: Ternyata jalan alternatif tidak ditutup sementara. Simpulan yang pasti benar adalah ...",
            o: [
              "Proyek jembatan tetap dimulai bulan Maret tanpa menutup jalan",
              "Anggaran tidak disetujui tepat waktu",
              "Anggaran disetujui tepat waktu namun kontraktor terlambat",
              "Jalan alternatif ditutup pada bulan April saja",
              "Tidak dapat ditarik kesimpulan yang sah"
            ],
            a: 1,
            e: "Rantai implikasi: A → B → C. Diketahui ¬C (jalan tidak ditutup). Dengan Modus Tollens berantai: ¬C ⇒ ¬B ⇒ ¬A, jadi anggaran pasti tidak disetujui tepat waktu."
          },
          {
            q: "P1: Semua peserta yang lolos administrasi berhak mengikuti tes SKD. P2: Sebagian peserta yang mengikuti tes SKD memilih formasi analis kebijakan. Simpulan yang paling tepat tanpa menambah asumsi adalah ...",
            o: [
              "Semua peserta yang lolos administrasi memilih formasi analis kebijakan",
              "Sebagian peserta yang memilih formasi analis kebijakan lolos administrasi",
              "Tidak ada peserta analis kebijakan yang gagal seleksi administrasi",
              "Semua peserta formasi analis kebijakan pasti lolos tes SKD",
              "Sebagian peserta yang tidak lolos administrasi ikut memilih formasi analis"
            ],
            a: 1,
            e: "Peserta yang ikut SKD berasal dari yang lolos administrasi (semua lolos → berhak SKD). Sebagian peserta SKD memilih analis kebijakan, sehingga sebagian pemilih analis kebijakan pasti termasuk yang lolos administrasi."
          },
          {
            q: "P1: Jika hujan deras turun, maka halaman kantor tergenang air. P2: Hari ini halaman kantor tergenang air. Simpulan yang sah menurut logika deduktif adalah ...",
            o: [
              "Hari ini pasti turun hujan deras di sekitar kantor",
              "Hujan deras turun sejak pagi hari di seluruh kota",
              "Saluran air kantor pasti tersumbat sampah dedaunan",
              "Hari ini tidak turun hujan deras sama sekali",
              "Tidak dapat disimpulkan pasti bahwa hujan deras telah turun"
            ],
            a: 4,
            e: "Jebakan klasik menegaskan akibat (affirming the consequent): P → Q dan Q benar TIDAK memaksa P benar, karena halaman bisa tergenang akibat pipa bocor atau penyiraman."
          }
        ];
        var sl = silos[Math.floor(rng() * silos.length)];
        out.push({ g: "TIU · Silogisme HOTS", q: sl.q, o: sl.o, a: sl.a, e: sl.e });
      } else if (type === 12) {
        // 13. HARD: Kerja Bersama 2 Mesin/Pekerja (1/t = 1/a + 1/b)
        var combos = [[6, 12, 4], [10, 15, 6], [12, 24, 8], [15, 30, 10], [20, 30, 12]];
        var cb = combos[Math.floor(rng() * combos.length)];
        var tTot = cb[2];
        var built12 = makeUniqueOpts(tTot, [-2, -1, 2, 3, Math.round((cb[0] + cb[1]) / 2) - tTot], rng, function (x) { return x + " jam"; });
        out.push({
          g: "TIU · Kerja Bersama (HOTS)",
          q: "Mesin A dapat menyelesaikan suatu cetakan dalam " + cb[0] + " jam, sedangkan Mesin B menyelesaikannya dalam " + cb[1] + " jam. Jika kedua mesin bekerja bersama sejak awal, pekerjaan selesai dalam ...",
          o: built12.o, a: built12.a,
          e: "Gunakan rumus kerja bersama: " + frac("1", "t") + " = " + frac("1", cb[0]) + " + " + frac("1", cb[1]) + " = " + frac(cb[0] + cb[1], cb[0] * cb[1]) + ", maka t = " + frac(cb[0] + " × " + cb[1], cb[0] + " + " + cb[1]) + " = " + tTot + " jam. Jebakan umum adalah merata-ratakan jadi " + ((cb[0] + cb[1]) / 2) + " jam."
        });
      } else if (type === 13) {
        // 14. HARD: Persentase Naik p% lalu Turun p% (pasti turun p^2/100 %)
        var pVal = [10, 20, 30, 40][Math.floor(rng() * 4)];
        var drop = (pVal * pVal) / 100;
        out.push({
          g: "TIU · Jebakan Persentase (HOTS)",
          q: "Harga suatu komoditas naik " + pVal + "% pada bulan pertama, kemudian turun " + pVal + "% dari harga baru pada bulan kedua. Perubahan harga akhir dibanding harga awal adalah ...",
          o: [
            "Tetap sama (0% perubahan)",
            "Turun " + drop + "%",
            "Naik " + drop + "%",
            "Turun " + (drop * 2) + "%",
            "Naik " + pVal + "%"
          ],
          a: 1,
          e: "Naik p% lalu turun p% SELALU menghasilkan penurunan sebesar " + frac("p²", "100") + "% = " + frac(pVal + "²", "100") + "% = turun " + drop + "%. Contoh harga awal 100 → " + (100 + pVal) + " → " + (100 - drop) + "."
        });
      } else {
        // 15. HARD: Perbandingan Kuantitatif Aljabar HOTS (0 < x < 1 vs x real)
        var casesPQ = [
          {
            q: "Diketahui 0 < x < 1. Jika P = x² dan Q = x, hubungan yang tepat antara P dan Q adalah ...",
            a: 1,
            e: "Untuk bilangan pecahan murni 0 < x < 1 (misal x = " + frac("1", "2") + "), kuadratnya justru mengecil: P = " + frac("1", "4") + " < Q = " + frac("1", "2") + ". Jadi P < Q."
          },
          {
            q: "Diketahui x adalah bilangan real sembarang. Jika P = x² dan Q = x, hubungan yang tepat antara P dan Q adalah ...",
            a: 4,
            e: "Uji dua nilai: untuk x = 2 → P = 4 > Q = 2; untuk x = " + frac("1", "2") + " → P = " + frac("1", "4") + " < Q = " + frac("1", "2") + ". Karena hasilnya berubah-ubah, hubungan P dan Q tidak dapat ditentukan."
          },
          {
            q: "Jika P = 28% dari 75 dan Q = 75% dari 28, hubungan yang tepat antara P dan Q adalah ...",
            a: 2,
            e: "Sifat komutatif persentase: a% × b = " + frac("a × b", "100") + " = b% × a. Tanpa menghitung panjang, P dan Q bernilai sama persis (21), jadi P = Q."
          }
        ];
        var cpq = casesPQ[Math.floor(rng() * casesPQ.length)];
        out.push({
          g: "TIU · Perbandingan Kuantitatif (HOTS)",
          q: cpq.q,
          o: ["P > Q", "P < Q", "P = Q", "2P = Q", "Hubungan P dan Q tidak dapat ditentukan"],
          a: cpq.a,
          e: cpq.e
        });
      }
    }
    return out;
  }

  /* ========================================================================
     4. FAST 4-HOUR ROTATION (6 sesi baru/hari, maks 4 jam + tombol acak langsung)
     ======================================================================== */
  var SEEN_DRILL_KEY = "skd-drill-seen-v1";
  function getSeenDrillMap() {
    try { return JSON.parse(sessionStorage.getItem(SEEN_DRILL_KEY) || "{}") || {}; } catch (e) { return {}; }
  }
  function markSeenDrill(list) {
    try {
      var m = getSeenDrillMap();
      var keys = Object.keys(m);
      if (keys.length > 260) m = {};
      (list || []).forEach(function (it) {
        if (it && it.q) m[String(it.q).slice(0, 48)] = 1;
      });
      sessionStorage.setItem(SEEN_DRILL_KEY, JSON.stringify(m));
    } catch (e) {}
  }

  function getDailyInfo() {
    var now = new Date();
    var y = now.getFullYear(), m = now.getMonth() + 1, d = now.getDate();
    var slot = Math.floor(now.getHours() / 4); // 0..5 (rotasi tiap 4 jam)
    var seed = y * 100000 + m * 1000 + d * 10 + slot;
    var nextSlot = new Date(y, now.getMonth(), d, (slot + 1) * 4, 0, 0, 0);
    var minsLeft = Math.max(1, Math.ceil((nextSlot - now) / 60000));
    var hrsLeft = Math.max(1, Math.ceil(minsLeft / 60));
    var leftLbl = minsLeft < 60 ? (minsLeft + " mnt lagi") : (hrsLeft + " jam lagi");
    var lbl = now.toLocaleDateString("id-ID", { day: "numeric", month: "short" });
    return { seed: seed, label: lbl, hrsLeft: hrsLeft, leftLbl: leftLbl, slotNum: slot + 1 };
  }

  function buildDailySet(seed) {
    var rng = mulberry32(seed);
    var seen = getSeenDrillMap();
    var allHots = getAllHotsBank().slice();
    var unseenH = allHots.filter(function (x) { return x && !seen[String(x.q || "").slice(0, 48)]; });
    var seenH = allHots.filter(function (x) { return x && seen[String(x.q || "").slice(0, 48)]; });
    unseenH.sort(function () { return rng() - 0.5; });
    seenH.sort(function () { return rng() - 0.5; });
    var hots = unseenH.concat(seenH).slice(0, 10);
    markSeenDrill(hots);
    var num = genFreshNumericSet(seed + 777, 9);
    function pickFiguralMix(seed, total, bknCount) {
      var bkn = Array.isArray(window.SKD_FIGMATRIKS_2026) ? window.SKD_FIGMATRIKS_2026.slice() : [];
      var takeBkn = Math.min(bknCount || 0, bkn.length, total);
      bkn.sort(function () { return Math.random() - 0.5; });
      var chosenBkn = bkn.slice(0, takeBkn);
      var rem = Math.max(0, total - chosenBkn.length);
      var gen = typeof window.SKD_DRILL_FIGURAL === "function" ? window.SKD_DRILL_FIGURAL(seed, rem) : [];
      return chosenBkn.concat(gen).sort(function () { return Math.random() - 0.5; });
    }
    var fig = pickFiguralMix(seed + 313, 6, 2);
    return hots.concat(num, fig).sort(function () { return rng() - 0.5; });
  }

  /* ========================================================================
     5. INTERACTIVE DRILLING MODAL (Zero Lag, Connected to Progres Saya)
     ======================================================================== */
  var IC_CAL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="m9 16 2 2 4-4"/></svg>';
  var IC_NUM = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 7h8M8 12h2M14 12h2M8 16h2M14 16h2"/></svg>';
  var IC_CASE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 4 7v6c0 5 3.4 7.7 8 9 4.6-1.3 8-4 8-9V7l-8-4Z"/><path d="m9.5 12.5 1.8 1.8 3.7-3.8"/></svg>';
  var IC_FIG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 3 21 19 3 19"/><circle cx="12" cy="14" r="2.2"/></svg>';
  var IC_BOLT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/></svg>';
  var IC_ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>';
  var IC_REFRESH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/></svg>';
  var IC_CLOSE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>';

  function todayStr() {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function logDrillActivity(count) {
    try {
      var td = todayStr();
      // 1. Update skd-actlog (Heatmap & Kalender Mingguan di Progres Saya)
      var act = lsJson("skd-actlog", {});
      if (!act || typeof act !== "object" || Array.isArray(act)) act = {};
      act[td] = (+act[td] || 0) + count;
      lsSet("skd-actlog", JSON.stringify(act));
      // 2. Update skd-day (Misi Harian & Target Soal Hari Ini)
      var day = lsJson("skd-day", {});
      if (!day || day.d !== td) day = { d: td, n: 0 };
      day.n = (+day.n || 0) + count;
      lsSet("skd-day", JSON.stringify(day));
      // 3. Update skd-streak (Streak Belajar Harian)
      var sk = lsJson("skd-streak", null);
      if (!sk || typeof sk !== "object") sk = { last: "", n: 0, best: 0 };
      if (sk.last !== td) {
        var yest = new Date();
        yest.setDate(yest.getDate() - 1);
        var ys = yest.getFullYear() + "-" + String(yest.getMonth() + 1).padStart(2, "0") + "-" + String(yest.getDate()).padStart(2, "0");
        sk.n = (sk.last === ys ? (+sk.n || 0) + 1 : 1);
        sk.last = td;
        sk.best = Math.max(+sk.best || 0, sk.n);
        lsSet("skd-streak", JSON.stringify(sk));
      }
    } catch (e) {}
  }
  function getDrillStats() {
    var dh = lsJson("skd-drill-hist", []);
    if (!Array.isArray(dh) || !dh.length) return null;
    var sumPct = 0;
    for (var i = 0; i < dh.length; i++) sumPct += (+dh[i].pct || 0);
    return { count: dh.length, avg: Math.round(sumPct / dh.length) };
  }

  function refreshDrillStatBadge() {
    var el = document.getElementById("skdDrillStat");
    if (!el) return;
    var st = getDrillStats();
    if (!st) { el.hidden = true; return; }
    el.hidden = false;
    el.textContent = st.count + " sesi · Rata-rata " + st.avg + "%";
  }

  var activeKeyHandler = null;
  var drillTimerId = null;
  function stopDrillTimer() {
    if (drillTimerId) { clearInterval(drillTimerId); drillTimerId = null; }
  }
  function closeDrillModal() {
    stopDrillTimer();
    var ov = document.getElementById("skdDrillOv");
    if (ov) ov.hidden = true;
    document.documentElement.classList.remove("skd-drill-open");
    if (activeKeyHandler) {
      document.removeEventListener("keydown", activeKeyHandler, true);
      activeKeyHandler = null;
    }
  }

  function stripHtmlPlain(s) {
    return String(s || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  }
  function saveToWrongBook(item) {
    try {
      var wb = lsJson("wrong-book", []);
      if (!Array.isArray(wb)) wb = [];
      var qTxt = stripHtmlPlain(item.q).slice(0, 260);
      if (!qTxt) return false;
      var dup = wb.some(function (x) { return x && x.q === qTxt; });
      if (!dup) {
        wb.push({
          sid: "drill",
          g: item.g || "Drilling",
          q: qTxt,
          o: item.fig ? null : item.o,
          a: item.a,
          e: stripHtmlPlain(item.e).slice(0, 320),
          t: Date.now()
        });
        if (wb.length > 80) wb = wb.slice(-80);
        lsSet("wrong-book", JSON.stringify(wb));
        try { window.dispatchEvent(new Event("skd-pd-change")); } catch (e) {}
      }
      return true;
    } catch (e) { return false; }
  }

  var DRILL_WIP_KEY = "skd-drill-wip-v1";
  function saveDrillWip(data) {
    try {
      if (!data || !Array.isArray(data.questions) || data.idx >= data.questions.length) {
        localStorage.removeItem(DRILL_WIP_KEY);
      } else {
        localStorage.setItem(DRILL_WIP_KEY, JSON.stringify(data));
      }
    } catch (e) {}
  }
  function loadDrillWip() {
    try {
      var raw = lsJson(DRILL_WIP_KEY, null);
      if (!raw || !Array.isArray(raw.questions) || !raw.questions.length) return null;
      if (typeof raw.idx !== "number" || raw.idx < 0 || raw.idx >= raw.questions.length) return null;
      if (raw.ts && (Date.now() - raw.ts) > 48 * 3600 * 1000) return null;
      return raw;
    } catch (e) { return null; }
  }
  function renderDrillWipBanner() {
    var el = document.getElementById("skdDrillWip");
    if (!el) return;
    var w = loadDrillWip();
    if (!w) { el.hidden = true; el.innerHTML = ""; return; }
    el.hidden = false;
    el.innerHTML =
      '<div class="skd-wip-txt"><b>Sesi belum selesai:</b> ' + esc(w.title || "Drilling") +
      ' <span>(lanjut soal ' + (w.idx + 1) + '/' + w.questions.length + ')</span></div>' +
      '<div class="skd-wip-acts">' +
        '<button type="button" class="skd-wip-go" id="drWipGo">Lanjutkan →</button>' +
        '<button type="button" class="skd-wip-del" id="drWipDel" aria-label="Buang sesi belum selesai">Buang</button>' +
      '</div>';
    el.querySelector("#drWipGo").onclick = function () {
      openDrillModal(w.title || "Drilling", w.questions, function () {
        saveDrillWip(null);
        renderDrillWipBanner();
        var fresh = document.getElementById("skdDrillFreshBtn");
        if (fresh) fresh.click();
      }, Object.assign({}, w.opts || {}, { resumeState: w }));
    };
    el.querySelector("#drWipDel").onclick = function () {
      saveDrillWip(null);
      renderDrillWipBanner();
    };
  }

  function openDrillModal(title, questions, onRefresh, opts) {
    opts = opts || {};
    var ov = document.getElementById("skdDrillOv");
    if (!ov) {
      ov = document.createElement("div");
      ov.id = "skdDrillOv";
      ov.setAttribute("role", "dialog");
      ov.setAttribute("aria-modal", "true");
      ov.innerHTML = '<div class="skd-drill-box" id="skdDrillBox" tabindex="-1"></div>';
      ov.addEventListener("click", function (ev) {
        if (ev.target === ov) {
          if (typeof ov._onBackdrop === "function") ov._onBackdrop();
          else closeDrillModal();
        }
      });
      document.body.appendChild(ov);
    }
    var box = ov.querySelector("#skdDrillBox");
    var rs = opts.resumeState;
    questions = rs ? rs.questions.slice() : (questions || []).map(shuffleOpts);
    var idx = rs ? (rs.idx || 0) : 0;
    var score = rs ? (rs.score || 0) : 0;
    var picks = rs && Array.isArray(rs.picks) ? rs.picks.slice() : [];
    var timerSec = opts.timerSec || 50;
    var timerOn = opts.autoTimer ? true : (lsGet("skd-dr-timer", "0") === "1");
    var L = ["A", "B", "C", "D", "E"];
    var curLocked = false;

    function saveCurrentWip() {
      if (idx >= questions.length) return;
      var saveIdx = curLocked ? Math.min(questions.length, idx + 1) : idx;
      saveDrillWip({
        title: title,
        questions: questions,
        idx: saveIdx,
        score: score,
        picks: picks,
        opts: { autoTimer: !!opts.autoTimer, timerSec: timerSec },
        ts: Date.now()
      });
      renderDrillWipBanner();
    }

    function showExitGuard(mode) {
      if (idx >= questions.length) {
        if (mode === "refresh" && onRefresh) onRefresh();
        else closeDrillModal();
        return;
      }
      var old = box.querySelector("#drExitGuard");
      if (old) { old.remove(); return; }
      var g = document.createElement("div");
      g.id = "drExitGuard";
      g.className = "skd-dr-guard";
      g.setAttribute("role", "alertdialog");
      var isRef = mode === "refresh";
      g.innerHTML =
        '<div class="skd-dr-guard-t">' +
          (isRef
            ? '<b>Ganti paket soal baru?</b><span>Progres sesi ini (' + (idx + 1) + '/' + questions.length + ') bakal diganti paket baru.</span>'
            : '<b>Mau jeda dulu?</b><span>Progres Drilling (' + (idx + 1) + '/' + questions.length + ') aman dan bisa dilanjutin kapan aja.</span>') +
        '</div>' +
        '<div class="skd-dr-guard-acts">' +
          '<button type="button" class="skd-dr-gbtn is-keep" id="drGKeep">Lanjut Kerjakan</button>' +
          (isRef
            ? '<button type="button" class="skd-dr-gbtn is-warn" id="drGRef">Ya, Acak Baru</button>'
            : '<button type="button" class="skd-dr-gbtn is-save" id="drGSave">Simpan &amp; Keluar</button><button type="button" class="skd-dr-gbtn is-warn" id="drGDrop">Buang Sesi</button>') +
        '</div>';
      var topEl = box.querySelector(".skd-dr-top");
      if (topEl && topEl.parentNode) topEl.insertAdjacentElement("afterend", g);
      else box.insertBefore(g, box.firstChild);
      g.querySelector("#drGKeep").onclick = function () { g.remove(); };
      if (isRef) {
        g.querySelector("#drGRef").onclick = function () {
          g.remove();
          saveDrillWip(null);
          renderDrillWipBanner();
          if (onRefresh) onRefresh();
        };
      } else {
        g.querySelector("#drGSave").onclick = function () {
          saveCurrentWip();
          closeDrillModal();
          if (typeof window.__skdToast === "function") {
            window.__skdToast("Progres Drilling disimpan! Klik 'Lanjutkan' kapan saja.", 2600);
          }
        };
        g.querySelector("#drGDrop").onclick = function () {
          saveDrillWip(null);
          renderDrillWipBanner();
          closeDrillModal();
        };
      }
    }

    ov._onBackdrop = function () {
      if (idx >= questions.length) { closeDrillModal(); return; }
      if (typeof window.__skdToast === "function") {
        window.__skdToast("Drilling masih jalan! Klik tombol ✕ di pojok kanan kalau mau simpan & keluar.", 2200);
      }
    };

    if (activeKeyHandler) document.removeEventListener("keydown", activeKeyHandler, true);
    activeKeyHandler = function (ev) {
      if (!ov || ov.hidden) return;
      if (ev.key === "Escape") { ev.preventDefault(); ev.stopPropagation(); showExitGuard("exit"); return; }
      var k = String(ev.key || "").toUpperCase();
      var optIdx = k >= "1" && k <= "5" ? (+k - 1) : L.indexOf(k);
      if (optIdx >= 0) {
        var btn = box.querySelector('.skd-dr-opt[data-j="' + optIdx + '"]:not(:disabled)');
        if (btn) { ev.preventDefault(); ev.stopPropagation(); btn.click(); }
        return;
      }
      if (ev.key === "Enter" || ev.key === "ArrowRight") {
        var nx = box.querySelector("#drNx:not([hidden])");
        if (nx) {
          ev.preventDefault();
          ev.stopPropagation();
          nx.click();
        } else if (ev.key === "Enter" && document.activeElement && !ov.contains(document.activeElement)) {
          ev.preventDefault();
          ev.stopPropagation();
        }
      }
    };
    document.addEventListener("keydown", activeKeyHandler, true);

    function render() {
      stopDrillTimer();
      if (idx >= questions.length) {
        saveDrillWip(null);
        renderDrillWipBanner();
        var pct = Math.round((score / questions.length) * 100);
        var wrong = questions.length - score;
        var verdict = pct >= 80 ? "Tajam banget! Pertahankan ritme ini." : (pct >= 60 ? "Udah solid, ulangi lagi biar makin refleks." : "Pemanasan bagus, coba acak paket baru biar makin hafal polanya.");
        try {
          var dh = lsJson("skd-drill-hist", []);
          if (!Array.isArray(dh)) dh = [];
          dh.push({ t: Date.now(), title: title, ok: score, n: questions.length, pct: pct });
          if (dh.length > 30) dh = dh.slice(-30);
          lsSet("skd-drill-hist", JSON.stringify(dh));
          logDrillActivity(questions.length);
          window.dispatchEvent(new Event("skd-pd-change"));
          window.dispatchEvent(new Event("skd-radar"));
          window.dispatchEvent(new Event("skd-drill-done"));
          refreshDrillStatBadge();
          mountProgresDrillCard();
        } catch (e) {}

        var revGrid = questions.map(function (q, qi) {
          var isOk = picks[qi] === q.a;
          return '<button type="button" class="skd-dr-rnum ' + (isOk ? "is-ok" : "is-no") + '" data-ri="' + qi + '" title="Lihat soal ' + (qi + 1) + '">' + (qi + 1) + '</button>';
        }).join("");

        box.innerHTML =
          '<div class="skd-dr-top">' +
            '<div class="skd-dr-title-wrap"><span class="skd-dr-cat">Hasil Drilling</span><h3>' + esc(title) + '</h3></div>' +
            '<button type="button" class="skd-dr-x" id="drX" aria-label="Tutup">' + IC_CLOSE + '</button>' +
          '</div>' +
          '<div class="skd-dr-res">' +
            '<div class="skd-dr-pct' + (pct >= 75 ? ' is-hi' : (pct >= 50 ? ' is-mid' : ' is-lo')) + '">' + pct + '%</div>' +
            '<p class="skd-dr-verdict">' + esc(verdict) + '</p>' +
            '<div class="skd-dr-kpis">' +
              '<div class="skd-dr-kpi is-ok"><b>' + score + '</b><span>Benar</span></div>' +
              '<div class="skd-dr-kpi is-no"><b>' + wrong + '</b><span>Salah</span></div>' +
              '<div class="skd-dr-kpi"><b>' + questions.length + '</b><span>Total</span></div>' +
            '</div>' +
            '<div class="skd-dr-saved">Tersimpan otomatis ke Progres Saya</div>' +
            '<div class="skd-dr-revwrap">' +
              '<div class="skd-dr-revttl">Review Cepat (ketuk nomor untuk lihat pembahasan)</div>' +
              '<div class="skd-dr-rgrid">' + revGrid + '</div>' +
              '<div class="skd-dr-rbox" id="drRevBox" hidden></div>' +
            '</div>' +
          '</div>' +
          '<div class="skd-dr-foot">' +
            '<button type="button" class="skd-dr-act is-sec" id="drDone">Kembali</button>' +
            '<button type="button" class="skd-dr-act is-pri" id="drFresh">' + IC_REFRESH + '<span>Acak Soal Baru</span></button>' +
          '</div>';
        box.querySelector("#drX").onclick = closeDrillModal;
        box.querySelector("#drDone").onclick = closeDrillModal;
        box.querySelector("#drFresh").onclick = function () { if (onRefresh) onRefresh(); };
        box.querySelectorAll(".skd-dr-rnum").forEach(function (rb) {
          rb.onclick = function () {
            var ri = +rb.dataset.ri;
            var rq = questions[ri];
            var rp = picks[ri];
            box.querySelectorAll(".skd-dr-rnum").forEach(function (x) { x.classList.toggle("is-cur", x === rb); });
            var rbox = box.querySelector("#drRevBox");
            rbox.hidden = false;
            rbox.innerHTML =
              '<div class="skd-dr-rbox-hd"><b>Soal #' + (ri + 1) + ' · ' + esc(rq.g) + '</b><span>Jawaban lu: ' + (rp != null ? L[rp] : "-") + ' · Kunci: ' + L[rq.a] + '</span></div>' +
              '<div class="skd-dr-rbox-q">' + rq.q + '</div>' +
              '<div class="skd-dr-rbox-e">' + rq.e + '</div>';
            if (typeof window.__skdFormatFracs === "function") setTimeout(window.__skdFormatFracs, 20);
          };
        });
        return;
      }
      var it = questions[idx];
      var prog = Math.round(((idx + 1) / questions.length) * 100);
      var isTkp = /TKP/i.test(it.g || "");
      box.innerHTML =
        '<div class="skd-dr-top">' +
          '<div class="skd-dr-title-wrap"><span class="skd-dr-cat">' + esc(it.g) + '</span><h3>' + esc(title) + '</h3></div>' +
          '<div class="skd-dr-top-acts">' +
            '<button type="button" class="skd-dr-fz" onclick="window.__skdStepFz&&window.__skdStepFz(-1)" title="Perkecil soal & opsi">A-</button>' +
            '<button type="button" class="skd-dr-fz" onclick="window.__skdStepFz&&window.__skdStepFz(1)" title="Perbesar soal & opsi">A+</button>' +
            '<button type="button" class="skd-dr-tbtn' + (timerOn ? ' is-on' : '') + '" id="drTimerBtn" title="Toggle target 50 detik per soal">⏱ ' + (timerOn ? '50d' : 'Timer') + '</button>' +
            '<button type="button" class="skd-dr-x" id="drX" aria-label="Tutup">' + IC_CLOSE + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="skd-dr-prog-row">' +
          '<div class="skd-dr-prog"><i style="width:' + prog + '%"></i></div>' +
          '<span class="skd-dr-step"><b>' + (idx + 1) + '</b>/' + questions.length + '</span>' +
          '<span class="skd-dr-score">✓ ' + score + '</span>' +
        '</div>' +
        '<div class="skd-dr-q">' + it.q + '</div>' +
        '<div class="skd-dr-opts' + (it.fig ? ' is-fig' : '') + '">' +
          it.o.map(function (opt, j) {
            return '<button type="button" class="skd-dr-opt' + (it.fig ? ' is-fig' : '') + '" data-j="' + j + '" title="Klik kanan untuk coret opsi"><span class="skd-dr-key">' + L[j] + '</span><span class="skd-dr-txt">' + opt + '</span></button>';
          }).join("") +
        '</div>' +
        '<div class="skd-dr-fb" id="drFb" hidden></div>' +
        '<div class="skd-dr-foot">' +
          '<button type="button" class="skd-dr-act is-sec" id="drRe">' + IC_REFRESH + '<span>Acak Paket Baru</span></button>' +
          '<button type="button" class="skd-dr-act is-pri" id="drNx" hidden><span>' + (idx + 1 >= questions.length ? "Lihat Hasil" : "Soal Berikutnya") + '</span>' + IC_ARROW + '</button>' +
        '</div>';
      box.querySelector("#drX").onclick = function () { showExitGuard("exit"); };
      box.querySelector("#drRe").onclick = function () { showExitGuard("refresh"); };

      var locked = false;
      curLocked = false;
      var qStartMs = Date.now();
      var tBtn = box.querySelector("#drTimerBtn");
      var leftSec = timerSec;
      function startQTimer() {
        stopDrillTimer();
        if (!timerOn || locked) return;
        leftSec = timerSec;
        tBtn.textContent = "⏱ " + leftSec + "d";
        tBtn.classList.remove("is-warn", "is-bad");
        drillTimerId = setInterval(function () {
          if (document.hidden || locked) return;
          leftSec--;
          tBtn.textContent = "⏱ " + Math.max(0, leftSec) + "d";
          tBtn.classList.toggle("is-warn", leftSec <= Math.round(timerSec * 0.4) && leftSec > 10);
          tBtn.classList.toggle("is-bad", leftSec <= 10);
          if (leftSec <= 0) {
            stopDrillTimer();
            tBtn.textContent = "⏱ Habis";
          }
        }, 1000);
      }
      tBtn.onclick = function () {
        timerOn = !timerOn;
        lsSet("skd-dr-timer", timerOn ? "1" : "0");
        tBtn.classList.toggle("is-on", timerOn);
        if (timerOn) startQTimer();
        else { stopDrillTimer(); tBtn.textContent = "⏱ Timer"; tBtn.classList.remove("is-warn", "is-bad"); }
      };
      if (timerOn) startQTimer();

      box.querySelectorAll(".skd-dr-opt").forEach(function (b) {
        /* #41: Coret opsi salah (klik kanan di desktop atau tahan 420ms di HP) */
        b.addEventListener("contextmenu", function (ev) {
          if (locked) return;
          ev.preventDefault();
          b.classList.toggle("is-struck");
        });
        var lpT = null, lpFired = false;
        b.addEventListener("pointerdown", function () {
          if (locked) return;
          lpFired = false;
          lpT = setTimeout(function () {
            lpFired = true;
            b.classList.toggle("is-struck");
            try { if (navigator.vibrate) navigator.vibrate(12); } catch (e) {}
          }, 420);
        }, { passive: true });
        var clearLp = function () { if (lpT) { clearTimeout(lpT); lpT = null; } };
        b.addEventListener("pointerup", clearLp, { passive: true });
        b.addEventListener("pointerleave", clearLp, { passive: true });
        b.addEventListener("pointercancel", clearLp, { passive: true });

        b.onclick = function () {
          if (lpFired) { lpFired = false; return; }
          if (locked) return;
          locked = true;
          curLocked = true;
          stopDrillTimer();
          var pick = +b.dataset.j, ok = pick === it.a;
          picks[idx] = pick;
          if (ok) score++;
          saveDrillWip({
            title: title,
            questions: questions,
            idx: idx + 1,
            score: score,
            picks: picks,
            opts: { autoTimer: !!opts.autoTimer, timerSec: timerSec },
            ts: Date.now()
          });
          renderDrillWipBanner();
          /* #28: Catat akurasi per tipe pola Drilling */
          try {
            var dtMap = lsJson("skd-drill-types", {});
            if (!dtMap || typeof dtMap !== "object" || Array.isArray(dtMap)) dtMap = {};
            var gKey = String(it.g || "Umum").replace(/\s*\(HOTS\)\s*/i, "").trim().slice(0, 38);
            var curG = dtMap[gKey] || { ok: 0, n: 0 };
            curG.n = (+curG.n || 0) + 1;
            if (ok) curG.ok = (+curG.ok || 0) + 1;
            dtMap[gKey] = curG;
            lsSet("skd-drill-types", JSON.stringify(dtMap));
          } catch (e) {}
          var pickScore = (isTkp && Array.isArray(it.s) && typeof it.s[pick] === "number") ? it.s[pick] : (ok ? 5 : 0);
          box.querySelectorAll(".skd-dr-opt").forEach(function (x, j) {
            x.disabled = true;
            x.classList.remove("is-struck");
            if (j === it.a) x.classList.add("is-ok");
            else if (j === pick) x.classList.add("is-no");
            else x.classList.add("is-dim");
            if (isTkp && Array.isArray(it.s) && typeof it.s[j] === "number") {
              var scVal = it.s[j];
              var pTag = document.createElement("span");
              pTag.className = scVal === 5 ? "skd-dr-tkp5" : ("skd-dr-tkp-sc is-s" + scVal);
              pTag.textContent = "Skor " + scVal;
              x.appendChild(pTag);
            }
          });
          var scEl = box.querySelector(".skd-dr-score");
          if (scEl) scEl.textContent = "✓ " + score;
          var fb = box.querySelector("#drFb");
          fb.hidden = false;
          fb.className = "skd-dr-fb " + (ok ? "is-ok" : "is-no");
          var elapsedSec = Math.max(1, Math.round((Date.now() - qStartMs) / 1000));
          var elFmt = elapsedSec >= 60 ? (Math.floor(elapsedSec / 60) + "m " + (elapsedSec % 60) + "d") : (elapsedSec + " dtk");
          var paceLbl = elapsedSec <= 50 ? "Cepat" : (elapsedSec <= 75 ? "Pas" : "Agak lama");
          if (tBtn) tBtn.textContent = "⏱ " + elFmt;
          var hdTxt = (ok
            ? (isTkp ? "✓ Tepat! Pilihan lu (" + L[pick] + ") = Skor 5" : "✓ Jawaban Tepat!")
            : (isTkp
                ? (pickScore === 4 ? "Hampir pas! " : "") + "Pilihan lu (" + L[pick] + ") = Skor " + pickScore + " · Skor 5 di " + L[it.a]
                : "Belum Pas · Kunci " + L[it.a])) + " · ⏱ " + elFmt + " (" + paceLbl + ")";
          var pickWhy = "";
          if (isTkp && !ok) {
            var rTxt = (Array.isArray(it.r) && it.r[pick])
              ? it.r[pick]
              : (pickScore === 4
                  ? "Niat dan sikapnya udah bagus banget, cuma kalah satu langkah solusi atau koordinasi resmi dibanding opsi Skor 5."
                  : "Masih kalah pas dibanding Skor 5 karena cenderung nunda solusi inti, kurang gerak aktif, atau keluar dari jalur resmi.");
            pickWhy = '<div class="skd-dr-why"><b>Kenapa pilihan lu (' + L[pick] + ' · Skor ' + pickScore + '):</b> ' + esc(rTxt) + '</div>';
          }
          fb.innerHTML =
            '<div class="skd-dr-fb-hd"><span>' + hdTxt + '</span>' +
            '<button type="button" class="skd-dr-wb" id="drSaveWb">+ Buku Salah</button></div>' +
            pickWhy +
            '<p>' + (isTkp ? '<b>Kenapa ' + L[it.a] + ' = Skor 5:</b> ' : '') + it.e + '</p>';
          var wbBtn = fb.querySelector("#drSaveWb");
          if (wbBtn) {
            wbBtn.onclick = function () {
              if (saveToWrongBook(it)) {
                wbBtn.textContent = "✓ Tersimpan";
                wbBtn.disabled = true;
              }
            };
          }
          if (typeof window.__skdFormatFracs === "function") setTimeout(window.__skdFormatFracs, 20);
          var nx = box.querySelector("#drNx");
          nx.hidden = false;
          nx.onclick = function () { idx++; render(); };
        };
      });
      if (typeof window.__skdFormatFracs === "function") setTimeout(window.__skdFormatFracs, 25);
    }

    ov.hidden = false;
    document.documentElement.classList.add("skd-drill-open");
    try {
      if (document.activeElement && typeof document.activeElement.blur === "function") document.activeElement.blur();
      if (box && typeof box.focus === "function") box.focus({ preventScroll: true });
    } catch (e) {}
    render();
  }

  function mountProgresDrillCard() {
    var panel = document.getElementById("bpPanel");
    if (!panel) return;
    var dh = lsJson("skd-drill-hist", []);
    var old = document.getElementById("skdPgDrillCard");
    if (!Array.isArray(dh) || !dh.length) {
      if (old) old.remove();
      return;
    }
    var st = getDrillStats();
    var recent = dh.slice(-3).reverse();
    var dtMap = lsJson("skd-drill-types", {});
    var typeChips = "";
    if (dtMap && typeof dtMap === "object" && !Array.isArray(dtMap)) {
      var entries = Object.keys(dtMap).map(function (k) {
        var v = dtMap[k] || {};
        var n = +v.n || 0, ok = +v.ok || 0;
        return { k: k, n: n, pct: n ? Math.round((ok / n) * 100) : 0 };
      }).filter(function (x) { return x.n >= 2; }).sort(function (a, b) { return a.pct - b.pct; }).slice(0, 5);
      if (entries.length) {
        typeChips = '<div class="skd-pg-dr-types"><span>Akurasi per tipe pola:</span>' +
          entries.map(function (x) {
            var c = x.pct >= 75 ? "is-ok" : (x.pct >= 50 ? "is-mid" : "is-no");
            return '<em class="' + c + '">' + esc(x.k) + ' · ' + x.pct + '%</em>';
          }).join("") + '</div>';
      }
    }
    var el = old || document.createElement("section");
    el.id = "skdPgDrillCard";
    el.className = "skd-pg-drill";
    el.innerHTML =
      '<div class="skd-pg-dr-hd">' +
        '<div><h3>Riwayat Drilling Soal Segar</h3><small>' + st.count + ' sesi selesai · Rata-rata akurasi ' + st.avg + '%</small></div>' +
        '<button type="button" class="skd-dr-act is-pri" id="pgDrGo"><span>Drilling Lagi</span>' + IC_ARROW + '</button>' +
      '</div>' +
      '<div class="skd-pg-dr-list">' +
        recent.map(function (r) {
          var dt = new Date(r.t || Date.now()).toLocaleDateString("id-ID", { day: "numeric", month: "short" });
          var cls = r.pct >= 75 ? "is-ok" : (r.pct >= 50 ? "is-mid" : "is-no");
          return '<div class="skd-pg-dr-row"><b>' + esc(r.title || "Drilling") + '</b><span>' + dt + '</span><i class="' + cls + '">' + r.ok + '/' + r.n + ' (' + r.pct + '%)</i></div>';
        }).join("") +
      '</div>' + typeChips;
    if (!old) panel.appendChild(el);
    var go = el.querySelector("#pgDrGo");
    if (go) {
      go.onclick = function () {
        var dy = getDailyInfo();
        var runD = function (s) { openDrillModal("Drilling Harian · " + dy.label, buildDailySet(s), function () { runD(Date.now()); }); };
        runD(dy.seed);
      };
    }
  }

  /* ========================================================================
     6. MOUNT UI (Mode Ringan Toggle + Drilling Card on #peta)
     ======================================================================== */
  function mountUI() {
    // A. Mode Ringan toggle in sidebar (gantikan #skdEcoBtn duplikat)
    var oldEco = document.getElementById("skdEcoBtn");
    if (oldEco) oldEco.hidden = true;
    var anchorNav = document.getElementById("skdInfoBtn") || document.getElementById("navMotiBox");
    if (anchorNav && !document.getElementById("skdLiteBtn")) {
      var lb = document.createElement("button");
      lb.id = "skdLiteBtn";
      lb.type = "button";
      var curOn = document.documentElement.classList.contains("skd-lite");
      lb.className = "skd-lite-btn" + (curOn ? " is-on" : "");
      lb.setAttribute("aria-pressed", String(curOn));
      lb.innerHTML = '<span class="skd-lite-lbl"><i class="skd-lite-ic">' + IC_BOLT + '</i><span>Mode Ringan</span></span><b>' + (curOn ? "ON" : "OFF") + '</b>';
      lb.title = "Matikan animasi & efek blur agar super lancar di HP spek rendah";
      lb.onclick = function () {
        var next = !document.documentElement.classList.contains("skd-lite");
        applyLite(next, true);
      };
      anchorNav.insertAdjacentElement("afterend", lb);
    }

    // A2. Mode Ringan pill khusus Mobile di dalam Hero Beranda (desktop pakai sidebar)
    var hero = document.querySelector("header.home .hero");
    if (hero && !document.getElementById("skdLiteMobBtn")) {
      var mb = document.createElement("button");
      mb.id = "skdLiteMobBtn";
      mb.type = "button";
      var curOnM = document.documentElement.classList.contains("skd-lite");
      mb.className = "skd-lite-btn skd-lite-mob" + (curOnM ? " is-on" : "");
      mb.setAttribute("aria-pressed", String(curOnM));
      mb.innerHTML = '<span class="skd-lite-lbl">' + IC_BOLT + '<span>Mode Ringan</span></span><b>' + (curOnM ? "ON" : "OFF") + '</b>';
      mb.title = "Matikan animasi & efek berat agar lancar di HP spek rendah";
      mb.onclick = function () {
        var next = !document.documentElement.classList.contains("skd-lite");
        applyLite(next, true);
      };
      hero.appendChild(mb);
    }

    // B. Drilling Soal Segar & Harian Card on #peta
    var peta = document.getElementById("peta");
    if (peta && !peta.querySelector("#skdDrillCard")) {
      var dy = getDailyInfo();
      var st = getDrillStats();
      var card = document.createElement("section");
      card.id = "skdDrillCard";
      card.className = "skd-drill-card";
      card.setAttribute("aria-label", "Drilling Soal Segar dan Harian");
      card.innerHTML =
        '<div class="skd-drill-top">' +
          '<div class="skd-drill-titles">' +
            '<h2>Drilling Soal Harian</h2>' +
            '<p class="skd-drill-sub">Soal baru beda dari latihan bab · masuk otomatis ke Progres Saya</p>' +
          '</div>' +
          '<div class="skd-drill-badges">' +
            '<span class="skd-drill-week">Sesi #' + dy.slotNum + ' · Ganti ' + esc(dy.leftLbl) + '</span>' +
            '<button type="button" class="skd-drill-fresh" id="skdDrillFreshBtn" title="Acak paket drilling baru sekarang tanpa menunggu">' + IC_REFRESH + '<span>Paket Baru</span></button>' +
            '<button type="button" class="skd-drill-rem" id="skdDrillRemBtn" title="Atur pengingat harian untuk menyelesaikan drilling"></button>' +
            '<span class="skd-drill-stat" id="skdDrillStat"' + (st ? '' : ' hidden') + '>' + (st ? (st.count + ' sesi · Rata-rata ' + st.avg + '%') : '') + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="skd-drill-rem-pop" id="skdDrillRemPop" hidden></div>' +
        '<div class="skd-drill-rem-ban" id="skdDrillRemBan" hidden></div>' +
        '<div class="skd-drill-wip" id="skdDrillWip" hidden></div>' +
        '<div class="skd-drill-stage">' +
          '<svg class="skd-drill-wave" viewBox="0 0 900 120" preserveAspectRatio="none" aria-hidden="true">' +
            '<path d="M-20,92 C140,18 290,18 450,62 C610,106 760,102 920,30" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="10 10" stroke-linecap="round"/>' +
          '</svg>' +
          '<div class="skd-drill-grid">' +
            '<button type="button" class="skd-drill-btn is-hero" id="drBtnWeek">' +
              '<span class="skd-db-ic">' + IC_CAL + '</span>' +
              '<b>Gabungan Harian</b>' +
              '<small>25 soal campur<br>ganti tiap 4 jam</small>' +
              '<span class="skd-db-pill">Mulai →</span>' +
            '</button>' +
            '<button type="button" class="skd-drill-btn is-case" id="drSubTwk">' +
              '<span class="skd-db-ic">' + IC_CASE + '</span>' +
              '<b>Drilling TWK</b>' +
              '<small>15 soal penalaran<br>&amp; teks panjang</small>' +
              '<span class="skd-db-pill">TWK HOTS</span>' +
            '</button>' +
            '<button type="button" class="skd-drill-btn is-num" id="drSubTiu">' +
              '<span class="skd-db-ic">' + IC_NUM + '</span>' +
              '<b>Drilling TIU</b>' +
              '<small>15 soal numerik,<br>logika &amp; figural</small>' +
              '<span class="skd-db-pill">TIU HOTS</span>' +
            '</button>' +
            '<button type="button" class="skd-drill-btn is-fig" id="drSubTkp54">' +
              '<span class="skd-db-ic">' + IC_CASE + '</span>' +
              '<b>Drilling TKP</b>' +
              '<small>20 soal jebakan<br>skor 5 vs 4</small>' +
              '<span class="skd-db-pill">TKP 5 vs 4</span>' +
            '</button>' +
            '<button type="button" class="skd-drill-btn is-num" id="drBtnNum">' +
              '<span class="skd-db-ic">' + IC_NUM + '</span>' +
              '<b>TIU Numerik Fresh</b>' +
              '<small>15 pola hitungan<br>&amp; deret baru</small>' +
              '<span class="skd-db-pill">Tak terbatas</span>' +
            '</button>' +
            '<button type="button" class="skd-drill-btn is-fig" id="drBtnFig">' +
              '<span class="skd-db-ic">' + IC_FIG + '</span>' +
              '<b>Figural HOTS</b>' +
              '<small>Matriks, rotasi &amp;<br>pola figural sulit</small>' +
              '<span class="skd-db-pill">20 soal baru</span>' +
            '</button>' +
            '<button type="button" class="skd-drill-btn is-speed" id="drSpeed30">' +
              '<span class="skd-db-ic">' + IC_BOLT + '</span>' +
              '<b>Berhitung 30 Detik</b>' +
              '<small>15 soal kilat<br>timer 30 dtk/soal</small>' +
              '<span class="skd-db-pill">Speed Drill</span>' +
            '</button>' +
            '<button type="button" class="skd-drill-btn is-case" id="drBtnHots">' +
              '<span class="skd-db-ic">' + IC_CASE + '</span>' +
              '<b>Kasus Super-HOTS</b>' +
              '<small>TWK &amp; TKP 674<br>opsi mirip &amp; ketat</small>' +
              '<span class="skd-db-pill">' + getSuperHotsBank().length + ' kasus</span>' +
            '</button>' +
          '</div>' +
        '</div>' +
        '<div class="skd-mix-bar">' +
          '<span class="skd-mix-lbl">Gabungan Semua Bab (1 Subtes Penuh):</span>' +
          '<div class="skd-mix-btns">' +
            '<button type="button" class="skd-mix-btn" id="drMixTwk"><b>TWK Gabungan</b><span>30 soal</span></button>' +
            '<button type="button" class="skd-mix-btn" id="drMixTiu"><b>TIU Gabungan</b><span>35 soal</span></button>' +
            '<button type="button" class="skd-mix-btn" id="drMixTkp"><b>TKP Gabungan</b><span>45 soal</span></button>' +
          '</div>' +
        '</div>';
      var grp = peta.querySelector("#groups");
      if (grp) grp.insertAdjacentElement("beforebegin", card);
      else peta.appendChild(card);

      card.querySelector("#drBtnWeek").onclick = function () {
        var cur = getDailyInfo();
        var runD = function (s, extraTag) { openDrillModal("Drilling Sesi #" + cur.slotNum + (extraTag ? " · Baru" : " · " + cur.label), buildDailySet(s), function () { runD(Date.now(), true); }); };
        runD(cur.seed, false);
      };
      var freshBtn = card.querySelector("#skdDrillFreshBtn");
      if (freshBtn) {
        freshBtn.onclick = function () {
          var runFresh = function (s) { openDrillModal("Drilling Paket Baru · Acak Segar", buildDailySet(s), function () { runFresh(Date.now() + Math.floor(Math.random() * 9999)); }); };
          runFresh(Date.now() + Math.floor(Math.random() * 9999));
        };
      }

      /* ---- v500: Pengingat Harian Drilling (Non-Popup, Ringan) ---- */
      var REM_KEY = "skd-drill-rem-hh";
      var REM_NOTIF_KEY = "skd-drill-rem-notified";
      var remBtn = card.querySelector("#skdDrillRemBtn");
      var remPop = card.querySelector("#skdDrillRemPop");
      var remBan = card.querySelector("#skdDrillRemBan");
      function todayIso() {
        var d = new Date();
        return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
      }
      function didDrillToday() {
        try {
          var arr = lsJson("skd-drill-hist", []);
          if (!Array.isArray(arr) || !arr.length) return false;
          var tk = todayIso();
          return arr.some(function (r) {
            if (!r || !r.t) return false;
            var rd = new Date(r.t);
            var rk = rd.getFullYear() + "-" + String(rd.getMonth() + 1).padStart(2, "0") + "-" + String(rd.getDate()).padStart(2, "0");
            return rk === tk;
          });
        } catch (_) { return false; }
      }
      function renderReminderUI() {
        var hh = lsGet(REM_KEY, "");
        var done = didDrillToday();
        if (remBtn) {
          remBtn.classList.toggle("is-done", done);
          remBtn.classList.toggle("is-on", !done && !!hh);
          remBtn.textContent = done
            ? "✓ Drilling hari ini beres"
            : (hh ? ("🔔 Pengingat " + hh + ":00") : "🔔 Pengingat Harian");
        }
        if (remBan) {
          var nowH = new Date().getHours();
          var targetH = hh ? parseInt(hh, 10) : -1;
          var showDue = !done && targetH >= 0 && nowH >= targetH && lsGet("skd-drill-rem-dismiss", "") !== todayIso();
          remBan.hidden = !showDue;
          if (showDue) {
            remBan.innerHTML =
              '<span>⏰ <b>Waktunya Drilling Harian!</b> Selesaikan 1 sesi kilat hari ini biar ritme SKD tetap terjaga.</span>' +
              '<div class="skd-dr-rb-acts">' +
                '<button type="button" class="skd-dr-rb-go" id="drRemGo">Mulai Sekarang →</button>' +
                '<button type="button" class="skd-dr-rb-x" id="drRemX" aria-label="Tutup pengingat hari ini">×</button>' +
              '</div>';
            remBan.querySelector("#drRemGo").onclick = function () { card.querySelector("#drBtnWeek").click(); };
            remBan.querySelector("#drRemX").onclick = function () { lsSet("skd-drill-rem-dismiss", todayIso()); remBan.hidden = true; };
            if (lsGet(REM_NOTIF_KEY, "") !== todayIso() && typeof Notification !== "undefined" && Notification.permission === "granted") {
              lsSet(REM_NOTIF_KEY, todayIso());
              try { new Notification("Saku CPNS · Pengingat Drilling Harian", { body: "Yuk selesaikan 1 sesi Drilling Harian hari ini! Cuma 10 menit." }); } catch (_) {}
            }
          }
        }
      }
      if (remBtn && remPop) {
        remBtn.onclick = function () {
          var open = remPop.hidden;
          remPop.hidden = !open;
          if (!open) return;
          var cur = lsGet(REM_KEY, "");
          remPop.innerHTML =
            '<span class="skd-dr-rp-lbl">Ingatkan saya tiap jam:</span>' +
            ["07", "12", "18", "19", "20", "21"].map(function (h) {
              return '<button type="button" class="skd-dr-rp-b' + (cur === h ? ' is-on' : '') + '" data-rh="' + h + '">' + h + ':00</button>';
            }).join("") +
            (cur ? '<button type="button" class="skd-dr-rp-b is-off" data-rh="">Matikan</button>' : '');
          remPop.querySelectorAll("[data-rh]").forEach(function (b) {
            b.onclick = function () {
              var v = b.getAttribute("data-rh") || "";
              lsSet(REM_KEY, v);
              remPop.hidden = true;
              if (v && typeof Notification !== "undefined" && Notification.permission === "default") {
                try { Notification.requestPermission(); } catch (_) {}
              }
              renderReminderUI();
              if (typeof window.__skdToast === "function") {
                window.__skdToast(v ? ("Pengingat Drilling Harian aktif tiap pukul " + v + ":00 WIB") : "Pengingat Drilling Harian dimatikan", 2600);
              }
            };
          });
        };
      }
      renderReminderUI();
      renderDrillWipBanner();
      window.addEventListener("skd-drill-done", renderReminderUI);
      card.querySelector("#drBtnNum").onclick = function () {
        var runN = function () { openDrillModal("Drilling Numerik & Deret Fresh", genFreshNumericSet(Date.now(), 15), runN); };
        runN();
      };
      card.querySelector("#drBtnFig").onclick = function () {
        var runF = function () {
          var bkn = Array.isArray(window.SKD_FIGMATRIKS_2026) ? window.SKD_FIGMATRIKS_2026.slice().sort(function () { return Math.random() - 0.5; }).slice(0, 7) : [];
          var gen = typeof window.SKD_DRILL_FIGURAL === "function" ? window.SKD_DRILL_FIGURAL(Date.now(), 20 - bkn.length) : [];
          var list = bkn.concat(gen).sort(function () { return Math.random() - 0.5; });
          if (list.length) openDrillModal("Drilling Figural HOTS (20 Soal)", list, runF);
        };
        runF();
      };
      card.querySelector("#drBtnHots").onclick = function () {
        var runH = function () {
          var shuf = getSuperHotsBank().slice().sort(function () { return Math.random() - 0.5; }).slice(0, 20);
          openDrillModal("Drilling Kasus Super-HOTS TWK & TKP", shuf, runH);
        };
        runH();
      };
      card.querySelector("#drSubTwk").onclick = function () {
        var runT = function () {
          var list = getAllHotsBank().filter(function (x) { return /^TWK/i.test(x.g || ""); }).sort(function () { return Math.random() - 0.5; }).slice(0, 15);
          if (list.length) openDrillModal("Drilling Khusus TWK HOTS", list, runT);
        };
        runT();
      };
      card.querySelector("#drSubTiu").onclick = function () {
        var runI = function () {
          var num = genFreshNumericSet(Date.now(), 10);
          var bkn = Array.isArray(window.SKD_FIGMATRIKS_2026) ? window.SKD_FIGMATRIKS_2026.slice().sort(function () { return Math.random() - 0.5; }).slice(0, 2) : [];
          var fig = typeof window.SKD_DRILL_FIGURAL === "function" ? window.SKD_DRILL_FIGURAL(Date.now() + 99, 5 - bkn.length) : [];
          openDrillModal("Drilling Khusus TIU (Numerik + Figural)", num.concat(bkn, fig).sort(function () { return Math.random() - 0.5; }), runI);
        };
        runI();
      };
      card.querySelector("#drSubTkp54").onclick = function () {
        var runK = function () {
          var list = getAllHotsBank().filter(function (x) { return /^TKP/i.test(x.g || ""); }).sort(function () { return Math.random() - 0.5; }).slice(0, 20);
          if (list.length) openDrillModal("Drilling TKP Skor 5 vs 4 (20 Soal)", list, runK);
        };
        runK();
      };
      card.querySelector("#drSpeed30").onclick = function () {
        var runS = function () {
          openDrillModal("Berhitung Cepat 30 Detik (15 Soal)", genFreshNumericSet(Date.now(), 15), runS, { autoTimer: true, timerSec: 30 });
        };
        runS();
      };

      /* ---- v576 (#SV-3ZBN): Latihan Gabungan per Subtes (semua bab TWK/TIU/TKP, prioritaskan soal baru) ---- */
      var MIX_CFG = {
        TWK: {
          ids: ["nas", "int", "bela", "pancasila", "uud", "nkri", "bti", "bhs"],
          n: 30,
          title: "Latihan Gabungan TWK (30 Soal · Semua Bab)"
        },
        TIU: {
          ids: ["silo", "induktif", "analitis", "hitung", "deret", "banding", "cerita", "ctabel", "figserial", "figanalogi", "figmatriks"],
          n: 35,
          title: "Latihan Gabungan TIU (35 Soal · Semua Bab)"
        },
        TKP: {
          ids: ["pel", "jej", "sos", "tik", "prof", "anti"],
          n: 45,
          title: "Latihan Gabungan TKP (45 Soal · Semua Bab)"
        }
      };
      var MIX_LBL = {
        nas: "Nasionalisme", int: "Integritas", bela: "Bela Negara", pancasila: "Pancasila",
        uud: "UUD 1945", nkri: "NKRI", bti: "Bhinneka", bhs: "Bahasa Indonesia",
        silo: "Silogisme", induktif: "Analogi & Induktif", analitis: "Analitis",
        hitung: "Berhitung", deret: "Deret", banding: "Perbandingan", cerita: "Soal Cerita", ctabel: "Tabel",
        figserial: "Figural Serial", figanalogi: "Figural Analogi", figmatriks: "Figural Matriks",
        pel: "Pelayanan Publik", jej: "Jejaring Kerja", sos: "Sosial Budaya",
        tik: "TIK", prof: "Profesionalisme", anti: "Anti Radikalisme"
      };
      function buildSubtestMix(subKey) {
        var cfg = MIX_CFG[subKey];
        if (!cfg || typeof QZ === "undefined") return [];
        var seenArr = lsJson("skd-mix-seen-v1", []);
        if (!Array.isArray(seenArr)) seenArr = [];
        var seenMap = {};
        seenArr.forEach(function (k) { seenMap[k] = 1; });
        var unseen = [], seen = [], dedup = {};
        cfg.ids.forEach(function (cid) {
          var arr = QZ[cid];
          if (!Array.isArray(arr)) return;
          arr.forEach(function (q) {
            if (!q || !q.q || !Array.isArray(q.o) || q.o.length !== 5) return;
            var bestA = typeof q.a === "number" ? q.a : (Array.isArray(q.s) ? q.s.indexOf(Math.max.apply(null, q.s)) : 0);
            if (bestA < 0) bestA = 0;
            var fp = subKey + ":" + cid + ":" + stripHtmlPlain(q.q).slice(0, 44);
            if (dedup[fp]) return;
            dedup[fp] = 1;
            var item = {
              g: subKey + " · " + (MIX_LBL[cid] || cid.toUpperCase()),
              q: q.q,
              o: q.o.slice(),
              a: bestA,
              e: q.e || "",
              fig: /<svg/i.test(String(q.o[0] || "")),
              _fp: fp
            };
            if (seenMap[fp]) seen.push(item);
            else unseen.push(item);
          });
        });
        unseen.sort(function () { return Math.random() - 0.5; });
        seen.sort(function () { return Math.random() - 0.5; });
        var picked = unseen.concat(seen).slice(0, cfg.n);
        picked.forEach(function (it) {
          if (it._fp && !seenMap[it._fp]) {
            seenArr.push(it._fp);
            seenMap[it._fp] = 1;
          }
        });
        if (seenArr.length > 650) seenArr = seenArr.slice(-650);
        lsSet("skd-mix-seen-v1", JSON.stringify(seenArr));
        return picked;
      }
      function bindMix(btnId, subKey) {
        var b = card.querySelector(btnId);
        if (!b) return;
        b.onclick = function () {
          var runM = function () {
            var list = buildSubtestMix(subKey);
            if (list.length) openDrillModal(MIX_CFG[subKey].title, list, runM);
          };
          runM();
        };
      }
      bindMix("#drMixTwk", "TWK");
      bindMix("#drMixTiu", "TIU");
      bindMix("#drMixTkp", "TKP");
    }
  }

  var pgDrillT = 0;
  function schedPgDrill() {
    clearTimeout(pgDrillT);
    pgDrillT = setTimeout(mountProgresDrillCard, 120);
  }

  function init() {
    mountUI();
    mountProgresDrillCard();
    setTimeout(function () { mountUI(); mountProgresDrillCard(); }, 400);
    window.addEventListener("skd-pd-change", schedPgDrill);
    window.addEventListener("skd-radar", schedPgDrill);
    document.addEventListener("click", function (ev) {
      if (ev.target && ev.target.closest && ev.target.closest('[data-view="progres"]')) {
        schedPgDrill();
      }
    }, true);
    var bp = document.getElementById("bpPanel");
    if (bp && window.MutationObserver) {
      new MutationObserver(function () {
        if (!document.getElementById("skdPgDrillCard")) schedPgDrill();
      }).observe(bp, { childList: true });
    }
    if (document.documentElement.classList.contains("skd-lite")) {
      setTimeout(stripHeavySvgAnim, 600);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
