/* ==========================================================================
   Saku CPNS — Bank Soal SUPER-HOTS TWK · TIU · TKP (Kepmen PANRB 674/2026)
   30 soal Super-HOTS baru (10 TWK + 10 TIU + 10 TKP):
   - Wajib paham konsep materi dulu (nol hafalan mentah)
   - Opsi jawaban SINGKAT & SEIMBANG (anti panjang = benar)
   - Penuh jebakan konsep klasik CAT BKN + pembahasan bedah pengecoh
   ========================================================================== */
(function () {
  "use strict";
  try {
    if (typeof QZ === "undefined") return;
    var mkQ = function (q, o, a, e) { return { q: q, o: o, a: a, e: e, _sh200: 1 }; };

    var BANK = {
      /* ==================== 10 TWK SUPER-HOTS ==================== */
      pancasila: [
        mkQ(
          "Pemerintah menyalurkan subsidi pupuk berbasis data tunggal agar petani kecil tidak kalah bersaing dari pemodal besar. Nilai Pancasila yang paling tepat melandasi kebijakan ini adalah...",
          ["Sila ke-1", "Sila ke-2", "Sila ke-3", "Sila ke-4", "Sila ke-5"],
          4,
          "Kunci E (Sila ke-5). Jebakan terbesar adalah Sila ke-2! Bedanya: Sila ke-2 fokus empati/nyawa/HAM individu, sedangkan pemerataan kesejahteraan & keadilan ekonomi struktural adalah Sila ke-5."
        ),
        mkQ(
          "Warga lintas agama bergotong royong mengevakuasi korban banjir tanpa membedakan latar belakang, sambil memastikan lansia dan balita mendapat bantuan medis pertama. Pengamalan dominan kasus ini adalah...",
          ["Sila ke-1", "Sila ke-2", "Sila ke-3", "Sila ke-4", "Sila ke-5"],
          1,
          "Kunci B (Sila ke-2). Jebakan: ada kata 'lintas agama' (Sila 1) dan 'gotong royong' (Sila 3), tapi fokus utama tindakan adalah menyelamatkan nyawa & martabat kemanusiaan = Sila ke-2."
        )
      ],
      uud: [
        mkQ(
          "Sebuah Peraturan Pemerintah (PP) dinilai bertentangan dengan Undang-Undang di atasnya. Lembaga yang berwenang melakukan uji materiil terhadap PP tersebut adalah...",
          ["Mahkamah Konstitusi", "Mahkamah Agung", "Komisi Yudisial", "Dewan Perwakilan Rakyat", "Majelis Permusyawaratan Rakyat"],
          1,
          "Kunci B (Mahkamah Agung). Jebakan klasik: MK (Pasal 24C) menguji UU terhadap UUD 1945, sedangkan peraturan DI BAWAH UU (PP, Perpres, Perda) terhadap UU diuji oleh MA (Pasal 24A)!"
        ),
        mkQ(
          "RUU yang sudah disetujui bersama oleh DPR dan Presiden tidak kunjung ditandatangani Presiden hingga hari ke-35 sejak disetujui. Status hukum RUU tersebut menurut Pasal 20 ayat (5) UUD 1945 adalah...",
          ["Batal demi hukum", "Dikembalikan ke DPR", "Sah menjadi UU", "Diubah menjadi Perppu", "Menunggu sidang MPR"],
          2,
          "Kunci C (Sah menjadi UU). Pasal 20 ayat (5): jika tidak disahkan Presiden dalam 30 hari sejak disetujui bersama, RUU otomatis sah menjadi UU dan wajib diundangkan."
        )
      ],
      nkri: [
        mkQ(
          "Pemerintah pusat melimpahkan sebagian wewenang administrasi kepada Gubernur sebagai wakil pemerintah pusat di daerah, dengan pembiayaan dari APBN. Asas penyelenggaraan pemerintahan ini disebut...",
          ["Desentralisasi", "Dekonsentrasi", "Tugas Pembantuan", "Otonomi Khusus", "Sentralisasi Penuh"],
          1,
          "Kunci B (Dekonsentrasi). Jebakan: Desentralisasi = penyerahan urusan ke daerah otonom (APBD); Dekonsentrasi = pelimpahan ke Gubernur sebagai wakil pusat (APBN)."
        ),
        mkQ(
          "Kapal penangkap ikan asing memasuki perairan 150 mil laut dari garis pangkal Indonesia tanpa izin. Di zona tersebut, menurut UNCLOS 1982, Indonesia memiliki...",
          ["Kedaulatan penuh wilayah", "Hak berdaulat sumber daya", "Zona laut bebas", "Batas laut teritorial", "Yurisdiksi kepabeanan saja"],
          1,
          "Kunci B (Hak berdaulat sumber daya). 150 mil masuk ZEE (maks 200 mil): Indonesia punya hak berdaulat pemanfaatan SDA, BUKAN kedaulatan penuh (kedaulatan penuh hanya di laut teritorial 12 mil)."
        )
      ],
      bti: [
        mkQ(
          "Anak dari pasangan WNI (negara asas Ius Sanguinis) lahir di negara X yang menganut asas Ius Soli. Sebelum memilih salah satu saat dewasa, status kewarganegaraan anak tersebut adalah...",
          ["Apatride", "Bipatride", "Stelsel aktif", "Naturalisasi biasa", "Warga negara asing"],
          1,
          "Kunci B (Bipatride / ganda). Dapat kewarganegaraan Indonesia dari keturunan (Ius Sanguinis) sekaligus dari negara X karena tempat lahir (Ius Soli). Kebalikannya baru Apatride."
        )
      ],
      int: [
        mkQ(
          "Seorang panitia lelang meminta imbalan 5% dari nilai proyek kepada kontraktor sebagai syarat agar dokumen penawarannya tidak digugurkan. Perbuatan ini diklasifikasikan sebagai...",
          ["Gratifikasi", "Pemerasan", "Suap pasif", "Penggelapan", "Benturan kepentingan"],
          1,
          "Kunci B (Pemerasan). Jebakan: bukan Suap dan bukan Gratifikasi! Inisiatif paksaan disertai ancaman menggugurkan datang sepihak dari pejabat = Pemerasan (Pasal 12e UU Tipikor)."
        )
      ],
      nas: [
        mkQ(
          "Tokoh pergerakan yang mengajukan Mosi Integral pada 3 April 1950 sehingga negara-negara bagian RIS kembali bersatu dalam NKRI adalah...",
          ["Mohammad Hatta", "Sutan Sjahrir", "Mohammad Natsir", "Tan Malaka", "Agus Salim"],
          2,
          "Kunci C (Mohammad Natsir). Mosi Integral Natsir (3 April 1950) menjadi jalan damai konstitusional mengembalikan RIS menjadi NKRI pada 17 Agustus 1950."
        )
      ],
      bhs: [
        mkQ(
          "Manakah penulisan kata berimbuhan dan kata baku yang SELURUHNYA tepat sesuai EYD V & KBBI?",
          [
            "mempengaruhi, apotik, risiko",
            "memengaruhi, apotek, risiko",
            "mensukseskan, izin, hakikat",
            "mengkonsumsi, praktik, nasihat",
            "merubah, analisis, kualitas"
          ],
          1,
          "Kunci B (memengaruhi, apotek, risiko). Jebakan KPST luluh: pengaruh→memengaruhi, sukses→menyukseskan, konsumsi→mengonsumsi, ubah→mengubah (bukan merubah!)."
        )
      ],

      /* ==================== 10 TIU SUPER-HOTS ==================== */
      silo: [
        mkQ(
          "Semua pejabat yang melanggar kode etik mendapat sanksi berat. Sebagian pegawai dinas X tidak mendapat sanksi berat. Simpulan yang PASTI SAH adalah...",
          [
            "Semua pegawai dinas X jujur",
            "Sebagian pegawai dinas X melanggar etik",
            "Sebagian pegawai dinas X tidak melanggar etik",
            "Tidak ada pegawai dinas X disanksi",
            "Semua pelanggar etik bukan pegawai X"
          ],
          2,
          "Kunci C. Modus Tollens (P→Q, ¬Q ⇒ ¬P) berlaku pada kelompok 'sebagian' yang tidak mendapat sanksi berat → mereka pasti tidak melanggar kode etik."
        ),
        mkQ(
          "Jika anggaran disahkan, proyek jalan dimulai. Jika proyek jalan dimulai, akses desa terbuka. Ternyata akses desa belum terbuka. Simpulan yang sah adalah...",
          [
            "Anggaran sudah disahkan",
            "Proyek jalan sedang berjalan",
            "Anggaran belum disahkan",
            "Akses desa segera dibuka",
            "Tidak dapat disimpulkan"
          ],
          2,
          "Kunci C. Rantai A→J→T. Karena ¬T, maka ¬J dan pasti ¬A (anggaran belum disahkan)."
        )
      ],
      analitis: [
        mkQ(
          "Lima kota (K, L, M, N, O) dikunjungi Senin–Jumat (1 kota/hari): (1) L tepat sebelum M; (2) N bukan Senin maupun Jumat; (3) O di hari Jumat; (4) K setelah N. Kota yang dikunjungi pada hari Rabu adalah...",
          ["Kota K", "Kota L", "Kota M", "Kota N", "Kota O"],
          3,
          "Kunci D (Kota N). O=Jumat. Agar blok nempel [L–M] dapat 2 hari berurutan sekaligus K setelah N, satu-satunya jadwal sah: Sen=L, Sel=M, Rab=N, Kam=K, Jum=O."
        )
      ],
      hitung: [
        mkQ(
          "Jika 12,5% dari x sama dengan 37,5% dari 24, maka nilai x adalah...",
          ["36", "48", "64", "72", "96"],
          3,
          "Kunci D (72). Pakai pecahan istimewa: 12,5% = 1/8 dan 37,5% = 3/8 (3× lipatnya!). Jadi x = 3 × 24 = 72 dalam 3 detik!"
        )
      ],
      deret: [
        mkQ(
          "Diketahui tabel barisan berpola tetap: Suku ke-4 = 29, Suku ke-9 = 64, Suku ke-15 = 106. Nilai suku ke-22 adalah...",
          ["148", "152", "155", "162", "169"],
          2,
          "Kunci C (155). Hitung b = (64−29)÷(9−4) = 35÷5 = 7 (cek: 42÷6 = 7). Dari U4: 4×7 = 28 → +1 = 29, maka Un = 7n + 1 → U22 = 7(22) + 1 = 155."
        )
      ],
      banding: [
        mkQ(
          "Diketahui x adalah bilangan real bukan nol. Jika P = x² dan Q = x, maka hubungan yang benar antara P dan Q adalah...",
          ["P > Q", "P < Q", "P = Q", "P = 2Q", "Tidak dapat ditentukan"],
          4,
          "Kunci E (Tidak dapat ditentukan). Jebakan klasik! Uji x = 1/2 → P = 1/4 < Q = 1/2; uji x = 2 → P = 4 > Q = 2. Dua hasil beda = tidak dapat ditentukan."
        ),
        mkQ(
          "Diketahui 0 < a < 1. Jika P = a³ dan Q = a², maka hubungan yang pasti benar antara P dan Q adalah...",
          ["P > Q", "P < Q", "P = Q", "P = aQ + 1", "Tidak dapat ditentukan"],
          1,
          "Kunci B (P < Q). Jebakan pecahan! Untuk 0 < a < 1, makin besar pangkat makin KECIL nilainya (uji a = 1/2 → P = 1/8 < Q = 1/4)."
        )
      ],
      cerita: [
        mkQ(
          "Proyek ditargetkan selesai 40 hari oleh 18 pekerja. Setelah berjalan 10 hari, proyek terhenti 10 hari. Tambahan pekerja agar selesai tepat waktu adalah...",
          ["6 orang", "9 orang", "12 orang", "18 orang", "27 orang"],
          1,
          "Kunci B (9 orang). Sisa hari = 40 − 10 − 10 = 20 hari. Rumus sakti: Tambah = (18 × 10) ÷ 20 = 9 orang. Hati-hati jebakan E (27 adalah total pekerja, bukan tambahan!)."
        ),
        mkQ(
          "Sebuah jaket didiskon 30%, lalu mendapat diskon tambahan 20% khusus anggota. Persentase harga yang HARUS DIBAYAR anggota adalah...",
          ["44%", "50%", "54%", "56%", "60%"],
          3,
          "Kunci D (56%). Jebakan ganda! Sisa bayar = 70% × 80% = 56%. Hati-hati jebakan A (44% adalah total diskon, padahal soal menanyakan yang HARUS DIBAYAR!)."
        ),
        mkQ(
          'Perhatikan tabel evaluasi 4 tim produksi berikut.<div style="overflow-x:auto;margin:8px 0"><table style="width:100%;border-collapse:collapse;font-size:.92em;background:#fff;color:#0f172a"><thead><tr><th style="border:1px solid #cbd5e1;padding:6px 8px;background:#fce7e7;color:#0f172a;text-align:center;font-weight:700">Tim</th><th style="border:1px solid #cbd5e1;padding:6px 8px;background:#fce7e7;color:#0f172a;text-align:center;font-weight:700">Jam Kerja</th><th style="border:1px solid #cbd5e1;padding:6px 8px;background:#fce7e7;color:#0f172a;text-align:center;font-weight:700">Total Produksi</th><th style="border:1px solid #cbd5e1;padding:6px 8px;background:#fce7e7;color:#0f172a;text-align:center;font-weight:700">% Cacat</th></tr></thead><tbody><tr><td style="border:1px solid #cbd5e1;padding:6px 8px;text-align:center;font-weight:600">Tim A</td><td style="border:1px solid #cbd5e1;padding:6px 8px;text-align:center">5 jam</td><td style="border:1px solid #cbd5e1;padding:6px 8px;text-align:center">500</td><td style="border:1px solid #cbd5e1;padding:6px 8px;text-align:center">12%</td></tr><tr><td style="border:1px solid #cbd5e1;padding:6px 8px;text-align:center;font-weight:600">Tim B</td><td style="border:1px solid #cbd5e1;padding:6px 8px;text-align:center">4 jam</td><td style="border:1px solid #cbd5e1;padding:6px 8px;text-align:center">400</td><td style="border:1px solid #cbd5e1;padding:6px 8px;text-align:center">6%</td></tr><tr><td style="border:1px solid #cbd5e1;padding:6px 8px;text-align:center;font-weight:600">Tim C</td><td style="border:1px solid #cbd5e1;padding:6px 8px;text-align:center">6 jam</td><td style="border:1px solid #cbd5e1;padding:6px 8px;text-align:center">660</td><td style="border:1px solid #cbd5e1;padding:6px 8px;text-align:center">10%</td></tr><tr><td style="border:1px solid #cbd5e1;padding:6px 8px;text-align:center;font-weight:600">Tim D</td><td style="border:1px solid #cbd5e1;padding:6px 8px;text-align:center">5 jam</td><td style="border:1px solid #cbd5e1;padding:6px 8px;text-align:center">550</td><td style="border:1px solid #cbd5e1;padding:6px 8px;text-align:center">15%</td></tr></tbody></table></div>Tim dengan produktivitas layak jual per jam tertinggi adalah...',
          ["Tim A", "Tim B", "Tim C", "Tim D", "Tim A dan B sama"],
          2,
          "Kunci C (Tim C). Pakai (Total ÷ Jam) × %Layak: A = 100×88% = 88; B = 100×94% = 94; C = 110×90% = 99 (TERTINGGI!); D = 110×85% = 93,5."
        )
      ],

      /* ==================== 10 TKP SUPER-HOTS (Opsi Singkat, Jebakan Skor 4 vs 5) ==================== */
      pel: [
        mkQ(
          "Sistem antrean daring error sehingga 20 warga menumpuk di loket dan mulai ribut. Atasan sedang rapat di luar. Langkah pertama paling tepat Anda adalah...",
          [
            "Menutup loket sementara sampai sistem pulih",
            "Minta warga antre tertib sambil menunggu IT",
            "Alihkan antrean manual, beri nomor dan estimasi",
            "Menunggu arahan atasan lewat pesan singkat",
            "Melayani warga yang paling lantang lebih dulu"
          ],
          2,
          "Kunci C (Skor 5). Proaktif memberi solusi darurat (antrean manual + estimasi jelas) tanpa menghentikan layanan. Jebakan B (Skor 4) terlalu pasif menunggu IT."
        ),
        mkQ(
          "Warga disabilitas tunarungu datang mengurus surat keterangan, namun petugas di loket belum menguasai bahasa isyarat. Sikap terbaik Anda adalah...",
          [
            "Meminta warga datang lagi bersama pendamping",
            "Berkomunikasi tertulis/visual jelas sampai tuntas",
            "Mengarahkan warga membaca papan prosedur sendiri",
            "Meminta maaf karena layanan khusus belum tersedia",
            "Menyerahkan antrean ke rekan di loket belakang"
          ],
          1,
          "Kunci B (Skor 5). Solutif, inklusif, dan langsung menuntaskan layanan tanpa mendiskriminasi warga. A/D menolak secara halus."
        )
      ],
      jej: [
        mkQ(
          "Unit lain terlambat 3 hari mengirim data bahan laporan lintas dinas, sementara tenggat tinggal 2 hari. Respons terbaik Anda adalah...",
          [
            "Melaporkan keterlambatan itu langsung ke pimpinan",
            "Kirim surat teguran resmi agar segera diproses",
            "Hubungi asertif, bantu format, sepakati tenggat",
            "Menyusun laporan seadanya tanpa data unit tersebut",
            "Menunggu sampai mereka mengirim sendiri besok"
          ],
          2,
          "Kunci C (Skor 5). Jejaring kerja menuntut kolaborasi aktif & cari akar hambatan. Jebakan B (Skor 4) kaku birokratis tanpa membantu percepatan."
        ),
        mkQ(
          "Rekan baru dari unit lain canggung saat rapat lintas bidang dan idenya sempat dipotong peserta senior. Sikap Anda sebagai moderator adalah...",
          [
            "Melanjutkan rapat agar waktu tidak molor",
            "Mencatat idenya diam-diam untuk rapat berikutnya",
            "Beri ruang rekan baru menuntaskan gagasannya",
            "Menegur peserta senior dengan nada tegas",
            "Meminta rekan baru mengirim ide lewat email"
          ],
          2,
          "Kunci C (Skor 5). Menjaga ruang kolaborasi setara & psikologis aman tanpa mempermalukan senior (D)."
        )
      ],
      sos: [
        mkQ(
          "Saat dinas di daerah adat baru, warga mengundang Anda menghadiri jamuan tradisional yang hidangannya tidak biasa Anda konsumsi. Sikap paling tepat adalah...",
          [
            "Menolak undangan dengan alasan tugas mendesak",
            "Hadir ramah, hormati adat, pilih menu sesuai",
            "Datang sebentar lalu langsung pulang tanpa makan",
            "Meminta panitia mengganti seluruh menu hidangan",
            "Menyampaikan bahwa hidangan itu terasa asing"
          ],
          1,
          "Kunci B (Skor 5). Adaptif dan menghormati kearifan lokal tanpa memaksakan diri melanggar keyakinan/kesehatan pribadi."
        )
      ],
      tik: [
        mkQ(
          "Anda menerima email resmi berlogo instansi meminta login ulang akun dinas lewat tautan domain '.xyz' dalam 15 menit. Tindakan paling tepat adalah...",
          [
            "Mengabaikan dan menghapus email dari kotak masuk",
            "Verifikasi kanal resmi, lapor IT, ingatkan rekan",
            "Klik tautan untuk memastikan kebenaran isinya",
            "Meneruskan email ke grup agar dicek bersama",
            "Mengganti kata sandi lewat tautan tersebut"
          ],
          1,
          "Kunci B (Skor 5). Jebakan A (Skor 4) hanya menyelamatkan diri sendiri! Skor 5 melindungi seluruh instansi dengan melapor tim IT & mengingatkan rekan."
        ),
        mkQ(
          "Kantor menerapkan aplikasi persuratan baru dan rekan senior kewalahan memakainya sehingga arsip menumpuk. Sikap Anda adalah...",
          [
            "Mengerjakan seluruh input surat miliknya tiap hari",
            "Dampingi bertahap sampai ia mandiri mengoperasikan",
            "Menyarankannya membaca buku panduan di portal",
            "Melaporkan hambatannya ke kepala bagian",
            "Membiarkannya beradaptasi dengan ritmenya sendiri"
          ],
          1,
          "Kunci B (Skor 5). Memberdayakan agar berkelanjutan. Jebakan A (Skor 4) justru menciptakan ketergantungan jangka panjang."
        )
      ],
      prof: [
        mkQ(
          "Saat cuti tahunan, rekan satu tim mendadak sakit dan data penting proyek hanya ada di berkas kerja Anda. Sikap paling profesional adalah...",
          [
            "Mematikan ponsel karena sedang hak cuti resmi",
            "Kirim akses berkas & panduan singkat serah-terima",
            "Membatalkan seluruh cuti dan langsung ke kantor",
            "Meminta tim menunda proyek sampai cuti selesai",
            "Menyuruh rekan mencari ulang datanya dari awal"
          ],
          1,
          "Kunci B (Skor 5). Proporsional & bertanggung jawab: kelangsungan tugas terjaga lewat serah-terima digital tanpa merusak keseimbangan cuti."
        ),
        mkQ(
          "Anda mendapati kesalahan input angka pada laporan yang baru saja Anda serahkan ke atasan, namun atasan belum menyadarinya. Tindakan Anda adalah...",
          [
            "Diam dulu menunggu apakah atasan menyadari",
            "Segera lapor, koreksi data, perbaiki sistem cek",
            "Diam-diam mengganti berkas tanpa memberi tahu",
            "Menyalahkan aplikasi rekap yang kurang akurat",
            "Memperbaikinya nanti pada laporan bulan depan"
          ],
          1,
          "Kunci B (Skor 5). Akuntabel, transparan mengakui kekeliruan, langsung mengoreksi, dan mencegah terulang."
        )
      ],
      anti: [
        mkQ(
          "Di grup alumni kantor beredar ajakan menolak upacara bendera karena dianggap bertentangan dengan paham kelompok tertentu. Sikap paling tepat ASN adalah...",
          [
            "Keluar diam-diam dari grup tanpa berkomentar",
            "Luruskan santun berbasis Pancasila & lapor pembina",
            "Membalas dengan perdebatan keras agar grup ramai",
            "Mengabaikan pesan agar tidak memicu konflik",
            "Meneruskan pesan ke grup lain untuk ditanggapi"
          ],
          1,
          "Kunci B (Skor 5). Tegas menjaga ideologi Pancasila secara santun sekaligus melapor jalur resmi bila mengarah pada radikalisme. Jebakan A/D pasif."
        )
      ]
    };

    Object.keys(BANK).forEach(function (id) {
      if (!Array.isArray(QZ[id])) QZ[id] = [];
      BANK[id].forEach(function (it) {
        if (!QZ[id].some(function (ex) { return ex && ex.q === it.q; })) QZ[id].push(it);
      });
    });
  } catch (e) {
    try { console.error("super-hots-674-v200", e); } catch (_) {}
  }
})();
