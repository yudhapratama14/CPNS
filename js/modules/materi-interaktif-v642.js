/* ==========================================================================
   Saku CPNS - Materi Interaktif & Visual Edukatif (v642, #111-#120)
   1. Peta Konsep 1 Layar (Mind Map) di 25 bab (TWK, TIU, TKP)
   2. Linimasa Interaktif Sejarah Pergerakan & Amandemen UUD 1945
   3. Pohon Struktur Lembaga Negara RI Pasca-Amandemen
   4. Kamus Pasal UUD 1945 Sering Keluar + Pencarian & Contoh Soal BKN
   5. Bandingkan 2 Konsep Mirip Interaktif
   6. Kalkulator Cepat Pecahan, Persen & Akar (TIU Berhitung)
   7. Simulator Tabel Kebenaran Silogisme (TIU Verbal)
   8. Lab Rotasi & Pencerminan Figural Interaktif (TIU Figural)
   9. Highlight / Stabilo Teks Materi tersimpan otomatis + sync
   10. Catatan Pribadi per Bab (Sticky Note) tersimpan otomatis + sync
   ========================================================================== */
(function () {
  "use strict";

  var NOTES_KEY = "skd-notes";
  var HL_KEY = "skd-bab-hl";

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }
  function jget(k, fb) {
    try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; } catch (e) { return fb; }
  }
  function jset(k, v) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
      window.dispatchEvent(new Event("skd-pd-change"));
    } catch (e) {}
  }
  function curBab() {
    return (window.__les && window.__les.id) ? String(window.__les.id).toLowerCase() : "";
  }

  /* ---- 1. PETA KONSEP 1 LAYAR (MIND MAP) 25 BAB ---- */
  var MINDMAPS = {
    nas: ["Nasionalisme", ["4 Lapis Sikap: Cinta → Nasionalisme → Patriotisme → Bela Negara", "Lawan: Chauvinisme vs Etnosentrisme vs Primordialisme", "Pergerakan: Budi Utomo (1908), SDI/SI, IP, Sumpah Pemuda (1928)", "Diplomasi: Linggarjati, Renville, Roem-Royen, KMB"]],
    int: ["Integritas & Antikorupsi", ["9 Nilai KPK: Jujur, Peduli, Mandiri, Disiplin, Tanggung Jawab, Kerja Keras, Sederhana, Berani, Adil", "Gratifikasi vs Suap vs Pemerasan (lapor maks 30 hari kerja)", "Benturan Kepentingan & Whistleblowing resmi", "Kode Etik & Netralitas ASN (UU 20/2023)"]],
    bela: ["Bela Negara", ["Dasar Hukum: Pasal 27(3) & Pasal 30(1) UUD 1945", "5 Nilai Dasar: Cinta Tanah Air, Sadar Berbangsa, Setia Pancasila, Rela Berkorban, Kemampuan Awal", "Ancaman Non-Militer: Hoaks, Radikalisme, Siber, Narkoba", "Bela Negara Profesi ASN: Layanan Bersih & Kompeten"]],
    pancasila: ["Pancasila", ["Sejarah Perumusan: BPUPKI (29 Mei-1 Jun), Piagam Jakarta, PPKI (18 Agt 1945)", "Kedudukan: Dasar Negara, Pandangan Hidup, Ideologi Terbuka", "3 Dimensi: Idealistis, Normatif, Realistis", "Pengamalan Sila 1-5 dalam Studi Kasus ASN 2026"]],
    uud: ["UUD 1945 & Lembaga", ["4 Amandemen: 1999, 2000, 2001, 2002 (Pembukaan tidak diubah)", "Lembaga Sejajar: MPR, DPR, DPD, Presiden, MA, MK, KY, BPK", "Hierarki UU (UU 12/2011): UUD → Tap MPR → UU/Perppu → PP → Perpres → Perda", "Hak Prerogatif: GR-MA (Grasi/Rehab) vs AA-DPR (Amnesti/Abolisi)"]],
    nkri: ["NKRI & Otonomi", ["Bentuk Negara Kesatuan & Pemerintahan Presidensial (Pasal 1)", "Asas: Desentralisasi (Otonomi), Dekonsentrasi, Tugas Pembantuan", "6 Urusan Absolut Pusat: Polugri, Hankam, Yustisi, Moneter, Agama", "Wawasan Nusantara & Ketahanan Nasional"]],
    bti: ["Bhinneka Tunggal Ika", ["Asal: Kitab Sutasoma (Mpu Tantular) tentang Toleransi", "Prinsip: Inklusif, Pluralis, Non-Sektarian, Konvergen", "Asas Kewarganegaraan: Ius Soli (Tempat) vs Ius Sanguinis (Keturunan)", "Penanganan Konflik SARA secara Konstitusional"]],
    bhs: ["Bahasa Indonesia (EYD V)", ["Ide Pokok & Kalimat Utama (Deduktif / Induktif / Campuran)", "Kalimat Efektif: S-P jelas, hemat kata, paralel, logis", "EYD V: Huruf kapital, miring, tanda baca, kata baku/serapan", "Imbuhan, Kata Depan (di- vs di) & Koherensi Paragraf"]],
    silo: ["TIU Silogisme", ["Modus Ponens: P→Q, P ⊢ Q", "Modus Tollens: P→Q, ~Q ⊢ ~P", "Silogisme Hipotetis: P→Q, Q→R ⊢ P→R", "Negasi Kuantor: ~(Semua A adalah B) ≡ Sebagian A bukan B"]],
    induktif: ["TIU Penalaran Induktif", ["Generalisasi dari fakta khusus ke simpulan umum", "Analogi Hubungan Kata: Sebab-Akibat, Fungsi, Bagian-Utuh, Tingkatan", "Jebakan: Simpulan melampaui premis (asumsi luar teks)", "Cocokkan arah hubungan kiri → kanan secara persis"]],
    analitis: ["TIU Penalaran Analitis", ["Urutan & Peringkat (buat garis > dan < langsung)", "Posisi Duduk (lurus vs melingkar, kunci syarat paling ketat)", "Jadwal & Kombinasi (pakai tabel silang ✓ / ✗)", "Uji syarat negatif (tidak boleh berdampingan) lebih dulu"]],
    hitung: ["TIU Berhitung Cepat", ["Pecahan & Persen Istimewa (1/8=12.5%, 1/6=16.67%, 1/12=8.33%)", "Aljabar Kilat: a²-b² = (a+b)(a-b), (a±b)²", "Trik Kuadrat Akhiran 5 & Estimasi Akar Kuadrat", "Pembulatan cerdas & cek digit satuan untuk eliminasi opsi"]],
    deret: ["TIU Deret Angka & Huruf", ["Cek selisih 1 tingkat & 2 tingkat (bertahap)", "Cek pola lompat 2 larik / 3 larik (ganjil-genap)", "Pola Fibonacci, Kuadrat/Kubik ± k, Rasio kali/bagi", "Deret Huruf: konversi cepat A=1, E=5, J=10, O=15, T=20, Y=25"]],
    banding: ["TIU Perbandingan Kuantitatif", ["Bandingkan X vs Y tanpa menghitung penuh jika bisa disederhanakan", "Wajib uji bilangan negatif (-2), pecahan (-1/2, 1/2), dan 0", "Perbandingan Senilai (a1/b1 = a2/b2) vs Berbalik Nilai (a1×b1 = a2×b2)", "Jika hasil bisa > dan < tergantung nilai variabel → Tidak dapat ditentukan"]],
    cerita: ["TIU Soal Cerita", ["Kecepatan: Berpapasan (v1+v2) vs Menyusul (v1-v2)", "Aritmetika Sosial: Untung/Rugi, Diskon Ganda, Bunga Tunggal", "Rata-rata Gabungan (Trik Jungkat-Jungkit selisih silang)", "Proyek Berhenti & Peluang/Kombinasi (n(n-1)/2)"]],
    ctabel: ["TIU Tabel & Grafik", ["Baca judul, satuan (ribuan/persen), dan catatan kaki tabel dulu", "Hitung % kenaikan = (Baru - Lama) / Lama × 100%", "Gunakan estimasi pembulatan untuk bandingkan rasio antar baris", "Waspada pertanyaan jebakan: selisih absolut vs selisih persen"]],
    figserial: ["TIU Figural Serial", ["Lacak 1 elemen saja per langkah (posisi, rotasi, warna)", "Rotasi standar: +45°, +90° (searah jarum jam), -90°", "Pola selang-seling (langkah ganjil vs genap)", "Eliminasi 3 opsi salah dalam 10 detik pertama"]],
    figanalogi: ["TIU Figural Analogi", ["Cari perubahan A → B: rotasi, cermin, inversi warna, jumlah sisi", "Terapkan aturan yang sama persis pada C → D", "Perhatikan elemen luar vs elemen dalam (sering bertukar posisi)", "Cek arah panah/arsiran agar tidak tertukar cermin vs putar"]],
    figmatriks: ["TIU Figural Matriks 3×3", ["Baca pola per baris (kiri→kanan) dan per kolom (atas→bawah)", "Operasi XOR/Overlay: elemen sama hilang, elemen beda tetap", "Distribusi 3 bentuk/3 arsiran unik per baris & kolom", "Cek total titik/garis yang bertambah atau konstan"]],
    pel: ["TKP Pelayanan Publik", ["Skor 5: Solusi konkret, ramah, cepat, sesuai SOP, jaga antrean", "Prioritaskan kelompok rentan (lansia, disabilitas, ibu hamil)", "Saat warga marah: tenang, empati, beri solusi nyata (bukan cuma maaf)", "Jangan melanggar aturan demi menyenangkan 1 orang"]],
    jej: ["TKP Jejaring Kerja", ["Skor 5: Kolaboratif, komunikatif, jaga sinergi lintas unit/instansi", "Bangun relasi profesional tanpa nepotisme / konflik kepentingan", "Saat ada beda pendapat tim: musyawarah berbasis data & tujuan bersama", "Aktif berbagi informasi bermanfaat dengan rekan kerja"]],
    sos: ["TKP Sosial Budaya", ["Skor 5: Menghormati adat lokal, inklusif, jadi perekat sosial", "Hindari stereotip, diskriminasi, atau sikap eksklusif", "Adaptif saat ditempatkan di daerah baru dengan budaya berbeda", "Selesaikan gesekan antarwarga secara adil & persuasif"]],
    tik: ["TKP Teknologi Informasi (TIK)", ["Skor 5: Adaptif sistem digital, ajari rekan sampai mandiri", "Jaga keamanan data pribadi (UU PDP) & anti-phishing", "Manfaatkan AI/digital secara etis untuk efisiensi kerja", "Jangan mengerjakan tugas rekan terus-menerus (itu Skor 4)"]],
    prof: ["TKP Profesionalisme", ["Skor 5: Tuntas tepat waktu, objektif, taat SOP di bawah tekanan", "Pisahkan urusan pribadi dari kepentingan dinas", "Utamakan prioritas kerja (penting-mendesak) saat tugas menumpuk", "Terbuka pada evaluasi & terus tingkatkan kompetensi"]],
    anti: ["TKP Anti-Radikalisme", ["Skor 5: Deteksi dini, luruskan dengan tenang, lapor jalur resmi", "Tolak tegas intoleransi, ujaran kebencian, dan paham anti-Pancasila", "Jaga netralitas ASN di media sosial & ruang publik", "Jangan diam pasif atau malah membalas dengan emosi"]]
  };

  /* ---- 2. LINIMASA INTERAKTIF SEJARAH & AMANDEMEN ---- */
  var TIMELINE = [
    { yr: "1908", t: "Budi Utomo (20 Mei 1908)", tokoh: "dr. Sutomo & dr. Wahidin Sudirohusodo", isi: "Organisasi modern pertama di Indonesia (bidang pendidikan & budaya Jawa-Madura). Menjadi tonggak Hari Kebangkitan Nasional.", trap: "Jebakan BKN: Budi Utomo BUKAN partai politik; parpol pertama adalah Indische Partij (1912)." },
    { yr: "1911-12", t: "SDI/SI (1911) & Indische Partij (1912)", tokoh: "H. Samanhudi, HOS Tjokroaminoto; Tiga Serangkai (Douwes Dekker, Cipto, Ki Hajar)", isi: "SDI membela pedagang batik pribumi lalu meluas jadi Sarekat Islam (lintas profesi). Indische Partij adalah partai politik pertama yang menuntut kemerdekaan inklusif.", trap: "Jebakan BKN: Bedakan tujuan awal SDI (ekonomi dagang) vs Indische Partij (politik merdeka)." },
    { yr: "1928", t: "Sumpah Pemuda (28 Okt 1928)", tokoh: "Sugondo Djojopuspito, Moh. Yamin, W.R. Supratman", isi: "Kongres Pemuda II melahirkan ikrar Satu Tanah Air, Satu Bangsa, dan Menjunjung Bahasa Persatuan Indonesia; lagu Indonesia Raya pertama kali diperdengarkan.", trap: "Jebakan BKN: Kalimat ke-3 adalah 'menjunjung bahasa persatuan', bukan 'berbahasa satu'." },
    { yr: "1945", t: "BPUPKI, Proklamasi & UUD 1945", tokoh: "Soekarno, Moh. Hatta, Soepomo, Panitia Sembilan", isi: "Sidang BPUPKI I (29 Mei-1 Jun) bahas dasar negara; Piagam Jakarta (22 Jun); Proklamasi (17 Agt); PPKI (18 Agt) sahkan UUD 1945 & pilih Presiden-Wapres.", trap: "Jebakan BKN: Pengesahan Pancasila & UUD 1945 terjadi 18 Agustus 1945 oleh PPKI, bukan 17 Agustus." },
    { yr: "1999", t: "Amandemen I UUD 1945 (19 Okt 1999)", tokoh: "MPR RI Sidang Umum 1999", isi: "Membatasi kekuasaan Presiden (maks 2 periode, Pasal 7) dan memperkuat fungsi legislasi DPR (Pasal 5 & 20).", trap: "Jebakan BKN: Amandemen I fokus pada pembatasan masa jabatan Presiden & penguatan DPR." },
    { yr: "2000", t: "Amandemen II UUD 1945 (18 Agt 2000)", tokoh: "MPR RI Sidang Tahunan 2000", isi: "Mengatur Otonomi Daerah (Pasal 18), HAM lengkap (Pasal 28A-28J), pemisahan TNI & Polri (Pasal 30), serta atribut negara (Pasal 36A-36C).", trap: "Jebakan BKN: Bab XA tentang HAM (28A-28J) masuk di Amandemen II tahun 2000." },
    { yr: "2001", t: "Amandemen III UUD 1945 (9 Nov 2001)", tokoh: "MPR RI Sidang Tahunan 2001", isi: "Kedaulatan di tangan rakyat menurut UUD (Pasal 1), pemilihan Presiden langsung (Pasal 6A), pemakzulan (7A-7B), serta lahirnya DPD, MK, dan KY.", trap: "Jebakan BKN: MK, KY, DPD, dan mekanisme impeachment lahir di Amandemen III (2001)." },
    { yr: "2002", t: "Amandemen IV UUD 1945 (10 Agt 2002)", tokoh: "MPR RI Sidang Tahunan 2002", isi: "Penghapusan DPA, anggaran pendidikan minimal 20% APBN/APBD (Pasal 31), perekonomian nasional (Pasal 33), serta aturan perubahan UUD (Pasal 37).", trap: "Jebakan BKN: Pembukaan UUD 1945 & bentuk NKRI (Pasal 37 ayat 5) tidak boleh diubah." }
  ];

  /* ---- 3. POHON STRUKTUR LEMBAGA NEGARA RI ---- */
  var LEMBAGA = [
    { id: "MPR", grp: "Legislatif", pasal: "Pasal 2 & 3 UUD 1945", inti: "Terdiri atas anggota DPR + DPD. Bukan lagi lembaga tertinggi negara, melainkan sejajar.", tugas: ["Mengubah dan menetapkan UUD (Pasal 37)", "Melantik Presiden dan/atau Wakil Presiden", "Memberhentikan Presiden/Wapres atas usul DPR setelah putusan MK"] },
    { id: "DPR", grp: "Legislatif", pasal: "Pasal 19-22B UUD 1945", inti: "Pemegang kekuasaan membentuk UU bersama Presiden.", tugas: ["Fungsi Legislasi (UU), Anggaran (APBN), dan Pengawasan", "Hak Interpelasi, Hak Angket, dan Hak Menyatakan Pendapat", "Pertimbangan atas Amnesti, Abolisi, dan pengangkatan Duta/Konsul"] },
    { id: "DPD", grp: "Legislatif", pasal: "Pasal 22C-22D UUD 1945", inti: "Wakil daerah (4 orang per provinsi) tanpa fraksi parpol.", tugas: ["Mengajukan & ikut membahas RUU terkait otonomi daerah, perimbangan keuangan, SDA", "Memberi pertimbangan DPR atas RUU APBN, pajak, pendidikan, dan agama", "Mengawasi pelaksanaan UU terkait daerah (hasil disampaikan ke DPR)"] },
    { id: "Presiden", grp: "Eksekutif", pasal: "Pasal 4-16 UUD 1945", inti: "Kepala Negara sekaligus Kepala Pemerintahan (sistem Presidensial).", tugas: ["Menjalankan pemerintahan, mengangkat menteri, menetapkan PP & Perppu", "Memberi Grasi & Rehabilitasi (pertimbangan MA); Amnesti & Abolisi (pertimbangan DPR)", "Tidak dapat membekukan atau membubarkan DPR (Pasal 7C)"] },
    { id: "MA", grp: "Yudikatif", pasal: "Pasal 24A UUD 1945", inti: "Puncak peradilan umum, agama, militer, dan TUN.", tugas: ["Mengadili pada tingkat kasasi & peninjauan kembali", "Menguji peraturan perundang-undangan DI BAWAH UU terhadap UU (PP, Perpres, Perda)", "Memberi pertimbangan hukum atas Grasi dan Rehabilitasi"] },
    { id: "MK", grp: "Yudikatif", pasal: "Pasal 24C UUD 1945", inti: "Pengawal konstitusi (9 hakim: 3 Presiden, 3 DPR, 3 MA), putusan final & mengikat.", tugas: ["Menguji UU terhadap UUD 1945 (Judicial Review)", "Memutus sengketa kewenangan lembaga negara & pembubaran parpol", "Memutus perselisihan hasil pemilu & wajib memutus pendapat DPR soal pemakzulan (maks 90 hari)"] },
    { id: "KY", grp: "Yudikatif", pasal: "Pasal 24B UUD 1945", inti: "Lembaga mandiri penjaga etika & kehormatan hakim.", tugas: ["Mengusulkan pengangkatan Hakim Agung kepada DPR", "Menjaga dan menegakkan kehormatan, keluhuran martabat, serta perilaku hakim", "Tidak memutus perkara pengadilan (bukan peradilan)"] },
    { id: "BPK", grp: "Eksaminatif", pasal: "Pasal 23E-23G UUD 1945", inti: "Lembaga bebas dan mandiri pemeriksa keuangan negara.", tugas: ["Memeriksa pengelolaan dan tanggung jawab keuangan negara (APBN/APBD)", "Hasil pemeriksaan diserahkan kepada DPR, DPD, dan DPRD", "Anggota BPK dipilih DPR dengan pertimbangan DPD, diresmikan Presiden"] }
  ];

  /* ---- 4. KAMUS PASAL UUD 1945 SERING KELUAR ---- */
  var PASAL_DB = [
    { p: "Pasal 1", tag: "Bentuk & Kedaulatan", isi: "Ayat (1) Negara Kesatuan berbentuk Republik; (2) Kedaulatan di tangan rakyat menurut UUD; (3) Negara hukum.", ex: "Soal BKN: Apa perubahan mendasar Pasal 1 ayat (2) pasca-amandemen? Jawab: Kedaulatan dilaksanakan menurut UUD, bukan lagi sepenuhnya oleh MPR." },
    { p: "Pasal 6A", tag: "Pilpres Langsung", isi: "Presiden & Wapres dipilih dalam satu pasangan secara langsung oleh rakyat; syarat menang >50% suara + min 20% di lebih dari setengah provinsi.", ex: "Soal BKN: Syarat menang 1 putaran Pilpres? Jawab: >50% suara nasional dan minimal 20% di lebih dari 50% jumlah provinsi." },
    { p: "Pasal 7A-7C", tag: "Pemakzulan & DPR", isi: "7A: Alasan pemakzulan (khianat, suap, korupsi, pidana berat, tercela); 7B: Usul DPR → MK (90 hari) → MPR; 7C: Presiden tak boleh bubarkan DPR.", ex: "Soal BKN: Berapa batas waktu MK memeriksa pendapat DPR soal pemakzulan? Jawab: Paling lama 90 hari." },
    { p: "Pasal 11", tag: "Perjanjian Internasional", isi: "Presiden dengan persetujuan DPR menyatakan perang, perdamaian, dan perjanjian internasional berdampak luas bagi rakyat.", ex: "Soal BKN: Perjanjian luar negeri yang membebani APBN wajib mendapat persetujuan siapa? Jawab: DPR." },
    { p: "Pasal 12", tag: "Keadaan Bahaya", isi: "Presiden menyatakan keadaan bahaya. Syarat dan akibatnya ditetapkan dengan undang-undang.", ex: "Soal BKN: Siapa yang berwenang menetapkan status keadaan darurat/bahaya nasional? Jawab: Presiden." },
    { p: "Pasal 14", tag: "Grasi, Amnesti, Abolisi, Rehab", isi: "Ayat (1) Grasi & Rehabilitasi dengan pertimbangan MA; Ayat (2) Amnesti & Abolisi dengan pertimbangan DPR.", ex: "Soal BKN: Penghentian proses penuntutan sebelum putusan hakim disebut? Jawab: Abolisi (pertimbangan DPR)." },
    { p: "Pasal 18", tag: "Pemerintahan Daerah", isi: "NKRI dibagi atas provinsi dan kabupaten/kota yang mengatur urusan sendiri menurut asas otonomi & tugas pembantuan.", ex: "Soal BKN: Kepala daerah dipilih secara demokratis diatur dalam pasal berapa? Jawab: Pasal 18 ayat (4)." },
    { p: "Pasal 20", tag: "Pembentukan UU", isi: "DPR memegang kekuasaan membentuk UU; RUU dibahas bersama Presiden; jika tak disahkan 30 hari setelah disetujui bersama, sah otomatis jadi UU.", ex: "Soal BKN: RUU sudah disetujui bersama DPR & Presiden tapi belum diteken 30 hari? Jawab: Sah menjadi UU dan wajib diundangkan." },
    { p: "Pasal 22", tag: "Perppu", isi: "Dalam hal ihwal kegentingan memaksa, Presiden berhak menetapkan Perppu; harus disetujui DPR di persidangan berikutnya atau dicabut.", ex: "Soal BKN: Apa akibat hukum jika DPR menolak Perppu di sidang berikut? Jawab: Perppu harus dicabut." },
    { p: "Pasal 22E", tag: "Asas Pemilu", isi: "Pemilu dilaksanakan secara Langsung, Umum, Bebas, Rahasia, Jujur, dan Adil (Luber Jurdil) setiap 5 tahun oleh KPU yang mandiri.", ex: "Soal BKN: Pasal yang memuat 6 asas pemilu Luber Jurdil? Jawab: Pasal 22E ayat (1)." },
    { p: "Pasal 23", tag: "APBN", isi: "APBN ditetapkan tiap tahun dengan UU; jika DPR menolak RAPBN Presiden, pemerintah menjalankan APBN tahun lalu.", ex: "Soal BKN: Jika RAPBN ditolak DPR, anggaran apa yang dipakai? Jawab: APBN tahun sebelumnya (Pasal 23 ayat 3)." },
    { p: "Pasal 24A", tag: "Mahkamah Agung", isi: "MA berwenang mengadili tingkat kasasi dan menguji peraturan di bawah UU terhadap UU.", ex: "Soal BKN: Uji materi Perda atau PP terhadap UU diajukan ke lembaga mana? Jawab: Mahkamah Agung (MA)." },
    { p: "Pasal 24B", tag: "Komisi Yudisial", isi: "KY bersifat mandiri, mengusulkan pengangkatan hakim agung dan menjaga kehormatan serta perilaku hakim.", ex: "Soal BKN: Dugaan pelanggaran kode etik hakim dilaporkan ke mana? Jawab: Komisi Yudisial (KY)." },
    { p: "Pasal 24C", tag: "Mahkamah Konstitusi", isi: "MK menguji UU terhadap UUD, sengketa lembaga negara, pembubaran parpol, hasil pemilu, dan memutus pendapat DPR soal pemakzulan.", ex: "Soal BKN: Uji materi Undang-Undang terhadap UUD 1945 adalah wewenang? Jawab: Mahkamah Konstitusi (MK)." },
    { p: "Pasal 27", tag: "Persamaan Hukum & Bela Negara", isi: "(1) Segala warga bersamaan di hukum; (2) Hak pekerjaan & penghidupan layak; (3) Hak & kewajiban ikut upaya bela negara.", ex: "Soal BKN: ASN menolak suap demi kesetaraan layanan mencerminkan pasal? Jawab: Pasal 27 ayat (1)." },
    { p: "Pasal 28A-28J", tag: "HAM & Batasannya", isi: "28I(1): Hak tidak dapat dikurangi (hidup, bebas siksa, beragama); 28J(2): Wajib tunduk pada pembatasan UU demi hak orang lain & ketertiban umum.", ex: "Soal BKN: Kebebasan berpendapat dibatasi oleh penghormatan hak orang lain diatur di? Jawab: Pasal 28J." },
    { p: "Pasal 29", tag: "Agama", isi: "(1) Negara berdasar Ketuhanan YME; (2) Negara menjamin kemerdekaan tiap penduduk memeluk agama dan beribadat.", ex: "Soal BKN: Jaminan kebebasan beribadah bagi setiap penduduk tertuang di? Jawab: Pasal 29 ayat (2)." },
    { p: "Pasal 30", tag: "Pertahanan & Keamanan", isi: "Sistem hankamrata: TNI (pertahanan) & Polri (keamanan) sebagai kekuatan utama, rakyat sebagai kekuatan pendukung.", ex: "Soal BKN: Peran rakyat dalam sistem Sishankamrata menurut Pasal 30 ayat (2)? Jawab: Kekuatan pendukung." },
    { p: "Pasal 31", tag: "Pendidikan", isi: "Setiap warga berhak mendapat pendidikan, wajib belajar dasar dibiayai pemerintah, anggaran pendidikan minimal 20% APBN & APBD.", ex: "Soal BKN: Berapa batas minimal anggaran pendidikan nasional dalam UUD 1945? Jawab: Sekurang-kurangnya 20% APBN/APBD." },
    { p: "Pasal 33", tag: "Perekonomian & SDA", isi: "Perekonomian berdasar asas kekeluargaan; cabang produksi penting & bumi-air-kekayaan alam dikuasai negara untuk sebesar-besar kemakmuran rakyat.", ex: "Soal BKN: Hilirisasi tambang demi kemakmuran rakyat berlandaskan pasal? Jawab: Pasal 33 ayat (3)." },
    { p: "Pasal 34", tag: "Fakir Miskin & Jamsos", isi: "(1) Fakir miskin & anak terlantar dipelihara negara; (2) Sistem jaminan sosial (BPJS); (3) Fasilitas kesehatan & layanan umum layak.", ex: "Soal BKN: Program jaminan kesehatan nasional bagi warga tidak mampu adalah amanat? Jawab: Pasal 34." },
    { p: "Pasal 37", tag: "Perubahan UUD", isi: "Usul min 1/3 MPR; sidang hadir min 2/3; putusan setuju 50%+1 seluruh anggota MPR; Ayat (5) Bentuk NKRI tidak dapat diubah.", ex: "Soal BKN: Bagian mana yang secara eksplisit dilarang diubah pada Pasal 37 ayat (5)? Jawab: Bentuk Negara Kesatuan Republik Indonesia." }
  ];

  /* ---- 5. BANDINGKAN 2 KONSEP MIRIP ---- */
  var COMPARE_PAIRS = [
    { id: "hakpres", label: "Grasi vs Amnesti vs Abolisi vs Rehab", aT: "GR-MA (Pertimbangan MA)", aList: ["Grasi: Ubah/ringankan hukuman SETELAH putusan tetap (inkracht)", "Rehabilitasi: Pulihkan nama baik & martabat seseorang"], bT: "AA-DPR (Pertimbangan DPR)", bList: ["Amnesti: Hapus akibat hukum pidana (perorangan/kelompok)", "Abolisi: Hentikan penuntutan SEBELUM ada putusan hakim"], tip: "Rumus kilat: GR-MA (Grasi/Rehab = MA) vs AA-DPR (Amnesti/Abolisi = DPR)." },
    { id: "asaswn", label: "Ius Soli vs Ius Sanguinis", aT: "Ius Soli (Tempat Lahir)", aList: ["Kewarganegaraan ditentukan negara tempat lahir", "Contoh negara: AS, Kanada, Brasil", "Anak dari negara Sanguinis lahir di negara Soli → Bipatride (ganda)"], bT: "Ius Sanguinis (Keturunan)", bList: ["Kewarganegaraan mengikuti darah/orang tua", "Contoh negara: Indonesia (utama), Jepang, Jerman", "Anak dari negara Soli lahir di negara Sanguinis → Apatride (tanpa WN)"], tip: "Rumus kilat: SOLI = Soil (tanah/tempat lahir), SANGUINIS = Sangue (darah/keturunan)." },
    { id: "isme", label: "Nasionalisme vs Chauvinisme vs Etnosentrisme", aT: "Nasionalisme & Patriotisme (Positif)", aList: ["Nasionalisme: Cinta bangsa sendiri tanpa merendahkan bangsa lain", "Patriotisme: Rela berkorban membela tanah air", "Inklusif & terbuka bekerja sama antarbangsa"], bT: "Chauvinisme & Etnosentrisme (Negatif)", bList: ["Chauvinisme: Cinta bangsa berlebihan + merendahkan bangsa lain", "Etnosentrisme: Menganggap suku/budaya sendiri paling unggul", "Eksklusif & memicu perpecahan"], tip: "Rumus kilat: Chauvinisme = antar-BANGSA; Etnosentrisme = antar-SUKU/budaya." },
    { id: "mamk", label: "MA vs MK vs KY", aT: "Mahkamah Agung (MA)", aList: ["Mengadili tingkat Kasasi & PK", "Uji peraturan DI BAWAH UU terhadap UU (PP, Perpres, Perda)", "Pertimbangan Grasi & Rehabilitasi"], bT: "Mahkamah Konstitusi (MK) & KY", bList: ["MK: Uji UU terhadap UUD 1945, hasil pemilu, bubar parpol, pemakzulan", "KY: Usul Hakim Agung & jaga kode etik hakim (bukan mengadili perkara)"], tip: "Rumus kilat: MA = bawah UU vs UU; MK = UU vs UUD 1945; KY = etika hakim." },
    { id: "otoda", label: "Desentralisasi vs Dekonsentrasi vs Tugas Pembantuan", aT: "Desentralisasi (Otonomi)", aList: ["PENYERAHAN penuh wewenang pusat ke daerah otonom", "Daerah bebas mengelola lewat Perda & APBD", "Tanggung jawab penuh ada di Pemda"], bT: "Dekonsentrasi & Tugas Pembantuan", bList: ["Dekonsentrasi: PELIMPAHAN ke Gubernur sbg wakil pusat", "Tugas Pembantuan: PENUGASAN pusat ke daerah/desa (biaya dari pemberi tugas)"], tip: "Rumus kilat: De-SENTRAL = Serah penuh; De-KONSEN = Limpah ke Gubernur; Pembantuan = Tugas sementara." },
    { id: "pk", label: "Permutasi vs Kombinasi", aT: "Permutasi (Urutan PENTING)", aList: ["AB ≠ BA (Ketua-Sekretaris, Juara 1-2-3, PIN/sandi)", "Rumus: P(n,r) = n! / (n - r)!", "Hasil selalu lebih besar dari Kombinasi"], bT: "Kombinasi (Urutan BEBAS)", bList: ["AB = BA (pilih anggota tim, jabat tangan, ambil bola sekaligus)", "Rumus: C(n,r) = n! / (r! × (n - r)!)", "Jabat tangan n orang = n(n-1)/2"], tip: "Rumus kilat: Ada jabatan/posisi beda → Permutasi; setara semua → Kombinasi." },
    { id: "tkp54", label: "TKP Skor 5 vs Skor 4", aT: "Ciri Jawaban Skor 5 (Optimal)", aList: ["Solusi tuntas + proaktif + tetap taat SOP", "Mengajari rekan sampai mandiri (bukan mengerjakan terus)", "Menenangkan warga + memberi alternatif nyata tanpa ganggu antrean"], bT: "Ciri Jawaban Skor 4 (Hampir Benar)", bList: ["Sopan dan niat baik, tapi berhenti di meminta maaf/lapor saja", "Mengambil alih pekerjaan rekan (bikin ketergantungan)", "Menunggu instruksi atasan padahal ada langkah awal yang aman"], tip: "Rumus kilat: Skor 5 selalu ada AKSI NYATA + DAMPAK JANGKA PANJANG + TAAT ATURAN." }
  ];

  function defaultPairFor(bab) {
    if (bab === "uud") return "mamk";
    if (bab === "nkri") return "otoda";
    if (bab === "bti") return "asaswn";
    if (bab === "nas" || bab === "bela" || bab === "pancasila") return "isme";
    if (bab === "cerita" || bab === "hitung" || bab === "banding") return "pk";
    if (/^(pel|jej|sos|tik|prof|anti)$/.test(bab)) return "tkp54";
    return "hakpres";
  }

  /* ---- 6. RENDERERS ---- */
  function buildMindMap(bab) {
    var d = MINDMAPS[bab];
    if (!d) return "";
    return '<details class="skd-mi-box skd-mi-mm">' +
      '<summary><span>🗺️ Peta Konsep 1 Layar · ' + esc(d[0]) + '</span><small>Klik untuk ringkasan cabang inti</small></summary>' +
      '<div class="skd-mi-body">' +
      '<div class="skd-mm-root">' + esc(d[0]) + '</div>' +
      '<div class="skd-mm-grid">' +
      d[1].map(function (b, ix) {
        var pts = b.split(":");
        var hd = pts.length > 1 ? pts[0] : ("Cabang " + (ix + 1));
        var tx = pts.length > 1 ? pts.slice(1).join(":").trim() : b;
        return '<div class="skd-mm-node"><b>' + (ix + 1) + '. ' + esc(hd) + '</b><p>' + esc(tx) + '</p></div>';
      }).join("") +
      '</div></div></details>';
  }

  function buildTimeline() {
    return '<details class="skd-mi-box" id="skdMiTl">' +
      '<summary><span>⏳ Linimasa Interaktif Sejarah Pergerakan &amp; Amandemen UUD 1945</span><small>Klik per tahun</small></summary>' +
      '<div class="skd-mi-body">' +
      '<div class="skd-tl-yrs" role="tablist">' +
      TIMELINE.map(function (it, i) {
        return '<button type="button" class="skd-mi-pill' + (i === 0 ? ' is-on' : '') + '" data-tl="' + i + '">' + esc(it.yr) + '</button>';
      }).join("") +
      '</div><div class="skd-tl-card" id="skdTlOut"></div></div></details>';
  }

  function buildLembaga() {
    var groups = ["Legislatif", "Eksekutif", "Yudikatif", "Eksaminatif"];
    return '<details class="skd-mi-box" id="skdMiLemb">' +
      '<summary><span>🏛️ Pohon Struktur Lembaga Negara RI (Pasca-Amandemen UUD 1945)</span><small>Klik lembaga</small></summary>' +
      '<div class="skd-mi-body">' +
      '<div class="skd-lm-top">UUD NEGARA REPUBLIK INDONESIA TAHUN 1945</div>' +
      '<div class="skd-lm-tree">' +
      groups.map(function (g) {
        var items = LEMBAGA.filter(function (x) { return x.grp === g; });
        return '<div class="skd-lm-col"><span>' + g + '</span><div class="skd-lm-btns">' +
          items.map(function (x) {
            return '<button type="button" class="skd-mi-pill' + (x.id === "MK" ? ' is-on' : '') + '" data-lm="' + x.id + '">' + x.id + '</button>';
          }).join("") + '</div></div>';
      }).join("") +
      '</div><div class="skd-lm-det" id="skdLmOut"></div></div></details>';
  }

  function buildKamusUud() {
    return '<details class="skd-mi-box" id="skdMiUud">' +
      '<summary><span>📖 Kamus Pasal UUD 1945 Sering Keluar (' + PASAL_DB.length + ' Pasal + Contoh BKN)</span><small>Cari nomor pasal</small></summary>' +
      '<div class="skd-mi-body">' +
      '<input type="search" id="skdUudIn" class="skd-mi-in" placeholder="Ketik nomor pasal atau kata kunci (mis. 28, 33, 24C, Perppu, HAM)..." autocomplete="off">' +
      '<div class="skd-uud-list" id="skdUudOut"></div></div></details>';
  }

  function buildCompare(bab) {
    var defId = defaultPairFor(bab);
    return '<details class="skd-mi-box" id="skdMiCmp">' +
      '<summary><span>⚖️ Bandingkan 2 Konsep Mirip (Anti-Tertukar BKN)</span><small>Pilih pasangan konsep</small></summary>' +
      '<div class="skd-mi-body">' +
      '<div class="skd-cmp-tabs">' +
      COMPARE_PAIRS.map(function (p) {
        return '<button type="button" class="skd-mi-pill' + (p.id === defId ? ' is-on' : '') + '" data-cmp="' + p.id + '">' + esc(p.label) + '</button>';
      }).join("") +
      '</div><div id="skdCmpOut"></div></div></details>';
  }

  function buildCalcTiu() {
    var specs = [["1/2","50%"],["1/3","33,33%"],["1/4","25%"],["1/5","20%"],["1/6","16,67%"],["1/8","12,5%"],["3/8","37,5%"],["5/8","62,5%"],["7/8","87,5%"],["1/12","8,33%"],["1/16","6,25%"],["2/3","66,67%"]];
    return '<details class="skd-mi-box" id="skdMiCalc">' +
      '<summary><span>🧮 Kalkulator Cepat Pecahan, Persen &amp; Akar + Latihan Mental</span><small>Interaktif TIU</small></summary>' +
      '<div class="skd-mi-body">' +
      '<div class="skd-calc-row">' +
      '<div class="skd-calc-card"><b>Konversi Pecahan → Persen</b>' +
      '<div class="skd-calc-ins"><input type="number" id="skdCalcA" value="3" aria-label="Pembilang"><span>/</span><input type="number" id="skdCalcB" value="8" aria-label="Penyebut"><button type="button" class="skd-mi-btn" id="skdCalcFGo">Hitung</button></div>' +
      '<div class="skd-calc-res" id="skdCalcFRes">3/8 = <b>0,375</b> = <b>37,5%</b></div>' +
      '<div class="skd-calc-chips">' + specs.map(function (x) { return '<span title="' + x[0] + ' = ' + x[1] + '"><b>' + x[0] + '</b> ' + x[1] + '</span>'; }).join("") + '</div></div>' +
      '<div class="skd-calc-card"><b>Trik Kuadrat &amp; Akar Cepat</b>' +
      '<div class="skd-calc-ins"><input type="number" id="skdCalcN" value="35" aria-label="Angka"><button type="button" class="skd-mi-btn" id="skdCalcNGo">Bedah Trik</button></div>' +
      '<div class="skd-calc-res" id="skdCalcNRes">35² = (3×4)|25 = <b>1225</b> · √35 ≈ <b>5,92</b></div>' +
      '<div class="skd-calc-quiz" id="skdCalcQz"></div></div>' +
      '</div></div></details>';
  }

  function buildSilogismeLab() {
    return '<details class="skd-mi-box" id="skdMiSilo">' +
      '<summary><span>🧠 Simulator Tabel Kebenaran Silogisme &amp; Negasi</span><small>Uji P &amp; Q langsung</small></summary>' +
      '<div class="skd-mi-body">' +
      '<div class="skd-silo-tabs">' +
      '<button type="button" class="skd-mi-pill is-on" data-sl="imp">Implikasi (P → Q)</button>' +
      '<button type="button" class="skd-mi-pill" data-sl="ekuiv">Ekuivalensi (~Q → ~P)</button>' +
      '<button type="button" class="skd-mi-pill" data-sl="neg">Negasi Implikasi (P ∧ ~Q)</button>' +
      '<button type="button" class="skd-mi-pill" data-sl="kuant">Negasi Kuantor</button>' +
      '</div>' +
      '<div class="skd-silo-togs">' +
      '<label><input type="checkbox" id="skdSlP" checked> Pernyataan <b>P</b> Benar (B)</label>' +
      '<label><input type="checkbox" id="skdSlQ" checked> Pernyataan <b>Q</b> Benar (B)</label>' +
      '</div>' +
      '<div id="skdSiloOut"></div></div></details>';
  }

  function buildFiguralLab() {
    return '<details class="skd-mi-box" id="skdMiFig">' +
      '<summary><span>🔄 Lab Rotasi &amp; Pencerminan Figural Interaktif</span><small>Putar &amp; Flip langsung</small></summary>' +
      '<div class="skd-mi-body skd-fig-wrap">' +
      '<div class="skd-fig-stage">' +
      '<svg id="skdFigSvg" viewBox="0 0 120 120" width="136" height="136" aria-label="Bentuk uji rotasi figural">' +
      '<rect x="6" y="6" width="108" height="108" rx="10" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="5 4" opacity=".35"/>' +
      '<g id="skdFigG" transform="translate(60,60)">' +
      '<polygon points="-32,-32 10,-32 -32,10" fill="#F59E0B" opacity=".85"/>' +
      '<path d="M0 32 V-26 M0 -26 L-15 -10 M0 -26 L15 -10" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="24" cy="22" r="9" fill="#2563EB"/>' +
      '<rect x="-28" y="16" width="14" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="2.5"/>' +
      '</g></svg></div>' +
      '<div class="skd-fig-ctrl">' +
      '<div class="skd-fig-btns">' +
      '<button type="button" class="skd-mi-btn" data-fg="r90">↻ +90°</button>' +
      '<button type="button" class="skd-mi-btn" data-fg="l90">↺ -90°</button>' +
      '<button type="button" class="skd-mi-btn" data-fg="r180">⟳ 180°</button>' +
      '<button type="button" class="skd-mi-btn" data-fg="fh">⇄ Flip H</button>' +
      '<button type="button" class="skd-mi-btn" data-fg="fv">⇅ Flip V</button>' +
      '<button type="button" class="skd-mi-pill" data-fg="rst">Reset</button>' +
      '</div>' +
      '<div class="skd-fig-stat" id="skdFigStat">Sudut: <b>0°</b> · Flip H: <b>Tidak</b> · Flip V: <b>Tidak</b></div>' +
      '<p class="skd-mi-hint">Perhatikan 3 penanda: segitiga kuning (kiri atas), panah (atas), dan titik biru (kanan bawah). Bedakan hasil <b>putar 180°</b> vs <b>flip vertikal</b>!</p>' +
      '</div></div></details>';
  }

  /* ---- 7. HIGHLIGHT / STABILO + CATATAN PRIBADI PER BAB ---- */
  function buildStudyBar(bab) {
    var notes = jget(NOTES_KEY, {});
    var curNote = (notes && typeof notes[bab] === "string") ? notes[bab] : "";
    var hls = jget(HL_KEY, {});
    var hlCnt = (hls && Array.isArray(hls[bab])) ? hls[bab].length : 0;
    return '<div class="skd-mi-study" id="skdMiStudy">' +
      '<div class="skd-mi-sbar">' +
      '<button type="button" class="skd-mi-pill" id="skdHlBtn" title="Blok teks di materi lalu klik tombol ini untuk memberi stabilo">🖍 Stabilo Teks Terpilih' + (hlCnt ? ' (' + hlCnt + ')' : '') + '</button>' +
      (hlCnt ? '<button type="button" class="skd-mi-pill" id="skdHlClr" title="Hapus semua stabilo di bab ini">Hapus Stabilo</button>' : '') +
      '<button type="button" class="skd-mi-pill' + (curNote ? ' is-on' : '') + '" id="skdNoteTog">📝 Catatan Pribadi Bab Ini' + (curNote ? ' ✓' : '') + '</button>' +
      '</div>' +
      '<div class="skd-mi-note" id="skdNoteBox" hidden>' +
      '<textarea id="skdNoteTa" rows="3" placeholder="Tulis rumus pribadi, trik hafal, atau poin penting bab ini... (tersimpan otomatis & ikut sync akun Google)">' + esc(curNote) + '</textarea>' +
      '<div class="skd-mi-nfoot"><span id="skdNoteStat">Tersimpan otomatis ke Progres Saya</span><span id="skdNoteLen">' + curNote.length + '/600</span></div>' +
      '</div></div>';
  }

  function applySavedHighlights(mat, bab) {
    var hls = jget(HL_KEY, {});
    var list = (hls && Array.isArray(hls[bab])) ? hls[bab] : [];
    if (!list.length) return;
    var targets = mat.querySelectorAll("details.mc .mb p, details.mc .mb li");
    list.forEach(function (phrase) {
      if (!phrase || phrase.length < 4) return;
      for (var i = 0; i < targets.length; i++) {
        var el = targets[i];
        if (el.querySelector("mark.skd-hl") && el.textContent.indexOf(phrase) >= 0) {
          var already = false;
          el.querySelectorAll("mark.skd-hl").forEach(function (m) { if (m.textContent === phrase) already = true; });
          if (already) break;
        }
        var walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null, false);
        var node, hit = false;
        while ((node = walk.nextNode())) {
          if (node.parentNode && node.parentNode.tagName === "MARK") continue;
          var idx = node.nodeValue.indexOf(phrase);
          if (idx >= 0) {
            var r = document.createRange();
            r.setStart(node, idx);
            r.setEnd(node, idx + phrase.length);
            var mk = document.createElement("mark");
            mk.className = "skd-hl";
            mk.title = "Klik untuk hapus stabilo";
            try { r.surroundContents(mk); hit = true; } catch (e) {}
            break;
          }
        }
        if (hit) break;
      }
    });
  }

  function bindInteractive(mat, bab) {
    /* Timeline */
    var tl = mat.querySelector("#skdMiTl");
    if (tl) {
      var tlOut = tl.querySelector("#skdTlOut");
      var showTl = function (i) {
        var it = TIMELINE[i] || TIMELINE[0];
        tl.querySelectorAll("[data-tl]").forEach(function (b) { b.classList.toggle("is-on", +b.dataset.tl === i); });
        tlOut.innerHTML = '<b>' + esc(it.t) + '</b><div class="skd-tl-tk">Tokoh: ' + esc(it.tokoh) + '</div><p>' + esc(it.isi) + '</p><div class="skd-tl-tr">' + esc(it.trap) + '</div>';
      };
      tl.addEventListener("click", function (e) {
        var b = e.target.closest("[data-tl]");
        if (b) showTl(+b.dataset.tl);
      });
      showTl(0);
    }

    /* Lembaga Negara */
    var lm = mat.querySelector("#skdMiLemb");
    if (lm) {
      var lmOut = lm.querySelector("#skdLmOut");
      var showLm = function (id) {
        var it = LEMBAGA.find(function (x) { return x.id === id; }) || LEMBAGA[0];
        lm.querySelectorAll("[data-lm]").forEach(function (b) { b.classList.toggle("is-on", b.dataset.lm === it.id); });
        lmOut.innerHTML = '<div class="skd-lm-hd"><b>' + esc(it.id) + ' (' + esc(it.grp) + ')</b><span>' + esc(it.pasal) + '</span></div><p>' + esc(it.inti) + '</p><ul>' + it.tugas.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join("") + '</ul>';
      };
      lm.addEventListener("click", function (e) {
        var b = e.target.closest("[data-lm]");
        if (b) showLm(b.dataset.lm);
      });
      showLm("MK");
    }

    /* Kamus UUD */
    var uud = mat.querySelector("#skdMiUud");
    if (uud) {
      var uIn = uud.querySelector("#skdUudIn");
      var uOut = uud.querySelector("#skdUudOut");
      var drawUud = function (q) {
        var s = (q || "").trim().toLowerCase();
        var list = s ? PASAL_DB.filter(function (x) {
          return (x.p + " " + x.tag + " " + x.isi + " " + x.ex).toLowerCase().indexOf(s) >= 0;
        }) : PASAL_DB.slice(0, 6);
        if (!list.length) { uOut.innerHTML = '<p class="skd-mi-hint">Pasal tidak ditemukan. Coba ketik angka seperti 28, 33, 24C, atau kata kunci HAM/Perppu.</p>'; return; }
        uOut.innerHTML = list.map(function (x) {
          return '<div class="skd-uud-it"><div class="skd-uud-hd"><b>' + esc(x.p) + '</b><span>' + esc(x.tag) + '</span></div><p>' + esc(x.isi) + '</p><div class="skd-uud-ex">' + esc(x.ex) + '</div></div>';
        }).join("") + (!s ? '<p class="skd-mi-hint">Menampilkan 6 pasal teratas dari ' + PASAL_DB.length + ' pasal. Ketik nomor pasal di atas untuk mencari.</p>' : '');
      };
      uIn.addEventListener("input", function () { drawUud(uIn.value); });
      drawUud("");
    }

    /* Bandingkan 2 Konsep */
    var cmp = mat.querySelector("#skdMiCmp");
    if (cmp) {
      var cOut = cmp.querySelector("#skdCmpOut");
      var showCmp = function (id) {
        var p = COMPARE_PAIRS.find(function (x) { return x.id === id; }) || COMPARE_PAIRS[0];
        cmp.querySelectorAll("[data-cmp]").forEach(function (b) { b.classList.toggle("is-on", b.dataset.cmp === p.id); });
        cOut.innerHTML = '<div class="skd-cmp-2"><div class="skd-cmp-c"><b>' + esc(p.aT) + '</b><ul>' + p.aList.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join("") + '</ul></div><div class="skd-cmp-c"><b>' + esc(p.bT) + '</b><ul>' + p.bList.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join("") + '</ul></div></div><div class="skd-tl-tr">' + esc(p.tip) + '</div>';
      };
      cmp.addEventListener("click", function (e) {
        var b = e.target.closest("[data-cmp]");
        if (b) showCmp(b.dataset.cmp);
      });
      showCmp(defaultPairFor(bab));
    }

    /* Kalkulator Cepat TIU */
    var calc = mat.querySelector("#skdMiCalc");
    if (calc) {
      var aI = calc.querySelector("#skdCalcA"), bI = calc.querySelector("#skdCalcB"), fRes = calc.querySelector("#skdCalcFRes");
      var nI = calc.querySelector("#skdCalcN"), nRes = calc.querySelector("#skdCalcNRes"), qzEl = calc.querySelector("#skdCalcQz");
      var runFrac = function () {
        var a = parseFloat(aI.value) || 0, b = parseFloat(bI.value) || 1;
        if (b === 0) { fRes.textContent = "Penyebut tidak boleh 0."; return; }
        var dec = a / b, pct = dec * 100;
        fRes.innerHTML = a + "/" + b + " = <b>" + dec.toFixed(4).replace(/\.?0+$/, "") + "</b> = <b>" + pct.toFixed(2).replace(/\.?0+$/, "") + "%</b>";
      };
      var runNum = function () {
        var n = Math.abs(parseFloat(nI.value) || 0);
        var sq = n * n, rt = Math.sqrt(n);
        var trick = (n >= 15 && n % 10 === 5) ? ("Trik akhiran 5: (" + Math.floor(n / 10) + "×" + (Math.floor(n / 10) + 1) + ")|25 = <b>" + sq + "</b>") : (n + "² = <b>" + sq + "</b>");
        nRes.innerHTML = trick + " · √" + n + " ≈ <b>" + rt.toFixed(3).replace(/\.?0+$/, "") + "</b>";
      };
      calc.querySelector("#skdCalcFGo").onclick = runFrac;
      calc.querySelector("#skdCalcNGo").onclick = runNum;
      var qBank = [
        { q: "37,5% × 64 = ?", a: "24", h: "37,5% = 3/8 → 3/8 × 64 = 24" },
        { q: "16,67% × 54 = ?", a: "9", h: "16,67% = 1/6 → 1/6 × 54 = 9" },
        { q: "65² = ?", a: "4225", h: "Trik akhiran 5: (6×7)|25 = 4225" },
        { q: "12,5% × 96 = ?", a: "12", h: "12,5% = 1/8 → 1/8 × 96 = 12" },
        { q: "87,5% × 40 = ?", a: "35", h: "87,5% = 7/8 → 7/8 × 40 = 35" }
      ];
      var qi = 0;
      var drawQz = function () {
        var it = qBank[qi % qBank.length];
        qzEl.innerHTML = '<span class="skd-qz-q">Tes cepat: <b>' + it.q + '</b></span><button type="button" class="skd-mi-pill" data-qshow="1">Lihat Trik</button><button type="button" class="skd-mi-pill" data-qnx="1">Soal Lain</button><div class="skd-qz-a" hidden>' + it.h + '</div>';
      };
      qzEl.addEventListener("click", function (e) {
        if (e.target.closest("[data-qshow]")) { var a = qzEl.querySelector(".skd-qz-a"); if (a) a.hidden = false; }
        if (e.target.closest("[data-qnx]")) { qi++; drawQz(); }
      });
      drawQz();
    }

    /* Simulator Silogisme */
    var silo = mat.querySelector("#skdMiSilo");
    if (silo) {
      var mode = "imp", pC = silo.querySelector("#skdSlP"), qC = silo.querySelector("#skdSlQ"), sOut = silo.querySelector("#skdSiloOut");
      var drawSl = function () {
        var P = !!pC.checked, Q = !!qC.checked;
        silo.querySelectorAll("[data-sl]").forEach(function (b) { b.classList.toggle("is-on", b.dataset.sl === mode); });
        if (mode === "kuant") {
          sOut.innerHTML = '<div class="skd-sl-ex"><b>Aturan Emas Negasi Kuantor:</b><ul>' +
            '<li>Negasi <b>"Semua ASN disiplin"</b> adalah <b>"Ada/Sebagian ASN tidak disiplin"</b> (bukan "Semua ASN tidak disiplin").</li>' +
            '<li>Negasi <b>"Sebagian peserta lulus"</b> adalah <b>"Semua peserta tidak lulus"</b>.</li></ul></div>';
          return;
        }
        var rows = [[true,true],[true,false],[false,true],[false,false]];
        var evalFn = function (p, q) {
          if (mode === "imp") return (!p || q);
          if (mode === "ekuiv") return ((!q) ? (!p) : true);
          return (p && !q);
        };
        var colLbl = mode === "imp" ? "P → Q" : mode === "ekuiv" ? "~Q → ~P" : "P ∧ ~Q";
        var exTxt = mode === "imp"
          ? "Contoh: Jika lulus SKD (P), maka ikut SKB (Q). Hanya SALAH jika P Benar tetapi Q Salah."
          : mode === "ekuiv"
          ? "Contoh: 'Jika hujan (P), jalan basah (Q)' EKUIVALEN dengan 'Jika jalan tidak basah (~Q), maka tidak hujan (~P)'."
          : "Contoh: Negasi dari 'Jika rajin (P), maka lulus (Q)' adalah 'Rajin (P) TETAPI tidak lulus (~Q)'.";
        sOut.innerHTML = '<div class="tbw"><table class="tb skd-sl-tb"><thead><tr><th>P</th><th>Q</th><th>' + colLbl + '</th></tr></thead><tbody>' +
          rows.map(function (r) {
            var hit = (r[0] === P && r[1] === Q), res = evalFn(r[0], r[1]);
            return '<tr class="' + (hit ? 'is-hit' : '') + '"><td>' + (r[0] ? 'Benar' : 'Salah') + '</td><td>' + (r[1] ? 'Benar' : 'Salah') + '</td><td><b>' + (res ? 'Benar' : 'Salah') + '</b></td></tr>';
          }).join("") + '</tbody></table></div><p class="skd-mi-hint">' + exTxt + '</p>';
      };
      silo.addEventListener("click", function (e) { var b = e.target.closest("[data-sl]"); if (b) { mode = b.dataset.sl; drawSl(); } });
      pC.onchange = drawSl;
      qC.onchange = drawSl;
      drawSl();
    }

    /* Lab Figural */
    var fig = mat.querySelector("#skdMiFig");
    if (fig) {
      var ang = 0, fh = 1, fv = 1;
      var gEl = fig.querySelector("#skdFigG"), stEl = fig.querySelector("#skdFigStat");
      var updFig = function () {
        ang = ((ang % 360) + 360) % 360;
        gEl.setAttribute("transform", "translate(60,60) scale(" + fh + "," + fv + ") rotate(" + ang + ")");
        stEl.innerHTML = "Sudut: <b>" + ang + "°</b> · Flip H: <b>" + (fh < 0 ? "Ya" : "Tidak") + "</b> · Flip V: <b>" + (fv < 0 ? "Ya" : "Tidak") + "</b>";
      };
      fig.addEventListener("click", function (e) {
        var b = e.target.closest("[data-fg]");
        if (!b) return;
        var a = b.dataset.fg;
        if (a === "r90") ang += 90;
        else if (a === "l90") ang -= 90;
        else if (a === "r180") ang += 180;
        else if (a === "fh") fh *= -1;
        else if (a === "fv") fv *= -1;
        else if (a === "rst") { ang = 0; fh = 1; fv = 1; }
        updFig();
      });
    }

    /* Highlight / Stabilo & Catatan Pribadi */
    var study = mat.querySelector("#skdMiStudy");
    if (study) {
      var hlBtn = study.querySelector("#skdHlBtn");
      var hlClr = study.querySelector("#skdHlClr");
      var nTog = study.querySelector("#skdNoteTog");
      var nBox = study.querySelector("#skdNoteBox");
      var nTa = study.querySelector("#skdNoteTa");
      var nStat = study.querySelector("#skdNoteStat");
      var nLen = study.querySelector("#skdNoteLen");

      if (hlBtn) {
        hlBtn.onclick = function () {
          var sel = window.getSelection && window.getSelection();
          var txt = sel ? String(sel.toString() || "").replace(/\s+/g, " ").trim() : "";
          if (!txt || txt.length < 4 || txt.length > 180) {
            if (typeof window.__skdToast === "function") window.__skdToast("Blok 1 kalimat/frasa di materi dulu (4-180 huruf), lalu klik Stabilo.", 2800);
            return;
          }
          var hls = jget(HL_KEY, {});
          if (!Array.isArray(hls[bab])) hls[bab] = [];
          if (hls[bab].indexOf(txt) < 0) hls[bab].push(txt);
          if (hls[bab].length > 25) hls[bab] = hls[bab].slice(-25);
          jset(HL_KEY, hls);
          applySavedHighlights(mat, bab);
          try { sel.removeAllRanges(); } catch (e) {}
          hlBtn.textContent = "🖍 Stabilo Teks Terpilih (" + hls[bab].length + ")";
          if (typeof window.__skdToast === "function") window.__skdToast("✓ Teks berhasil distabilo & tersimpan!", 2000);
        };
      }
      if (hlClr) {
        hlClr.onclick = function () {
          var hls = jget(HL_KEY, {});
          delete hls[bab];
          jset(HL_KEY, hls);
          mat.querySelectorAll("mark.skd-hl").forEach(function (m) {
            var p = m.parentNode;
            while (m.firstChild) p.insertBefore(m.firstChild, m);
            p.removeChild(m);
          });
          hlClr.remove();
          if (hlBtn) hlBtn.textContent = "🖍 Stabilo Teks Terpilih";
        };
      }
      mat.addEventListener("click", function (ev) {
        var mk = ev.target && ev.target.closest && ev.target.closest("mark.skd-hl");
        if (!mk) return;
        var phrase = mk.textContent;
        var hls = jget(HL_KEY, {});
        if (Array.isArray(hls[bab])) {
          hls[bab] = hls[bab].filter(function (x) { return x !== phrase; });
          jset(HL_KEY, hls);
        }
        var p = mk.parentNode;
        while (mk.firstChild) p.insertBefore(mk.firstChild, mk);
        p.removeChild(mk);
      });

      if (nTog && nBox && nTa) {
        nTog.onclick = function () {
          nBox.hidden = !nBox.hidden;
          if (!nBox.hidden) nTa.focus();
        };
        var saveT = 0;
        nTa.addEventListener("input", function () {
          if (nTa.value.length > 600) nTa.value = nTa.value.slice(0, 600);
          if (nLen) nLen.textContent = nTa.value.length + "/600";
          if (nStat) nStat.textContent = "Menyimpan...";
          clearTimeout(saveT);
          saveT = setTimeout(function () {
            var notes = jget(NOTES_KEY, {});
            var val = nTa.value.trim();
            if (val) notes[bab] = val;
            else delete notes[bab];
            jset(NOTES_KEY, notes);
            if (nStat) nStat.textContent = "✓ Tersimpan otomatis (ikut sync akun Google)";
            nTog.classList.toggle("is-on", !!val);
            nTog.textContent = "📝 Catatan Pribadi Bab Ini" + (val ? " ✓" : "");
          }, 350);
        });
      }
    }
  }

  function mountAll() {
    // v686: Fitur "Alat Bantu Visual & Interaktif Bab Ini" (.skd-mi-wrap) dihapus sesuai permintaan user
    var old = document.querySelectorAll("#lesson .skd-mi-wrap");
    for (var i = 0; i < old.length; i++) old[i].remove();
    return;
  }
  function _unusedMountAll() {
    var lesson = document.getElementById("lesson");
    if (!lesson || lesson.hidden) return;
    var mat = lesson.querySelector(".lc.materi");
    if (!mat || mat.dataset.skdMiMounted) return;
    var bab = curBab();
    if (!bab) return;
    mat.dataset.skdMiMounted = "1";

    var html = buildMindMap(bab);
    if (/^(uud|nkri)$/.test(bab)) html += buildLembaga();
    if (/^(uud|nkri|pancasila|bti)$/.test(bab)) html += buildKamusUud();
    if (/^(hitung|banding|cerita|deret)$/.test(bab)) html += buildCalcTiu();
    if (/^(silo|induktif|analitis)$/.test(bab)) html += buildSilogismeLab();
    if (/^fig/.test(bab)) html += buildFiguralLab();
    html += buildCompare(bab);

    var box = document.createElement("div");
    box.className = "skd-mi-wrap";
    box.innerHTML = '<div class="skd-mi-sec-hd">Alat Bantu Visual &amp; Interaktif Bab Ini</div>' + html;

    /* v654 (#SV-IJUH, #SV-EPW9): Letakkan alat bantu interaktif di bawah kartu materi agar alur baca awal 100% lurus & tidak membingungkan */
    mat.appendChild(box);

    bindInteractive(mat, bab);
    applySavedHighlights(mat, bab);
  }

  /* ---- v647 (#SV-R1QF): Pisahkan Latihan Soal Belum Dikerjakan vs Sudah Dikerjakan ---- */
  function mountLatihanSplit() {
    var lesson = document.getElementById("lesson");
    if (!lesson || lesson.hidden) return;
    var qz = lesson.querySelector(".lc.qz.lt");
    if (!qz) return;
    var dots = qz.querySelector(".lt-dots");
    if (!dots || qz.querySelector(".skd-lt-split")) return;
    var btns = Array.from(dots.querySelectorAll("button[data-qi]"));
    if (btns.length < 2) return;
    var doneBtns = btns.filter(function (b) { return b.classList.contains("ok") || b.classList.contains("no"); });
    var todoBtns = btns.filter(function (b) { return !b.classList.contains("ok") && !b.classList.contains("no"); });
    var bab = curBab() || "x";
    var stKey = "skd-lt-flt-" + bab;
    var curF = "all";
    try { curF = sessionStorage.getItem(stKey) || "all"; } catch (e) {}

    var bar = document.createElement("div");
    bar.className = "skd-lt-split";
    bar.setAttribute("role", "tablist");
    bar.setAttribute("aria-label", "Pisahkan soal belum dan sudah dikerjakan");
    bar.innerHTML =
      '<button type="button" data-lf="todo" class="' + (curF === "todo" ? "is-on" : "") + '">Belum dikerjakan (' + todoBtns.length + ')</button>' +
      '<button type="button" data-lf="done" class="' + (curF === "done" ? "is-on" : "") + '">Sudah dikerjakan (' + doneBtns.length + ')</button>' +
      '<button type="button" data-lf="all" class="' + (curF === "all" ? "is-on" : "") + '">Semua (' + btns.length + ')</button>' +
      (doneBtns.length ? '<button type="button" class="skd-lt-redo" data-redo="1" title="Hapus riwayat jawaban bab ini agar bisa dikerjakan ulang dari awal">↻ Kerjakan Ulang Bab Ini</button>' : '');

    function applyFlt(mode, jump) {
      curF = mode;
      try { sessionStorage.setItem(stKey, mode); } catch (e) {}
      bar.querySelectorAll("button[data-lf]").forEach(function (x) { x.classList.toggle("is-on", x.dataset.lf === mode); });
      btns.forEach(function (b) {
        var isDone = b.classList.contains("ok") || b.classList.contains("no");
        var show = mode === "all" || (mode === "done" && isDone) || (mode === "todo" && !isDone);
        b.style.display = show ? "" : "none";
      });
      if (jump) {
        var nowB = dots.querySelector("button.now");
        var nowHidden = nowB && nowB.style.display === "none";
        if (nowHidden || !nowB) {
          var firstVis = btns.find(function (b) { return b.style.display !== "none"; });
          if (firstVis) firstVis.click();
          else if (typeof window.__skdToast === "function") {
            window.__skdToast(mode === "todo" ? "Semua soal di bab ini sudah dikerjakan!" : "Belum ada soal yang dikerjakan di bab ini.", 2200);
          }
        }
      }
    }
    bar.addEventListener("click", function (ev) {
      var rb = ev.target && ev.target.closest && ev.target.closest("button[data-redo]");
      if (rb) {
        ev.preventDefault();
        var doReset = function () {
          try { sessionStorage.setItem(stKey, "all"); } catch (e) {}
          if (typeof window.__skdResetCurLatihan === "function") {
            window.__skdResetCurLatihan();
            if (typeof window.__skdToast === "function") window.__skdToast("✓ Jawaban bab ini direset, silakan kerjakan ulang!", 2400);
          }
        };
        if (typeof window.__skdConfirm === "function") {
          window.__skdConfirm("Kerjakan Ulang Bab Ini?", "Semua riwayat jawaban latihan di bab ini akan direset supaya bisa kamu kerjakan ulang dari soal nomor 1.", "Ya, Kerjakan Ulang", doReset);
        } else {
          doReset();
        }
        return;
      }
      var b = ev.target && ev.target.closest && ev.target.closest("button[data-lf]");
      if (b) applyFlt(b.dataset.lf, true);
    });
    dots.parentNode.insertBefore(bar, dots);
    if (curF !== "all") applyFlt(curF, false);
  }

  /* ---- v647 (#SV-9QLF): Kata-kata penyemangat singkat & tenang di Beranda ---- */
  var QUOTES = [
    "Sedikit tiap hari jauh lebih kuat daripada kebut semalam sebelum ujian.",
    "Passing grade bukan soal paling pintar, tapi paling konsisten latihan.",
    "Satu bab selesai hari ini = satu langkah lebih dekat ke NIP 2026.",
    "Kalau lagi capek, kerjakan 5 soal saja dulu. Yang penting jangan putus.",
    "Salah saat latihan itu gratis; salah saat ujian yang mahal. Nikmati prosesnya.",
    "Sainganmu boleh ribuan, tapi kursi yang kamu butuh cuma satu.",
    "Fokus perbaiki subtes terlemah hari ini, skor bakal naik lebih cepat.",
    "Pelan tidak apa-apa, asal setiap hari selalu maju.",
    "Niat baik, ikhtiar terukur, dan doa tenang. Bismillah tembus SKD!"
  ];
  function mountDailyQuote() {
    var hero = document.querySelector("#view-belajar .home-hero, .home-hero");
    if (!hero || document.getElementById("skdMotiLine")) return;
    var anchor = hero.querySelector(".home-sub, p");
    if (!anchor) return;
    var dIdx = Math.floor(Date.now() / 86400000) % QUOTES.length;
    var el = document.createElement("div");
    el.id = "skdMotiLine";
    el.className = "skd-moti-line";
    el.innerHTML = '<span class="skd-moti-tx">"' + esc(QUOTES[dIdx]) + '"</span><button type="button" class="skd-moti-nx" title="Ganti penyemangat" aria-label="Ganti kata penyemangat">↻</button>';
    el.querySelector(".skd-moti-nx").onclick = function () {
      dIdx = (dIdx + 1) % QUOTES.length;
      el.querySelector(".skd-moti-tx").textContent = '"' + QUOTES[dIdx] + '"';
    };
    anchor.insertAdjacentElement("afterend", el);
  }

  /* ---- v653: Kembalikan Timer Fokus Belajar (Pomodoro 25/5 mnt, #pmo) yang bersih & anti-bug ---- */
  function initPomodoroTimer() {
    if (document.getElementById("pmo")) return;
    var FOCUS_SEC = 25 * 60, REST_SEC = 5 * 60;
    var left = FOCUS_SEC, mode = "focus", running = false, iv = 0;

    var btn = document.createElement("button");
    btn.type = "button";
    btn.id = "pmo";
    btn.className = "paused";
    btn.setAttribute("aria-label", "Timer fokus belajar");
    btn.title = "Klik untuk mulai/jeda timer fokus 25 menit (klik ↻ untuk reset)";
    document.body.appendChild(btn);

    function fmtP(s) {
      var m = Math.floor(s / 60), sc = s % 60;
      return String(m).padStart(2, "0") + ":" + String(sc).padStart(2, "0");
    }
    function renderP() {
      btn.classList.toggle("run", running && mode === "focus");
      btn.classList.toggle("rest", running && mode === "rest");
      btn.classList.toggle("paused", !running);
      var ic = running ? "⏸" : "⏱";
      var tag = mode === "rest" ? "Istirahat " : "";
      btn.innerHTML = '<span class="pmo-ic">' + ic + '</span><span class="pmo-t">' + tag + fmtP(left) + '</span>' +
        ((running || left < FOCUS_SEC) ? '<span class="pmo-rst" data-pmo-rst="1" title="Reset timer ke 25:00" aria-label="Reset timer">↻</span>' : '');
    }
    function stopTick() {
      if (iv) { clearInterval(iv); iv = 0; }
      running = false;
      renderP();
    }
    function startTick() {
      if (iv) clearInterval(iv);
      running = true;
      renderP();
      iv = setInterval(function () {
        if (document.hidden) return;
        left--;
        if (left <= 0) {
          if (mode === "focus") {
            try {
              var tot = jget("skd-pomo-total", { n: 0 });
              tot.n = (+tot.n || 0) + 1;
              jset("skd-pomo-total", tot);
            } catch (e) {}
            mode = "rest";
            left = REST_SEC;
            if (typeof window.__skdToast === "function") window.__skdToast("🎉 25 menit fokus selesai! Istirahat sebentar 5 menit ya.", 4500);
          } else {
            mode = "focus";
            left = FOCUS_SEC;
            stopTick();
            if (typeof window.__skdToast === "function") window.__skdToast("⏰ Istirahat selesai, siap lanjut belajar lagi!", 3500);
            return;
          }
        }
        renderP();
      }, 1000);
    }
    btn.addEventListener("click", function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      if (ev.target && ev.target.closest && ev.target.closest("[data-pmo-rst]")) {
        mode = "focus";
        left = FOCUS_SEC;
        stopTick();
        return;
      }
      if (running) stopTick();
      else startTick();
    });
    renderP();
  }

  var t = 0;
  function sched() {
    clearTimeout(t);
    t = setTimeout(function () {
      mountAll();
      mountLatihanSplit();
      mountDailyQuote();
      initPomodoroTimer();
    }, 120);
  }
  function init() {
    sched();
    var les = document.getElementById("lesson");
    if (les) new MutationObserver(sched).observe(les, { childList: true, attributes: true, attributeFilter: ["hidden"] });
    window.addEventListener("skd-lesson-change", sched);
    document.addEventListener("click", function (ev) {
      if (ev.target && ev.target.closest && ev.target.closest("#lesson .sbx-b, #lesson .tabs2 button[data-t='materi']")) {
        setTimeout(sched, 120);
      }
    }, true);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
