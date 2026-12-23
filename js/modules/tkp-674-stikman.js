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
