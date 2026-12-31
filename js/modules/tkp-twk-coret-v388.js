/* ==========================================================================
   Saku CPNS v388 - Coret-Coretan Stikman SVG (TWK pelengkap + Seluruh TKP)
   Menggunakan mesin papan tulis window.__cr (gaya MA atau MK? + Perbesar).
   Khusus TWK & TKP (TIU tidak diubah karena TIU memakai coretan rumus/hitung).
   ========================================================================== */
(function () {
  "use strict";
  try {
    var C = window.__cr;
    if (!C || typeof MATERI === "undefined" || MATERI.__tkpTwkCoret388) return;
    MATERI.__tkpTwkCoret388 = 1;

    var tx = C.tx, p = C.p, box = C.box, line = C.line, man = C.man, wr = C.wr;
    var Y = C.Y, B = C.B, R = C.R, G = "#1FA971", PR = C.PR;

    function dash(d) {
      return p(d, 'fill="none" stroke="currentColor" stroke-opacity=".3" stroke-width="2" stroke-dasharray="5 6"');
    }

    function ins(k, heading, svgHtml) {
      var s = MATERI[k];
      if (typeof s !== "string" || !svgHtml) return;
      var a = "<h4>" + heading + "</h4>";
      var i = s.indexOf(a);
      if (i < 0) {
        MATERI[k] = s + svgHtml;
        return;
      }
      var j = s.indexOf("<h4", i + a.length);
      if (j < 0) j = s.length;
      MATERI[k] = s.slice(0, j) + svgHtml + s.slice(j);
    }

    /* Helper: papan banding 2 kolom bergaya "MA atau MK?" dengan stikman kiri-kanan + kotak bawah */
    function vsBoard(id, title, leftName, leftItems, rightName, rightItems, footTitle, footSub, opts) {
      opts = opts || {};
      var lClr = opts.lClr || "gr";
      var rClr = opts.rClr || "rd";
      var fClr = opts.fClr || Y;
      var lProp = opts.lProp != null ? opts.lProp : 7;
      var rProp = opts.rProp != null ? opts.rProp : 1;
      var g = C.ul(title.length) +
        man(72, 114, [-13, 10], [20, 2]) + (PR[lProp] ? PR[lProp][2](72, 114) : "") +
        man(246, 114, [-13, 10], [16, -8], opts.rSad ? 1 : 0) + (PR[rProp] ? PR[rProp][2](246, 114) : "");

      var t = C.ttl(title) +
        tx(85, 140, 16, leftName, lClr, 1) +
        tx(255, 140, 16, rightName, rClr, 1);

      function col(arr, cx) {
        var y = 168;
        arr.forEach(function (item) {
          var lines = wr(item, 20, 3);
          lines.forEach(function (l, k) { t += tx(cx, y + k * 16, 14, l); });
          y += lines.length * 16 + 10;
        });
        return y;
      }

      var yL = col(leftItems, 85);
      var yR = col(rightItems, 255);
      var yBot = Math.max(yL, yR) + 4;
      g += dash("M170 40V" + yBot);

      var totalH = yBot + 18;
      if (footTitle) {
        var fLines = footSub ? wr(footSub, 38, 2) : [];
        var fH = 38 + fLines.length * 17;
        g += box("M10 " + (yBot + 10) + "h320v" + fH + "H10z", fClr);
        t += tx(170, yBot + 33, 16, footTitle, "bl", 1);
        fLines.forEach(function (l, k) {
          t += tx(170, yBot + 53 + k * 17, 14, l);
        });
        totalH = yBot + fH + 22;
      }
      var aria = title + ": " + leftName + " (" + leftItems.join(", ") + ") dibanding " + rightName + " (" + rightItems.join(", ") + ")";
      return C.wrapd(id, totalH, aria, g, t);
    }

    /* ======================================================================
       A. TWK PELENGKAP (BHS, INT, NKRI, BTI)
       ====================================================================== */

    /* 1. BHS: Kalimat Efektif vs Boros */
    ins("bhs", "Kalimat efektif", vsBoard(
      "coret388-bhs1",
      "Efektif atau Boros?",
      "Kalimat Efektif",
      ["Minimal ada Subjek + Predikat jelas", "Hemat kata, tidak mengulang makna", "Bentuk imbuhan sejajar (paralel)", "Logis dan sesuai EYD V"],
      "Pembunuh Efektif",
      ["Pleonasme (para hadirin, agar supaya)", "Subjek hilang karena kata depan di awal", "Imbuhan pincang (me- campur di-)", "Makna ganda (ambigu)"],
      "Cek cepat 3 detik:",
      "Coret 'bagi/dalam/kepada' di awal jika bikin subjek hilang",
      { lProp: 7, rProp: 5, rSad: 1 }
    ));

    /* 2. BHS: 4 Jebakan EYD V */
    ins("bhs", "Ejaan Bahasa Indonesia (EBI)", C.grid("coret388-bhs2", {
      t: "4 jebakan EYD V tersering",
      f: "baku: praktik, risiko, analisis, sistem, apotek",
      r: [
        ["di- pisah vs sambung", "tempat dipisah (di kantor), kata kerja disambung (ditulis)", 7],
        ["Huruf kapital", "nama geografi kapital (Gunung Merapi), jenis tidak (jeruk bali)", 4],
        ["Koma wajib", "sebelum sedangkan, melainkan, dan di depan rincian terakhir", 0],
        ["Imbuhan K-T-S-P", "luluh jika diikuti vokal (memengaruhi, memesona, menyukseskan)", 3]
      ]
    }));

    /* 3. INT: Gratifikasi vs Suap vs Pemerasan */
    (function () {
      var g = C.ul(25) + dash("M10 144H330M10 264H330") +
        man(52, 106, [-13, 10], [22, -6]) + box("M72 78h24v20H72z", Y) +
        man(38, 226, [-12, 10], [24, 0]) + man(88, 226, [-24, 0], [12, 10]) +
        man(52, 346, [-13, 10], [24, -10], 1) + line("M76 306h20", R);
      var t = C.ttl("Gratifikasi, Suap, Peras");
      var rows = [
        ["Gratifikasi", ["pemberian luas (tanpa janji di muka)", "WAJIB lapor KPK maks 30 hari kerja"], "aman jika lapor <= 30 hari", 106],
        ["Suap", ["kesepakatan dua pihak (transaksi)", "ada imbalan untuk mengarahkan keputusan"], "sama-sama salah (pemberi & penerima)", 226],
        ["Pemerasan", ["paksaan sepihak dari pejabat", "warga terpaksa memberi agar dilayani"], "inisiatif aktif dari oknum pejabat", 346]
      ];
      rows.forEach(function (r) {
        var f = r[3];
        t += tx(118, f - 40, 19, r[0], "gr", 1, "start") +
          tx(118, f - 20, 14, r[1][0], "", 0, "start") +
          tx(118, f - 3, 14, r[1][1], "", 0, "start") +
          tx(118, f + 16, 13, r[2], "sm", 0, "start");
      });
      t += tx(170, 396, 16, "kunci: sepakat = suap, paksa = peras, lapor 30 hari = gratifikasi", "rd", 1);
      ins("int", "Gratifikasi", C.wrapd("coret388-int1", 412, "Perbedaan gratifikasi wajib lapor KPK 30 hari kerja, suap kesepakatan dua pihak, dan pemerasan paksaan sepihak pejabat", g, t));
    })();

    /* 4. NKRI: Kesatuan vs Federal */
    ins("nkri", "Negara kesatuan dibanding negara federal", vsBoard(
      "coret388-nkri1",
      "Kesatuan atau Federal?",
      "Negara Kesatuan",
      ["Satu konstitusi dan satu kedaulatan", "Pemda mendapat wewenang dari pusat", "Perda tidak boleh bertentangan dengan UU", "Pasal 37(5): bentuk NKRI tidak dapat diubah"],
      "Negara Federal",
      ["Ada konstitusi negara bagian sendiri", "Kedaulatan terbagi pusat dan negara bagian", "Tiap negara bagian punya parlemen berdaulat", "Bukan sistem Indonesia (RIS hanya 1949-1950)"],
      "6 urusan absolut pusat (UU 23/2014):",
      "Polugri, pertahanan, keamanan, yustisi, moneter-fiskal, agama",
      { lProp: 3, rProp: 5 }
    ));

    /* 5. BTI: Asimilasi vs Akulturasi */
    ins("bti", "Keberagaman dan faktor pemersatu", vsBoard(
      "coret388-bti1",
      "Asimilasi atau Akulturasi?",
      "Akulturasi",
      ["Dua budaya berpadu jadi lebih kaya", "Ciri budaya asli TETAP terjaga", "Contoh: Masjid Kudus, musik keroncong"],
      "Asimilasi",
      ["Dua budaya melebur menjadi budaya baru", "Ciri budaya asli perlahan hilang", "Risiko jika dipaksa: menghapus identitas"],
      "Pegangan Bhinneka Tunggal Ika:",
      "Berbeda-beda tetap dihargai, bersatu dalam tujuan bangsa",
      { lClr: "gr", rClr: "bl", lProp: 2, rProp: 0 }
    ));

    /* ======================================================================
       B. SELURUH 6 MATERI TKP (PEL, JEJ, SOS, TIK, PROF, ANTI)
       ====================================================================== */

    /* 6. PEL (1): Alur 4 langkah hadapi warga marah */
    ins("pel", "Konsep", C.grid("coret388-pel1", {
      t: "Alur hadapi warga komplain",
      f: "tenang + empati + solusi sesuai SOP = skor 5",
      r: [
        ["1. Dengarkan tenang", "jangan memotong atau ikut emosi saat warga marah", 2],
        ["2. Minta maaf & empati", "akui ketidaknyamanan tanpa menyalahkan unit lain", 0],
        ["3. Solusi sesuai SOP", "tuntaskan sesuai aturan, bantu lansia/disabilitas prioritas", 4],
        ["4. Evaluasi layanan", "catat keluhan jadi bahan perbaikan sistem antrean", 7]
      ]
    }));

    /* 7. PEL (2): Skor 5 vs Skor 4 Pelayanan Publik */
    ins("pel", "Asas yang sering menjadi dasar jawaban", vsBoard(
      "coret388-pel2",
      "Pelayanan: Skor 5 vs 4",
      "Pilihan Skor 5",
      ["Tuntas hari ini sesuai SOP resmi", "Inklusif bagi lansia, ibu hamil, disabilitas", "Transparan soal syarat, biaya, dan waktu", "Proaktif memberi alternatif resmi bila terkendala"],
      "Jebakan Skor 3-4",
      ["Sopan tapi lempar ke loket lain tanpa bantu", "Menyuruh warga pulang & datang besok pagi", "Langgar SOP demi cepat (tanpa audit trail)", "Dahulukan kenalan atau keluarga sendiri"],
      "Rumus emas Pelayanan Publik:",
      "Ramah + cepat + tuntas + tetap patuh SOP (anti gratifikasi)",
      { lProp: 4, rProp: 5, rSad: 1 }
    ));

    /* 8. JEJ (1): Kolaborasi vs Jalan Sendiri */
    ins("jej", "Indikator perilaku ideal", vsBoard(
      "coret388-jej1",
      "Kolaborasi atau Sendiri?",
      "Jejaring Skor 5",
      ["Proaktif buka komunikasi lintas tim", "Bagi peran adil sesuai keahlian", "Dengar masukan rekan dengan terbuka", "Jaga relasi profesional jangka panjang"],
      "Jebakan Skor Rendah",
      ["Kerjakan semua sendirian biar cepat selesai", "Diam menunggu perintah atasan saja", "Menyalahkan tim lain saat target meleset", "Membentuk kubu eksklusif di kantor"],
      "Kunci Jejaring Kerja:",
      "Bukan sekadar akrab, tapi sinergi aktif mencapai target bersama",
      { lProp: 2, rProp: 5, rSad: 1 }
    ));

    /* 9. JEJ (2): Urutan menyelesaikan konflik tim */
    ins("jej", "Pendalaman: urutan menyelesaikan konflik", C.grid("coret388-jej2", {
      t: "Urutan redam konflik tim",
      f: "selesaikan di level terdekat dulu sebelum eskalasi",
      r: [
        ["1. Bicara 4 mata", "ajak diskusi tenang, jangan permalukan di grup ramai", 2],
        ["2. Fokus ke masalah", "bahas fakta dan dampak kerja, bukan serang pribadi", 7],
        ["3. Cari jalan tengah", "sepakati pembagian tugas dan tenggat yang adil", 0],
        ["4. Eskalasi terukur", "libatkan atasan hanya jika musyawarah benar-benar buntu", 4]
      ]
    }));

    /* 10. SOS (1): Adaptif vs Memaksa Seragam */
    ins("sos", "Indikator perilaku ideal", vsBoard(
      "coret388-sos1",
      "Inklusif atau Seragam?",
      "Sosial Budaya Skor 5",
      ["Hargai adat, bahasa, dan ibadah semua warga", "Netral dan adil tanpa memihak kelompok", "Jembatan mediasi saat ada gesekan warga", "Menyesuaikan cara komunikasi dengan budaya lokal"],
      "Jebakan Skor Rendah",
      ["Ikut suara mayoritas menekan hak minoritas", "Menyeragamkan semua kebiasaan lokal", "Menghindari warga yang berbeda latar belakang", "Bawa sentimen suku/agama ke keputusan kantor"],
      "Batas tegas Sosial Budaya:",
      "Hormati kearifan lokal selama tidak melanggar hukum & etika ASN",
      { lProp: 2, rProp: 1, rSad: 1 }
    ));

    /* 11. SOS (2): 4 langkah adaptasi di daerah baru */
    ins("sos", "Pendalaman: langkah beradaptasi di daerah baru", C.grid("coret388-sos2", {
      t: "Adaptasi ASN di daerah baru",
      f: "di mana bumi dipijak, aturan ASN tetap dijunjung",
      r: [
        ["1. Pelajari adat lokal", "kenali norma, sapaan, dan pantangan setempat", 7],
        ["2. Ramah & membaur", "hadir di kegiatan warga tanpa pilih-pilih kelompok", 2],
        ["3. Jaga netralitas", "tidak ikut konflik lokal atau kepentingan politik", 4],
        ["4. Edukasi santun", "jika adat bentrok aturan, jelaskan SOP dengan halus", 0]
      ]
    }));

    /* 12. TIK (1): Adaptif Digital vs Gagap/Bocor */
    ins("tik", "Indikator perilaku ideal", vsBoard(
      "coret388-tik1",
      "Cakap TIK atau Ceroboh?",
      "TIK Skor 5",
      ["Cepat belajar aplikasi & sistem SPBE baru", "Bantu rekan yang kesulitan adaptasi digital", "Pakai AI sebagai alat bantu + verifikasi manual", "Jaga rahasia data sesuai UU PDP"],
      "Jebakan Skor Rendah",
      ["Menolak sistem baru, bersikeras cara manual", "Unggah dokumen rahasia kantor ke AI publik", "Klik tautan/file APK asing tanpa cek sumber", "Bagikan foto data warga di status medsos"],
      "Aturan emas TIK & AI 2026:",
      "Manfaatkan teknologi untuk efisiensi, nol kompromi soal privasi data",
      { lProp: 7, rProp: 5, rSad: 1 }
    ));

    /* 13. TIK (2): Cek 4 hal sebelum share (anti hoaks) */
    ins("tik", "Pendalaman: literasi digital dan cek fakta", C.grid("coret388-tik2", {
      t: "Saring 4 langkah sebelum share",
      f: "ragu? tahan dulu, cek kanal resmi instansi",
      r: [
        ["1. Cek sumber resmi", "pastikan dari situs .go.id atau media terverifikasi", 7],
        ["2. Cek tanggal & konteks", "waspadai berita lama yang dipotong ulang", 5],
        ["3. Cek data sensitif", "jangan bocorkan NIK, nota dinas, atau dokumen terbatas", 1],
        ["4. Cek dampak publik", "hindari konten provokatif yang memecah belah", 4]
      ]
    }));

    /* 14. PROF (1): Profesional vs Campur Urusan */
    ins("prof", "Indikator perilaku ideal", vsBoard(
      "coret388-prof1",
      "Profesional atau Baper?",
      "Profesional Skor 5",
      ["Tuntaskan tugas tepat waktu sesuai target", "Akui kesalahan, segera perbaiki & evaluasi", "Pisahkan urusan pribadi dari kepentingan dinas", "Tetap netral di medsos & tahun politik"],
      "Jebakan Skor Rendah",
      ["Tunda deadline demi urusan pribadi non-darurat", "Menyalahkan rekan atau sistem saat salah", "Menunjukkan dukungan paslon di akun medsos", "Kerja asal selesai tanpa cek mutu"],
      "Kompas Profesionalisme (BerAKHLAK):",
      "Kompeten, akuntabel, disiplin waktu, dan netral penuh",
      { lProp: 3, rProp: 5, rSad: 1 }
    ));

    /* 15. PROF (2): Atasan minta langgar aturan */
    ins("prof", "Pendalaman: menyikapi perintah atasan", C.grid("coret388-prof2", {
      t: "Atasan minta langgar aturan?",
      f: "loyal pada aturan & negara, bukan pada pelanggaran",
      r: [
        ["1. Tetap sopan & tenang", "jangan langsung menolak kasar di depan umum", 2],
        ["2. Ingatkan 4 mata", "tunjukkan dasar hukum dan risiko audit secara objektif", 7],
        ["3. Beri opsi legal", "tawarkan solusi alternatif yang tetap sesuai SOP", 4],
        ["4. Tolak tegas jika ilegal", "tetap tolak bila melanggar hukum dan catat resmi", 1]
      ]
    }));

    /* 16. ANTI (1): Tangga Kritik vs Intoleran vs Radikal vs Teror */
    (function () {
      var rows = [
        ["1. Kritik", "masukan kebijakan secara damai & konstitusional (WAJAR)", G],
        ["2. Intoleran", "menolak hak beda pendapat, agama, atau budaya orang lain", Y],
        ["3. Radikal", "ingin ubah Pancasila/NKRI secara ekstrem & anti-negara", R],
        ["4. Terorisme", "pakai kekerasan dan rasa takut (tindak pidana berat)", R]
      ];
      var g = C.ul(24) + man(46, 384, [-13, 10], [22, -12]);
      var t = C.ttl("Beda kritik sampai teror");
      rows.forEach(function (r, i) {
        var y = 50 + i * 68;
        g += box("M10 " + y + "h320v60H10z", r[2]);
        t += tx(20, y + 20, 15, r[0], i === 0 ? "gr" : (i === 1 ? "bl" : "rd"), 1, "start");
        wr(r[1], 38, 2).forEach(function (l, k) {
          t += tx(20, y + 37 + k * 15, 12.5, l, "", 0, "start");
        });
      });
      t += tx(206, 354, 15, "Jangan salah cap!", "rd", 1) +
        tx(206, 374, 13.5, "Kritik damai bukan radikal;", "sm") +
        tx(206, 392, 13.5, "tolak kekerasan & anti-Pancasila", "sm");
      ins("anti", "Ciri paham radikal", C.wrapd("coret388-anti1", 412, "Empat tingkat berbeda: kritik kebijakan itu wajar, intoleran menolak perbedaan, radikal ingin mengubah Pancasila secara ekstrem, terorisme memakai kekerasan", g, t));
    })();

    /* 17. ANTI (2): Kapan Dialog, Kapan Lapor */
    ins("anti", "Pendalaman: urutan menyikapi rekan atau lingkungan", vsBoard(
      "coret388-anti2",
      "Dialog atau Lapor?",
      "Dialog Persuasif",
      ["Rekan baru bingung atau terpapar ringan", "Ajak diskusi tenang empat mata", "Kenalkan nilai moderasi & empat pilar", "Beri teladan sikap inklusif di kantor"],
      "Lapor Resmi",
      ["Sudah menyebar ajakan anti-NKRI/kekerasan", "Rekrutmen atau intimidasi di lingkungan kerja", "Laporkan ke atasan, inspektorat, atau BNPT", "Sertakan bukti objektif, bukan main hakim sendiri"],
      "Kunci Anti Radikalisme ASN:",
      "Cegah lewat dialog moderat, tegas melapor bila mengancam NKRI",
      { lClr: "gr", rClr: "rd", lProp: 2, rProp: 1 }
    ));

    /* ======================================================================
       C. CORETAN STIKMAN MATERI HOTS BKN 2026 (v538: PANCASILA, INT, NAS, BTI, UUD)
       ====================================================================== */

    /* 18. PANCASILA (1): Beda 4 Kedudukan Pancasila */
    ins("pancasila", "Peta 6 Kedudukan &amp; Fungsi Pancasila (Kunci Soal Pilihan Nomor 1-5)", C.grid("coret538-panc1", {
      t: "Beda 4 kedudukan Pancasila",
      f: "UU/negara = Dasar · filter/arah = Ideologi",
      r: [
        ["Dasar Negara", "cita-cita hukum & landasan susun UU/Perda", 7],
        ["Ideologi Negara", "filter budaya asing & arah pembangunan", 1],
        ["Pandangan Hidup", "pedoman sikap warga sehari-hari", 2],
        ["Kepribadian Bangsa", "ciri khas pembeda dengan bangsa lain", 3]
      ]
    }));

    /* 19. PANCASILA (2): Sila 2 vs Sila 5 + Hierarki Sila 1 vs Sila 4 */
    ins("pancasila", "Peta Kritis Pasangan Sila Rawan Ketuker &amp; Aturan Hierarki Sila (HOTS)", vsBoard(
      "coret538-panc2",
      "Sila 2 atau Sila 5?",
      "Sila 2 · Kemanusiaan",
      ["Prioritas evakuasi lansia & ibu hamil", "Tidak bedakan suku, ras, atau ekonomi", "Santunan anak yatim & korban bencana", "Bantu sesama atas dasar empati HAM"],
      "Sila 5 · Keadilan",
      ["Bagi tugas adil & jalankan kewajiban", "Hargai hasil karya orang lain", "Salurkan modal usaha pedagang kecil", "Pajak progresif & pemerataan ekonomi"],
      "Ingat Hierarki Sila!",
      "Rapat Sila 4 tidak boleh memangkas jadwal ibadah (Sila 1)",
      { lClr: "gr", rClr: "bl", lProp: 0, rProp: 6 }
    ));

    /* 20. INTEGRITAS (1): Bedah Fase 9 Nilai KPK ("[Nilai], karena ...") */
    ins("int", "Peta Pembeda 9 Nilai Integritas KPK di Soal HOTS (Model \"[Nilai], karena ...\")", C.grid("coret538-int1", {
      t: "Bedah fase nilai integritas",
      f: "Cek frasa setelah mengakui = Tanggung Jawab!",
      r: [
        ["Jujur (saat akui)", "berterus terang ada usulan atau salah ketik", 2],
        ["Tanggung Jawab", "tindak lanjuti mandat & ralat setelah akui", 4],
        ["Berani (ditekan)", "tolak intervensi & verifikasi faktual ke penerbit", 1],
        ["Adil vs Peduli", "Adil = patuh antrean · Peduli = bantu di luar tugas", 6]
      ]
    }));

    /* 21. INTEGRITAS (2): Trik Soal BKN 2026 "Kelima Pernyataan Berikut Benar" */
    ins("int", "Pola Baru BKN 2026: Soal \"Kelima Pernyataan Berikut Benar\" &amp; 4 Prinsip Integritas", vsBoard(
      "coret538-int2",
      "Soal 5 pernyataan benar",
      "Pilih yang Tepat",
      ["Patahkan dalih: pengawas tetap perlu diawasi", "Substansi: uang rakyat wajib tunjang proker", "Kewajiban spesifik (bocoran = rahasia jabatan)", "Mobil dinas = BMN · pilkada = netralitas ASN"],
      "Singkirkan Pengecoh",
      ["Fakta pinggiran yang tidak jawab klaim soal", "Dalih SPJ lengkap walau acara tak relevan", "Kewajiban terlalu umum (bekerja jujur & baik)", "Alasan semua orang lakukan atau jasa lama"],
      "Trik BKN 2026 (5 Opsi Benar):",
      "Jangan cari yang salah! Pilih yang paling spesifik & patahkan dalih",
      { lClr: "gr", rClr: "rd", lProp: 1, rProp: 4, rSad: 1 }
    ));

    /* 22. NASIONALISME (1): Jebakan Organisasi Pergerakan (SDI vs SI & BU vs IP) */
    ins("nas", "Peta Tujuan Utama &amp; Pembeda Organisasi Pergerakan Nasional (Jebakan Halus BKN)", vsBoard(
      "coret538-nas1",
      "SDI vs SI & BU vs IP",
      "Tahap Awal / Khusus",
      ["SDI (Solo, Samanhudi): pedagang batik Muslim", "Budi Utomo (1908): pendidikan & budaya Jawa", "Kongres Pemuda I (1926): rintis gagasan bersatu", "Taman Siswa (1922): pendidikan merdeka"],
      "Tahap Luas / Politik",
      ["SI (1912, Tjokro): lintas profesi hapus Dagang", "Indische Partij (1912): parpol inklusif merdeka", "Kongres Pemuda II (1928): Sumpah Pemuda", "PI (1925), PNI (nonkooperasi), GAPI (parlemen)"],
      "Jebakan Paling Halus BKN:",
      "SDI khusus pedagang Muslim; SI baru terbuka lintas profesi!",
      { lClr: "gr", rClr: "bl", lProp: 7, rProp: 3 }
    ));

    /* 23. NASIONALISME (2): Globalisasi Budaya & Hilirisasi SDA (2 Syarat) */
    ins("nas", "Pola Soal HOTS Nasionalisme Kontemporer (Globalisasi Budaya &amp; Hilirisasi SDA)", vsBoard(
      "coret538-nas2",
      "Globalisasi & Hilirisasi",
      "Budaya Asing (Global)",
      ["Langkah utama: MENYELEKSI budaya asing", "Ukuran filter: karakter & kepribadian Pancasila", "Tetap rawat bahasa Indonesia & budaya daerah", "Jangan ikut selera pasar atau menutup diri"],
      "Hilirisasi SDA (2 Syarat)",
      ["Cek kalimat: Namun, perhatikan X dan Y", "Syarat 1: kompetensi & serapan tenaga lokal", "Syarat 2: kelestarian lingkungan berkelanjutan", "Coret opsi yang cuma kejar ekspor/produksi"],
      "Rumus Cepat Nasionalisme Kini:",
      "Global = seleksi dulu · Hilirisasi = tenaga lokal + berkelanjutan",
      { lClr: "gr", rClr: "bl", lProp: 1, rProp: 6 }
    ));

    /* 24. BHINNEKA TUNGGAL IKA: Uji 2 Syarat (Rukun + Kekhasan) & Layanan Publik */
    ins("bti", "Pola Soal HOTS Bhinneka Tunggal Ika: Merawat Kerukunan Tanpa Menghapus Kekhasan", vsBoard(
      "coret538-bti1",
      "Rukun tanpa hapus khas",
      "Lulus 2 Syarat",
      ["Hormati lokal & pendatang beda keyakinan/adat", "Bahasa Indonesia di rapat + hargai bahasa daerah", "Konvergen: cari titik temu & akulturasi setara", "Hari besar vs layanan: jadwal kerja bergilir"],
      "3 Jebakan Gugur",
      ["Menyeragamkan pergaulan (hapus kekhasan!)", "Membatasi interaksi (eksklusif/pisahkan warga)", "Cuma melestarikan budaya (1 sisi, belum rukun)", "Opsi kabur tanpa sebut ibadah & layanan jalan"],
      "Uji 2 Syarat Bhinneka:",
      "Harus ada RUKUN lintas kelompok + KEKHASAN tetap terjaga!",
      { lClr: "gr", rClr: "rd", lProp: 0, rProp: 5, rSad: 1 }
    ));

    /* 25. UUD 1945: Kunci Soal Daftar 1-8 Kewenangan Lembaga & Budaya Demokrasi */
    ins("uud", "Peta Kewenangan Lembaga Negara (Kunci Soal Daftar 1-8 BKN)", C.grid("coret538-uud1", {
      t: "Kunci soal 1-8 lembaga",
      f: "Coret jebakan: Grasi=MA · Ubah UUD=MPR · Uji UU=MK",
      r: [
        ["Presiden (Ps. 4-17)", "angkat menteri & duta (DPR); Grasi/Rehab = MA; Amnesti = DPR", 4],
        ["MPR, DPR & DPD", "MPR ubah UUD & lantik; DPR+Presiden sahkan UU; DPD ajukan RUU", 7],
        ["MK, MA & BPK", "MK uji UU; MA uji bawah UU & kasasi; BPK dipilih DPR", 6],
        ["Demo damai (Demokrasi)", "aspirasi (Hak Ps. 28E) + tertib (Wajib Ps. 28J) = seimbang", 1]
      ]
    }));

  } catch (e) {
    console.error("tkp-twk-coret-v388", e);
  }
})();
