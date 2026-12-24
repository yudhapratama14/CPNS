/* ==========================================================================
   Saku CPNS — Upgrade Visual TWK: Stikman & Peta Anti-Jebakan (7 Materi)
   Melengkapi seluruh 8 materi TWK (int sudah punya komik Timbangan Integritas):
   nas, bela, pancasila, uud, nkri, bti, bhs.
   Ringan (inline SVG tanpa animasi berat), tajam di HP & desktop.
   ========================================================================== */
(function () {
  "use strict";
  try {
    if (typeof MATERI === "undefined") return;

    function wrap(tag, title, svg, takeaway) {
      return (
        '<div class="twk-up-card" style="margin:14px 0;padding:14px 16px;border-radius:18px;background:#FFFEFA;border:1.5px solid rgba(13,148,136,.28);box-shadow:0 8px 20px -14px rgba(16,44,82,.18);color:#0F172A">' +
        '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px">' +
        '<span style="padding:3px 10px;border-radius:999px;background:#0F766E;color:#FFFFFF;font-size:10.5px;font-weight:800;letter-spacing:.04em">' + tag + '</span>' +
        '<b style="font-size:14.5px;color:#102C52">' + title + '</b>' +
        '</div>' +
        '<div style="background:#FFFFFF;border:1px solid rgba(16,44,82,.08);border-radius:14px;padding:10px;overflow-x:auto">' + svg + '</div>' +
        '<div style="margin-top:9px;padding:8px 11px;border-radius:10px;background:#F0FDFA;border-left:3.5px solid #0D9488;font-size:12.5px;line-height:1.55;color:#134E4A">' + takeaway + '</div>' +
        '</div>'
      );
    }

    function add(id, heading, html) {
      if (typeof MATERI[id] !== "string") return;
      if (MATERI[id].indexOf(heading) >= 0) return;
      MATERI[id] += '<h4>' + heading + '</h4>' + html;
      if (typeof OUTLINE !== "undefined" && Array.isArray(OUTLINE[id])) {
        OUTLINE[id].push({ g: "Upgrade Visual TWK", i: [{ t: heading }] });
      }
    }

    /* 1. NAS: Nasionalisme Sipil vs Chauvinisme */
    add("nas", "Stikman pembeda nasionalisme terbuka vs chauvinisme", wrap(
      "STIKMAN TWK · NAS",
      "Nasionalisme Terbuka vs Chauvinisme",
      '<svg viewBox="0 0 460 132" width="100%" style="max-width:460px;display:block;margin:0 auto" font-family="system-ui,sans-serif">' +
      '<rect x="6" y="8" width="216" height="116" rx="12" fill="#F0FDF4" stroke="#16A34A" stroke-width="1.5"/>' +
      '<text x="114" y="26" text-anchor="middle" font-size="10.2" font-weight="800" fill="#166534">✓ NASIONALISME TERBUKA</text>' +
      '<circle cx="62" cy="58" r="8" fill="#DCFCE7" stroke="#166534" stroke-width="1.9"/>' +
      '<path d="M62 66v24m0-16l-10 8m10-8l22-4m-22 20l-8 14m8-14l8 14" stroke="#166534" stroke-width="2" stroke-linecap="round"/>' +
      '<rect x="86" y="48" width="34" height="22" rx="3" fill="#DC2626"/><rect x="86" y="59" width="34" height="11" rx="0" fill="#FFFFFF" stroke="#E2E8F0"/>' +
      '<circle cx="158" cy="60" r="18" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="1.6"/>' +
      '<text x="158" y="64" text-anchor="middle" font-size="9" font-weight="800" fill="#1E40AF">DUNIA</text>' +
      '<text x="114" y="114" text-anchor="middle" font-size="8.8" font-weight="700" fill="#166534">Bangga RI + setara &amp; kerja sama</text>' +
      '<rect x="238" y="8" width="216" height="116" rx="12" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.5"/>' +
      '<text x="346" y="26" text-anchor="middle" font-size="10.2" font-weight="800" fill="#991B1B">✕ CHAUVINISME / XENOFOBIA</text>' +
      '<circle cx="298" cy="58" r="8" fill="#FEE2E2" stroke="#991B1B" stroke-width="1.9"/>' +
      '<path d="M298 66v24m0-16l-10 8m10-8l18 4m-18 12l-8 14m8-14l8 14" stroke="#991B1B" stroke-width="2" stroke-linecap="round"/>' +
      '<line x1="340" y1="42" x2="340" y2="96" stroke="#991B1B" stroke-width="4" stroke-linecap="round"/>' +
      '<text x="394" y="63" text-anchor="middle" font-size="9.5" font-weight="800" fill="#991B1B">TOLAK</text>' +
      '<text x="394" y="76" text-anchor="middle" font-size="8.5" fill="#7F1D1D">SEMUA ASING</text>' +
      '<text x="346" y="114" text-anchor="middle" font-size="8.8" font-weight="700" fill="#991B1B">Merendahkan bangsa / suku lain</text>' +
      '</svg>',
      "<b>Pegangan soal:</b> Cinta tanah air yang sehat selalu <b>mengangkat martabat Indonesia tanpa merendahkan bangsa atau daerah lain</b>."
    ));

    /* 2. BELA: 4 Jalur Resmi Pasal 9(2) UU 3/2002 */
    add("bela", "Stikman 4 jalur resmi bela negara", wrap(
      "STIKMAN TWK · BELA",
      "Pasal 9 ayat (2) UU 3/2002: 4 Jalur Resmi vs Bukan",
      '<svg viewBox="0 0 460 116" width="100%" style="max-width:460px;display:block;margin:0 auto" font-family="system-ui,sans-serif">' +
      '<rect x="6" y="10" width="84" height="72" rx="10" fill="#EFF6FF" stroke="#102C52" stroke-width="1.5"/>' +
      '<text x="48" y="34" text-anchor="middle" font-size="11" font-weight="800" fill="#102C52">1. PKn</text>' +
      '<text x="48" y="51" text-anchor="middle" font-size="8.6" fill="#334155">Pendidikan</text><text x="48" y="63" text-anchor="middle" font-size="8.6" fill="#334155">kesadaran</text>' +
      '<rect x="96" y="10" width="84" height="72" rx="10" fill="#EFF6FF" stroke="#102C52" stroke-width="1.5"/>' +
      '<text x="138" y="34" text-anchor="middle" font-size="10.2" font-weight="800" fill="#102C52">2. Latsarmil</text>' +
      '<text x="138" y="51" text-anchor="middle" font-size="8.6" fill="#334155">Pelatihan dasar</text><text x="138" y="63" text-anchor="middle" font-size="8.6" fill="#334155">kemiliteran</text>' +
      '<rect x="186" y="10" width="84" height="72" rx="10" fill="#EFF6FF" stroke="#102C52" stroke-width="1.5"/>' +
      '<text x="228" y="34" text-anchor="middle" font-size="11" font-weight="800" fill="#102C52">3. TNI</text>' +
      '<text x="228" y="51" text-anchor="middle" font-size="8.6" fill="#334155">Pengabdian</text><text x="228" y="63" text-anchor="middle" font-size="8.6" fill="#334155">prajurit</text>' +
      '<rect x="276" y="10" width="84" height="72" rx="10" fill="#DCFCE7" stroke="#15803D" stroke-width="1.6"/>' +
      '<text x="318" y="34" text-anchor="middle" font-size="10.5" font-weight="800" fill="#166534">4. Profesi</text>' +
      '<text x="318" y="51" text-anchor="middle" font-size="8.6" fill="#166534">Guru, dokter,</text><text x="318" y="63" text-anchor="middle" font-size="8.6" fill="#166534">ASN, dll.</text>' +
      '<rect x="368" y="10" width="86" height="72" rx="10" fill="#FEE2E2" stroke="#DC2626" stroke-width="1.5" stroke-dasharray="4 3"/>' +
      '<text x="411" y="34" text-anchor="middle" font-size="10.2" font-weight="800" fill="#991B1B">✕ BUKAN</text>' +
      '<text x="411" y="51" text-anchor="middle" font-size="8.4" fill="#991B1B">Sweeping /</text><text x="411" y="63" text-anchor="middle" font-size="8.4" fill="#991B1B">main hakim</text>' +
      '<text x="230" y="103" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0F2744">UU 23/2019: Bela negara nonfisik bisa dilakukan tiap WNI lewat profesi &amp; lawan hoaks!</text>' +
      '</svg>',
      "<b>Jebakan tersering:</b> Bela negara tidak harus mengangkat senjata. Menjaga layanan publik jujur &amp; memverifikasi hoaks juga bela negara resmi."
    ));

    /* 3. PANCASILA: Kompas Anti-Tuker Sila 2 vs 3 vs 4 vs 5 */
    add("pancasila", "Kompas anti-tuker Sila 2, 3, 4, dan 5", wrap(
      "KOMPAS TWK · PANCASILA",
      "Kata Kunci Pembeda Sila 2 vs 3 vs 4 vs 5",
      '<svg viewBox="0 0 460 112" width="100%" style="max-width:460px;display:block;margin:0 auto" font-family="system-ui,sans-serif">' +
      '<rect x="6" y="8" width="108" height="94" rx="11" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.4"/>' +
      '<text x="60" y="28" text-anchor="middle" font-size="11.5" font-weight="900" fill="#991B1B">SILA 2</text>' +
      '<text x="60" y="45" text-anchor="middle" font-size="9" font-weight="700" fill="#1E293B">Kemanusiaan</text>' +
      '<text x="60" y="62" text-anchor="middle" font-size="8.3" fill="#475569">HAM · empati</text>' +
      '<text x="60" y="75" text-anchor="middle" font-size="8.3" fill="#475569">bantu korban</text>' +
      '<text x="60" y="88" text-anchor="middle" font-size="8.3" fill="#475569">anti-bully</text>' +
      '<rect x="120" y="8" width="108" height="94" rx="11" fill="#F0FDF4" stroke="#16A34A" stroke-width="1.4"/>' +
      '<text x="174" y="28" text-anchor="middle" font-size="11.5" font-weight="900" fill="#166534">SILA 3</text>' +
      '<text x="174" y="45" text-anchor="middle" font-size="9" font-weight="700" fill="#1E293B">Persatuan</text>' +
      '<text x="174" y="62" text-anchor="middle" font-size="8.3" fill="#475569">produk lokal</text>' +
      '<text x="174" y="75" text-anchor="middle" font-size="8.3" fill="#475569">kompak lintas</text>' +
      '<text x="174" y="88" text-anchor="middle" font-size="8.3" fill="#475569">suku &amp; daerah</text>' +
      '<rect x="234" y="8" width="108" height="94" rx="11" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="1.4"/>' +
      '<text x="288" y="28" text-anchor="middle" font-size="11.5" font-weight="900" fill="#1E40AF">SILA 4</text>' +
      '<text x="288" y="45" text-anchor="middle" font-size="9" font-weight="700" fill="#1E293B">Kerakyatan</text>' +
      '<text x="288" y="62" text-anchor="middle" font-size="8.3" fill="#475569">musyawarah</text>' +
      '<text x="288" y="75" text-anchor="middle" font-size="8.3" fill="#475569">mufakat · pemilu</text>' +
      '<text x="288" y="88" text-anchor="middle" font-size="8.3" fill="#475569">patuhi hasil</text>' +
      '<rect x="348" y="8" width="106" height="94" rx="11" fill="#FFFBEB" stroke="#D97706" stroke-width="1.4"/>' +
      '<text x="401" y="28" text-anchor="middle" font-size="11.5" font-weight="900" fill="#92400E">SILA 5</text>' +
      '<text x="401" y="45" text-anchor="middle" font-size="9" font-weight="700" fill="#1E293B">Keadilan</text>' +
      '<text x="401" y="62" text-anchor="middle" font-size="8.3" fill="#475569">gaji layak · BPJS</text>' +
      '<text x="401" y="75" text-anchor="middle" font-size="8.3" fill="#475569">hak &amp; kewajiban</text>' +
      '<text x="401" y="88" text-anchor="middle" font-size="8.3" fill="#475569">subsidi merata</text>' +
      '</svg>',
      "<b>Aturan emas:</b> Kebaikan personal = <b>Sila 2</b>. Keadilan sistem/upah/hak pekerja/kesejahteraan = <b>Sila 5</b>!"
    ));

    /* 4. UUD: Lembaga Sejajar + MK vs MA + Perppu vs RUU */
    add("uud", "Skema kembar MK vs MA dan Perppu vs RUU", wrap(
      "PETA PASAL · UUD 1945",
      "3 Jebakan Kembar Paling Sering Muncul di UUD 1945",
      '<svg viewBox="0 0 460 116" width="100%" style="max-width:460px;display:block;margin:0 auto" font-family="system-ui,sans-serif">' +
      '<rect x="6" y="10" width="144" height="96" rx="11" fill="#EFF6FF" stroke="#102C52" stroke-width="1.5"/>' +
      '<text x="78" y="30" text-anchor="middle" font-size="10.5" font-weight="800" fill="#102C52">UJI PERATURAN</text>' +
      '<text x="18" y="52" font-size="9.5" font-weight="700" fill="#0F766E">• UU → UUD = MK</text>' +
      '<text x="26" y="65" font-size="8.2" fill="#475569">(Pasal 24C UUD 1945)</text>' +
      '<text x="18" y="84" font-size="9.5" font-weight="700" fill="#B45309">• Di bawah UU → UU = MA</text>' +
      '<text x="26" y="97" font-size="8.2" fill="#475569">(Pasal 24A UUD 1945)</text>' +
      '<rect x="158" y="10" width="144" height="96" rx="11" fill="#FFFBEB" stroke="#D97706" stroke-width="1.5"/>' +
      '<text x="230" y="30" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400E">PERPPU vs RUU</text>' +
      '<text x="170" y="52" font-size="9.2" font-weight="700" fill="#991B1B">• Perppu ditolak DPR:</text>' +
      '<text x="178" y="65" font-size="8.4" fill="#334155">WAJIB dicabut (Ps. 22)</text>' +
      '<text x="170" y="84" font-size="9.2" font-weight="700" fill="#166534">• RUU tidak disahkan:</text>' +
      '<text x="178" y="97" font-size="8.4" fill="#334155">Sah 30 hari (Ps. 20(5))</text>' +
      '<rect x="310" y="10" width="144" height="96" rx="11" fill="#F0FDF4" stroke="#16A34A" stroke-width="1.5"/>' +
      '<text x="382" y="30" text-anchor="middle" font-size="10.5" font-weight="800" fill="#166534">3 HAK DPR</text>' +
      '<text x="322" y="52" font-size="9.1" fill="#1E293B"><tspan font-weight="800">Interpelasi:</tspan> tanya info</text>' +
      '<text x="322" y="70" font-size="9.1" fill="#1E293B"><tspan font-weight="800">Angket:</tspan> selidiki</text>' +
      '<text x="322" y="88" font-size="9.1" fill="#1E293B"><tspan font-weight="800">Pendapat:</tspan> tindak lanjut</text>' +
      '</svg>',
      "<b>Ingat pasca-amandemen:</b> Tidak ada lagi lembaga tertinggi negara. MPR, Presiden, DPR, DPD, BPK, MA, MK, dan KY berkedudukan <b>sejajar</b>."
    ));

    /* 5. NKRI: Tangga Hierarki UU 12/2011 Pasal 7(1) */
    add("nkri", "Tangga cepat hierarki UU 12/2011 Pasal 7 ayat (1)", wrap(
      "TANGGA HUKUM · NKRI",
      "Urutan Resmi Peraturan Perundang-undangan (UU 12/2011)",
      '<svg viewBox="0 0 460 112" width="100%" style="max-width:460px;display:block;margin:0 auto" font-family="system-ui,sans-serif">' +
      '<rect x="8" y="12" width="60" height="84" rx="8" fill="#102C52"/><text x="38" y="45" text-anchor="middle" font-size="9.5" font-weight="800" fill="#FDE68A">1</text><text x="38" y="61" text-anchor="middle" font-size="8.2" font-weight="700" fill="#fff">UUD</text><text x="38" y="72" text-anchor="middle" font-size="7.8" fill="#CBD5E1">1945</text>' +
      '<rect x="72" y="20" width="60" height="76" rx="8" fill="#1E3A5F"/><text x="102" y="49" text-anchor="middle" font-size="9.5" font-weight="800" fill="#FDE68A">2</text><text x="102" y="65" text-anchor="middle" font-size="8.2" font-weight="700" fill="#fff">TAP</text><text x="102" y="76" text-anchor="middle" font-size="7.8" fill="#CBD5E1">MPR</text>' +
      '<rect x="136" y="28" width="64" height="68" rx="8" fill="#0F766E"/><text x="168" y="54" text-anchor="middle" font-size="9.5" font-weight="800" fill="#FEF3C7">3</text><text x="168" y="69" text-anchor="middle" font-size="8" font-weight="700" fill="#fff">UU /</text><text x="168" y="80" text-anchor="middle" font-size="7.8" fill="#CCFBF1">Perppu</text>' +
      '<rect x="204" y="36" width="58" height="60" rx="8" fill="#0284C7"/><text x="233" y="60" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">4</text><text x="233" y="76" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff">PP</text>' +
      '<rect x="266" y="44" width="60" height="52" rx="8" fill="#D97706"/><text x="296" y="66" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">5</text><text x="296" y="81" text-anchor="middle" font-size="8.2" font-weight="700" fill="#fff">Perpres</text>' +
      '<rect x="330" y="52" width="60" height="44" rx="8" fill="#64748B"/><text x="360" y="70" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">6</text><text x="360" y="84" text-anchor="middle" font-size="7.8" font-weight="700" fill="#fff">Perda Prov</text>' +
      '<rect x="394" y="60" width="58" height="36" rx="8" fill="#94A3B8"/><text x="423" y="75" text-anchor="middle" font-size="9" font-weight="800" fill="#fff">7</text><text x="423" y="88" text-anchor="middle" font-size="7.2" font-weight="700" fill="#fff">Perda Kab</text>' +
      '</svg>',
      "<b>Catatan emas:</b> TAP MPR tetap berada <b>di atas</b> UU/Perppu, dan <b>UU &amp; Perppu berkedudukan SETARA</b> (keduanya diuji oleh MK)."
    ));

    /* 6. BTI: Kartu 4 Identitas Negara (Pasal 35–36B) */
    add("bti", "Kartu hafalan cepat Pasal 35, 36, 36A, 36B", wrap(
      "HAFALAN KILAT · BTI",
      "4 Simbol Identitas Negara (Pasal 35–36B UUD 1945)",
      '<svg viewBox="0 0 460 88" width="100%" style="max-width:460px;display:block;margin:0 auto" font-family="system-ui,sans-serif">' +
      '<rect x="6" y="10" width="108" height="68" rx="10" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.5"/>' +
      '<text x="60" y="34" text-anchor="middle" font-size="11" font-weight="900" fill="#991B1B">PASAL 35</text>' +
      '<text x="60" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1E293B">Bendera Negara</text>' +
      '<text x="60" y="67" text-anchor="middle" font-size="8" fill="#64748B">Sang Merah Putih</text>' +
      '<rect x="120" y="10" width="108" height="68" rx="10" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="1.5"/>' +
      '<text x="174" y="34" text-anchor="middle" font-size="11" font-weight="900" fill="#1E40AF">PASAL 36</text>' +
      '<text x="174" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1E293B">Bahasa Negara</text>' +
      '<text x="174" y="67" text-anchor="middle" font-size="8" fill="#64748B">Bahasa Indonesia</text>' +
      '<rect x="234" y="10" width="108" height="68" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="1.5"/>' +
      '<text x="288" y="34" text-anchor="middle" font-size="11" font-weight="900" fill="#92400E">PASAL 36A</text>' +
      '<text x="288" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1E293B">Lambang Negara</text>' +
      '<text x="288" y="67" text-anchor="middle" font-size="8" fill="#64748B">Garuda Pancasila</text>' +
      '<rect x="348" y="10" width="106" height="68" rx="10" fill="#F0FDF4" stroke="#16A34A" stroke-width="1.5"/>' +
      '<text x="401" y="34" text-anchor="middle" font-size="11" font-weight="900" fill="#166534">PASAL 36B</text>' +
      '<text x="401" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1E293B">Lagu Kebangsaan</text>' +
      '<text x="401" y="67" text-anchor="middle" font-size="8" fill="#64748B">Indonesia Raya</text>' +
      '</svg>',
      "<b>Jembatan keledai:</b> <b>Be-Ba-La-La</b> (35 <b>Be</b>ndera · 36 <b>Ba</b>hasa · 36A <b>La</b>mbang · 36B <b>La</b>gu), lanjut aturan detail di <b>UU 24/2009</b>."
    ));

    /* 7. BHS: Papan Coret 4 Pembunuh Kalimat Efektif EYD V */
    add("bhs", "Papan coret 4 pembunuh kalimat efektif EYD V", wrap(
      "EYD V · BAHASA",
      "Coret Langsung Kalau Ketemu 4 Kesalahan Ini",
      '<svg viewBox="0 0 460 112" width="100%" style="max-width:460px;display:block;margin:0 auto" font-family="system-ui,sans-serif">' +
      '<rect x="6" y="8" width="220" height="44" rx="10" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.4"/>' +
      '<text x="18" y="26" font-size="9.8" font-weight="800" fill="#991B1B">1. PLEONASME (ganda)</text>' +
      '<text x="18" y="42" font-size="9" fill="#334155">✕ para hadirin sekalian  →  ✓ hadirin</text>' +
      '<rect x="234" y="8" width="220" height="44" rx="10" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.4"/>' +
      '<text x="246" y="26" font-size="9.8" font-weight="800" fill="#991B1B">2. TANPA SUBJEK</text>' +
      '<text x="246" y="42" font-size="9" fill="#334155">✕ Bagi peserta dilarang → ✓ Peserta dilarang</text>' +
      '<rect x="6" y="60" width="220" height="44" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="1.4"/>' +
      '<text x="18" y="78" font-size="9.8" font-weight="800" fill="#92400E">3. KATA MUBAZIR</text>' +
      '<text x="18" y="94" font-size="9" fill="#334155">✕ membahas mengenai → ✓ membahas</text>' +
      '<rect x="234" y="60" width="220" height="44" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="1.4"/>' +
      '<text x="246" y="78" font-size="9.8" font-weight="800" fill="#92400E">4. KONJUNGSI GANDA</text>' +
      '<text x="246" y="94" font-size="9" fill="#334155">✕ Walaupun..., namun... → pilih salah satu</text>' +
      '</svg>',
      "<b>Aturan EYD V favorit:</b> <i>pascasarjana</i> (serangkai), <i>bertanggung jawab</i> (pisah tanpa konfiks), <i>di luar / di dalam</i> (pisah jika menunjukkan tempat)."
    ));
  } catch (e) {
    try { console.error("twk-peta-analogi-stikman", e); } catch (_) {}
  }
})();
