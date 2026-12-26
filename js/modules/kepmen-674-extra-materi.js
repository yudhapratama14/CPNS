/* ==========================================================================
   Saku CPNS — Ekspansi Materi Khusus Kepmen PANRB 674/2026 (v1)
   TIU (Coretan): figanalogi, figmatriks, banding
   TWK (Stikman): int (9 Nilai KPK + Suap/Gratifikasi/Pemerasan), nas (Tri/Pancagatra)
   TKP (Stikman): jej (Lintas Instansi), sos (Layanan Inklusif & Disabilitas)
   ========================================================================== */
(function () {
  "use strict";
  try {
    if (typeof MATERI === "undefined") return;

    function card(badge, bg, title, svg, tip) {
      return (
        '<div class="mc-cx" style="margin:14px 0;padding:15px 16px;border-radius:18px;background:#FFFEFA;border:1.5px solid rgba(16,44,82,.12);box-shadow:0 8px 22px -14px rgba(16,44,82,.18);color:#0F172A">' +
        '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px">' +
        '<span style="padding:3px 10px;border-radius:999px;background:' + bg + ';color:#FFFFFF;font-size:10.5px;font-weight:800;letter-spacing:.04em">' + badge + '</span>' +
        '<b style="font-size:14.5px;color:#102C52">' + title + '</b>' +
        '</div>' +
        '<div style="background:#FFFFFF;border:1px solid rgba(16,44,82,.08);border-radius:14px;padding:10px;overflow-x:auto">' + svg + '</div>' +
        '<div style="margin-top:9px;padding:8px 11px;border-radius:10px;background:#FFFBEB;border-left:3.5px solid #F59E0B;font-size:12.5px;line-height:1.55;color:#78350F">' + tip + '</div>' +
        '</div>'
      );
    }

    function add(id, heading, html) {
      if (typeof MATERI[id] !== "string") return;
      if (MATERI[id].indexOf(heading) >= 0) return;
      MATERI[id] += '<h4>' + heading + '</h4>' + html;
      if (typeof OUTLINE !== "undefined" && Array.isArray(OUTLINE[id])) {
        OUTLINE[id].push({ g: "Ekspansi 674/2026", i: [{ t: heading }] });
      }
    }

    /* 1. TIU figanalogi: Coretan 4 Langkah Eliminasi Figural */
    add("figanalogi", "Coretan 4 detik eliminasi figural 674/2026", card(
      "CORETAN TIU · FIGURAL", "#102C52",
      "Urutan Cek Anti-Ketipu: Bentuk → Arah → Arsiran → Titik",
      '<svg viewBox="0 0 460 104" width="100%" style="max-width:460px;display:block;margin:0 auto" font-family="Coret,cursive">' +
      '<g filter="url(#ddWob)">' +
      '<rect x="6" y="10" width="106" height="84" rx="10" fill="#EFF6FF" fill-opacity=".8" stroke="#102C52" stroke-width="1.8"/>' +
      '<text x="59" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#102C52">1. BENTUK</text>' +
      '<text x="59" y="54" text-anchor="middle" font-size="11" fill="#334155">Jumlah sisi:</text>' +
      '<text x="59" y="71" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0F766E">3 → 4 → 5 → 6</text>' +
      '<rect x="120" y="10" width="106" height="84" rx="10" fill="#FFFBEB" fill-opacity=".85" stroke="#D97706" stroke-width="1.8"/>' +
      '<text x="173" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#92400E">2. ARAH</text>' +
      '<text x="173" y="54" text-anchor="middle" font-size="11" fill="#334155">Rotasi 45°/90°</text>' +
      '<text x="173" y="71" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400E">vs Cermin!</text>' +
      '<rect x="234" y="10" width="106" height="84" rx="10" fill="#F0FDF4" fill-opacity=".8" stroke="#16A34A" stroke-width="1.8"/>' +
      '<text x="287" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">3. ARSIRAN</text>' +
      '<text x="287" y="54" text-anchor="middle" font-size="11" fill="#334155">Kosong ↔ penuh</text>' +
      '<text x="287" y="71" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">geser 1 slot</text>' +
      '<rect x="348" y="10" width="106" height="84" rx="10" fill="#FEF2F2" fill-opacity=".8" stroke="#DC2626" stroke-width="1.8"/>' +
      '<text x="401" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#991B1B">4. ELEMEN</text>' +
      '<text x="401" y="54" text-anchor="middle" font-size="11" fill="#334155">Titik / garis</text>' +
      '<text x="401" y="71" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991B1B">ganjil vs genap</text>' +
      '</g></svg>',
      "<b>Trik cepat:</b> Jangan melihat seluruh gambar sekaligus. Kunci <b>1 titik patokan</b> dulu, coret 2–3 opsi salah, lalu cek atribut ke-2!"
    ));

    /* 2. TIU banding: Coretan Uji Nilai Ekstrem P & Q */
    add("banding", "Coretan uji nilai ekstrem pada soal P dan Q", card(
      "CORETAN TIU · P vs Q", "#102C52",
      "Senilai vs Berbalik Nilai + Trik Uji 4 Angka",
      '<svg viewBox="0 0 500 132" width="100%" style="max-width:500px;display:block;margin:0 auto" font-family="Coret,cursive">' +
      '<g filter="url(#ddWob)">' +
      '<rect x="8" y="8" width="234" height="114" rx="12" fill="#EFF6FF" fill-opacity=".75" stroke="#1E293B" stroke-width="2"/>' +
      '<text x="125" y="32" text-anchor="middle" font-size="15" font-weight="700" fill="#102C52">Senilai vs Berbalik Nilai</text>' +
      '<line x1="26" y1="40" x2="224" y2="40" stroke="#E11D48" stroke-width="2" stroke-linecap="round"/>' +
      '<text x="20" y="66" font-size="13.5" fill="#111827"><tspan font-weight="700" fill="#0F766E">• Senilai:</tspan> A↑ B↑ → kali silang</text>' +
      '<text x="34" y="83" font-size="12.5" fill="#475569">(a₁ / b₁ = a₂ / b₂)</text>' +
      '<text x="20" y="104" font-size="13.5" fill="#111827"><tspan font-weight="700" fill="#DC2626">• Berbalik:</tspan> A↑ B↓ → kali lurus</text>' +
      '<text x="34" y="118" font-size="12.5" fill="#475569">(a₁ × b₁ = a₂ × b₂)</text>' +
      '<rect x="258" y="8" width="234" height="114" rx="12" fill="#FEF3C7" fill-opacity=".7" stroke="#1E293B" stroke-width="2"/>' +
      '<text x="375" y="32" text-anchor="middle" font-size="15" font-weight="700" fill="#92400E">Uji 4 Angka (Soal P vs Q)</text>' +
      '<line x1="278" y1="40" x2="472" y2="40" stroke="#D97706" stroke-width="2" stroke-linecap="round"/>' +
      '<text x="375" y="72" text-anchor="middle" font-size="18" font-weight="700" fill="#DC2626">x = −2 · 0 · 1/2 · 2</text>' +
      '<text x="375" y="96" text-anchor="middle" font-size="13" fill="#1E293B">Hasil beda? Langsung pilih:</text>' +
      '<text x="375" y="113" text-anchor="middle" font-size="13.5" font-weight="700" fill="#102C52">Tidak dapat ditentukan!</text>' +
      '</g></svg>',
      "<b>Jebakan klasik:</b> Jika soal hanya bilang <i>'x bilangan real'</i>, wajib uji <b>pecahan positif (1/2)</b> dan <b>bilangan negatif (-2)</b> sebelum yakin P &gt; Q!"
    ));

    /* 3. TWK int: Stikman 9 Nilai KPK + Suap vs Gratifikasi vs Pemerasan */
    add("int", "Stikman 9 nilai integritas KPK dan 3 delik kembar", card(
      "STIKMAN TWK · INTEGRITAS", "#0F766E",
      "9 Nilai KPK + Suap vs Gratifikasi vs Pemerasan",
      '<svg viewBox="0 0 480 148" width="100%" style="max-width:480px;display:block;margin:0 auto" font-family="Coret,cursive">' +
      '<g filter="url(#ddWob)">' +
      '<rect x="8" y="6" width="464" height="50" rx="10" fill="#FEF3C7" fill-opacity=".65" stroke="#1E293B" stroke-width="2"/>' +
      '<text x="240" y="26" text-anchor="middle" font-size="14.5" font-weight="700" fill="#102C52">9 Nilai KPK: Ju-Pe-Man-Di-Ta-Ke-Seder-Be-Ad</text>' +
      '<text x="240" y="46" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0F766E">Jujur · Peduli · Mandiri · Disiplin · Tanggung jawab · Kerja keras · Sederhana · Berani · Adil</text>' +
      '<rect x="8" y="68" width="146" height="70" rx="10" fill="#FEE2E2" fill-opacity=".65" stroke="#DC2626" stroke-width="2"/>' +
      '<text x="81" y="90" text-anchor="middle" font-size="15" font-weight="700" fill="#991B1B">1. SUAP</text>' +
      '<text x="81" y="110" text-anchor="middle" font-size="13" fill="#1E293B">Ada deal awal</text><text x="81" y="128" text-anchor="middle" font-size="12.5" fill="#DC2626">(timbal balik)</text>' +
      '<rect x="167" y="68" width="146" height="70" rx="10" fill="#FEF3C7" fill-opacity=".65" stroke="#D97706" stroke-width="2"/>' +
      '<text x="240" y="90" text-anchor="middle" font-size="15" font-weight="700" fill="#92400E">2. GRATIFIKASI</text>' +
      '<text x="240" y="110" text-anchor="middle" font-size="13" fill="#1E293B">Terkait jabatan</text><text x="240" y="128" text-anchor="middle" font-size="12.5" fill="#B45309">(lapor ≤ 30 HK)</text>' +
      '<rect x="326" y="68" width="146" height="70" rx="10" fill="#E0F2FE" fill-opacity=".65" stroke="#2563EB" stroke-width="2"/>' +
      '<text x="399" y="90" text-anchor="middle" font-size="15" font-weight="700" fill="#1D4ED8">3. PEMERASAN</text>' +
      '<text x="399" y="110" text-anchor="middle" font-size="13" fill="#1E293B">Pejabat memaksa</text><text x="399" y="128" text-anchor="middle" font-size="12.5" fill="#1D4ED8">(malak warga)</text>' +
      '</g></svg>',
      "<b>Cara bedain 3 detik:</b> <b>Deal awal</b> = Suap · <b>Kasih cuma-cuma terkait jabatan</b> = Gratifikasi · <b>Pejabat malak duluan</b> = Pemerasan!"
    ));

    /* 4. TWK nas: Stikman Trigatra vs Pancagatra (Wawasan Nusantara) */
    add("nas", "Stikman Trigatra vs Pancagatra Wawasan Nusantara", card(
      "STIKMAN TWK · NASIONALISME", "#0F766E",
      "Aspek Alamiah (Trigatra) vs Sosial (Pancagatra)",
      '<svg viewBox="0 0 500 124" width="100%" style="max-width:500px;display:block;margin:0 auto" font-family="Coret,cursive">' +
      '<g filter="url(#ddWob)">' +
      '<rect x="8" y="8" width="234" height="106" rx="12" fill="#F0FDFA" fill-opacity=".8" stroke="#0D9488" stroke-width="2"/>' +
      '<text x="125" y="31" text-anchor="middle" font-size="15" font-weight="700" fill="#0F766E">TRIGATRA (Alamiah · 3)</text>' +
      '<text x="22" y="56" font-size="13.5" fill="#1E293B">1. <tspan font-weight="700">Geografi</tspan> (letak &amp; wilayah)</text>' +
      '<text x="22" y="78" font-size="13.5" fill="#1E293B">2. <tspan font-weight="700">Demografi</tspan> (penduduk)</text>' +
      '<text x="22" y="100" font-size="13.5" fill="#1E293B">3. <tspan font-weight="700">Kekayaan Alam</tspan> (SKA)</text>' +
      '<rect x="258" y="8" width="234" height="106" rx="12" fill="#EFF6FF" fill-opacity=".8" stroke="#102C52" stroke-width="2"/>' +
      '<text x="375" y="31" text-anchor="middle" font-size="15" font-weight="700" fill="#102C52">PANCAGATRA (Sosial · 5)</text>' +
      '<text x="375" y="58" text-anchor="middle" font-size="16" font-weight="700" fill="#DC2626">I · P · E · K · S · H</text>' +
      '<text x="375" y="80" text-anchor="middle" font-size="13" fill="#334155">Ideologi · Politik · Ekonomi</text>' +
      '<text x="375" y="100" text-anchor="middle" font-size="13" fill="#334155">Sosial Budaya · Hankam</text>' +
      '</g></svg>',
      "<b>Jebakan langganan:</b> Gabungan Trigatra + Pancagatra disebut <b>Astagatra (3 + 5 = 8 aspek)</b>. Jangan ketuker Demografi (Trigatra) dengan Sosial Budaya (Pancagatra)!"
    ));

    /* 5. TKP jej: Stikman Jejaring Lintas Instansi */
    add("jej", "Stikman kolaborasi lintas instansi tanpa drama", card(
      "STIKMAN TKP · JEJARING", "#4338CA",
      "Alur Skor 5 Menghadapi Unit Lain yang Pasif",
      '<svg viewBox="0 0 460 100" width="100%" style="max-width:460px;display:block;margin:0 auto" font-family="Coret,cursive">' +
      '<g filter="url(#ddWob)">' +
      '<circle cx="44" cy="40" r="9" fill="#E0E7FF" stroke="#4338CA" stroke-width="2"/><path d="M44 49v22m0-15l-10 8m10-8l12-2m-12 17l-8 13m8-13l8 13" stroke="#4338CA" stroke-width="2" stroke-linecap="round"/>' +
      '<rect x="70" y="18" width="118" height="62" rx="10" fill="#EFF6FF" fill-opacity=".8" stroke="#102C52" stroke-width="1.8"/>' +
      '<text x="129" y="40" text-anchor="middle" font-size="11.5" font-weight="700" fill="#102C52">1. KOMUNIKASI</text>' +
      '<text x="129" y="57" text-anchor="middle" font-size="10.5" fill="#334155">Tanya hambatan</text><text x="129" y="71" text-anchor="middle" font-size="10.5" fill="#334155">secara asertif</text>' +
      '<rect x="198" y="18" width="122" height="62" rx="10" fill="#FFFBEB" fill-opacity=".85" stroke="#D97706" stroke-width="1.8"/>' +
      '<text x="259" y="40" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400E">2. KOORDINASI</text>' +
      '<text x="259" y="57" text-anchor="middle" font-size="10.5" fill="#334155">Selaraskan target</text><text x="259" y="71" text-anchor="middle" font-size="10.5" fill="#334155">lewat pimpinan</text>' +
      '<rect x="330" y="18" width="122" height="62" rx="10" fill="#DCFCE7" fill-opacity=".8" stroke="#16A34A" stroke-width="1.8"/>' +
      '<text x="391" y="40" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">3. SEPAKAT</text>' +
      '<text x="391" y="57" text-anchor="middle" font-size="10.5" fill="#166534">Tenggat jelas &amp;</text><text x="391" y="71" text-anchor="middle" font-size="10.5" fill="#166534">pantau bareng ✓</text>' +
      '</g></svg>',
      "<b>Jebakan skor 3–4:</b> <i>'Mengerjakan semua bagian mereka sendiri'</i> terlihat rajin tapi gagal membangun kolaborasi lintas unit!"
    ));

    /* 6. TKP sos: Stikman Layanan Inklusif & Kelompok Rentan */
    add("sos", "Stikman layanan inklusif untuk lansia dan disabilitas", card(
      "STIKMAN TKP · SOSIAL BUDAYA", "#4338CA",
      "Standar Skor 5 Kepmen 674/2026: Akses Setara Tanpa Diskriminasi",
      '<svg viewBox="0 0 460 100" width="100%" style="max-width:460px;display:block;margin:0 auto" font-family="Coret,cursive">' +
      '<g filter="url(#ddWob)">' +
      '<rect x="6" y="12" width="144" height="76" rx="11" fill="#F0FDF4" fill-opacity=".8" stroke="#16A34A" stroke-width="1.8"/>' +
      '<text x="78" y="34" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">PRIORITAS RENTAN</text>' +
      '<text x="78" y="53" text-anchor="middle" font-size="10.5" fill="#334155">Lansia, ibu hamil,</text><text x="78" y="68" text-anchor="middle" font-size="10.5" fill="#334155">disabilitas → ramah</text>' +
      '<rect x="158" y="12" width="144" height="76" rx="11" fill="#EFF6FF" fill-opacity=".8" stroke="#102C52" stroke-width="1.8"/>' +
      '<text x="230" y="34" text-anchor="middle" font-size="11.5" font-weight="700" fill="#102C52">KOMUNIKASI SETARA</text>' +
      '<text x="230" y="53" text-anchor="middle" font-size="10.5" fill="#334155">Sapa ramah, bahasa</text><text x="230" y="68" text-anchor="middle" font-size="10.5" fill="#334155">sederhana &amp; hormat</text>' +
      '<rect x="310" y="12" width="144" height="76" rx="11" fill="#FEF2F2" fill-opacity=".8" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="4 3"/>' +
      '<text x="382" y="34" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991B1B">✕ HINDARI</text>' +
      '<text x="382" y="53" text-anchor="middle" font-size="10.5" fill="#991B1B">Mengasihani berlebih</text><text x="382" y="68" text-anchor="middle" font-size="10.5" fill="#991B1B">atau langgar SOP</text>' +
      '</g></svg>',
      "<b>Prinsip utama:</b> Bantu kelompok rentan secara <b>bermartabat, transparan ke antrean lain, dan tetap patuh prosedur</b>!"
    ));
    /* 7. TWK pancasila: Lambang ASLI Garuda Pancasila + 5 Perisai Resmi (bukan coretan!) */
    var garudaHtml =
      '<div class="mc-cx" style="margin:14px 0;padding:16px;border-radius:18px;background:radial-gradient(75% 55% at 50% 0%,rgba(245,166,35,.14),transparent 70%),#FFFEFA;border:1.5px solid rgba(217,119,6,.36);box-shadow:0 10px 26px -16px rgba(16,44,82,.22);color:#0F172A">' +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:12px">' +
      '<span style="padding:3px 10px;border-radius:999px;background:#102C52;color:#FDE68A;font-size:10.5px;font-weight:800;letter-spacing:.04em">LAMBANG RESMI</span>' +
      '<b style="font-size:15px;color:#102C52">Garuda Pancasila &amp; Makna 17 · 8 · 19 · 45</b>' +
      '</div>' +
      '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:16px;background:#FFFFFF;border:1px solid rgba(16,44,82,.08);border-radius:14px;padding:14px">' +
      '<img src="assets/images/svg-ac795b92.svg" alt="Lambang Garuda Pancasila" style="width:170px;height:auto;max-width:100%;display:block" loading="lazy">' +
      '<div style="flex:1 1 200px;min-width:190px;font-size:13px;line-height:1.55;color:#1E293B">' +
      '<div style="font-weight:800;color:#102C52;margin-bottom:6px">Jumlah Bulu = Proklamasi 17 Agustus 1945</div>' +
      '<div>• <b>17</b> helai bulu pada masing-masing sayap</div>' +
      '<div>• <b>8</b> helai bulu pada ekor</div>' +
      '<div>• <b>19</b> helai bulu pangkal ekor (bawah perisai)</div>' +
      '<div>• <b>45</b> helai bulu pada leher</div>' +
      '<div style="margin-top:8px;padding:8px 11px;border-radius:10px;background:var(--rc-soft,#F8FAFC);border:1px solid rgba(16,44,82,.12);font-size:12px;color:inherit"><b>Dasar hukum:</b> Pasal 36A UUD NRI 1945 &amp; UU 24/2009 (kepala menoleh ke kanan).</div>' +
      '</div></div>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px;margin-top:12px">' +
      [
        ["assets/images/svg-53494d11.svg", "#0F172A", "Sila 1", "Bintang Emas"],
        ["assets/images/svg-a9731c6e.svg", "#B91C1C", "Sila 2", "Rantai"],
        ["assets/images/svg-cbcb484f.svg", "#F8FAFC", "Sila 3", "Pohon Beringin"],
        ["assets/images/svg-7d5c3e8a.svg", "#B91C1C", "Sila 4", "Kepala Banteng"],
        ["assets/images/svg-ae618ac2.svg", "#F8FAFC", "Sila 5", "Padi &amp; Kapas"]
      ].map(function (it) {
        return '<div style="display:flex;align-items:center;gap:8px;padding:8px;border-radius:12px;background:#FFFFFF;border:1px solid rgba(16,44,82,.1)">' +
          '<span style="width:36px;height:36px;flex:none;border-radius:9px;background:' + it[1] + ';border:1px solid rgba(16,44,82,.16);display:grid;place-items:center;padding:4px">' +
          '<img src="' + it[0] + '" alt="' + it[3] + '" style="width:100%;height:100%;object-fit:contain" loading="lazy">' +
          '</span>' +
          '<div style="line-height:1.25"><b style="display:block;font-size:11.5px;color:#102C52">' + it[2] + '</b><span style="font-size:11px;color:#475569">' + it[3] + '</span></div>' +
          '</div>';
      }).join("") +
      '</div></div>';

    if (typeof MATERI.pancasila === "string" && MATERI.pancasila.indexOf("Garuda Pancasila &amp; Makna") < 0) {
      /* Tampilkan tepat di bagian atas materi Pancasila agar langsung terlihat */
      var rx = /(<\/h4>)/i;
      var m = rx.exec(MATERI.pancasila);
      if (m) {
        var at = m.index + m[0].length;
        MATERI.pancasila = MATERI.pancasila.slice(0, at) + garudaHtml + MATERI.pancasila.slice(at);
      } else {
        MATERI.pancasila = garudaHtml + MATERI.pancasila;
      }
      if (typeof OUTLINE !== "undefined" && Array.isArray(OUTLINE.pancasila)) {
        OUTLINE.pancasila.push({ g: "Ekspansi 674/2026", i: [{ t: "Garuda Pancasila dan 5 Simbol Resmi" }] });
      }
    }
  } catch (e) {
    try { console.error("kepmen-674-extra-materi", e); } catch (_) {}
  }
})();
