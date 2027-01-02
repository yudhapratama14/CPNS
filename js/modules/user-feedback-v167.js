/* ==========================================================================
   Saku CPNS — User Feedback Fixes v167
   1. Penjelasan spesifik "Kenapa opsi lain salah" untuk seluruh soal TWK, TIU, & TKP
      (baik di Latihan Soal per bab/subbab maupun di Pembahasan Arena Tryout!)
   2. Sinkronisasi 100% Progres Materi & Latihan di Dashboard Awal (#peta .lcard,
      #tiles, #lbCard, #mxBar, #skdMiniBar) + fix race condition jumlah materi/soal.
   3. Navigasi Kelanjutan Jelas setelah selesai Latihan Soal per bab/subbab (.lt-res):
      Lanjut Subbab/Bab Berikutnya, Kembali ke Beranda, Lihat Progres Saya, Baca Materi.
   4. Anti-Drop Progres (High-Water Mark): bab yang sudah 100% tidak pernah turun ke 89%/81%.
   ========================================================================== */
(function () {
  "use strict";

  var L = ["A", "B", "C", "D", "E"];

  function lsGet(k, def) {
    try {
      var v = localStorage.getItem(k);
      return v == null ? def : JSON.parse(v);
    } catch (e) {
      return def;
    }
  }
  function lsSet(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }
  function escHtml(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }
  function stripTags(s) {
    return String(s == null ? "" : s).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  }
  function normKey(s) {
    return stripTags(s).replace(/^[0-9+!✓]+\s*/, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().slice(0, 56);
  }

  /* ========================================================================
     1. PENJELASAN SPESIFIK "KENAPA OPSI LAIN SALAH" (TWK, TIU, TKP)
     ======================================================================== */
  var GENERIC_RE = /kurang tepat karena bertentangan atau tidak sesuai konsep|tidak memenuhi seluruh syarat atau hubungan logis|belum sesuai dengan inti pertanyaan dan pembahasan|tidak sesuai hasil perhitungan\.\s*Hitungan yang benar/;

  function extractEmbeddedReasons(rawExp, correctIdx) {
    var map = {};
    var plain = String(rawExp || "")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<\/(p|div|li)>/gi, "\n")
      .replace(/<[^>]+>/g, " ")
      .replace(/[ \t]+/g, " ");

    // Pola 1: "A. alasan", "Opsi A ...", atau pisah titik koma "; C boros; D/E tidak..."
    var lines = plain.split(/\n|;\s*|(?<=[.!])\s+/);
    lines.forEach(function (ln) {
      var t = ln.trim();
      if (!t) return;
      // Tangkap grup huruf "A/C/E mengabaikan..." atau "D/E tidak..."
      var mGrp = t.match(/^(?:Opsi\s+|Pilihan\s+)?([A-E](?:\s*\/\s*[A-E])+)\s+(.{6,140})$/i);
      if (mGrp) {
        var lets = mGrp[1].toUpperCase().split(/\s*\/\s*/);
        var rGrp = mGrp[2].trim().replace(/\.$/, "") + ".";
        rGrp = rGrp.charAt(0).toUpperCase() + rGrp.slice(1);
        lets.forEach(function (ch) {
          var gi = L.indexOf(ch);
          if (gi >= 0 && gi !== correctIdx && !map[gi]) map[gi] = rGrp;
        });
        return;
      }
      var m1 = t.match(/^(?:Opsi\s+|Pilihan\s+)?([A-E])(?:\.|:|\s+(?:salah|keliru|kurang|gugur|bukan|tidak|membalik|menaikkan|melampaui|mengabaikan|menunda|memisahkan|menyeragamkan|memutuskan|mengarah|hanya|sekadar|terlalu|ekstrem|boros|represif|merugikan|menghilangkan|membiarkan|memicu|melanggar|berlebihan|mengutamakan|menolak|memaksakan|panah|arah|warna|posisi|rotasi|titik|cincin|bintang|segi|kelebihan|kurang|belah|petir|segitiga|diagonal|orientasi|urutan|isi|pindah|jebakan|hasil|biaya))\s*(.*)$/i);
      if (m1) {
        var idx = L.indexOf(m1[1].toUpperCase());
        if (idx >= 0 && idx !== correctIdx && !map[idx]) {
          var rest = t.replace(/^(?:Opsi\s+|Pilihan\s+)?[A-E](?:\.|:)?\s*/i, "").trim();
          if (rest.length >= 6) map[idx] = rest.charAt(0).toUpperCase() + rest.slice(1) + (/\.$/.test(rest) ? "" : ".");
        }
      }
    });

    // Pola 1b: "A (42 vs 43), C (48 vs 49)"
    var parenRe = /(?:^|[,;:\s])([A-E])\s*\(([^()]{3,60})\)/g;
    var mp;
    while ((mp = parenRe.exec(plain)) !== null) {
      var pi = L.indexOf(mp[1]);
      if (pi >= 0 && pi !== correctIdx && !map[pi]) {
        map[pi] = "Hasil/nilai tidak cocok (" + mp[2].trim() + ").";
      }
    }

    // Pola 2: Kalimat gabungan "Opsi A dan E terlalu ekstrem..., opsi C pasif, dan opsi D abai..."
    var multiRe = /(?:^|[,;.\s])(?:(?:Opsi|Pilihan)\s+)?([A-E])(?:(?:\s*,\s*([A-E]))?(?:\s*(?:dan|&|\/)\s*([A-E])))?\s+((?:memutuskan|tidak|bukan|menganggap|menunda|membatasi|memisahkan|mengabaikan|menghapus|sekadar|mengutamakan|melewati|mengarah|keliru|salah|berlebihan|membebani|mengorbankan|belum|berpotensi|berisiko|hanya|soal|untuk|mengenang|menolong|justru|tetap|tanpa|kurang|melanggar|memaksakan|terlalu|ekstrem|pasif|abai|rawan|rekayasa|merugikan|menolak|memboikot|menunggu|melarang|menuntut|membiarkan|gugur|jebakan|memperkeruh|bergosip|menormalisasi|anti-|mengandung|menyamakan|terbalik)[^,;.]{3,130})/gi;
    var m;
    while ((m = multiRe.exec(plain)) !== null) {
      var idxs = [m[1], m[2], m[3]].filter(Boolean).map(function (ch) { return L.indexOf(ch.toUpperCase()); });
      var reason = m[4].trim();
      reason = reason.charAt(0).toUpperCase() + reason.slice(1) + (/\.$/.test(reason) ? "" : ".");
      idxs.forEach(function (ix) {
        if (ix >= 0 && ix !== correctIdx && !map[ix]) map[ix] = reason;
      });
    }
    return map;
  }

  function diagnoseTkpOption(optText, score, sid) {
    var t = stripTags(optText).toLowerCase();
    if (score >= 5) {
      return "Paling pas (skor 5): langsung beresin masalahnya, tetap sopan, nggak nabrak aturan, dan warga/tim terbantu.";
    }
    if (score === 4) {
      if (/tanpa|sebelum|sendiri|lisan|sebagian/.test(t)) return "Skor 4 (tipis banget sama skor 5): niatnya udah oke, cuma masih kurang satu langkah koordinasi atau jalur resmi.";
      if (/menunggu|nanti|setelah/.test(t)) return "Skor 4: tetap tanggung jawab, tapi geraknya kalah cepat dibanding opsi skor 5.";
      return "Skor 4 (hampir maksimal): sikapnya udah benar, cuma penyelesaiannya belum setuntas opsi skor 5.";
    }
    if (score === 3) {
      if (/menunggu|arahan|atasan|rekan|meminta/.test(t)) return "Skor 3 (kurang gerak): terlalu nunggu atau lempar ke orang lain, padahal masih bisa ikut bantu sesuai tugas sendiri.";
      if (/seadanya|sementara|diam|memaklumi/.test(t)) return "Skor 3 (cari aman): kelihatan adem sesaat, tapi masalah utamanya belum beres.";
      return "Skor 3 (nanggung): nggak melanggar aturan sih, tapi belum kasih solusi nyata ke warga atau tim.";
    }
    // Skor 1 atau 2
    if (/menerima|ikut|menuruti|memproses.*tanpa|membocorkan|menempelkan data|memberikan.*sandi|otp/.test(t)) {
      return "Skor " + score + " (jebakan fatal): melanggar SOP, kode etik, atau bocorin data walau kelihatan praktis.";
    }
    if (/menolak.*tanpa|ketus|marah|menyindir|membalas|mengancam|mempermalukan|menyalahkan/.test(t)) {
      return "Skor " + score + " (emosian/kasar): malah bikin ribut atau nyalahin orang lain, jauh dari etika ASN.";
    }
    if (/diam-diam|tanpa izin|sendiri tanpa|mengabaikan|membiarkan|menutup|menunda/.test(t)) {
      return "Skor " + score + " (cuek/jalan sendiri): nutup mata atau nekat di luar jalur resmi, malah bisa jadi masalah baru.";
    }
    return "Skor " + score + " (kurang pas): nggak nyelesain inti masalah yang diminta di kasus ini.";
  }

  function diagnoseWrongOption(x, j, sid) {
    var optRaw = String((x.o && x.o[j]) || "");
    var ansRaw = String((x.o && x.o[x.a]) || "");
    var opt = stripTags(optRaw);
    var ans = stripTags(ansRaw);
    var tl = opt.toLowerCase();
    var ql = stripTags(x.q || "").toLowerCase();
    var sd = String(sid || x.id || "").toLowerCase();

    // 1. Figural SVG
    if (/^fig/.test(sd) || /<svg/i.test(optRaw)) {
      var rotM = optRaw.match(/rotate\((-?\d+)/);
      var ansRotM = ansRaw.match(/rotate\((-?\d+)/);
      if (rotM && ansRotM && rotM[1] !== ansRotM[1]) {
        return "Sudut rotasi elemen (" + rotM[1] + "°) meleset dari pola urutan seharusnya (" + ansRotM[1] + "° pada opsi " + L[x.a] + ").";
      }
      var polyOpt = (optRaw.match(/<(circle|ellipse|rect|polygon|path)\b/g) || []).length;
      var polyAns = (ansRaw.match(/<(circle|ellipse|rect|polygon|path)\b/g) || []).length;
      if (polyOpt !== polyAns) {
        return "Jumlah elemen/biji pada gambar ini tidak cocok dengan pola penambahan/pengurangan baris-kolom pada opsi " + L[x.a] + ".";
      }
      return "Pengecoh visual: salah satu unsur (warna isian hitam/putih/abu, posisi titik, atau arah cermin) melanggar aturan konsisten menuju opsi " + L[x.a] + ".";
    }

    // 2. TIU Perbandingan Kuantitatif (P vs Q)
    if (sd === "banding" || /\bp\b.*\bq\b/.test(tl)) {
      if (/tidak dapat ditentukan/.test(tl)) return "Keliru karena nilai/hubungan variabel pada soal sudah cukup untuk memastikan hasil pasti (" + ans + ").";
      if (/sama dengan|=/.test(tl) && !/lebih/.test(tl)) return "Keliru karena kedua nilai memiliki selisih nyata, bukan bernilai sama (hasil hitungan: " + ans + ").";
      if (/lebih besar|>/.test(tl) && (/lebih kecil|</.test(ans.toLowerCase()))) return "Arah tanda terbalik: hasil perhitungan justru menunjukkan nilai pertama lebih kecil (" + ans + ").";
      if (/lebih kecil|</.test(tl) && (/lebih besar|>/.test(ans.toLowerCase()))) return "Arah tanda terbalik: hasil perhitungan justru menunjukkan nilai pertama lebih besar (" + ans + ").";
      return "Hubungan aljabar ini tidak cocok saat diuji dengan nilai hasil hitung P dan Q (yang benar: " + ans + ").";
    }

    // 3. TIU Numerik (Hitung, Deret, Cerita, Tabel) — hanya untuk 1 angka tunggal murni (BUKAN 2 angka, rasio, pecahan, atau jam)
    var singleNumRe = /^[+-]?\s*(?:Rp\s*)?\d+(?:[.,]\d+)?\s*%?$/;
    var isSingleNum = singleNumRe.test(opt.trim()) && singleNumRe.test(ans.trim());
    var numOpt = isSingleNum ? parseFloat(opt.replace(/[^\d,\-.]/g, "").replace(/\./g, "").replace(",", ".")) : NaN;
    var numAns = isSingleNum ? parseFloat(ans.replace(/[^\d,\-.]/g, "").replace(/\./g, "").replace(",", ".")) : NaN;
    if (isSingleNum && !isNaN(numOpt) && !isNaN(numAns) && numOpt !== numAns) {
      var diff = Math.abs(numOpt - numAns);
      var relDir = numOpt > numAns ? "lebih besar " : "lebih kecil ";
      var diffStr = Number.isInteger(diff) ? String(diff) : diff.toFixed(2).replace(/\.?0+$/, "").replace(".", ",");
      if (sd === "deret") return "Nilai " + opt + " meleset (" + relDir + diffStr + ") dari pola deret yang menghasilkan " + ans + ".";
      if (Math.abs(numOpt + numAns) < 0.001) return "Tanda positif/negatif terbalik (" + opt + " vs hasil benar " + ans + ").";
      return "Nilai " + opt + " meleset (" + relDir + diffStr + ") dari hasil perhitungan yang tepat yaitu " + ans + ".";
    }
    if (/^(hitung|deret|cerita|ctabel)$/.test(sd)) {
      if (/tidak cukup/.test(tl)) return "Keliru karena informasi pada soal sudah cukup menghasilkan jawaban pasti (" + ans + ").";
      if (/^cukup informasi \([12]\)/i.test(opt)) return "Satu pernyataan saja belum menghasilkan jawaban tunggal (yang tepat: " + ans + ").";
    }

    // 4. TIU Penalaran Induktif
    if (sd === "induktif") {
      if (/\b(pasti|selalu|semua|seluruh|satu-satunya|tidak mungkin|mutlak|selamanya)\b/.test(tl)) {
        return "Jebakan overgeneralisasi: memakai klaim mutlak (pasti/semua/satu-satunya) yang melampaui batas sampel atau bukti pada soal.";
      }
      if (/\b(hapus|tutup|hentikan|tidak berguna|tidak ada hubungan|kebetulan)\b/.test(tl)) {
        return "Menarik simpulan ekstrem/menolak data sepenuhnya, padahal data tetap menunjukkan pola kecenderungan yang relevan.";
      }
      return "Tidak memperhitungkan variabel pengganggu/batas sampel pada wacana, sehingga kurang akurat dibanding simpulan " + L[x.a] + ".";
    }

    // 5. TIU Silogisme & Analitis
    if (sd === "silo") {
      if (/\bsemua\b/.test(tl) && /\bsebagian\b/.test(ans.toLowerCase())) {
        return "Jebakan kuantor: menaikkan premis 'sebagian' menjadi 'semua', padahal irisan himpunan hanya menjamin sebagian anggota.";
      }
      if (/\btidak dapat disimpulkan\b/.test(tl)) {
        return "Keliru karena premis-premis pada soal saling terhubung secara deduktif menghasilkan simpulan sah di opsi " + L[x.a] + ".";
      }
      return "Simpulan tidak sah secara logika deduktif (membalik arah implikasi P → Q atau menambahkan asumsi di luar premis).";
    }
    if (sd === "analitis") {
      return "Kombinasi/posisi '" + opt + "' gugur karena bertabrakan dengan minimal satu syarat urutan atau batasan berdampingan pada soal.";
    }

    // 6. TWK Bahasa Indonesia
    if (sd === "bhs") {
      if (/ide pokok|gagasan utama|simpulan/.test(ql)) {
        return "Hanya memuat kalimat penjelas/rincian sebagian paragraf atau menambah klaim baru di luar inti bacaan.";
      }
      return "Masih memuat bentuk kata tidak baku, pemborosan kata (pleonasme), atau kesalahan tanda baca menurut EYD V / KBBI.";
    }

    // 7. TWK (Nasionalisme, Integritas, Bela Negara, Pancasila, UUD 1945, NKRI, Bhinneka)
    if (/\b(memboikot|tertutup total|menutup total|menolak seluruh|chauvinis)\b/.test(tl)) {
      return "Terlalu ekstrem/nutup diri. Nasionalisme itu bukan anti-luar negeri, tapi bikin produk dan bangsa sendiri makin kuat.";
    }
    if (/\b(pelarangan teknologi|menghapus.*internet|kembali ke.*tradisional|manual di kertas)\b/.test(tl)) {
      return "Malah mundur ke belakang. Teknologi itu dipakai buat bantu layanan, bukan dilarang.";
    }
    if (/\b(menunggu|bergantung penuh|pasrah|menyerahkan sepenuhnya)\b/.test(tl)) {
      return "Terlalu pasif dan cuma nunggu orang lain, nggak ada aksi nyata dari diri sendiri.";
    }
    if (/\b(tanpa peduli|kepentingan pribadi|menguntungkan diri|impor.*murah)\b/.test(tl)) {
      return "Cuma mikir untung pribadi tanpa peduli dampaknya buat warga dan ekonomi lokal.";
    }
    if (/\b(rekayasa|mengganti nama|memalsukan|suap|jatah|komisi|menutupi)\b/.test(tl)) {
      return "Jelas melanggar integritas dan masuk celah korupsi/curang.";
    }
    if (/\b(membatalkan seluruh|menutup loket|menolak melayani)\b/.test(tl)) {
      return "Terlalu kaku sampai merugikan warga yang butuh layanan, padahal ada jalan keluarnya.";
    }
    if (/\b(diam-diam|membiarkan|mengabaikan|menunda|mendiamkan|tidak ikut campur|bukan urusan)\b/.test(tl)) {
      return "Terlalu cuek/pasif: masalahnya dibiarin jalan terus tanpa dilaporin lewat jalur resmi.";
    }
    if (/\b(menyeragamkan|melarang bahasa daerah|menghapus adat|satu budaya|mayoritas wajar|mengutamakan suku|putra daerah|pribumi asli)\b/.test(tl)) {
      return "Nabrak prinsip Bhinneka Tunggal Ika karena mau nyeragamin perbedaan atau pilih kasih ke kelompok tertentu.";
    }
    if (/\b(sama rata|dibagi rata)\b/.test(tl)) {
      return "Jebakan klasik Sila ke-5: adil itu sesuai hak dan kebutuhan, bukan asal dibagi sama rata.";
    }
    if (/\b(viral|media sosial|menyebarkan identitas|menghakimi|main hakim|membongkar paksa|emosi|membalas)\b/.test(tl)) {
      return "Main hakim sendiri di luar jalur hukum (Pasal 1 ayat 3 UUD 1945), malah bikin ribut baru.";
    }
    if (/\b(mengikuti perintah|menuruti atasan|demi loyalitas|karena wewenang pimpinan|kompromi sebagian)\b/.test(tl)) {
      return "Jebakan patuh buta: ASN itu setia ke aturan dan UUD 1945, bukan ikut perintah yang salah.";
    }
    if (sd === "uud" || /pasal|mahkamah|dpr|mpr|presiden|bpk|perppu|uu\b/.test(ql)) {
      var shortOpt = opt.length > 48 ? opt.slice(0, 48).trim() + "..." : opt;
      return "Klaim '" + shortOpt + "' keliru rujukan lembaga atau pasal UUD 1945 (yang tepat: " + L[x.a] + ").";
    }
    if (sd === "pancasila" || /sila ke-/.test(ql)) {
      var shortP = opt.length > 48 ? opt.slice(0, 48).trim() + "..." : opt;
      return "Pilihan '" + shortP + "' merujuk pada butir sila yang berbeda dari inti kasus ini.";
    }
    var shortGen = opt.length > 52 ? opt.slice(0, 52).trim() + "..." : opt;
    var corrText = stripTags((x.o && x.o[x.a]) || "");
    var shortCorr = corrText.length > 58 ? corrText.slice(0, 58).trim() + "..." : corrText;
    if (/\b(hanya|selalu|semua|mutlak|tanpa kecuali|satu-satunya)\b/i.test(opt)) {
      return "Jebakan kata mutlak pada '" + shortGen + "' terlalu sempit/ekstrem; bandingkan dengan " + L[x.a] + " ('" + shortCorr + "').";
    }
    if (/\b(diam|membiarkan|menunda|menunggu|abaikan|menghindari)\b/i.test(opt)) {
      return "Sikap pasif ('" + shortGen + "') tidak menyelesaikan inti masalah; yang tepat adalah " + L[x.a] + " ('" + shortCorr + "').";
    }
    if (/\b(sepihak|memaksa|menolak tegas|menutup|melarang seluruh)\b/i.test(opt)) {
      return "Tindakan terlalu kaku/sepihak ('" + shortGen + "'); solusi proporsional ada di " + L[x.a] + " ('" + shortCorr + "').";
    }
    if (shortCorr) {
      return "Opsi ini mengarah pada '" + shortGen + "', sedangkan inti soal dijawab oleh " + L[x.a] + " ('" + shortCorr + "').";
    }
    return "Pilihan '" + shortGen + "' meleset dari syarat utama kasus ini dibanding opsi " + L[x.a] + ".";
  }

  function upgradePbh() {
    var origPbh = window.pbh;
    if (typeof origPbh !== "function" || origPbh.__v167) return;

    function enhancedPbh(x, sid, pick) {
      var html = origPbh(x, sid, pick);
      if (!x || !Array.isArray(x.o) || x.o.length < 2) return html;
      var sd = String(sid || x.id || "").toLowerCase();

      // KASUS A (v524): Soal TKP di Latihan Soal — pakai rumus Drilling TKP (badge Skor 5..1 di tiap opsi + Kenapa pilihan lu + Kenapa Skor 5)
      var isTkpBab = /^(pel|jej|sos|tik|prof|anti)$/.test(sd) || (Array.isArray(x.s) && x.s.length === 5);
      if (isTkpBab && !/class="tk-opt\b/.test(html)) {
        var scores = {};
        if (Array.isArray(x.s) && x.s.length === 5) {
          x.s.forEach(function (sv, idx) { scores[idx] = sv; });
        } else {
          html.replace(/<div class="ln"><b>([A-E])\.<\/b>\s*(?:<span class="ok">)?skor\s*([1-5])(?:<\/span>)?<\/div>/g, function (_, letCh, scStr) {
            scores[L.indexOf(letCh)] = parseInt(scStr, 10);
          });
        }
        if (Object.keys(scores).length < 4 && typeof x.a === "number") {
          var fb = [4, 3, 2, 1], fi = 0;
          x.o.forEach(function (_, idx) { scores[idx] = idx === x.a ? 5 : (fb[fi++] || 1); });
        }
        var bestIdx = typeof x.a === "number" ? x.a : 0;
        Object.keys(scores).forEach(function (k) { if (scores[k] === 5) bestIdx = +k; });
        var hasPick = typeof pick === "number" && pick >= 0 && pick < x.o.length;
        var pickSc = hasPick ? (scores[pick] || 1) : 5;
        var verdictLine = hasPick
          ? (pickSc === 5
              ? '<div class="skd-lt-tkp-hd is-ok">✓ Tepat! Pilihan lu (' + L[pick] + ') = Skor 5</div>'
              : '<div class="skd-lt-tkp-hd ' + (pickSc === 4 ? "is-near" : "is-no") + '">' + (pickSc === 4 ? "Hampir pas! " : "") + 'Pilihan lu (' + L[pick] + ') = Skor ' + pickSc + ' · Skor 5 di ' + L[bestIdx] + '</div>')
          : "";
        var pickWhyHtml = (hasPick && pickSc < 5)
          ? '<div class="skd-dr-why"><b>Kenapa pilihan lu (' + L[pick] + ' · Skor ' + pickSc + '):</b> ' + escHtml(diagnoseTkpOption(x.o[pick], pickSc, sd)) + '</div>'
          : "";
        var expClean = stripTags(x.e || "").replace(/^Skor\s*5\s*\([A-E]\)\s*[:.-]?\s*/i, "");
        var score5Html = '<div class="skd-lt-tkp-s5"><b>Kenapa ' + L[bestIdx] + ' = Skor 5:</b> ' + escHtml(expClean || diagnoseTkpOption(x.o[bestIdx], 5, sd)) + '</div>';
        var tkpCards =
          '<details class="skd-lt-tkp-all"><summary>Lihat rincian skor 5 sampai 1 tiap opsi</summary>' +
          x.o.map(function (optText, j) {
            var sc = scores[j] || (j === bestIdx ? 5 : 2);
            var isMe = pick === j;
            return '<div class="tk-opt p' + sc + (isMe ? " me" : "") + '" style="margin:6px 0">' +
              '<span class="pt" aria-label="nilai ' + sc + '">' + sc + '</span>' +
              '<b>' + L[j] + '.</b> ' + escHtml(stripTags(optText)) +
              (isMe ? ' <span class="nt rd">pilihan lu</span>' : '') +
              '<div class="nt">↳ ' + escHtml(diagnoseTkpOption(optText, sc, sd)) + '</div>' +
            '</div>';
          }).join("") +
          '</details>';
        setTimeout(function () {
          var qz = document.querySelector("#lesson .qz");
          if (!qz) return;
          qz.querySelectorAll(".opt").forEach(function (btn, j) {
            if (btn.querySelector(".skd-lt-tkp-sc")) return;
            var sv = scores[j];
            if (typeof sv !== "number") return;
            var tag = document.createElement("span");
            tag.className = "skd-lt-tkp-sc is-s" + sv;
            tag.textContent = "Skor " + sv;
            btn.appendChild(tag);
          });
        }, 20);
        return '<div class="skd-lt-tkp-wrap">' + verdictLine + pickWhyHtml + score5Html + tkpCards + '</div>';
      }

      // Jika TKP di Arena Tryout sudah punya .tk-opt lengkap, biarkan apa adanya
      if (/class="tk-opt\b/.test(html) || (Array.isArray(x.s) && x.s.length === 5 && /Poin tiap opsi/.test(html))) {
        return html;
      }

      if (typeof x.a !== "number" || x.a < 0 || x.a >= x.o.length) return html;

      var embedded = extractEmbeddedReasons(x.e, x.a);

      // KASUS B: Sudah ada blok "Kenapa opsi lain salah", tapi isinya kalimat generik berulang
      if (GENERIC_RE.test(html)) {
        var richBlock = '<div class="ln" style="margin-top:8px"><b>Kenapa opsi lain salah:</b></div>' +
          x.o.map(function (o, j) {
            if (j === x.a) {
              return '<div class="ln vr"><span class="tx"><b>' + L[j] + '.</b> ' + o + '</span><span class="vd"><span class="ok">✓ Jawaban tepat</span></span></div>';
            }
            var rsn = embedded[j] || diagnoseWrongOption(x, j, sd);
            return '<div class="ln"><b>' + L[j] + '.</b> <span class="x">' + o + '</span>' +
              (pick === j ? ' <span class="nt rd">pilihan lu</span>' : '') +
              '</div><div class="ln" style="font-size:.9em;opacity:.9;margin-bottom:4px">↳ ' + escHtml(rsn) + '</div>';
          }).join("");
        html = html.replace(/<div class="ln"><b>Pengecoh lainnya:<\/b><\/div>[\s\S]*$/, richBlock + "</div>");
        return html;
      }

      // KASUS C: Pembahasan lebih rinci — selalu tampilkan alasan kenapa tiap opsi lain salah
      // untuk seluruh soal (TWK, TIU, Figural) agar user paham betul kenapa pengecoh gugur.
      var hasAnyWrongSection = /Kenapa (?:opsi|pilihan) lain|Pengecoh lainnya|Cek opsi lain|class="pt-s pt-w"|class="ln tk-wr"/.test(html);
      if (!hasAnyWrongSection) {
        var rowsHtml = x.o.map(function (o, j) {
          if (j === x.a) return "";
          var isUserWrong = (typeof pick === "number" && pick === j);
          var rsn = embedded[j] || diagnoseWrongOption(x, j, sd);
          if (!rsn) return "";
          var lbl = /<svg/i.test(String(o || "")) ? ("Gambar " + L[j]) : escHtml(stripTags(o));
          return '<div class="ln"><b>' + L[j] + '.</b> <span class="x">' + lbl + '</span>' +
            (isUserWrong ? ' <span class="nt rd">pilihan lu</span>' : '') +
            '</div><div class="ln" style="font-size:.93em;opacity:1;margin-bottom:5px">↳ ' + escHtml(rsn) + '</div>';
        }).join("");
        if (rowsHtml) {
          var addBlock = '<div class="pt-w-auto" style="margin-top:10px;padding-top:8px;border-top:1px dashed rgba(16,44,82,.16)">' +
            '<div class="ln"><b>Kenapa opsi lain salah:</b></div>' + rowsHtml + '</div>';
          var lastClose = html.lastIndexOf("</div>");
          if (lastClose > 0) {
            html = html.slice(0, lastClose) + addBlock + html.slice(lastClose);
          } else {
            html += addBlock;
          }
        }
      }
      if (/Trik Cepat:/i.test(html)) {
        html = html.replace(/(Trik Cepat:)/gi, '<b class="skd-trik-lbl" style="display:inline-block;margin-top:4px;padding:1px 7px;border-radius:6px;background:rgba(245,158,11,.16);color:inherit">$1</b>');
      }
      // v511 (#SV-A4D2): Format Langkah 1/2/3/4 agar penjabaran rumus TIU mudah dibaca per baris
      html = html.replace(/(Langkah\s+\d+\s*:)/gi, '<span class="skd-step-ln"><b>$1</b></span> ');
      // v675 (#SV-E31D, #SV-M2BG, #SV-9SIG): Tambah kotak Trik Cepat & Kata Kunci di pembahasan TIU
      var TIU_QUICK_TIPS = {
        silo: "Trik Cepat Silogisme: Sah cuma 2 pola (Depan benar -> Belakang benar; Belakang salah -> Depan salah). Jangan pernah balik panah!",
        induktif: "Trik Cepat Induktif: Langsung coret opsi yang pakai kata mutlak (pasti, selalu, semua) kalau data di soal cuma sampel/sebagian.",
        analitis: "Trik Cepat Analitis: Pasang dulu syarat paling pasti (jangkar) di kertas buram, lalu langsung eliminasi opsi yang melanggar 1 syarat.",
        hitung: "Trik Cepat Berhitung: Ubah persen ke pecahan hafalan (1/8 = 12,5%, 3/8 = 37,5%) atau cek digit satuan terakhir kalau angka akhir opsi beda semua.",
        deret: "Trik Cepat Deret: Cek berurutan beda tetap -> bertingkat 2 -> loncat 2/3 larik (kalau angkanya naik-turun). Huruf pakai jangkar EJOTY (5-10-15-20-25).",
        banding: "Trik Cepat X vs Y: Coret faktor positif yang sama di kiri-kanan, lalu uji 4 angka sakti (-2, -1/2, 1/2, 2) biar nggak ketipu pecahan & minus.",
        cerita: "Trik Cepat Soal Cerita: Samakan satuan di baris pertama (menit/jam), tulis Diketahui & Ditanya singkat, lalu cek apakah soal minta sisa atau total.",
        ctabel: "Trik Cepat Cerita Tabel: Baca pertanyaan paling bawah DULU, saring baris dari syarat angka termudah, baru hitung sisanya.",
        figanalogi: "Trik Cepat Figural Analogi: Lacak 1 elemen kecil dulu (rotasi vs cermin) untuk langsung mencoret 3 opsi salah dalam 10 detik.",
        figserial: "Trik Cepat Figural Serial: Scan berurutan RO-CER-JUM-WAR (Rotasi -> Cermin -> Jumlah -> Warna) dan pisahkan bentuk luar vs isi dalam.",
        figmatriks: "Trik Cepat Matriks 3x3: Pastikan aturan Baris 1 = Baris 2 dulu; cek pola favorit BKN yaitu Sudoku (3 bentuk x 3 warna) dan XOR (sama hilang)."
      };
      if (TIU_QUICK_TIPS[sd] && !/class="skd-tiu-tip"/.test(html)) {
        html += '<div class="skd-tiu-tip"><b>Kata Kunci &amp; Trik Cepat:</b> ' + TIU_QUICK_TIPS[sd] + '</div>';
      }
      // v511/v729: Tombol 1-klik "Tanya AI" (kapasitas 260 + DOM fallback agar 100% jalan di 110 soal TO)
      if (!/class="skd-ai-ask"/.test(html)) {
        var aiId = "ai" + (++aiSeq);
        var aiKeys = Object.keys(aiCache);
        if (aiKeys.length >= 260) delete aiCache[aiKeys[0]];
        aiCache[aiId] = {
          q: stripTags(x.q || ""),
          o: (x.o || []).map(function (it, idx) {
            return L[idx] + ". " + (/<svg/i.test(String(it || "")) ? "[Gambar " + L[idx] + "]" : stripTags(it || ""));
          }),
          ans: (typeof x.a === "number" && L[x.a]) ? L[x.a] : "",
          exp: stripTags(x.e || "")
        };
        var aiHtml =
          '<details class="skd-ai-ask" data-ai-id="' + aiId + '">' +
            '<summary><span>Masih bingung? Tanya AI</span><i class="skd-ai-chv" aria-hidden="true">▾</i></summary>' +
            '<div class="skd-ai-row">' +
              '<button type="button" class="skd-ai-btn is-pri" data-ai-go="chatgpt" data-ai-id="' + aiId + '">Tanya ChatGPT ↗</button>' +
              '<button type="button" class="skd-ai-btn" data-ai-go="gemini" data-ai-id="' + aiId + '">Tanya Gemini ↗</button>' +
              '<button type="button" class="skd-ai-btn" data-ai-go="copy" data-ai-id="' + aiId + '">Salin Prompt</button>' +
            '</div>' +
          '</details>';
        html += aiHtml;
      }
      return html;
    }

    var aiSeq = 0;
    var aiCache = {};
    function buildAiPrompt(item) {
      if (!item || !item.q) return "";
      return [
        "Saya sedang belajar CPNS SKD 2026 dan kurang paham pembahasan soal ini. Tolong jelaskan pelan-pelan langkah demi langkah dengan bahasa sederhana (tanpa melompati hitungan), lalu berikan 1 trik cepatnya:",
        "",
        "SOAL:",
        item.q,
        "",
        item.o && item.o.length ? "PILIHAN:\n" + item.o.join("\n") : "",
        "",
        item.ans ? ("KUNCI: " + item.ans) : "",
        item.exp ? ("PEMBAHASAN SINGKAT: " + item.exp) : ""
      ].filter(Boolean).join("\n");
    }
    function buildAiPromptFromDom(btn) {
      try {
        var card = btn.closest(".ar-rev, .lc.qz, .qcard");
        if (!card) return "";
        var qEl = card.querySelector(".ar-q, .qt");
        var qTxt = qEl ? (qEl.textContent || "").replace(/\s+/g, " ").trim() : "";
        if (!qTxt) return "";
        var opts = [];
        card.querySelectorAll(".ar-pk-opt, .opt").forEach(function (el, idx) {
          var lt = el.querySelector(".ar-pk-lt, .ol");
          var ot = el.querySelector(".ar-pk-ot, .ot");
          var t = ot ? (ot.textContent || "").replace(/\s+/g, " ").trim() : (el.textContent || "").replace(/\s+/g, " ").trim();
          opts.push((lt ? lt.textContent.trim() : String.fromCharCode(65 + idx)) + ". " + (t || "[Gambar]"));
        });
        var sumEl = card.querySelector(".ar-ans-sum");
        var expEl = card.querySelector(".ar-exp, .coret, .pk-detail");
        var expClone = expEl ? expEl.cloneNode(true) : null;
        if (expClone) expClone.querySelectorAll(".skd-ai-ask, .skd-fav-btn").forEach(function (n) { n.remove(); });
        var expTxt = expClone ? (expClone.textContent || "").replace(/\s+/g, " ").trim().slice(0, 600) : "";
        return buildAiPrompt({
          q: qTxt,
          o: opts,
          ans: sumEl ? (sumEl.textContent || "").replace(/\s+/g, " ").trim() : "",
          exp: expTxt
        });
      } catch (_) { return ""; }
    }
    if (!window.__skdAiAskBound) {
      window.__skdAiAskBound = true;
      document.addEventListener("click", function (ev) {
        var btn = ev.target && ev.target.closest && ev.target.closest("[data-ai-go]");
        if (!btn) return;
        ev.preventDefault();
        ev.stopPropagation();
        var id = btn.getAttribute("data-ai-id");
        var mode = btn.getAttribute("data-ai-go");
        var prompt = buildAiPrompt(aiCache[id]) || buildAiPromptFromDom(btn);
        if (!prompt) {
          if (typeof window.__skdToast === "function") window.__skdToast("Teks soal tidak ditemukan untuk disalin.", 2400);
          return;
        }
        function fallbackCopy(str) {
          try {
            var ta = document.createElement("textarea");
            ta.value = str;
            ta.setAttribute("readonly", "");
            ta.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0";
            document.body.appendChild(ta);
            ta.select();
            ta.setSelectionRange(0, str.length);
            document.execCommand("copy");
            document.body.removeChild(ta);
          } catch (_) {}
        }
        function copyTxt(str) {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(str).catch(function () { fallbackCopy(str); });
          } else {
            fallbackCopy(str);
          }
        }
        if (mode === "chatgpt") {
          copyTxt(prompt);
          if (typeof window.__skdToast === "function") window.__skdToast("Membuka ChatGPT dengan soal ini...", 2600);
          window.open("https://chatgpt.com/?q=" + encodeURIComponent(prompt.slice(0, 1800)), "_blank", "noopener");
        } else if (mode === "gemini") {
          copyTxt(prompt);
          if (typeof window.__skdToast === "function") window.__skdToast("Prompt disalin! Tinggal tempel (Ctrl+V) di Gemini.", 3800);
          window.open("https://gemini.google.com/app", "_blank", "noopener");
        } else {
          copyTxt(prompt);
          var orig = btn.textContent;
          btn.textContent = "✓ Tersalin!";
          btn.classList.add("is-ok");
          setTimeout(function () { btn.textContent = orig; btn.classList.remove("is-ok"); }, 1800);
          if (typeof window.__skdToast === "function") window.__skdToast("Prompt soal disalin! Tempel di ChatGPT, Gemini, atau AI favoritmu.", 3200);
        }
      });
    }

    enhancedPbh.__v167 = true;
    window.pbh = enhancedPbh;
  }

  /* ========================================================================
     2 & 4. SINKRONISASI PROGRES MATERI + LATIHAN DI DASHBOARD AWAL & ANTI-DROP
     ======================================================================== */
  var SUBS_MAP = {
    pilar: ["pancasila", "uud", "nkri", "bti"],
    verbal: ["silo", "induktif", "analitis"],
    numerik: ["hitung", "deret", "banding", "cerita", "ctabel"],
    figural: ["figserial", "figanalogi", "figmatriks"]
  };
  var TITLE_MAP = {
    nas: "Nasionalisme", int: "Integritas", bela: "Bela Negara",
    pilar: "Empat Konsensus Kebangsaan", pancasila: "Pancasila", uud: "UUD 1945", nkri: "NKRI", bti: "Bhinneka Tunggal Ika",
    bhs: "Bahasa Negara", verbal: "Kemampuan Verbal", silo: "Silogisme", induktif: "Penalaran Induktif", analitis: "Analitis",
    numerik: "Kemampuan Numerik", hitung: "Berhitung", deret: "Deret Angka", banding: "Perbandingan Kuantitatif", cerita: "Soal Cerita", ctabel: "Soal Cerita Tabel",
    figural: "Kemampuan Figural", figserial: "Serial", figanalogi: "Analogi", figmatriks: "Penalaran Matriks",
    pel: "Pelayanan Publik", jej: "Jejaring Kerja", sos: "Sosial Budaya", tik: "Teknologi Informasi dan Komunikasi", prof: "Profesionalisme", anti: "Anti Radikalisme"
  };

  function getMateriSections(lid) {
    if (typeof MATERI === "undefined") return [];
    var ids = SUBS_MAP[lid] || [lid];
    var out = [];
    ids.forEach(function (id) {
      var raw = String(MATERI[id] || "");
      if (!raw) return;
      var parts = raw.split("<h4>").slice(1);
      parts.forEach(function (p) {
        var h = stripTags(p.split("</h4>")[0] || "");
        if (h) out.push({ id: id, title: TITLE_MAP[id] || id, parentTitle: TITLE_MAP[lid] || lid, h: h, nk: normKey(h) });
      });
    });
    return out;
  }

  function buildReadLookup() {
    var set = {};
    ["mat-paham", "mat-read", "sk-done"].forEach(function (storeKey) {
      var obj = lsGet(storeKey, {});
      if (!obj || typeof obj !== "object") return;
      Object.keys(obj).forEach(function (k) {
        if (!obj[k]) return;
        var parts = String(k).split("|");
        var secPart = normKey(parts[parts.length - 1] || "");
        var headPart = normKey(parts[0] || "");
        if (secPart) {
          set[secPart] = 1;
          if (headPart) set[headPart + "|" + secPart] = 1;
        }
      });
    });
    return set;
  }

  function getQzProgress(lid) {
    if (typeof QZ === "undefined") return { d: 0, n: 0 };
    var ids = SUBS_MAP[lid] || [lid];
    var pr = lsGet("skd-progress", {}) || {};
    var d = 0, n = 0;
    ids.forEach(function (id) {
      var arr = QZ[id];
      if (!Array.isArray(arr)) return;
      arr.forEach(function (q, idx) {
        if (!q || typeof q !== "object" || !Array.isArray(q.o)) return;
        n++;
        if (pr["qz|" + id + "|" + idx] === "paham") d++;
      });
    });
    return { d: d, n: n };
  }

  function syncDashboardCards() {
    var cards = document.querySelectorAll("#peta .lcard[data-id]");
    if (!cards.length || typeof MATERI === "undefined" || typeof QZ === "undefined") return;

    var readLookup = buildReadLookup();
    var lock100 = lsGet("skd-mat-100", {}) || {};
    var hwmBab = lsGet("skd-bab-hwm", {}) || {};
    var hwmChanged = false;
    var lockChanged = false;

    var groupAgg = { twk: [0, 0], tiu: [0, 0], tkp: [0, 0] };

    cards.forEach(function (card) {
      var lid = card.dataset.id;
      if (!lid) return;
      var secs = getMateriSections(lid);
      var secTotal = secs.length;
      var secDone = 0;
      var pTitleKey = normKey(TITLE_MAP[lid] || "");

      secs.forEach(function (s) {
        var tKey = normKey(s.title);
        if (
          readLookup[tKey + "|" + s.nk] ||
          readLookup[pTitleKey + "|" + s.nk] ||
          readLookup[normKey(s.id) + "|" + s.nk] ||
          (!SUBS_MAP[lid] && readLookup[s.nk])
        ) {
          secDone++;
        }
      });

      if (lock100[lid] && secTotal > 0) secDone = secTotal;
      if (secTotal > 0 && secDone >= secTotal && !lock100[lid]) {
        lock100[lid] = 1;
        lockChanged = true;
      }

      var readPct = secTotal > 0 ? Math.round((secDone / secTotal) * 100) : 0;
      var qz = getQzProgress(lid);
      var qzPct = qz.n > 0 ? Math.round((qz.d / qz.n) * 100) : 0;

      /* Persentase utama: mengikuti progres tertinggi yang sudah dicapai (Baca Materi atau Latihan Soal)
         + High-Water Mark agar jika sudah 100% TIDAK PERNAH turun jadi 89% atau 81%! */
      var bestNow = Math.max(readPct, qzPct);
      var prevHwm = +hwmBab[lid] || 0;
      var finalPct = Math.max(bestNow, prevHwm);
      if (finalPct > prevHwm) {
        hwmBab[lid] = finalPct;
        hwmChanged = true;
      }
      if (finalPct >= 100 && secTotal > 0) secDone = secTotal;

      var grpSec = card.closest("section.grp");
      var gKey = grpSec ? grpSec.id.replace(/^grp-/, "") : "twk";
      var gLabel = gKey.toUpperCase();
      if (groupAgg[gKey]) {
        groupAgg[gKey][0] += finalPct;
        groupAgg[gKey][1] += 100;
      }

      var sm = card.querySelector("small");
      var barI = card.querySelector(".bar i");
      var em = card.querySelector("em");

      if (sm) {
        var matTxt = secTotal > 0 ? (secDone >= secTotal ? "Materi tuntas ✓" : ("Baca " + secDone + "/" + secTotal)) : "";
        var qzTxt = qz.n > 0 ? ("Latihan " + qz.d + "/" + qz.n) : "";
        sm.textContent = gLabel + (matTxt ? " · " + matTxt : "") + (qzTxt ? " · " + qzTxt : "");
      }
      if (barI) barI.style.width = finalPct + "%";
      if (em) em.textContent = finalPct + "%";
    });

    if (hwmChanged) lsSet("skd-bab-hwm", hwmBab);
    if (lockChanged) lsSet("skd-mat-100", lock100);

    // Sinkronkan juga 3 tile ringkasan TWK / TIU / TKP di atas Beranda (#tiles)
    document.querySelectorAll("#tiles .tile[data-k]").forEach(function (tile) {
      var gk = tile.dataset.k;
      var agg = groupAgg[gk];
      var sm = tile.querySelector("small");
      if (!agg || !sm || !agg[1]) return;
      var babCount = Math.round(agg[1] / 100);
      var pct = Math.round((agg[0] / agg[1]) * 100);
      sm.textContent = babCount + " materi · " + pct + "% progres";
    });

    // Pastikan kartu Lanjut Baca (#lbCard) juga sinkron kalau bab terakhir sudah 100% di hwmBab
    var kl = lsGet("sk-last", null);
    if (kl && kl.id && (lock100[kl.id] || (+hwmBab[kl.id] >= 100)) && kl.tt > 0 && kl.n < kl.tt) {
      kl.n = kl.tt;
      lsSet("sk-last", kl);
    }
  }

  /* ========================================================================
     3. NAVIGASI KELANJUTAN SETELAH SELESAI LATIHAN SOAL PER BAB/SUBBAB (.lt-res)
     ======================================================================== */
  function findNextDestination() {
    var lesson = document.getElementById("lesson");
    if (!lesson || lesson.hidden) return null;

    // Cek apakah sedang di subfilter latihan (mis. Verbal -> Silogisme | Penalaran Induktif | Analitis)
    var qfBtns = Array.from(lesson.querySelectorAll(".qf button[data-qf]")).filter(function (b) {
      return b.getAttribute("data-qf");
    });
    var activeQf = lesson.querySelector(".qf button.is-active[data-qf]");
    if (qfBtns.length > 1 && activeQf && activeQf.getAttribute("data-qf")) {
      var idx = qfBtns.indexOf(activeQf);
      if (idx >= 0 && idx + 1 < qfBtns.length) {
        var nextBtn = qfBtns[idx + 1];
        var nextSubId = nextBtn.getAttribute("data-qf");
        var nextLabel = (nextBtn.textContent || "").split("·")[0].trim();
        return {
          type: "sub",
          label: "Lanjut Subbab: " + nextLabel + " →",
          run: function () { nextBtn.click(); }
        };
      }
    }

    // Kalau bukan subbab (atau sudah di subbab terakhir), cari bab berikutnya dari urutan .lcard
    var curTitleEl = lesson.querySelector(":scope > h2, h1, h2");
    var curTitle = curTitleEl ? curTitleEl.textContent.trim() : "";
    var allCards = Array.from(document.querySelectorAll("#peta .lcard[data-id]"));
    var curIdx = allCards.findIndex(function (c) {
      var st = c.querySelector("strong");
      return st && st.textContent.trim() === curTitle;
    });
    if (curIdx >= 0 && curIdx + 1 < allCards.length) {
      var nextCard = allCards[curIdx + 1];
      var nextId = nextCard.dataset.id;
      var nextBabTitle = (nextCard.querySelector("strong") || {}).textContent || "Bab Berikutnya";
      return {
        type: "bab",
        label: "Lanjut Materi: " + nextBabTitle.trim() + " →",
        run: function () {
          if (typeof window.__openLesson === "function") window.__openLesson(nextId, 0, "materi");
        }
      };
    }
    return null;
  }

  function enhanceLatihanResult() {
    var res = document.querySelector("#lesson .lt-res");
    if (!res || res.querySelector(".skd-lt-next")) return;

    var nextDest = findNextDestination();
    var box = document.createElement("div");
    box.className = "skd-lt-next";
    box.innerHTML =
      '<div class="sln-lbl">Langkah selanjutnya</div>' +
      '<div class="sln-grid">' +
        (nextDest ? '<button type="button" class="btn sln-pri" id="slnNext">' + escHtml(nextDest.label) + '</button>' : '') +
        '<button type="button" class="btn ec-sec" id="slnMateri">📖 Baca Materi Bab Ini</button>' +
        '<button type="button" class="btn ec-sec" id="slnProgres">📊 Lihat Progres Saya</button>' +
        '<button type="button" class="btn ec-sec" id="slnHome">🏠 Kembali ke Beranda</button>' +
      '</div>';

    res.appendChild(box);

    var bNext = box.querySelector("#slnNext");
    if (bNext && nextDest) bNext.onclick = nextDest.run;

    box.querySelector("#slnMateri").onclick = function () {
      var matTab = document.querySelector('#lesson [data-t="materi"]');
      if (matTab) matTab.click();
    };
    box.querySelector("#slnProgres").onclick = function () {
      var lBack = document.getElementById("lBack");
      if (lBack) lBack.click();
      var pgBtn = document.querySelector('.nav-btn[data-view="progres"]');
      if (pgBtn) setTimeout(function () { pgBtn.click(); }, 40);
    };
    box.querySelector("#slnHome").onclick = function () {
      var lBack = document.getElementById("lBack");
      if (lBack) lBack.click();
      else {
        var hm = document.querySelector('.nav-btn[data-view="belajar"]');
        if (hm) hm.click();
      }
    };
  }

  /* ========================================================================
     4. REALTIME HOOKS: Klik "Sudah paham, lanjut" / "Buka semua" / Jawab Soal
     ======================================================================== */
  function syncActiveLessonCards() {
    var lesson = document.getElementById("lesson");
    if (!lesson || lesson.hidden) return;
    var readLookup = buildReadLookup();
    var hEl = lesson.querySelector(":scope > h2, h1, h2");
    var tKey = normKey(hEl ? hEl.textContent : "");
    var changed = false;
    var babKey = normKey((window.__les && window.__les.id) ? window.__les.id : "");
    lesson.querySelectorAll("details.mc").forEach(function (d) {
      if (d.classList.contains("is-read")) return;
      var sum = d.querySelector("summary");
      if (!sum) return;
      var nk = normKey(sum.textContent);
      /* v649: Cocokkan wajib per bab (tKey|nk atau babKey|nk), jangan bare readLookup[nk] agar kartu bab lain tidak ikut tercentang */
      if (d.classList.contains("mp-ok") || (tKey && readLookup[tKey + "|" + nk]) || (babKey && readLookup[babKey + "|" + nk])) {
        d.classList.add("is-read");
        changed = true;
      }
    });
    // Sinkronkan teks #mxBar ("X/Y bagian dibaca") supaya langsung naik saat klik "Sudah paham, lanjut"
    if (changed) {
      var mx = document.getElementById("mxBar");
      if (mx) {
        var visGrp = lesson.querySelector(".sgrp:not([hidden])") || lesson;
        var visCards = Array.from(visGrp.querySelectorAll("details.mc"));
        var rdCount = visCards.filter(function (d) { return d.classList.contains("is-read") || d.classList.contains("mp-ok"); }).length;
        var mxi = mx.querySelector(".mx-i");
        if (mxi && visCards.length) {
          mxi.textContent = mxi.textContent.replace(/^\d+\/\d+/, rdCount + "/" + visCards.length);
        }
      }
    }
  }

  /* ========================================================================
     1b. NORMALISASI & ACAK POLA PILIHAN SELURUH SOAL TKP DI LATIHAN BAB
         (mengikuti rumus shuffleOpts + skor 5..1 Drilling TKP, deterministik)
     ======================================================================== */
  var TKP_IDS = ["pel", "jej", "sos", "tik", "prof", "anti"];
  function hashStr32(str) {
    var h = 2166136261;
    var s = String(str || "");
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  function normalizeAllTkpInQZ() {
    if (typeof QZ === "undefined") return;
    TKP_IDS.forEach(function (id) {
      var list = QZ[id];
      if (!Array.isArray(list)) return;
      list.forEach(function (q) {
        if (!q || q._tkpShuf || !Array.isArray(q.o) || q.o.length !== 5) return;
        q._tkpShuf = 1;
        var hasS = Array.isArray(q.s) && q.s.length === 5;
        var hasR = Array.isArray(q.r) && q.r.length === 5;
        var oldA = (typeof q.a === "number" && q.a >= 0 && q.a < 5) ? q.a : 0;
        var fb = [4, 3, 2, 1], fi = 0;
        var pairs = q.o.map(function (txt, idx) {
          var sc = hasS ? q.s[idx] : (idx === oldA ? 5 : (fb[fi++] || 1));
          return { txt: txt, ok: idx === oldA, sc: sc, rs: hasR ? q.r[idx] : "" };
        });
        // Pastikan tepat 1 opsi berskor 5 sesuai oldA
        pairs.forEach(function (p) { if (p.ok) p.sc = 5; });
        var seed = hashStr32(q.q) || 1;
        function nextRng() {
          seed = (seed + 0x6D2B79F5) >>> 0;
          var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
          t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
          return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        }
        for (var i = pairs.length - 1; i > 0; i--) {
          var j = Math.floor(nextRng() * (i + 1));
          var tmp = pairs[i]; pairs[i] = pairs[j]; pairs[j] = tmp;
        }
        var newA = 0;
        pairs.forEach(function (p, idx) { if (p.ok) newA = idx; });
        q.o = pairs.map(function (p) { return p.txt; });
        q.a = newA;
        q.s = pairs.map(function (p) { return p.sc; });
        if (hasR) q.r = pairs.map(function (p) { return p.rs; });
        if (typeof q.e === "string") {
          q.e = q.e.replace(/^(Skor\s*5\s*)\([A-E]\)/i, "$1(" + L[newA] + ")");
        }
      });
    });
  }

  function runAll() {
    normalizeAllTkpInQZ();
    upgradePbh();
    syncActiveLessonCards();
    enhanceLatihanResult();
    syncDashboardCards();
  }

  function init() {
    runAll();
    setTimeout(runAll, 350);
    setTimeout(runAll, 1200);
    window.addEventListener("load", function () { setTimeout(runAll, 120); });
    window.addEventListener("skd-prog-sync", runAll);
    window.addEventListener("skd-pd-change", runAll);
    document.addEventListener("click", function (e) {
      if (e.target && e.target.closest && e.target.closest(".mp-done, #mxBar button, #lBack, #ecBack, .nav-btn, #qCek, #qNext, .opt, .sbt button, .sbx-b")) {
        setTimeout(runAll, 60);
      }
    }, true);
    if (typeof window.__skdWatch === "function") {
      window.__skdWatch(runAll);
    } else {
      new MutationObserver(window.__debounce ? window.__debounce(runAll, 240) : runAll)
        .observe(document.getElementById("main") || document.body, { childList: true });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
