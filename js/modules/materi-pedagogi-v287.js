/* ==========================================================================
   Saku CPNS — Pedagogi, Ilmu Belajar & Anti-Lupa (#56–#70) (v287)
   - #56 & #62: Kartu "Inti 60 Detik" + tag Wajib Hafal / Paham Pola di 25 bab
   - #59 & #60: Mnemonik & Trigger-Action "Ketemu Kata Ini -> Arahkan ke Ini"
   - #63: Cross-Link interaktif lintas bab terkait
   - #65: Kartu "5 Salah Kaprah Terbesar Pejuang CPNS" per bidang (TWK/TIU/TKP)
   - #70: Metadata estimasi waktu baca, jumlah soal, & level kesulitan realistis
   ========================================================================== */
(function () {
  "use strict";

  /* ---- 1. Konten #65 (5 Salah Kaprah Terbesar) & #60 (Trigger-Action) di MATERI ---- */
  if (typeof MATERI !== "undefined") {
    function add(k, html) {
      if (MATERI[k] && MATERI[k].indexOf(html.slice(0, 48)) === -1) MATERI[k] += html;
    }

    add("nas",
      '<h4>5 Salah Kaprah Terbesar Pejuang CPNS di TWK</h4>' +
      '<ol>' +
        '<li><b>Mengira TWK cukup hafal pasal mentah:</b> Soal 2026 menguji penerapan pasal ke kasus nyata (penalaran), bukan tanya bunyi teks semata.</li>' +
        '<li><b>Tertukar wewenang MA vs MK dan Grasi vs Amnesti:</b> Ingat <code>GR-MA</code> (Grasi/Rehabilitasi → MA) dan <code>AA-DPR</code> (Amnesti/Abolisi → DPR).</li>' +
        '<li><b>Mengira opsi yang terdengar heroik pasti benar:</b> Niat baik yang melanggar kewenangan hukum/prosedur tetap salah.</li>' +
        '<li><b>Menganggap Pancasila/UUD/NKRI sebagai "Identitas Nasional":</b> Keempatnya adalah <b>Konsensus Kebangsaan</b>; identitas nasional berupa simbol (bahasa, bendera, lambang, lagu).</li>' +
        '<li><b>Meremehkan EYD V &amp; Kalimat Efektif:</b> Padahal 5-6 soal Bahasa Indonesia adalah lumbung poin tercepat di TWK.</li>' +
      '</ol>'
    );

    add("hitung",
      '<h4>5 Salah Kaprah Terbesar Pejuang CPNS di TIU</h4>' +
      '<ol>' +
        '<li><b>Menghitung angka besar secara manual:</b> Buang 2 menit padahal cukup pakai identitas <code>a² - b²</code>, <code>a³ - b³</code>, atau pecahan istimewa.</li>' +
        '<li><b>Membalik panah silogisme (<code>P → Q</code> dikira <code>Q → P</code>):</b> Ini jebakan paling sering di verbal.</li>' +
        '<li><b>Menjawab nilai <code>x</code> tanpa membaca pertanyaan akhir:</b> Sering kali soal menanyakan <code>2x - 5</code> atau selisih umur 3 tahun lagi.</li>' +
        '<li><b>Hanya menguji angka bulat positif di soal <code>P vs Q</code>:</b> Lupa uji <code>-2, -1/2, 1/2, 2</code> membuat jawaban meleset.</li>' +
        '<li><b>Terjebak terlalu lama di 1 soal deret/figural sulit:</b> Lewati dulu setelah 45 detik, amankan poin mudah, lalu kembali di akhir.</li>' +
      '</ol>'
    );

    add("pel",
      '<h4>5 Salah Kaprah Terbesar Pejuang CPNS di TKP</h4>' +
      '<ol>' +
        '<li><b>Mengira opsi paling panjang otomatis Skor 5:</b> Di 2026 banyak opsi panjang yang diam-diam melanggar SOP atau tidak realistis.</li>' +
        '<li><b>Memilih sikap "mengerjakan tugas rekan" saat rekan kesulitan TIK:</b> Itu Skor 4 (bikin ketergantungan); Skor 5 adalah <b>mengajari sampai mandiri</b>.</li>' +
        '<li><b>Berhenti di "minta maaf sopan" saat warga marah:</b> Itu baru Skor 4; Skor 5 harus ada <b>solusi konkret + jaga antrean lain</b>.</li>' +
        '<li><b>Diam pasif saat ada hoaks/intoleransi di grup kantor:</b> Skor 5 meluruskan dengan tenang dan melapor lewat kanal resmi jika berlanjut.</li>' +
        '<li><b>Lupa mengecek aspek soal yang sedang diuji:</b> Identifikasi dulu apakah soal menguji Pelayanan, Jejaring, Sosbud, TIK, Profesionalisme, atau Anti Radikalisme.</li>' +
      '</ol>'
    );

    /* ---- 1a. Bekal Khusus Materi Soal Tryout HOTS (TIU & TWK) v493 ---- */
    add("cerita",
      '<h4>Bekal Tryout HOTS: Peluang, Permutasi &amp; Kombinasi</h4>' +
      '<p>Di Tryout CAT 110 soal, materi ini sering muncul dalam bentuk pemilihan tim, jabat tangan, dadu, atau kartu.</p>' +
      '<ul>' +
        '<li><b>Permutasi (urutan PENTING, misal Ketua-Sekretaris-Bendahara):</b> <code>P(n,r) = n! / (n-r)!</code>. Contoh: pilih 2 pengurus dari 5 orang = <code>5 × 4 = 20</code> cara.</li>' +
        '<li><b>Kombinasi (urutan BEBAS, misal pilih 3 anggota tim / jabat tangan):</b> <code>C(n,r) = n! / (r! × (n-r)!)</code>. Rumus kilat jabat tangan <code>n</code> orang = <code>n(n-1) / 2</code>.</li>' +
        '<li><b>Peluang dasar &amp; komplemen:</b> <code>P(A) = n(A) / n(S)</code>. Jika soal tanya "minimal 1 berhasil", pakai jalan pintas: <code>1 − P(semua gagal)</code>.</li>' +
      '</ul>'
    );

    add("cerita",
      '<h4>Bekal Tryout HOTS: Statistika &amp; Rata-rata Gabungan</h4>' +
      '<ul>' +
        '<li><b>Rata-rata gabungan:</b> <code>x̄_gab = (n₁·x̄₁ + n₂·x̄₂) / (n₁ + n₂)</code>.</li>' +
        '<li><b>Trik Jungkat-Jungkit (cari perbandingan jumlah orang tanpa aljabar panjang):</b> <code>n₁ : n₂ = |x̄_gab − x̄₂| : |x̄_gab − x̄₁|</code> (silangkan selisihnya!).</li>' +
        '<li><b>Contoh cepat:</b> Rata-rata pria 72, wanita 80, gabungan 75. Selisih pria = <code>|75−72| = 3</code>, wanita = <code>|80−75| = 5</code> → perbandingan <code>Pria : Wanita = 5 : 3</code>!</li>' +
      '</ul>'
    );

    add("cerita",
      '<h4>Bekal Tryout HOTS: Berpapasan, Menyusul, Proyek Berhenti &amp; Aritmetika Sosial</h4>' +
      '<ul>' +
        '<li><b>Berpapasan (berangkat sama):</b> <code>t = Jarak / (v₁ + v₂)</code>. Jika A berangkat lebih dulu <code>Δt</code> jam, kurangi dulu jarak dengan <code>v₁ × Δt</code>.</li>' +
        '<li><b>Menyusul:</b> <code>t = Selisih Jarak / (v_cepat − v_lambat)</code>.</li>' +
        '<li><b>Proyek berhenti tengah jalan:</b> Pekerja tambahan agar tepat waktu = <code>(P_awal × Hari_henti) / Sisa_hari_efektif</code>.</li>' +
        '<li><b>Aritmetika Sosial:</b> Diskon ganda <code>a% + b% = a + b − (a×b)/100</code>. Bunga tunggal <code>B = Modal × %bunga × (bulan/12)</code>. <code>Neto = Bruto − Tara</code>.</li>' +
      '</ul>'
    );

    add("banding",
      '<h4>Bekal Tryout HOTS: Kecukupan Data (Pernyataan 1 &amp; 2)</h4>' +
      '<p>Di soal <b>Kecukupan Data</b> BKN 2026, kamu tidak selalu harus menghitung sampai tuntas. Cukup uji apakah <b>Pernyataan (1)</b> dan <b>Pernyataan (2)</b> cukup untuk menghasilkan <b>tepat 1 jawaban tunggal</b>.</p>' +
      '<ul>' +
        '<li><b>Pola 5 Opsi Standar BKN:</b> (A) (1) saja cukup, (2) tidak; (B) (2) saja cukup, (1) tidak; (C) (1) dan (2) bersama-sama cukup; (D) (1) saja cukup ATAU (2) saja cukup; (E) Keduanya tidak cukup.</li>' +
        '<li><b>Langkah Anti-Jebakan (1-2-Gabung):</b> Uji (1) sendirian dulu (lupakan info 2). Lalu uji (2) sendirian (lupakan info 1!). Baru gabungkan (1)+(2) jika keduanya gagal sendiri-sendiri.</li>' +
        '<li><b>Jebakan Klasik BKN:</b> Persamaan kuadrat seperti <code>x² = 16</code> menghasilkan <b>2 nilai</b> (<code>+4</code> dan <code>-4</code>), sehingga <b>BELUM cukup</b> kecuali ada syarat tambahan <code>x &gt; 0</code>!</li>' +
      '</ul>'
    );

    add("nas",
      '<h4>Wawasan Kebangsaan &amp; 4 Konsensus Dasar</h4>' +
      '<div class="mc-cx" style="margin:10px 0 14px;padding:14px;border-radius:14px;background:#FFFDF5;border:1.5px dashed #D97706">' +
      '<svg viewBox="0 0 640 235" width="100%" role="img" aria-label="Ilustrasi stikman Wawasan Kebangsaan dan 4 Konsensus Dasar">' +
      '<text x="320" y="26" text-anchor="middle" font-family="Coret,cursive" font-size="18" font-weight="700" fill="#102C52">WAWASAN KEBANGSAAN = CARA PANDANG SATU BANGSA</text>' +
      /* 4 Pilar Konsensus Dasar */
      '<g font-weight="800">' +
      '<rect x="20" y="42" width="142" height="46" rx="10" fill="#FEF3C7" stroke="#D97706" stroke-width="1.6"/><text x="91" y="63" text-anchor="middle" font-size="13" fill="#92400E">1. Pancasila</text><text x="91" y="79" text-anchor="middle" font-size="10.5" fill="#475569">Dasar &amp; Ideologi</text>' +
      '<rect x="172" y="42" width="142" height="46" rx="10" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.6"/><text x="243" y="63" text-anchor="middle" font-size="13" fill="#0369A1">2. UUD 1945</text><text x="243" y="79" text-anchor="middle" font-size="10.5" fill="#475569">Konstitusi Negara</text>' +
      '<rect x="324" y="42" width="142" height="46" rx="10" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.6"/><text x="395" y="63" text-anchor="middle" font-size="13" fill="#166534">3. NKRI</text><text x="395" y="79" text-anchor="middle" font-size="10.5" fill="#475569">Bentuk Negara Final</text>' +
      '<rect x="476" y="42" width="144" height="46" rx="10" fill="#FCE7F3" stroke="#DB2777" stroke-width="1.6"/><text x="548" y="63" text-anchor="middle" font-size="12.5" fill="#9D174D">4. Bhinneka T. Ika</text><text x="548" y="79" text-anchor="middle" font-size="10.5" fill="#475569">Semboyan Pemersatu</text>' +
      '</g>' +
      /* Garis tanah + 4 Stikman bergandengan tangan */
      '<path d="M40 176 Q320 166 600 176" stroke="#102C52" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
      '<g stroke="#102C52" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" fill="none">' +
      /* Stikman 1 */
      '<circle cx="155" cy="116" r="8" fill="#FEF3C7"/><circle cx="153" cy="115" r="0.9" fill="#102C52"/><circle cx="157" cy="115" r="0.9" fill="#102C52"/><path d="M152.5 118.5 Q155 120.5 157.5 118.5" stroke-width="1.3"/>' +
      '<path d="M155 124 L155 150 M155 133 L135 128 M155 133 L210 138 M155 150 L146 172 M155 150 L164 172"/>' +
      /* Stikman 2 */
      '<circle cx="265" cy="114" r="8" fill="#E0F2FE"/><circle cx="263" cy="113" r="0.9" fill="#102C52"/><circle cx="267" cy="113" r="0.9" fill="#102C52"/><path d="M262.5 116.5 Q265 118.5 267.5 116.5" stroke-width="1.3"/>' +
      '<path d="M265 122 L265 148 M265 131 L210 138 M265 131 L320 136 M265 148 L256 170 M265 148 L274 170"/>' +
      /* Stikman 3 */
      '<circle cx="375" cy="114" r="8" fill="#DCFCE7"/><circle cx="373" cy="113" r="0.9" fill="#102C52"/><circle cx="377" cy="113" r="0.9" fill="#102C52"/><path d="M372.5 116.5 Q375 118.5 377.5 116.5" stroke-width="1.3"/>' +
      '<path d="M375 122 L375 148 M375 131 L320 136 M375 131 L430 138 M375 148 L366 170 M375 148 L384 170"/>' +
      /* Stikman 4 */
      '<circle cx="485" cy="116" r="8" fill="#FCE7F3"/><circle cx="483" cy="115" r="0.9" fill="#102C52"/><circle cx="487" cy="115" r="0.9" fill="#102C52"/><path d="M482.5 118.5 Q485 120.5 487.5 118.5" stroke-width="1.3"/>' +
      '<path d="M485 124 L485 150 M485 133 L430 138 M485 133 L505 128 M485 150 L476 172 M485 150 L494 172"/>' +
      '</g>' +
      /* Pembeda kilat di bawah */
      '<rect x="24" y="188" width="592" height="36" rx="10" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.4"/>' +
      '<text x="320" y="210" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1E3A8A">Jebakan BKN: Wawasan Kebangsaan = jati diri &amp; persatuan bangsa · Wawasan Nusantara = geopolitik &amp; wilayah</text>' +
      '</svg></div>' +
      '<p><b>Wawasan Kebangsaan</b> adalah cara pandang bangsa Indonesia mengenai diri dan lingkungannya dalam mengelola kehidupan berbangsa dan bernegara, yang mengutamakan <b>kesatuan dan persatuan</b> berlandaskan <b>4 Konsensus Dasar</b> (Pancasila, UUD NRI 1945, NKRI, dan Bhinneka Tunggal Ika).</p>' +
      '<ul>' +
        '<li><b>3 Nilai Dasar Wawasan Kebangsaan:</b> (1) Penghargaan terhadap harkat dan martabat manusia; (2) Tekad bersama berkehidupan kebangsaan yang bebas, merdeka, dan bersatu; (3) Cinta tanah air dan bangsa serta kesetiakawanan sosial.</li>' +
        '<li><b>Beda dengan Wawasan Nusantara:</b> Wawasan Kebangsaan menekankan <b>cara pandang jati diri, nilai, dan persatuan warga</b>, sedangkan Wawasan Nusantara adalah <b>geopolitik / cara pandang kewilayahan</b> (darat, laut, udara satu kesatuan utuh).</li>' +
        '<li><b>Penerapan ASN 2026:</b> Menjaga netralitas, menolak politik identitas/SARA, mengutamakan kepentingan nasional di atas golongan, dan merawat kerukunan lintas daerah (urusan pemerintahan umum).</li>' +
      '</ul>'
    );

    add("nas",
      '<h4>Bekal Tryout HOTS: 4 Perjanjian Diplomasi Mempertahankan Kemerdekaan</h4>' +
      '<div class="tbw"><table class="tb"><thead><tr><th>Perjanjian</th><th>Tahun &amp; Tokoh RI</th><th>Isi Kunci yang Sering Keluar di TO</th></tr></thead><tbody>' +
        '<tr><td><b>Linggarjati</b></td><td>Nov 1946 / Mar 1947 · Sutan Sjahrir</td><td>Belanda akui de facto RI hanya <b>Jawa, Madura, Sumatra</b>; rencana bentuk RIS.</td></tr>' +
        '<tr><td><b>Renville</b></td><td>Jan 1948 · Amir Sjarifuddin</td><td>Wilayah RI makin sempit di balik <b>Garis Van Mook</b>; TNI harus hijrah ke Yogyakarta.</td></tr>' +
        '<tr><td><b>Roem-Royen</b></td><td>Mei 1949 · Moh. Roem</td><td>Pengembalian pemerintahan RI ke <b>Yogyakarta</b>, pembebasan pemimpin RI, persiapan KMB.</td></tr>' +
        '<tr><td><b>KMB (Den Haag)</b></td><td>Nov–Des 1949 · Moh. Hatta</td><td>Belanda mengakui kedaulatan <b>RIS</b> (27 Des 1949); masalah <b>Irian Barat</b> ditunda 1 tahun.</td></tr>' +
      '</tbody></table></div>'
    );

    add("uud",
      '<h4>Bekal Tryout HOTS: Pasal-Pasal Spesifik Langganan Tryout CAT</h4>' +
      '<ul>' +
        '<li><b>Pasal 7A &amp; 7B (Pemakzulan Presiden):</b> Usul DPR (hadir min 2/3, setuju min 2/3) → <b>MK wajib periksa &amp; putus maks 90 hari</b> → MPR sidang (hadir min 3/4, setuju min 2/3).</li>' +
        '<li><b>Pasal 7C:</b> Presiden <b>tidak dapat</b> membekukan dan/atau membubarkan DPR.</li>' +
        '<li><b>Pasal 11:</b> Presiden dengan persetujuan DPR menyatakan perang, membuat perdamaian, dan <b>perjanjian internasional</b> yang berdampak luas.</li>' +
        '<li><b>Pasal 12:</b> Presiden menyatakan <b>keadaan bahaya</b> (syarat diatur UU).</li>' +
        '<li><b>Pasal 22 vs 22E:</b> Pasal 22 = Presiden berhak tetapkan <b>Perppu</b> (hal ihwal kegentingan memaksa, wajib disetujui DPR di sidang berikut). Pasal 22E = Asas <b>Pemilu Luber Jurdil</b> setiap 5 tahun oleh KPU.</li>' +
        '<li><b>Pasal 24A, 24B, 24C:</b> 24A = <b>MA</b> (kasasi &amp; uji bawah UU), 24B = <b>KY</b> (usul hakim agung &amp; jaga kehormatan hakim), 24C = <b>MK</b> (uji UU terhadap UUD, sengketa lembaga, bubar parpol, hasil pemilu).</li>' +
      '</ul>'
    );

    /* ---- v692: 15 Materi TWK Pengayaan HOTS 674/2026 ---- */
    add("int",
      '<h4>Studi Kasus Nyata: Konflik Kepentingan ASN di Era Digital</h4>' +
      '<ul>' +
        '<li><b>Kasus 1 (Pengadaan Aplikasi):</b> Panitia pengadaan sistem informasi mengetahui salah satu vendor peserta e-katalog adalah startup milik adiknya. <b>Langkah Integritas:</b> wajib melaporkan potensi konflik kepentingan secara tertulis ke atasan dan mundur dari tim penilai, bukan sekadar "berjanji bersikap objektif".</li>' +
        '<li><b>Kasus 2 (Bocoran Data &amp; Kisi Internal):</b> Rekan meminta draf nilai evaluasi atau data warga lewat WhatsApp pribadi. <b>Langkah Integritas:</b> tolak tegas karena melanggar rahasia jabatan dan UU PDP, arahkan lewat mekanisme resmi PPID.</li>' +
        '<li><b>Kasus 3 (Endorsement / Afiliasi Digital):</b> ASN memanfaatkan akun medsos berseragam dinas untuk mempromosikan produk vendor yang sedang bermitra dengan instansi. Ini termasuk penyalahgunaan wewenang dan gratifikasi terselubung.</li>' +
      '</ul>'
    );

    add("int",
      '<h4>Ringkasan UU ASN Terbaru (UU No. 20 Tahun 2023) &amp; Implikasinya</h4>' +
      '<div class="tbw"><table class="tb"><thead><tr><th>Aspek</th><th>Ketentuan UU No. 20 Tahun 2023</th><th>Implikasi bagi PNS &amp; PPPK</th></tr></thead><tbody>' +
        '<tr><td><b>Kesetaraan Hak</b></td><td>PNS dan PPPK sama-sama berhak atas jaminan pensiun dan jaminan hari tua (skema defined contribution).</td><td>Kesenjangan kesejahteraan PNS vs PPPK dipangkas.</td></tr>' +
        '<tr><td><b>Pengembangan Kompetensi</b></td><td>Wajib belajar berkelanjutan (bukan lagi sekadar hak 20 JP/tahun).</td><td>ASN dituntut adaptif teknologi dan kinerja terukur.</td></tr>' +
        '<tr><td><b>Penataan Non-ASN</b></td><td>Instansi dilarang mengangkat tenaga honorer baru di luar mekanisme seleksi resmi ASN.</td><td>Rekrutmen murni lewat jalur CPNS/PPPK transparan.</td></tr>' +
        '<tr><td><b>Digitalisasi &amp; Mobilitas</b></td><td>Platform digital manajemen ASN terpadu dan kemudahan mobilitas talenta lintas instansi/daerah.</td><td>Karier berbasis sistem merit dan kinerja nyata.</td></tr>' +
      '</tbody></table></div>'
    );

    add("int",
      '<h4>4 Bentuk Pelanggaran Netralitas ASN di Media Sosial &amp; Sanksinya</h4>' +
      '<div class="tbw"><table class="tb"><thead><tr><th>Bentuk Pelanggaran di Medsos</th><th>Contoh Nyata</th><th>Sanksi (PP 94/2021 &amp; SKB Netralitas)</th></tr></thead><tbody>' +
        '<tr><td><b>1. Interaksi Pasif Berpihak</b></td><td>Memberi like, komentar dukungan, atau membagikan (repost/share) konten kampanye paslon.</td><td>Sanksi moral (pernyataan terbuka/tertutup) hingga hukuman disiplin sedang.</td></tr>' +
        '<tr><td><b>2. Pose &amp; Atribut Politik</b></td><td>Foto bersama bakal calon dengan simbol jari tertentu atau memakai atribut partai di ruang publik/medsos.</td><td>Hukuman disiplin sedang (pemotongan tukin 25% selama 6-12 bulan).</td></tr>' +
        '<tr><td><b>3. Deklarasi &amp; Ujaran Kebencian</b></td><td>Membuat unggahan ajakan memilih paslon tertentu atau menyebar hoaks SARA menyerang calon lain.</td><td>Hukuman disiplin berat (penurunan jabatan hingga pemberhentian).</td></tr>' +
        '<tr><td><b>4. Tim Sukses / Fasilitas Dinas</b></td><td>Menjadi admin akun kampanye atau memakai kendaraan/akun resmi dinas untuk kepentingan politik.</td><td>Hukuman disiplin berat hingga pemberhentian tidak dengan hormat.</td></tr>' +
      '</tbody></table></div>'
    );

    add("pancasila",
      '<h4>Perbandingan Cepat 10 Detik: BPUPKI vs PPKI</h4>' +
      '<div class="tbw"><table class="tb"><thead><tr><th>Pembeda</th><th>BPUPKI (Dokuritsu Junbi Cosakai)</th><th>PPKI (Dokuritsu Junbi Inkai)</th></tr></thead><tbody>' +
        '<tr><td><b>Tanggal Dibentuk</b></td><td>1 Maret 1945 (dilantik 28 Mei 1945)</td><td>7 Agustus 1945 (setelah BPUPKI bubar)</td></tr>' +
        '<tr><td><b>Ketua &amp; Wakil</b></td><td>dr. Radjiman Wedyodiningrat (Wakil: R.P. Soeroso &amp; Ichibangase)</td><td>Ir. Soekarno (Wakil: Drs. Moh. Hatta)</td></tr>' +
        '<tr><td><b>Tugas Utama</b></td><td><b>Merumuskan</b> dasar negara &amp; rancangan UUD</td><td><b>Mengesahkan</b> UUD 1945 &amp; menyiapkan pemerintahan</td></tr>' +
        '<tr><td><b>Hasil Sidang Kunci</b></td><td>Sidang I (29 Mei-1 Jun): rumusan dasar negara. Sidang II (10-17 Jul): rancangan UUD.</td><td>18 Agu 1945: sahkan UUD 1945, pilih Presiden &amp; Wapres, bentuk KNIP.</td></tr>' +
      '</tbody></table></div>'
    );

    add("uud",
      '<h4>3 Hak DPR yang Sering Tertukar: Interpelasi, Angket &amp; Menyatakan Pendapat</h4>' +
      '<div class="tbw"><table class="tb"><thead><tr><th>Hak DPR (Ps. 20A)</th><th>Inti Makna</th><th>Contoh Kasus Sehari-hari</th></tr></thead><tbody>' +
        '<tr><td><b>Hak Interpelasi</b></td><td><b>Meminta keterangan</b> kepada Pemerintah mengenai kebijakan penting &amp; strategis.</td><td>DPR memanggil Menteri untuk menjelaskan alasan kenaikan tarif subsidi energi secara mendadak.</td></tr>' +
        '<tr><td><b>Hak Angket</b></td><td><b>Melakukan penyelidikan</b> terhadap pelaksanaan UU/kebijakan yang diduga melanggar hukum.</td><td>DPR membentuk pansus penyelidikan dugaan penyimpangan tata kelola impor pangan nasional.</td></tr>' +
        '<tr><td><b>Hak Menyatakan Pendapat</b></td><td><b>Menyatakan sikap resmi</b> DPR atas kebijakan/kejadian luar biasa atau dugaan pelanggaran Presiden.</td><td>DPR mengeluarkan sikap resmi hasil penyelidikan pansus sebagai tindak lanjut hak angket.</td></tr>' +
      '</tbody></table></div>'
    );

    add("uud",
      '<h4>Alur Pengesahan RUU Menjadi UU &amp; Batas Waktu 30 Hari (Pasal 20)</h4>' +
      '<ol>' +
        '<li><b>Pengajuan RUU:</b> dapat berasal dari DPR, Presiden, atau DPD (khusus urusan otonomi daerah).</li>' +
        '<li><b>Pembahasan Bersama:</b> setiap RUU wajib dibahas oleh DPR dan Presiden untuk mendapat <b>persetujuan bersama</b>. Jika tidak disetujui bersama, tidak boleh diajukan lagi pada masa sidang itu.</li>' +
        '<li><b>Pengesahan Presiden:</b> RUU yang telah disetujui bersama disahkan oleh Presiden menjadi UU.</li>' +
        '<li><b>Aturan Emas 30 Hari (Ps. 20 ayat 5):</b> jika Presiden <b>tidak menandatangani dalam waktu 30 hari</b> sejak disetujui bersama, RUU tersebut <b>sah menjadi UU dan wajib diundangkan</b>.</li>' +
      '</ol>'
    );

    add("uud",
      '<h4>Anti-Tertukar: Grasi, Amnesti, Abolisi &amp; Rehabilitasi (Pasal 14)</h4>' +
      '<div class="tbw"><table class="tb"><thead><tr><th>Hak Presiden</th><th>Pertimbangan</th><th>Efek Hukum &amp; Contoh Kasus</th></tr></thead><tbody>' +
        '<tr><td><b>Grasi</b></td><td><b>MA</b></td><td>Pengampunan berupa perubahan/pengurangan hukuman setelah putusan tetap (inkracht). Contoh: hukuman mati diubah jadi seumur hidup.</td></tr>' +
        '<tr><td><b>Rehabilitasi</b></td><td><b>MA</b></td><td>Pemulihan nama baik, kedudukan, dan martabat seseorang. Contoh: warga yang salah tangkap dipulihkan kehormatannya.</td></tr>' +
        '<tr><td><b>Amnesti</b></td><td><b>DPR</b></td><td>Pengampunan/penghapusan akibat hukum pidana (sering untuk kelompok/politik). Contoh: pengampunan aktivis/mantan kombatan damai.</td></tr>' +
        '<tr><td><b>Abolisi</b></td><td><b>DPR</b></td><td>Penghentian proses penuntutan pidana yang sedang berjalan sebelum vonis. Contoh: kasus dihentikan demi kepentingan umum.</td></tr>' +
      '</tbody></table></div>'
    );

    add("uud",
      '<h4>Bagan 1 Layar: Sistem Pemerintahan Presidensial vs Parlementer</h4>' +
      '<div class="tbw"><table class="tb"><thead><tr><th>Aspek</th><th>Presidensial (Indonesia)</th><th>Parlementer (mis. Inggris/Jepang)</th></tr></thead><tbody>' +
        '<tr><td><b>Kepala Negara &amp; Pemerintahan</b></td><td>Dijabat satu orang (Presiden).</td><td>Dipisah: Kepala Negara (Raja/Presiden) &amp; Kepala Pemerintahan (Perdana Menteri).</td></tr>' +
        '<tr><td><b>Pertanggungjawaban Menteri</b></td><td>Menteri diangkat dan bertanggung jawab kepada <b>Presiden</b> (Ps. 17).</td><td>Kabinet bertanggung jawab kepada <b>Parlemen</b> (bisa jatuh oleh mosi tidak percaya).</td></tr>' +
        '<tr><td><b>Masa Jabatan</b></td><td>Tetap (fixed term, 5 tahun); Presiden tidak dapat membubarkan DPR (Ps. 7C).</td><td>Fleksibel; parlemen bisa dibubarkan atau PM diganti sewaktu-waktu.</td></tr>' +
      '</tbody></table></div>'
    );

    add("bti",
      '<h4>Pembeda Cepat: Asimilasi, Akulturasi, Integrasi &amp; Pluralisme</h4>' +
      '<div class="tbw"><table class="tb"><thead><tr><th>Istilah</th><th>Rumus Singkat</th><th>Contoh Nyata di Indonesia</th></tr></thead><tbody>' +
        '<tr><td><b>Asimilasi</b></td><td>A + B = <b>C</b> (ciri asli melebur hilang)</td><td>Bahasa/adat daerah asli perlahan hilang terganti budaya baru yang seragam.</td></tr>' +
        '<tr><td><b>Akulturasi</b></td><td>A + B = <b>AB</b> (padu tanpa hilang ciri asli)</td><td>Masjid Menara Kudus (perpaduan arsitektur Hindu-Jawa dan Islam).</td></tr>' +
        '<tr><td><b>Integrasi</b></td><td>Beda unsur menyatu jadi <b>sistem utuh</b></td><td>Beragam suku dan agama bersatu dalam NKRI dengan Bahasa Indonesia.</td></tr>' +
        '<tr><td><b>Pluralisme</b></td><td>Mengakui &amp; menghormati <b>keberagaman setara</b></td><td>Libur nasional 6 agama dan ruang ibadah setara di fasilitas publik.</td></tr>' +
      '</tbody></table></div>'
    );

    add("bhs",
      '<h4>30 Pasang Kata Baku vs Tidak Baku Langganan BKN</h4>' +
      '<div class="tbw"><table class="tb"><thead><tr><th>Baku (Benar)</th><th>Tidak Baku</th><th>Baku (Benar)</th><th>Tidak Baku</th></tr></thead><tbody>' +
        '<tr><td><b>analisis</b></td><td>analisa</td><td><b>risiko</b></td><td>resiko</td></tr>' +
        '<tr><td><b>izin</b></td><td>ijin</td><td><b>praktik</b></td><td>praktek</td></tr>' +
        '<tr><td><b>apotek</b></td><td>apotik</td><td><b>karier</b></td><td>karir</td></tr>' +
        '<tr><td><b>sekadar</b></td><td>sekedar</td><td><b>meterai</b></td><td>materai</td></tr>' +
        '<tr><td><b>kuitansi</b></td><td>kwitansi</td><td><b>mengubah</b></td><td>merubah</td></tr>' +
        '<tr><td><b>jadwal</b></td><td>jadual</td><td><b>autentik</b></td><td>otentik</td></tr>' +
        '<tr><td><b>nasihat</b></td><td>nasehat</td><td><b>sistematis</b></td><td>sistimatis</td></tr>' +
        '<tr><td><b>teknik</b></td><td>tehnik</td><td><b>kreativitas</b></td><td>kreatifitas</td></tr>' +
        '<tr><td><b>aktivitas</b></td><td>aktifitas</td><td><b>objektif</b></td><td>obyektif</td></tr>' +
        '<tr><td><b>subjek</b></td><td>subyek</td><td><b>kualitas</b></td><td>kwalitas</td></tr>' +
        '<tr><td><b>hierarki</b></td><td>hirarki</td><td><b>asas</b></td><td>azas</td></tr>' +
        '<tr><td><b>diagnosis</b></td><td>diagnosa</td><td><b>frekuensi</b></td><td>frekwensi</td></tr>' +
        '<tr><td><b>andal</b></td><td>handal</td><td><b>memengaruhi</b></td><td>mempengaruhi</td></tr>' +
        '<tr><td><b>mengonsumsi</b></td><td>mengkonsumsi</td><td><b>memercayai</b></td><td>mempercayai</td></tr>' +
        '<tr><td><b>antre</b></td><td>antri</td><td><b>kompleks</b></td><td>komplek</td></tr>' +
      '</tbody></table></div>'
    );

    add("bhs",
      '<h4>Perbandingan Paragraf Deduktif, Induktif &amp; Campuran</h4>' +
      '<ul>' +
        '<li><b>Deduktif (Kalimat Utama di Awal):</b> "<b>Pelayanan publik digital mempercepat pengurusan izin warga.</b> Pemohon tidak perlu antre sejak pagi. Berkas cukup diunggah dari rumah dan statusnya dapat dipantau langsung."</li>' +
        '<li><b>Induktif (Kalimat Utama di Akhir):</b> "Pemohon tidak perlu antre sejak pagi. Berkas cukup diunggah dari rumah dan statusnya terpantau langsung. <b>Oleh karena itu, pelayanan publik digital mempercepat pengurusan izin warga.</b>"</li>' +
        '<li><b>Campuran (Awal + Penegasan Akhir):</b> "<b>Disiplin waktu adalah fondasi kinerja ASN.</b> Pegawai yang hadir tepat waktu menyelesaikan layanan lebih cepat dan minim keluhan. <b>Jadi, kedisiplinan waktu wajib menjadi budaya kerja harian.</b>"</li>' +
      '</ul>'
    );

    add("bela",
      '<h4>Bela Negara Nonfisik di Era AI Menurut Profesi ASN</h4>' +
      '<ul>' +
        '<li><b>Guru / Pendidik:</b> menanamkan literasi digital, etika anti-plagiarisme AI, serta nilai Pancasila dan toleransi agar siswa tidak mudah terpapar hoaks dan radikalisme daring.</li>' +
        '<li><b>Tenaga Kesehatan:</b> menjaga kerahasiaan rekam medis pasien (UU PDP), melawan disinformasi kesehatan di media sosial, dan melayani warga rentan tanpa diskriminasi.</li>' +
        '<li><b>Analis Kebijakan / Administrasi:</b> memastikan keputusan publik berbasis data valid (tidak asal salin hasil AI tanpa verifikasi), menjaga keamanan siber instansi, dan menggunakan anggaran secara akuntabel.</li>' +
      '</ul>'
    );

    add("nas",
      '<h4>Cerita Kronologis 1 Menit: 4 Perjanjian Diplomasi + Kata Pembalik Soal TWK</h4>' +
      '<p>Bayangkan perjuangan diplomasi RI seperti mempertahankan rumah: (1) <b>Linggarjati (1946/1947)</b>: Belanda baru mengakui de facto Jawa, Madura, Sumatra. (2) <b>Renville (Jan 1948)</b>: wilayah makin terdesak di balik Garis Van Mook dan TNI hijrah ke Yogyakarta. (3) <b>Roem-Royen (Mei 1949)</b>: titik balik, pemimpin RI dibebaskan dan pemerintahan kembali ke Yogyakarta. (4) <b>KMB Den Haag (Des 1949)</b>: Belanda mengakui kedaulatan RIS (27 Des 1949), Irian Barat ditunda 1 tahun.</p>' +
      '<p><b>Waspada Kata Pembalik Soal TWK:</b> selalu lingkari kata <b>KECUALI</b>, <b>BUKAN</b>, <b>PALING TEPAT</b>, atau <b>KURANG SESUAI</b> di akhir soal sebelum membaca opsi A-E agar tidak terbalik memilih jawaban!</p>'
    );

    add("nkri",
      '<h4>Ilustrasi &amp; Kasus Batas Laut Indonesia (12 Mil, 24 Mil, 200 Mil)</h4>' +
      '<div class="dwg"><svg viewBox="0 0 360 118" width="360" height="118" role="img" aria-label="Batas Laut Indonesia 12, 24, 200 mil" style="width:100%;max-width:360px;height:auto;margin:4px auto">' +
        '<rect x="6" y="18" width="66" height="82" rx="8" fill="#DCFCE7" stroke="#15803D" stroke-width="2"/>' +
        '<text x="39" y="55" text-anchor="middle" font-size="11" font-weight="800" fill="#14532D">DARATAN</text>' +
        '<text x="39" y="70" text-anchor="middle" font-size="9.5" fill="#166534">Garis Pangkal</text>' +
        '<rect x="76" y="28" width="76" height="62" rx="6" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="1.8"/>' +
        '<text x="114" y="52" text-anchor="middle" font-size="11" font-weight="800" fill="#1E3A8A">12 Mil</text>' +
        '<text x="114" y="66" text-anchor="middle" font-size="9" fill="#1E40AF">Laut Teritorial</text>' +
        '<text x="114" y="78" text-anchor="middle" font-size="8.5" fill="#1D4ED8">Kedaulatan Penuh</text>' +
        '<rect x="156" y="28" width="76" height="62" rx="6" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.8"/>' +
        '<text x="194" y="52" text-anchor="middle" font-size="11" font-weight="800" fill="#0C4A6E">24 Mil</text>' +
        '<text x="194" y="66" text-anchor="middle" font-size="9" fill="#0369A1">Zona Tambahan</text>' +
        '<text x="194" y="78" text-anchor="middle" font-size="8.5" fill="#0284C7">Bea &amp; Imigrasi</text>' +
        '<rect x="236" y="28" width="118" height="62" rx="6" fill="#FEF3C7" stroke="#D97706" stroke-width="1.8"/>' +
        '<text x="295" y="52" text-anchor="middle" font-size="11" font-weight="800" fill="#78350F">200 Mil (ZEE)</text>' +
        '<text x="295" y="66" text-anchor="middle" font-size="9" fill="#92400E">Hak Berdaulat SDA</text>' +
        '<text x="295" y="78" text-anchor="middle" font-size="8.5" fill="#B45309">Kapal asing boleh lewat</text>' +
      '</svg></div>' +
      '<p><b>Kasus BKN:</b> Kapal ikan asing menangkap ikan di jarak 150 mil dari garis pangkal tanpa izin. Tindakan ini melanggar <b>hak berdaulat Indonesia di ZEE (200 mil)</b> sehingga kapal dapat ditangkap dan diproses hukum, meski kapal asing tetap punya hak melintas damai di ZEE.</p>'
    );

    /* ---- v693: 15 Materi TIU & Trik Hitung Cepat BKN 674/2026 ---- */
    add("hitung",
      '<h4>Perbandingan Langsung: Cara Biasa vs Trik 15 Detik</h4>' +
      '<div class="tbw"><table class="tb"><thead><tr><th>Soal TIU</th><th>Cara Biasa (Lama)</th><th>Trik 15 Detik (Anti-Hitung Panjang)</th></tr></thead><tbody>' +
        '<tr><td><b>2026&sup2; &minus; 2025&sup2;</b></td><td>Kalikan 2026&times;2026 lalu kurangi 2025&times;2025 (butuh 2 menit).</td><td>Pakai <b>a&sup2;&minus;b&sup2; = (a+b)(a&minus;b)</b> = (4051)(1) = <b>4051</b> (5 detik!).</td></tr>' +
        '<tr><td><b>37,5% &times; 480</b></td><td>37,5/100 &times; 480 pakai perkalian susun desimal.</td><td>Ingat <b>37,5% = 3/8</b> &rarr; 480/8 = 60 &rarr; 60&times;3 = <b>180</b>.</td></tr>' +
        '<tr><td><b>125 &times; 32</b></td><td>Perkalian susun 3 digit &times; 2 digit.</td><td>Ubah 125 = 1000/8 &rarr; 32/8 = 4 &rarr; 4&times;1000 = <b>4000</b>.</td></tr>' +
      '</tbody></table></div>'
    );

    add("hitung",
      '<h4>Tabel Konversi Cepat: Pecahan, Desimal &amp; Persen Istimewa</h4>' +
      '<div class="tbw"><table class="tb"><thead><tr><th>Kelompok</th><th>Pecahan</th><th>Desimal</th><th>Persen</th></tr></thead><tbody>' +
        '<tr><td><b>Per-3</b></td><td>1/3 &middot; 2/3</td><td>0,333 &middot; 0,667</td><td><b>33,33% &middot; 66,67%</b></td></tr>' +
        '<tr><td><b>Per-4</b></td><td>1/4 &middot; 3/4</td><td>0,25 &middot; 0,75</td><td><b>25% &middot; 75%</b></td></tr>' +
        '<tr><td><b>Per-5</b></td><td>1/5 &middot; 2/5 &middot; 3/5 &middot; 4/5</td><td>0,2 &middot; 0,4 &middot; 0,6 &middot; 0,8</td><td><b>20% &middot; 40% &middot; 60% &middot; 80%</b></td></tr>' +
        '<tr><td><b>Per-6</b></td><td>1/6 &middot; 5/6</td><td>0,167 &middot; 0,833</td><td><b>16,67% &middot; 83,33%</b></td></tr>' +
        '<tr><td><b>Per-8 (Wajib!)</b></td><td>1/8 &middot; 3/8 &middot; 5/8 &middot; 7/8</td><td>0,125 &middot; 0,375 &middot; 0,625 &middot; 0,875</td><td><b>12,5% &middot; 37,5% &middot; 62,5% &middot; 87,5%</b></td></tr>' +
      '</tbody></table></div>'
    );

    add("deret",
      '<h4>Panduan Visual: Membaca Deret 2-Larik &amp; 3-Larik</h4>' +
      '<div class="dwg"><svg viewBox="0 0 360 105" width="360" height="105" role="img" aria-label="Ilustrasi Deret 2-Larik" style="width:100%;max-width:360px;height:auto;margin:4px auto">' +
        '<path d="M36 44 Q80 12 124 44" fill="none" stroke="#2563EB" stroke-width="2.2"/>' +
        '<path d="M124 44 Q168 12 212 44" fill="none" stroke="#2563EB" stroke-width="2.2"/>' +
        '<path d="M212 44 Q256 12 300 44" fill="none" stroke="#2563EB" stroke-width="2.2"/>' +
        '<text x="80" y="20" text-anchor="middle" font-size="10" font-weight="800" fill="#1D4ED8">+3</text>' +
        '<text x="168" y="20" text-anchor="middle" font-size="10" font-weight="800" fill="#1D4ED8">+3</text>' +
        '<text x="256" y="20" text-anchor="middle" font-size="10" font-weight="800" fill="#1D4ED8">+3</text>' +
        '<path d="M80 64 Q124 96 168 64" fill="none" stroke="#D97706" stroke-width="2.2"/>' +
        '<path d="M168 64 Q212 96 256 64" fill="none" stroke="#D97706" stroke-width="2.2"/>' +
        '<text x="124" y="94" text-anchor="middle" font-size="10" font-weight="800" fill="#B45309">&times;2</text>' +
        '<text x="212" y="94" text-anchor="middle" font-size="10" font-weight="800" fill="#B45309">&times;2</text>' +
        '<text x="36" y="58" text-anchor="middle" font-size="14" font-weight="800" fill="#1D4ED8">4</text>' +
        '<text x="80" y="58" text-anchor="middle" font-size="14" font-weight="800" fill="#B45309">5</text>' +
        '<text x="124" y="58" text-anchor="middle" font-size="14" font-weight="800" fill="#1D4ED8">7</text>' +
        '<text x="168" y="58" text-anchor="middle" font-size="14" font-weight="800" fill="#B45309">10</text>' +
        '<text x="212" y="58" text-anchor="middle" font-size="14" font-weight="800" fill="#1D4ED8">10</text>' +
        '<text x="256" y="58" text-anchor="middle" font-size="14" font-weight="800" fill="#B45309">20</text>' +
        '<text x="300" y="58" text-anchor="middle" font-size="14" font-weight="800" fill="#1D4ED8">13</text>' +
      '</svg></div>' +
      '<p><b>Ciri Cepat:</b> Jika angka di deret naik-turun atau panjang (8-12 suku), langsung tarik garis lengkung loncat 1 angka (2-larik) atau loncat 2 angka (3-larik)!</p>'
    );

    add("deret",
      '<h4>Latihan Mini: Tebak Pola dalam 10 Detik</h4>' +
      '<ol>' +
        '<li><b>2, 5, 10, 17, 26, ...</b> (pola selisih +3, +5, +7, +9)</li>' +
        '<li><b>3, 4, 7, 11, 18, ...</b> (pola Fibonacci: jumlah 2 suku sebelumnya)</li>' +
        '<li><b>A, D, G, J, M, ...</b> (pola huruf +3 langkah)</li>' +
        '<li><b>100, 95, 85, 70, 50, ...</b> (pola turun bertingkat -5, -10, -15, -20)</li>' +
      '</ol>' +
      '<details class="anx-d" style="margin-top:8px"><summary>Cek Kunci 4 Soal Kilat</summary><div style="padding:8px 12px;font-size:13px">1) <b>37</b> (+11) &middot; 2) <b>29</b> (11+18) &middot; 3) <b>P</b> (13+3=16) &middot; 4) <b>25</b> (50-25).</div></details>'
    );

    add("analitis",
      '<h4>Sketsa Cepat Meja Bundar (Jam 12, 3, 6, 9)</h4>' +
      '<div class="dwg"><svg viewBox="0 0 260 130" width="260" height="130" role="img" aria-label="Sketsa Meja Bundar" style="width:100%;max-width:260px;height:auto;margin:4px auto">' +
        '<circle cx="130" cy="65" r="36" fill="#F8FAFC" stroke="#102C52" stroke-width="2"/>' +
        '<text x="130" y="69" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">MEJA</text>' +
        '<circle cx="130" cy="18" r="12" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="1.8"/><text x="130" y="22" text-anchor="middle" font-size="10" font-weight="800" fill="#1E3A8A">A</text>' +
        '<circle cx="184" cy="65" r="12" fill="#FEF3C7" stroke="#D97706" stroke-width="1.8"/><text x="184" y="69" text-anchor="middle" font-size="10" font-weight="800" fill="#78350F">B</text>' +
        '<circle cx="130" cy="112" r="12" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.8"/><text x="130" y="116" text-anchor="middle" font-size="10" font-weight="800" fill="#14532D">C</text>' +
        '<circle cx="76" cy="65" r="12" fill="#FCE7F3" stroke="#DB2777" stroke-width="1.8"/><text x="76" y="69" text-anchor="middle" font-size="10" font-weight="800" fill="#831843">D</text>' +
      '</svg></div>' +
      '<p><b>Aturan Wajib:</b> Kunci 1 orang jangkar (A) di jam 12. Karena semua menghadap ke pusat meja, <b>sebelah kanan A adalah jam 9 (D)</b> dan <b>sebelah kiri A adalah jam 3 (B)</b>!</p>'
    );

    add("silo",
      '<h4>Diagram Euler: Negasi Kuantor (Semua vs Sebagian)</h4>' +
      '<div class="dwg"><svg viewBox="0 0 320 96" width="320" height="96" role="img" aria-label="Diagram Euler Kuantor" style="width:100%;max-width:320px;height:auto;margin:4px auto">' +
        '<circle cx="80" cy="48" r="36" fill="#EFF6FF" stroke="#2563EB" stroke-width="2"/>' +
        '<circle cx="80" cy="52" r="18" fill="#BFDBFE" stroke="#1D4ED8" stroke-width="1.8"/>' +
        '<text x="80" y="56" text-anchor="middle" font-size="10" font-weight="800" fill="#1E3A8A">A</text>' +
        '<text x="80" y="25" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1D4ED8">Semua A = B</text>' +
        '<text x="160" y="52" text-anchor="middle" font-size="13" font-weight="800" fill="#D97706">&harr;</text>' +
        '<circle cx="222" cy="48" r="28" fill="#FEF3C7" fill-opacity="0.7" stroke="#D97706" stroke-width="2"/>' +
        '<circle cx="258" cy="48" r="28" fill="#FEE2E2" fill-opacity="0.7" stroke="#DC2626" stroke-width="2"/>' +
        '<text x="210" y="52" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400E">Ada A</text>' +
        '<text x="272" y="52" text-anchor="middle" font-size="9.5" font-weight="800" fill="#991B1B">B</text>' +
        '<text x="240" y="90" text-anchor="middle" font-size="9.5" font-weight="700" fill="#991B1B">Negasi: Sebagian A bukan B</text>' +
      '</svg></div>' +
      '<p><b>Jangan Tertipu:</b> Ingkaran dari <i>"Semua ASN disiplin"</i> <b>BUKAN</b> "Semua ASN tidak disiplin", melainkan <b>"Sebagian/Ada ASN yang tidak disiplin"</b>.</p>'
    );

    add("banding",
      '<h4>5 Jebakan Bilangan Negatif &amp; Pecahan (0 &lt; x &lt; 1) di X vs Y</h4>' +
      '<ol>' +
        '<li><b>Pecahan dikuadratkan makin kecil:</b> Jika x = 1/2, maka x&sup2; = 1/4, jadi <b>x&sup2; &lt; x</b>!</li>' +
        '<li><b>Akar kuadrat punya 2 nilai:</b> Jika x&sup2; = 16, maka x bisa <b>+4 atau &minus;4</b> (bukan cuma 4).</li>' +
        '<li><b>Kali bilangan negatif membalik tanda:</b> Jika a &gt; b, maka &minus;2a <b>&lt;</b> &minus;2b.</li>' +
        '<li><b>Pangkat genap vs ganjil bilangan negatif:</b> (&minus;2)&sup2; = +4, tapi (&minus;2)&sup3; = &minus;8.</li>' +
        '<li><b>Variabel bisa 0:</b> Jika tidak ada syarat x &ne; 0, uji x = 0 karena 5x = 10x sama-sama 0!</li>' +
      '</ol>'
    );

    add("banding",
      '<h4>Panduan 1-2-3 Kecukupan Data (Untuk yang Sudah Lama Tidak Sekolah)</h4>' +
      '<ol>' +
        '<li><b>Langkah 1 (Tutup Pernyataan 2):</b> Baca soal + Pernyataan (1) saja. Apakah jawabannya sudah pasti 1 angka tunggal? (Kamu TIDAK perlu menghitung sampai selesai, cukup yakin "bisa ketemu pasti").</li>' +
        '<li><b>Langkah 2 (Tutup Pernyataan 1):</b> Sekarang baca soal + Pernyataan (2) saja. Apakah cukup sendiri?</li>' +
        '<li><b>Langkah 3 (Putuskan):</b> Jika (1) cukup &amp; (2) tidak &rarr; <b>A</b>; (2) saja cukup &rarr; <b>B</b>; Keduanya masing-masing cukup &rarr; <b>D</b>; Harus digabung baru cukup &rarr; <b>C</b>; Digabung tetap kurang &rarr; <b>E</b>.</li>' +
      '</ol>'
    );

    add("cerita",
      '<h4>Rumus Cepat Belanja Harian: Diskon Bertingkat, Untung-Rugi &amp; Bunga</h4>' +
      '<ul>' +
        '<li><b>Diskon Bertingkat (mis. 20% + 10%):</b> Bayar = (100%-20%) &times; (100%-10%) = 80% &times; 90% = <b>72%</b> (total diskon 28%, BUKAN 30%!).</li>' +
        '<li><b>Untung / Rugi Cepat:</b> Harga Jual = Harga Beli &times; (100% &plusmn; %U/R). Contoh: beli Rp200.000 untung 15% &rarr; 200.000 &times; 1,15 = <b>Rp230.000</b>.</li>' +
        '<li><b>Bunga Tunggal Bank:</b> Bunga = Modal &times; (Bulan/12) &times; %Bunga/tahun.</li>' +
      '</ul>'
    );

    add("cerita",
      '<h4>Perbandingan Visual: Kapan Senilai vs Berbalik Nilai?</h4>' +
      '<div class="tbw"><table class="tb"><thead><tr><th>Jenis</th><th>Ciri Logika</th><th>Rumus Cepat</th><th>Contoh Kasus</th></tr></thead><tbody>' +
        '<tr><td><b>Senilai</b></td><td>A naik &rarr; B ikut naik</td><td><b>Kali Silang</b> (a1/b1 = a2/b2)</td><td>Jarak tempuh vs bensin; jumlah barang vs total harga.</td></tr>' +
        '<tr><td><b>Berbalik Nilai</b></td><td>A naik &rarr; B malah turun</td><td><b>Kali Lurus</b> (a1&times;b1 = a2&times;b2)</td><td>Jumlah pekerja vs hari selesai; jumlah ternak vs habis pakan; kecepatan vs waktu.</td></tr>' +
      '</tbody></table></div>'
    );

    add("cerita",
      '<h4>5 Kesalahan Hitung Paling Sering Terjadi Saat Panik CAT</h4>' +
      '<ol>' +
        '<li><b>Lupa menyamakan satuan:</b> kecepatan km/jam tapi waktu masih dalam menit (lupa bagi 60).</li>' +
        '<li><b>Salah baca kalimat tanya akhir:</b> soal menanyakan <i>"tambahan pekerja"</i> (5 orang), tapi menjawab <i>"total pekerja"</i> (20 orang).</li>' +
        '<li><b>Menjumlahkan diskon ganda langsung:</b> 50% + 20% dianggap 70%, padahal 60%.</li>' +
        '<li><b>Salah penyebut persen kenaikan:</b> persen naik wajib dibagi <b>nilai AWAL</b>, bukan nilai akhir.</li>' +
        '<li><b>Terlalu lama menghitung detail:</b> tidak memakai pembulatan atau cek digit akhir saat opsi berjauhan.</li>' +
      '</ol>'
    );

    add("ctabel",
      '<h4>Trik Membaca Tabel Data Besar Tanpa Kalkulator</h4>' +
      '<ul>' +
        '<li><b>Coret Ribuan (000):</b> Jika angka di tabel Rp12.500.000 dan Rp15.000.000, coret semua nol yang sama menjadi <b>12,5 dan 15</b> agar hitungan langsung ringan.</li>' +
        '<li><b>Pembulatan Aman:</b> Jika opsi jawaban berjarak jauh (misal 14%, 22%, 31%), bulatkan angka ke puluhan terdekat (misal 198 jadi 200) untuk hemat 40 detik.</li>' +
      '</ul>'
    );

    add("figanalogi",
      '<h4>Bedakan Rotasi (Putar) vs Pencerminan (Balik)</h4>' +
      '<ul>' +
        '<li><b>Rotasi (90&deg; / 180&deg; / 270&deg;):</b> Bentuk hanya diputar seperti jarum jam. Arah lekukan huruf (misal huruf <b>L</b> atau <b>F</b>) tetap searah, tidak terbalik.</li>' +
        '<li><b>Pencerminan (Horizontal / Vertikal):</b> Bentuk dibalik seperti melihat cermin. Huruf <b>F</b> menghadap kanan langsung berbalik menghadap kiri!</li>' +
      '</ul>'
    );

    add("figanalogi",
      '<h4>Ilustrasi Jaring-Jaring Kubus 3D: Pasangan Sisi Berhadapan</h4>' +
      '<div class="dwg"><svg viewBox="0 0 260 120" width="260" height="120" role="img" aria-label="Jaring Kubus 3D Warna Senada" style="width:100%;max-width:260px;height:auto;margin:4px auto">' +
        '<rect x="70" y="10" width="34" height="34" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/><text x="87" y="31" text-anchor="middle" font-size="11" font-weight="800" fill="#1E3A8A">1</text>' +
        '<rect x="36" y="44" width="34" height="34" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/><text x="53" y="65" text-anchor="middle" font-size="11" font-weight="800" fill="#78350F">2</text>' +
        '<rect x="70" y="44" width="34" height="34" fill="#DCFCE7" stroke="#16A34A" stroke-width="2"/><text x="87" y="65" text-anchor="middle" font-size="11" font-weight="800" fill="#14532D">3</text>' +
        '<rect x="104" y="44" width="34" height="34" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/><text x="121" y="65" text-anchor="middle" font-size="11" font-weight="800" fill="#78350F">2&prime;</text>' +
        '<rect x="138" y="44" width="34" height="34" fill="#DCFCE7" stroke="#16A34A" stroke-width="2"/><text x="155" y="65" text-anchor="middle" font-size="11" font-weight="800" fill="#14532D">3&prime;</text>' +
        '<rect x="70" y="78" width="34" height="34" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/><text x="87" y="99" text-anchor="middle" font-size="11" font-weight="800" fill="#1E3A8A">1&prime;</text>' +
        '<text x="214" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">Warna sama =</text>' +
        '<text x="214" y="68" text-anchor="middle" font-size="10" font-weight="800" fill="#0F172A">Berhadapan!</text>' +
      '</svg></div>' +
      '<p><b>Aturan Emas Kubus:</b> Dua petak yang terpisah <b>1 kotak lurus</b> (1&harr;1&prime;, 2&harr;2&prime;, 3&harr;3&prime;) pasti saling berhadapan, jadi <b>mustahil terlihat bersamaan</b> pada kubus jadi.</p>'
    );

    add("figmatriks",
      '<h4>Bedah Langkah Pola XOR (Elemen Sama Saling Hapus) di Matriks 3&times;3</h4>' +
      '<ol>' +
        '<li><b>Langkah 1 (Tumpuk):</b> Bayangkan gambar Kolom 1 dan Kolom 2 ditumpuk di atas plastik transparan yang sama.</li>' +
        '<li><b>Langkah 2 (Hapus yang Kembar):</b> Garis atau titik yang muncul di <b>kedua gambar</b> pada posisi sama akan <b>hilang (saling menghapus)</b>.</li>' +
        '<li><b>Langkah 3 (Sisakan yang Beda):</b> Garis atau titik yang hanya ada di salah satu gambar akan <b>bertahan di Kolom 3</b>!</li>' +
      '</ol>'
    );

    /* ---- v694: 10 Materi TKP BerAKHLAK + Komik Stikman 2-Panel (Salah Paham vs Paham Benar) ---- */
    add("pel",
      '<h4>Komplain Viral di Medsos &amp; Batas Empati vs Pelanggaran SOP</h4>' +
      '<div class="dwg"><svg viewBox="0 0 360 116" width="360" height="116" role="img" aria-label="Komik 2 Panel Salah Paham vs Paham Benar" style="width:100%;max-width:360px;height:auto;margin:4px auto">' +
        '<rect x="4" y="6" width="170" height="104" rx="10" fill="#FEF2F2" stroke="#EF4444" stroke-width="1.8"/>' +
        '<text x="89" y="23" text-anchor="middle" font-size="10" font-weight="800" fill="#991B1B">SALAH PAHAM (Skor 2-3)</text>' +
        '<circle cx="52" cy="48" r="8" fill="#fff" stroke="#102C52" stroke-width="2"/><path d="M52 56v18m0 0l-7 13m7-13l7 13m-7-14l-9 5m9-5l10-4" stroke="#102C52" stroke-width="2" stroke-linecap="round"/>' +
        '<text x="116" y="54" text-anchor="middle" font-size="9.5" fill="#7F1D1D">Hapus komen /</text>' +
        '<text x="116" y="67" text-anchor="middle" font-size="9.5" fill="#7F1D1D">selak antrean</text>' +
        '<text x="116" y="80" text-anchor="middle" font-size="9.5" font-weight="800" fill="#991B1B">Langgar SOP!</text>' +
        '<rect x="186" y="6" width="170" height="104" rx="10" fill="#F0FDF4" stroke="#16A34A" stroke-width="1.8"/>' +
        '<text x="271" y="23" text-anchor="middle" font-size="10" font-weight="800" fill="#166534">PAHAM BENAR (Skor 5)</text>' +
        '<circle cx="234" cy="48" r="8" fill="#fff" stroke="#102C52" stroke-width="2"/><path d="M234 56v18m0 0l-7 13m7-13l7 13m-7-14l-9 5m9-5l11-6" stroke="#102C52" stroke-width="2" stroke-linecap="round"/>' +
        '<text x="298" y="54" text-anchor="middle" font-size="9.5" fill="#14532D">Respon sopan,</text>' +
        '<text x="298" y="67" text-anchor="middle" font-size="9.5" fill="#14532D">klarifikasi fakta,</text>' +
        '<text x="298" y="80" text-anchor="middle" font-size="9.5" font-weight="800" fill="#166534">Solusi + Taat SOP</text>' +
      '</svg></div>' +
      '<ul>' +
        '<li><b>Komplain Viral Medsos:</b> tanggapi terbuka dengan tenang &amp; sopan, klarifikasi fakta singkat, lalu ajak penyelesaian konkret lewat kanal resmi (jangan hapus ulasan atau debat emosional).</li>' +
        '<li><b>Batas Empati vs SOP:</b> wajib bantu kelompok rentan lewat jalur prioritas resmi, namun <b>tegas menolak</b> permintaan menyelak antrean/meloloskan berkas tidak lengkap demi kerabat.</li>' +
        '<li><b>Beda Skor 5 vs 4:</b> Skor 4 = <i>"Meminta maaf dan mengarahkan warga menunggu."</i> | Skor 5 = <i>"Meminta maaf, menjelaskan estimasi waktu jelas, dan membantu cek berkas agar proses lebih cepat sesuai SOP."</i></li>' +
      '</ul>'
    );

    add("jej",
      '<h4>Kerja Tim Lintas Generasi (Gen Z vs Senior) &amp; Matriks Skor 5 vs 4</h4>' +
      '<ul>' +
        '<li><b>Skenario Lintas Generasi:</b> Rekan senior nyaman dengan rapat tatap muka dan catatan kertas, sedangkan tim muda suka koordinasi cepat via aplikasi. <b>Skor 5:</b> menjembatani keduanya dengan panduan ringkas bersama, menghargai pengalaman senior sambil mengenalkan alat kolaborasi secara santun.</li>' +
        '<li><b>Beda Skor 5 vs 4:</b> Skor 4 = <i>"Mengirim pesan pengingat agar divisi lain segera mengirim data."</i> | Skor 5 = <i>"Menghubungi langsung divisi terkait untuk menanyakan kendala mereka dan menyepakati solusi agar data selesai tepat waktu."</i></li>' +
      '</ul>'
    );

    add("sos",
      '<h4>Kata Kunci Skor 5 vs Skor 1-3 di Sosial Budaya</h4>' +
      '<div class="tbw"><table class="tb"><thead><tr><th>Kata Kunci Positif (Skor 5)</th><th>Kata Kunci Pasif / Menghindar (Skor 1-3)</th></tr></thead><tbody>' +
        '<tr><td><b>Inklusif, adaptif, berbaur, adil tanpa membedakan, menjadi penengah, menghormati adat selama taat hukum.</b></td><td><i>Mengalah diam saja, bergaul dengan kelompok sendiri, menolak penempatan, memaksakan kebiasaan pribadi.</i></td></tr>' +
      '</tbody></table></div>'
    );

    add("tik",
      '<h4>Keamanan Data (UU PDP), Etika AI &amp; Rekan Gagap Digital</h4>' +
      '<ul>' +
        '<li><b>UU PDP &amp; AI Generatif:</b> boleh memakai AI untuk merapikan format/draf umum, tetapi <b>dilarang keras mengunggah NIK, data pribadi warga, atau dokumen rahasia dinas</b> ke layanan AI publik.</li>' +
        '<li><b>Rekan Lamban/Menolak Sistem Baru:</b> jangan mencemooh (Skor 1) dan jangan mengerjakan terus-menerus untuknya (Skor 4); <b>ajari bertahap dengan sabar dan buatkan panduan ringkas sampai ia mandiri (Skor 5)</b>.</li>' +
      '</ul>'
    );

    add("prof",
      '<h4>Dilema HOTS: Perintah Atasan vs Aturan Resmi</h4>' +
      '<ol>' +
        '<li><b>Tetap Pegang Regulasi:</b> jika perintah atasan bertentangan dengan hukum/SOP (misal ubah laporan anggaran), jangan langsung patuh membabi buta dan jangan pula mempermalukan atasan di depan umum.</li>' +
        '<li><b>Komunikasi Santun &amp; Tertutup (Skor 5):</b> ajak bicara empat mata, sampaikan risiko hukum/audit secara objektif berbasis aturan, dan tawarkan alternatif solusi yang legal.</li>' +
      '</ol>'
    );

    add("anti",
      '<h4>Pembeda Cepat: Intoleransi, Radikalisme, Ekstremisme &amp; Terorisme</h4>' +
      '<div class="tbw"><table class="tb"><thead><tr><th>Tingkatan</th><th>Ciri Utama</th><th>Contoh di Lingkungan Kerja</th></tr></thead><tbody>' +
        '<tr><td><b>Intoleransi</b></td><td>Tidak mau menghormati perbedaan keyakinan/latar belakang.</td><td>Menolak bekerja satu tim dengan rekan berbeda agama/suku.</td></tr>' +
        '<tr><td><b>Radikalisme</b></td><td>Ingin mengubah dasar negara/tatanan secara drastis &amp; ekstrem.</td><td>Mengajak rekan menolak Pancasila dan menganggap sistem negara haram.</td></tr>' +
        '<tr><td><b>Ekstremisme</b></td><td>Sikap fanatik melampaui batas wajar dan membenarkan tindakan keras.</td><td>Menyebar propaganda kebencian ekstrem yang memicu perpecahan.</td></tr>' +
        '<tr><td><b>Terorisme</b></td><td>Penggunaan kekerasan/ancaman untuk menimbulkan rasa takut luas.</td><td>Aksi serangan, ancaman bom, atau pendanaan jaringan teror.</td></tr>' +
      '</tbody></table></div>'
    );

    ["pel", "jej", "sos", "tik", "prof", "anti"].forEach(function (tkpId) {
      add(tkpId,
        '<h4>Checklist Tes 3 Detik Opsi Skor 5 TKP</h4>' +
        '<p>Sebelum klik jawaban, cek 3 syarat ini pada opsi yang paling mirip: <b>[1] Proaktif</b> (langsung bergerak, bukan menunggu/diam), <b>[2] Solutif Konkret</b> (menyelesaikan akar masalah, bukan sekadar minta maaf), dan <b>[3] Taat Aturan/SOP</b> (tidak melanggar hukum atau etika ASN). Opsi yang lolos ketiganya = <b>Skor 5!</b></p>'
      );
    });
  }

  /* ---- 1a-2. Analogi bahasa sehari-hari di semua kartu materi (TWK tambahan, 11 bab TIU, 6 bab TKP) ---- */
  var DAILY_ANALOGI = {
    nas: [
      ["Wawasan Kebangsaan", "Kayak pakai kacamata keluarga besar saat rapat RT: cara lihat masalahnya selalu demi kebaikan satu kampung (4 Konsensus Dasar), bukan cuma untung keluarga sendiri."],
      ["5 Salah Kaprah", "Kayak orang naik motor tiap hari tapi selalu salah belok di pertigaan yang sama karena nggak pernah cek rambu. Begitu tahu jebakannya, nggak bakal ketipu lagi."],
      ["4 Perjanjian Diplomasi", "Kayak negosiasi beli rumah yang alot: awalnya cuma diakui ruang tamu (Linggarjati), sempat makin sempit (Renville), balik lagi ke rumah utama (Roem-Royen), baru sertifikat resmi pindah tangan (KMB)."],
      ["Kasus latihan", "Kayak jadi wasit bola di lapangan: nggak bisa mutusin pakai perasaan atau dukung tim favorit, harus cek mana tindakan yang sehat buat persatuan dan mana yang malah memecah belah."],
      ["Jebakan soal", "Kayak bedain suporter bola yang bangga dukung tim sendiri (nasionalisme) sama suporter yang malah ngehina dan nyerang penonton lawan (chauvinisme). Bedanya tipis di kata, tapi fatal di jawaban."]
    ],
    int: [
      ["Kasus latihan", "Kayak kasir warung yang tetap balikin kembalian pas walau pembelinya lagi buru-buru dan nggak ngitung uangnya. Kejujuran itu diuji justru pas nggak ada yang lihat."],
      ["Jebakan soal", "Kayak bedain oleh-oleh tulus dari sahabat lama sama parsel dari vendor yang lagi ikut tender di kantor. Bentuk barangnya bisa sama, tapi niat dan posisi jabatannya beda jauh."]
    ],
    bela: [
      ["Kasus latihan", "Kayak jaga keamanan kompleks perumahan: nggak harus semua warga pegang pentungan di pos ronda, bayar iuran tepat waktu dan nggak nyebar gosip provokatif juga bentuk jaga kampung."],
      ["Jebakan soal", "Kayak bedain rasa sayang ke rumah (cinta tanah air), semangat siap pasang badan (patriotisme), sama aksi nyata bayar pajak dan ikut aturan (bela negara)."]
    ],
    pancasila: [
      ["Kasus latihan", "Kayak bedain dua teman baik: yang satu langsung nolong korban jatuh karena iba (Sila 2, kemanusiaan), satunya lagi bikin sistem pembagian jatah sembako biar semua warga kebagian rata (Sila 5, keadilan sosial)."],
      ["Jebakan soal", "Kayak nyari tombol di remote TV: keliatannya mirip-mirip, tapi tiap sila punya fokus sendiri. Sila 2 soal martabat dan empati ke orang, Sila 5 soal hak, kewajiban, dan kesejahteraan bersama."]
    ],
    uud: [
      ["Pasal-Pasal Spesifik", "Kayak buku aturan main di kantor yang punya pasal penting buat kondisi darurat: siapa yang boleh pecat manajer (Pasal 7A-7B), siapa yang keluarin aturan dadakan (Perppu Pasal 22), dan siapa wasit hukumnya (MA, KY, MK)."],
      ["Kasus latihan", "Kayak cek kontrak sewa rumah sebelum ribut sama pemilik: jawaban UUD bukan berdasarkan kata orang, tapi langsung lihat pembagian wewenang antar lembaga yang tertulis jelas."],
      ["Jebakan soal", "Kayak ketuker tugas satpam sama bendahara: banyak peserta salah pilih antara wewenang DPR, MPR, MA, dan MK padahal tiap lembaga punya batas kerja yang tegas."]
    ],
    nkri: [
      ["Kasus latihan", "Kayak urusan cabang minimarket: kepala cabang bebas atur jadwal shift karyawan dan promosi lokal (otonomi daerah), tapi urusan mata uang, hukum pidana, dan pertahanan tetap dipegang kantor pusat."],
      ["Jebakan soal", "Kayak ketuker antara pindah tugas (dekonsentrasi), serah terima urusan penuh ke daerah (desentralisasi), sama titip kerjain tugas pusat (tugas pembantuan)."]
    ],
    bti: [
      ["Kasus latihan", "Kayak grup arisan yang isinya orang dari berbagai suku dan kebiasaan: tetap rukun bukan karena semua dipaksa makan menu yang sama, tapi karena saling hormat pilihan masing-masing."],
      ["Jebakan soal", "Kayak salah kira kompak itu harus seragam. Padahal Bhinneka itu kayak nasi campur: lauknya beda-beda, justru di situ enaknya, selama tetap satu piring."]
    ],
    bhs: [
      ["Kasus latihan", "Kayak nulis chat resmi ke bos dibanding chat ke teman nongkrong: kata yang biasa kita pakai tiap hari (analisa, resiko, praktek) ternyata salah di dokumen resmi (harus analisis, risiko, praktik)."],
      ["Jebakan soal", "Kayak kalimat muter-muter di WA grup: 'agar supaya', 'para hadirin sekalian', 'naik ke atas'. Kedengarannya biasa di telinga, padahal boros kata dan pasti salah di soal kalimat efektif."]
    ],
    silo: [
      ["Konsep", "Kayak resep pasti di dapur: kalau semua kue cokelat itu manis, dan brownies itu kue cokelat, ya pasti brownies manis. Nggak perlu nebak rasa di luar info yang dikasih."],
      ["Empat bentuk pernyataan", "Kayak label di rak supermarket: 'Semua' artinya nggak ada pengecualian sama sekali, 'Sebagian' artinya minimal satu ada (boleh jadi nggak semua). Jangan pernah memperluas 'sebagian' jadi 'semua'."],
      ["Aturan penarikan kesimpulan", "Kayak sambung gerbong kereta: kalau A nyambung ke B, dan B nyambung ke C, maka A nyambung ke C. Kalau gerbong tengahnya nggak nyambung, ya nggak bisa ditarik kesimpulan."],
      ["Bentuk jika-maka", "Kayak janji payung dan hujan: 'Jika hujan, jalan basah'. Kalau jalan kering (tidak basah), berarti pasti tidak hujan (Modus Tollens). Tapi kalau jalan basah, belum tentu hujan, bisa aja baru disiram!"],
      ["Aturan emas", "Kayak baca syarat promo diskon di aplikasi: cuma percaya tulisan yang benar-benar ada di layar, jangan ngarang asumsi sendiri dari pengetahuan umum."]
    ],
    induktif: [
      ["Konsep", "Kayak jadi detektif lingkungan: lihat tiga kali berturut-turut warung tutup tiap hari Jumat, lalu tarik pola umum bahwa warung itu libur tiap Jumat."],
      ["Beda induktif dan deduktif", "Kayak beda bikin resep vs ngikutin resep: induktif itu nyicipi beberapa contoh dulu baru bikin kesimpulan umum, deduktif itu udah punya aturan umum lalu dipakai ke satu kasus."],
      ["Bentuk soal", "Kayak baca berita panjang lalu diminta bikin judul 1 kalimat yang merangkum isi seluruh paragraf, bukan cuma ngutip satu kalimat detail di tengah."],
      ["4 langkah mengerjakan", "Kayak nyaring teh pakai saringan: buang dulu opsi yang terlalu lebay (pakai kata 'selalu/pasti semua') atau yang melenceng dari isi bacaan."]
    ],
    analitis: [
      ["Konsep", "Kayak ngatur tempat duduk tamu kondangan: Si A nggak mau dekat Si B, Si C harus di ujung kiri, Si D di sebelah pengantin. Tinggal gambar kotaknya biar nggak pusing di kepala."],
      ["Tipe soal", "Kayak tiga jenis jadwal harian: antrean kasir (urutan lurus), meja makan bundar (melingkar), sama jadwal piket (kelompok/shift). Beda tipe, beda cara gambar coretannya."],
      ["Langkah", "Kayak pasang puzzle: mulai dulu dari kepingan yang posisinya udah pasti (misal 'A paling kiri' atau 'B nomor 2'), baru pasang syarat yang masih geser-geser."],
      ["Logika dasar", "Kayak main catur satu langkah ke depan: kalau 'A lebih tinggi dari B', langsung tulis A > B di kertas buram, jangan disimpan di ingatan doang."],
      ["Strategi tiap tipe", "Kayak nyusun barang di koper: kalau cuma dibayangin bakal bingung muat atau nggak, begitu dicoret di kertas buram langsung kelihatan slot kosongnya."]
    ],
    hitung: [
      ["Urutan operasi", "Kayak aturan lampu merah di jalan: yang di dalam kurung jalan duluan, baru kali/bagi, terakhir tambah/kurang. Kalau nabrak urutan, hasilnya pasti beda."],
      ["Tabel hafalan 1", "Kayak hafal harga gorengan tanpa kalkulator: tahu 1/4 = 25% dan 1/8 = 12,5% bikin kamu langsung lihat jawaban dalam 3 detik pas orang lain masih bagi susun."],
      ["Tabel hafalan 2", "Kayak kenal muka tetangga sendiri: begitu lihat angka 169 atau 225, otak langsung otomatis ingat itu 13 kuadrat dan 15 kuadrat tanpa perlu mikir lama."],
      ["Tabel hafalan 3", "Kayak hafal kode pos daerah sendiri: angka pangkat tiga (8, 27, 64, 125, 216) sering banget muncul nyamar di soal deret dan akar."],
      ["5 Salah Kaprah", "Kayak maksa jalan kaki jauh padahal ada motor: banyak peserta ngitung semua angka sampai koma terakhir, padahal cukup pakai taksiran atau cek digit terakhir udah ketemu jawabannya."]
    ],
    deret: [
      ["Tabel jenis deret", "Kayak dengerin ketukan lagu: ada yang ketukannya tetap (+3 terus), ada yang makin cepat (x2 terus), ada juga yang dua alat musik main selang-seling (deret 2 larik)."],
      ["Tabel hafalan: deret khusus", "Kayak tangga nada khusus: Fibonacci itu tiap angka adalah hasil jumlah dua angka di depannya (1, 1, 2, 3, 5, 8), mirip efek bola salju yang makin gede."],
      ["Tabel hafalan: deret huruf", "Kayak baca plat nomor pakai angka urutan abjad (A=1, E=5, J=10, O=15, T=20). Begitu huruf diubah jadi angka, polanya langsung kelihatan jelas."]
    ],
    banding: [
      ["Konsep dan pilihan", "Kayak timbangan dua piringan di pasar: kamu nggak selalu perlu tahu berat persisnya berapa gram, yang penting tahu piringan X lebih berat, lebih ringan, atau sama dengan Y."],
      ["Tabel strategi", "Kayak bandingin harga dua toko: kalau barangnya sama persis, tinggal coret komponen yang sama di kiri dan kanan, bandingin sisanya aja biar cepat."],
      ["Tabel urutan nilai", "Kayak hati-hati sama jebakan pecahan dan minus: 1/2 kalau dikuadratin malah jadi makin kecil (1/4), dan angka minus kalau dikali minus malah berbalik jadi positif."],
      ["Tabel kapan jawabannya", "Kayak disuruh nebak siapa lebih tinggi antara Andi dan Budi, tapi yang dikasih tahu cuma umur mereka. Kalau info kurang, jawabannya ya 'tidak dapat ditentukan'."],
      ["Kecukupan Data", "Kayak mau beli tiket kereta: cek dulu apakah modal uang dari dompet 1 saja sudah cukup, dompet 2 saja sudah cukup, atau harus digabung keduanya. Kamu nggak perlu hitung kembaliannya!"]
    ],
    cerita: [
      ["Langkah umum", "Kayak nerjemahin curhatan teman ke poin-poin inti: ubah kalimat panjang soal cerita jadi rumus pendek (diketahui, ditanya) biar nggak ketipu cerita tambahannya."],
      ["Tabel rumus 1", "Kayak naik ojol ke kantor: jarak itu kecepatan dikali waktu (J = K x W). Makin ngebut (K naik), waktu tempuh makin singkat (W turun)."],
      ["Tabel rumus 2", "Kayak belanja pas flash sale: diskon 20% artinya kamu cukup bayar 80%-nya aja. Kalau diskon dobel 20% + 10%, itu bukan diskon 30%, tapi dipotong bertahap!"],
      ["Tabel rumus 3", "Kayak masak mie instan vs bikin bangunan: makin banyak mie makin banyak air (senilai), tapi makin banyak tukang proyek makin cepat selesai (berbalik nilai)."],
      ["Peluang", "Kayak ambil kelereng acak dari toples: peluang itu cuma 'berapa yang kamu mau' dibagi 'semua isi toples'. Nggak pernah lebih dari 1."],
      ["Statistika", "Kayak nilai rapor satu kelas: rata-rata (mean) itu semua nilai dibagi jumlah murid, median itu nilai anak yang berdiri pas di tengah setelah diurutin, modus itu nilai yang paling banyak muncul."],
      ["Berpapasan", "Kayak dua teman berangkat dari rumah masing-masing mau ketemuan di tengah jalan: karena saling mendekat, kecepatan mereka dijumlahin biar ketemu waktunya."]
    ],
    ctabel: [
      ["Konsep: saringan", "Kayak nyari kosan lewat filter aplikasi: saring dulu dari syarat yang paling gampang dicek (misal harga/jarak), langsung coret yang nggak lolos, jadi nggak usah baca tabel sampai bawah."],
      ["Urutan saringan", "Kayak seleksi berkas: mulai dari syarat angka tunggal yang langsung kelihatan, baru masuk ke syarat yang perlu dihitung (rata-rata atau persentase)."],
      ["Trik selisih", "Kayak bandingin pengeluaran bulanan tanpa kalkulator: nggak usah jumlah semua kolom, cukup hitung selisih antar baris yang diminta soal aja."],
      ["Jebakan cerita tabel", "Kayak salah baca satuan di struk belanja: angka di tabel tertulis 'dalam ribuan' atau 'persen', kalau lupa baca judul kolom, hasil itungan bisa meleset jauh."]
    ],
    figserial: [
      ["Jenis pola", "Kayak nonton film flipbook dari halaman 1 ke halaman 5: tiap pindah satu kotak, ada benda yang geser, muter kayak jarum jam, atau jumlahnya nambah satu."],
      ["Langkah mengerjakan", "Kayak nonton bola tapi fokus ikutin satu pemain dulu: jangan lihat gambarnya sekaligus bikin pusing, cukup lacak satu titik/elemen aja dari kotak 1 sampai 4, langsung eliminasi opsi yang salah."],
      ["Tabel: pola serial", "Kayak lihat jarum jam dinding: putaran 90 derajat itu kayak dari jam 12 ke jam 3, 180 derajat itu langsung balik arah ke jam 6."]
    ],
    figanalogi: [
      ["4 langkah mengerjakan", "Kayak lihat foto 'sebelum dan sesudah' renovasi kamar: cari dulu apa aja yang berubah dari gambar 1 ke gambar 2, lalu terapkan perubahan yang persis sama ke gambar 3."],
      ["Jenis perubahan", "Kayak edit foto di HP: gambar bisa di-rotate (putar), di-flip (cermin kiri-kanan), di-invert (hitam jadi putih), atau di-zoom (besar jadi kecil)."],
      ["Tabel: aturan", "Kayak resep tukar tempat: kalau di pasangan pertama segitiga luar masuk ke dalam lingkaran, di pasangan kedua bentuk luar juga harus masuk ke dalam bentuk satunya."]
    ],
    figmatriks: [
      ["Konsep", "Kayak main Sudoku versi gambar: tiap baris ke kanan dan tiap kolom ke bawah punya aturan main yang sama, jadi kotak kosong di pojok kanan bawah tinggal ikutin polanya."],
      ["Jenis aturan", "Kayak tumpuk dua plastik transparan (overlay): kadang gambar kolom 1 dan kolom 2 digabung jadi kolom 3, atau garis yang sama malah saling hapus."],
      ["4 langkah mengerjakan", "Kayak cek rak sepatu per baris: cek dulu pola baris 1 dan baris 2 ke kanan; kalau mentok, baru cek pola kolom 1 dan kolom 2 ke bawah."],
      ["Jebakan penalaran", "Kayak ketipu warna baju doang padahal bentuknya beda: di matriks HOTS, sering ada 2 aturan jalan bareng (misal bentuk ikut baris, warna ikut kolom). Cek satu-satu!"]
    ],
    pel: [
      ["Konsep", "Kayak jadi kasir kafe yang ramah pas antrean lagi panjang: tetap senyum, cekatan, ngasih solusi jelas, tapi nggak ngelanggar aturan antrean buat siapa pun."],
      ["Asas yang sering", "Kayak layanan loket yang jujur dan terbuka: biaya jelas, waktu jelas, nggak pilih kasih mau yang datang pejabat atau warga biasa."],
      ["Tangga nilai TKP", "Kayak bedain respon CS saat barang rusak: skor 3 cuma minta maaf, skor 4 bantu lapor tapi pasif, skor 5 langsung minta maaf, cek solusi cepat, dan pastiin pelanggan beres tanpa langgar SOP."],
      ["Kata kunci jawaban 5", "Kayak tombol cepat di kepala: cari opsi yang paling ramah, proaktif ngasih solusi nyata, dan tetap taat prosedur (SOP)."],
      ["5 Salah Kaprah", "Kayak kira jawaban paling baik hati selalu skor 5. Padahal kalau terlalu baik sampai melanggar aturan/SOP (misal nyelak antrean demi teman), skornya malah anjlok!"]
    ],
    jej: [
      ["Konsep", "Kayak main futsal satu tim: jago gocek sendirian nggak bakal menang kalau nggak mau oper bola dan komunikasi sama rekan satu tim."],
      ["Indikator perilaku", "Kayak rekan kerja yang asyik diajak kolaborasi: mau dengar masukan, berbagi info penting, dan nggak pelit ilmu saat tim lain butuh bantuan."],
      ["Jawaban 5 biasanya", "Kayak jadi jembatan di kantor: pilih opsi yang membangun komunikasi dua arah, melibatkan pihak terkait, dan menjaga hubungan baik jangka panjang."]
    ],
    sos: [
      ["Konsep", "Kayak tinggal di kosan yang isinya anak dari berbagai daerah: beda logat, beda makanan, beda ibadah, tapi tetap saling jaga ketenangan dan nggak nge-judge."],
      ["Indikator perilaku", "Kayak tamu yang pandai bawa diri saat main ke rumah orang: hormat sama adat setempat, nggak mancing ribut soal perbedaan, dan jadi penengah kalau ada gesekan."],
      ["Jawaban 5 biasanya", "Kayak pendingin ruangan pas suasana panas: cari opsi yang menghargai perbedaan, adil ke semua golongan, dan aktif meredam konflik tanpa memihak."]
    ],
    tik: [
      ["Konsep", "Kayak pindah dari catat buku tulis ke aplikasi HP: awalnya agak kagok, tapi kalau mau belajar, kerjaan jauh lebih cepat, rapi, dan minim salah hitung."],
      ["Indikator perilaku", "Kayak orang yang melek digital sekaligus waspada: mau pakai aplikasi baru buat kerja lebih efisien, tapi tetap jaga password dan nggak asal klik link mencurigakan."],
      ["Jawaban 5 biasanya", "Kayak pegawai yang langsung nyari tutorial dan ngajarin timnya saat kantor ganti sistem baru, bukan yang ngeluh atau nunggu disuruh."],
      ["Istilah yang perlu", "Kayak rambu lalu lintas di dunia internet: tahu beda phishing (jebakan link palsu), keamanan data pribadi (UU PDP), dan etika bermedsos biar nggak kesandung kasus digital."]
    ],
    prof: [
      ["Konsep", "Kayak dokter jaga di UGD: walau lagi capek atau punya masalah pribadi di rumah, pas pakai baju dinas tetap fokus kerjain tugas tuntas sesuai standar."],
      ["Indikator perilaku", "Kayak tukang jahit yang rapi: kerja tepat waktu, tanggung jawab kalau ada salah, nggak nyalahin orang lain, dan misahin urusan pribadi dari urusan kantor."],
      ["Jawaban 5 biasanya", "Kayak sikap atlet profesional: fokus selesaikan target kerja dulu dengan kualitas terbaik, taat aturan, dan cari solusi konkret kalau ada kendala."],
      ["Dasar hukum", "Kayak kontrak kerja resmi ASN (UU ASN & kode etik): jadi pegangan biar tahu batas mana yang wajib dikerjakan dan mana yang dilarang keras."]
    ],
    anti: [
      ["Konsep", "Kayak sistem imun tubuh: begitu ada virus hasutan, hoaks, atau ajakan intoleran masuk ke grup WA kantor, langsung ditolak dengan kepala dingin dan fakta, bukan ikut menyebar."],
      ["Indikator perilaku", "Kayak warga yang kritis tapi tenang: nggak gampang kepancing provokasi SARA, terbuka berdialog, dan selalu balik ke aturan negara serta Pancasila."],
      ["Jawaban 5 biasanya", "Kayak pemadam kebakaran yang tepat sasaran: nggak ikut ribut emosional, tapi tegas menolak paham ekstrem, meluruskan dengan bijak, dan melapor lewat jalur resmi bila mengancam."],
      ["Istilah penting", "Kayak kenal gejala penyakit sebelum parah: tahu beda intoleransi (nggak mau hormat beda), radikalisme (mau ubah dasar negara secara ekstrem), dan terorisme (pakai kekerasan/rasa takut)."],
      ["Sikap ASN", "Kayak wasit yang wajib netral: ASN nggak boleh ikut kampanye politik, nggak nyebar ujaran kebencian di medsos, dan wajib setia pada Pancasila serta NKRI."],
      ["Ciri paham radikal", "Kayak alarm bahaya di ponsel: kalau ada ajakan yang menganggap cuma kelompoknya paling benar, anti-Pancasila, dan menghalalkan kekerasan, itu tanda merah yang harus langsung ditolak."]
    ]
  };

  function injectDailyAnalogies() {
    if (typeof MATERI === "undefined") return;
    Object.keys(DAILY_ANALOGI).forEach(function (id) {
      var html = MATERI[id];
      if (!html) return;
      var rows = DAILY_ANALOGI[id];
      for (var r = 0; r < rows.length; r++) {
        var prefix = rows[r][0];
        var text = rows[r][1];
        var re = new RegExp("(<h4[^>]*>[^<]*" + prefix.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "[^<]*</h4>)", "i");
        var m = re.exec(html);
        if (!m) continue;
        var pos = m.index + m[0].length;
        // Cek agar tidak duplikat jika kartu ini sudah punya .anx
        var nextH4 = html.indexOf("<h4", pos);
        var seg = nextH4 > 0 ? html.slice(pos, nextH4) : html.slice(pos);
        if (seg.indexOf('class="anx"') !== -1 || seg.indexOf("class='anx'") !== -1) continue;
        var box = '<div class="anx"><b>Analogi</b>' + text + '</div>';
        html = html.slice(0, pos) + box + html.slice(pos);
      }
      MATERI[id] = html;
    });
  }
  injectDailyAnalogies();

  // Fallback analogi sehari-hari per bab & tipe kartu untuk kartu materi tambahan yang belum punya .anx
  var CHAPTER_FALLBACK_ANALOGI = {
    nas: "Kayak jadi bagian dari satu keluarga besar Indonesia: beda latar belakang, tapi saat ada masalah bareng tetap kompak jaga nama baik dan persatuan rumah bersama.",
    int: "Kayak punya kompas jujur di saku sendiri: mau lagi dilihat atasan atau lagi sendirian, arah keputusanmu tetap lurus ikut aturan.",
    bela: "Kayak ikut jaga rumah sendiri sesuai peran masing-masing: nggak harus pegang senjata, kerja jujur, taat aturan, dan tolak hoaks juga bentuk bela negara.",
    pancasila: "Kayak 5 aturan dasar main di rumah yang saling melengkapi: dari hormat ibadah (Sila 1), empati sesama (Sila 2), jaga rukun (Sila 3), musyawarah (Sila 4), sampai adil bagi hak (Sila 5).",
    uud: "Kayak buku aturan main utama di negara: semua aturan kecil di bawahnya dan tugas para pejabat nggak boleh nabrak isi buku ini.",
    nkri: "Kayak satu rumah besar dengan banyak kamar: tiap kamar (daerah) boleh diatur biar nyaman, tapi atap, pondasi, dan aturan utamanya tetap satu kesatuan.",
    bti: "Kayak pelangi yang indah justru karena warnanya beda-beda: nggak perlu dipaksa jadi satu warna, cukup saling melengkapi biar tetap utuh.",
    bhs: "Kayak baju kerja yang rapi dan sopan: bahasa Indonesia baku bikin pesan di dokumen resmi jelas, nggak bikin salah paham, dan gampang dibaca siapa saja.",
    silo: "Kayak sambung rangkaian kereta api: kesimpulan cuma sah kalau gerbong informasinya benar-benar nyambung sesuai premis, bukan tebakan sendiri.",
    induktif: "Kayak merangkum cerita panjang jadi satu kalimat inti yang pas: nggak kurang, nggak dilebih-lebihkan, dan tetap setia sama isi bacaannya.",
    analitis: "Kayak nyusun kursi tamu pakai coretan kertas: begitu syaratnya digambar rapi, posisi yang kosong langsung kelihatan tanpa nebak-nebak.",
    hitung: "Kayak belanja cepat pakai trik hitung kepala: pakai pola angka, pecahan hafalan, dan pembulatan cerdas biar selesai dalam hitungan detik.",
    deret: "Kayak nebak nada lagu berikutnya: cukup dengar pola loncatan antar angkanya (tambah, kali, atau selang-seling), angka berikutnya langsung ketebak.",
    banding: "Kayak ngecek timbangan dua sisi di pasar: fokus bandingkan mana yang lebih besar, lebih kecil, atau sama tanpa buang waktu hitung detail yang nggak perlu.",
    cerita: "Kayak ubah cerita panjang jadi rumus singkat di kertas buram: ambil angkanya, tentuin hubungannya, lalu hitung cepat tanpa ketipu kalimat pengecoh.",
    ctabel: "Kayak pakai filter belanja online: saring dari syarat yang paling cepat dicek dulu, coret baris yang gagal, baru hitung yang tersisa.",
    figserial: "Kayak baca komik 4 panel berurutan: ikuti pergerakan satu benda dulu dari kiri ke kanan (geser, putar, atau nambah), lalu tebak panel berikutnya.",
    figanalogi: "Kayak foto sebelum dan sesudah edit: lihat dulu perubahan apa yang terjadi di gambar pertama, lalu terapkan perubahan persis sama di gambar kedua.",
    figmatriks: "Kayak main Sudoku pakai bentuk gambar: baca polanya per baris ke kanan atau per kolom ke bawah biar kotak pojok kanan bawah ketemu akurat.",
    pel: "Kayak melayani tamu di rumah sendiri dengan profesional: ramah, sigap kasih solusi yang memudahkan, tapi tetap taat aturan yang berlaku.",
    jej: "Kayak main tim yang kompak: saling terbuka, dengar pendapat rekan, dan aktif koordinasi biar target bareng tercapai lebih ringan.",
    sos: "Kayak hidup rukun di lingkungan beragam: hormat kebiasaan orang lain, adil ke semua pihak, dan selalu pilih cara damai saat ada beda pendapat.",
    tik: "Kayak naik level pakai alat bantu modern: mau cepat belajar teknologi baru buat bikin kerjaan rapi, sambil tetap jaga keamanan data.",
    prof: "Kayak pegang teguh janji kerja: datang tepat waktu, tuntaskan tugas sesuai standar, dan nggak campur aduk masalah pribadi ke urusan kantor.",
    anti: "Kayak satpam logika di kepala sendiri: begitu lihat ajakan ekstrem, hoaks, atau intoleransi, langsung tolak tegas dengan kepala dingin dan tetap setia pada NKRI."
  };

  function buildCardAnalogy(sid, title) {
    var t = String(title || "").toLowerCase();
    // Hanya cocokkan dari daftar analogi spesifik yang memang sesuai judul kartu (tanpa fallback generik berulang)
    var list = DAILY_ANALOGI[sid] || [];
    for (var i = 0; i < list.length; i++) {
      if (t.indexOf(list[i][0].toLowerCase()) !== -1) return list[i][1];
    }
    return "";
  }

  function ensureCardAnalogies(mat, sid) {
    if (!mat || !sid) return;
    var cards = mat.querySelectorAll("details.mc");
    if (!cards.length) return;
    cards.forEach(function (d) {
      var sum = d.querySelector(":scope > summary");
      var mb = d.querySelector(":scope > .mb");
      if (!sum || !mb) return;
      if (mb.querySelector(".anx")) return;
      var rawTitle = (sum.textContent || "").replace(/★\s*Penting|☆/g, "").replace(/^[0-9!✓√]+\s*/, "").replace(/\s+/g, " ").trim();
      // Lewati kartu tujuan/pengantar metadata agar tidak mengganggu ringkasan kisi-kisi
      if (/^tujuan materi|^peta konsep|^ringkasan cepat/i.test(rawTitle)) return;
      var text = buildCardAnalogy(sid, rawTitle);
      if (!text) return;
      var box = document.createElement("div");
      box.className = "anx skd-anx-auto";
      box.innerHTML = "<b>Analogi</b>" + text;
      mb.insertBefore(box, mb.firstChild);
    });
  }

  /* ---- 1b. Urutkan seluruh section <h4> ke grup topik OUTLINE yang paling cocok (tuntas per topik, anti menclo-menclo) ---- */
  function organizeAllOutlines() {
    if (typeof MATERI === "undefined" || typeof OUTLINE === "undefined") return;
    var STOP = { yang:1, dari:1, pada:1, untuk:1, dengan:1, dalam:1, atau:1, adalah:1, cara:1, soal:1, materi:1, tabel:1, contoh:1, cepat:1, pendalaman:1, latihan:1, kasus:1, peta:1, daftar:1, pola:1, jenis:1, bentuk:1, langkah:1, dasar:1, umum:1, lain:1, baru:1, sering:1, keluar:1, wajib:1, hafal:1, utama:1, kunci:1, 2026:1, kepmen:1, panrb:1 };
    function cleanTitle(raw) {
      return String(raw || "").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ").trim();
    }
    function tokens(s) {
      return String(s || "").toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(function (w) { return w.length >= 4 && !STOP[w]; });
    }
    function pickGroupIndex(title, groups, gToks) {
      var n = groups.length;
      if (n <= 1) return 0;
      var st = tokens(title);
      var best = -1, bestScore = 0;
      for (var i = 0; i < n; i++) {
        var sc = 0;
        for (var j = 0; j < st.length; j++) {
          if (gToks[i][st[j]]) sc += 2;
        }
        if (sc > bestScore) { bestScore = sc; best = i; }
      }
      if (best >= 0) return best;
      var t = title.toLowerCase();
      function findTab(re, fb) {
        for (var k = 0; k < n; k++) {
          if (re.test(String(groups[k].g || "").toLowerCase())) return k;
        }
        return Math.min(n - 1, Math.max(0, fb));
      }
      if (/jebakan|red flag|mitos|salah kaprah|dilema|beda tipis|sesat pikir|fallacy|pengganggu|lawan|skor 5 vs/i.test(t)) {
        return findTab(/jebakan|soal|dilema|kasus|skor/i, n - 1);
      }
      if (/strategi|algoritma|trik|framework|checklist|panduan|bedah|cara |pemanasan|taksir|kapan harus|sketsa/i.test(t)) {
        return findTab(/cara|strategi|langkah|pola|teknik|trik/i, Math.min(2, n - 1));
      }
      if (/konsep|kompas|berakhlak|sejarah|asas |hak &|wawasan|alur resmi|pembeda/i.test(t)) {
        return findTab(/konsep|identitas|dasar|aturan|wilayah|nilai|pengertian/i, 0);
      }
      return findTab(/pendalaman|kasus|soal|contoh|terapan|praktik/i, n - 1);
    }

    Object.keys(OUTLINE).forEach(function (id) {
      var html = MATERI[id];
      var groups = OUTLINE[id];
      if (typeof html !== "string" || !Array.isArray(groups) || !groups.length) return;
      var existing = new Set();
      var gToks = groups.map(function (g) {
        var map = {};
        var joined = String(g.g || "") + " " + (g.i || []).map(function (x) {
          if (x && x.t) existing.add(cleanTitle(x.t));
          return (x && x.t) || "";
        }).join(" ");
        tokens(joined).forEach(function (w) { map[w] = 1; });
        return map;
      });
      var re = /<h4[^>]*>([\s\S]*?)<\/h4>/gi, m;
      while ((m = re.exec(html)) !== null) {
        var rawT = m[1].replace(/<[^>]+>/g, "").trim();
        var normT = cleanTitle(m[1]);
        if (!normT || existing.has(normT)) continue;
        existing.add(normT);
        var gi = pickGroupIndex(normT, groups, gToks);
        if (groups[gi] && Array.isArray(groups[gi].i)) {
          groups[gi].i.push({ t: rawT });
        }
      }
    });
  }
  organizeAllOutlines();

  /* ---- 2. Data #56 (Inti 60 Detik), #62 (Hafal vs Pola), #63 (Cross-Link) ---- */
  var INTI = {
    nas: { mode: "pola", lvl: "HOTS", pts: ["Konsep, Wawasan Kebangsaan & Identitas Nasional: Nasionalisme mengutamakan kepentingan bangsa di atas golongan berlandaskan 4 Konsensus Dasar; Identitas Nasional = Bahasa Indonesia, Merah Putih, Garuda Pancasila, dan Indonesia Raya (Ps. 35-36B UUD 1945).", "Tonggak Pergerakan (1908-1945) & 4 Diplomasi: 1908 Budi Utomo (pendidikan) → 1912 Indische Partij (parpol merdeka) & SDI/SI → 1928 Sumpah Pemuda (KP II) → 1945 Proklamasi, lalu diplomasi Linggarjati, Renville, Roem-Royen, hingga KMB 1949.", "Bedakan 4 Lapis & Lawannya: Cinta tanah air (rasa) → Nasionalisme (paham persatuan) → Patriotisme (rela berkorban) → Bela negara (aksi nyata); Lawannya: Chauvinisme (merendahkan bangsa lain), Etnosentrisme/Primordialisme (merasa suku sendiri paling unggul).", "Pola Kasus HOTS BKN 2026: Hadapi budaya asing dengan MENYELEKSI (filter) sesuai jati diri bangsa; hilirisasi SDA wajib libatkan tenaga kerja lokal & berkelanjutan; ASN wajib netral dan menolak politik identitas/SARA."], links: [["bela", "Bela Negara"], ["bti", "Bhinneka Tunggal Ika"]] },
    int: { mode: "pola", lvl: "HOTS", pts: ["Konsep & 9 Nilai KPK: Integritas = selaras antara ucapan, aturan, dan tindakan meski tidak diawasi; 9 nilai antikorupsi (JU-DI-TANG · A-BE-PE · KER-MAN-SE): Jujur, Disiplin, Tanggung Jawab, Adil, Berani, Peduli, Kerja Keras, Mandiri, Sederhana.", "7 Kelompok Tipikor & Gratifikasi: Kerugian keuangan negara, Suap (sepakat di awal), Penggelapan, Pemerasan (memaksa), Perbuatan curang, Benturan kepentingan (tender kerabat), dan Gratifikasi (wajib lapor KPK maks 30 hari kerja).", "Nilai Dasar ASN BerAKHLAK & Tokoh Teladan: Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif; teladan tokoh (Hatta, Agus Salim, Baharuddin Lopa, Hoegeng) selalu diuji lewat sikap menolak godaan jabatan, bukan prestasinya.", "Pola Soal HOTS BKN 2026: Pada soal '5 pernyataan benar', pilih yang paling langsung mematahkan dalih keliru atau menyebut kewajiban PNS paling spesifik (misal rahasia jabatan, BMN, verifikasi faktual + berita acara objektif)."], links: [["prof", "TKP Profesionalisme"], ["bela", "Bela Negara"]] },
    bela: { mode: "pola", lvl: "Menengah", pts: ["Dasar Hukum Wajib: Pasal 27 ayat (3) & Pasal 30 ayat (1) UUD 1945 menegaskan bela negara adalah hak sekaligus kewajiban tiap warga (bukan sukarela).", "5 Nilai Dasar (CIN-SA-PA-RE-KE): Cinta tanah air, Sadar berbangsa & bernegara, Yakin Pancasila, Rela berkorban, dan Kemampuan awal bela negara.", "Bentuk Fisik vs Nonfisik: Fisik = TNI/Komcad/pelatihan militer; Nonfisik = ASN jujur, bayar pajak, tangkal hoaks, & jaga data negara.", "Jenis Ancaman BKN: Militer (agresi bersenjata), Nonmiliter (hoaks, krisis pangan, serangan siber), dan Hibrida (gabungan keduanya serentak)."], links: [["nas", "Nasionalisme"], ["nkri", "NKRI"]] },
    pancasila: { mode: "hafal", lvl: "HOTS", pts: ["Sejarah Lahir & Pengesahan: Usulan dasar negara di sidang BPUPKI (29 Mei Yamin, 31 Mei Soepomo, 1 Juni Soekarno), dirumuskan Panitia Sembilan dalam Piagam Jakarta (22 Juni 1945), lalu disahkan PPKI pada 18 Agustus 1945.", "Kedudukan & 3 Tingkat Nilai: Dasar Negara (sumber segala sumber hukum/UU), Ideologi (filter budaya asing & arah pembangunan), Pandangan Hidup/Kepribadian; 3 tingkat: Nilai Dasar (5 sila), Instrumental (UUD/UU/PP), Praksis (aksi sehari-hari).", "Lambang Garuda & 5 Sila (45 Butir): Bulu Garuda = 17 sayap, 8 ekor, 19 pangkal ekor, 45 leher (Ps. 36A); tiap sila punya fokus khas dari Ketuhanan (1) sampai Keadilan Sosial (5).", "Hierarki & Batas Sila 2 vs Sila 5: Musyawarah (Sila 4) tidak boleh melanggar ibadah (Sila 1) atau HAM (Sila 2); Sila 2 = empati, HAM, non-diskriminasi, tolong korban; Sila 5 = hak-kewajiban seimbang, bagi tugas adil, kesejahteraan, & hargai karya."], links: [["uud", "UUD 1945"], ["bti", "Bhinneka Tunggal Ika"]] },
    uud: { mode: "hafal", lvl: "HOTS", pts: ["Pembukaan & 4x Amandemen (1999-2002): Pembukaan 4 alinea memuat cita-cita & tujuan negara (Alinea 4) dan tidak pernah diubah; batang tubuh diamandemen 4 kali oleh MPR (Ps. 37).", "Lembaga Negara & Wewenang Presiden: DPR+Presiden buat UU, MPR ubah UUD & lantik Presiden, BPK periksa keuangan, MA kasasi & uji bawah UU, MK uji UU terhadap UUD (9 hakim: 3 MA, 3 DPR, 3 Presiden), KY jaga kehormatan hakim; Grasi/Rehab = pertimbangan MA, Amnesti/Abolisi & Duta = DPR.", "Pasal Kunci Warga & HAM: Ps. 27 (kesamaan hukum & bela negara), Ps. 28A-28J (HAM & kewajiban hormati hak orang lain), Ps. 29 (agama), Ps. 31 (pendidikan 20% APBN), Ps. 33 (ekonomi/SDA), Ps. 34 (fakir miskin).", "Angka & Pasal Darurat Wajib Hafal: 30 hari (RUU sah / sidang MPR), 60 hari (isi Wapres kosong), 90 hari (MK putus pemakzulan Ps. 7B); Ps. 22 = Perppu (kegentingan memaksa), Ps. 22E = Pemilu Luber Jurdil."], links: [["nkri", "NKRI"], ["pancasila", "Pancasila"]] },
    nkri: { mode: "hafal", lvl: "Menengah", pts: ["Bentuk Negara & Pemerintahan: Pasal 1 ayat (1) = Negara Kesatuan berbentuk Republik dengan sistem Presidensial (Pasal 37 ayat 5: bentuk NKRI tidak dapat diubah).", "6 Urusan Absolut Pusat (PO-HAN-KAM-YUS-MON-AG): Politik luar negeri, Pertahanan, Keamanan, Yustisi, Moneter-Fiskal nasional, dan Agama.", "3 Asas Otonomi Daerah: Desentralisasi (serah penuh ke daerah), Dekonsentrasi (pelimpahan ke Gubernur sebagai wakil pusat), Tugas Pembantuan (penugasan pusat ke daerah).", "Wilayah Laut & Batas: Deklarasi Djuanda (13 Des 1957) & UNCLOS 1982 menyatukan pulau-laut; Laut Teritorial 12 mil, Zona Tambahan 24 mil, ZEE 200 mil."], links: [["uud", "UUD 1945"], ["bela", "Bela Negara"]] },
    bti: { mode: "pola", lvl: "HOTS", pts: ["Asal-Usul & Makna Semboyan: Berasal dari Kitab Sutasoma karya Mpu Tantular (Majapahit); artinya berbeda-beda tetapi tetap satu jua (satu bukan berarti seragam).", "4 Prinsip BTI: Inklusif/non-sektarian (lokal & pendatang setara), Konvergen (mencari titik temu, bukan divergen/memisahkan), Akulturasi (padu budaya tanpa hilang ciri asli), dan saling menghormati.", "Lambang Negara & Asas Kewarganegaraan: Diatur Ps. 36A (Garuda Pancasila & BTI) dan Ps. 36B (Indonesia Raya); Apatride = ortu Ius Soli lahir di Ius Sanguinis; Bipatride = ortu Ius Sanguinis lahir di Ius Soli.", "Uji 2 Syarat Kasus HOTS BKN: Jawaban tepat wajib merawat kerukunan + menjaga kekhasan sekaligus. Coret opsi 'menyeragamkan' (asimilasi paksa), 'membatasi interaksi' (eksklusivisme), atau opsi yang cuma penuhi 1 sisi."], links: [["nas", "Nasionalisme"], ["sos", "TKP Sosial Budaya"]] },
    bhs: { mode: "pola", lvl: "Menengah", pts: ["Aturan EYD V Sering Keluar: 'di' dipisah untuk tempat (di kantor), dirangkai untuk pasif (dijual); koma wajib sebelum 'sedangkan', 'tetapi', 'melainkan'.", "Daftar Kata Baku BKN: analisis, risiko, izin, praktik, apotek, karier, sekadar, meterai, kuitansi, mengubah, jadwal, autentik.", "Syarat Kalimat Efektif: wajib punya Subjek + Predikat jelas (coret kata depan 'Bagi/Kepada/Di dalam' di awal subjek), paralel, dan bebas boros kata (pleonasme).", "Ide Pokok & Simpulan: cek kalimat pertama/terakhir paragraf; simpulan wajib merangkum seluruh bacaan tanpa menambah fakta baru."], links: [["induktif", "TIU Penalaran Induktif"], ["int", "TWK Integritas"]] },
    silo: { mode: "pola", lvl: "HOTS", pts: ["3 Pola Sah Utama: Modus Ponens (P→Q, P ⊢ Q), Modus Tollens (P→Q, ~Q ⊢ ~P), dan Silogisme Rantai (P→Q, Q→R ⊢ P→R).", "2 Jebakan Haram: JANGAN membalik panah (P→Q, Q ⊬ P) dan JANGAN mengingkari depan (P→Q, ~P ⊬ ~Q).", "Aturan Kuantor: 'Semua' + 'Sebagian' selalu menghasilkan 'Sebagian'; jika ada 1 premis negatif ('bukan/tidak'), kesimpulan wajib negatif.", "Negasi & Ekuivalensi: Ingkaran 'Semua A adalah B' = 'Sebagian/Ada A bukan B'; P→Q setara dengan ~Q→~P (Kontraposisi)."], links: [["analitis", "TIU Penalaran Analitis"], ["induktif", "TIU Induktif"]] },
    induktif: { mode: "pola", lvl: "Menengah", pts: ["Analogi Verbal: buat 1 kalimat jembatan yang ketat dan pastikan arah hubungannya (sebab-akibat, alat-fungsi, bagian-utuh) persis sama.", "Generalisasi Sampel: data dari sampel terbatas hanya menopang kesimpulan peluang ('cenderung / kemungkinan'), coret opsi ekstrem ('pasti / selalu / semua').", "Korelasi vs Kausalitas: dua hal yang naik bersamaan belum tentu saling menyebabkan; cari faktor ketiga atau bukti langsung di teks.", "Ide Utama Bacaan: pilih opsi yang mencakup keseluruhan isi paragraf, bukan sekadar kutipan detail di satu kalimat."], links: [["silo", "TIU Silogisme"], ["bhs", "TWK Bahasa Indonesia"]] },
    analitis: { mode: "pola", lvl: "HOTS", pts: ["Langkah 1 (Jangkar): pasang dulu syarat yang posisinya sudah pasti (misal 'A paling kiri' atau 'B urutan ke-2'), baru susun blok berdampingan.", "Meja Bundar: kunci 1 orang di posisi jam 12, lalu tentukan arah kiri-kanan dengan membayangkan duduk menghadap ke pusat meja.", "Tipe Jadwal & Shift: buat tabel baris-kolom singkat di kertas buram lalu coret slot yang dilarang syarat.", "Trik Cepat 30 Detik: langsung uji opsi jawaban A-E terhadap 1 syarat paling ketat; biasanya 3 opsi langsung gugur."], links: [["silo", "TIU Silogisme"], ["ctabel", "TIU Cerita Tabel"]] },
    hitung: { mode: "pola", lvl: "Menengah", pts: ["Pecahan Wajib Hafal: 1/8=12,5%, 3/8=37,5%, 5/8=62,5%, 7/8=87,5%, 1/6=16,67%, 1/7=14,29%, 1/3=33,33%.", "Identitas Aljabar HOTS: angka tahun besar (2026) hampir pasti pakai a²-b² = (a+b)(a-b) atau (a±b)² = a²±2ab+b².", "Urutan Operasi: kurung dulu → pangkat/akar → kali/bagi dari kiri → tambah/kurang.", "Trik Anti-Hitung Panjang: pakai pembulatan/taksiran jika opsi berjauhan, atau cek digit satuan terakhir jika angka akhir opsi berbeda semua."], links: [["banding", "TIU P vs Q"], ["cerita", "TIU Soal Cerita"]] },
    deret: { mode: "pola", lvl: "Menengah", pts: ["Urutan Scan 20 Detik: cek beda tetap (+/-/×/÷) → beda bertingkat 2 → larik loncat 2 atau 3 → Fibonacci → kuadrat/kubik geser (±1).", "Ciri Larik Loncat: deret panjang (8-12 suku) atau angkanya naik-turun hampir pasti terdiri dari 2 atau 3 sub-deret selang-seling.", "Deret Huruf: ubah huruf jadi angka urutan abjad pakai jangkar EJOTY (E=5, J=10, O=15, T=20, Y=25).", "Cek Ulang 2 Suku Terakhir: pastikan pola yang ditemukan konsisten dari awal sampai ujung, bukan kebetulan di 2 suku pertama."], links: [["hitung", "TIU Berhitung"], ["figserial", "TIU Figural Serial"]] },
    banding: { mode: "pola", lvl: "HOTS", pts: ["Langkah Cepat X vs Y: cek tanda +/- dulu, lalu coret suku penjumlahan atau faktor positif yang sama di kedua sisi.", "Uji 4 Angka Sakti: untuk variabel bebas, selalu uji -2, -1/2, 1/2, dan 2 agar tidak terjebak bilangan negatif atau pecahan.", "Jebakan Kuadrat & Pecahan: jika 0 < x < 1 maka x² lebih kecil dari x; jika x² = 9 maka x bisa +3 atau -3 (hubungan tidak dapat ditentukan).", "Kecukupan Data (1) & (2): uji pernyataan (1) sendirian dulu, lalu (2) sendirian; baru gabung keduanya jika masing-masing belum cukup."], links: [["hitung", "TIU Berhitung"], ["cerita", "TIU Soal Cerita"]] },
    cerita: { mode: "pola", lvl: "HOTS", pts: ["Perbandingan & Proyek: senilai (kali silang), berbalik nilai (kali lurus); proyek 3 variabel pakai (P₁ × H₁) / T₁ = (P₂ × H₂) / T₂.", "Persen & Diskon Bertingkat: diskon a% + b% bukan a+b, melainkan a + b - (a×b)/100; naik x% lalu turun x% selalu turun (x²/100)%.", "Jarak, Papasan & Susulan: Papas = Jarak / (v₁ + v₂); Susul = Selisih Jarak / (v₂ - v₁); Kerja bareng = (A × B) / (A + B).", "Cek Satuan & Pertanyaan Akhir: samakan satuan (menit/jam, m/km) di awal dan cek apakah yang ditanya 'sisa', 'selisih', atau 'total'."], links: [["ctabel", "TIU Cerita Tabel"], ["banding", "TIU P vs Q"]] },
    ctabel: { mode: "pola", lvl: "HOTS", pts: ["Saringan Bertingkat: baca kalimat tanya PALING BAWAH dulu, lalu saring baris dari syarat angka tunggal termudah sebelum menghitung.", "Waspada Satuan Judul: selalu cek keterangan di header tabel (dalam ribuan, jutaan, persen, ton, atau kuintal).", "Rumus Persen Perubahan: Persen naik/turun = (Nilai Baru - Nilai Lama) / Nilai Lama × 100% (penyebut WAJIB nilai awal).", "Trik Selisih Cepat: untuk membandingkan rata-rata atau total 2 baris, cukup hitung selisih tiap kolom tanpa menjumlah semuanya."], links: [["cerita", "TIU Soal Cerita"], ["hitung", "TIU Berhitung"]] },
    figanalogi: { mode: "pola", lvl: "Menengah", pts: ["Bedakan Rotasi vs Cermin: Rotasi hanya memutar posisi (arah jarum tetap), sedangkan Pencerminan membalik kiri-kanan/atas-bawah.", "Analogi 2 Pasang: catat 2 perubahan utama dari gambar 1 ke gambar 2 (misal putar 90° + balik warna), lalu terapkan persis sama ke gambar 3.", "Jaring-Jaring Kubus 3D: dua sisi yang terpisah 1 petak lurus pasti saling berhadapan sehingga mustahil terlihat bersamaan.", "Eliminasi 1 Elemen: lacak 1 titik/panah kecil dulu untuk langsung mencoret 3 opsi salah dalam 10 detik."], links: [["figserial", "TIU Figural Serial"], ["figmatriks", "TIU Matriks 3x3"]] },
    figserial: { mode: "pola", lvl: "HOTS", pts: ["Urutan Scan RO-CER-JUM-WAR: cek Rotasi → Pencerminan → Jumlah sisi/elemen → Perubahan warna/arsiran.", "Sudut Rotasi Baku: 45° (1/8 putaran), 90° (1/4 putaran), 135°, 180° (balik arah), baik searah jarum jam (CW) maupun berlawanan (CCW).", "Pola 2 Elemen Independen: jika gambar ramai, pisahkan pelacakan bentuk luar dan titik/garis dalam satu per satu.", "Cek Gambar Penutup: jika tanda '?' ada di tengah (posisi 3 atau 4), pastikan jawabanmu menyambung mulus ke gambar terakhir."], links: [["figmatriks", "TIU Matriks 3x3"], ["figanalogi", "TIU Figural Analogi"]] },
    figmatriks: { mode: "pola", lvl: "HOTS", pts: ["Validasi Baris 1 & 2: pastikan aturan baris 1 identik dengan baris 2 (atau kolom 1 = kolom 2) sebelum diterapkan ke kotak kosong.", "Pola Overlay / XOR: kolom 3 sering merupakan gabungan kolom 1 + kolom 2, di mana garis/bentuk yang sama saling menghapus (XOR).", "Pola Sudoku 2 Dimensi: tiap baris dan kolom wajib memuat 3 bentuk dan 3 warna/arah tepat satu kali.", "Pola Matriks Bersarang: pisahkan aturan bentuk luar dan isi dalam; cek bentuk luar dulu untuk langsung memangkas opsi."], links: [["figserial", "TIU Figural Serial"], ["figanalogi", "TIU Figural Analogi"]] },
    pel: { mode: "pola", lvl: "Menengah", pts: ["Rumus Skor 5: Empati + Solusi konkret yang memudahkan warga + Menjaga hak antrean lain + Tetap taat SOP.", "Beda Skor 5 vs Skor 4: sekadar 'minta maaf sopan' atau 'mengarahkan ke loket lain tanpa bantu' biasanya hanya Skor 4.", "Layanan Inklusif: prioritaskan kelompok rentan (lansia, disabilitas, ibu hamil) lewat jalur prioritas resmi tanpa menyelak sembarangan.", "Waspada Jebakan Baik Hati: membantu teman/warga dengan melanggar aturan atau menerima uang terima kasih langsung menjatuhkan skor."], links: [["tik", "TKP TIK"], ["prof", "TKP Profesionalisme"]] },
    jej: { mode: "pola", lvl: "Menengah", pts: ["Kolaborasi Aktif (Skor 5): buang ego sektoral, jemput bola tanyakan kendala mitra/tim lain, dan sepakati solusi bersama.", "Komunikasi Asertif 2 Arah: dialog langsung yang konstruktif selalu mengalahkan sikap pasif (hanya kirim surat pengingat = Skor 4).", "Jaga Relasi Jangka Panjang: tetap profesional dan saling menghargai meski ada beda pendapat atau gesekan antar divisi.", "Waspada Jebakan Lapor Cepat: langsung mengadu ke atasan sebelum berdiskusi dengan rekan/mitra biasanya mendapat skor lebih rendah."], links: [["sos", "TKP Sosial Budaya"], ["pel", "TKP Pelayanan Publik"]] },
    sos: { mode: "pola", lvl: "Menengah", pts: ["Adaptasi Aktif: mau mempelajari bahasa, adat, dan kebiasaan positif warga lokal saat ditempatkan di daerah baru.", "Batas Tegas Netralitas: hormati keberagaman budaya/agama, tetapi aturan negara & netralitas ASN selalu di atas kebiasaan yang melanggar hukum.", "Sikap Inklusif & Penengah: adil ke semua golongan dan aktif meredam konflik sosial tanpa memihak kelompok tertentu.", "Waspada Jebakan Eksklusif: menolak berbaur atau hanya bergaul dengan rekan sedaerah/seiman pasti mendapat skor rendah."], links: [["bti", "TWK Bhinneka"], ["anti", "TKP Anti Radikalisme"]] },
    tik: { mode: "pola", lvl: "Menengah", pts: ["Keamanan Siber & UU PDP: tolak klik tautan/.apk mencurigakan, lapor tim TI, dan ingatkan grup kantor agar tidak jadi korban phishing.", "Pendampingan Rekan Gagap TI: ajari rekan senior memakai aplikasi baru secara bertahap sampai mandiri (bukan mengerjakan terus-menerus = Skor 4).", "Etika Pakai AI di Kantor: boleh memanfaatkan AI untuk efisiensi kerja, tetapi dilarang mengunggah data rahasia atau data pribadi warga.", "Adaptif Sistem Baru: langsung pelajari panduan/tutorial saat kantor migrasi aplikasi, bukan mengeluh atau menunda pekerjaan."], links: [["pel", "TKP Pelayanan Publik"], ["prof", "TKP Profesionalisme"]] },
    prof: { mode: "pola", lvl: "HOTS", pts: ["Konflik Kepentingan: jika ada keluarga/kerabat ikut seleksi atau tender, segera lapor atasan dan mundur dari tim penilai.", "Atasan vs Aturan: tetap berpegang pada regulasi/SOP dan sampaikan risiko pelanggaran kepada atasan secara santun & tertutup.", "Prioritas & Tanggung Jawab: pisahkan urusan pribadi dari dinas, kerjakan tenggat berdasar skala prioritas, dan tuntaskan sesuai standar.", "Netralitas ASN: jaga sikap netral penuh di dunia nyata maupun media sosial (tidak like/komen/share konten kampanye politik)."], links: [["int", "TWK Integritas"], ["pel", "TKP Pelayanan Publik"]] },
    anti: { mode: "pola", lvl: "HOTS", pts: ["Respon Tepat (Skor 5): jangan diam pasif dan jangan main hakim sendiri; tegur tenang berbasis fakta/aturan ASN + lapor kanal resmi jika berulang.", "Deteksi Dini Paham Ekstrem: waspadai ajakan yang mengklaim paling benar sendiri, anti-Pancasila, membenci kelompok lain, atau menghalalkan kekerasan.", "Jaga Ruang Kerja & Medsos: saring sebelum sharing, hentikan rantai hoaks SARA di grup kantor, dan ajak dialog terbuka yang sejuk.", "Kesetiaan Ideologi: ASN wajib memegang teguh Pancasila, UUD 1945, NKRI, dan Bhinneka Tunggal Ika di atas loyalitas kelompok."], links: [["nas", "TWK Nasionalisme"], ["sos", "TKP Sosial Budaya"]] }
  };

  function getActiveSubId() {
    var les = document.getElementById("lesson");
    if (!les || les.hidden) return "";
    var activeSub = les.querySelector(".sbx-b.is-active");
    if (activeSub && activeSub.dataset && activeSub.dataset.sb) return activeSub.dataset.sb;
    if (window.__les && window.__les.id) {
      var id = window.__les.id;
      if (INTI[id]) return id;
      var subs = (typeof SUBS !== "undefined" ? SUBS : window.SUBS) || {};
      if (Array.isArray(subs[id]) && subs[id][0]) return subs[id][0].id;
    }
    return "";
  }

  /* ---- 3. Rapikan stikman/ilustrasi yatim yang bocor di luar details.mc ---- */
  var ORPHAN_STICKMAN_SEL = ".coret, .dwg, .yc-rv, .skd-buku-card:not(.skd-ix-wrap), figure";
  function nestOrphanStickmen(les) {
    if (!les || les.hidden) return;
    les.querySelectorAll(".lc.materi, .subm, .sgrp").forEach(function (box) {
      var children = Array.prototype.slice.call(box.children);
      var lastMc = null;
      for (var i = 0; i < children.length; i++) {
        var el = children[i];
        if (el.matches && el.matches("details.mc")) {
          lastMc = el;
          continue;
        }
        if (lastMc && el.matches && el.matches(ORPHAN_STICKMAN_SEL)) {
          var host = lastMc.querySelector(":scope > .mb") || lastMc;
          var doneBtn = host.querySelector(":scope > .mc-done, :scope > .mc-ft");
          if (doneBtn) host.insertBefore(el, doneBtn);
          else host.appendChild(el);
        } else if (el.matches && !el.matches(".skd-mid, .skd-tb-hint")) {
          lastMc = null;
        }
      }
    });
  }

  function stripClean(s) {
    return String(s || "")
      .replace(/<br\s*\/?>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function escHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  var FIG_FALLBACK_EX = {
    figserial: {
      q: "Sebuah panah di dalam kotak berputar 90° searah jarum jam tiap langkah (atas → kanan → bawah → kiri), sementara sebuah titik hitam di sudut berpindah berlawanan arah jarum jam. Bagaimana posisi gambar ke-5?",
      ans: "Panah kembali menghadap ke atas, dan titik hitam kembali ke sudut awal.",
      why: "Pisahkan aturan tiap elemen: putaran 90° berulang setiap 4 langkah (langkah ke-5 sama dengan langkah ke-1), begitu pula perpindahan 4 sudut kotak."
    },
    figmatriks: {
      q: "Pada matriks 3×3: Baris 1 memuat (lingkaran putih, segitiga abu, persegi hitam), Baris 2 memuat (segitiga hitam, persegi putih, lingkaran abu). Jika Baris 3 sudah berisi (persegi abu, lingkaran hitam), apa isi kotak ke-3?",
      ans: "Segitiga berwarna putih.",
      why: "Gunakan aturan Sudoku 2 dimensi: tiap baris harus memuat 3 bentuk (lingkaran, segitiga, persegi) dan 3 warna (putih, abu, hitam) masing-masing tepat satu kali."
    }
  };

  function buildNarrativeExampleHtml(sid) {
    var qzMap = typeof QZ !== "undefined" ? QZ : window.QZ;
    var arr = qzMap && Array.isArray(qzMap[sid]) ? qzMap[sid] : null;
    var qClean = "", ansClean = "", whyClean = "";
    if (arr && arr.length) {
      var pick = null;
      for (var i = 0; i < arr.length; i++) {
        var it = arr[i];
        if (!it || !it.q || !Array.isArray(it.o) || !it.o.length) continue;
        if (/<table|<svg/i.test(it.q)) continue;
        var qTxt = stripClean(it.q);
        if (qTxt.length >= 70 && qTxt.length <= 260) { pick = it; break; }
        if (!pick && qTxt.length >= 45) pick = it;
      }
      if (pick) {
        var bestIdx = -1;
        if (Array.isArray(pick.s) && pick.s.length === pick.o.length) {
          var maxS = -1;
          for (var k = 0; k < pick.s.length; k++) {
            if (pick.s[k] > maxS) { maxS = pick.s[k]; bestIdx = k; }
          }
        } else if (typeof pick.a === "number") {
          bestIdx = pick.a;
        }
        if (bestIdx < 0 || !pick.o[bestIdx]) bestIdx = 0;
        qClean = stripClean(pick.q);
        if (qClean.length > 260) qClean = qClean.slice(0, 257).replace(/\s+\S*$/, "") + "...";
        ansClean = stripClean(pick.o[bestIdx]);
        whyClean = stripClean(pick.e || "");
        if (whyClean.length > 210) {
          var dot = whyClean.indexOf(". ", 90);
          whyClean = (dot > 0 && dot <= 210) ? whyClean.slice(0, dot + 1) : (whyClean.slice(0, 207).replace(/\s+\S*$/, "") + "...");
        }
      }
    }
    if (!qClean && FIG_FALLBACK_EX[sid]) {
      qClean = FIG_FALLBACK_EX[sid].q;
      ansClean = FIG_FALLBACK_EX[sid].ans;
      whyClean = FIG_FALLBACK_EX[sid].why;
    }
    if (!qClean) return "";
    return (
      '<details class="skd-i60-ex">' +
        '<summary><span>Lihat contoh kasus singkat</span><span class="skd-i60-ex-hint">Buka</span></summary>' +
        '<div class="skd-i60-ex-body">' +
          '<p class="skd-i60-ex-q">' + escHtml(qClean) + '</p>' +
          '<div class="skd-i60-ex-ans"><b>Jawaban tepat:</b> ' + escHtml(ansClean) + '</div>' +
          (whyClean ? '<p class="skd-i60-ex-why">' + escHtml(whyClean) + '</p>' : '') +
        '</div>' +
      '</details>'
    );
  }

  var TRICK = {
    nas: "CIN-NA-PA-BE (Cinta rasa → Nasionalisme paham → Patriotisme korban → Bela aksi nyata) · Jebakan Pergerakan: SDI = pedagang batik Solo, SI = lintas profesi; BU = pendidikan, IP = parpol merdeka; PI = Manifesto 1925, PNI = massa nonkooperasi, GAPI = Indonesia Berparlemen.",
    int: "Soal '5 pernyataan benar': cari yang LANGSUNG patahkan dalih keliru / kewajiban PALING SPESIFIK (bocoran = rahasia jabatan, mobil dinas = BMN, sisa anggaran = harus tunjang program kerja) · 9 Nilai KPK: JU-DI-TANG · A-BE-PE · KER-MAN-SE!",
    bela: "5 Nilai: CIN-SA-PA-RE-KE (Cinta, Sadar, Pancasila, Rela, Kemampuan awal) · Ps. 27(3) & 30(1) = Hak + Wajib.",
    pancasila: "Dasar = hukum/UU · Ideologi = filter asing & arah bangun · Kepribadian = ciri khas · Sila 1 & 2 di atas rapat Sila 4 · Sila 2 = empati/non-diskriminasi, Sila 5 = tugas adil/karya/ekonomi.",
    uud: "Soal 1-8 Presiden: GR-MA (Grasi/Rehab → MA) · AA-Duta-DPR (Amnesti/Abolisi/Duta → DPR) · Ubah UUD = MPR, Uji UU = MK · Demo damai = seimbang Hak (28E) & Wajib (28J) · Angka: 30-60-90.",
    nkri: "6 Urusan Pusat: PO-HAN-KAM-YUS-MON-AG (Polugri, Hankam, Yustisi, Moneter-Fiskal, Agama) · Laut: 12 mil Teritorial, 200 mil ZEE.",
    bti: "Uji BTI HOTS: Rukun + Khas Terjaga (coret 'seragamkan' & 'batasi interaksi', waspada opsi 'lestarikan budaya' yang cuma 1 sisi!) · SU-TAN (Sutasoma = Mpu Tantular) · Konvergen = cari titik temu.",
    bhs: "DI- sambung kalau bisa diganti ME- (dijual/menjual); DI pisah untuk tempat (di kantor) · Baku: izin, risiko, praktik, apotek, analisis.",
    silo: "Sah cuma 2: Depan benar → Belakang benar (MP), Belakang salah → Depan salah (MT). Jangan pernah balik panah!",
    induktif: "Induktif = Peluang! Langsung coret kata ekstrem (PASTI, SELALU, SEMUA, HANYA) kalau data cuma sampel.",
    analitis: "Jangkar dulu (posisi pasti), baru blok nempel. Meja bundar: kunci 1 orang di jam 12 lalu cek kiri-kanan ke pusat.",
    hitung: "Pecahan wajib lengket: 1/8=12,5% · 3/8=37,5% · 5/8=62,5% · 7/8=87,5% · 1/6=16,67% · Selisih kuadrat: a²-b²=(a+b)(a-b) & cek digit satuan dulu!",
    deret: "Cek cepat 3 tahap: Selisih tetap → Bertingkat (beda tingkat 2) → Loncat 2/3 larik · Huruf pakai jangkar EJOTY (5-10-15-20-25).",
    banding: "Uji 4 angka sakti untuk variabel bebas: -2, -1/2, 1/2, 2. Proyek berhenti: pekerja baru = (pekerja awal × sisa rencana) / sisa hari!",
    cerita: "Papas = Jarak/(v1+v2) · Susul = Selisih/(v2-v1) · Kerja bareng = (A×B)/(A+B) · Diskon bertingkat d1 & d2: bayar = (1-d1)(1-d2)!",
    ctabel: "Baca pertanyaan paling bawah DULU → saring syarat gugur → baru hitung total yang lolos!",
    figanalogi: "Beda ROTASI (putar, arah jarum tetap) vs CERMIN (dibalik kiri-kanan) · Lacak 1 elemen kecil untuk coret 3 opsi.",
    figserial: "Urutan scan 20 detik: RO-CER-JUM-WAR (Rotasi → Cermin → Jumlah → Warna).",
    figmatriks: "Pastikan aturan Baris 1 = Baris 2 dulu! Cek 2 pola favorit BKN: Sudoku (3 bentuk × 3 warna) & XOR (sama hilang).",
    pel: "Rumus Skor 5: EMPATI + SOLUSI KONKRET + JAGA ANTREAN + TAAT SOP (minta maaf doang cuma Skor 4).",
    jej: "Jemput bola + komunikasi asertif 2 arah + buang ego sektoral (mengadu ke atasan sebelum dialog = Skor rendah).",
    sos: "Inklusif & adaptif adat lokal, TAPI hukum negara & netralitas ASN selalu menang di atas kebiasaan yang melanggar.",
    tik: "Phishing/.apk → TOLAK + LAPOR TI + INGATKAN GRUP · Rekan gagap TI → AJARI sampai mandiri (bukan dikerjakan terus).",
    prof: "Konflik keluarga → LAPOR & MUNDUR · Atasan vs Aturan → TAAT ATURAN & sampaikan santun secara tertutup.",
    anti: "Jangan diam (pasif) & jangan main hakim sendiri → TEGUR TENANG pakai fakta/aturan + LAPOR jalur resmi jika berulang."
  };

  function mountPedagogi() {
    var les = document.getElementById("lesson");
    if (!les || les.hidden) return;
    nestOrphanStickmen(les);
    var mat = les.querySelector(".subm, .lc.materi");
    if (!mat) return;
    var sid = getActiveSubId();
    var info = INTI[sid];
    if (!info) return;

    // #70: Accurate reading time + question count + difficulty pill
    var h2 = les.querySelector(":scope > h2");
    // v695: Breadcrumb tipis di atas judul bab (Desktop)
    if (h2 && !les.querySelector(".skd-crumb[data-sid='" + sid + "']")) {
      var oldCr = les.querySelector(".skd-crumb");
      if (oldCr) oldCr.remove();
      var grpLbl = /^(nas|int|bela|pancasila|uud|nkri|bti|bhs)$/.test(sid) ? "TWK" : (/^(pel|jej|sos|tik|prof|anti)$/.test(sid) ? "TKP" : "TIU");
      var cr = document.createElement("nav");
      cr.className = "skd-crumb";
      cr.setAttribute("data-sid", sid);
      cr.setAttribute("aria-label", "Breadcrumb");
      cr.innerHTML = '<span>Belajar</span><span>›</span><span>' + grpLbl + '</span><span>›</span><b>' + escHtml((h2.textContent || "").trim()) + '</b>';
      h2.insertAdjacentElement("beforebegin", cr);
    }
    if (h2 && !les.querySelector(".skd-meta-bar[data-sid='" + sid + "']")) {
      var oldM = les.querySelector(".skd-meta-bar");
      if (oldM) oldM.remove();
      var words = (mat.textContent || "").trim().split(/\s+/).filter(Boolean).length;
      var mins = Math.max(2, Math.round(words / 210));
      var qzMap = typeof QZ !== "undefined" ? QZ : window.QZ;
      var qCount = (qzMap && Array.isArray(qzMap[sid])) ? qzMap[sid].length : 0;
      var mb = document.createElement("div");
      mb.className = "skd-meta-bar";
      mb.setAttribute("data-sid", sid);
      mb.innerHTML =
        '<span class="skd-meta-pill">±' + mins + ' menit baca</span>' +
        (qCount ? '<span class="skd-meta-pill">' + qCount + ' soal latihan</span>' : '') +
        '<span class="skd-meta-pill">Level: ' + info.lvl + '</span>';
      h2.insertAdjacentElement("afterend", mb);
    }

    // #56 & #62: Kartu "Inti 60 Detik" + tag Wajib Hafal / Paham Pola + Contoh Soal Narasi (v490)
    if (!mat.querySelector(".skd-inti60[data-sid='" + sid + "']")) {
      var oldI = mat.querySelector(".skd-inti60");
      if (oldI) oldI.remove();
      var card = document.createElement("div");
      card.className = "skd-inti60";
      card.setAttribute("data-sid", sid);
      var tagCls = info.mode === "hafal" ? "is-hafal" : "is-pola";
      var tagLbl = info.mode === "hafal" ? "Perlu Hafalan" : "Paham Pola";
      var isTiuBab = /^(silo|induktif|analitis|hitung|deret|banding|cerita|ctabel|figanalogi|figserial|figmatriks)$/.test(sid);
      var trickLabel = isTiuBab ? "Tips cepat:" : "Cara cepat ingat:";
      var trickHtml = TRICK[sid] ? '<div class="skd-i60-trick"><b>' + trickLabel + '</b> ' + TRICK[sid] + '</div>' : '';
      var exHtml = buildNarrativeExampleHtml(sid);
      var fmtPt = function (p, idx) {
        var s = String(p || "");
        var ci = s.indexOf(":");
        var body = (ci > 0 && ci <= 44 && s.indexOf("<") < 0)
          ? '<strong class="skd-i60-lead">' + s.slice(0, ci) + ':</strong> ' + s.slice(ci + 1).trim()
          : s;
        return '<li><span class="skd-i60-n" aria-hidden="true">' + (idx + 1) + '</span><span class="skd-i60-tx">' + body + '</span></li>';
      };
      card.innerHTML =
        '<div class="skd-inti60-hd">' +
          '<div class="skd-i60-ttl"><b>Inti Bab</b><small>Ringkasan 1 menit</small></div>' +
          '<span class="skd-inti60-tags"><span class="skd-i60-tag ' + tagCls + '">' + tagLbl + '</span></span>' +
        '</div>' +
        '<ol class="skd-i60-list">' + info.pts.map(fmtPt).join("") + '</ol>' +
        trickHtml +
        exHtml;
      var anchor = mat.querySelector(":scope > .sbt, :scope > .mctl, :scope > .skd-ls-wrap");
      if (anchor) anchor.insertAdjacentElement("beforebegin", card);
      else mat.insertAdjacentElement("afterbegin", card);
    }

    // v644: Flashcard Kilat dihapus agar halaman materi lebih bersih & fokus
    var oldFc = mat.querySelector(".skd-fc-wrap");
    if (oldFc) oldFc.remove();

    // v494/v516: Petunjuk 1 baris cara pakai hanya untuk pemula (otomatis hilang bila sudah ada kartu selesai)
    try {
      var hasDoneCard = !!mat.querySelector("details.mc.done");
      var oldHb = mat.querySelector(".skd-how-bar");
      if (hasDoneCard && oldHb) oldHb.remove();
      if (!hasDoneCard && localStorage.getItem("skd-how-off") !== "1" && !mat.querySelector(".skd-how-bar")) {
        var howAnchor = mat.querySelector(":scope > .mctl, :scope > details.mc, :scope > .sgrp");
        if (howAnchor) {
          var hb = document.createElement("div");
          hb.className = "skd-how-bar";
          hb.innerHTML =
            '<span><b>Cara pakai:</b> ketuk judul kartu untuk buka materi, klik <i>Sudah paham</i> bila sudah ngerti, lalu pindah tab di atas untuk topik berikutnya.</span>' +
            '<button type="button" class="skd-how-x" aria-label="Tutup petunjuk">×</button>';
          hb.querySelector(".skd-how-x").onclick = function () {
            try { localStorage.setItem("skd-how-off", "1"); } catch (_) {}
            hb.remove();
          };
          howAnchor.insertAdjacentElement("beforebegin", hb);
        }
      }
    } catch (_) {}

    // #63: Cross-Link Lintas Bab Terkait dihapus di v600 agar halaman materi lebih bersih
    var oldX = mat.querySelector(".skd-xlink");
    if (oldX) oldX.remove();

    // v510: Markah Materi Penting (#SV-TDPX)
    mountMaterialMarks(mat, sid);
    // v663: Pastikan semua kartu materi punya kotak Analogi bahasa sehari-hari
    ensureCardAnalogies(mat, sid);
    // v694: Tombol bersih Buka Semua / Tutup Semua kartu materi
    if (!mat.querySelector("#skdToggleAllMc") && mat.querySelectorAll("details.mc").length >= 3) {
      var tBtn = document.createElement("button");
      tBtn.type = "button";
      tBtn.id = "skdToggleAllMc";
      tBtn.className = "skd-mk-flt";
      tBtn.style.marginBottom = "10px";
      tBtn.textContent = "Buka Semua Kartu";
      tBtn.onclick = function () {
        var all = mat.querySelectorAll("details.mc");
        var anyClosed = Array.prototype.some.call(all, function (d) { return !d.open; });
        all.forEach(function (d) { d.open = anyClosed; });
        tBtn.textContent = anyClosed ? "Tutup Semua Kartu" : "Buka Semua Kartu";
      };
      var firstCard = mat.querySelector(":scope > .sgrp, :scope > details.mc");
      if (firstCard) mat.insertBefore(tBtn, firstCard);
    }
  }

  var MK_KEY = "skd-mat-marks-v1";
  var mkFilterOn = false;
  function getMarks() {
    try { return JSON.parse(localStorage.getItem(MK_KEY) || "{}") || {}; } catch (e) { return {}; }
  }
  function saveMarks(m) {
    try { localStorage.setItem(MK_KEY, JSON.stringify(m)); } catch (e) {}
  }
  function mountMaterialMarks(mat, sid) {
    if (!mat || !sid) return;
    var cards = mat.querySelectorAll("details.mc");
    if (!cards.length) return;
    var marks = getMarks();
    var count = 0;

    function applyFilter() {
      var curMarks = getMarks();
      var cnt = 0;
      cards.forEach(function (d) {
        var k = d.getAttribute("data-mkk") || "";
        var isOn = !!curMarks[k];
        if (isOn) cnt++;
        var btn = d.querySelector("summary .skd-mk-btn");
        if (btn) {
          btn.classList.toggle("is-on", isOn);
          btn.textContent = isOn ? "★ Penting" : "☆";
          btn.setAttribute("aria-pressed", isOn ? "true" : "false");
        }
        if (mkFilterOn) {
          d.classList.toggle("skd-mk-hide", !isOn);
          if (isOn) d.open = true;
        } else {
          d.classList.remove("skd-mk-hide");
        }
      });
      var flt = mat.querySelector("#skdMkFilter");
      if (cnt === 0) {
        mkFilterOn = false;
        cards.forEach(function (d) { d.classList.remove("skd-mk-hide"); });
        if (flt) flt.remove();
        return;
      }
      if (!flt) {
        flt = document.createElement("button");
        flt.type = "button";
        flt.id = "skdMkFilter";
        flt.className = "skd-mk-flt";
        flt.onclick = function () {
          mkFilterOn = !mkFilterOn;
          applyFilter();
        };
        var anc = mat.querySelector(":scope > .sgrp, :scope > details.mc");
        if (anc) mat.insertBefore(flt, anc);
        else mat.appendChild(flt);
      }
      flt.classList.toggle("is-on", mkFilterOn);
      flt.textContent = mkFilterOn ? ("★ Menampilkan " + cnt + " Materi Penting (Klik untuk semua)") : ("★ Lihat Materi Ditandai (" + cnt + ")");
    }

    cards.forEach(function (d, idx) {
      var sum = d.querySelector(":scope > summary");
      if (!sum) return;
      var rawT = (sum.textContent || "").replace(/★\s*Penting|☆/g, "").replace(/\s+/g, " ").trim().slice(0, 42);
      var key = sid + "|" + (rawT || ("c" + idx));
      d.setAttribute("data-mkk", key);
      if (marks[key]) count++;
      if (!sum.querySelector(".skd-mk-btn")) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "skd-mk-btn" + (marks[key] ? " is-on" : "");
        btn.title = "Tandai kartu materi ini sebagai penting";
        btn.setAttribute("aria-label", "Tandai materi penting");
        btn.textContent = marks[key] ? "★ Penting" : "☆";
        btn.addEventListener("click", function (ev) {
          ev.preventDefault();
          ev.stopPropagation();
          var m = getMarks();
          if (m[key]) delete m[key];
          else m[key] = 1;
          saveMarks(m);
          applyFilter();
          if (typeof window.__skdToast === "function") {
            window.__skdToast(m[key] ? "Materi ditandai sebagai penting (★)" : "Tanda materi dihapus", 1800);
          }
        });
        sum.appendChild(btn);
      }
    });
    if (count > 0 || mat.querySelector("#skdMkFilter")) applyFilter();
  }

  var t = 0;
  function sched() {
    clearTimeout(t);
    t = setTimeout(mountPedagogi, 120);
  }

  function init() {
    sched();
    var les = document.getElementById("lesson");
    if (les) new MutationObserver(sched).observe(les, { childList: true, attributes: true, attributeFilter: ["hidden"] });
    window.addEventListener("skd-lesson-change", sched);
    document.addEventListener("click", function (ev) {
      if (ev.target && ev.target.closest && ev.target.closest("#lesson .sbx-b, #lesson .tabs2 button[data-t='materi']")) {
        setTimeout(sched, 80);
      }
    }, true);

    // v695: Pintasan Ctrl+K untuk langsung fokus ke kotak cari & tombol Back-to-Top halus
    document.addEventListener("keydown", function (ev) {
      if ((ev.ctrlKey || ev.metaKey) && String(ev.key || "").toLowerCase() === "k") {
        var q = document.querySelector("#sbSearch, #gloQ, input[type='search']");
        if (q) {
          ev.preventDefault();
          q.focus();
          q.select && q.select();
        }
      }
    });
    var bt = document.getElementById("skdBackTop");
    if (!bt) {
      bt = document.createElement("button");
      bt.type = "button";
      bt.id = "skdBackTop";
      bt.setAttribute("aria-label", "Kembali ke atas");
      bt.title = "Kembali ke atas";
      bt.textContent = "↑";
      bt.onclick = function () { window.scrollTo({ top: 0, behavior: document.documentElement.classList.contains("skd-lite") ? "auto" : "smooth" }); };
      document.body.appendChild(bt);
      var btRaf = 0;
      window.addEventListener("scroll", function () {
        if (btRaf) return;
        btRaf = requestAnimationFrame(function () {
          btRaf = 0;
          var inCat = !!document.querySelector("#ar.ar-cat, #skdDrillOv:not([hidden])");
          bt.classList.toggle("is-show", !inCat && (window.scrollY || window.pageYOffset || 0) > 520);
        });
      }, { passive: true });
    }

    // v697: Kategori Sidebar Desktop yang bisa dibuka-tutup (Belajar, Dukungan & Info, Pengaturan)
    var SB_CAT_KEY = "skd-sb-cats-v1";
    var sbState = { belajar: true, info: false, set: false };
    try {
      var savedSb = JSON.parse(localStorage.getItem(SB_CAT_KEY) || "null");
      if (savedSb && typeof savedSb === "object") sbState = Object.assign(sbState, savedSb);
    } catch (_) {}
    function classifyNavLi(li) {
      if (!li || li.classList.contains("skd-sb-cat-li")) return null;
      var txt = (li.textContent || "").toLowerCase();
      if (/ruang belajar|arena tryout|progres saya|glosarium|tersimpan|simpan/.test(txt)) return "belajar";
      if (/bagikan|traktir|info\s*&?\s*faq/.test(txt)) return "info";
      return "set";
    }
    function applySidebarCats() {
      var ul = document.querySelector("#nav .nav-list");
      if (!ul) return;
      ul.classList.add("skd-sb-grouped");
      var groups = { belajar: [], info: [], set: [] };
      Array.prototype.slice.call(ul.children).forEach(function (li) {
        var g = classifyNavLi(li);
        if (g && groups[g]) groups[g].push(li);
      });
      var META = [
        { k: "belajar", lbl: "Belajar" },
        { k: "info", lbl: "Dukungan & Info" },
        { k: "set", lbl: "Pengaturan" }
      ];
      META.forEach(function (m) {
        var items = groups[m.k];
        if (!items.length) return;
        var hd = ul.querySelector('.skd-sb-cat-li[data-cat="' + m.k + '"]');
        if (!hd) {
          hd = document.createElement("li");
          hd.className = "skd-sb-cat-li";
          hd.setAttribute("data-cat", m.k);
          hd.innerHTML = '<button type="button" class="skd-sb-cat" aria-expanded="true"><span>' + m.lbl + '</span><i aria-hidden="true">▾</i></button>';
          hd.querySelector("button").onclick = function () {
            sbState[m.k] = !sbState[m.k];
            try { localStorage.setItem(SB_CAT_KEY, JSON.stringify(sbState)); } catch (_) {}
            syncSbVis();
          };
        }
        ul.appendChild(hd);
        items.forEach(function (li) {
          li.setAttribute("data-sb-cat", m.k);
          ul.appendChild(li);
        });
      });
      function syncSbVis() {
        META.forEach(function (m) {
          var open = !!sbState[m.k];
          var hdBtn = ul.querySelector('.skd-sb-cat-li[data-cat="' + m.k + '"] > button');
          if (hdBtn) {
            hdBtn.setAttribute("aria-expanded", open ? "true" : "false");
            hdBtn.classList.toggle("is-closed", !open);
          }
          ul.querySelectorAll('li[data-sb-cat="' + m.k + '"]').forEach(function (li) {
            li.classList.toggle("skd-sb-hide", !open);
          });
        });
      }
      syncSbVis();
    }
    setTimeout(applySidebarCats, 450);
    setTimeout(applySidebarCats, 1400);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
