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
    nas: { mode: "pola", lvl: "HOTS", pts: ["Globalisasi budaya (5 opsi mirip): langkah utama = MENYELEKSI (filter) berdasar karakter & kepribadian bangsa; Hilirisasi SDA (2 syarat): pilih yang jawab tenaga kerja lokal + berkelanjutan sekaligus.", "Jebakan Organisasi BKN: SDI (pedagang Muslim pribumi perkuat posisi dagang) vs SI (lintas profesi); Budi Utomo (pendidikan-budaya) vs Indische Partij (parpol merdeka inklusif); KP I (rintis gagasan) vs KP II (Sumpah Pemuda & Indonesia Raya).", "Bedakan 4 lapis (Cinta rasa, Nasionalisme paham, Patriotisme rela berkorban, Bela Negara aksi nyata) & lawan nasionalisme (Chauvinisme vs Etnosentrisme)."], links: [["bela", "Bela Negara"], ["bti", "Bhinneka Tunggal Ika"]] },
    int: { mode: "pola", lvl: "HOTS", pts: ["Soal 2026 'Kelima pernyataan berikut benar': jangan cari fakta salah! Pilih yang paling langsung mematahkan alasan keliru (pengawas tetap perlu diawasi; uang rakyat wajib tunjang program kerja) atau kewajiban PNS paling spesifik (bocoran soal = rahasia jabatan, bukan opsi umum).", "Bedakan fase 9 Nilai KPK: mengakui salah = Jujur; menindaklanjuti mandat setelah mengakui = Tanggung Jawab; menegakkan aturan meski ditekan = Berani; berkas meragukan milik orang dekat pejabat = verifikasi faktual + berita acara objektif.", "Bedakan 4 Tipikor rawan ketuker: Suap (sepakat di awal), Gratifikasi (tanpa sepakat, lapor maks 30 hari kerja), Pemerasan (memaksa), Benturan Kepentingan (turut serta di proyek/tender kerabat)."], links: [["prof", "TKP Profesionalisme"], ["bela", "Bela Negara"]] },
    bela: { mode: "pola", lvl: "Menengah", pts: ["Dasar hukum: Pasal 27 ayat (3) & Pasal 30 ayat (1) UUD 1945 (hak sekaligus kewajiban).", "ASN bekerja jujur, taat pajak, dan menangkal hoaks termasuk bela negara nonfisik.", "Ancaman Hibrida = gabungan serentak militer + nonmiliter."], links: [["nas", "Nasionalisme"], ["nkri", "NKRI"]] },
    pancasila: { mode: "hafal", lvl: "HOTS", pts: ["Bedakan Kedudukan: Dasar Negara = cita-cita hukum & landasan UU/negara; Ideologi Negara = filter budaya asing & arah pembangunan; Kepribadian = ciri khas bangsa.", "Hierarki Sila: musyawarah (Sila 4) tidak boleh mengintervensi jadwal/durasi ibadah (Sila 1) atau melanggar HAM (Sila 2).", "Batas tajam Sila 2 vs Sila 5: non-diskriminasi/santunan/evakuasi rentan = Sila 2; bagi tugas adil/kewajiban/hargai karya/modal usaha = Sila 5."], links: [["uud", "UUD 1945"], ["bti", "Bhinneka Tunggal Ika"]] },
    uud: { mode: "hafal", lvl: "HOTS", pts: ["Jebakan Soal 1-8 Kewenangan Presiden: Grasi/Rehab pertimbangan MA (bukan DPR!), Amnesti/Abolisi & Duta/Konsul pertimbangan DPR, Presiden tidak ubah UUD (MPR) & tidak uji UU (MK).", "Budaya Demokrasi (demo damai tanpa ganggu ketertiban) = keseimbangan Hak berpendapat (Ps. 28E ayat 3) dan Kewajiban hormati ketertiban (Ps. 28J ayat 1-2).", "Uji UU terhadap UUD → MK (9 hakim: 3 MA, 3 DPR, 3 Presiden); uji bawah UU terhadap UU → MA; Angka wajib: 30 hari (RUU sah / sidang MPR), 60 hari (Wapres), 90 hari (MK)."], links: [["nkri", "NKRI"], ["pancasila", "Pancasila"]] },
    nkri: { mode: "hafal", lvl: "Menengah", pts: ["Ps. 1 ayat (1): bentuk negara Kesatuan, bentuk pemerintahan Republik, sistem Presidensial.", "6 Urusan Absolut Pusat (PO-HAN-KAM-YUS-MON-AG): Polugri, Hankam, Yustisi, Moneter-Fiskal, Agama.", "Deklarasi Djuanda (13 Des 1957) & UNCLOS 1982 menyatukan laut dan pulau (ZEE 200 mil)."], links: [["uud", "UUD 1945"], ["bela", "Bela Negara"]] },
    bti: { mode: "pola", lvl: "HOTS", pts: ["Uji 2 Syarat BKN: merawat kerukunan + tanpa menghapus kekhasan. Coret opsi 'menyeragamkan' (asimilasi paksa), 'membatasi interaksi' (eksklusivisme), dan waspada opsi 'melestarikan budaya' yang baru penuhi 1 sisi.", "4 Prinsip BTI: inklusif/non-sektarian (lokal & pendatang setara), konvergen (cari titik temu, bukan divergen), akulturasi (padu tanpa hilang ciri asli), berasal dari Kitab Sutasoma (Mpu Tantular).", "Asas Kewarganegaraan: Apatride = ortu Ius Soli lahir di Ius Sanguinis; Bipatride = ortu Ius Sanguinis lahir di Ius Soli."], links: [["nas", "Nasionalisme"], ["sos", "TKP Sosial Budaya"]] },
    bhs: { mode: "pola", lvl: "Menengah", pts: ["EYD V: di- dipisah untuk tempat (di kantor), dirangkai untuk pasif (dijual); koma wajib sebelum sedangkan/tetapi/melainkan.", "Kata baku BKN: analisis, risiko, izin, praktik, apotek, karier, sekadar, meterai, kuitansi, mengubah.", "Kalimat efektif: bebas pleonasme, punya S+P jelas (tanpa kata depan di depan subjek), dan paralel."], links: [["induktif", "TIU Penalaran Induktif"], ["int", "TWK Integritas"]] },
    silo: { mode: "pola", lvl: "HOTS", pts: ["Pola sah utama: Modus Ponens (P→Q, P ⊢ Q), Modus Tollens (P→Q, ~Q ⊢ ~P), Rantai (P→Q, Q→R ⊢ P→R).", "HARAM membalik panah (P→Q, Q ⊬ P) atau mengingkari depan (P→Q, ~P ⊬ ~Q).", "Negasi 'Semua A adalah B' = 'Sebagian/Ada A bukan B'."], links: [["analitis", "TIU Penalaran Analitis"], ["induktif", "TIU Induktif"]] },
    induktif: { mode: "pola", lvl: "Menengah", pts: ["Analogi verbal: buat 1 jembatan kalimat ketat dan pastikan arah hubungannya persis sama.", "Sampel kecil hanya menopang kesimpulan 'cenderung / kemungkinan', coret kata mutlak.", "Korelasi (naik bareng) belum tentu sebab-akibat."], links: [["silo", "TIU Silogisme"], ["bhs", "TWK Bahasa Indonesia"]] },
    analitis: { mode: "pola", lvl: "HOTS", pts: ["Tulis dulu syarat paling pasti (jangkar) sebelum menggabungkan blok berdampingan.", "Meja bundar: kunci 1 orang di jam 12, cek arah kiri-kanan menghadap pusat meja.", "Eliminasi opsi yang melanggar 1 syarat saja untuk hemat 50% waktu."], links: [["silo", "TIU Silogisme"], ["ctabel", "TIU Cerita Tabel"]] },
    hitung: { mode: "pola", lvl: "Menengah", pts: ["Hafalkan pecahan istimewa: 1/8=12,5%, 3/8=37,5%, 5/8=62,5%, 1/6=16,67%, 1/7=14,29%.", "Angka tahun besar (2026) pasti pakai identitas a²-b² atau a³-b³.", "Pakai taksir cepat jika opsi berjauhan, atau cek digit akhir jika satuan opsi berbeda semua."], links: [["banding", "TIU P vs Q"], ["cerita", "TIU Soal Cerita"]] },
    deret: { mode: "pola", lvl: "Menengah", pts: ["Cek berurutan: beda tetap → bertingkat 2 → larik loncat 2/3 → Fibonacci → kuadrat/kubik geser.", "Deret panjang (8-12 suku) naik-turun hampir pasti larik loncat 2 atau loncat 3.", "Deret huruf: ubah ke angka pakai patokan EJOTY (5-10-15-20-25)."], links: [["hitung", "TIU Berhitung"], ["figserial", "TIU Figural Serial"]] },
    banding: { mode: "pola", lvl: "HOTS", pts: ["Cek tanda +/- dulu sebelum menghitung; eliminasi faktor positif yang sama.", "Uji 4 angka sakti untuk variabel bebas: -2, -1/2, 1/2, 2.", "Waspada 0 < x < 1 (x² makin kecil) dan x² = 9 (x bisa +3 atau -3)."], links: [["hitung", "TIU Berhitung"], ["cerita", "TIU Soal Cerita"]] },
    cerita: { mode: "pola", lvl: "HOTS", pts: ["Proyek 3 variabel: (P₁ × H₁) / T₁ = (P₂ × H₂) / T₂.", "Diskon ganda a% + b% = a + b - (a×b)/100; naik x% lalu turun x% selalu turun (x²/100)%.", "Samakan seluruh satuan di baris pertama dan cek ulang kalimat tanya terakhir."], links: [["ctabel", "TIU Cerita Tabel"], ["banding", "TIU P vs Q"]] },
    ctabel: { mode: "pola", lvl: "HOTS", pts: ["Baca kalimat tanya DULU sebelum membaca isi tabel agar fokus ke kolom relevan.", "Cek keterangan satuan di judul (ribuan/jutaan/ton/kuintal).", "Persen kenaikan = (Baru - Lama) / Lama × 100% (penyebut wajib nilai awal)."], links: [["cerita", "TIU Soal Cerita"], ["hitung", "TIU Berhitung"]] },
    figanalogi: { mode: "pola", lvl: "Menengah", pts: ["Ketidaksamaan: bedakan gambar hasil ROTASI (diputar) vs PENCERMINAN (dibalik kiri-kanan).", "Kubus 3D: dua sisi terpisah 1 petak lurus pasti berhadapan dan tidak bisa terlihat bersamaan.", "Lacak 1 elemen kecil dulu untuk cepat eliminasi 3 opsi salah."], links: [["figserial", "TIU Figural Serial"], ["figmatriks", "TIU Matriks 3x3"]] },
    figserial: { mode: "pola", lvl: "HOTS", pts: ["Cek 6 perubahan berurutan: rotasi, pencerminan, geser posisi, jumlah sisi/titik, warna, dan 2 elemen independen.", "Hitung sudut rotasi tiap langkah (45° / 90° / 135° CW atau CCW).", "Pola 2 elemen: pisahkan pergerakan bentuk luar dan titik dalam."], links: [["figmatriks", "TIU Matriks 3x3"], ["figanalogi", "TIU Figural Analogi"]] },
    figmatriks: { mode: "pola", lvl: "HOTS", pts: ["Pastikan aturan baris 1 dan baris 2 identik sebelum diterapkan ke baris 3.", "Cek operasi penggabungan/XOR (elemen sama hilang, elemen beda bertahan).", "Cek distribusi Sudoku: setiap baris/kolom memuat 3 bentuk & 3 arah tepat sekali."], links: [["figserial", "TIU Figural Serial"], ["figanalogi", "TIU Figural Analogi"]] },
    pel: { mode: "pola", lvl: "Menengah", pts: ["Skor 5 = empatik + solusi konkret + jaga antrean lain + sesuai SOP.", "Prioritaskan kelompok rentan (lansia, disabilitas, ibu hamil) tanpa melanggar prosedur.", "Jangan berhenti di 'minta maaf sopan' (itu biasanya hanya Skor 4)."], links: [["tik", "TKP TIK"], ["prof", "TKP Profesionalisme"]] },
    jej: { mode: "pola", lvl: "Menengah", pts: ["Buang ego sektoral; jemput bola tanyakan kendala mitra dan sepakati solusi bersama.", "Komunikasi asertif dua arah mengalahkan surat pengingat pasif (Skor 4).", "Jaga hubungan kerja tetap profesional meski ada perbedaan pendapat."], links: [["sos", "TKP Sosial Budaya"], ["pel", "TKP Pelayanan Publik"]] },
    sos: { mode: "pola", lvl: "Menengah", pts: ["Aktif beradaptasi dengan adat/bahasa lokal di penempatan baru.", "Hormati keberagaman tanpa mengorbankan netralitas ASN dan aturan dinas.", "Bersikap inklusif dan adil lintas latar belakang budaya/agama."], links: [["bti", "TWK Bhinneka"], ["anti", "TKP Anti Radikalisme"]] },
    tik: { mode: "pola", lvl: "Menengah", pts: ["Tolak klik tautan/.apk mencurigakan, lapor tim TI, dan ingatkan grup agar aman bersama.", "Ajari rekan senior memakai aplikasi baru sampai mandiri (bukan mengerjakan terus-menerus).", "Boleh pakai AI untuk efisiensi, tapi dilarang unggah data rahasia/pribadi warga."], links: [["pel", "TKP Pelayanan Publik"], ["prof", "TKP Profesionalisme"]] },
    prof: { mode: "pola", lvl: "HOTS", pts: ["Ada konflik kepentingan keluarga/kerabat → lapor atasan dan mundur dari tim penilai.", "Atasan vs aturan → tetap taat aturan, sampaikan risiko secara santun & tertutup.", "Jaga netralitas penuh di medsos dan selesaikan tenggat berdasar prioritas."], links: [["int", "TWK Integritas"], ["pel", "TKP Pelayanan Publik"]] },
    anti: { mode: "pola", lvl: "HOTS", pts: ["Jangan diam pasif dan jangan main hakim sendiri saat muncul ujaran intoleran/hoaks SARA.", "Skor 5 = ingatkan tenang berbasis fakta/aturan ASN + lapor kanal resmi jika berlanjut.", "Jaga ruang kerja tetap kondusif dan setia pada Pancasila & NKRI."], links: [["nas", "TWK Nasionalisme"], ["sos", "TKP Sosial Budaya"]] }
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
    t = setTimeout(mountPedagogi, 90);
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
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
