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

    /* ---- Upgrade desain blok 'Tujuan materi (Kepmen PANRB 674/2026)' + Stikman & Coretan ---- */
    var TUJ_SVG =
      '<div class="tuj-art" aria-hidden="true">' +
      '<svg viewBox="0 0 116 96" width="106" height="88" fill="none">' +
      /* Target bullseye */
      '<circle cx="84" cy="36" r="24" fill="#FEF3C7" stroke="#D97706" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<circle cx="84" cy="36" r="14" fill="#FFFFFF" stroke="#102C52" stroke-width="2"/>' +
      '<circle cx="84" cy="36" r="5" fill="#DC2626"/>' +
      /* Panah coret menancap */
      '<path d="M48 48 L80 37" stroke="#0F766E" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M74 34 L82 36 L76 42" stroke="#0F766E" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
      /* Stikman semangat */
      '<circle cx="28" cy="30" r="9" fill="#DBEAFE" stroke="#102C52" stroke-width="2.2"/>' +
      '<path d="M25 28.5h.5m5 0h.5M25.5 33c1.6 1.5 3.4 1.5 5 0" stroke="#102C52" stroke-width="1.6" stroke-linecap="round"/>' +
      '<path d="M28 39v24m0-16l-11 8m11-8l18-3m-18 19l-9 17m9-17l9 17" stroke="#102C52" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>' +
      /* Garis coretan bawah tangan */
      '<path d="M8 86 Q 36 81 62 86 T 108 84" stroke="#D97706" stroke-width="2.2" stroke-linecap="round" opacity=".75"/>' +
      '</svg>' +
      '</div>';

    function enhanceTujuanDom() {
      var lesson = document.getElementById("lesson");
      if (!lesson || lesson.hidden) return;
      lesson.querySelectorAll(".kv").forEach(function (kv) {
        if (kv.dataset.skdTuj) return;
        var firstB = kv.querySelector("b");
        if (!firstB || !/Tujuan/i.test(firstB.textContent || "")) return;
        kv.dataset.skdTuj = "1";
        kv.classList.add("skd-tujuan-card");
        kv.insertAdjacentHTML("afterbegin",
          '<div class="tuj-head">' +
          TUJ_SVG +
          '<div class="tuj-hd-tx">' +
          '<span class="tuj-pill">🎯 TARGET KEPMEN PANRB 674/2026</span>' +
          '<div class="tuj-doodle">Pahami inti bab ini dulu sebelum ngebut latihan soal!</div>' +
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
