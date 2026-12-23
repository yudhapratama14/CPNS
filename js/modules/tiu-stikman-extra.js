/* ==========================================================================
   Saku CPNS — Stikman & Coret-Coretan Tambahan (khusus TIU: Silogisme,
   Figural Analogi, serta Jaring-Jaring Kubus & Lipatan Kertas #53)
   ========================================================================== */
(function () {
  "use strict";
  try {
    if (typeof MATERI === "undefined") return;

    function stikCard(title, bodyHtml, drawSvg) {
      return (
        '<div style="background:#FFFDF5;border:1.5px solid #F2D9A0;border-radius:18px;padding:14px 16px;margin:12px 0;color:#111827">' +
        '<div style="font-family:Caveat,\'Coret\',cursive;font-size:20px;font-weight:700;color:#0F8A5F;margin-bottom:8px;border-bottom:2px solid #EF4444;display:inline-block">' + title + '</div>' +
        '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:14px">' +
        '<svg viewBox="0 0 80 100" width="70" height="88" aria-hidden="true">' +
        '<circle cx="30" cy="20" r="12" fill="#fff" stroke="#111827" stroke-width="3"/>' +
        '<circle cx="26" cy="18" r="1.6" fill="#111827"/><circle cx="34" cy="18" r="1.6" fill="#111827"/>' +
        '<path d="M25 24 Q30 29 35 24" fill="none" stroke="#111827" stroke-width="2.4" stroke-linecap="round"/>' +
        '<path d="M30 32 L30 62 M30 40 L54 44 M30 40 L14 52 M30 62 L18 90 M30 62 L44 90" fill="none" stroke="#111827" stroke-width="3.2" stroke-linecap="round"/>' +
        '<rect x="52" y="34" width="22" height="16" rx="3" fill="#FDE9B8" stroke="#111827" stroke-width="2.2"/>' +
        '</svg>' +
        '<div style="flex:1 1 220px;font-size:14.5px;line-height:1.5">' + bodyHtml + '</div>' +
        '</div>' +
        (drawSvg ? '<div style="margin-top:10px;overflow-x:auto;text-align:center">' + drawSvg + '</div>' : '') +
        '</div>'
      );
    }

    function addSec(id, heading, html) {
      if (typeof MATERI[id] !== "string") return;
      if (MATERI[id].indexOf("<h4>" + heading + "</h4>") >= 0) return;
      MATERI[id] += "<h4>" + heading + "</h4>" + html;
      if (typeof OUTLINE !== "undefined" && Array.isArray(OUTLINE[id])) {
        OUTLINE[id].push({ g: "Coretan & Stikman TIU", i: [{ t: heading }] });
      }
    }

    /* ---- 1. SILOGISME: Diagram Venn + Modus Tollens ---- */
    var siloSvg =
      '<svg viewBox="0 0 360 112" width="360" height="112" style="max-width:100%" aria-label="Diagram Venn dan Rantai Implikasi Silogisme">' +
      '<ellipse cx="95" cy="56" rx="76" ry="44" fill="#E5EDFF" stroke="#102C52" stroke-width="2.2"/>' +
      '<ellipse cx="95" cy="62" rx="46" ry="26" fill="#FDE9B8" stroke="#D97706" stroke-width="2.2"/>' +
      '<text x="95" y="32" text-anchor="middle" font-size="13" font-weight="700" fill="#102C52">B (Pegawai)</text>' +
      '<text x="95" y="66" text-anchor="middle" font-size="13" font-weight="700" fill="#92400E">A (Disiplin)</text>' +
      '<line x1="185" y1="14" x2="185" y2="98" stroke="#CBD5E1" stroke-dasharray="4 4" stroke-width="2"/>' +
      '<text x="272" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#102C52">Rantai Implikasi</text>' +
      '<text x="272" y="54" text-anchor="middle" font-size="15" font-weight="700" fill="#0F8A5F">P → Q → R  ≡  P → R</text>' +
      '<text x="272" y="80" text-anchor="middle" font-size="14" font-weight="700" fill="#DC2626">~R  ⇒  ~Q  ⇒  ~P</text>' +
      '<text x="272" y="100" text-anchor="middle" font-size="11" fill="#475569">(Modus Tollens: balik + negasi)</text>' +
      '</svg>';
    addSec(
      "silo",
      "Coret-coretan Stikman: Venn dan Rantai Implikasi",
      stikCard(
        "Konsep Cepat Silogisme",
        "Gambar lingkaran di dalam lingkaran untuk <b>Semua A adalah B</b>. Kalau ada rantai <b>P → Q → R</b>, negasinya selalu dibalik dari belakang: <b>~R ⇒ ~P</b>. Jangan pernah menyimpulkan <b>~P ⇒ ~R</b> (jebakan sesat pikir!).",
        siloSvg
      )
    );

    /* ---- 2. FIGURAL ANALOGI: Peta 4-Langkah ---- */
    var analSvg =
      '<svg viewBox="0 0 360 88" width="360" height="88" style="max-width:100%" aria-label="Peta transformasi figural analogi">' +
      '<rect x="10" y="14" width="60" height="60" rx="8" fill="#fff" stroke="#111827" stroke-width="2"/>' +
      '<polygon points="40,24 56,60 24,60" fill="#111827"/>' +
      '<text x="86" y="49" font-size="18" font-weight="800" fill="#D97706">→</text>' +
      '<rect x="108" y="14" width="60" height="60" rx="8" fill="#fff" stroke="#111827" stroke-width="2"/>' +
      '<polygon points="138,60 154,24 122,24" fill="#fff" stroke="#111827" stroke-width="2.2"/>' +
      '<text x="178" y="49" font-size="18" font-weight="800" fill="#102C52">::</text>' +
      '<rect x="198" y="14" width="60" height="60" rx="8" fill="#fff" stroke="#111827" stroke-width="2"/>' +
      '<path d="M214 58 L228 24 L244 58" fill="none" stroke="#111827" stroke-width="3"/>' +
      '<text x="274" y="49" font-size="18" font-weight="800" fill="#D97706">→</text>' +
      '<rect x="296" y="14" width="60" height="60" rx="8" fill="#FEF3C7" stroke="#D97706" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<text x="326" y="51" text-anchor="middle" font-size="24" font-weight="800" fill="#92400E">?</text>' +
      '</svg>';
    addSec(
      "figanalogi",
      "Coret-coretan Stikman: Peta 4 Langkah Figural Analogi",
      stikCard(
        "Ubah Jadi Kata Kerja!",
        "Tulis perubahan dari gambar 1 ke gambar 2 jadi <b>kata kerja pendek</b>: misalnya <i>putar 180°, balik warna (hitam↔putih), tukar ukuran</i>. Terapkan kata kerja yang sama ke gambar 3!",
        analSvg
      )
    );

    /* ---- 3. #53 JARING-JARING KUBUS & LIPATAN KERTAS ---- */
    var kubusSvg =
      '<svg viewBox="0 0 360 120" width="360" height="120" style="max-width:100%" aria-label="Jaring-jaring kubus sisi berhadapan dan lipatan kertas">' +
      '<g transform="translate(16,8)">' +
      '<rect x="28" y="0" width="28" height="28" fill="#DBEAFE" stroke="#102C52" stroke-width="2"/><text x="42" y="19" text-anchor="middle" font-size="13" font-weight="700">1</text>' +
      '<rect x="0" y="28" width="28" height="28" fill="#FEF3C7" stroke="#92400E" stroke-width="2"/><text x="14" y="47" text-anchor="middle" font-size="13" font-weight="700">2</text>' +
      '<rect x="28" y="28" width="28" height="28" fill="#DCFCE7" stroke="#166534" stroke-width="2"/><text x="42" y="47" text-anchor="middle" font-size="13" font-weight="700">3</text>' +
      '<rect x="56" y="28" width="28" height="28" fill="#FEF3C7" stroke="#92400E" stroke-width="2"/><text x="70" y="47" text-anchor="middle" font-size="13" font-weight="700">4</text>' +
      '<rect x="28" y="56" width="28" height="28" fill="#DBEAFE" stroke="#102C52" stroke-width="2"/><text x="42" y="75" text-anchor="middle" font-size="13" font-weight="700">5</text>' +
      '<rect x="28" y="84" width="28" height="28" fill="#DCFCE7" stroke="#166534" stroke-width="2"/><text x="42" y="103" text-anchor="middle" font-size="13" font-weight="700">6</text>' +
      '<text x="112" y="34" font-size="11.5" font-weight="700" fill="#102C52">1 ↔ 5 (biru)</text>' +
      '<text x="112" y="54" font-size="11.5" font-weight="700" fill="#92400E">2 ↔ 4 (kuning)</text>' +
      '<text x="112" y="74" font-size="11.5" font-weight="700" fill="#166534">3 ↔ 6 (hijau)</text>' +
      '<text x="112" y="96" font-size="10.5" fill="#475569">Loncat 1 kotak =</text>' +
      '<text x="112" y="109" font-size="10.5" fill="#475569">BERHADAPAN</text>' +
      '</g>' +
      '<line x1="212" y1="12" x2="212" y2="108" stroke="#CBD5E1" stroke-dasharray="4 4" stroke-width="2"/>' +
      '<g transform="translate(226,18)">' +
      '<rect x="0" y="14" width="44" height="44" fill="#F8FAFC" stroke="#111827" stroke-width="2"/>' +
      '<line x1="22" y1="14" x2="22" y2="58" stroke="#EF4444" stroke-dasharray="3 2" stroke-width="1.6"/>' +
      '<line x1="0" y1="36" x2="44" y2="36" stroke="#EF4444" stroke-dasharray="3 2" stroke-width="1.6"/>' +
      '<circle cx="11" cy="25" r="4" fill="#111827"/>' +
      '<text x="54" y="42" font-size="16" font-weight="800" fill="#D97706">→</text>' +
      '<rect x="74" y="14" width="44" height="44" fill="#F8FAFC" stroke="#111827" stroke-width="2"/>' +
      '<circle cx="85" cy="25" r="4" fill="#111827"/><circle cx="107" cy="25" r="4" fill="#111827"/>' +
      '<circle cx="85" cy="47" r="4" fill="#111827"/><circle cx="107" cy="47" r="4" fill="#111827"/>' +
      '<text x="59" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">Lipat 2× → 4 lubang cermin</text>' +
      '</g></svg>';
    addSec(
      "figmatriks",
      "Jaring-jaring Kubus dan Lipatan Kertas (CAT BKN)",
      stikCard(
        "Trik Kilat Jaring Kubus",
        "Dua sisi yang <b>loncat 1 kotak lurus</b> pasti <b>berhadapan</b>, jadi <b>tidak mungkin terlihat bersamaan</b> di kubus! Untuk <b>lipatan kertas</b>, setiap kali dibuka, lubang selalu terpantul simetris terhadap garis lipatan.",
        kubusSvg
      )
    );

    /* ---- Tambah 2 soal latihan Jaring Kubus & Lipatan Kertas ke QZ.figanalogi ---- */
    if (typeof QZ !== "undefined") {
      QZ.figanalogi = QZ.figanalogi || [];
      var extraQs = [
        {
          q: "Pada jaring-jaring kubus berbentuk salib (1 di atas, 2-3-4 mendatar di baris kedua, 5 di bawah 3, dan 6 di bawah 5), sisi manakah yang berhadapan dengan sisi 3?",
          o: ["Sisi 1", "Sisi 2", "Sisi 4", "Sisi 5", "Sisi 6"],
          a: 4,
          e: '<div class="coret"><span class="tt">Aturan Loncat 1 Kotak</span><div class="ln">Urutan vertikal: 1 - 3 - 5 - 6. Loncat 1 kotak dari <b>3</b> (lewati 5) jatuh ke <b>6</b>.</div><div class="ln">Pasangan berhadapan: <b>1↔5, 2↔4, 3↔6</b>. Jadi jawabannya <b>Sisi 6 (E)</b>.</div></div>'
        },
        {
          q: "Selembar kertas persegi dilipat dua kali (vertikal lalu horizontal) menjadi seperempat ukuran, lalu dilubangi tepat di sudut pusat lipatan. Saat kertas dibuka penuh, pola lubang yang terbentuk adalah...",
          o: ["4 lubang di keempat pojok luar", "1 lubang besar di tengah kertas", "2 lubang berdampingan di tengah", "4 lubang membentuk garis diagonal", "3 lubang membentuk segitiga"],
          a: 1,
          e: '<div class="coret"><span class="tt">Simetri Lipatan Kertas</span><div class="ln">Lubang berada tepat di titik temu kedua garis lipatan (titik pusat kertas).</div><div class="ln">Saat dibuka 2 kali, keempat seperempat lubang menyatu menjadi <b>1 lubang besar di tengah kertas (B)</b>.</div></div>'
        }
      ];
      extraQs.forEach(function (x) {
        if (!QZ.figanalogi.some(function (y) { return y && y.q === x.q; })) QZ.figanalogi.push(x);
      });
    }
  } catch (e) { try { console.error("tiu-stikman-extra", e); } catch (_) {} }
})();


/* ---- 4. FIGURAL KETIDAKSAMAAN (Resmi Kepmen PANRB 674/2026) ---- */
(function(){try{
  if(typeof MATERI==="undefined"||typeof MATERI.figanalogi!=="string")return;
  var H="Figural Ketidaksamaan (Kepmen PANRB 674/2026)";
  if(MATERI.figanalogi.indexOf("<h4>"+H+"</h4>")>=0)return;
  var demo = '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin:8px 0">' +
    "<svg viewBox=\"0 0 48 48\" width=\"48\" height=\"48\" style=\"display:inline-block;vertical-align:middle;margin:2px;max-width:100%\"><rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#111827\" stroke-width=\"1.5\"/><g transform=\"translate(24,24) rotate(0)\"><path d=\"M-8,-14 L10,-14 L10,-7 L-1,-7 L-1,-1 L7,-1 L7,5 L-1,5 L-1,14 L-8,14 Z\" fill=\"#111827\"/></g></svg>" + "<svg viewBox=\"0 0 48 48\" width=\"48\" height=\"48\" style=\"display:inline-block;vertical-align:middle;margin:2px;max-width:100%\"><rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#111827\" stroke-width=\"1.5\"/><g transform=\"translate(24,24) rotate(90)\"><path d=\"M-8,-14 L10,-14 L10,-7 L-1,-7 L-1,-1 L7,-1 L7,5 L-1,5 L-1,14 L-8,14 Z\" fill=\"#111827\"/></g></svg>" + "<svg viewBox=\"0 0 48 48\" width=\"48\" height=\"48\" style=\"display:inline-block;vertical-align:middle;margin:2px;max-width:100%\"><rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#111827\" stroke-width=\"1.5\"/><g transform=\"translate(24,24) rotate(180)\"><path d=\"M-8,-14 L10,-14 L10,-7 L-1,-7 L-1,-1 L7,-1 L7,5 L-1,5 L-1,14 L-8,14 Z\" fill=\"#111827\"/></g></svg>" +
    '<span style="outline:2.5px solid #DC2626;border-radius:6px;display:inline-block">' + "<svg viewBox=\"0 0 48 48\" width=\"48\" height=\"48\" style=\"display:inline-block;vertical-align:middle;margin:2px;max-width:100%\"><rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#111827\" stroke-width=\"1.5\"/><g transform=\"translate(24,24) scale(-1,1) rotate(90)\"><path d=\"M-8,-14 L10,-14 L10,-7 L-1,-7 L-1,-1 L7,-1 L7,5 L-1,5 L-1,14 L-8,14 Z\" fill=\"#111827\"/></g></svg>" + '</span>' +
    "<svg viewBox=\"0 0 48 48\" width=\"48\" height=\"48\" style=\"display:inline-block;vertical-align:middle;margin:2px;max-width:100%\"><rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#111827\" stroke-width=\"1.5\"/><g transform=\"translate(24,24) rotate(270)\"><path d=\"M-8,-14 L10,-14 L10,-7 L-1,-7 L-1,-1 L7,-1 L7,5 L-1,5 L-1,14 L-8,14 Z\" fill=\"#111827\"/></g></svg>" + '</div>';
  var body =
    '<p>Di <b>Kepmen PANRB 674/2026</b>, Kemampuan Figural mencakup 3 butir resmi: <b>Analogi</b>, <b>Ketidaksamaan</b>, dan <b>Serial</b>. Pada soal <b>Ketidaksamaan</b>, 4 gambar memiliki aturan/sifat yang sama, dan <b>1 gambar berbeda</b>.</p>' +
    '<div style="background:#FFFDF5;border:1.5px solid #F2D9A0;border-radius:16px;padding:12px 14px;margin:10px 0;color:#111827">' +
    '<b style="color:#0F8A5F">4 Cek Cepat Ketidaksamaan CAT BKN:</b>' +
    '<ul style="margin:6px 0 6px 18px;font-size:14px;line-height:1.5">' +
    '<li><b>Rotasi vs Pencerminan:</b> 4 gambar cukup diputar di bidang datar, 1 gambar dicerminkan (terbalik kiri-kanan).</li>' +
    '<li><b>Jumlah sisi vs elemen:</b> mis. segi-n selalu berisi n titik, kecuali 1 gambar.</li>' +
    '<li><b>Posisi relatif (kiri/kanan arah panah):</b> putar kepalamu searah panah — cek apakah titik ada di kiri atau kanan.</li>' +
    '<li><b>Rasio arsiran / pasangan bentuk:</b> 4 gambar punya luas hitam sama (mis. 2/4), 1 gambar berbeda (3/4).</li></ul>' +
    demo + '<div style="text-align:center;font-size:12px;color:#B91C1C;font-weight:700">Contoh: 4 huruf F hasil rotasi, yang dilingkari merah hasil PENCERMINAN (berbeda!)</div></div>';
  MATERI.figanalogi += "<h4>" + H + "</h4>" + body;
  if(typeof OUTLINE!=="undefined"&&Array.isArray(OUTLINE.figanalogi)){
    OUTLINE.figanalogi.push({g:"Ketidaksamaan (674/2026)",i:[{t:H}]});
  }
  if(typeof QZ!=="undefined"){
    QZ.figanalogi = QZ.figanalogi || [];
    var kQs = [
      {q:"[Ketidaksamaan] Pilih 1 gambar yang BERBEDA dari keempat gambar lainnya!", o:["<svg viewBox=\"0 0 48 48\" width=\"48\" height=\"48\" style=\"display:inline-block;vertical-align:middle;margin:2px;max-width:100%\"><rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#111827\" stroke-width=\"1.5\"/><g transform=\"translate(24,24) rotate(0)\"><path d=\"M-8,-14 L10,-14 L10,-7 L-1,-7 L-1,-1 L7,-1 L7,5 L-1,5 L-1,14 L-8,14 Z\" fill=\"#111827\"/></g></svg>","<svg viewBox=\"0 0 48 48\" width=\"48\" height=\"48\" style=\"display:inline-block;vertical-align:middle;margin:2px;max-width:100%\"><rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#111827\" stroke-width=\"1.5\"/><g transform=\"translate(24,24) rotate(90)\"><path d=\"M-8,-14 L10,-14 L10,-7 L-1,-7 L-1,-1 L7,-1 L7,5 L-1,5 L-1,14 L-8,14 Z\" fill=\"#111827\"/></g></svg>","<svg viewBox=\"0 0 48 48\" width=\"48\" height=\"48\" style=\"display:inline-block;vertical-align:middle;margin:2px;max-width:100%\"><rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#111827\" stroke-width=\"1.5\"/><g transform=\"translate(24,24) rotate(180)\"><path d=\"M-8,-14 L10,-14 L10,-7 L-1,-7 L-1,-1 L7,-1 L7,5 L-1,5 L-1,14 L-8,14 Z\" fill=\"#111827\"/></g></svg>","<svg viewBox=\"0 0 48 48\" width=\"48\" height=\"48\" style=\"display:inline-block;vertical-align:middle;margin:2px;max-width:100%\"><rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#111827\" stroke-width=\"1.5\"/><g transform=\"translate(24,24) scale(-1,1) rotate(90)\"><path d=\"M-8,-14 L10,-14 L10,-7 L-1,-7 L-1,-1 L7,-1 L7,5 L-1,5 L-1,14 L-8,14 Z\" fill=\"#111827\"/></g></svg>","<svg viewBox=\"0 0 48 48\" width=\"48\" height=\"48\" style=\"display:inline-block;vertical-align:middle;margin:2px;max-width:100%\"><rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#111827\" stroke-width=\"1.5\"/><g transform=\"translate(24,24) rotate(270)\"><path d=\"M-8,-14 L10,-14 L10,-7 L-1,-7 L-1,-1 L7,-1 L7,5 L-1,5 L-1,14 L-8,14 Z\" fill=\"#111827\"/></g></svg>"], a:3, e:'<div class="coret"><span class="tt">Rotasi vs Pencerminan</span><div class="ln">Opsi A (0°), B (90°), C (180°), dan E (270°) semuanya hasil <b>rotasi</b> huruf F yang sama.</div><div class="ln">Opsi <b>D</b> adalah hasil <b>pencerminan (mirror)</b>, tidak bisa diperoleh hanya dengan memutar. Jawaban: <b>D</b>.</div></div>'},
      {q:"[Ketidaksamaan] Empat gambar mengikuti aturan hubungan jumlah sisi dan titik. Pilih 1 gambar yang BERBEDA!", o:["<svg viewBox=\"0 0 48 48\" width=\"48\" height=\"48\" style=\"display:inline-block;vertical-align:middle;margin:2px;max-width:100%\"><rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#111827\" stroke-width=\"1.5\"/><polygon points=\"24.0,7.0 38.7,32.5 9.3,32.5\" fill=\"#fff\" stroke=\"#111827\" stroke-width=\"1.6\"/><circle cx=\"29.5\" cy=\"24.0\" r=\"2.2\" fill=\"#111827\"/><circle cx=\"21.3\" cy=\"28.8\" r=\"2.2\" fill=\"#111827\"/><circle cx=\"21.2\" cy=\"19.2\" r=\"2.2\" fill=\"#111827\"/></svg>","<svg viewBox=\"0 0 48 48\" width=\"48\" height=\"48\" style=\"display:inline-block;vertical-align:middle;margin:2px;max-width:100%\"><rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#111827\" stroke-width=\"1.5\"/><polygon points=\"24.0,7.0 41.0,24.0 24.0,41.0 7.0,24.0\" fill=\"#fff\" stroke=\"#111827\" stroke-width=\"1.6\"/><circle cx=\"29.5\" cy=\"24.0\" r=\"2.2\" fill=\"#111827\"/><circle cx=\"24.0\" cy=\"29.5\" r=\"2.2\" fill=\"#111827\"/><circle cx=\"18.5\" cy=\"24.0\" r=\"2.2\" fill=\"#111827\"/><circle cx=\"24.0\" cy=\"18.5\" r=\"2.2\" fill=\"#111827\"/></svg>","<svg viewBox=\"0 0 48 48\" width=\"48\" height=\"48\" style=\"display:inline-block;vertical-align:middle;margin:2px;max-width:100%\"><rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#111827\" stroke-width=\"1.5\"/><polygon points=\"24.0,7.0 40.2,18.7 34.0,37.8 14.0,37.8 7.8,18.7\" fill=\"#fff\" stroke=\"#111827\" stroke-width=\"1.6\"/><circle cx=\"29.5\" cy=\"24.0\" r=\"2.2\" fill=\"#111827\"/><circle cx=\"24.0\" cy=\"29.5\" r=\"2.2\" fill=\"#111827\"/><circle cx=\"18.5\" cy=\"24.0\" r=\"2.2\" fill=\"#111827\"/><circle cx=\"24.0\" cy=\"18.5\" r=\"2.2\" fill=\"#111827\"/></svg>","<svg viewBox=\"0 0 48 48\" width=\"48\" height=\"48\" style=\"display:inline-block;vertical-align:middle;margin:2px;max-width:100%\"><rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#111827\" stroke-width=\"1.5\"/><polygon points=\"24.0,7.0 38.7,15.5 38.7,32.5 24.0,41.0 9.3,32.5 9.3,15.5\" fill=\"#fff\" stroke=\"#111827\" stroke-width=\"1.6\"/><circle cx=\"29.5\" cy=\"24.0\" r=\"2.2\" fill=\"#111827\"/><circle cx=\"26.8\" cy=\"28.8\" r=\"2.2\" fill=\"#111827\"/><circle cx=\"21.3\" cy=\"28.8\" r=\"2.2\" fill=\"#111827\"/><circle cx=\"18.5\" cy=\"24.0\" r=\"2.2\" fill=\"#111827\"/><circle cx=\"21.2\" cy=\"19.2\" r=\"2.2\" fill=\"#111827\"/><circle cx=\"26.8\" cy=\"19.2\" r=\"2.2\" fill=\"#111827\"/></svg>","<svg viewBox=\"0 0 48 48\" width=\"48\" height=\"48\" style=\"display:inline-block;vertical-align:middle;margin:2px;max-width:100%\"><rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#111827\" stroke-width=\"1.5\"/><polygon points=\"24.0,7.0 40.2,18.7 34.0,37.8 14.0,37.8 7.8,18.7\" fill=\"#fff\" stroke=\"#111827\" stroke-width=\"1.6\"/><circle cx=\"29.5\" cy=\"24.0\" r=\"2.2\" fill=\"#111827\"/><circle cx=\"25.7\" cy=\"29.2\" r=\"2.2\" fill=\"#111827\"/><circle cx=\"19.6\" cy=\"27.2\" r=\"2.2\" fill=\"#111827\"/><circle cx=\"19.6\" cy=\"20.8\" r=\"2.2\" fill=\"#111827\"/><circle cx=\"25.7\" cy=\"18.8\" r=\"2.2\" fill=\"#111827\"/></svg>"], a:2, e:'<div class="coret"><span class="tt">Jumlah Sisi = Jumlah Titik</span><div class="ln">A: segi-3 &amp; 3 titik, B: segi-4 &amp; 4 titik, D: segi-6 &amp; 6 titik, E: segi-5 &amp; 5 titik.</div><div class="ln">Opsi <b>C</b>: segi-5 tetapi hanya berisi <b>4 titik</b>. Jawaban: <b>C</b>.</div></div>'},
      {q:"[Ketidaksamaan] Perhatikan posisi titik terhadap arah panah! Pilih 1 gambar yang BERBEDA!", o:["<svg viewBox=\"0 0 48 48\" width=\"48\" height=\"48\" style=\"display:inline-block;vertical-align:middle;margin:2px;max-width:100%\"><rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#111827\" stroke-width=\"1.5\"/><g transform=\"translate(24,24) rotate(0)\"><line x1=\"0\" y1=\"13\" x2=\"0\" y2=\"-11\" stroke=\"#111827\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><polygon points=\"0,-16 6,-7 -6,-7\" fill=\"#111827\"/><circle cx=\"-10\" cy=\"2\" r=\"3.6\" fill=\"#111827\"/></g></svg>","<svg viewBox=\"0 0 48 48\" width=\"48\" height=\"48\" style=\"display:inline-block;vertical-align:middle;margin:2px;max-width:100%\"><rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#111827\" stroke-width=\"1.5\"/><g transform=\"translate(24,24) rotate(90)\"><line x1=\"0\" y1=\"13\" x2=\"0\" y2=\"-11\" stroke=\"#111827\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><polygon points=\"0,-16 6,-7 -6,-7\" fill=\"#111827\"/><circle cx=\"10\" cy=\"2\" r=\"3.6\" fill=\"#111827\"/></g></svg>","<svg viewBox=\"0 0 48 48\" width=\"48\" height=\"48\" style=\"display:inline-block;vertical-align:middle;margin:2px;max-width:100%\"><rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#111827\" stroke-width=\"1.5\"/><g transform=\"translate(24,24) rotate(180)\"><line x1=\"0\" y1=\"13\" x2=\"0\" y2=\"-11\" stroke=\"#111827\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><polygon points=\"0,-16 6,-7 -6,-7\" fill=\"#111827\"/><circle cx=\"-10\" cy=\"2\" r=\"3.6\" fill=\"#111827\"/></g></svg>","<svg viewBox=\"0 0 48 48\" width=\"48\" height=\"48\" style=\"display:inline-block;vertical-align:middle;margin:2px;max-width:100%\"><rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#111827\" stroke-width=\"1.5\"/><g transform=\"translate(24,24) rotate(270)\"><line x1=\"0\" y1=\"13\" x2=\"0\" y2=\"-11\" stroke=\"#111827\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><polygon points=\"0,-16 6,-7 -6,-7\" fill=\"#111827\"/><circle cx=\"-10\" cy=\"2\" r=\"3.6\" fill=\"#111827\"/></g></svg>","<svg viewBox=\"0 0 48 48\" width=\"48\" height=\"48\" style=\"display:inline-block;vertical-align:middle;margin:2px;max-width:100%\"><rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#111827\" stroke-width=\"1.5\"/><g transform=\"translate(24,24) rotate(45)\"><line x1=\"0\" y1=\"13\" x2=\"0\" y2=\"-11\" stroke=\"#111827\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><polygon points=\"0,-16 6,-7 -6,-7\" fill=\"#111827\"/><circle cx=\"-10\" cy=\"2\" r=\"3.6\" fill=\"#111827\"/></g></svg>"], a:1, e:'<div class="coret"><span class="tt">Orientasi Kiri/Kanan Panah</span><div class="ln">Jika dilihat searah ujung panah, pada opsi A, C, D, dan E titik hitam selalu berada di sisi <b>kiri</b> panah.</div><div class="ln">Hanya pada opsi <b>B</b> titik berada di sisi <b>kanan</b> panah (hasil pencerminan). Jawaban: <b>B</b>.</div></div>'},
      {q:"[Ketidaksamaan] Bandingkan proporsi arsiran hitam-putih pada kelima kotak berikut. Manakah yang BERBEDA?", o:["<svg viewBox=\"0 0 48 48\" width=\"48\" height=\"48\" style=\"display:inline-block;vertical-align:middle;margin:2px;max-width:100%\"><rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#111827\" stroke-width=\"1.5\"/><rect x=\"8\" y=\"8\" width=\"16\" height=\"16\" fill=\"#111827\" stroke=\"#111827\" stroke-width=\"1.4\"/><rect x=\"24\" y=\"8\" width=\"16\" height=\"16\" fill=\"#FFFFFF\" stroke=\"#111827\" stroke-width=\"1.4\"/><rect x=\"8\" y=\"24\" width=\"16\" height=\"16\" fill=\"#FFFFFF\" stroke=\"#111827\" stroke-width=\"1.4\"/><rect x=\"24\" y=\"24\" width=\"16\" height=\"16\" fill=\"#111827\" stroke=\"#111827\" stroke-width=\"1.4\"/></svg>","<svg viewBox=\"0 0 48 48\" width=\"48\" height=\"48\" style=\"display:inline-block;vertical-align:middle;margin:2px;max-width:100%\"><rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#111827\" stroke-width=\"1.5\"/><rect x=\"8\" y=\"8\" width=\"16\" height=\"16\" fill=\"#FFFFFF\" stroke=\"#111827\" stroke-width=\"1.4\"/><rect x=\"24\" y=\"8\" width=\"16\" height=\"16\" fill=\"#111827\" stroke=\"#111827\" stroke-width=\"1.4\"/><rect x=\"8\" y=\"24\" width=\"16\" height=\"16\" fill=\"#111827\" stroke=\"#111827\" stroke-width=\"1.4\"/><rect x=\"24\" y=\"24\" width=\"16\" height=\"16\" fill=\"#FFFFFF\" stroke=\"#111827\" stroke-width=\"1.4\"/></svg>","<svg viewBox=\"0 0 48 48\" width=\"48\" height=\"48\" style=\"display:inline-block;vertical-align:middle;margin:2px;max-width:100%\"><rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#111827\" stroke-width=\"1.5\"/><rect x=\"8\" y=\"8\" width=\"16\" height=\"16\" fill=\"#111827\" stroke=\"#111827\" stroke-width=\"1.4\"/><rect x=\"24\" y=\"8\" width=\"16\" height=\"16\" fill=\"#111827\" stroke=\"#111827\" stroke-width=\"1.4\"/><rect x=\"8\" y=\"24\" width=\"16\" height=\"16\" fill=\"#FFFFFF\" stroke=\"#111827\" stroke-width=\"1.4\"/><rect x=\"24\" y=\"24\" width=\"16\" height=\"16\" fill=\"#FFFFFF\" stroke=\"#111827\" stroke-width=\"1.4\"/></svg>","<svg viewBox=\"0 0 48 48\" width=\"48\" height=\"48\" style=\"display:inline-block;vertical-align:middle;margin:2px;max-width:100%\"><rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#111827\" stroke-width=\"1.5\"/><rect x=\"8\" y=\"8\" width=\"16\" height=\"16\" fill=\"#FFFFFF\" stroke=\"#111827\" stroke-width=\"1.4\"/><rect x=\"24\" y=\"8\" width=\"16\" height=\"16\" fill=\"#FFFFFF\" stroke=\"#111827\" stroke-width=\"1.4\"/><rect x=\"8\" y=\"24\" width=\"16\" height=\"16\" fill=\"#111827\" stroke=\"#111827\" stroke-width=\"1.4\"/><rect x=\"24\" y=\"24\" width=\"16\" height=\"16\" fill=\"#111827\" stroke=\"#111827\" stroke-width=\"1.4\"/></svg>","<svg viewBox=\"0 0 48 48\" width=\"48\" height=\"48\" style=\"display:inline-block;vertical-align:middle;margin:2px;max-width:100%\"><rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#111827\" stroke-width=\"1.5\"/><rect x=\"8\" y=\"8\" width=\"16\" height=\"16\" fill=\"#111827\" stroke=\"#111827\" stroke-width=\"1.4\"/><rect x=\"24\" y=\"8\" width=\"16\" height=\"16\" fill=\"#111827\" stroke=\"#111827\" stroke-width=\"1.4\"/><rect x=\"8\" y=\"24\" width=\"16\" height=\"16\" fill=\"#111827\" stroke=\"#111827\" stroke-width=\"1.4\"/><rect x=\"24\" y=\"24\" width=\"16\" height=\"16\" fill=\"#FFFFFF\" stroke=\"#111827\" stroke-width=\"1.4\"/></svg>"], a:4, e:'<div class="coret"><span class="tt">Proporsi Arsiran</span><div class="ln">Opsi A, B, C, dan D masing-masing memiliki <b>2 kotak hitam dan 2 kotak putih</b> (rasio 1:1).</div><div class="ln">Opsi <b>E</b> memiliki <b>3 kotak hitam dan 1 kotak putih</b>. Jawaban: <b>E</b>.</div></div>'},
      {q:"[Ketidaksamaan] Perhatikan pasangan bentuk luar dan bentuk dalam. Pilih 1 gambar yang BERBEDA!", o:["<svg viewBox=\"0 0 48 48\" width=\"48\" height=\"48\" style=\"display:inline-block;vertical-align:middle;margin:2px;max-width:100%\"><rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#111827\" stroke-width=\"1.5\"/><polygon points=\"24,8 40,40 8,40\" fill=\"#FFFFFF\" stroke=\"#111827\" stroke-width=\"1.5\"/><circle cx=\"24\" cy=\"24\" r=\"7\" fill=\"#111827\" stroke=\"#111827\" stroke-width=\"1.5\"/></svg>","<svg viewBox=\"0 0 48 48\" width=\"48\" height=\"48\" style=\"display:inline-block;vertical-align:middle;margin:2px;max-width:100%\"><rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#111827\" stroke-width=\"1.5\"/><circle cx=\"24\" cy=\"24\" r=\"16\" fill=\"#FFFFFF\" stroke=\"#111827\" stroke-width=\"1.5\"/><circle cx=\"24\" cy=\"24\" r=\"7\" fill=\"#111827\" stroke=\"#111827\" stroke-width=\"1.5\"/></svg>","<svg viewBox=\"0 0 48 48\" width=\"48\" height=\"48\" style=\"display:inline-block;vertical-align:middle;margin:2px;max-width:100%\"><rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#111827\" stroke-width=\"1.5\"/><rect x=\"8\" y=\"8\" width=\"32\" height=\"32\" fill=\"#FFFFFF\" stroke=\"#111827\" stroke-width=\"1.5\"/><rect x=\"17\" y=\"17\" width=\"14\" height=\"14\" fill=\"#111827\" stroke=\"#111827\" stroke-width=\"1.5\"/></svg>","<svg viewBox=\"0 0 48 48\" width=\"48\" height=\"48\" style=\"display:inline-block;vertical-align:middle;margin:2px;max-width:100%\"><rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#111827\" stroke-width=\"1.5\"/><polygon points=\"24,8 40,40 8,40\" fill=\"#FFFFFF\" stroke=\"#111827\" stroke-width=\"1.5\"/><polygon points=\"24,17 31,31 17,31\" fill=\"#111827\" stroke=\"#111827\" stroke-width=\"1.5\"/></svg>","<svg viewBox=\"0 0 48 48\" width=\"48\" height=\"48\" style=\"display:inline-block;vertical-align:middle;margin:2px;max-width:100%\"><rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#111827\" stroke-width=\"1.5\"/><polygon points=\"24,8 40,24 24,40 8,24\" fill=\"#FFFFFF\" stroke=\"#111827\" stroke-width=\"1.5\"/><polygon points=\"24,17 31,24 24,31 17,24\" fill=\"#111827\" stroke=\"#111827\" stroke-width=\"1.5\"/></svg>"], a:0, e:'<div class="coret"><span class="tt">Kesamaan Bentuk Luar-Dalam</span><div class="ln">Pada opsi B (lingkaran-lingkaran), C (persegi-persegi), D (segitiga-segitiga), dan E (belah ketupat-belah ketupat), bentuk dalam <b>sama</b> dengan bentuk luar.</div><div class="ln">Hanya opsi <b>A</b> yang berbeda (lingkaran di dalam segitiga). Jawaban: <b>A</b>.</div></div>'}
    ];
    kQs.forEach(function(x){ if(!QZ.figanalogi.some(function(y){return y&&y.q===x.q})) QZ.figanalogi.push(x); });
  }
}catch(e){try{console.error("ketidaksamaan",e)}catch(_){}}})();
