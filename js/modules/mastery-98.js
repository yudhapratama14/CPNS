/* ==========================================================================
   Saku CPNS — Mastery Pack (Target Konten 9,8/10)
   Menambahkan kartu '3 Hal Wajib Ingat + Jebakan #1' seragam di 25/25 materi
   TWK (8) + TIU (11) + TKP (6) sesuai Kepmen PANRB 674/2026.
   Plus tabel kilat Pecahan Istimewa & Aljabar di TIU hitung.
   ========================================================================== */
(function () {
  "use strict";
  try {
    if (typeof MATERI === "undefined") return;

    var PACK = {
      /* ==================== TWK (8) ==================== */
      nas: {
        pts: [
          "Nasionalisme sipil Indonesia bersifat <b>terbuka &amp; inklusif</b>, bukan merendahkan bangsa lain.",
          "<b>Trigatra (3 alamiah):</b> Geografi, Demografi, SKA. <b>Pancagatra (5 sosial):</b> Ipereksoshankam.",
          "UU 24/2009: Bahasa Indonesia utama di ruang publik, aksara lokal &amp; asing sebagai pendamping."
        ],
        trap: "Menyamakan patriotisme dengan <i>chauvinisme</i> atau mendukung larangan warga luar daerah bekerja/berdagang."
      },
      int: {
        pts: [
          "<b>Suap</b> = ada deal timbal balik · <b>Gratifikasi</b> = terkait jabatan tanpa deal awal · <b>Pemerasan</b> = pejabat memaksa.",
          "Gratifikasi terkait jabatan wajib dilaporkan ke KPK maksimal <b>30 hari kerja</b> (Pasal 12C UU 20/2001).",
          "<b>9 Nilai KPK:</b> Ju-Pe-Man-Di-Ta-Ke-Seder-Be-Ad (Jujur, Peduli, Mandiri, Disiplin, Tanggung jawab, Kerja keras, Sederhana, Berani, Adil)."
        ],
        trap: "Menganggap hadiah <i>'setelah kontrak selesai'</i> atau <i>'diberikan ke panti tanpa lapor'</i> otomatis bebas gratifikasi."
      },
      bela: {
        pts: [
          "Pasal 9(2) UU 3/2002: <b>4 jalur resmi</b> — PKn, Latsarmil, prajurit TNI, dan pengabdian sesuai profesi.",
          "UU 23/2019 menekankan bela negara <b>nonfisik</b> (literasi digital, lawan hoaks, layanan publik jujur).",
          "Dasar konstitusi: <b>Pasal 27 ayat (3)</b> dan <b>Pasal 30 ayat (1)</b> UUD NRI 1945."
        ],
        trap: "Aksi <i>sweeping</i> pribadi atau membalas provokasi dengan emosi bukan bela negara, melainkan melanggar hukum."
      },
      pancasila: {
        pts: [
          "<b>Pasal 2 UU 12/2011:</b> Pancasila adalah sumber dari segala sumber hukum negara.",
          "Pembeda cepat: <b>Sila 2</b> (empati/HAM) · <b>Sila 3</b> (persatuan) · <b>Sila 4</b> (musyawarah) · <b>Sila 5</b> (gaji layak/BPJS/keadilan sistem).",
          "Bulu Garuda Pancasila: <b>17</b> sayap · <b>8</b> ekor · <b>19</b> pangkal ekor · <b>45</b> leher (Pasal 36A UUD 1945)."
        ],
        trap: "Menjawab Sila 2 untuk semua kebaikan — kalau menyangkut keadilan upah, subsidi, atau hak pekerja, jawab <b>Sila 5</b>!"
      },
      uud: {
        pts: [
          "Pasca-amandemen (1999–2002), <b>tidak ada lembaga tertinggi negara</b>; semua lembaga berkedudukan sejajar.",
          "<b>MK (Pasal 24C):</b> uji UU → UUD. <b>MA (Pasal 24A):</b> uji peraturan di bawah UU → UU.",
          "<b>Perppu ditolak DPR</b> wajib dicabut (Pasal 22). <b>RUU tak disahkan 30 hari</b> otomatis sah (Pasal 20 ayat 5)."
        ],
        trap: "Menukar aturan 30 hari RUU ke Perppu, atau menukar wewenang uji materi MK dengan MA."
      },
      nkri: {
        pts: [
          "<b>Desentralisasi</b> = daerah otonom · <b>Dekonsentrasi</b> = gubernur wakil pusat · <b>Tugas pembantuan</b> = penugasan + biaya pusat.",
          "<b>6 urusan absolut pusat (UU 23/2014):</b> Pollu, Pertahanan, Keamanan, Yustisi, Moneter/Fiskal, Agama.",
          "<b>Hierarki UU 12/2011 Pasal 7(1):</b> UUD 1945 → TAP MPR → UU/Perppu (setara) → PP → Perpres → Perda Prov → Perda Kab/Kota."
        ],
        trap: "Mengira TAP MPR sudah dihapus dari hierarki atau mengira Perppu berada di bawah UU."
      },
      bti: {
        pts: [
          "<i>Tan Hana Dharma Mangrwa</i> (Kitab Sutasoma, Mpu Tantular) = tidak ada kebenaran yang mendua.",
          "Pasal keberagaman: <b>18B(2)</b> masyarakat hukum adat · <b>28I(3)</b> identitas budaya · <b>29(2)</b> kebebasan beragama.",
          "Jembatan keledai <b>Be-Ba-La-La:</b> 35 Bendera · 36 Bahasa · 36A Lambang · 36B Lagu."
        ],
        trap: "Membenarkan voting mayoritas warga untuk menolak hak beragama/berbudaya kelompok minoritas yang sudah lengkap izin sah."
      },
      bhs: {
        pts: [
          "Kalimat efektif wajib punya <b>Subjek + Predikat jelas</b> tanpa kata depan (<i>Bagi/Untuk/Dalam</i>) di awal subjek.",
          "<b>EYD V:</b> <i>pascasarjana</i> (serangkai), <i>bertanggung jawab</i> (pisah tanpa konfiks), <i>di luar / di dalam</i> (pisah untuk tempat).",
          "Paragraf <b>deduktif</b> = ide pokok di awal; <b>induktif</b> = ide pokok di akhir."
        ],
        trap: "Pleonasme (<i>para hadirin sekalian</i>), kata mubazir (<i>membahas mengenai</i>), dan konjungsi ganda (<i>walaupun..., namun...</i>)."
      },

      /* ==================== TIU (11) ==================== */
      silo: {
        pts: [
          "<b>Modus Tollens:</b> P → Q, ternyata ¬Q, maka pasti <b>¬P</b>.",
          "<b>De Morgan:</b> ¬(P ∧ Q) = <b>¬P ∨ ¬Q</b> · ¬(P ∨ Q) = <b>¬P ∧ ¬Q</b>.",
          "<b>Kuantor:</b> <i>Semua + Sebagian</i> hanya bisa disimpulkan <b>Sebagian</b> (bukan Semua!)."
        ],
        trap: "Menyimpulkan <i>'Jika P maka Q, ternyata Q, maka P'</i> — itu <b>sesat pikir</b>!"
      },
      analitis: {
        pts: [
          "Selalu gambar <b>slot kosong</b> <code>[1][2][3][4][5][6]</code> sebelum menganalisis syarat.",
          "<b>Meja bundar 6 kursi:</b> 2 pasang diketahui → pasang ke-3 otomatis berhadapan.",
          "Masukkan syarat yang <b>paling kaku</b> dulu (tepat di ujung / berhadapan / berjarak tepat k)."
        ],
        trap: "Menjawab langsung di kepala tanpa coretan — rawan tertukar arah kiri/kanan dan syarat <i>'tidak bersebelahan'</i>."
      },
      induktif: {
        pts: [
          "Buat <b>1 kalimat jembatan arah tetap</b> pada analogi kata (A → B wajib sama urutan C → D).",
          "Jika premis berbunyi <i>'sebagian / umumnya'</i>, hindari opsi bermakna mutlak (<i>semua / pasti / selalu</i>).",
          "Simpulan terkuat adalah yang <b>paling dekat dengan data premis</b> tanpa asumsi baru."
        ],
        trap: "Memilih opsi yang terdengar bijak secara moral padahal tidak didukung premis."
      },
      hitung: {
        pts: [
          "<b>Identitas sakti:</b> <code>a² − b² = (a+b)(a−b)</code> dan <code>(a+b)² − (a−b)² = 4ab</code>.",
          "<b>Diskon bertingkat:</b> 20% lalu 10% = <code>0,8 × 0,9 = 0,72</code> (total diskon <b>28%</b>, bukan 30%).",
          "<b>Pecahan istimewa:</b> 1/8 = 12,5% · 1/6 ≈ 16,7% · 1/4 = 25% · 1/3 ≈ 33,3% · 3/8 = 37,5% · 5/8 = 62,5%."
        ],
        trap: "Menjumlahkan persen diskon beruntun secara langsung atau mengkuadratkan angka ratusan manual."
      },
      deret: {
        pts: [
          "Naik–turun / melompat tidak rapi → langsung cek <b>loncat 1 atau loncat 2</b>.",
          "Selisih pertama tidak konstan → tulis baris <b>selisih bertingkat ke-2</b>.",
          "Lonjakan sangat cepat → cek pola <b>kali, kuadrat (n² ± k), kubik (n³ ± k), atau Fibonacci</b>."
        ],
        trap: "Berhenti mengecek setelah 2 suku — selalu uji minimal <b>3 lompatan berturut-turut</b>."
      },
      banding: {
        pts: [
          "<b>Senilai</b> (A↑ B↑): kali silang. <b>Berbalik nilai</b> (A↑ B↓): kali lurus.",
          "Untuk soal <b>P vs Q</b> dengan <i>x real</i>, uji 4 angka: <b>-2 · 0 · 1/2 · 2</b>.",
          "Jika dua nilai uji menghasilkan kesimpulan berbeda → jawab <b>Tidak dapat ditentukan</b>."
        ],
        trap: "Menganggap <i>x</i> selalu bilangan bulat positif padahal soal tidak membatasinya."
      },
      cerita: {
        pts: [
          "<b>JKW:</b> Jarak = Kecepatan × Waktu. Saat <b>saling menyusul:</b> t = ΔJarak / (v₂ − v₁).",
          "<b>Pekerja &amp; waktu:</b> selalu berbalik nilai — bedakan pertanyaan <i>'total pekerja'</i> vs <i>'tambahan pekerja'</i>!",
          "<b>Umur:</b> <i>n tahun lagi</i> wajib menambahkan <b>+n ke SEMUA orang</b> yang dijumlahkan."
        ],
        trap: "Lupa mengurangi pekerja awal saat soal menanyakan <i>'tambahan pekerja'</i>."
      },
      ctabel: {
        pts: [
          "<b>Persen kilat:</b> 10% (geser 1 koma) · 5% (½ dari 10%) · 1% (geser 2 koma).",
          "<b>Persentase perubahan:</b> <code>(Baru − Lama) / Lama × 100%</code> — pembagi wajib <b>Lama</b>!",
          "<b>Kecukupan data:</b> uji (1) saja → <b>lupakan (1)</b> lalu uji (2) saja → baru gabungkan."
        ],
        trap: "Membagi selisih dengan angka <i>Baru</i> saat menghitung persentase kenaikan/penurunan."
      },
      figanalogi: {
        pts: [
          "Cek berurutan: <b>Bentuk/sisi → Rotasi vs Cermin → Arsiran → Jumlah titik/garis</b>.",
          "<b>Rotasi</b> mempertahankan arah putaran (jarum jam); <b>pencerminan</b> membalik kiri ↔ kanan.",
          "Kunci 1 titik/pojok patokan dulu untuk langsung mengeliminasi 2–3 opsi."
        ],
        trap: "Mengira bangun yang dicerminkan adalah hasil rotasi — cek orientasi panah/sudut asimetris!"
      },
      figserial: {
        pts: [
          "Pisahkan setiap elemen: panah, titik, dan arsiran sering punya <b>kecepatan langkah berbeda</b>.",
          "Hitung pergeseran modular (mis. 4 posisi → tiap kelipatan 4 kembali ke awal).",
          "Perhatikan perubahan ganjil–genap (mis. langkah genap dicerminkan, ganjil diputar)."
        ],
        trap: "Hanya melacak 1 objek paling besar lalu melewatkan titik kecil yang berpindah berlawanan arah."
      },
      figmatriks: {
        pts: [
          "Uji <b>per baris (kiri→kanan)</b> dan <b>per kolom (atas→bawah)</b>.",
          "Cek 3 operasi klasik matriks 3×3: <b>penjumlahan elemen, irisan (AND), atau beda simetris (XOR)</b>.",
          "Hitung jumlah sisi/garis/arsiran per kotak — sering kali total tiap baris sama!"
        ],
        trap: "Mengabaikan pola XOR (garis yang muncul di kotak 1 &amp; 2 justru <i>hilang</i> di kotak 3)."
      },

      /* ==================== TKP (6) ==================== */
      pel: {
        pts: [
          "Skor 5 = <b>solutif + empatik + ramah + tetap patuh SOP</b>.",
          "Saat sistem gangguan: tetap tenang, minta maaf, jelaskan kendala, beri <b>estimasi waktu jelas</b>.",
          "Kelompok rentan (lansia/disabilitas) dibantu cepat tanpa mengorbankan antrean lain."
        ],
        trap: "Melanggar syarat berkas/SOP atas nama kasihan (skor rendah karena tidak akuntabel)."
      },
      jej: {
        pts: [
          "Skor 5 = <b>komunikasi asertif + koordinasi lintas unit/pimpinan + tenggat jelas</b>.",
          "Jika ada konflik mitra/vendor: tetap netral &amp; jadikan <b>dokumen kontrak resmi</b> sebagai acuan.",
          "Berbagi peran secara adil agar semua anggota merasa memiliki hasil kerja tim."
        ],
        trap: "<i>'Mengerjakan semua tugas anggota sendiri'</i> terlihat rajin tapi skor jejaringnya tidak maksimal."
      },
      sos: {
        pts: [
          "Skor 5 = <b>adaptif budaya lokal + menghormati perbedaan + tetap jaga layanan publik</b>.",
          "Saat konflik warga: dengarkan kedua pihak &amp; cari titik temu berbasis <b>data objektif</b>.",
          "Toleransi ibadah dilakukan dengan mengatur pergantian tugas tanpa mengganggu layanan."
        ],
        trap: "Menuruti suara terbanyak/paling keras tanpa mempertimbangkan keadilan &amp; hak minoritas."
      },
      tik: {
        pts: [
          "Skor 5 = <b>adopsi teknologi aman + bimbing rekan + lindungi data rahasia (UU PDP 27/2022)</b>.",
          "Ada phishing/email aneh: <b>verifikasi lewat kanal resmi + lapor tim TI</b> agar semua aman.",
          "Gunakan AI/otomasi untuk efisiensi draf tanpa mengunggah NIK/data rahasia warga."
        ],
        trap: "<i>'Hapus email phishing diam-diam'</i> hanya skor 3–4 karena tidak melindungi rekan lain."
      },
      prof: {
        pts: [
          "Selaras <b>Core Values BerAKHLAK</b> (UU 20/2023): Bangga Melayani Bangsa.",
          "Saat beban tugas bentrok: <b>konfirmasi prioritas ke atasan + beri estimasi realistis</b>.",
          "Jika ada salah di laporan terkirim: segera akui, lapor, dan kirim revisi akurat."
        ],
        trap: "Menyembunyikan kesalahan kecil atau mengubah file diam-diam tanpa melapor."
      },
      anti: {
        pts: [
          "ASN wajib setia pada <b>Pancasila, UUD 1945, NKRI, dan Bhinneka Tunggal Ika</b>.",
          "Menghadapi ujaran kebencian/radikalisme: <b>jangan menyulut, jangan diam → tegur santun &amp; lapor jalur resmi</b>.",
          "Jaga netralitas ASN di media sosial dan lingkungan masyarakat."
        ],
        trap: "Membalas dengan emosi/hinaan serupa atau sekadar keluar grup tanpa melapor."
      }
    };

    Object.keys(PACK).forEach(function (id) {
      if (typeof MATERI[id] !== "string") return;
      if (MATERI[id].indexOf("m98-card") >= 0) return;
      var p = PACK[id];
      var html =
        '<h4>3 hal wajib ingat dan jebakan nomor 1</h4>' +
        '<div class="mc-cx m98-card" style="margin:14px 0;padding:15px 16px;border-radius:18px;background:#FFFEFA;border:1.5px solid rgba(16,44,82,.14);box-shadow:0 8px 22px -14px rgba(16,44,82,.2);color:#0F172A">' +
        '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">' +
        '<span style="padding:3px 10px;border-radius:999px;background:#102C52;color:#FDE68A;font-size:10.5px;font-weight:800;letter-spacing:.04em">HAFALAN H-1</span>' +
        '<b style="font-size:14.5px;color:#102C52">3 Hal Wajib Ingat Sebelum Ujian</b>' +
        '</div>' +
        '<ol style="margin:6px 0 10px;padding-left:20px;font-size:13.5px;line-height:1.65;color:#1E293B">' +
        p.pts.map(function (x) { return '<li style="margin:4px 0">' + x + '</li>'; }).join("") +
        '</ol>' +
        '<div style="padding:9px 12px;border-radius:11px;background:#FEF2F2;border-left:3.5px solid #DC2626;font-size:12.8px;line-height:1.5;color:#7F1D1D">' +
        '<b>⚠ Jebakan #1:</b> ' + p.trap +
        '</div></div>';
      MATERI[id] += html;
      if (typeof OUTLINE !== "undefined" && Array.isArray(OUTLINE[id])) {
        OUTLINE[id].push({ g: "Ringkasan H-1", i: [{ t: "3 hal wajib ingat dan jebakan nomor 1" }] });
      }
    });

    /* ---- Upgrade desain blok 'Tujuan materi (Kepmen PANRB 674/2026)' + Stikman & Coretan KHUSUS PER BAB ---- */
    var TUJ_MAP = {
      nas: {
        tag: "Cinta tanah air inklusif — utamakan kepentingan bangsa tanpa merendahkan siapa pun!",
        svg: '<svg viewBox="0 0 116 96" width="106" height="88" fill="none">' +
          '<path d="M10 84 Q56 76 106 84" stroke="#E69725" stroke-width="2.6" stroke-linecap="round"/>' +
          '<circle cx="34" cy="36" r="8.5" fill="#E0F2FE" stroke="#102C52" stroke-width="2.2"/>' +
          '<circle cx="31.5" cy="34.5" r="1.1" fill="#102C52"/><circle cx="36.5" cy="34.5" r="1.1" fill="#102C52"/>' +
          '<path d="M31.5 39 Q34 41.5 36.5 39" stroke="#102C52" stroke-width="1.6" stroke-linecap="round"/>' +
          '<path d="M34 45 L34 64 M34 52 L54 44 M34 52 L22 59 M34 64 L25 81 M34 64 L43 81" stroke="#102C52" stroke-width="2.4" stroke-linecap="round"/>' +
          '<line x1="56" y1="18" x2="56" y2="80" stroke="#102C52" stroke-width="2.6" stroke-linecap="round"/>' +
          '<path d="M57 20 Q76 15 96 22 L96 33 Q76 26 57 31 Z" fill="#DC2626" stroke="#102C52" stroke-width="1.6"/>' +
          '<path d="M57 31 Q76 26 96 33 L96 44 Q76 37 57 42 Z" fill="#FFFFFF" stroke="#102C52" stroke-width="1.6"/>' +
          '</svg>'
      },
      int: {
        tag: "Jujur, konsisten, dan berani tolak gratifikasi meski nggak ada yang lihat!",
        svg: '<svg viewBox="0 0 116 96" width="106" height="88" fill="none">' +
          '<path d="M10 84 Q58 80 106 84" stroke="#E69725" stroke-width="2.4" stroke-linecap="round"/>' +
          '<circle cx="32" cy="32" r="8.5" fill="#E0F2FE" stroke="#102C52" stroke-width="2.2"/>' +
          '<circle cx="29.5" cy="30.5" r="1.1" fill="#102C52"/><circle cx="34.5" cy="30.5" r="1.1" fill="#102C52"/>' +
          '<path d="M29 35.5 L35 35.5" stroke="#102C52" stroke-width="1.6" stroke-linecap="round"/>' +
          '<path d="M32 41 L32 62 M32 49 L56 46 M32 49 L20 57 M32 62 L23 80 M32 62 L41 80" stroke="#102C52" stroke-width="2.4" stroke-linecap="round"/>' +
          '<rect x="66" y="34" width="32" height="22" rx="4" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>' +
          '<path d="M66 36 L82 47 L98 36" stroke="#D97706" stroke-width="1.8"/>' +
          '<circle cx="82" cy="45" r="16" stroke="#DC2626" stroke-width="2.6" stroke-dasharray="3 2"/>' +
          '<path d="M72 35 L92 55 M92 35 L72 55" stroke="#DC2626" stroke-width="2.6" stroke-linecap="round"/>' +
          '</svg>'
      },
      bela: {
        tag: "Siap jaga kedaulatan NKRI — lewat profesi, hukum, dan ruang digital!",
        svg: '<svg viewBox="0 0 116 96" width="106" height="88" fill="none">' +
          '<path d="M10 84 Q58 80 106 84" stroke="#E69725" stroke-width="2.4" stroke-linecap="round"/>' +
          '<circle cx="34" cy="32" r="8.5" fill="#E0F2FE" stroke="#102C52" stroke-width="2.2"/>' +
          '<circle cx="31.5" cy="30.5" r="1.1" fill="#102C52"/><circle cx="36.5" cy="30.5" r="1.1" fill="#102C52"/>' +
          '<path d="M31.5 35 Q34 37.5 36.5 35" stroke="#102C52" stroke-width="1.6" stroke-linecap="round"/>' +
          '<path d="M34 41 L34 62 M34 49 L54 49 M34 49 L22 57 M34 62 L25 80 M34 62 L43 80" stroke="#102C52" stroke-width="2.4" stroke-linecap="round"/>' +
          '<path d="M62 24 L82 18 L102 24 L100 50 Q82 68 82 68 Q82 68 64 50 Z" fill="#FEF2F2" stroke="#102C52" stroke-width="2.2"/>' +
          '<path d="M63 26 L82 20 L101 26 L100 42 L64 42 Z" fill="#DC2626" opacity=".88"/>' +
          '<path d="M74 44 L80 50 L91 37" stroke="#0F766E" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
          '</svg>'
      },
      pancasila: {
        tag: "Pahami pengamalan 5 Sila sebagai dasar negara dan sumber segala sumber hukum!",
        svg: '<svg viewBox="0 0 116 96" width="106" height="88" fill="none">' +
          '<path d="M10 84 Q58 80 106 84" stroke="#E69725" stroke-width="2.4" stroke-linecap="round"/>' +
          '<circle cx="30" cy="34" r="8" fill="#E0F2FE" stroke="#102C52" stroke-width="2.2"/>' +
          '<path d="M30 42 L30 63 M30 50 L44 36 M30 50 L20 58 M30 63 L22 80 M30 63 L38 80" stroke="#102C52" stroke-width="2.3" stroke-linecap="round"/>' +
          '<path d="M62 20 L84 14 L104 20 L102 52 Q84 72 84 72 Q84 72 64 52 Z" fill="#FFFBEB" stroke="#D97706" stroke-width="2.2"/>' +
          '<polygon points="84,28 87,37 96,37 89,42 91,51 84,46 77,51 79,42 72,37 81,37" fill="#F59E0B" stroke="#92400E" stroke-width="1.3"/>' +
          '<text x="84" y="64" text-anchor="middle" font-size="9" font-weight="800" fill="#102C52">5 SILA</text>' +
          '</svg>'
      },
      uud: {
        tag: "Kuasai pasal kunci UUD 1945, Perppu, dan pembagian wewenang lembaga negara!",
        svg: '<svg viewBox="0 0 116 96" width="106" height="88" fill="none">' +
          '<path d="M10 84 Q58 80 106 84" stroke="#E69725" stroke-width="2.4" stroke-linecap="round"/>' +
          '<circle cx="30" cy="34" r="8" fill="#E0F2FE" stroke="#102C52" stroke-width="2.2"/>' +
          '<path d="M30 42 L30 63 M30 50 L48 48 M30 50 L20 58 M30 63 L22 80 M30 63 L38 80" stroke="#102C52" stroke-width="2.3" stroke-linecap="round"/>' +
          '<rect x="54" y="22" width="46" height="50" rx="6" fill="#FFFFFF" stroke="#102C52" stroke-width="2.2"/>' +
          '<path d="M62 34 H92 M62 43 H88 M62 52 H84" stroke="#0F766E" stroke-width="2.2" stroke-linecap="round"/>' +
          '<text x="77" y="66" text-anchor="middle" font-size="9" font-weight="800" fill="#102C52">UUD 45</text>' +
          '</svg>'
      },
      nkri: {
        tag: "Bedakan otonomi daerah, 6 urusan absolut pusat, dan hierarki perundang-undangan!",
        svg: '<svg viewBox="0 0 116 96" width="106" height="88" fill="none">' +
          '<path d="M10 84 Q58 80 106 84" stroke="#E69725" stroke-width="2.4" stroke-linecap="round"/>' +
          '<circle cx="30" cy="36" r="7.5" fill="#E0F2FE" stroke="#102C52" stroke-width="2.1"/>' +
          '<path d="M30 44 L30 64 M30 52 L48 54 M30 52 L20 58 M30 64 L22 80 M30 64 L38 80" stroke="#102C52" stroke-width="2.2" stroke-linecap="round"/>' +
          '<circle cx="84" cy="36" r="7.5" fill="#FEF3C7" stroke="#102C52" stroke-width="2.1"/>' +
          '<path d="M84 44 L84 64 M84 52 L66 54 M84 52 L94 58 M84 64 L76 80 M84 64 L92 80" stroke="#102C52" stroke-width="2.2" stroke-linecap="round"/>' +
          '<path d="M48 54 L66 54" stroke="#0F766E" stroke-width="3" stroke-linecap="round"/>' +
          '<rect x="42" y="16" width="32" height="16" rx="8" fill="#102C52"/><text x="58" y="27" text-anchor="middle" font-size="8.5" font-weight="800" fill="#FDE68A">NKRI</text>' +
          '</svg>'
      },
      bti: {
        tag: "Berbeda suku, budaya, dan agama tetap satu — adil tanpa diskriminasi!",
        svg: '<svg viewBox="0 0 116 96" width="106" height="88" fill="none">' +
          '<path d="M10 84 Q58 80 106 84" stroke="#E69725" stroke-width="2.4" stroke-linecap="round"/>' +
          '<circle cx="28" cy="36" r="7" fill="#FEE2E2" stroke="#102C52" stroke-width="2"/>' +
          '<circle cx="58" cy="30" r="7.5" fill="#FEF3C7" stroke="#102C52" stroke-width="2"/>' +
          '<circle cx="88" cy="36" r="7" fill="#DCFCE7" stroke="#102C52" stroke-width="2"/>' +
          '<path d="M28 43 L28 63 M28 52 L44 48 M28 63 L21 79 M28 63 L35 79" stroke="#102C52" stroke-width="2.1" stroke-linecap="round"/>' +
          '<path d="M58 38 L58 61 M44 48 L72 48 M58 61 L50 79 M58 61 L66 79" stroke="#102C52" stroke-width="2.2" stroke-linecap="round"/>' +
          '<path d="M88 43 L88 63 M88 52 L72 48 M88 63 L81 79 M88 63 L95 79" stroke="#102C52" stroke-width="2.1" stroke-linecap="round"/>' +
          '<path d="M44 20 Q58 10 72 20" stroke="#D97706" stroke-width="2" stroke-dasharray="3 2" stroke-linecap="round"/>' +
          '</svg>'
      },
      bhs: {
        tag: "Cermat cek kalimat efektif S-P, EYD V, ide pokok, dan buang kata mubazir!",
        svg: '<svg viewBox="0 0 116 96" width="106" height="88" fill="none">' +
          '<rect x="16" y="18" width="54" height="62" rx="8" fill="#FFFFFF" stroke="#102C52" stroke-width="2.2"/>' +
          '<path d="M26 32 H60 M26 43 H54 M26 54 H58 M26 65 H46" stroke="#94A3B8" stroke-width="2.2" stroke-linecap="round"/>' +
          '<path d="M26 43 H54" stroke="#DC2626" stroke-width="2" stroke-dasharray="3 2"/>' +
          '<circle cx="84" cy="44" r="16" fill="#E0F2FE" stroke="#102C52" stroke-width="2.4"/>' +
          '<line x1="95" y1="56" x2="106" y2="70" stroke="#102C52" stroke-width="4" stroke-linecap="round"/>' +
          '<text x="84" y="48" text-anchor="middle" font-size="11" font-weight="800" fill="#0F766E">EYD</text>' +
          '</svg>'
      },
      verbal: {
        tag: "Tarik simpulan logis murni dari premis & kunci urutan analitis — tanpa asumsi!",
        svg: '<svg viewBox="0 0 116 96" width="106" height="88" fill="none">' +
          '<circle cx="44" cy="44" r="24" fill="#E0F2FE" fill-opacity=".65" stroke="#102C52" stroke-width="2.2"/>' +
          '<circle cx="72" cy="44" r="24" fill="#FEF3C7" fill-opacity=".65" stroke="#D97706" stroke-width="2.2"/>' +
          '<text x="34" y="48" font-size="12" font-weight="800" fill="#102C52">P</text>' +
          '<text x="78" y="48" font-size="12" font-weight="800" fill="#92400E">Q</text>' +
          '<text x="58" y="82" text-anchor="middle" font-size="11" font-weight="800" fill="#0F766E">P → Q  ⇒  ¬Q → ¬P</text>' +
          '</svg>'
      },
      numerik: {
        tag: "Hitung cepat pakai pola deret, perbandingan, dan trik aljabar — hemat waktu!",
        svg: '<svg viewBox="0 0 116 96" width="106" height="88" fill="none">' +
          '<rect x="12" y="14" width="92" height="68" rx="12" fill="#FFFBEB" stroke="#D97706" stroke-width="2" stroke-dasharray="4 3"/>' +
          '<text x="24" y="38" font-size="13" font-weight="800" fill="#102C52">a² − b²</text>' +
          '<text x="24" y="56" font-size="11" font-weight="700" fill="#0F766E">2 → 6 → 12 → 20</text>' +
          '<path d="M24 68 H92" stroke="#D97706" stroke-width="2" stroke-linecap="round"/>' +
          '<text x="86" y="38" font-size="14" font-weight="800" fill="#D97706">%</text>' +
          '</svg>'
      },
      figural: {
        tag: "Baca pola rotasi, cermin, dan perubahan elemen gambar secara sistematis!",
        svg: '<svg viewBox="0 0 116 96" width="106" height="88" fill="none">' +
          '<rect x="14" y="22" width="24" height="24" rx="5" fill="#E0F2FE" stroke="#102C52" stroke-width="2"/>' +
          '<polygon points="26,27 33,41 19,41" fill="#102C52"/>' +
          '<path d="M44 34 H54 M51 30 L55 34 L51 38" stroke="#0F766E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<rect x="60" y="22" width="24" height="24" rx="5" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>' +
          '<polygon points="79,34 65,41 65,27" fill="#D97706"/>' +
          '<rect x="38" y="56" width="40" height="24" rx="8" fill="#102C52"/>' +
          '<text x="58" y="72" text-anchor="middle" font-size="11" font-weight="800" fill="#FDE68A">90° ↻ ?</text>' +
          '</svg>'
      },
      pel: {
        tag: "Layani publik dengan cepat, ramah, transparan, dan tuntas tanpa diskriminasi!",
        svg: '<svg viewBox="0 0 116 96" width="106" height="88" fill="none">' +
          '<path d="M12 72 H104" stroke="#102C52" stroke-width="2.6" stroke-linecap="round"/>' +
          '<circle cx="34" cy="32" r="8" fill="#DCFCE7" stroke="#102C52" stroke-width="2.1"/>' +
          '<path d="M31 34 Q34 37 37 34" stroke="#102C52" stroke-width="1.5" stroke-linecap="round"/>' +
          '<path d="M34 40 L34 62 M34 48 L52 54 M34 48 L22 56" stroke="#102C52" stroke-width="2.2" stroke-linecap="round"/>' +
          '<circle cx="82" cy="34" r="8" fill="#FEF3C7" stroke="#102C52" stroke-width="2.1"/>' +
          '<path d="M79 36 Q82 39 85 36" stroke="#102C52" stroke-width="1.5" stroke-linecap="round"/>' +
          '<path d="M82 42 L82 62 M82 50 L64 54 M82 50 L94 58" stroke="#102C52" stroke-width="2.2" stroke-linecap="round"/>' +
          '<path d="M58 24 C55 19 48 21 50 27 C52 32 58 35 58 35 C58 35 64 32 66 27 C68 21 61 19 58 24 Z" fill="#EF4444"/>' +
          '</svg>'
      },
      jej: {
        tag: "Bangun kolaborasi lintas tim, jaga kepercayaan, dan selesaikan konflik secara dewasa!",
        svg: '<svg viewBox="0 0 116 96" width="106" height="88" fill="none">' +
          '<line x1="30" y1="36" x2="58" y2="26" stroke="#0F766E" stroke-width="2" stroke-dasharray="3 2"/>' +
          '<line x1="86" y1="36" x2="58" y2="26" stroke="#0F766E" stroke-width="2" stroke-dasharray="3 2"/>' +
          '<line x1="30" y1="62" x2="86" y2="62" stroke="#D97706" stroke-width="2" stroke-dasharray="3 2"/>' +
          '<circle cx="58" cy="24" r="9" fill="#E0F2FE" stroke="#102C52" stroke-width="2.2"/>' +
          '<circle cx="28" cy="60" r="9" fill="#FEF3C7" stroke="#102C52" stroke-width="2.2"/>' +
          '<circle cx="88" cy="60" r="9" fill="#DCFCE7" stroke="#102C52" stroke-width="2.2"/>' +
          '<path d="M50 48 L66 48" stroke="#102C52" stroke-width="2.4" stroke-linecap="round"/>' +
          '</svg>'
      },
      sos: {
        tag: "Peka terhadap keberagaman, hormati budaya lokal, dan jadi perekat sosial!",
        svg: '<svg viewBox="0 0 116 96" width="106" height="88" fill="none">' +
          '<path d="M10 84 Q58 80 106 84" stroke="#E69725" stroke-width="2.4" stroke-linecap="round"/>' +
          '<circle cx="36" cy="34" r="8" fill="#FEF3C7" stroke="#102C52" stroke-width="2.1"/>' +
          '<path d="M36 42 L36 64 M36 52 L54 50 M36 52 L24 58 M36 64 L28 80 M36 64 L44 80" stroke="#102C52" stroke-width="2.2" stroke-linecap="round"/>' +
          '<circle cx="80" cy="34" r="8" fill="#EDE9FE" stroke="#102C52" stroke-width="2.1"/>' +
          '<path d="M80 42 L80 64 M80 52 L62 50 M80 52 L92 58 M80 64 L72 80 M80 64 L88 80" stroke="#102C52" stroke-width="2.2" stroke-linecap="round"/>' +
          '<path d="M54 50 L62 50" stroke="#0F766E" stroke-width="3" stroke-linecap="round"/>' +
          '<circle cx="58" cy="20" r="6" fill="#10B981" opacity=".25"/><path d="M54 20 L57 23 L63 17" stroke="#0F766E" stroke-width="2" stroke-linecap="round"/>' +
          '</svg>'
      },
      tik: {
        tag: "Melek teknologi, adaptif pakai sistem digital, dan jaga keamanan data (UU PDP)!",
        svg: '<svg viewBox="0 0 116 96" width="106" height="88" fill="none">' +
          '<rect x="20" y="22" width="56" height="38" rx="6" fill="#E0F2FE" stroke="#102C52" stroke-width="2.2"/>' +
          '<path d="M12 64 H84" stroke="#102C52" stroke-width="3" stroke-linecap="round"/>' +
          '<path d="M34 36 L28 41 L34 46 M46 36 L52 41 L46 46" stroke="#0F766E" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<rect x="74" y="42" width="26" height="22" rx="5" fill="#FEF3C7" stroke="#D97706" stroke-width="2.1"/>' +
          '<path d="M80 42 V36 A7 7 0 0 1 94 36 V42" stroke="#D97706" stroke-width="2.1" fill="none"/>' +
          '<circle cx="87" cy="53" r="2.5" fill="#92400E"/>' +
          '</svg>'
      },
      prof: {
        tag: "Bekerja tuntas, disiplin, objektif, dan tetap tenang di bawah tekanan target!",
        svg: '<svg viewBox="0 0 116 96" width="106" height="88" fill="none">' +
          '<path d="M10 84 Q58 80 106 84" stroke="#E69725" stroke-width="2.4" stroke-linecap="round"/>' +
          '<circle cx="34" cy="32" r="8" fill="#E0F2FE" stroke="#102C52" stroke-width="2.1"/>' +
          '<path d="M34 40 L34 62 M34 48 L52 44 M34 48 L22 56 M34 62 L25 80 M34 62 L43 80" stroke="#102C52" stroke-width="2.2" stroke-linecap="round"/>' +
          '<rect x="58" y="20" width="42" height="52" rx="7" fill="#FFFFFF" stroke="#102C52" stroke-width="2.2"/>' +
          '<path d="M66 34 L70 38 L78 30 M66 48 L70 52 L78 44 M66 62 H90" stroke="#0F766E" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>' +
          '</svg>'
      },
      anti: {
        tag: "Deteksi dini paham intoleran/radikal, lapor lewat jalur resmi, dan jaga NKRI!",
        svg: '<svg viewBox="0 0 116 96" width="106" height="88" fill="none">' +
          '<path d="M10 84 Q58 80 106 84" stroke="#E69725" stroke-width="2.4" stroke-linecap="round"/>' +
          '<circle cx="32" cy="34" r="8" fill="#E0F2FE" stroke="#102C52" stroke-width="2.1"/>' +
          '<path d="M32 42 L32 63 M32 50 L54 46 M32 50 L20 58 M32 63 L24 80 M32 63 L40 80" stroke="#102C52" stroke-width="2.2" stroke-linecap="round"/>' +
          '<polygon points="72,22 92,22 104,34 104,54 92,66 72,66 60,54 60,34" fill="#FEE2E2" stroke="#DC2626" stroke-width="2.4"/>' +
          '<text x="82" y="48" text-anchor="middle" font-size="11" font-weight="900" fill="#DC2626">STOP</text>' +
          '</svg>'
      }
    };

    function pickTujuanTheme(kv) {
      var id = (window.__les && window.__les.id) ? String(window.__les.id).toLowerCase() : "";
      var txt = (kv.textContent || "").toLowerCase();
      if (TUJ_MAP[id]) return TUJ_MAP[id];
      if (/silo|induktif|analitis|verbal/.test(id) || /silogisme|analogi|analitis|verbal/.test(txt)) return TUJ_MAP.verbal;
      if (/hitung|deret|banding|cerita|ctabel|numerik/.test(id) || /berhitung|deret|perbandingan|numerik|tabel/.test(txt)) return TUJ_MAP.numerik;
      if (/fig/.test(id) || /figural|rotasi|serial|matriks/.test(txt)) return TUJ_MAP.figural;
      if (/pancasila/.test(txt)) return TUJ_MAP.pancasila;
      if (/uud|konstitusi/.test(txt)) return TUJ_MAP.uud;
      if (/nkri|otonomi/.test(txt)) return TUJ_MAP.nkri;
      if (/bhinneka|keberagaman/.test(txt)) return TUJ_MAP.bti;
      if (/bahasa|eyd|kalimat/.test(txt)) return TUJ_MAP.bhs;
      if (/integritas|gratifikasi|korupsi/.test(txt)) return TUJ_MAP.int;
      if (/bela negara/.test(txt)) return TUJ_MAP.bela;
      if (/pelayanan/.test(txt)) return TUJ_MAP.pel;
      if (/jejaring/.test(txt)) return TUJ_MAP.jej;
      if (/sosial budaya/.test(txt)) return TUJ_MAP.sos;
      if (/tik|digital|teknologi/.test(txt)) return TUJ_MAP.tik;
      if (/profesional/.test(txt)) return TUJ_MAP.prof;
      if (/radikal/.test(txt)) return TUJ_MAP.anti;
      return TUJ_MAP.nas;
    }

    function enhanceTujuanDom() {
      var lesson = document.getElementById("lesson");
      if (!lesson || lesson.hidden) return;
      lesson.querySelectorAll(".kv").forEach(function (kv) {
        if (kv.dataset.skdTuj) return;
        var firstB = kv.querySelector("b");
        if (!firstB || !/Tujuan/i.test(firstB.textContent || "")) return;
        kv.dataset.skdTuj = "1";
        kv.classList.add("skd-tujuan-card");
        var th = pickTujuanTheme(kv);
        kv.insertAdjacentHTML("afterbegin",
          '<div class="tuj-head">' +
          '<div class="tuj-art" aria-hidden="true">' + th.svg + '</div>' +
          '<div class="tuj-hd-tx">' +
          '<span class="tuj-pill">🎯 TARGET KEPMEN PANRB 674/2026</span>' +
          '<div class="tuj-doodle">' + th.tag + '</div>' +
          '</div></div>'
        );
      });
    }
    if (typeof window.__skdWatch === "function") window.__skdWatch(enhanceTujuanDom);
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", enhanceTujuanDom);
    else enhanceTujuanDom();
    new MutationObserver(window.__debounce ? window.__debounce(enhanceTujuanDom, 240) : enhanceTujuanDom)
      .observe(document.body, { childList: true, subtree: true });
  } catch (e) {
    try { console.error("mastery-98", e); } catch (_) {}
  }
})();
