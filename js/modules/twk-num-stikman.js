/* ==========================================================================
   Saku CPNS — Stikman & Coret-Coretan Premium: TWK (bhs, uud, pancasila,
   int, bela) + TIU Numerik (hitung, cerita, banding)
   Note: Semua judul <h4> pakai "dan" (tanpa "&") agar 100% cocok di OUTLINE.
   ========================================================================== */
(function () {
  "use strict";
  try {
    if (typeof MATERI === "undefined") return;

    function stikBox(tag, bodyHtml, svgHtml) {
      return (
        '<div style="background:#FFFDF5;border:1.5px solid #F2D9A0;border-radius:18px;padding:14px 16px;margin:12px 0;color:#111827">' +
        '<div style="font-family:Caveat,\'Coret\',cursive;font-size:20px;font-weight:700;color:#0F8A5F;margin-bottom:8px;border-bottom:2px solid #EF4444;display:inline-block">' + tag + '</div>' +
        '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:14px">' +
        '<svg viewBox="0 0 80 100" width="66" height="82" aria-hidden="true">' +
        '<circle cx="30" cy="20" r="12" fill="#fff" stroke="#111827" stroke-width="3"/>' +
        '<circle cx="26" cy="18" r="1.6" fill="#111827"/><circle cx="34" cy="18" r="1.6" fill="#111827"/>' +
        '<path d="M25 24 Q30 29 35 24" fill="none" stroke="#111827" stroke-width="2.4" stroke-linecap="round"/>' +
        '<path d="M30 32 L30 62 M30 40 L54 44 M30 40 L14 52 M30 62 L18 90 M30 62 L44 90" fill="none" stroke="#111827" stroke-width="3.2" stroke-linecap="round"/>' +
        '<rect x="52" y="34" width="22" height="16" rx="3" fill="#FDE9B8" stroke="#111827" stroke-width="2.2"/>' +
        '</svg>' +
        '<div style="flex:1 1 220px;font-size:14px;line-height:1.55">' + bodyHtml + '</div>' +
        '</div>' +
        (svgHtml ? '<div style="margin-top:10px;overflow-x:auto;text-align:center">' + svgHtml + '</div>' : '') +
        '</div>'
      );
    }

    function add(id, groupName, heading, html) {
      if (typeof MATERI[id] !== "string") return;
      if (MATERI[id].indexOf("<h4>" + heading + "</h4>") >= 0) return;
      MATERI[id] += "<h4>" + heading + "</h4>" + html;
      if (typeof OUTLINE !== "undefined" && Array.isArray(OUTLINE[id])) {
        OUTLINE[id].push({ g: groupName, i: [{ t: heading }] });
      }
    }

    /* ==================== TWK ==================== */

    // 1. Bahasa Indonesia (bhs) — sebelumnya belum ada SVG!
    var bhsSvg =
      '<svg viewBox="0 0 360 116" width="360" height="116" style="max-width:100%" aria-label="Peta 4 jebakan EYD V dan Kalimat Efektif">' +
      '<rect x="6" y="8" width="168" height="46" rx="10" fill="#EFF6FF" stroke="#102C52" stroke-width="1.6"/>' +
      '<text x="90" y="27" text-anchor="middle" font-size="12" font-weight="800" fill="#102C52">di + tempat = PISAH</text>' +
      '<text x="90" y="44" text-anchor="middle" font-size="11" fill="#334155">di kantor ✓ · diubah ✓ (kerja)</text>' +
      '<rect x="186" y="8" width="168" height="46" rx="10" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.6"/>' +
      '<text x="270" y="27" text-anchor="middle" font-size="12" font-weight="800" fill="#B91C1C">Hapus Pleonasme!</text>' +
      '<text x="270" y="44" text-anchor="middle" font-size="11" fill="#334155">para hadirin ✗ → hadirin ✓</text>' +
      '<rect x="6" y="62" width="168" height="46" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="1.6"/>' +
      '<text x="90" y="81" text-anchor="middle" font-size="12" font-weight="800" fill="#92400E">Koma Wajib Sebelum:</text>' +
      '<text x="90" y="98" text-anchor="middle" font-size="11" fill="#334155">, sedangkan · , melainkan · , yaitu</text>' +
      '<rect x="186" y="62" width="168" height="46" rx="10" fill="#ECFDF5" stroke="#059669" stroke-width="1.6"/>' +
      '<text x="270" y="81" text-anchor="middle" font-size="12" font-weight="800" fill="#065F46">Gagasan Utama</text>' +
      '<text x="270" y="98" text-anchor="middle" font-size="11" fill="#334155">Cek Kalimat 1 (Deduktif) / Akhir</text>' +
      '</svg>';
    add("bhs", "Stikman TWK", "Coret-coretan Stikman: 4 Jebakan EYD V dan Kalimat Efektif",
      stikBox("Kunci 100% Benar Bahasa Indonesia",
        "Soal TWK Bahasa Indonesia sering menjebak di <b>kehematan kata</b> (<i>saling tolong-menolong</i> ✗), <b>penulisan di-</b>, tanda <b>koma intrakalimat</b>, dan <b>inti kalimat (S–P)</b>. Coret dulu kata mubazirnya!",
        bhsSvg));

    // 2. UUD 1945 (uud) — Checks & Balances + Pemakzulan
    var uudSvg =
      '<svg viewBox="0 0 360 118" width="360" height="118" style="max-width:100%" aria-label="Bagan sejajar lembaga negara dan alur pemakzulan">' +
      '<rect x="120" y="6" width="120" height="24" rx="6" fill="#102C52"/><text x="180" y="22" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">UUD 1945 (Tertinggi)</text>' +
      '<line x1="180" y1="30" x2="180" y2="42" stroke="#102C52" stroke-width="1.8"/>' +
      '<line x1="36" y1="42" x2="324" y2="42" stroke="#102C52" stroke-width="1.8"/>' +
      '<rect x="10" y="48" width="60" height="24" rx="6" fill="#DBEAFE" stroke="#102C52"/><text x="40" y="64" text-anchor="middle" font-size="11" font-weight="700">MPR</text>' +
      '<rect x="78" y="48" width="64" height="24" rx="6" fill="#FEF3C7" stroke="#D97706"/><text x="110" y="64" text-anchor="middle" font-size="11" font-weight="700">Presiden</text>' +
      '<rect x="150" y="48" width="64" height="24" rx="6" fill="#DBEAFE" stroke="#102C52"/><text x="182" y="64" text-anchor="middle" font-size="11" font-weight="700">DPR/DPD</text>' +
      '<rect x="222" y="48" width="64" height="24" rx="6" fill="#DCFCE7" stroke="#059669"/><text x="254" y="64" text-anchor="middle" font-size="11" font-weight="700">MA/MK/KY</text>' +
      '<rect x="294" y="48" width="56" height="24" rx="6" fill="#F3E8FF" stroke="#7C3AED"/><text x="322" y="64" text-anchor="middle" font-size="11" font-weight="700">BPK</text>' +
      '<rect x="18" y="84" width="324" height="28" rx="8" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.4"/>' +
      '<text x="180" y="102" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991B1B">Alur Pemakzulan (Ps 7A–7B): DPR (usul) → MK (periksa) → MPR (putus)</text>' +
      '</svg>';
    add("uud", "Stikman TWK", "Coret-coretan Stikman: Lembaga Sejajar dan Alur Pemakzulan",
      stikBox("Hafalan Wajib UUD 1945",
        "Setelah amandemen, <b>tidak ada lembaga tertinggi negara</b> — semua lembaga sejajar di bawah UUD 1945. Presiden tidak bisa membubarkan DPR (Pasal 7C), dan pemakzulan wajib melewati <b>DPR → MK → MPR</b>.",
        uudSvg));

    // 3. Pancasila (pancasila) — Kompas Anti-Tertukar Sila 2 vs 3 vs 4 vs 5
    var panSvg =
      '<svg viewBox="0 0 360 112" width="360" height="112" style="max-width:100%" aria-label="Kompas beda Sila 2, 3, 4, dan 5">' +
      '<rect x="6" y="6" width="168" height="46" rx="10" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.5"/>' +
      '<text x="90" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#991B1B">Sila 2 · Kemanusiaan</text>' +
      '<text x="90" y="41" text-anchor="middle" font-size="10.5" fill="#334155">Martabat manusia, HAM, empati</text>' +
      '<rect x="186" y="6" width="168" height="46" rx="10" fill="#ECFDF5" stroke="#059669" stroke-width="1.5"/>' +
      '<text x="270" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#065F46">Sila 3 · Persatuan</text>' +
      '<text x="270" y="41" text-anchor="middle" font-size="10.5" fill="#334155">Rela berkorban, produk lokal, NKRI</text>' +
      '<rect x="6" y="60" width="168" height="46" rx="10" fill="#EFF6FF" stroke="#102C52" stroke-width="1.5"/>' +
      '<text x="90" y="78" text-anchor="middle" font-size="12" font-weight="800" fill="#102C52">Sila 4 · Kerakyatan</text>' +
      '<text x="90" y="95" text-anchor="middle" font-size="10.5" fill="#334155">Musyawarah, tidak paksakan kehendak</text>' +
      '<rect x="186" y="60" width="168" height="46" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="1.5"/>' +
      '<text x="270" y="78" text-anchor="middle" font-size="12" font-weight="800" fill="#92400E">Sila 5 · Keadilan Sosial</text>' +
      '<text x="270" y="95" text-anchor="middle" font-size="10.5" fill="#334155">Hak-kewajiban seimbang, hidup hemat</text>' +
      '</svg>';
    add("pancasila", "Stikman TWK", "Coret-coretan Stikman: Kompas Sila 2, 3, 4, dan 5 Anti-Tertukar",
      stikBox("Jangan Ketuker Sila 2 vs 5!",
        "Tanya 1 hal di soal kasus: fokusnya ke <b>martabat/nyawa individu</b> (Sila 2), <b>keutuhan bangsa/persatuan</b> (Sila 3), <b>proses rapat/keputusan</b> (Sila 4), atau <b>pemerataan hak/upah/fasilitas</b> (Sila 5)?",
        panSvg));

    // 4. Integritas (int) — Gratifikasi vs Suap vs Pemerasan
    var intSvg =
      '<svg viewBox="0 0 360 88" width="360" height="88" style="max-width:100%" aria-label="Beda Gratifikasi, Suap, dan Pemerasan">' +
      '<rect x="6" y="10" width="110" height="68" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="1.6"/>' +
      '<text x="61" y="30" text-anchor="middle" font-size="12" font-weight="800" fill="#92400E">Gratifikasi</text>' +
      '<text x="61" y="48" text-anchor="middle" font-size="10.5" fill="#334155">Pemberian pasif</text>' +
      '<text x="61" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="#059669">Lapor ≤30 hari kerja</text>' +
      '<rect x="125" y="10" width="110" height="68" rx="10" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.6"/>' +
      '<text x="180" y="30" text-anchor="middle" font-size="12" font-weight="800" fill="#991B1B">Suap</text>' +
      '<text x="180" y="48" text-anchor="middle" font-size="10.5" fill="#334155">Ada kesepakatan</text>' +
      '<text x="180" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="#B91C1C">Keduanya pidana</text>' +
      '<rect x="244" y="10" width="110" height="68" rx="10" fill="#F3E8FF" stroke="#7C3AED" stroke-width="1.6"/>' +
      '<text x="299" y="30" text-anchor="middle" font-size="12" font-weight="800" fill="#5B21B6">Pemerasan</text>' +
      '<text x="299" y="48" text-anchor="middle" font-size="10.5" fill="#334155">ASN memaksa</text>' +
      '<text x="299" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="#5B21B6">Pemberi = korban</text>' +
      '</svg>';
    add("int", "Stikman TWK", "Coret-coretan Stikman: Beda Gratifikasi, Suap, dan Pemerasan",
      stikBox("Cek Niat dan Inisiatifnya!",
        "<b>Gratifikasi</b> = diberi hadiah tanpa janji (wajib lapor KPK maksimal <b>30 hari kerja</b>). <b>Suap</b> = ada transaksi/kesepakatan kedua pihak. <b>Pemerasan</b> = pejabat menyalahgunakan wewenang memaksa warga bayar.",
        intSvg));

    // 5. Bela Negara (bela) — Piramida Sishankamrata
    var belaSvg =
      '<svg viewBox="0 0 360 96" width="360" height="96" style="max-width:100%" aria-label="Piramida Sishankamrata">' +
      '<polygon points="180,6 246,36 114,36" fill="#102C52"/><text x="180" y="29" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">UTAMA: TNI / Polri</text>' +
      '<polygon points="110,40 250,40 284,64 76,64" fill="#F59E0B"/><text x="180" y="56" text-anchor="middle" font-size="11" font-weight="800" fill="#102C52">CADANGAN: Komcad (Sukarela)</text>' +
      '<polygon points="72,68 288,68 326,92 34,92" fill="#E2E8F0" stroke="#102C52"/><text x="180" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#102C52">PENDUKUNG: Warga, ASN, Sarana dan SDA</text>' +
      '</svg>';
    add("bela", "Stikman TWK", "Coret-coretan Stikman: Piramida Sishankamrata",
      stikBox("Hafal 3 Lapis Pertahanan!",
        "<b>Pasal 30 ayat (2) UUD 1945:</b> TNI dan Polri adalah <b>kekuatan utama</b>, sedangkan rakyat adalah <b>kekuatan pendukung</b>. Komcad bersifat <b>sukarela</b> untuk memperkuat komponen utama saat mobilisasi.",
        belaSvg));

    /* ==================== TIU NUMERIK ==================== */

    // 6. Berhitung Cepat (hitung)
    var hitSvg =
      '<svg viewBox="0 0 360 112" width="360" height="112" style="max-width:100%" aria-label="Coretan rumus kilat aljabar dan pecahan istimewa">' +
      '<rect x="6" y="6" width="348" height="46" rx="10" fill="#102C52"/>' +
      '<text x="180" y="25" text-anchor="middle" font-size="12.5" font-weight="800" fill="#FDE68A">(a + b)² − (a − b)² = 4ab   |   a² − b² = (a + b)(a − b)</text>' +
      '<text x="180" y="43" text-anchor="middle" font-size="11" fill="#E2E8F0">Jangan pernah kuadratkan angka ratusan/ribuan secara manual!</text>' +
      '<rect x="6" y="60" width="348" height="46" rx="10" fill="#ECFDF5" stroke="#059669" stroke-width="1.5"/>' +
      '<text x="180" y="79" text-anchor="middle" font-size="12" font-weight="800" fill="#065F46">Pecahan Istimewa Wajib Hafal:</text>' +
      '<text x="180" y="97" text-anchor="middle" font-size="11.5" font-weight="700" fill="#111827">1/6=16,67% · 1/8=12,5% · 3/8=37,5% · 5/8=62,5% · 7/8=87,5%</text>' +
      '</svg>';
    add("hitung", "Coretan Numerik", "Coret-coretan Kilat: Aljabar 4ab dan Pecahan Istimewa",
      stikBox("Selesai dalam 5 Detik!",
        "Kalau ketemu kuadrat besar seperti <code>2028² − 2012²</code>, langsung pecah jadi <code>(2028+2012)(2028−2012)</code>. Kalau ada persen ganjil seperti <code>87,5%</code> atau <code>16⅔%</code>, ubah ke <b>7/8</b> dan <b>1/6</b>!",
        hitSvg));

    // 7. Soal Cerita (cerita)
    var cerSvg =
      '<svg viewBox="0 0 360 112" width="360" height="112" style="max-width:100%" aria-label="Segitiga JKW dan rumus berpapasan menyusul">' +
      '<polygon points="74,10 132,102 16,102" fill="#FFFBEB" stroke="#D97706" stroke-width="2"/>' +
      '<line x1="45" y1="56" x2="103" y2="56" stroke="#D97706" stroke-width="1.8"/>' +
      '<line x1="74" y1="56" x2="74" y2="102" stroke="#D97706" stroke-width="1.8"/>' +
      '<text x="74" y="45" text-anchor="middle" font-size="16" font-weight="800" fill="#102C52">J</text>' +
      '<text x="51" y="88" text-anchor="middle" font-size="15" font-weight="800" fill="#102C52">K</text>' +
      '<text x="97" y="88" text-anchor="middle" font-size="15" font-weight="800" fill="#102C52">W</text>' +
      '<rect x="150" y="10" width="204" height="44" rx="10" fill="#EFF6FF" stroke="#102C52" stroke-width="1.5"/>' +
      '<text x="252" y="29" text-anchor="middle" font-size="12" font-weight="800" fill="#102C52">Berpapasan: t = J ÷ (v₁ + v₂)</text>' +
      '<text x="252" y="46" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0F8A5F">Menyusul: t = ΔJ ÷ (v₂ − v₁)</text>' +
      '<rect x="150" y="60" width="204" height="44" rx="10" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.5"/>' +
      '<text x="252" y="79" text-anchor="middle" font-size="11.5" font-weight="800" fill="#991B1B">Senilai (naik-naik): Kali Silang</text>' +
      '<text x="252" y="96" text-anchor="middle" font-size="11.5" font-weight="800" fill="#991B1B">Berbalik (pekerja-hari): Kali Lurus</text>' +
      '</svg>';
    add("cerita", "Coretan Numerik", "Coret-coretan Kilat: Segitiga JKW, Berpapasan, dan Berbalik Nilai",
      stikBox("Tutup Huruf yang Ditanya!",
        "Mau cari <b>W</b>? Tutup W → sisa <b>J ÷ K</b>. Untuk proyek pekerja vs hari (makin banyak pekerja makin cepat), pakai <b>kali lurus</b>: <code>P₁ × H₁ = P₂ × H₂</code>!",
        cerSvg));

    // 8. Perbandingan Kuantitatif (banding)
    var banSvg =
      '<svg viewBox="0 0 360 92" width="360" height="92" style="max-width:100%" aria-label="4 jalan pintas perbandingan P vs Q">' +
      '<rect x="6" y="8" width="168" height="36" rx="8" fill="#EFF6FF" stroke="#102C52"/>' +
      '<text x="90" y="30" text-anchor="middle" font-size="11.5" font-weight="700" fill="#102C52">a% dari b = b% dari a</text>' +
      '<rect x="186" y="8" width="168" height="36" rx="8" fill="#ECFDF5" stroke="#059669"/>' +
      '<text x="270" y="30" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065F46">Coret suku sama di P dan Q</text>' +
      '<rect x="6" y="50" width="168" height="36" rx="8" fill="#FFFBEB" stroke="#D97706"/>' +
      '<text x="90" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400E">Uji x = 0, 1, −1, dan 1/2</text>' +
      '<rect x="186" y="50" width="168" height="36" rx="8" fill="#FEF2F2" stroke="#DC2626"/>' +
      '<text x="270" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991B1B">2 hasil beda → Tdk dpt ditentukan</text>' +
      '</svg>';
    add("banding", "Coretan Numerik", "Coret-coretan Kilat: 4 Jalan Pintas P vs Q Tanpa Hitung Penuh",
      stikBox("Jangan Hitung Kalau Bisa Dicoret!",
        "Jika soal menanyakan perbandingan <code>x²</code> vs <code>x</code> tanpa syarat <code>x &gt; 1</code>, langsung uji <code>x = 1/2</code> (hasil <code>x² &lt; x</code>) dan <code>x = 2</code> (hasil <code>x² &gt; x</code>) → jawabannya pasti <b>Tidak dapat ditentukan</b>!",
        banSvg));

  } catch (e) { try { console.error("twk-num-stikman", e); } catch (_) {} }
})();

/* ---- Coret-coretan Stikman khusus "Dasar hukum identitas dan keberagaman" (nas) ---- */
(function () {
  "use strict";
  try {
    if (typeof MATERI === "undefined" || typeof MATERI.nas !== "string") return;
    if (MATERI.nas.indexOf("nas-hukum-stik") >= 0) return;
    var anchor = "<h4>Dasar hukum identitas dan keberagaman</h4>";
    var idx = MATERI.nas.indexOf(anchor);
    if (idx < 0) return;

    var card =
      '<div id="nas-hukum-stik" style="background:#FFFDF5;border:1.5px solid #F2D9A0;border-radius:18px;padding:14px 16px;margin:10px 0 14px;color:#111827">' +
      '<div style="font-family:Caveat,\'Coret\',cursive;font-size:21px;font-weight:700;color:#0F8A5F;margin-bottom:8px;border-bottom:2px solid #EF4444;display:inline-block">Peta Stikman: Pasal = Objeknya (UU 24/2009)</div>' +
      '<svg viewBox="0 0 360 218" width="360" height="218" style="display:block;margin:4px auto;max-width:100%;height:auto" role="img" aria-label="Coretan stikman Pasal 35, 36, 36A, 36B, 32, 18B ayat 2, dan 28I ayat 3">' +
      /* Baris 1: 4 Identitas Negara */
      '<rect x="4" y="4" width="82" height="96" rx="10" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.5"/>' +
      '<g class="stk-bob"><circle cx="28" cy="24" r="6.5" fill="#fff" stroke="#111827" stroke-width="2"/><path d="M28 31v16M28 37l12-4M28 47l-6 12M28 47l6 12" fill="none" stroke="#111827" stroke-width="2" stroke-linecap="round"/></g>' +
      '<line x1="42" y1="16" x2="42" y2="56" stroke="#111827" stroke-width="2"/>' +
      '<g class="stk-wave"><rect x="42" y="16" width="32" height="9" fill="#DC2626"/><rect x="42" y="25" width="32" height="9" fill="#fff" stroke="#111827" stroke-width="1"/></g>' +
      '<text x="45" y="76" text-anchor="middle" font-size="11.5" font-weight="800" fill="#991B1B">Pasal 35</text>' +
      '<text x="45" y="91" text-anchor="middle" font-size="10" fill="#334155">Bendera RI</text>' +

      '<rect x="94" y="4" width="82" height="96" rx="10" fill="#EFF6FF" stroke="#102C52" stroke-width="1.5"/>' +
      '<g class="stk-bob"><circle cx="116" cy="30" r="6.5" fill="#fff" stroke="#111827" stroke-width="2"/><path d="M116 37v14M116 42l10-4M116 51l-5 10M116 51l5 10" fill="none" stroke="#111827" stroke-width="2" stroke-linecap="round"/></g>' +
      '<g class="stk-pop"><rect x="128" y="14" width="42" height="22" rx="6" fill="#fff" stroke="#102C52" stroke-width="1.4"/><text x="149" y="28" text-anchor="middle" font-size="9" font-weight="800" fill="#102C52">B. INDO</text></g>' +
      '<text x="135" y="76" text-anchor="middle" font-size="11.5" font-weight="800" fill="#102C52">Pasal 36</text>' +
      '<text x="135" y="91" text-anchor="middle" font-size="10" fill="#334155">Bahasa Negara</text>' +

      '<rect x="184" y="4" width="82" height="96" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="1.5"/>' +
      '<g class="stk-pop"><path d="M225 14 L244 21 V38 C244 49 235 56 225 60 C215 56 206 49 206 38 V21 Z" fill="#FDE68A" stroke="#B45309" stroke-width="1.8"/><text x="225" y="41" text-anchor="middle" font-size="14" fill="#92400E">★</text></g>' +
      '<text x="225" y="76" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400E">Pasal 36A</text>' +
      '<text x="225" y="91" text-anchor="middle" font-size="10" fill="#334155">Garuda &amp; BTI</text>' +

      '<rect x="274" y="4" width="82" height="96" rx="10" fill="#ECFDF5" stroke="#059669" stroke-width="1.5"/>' +
      '<g class="stk-wave"><circle cx="298" cy="30" r="6.5" fill="#fff" stroke="#111827" stroke-width="2"/><path d="M298 37v14M298 42l12-6M298 51l-5 10M298 51l5 10" fill="none" stroke="#111827" stroke-width="2" stroke-linecap="round"/></g>' +
      '<text x="330" y="34" text-anchor="middle" font-size="22" font-weight="800" fill="#059669" class="stk-pop">♫</text>' +
      '<text x="315" y="76" text-anchor="middle" font-size="11.5" font-weight="800" fill="#065F46">Pasal 36B</text>' +
      '<text x="315" y="91" text-anchor="middle" font-size="10" fill="#334155">Indonesia Raya</text>' +

      /* Strip UU 24/2009 */
      '<rect x="4" y="106" width="352" height="22" rx="8" fill="#102C52"/>' +
      '<text x="180" y="121" text-anchor="middle" font-size="10.5" font-weight="700" fill="#FDE68A">Keempatnya diatur lanjut di UU 24/2009 (Bendera, Bahasa, Lambang, Lagu)</text>' +

      /* Baris 2: 3 Pilar Keberagaman & Budaya */
      '<rect x="4" y="136" width="112" height="78" rx="10" fill="#EFF6FF" stroke="#102C52" stroke-width="1.4"/>' +
      '<text x="60" y="160" text-anchor="middle" font-size="12" font-weight="800" fill="#102C52">Pasal 32</text>' +
      '<text x="60" y="178" text-anchor="middle" font-size="10.5" fill="#334155">Kebudayaan &amp;</text>' +
      '<text x="60" y="194" text-anchor="middle" font-size="10.5" font-weight="700" fill="#102C52">Bahasa Daerah</text>' +

      '<rect x="124" y="136" width="112" height="78" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="1.4"/>' +
      '<text x="180" y="160" text-anchor="middle" font-size="12" font-weight="800" fill="#92400E">Pasal 18B (2)</text>' +
      '<text x="180" y="178" text-anchor="middle" font-size="10.5" fill="#334155">Masyarakat</text>' +
      '<text x="180" y="194" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400E">Hukum Adat</text>' +

      '<rect x="244" y="136" width="112" height="78" rx="10" fill="#ECFDF5" stroke="#059669" stroke-width="1.4"/>' +
      '<text x="300" y="160" text-anchor="middle" font-size="12" font-weight="800" fill="#065F46">Pasal 28I (3)</text>' +
      '<text x="300" y="178" text-anchor="middle" font-size="10.5" fill="#334155">Identitas Budaya</text>' +
      '<text x="300" y="194" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065F46">&amp; Hak Tradisional</text>' +
      '</svg></div>';

    var pos = idx + anchor.length;
    MATERI.nas = MATERI.nas.slice(0, pos) + card + MATERI.nas.slice(pos);
  } catch (e) { try { console.error("nas-hukum-stik", e); } catch (_) {} }
})();
