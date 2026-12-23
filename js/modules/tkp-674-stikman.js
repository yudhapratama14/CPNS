/* ==========================================================================
   Saku CPNS — Pendalaman Materi TKP (Kepmen PANRB 674/2026) + Stikman SVG
   Mencakup 6 aspek resmi TKP: pel, jej, sos, tik, prof, anti
   Fokus: Kompas pembeda Skor 5 vs Skor 4 + ilustrasi stikman khusus tiap aspek.
   ========================================================================== */
(function () {
  "use strict";
  try {
    if (typeof MATERI === "undefined") return;

    function tkpCard(tag, intro, s5, s4, sLow, sceneSvg) {
      return (
        '<div style="background:#FFFDF5;border:1.5px solid #F2D9A0;border-radius:18px;padding:14px 16px;margin:12px 0;color:#111827">' +
        '<div style="font-family:Caveat,\'Coret\',cursive;font-size:21px;font-weight:700;color:#0F8A5F;margin-bottom:8px;border-bottom:2px solid #EF4444;display:inline-block">' + tag + '</div>' +
        '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:14px">' +
        '<div style="flex:0 0 auto;text-align:center">' + sceneSvg + '</div>' +
        '<div style="flex:1 1 220px;font-size:14px;line-height:1.55">' + intro + '</div>' +
        '</div>' +
        '<div style="display:grid;gap:6px;margin-top:10px;font-size:13px;line-height:1.45">' +
        '<div style="padding:7px 10px;border-radius:10px;background:#ECFDF5;border:1px solid #A7F3D0"><b style="color:#065F46">★ Skor 5 (Kunci 674/2026):</b> ' + s5 + '</div>' +
        '<div style="padding:7px 10px;border-radius:10px;background:#FFFBEB;border:1px solid #FDE68A"><b style="color:#92400E">▲ Jebakan Skor 4:</b> ' + s4 + '</div>' +
        '<div style="padding:7px 10px;border-radius:10px;background:#FEF2F2;border:1px solid #FECACA"><b style="color:#991B1B">✕ Hindari Skor 1–3:</b> ' + sLow + '</div>' +
        '</div></div>'
      );
    }

    function add(id, heading, html) {
      if (typeof MATERI[id] !== "string") return;
      if (MATERI[id].indexOf("<h4>" + heading + "</h4>") >= 0) return;
      MATERI[id] += "<h4>" + heading + "</h4>" + html;
      if (typeof OUTLINE !== "undefined" && Array.isArray(OUTLINE[id])) {
        OUTLINE[id].push({ g: "Kompas TKP 674/2026", i: [{ t: heading }] });
      }
    }

    /* 1. PELAYANAN PUBLIK (pel) */
    var svgPel =
      '<svg viewBox="0 0 110 92" width="104" height="86" aria-hidden="true">' +
      '<g class="stk-wave"><circle cx="28" cy="20" r="10" fill="#fff" stroke="#111827" stroke-width="2.6"/>' +
      '<path d="M24 19h1M31 19h1M24 23q4 3 8 0" fill="none" stroke="#111827" stroke-width="2" stroke-linecap="round"/></g>' +
      '<path d="M28 30v26M28 38l24 4M28 38l-12 10M28 56l-10 24M28 56l10 24" fill="none" stroke="#111827" stroke-width="2.8" stroke-linecap="round"/>' +
      '<g class="stk-pop"><rect x="52" y="34" width="22" height="15" rx="3" fill="#DCFCE7" stroke="#059669" stroke-width="2"/>' +
      '<path d="M58 41l3 3 6-6" fill="none" stroke="#059669" stroke-width="2.2" stroke-linecap="round"/></g>' +
      '<g class="stk-bob"><circle cx="88" cy="24" r="9" fill="#FEF3C7" stroke="#111827" stroke-width="2.4"/>' +
      '<path d="M88 33v23M88 41l-12 2M88 56l-8 22M88 56l8 22" fill="none" stroke="#111827" stroke-width="2.6" stroke-linecap="round"/></g>' +
      '</svg>';
    add("pel", "Kompas Skor 5 vs 4 Pelayanan Publik (Kepmen 674/2026)",
      tkpCard("Pelayanan Publik = Solutif dan Inklusif",
        "Acuan 674/2026 menilai <b>keramahan, ketepatan, kecepatan, dan empati</b> kepada semua warga — terutama kelompok rentan (lansia, disabilitas, ibu hamil) tanpa melanggar SOP.",
        "Langsung menenangkan/membantu warga, memberi solusi konkret sesuai aturan, sekaligus memprioritaskan kelompok rentan atau membantu mengarahkan sampai tuntas.",
        "Sopan dan menyuruh warga menunggu/mengurus ke loket lain tanpa ikut membantu mengarahkan atau memberi kepastian waktu.",
        "Menolak mentah-mentah karena jam istirahat, melayani kenalannya dulu, atau menyalahkan warga yang belum paham prosedur.",
        svgPel));

    /* 2. JEJARING KERJA (jej) */
    var svgJej =
      '<svg viewBox="0 0 110 92" width="104" height="86" aria-hidden="true">' +
      '<g class="stk-bob"><circle cx="24" cy="22" r="9" fill="#fff" stroke="#111827" stroke-width="2.5"/>' +
      '<path d="M24 31v24M24 39l26 4M24 55l-8 22M24 55l8 22" fill="none" stroke="#111827" stroke-width="2.6" stroke-linecap="round"/></g>' +
      '<g class="stk-wave"><circle cx="86" cy="22" r="9" fill="#fff" stroke="#111827" stroke-width="2.5"/>' +
      '<path d="M86 31v24M86 39l-26 4M86 55l-8 22M86 55l8 22" fill="none" stroke="#111827" stroke-width="2.6" stroke-linecap="round"/></g>' +
      '<g class="stk-pop"><circle cx="55" cy="43" r="9" fill="#DBEAFE" stroke="#102C52" stroke-width="2"/>' +
      '<path d="M51 43h8M55 39v8" stroke="#102C52" stroke-width="2" stroke-linecap="round"/></g>' +
      '</svg>';
    add("jej", "Kompas Skor 5 vs 4 Jejaring Kerja (Kepmen 674/2026)",
      tkpCard("Jejaring Kerja = Kolaborasi Aktif Lintas Tim",
        "Bukan sekadar akrab, melainkan <b>aktif membuka komunikasi, berbagi informasi, dan menyatukan kekuatan</b> lintas bidang/instansi demi target organisasi.",
        "Proaktif mengajak koordinasi, membuka ruang diskusi setara, berbagi data relevan, dan menjaga hubungan profesional jangka panjang.",
        "Mau bekerja sama hanya jika diminta atasan atau sebatas menyelesaikan bagian sendiri tanpa menyelaraskan dengan tim lain.",
        "Bekerja sendiri agar cepat selesai, pelit informasi, atau mengotak-ngotakkan tim berdasarkan kedekatan pribadi.",
        svgJej));

    /* 3. SOSIAL BUDAYA (sos) */
    var svgSos =
      '<svg viewBox="0 0 110 92" width="104" height="86" aria-hidden="true">' +
      '<circle class="stk-spin" cx="55" cy="46" r="32" fill="#EFF6FF" stroke="#102C52" stroke-width="1.8" stroke-dasharray="4 3"/>' +
      '<g class="stk-bob"><circle cx="34" cy="34" r="8" fill="#FEF3C7" stroke="#111827" stroke-width="2.2"/>' +
      '<path d="M34 42v18M26 48l16 0" stroke="#111827" stroke-width="2.4" stroke-linecap="round"/></g>' +
      '<g class="stk-wave"><circle cx="76" cy="34" r="8" fill="#DCFCE7" stroke="#111827" stroke-width="2.2"/>' +
      '<path d="M76 42v18M68 48l16 0" stroke="#111827" stroke-width="2.4" stroke-linecap="round"/></g>' +
      '<path d="M44 50q11 8 22 0" fill="none" stroke="#D97706" stroke-width="2.4" stroke-linecap="round"/>' +
      '</svg>';
    add("sos", "Kompas Skor 5 vs 4 Sosial Budaya (Kepmen 674/2026)",
      tkpCard("Sosial Budaya = Adaptif di Tengah Keberagaman",
        "ASN siap ditempatkan di seluruh Indonesia — mampu <b>menghargai adat/agama/bahasa setempat</b> sambil tetap menjaga netralitas dan efektivitas kerja.",
        "Mempelajari budaya setempat secara aktif, menyesuaikan cara komunikasi, menghormati tradisi tanpa mengorbankan aturan layanan publik.",
        "Menghormati perbedaan secara pasif (tidak mengganggu) namun menjaga jarak dan enggan berbaur dengan warga atau rekan berbeda latar belakang.",
        "Memaksakan kebiasaan daerah asal, meremehkan adat lokal, atau meminta mutasi karena tidak cocok dengan lingkungan baru.",
        svgSos));

    /* 4. TEKNOLOGI INFORMASI DAN KOMUNIKASI (tik) */
    var svgTik =
      '<svg viewBox="0 0 110 92" width="104" height="86" aria-hidden="true">' +
      '<g class="stk-wave"><circle cx="28" cy="22" r="9" fill="#fff" stroke="#111827" stroke-width="2.5"/>' +
      '<path d="M28 31v25M28 40l24 2M28 56l-9 22M28 56l9 22" fill="none" stroke="#111827" stroke-width="2.6" stroke-linecap="round"/></g>' +
      '<rect x="52" y="24" width="46" height="32" rx="5" fill="#102C52"/>' +
      '<rect x="56" y="28" width="38" height="22" rx="2" fill="#E0F2FE"/>' +
      '<path class="stk-pop" d="M63 39l6 5 12-10" fill="none" stroke="#059669" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M46 60h58" stroke="#111827" stroke-width="3" stroke-linecap="round"/>' +
      '</svg>';
    add("tik", "Kompas Skor 5 vs 4 TIK dan Keamanan Digital (Kepmen 674/2026)",
      tkpCard("TIK = Produktif, Aman, dan Membantu Tim",
        "Bukan hanya bisa pakai aplikasi baru, tapi juga <b>menjaga keamanan data instansi</b> dan <b>membantu rekan senior</b> ikut beradaptasi.",
        "Cepat mempelajari sistem digital baru, menerapkan keamanan data (password/phishing/privasi), serta proaktif membimbing rekan yang kesulitan.",
        "Langsung memakai sistem baru untuk pekerjaan sendiri, tapi membiarkan rekan lain kebingungan atau mengabaikan aspek keamanan data.",
        "Menolak digitalisasi karena ribet, kembali ke cara manual, atau membagikan akun/data rahasia lewat grup tidak resmi.",
        svgTik));

    /* 5. PROFESIONALISME (prof) */
    var svgProf =
      '<svg viewBox="0 0 110 92" width="104" height="86" aria-hidden="true">' +
      '<g class="stk-bob"><circle cx="30" cy="20" r="10" fill="#fff" stroke="#111827" stroke-width="2.6"/>' +
      '<path d="M30 30v26M30 39l24-5M30 39l-12 10M30 56l-9 24M30 56l9 24" fill="none" stroke="#111827" stroke-width="2.8" stroke-linecap="round"/></g>' +
      '<rect x="56" y="18" width="36" height="44" rx="5" fill="#FFFBEB" stroke="#D97706" stroke-width="2"/>' +
      '<path d="M64 30h20M64 40h20M64 50h12" stroke="#102C52" stroke-width="2.2" stroke-linecap="round"/>' +
      '<g class="stk-pop"><circle cx="88" cy="58" r="10" fill="#059669"/><path d="M84 58l3 3 6-6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></g>' +
      '</svg>';
    add("prof", "Kompas Skor 5 vs 4 Profesionalisme (Kepmen 674/2026)",
      tkpCard("Profesionalisme = Tuntas, Objektif, dan Berintegritas",
        "Mengukur keteguhan menjalankan tugas sesuai <b>target, tenggat waktu, kompetensi, dan etika jabatan</b> meski ada tekanan pribadi atau keluarga.",
        "Menyelesaikan tanggung jawab tuntas tepat waktu dengan kualitas terbaik, objektif bebas konflik kepentingan, dan berani memperbaiki kesalahan.",
        "Menyelesaikan tugas standar tanpa inisiatif evaluasi, atau ragu-ragu mengambil sikap tegas saat ada pelanggaran prosedur kecil.",
        "Menunda pekerjaan demi urusan pribadi, menyalahkan rekan saat salah, atau kompromi pada kecurangan kecil.",
        svgProf));

    /* 6. ANTI RADIKALISME (anti) */
    var svgAnti =
      '<svg viewBox="0 0 110 92" width="104" height="86" aria-hidden="true">' +
      '<g class="stk-pop"><path d="M55 8 L88 20 V46 C88 66 72 79 55 86 C38 79 22 66 22 46 V20 Z" fill="#EFF6FF" stroke="#102C52" stroke-width="2.4"/></g>' +
      '<g class="stk-bob"><circle cx="55" cy="34" r="8" fill="#fff" stroke="#111827" stroke-width="2.2"/>' +
      '<path d="M55 42v18M44 48h22M55 60l-7 12M55 60l7 12" fill="none" stroke="#111827" stroke-width="2.4" stroke-linecap="round"/></g>' +
      '</svg>';
    add("anti", "Kompas Skor 5 vs 4 Anti Radikalisme (Kepmen 674/2026)",
      tkpCard("Anti Radikalisme = Tegas, Terukur, dan Sesuai Hukum",
        "Menilai keteguhan pada <b>Pancasila dan NKRI</b> saat menghadapi hoaks provokatif, intoleransi, atau ajakan paham ekstrem di kantor maupun media sosial.",
        "Menolak tegas paham ekstrem, meluruskan dengan dialog santun dan literasi fakta, serta melaporkan ke saluran resmi (atasan/aparat) bila berpotensi membahayakan.",
        "Tidak ikut menyebarkan konten provokatif dan diam saja, tanpa mengedukasi atau melaporkan pelanggaran serius di lingkungan kerja.",
        "Main hakim sendiri/membalas dengan kebencian, ikut menyebarkan kabar belum terverifikasi, atau membenarkan tindakan ekstrem atas alasan apa pun.",
        svgAnti));

  } catch (e) { try { console.error("tkp-674-stikman", e); } catch (_) {} }
})();

/* ---- Sisipkan komik Stikman Skor 5 vs Skor 1 langsung di dalam "Contoh berpembahasan" semua TKP ---- */
(function () {
  "use strict";
  try {
    if (typeof MATERI === "undefined") return;
    function comicStrip(goodLbl, badLbl) {
      return (
        '<div class="tkp-comic" style="background:#FFFDF5;border:1.5px solid #F2D9A0;border-radius:16px;padding:12px 14px;margin:10px 0 12px;color:#111827">' +
        '<svg viewBox="0 0 360 96" width="360" height="96" style="display:block;margin:0 auto;max-width:100%;height:auto" role="img" aria-label="Perbandingan stikman Skor 5 dan Skor 1">' +
        /* Panel Kiri: Skor 5 */
        '<rect x="4" y="4" width="168" height="88" rx="12" fill="#ECFDF5" stroke="#10B981" stroke-width="1.6"/>' +
        '<g class="stk-bob"><circle cx="38" cy="28" r="9" fill="#fff" stroke="#111827" stroke-width="2.2"/>' +
        '<path d="M35 27h1M41 27h1M35 31q3 2.5 6 0" fill="none" stroke="#111827" stroke-width="1.8" stroke-linecap="round"/>' +
        '<path d="M38 37v22M38 44l14-6M38 44l-10 8M38 59l-8 18M38 59l8 18" fill="none" stroke="#111827" stroke-width="2.4" stroke-linecap="round"/></g>' +
        '<g class="stk-pop"><circle cx="56" cy="34" r="8" fill="#10B981"/><path d="M52 34l3 3 5-5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/></g>' +
        '<text x="114" y="28" text-anchor="middle" font-size="11.5" font-weight="800" fill="#065F46">SKOR 5 ★</text>' +
        '<text x="114" y="48" text-anchor="middle" font-size="11" font-weight="600" fill="#111827">' + goodLbl[0] + '</text>' +
        '<text x="114" y="64" text-anchor="middle" font-size="11" font-weight="600" fill="#111827">' + goodLbl[1] + '</text>' +
        /* Panel Kanan: Skor 1-2 */
        '<rect x="188" y="4" width="168" height="88" rx="12" fill="#FEF2F2" stroke="#EF4444" stroke-width="1.6"/>' +
        '<g class="stk-wave"><circle cx="222" cy="28" r="9" fill="#fff" stroke="#111827" stroke-width="2.2"/>' +
        '<path d="M219 27h1M225 27h1M219 33q3-2.5 6 0" fill="none" stroke="#111827" stroke-width="1.8" stroke-linecap="round"/>' +
        '<path d="M222 37v22M222 44l12 8M222 44l-12 8M222 59l-8 18M222 59l8 18" fill="none" stroke="#111827" stroke-width="2.4" stroke-linecap="round"/></g>' +
        '<circle cx="240" cy="34" r="8" fill="#EF4444"/><path d="M237 31l6 6M243 31l-6 6" stroke="#fff" stroke-width="2" stroke-linecap="round"/>' +
        '<text x="298" y="28" text-anchor="middle" font-size="11.5" font-weight="800" fill="#991B1B">SKOR 1–2 ✕</text>' +
        '<text x="298" y="48" text-anchor="middle" font-size="11" font-weight="600" fill="#111827">' + badLbl[0] + '</text>' +
        '<text x="298" y="64" text-anchor="middle" font-size="11" font-weight="600" fill="#111827">' + badLbl[1] + '</text>' +
        '</svg></div>'
      );
    }

    var SCENES = {
      pel: [["Bantu + beri solusi", "sesuai prosedur"], ["Tolak ketus /", "suruh pulang"]],
      jej: [["Ajak koordinasi", "dan bagi info"], ["Kerja sendiri /", "tutup komunikasi"]],
      sos: [["Hargai tradisi", "dan berbaur"], ["Jaga jarak /", "paksa cara sendiri"]],
      tik: [["Pakai sistem baru", "dan bantu rekan"], ["Tolak digital /", "abaikan keamanan"]],
      prof: [["Tuntas tepat waktu", "dan objektif"], ["Tunda tugas /", "campur urusan pribadi"]],
      anti: [["Dialog santun +", "lapor jalur resmi"], ["Diam saja /", "main hakim sendiri"]]
    };

    Object.keys(SCENES).forEach(function (id) {
      var m = MATERI[id];
      if (typeof m !== "string" || m.indexOf("tkp-comic") >= 0) return;
      var anchor = "<h4>Contoh berpembahasan</h4>";
      var idx = m.indexOf(anchor);
      if (idx < 0) return;
      var pos = idx + anchor.length;
      MATERI[id] = m.slice(0, pos) + comicStrip(SCENES[id][0], SCENES[id][1]) + m.slice(pos);
    });
  } catch (e) { try { console.error("tkp-comic", e); } catch (_) {} }
})();

/* ---- Sisipkan komik Stikman animasi BENAR vs JEBAKAN di semua 8 bab TWK ---- */
(function () {
  "use strict";
  try {
    if (typeof MATERI === "undefined") return;
    function twkComic(goodLbl, badLbl) {
      return (
        '<div class="twk-comic" style="background:#FFFDF5;border:1.5px solid #F2D9A0;border-radius:16px;padding:12px 14px;margin:10px 0 12px;color:#111827">' +
        '<svg viewBox="0 0 360 96" width="360" height="96" style="display:block;margin:0 auto;max-width:100%;height:auto" role="img" aria-label="Perbandingan stikman sikap benar TWK dan jebakan">' +
        '<rect x="4" y="4" width="168" height="88" rx="12" fill="#ECFDF5" stroke="#10B981" stroke-width="1.6"/>' +
        '<g class="stk-bob"><circle cx="38" cy="28" r="9" fill="#fff" stroke="#111827" stroke-width="2.2"/>' +
        '<path d="M35 27h1M41 27h1M35 31q3 2.5 6 0" fill="none" stroke="#111827" stroke-width="1.8" stroke-linecap="round"/>' +
        '<path d="M38 37v22M38 44l14-6M38 44l-10 8M38 59l-8 18M38 59l8 18" fill="none" stroke="#111827" stroke-width="2.4" stroke-linecap="round"/></g>' +
        '<g class="stk-pop"><circle cx="56" cy="34" r="8" fill="#10B981"/><path d="M52 34l3 3 5-5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/></g>' +
        '<text x="114" y="28" text-anchor="middle" font-size="11.5" font-weight="800" fill="#065F46">SIKAP BENAR ✓</text>' +
        '<text x="114" y="48" text-anchor="middle" font-size="11" font-weight="600" fill="#111827">' + goodLbl[0] + '</text>' +
        '<text x="114" y="64" text-anchor="middle" font-size="11" font-weight="600" fill="#111827">' + goodLbl[1] + '</text>' +
        '<rect x="188" y="4" width="168" height="88" rx="12" fill="#FEF2F2" stroke="#EF4444" stroke-width="1.6"/>' +
        '<g class="stk-wave"><circle cx="222" cy="28" r="9" fill="#fff" stroke="#111827" stroke-width="2.2"/>' +
        '<path d="M219 27h1M225 27h1M219 33q3-2.5 6 0" fill="none" stroke="#111827" stroke-width="1.8" stroke-linecap="round"/>' +
        '<path d="M222 37v22M222 44l12 8M222 44l-12 8M222 59l-8 18M222 59l8 18" fill="none" stroke="#111827" stroke-width="2.4" stroke-linecap="round"/></g>' +
        '<circle cx="240" cy="34" r="8" fill="#EF4444"/><path d="M237 31l6 6M243 31l-6 6" stroke="#fff" stroke-width="2" stroke-linecap="round"/>' +
        '<text x="298" y="28" text-anchor="middle" font-size="11.5" font-weight="800" fill="#991B1B">JEBAKAN ✕</text>' +
        '<text x="298" y="48" text-anchor="middle" font-size="11" font-weight="600" fill="#111827">' + badLbl[0] + '</text>' +
        '<text x="298" y="64" text-anchor="middle" font-size="11" font-weight="600" fill="#111827">' + badLbl[1] + '</text>' +
        '</svg></div>'
      );
    }

    var TWK_SCENES = {
      nas: [["Nasionalisme sipil:", "terbuka dan inklusif"], ["Chauvinisme /", "anti bangsa lain"]],
      int: [["Tolak suap + lapor", "gratifikasi ≤30 hari"], ["Terima hadiah", "karena sungkan"]],
      bela: [["Sesuai profesi dan", "jalur hukum resmi"], ["Main hakim sendiri", "atas nama patriot"]],
      pancasila: [["Bedakan sila 2, 3,", "4, dan 5 di kasus"], ["Semua kebaikan", "dianggap Sila 2"]],
      uud: [["Semua lembaga", "sejajar (amandemen)"], ["MPR masih lembaga", "tertinggi negara"]],
      nkri: [["Otonomi daerah", "dalam bingkai NKRI"], ["Putra daerah", "menutup akses luar"]],
      bti: [["Beda tapi setara", "dan saling hormat"], ["Mayoritas paksa", "minoritas ikut"]],
      bhs: [["Hemat, baku EYD V,", "dan jelas S–P-nya"], ["Pleonasme: para", "hadirin sekalian"]]
    };

    Object.keys(TWK_SCENES).forEach(function (id) {
      var m = MATERI[id];
      if (typeof m !== "string" || m.indexOf("twk-comic") >= 0) return;
      var rx = /<h4>(?:Contoh berpembahasan|Contoh[^<]*|Jebakan[^<]*)<\/h4>/i;
      var mt = rx.exec(m);
      if (!mt) return;
      var pos = mt.index + mt[0].length;
      MATERI[id] = m.slice(0, pos) + twkComic(TWK_SCENES[id][0], TWK_SCENES[id][1]) + m.slice(pos);
    });
  } catch (e) { try { console.error("twk-comic", e); } catch (_) {} }
})();
