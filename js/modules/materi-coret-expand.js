/* ==========================================================================
   Saku CPNS — Ekspansi Materi Visual Coret-Coretan & Stikman (v1)
   Melengkapi materi yang belum punya kartu visual mendalam:
   TWK: nkri, bti
   TIU: deret, ctabel, induktif, analitis
   Ringkas, tajam, SVG ringan (ramah CPU & HP), sesuai Kepmen PANRB 674/2026.
   ========================================================================== */
(function () {
  "use strict";
  try {
    if (typeof MATERI === "undefined") return;

    function box(title, svg, bullets, tip) {
      return (
        '<div class="mc-cx" style="margin:14px 0;padding:15px 16px;border-radius:18px;background:#FFFEFA;border:1.5px solid rgba(16,44,82,.12);box-shadow:0 8px 22px -14px rgba(16,44,82,.18);color:#0F172A">' +
        '<div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">' +
        '<span style="display:inline-block;padding:3px 10px;border-radius:999px;background:#102C52;color:#FDE68A;font-size:11px;font-weight:800;letter-spacing:.04em">CORETAN VISUAL</span>' +
        '<b style="font-size:14.5px;color:#102C52">' + title + '</b>' +
        '</div>' +
        '<div style="background:#FFFFFF;border:1px solid rgba(16,44,82,.08);border-radius:14px;padding:10px;overflow-x:auto">' + svg.replace(/font-family="system-ui,sans-serif"/g, 'font-family="Coret,cursive"') + '</div>' +
        '<ul style="margin:10px 0 6px;padding-left:18px;font-size:13.5px;line-height:1.6;color:#334155">' +
        bullets.map(function (b) { return '<li style="margin:3px 0">' + b + '</li>'; }).join("") +
        '</ul>' +
        (tip ? '<div style="margin-top:8px;padding:8px 11px;border-radius:10px;background:#FFFBEB;border-left:3.5px solid #F59E0B;font-size:12.5px;color:#78350F"><b>Trik Anti-Jebakan:</b> ' + tip + '</div>' : '') +
        '</div>'
      );
    }

    function add(id, heading, html) {
      if (typeof MATERI[id] !== "string") return;
      if (MATERI[id].indexOf(heading) >= 0) return;
      MATERI[id] += '<h4>' + heading + '</h4>' + html;
      if (typeof OUTLINE !== "undefined" && Array.isArray(OUTLINE[id])) {
        OUTLINE[id].push({ g: "Coretan dan Stikman", i: [{ t: heading }] });
      }
    }

    /* ---- 1. TWK: NKRI (3 Asas Otonomi + 6 Urusan Absolut + Djuanda 12 Mil) ---- */
    var nkriSvg =
      '<svg viewBox="0 0 420 132" width="100%" style="max-width:420px;display:block;margin:0 auto" font-family="system-ui,sans-serif">' +
      '<rect x="8" y="10" width="124" height="58" rx="10" fill="#EFF6FF" stroke="#102C52" stroke-width="1.6"/>' +
      '<text x="70" y="28" text-anchor="middle" font-size="11" font-weight="800" fill="#102C52">DESENTRALISASI</text>' +
      '<text x="70" y="44" text-anchor="middle" font-size="9.5" fill="#334155">Pusat → Daerah Otonom</text>' +
      '<text x="70" y="57" text-anchor="middle" font-size="9" fill="#0F766E">(atur &amp; urus sendiri)</text>' +
      '<rect x="148" y="10" width="124" height="58" rx="10" fill="#FEF3C7" stroke="#D97706" stroke-width="1.6"/>' +
      '<text x="210" y="28" text-anchor="middle" font-size="11" font-weight="800" fill="#92400E">DEKONSENTRASI</text>' +
      '<text x="210" y="44" text-anchor="middle" font-size="9.5" fill="#334155">Pusat → Gubernur</text>' +
      '<text x="210" y="57" text-anchor="middle" font-size="9" fill="#92400E">(wakil pemerintah pusat)</text>' +
      '<rect x="288" y="10" width="124" height="58" rx="10" fill="#DCFCE7" stroke="#15803D" stroke-width="1.6"/>' +
      '<text x="350" y="28" text-anchor="middle" font-size="11" font-weight="800" fill="#166534">TUGAS PEMBANTUAN</text>' +
      '<text x="350" y="44" text-anchor="middle" font-size="9.5" fill="#334155">Penugasan + Biaya Pusat</text>' +
      '<text x="350" y="57" text-anchor="middle" font-size="9" fill="#166534">(daerah pelaksana)</text>' +
      /* Laut teritorial + stikman */
      '<rect x="8" y="80" width="404" height="44" rx="10" fill="#F0F9FF" stroke="#0284C7" stroke-width="1.4" stroke-dasharray="5 3"/>' +
      '<circle cx="42" cy="96" r="6" fill="none" stroke="#102C52" stroke-width="2"/>' +
      '<path d="M42 102v13m0-9l-8 5m8-5l8 5m-8 4l-6 7m6-7l6 7" stroke="#102C52" stroke-width="2" stroke-linecap="round"/>' +
      '<text x="72" y="99" font-size="10.5" font-weight="800" fill="#0C4A6E">Deklarasi Djuanda (13 Des 1957) → UNCLOS 1982</text>' +
      '<text x="72" y="114" font-size="9.5" fill="#334155">Batas laut teritorial: 12 mil laut (ganti Ordonansi 1939: 3 mil)</text>' +
      '</svg>';

    add("nkri", "Skema cepat 3 asas otonomi dan batas laut NKRI", box(
      "3 Asas Otonomi Daerah + Batas Laut NKRI",
      nkriSvg,
      [
        "<b>6 Urusan Absolut Pusat (UU 23/2014):</b> Politik Luar Negeri, Pertahanan, Keamanan, Yustisi, Moneter &amp; Fiskal Nasional, serta Agama.",
        "<b>Prinsip Negara Kesatuan:</b> Pasal 1 ayat (1) UUD NRI 1945, daerah otonom tetap tunduk pada kebijakan nasional.",
        "<b>ZEE 200 mil laut:</b> hak berdaulat pemanfaatan sumber daya, bukan kedaulatan penuh seperti laut teritorial 12 mil."
      ],
      "Soal sering menukar Desentralisasi (ke daerah otonom) dengan Dekonsentrasi (ke gubernur sebagai wakil pusat). Cek kata kuncinya!"
    ));

    /* ---- 2. TWK: BTI (Segitiga Bhinneka + Pasal Kunci + Stikman Toleransi) ---- */
    var btiSvg =
      '<svg viewBox="0 0 420 128" width="100%" style="max-width:420px;display:block;margin:0 auto" font-family="system-ui,sans-serif">' +
      /* Left stickman */
      '<circle cx="72" cy="40" r="10" fill="#CCFBF1" stroke="#0F766E" stroke-width="2"/>' +
      '<path d="M72 50v28m0-18l-14 10m14-10l26-6m-26 24l-12 20m12-20l12 20" stroke="#0F766E" stroke-width="2.2" stroke-linecap="round"/>' +
      '<text x="72" y="114" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0F766E">Budaya A</text>' +
      /* Right stickman */
      '<circle cx="348" cy="40" r="10" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/>' +
      '<path d="M348 50v28m0-18l14 10m-14-10l-26-6m26 24l-12 20m12-20l12 20" stroke="#B45309" stroke-width="2.2" stroke-linecap="round"/>' +
      '<text x="348" y="114" text-anchor="middle" font-size="9.5" font-weight="700" fill="#B45309">Budaya B</text>' +
      /* Center badge */
      '<rect x="114" y="22" width="192" height="74" rx="14" fill="#EFF6FF" stroke="#102C52" stroke-width="2"/>' +
      '<text x="210" y="45" text-anchor="middle" font-size="12" font-weight="800" fill="#102C52">BHINNEKA TUNGGAL IKA</text>' +
      '<text x="210" y="63" text-anchor="middle" font-size="10.5" fill="#0F766E">Tan Hana Dharma Mangrwa</text>' +
      '<text x="210" y="80" text-anchor="middle" font-size="9.5" fill="#B45309">Pasal 18B(2) · 28I(3) · 29(2) · 32 · 36A</text>' +
      '</svg>';

    add("bti", "Peta pasal dan stikman toleransi Bhinneka Tunggal Ika", box(
      "Harmoni Keberagaman dan Dasar Hukumnya",
      btiSvg,
      [
        "<b>Pasal 18B ayat (2):</b> mengakui &amp; menghormati kesatuan masyarakat hukum adat beserta hak tradisionalnya (selaras prinsip NKRI).",
        "<b>Pasal 28I ayat (3):</b> identitas budaya &amp; hak masyarakat tradisional dihormati selaras perkembangan zaman.",
        "<b>Pasal 29 ayat (2):</b> kemerdekaan beribadah sesuai agama/kepercayaan, tidak boleh dibatalkan voting lokal bila izin sah lengkap."
      ],
      "Mayoritas ≠ boleh memaksa minoritas. Jika ada opsi 'demi ketenangan warga mayoritas', hampir pasti itu jebakan!"
    ));

    /* ---- 3. TIU: DERET (Papan Coret 4 Pola Tersering) ---- */
    var deretSvg =
      '<svg viewBox="0 0 460 124" width="100%" style="max-width:460px;display:block;margin:0 auto" font-family="Coret,cursive">' +
      '<g filter="url(#ddWob)">' +
      '<rect x="6" y="6" width="448" height="112" rx="12" fill="#FFFDF7" fill-opacity=".85" stroke="#102C52" stroke-width="2" stroke-dasharray="6 4"/>' +
      '<text x="20" y="28" font-size="13" font-weight="700" fill="#102C52">POLA 1 · BERTINGKAT:  3 → 5 → 9 → 15 → 23 → <tspan fill="#DC2626">[33]</tspan></text>' +
      '<text x="155" y="44" font-size="11.5" fill="#0F766E">+2    +4    +6    +8    +10</text>' +
      '<text x="20" y="68" font-size="13" font-weight="700" fill="#102C52">POLA 2 · LONCAT 2:  2, 10, 4, 13, 8, 16, <tspan fill="#DC2626">[16]</tspan></text>' +
      '<text x="155" y="83" font-size="11.5" fill="#B45309">×2         ×2         ×2  (suku ganjil)</text>' +
      '<text x="20" y="106" font-size="13" font-weight="700" fill="#102C52">POLA 3 · FIBONACCI:  2, 3, 5, 8, 13, 21, <tspan fill="#DC2626">[34]</tspan> <tspan font-size="11" fill="#475569">(+2 sblmnya)</tspan></text>' +
      '</g></svg>';

    add("deret", "Papan coretan 3 pola deret angka paling sering keluar", box(
      "Trik 5 Detik Membaca Deret Angka",
      deretSvg,
      [
        "<b>Naik/turun naik-turun:</b> curigai pola <b>loncat 1 atau loncat 2</b> (pisah suku ganjil &amp; genap).",
        "<b>Naik cepat lalu tajam:</b> cek perkalian, kuadrat (`n² ± k`), atau kubik (`n³ ± k`).",
        "<b>Selisih pertama belum rapi:</b> tulis baris selisih ke-2 (deret bertingkat), langsung ketahuan polanya."
      ],
      "Jangan terpaku satu aturan dari depan saja, selalu uji sampai minimal 3 lompatan berturut-turut!"
    ));

    /* ---- 4. TIU: CTABEL (Trik Estimasi Tabel & Kecukupan Data) ---- */
    var ctSvg =
      '<svg viewBox="0 0 420 112" width="100%" style="max-width:420px;display:block;margin:0 auto" font-family="system-ui,sans-serif">' +
      '<rect x="10" y="10" width="188" height="92" rx="12" fill="#F8FAFC" stroke="#102C52" stroke-width="1.5"/>' +
      '<text x="104" y="30" text-anchor="middle" font-size="11" font-weight="800" fill="#102C52">TRIK PERSEN KILAT</text>' +
      '<text x="24" y="50" font-size="10" fill="#334155">10% = geser koma 1 kiri</text>' +
      '<text x="24" y="67" font-size="10" fill="#334155">5%  = setengah dari 10%</text>' +
      '<text x="24" y="84" font-size="10" fill="#334155">1%  = geser koma 2 kiri</text>' +
      '<rect x="218" y="10" width="192" height="92" rx="12" fill="#FFFBEB" stroke="#D97706" stroke-width="1.5"/>' +
      '<text x="314" y="30" text-anchor="middle" font-size="11" font-weight="800" fill="#92400E">CEK KECUKUPAN DATA</text>' +
      '<text x="232" y="50" font-size="10" fill="#334155">1. Uji (1) saja → tunggal?</text>' +
      '<text x="232" y="67" font-size="10" fill="#334155">2. Uji (2) saja → lupakan (1)!</text>' +
      '<text x="232" y="84" font-size="10" fill="#334155">3. Baru gabung (1)+(2)</text>' +
      '</svg>';

    add("ctabel", "Coretan trik persen kilat dan kecukupan data", box(
      "Hitung Tabel Tanpa Panik dan Anti-Salah Langkah",
      ctSvg,
      [
        "<b>Estimasi dulu sebelum hitung persis:</b> bulatkan 2 angka signifikan untuk langsung membuang 2–3 opsi yang jauh.",
        "<b>Hati-hati % perubahan:</b> rumus wajib <code>(Baru − Lama) / Lama × 100%</code>, pembaginya selalu nilai <b>Lama</b>!",
        "<b>Soal x² = 16:</b> hati-hati, nilainya bisa <b>+4 atau −4</b> (tidak tunggal) kecuali soal menyebut x bilangan positif."
      ],
      "Pada soal kecukupan data, kesalahan #1 adalah masih membawa ingatan pernyataan (1) saat menguji pernyataan (2)!"
    ));

    /* ---- 5. TIU: INDUKTIF (Jembatan Kata + Generalisasi Sah) ---- */
    var indSvg =
      '<svg viewBox="0 0 420 112" width="100%" style="max-width:420px;display:block;margin:0 auto" font-family="system-ui,sans-serif">' +
      '<rect x="10" y="16" width="110" height="44" rx="10" fill="#EFF6FF" stroke="#102C52" stroke-width="1.6"/>' +
      '<text x="65" y="42" text-anchor="middle" font-size="11.5" font-weight="800" fill="#102C52">PREMIS</text>' +
      '<path d="M126 38h48" stroke="#D97706" stroke-width="2.5" marker-end="url(#arr)"/>' +
      '<defs><marker id="arr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#D97706"/></marker></defs>' +
      '<rect x="180" y="16" width="110" height="44" rx="10" fill="#DCFCE7" stroke="#15803D" stroke-width="1.6"/>' +
      '<text x="235" y="42" text-anchor="middle" font-size="11.5" font-weight="800" fill="#166534">SIMPULAN</text>' +
      '<rect x="304" y="16" width="106" height="44" rx="10" fill="#FEE2E2" stroke="#DC2626" stroke-width="1.6" stroke-dasharray="4 3"/>' +
      '<text x="357" y="36" text-anchor="middle" font-size="9.5" font-weight="800" fill="#991B1B">LEBIH LUAS?</text>' +
      '<text x="357" y="50" text-anchor="middle" font-size="9" fill="#991B1B">= LOMPATAN ❌</text>' +
      '<text x="210" y="92" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">Analogi kata: buat 1 kalimat jembatan arah tetap (A→B wajib sama urutan C→D)</text>' +
      '</svg>';

    add("induktif", "Skema jembatan logika penalaran induktif", box(
      "Cara Mengunci Simpulan Tanpa Lompatan Logika",
      indSvg,
      [
        "<b>Jembatan kalimat analogi:</b> jangan hanya cocokkan topik, uji arahnya (<i>alat → fungsi</i> beda dengan <i>fungsi → alat</i>).",
        "<b>Waspadai kata mutlak:</b> jika premis berkata <i>'sebagian'</i> atau <i>'umumnya'</i>, opsi yang berisi <i>'semua/pasti/selalu'</i> hampir selalu gugur.",
        "<b>Simpulan terkuat:</b> selalu paling dekat dengan data premis, tanpa menambah asumsi baru."
      ],
      "Opsi yang terdengar paling bijak di kehidupan nyata sering salah jika tidak tertulis atau tidak tersirat kuat di premis!"
    ));

    /* ---- 6. TIU: ANALITIS (Skema Meja Bundar 6 Kursi + Slot Urutan) ---- */
    var anSvg =
      '<svg viewBox="0 0 420 132" width="100%" style="max-width:420px;display:block;margin:0 auto" font-family="system-ui,sans-serif">' +
      /* Table circle */
      '<circle cx="115" cy="66" r="42" fill="#F8FAFC" stroke="#102C52" stroke-width="2"/>' +
      '<line x1="115" y1="24" x2="115" y2="108" stroke="#94A3B8" stroke-dasharray="3 3"/>' +
      '<line x1="78" y1="45" x2="152" y2="87" stroke="#94A3B8" stroke-dasharray="3 3"/>' +
      '<line x1="78" y1="87" x2="152" y2="45" stroke="#94A3B8" stroke-dasharray="3 3"/>' +
      '<circle cx="115" cy="18" r="10" fill="#102C52"/><text x="115" y="22" text-anchor="middle" font-size="9.5" fill="#fff" font-weight="800">1</text>' +
      '<circle cx="158" cy="42" r="10" fill="#D97706"/><text x="158" y="46" text-anchor="middle" font-size="9.5" fill="#fff" font-weight="800">2</text>' +
      '<circle cx="158" cy="90" r="10" fill="#0F766E"/><text x="158" y="94" text-anchor="middle" font-size="9.5" fill="#fff" font-weight="800">3</text>' +
      '<circle cx="115" cy="114" r="10" fill="#102C52"/><text x="115" y="118" text-anchor="middle" font-size="9.5" fill="#fff" font-weight="800">4</text>' +
      '<circle cx="72" cy="90" r="10" fill="#D97706"/><text x="72" y="94" text-anchor="middle" font-size="9.5" fill="#fff" font-weight="800">5</text>' +
      '<circle cx="72" cy="42" r="10" fill="#0F766E"/><text x="72" y="46" text-anchor="middle" font-size="9.5" fill="#fff" font-weight="800">6</text>' +
      /* Right checklist */
      '<rect x="200" y="16" width="208" height="100" rx="12" fill="#EFF6FF" stroke="#102C52" stroke-width="1.4"/>' +
      '<text x="216" y="38" font-size="10.5" font-weight="800" fill="#102C52">3 LANGKAH KUNCI POSISI:</text>' +
      '<text x="216" y="58" font-size="10" fill="#334155">1. Kunci 3 pasang berhadapan:</text>' +
      '<text x="228" y="73" font-size="10" font-weight="700" fill="#0F766E">(1–4)  ·  (2–5)  ·  (3–6)</text>' +
      '<text x="216" y="92" font-size="10" fill="#334155">2. Pasang syarat PALING KAKU dulu</text>' +
      '<text x="216" y="107" font-size="10" fill="#334155">3. Coret posisi terlarang (≠ sebelah)</text>' +
      '</svg>';

    add("analitis", "Coretan meja bundar 6 kursi dan slot posisi", box(
      "Kunci Cepat Penalaran Analitis",
      anSvg,
      [
        "<b>Meja bundar 6 kursi:</b> begitu 2 pasang berhadapan diketahui, <b>pasang ke-3 otomatis berhadapan</b>: tidak perlu tebak-tebak!",
        "<b>Urutan baris/lantai:</b> selalu gambar slot kosong <code>[1][2][3][4][5][6]</code> lalu tulis syarat yang paling mengunci (mis. tepat di ujung / berjarak tepat 2).",
        "<b>Cek cerminan:</b> jika tidak ada syarat searah/berlawanan jarum jam, urutan berputar tetap sama selama jarak &amp; pasangan berhadapan identik."
      ],
      "Jangan menebak langsung di kepala, coretan 10 detik di kertas/tombol Coret-coret jauh lebih cepat dan anti-ketuker!"
    ));

    /* ---- 8. BONUS #29: Core Values BerAKHLAK + Stikman 7 Nilai Inti ASN (prof) ---- */
    var berSvg =
      '<svg viewBox="0 0 460 112" width="100%" style="max-width:460px;display:block;margin:0 auto" font-family="system-ui,sans-serif">' +
      '<rect x="6" y="10" width="60" height="72" rx="9" fill="#EFF6FF" stroke="#102C52" stroke-width="1.4"/><text x="36" y="34" text-anchor="middle" font-size="14" font-weight="900" fill="#102C52">Ber</text><text x="36" y="52" text-anchor="middle" font-size="7.5" font-weight="700" fill="#334155">Berorientasi</text><text x="36" y="63" text-anchor="middle" font-size="7.5" fill="#475569">Pelayanan</text>' +
      '<rect x="70" y="10" width="60" height="72" rx="9" fill="#F0FDF4" stroke="#15803D" stroke-width="1.4"/><text x="100" y="34" text-anchor="middle" font-size="14" font-weight="900" fill="#166534">A</text><text x="100" y="52" text-anchor="middle" font-size="7.5" font-weight="700" fill="#334155">Akuntabel</text><text x="100" y="63" text-anchor="middle" font-size="7" fill="#475569">jujur &amp; cermat</text>' +
      '<rect x="134" y="10" width="60" height="72" rx="9" fill="#FFFBEB" stroke="#D97706" stroke-width="1.4"/><text x="164" y="34" text-anchor="middle" font-size="14" font-weight="900" fill="#92400E">K</text><text x="164" y="52" text-anchor="middle" font-size="7.5" font-weight="700" fill="#334155">Kompeten</text><text x="164" y="63" text-anchor="middle" font-size="7" fill="#475569">terus belajar</text>' +
      '<rect x="198" y="10" width="60" height="72" rx="9" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.4"/><text x="228" y="34" text-anchor="middle" font-size="14" font-weight="900" fill="#991B1B">H</text><text x="228" y="52" text-anchor="middle" font-size="7.5" font-weight="700" fill="#334155">Harmonis</text><text x="228" y="63" text-anchor="middle" font-size="7" fill="#475569">saling peduli</text>' +
      '<rect x="262" y="10" width="60" height="72" rx="9" fill="#EEF2FF" stroke="#4F46E5" stroke-width="1.4"/><text x="292" y="34" text-anchor="middle" font-size="14" font-weight="900" fill="#4338CA">L</text><text x="292" y="52" text-anchor="middle" font-size="7.5" font-weight="700" fill="#334155">Loyal</text><text x="292" y="63" text-anchor="middle" font-size="7" fill="#475569">setia NKRI</text>' +
      '<rect x="326" y="10" width="60" height="72" rx="9" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.4"/><text x="356" y="34" text-anchor="middle" font-size="14" font-weight="900" fill="#0F766E">A</text><text x="356" y="52" text-anchor="middle" font-size="7.5" font-weight="700" fill="#334155">Adaptif</text><text x="356" y="63" text-anchor="middle" font-size="7" fill="#475569">inovatif</text>' +
      '<rect x="390" y="10" width="64" height="72" rx="9" fill="#FDF4FF" stroke="#A21CAF" stroke-width="1.4"/><text x="422" y="34" text-anchor="middle" font-size="14" font-weight="900" fill="#86198F">K</text><text x="422" y="52" text-anchor="middle" font-size="7.5" font-weight="700" fill="#334155">Kolaboratif</text><text x="422" y="63" text-anchor="middle" font-size="7" fill="#475569">sinergi tim</text>' +
      '<text x="230" y="100" text-anchor="middle" font-size="9.5" font-weight="700" fill="#102C52">Employer Branding ASN: Bangga Melayani Bangsa (UU 20/2023)</text>' +
      '</svg>';

    add("prof", "Kompas Core Values BerAKHLAK (UU 20/2023)", box(
      "7 Nilai Inti ASN: Kunci Jawaban Skor 5 di Semua TKP",
      berSvg,
      [
        "<b>Berorientasi Pelayanan:</b> ramah, cekatan, solutif, tanpa diskriminasi.",
        "<b>Akuntabel &amp; Loyal:</b> berani menolak manipulasi data/suap dan tetap menjaga rahasia jabatan.",
        "<b>Adaptif &amp; Kolaboratif:</b> proaktif belajar teknologi baru dan terbuka bekerja sama lintas unit."
      ],
      "Opsi skor 5 di TKP selalu selaras dengan minimal 2 nilai BerAKHLAK sekaligus (mis. solutif + patuh prosedur)."
    ));

    /* ---- 9. BONUS #28: Keamanan Data PDP, AI, & Phishing QR/PDF (tik) ---- */
    var pdpSvg =
      '<svg viewBox="0 0 460 106" width="100%" style="max-width:460px;display:block;margin:0 auto" font-family="system-ui,sans-serif">' +
      '<rect x="6" y="10" width="144" height="86" rx="11" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.5"/>' +
      '<text x="78" y="30" text-anchor="middle" font-size="10" font-weight="800" fill="#991B1B">PHISHING QR / PDF</text>' +
      '<text x="78" y="48" text-anchor="middle" font-size="8.6" fill="#334155">Tautan .apk / form NIP</text>' +
      '<text x="78" y="61" text-anchor="middle" font-size="8.6" fill="#334155">mengatasnamakan BKN</text>' +
      '<text x="78" y="79" text-anchor="middle" font-size="8.4" font-weight="800" fill="#991B1B">Verifikasi + Lapor TI!</text>' +
      '<rect x="158" y="10" width="144" height="86" rx="11" fill="#FFFBEB" stroke="#D97706" stroke-width="1.5"/>' +
      '<text x="230" y="30" text-anchor="middle" font-size="10" font-weight="800" fill="#92400E">ETIKA AI DI KANTOR</text>' +
      '<text x="230" y="48" text-anchor="middle" font-size="8.6" fill="#334155">Boleh bantu draf,</text>' +
      '<text x="230" y="61" text-anchor="middle" font-size="8.6" fill="#334155">JANGAN unggah data NIK</text>' +
      '<text x="230" y="79" text-anchor="middle" font-size="8.4" font-weight="800" fill="#92400E">Wajib cek fakta ulang!</text>' +
      '<rect x="310" y="10" width="144" height="86" rx="11" fill="#F0FDF4" stroke="#16A34A" stroke-width="1.5"/>' +
      '<text x="382" y="30" text-anchor="middle" font-size="10" font-weight="800" fill="#166534">UU PDP (27/2022)</text>' +
      '<text x="382" y="48" text-anchor="middle" font-size="8.6" fill="#334155">Data pribadi warga</text>' +
      '<text x="382" y="61" text-anchor="middle" font-size="8.6" fill="#334155">wajib terenkripsi &amp; aman</text>' +
      '<text x="382" y="79" text-anchor="middle" font-size="8.4" font-weight="800" fill="#166534">Dilarang share ke grup!</text>' +
      '</svg>';

    add("tik", "Panduan aman AI, UU PDP, dan phishing QR/PDF", box(
      "Literasi Keamanan Digital ASN (Kepmen PANRB 674/2026)",
      pdpSvg,
      [
        "<b>Anti-Phishing:</b> jangan pernah klik tautan OTP/NIP atau file `.apk` asing, selalu konfirmasi lewat kanal resmi instansi.",
        "<b>Privasi UU PDP 27/2022:</b> dilarang mengunggah dokumen rahasia/NIK warga ke AI publik atau membagikannya ke grup chat bebas.",
        "<b>Akses Cloud:</b> aktifkan verifikasi 2 langkah (2FA) dan lapor tim TI segera bila ada email mencurigakan."
      ],
      "Opsi 'hapus email diam-diam' biasanya hanya bernilai 3–4; skor 5 selalu menyertakan <b>lapor ke tim TI / peringatan rekan</b>!"
    ));

    /* ---- 7. STIKMAN KHUSUS: PETA ANALOGI INTEGRITAS (Timbangan vs Bisik Gratifikasi) ---- */
    var intPetaSvg =
      '<div class="int-peta-stik skd-buku-card">' +
      '<div class="bk-hd"><b>Timbangan Integritas vs Godaan Gratifikasi</b></div>' +
      '<svg viewBox="0 0 460 156" width="100%" style="max-width:460px;display:block;margin:0 auto" font-family="Coret,cursive">' +
      /* Panel Kiri: Timbangan Seimbang */
      '<rect x="6" y="8" width="216" height="140" rx="12" fill="#F0FDF4" fill-opacity=".8" stroke="#16A34A" stroke-width="1.8"/>' +
      '<text x="114" y="25" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">✓ KONSISTEN (TANPA DILIHAT)</text>' +
      /* Timbangan */
      '<line x1="68" y1="68" x2="160" y2="68" stroke="#0F2744" stroke-width="2.6" stroke-linecap="round"/>' +
      '<line x1="114" y1="48" x2="114" y2="108" stroke="#0F2744" stroke-width="2.6"/>' +
      '<path d="M98 108h32" stroke="#0F2744" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="114" cy="48" r="5" fill="#F59E0B"/>' +
      /* Piring kiri */
      '<path d="M68 68l-10 20h20z" fill="none" stroke="#15803D" stroke-width="1.6"/>' +
      '<rect x="46" y="88" width="44" height="16" rx="4" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.2"/>' +
      '<text x="68" y="99" text-anchor="middle" font-size="8.5" font-weight="700" fill="#166534">UCAPAN</text>' +
      /* Piring kanan */
      '<path d="M160 68l-10 20h20z" fill="none" stroke="#15803D" stroke-width="1.6"/>' +
      '<rect x="134" y="88" width="52" height="16" rx="4" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.2"/>' +
      '<text x="160" y="99" text-anchor="middle" font-size="8.5" font-weight="700" fill="#166534">TINDAKAN</text>' +
      /* Stikman kecil tenang */
      '<circle cx="30" cy="78" r="7" fill="#DCFCE7" stroke="#166534" stroke-width="1.8"/>' +
      '<path d="M30 85v20m0-13l-8 7m8-7l9-4m-9 17l-7 13m7-13l7 13" stroke="#166534" stroke-width="1.9" stroke-linecap="round"/>' +
      '<text x="114" y="130" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">Pikiran = Ucapan = Tindakan</text>' +
      '<text x="114" y="143" text-anchor="middle" font-size="9.5" fill="#475569">Angka tetap = jujur meski sendiri</text>' +
      /* Panel Kanan: Godaan Bisik Gratifikasi */
      '<rect x="238" y="8" width="216" height="140" rx="12" fill="#FEF2F2" fill-opacity=".8" stroke="#DC2626" stroke-width="1.8"/>' +
      '<text x="346" y="25" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991B1B">✕ GODAAN GRATIFIKASI</text>' +
      /* Stikman Pembisik + Kado */
      '<circle cx="282" cy="68" r="8" fill="#E2E8F0" stroke="#475569" stroke-width="1.8"/>' +
      '<path d="M282 76v24m0-16l-10 8m10-8l18 2m-18 14l-8 16m8-16l8 16" stroke="#475569" stroke-width="2" stroke-linecap="round"/>' +
      '<rect x="297" y="76" width="18" height="14" rx="2" fill="#FDE68A" stroke="#D97706" stroke-width="1.4"/>' +
      '<path d="M306 76v14M297 83h18" stroke="#DC2626" stroke-width="1.4"/>' +
      /* Balon bisik */
      '<rect x="248" y="34" width="104" height="22" rx="8" fill="#FFFFFF" stroke="#D97706" stroke-width="1.2"/>' +
      '<text x="300" y="48" text-anchor="middle" font-size="8.8" font-weight="700" fill="#92400E">"Cuma sedikit, biasa!"</text>' +
      /* Stikman ASN Menolak */
      '<circle cx="382" cy="66" r="8" fill="#DBEAFE" stroke="#102C52" stroke-width="1.9"/>' +
      '<path d="M382 74v26m0-18l-18-2m18 2l14-6m-14 20l-9 16m9-16l9 16" stroke="#102C52" stroke-width="2" stroke-linecap="round"/>' +
      '<rect x="346" y="68" width="28" height="15" rx="4" fill="#DC2626"/>' +
      '<text x="360" y="79" text-anchor="middle" font-size="8" font-weight="700" fill="#FFFFFF">STOP!</text>' +
      /* Papan Lapor */
      '<rect x="394" y="40" width="54" height="26" rx="5" fill="#EFF6FF" stroke="#102C52" stroke-width="1.4"/>' +
      '<text x="421" y="51" text-anchor="middle" font-size="7.8" font-weight="700" fill="#102C52">LAPOR KPK</text>' +
      '<text x="421" y="62" text-anchor="middle" font-size="7.8" font-weight="700" fill="#DC2626">≤ 30 hari</text>' +
      '<text x="346" y="130" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991B1B">Terkait jabatan = WAJIB tolak/lapor</text>' +
      '<text x="346" y="143" text-anchor="middle" font-size="9.5" fill="#475569">Sekecil apa pun tetap bukan hak pribadi</text>' +
      '</svg>' +
      '</div>';

    function mountIntPetaStik() {
      var lesson = document.getElementById("lesson");
      if (!lesson || lesson.querySelector(".int-peta-stik")) return;
      var nodes = lesson.querySelectorAll(".analogi, .anx, p, div");
      for (var i = 0; i < nodes.length; i++) {
        var el = nodes[i];
        if (el.children.length > 4) continue;
        var txt = el.textContent || "";
        if (txt.indexOf("Timbangan = pikiran, ucapan, tindakan") >= 0) {
          el.insertAdjacentHTML("afterend", intPetaSvg);
          return;
        }
      }
    }
    function mountReadTime() {
      var lesson = document.getElementById("lesson");
      if (!lesson || lesson.hidden || lesson.querySelector(".skd-read-time")) return;
      /* Jangan duplikasi jika header bab sudah menampilkan badge "±X menit baca" */
      if (/menit baca/i.test((lesson.textContent || "").slice(0, 320))) return;
      var h = lesson.querySelector("h2, h3");
      if (!h) return;
      var words = (lesson.textContent || "").trim().split(/\s+/).filter(Boolean).length;
      if (words < 80) return;
      var mins = Math.max(2, Math.round(words / 180));
      var b = document.createElement("div");
      b.className = "skd-read-time";
      b.textContent = "⏱ Estimasi baca ±" + mins + " menit";
      h.insertAdjacentElement("afterend", b);
    }
    function tickMateri() {
      mountIntPetaStik();
      mountReadTime();
    }
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", tickMateri);
    } else {
      tickMateri();
    }
    new MutationObserver(window.__debounce ? window.__debounce(tickMateri, 220) : tickMateri)
      .observe(document.body, { childList: true, subtree: true });
  } catch (e) {
    try { console.error("materi-coret-expand", e); } catch (_) {}
  }
})();
