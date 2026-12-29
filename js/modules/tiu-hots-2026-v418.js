/* ==========================================================================
   Saku CPNS v418 - 14 Soal TIU HOTS 2026: Kecukupan Data (7) & Silogisme (7)
   Mengacu Kepmen PANRB 674/2026. Terhubung otomatis ke QZ (cerita, silo),
   __ARENA_NEW.tiu, dan SKD_DRILL_TIU_418 (Drilling TIU & Gabungan).
   ========================================================================== */
(function () {
  "use strict";
  try {
    var KD_OPTS = [
      "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
      "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
      "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
      "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.",
      "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan."
    ];

    var ITEMS = [
      /* ==================== KECUKUPAN DATA HOTS 2026 (7 soal) ==================== */
      {
        id: "cerita",
        q: "[Kecukupan Data 2026] Berapakah nilai bilangan bulat positif x? Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) x^2 - 7x + 12 = 0\n(2) x adalah bilangan genap.",
        o: KD_OPTS.slice(),
        a: 2,
        e: "Kunci C. Dari (1) diperoleh (x - 3)(x - 4) = 0 sehingga x = 3 atau x = 4 (belum tunggal, (1) saja tidak cukup). Dari (2) x genap punya banyak kemungkinan (2, 4, 6, ...), sehingga (2) saja tidak cukup. Jika (1) dan (2) digabung, satu-satunya nilai yang memenuhi adalah x = 4 (tunggal). Jadi dua pernyataan bersama-sama cukup."
      },
      {
        id: "cerita",
        q: "[Kecukupan Data 2026] Sebuah aula berbentuk persegi panjang akan dipasangi karpet penuh. Berapakah luas aula tersebut?\n(1) Keliling aula adalah 48 meter.\n(2) Perbandingan panjang dan lebar aula adalah 5 : 3.",
        o: KD_OPTS.slice(),
        a: 2,
        e: "Kunci C. Dari (1) saja, 2(p + l) = 48 -> p + l = 24, masih banyak pasangan (p, l) dengan luas berbeda. Dari (2) saja, p : l = 5 : 3 tanpa ukuran nyata belum memberi luas pasti. Jika digabung: 5k + 3k = 24 -> k = 3, sehingga p = 15 m, l = 9 m, dan luas pasti 135 m^2."
      },
      {
        id: "cerita",
        q: "[Kecukupan Data 2026] Apakah rata-rata nilai 5 peserta tes SKD lebih besar dari 80?\n(1) Nilai terendah dari kelima peserta tersebut adalah 82.\n(2) Median nilai kelima peserta tersebut adalah 84.",
        o: KD_OPTS.slice(),
        a: 0,
        e: "Kunci A. Dari (1) saja, jika nilai terendah sudah 82, maka seluruh 5 nilai >= 82 sehingga rata-ratanya PASTI >= 82 (> 80). Jadi (1) saja sudah cukup menjawab 'Ya'. Dari (2) saja, median 84 belum menjamin rata-rata > 80 (misal datanya 10, 10, 84, 85, 86 rata-ratanya 55)."
      },
      {
        id: "cerita",
        q: "[Kecukupan Data 2026] Dua pegawai, Ardi dan Bima, bekerja bersama menyusun arsip. Berapa jam waktu yang dibutuhkan jika mereka bekerja bersama-sama?\n(1) Ardi sendirian mampu menyelesaikan seluruh arsip dalam 6 jam.\n(2) Kecepatan kerja Bima adalah setengah dari kecepatan kerja Ardi.",
        o: KD_OPTS.slice(),
        a: 2,
        e: "Kunci C. Dari (1) saja kita belum tahu kecepatan Bima. Dari (2) saja kita hanya tahu rasio kecepatan tanpa satuan waktu pasti. Jika digabung: laju Ardi = 1/6 per jam, laju Bima = 1/12 per jam, total laju = 3/12 = 1/4 per jam -> selesai bersama dalam 4 jam."
      },
      {
        id: "cerita",
        q: "[Kecukupan Data 2026] Harga sebuah buku setelah mendapat dua kali diskon berturut-turut menjadi Rp144.000. Berapakah harga awal buku sebelum diskon?\n(1) Diskon pertama sebesar 20% dan diskon kedua sebesar 10%.\n(2) Total potongan harga yang diterima pembeli adalah Rp56.000.",
        o: KD_OPTS.slice(),
        a: 3,
        e: "Kunci D. Cek (1) saja: harga akhir = 0,8 x 0,9 x H = 0,72H = 144.000 -> H = Rp200.000 (cukup!). Cek (2) saja: H = harga akhir + total potongan = 144.000 + 56.000 = Rp200.000 (juga cukup!). Maka pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup."
      },
      {
        id: "cerita",
        q: "[Kecukupan Data 2026] Diketahui a dan b adalah bilangan real bukan nol. Apakah a > b?\n(1) a^2 > b^2\n(2) a - b > -2",
        o: KD_OPTS.slice(),
        a: 4,
        e: "Kunci E. Uji contoh penyangkal gabungan (1) dan (2): ambil a = 3, b = 2 -> a^2 = 9 > 4 dan a - b = 1 > -2 (di sini a > b). Sekarang ambil a = -2, b = -1 -> a^2 = 4 > 1 dan a - b = -1 > -2 (di sini a < b!). Karena kedua pernyataan bersama-sama masih menghasilkan 'Ya' dan 'Tidak', keduanya tidak cukup."
      },
      {
        id: "cerita",
        q: "[Kecukupan Data 2026] Pada sebuah instansi, berapa jumlah pegawai perempuan di divisi layanan?\n(1) Total pegawai di divisi layanan adalah 45 orang.\n(2) Selisih jumlah pegawai perempuan dan laki-laki adalah 9 orang.",
        o: KD_OPTS.slice(),
        a: 4,
        e: "Kunci E. Jebakan klasik BKN! Dari (1) P + L = 45. Dari (2) 'selisih' berarti |P - L| = 9, tidak disebutkan mana yang lebih banyak! Bisa jadi P = 27 dan L = 18, atau P = 18 dan L = 27. Karena nilai P tidak tunggal, pernyataan (1) dan (2) tidak cukup."
      },

      /* ==================== SILOGISME PENALARAN HOTS 2026 (7 soal) ==================== */
      {
        id: "silo",
        q: "[Silogisme HOTS 2026] Jika suatu instansi menerapkan layanan digital penuh, maka waktu antrean berkurang drastis. Jika waktu antrean berkurang drastis, maka tingkat kepuasan warga meningkat. Faktanya, tingkat kepuasan warga di Kecamatan X tidak meningkat. Kesimpulan yang paling tepat adalah...",
        o: [
          "Kecamatan X telah menerapkan layanan digital penuh namun belum disosialisasikan.",
          "Waktu antrean di Kecamatan X berkurang drastis meskipun warga belum puas.",
          "Kecamatan X tidak menerapkan layanan digital penuh.",
          "Sebagian warga Kecamatan X tidak membutuhkan layanan digital penuh.",
          "Layanan digital penuh di Kecamatan X sedang mengalami gangguan jaringan."
        ],
        a: 2,
        e: "Kunci C. Pola rantai: P -> Q dan Q -> R, sehingga P -> R. Fakta: ~R (kepuasan tidak meningkat). Dengan Modus Tollens (~R -> ~P), disimpulkan secara sah bahwa ~P: Kecamatan X tidak menerapkan layanan digital penuh."
      },
      {
        id: "silo",
        q: "[Silogisme HOTS 2026] Semua auditor internal yang lolos sertifikasi madya wajib menguasai analisis data. Sebagian pegawai di Inspektorat Daerah tidak menguasai analisis data. Kesimpulan yang paling sah adalah...",
        o: [
          "Semua pegawai Inspektorat Daerah belum lolos sertifikasi madya.",
          "Sebagian auditor internal bukan pegawai Inspektorat Daerah.",
          "Sebagian pegawai Inspektorat Daerah bukan auditor internal bersertifikasi madya.",
          "Semua pegawai yang menguasai analisis data pasti auditor internal madya.",
          "Tidak ada pegawai Inspektorat Daerah yang lolos sertifikasi madya."
        ],
        a: 2,
        e: "Kunci C. Premis 1: Semua A adalah B (kontraposisinya: jika bukan B, maka bukan A). Premis 2: Sebagian I adalah bukan B. Maka sah disimpulkan: sebagian I (pegawai Inspektorat) adalah bukan A (bukan auditor internal bersertifikasi madya). Opsi A dan E terlalu mutlak ('semua'/'tidak ada')."
      },
      {
        id: "silo",
        q: "[Silogisme HOTS 2026] Seorang pelamar CPNS dinyatakan gugur seleksi administrasi jika berkas ijazahnya tidak sesuai kualifikasi ATAU dokumen surat lamarannya tidak bermeterai sah. Raka ternyata lulus seleksi administrasi. Kesimpulan yang pasti benar adalah...",
        o: [
          "Berkas ijazah Raka sesuai kualifikasi atau surat lamarannya bermeterai sah.",
          "Berkas ijazah Raka sesuai kualifikasi dan surat lamarannya bermeterai sah.",
          "Berkas ijazah Raka sesuai kualifikasi tetapi surat lamarannya masih diperiksa.",
          "Raka pasti lulus seleksi kompetensi dasar pada tahap berikutnya.",
          "Surat lamaran Raka bermeterai sah meskipun ijazahnya belum dilegalisasi."
        ],
        a: 1,
        e: "Kunci B. Pola: (~I v ~M) -> Gugur. Fakta: ~Gugur (lulus). Dengan Modus Tollens + Hukum De Morgan: ~(~I v ~M) ekuivalen dengan (I ^ M). Jadi KEDUANYA wajib terpenuhi: ijazah sesuai kualifikasi DAN surat lamaran bermeterai sah."
      },
      {
        id: "silo",
        q: "[Silogisme HOTS 2026] Hanya peserta yang melampaui ambang batas TWK, TIU, dan TKP yang berhak mengikuti tahap SKB. Dina melampaui ambang batas TWK dan TIU, namun skor TKP-nya berada di bawah ambang batas. Kesimpulan yang sah adalah...",
        o: [
          "Dina tetap berhak mengikuti SKB jika total skornya masuk peringkat teratas.",
          "Dina tidak berhak mengikuti tahap SKB.",
          "Dina berhak mengikuti SKB khusus pada formasi yang masih kosong.",
          "Sebagian peserta dengan nilai TKP rendah masih dapat lulus ke tahap SKB.",
          "Dina perlu mengulang tes TKP sebelum mendaftar ulang tahap SKB."
        ],
        a: 1,
        e: "Kunci B. Kata 'Hanya X yang Y' berarti Y -> X (syarat perlu: untuk ikut SKB wajib lulus ketiga ambang batas). Karena syarat TKP tidak terpenuhi (~X), maka dengan Modus Tollens disimpulkan ~Y: Dina tidak berhak mengikuti tahap SKB."
      },
      {
        id: "silo",
        q: "[Silogisme HOTS 2026] Jika anggaran pelatihan disetujui bulan ini, maka semua pegawai baru mengikuti diklat daring. Ternyata ada pegawai baru yang tidak mengikuti diklat daring. Kesimpulan yang paling tepat adalah...",
        o: [
          "Anggaran pelatihan bulan ini hanya disetujui untuk sebagian pegawai lama.",
          "Sebagian anggaran pelatihan dialihkan untuk kegiatan rapat koordinasi.",
          "Anggaran pelatihan tidak disetujui bulan ini.",
          "Pegawai baru yang tidak ikut diklat daring mendapat penugasan lapangan.",
          "Semua pegawai baru menolak mengikuti jadwal diklat daring bulan ini."
        ],
        a: 2,
        e: "Kunci C. Ingkaran dari 'semua pegawai baru mengikuti diklat daring' (Q) adalah 'ada pegawai baru yang tidak mengikuti diklat daring' (~Q). Karena P -> Q dan terjadi ~Q, dengan Modus Tollens disimpulkan ~P: anggaran pelatihan tidak disetujui bulan ini."
      },
      {
        id: "silo",
        q: "[Silogisme HOTS 2026] Semua laporan keuangan yang sah telah diperiksa bendahara. Beberapa dokumen di meja kepala dinas belum diperiksa bendahara. Kesimpulan yang sah dari kedua pernyataan tersebut adalah...",
        o: [
          "Semua dokumen di meja kepala dinas bukan laporan keuangan yang sah.",
          "Beberapa laporan keuangan yang sah berada di meja kepala dinas.",
          "Beberapa dokumen di meja kepala dinas bukan laporan keuangan yang sah.",
          "Tidak ada laporan keuangan yang sah di meja kepala dinas.",
          "Semua dokumen yang telah diperiksa bendahara adalah laporan keuangan sah."
        ],
        a: 2,
        e: "Kunci C. Premis 1: Semua L adalah P (jika ~P maka ~L). Premis 2: Beberapa D adalah ~P. Maka sah disimpulkan: beberapa D (dokumen di meja kepala dinas) adalah ~L (bukan laporan keuangan yang sah). Opsi E salah karena membalik implikasi (konvers)."
      },
      {
        id: "silo",
        q: "[Silogisme HOTS 2026] Tidak ada pegawai yang melanggar kode etik mendapat predikat teladan. Sementara itu, setiap penerima beasiswa tugas belajar berasal dari kelompok pegawai berpredikat teladan. Kesimpulan yang pasti benar adalah...",
        o: [
          "Sebagian penerima beasiswa tugas belajar pernah melanggar kode etik ringan.",
          "Semua pegawai yang tidak melanggar kode etik menerima beasiswa tugas belajar.",
          "Tidak ada penerima beasiswa tugas belajar yang melanggar kode etik.",
          "Sebagian pegawai berpredikat teladan tidak berminat mendaftar tugas belajar.",
          "Penerima beasiswa tugas belajar hanya dipilih dari instansi pemerintah pusat."
        ],
        a: 2,
        e: "Kunci C. Premis 2: Semua B (beasiswa) adalah T (teladan). Premis 1: Tidak ada T yang M (melanggar kode etik). Gabungan rantai: semua B adalah T, dan tidak ada T yang M -> tidak ada B yang M (tidak ada penerima beasiswa tugas belajar yang melanggar kode etik)."
      }
    ];

    if (typeof QZ !== "undefined") {
      ITEMS.forEach(function (it) {
        if (!Array.isArray(QZ[it.id])) QZ[it.id] = [];
        var dup = QZ[it.id].some(function (x) { return x && x.q === it.q; });
        if (!dup) QZ[it.id].push({ q: it.q, o: it.o, a: it.a, e: it.e, _tiu418: 1 });
      });
    }
    if (window.__ARENA_NEW && Array.isArray(window.__ARENA_NEW.tiu)) {
      var existing = new Set(window.__ARENA_NEW.tiu.map(function (r) { return String(r[1] || ""); }));
      ITEMS.forEach(function (it) {
        if (!existing.has(it.q)) window.__ARENA_NEW.tiu.push([it.id, it.q, it.o, it.a, it.e]);
      });
    }
    var GMAP = { cerita: "TIU · Kecukupan Data (HOTS 2026)", silo: "TIU · Silogisme (HOTS 2026)" };
    window.SKD_DRILL_TIU_418 = ITEMS.map(function (it) {
      return { g: GMAP[it.id] || "TIU · Penalaran (HOTS 2026)", q: it.q, o: it.o, a: it.a, e: it.e };
    });
  } catch (e) {
    console.error("tiu-hots-2026-v418", e);
  }
})();
