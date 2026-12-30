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
      return "Paling tepat (skor 5): menyelesaikan masalah secara tuntas, santun, sesuai prosedur/wewenang, dan menjaga kepentingan publik.";
    }
    if (score === 4) {
      if (/tanpa|sebelum|sendiri|lisan|sebagian/.test(t)) return "Skor 4 (hampir tepat): niat dan arah solusinya sudah baik, tetapi ada langkah koordinasi/prosedur resmi yang belum lengkap dibanding opsi skor 5.";
      if (/menunggu|nanti|setelah/.test(t)) return "Skor 4: tetap bertanggung jawab, tetapi responsnya kurang proaktif/cepat dibanding opsi skor 5.";
      return "Skor 4 (baik namun belum optimal): sikapnya positif dan sesuai etika ASN, tetapi penyelesaiannya belum setuntas dan sistematis opsi skor 5.";
    }
    if (score === 3) {
      if (/menunggu|arahan|atasan|rekan|meminta/.test(t)) return "Skor 3 (kurang inisiatif): cenderung menunggu atau melempar tindak lanjut ke pihak lain padahal masih ada langkah aktif yang bisa diambil sesuai wewenang.";
      if (/seadanya|sementara|diam|memaklumi/.test(t)) return "Skor 3 (kompromi pasif): menjaga suasana sesaat, tetapi akar persoalan belum benar-benar dibereskan.";
      return "Skor 3 (netral/setengah jalan): tidak melanggar aturan secara langsung, tetapi kurang solutif dan belum menuntaskan kebutuhan layanan/tim.";
    }
    // Skor 1 atau 2
    if (/menerima|ikut|menuruti|memproses.*tanpa|membocorkan|menempelkan data|memberikan.*sandi|otp/.test(t)) {
      return "Skor " + score + " (jebakan integritas/keamanan): melanggar SOP, kode etik, atau keamanan data meskipun terlihat praktis/menyenangkan pihak lain.";
    }
    if (/menolak.*tanpa|ketus|marah|menyindir|membalas|mengancam|mempermalukan|menyalahkan/.test(t)) {
      return "Skor " + score + " (reaktif/tidak ramah): bersikap konfrontatif atau menyalahkan pihak lain sehingga merusak etika pelayanan dan kerja sama ASN.";
    }
    if (/diam-diam|tanpa izin|sendiri tanpa|mengabaikan|membiarkan|menutup|menunda/.test(t)) {
      return "Skor " + score + " (pasif/di luar prosedur): mengabaikan masalah atau bertindak sepihak di luar jalur resmi sehingga berisiko menimbulkan masalah baru.";
    }
    return "Skor " + score + " (kurang tepat): tidak menyelesaikan akar masalah sesuai standar profesionalisme, pelayanan publik, dan kolaborasi ASN.";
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
      if (sd === "deret") return "Tidak cocok dengan pola deret yang menghasilkan " + ans + ".";
      if (Math.abs(numOpt + numAns) < 0.001) return "Tanda positif/negatif terbalik dari hasil seharusnya (" + ans + ").";
      return "Hasil " + opt + " tidak sesuai dengan perhitungan yang menghasilkan " + ans + ".";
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
      return "Pendekatan ekstrem/isolasionis yang bertentangan dengan nasionalisme terbuka dan justru menghambat daya saing bangsa.";
    }
    if (/\b(pelarangan teknologi|menghapus.*internet|kembali ke.*tradisional|manual di kertas)\b/.test(tl)) {
      return "Sikap anti-kemajuan; teknologi seharusnya dimanfaatkan untuk inovasi dan penguatan lokal, bukan dilarang.";
    }
    if (/\b(menunggu|bergantung penuh|pasrah|menyerahkan sepenuhnya)\b/.test(tl)) {
      return "Sikap pasif dan bergantung penuh tanpa inisiatif nyata yang bisa dilakukan sesuai peran sendiri.";
    }
    if (/\b(tanpa peduli|kepentingan pribadi|menguntungkan diri|impor.*murah)\b/.test(tl)) {
      return "Abai terhadap dampak sosial-ekonomi bagi masyarakat luas dan tidak mencerminkan keberpihakan pada kemandirian bangsa.";
    }
    if (/\b(rekayasa|mengganti nama|memalsukan|suap|jatah|komisi|menutupi)\b/.test(tl)) {
      return "Melanggar prinsip integritas, transparansi, dan kode etik antikorupsi ASN.";
    }
    if (/\b(membatalkan seluruh|menutup loket|menolak melayani)\b/.test(tl)) {
      return "Tindakan kaku yang merugikan kepentingan publik secara luas, padahal tersedia jalur penyelesaian proporsional.";
    }
    if (/\b(diam-diam|membiarkan|mengabaikan|menunda|mendiamkan|tidak ikut campur|bukan urusan)\b/.test(tl)) {
      return "Sikap pembiaran/pasif: membiarkan penyimpangan atau masalah kebangsaan terus berjalan tanpa langkah korektif lewat jalur resmi.";
    }
    if (/\b(menyeragamkan|melarang bahasa daerah|menghapus adat|satu budaya|mayoritas wajar|mengutamakan suku|putra daerah|pribumi asli)\b/.test(tl)) {
      return "Bertentangan dengan prinsip Bhinneka Tunggal Ika & nasionalisme inklusif karena menyeragamkan perbedaan atau bersifat diskriminatif/primordial.";
    }
    if (/\b(sama rata|dibagi rata)\b/.test(tl)) {
      return "Jebakan konsep keadilan: adil menurut Pancasila (Sila ke-5) berarti proporsional sesuai hak & kebutuhan, bukan cuma bagi rata.";
    }
    if (/\b(viral|media sosial|menyebarkan identitas|menghakimi|main hakim|membongkar paksa|emosi|membalas)\b/.test(tl)) {
      return "Tindakan reaktif di luar prosedur hukum/negara hukum (Pasal 1 ayat 3 UUD 1945) yang justru memicu kegaduhan baru.";
    }
    if (/\b(mengikuti perintah|menuruti atasan|demi loyalitas|karena wewenang pimpinan|kompromi sebagian)\b/.test(tl)) {
      return "Jebakan kepatuhan buta: loyalitas ASN adalah pada Pancasila, UUD 1945, dan aturan hukum, bukan menuruti arahan yang menyalahi aturan.";
    }
    if (sd === "uud" || /pasal|mahkamah|dpr|mpr|presiden|bpk|perppu|uu\b/.test(ql)) {
      return "Kewenangan lembaga negara atau rujukan pasal UUD 1945 pada opsi ini tidak cocok dengan kasus yang ditanyakan.";
    }
    if (sd === "pancasila" || /sila ke-/.test(ql)) {
      return "Mengarah pada nilai/butir sila lain, bukan inti pengamalan sila yang menjadi fokus kasus pada soal.";
    }
    return "Belum menjawab akar persoalan pada kasus secara proporsional dan konstitusional dibanding opsi " + L[x.a] + ".";
  }

  function upgradePbh() {
    var origPbh = window.pbh;
    if (typeof origPbh !== "function" || origPbh.__v167) return;

    function enhancedPbh(x, sid, pick) {
      var html = origPbh(x, sid, pick);
      if (!x || !Array.isArray(x.o) || x.o.length < 2) return html;
      var sd = String(sid || x.id || "").toLowerCase();

      // KASUS A: Soal TKP di Latihan Soal yang hanya menampilkan "A. skor 2" tanpa alasan per opsi
      if (/Skor tiap pilihan:<\/b><\/div>/.test(html) && !/Poin &amp; alasan tiap opsi/.test(html)) {
        var scores = {};
        html.replace(/<div class="ln"><b>([A-E])\.<\/b>\s*(?:<span class="ok">)?skor\s*([1-5])(?:<\/span>)?<\/div>/g, function (_, letCh, scStr) {
          scores[L.indexOf(letCh)] = parseInt(scStr, 10);
        });
        if (Object.keys(scores).length >= 4) {
          var tkpCards = '<div class="ln" style="margin-top:8px"><b>Poin &amp; alasan tiap opsi (5 terbaik → 1 terendah):</b></div>' +
            x.o.map(function (optText, j) {
              var sc = scores[j] || (j === x.a ? 5 : 2);
              var isMe = pick === j;
              return '<div class="tk-opt p' + sc + (isMe ? " me" : "") + '" style="margin:6px 0">' +
                '<span class="pt" aria-label="nilai ' + sc + '">' + sc + '</span>' +
                '<b>' + L[j] + '.</b> ' + escHtml(stripTags(optText)) +
                (isMe ? ' <span class="nt rd">pilihan lu</span>' : '') +
                '<div class="nt">↳ ' + escHtml(diagnoseTkpOption(optText, sc, sd)) + '</div>' +
              '</div>';
            }).join("");
          html = html
            .replace(/<div class="ln"><b>Skor tiap pilihan:<\/b><\/div>(?:<div class="ln"><b>[A-E]\.<\/b>[\s\S]*?<\/div>){4,5}/, tkpCards);
          return html;
        }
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
      // v511 (#SV-2LQR): Tombol 1-klik "Tanya AI (Jelaskan lebih pelan)"
      if (!/class="skd-ai-ask"/.test(html)) {
        var aiId = "ai" + (++aiSeq);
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
            '<summary>Masih bingung? Tanya AI (jelaskan lebih pelan)</summary>' +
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
      if (!item) return "";
      return [
        "Saya sedang belajar CPNS SKD 2026 dan kurang paham pembahasan soal ini. Tolong jelaskan pelan-pelan langkah demi langkah dengan bahasa sangat sederhana (tanpa melompati hitungan angka), lalu berikan 1 trik cepatnya:",
        "",
        "SOAL:",
        item.q,
        "",
        "PILIHAN:",
        item.o.join("\n"),
        "",
        item.ans ? ("KUNCI: " + item.ans) : "",
        item.exp ? ("PEMBAHASAN SINGKAT: " + item.exp) : ""
      ].filter(Boolean).join("\n");
    }
    if (!window.__skdAiAskBound) {
      window.__skdAiAskBound = true;
      document.addEventListener("click", function (ev) {
        var btn = ev.target && ev.target.closest && ev.target.closest("[data-ai-go]");
        if (!btn) return;
        var id = btn.getAttribute("data-ai-id");
        var mode = btn.getAttribute("data-ai-go");
        var prompt = buildAiPrompt(aiCache[id]);
        if (!prompt) return;
        function copyTxt(str) {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(str).catch(function () {});
          } else {
            try {
              var ta = document.createElement("textarea");
              ta.value = str; ta.style.position = "fixed"; ta.style.opacity = "0";
              document.body.appendChild(ta); ta.select(); document.execCommand("copy");
              document.body.removeChild(ta);
            } catch (_) {}
          }
        }
        if (mode === "chatgpt") {
          copyTxt(prompt);
          window.open("https://chatgpt.com/?q=" + encodeURIComponent(prompt), "_blank", "noopener");
        } else if (mode === "gemini") {
          copyTxt(prompt);
          if (typeof window.__skdToast === "function") window.__skdToast("Prompt soal sudah disalin! Tinggal tempel (Ctrl+V) di Gemini.", 3800);
          window.open("https://gemini.google.com/app", "_blank", "noopener");
        } else {
          copyTxt(prompt);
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
    lesson.querySelectorAll("details.mc").forEach(function (d) {
      if (d.classList.contains("is-read")) return;
      var sum = d.querySelector("summary");
      if (!sum) return;
      var nk = normKey(sum.textContent);
      if (d.classList.contains("mp-ok") || readLookup[tKey + "|" + nk] || readLookup[nk]) {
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

  function runAll() {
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
        .observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
