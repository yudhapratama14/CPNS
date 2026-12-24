/* ==========================================================================
   Saku CPNS — Perluasan Materi TKP Lengkap (Kepmen PANRB 674/2026)
   Mencakup seluruh 6 aspek TKP: pel, jej, sos, tik, prof, anti
   Berisi:
   1. Matriks Dilema HOTS CAT BKN (Skor 5 vs Jebakan Skor 4 vs Skor 1–2)
   2. Kartu Buku Tulis Coretan Stikman (.skd-buku-card) khas tiap aspek
   3. Studi Kasus Bedah 5 Opsi (Skor 5 → 4 → 3 → 2 → 1) biar paham beda tipis
   ========================================================================== */
(function () {
  "use strict";
  try {
    if (typeof MATERI === "undefined") return;

    function tbl(headers, rows) {
      return (
        '<div class="tbw"><table class="tb"><thead><tr>' +
        headers.map(function (h) { return "<th>" + h + "</th>"; }).join("") +
        "</tr></thead><tbody>" +
        rows.map(function (r) {
          return "<tr>" + r.map(function (c) { return "<td>" + c + "</td>"; }).join("") + "</tr>";
        }).join("") +
        "</tbody></table></div>"
      );
    }

    function buku(title, svg, note) {
      return (
        '<div class="skd-buku-card">' +
        '<div class="bk-hd"><b>' + title + "</b></div>" +
        '<div class="bk-svg">' + svg + "</div>" +
        '<div class="bk-tx" style="margin-top:10px">' + note + "</div>" +
        "</div>"
      );
    }

    function kasus(title, situasi, skor) {
      var cols = [
        { k: "5", bg: "rgba(236,253,245,.9)", bd: "#A7F3D0", c: "#065F46", lbl: "Skor 5 ★" },
        { k: "4", bg: "rgba(239,246,255,.9)", bd: "#BFDBFE", c: "#1E40AF", lbl: "Skor 4" },
        { k: "3", bg: "rgba(255,251,235,.9)", bd: "#FDE68A", c: "#92400E", lbl: "Skor 3" },
        { k: "2", bg: "rgba(255,247,237,.9)", bd: "#FED7AA", c: "#9A3412", lbl: "Skor 2" },
        { k: "1", bg: "rgba(254,242,242,.9)", bd: "#FECACA", c: "#991B1B", lbl: "Skor 1 ✕" }
      ];
      return (
        '<div class="coret"><span class="tt">' + title + "</span>" +
        '<div class="ln"><b>Situasi:</b> ' + situasi + "</div>" +
        '<div style="display:grid;gap:5px;margin-top:8px">' +
        cols.map(function (m, idx) {
          return (
            '<div style="padding:6px 10px;border-radius:9px;background:' + m.bg + ";border:1px solid " + m.bd + ';font-size:12.8px;line-height:1.45;color:#111827">' +
            '<b style="color:' + m.c + '">' + m.lbl + ":</b> " + skor[idx] +
            "</div>"
          );
        }).join("") +
        "</div></div>"
      );
    }

    function addSections(id, sections) {
      if (typeof MATERI[id] !== "string") return;
      if (MATERI[id].indexOf("<!--tkp-luas-674-->") >= 0) return;
      var html = "<!--tkp-luas-674-->";
      var items = [];
      sections.forEach(function (s) {
        if (MATERI[id].indexOf("<h4>" + s.t + "</h4>") >= 0) return;
        html += "<h4>" + s.t + "</h4>" + s.b;
        items.push({ t: s.t });
      });
      if (!items.length) return;
      MATERI[id] += html;
      if (typeof OUTLINE !== "undefined" && Array.isArray(OUTLINE[id])) {
        OUTLINE[id].push({ g: "Pendalaman TKP 674/2026", i: items });
      }
    }

    /* ======================================================================
       1. PELAYANAN PUBLIK (pel)
       ====================================================================== */
    var pelSvg =
      '<svg viewBox="0 0 500 220" width="100%" style="max-width:500px;display:block;margin:0 auto" font-family="Coret,cursive" role="img" aria-label="Ilustrasi stikman ASN melayani warga lansia dengan rumus 4S Pelayanan Publik">' +
      '<g filter="url(#ddWob)">' +
      /* Adegan Stikman Atas: ASN ramah melayani warga lansia */
      '<circle cx="150" cy="22" r="10" fill="#DBEAFE" stroke="#111827" stroke-width="2.2"/>' +
      '<circle cx="147" cy="20" r="1.3" fill="#111827"/><circle cx="153" cy="20" r="1.3" fill="#111827"/>' +
      '<path d="M146 25q4 3 8 0" fill="none" stroke="#111827" stroke-width="1.8" stroke-linecap="round"/>' +
      '<path d="M150 32v24M150 40l26 2M150 40l-14 10M150 56l-10 20M150 56l10 20" fill="none" stroke="#111827" stroke-width="2.4" stroke-linecap="round"/>' +
      '<text x="150" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="#102C52">ASN (4S)</text>' +
      '<rect x="176" y="30" width="44" height="24" rx="6" fill="#DCFCE7" stroke="#059669" stroke-width="1.8"/>' +
      '<text x="198" y="46" text-anchor="middle" font-size="11" font-weight="700" fill="#065F46">✓ SOP</text>' +
      '<path d="M226 42h36m-7-5l7 5-7 5" fill="none" stroke="#059669" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="292" cy="24" r="10" fill="#FEF3C7" stroke="#111827" stroke-width="2.2"/>' +
      '<circle cx="289" cy="22" r="1.3" fill="#111827"/><circle cx="295" cy="22" r="1.3" fill="#111827"/>' +
      '<path d="M288 27q4 3 8 0" fill="none" stroke="#111827" stroke-width="1.8" stroke-linecap="round"/>' +
      '<path d="M292 34v22M292 42l-18 2M292 42l16 8M292 56l-9 20M292 56l9 20" fill="none" stroke="#111827" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M312 48v28M308 48q4-5 8 0" fill="none" stroke="#B45309" stroke-width="2.2" stroke-linecap="round"/>' +
      '<text x="296" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="#92400E">Warga / Rentan</text>' +
      /* 4 Kotak Rumus 4S */
      '<rect x="6" y="100" width="114" height="70" rx="10" fill="#ECFDF5" fill-opacity=".85" stroke="#059669" stroke-width="1.8"/>' +
      '<text x="63" y="122" text-anchor="middle" font-size="13.5" font-weight="700" fill="#065F46">1. SAPA</text>' +
      '<text x="63" y="141" text-anchor="middle" font-size="11" fill="#1E293B">Senyum, tenang,</text>' +
      '<text x="63" y="157" text-anchor="middle" font-size="11" fill="#1E293B">hormati warga</text>' +
      '<rect x="130" y="100" width="114" height="70" rx="10" fill="#EFF6FF" fill-opacity=".85" stroke="#102C52" stroke-width="1.8"/>' +
      '<text x="187" y="122" text-anchor="middle" font-size="13.5" font-weight="700" fill="#102C52">2. SIMAK</text>' +
      '<text x="187" y="141" text-anchor="middle" font-size="11" fill="#1E293B">Dengar keluhan</text>' +
      '<text x="187" y="157" text-anchor="middle" font-size="11" fill="#1E293B">tanpa memotong</text>' +
      '<rect x="254" y="100" width="114" height="70" rx="10" fill="#FFFBEB" fill-opacity=".85" stroke="#D97706" stroke-width="1.8"/>' +
      '<text x="311" y="122" text-anchor="middle" font-size="13.5" font-weight="700" fill="#92400E">3. SOLUSI</text>' +
      '<text x="311" y="141" text-anchor="middle" font-size="11" fill="#1E293B">Beri jalan keluar</text>' +
      '<text x="311" y="157" text-anchor="middle" font-size="11" fill="#1E293B">tetap sesuai SOP</text>' +
      '<rect x="378" y="100" width="116" height="70" rx="10" fill="#F0FDFA" fill-opacity=".85" stroke="#0D9488" stroke-width="1.8"/>' +
      '<text x="436" y="122" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0F766E">4. SELESAI</text>' +
      '<text x="436" y="141" text-anchor="middle" font-size="11" fill="#1E293B">Pastikan tuntas</text>' +
      '<text x="436" y="157" text-anchor="middle" font-size="11" fill="#1E293B">+ kepastian waktu</text>' +
      '<rect x="6" y="178" width="488" height="34" rx="10" fill="#FEF2F2" fill-opacity=".85" stroke="#DC2626" stroke-width="1.6" stroke-dasharray="5 3"/>' +
      '<text x="250" y="200" text-anchor="middle" font-size="12.5" font-weight="700" fill="#991B1B">✕ Hindari Maladministrasi: Penundaan berlarut · Tidak melayani · Pungli/Calo</text>' +
      "</g></svg>";

    addSections("pel", [
      {
        t: "Matriks 6 dilema HOTS Pelayanan Publik (Skor 5 vs 4)",
        b:
          "<p>Di CAT BKN 2026, soal <b>Pelayanan Publik</b> hampir selalu memasang dua opsi yang sama-sama sopan. Bedanya ada di <b>inisiatif memberi solusi tuntas tanpa melanggar SOP</b> dan <b>keberpihakan pada kelompok rentan</b>.</p>" +
          tbl(
            ["Situasi Dilema", "Pilihan Skor 5 ★", "Jebakan Skor 4", "Skor 1–2 (Hindari)"],
            [
              ["Jam istirahat/loket hampir tutup, antrean masih ada", "Koordinasi shift bergantian atau selesaikan antrean yang sudah ambil nomor dengan ramah", "Tutup loket tepat waktu sambil minta maaf sopan", "Menutup loket ketus dan menyuruh warga pulang"],
              ["Warga marah-marah dan merekam video (ancaman viral)", "Tetap tenang, ajak ke ruang pengaduan, simak keluhan, dan beri solusi sesuai SOP", "Diam saja supaya tidak terpancing emosi di kamera", "Membalas membentak atau merampas ponsel warga"],
              ["Lansia / disabilitas / ibu hamil datang saat antrean penuh", "Arahkan ke jalur prioritas ramah rentan dan jelaskan secara transparan ke antrean lain", "Tetap suruh antre biasa demi asas kesetaraan kaku", "Mendahulukan tanpa penjelasan sehingga memicu ribut"],
              ["Sistem antrean / jaringan error atau blanko habis", "Sampaikan kendala terbuka, beri estimasi waktu, sediakan kanal alternatif/pemberitahuan", "Menunggu tim TI memperbaiki tanpa memberi info ke warga", "Menyalahkan sistem pusat dan menyuruh warga cek besok sendiri"],
              ["Kenalan / pejabat minta berkas didahulukan (jalur cepat)", "Tolak halus dengan sopan, jelaskan semua warga mengikuti urutan dan SOP yang sama", "Menerima berkasnya tapi tetap diproses sesuai antrean belakang", "Langsung memproses duluan karena sungkan"],
              ["Warga datang salah loket atau berkas kurang 1 lembar", "Jelaskan kekurangan dengan bahasa sederhana, beri daftar cek, dan bantu arahkan ke loket tepat", "Memberi tahu berkas kurang lalu panggil nomor antrean berikutnya", "Menolak berkas tanpa menjelaskan apa yang kurang"]
            ]
          ) +
          buku(
            "Rumus 4S Layanan Publik + Anti-Maladministrasi (UU 25/2009)",
            pelSvg,
            "<b>Patokan emas:</b> Layanan publik yang baik memadukan <b>4S (Sapa, Simak, Solusi SOP, Selesai)</b>, ramah kelompok rentan, dan <b>bebas maladministrasi</b> (Ombudsman RI) serta terhubung ke kanal pengaduan resmi seperti <b>SP4N-LAPOR!</b>."
          )
      },
      {
        t: "Bedah skor 5 sampai 1: studi kasus Pelayanan Publik",
        b:
          kasus(
            "Kasus 1 · Warga emosi dan merekam saat layanan lambat",
            "Server pendaftaran sedang melambat 15 menit. Seorang warga berteriak di depan loket sambil merekam video dan mengancam akan memviralkannya.",
            [
              "Menyapa dengan tenang, meminta maaf atas kendala teknis, mengajak warga ke meja pengaduan agar antrean lain tetap nyaman, menjelaskan estimasi penyelesaian, dan membantu memantau berkasnya hingga tuntas.",
              "Meminta maaf dengan sopan di loket dan menjelaskan bahwa server sedang gangguan dari pusat sehingga warga diminta menunggu sebentar.",
              "Tetap diam fokus menatap layar komputer agar tidak terekam berbicara yang keliru.",
              "Meminta petugas keamanan mengusir warga tersebut karena mengganggu kenyamanan ruang tunggu.",
              "Menegur balik dengan nada tinggi dan melarang warga merekam di area kantor."
            ]
          ) +
          kasus(
            "Kasus 2 · Berkas warga kurang saat datang dari desa jauh",
            "Seorang ibu lansia datang dari desa terpencil untuk mengurus dokumen, tetapi kurang 1 fotokopi dokumen pendukung.",
            [
              "Menyambut ramah, mendahulukan kursi prioritas, membantu mengecek apakah dokumen tersebut tersedia secara digital/di sistem terintegrasi, dan jika wajib fisik, mengarahkan tempat fotokopi terdekat sambil memastikan ia tidak perlu antre ulang dari nol.",
              "Menjelaskan dengan ramah dokumen yang kurang lalu mempersilakan ibu tersebut melengkapi dulu dan mengambil nomor antrean lagi.",
              "Menyarankan ibu tersebut kembali besok bersama anaknya agar lebih mudah mengurusnya.",
              "Tetap memproses permohonan tanpa dokumen wajib karena merasa kasihan (melanggar SOP!).",
              "Menolak berkas secara singkat dan langsung memanggil antrean berikutnya."
            ]
          )
      }
    ]);

    /* ======================================================================
       2. JEJARING KERJA (jej)
       ====================================================================== */
    var jejSvg =
      '<svg viewBox="0 0 500 218" width="100%" style="max-width:500px;display:block;margin:0 auto" font-family="Coret,cursive" role="img" aria-label="Ilustrasi stikman kolaborasi lintas unit Jejaring Kerja">' +
      '<g filter="url(#ddWob)">' +
      /* Adegan Stikman Atas: Unit A & Unit B berjabat/sinergi */
      '<circle cx="155" cy="22" r="10" fill="#DBEAFE" stroke="#111827" stroke-width="2.2"/>' +
      '<circle cx="152" cy="20" r="1.3" fill="#111827"/><circle cx="158" cy="20" r="1.3" fill="#111827"/>' +
      '<path d="M151 25q4 3 8 0" fill="none" stroke="#111827" stroke-width="1.8" stroke-linecap="round"/>' +
      '<path d="M155 32v24M155 42l48 0M155 42l-14 10M155 56l-10 20M155 56l10 20" fill="none" stroke="#111827" stroke-width="2.4" stroke-linecap="round"/>' +
      '<text x="155" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="#102C52">Unit A</text>' +
      '<rect x="206" y="28" width="88" height="28" rx="14" fill="#FEF3C7" stroke="#D97706" stroke-width="1.8"/>' +
      '<text x="250" y="46" text-anchor="middle" font-size="12" font-weight="700" fill="#92400E">SINERGI ✓</text>' +
      '<circle cx="345" cy="22" r="10" fill="#DCFCE7" stroke="#111827" stroke-width="2.2"/>' +
      '<circle cx="342" cy="20" r="1.3" fill="#111827"/><circle cx="348" cy="20" r="1.3" fill="#111827"/>' +
      '<path d="M341 25q4 3 8 0" fill="none" stroke="#111827" stroke-width="1.8" stroke-linecap="round"/>' +
      '<path d="M345 32v24M345 42l-48 0M345 42l14 10M345 56l-10 20M345 56l10 20" fill="none" stroke="#111827" stroke-width="2.4" stroke-linecap="round"/>' +
      '<text x="345" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="#065F46">Unit B / Mitra</text>' +
      /* 3 Kotak Tangga Kolaborasi */
      '<rect x="6" y="100" width="152" height="70" rx="10" fill="#EFF6FF" fill-opacity=".85" stroke="#102C52" stroke-width="1.8"/>' +
      '<text x="82" y="122" text-anchor="middle" font-size="13.5" font-weight="700" fill="#102C52">1. BUKA KOMUNIKASI</text>' +
      '<text x="82" y="141" text-anchor="middle" font-size="11" fill="#1E293B">Asertif, dengarkan</text>' +
      '<text x="82" y="157" text-anchor="middle" font-size="11" fill="#1E293B">hambatan unit lain</text>' +
      '<rect x="174" y="100" width="152" height="70" rx="10" fill="#FFFBEB" fill-opacity=".85" stroke="#D97706" stroke-width="1.8"/>' +
      '<text x="250" y="122" text-anchor="middle" font-size="13.5" font-weight="700" fill="#92400E">2. SAMAKAN TARGET</text>' +
      '<text x="250" y="141" text-anchor="middle" font-size="11" fill="#1E293B">Tunjukkan manfaat</text>' +
      '<text x="250" y="157" text-anchor="middle" font-size="11" fill="#1E293B">bersama (win-win)</text>' +
      '<rect x="342" y="100" width="152" height="70" rx="10" fill="#ECFDF5" fill-opacity=".85" stroke="#059669" stroke-width="1.8"/>' +
      '<text x="418" y="122" text-anchor="middle" font-size="13.5" font-weight="700" fill="#065F46">3. SINERGI TUNTAS</text>' +
      '<text x="418" y="141" text-anchor="middle" font-size="11" fill="#1E293B">Bagi peran + tenggat</text>' +
      '<text x="418" y="157" text-anchor="middle" font-size="11" fill="#1E293B">jelas &amp; evaluasi bareng</text>' +
      '<rect x="6" y="178" width="488" height="32" rx="10" fill="#FEF2F2" fill-opacity=".85" stroke="#DC2626" stroke-width="1.6" stroke-dasharray="5 3"/>' +
      '<text x="250" y="199" text-anchor="middle" font-size="12.5" font-weight="700" fill="#991B1B">✕ Jebakan: "Kerjain sendiri biar cepat" = gagal bangun jejaring (skor cuma 2–3)!</text>' +
      "</g></svg>";

    addSections("jej", [
      {
        t: "Matriks 6 dilema HOTS Jejaring Kerja (Skor 5 vs 4)",
        b:
          "<p>Soal <b>Jejaring Kerja</b> di Kepmen 674/2026 menguji apakah lu mampu <b>membangun kolaborasi lintas unit/instansi</b> tanpa ego sektoral, sekaligus tetap menjaga kerahasiaan data dan batas kewenangan.</p>" +
          tbl(
            ["Situasi Dilema", "Pilihan Skor 5 ★", "Jebakan Skor 4", "Skor 1–2 (Hindari)"],
            [
              ["Unit lain lambat mengirim data karena ego sektoral", "Hubungi secara asertif, tanya kendala mereka, tawarkan format bantu, dan sepakati tenggat bersama", "Langsung lapor atasan agar unit lain ditegur", "Mengerjakan perkiraan data sendiri tanpa koordinasi"],
              ["Ada rekan pasif (free-rider) di tim proyek", "Ajak bicara empat mata dengan tenang, pahami kendalanya, bagi ulang tugas terukur dan pantau progres", "Ambil alih semua bagiannya supaya proyek cepat beres", "Menyindir rekan tersebut di grup chat kantor"],
              ["LSM / media / mitra eksternal mengkritik program instansi", "Dengarkan masukan objektif, sampaikan data resmi secara terbuka sesuai kewenangan, dan jadikan bahan perbaikan", "Menjawab normatif lalu menutup komunikasi", "Menghindari mitra tersebut dan menganggapnya musuh"],
              ["Diminta data sensitif oleh instansi lain lewat chat pribadi", "Jelaskan prosedur resmi secara ramah dan bantu arahkan pengajuan surat permintaan data agar tetap akuntabel", "Menolak singkat tanpa memberi tahu cara pengajuan resmi", "Langsung kirim file rahasia lewat chat demi keakraban"],
              ["Baru mutasi ke unit kerja baru yang terasa kaku", "Proaktif memperkenalkan diri, pelajari alur kerja, ajak diskusi santai, dan tawarkan bantuan sesuai tugas", "Menunggu diajak bicara dulu agar tidak dianggap sok akrab", "Hanya bergaul dengan teman dari unit lama"],
              ["Selesai mengikuti diklat/bimtek nasional bersama peserta lain", "Jaga komunikasi lewat forum praktik, berbagi materi relevan, dan manfaatkan untuk kolaborasi kerja", "Simpan kontak seperlunya jika suatu saat butuh saja", "Langsung keluar grup begitu diklat selesai"]
            ]
          ) +
          buku(
            "Tangga Kolaborasi Jejaring Kerja Lintas Instansi",
            jejSvg,
            "<b>Kunci bedain Skor 5 vs 4:</b> Skor 4 biasanya pasif (tunggu perintah / langsung lempar ke atasan / kerjain sendiri). Skor 5 selalu <b>proaktif mengajak dialog, menyamakan tujuan, dan membangun kerja sama berkelanjutan</b>."
          )
      },
      {
        t: "Bedah skor 5 sampai 1: studi kasus Jejaring Kerja",
        b:
          kasus(
            "Kasus 1 · Kolaborasi lintas dinas terhambat beda prioritas",
            "Tim lu butuh dukungan data lapangan dari dinas lain untuk program pelayanan terpadu, tetapi kontak mereka selalu beralasan sedang sibuk dengan target internal.",
            [
              "Mengajak pertemuan singkat (daring/luring) secara asertif, menjelaskan manfaat program bagi kedua dinas, menanyakan hambatan teknis mereka, serta menyepakati jadwal serah-terima data bertahap bersama pimpinan terkait.",
              "Mengirim surat pengingat resmi secara berkala sambil menunggu kesiapan dinas tersebut.",
              "Melaporkan ke atasan bahwa dinas tersebut tidak kooperatif agar ditegur langsung.",
              "Mengambil alih pengumpulan data lapangan sendiri meski bukan kewenangan unit lu.",
              "Menunda seluruh program sampai dinas tersebut menghubungi duluan."
            ]
          ) +
          kasus(
            "Kasus 2 · Rekan baru di tim kesulitan beradaptasi",
            "Seorang CPNS baru bergabung di tim lu dan tampak canggung berkoordinasi sehingga progres bagiannya mulai tertinggal.",
            [
              "Menyapa dengan hangat, mengajaknya berdiskusi santai tentang alur kerja tim, memperkenalkan rekan lintas bidang yang relevan, dan mendampingi sampai ia percaya diri berkoordinasi mandiri.",
              "Memberinya dokumen panduan kerja agar ia bisa mempelajarinya sendiri di meja.",
              "Menunggu ia bertanya lebih dulu supaya ia belajar mandiri.",
              "Meminta ketua tim memindahkan bagiannya ke anggota lain yang lebih berpengalaman.",
              "Mengeluhkan kinerjanya kepada rekan lain karena memperlambat target tim."
            ]
          )
      }
    ]);

    /* ======================================================================
       3. SOSIAL BUDAYA (sos)
       ====================================================================== */
    var sosSvg =
      '<svg viewBox="0 0 500 218" width="100%" style="max-width:500px;display:block;margin:0 auto" font-family="Coret,cursive" role="img" aria-label="Ilustrasi 3 stikman lintas budaya bergandengan tangan Sosial Budaya">' +
      '<g filter="url(#ddWob)">' +
      /* Adegan Stikman Atas: 3 stikman beda latar bergandengan */
      '<circle cx="150" cy="24" r="9.5" fill="#FEF3C7" stroke="#111827" stroke-width="2.2"/>' +
      '<path d="M141 16h18v-5h-18z" fill="#111827"/>' +
      '<path d="M147 26q3 2.5 6 0" fill="none" stroke="#111827" stroke-width="1.8" stroke-linecap="round"/>' +
      '<path d="M150 34v22M150 42l50 2M150 42l-14 10M150 56l-9 20M150 56l9 20" fill="none" stroke="#111827" stroke-width="2.3" stroke-linecap="round"/>' +
      '<circle cx="250" cy="24" r="9.5" fill="#DBEAFE" stroke="#111827" stroke-width="2.2"/>' +
      '<path d="M247 26q3 2.5 6 0" fill="none" stroke="#111827" stroke-width="1.8" stroke-linecap="round"/>' +
      '<path d="M250 34v22M250 42l-50 2M250 42l50 2M250 56l-9 20M250 56l9 20" fill="none" stroke="#102C52" stroke-width="2.4" stroke-linecap="round"/>' +
      '<circle cx="350" cy="24" r="9.5" fill="#DCFCE7" stroke="#111827" stroke-width="2.2"/>' +
      '<path d="M342 16q8-7 16 0" fill="none" stroke="#059669" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M347 26q3 2.5 6 0" fill="none" stroke="#111827" stroke-width="1.8" stroke-linecap="round"/>' +
      '<path d="M350 34v22M350 42l-50 2M350 42l14 10M350 56l-9 20M350 56l9 20" fill="none" stroke="#111827" stroke-width="2.3" stroke-linecap="round"/>' +
      '<text x="250" y="90" text-anchor="middle" font-size="12" font-weight="700" fill="#0F766E">Beda suku · agama · generasi → 1 NKRI yang setara!</text>' +
      /* 4 Kotak Kompas 4P */
      '<rect x="6" y="100" width="114" height="70" rx="10" fill="#EFF6FF" fill-opacity=".85" stroke="#102C52" stroke-width="1.8"/>' +
      '<text x="63" y="122" text-anchor="middle" font-size="13" font-weight="700" fill="#102C52">1. PAHAMI</text>' +
      '<text x="63" y="141" text-anchor="middle" font-size="11" fill="#1E293B">Pelajari adat,</text>' +
      '<text x="63" y="157" text-anchor="middle" font-size="11" fill="#1E293B">bahasa &amp; tradisi</text>' +
      '<rect x="130" y="100" width="114" height="70" rx="10" fill="#ECFDF5" fill-opacity=".85" stroke="#059669" stroke-width="1.8"/>' +
      '<text x="187" y="122" text-anchor="middle" font-size="13" font-weight="700" fill="#065F46">2. HORMATI</text>' +
      '<text x="187" y="141" text-anchor="middle" font-size="11" fill="#1E293B">Setara tanpa</text>' +
      '<text x="187" y="157" text-anchor="middle" font-size="11" fill="#1E293B">stereotip/ejek</text>' +
      '<rect x="254" y="100" width="114" height="70" rx="10" fill="#FFFBEB" fill-opacity=".85" stroke="#D97706" stroke-width="1.8"/>' +
      '<text x="311" y="122" text-anchor="middle" font-size="13" font-weight="700" fill="#92400E">3. PENDEKATAN</text>' +
      '<text x="311" y="141" text-anchor="middle" font-size="11" fill="#1E293B">Libatkan tokoh</text>' +
      '<text x="311" y="157" text-anchor="middle" font-size="11" fill="#1E293B">masyarakat/adat</text>' +
      '<rect x="378" y="100" width="116" height="70" rx="10" fill="#F0FDFA" fill-opacity=".85" stroke="#0D9488" stroke-width="1.8"/>' +
      '<text x="436" y="122" text-anchor="middle" font-size="13" font-weight="700" fill="#0F766E">4. PERSATUAN</text>' +
      '<text x="436" y="141" text-anchor="middle" font-size="11" fill="#1E293B">Tetap pegang</text>' +
      '<text x="436" y="157" text-anchor="middle" font-size="11" fill="#1E293B">aturan &amp; NKRI</text>' +
      '<rect x="6" y="178" width="488" height="32" rx="10" fill="#FEF2F2" fill-opacity=".85" stroke="#DC2626" stroke-width="1.6" stroke-dasharray="5 3"/>' +
      '<text x="250" y="199" text-anchor="middle" font-size="12.5" font-weight="700" fill="#991B1B">Batas tegas: Hormati adat lokal, TAPI jangan ikut jika bertentangan dengan hukum!</text>' +
      "</g></svg>";

    addSections("sos", [
      {
        t: "Matriks 6 dilema HOTS Sosial Budaya (Skor 5 vs 4)",
        b:
          "<p>Aspek <b>Sosial Budaya</b> menilai kemampuan ASN menjadi <b>perekat pemersatu bangsa</b> di lingkungan majemuk — lintas suku, agama, bahasa, usia, hingga kondisi disabilitas.</p>" +
          tbl(
            ["Situasi Dilema", "Pilihan Skor 5 ★", "Jebakan Skor 4", "Skor 1–2 (Hindari)"],
            [
              ["Penempatan perdana di daerah 3T dengan budaya jauh berbeda", "Aktif belajar adat dan bahasa dasar setempat, berbaur sopan, serta menyesuaikan pendekatan layanan", "Menjalankan tugas kantor saja tanpa mau berbaur dengan warga", "Mengeluh dan langsung mencari cara pindah/mutasi"],
              ["Rekan membuat candaan bernuansa stereotip suku/logat", "Mengingatkan secara santun namun tegas bahwa candaan stereotip tidak pantas di lingkungan kerja", "Diam saja dan ikut tersenyum agar suasana tidak canggung", "Ikut menimpali candaan dengan stereotip suku lain"],
              ["Program pemerintah ditolak warga karena dianggap tak cocok adat", "Berdialog dengan tokoh adat/masyarakat, dengarkan kekhawatiran warga, cari penyesuaian tanpa melanggar aturan", "Tetap memaksakan program berjalan karena sudah ada SK resmi", "Membatalkan program sepihak tanpa komunikasi"],
              ["Gesekan cara kerja antara ASN senior dan ASN muda (lintas generasi)", "Menjembatani dengan saling menghargai pengalaman senior dan gagasan baru junior lewat diskusi setara", "Memilih bekerja hanya dengan rekan seusia saja", "Meremehkan senior sebagai lamban atau junior sebagai sok tahu"],
              ["Warga penyandang disabilitas tuli/netra mengurus layanan", "Berikan akses inklusif (tulisan jelas/bantuan pendamping/jalur ramah) dengan sikap setara dan bermartabat", "Meminta warga tersebut membawa pendamping pribadi setiap datang", "Mengasihani berlebihan atau memperlakukannya berbeda secara merendahkan"],
              ["Tradisi lokal di wilayah kerja bertentangan dengan aturan hukum/kesehatan", "Tetap berpegang pada aturan negara sambil mengedukasi secara persuasif dan menggandeng tokoh setempat", "Membiarkan saja demi menghormati tradisi lokal", "Membubarkan kegiatan warga secara kasar tanpa dialog"]
            ]
          ) +
          buku(
            "Kompas 4P Sosial Budaya: Perekat Pemersatu Bangsa",
            sosSvg,
            "<b>Jebakan klasik:</b> Bersikap <b>pasif/diam</b> saat melihat diskriminasi atau menjaga jarak dari warga lokal hanya bernilai <b>3–4</b>. Skor 5 selalu <b>aktif menjembatani, inklusif, dan tetap netral sesuai hukum</b>."
          )
      },
      {
        t: "Bedah skor 5 sampai 1: studi kasus Sosial Budaya",
        b:
          kasus(
            "Kasus 1 · Warga menolak sosialisasi karena perbedaan bahasa dan adat",
            "Lu ditugaskan menyosialisasikan program layanan baru di desa pedalaman. Warga tampak dingin karena petugas sebelumnya memakai bahasa kaku dan tidak menghormati tata krama setempat.",
            [
              "Menemui tokoh adat dan kepala desa terlebih dahulu untuk silaturahmi, mempelajari tata krama setempat, lalu menyampaikan sosialisasi dengan bahasa sederhana dibantu penerjemah lokal.",
              "Tetap menyampaikan materi sosialisasi dengan bahasa Indonesia yang sopan dan ramah di balai desa.",
              "Membagikan brosur tercetak saja agar warga bisa membacanya di rumah masing-masing.",
              "Meminta atasan mengganti petugas dengan pegawai yang berasal dari suku daerah tersebut.",
              "Menyelesaikan acara secepatnya dan mencatat bahwa warga tidak kooperatif."
            ]
          ) +
          kasus(
            "Kasus 2 · Kesenjangan generasi di ruang kerja",
            "Di unit kerja lu, rekan senior terbiasa dengan rapat tatap muka panjang, sedangkan rekan muda ingin serba cepat lewat aplikasi chat, sehingga mulai muncul saling sindir.",
            [
              "Mengajak kedua pihak berdiskusi hangat untuk menyepakati pola komunikasi gabungan: pembaruan cepat lewat chat untuk hal rutin, dan rapat tatap muka singkat untuk keputusan penting.",
              "Mengikuti gaya senior saat bersama senior dan gaya junior saat bersama junior tanpa menyatukan alur tim.",
              "Menyarankan atasan membuat aturan baku agar semua wajib mengikuti satu cara saja.",
              "Memilih diam dan fokus pada tugas sendiri agar tidak terseret konflik.",
              "Membela rekan seusia lu karena merasa cara kerja merekalah yang paling modern."
            ]
          )
      }
    ]);

    /* ======================================================================
       4. TEKNOLOGI INFORMASI DAN KOMUNIKASI (tik)
       ====================================================================== */
    var tikSvg =
      '<svg viewBox="0 0 500 218" width="100%" style="max-width:500px;display:block;margin:0 auto" font-family="Coret,cursive" role="img" aria-label="Ilustrasi stikman ASN menangkis phishing dan membimbing rekan senior TIK">' +
      '<g filter="url(#ddWob)">' +
      /* Adegan Stikman Atas: ASN blokir phishing .apk + bantu rekan senior di laptop */
      '<rect x="74" y="24" width="66" height="28" rx="7" fill="#FEE2E2" stroke="#DC2626" stroke-width="1.8"/>' +
      '<text x="107" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#991B1B">✕ .APK</text>' +
      '<circle cx="194" cy="22" r="10" fill="#DBEAFE" stroke="#111827" stroke-width="2.2"/>' +
      '<path d="M190 25q4 3 8 0" fill="none" stroke="#111827" stroke-width="1.8" stroke-linecap="round"/>' +
      '<path d="M194 32v24M194 40l-34-4M194 40l26 4M194 56l-9 20M194 56l9 20" fill="none" stroke="#111827" stroke-width="2.4" stroke-linecap="round"/>' +
      '<rect x="224" y="34" width="52" height="32" rx="5" fill="#EFF6FF" stroke="#102C52" stroke-width="2"/>' +
      '<text x="250" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">PDP ✓</text>' +
      '<path d="M216 68h68" stroke="#111827" stroke-width="2.4" stroke-linecap="round"/>' +
      '<circle cx="316" cy="24" r="10" fill="#FEF3C7" stroke="#111827" stroke-width="2.2"/>' +
      '<path d="M312 27q4 3 8 0" fill="none" stroke="#111827" stroke-width="1.8" stroke-linecap="round"/>' +
      '<path d="M316 34v22M316 42l-26 2M316 42l14 10M316 56l-9 20M316 56l9 20" fill="none" stroke="#111827" stroke-width="2.4" stroke-linecap="round"/>' +
      '<text x="250" y="90" text-anchor="middle" font-size="11.5" font-weight="700" fill="#102C52">Tolak phishing · Jaga UU PDP · Dampingi rekan senior!</text>' +
      /* 3 Kotak Perisai Digital */
      '<rect x="6" y="100" width="152" height="70" rx="10" fill="#EFF6FF" fill-opacity=".85" stroke="#102C52" stroke-width="1.8"/>' +
      '<text x="82" y="122" text-anchor="middle" font-size="13" font-weight="700" fill="#102C52">1. ADAPTIF SISTEM</text>' +
      '<text x="82" y="141" text-anchor="middle" font-size="11" fill="#1E293B">Pelajari aplikasi baru</text>' +
      '<text x="82" y="157" text-anchor="middle" font-size="11" fill="#1E293B">+ bantu rekan senior</text>' +
      '<rect x="174" y="100" width="152" height="70" rx="10" fill="#ECFDF5" fill-opacity=".85" stroke="#059669" stroke-width="1.8"/>' +
      '<text x="250" y="122" text-anchor="middle" font-size="13" font-weight="700" fill="#065F46">2. AMAN UU PDP</text>' +
      '<text x="250" y="141" text-anchor="middle" font-size="11" fill="#1E293B">Jaga NIK, password,</text>' +
      '<text x="250" y="157" text-anchor="middle" font-size="11" fill="#1E293B">OTP &amp; kanal resmi</text>' +
      '<rect x="342" y="100" width="152" height="70" rx="10" fill="#FFFBEB" fill-opacity=".85" stroke="#D97706" stroke-width="1.8"/>' +
      '<text x="418" y="122" text-anchor="middle" font-size="13" font-weight="700" fill="#92400E">3. VERIFIKASI &amp; AI</text>' +
      '<text x="418" y="141" text-anchor="middle" font-size="11" fill="#1E293B">Cek fakta/phishing,</text>' +
      '<text x="418" y="157" text-anchor="middle" font-size="11" fill="#1E293B">jangan unggah rahasia</text>' +
      '<rect x="6" y="178" width="488" height="32" rx="10" fill="#FEF2F2" fill-opacity=".85" stroke="#DC2626" stroke-width="1.6" stroke-dasharray="5 3"/>' +
      '<text x="250" y="199" text-anchor="middle" font-size="12.5" font-weight="700" fill="#991B1B">Ingat: Jangan klik .apk/link asing, jangan pinjamkan akun, wajib lapor tim TI!</text>' +
      "</g></svg>";

    addSections("tik", [
      {
        t: "Matriks 6 dilema HOTS TIK dan Keamanan Digital (Skor 5 vs 4)",
        b:
          "<p>Di era <b>Pemerintah Digital (SPBE/GovTech)</b> dan <b>UU PDP No. 27/2022</b>, soal TIK tidak lagi sekadar soal bisa mengetik, tapi menguji <b>keamanan siber, etika AI, dan gotong royong digital di kantor</b>.</p>" +
          tbl(
            ["Situasi Dilema", "Pilihan Skor 5 ★", "Jebakan Skor 4", "Skor 1–2 (Hindari)"],
            [
              ["Memakai AI generatif untuk membantu menyusun laporan", "Ikuti kebijakan instansi, anonimkan/hapus data pribadi warga (UU PDP), dan verifikasi akurasi hasilnya", "Memakai AI untuk draf tapi tidak mengecek ulang datanya", "Mengunggah file Excel berisi NIK warga langsung ke AI publik"],
              ["Terima pesan WhatsApp file .apk / tautan mengatasnamakan BKN", "Jangan klik, verifikasi lewat kanal resmi, laporkan ke tim TI, dan ingatkan rekan di grup", "Langsung hapus pesan diam-diam tanpa melapor ke tim TI", "Mengklik tautan untuk memastikan isinya atau meneruskannya"],
              ["Rekan senior bingung memakai aplikasi absensi/surat baru", "Pelajari dulu sampai paham, lalu dampingi rekan dengan sabar sampai ia bisa mengoperasikannya sendiri", "Langsung mengambil alih dan mengerjakan input datanya terus-menerus", "Membiarkannya belajar sendiri karena bukan tugas lu"],
              ["Aplikasi pelaporan resmi error 1 jam sebelum deadline", "Laporkan ke admin TI dengan bukti tangkapan layar, infokan atasan, dan ikuti prosedur cadangan resmi", "Menunggu aplikasi pulih sendiri sampai tenggat terlewat", "Mengirim data rahasia lewat email/chat pribadi tanpa izin"],
              ["Rekan meminjam akun/password karena akunnya belum aktif", "Tolak halus, jelaskan risiko akuntabilitas akun pribadi, dan bantu mengurus aktivasi ke admin resmi", "Menolak singkat tanpa membantu mencarikan jalan keluar", "Meminjamkan password sementara demi cepat selesai"],
              ["Menemukan video deepfake / hoaks mencatut nama instansi", "Tidak ikut menyebar, kumpulkan tangkapan layar, dan laporkan ke humas/tim TI untuk klarifikasi resmi", "Mengabaikannya karena merasa bukan bagian humas", "Ikut membagikan ke grup keluarga dengan caption 'hati-hati'"]
            ]
          ) +
          buku(
            "3 Lapis Perisai Digital ASN (SPBE & UU PDP 27/2022)",
            tikSvg,
            "<b>Bedain Skor 5 vs 4 di TIK:</b> Menghapus email phishing diam-diam atau cepat pakai aplikasi sendiri itu baru <b>skor 4</b>. Skor 5 selalu ada <b>lapor tim TI / lindungi rekan / jaga UU PDP</b>."
          )
      },
      {
        t: "Bedah skor 5 sampai 1: studi kasus TIK",
        b:
          kasus(
            "Kasus 1 · Tawaran pakai AI publik untuk olah data pengaduan warga",
            "Atasan meminta ringkasan 300 pengaduan warga selesai sore ini. Rekan menyarankan langsung mengunggah file berisi nama, NIK, dan nomor HP warga ke layanan AI publik agar selesai dalam 2 menit.",
            [
              "Menolak mengunggah data pribadi mentah demi kepatuhan UU PDP, membersihkan/menganonimkan seluruh identitas warga terlebih dahulu sesuai kebijakan kantor, lalu memeriksa ulang hasil ringkasannya sebelum diserahkan.",
              "Memilih merangkum seluruh data secara manual tanpa memakai bantuan teknologi sama sekali meski berisiko terlambat.",
              "Menanyakan ke atasan apakah boleh memakai AI publik tanpa memberi solusi pengamanan data.",
              "Mengunggah file mentah ke AI publik lalu menghapus riwayat obrolannya setelah selesai.",
              "Langsung mengunggah seluruh file mentah warga ke AI publik dan menyerahkan hasilnya tanpa dibaca ulang."
            ]
          ) +
          kasus(
            "Kasus 2 · Tautan pembaruan data ASN mencurigakan di grup kantor",
            "Sebuah pesan berantai masuk ke grup kantor berisi tautan pembaruan data kepegawaian dengan domain aneh dan ancaman pemblokiran gaji jika tidak diisi dalam 2 jam.",
            [
              "Tidak mengklik tautan, mengecek kebenaran informasi lewat portal/admin kepegawaian resmi, melaporkan indikasi phishing ke tim TI, dan segera mengingatkan rekan di grup agar tidak mengisinya.",
              "Tidak mengklik tautan dan langsung menghapus pesan tersebut dari ponsel sendiri.",
              "Bertanya di grup apakah sudah ada teman yang mencoba mengisi tautan tersebut.",
              "Meneruskan pesan ke grup dinas lain agar mereka ikut waspada.",
              "Segera mengisi NIP dan kata sandi karena takut gaji terblokir."
            ]
          )
      }
    ]);

    /* ======================================================================
       5. PROFESIONALISME (prof)
       ====================================================================== */
    var profSvg =
      '<svg viewBox="0 0 500 218" width="100%" style="max-width:500px;display:block;margin:0 auto" font-family="Coret,cursive" role="img" aria-label="Ilustrasi stikman ASN tegas tolak titipan dan pegang SOP Profesionalisme">' +
      '<g filter="url(#ddWob)">' +
      /* Adegan Stikman Atas: ASN pegang papan SOP menolak amplop titipan/KKN */
      '<rect x="96" y="24" width="72" height="28" rx="7" fill="#FEE2E2" stroke="#DC2626" stroke-width="1.8"/>' +
      '<text x="132" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#991B1B">✕ TITIPAN</text>' +
      '<circle cx="240" cy="22" r="10" fill="#DBEAFE" stroke="#111827" stroke-width="2.2"/>' +
      '<path d="M236 25q4 3 8 0" fill="none" stroke="#111827" stroke-width="1.8" stroke-linecap="round"/>' +
      '<path d="M240 32v24M240 40l-42-2M240 40l36-2M240 56l-10 20M240 56l10 20" fill="none" stroke="#111827" stroke-width="2.4" stroke-linecap="round"/>' +
      '<rect x="280" y="20" width="106" height="36" rx="8" fill="#ECFDF5" stroke="#059669" stroke-width="1.8"/>' +
      '<text x="333" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="#065F46">TAAT SOP ✓</text>' +
      '<text x="333" y="50" text-anchor="middle" font-size="10" fill="#1E293B">Objektif &amp; Netral</text>' +
      '<text x="250" y="90" text-anchor="middle" font-size="11.5" font-weight="700" fill="#102C52">Tolak konflik kepentingan · Akui &amp; revisi salah · Netral!</text>' +
      /* 4 Kotak Pilar */
      '<rect x="6" y="100" width="114" height="70" rx="10" fill="#EFF6FF" fill-opacity=".85" stroke="#102C52" stroke-width="1.8"/>' +
      '<text x="63" y="122" text-anchor="middle" font-size="13" font-weight="700" fill="#102C52">1. PRIORITAS</text>' +
      '<text x="63" y="141" text-anchor="middle" font-size="11" fill="#1E293B">Penting-Mendesak</text>' +
      '<text x="63" y="157" text-anchor="middle" font-size="11" fill="#1E293B">kerjakan duluan</text>' +
      '<rect x="130" y="100" width="114" height="70" rx="10" fill="#ECFDF5" fill-opacity=".85" stroke="#059669" stroke-width="1.8"/>' +
      '<text x="187" y="122" text-anchor="middle" font-size="13" font-weight="700" fill="#065F46">2. OBJEKTIF</text>' +
      '<text x="187" y="141" text-anchor="middle" font-size="11" fill="#1E293B">Bebas konflik</text>' +
      '<text x="187" y="157" text-anchor="middle" font-size="11" fill="#1E293B">kepentingan/KKN</text>' +
      '<rect x="254" y="100" width="114" height="70" rx="10" fill="#FFFBEB" fill-opacity=".85" stroke="#D97706" stroke-width="1.8"/>' +
      '<text x="311" y="122" text-anchor="middle" font-size="13" font-weight="700" fill="#92400E">3. AKUNTABEL</text>' +
      '<text x="311" y="141" text-anchor="middle" font-size="11" fill="#1E293B">Salah? Akui &amp;</text>' +
      '<text x="311" y="157" text-anchor="middle" font-size="11" fill="#1E293B">segera perbaiki!</text>' +
      '<rect x="378" y="100" width="116" height="70" rx="10" fill="#F0FDFA" fill-opacity=".85" stroke="#0D9488" stroke-width="1.8"/>' +
      '<text x="436" y="122" text-anchor="middle" font-size="13" font-weight="700" fill="#0F766E">4. NETRAL</text>' +
      '<text x="436" y="141" text-anchor="middle" font-size="11" fill="#1E293B">Tidak berpihak</text>' +
      '<text x="436" y="157" text-anchor="middle" font-size="11" fill="#1E293B">politik praktis</text>' +
      '<rect x="6" y="178" width="488" height="32" rx="10" fill="#FEF2F2" fill-opacity=".85" stroke="#DC2626" stroke-width="1.6" stroke-dasharray="5 3"/>' +
      '<text x="250" y="199" text-anchor="middle" font-size="12.5" font-weight="700" fill="#991B1B">Aturan Emas: Loyal ke atasan HANYA sepanjang tidak melanggar hukum &amp; SOP!</text>' +
      "</g></svg>";

    addSections("prof", [
      {
        t: "Matriks 6 dilema HOTS Profesionalisme (Skor 5 vs 4)",
        b:
          "<p>Aspek <b>Profesionalisme</b> (selaras <b>UU 20/2023 tentang ASN</b> &amp; <b>PP 94/2021 Disiplin PNS</b>) menguji keteguhan pada kualitas kerja, objektivitas, netralitas, dan keberanian menjaga prosedur meski di bawah tekanan.</p>" +
          tbl(
            ["Situasi Dilema", "Pilihan Skor 5 ★", "Jebakan Skor 4", "Skor 1–2 (Hindari)"],
            [
              ["Anggota keluarga/kerabat ikut seleksi atau tender di unit lu", "Laporkan potensi konflik kepentingan ke atasan dan mundur dari tim penilai agar objektif", "Tetap menjadi penilai sambil berjanji akan menilai secara adil", "Membocorkan kisi-kisi atau meloloskannya"],
              ["Atasan memerintahkan sesuatu yang melanggar aturan/SOP", "Sampaikan dasar aturan secara santun empat mata dan tawarkan alternatif yang sah sesuai prosedur", "Mengikuti perintah atasan karena takut dianggap membangkang", "Membentak atasan di depan umum atau diam-diam menyabotase"],
              ["Tiga tugas mendesak datang bersamaan di hari yang sama", "Buat skala prioritas (Penting-Mendesak dulu), komunikasikan estimasi ke atasan, dan kerjakan terstruktur", "Langsung mengerjakan semua sekaligus tanpa rencana sehingga rawan salah", "Menunda yang paling sulit dan hanya mengerjakan yang mudah"],
              ["Sadar membuat kesalahan input angka di laporan yang sudah dikirim", "Segera akui secara jujur ke atasan, kirim revisi terverifikasi, dan buat daftar cek agar tak terulang", "Diam-diam memperbaiki di arsip tanpa memberi tahu penerima laporan", "Menyalahkan rekan atau aplikasi yang error"],
              ["Urusan pribadi/keluarga mendadak saat tugas kantor mendesak", "Jika sangat darurat (kesehatan/keselamatan), izin resmi ke atasan & serah-terima tugas jelas; jika non-darurat, tuntaskan tugas dulu", "Langsung pulang duluan lalu mengirim pesan izin belakangan", "Meninggalkan kantor tanpa kabar dan menelantarkan tugas"],
              ["Ajakan ikut kampanye / like-komen paslon di media sosial", "Menolak sopan, menjaga netralitas ASN di dunia nyata maupun medsos sesuai UU ASN", "Hanya menonton atau memberi 'like' pakai akun pribadi tanpa seragam", "Ikut membagikan konten kampanye atau berpose simbol paslon"]
            ]
          ) +
          buku(
            "4 Pilar Profesionalisme ASN (UU 20/2023 & PP 94/2021)",
            profSvg,
            "<b>Jebakan paling sering:</b> Memilih <i>'tetap jadi penilai tapi janji objektif'</i> saat ada konflik kepentingan hanya bernilai <b>3–4</b>. Skor 5 selalu <b>deklarasi konflik kepentingan &amp; menarik diri dari penilaian</b>!"
          )
      },
      {
        t: "Bedah skor 5 sampai 1: studi kasus Profesionalisme",
        b:
          kasus(
            "Kasus 1 · Atasan meminta mempercepat izin meski syarat belum lengkap",
            "Atasan meminta lu meloloskan berkas izin milik kenalannya hari ini juga, padahal 2 dokumen persyaratan wajib belum dilampirkan.",
            [
              "Menemui atasan secara pribadi dengan sopan, menunjukkan aturan persyaratan yang wajib dipenuhi, dan menawarkan membantu menginformasikan kekurangan berkas ke pemohon agar bisa segera diproses begitu lengkap.",
              "Menolak permintaan atasan secara singkat bahwa sistem tidak bisa memproses berkas yang kurang.",
              "Meminta atasan menandatangani surat perintah tertulis agar lu tidak disalahkan di kemudian hari.",
              "Menunda berkas tersebut di laci tanpa memberi tahu atasan maupun pemohon.",
              "Langsung meloloskan berkas tersebut demi menjaga hubungan baik dengan atasan."
            ]
          ) +
          kasus(
            "Kasus 2 · Menemukan kesalahan sendiri pada laporan yang sudah naik",
            "Satu jam setelah laporan bulanan dikirim ke pimpinan, lu menemukan salah hitung pada satu tabel rekapitulasi.",
            [
              "Segera melapor secara jujur kepada atasan mengenai kekeliruan tersebut, melampirkan versi perbaikan yang sudah dicek ulang, dan mencatat langkah verifikasi agar tidak terulang.",
              "Mengirim ulang file revisi lewat email dengan judul 'Update Laporan' tanpa menjelaskan adanya kesalahan hitung.",
              "Menunggu apakah atasan menyadari kesalahan itu; jika ditanya baru diperbaiki.",
              "Menyalahkan data mentah dari rekan unit lain sebagai penyebab salah hitung.",
              "Membiarkannya karena selisih angkanya dianggap kecil."
            ]
          )
      }
    ]);

    /* ======================================================================
       6. ANTI RADIKALISME (anti)
       ====================================================================== */
    var antiSvg =
      '<svg viewBox="0 0 500 218" width="100%" style="max-width:500px;display:block;margin:0 auto" font-family="Coret,cursive" role="img" aria-label="Ilustrasi stikman ASN menjaga perisai Pancasila dan respon proporsional Anti Radikalisme">' +
      '<g filter="url(#ddWob)">' +
      /* Adegan Stikman Atas: ASN pegang perisai Pancasila, dialog santun / lapor resmi */
      '<rect x="82" y="22" width="90" height="30" rx="8" fill="#ECFDF5" stroke="#059669" stroke-width="1.8"/>' +
      '<text x="127" y="41" text-anchor="middle" font-size="11" font-weight="700" fill="#065F46">Dialog Santun</text>' +
      '<circle cx="242" cy="22" r="10" fill="#DBEAFE" stroke="#111827" stroke-width="2.2"/>' +
      '<path d="M238 25q4 3 8 0" fill="none" stroke="#111827" stroke-width="1.8" stroke-linecap="round"/>' +
      '<path d="M242 32v24M242 40l-28 0M242 40l26 0M242 56l-10 20M242 56l10 20" fill="none" stroke="#111827" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M270 22l22 6v18c0 12-10 18-22 22-12-4-22-10-22-22V28z" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.8"/>' +
      '<text x="270" y="47" text-anchor="middle" font-size="11" font-weight="700" fill="#991B1B">NKRI</text>' +
      '<rect x="318" y="22" width="96" height="30" rx="8" fill="#FFFBEB" stroke="#D97706" stroke-width="1.8"/>' +
      '<text x="366" y="41" text-anchor="middle" font-size="11" font-weight="700" fill="#92400E">Lapor Resmi ✓</text>' +
      '<text x="250" y="90" text-anchor="middle" font-size="11.5" font-weight="700" fill="#102C52">Respon proporsional: dialog di awal, lapor jalur resmi bila bahaya!</text>' +
      /* 3 Kotak Radar */
      '<rect x="6" y="100" width="152" height="70" rx="10" fill="#ECFDF5" fill-opacity=".85" stroke="#059669" stroke-width="1.8"/>' +
      '<text x="82" y="122" text-anchor="middle" font-size="13" font-weight="700" fill="#065F46">TAHAP 1 · AWAL</text>' +
      '<text x="82" y="141" text-anchor="middle" font-size="11" fill="#1E293B">Ucapan intoleran</text>' +
      '<text x="82" y="157" text-anchor="middle" font-size="11" fill="#065F46">→ Dialog santun</text>' +
      '<rect x="174" y="100" width="152" height="70" rx="10" fill="#FFFBEB" fill-opacity=".85" stroke="#D97706" stroke-width="1.8"/>' +
      '<text x="250" y="122" text-anchor="middle" font-size="13" font-weight="700" fill="#92400E">TAHAP 2 · BERULANG</text>' +
      '<text x="250" y="141" text-anchor="middle" font-size="11" fill="#1E293B">Sebar kebencian</text>' +
      '<text x="250" y="157" text-anchor="middle" font-size="11" fill="#92400E">→ Lapor atasan/BKN</text>' +
      '<rect x="342" y="100" width="152" height="70" rx="10" fill="#FEF2F2" fill-opacity=".85" stroke="#DC2626" stroke-width="1.8"/>' +
      '<text x="418" y="122" text-anchor="middle" font-size="13" font-weight="700" fill="#991B1B">TAHAP 3 · BAHAYA</text>' +
      '<text x="418" y="141" text-anchor="middle" font-size="11" fill="#1E293B">Rekrut / kekerasan</text>' +
      '<text x="418" y="157" text-anchor="middle" font-size="11" fill="#991B1B">→ Lapor aparat resmi</text>' +
      '<rect x="6" y="178" width="488" height="32" rx="10" fill="#EFF6FF" fill-opacity=".85" stroke="#102C52" stroke-width="1.6" stroke-dasharray="5 3"/>' +
      '<text x="250" y="199" text-anchor="middle" font-size="12.5" font-weight="700" fill="#102C52">Bedakan: Kritik kebijakan sah (demokrasi) ≠ Radikalisme anti-Pancasila &amp; kekerasan!</text>' +
      "</g></svg>";

    addSections("anti", [
      {
        t: "Matriks 6 dilema HOTS Anti Radikalisme (Skor 5 vs 4)",
        b:
          "<p>Soal <b>Anti Radikalisme</b> di Kepmen 674/2026 menguji ketepatan respon yang <b>proporsional</b> (kapan dialog, kapan lapor atasan, kapan lapor aparat), bukan sikap paranoid atau main hakim sendiri.</p>" +
          tbl(
            ["Situasi Dilema", "Pilihan Skor 5 ★", "Jebakan Skor 4", "Skor 1–2 (Hindari)"],
            [
              ["Grup WA kantor mulai disisipi narasi ujaran kebencian SARA", "Ingatkan santun tentang etika ASN & netralitas, jangan sebar ulang, dan lapor admin/atasan bila berlanjut", "Langsung keluar dari grup kantor tanpa berkata apa-apa", "Membalas dengan ejekan balik yang memicu keributan"],
              ["Rekan menolak ikut upacara bendera karena paham eksklusif", "Ajak bicara pribadi dengan tenang, jelaskan sumpah setia ASN pada NKRI/Pancasila, dan lapor atasan bila tetap menolak", "Menegurnya keras di tengah lapangan upacara agar jera", "Membiarkannya karena dianggap urusan pribadi"],
              ["Kajian/ceramah di lingkungan kantor mengarah anti-Pancasila", "Sampaikan masukan santun ke panitia/atasan agar memilih narasumber moderat dan selaras wawasan kebangsaan", "Langsung pulang meninggalkan acara tanpa melapor", "Merekam lalu memviralkannya untuk mempermalukan panitia"],
              ["Tetangga/kenalan mengajak gabung organisasi terlarang", "Tolak tegas dengan sopan, tidak ikut hadir meski 'sekadar cek', dan laporkan ke pihak berwenang", "Menolak hadir lalu diam saja tanpa melapor meski ada rekrutmen aktif", "Ikut hadir sekali untuk mencari tahu isi materinya"],
              ["Warga mengkritik keras kebijakan pelayanan pemda", "Pahami bahwa kritik kebijakan secara damai adalah hak demokrasi (BUKAN radikalisme); terima masukan secara objektif", "Mencurigai warga tersebut sebagai kelompok anti-pemerintah", "Melaporkan warga pengkritik sebagai pelaku radikalisme"],
              ["Melihat konten provokatif ekstrem di media sosial", "Tidak menyebar/mengomentari yang menaikkan algoritma, laporkan lewat fitur report platform atau kanal resmi", "Mengunggah ulang tangkapan layar dengan tulisan 'awas paham sesat'", "Ikut berdebat kasar di kolom komentar"]
            ]
          ) +
          buku(
            "Radar 3 Tahap Respon Anti Radikalisme & Moderasi Beragama",
            antiSvg,
            "<b>Kunci skor 5:</b> Respon harus <b>sebanding dengan tingkat bahayanya</b> — tahap awal pakai <b>dialog &amp; literasi Pancasila</b>, berulang pakai <b>jalur atasan/pengawasan</b>, ajakan organisasi terlarang/kekerasan wajib <b>lapor aparat resmi</b>."
          )
      },
      {
        t: "Bedah skor 5 sampai 1: studi kasus Anti Radikalisme",
        b:
          kasus(
            "Kasus 1 · Narasumber acara kantor menyisipkan paham anti-Pancasila",
            "Dalam kegiatan pembinaan rohani di kantor, penceramah tamu mulai menjelekkan dasar negara dan mengajak pegawai tidak patuh pada aturan pemerintah yang sah.",
            [
              "Tetap tenang agar tidak ricuh, mencatat materi yang menyimpang, lalu segera melapor ke panitia dan atasan agar acara dievaluasi serta memastikan narasumber berikutnya berwawasan kebangsaan dan moderat.",
              "Meninggalkan ruangan dengan tenang lalu tidak ikut campur lebih jauh.",
              "Langsung menyela penceramah dengan nada tinggi di depan seluruh peserta.",
              "Merekam video lalu menyebarkannya ke media sosial agar viral.",
              "Mendengarkan saja sampai selesai dan menganggap hal itu wajar sebagai kebebasan berpendapat."
            ]
          ) +
          kasus(
            "Kasus 2 · Membedakan kritik kebijakan vs paham radikal",
            "Di forum diskusi kantor, seorang rekan mengkritik tajam prosedur layanan yang berbelit dan mengusulkan perubahan aturan melalui mekanisme resmi, namun rekan lain menuduhnya radikal.",
            [
              "Meluruskan suasana dengan tenang bahwa kritik konstruktif terhadap prosedur melalui jalur resmi adalah hal sehat dalam demokrasi dan bukan radikalisme, lalu mengajak forum fokus membahas perbaikan layanan.",
              "Diam saja karena tidak ingin memihak salah satu rekan.",
              "Meminta rekan yang mengkritik untuk berhenti bicara agar rapat cepat selesai.",
              "Ikut mencurigai rekan pengkritik karena suaranya terdengar keras.",
              "Melaporkan rekan pengkritik ke tim pengawasan sebagai indikasi anti-pemerintah."
            ]
          )
      }
    ]);

    /* ===================== KARTU CONTEKAN KILAT 6 ASPEK TKP (v203) ===================== */
    function cheatCard(no, name, ciri, pilih, hindari, trik) {
      return (
        '<div style="border:1.5px solid rgba(16,44,82,.16);border-radius:16px;overflow:hidden;background:#FFFFFF;margin:10px 0">' +
          '<div style="background:#102C52;color:#FFFFFF;padding:10px 15px;display:flex;justify-content:space-between;align-items:center;font-weight:800;font-size:13px">' +
            '<span>TKP · Aspek ' + no + '/6 — ' + name + '</span>' +
            '<span style="color:#FBBF24;font-size:11px;letter-spacing:.06em">CONTEKAN KILAT</span>' +
          '</div>' +
          '<div style="padding:14px 16px;display:grid;gap:12px">' +
            '<div style="background:#FEFCE8;border:1px solid #FDE68A;border-radius:11px;padding:10px 12px;font-size:13.5px;color:#1E293B">' +
              '<span style="display:inline-block;background:#FEF08A;color:#78350F;font-size:10.5px;font-weight:800;padding:2px 7px;border-radius:6px;margin-bottom:4px">CIRI SOAL</span><br>' +
              ciri +
            '</div>' +
            '<div>' +
              '<span style="display:inline-block;background:#047857;color:#FFFFFF;font-size:10.5px;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:6px">✓ PILIH</span>' +
              '<ul style="margin:0;padding-left:18px;display:grid;gap:4px;font-size:13.5px;color:#0F172A">' +
                pilih.map(function (p) { return '<li><b>' + p + '</b></li>'; }).join('') +
              '</ul>' +
            '</div>' +
            '<div>' +
              '<span style="display:inline-block;background:#B91C1C;color:#FFFFFF;font-size:10.5px;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:6px">✕ HINDARI</span>' +
              '<div style="display:flex;flex-wrap:wrap;gap:6px">' +
                hindari.map(function (h) {
                  return '<span style="background:#FEE2E2;color:#991B1B;padding:4px 9px;border-radius:8px;font-size:12.5px;font-weight:700;text-decoration:line-through;text-decoration-thickness:1.8px">' + h + '</span>';
                }).join('') +
              '</div>' +
            '</div>' +
            '<div style="background:#FFFBEB;border:1.5px dashed #D97706;border-radius:11px;padding:10px 12px;font-size:13.5px;color:#78350F">' +
              '<span style="display:inline-block;background:#B45309;color:#FFFFFF;font-size:10.5px;font-weight:800;padding:2px 7px;border-radius:6px;margin-bottom:4px">TRIK JAWAB</span><br>' +
              '<b>' + trik + '</b>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }

    var CHEATS = [
      ["pel", 1, "Pelayanan Publik", "Ada <b>pelayanan ke masyarakat</b>.", ["Responsif", "Adil", "Ramah & sopan", "Minta maaf jika salah", "Dahulukan ibu hamil & lansia"], ["Menunda layanan", "Pilih kasih", "Lempar ke orang lain", "Cuek"], "Pilih yang melayani & utamakan kepentingan umum."],
      ["jej", 2, "Jejaring Kerja", "Ada unsur <b>kinerja, koneksi &amp; koreksi</b>.", ["Komunikasi dengan baik", "Rapat internal/eksternal", "Ajak bicara baik-baik", "Cari solusi bersama", "Jaga kolaborasi & peran aktif"], ["Kerja sendiri", "Menutup diri", "Memaksakan pendapat"], "Pilih yang kooperatif, komunikatif & saling menghormati."],
      ["sos", 3, "Sosial Budaya", "Ada interaksi sosial, <b>keberagaman adat, kepercayaan &amp; moral</b>.", ["Toleransi", "Hargai perbedaan", "Empati & adaptasi", "Belajar budaya baru", "Peka gender & difabilitas"], ["Memaksakan kebiasaan", "Membeda-bedakan", "Menjauhi yang berbeda"], "Pilih yang menghargai keberagaman."],
      ["tik", 4, "Teknologi Informasi", "Ada unsur <b>teknologi &amp; informasi baru</b>.", ["Inisiatif & mau belajar", "Cek kebenaran info", "Kritis, tak mudah kena hoaks", "Ikut pelatihan", "Bijak bermedsos"], ["Menolak teknologi", "Asal share info", "Malas belajar"], "Pilih yang adaptif, mau belajar & kritis terhadap info."],
      ["prof", 5, "Profesionalisme", "Ada <b>konflik / masalah dalam pekerjaan</b>.", ["Utamakan penyelesaian masalah", "Tidak melanggar aturan", "Diskusi & cari solusi bersama tim", "Berintegritas", "Fokus kerja & tingkatkan kinerja"], ["Urusan pribadi saat kerja", "Terima gratifikasi", "Lempar tanggung jawab"], "Saat konflik kerja, pilih yang menyelesaikan masalah."],
      ["anti", 6, "Anti Radikalisme", "Ada sikap <b>intoleran, fanatik, ekstrem</b>, kekerasan/teror.", ["Dialog & ingatkan yang intoleran", "Dugaan kuat → lapor pihak berwenang", "Curiga → dekati personal, cari info", "Pelatihan → cegah sejak awal", "Kolaborasi lintas instansi"], ["Main hakim sendiri", "Ikut menyebarkan", "Diam / membiarkan"], "Pilih dialog, anti kekerasan & jaga keutuhan NKRI."]
    ];
    CHEATS.forEach(function (c) {
      addSections(c[0], [{ t: "Kartu contekan kilat: Ciri Soal, Pilih, Hindari & Trik Jawab", b: cheatCard(c[1], c[2], c[3], c[4], c[5], c[6]) }]);
    });
  } catch (e) {
    try { console.error("tkp-materi-luas-674", e); } catch (_) {}
  }
})();
