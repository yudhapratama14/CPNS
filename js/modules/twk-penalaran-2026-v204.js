/* ==========================================================================
   Saku CPNS — Strategi & Bank Soal TWK Penalaran HOTS 2026/2027 (v204)
   Core Framework 5 Langkah Menaklukkan Soal TWK Penalaran (a–e):
   a. Tentukan apa yang diminta pertanyaan (nilai / alasan / tindakan / dampak)
   b. Temukan informasi penentu di kasus (alasan, kendala inti, perubahan)
   c. Hubungkan tindakan dengan konsep kebangsaan yang tepat
   d. Bandingkan 2+ opsi yang SAMA-SAMA BAIK → pilih yg paling langsung jawab masalah
   e. Pastikan alasan didukung teks soal (anti menambah asumsi/dugaan sendiri!)
   + Masuk ke Materi (MATERI), Latihan Soal (QZ), dan Pool Tryout (__ARENA_NEW.twk)!
   ========================================================================== */
(function () {
  "use strict";
  try {
    var STRAT_HTML =
      '<h4>5 Strategi Wajib Menaklukkan Soal TWK Penalaran 2026/2027 (Saat Semua Opsi Terdengar Baik!)</h4>' +
      '<div class="skd-buku-card">' +
        '<div class="bk-hd"><b>Peta 5 Langkah Jawab TWK Penalaran (Anti-Terkecoh Opsi Mirip!)</b></div>' +
        '<div style="font-size:13.5px;line-height:1.65;color:#1E293B;display:grid;gap:7px">' +
          '<div><b>a. Tentukan apa yang diminta pertanyaan:</b> Cek apakah soal menanyakan <i>nilai, alasan, tindakan, dampak,</i> atau <i>bukti penerapan</i>. Satu peristiwa bisa punya jawaban berbeda tergantung pertanyaannya!</div>' +
          '<div><b>b. Temukan informasi penentu di teks:</b> Cari kendala inti, alasan seseorang bertindak, atau fakta kunci (mis. <i>"pembaca cadangan sudah ada"</i>, <i>"warga sungkan"</i>, <i>"motif daerah berbeda diberi label sama"</i>).</div>' +
          '<div><b>c. Hubungkan tindakan dengan konsep kebangsaan yang tepat:</b> Satu tindakan sering terlihat memuat banyak nilai — bedakan berdasarkan aspek yang disoroti soal.</div>' +
          '<div><b>d. Bandingkan opsi yang sama-sama baik:</b> Periksa <i>persoalan inti apa</i> yang benar-benar diselesaikan tiap opsi. Pilih yang <b>paling langsung menjawab akar masalah</b> di teks!</div>' +
          '<div><b>e. Anti-Mengarang Asumsi Sendiri:</b> Pastikan alasan memilih jawaban <b>100% didukung informasi di soal</b>. Waspadai opsi yang baru terasa benar setelah lu menambahkan dugaan sendiri!</div>' +
        '</div>' +
      '</div>';

    if (typeof MATERI !== "undefined") {
      ["nas", "int", "bela", "pancasila"].forEach(function (id) {
        if (typeof MATERI[id] === "string" && MATERI[id].indexOf("5 Strategi Wajib Menaklukkan Soal TWK") < 0) {
          MATERI[id] += STRAT_HTML;
        }
      });
    }

    var TWK_PENALARAN = [
      {
        id: "nas",
        q: "Siswa menggunakan aplikasi desain buatan luar negeri untuk membuat poster budaya Indonesia. Poster mereka menarik, tetapi beberapa motif dari daerah berbeda diberi keterangan yang sama karena mengikuti label bawaan aplikasi. Langkah yang paling tepat untuk menjaga identitas nasional dalam kegiatan tersebut adalah...",
        o: [
          "Mengutamakan aplikasi buatan dalam negeri ketika menyusun poster budaya berikutnya",
          "Memilih motif yang paling dikenal masyarakat agar ciri khas Indonesia mudah dikenali",
          "Mencocokkan motif dengan keterangan dari daerah asal sebelum menampilkan hasil desain",
          "Menambahkan lebih banyak motif daerah agar poster menggambarkan keragaman budaya Indonesia",
          "Memberi keterangan \"Warisan Budaya Indonesia\" pada poster untuk menegaskan identitas bersama"
        ],
        a: 2,
        e: "Kunci C. Akar masalah di soal adalah motif dari daerah berbeda diberi label keterangan yang sama. Opsi C paling langsung menyelesaikan masalah itu. Opsi A (ganti aplikasi) tidak memperbaiki poster saat ini; B membatasi keragaman; D menambah motif tanpa membenahi label salah; E terlalu umum sehingga asal tiap motif tetap kabur."
      },
      {
        id: "nas",
        q: "Pada Hari Pahlawan, Dita mendapat kehormatan membacakan ikrar di acara kabupaten. Pada jam yang sama, sebuah desa membutuhkan pendamping untuk mewawancarai veteran yang hanya dapat hadir hari itu. Dita berpengalaman mendampingi wawancara, sedangkan panitia kabupaten sudah menyiapkan pembaca ikrar cadangan. Sikap Dita yang paling mencerminkan patriotisme adalah...",
        o: [
          "Tetap membacakan ikrar dan menyiapkan daftar pertanyaan agar pemuda desa dapat memandu wawancara",
          "Berkoordinasi agar pembaca cadangan menggantikannya dan mendampingi pemuda desa mewawancarai veteran",
          "Mengundang veteran ke acara kabupaten agar kesaksiannya dapat didengar oleh peserta yang lebih banyak",
          "Membagi waktunya di kedua lokasi agar ia tetap berperan dalam acara kabupaten dan kegiatan desa",
          "Menuntaskan tugas di kabupaten dan membantu menyunting hasil wawancara desa setelah acara selesai"
        ],
        a: 1,
        e: "Kunci B. Informasi penentu: Dita berpengalaman mendampingi wawancara (veteran hanya bisa hari itu) & panitia kabupaten sudah punya pembaca cadangan. Dita rela melepas kehormatan pribadi demi peran yang paling butuh keahliannya sekaligus tetap bertanggung jawab lewat koordinasi. Opsi A/E tidak menggantikan pendampingan langsung saat wawancara; C menghilangkan kesempatan pemuda desa; D tidak realistis karena jamnya sama."
      },
      {
        id: "int",
        q: "Menjelang pilkada, seorang tokoh warga mengedarkan daftar dukungan untuk calon pilihannya. Ia menyebut pengisian daftar itu sukarela, tetapi membawakannya dari rumah ke rumah sambil didampingi ketua RT. Beberapa warga menandatangani daftar karena sungkan. Langkah ketua RT yang paling tepat untuk menjaga kebebasan pemilih adalah...",
        o: [
          "Berhenti mendampingi pengumpulan dukungan dan menjelaskan bahwa warga bebas menolak tanpa perlu memberi alasan",
          "Memberi kesempatan yang sama kepada pendukung calon lain untuk mengedarkan daftar melalui kunjungan serupa",
          "Menitipkan daftar di rumah setiap warga agar mereka memiliki waktu mempertimbangkan dukungan sebelum mengembalikannya",
          "Menjaga kerahasiaan nama penanda tangan agar pilihan warga tidak menjadi bahan pembicaraan di lingkungan",
          "Menjelaskan bahwa tanda tangan tersebut tidak mengikat pilihan warga ketika memberikan suara di bilik suara"
        ],
        a: 0,
        e: "Kunci A. Akar masalahnya adalah rasa sungkan warga akibat kehadiran ketua RT saat kunjungan rumah. Dengan menarik diri dan menegaskan warga bebas menolak tanpa alasan, tekanan sosial langsung hilang. Opsi B justru menggandakan tekanan dari calon lain; C/D/E tidak menghilangkan sumber tekanan sosial tersebut."
      },
      {
        id: "bela",
        q: "Seusai pendidikan bela negara, peserta mampu menjelaskan pentingnya kepedulian terhadap keamanan lingkungan. Panitia ingin mengetahui apakah nilai itu sudah diterapkan dalam kehidupan warga. Temuan yang paling kuat mendukung kesimpulan tersebut adalah...",
        o: [
          "Peserta mampu menjelaskan tindakan yang sesuai ketika diberi contoh gangguan keamanan yang baru",
          "Jumlah warga yang mendaftar untuk mengikuti pendidikan bela negara berikutnya mengalami peningkatan",
          "Peserta menyelesaikan simulasi keamanan dengan pembagian peran yang telah ditetapkan oleh panitia",
          "Perwakilan peserta menyusun rencana kegiatan keamanan yang mendapat persetujuan dalam pertemuan warga",
          "Warga memperbaiki cara melaporkan gangguan di lingkungannya dan tetap menjalankannya setelah pendampingan berakhir"
        ],
        a: 4,
        e: "Kunci E. Pertanyaan menuntut bukti bahwa nilai sudah DITERAPKAN di kehidupan nyata warga. Opsi E menunjukkan perubahan perilaku nyata yang tetap berjalan mandiri pascapendampingan. Opsi A masih tahap teori/pengetahuan; B sebatas minat mendaftar; C masih simulasi terarah panitia; D baru rencana/kesepakatan, belum bukti pelaksanaan."
      },
      {
        id: "pancasila",
        q: "Musyawarah desa akan memilih satu prioritas pembangunan. Dusun Timur mengusulkan perbaikan jalan tani. Dalam rapat, terungkap bahwa jembatan rusak di dusun lain juga menjadi jalur utama pengiriman hasil panen Dusun Timur. Sikap wakil Dusun Timur yang paling mencerminkan sila keempat Pancasila adalah...",
        o: [
          "Tetap mendukung jalan usaha tani karena usulan itu merupakan hasil musyawarah warga yang diwakilinya",
          "Mengalihkan dukungan kepada perbaikan jembatan sebagai bentuk penghormatan terhadap kepentingan dusun lain",
          "Menyampaikan alasan usulan warganya dan mengajak forum menimbang kedua usulan berdasarkan dampaknya bagi warga desa",
          "Mengusulkan pemungutan suara setelah setiap wakil menyampaikan pilihan agar semua dusun memiliki suara yang setara",
          "Mengusulkan agar dana dibagi sama besar sehingga setiap dusun memperoleh bagian untuk memulai pekerjaannya"
        ],
        a: 2,
        e: "Kunci C. Sila ke-4 menuntut musyawarah hikmat kebijaksanaan: wakil tetap menyampaikan aspirasi dusunnya sekaligus mengajak forum menimbang informasi baru (dampak jembatan bagi seluruh desa) secara objektif. Opsi A mengabaikan info baru; B langsung pindah pilihan sebelum dibahas bersama; D langsung voting sebelum musyawarah; E melenceng dari tujuan memilih satu prioritas."
      }
    ];

    /* 1. Tambah ke Latihan Soal (QZ) */
    if (typeof QZ !== "undefined") {
      TWK_PENALARAN.forEach(function (it) {
        if (!Array.isArray(QZ[it.id])) QZ[it.id] = [];
        if (!QZ[it.id].some(function (ex) { return ex && ex.q === it.q; })) {
          QZ[it.id].push({ q: it.q, o: it.o, a: it.a, e: it.e, _twk204: 1 });
        }
      });
    }

    /* 2. Tambah juga ke Pool Tryout Arena (__ARENA_NEW.twk) saat Arena dimuat */
    function pushToArena() {
      if (!window.__ARENA_NEW || !Array.isArray(window.__ARENA_NEW.twk)) return false;
      TWK_PENALARAN.forEach(function (it) {
        if (!window.__ARENA_NEW.twk.some(function (row) { return row && row[1] === it.q; })) {
          window.__ARENA_NEW.twk.push([it.id, it.q, it.o, it.a, it.e]);
        }
      });
      return true;
    }
    if (!pushToArena() && typeof window.__skdLoadArena === "function") {
      var origLoad = window.__skdLoadArena;
      window.__skdLoadArena = function () {
        var res = origLoad.apply(this, arguments);
        setTimeout(pushToArena, 800);
        setTimeout(pushToArena, 2500);
        return res;
      };
    }
  } catch (e) {
    try { console.error("twk-penalaran-2026-v204", e); } catch (_) {}
  }
})();
