/* ==========================================================================
   Saku CPNS v404 - 7 Model Baru Figural Matriks 3x3 SKD 2026 (Hitam-Putih CAT BKN)
   1. 4 Kuadran Bentuk Organik + Warna & Rotasi/Refleksi
   2. Anyaman Pagar (#) 2 Batang Vertikal & 2 Horizontal + Ujung Berlubang
   3. 4 Sudut + Oktagon Pusat Membesar + Titik Putih Berputar
   4. 4 Elemen Independen (Ranting, Bendera, Spiral, Bintang)
   5. 4 Kelopak Silang (+) Terbagi 2 Warna Dalam-Luar
   6. Jaringan Garis Z / N + Bintang Pusat + 4 Simpul Sudut
   7. Baling-Baling Pusat 3/4/5 Daun + 4 Sudut Berotasi
   Terhubung otomatis ke MATERI.figmatriks, QZ.figmatriks, & __ARENA_NEW.tiu.
   ========================================================================== */
(function () {
  "use strict";
  try {
    var BLK = "#111827", WHT = "#FFFFFF";

    function fCol(isBlk) { return isBlk ? BLK : WHT; }

    function cellSVG(inner, optMode) {
      var cls = optMode ? ' class="fg"' : "";
      var st = optMode ? "" : ' style="display:inline-block;vertical-align:middle;width:72px;height:72px;margin:2px"';
      return '<svg viewBox="0 0 80 80"' + cls + st + ' role="img" aria-label="Kotak matriks figural"><rect x="2" y="2" width="76" height="76" fill="#FFFFFF" stroke="#111827" stroke-width="2"/>' + inner + "</svg>";
    }

    /* Render matriks 3x3 utuh dengan posisi '?' fleksibel (qRow, qCol) */
    function matrix3x3(grid, qR, qC) {
      var out = '<svg viewBox="0 0 246 246" class="fg-m3" style="display:block;width:100%;max-width:258px;height:auto;margin:10px auto;background:#FFFFFF;border:2px solid #111827;border-radius:4px" role="img" aria-label="Matriks figural 3 kali 3">';
      for (var r = 0; r < 3; r++) {
        for (var c = 0; c < 3; c++) {
          var ox = 3 + c * 80, oy = 3 + r * 80;
          out += '<g transform="translate(' + ox + "," + oy + ')">';
          out += '<rect x="0" y="0" width="80" height="80" fill="#FFFFFF" stroke="#111827" stroke-width="1.6"/>';
          if (r === qR && c === qC) {
            out += '<text x="40" y="54" text-anchor="middle" font-size="40" font-weight="900" fill="#111827">?</text>';
          } else {
            out += grid[r][c];
          }
          out += "</g>";
        }
      }
      out += "</svg>";
      return out;
    }

    /* Bentuk-bentuk organik/asimetris hitam-putih khas BKN 2026 */
    function orgShape(kind, isBlk, rot, sc, flipX) {
      var f = fCol(isBlk), s = sc || 1;
      var tr = "rotate(" + (rot || 0) + ") scale(" + (flipX ? -s : s) + "," + s + ")";
      var d = "";
      switch (kind) {
        case "hook": /* P-hook melengkung */
          d = '<path d="M-8,10 V-4 C-8,-12 8,-12 8,-3 C8,3 3,6 -1,5 C-1,2 2,1 2,-2 C2,-5 -2,-5 -2,-2 V10 Z" fill="' + f + '" stroke="' + BLK + '" stroke-width="1.8" stroke-linejoin="round"/>';
          break;
        case "ribbon": /* Pita zigzag asimetris */
          d = '<path d="M-9,-8 L4,-10 L10,-2 L3,2 L9,9 L-5,10 L-9,3 L-3,-1 Z" fill="' + f + '" stroke="' + BLK + '" stroke-width="1.8" stroke-linejoin="round"/>';
          break;
        case "wing": /* Sayap / komet miring */
          d = '<path d="M-10,-2 L-2,-9 L10,-6 L4,0 L9,6 L-4,9 L-10,3 L-5,0 Z" fill="' + f + '" stroke="' + BLK + '" stroke-width="1.8" stroke-linejoin="round"/>';
          break;
        case "leaf4": /* Bintang melengkung 4 sudut */
          d = '<path d="M-9,-9 Q0,-4 9,-9 Q4,0 9,9 Q0,4 -9,9 Q-4,0 -9,-9 Z" fill="' + f + '" stroke="' + BLK + '" stroke-width="1.8" stroke-linejoin="round"/>';
          break;
        case "clover": /* Semanggi 3 daun */
          d = '<path d="M0,-10 C6,-10 7,-3 3,-1 C9,-2 10,5 4,7 C1,8 0,5 0,4 C0,5 -1,8 -4,7 C-10,5 -9,-2 -3,-1 C-7,-3 -6,-10 0,-10 Z" fill="' + f + '" stroke="' + BLK + '" stroke-width="1.7" stroke-linejoin="round"/>';
          break;
        case "bolt2": /* Zigzag Z-blok */
          d = '<path d="M-9,-7 H2 L-2,0 H9 L2,9 H-9 L-4,1 H-9 Z" fill="' + f + '" stroke="' + BLK + '" stroke-width="1.7" stroke-linejoin="round"/>';
          break;
        case "drop": /* Tetesan berlekuk */
          d = '<path d="M-2,-10 C5,-8 10,-1 8,6 C6,10 -2,10 -7,7 C-10,4 -8,-3 -4,-5 C-6,-7 -5,-10 -2,-10 Z" fill="' + f + '" stroke="' + BLK + '" stroke-width="1.7" stroke-linejoin="round"/>';
          break;
        case "helmet": /* Bentuk helm / panah huruf C */
          d = '<path d="M-9,-8 H8 L4,-2 H-2 V2 H5 L8,8 H-9 Z" fill="' + f + '" stroke="' + BLK + '" stroke-width="1.7" stroke-linejoin="round"/>';
          break;
        case "star5":
          d = '<polygon points="0,-10 3,-3.2 10,-3.2 4.3,1.2 6.5,8.5 0,4.2 -6.5,8.5 -4.3,1.2 -10,-3.2 -3,-3.2" fill="' + f + '" stroke="' + BLK + '" stroke-width="1.6" stroke-linejoin="round"/>';
          break;
        default:
          d = '<path d="M-8,-6 L4,-9 L9,2 L-2,9 L-9,3 Z" fill="' + f + '" stroke="' + BLK + '" stroke-width="1.7" stroke-linejoin="round"/>';
      }
      return '<g transform="' + tr + '">' + d + "</g>";
    }

    var QPOS = [[22, 22], [58, 22], [58, 58], [22, 58]]; /* 0=TL, 1=TR, 2=BR, 3=BL */
    var ITEMS = [];

    /* ======================================================================
       MODEL 1 (Ref #3): 4 Kuadran Bentuk Organik + Geser/Rotasi + Inversi Warna
       ====================================================================== */
    (function () {
      function renderQuad(items) {
        var out = "";
        for (var i = 0; i < 4; i++) {
          var it = items[i];
          out += '<g transform="translate(' + QPOS[i][0] + "," + QPOS[i][1] + ')">' + orgShape(it.k, it.b, it.r, 1.05, it.fx) + "</g>";
        }
        return out;
      }
      /* Soal 1: ? di pojok kanan-atas (0,2). Tiap baris ke kanan: 4 bentuk bergeser 1 langkah searah jarum jam (CW) & warna selang-seling; ke bawah: hook flipX */
      var base1 = [
        { k: "hook", b: 1, r: 0, fx: 0 },
        { k: "ribbon", b: 0, r: 0, fx: 0 },
        { k: "wing", b: 1, r: 0, fx: 0 },
        { k: "leaf4", b: 0, r: 0, fx: 0 }
      ];
      function cell1(r, c) {
        var shift = (r + c) % 4;
        var arr = [0, 1, 2, 3].map(function (pos) {
          var src = base1[(pos - shift + 4) % 4];
          return {
            k: src.k,
            b: (src.b + c) % 2,
            r: src.k === "ribbon" ? ((r * 90) % 360) : 0,
            fx: src.k === "hook" ? (r % 2) : 0
          };
        });
        return renderQuad(arr);
      }
      var g1 = [[cell1(0, 0), cell1(0, 1), cell1(0, 2)], [cell1(1, 0), cell1(1, 1), cell1(1, 2)], [cell1(2, 0), cell1(2, 1), cell1(2, 2)]];
      var ans1 = cell1(0, 2);
      var d1A = renderQuad([0, 1, 2, 3].map(function (pos) { var src = base1[(pos - 2 + 4) % 4]; return { k: src.k, b: (src.b + 1) % 2, r: 0, fx: 0 }; })); /* warna salah */
      var d1B = renderQuad([0, 1, 2, 3].map(function (pos) { var src = base1[(pos - 2 + 4) % 4]; return { k: src.k, b: (src.b + 2) % 2, r: 0, fx: src.k === "hook" ? 1 : 0 }; })); /* hook terbalik */
      var d1C = renderQuad([0, 1, 2, 3].map(function (pos) { var src = base1[(pos - 3 + 4) % 4]; return { k: src.k, b: (src.b + 2) % 2, r: 0, fx: 0 }; })); /* geser berlebih */
      var d1D = renderQuad([0, 1, 2, 3].map(function (pos) { var src = base1[(pos - 2 + 4) % 4]; return { k: src.k, b: (src.b + 2) % 2, r: src.k === "ribbon" ? 90 : 0, fx: 0 }; })); /* ribbon terputar */
      ITEMS.push({
        id: "figmatriks",
        q: "Perhatikan matriks 3×3 berikut (Model SKD 2026)! Gambar yang tepat untuk melengkapi kotak (?) di kanan atas adalah...<br>" + matrix3x3(g1, 0, 2),
        o: [d1A, d1B, ans1, d1C, d1D].map(function (x) { return cellSVG(x, true); }),
        a: 2,
        e: "Kunci C. Pola ke kanan tiap baris: keempat objek kuadran bergeser 1 langkah searah jarum jam (CW) dan warnanya selalu berbalik (hitam ↔ putih). Di baris 1 kolom 3 (geser 2x dari kolom 1), warna kembali sama dengan kolom 1: kait hitam di kanan bawah, pita putih di kiri bawah, sayap hitam di kiri atas, bintang lengkung putih di kanan atas. A warnanya tertukar; B kaitnya menghadap terbalik; D posisinya bergeser 3x; E pita ikut berputar 90°."
      });

      /* Soal 2: ? di kiri-bawah (2,0). Pola ke kanan: CCW 1 langkah + warna invers; ke bawah: semua bentuk rotasi 90° */
      var base2 = [
        { k: "hook", b: 0 },
        { k: "leaf4", b: 1 },
        { k: "ribbon", b: 0 },
        { k: "wing", b: 1 }
      ];
      function cell2(r, c) {
        var shift = (c + r * 2) % 4;
        var arr = [0, 1, 2, 3].map(function (pos) {
          var src = base2[(pos + shift) % 4];
          return { k: src.k, b: (src.b + r + c) % 2, r: (r * 90) % 360, fx: 0 };
        });
        return renderQuad(arr);
      }
      var g2 = [[cell2(0, 0), cell2(0, 1), cell2(0, 2)], [cell2(1, 0), cell2(1, 1), cell2(1, 2)], [cell2(2, 0), cell2(2, 1), cell2(2, 2)]];
      var ans2 = cell2(2, 0);
      var d2A = renderQuad([0, 1, 2, 3].map(function (pos) { var src = base2[(pos + 4) % 4]; return { k: src.k, b: (src.b + 3) % 2, r: 180, fx: 0 }; }));
      var d2B = renderQuad([0, 1, 2, 3].map(function (pos) { var src = base2[(pos + 4) % 4]; return { k: src.k, b: (src.b + 2) % 2, r: 90, fx: 0 }; }));
      var d2C = renderQuad([0, 1, 2, 3].map(function (pos) { var src = base2[(pos + 1) % 4]; return { k: src.k, b: (src.b + 2) % 2, r: 180, fx: 0 }; }));
      var d2D = renderQuad([0, 1, 2, 3].map(function (pos) { var src = base2[(pos + 4) % 4]; return { k: src.k, b: (src.b + 2) % 2, r: 180, fx: 1 }; }));
      ITEMS.push({
        id: "figmatriks",
        q: "Perhatikan matriks 3×3 berikut (Model SKD 2026)! Gambar yang tepat untuk melengkapi kotak (?) di kiri bawah adalah...<br>" + matrix3x3(g2, 2, 0),
        o: [ans2, d2A, d2B, d2C, d2D].map(function (x) { return cellSVG(x, true); }),
        a: 0,
        e: "Kunci A. Pola ke bawah di tiap kolom: posisi 4 kuadran bertukar diagonal (geser 2 langkah), warna berbalik tiap baris (baris 3 kembali sama warna dengan baris 1), dan semua objek berputar 90° CW per baris (baris 3 = 180° dari baris 1). B warna terbalik; C rotasi kurang 90°; D posisi kuadran bergeser 1 langkah; E objek terbalik cermin."
      });
    })();

    /* ======================================================================
       MODEL 2 (Ref #2): Anyaman Pagar (#) 2 Batang Vertikal & 2 Horizontal
       ====================================================================== */
    (function () {
      /* vBlk: batang vertikal hitam (maka horizontal putih), vTop: vertikal di atas, dotPos: 0..3 ujung mana berlubang putih */
      function drawBarH(y, isBlk, leftDot, rightDot) {
        var f = fCol(isBlk);
        var p = '<path d="M8,' + (y - 6) + " L16," + (y - 4) + " H64 L72," + (y - 6) + " L69," + y + " L72," + (y + 6) + " L64," + (y + 4) + " H16 L8," + (y + 6) + " L11," + y + ' Z" fill="' + f + '" stroke="' + BLK + '" stroke-width="1.7" stroke-linejoin="round"/>';
        if (leftDot) p += '<circle cx="13" cy="' + y + '" r="4.8" fill="' + f + '" stroke="' + BLK + '" stroke-width="1.6"/><circle cx="13" cy="' + y + '" r="2" fill="' + fCol(!isBlk) + '"/>';
        if (rightDot) p += '<circle cx="67" cy="' + y + '" r="4.8" fill="' + f + '" stroke="' + BLK + '" stroke-width="1.6"/><circle cx="67" cy="' + y + '" r="2" fill="' + fCol(!isBlk) + '"/>';
        return p;
      }
      function drawBarV(x, isBlk, topDot, botDot) {
        var f = fCol(isBlk);
        var p = '<path d="M' + (x - 6) + ",8 L" + (x - 4) + ",16 V64 L" + (x - 6) + ",72 L" + x + ",69 L" + (x + 6) + ",72 L" + (x + 4) + ",64 V16 L" + (x + 6) + ",8 L" + x + ',11 Z" fill="' + f + '" stroke="' + BLK + '" stroke-width="1.7" stroke-linejoin="round"/>';
        if (topDot) p += '<circle cx="' + x + '" cy="13" r="4.8" fill="' + f + '" stroke="' + BLK + '" stroke-width="1.6"/><circle cx="' + x + '" cy="13" r="2" fill="' + fCol(!isBlk) + '"/>';
        if (botDot) p += '<circle cx="' + x + '" cy="67" r="4.8" fill="' + f + '" stroke="' + BLK + '" stroke-width="1.6"/><circle cx="' + x + '" cy="67" r="2" fill="' + fCol(!isBlk) + '"/>';
        return p;
      }
      /* dotIdx: 0=H-bawah-kiri, 1=H-bawah-kanan, 2=H-atas-kanan, 3=H-atas-kiri (saat hBlk), atau ujung V saat vBlk */
      function weaveCell(vBlk, vTop, dotIdx) {
        var h1 = drawBarH(26, !vBlk, dotIdx === 3, dotIdx === 2);
        var h2 = drawBarH(54, !vBlk, dotIdx === 0, dotIdx === 1);
        var v1 = drawBarV(26, vBlk, dotIdx === 4, dotIdx === 5);
        var v2 = drawBarV(54, vBlk, dotIdx === 6, dotIdx === 7);
        return vTop ? (h1 + h2 + v1 + v2) : (v1 + v2 + h1 + h2);
      }

      /* Soal 3: ? di kiri-bawah (2,0). Kolom 0 & 2: horizontal hitam di belakang vertikal putih; Kolom 1: vertikal hitam di belakang horizontal putih. Titik lubang berpindah sistematis */
      var g3 = [
        [weaveCell(0, 1, 0), weaveCell(1, 0, 4), weaveCell(0, 1, 2)],
        [weaveCell(0, 1, 1), weaveCell(1, 0, 5), weaveCell(0, 1, 3)],
        [weaveCell(0, 1, 0), weaveCell(1, 0, 4), weaveCell(0, 1, 2)]
      ];
      var ans3 = weaveCell(0, 1, 0);
      var d3A = weaveCell(0, 1, 2); /* titik di atas kanan */
      var d3B = weaveCell(0, 1, 1); /* titik di bawah kanan */
      var d3C = weaveCell(1, 0, 4); /* warna & tumpukan terbalik */
      var d3D = weaveCell(0, 0, 0); /* tumpukan horizontal di atas */
      ITEMS.push({
        id: "figmatriks",
        q: "Perhatikan matriks 3×3 pola anyaman pagar berikut (Model SKD 2026)! Gambar yang tepat mengisi kotak (?) di kiri bawah adalah...<br>" + matrix3x3(g3, 2, 0),
        o: [d3A, d3B, d3C, ans3, d3D].map(function (x) { return cellSVG(x, true); }),
        a: 3,
        e: "Kunci D. Cek 3 aturan: (1) Kolom 1 dan 3 selalu memakai batang vertikal putih di ATAS batang horizontal hitam; (2) Di tiap kolom, posisi ujung bulat berlubang bergantian kiri ↔ kanan tiap turun baris (baris 1 = kiri bawah, baris 2 = kanan bawah, baris 3 kembali kiri bawah). A & B posisi lubang salah; C warna/arah pagar tertukar dengan kolom tengah; E batang horizontal malah menindih batang vertikal."
      });

      /* Soal 4: ? di kanan-atas (0,2) dengan rotasi posisi lubang searah jarum jam */
      var g4 = [
        [weaveCell(1, 0, 4), weaveCell(0, 1, 3), weaveCell(1, 0, 6)],
        [weaveCell(1, 0, 5), weaveCell(0, 1, 2), weaveCell(1, 0, 7)],
        [weaveCell(1, 0, 4), weaveCell(0, 1, 1), weaveCell(1, 0, 6)]
      ];
      var ans4 = weaveCell(1, 0, 6);
      var d4A = weaveCell(1, 0, 7);
      var d4B = weaveCell(1, 0, 4);
      var d4C = weaveCell(1, 1, 6);
      var d4D = weaveCell(0, 1, 2);
      ITEMS.push({
        id: "figmatriks",
        q: "Perhatikan matriks 3×3 pola anyaman pagar berikut (Model SKD 2026)! Gambar yang tepat mengisi kotak (?) di kanan atas adalah...<br>" + matrix3x3(g4, 0, 2),
        o: [d4A, ans4, d4B, d4C, d4D].map(function (x) { return cellSVG(x, true); }),
        a: 1,
        e: "Kunci B. Kolom 1 dan 3 selalu memakai batang vertikal hitam ditindih batang horizontal putih. Di kolom 3, lubang bulat berpindah vertikal atas ↔ bawah pada batang kanan (baris 3 di atas-kanan, baris 2 di bawah-kanan, maka baris 1 di atas-kanan). A di bawah-kanan; C di batang kiri; D batang vertikal malah di atas; E warna tertukar."
      });
    })();

    /* ======================================================================
       MODEL 3 (Ref #5): 4 Sudut + Oktagon Pusat Membesar + Titik Putih Berputar
       ====================================================================== */
    (function () {
      function octCell(corners, octSize, dotAng) {
        var r = octSize === 0 ? 9 : (octSize === 1 ? 13 : 17);
        var pts = [];
        for (var i = 0; i < 8; i++) {
          var ang = (i * 45 + 22.5) * Math.PI / 180;
          pts.push((40 + r * Math.cos(ang)).toFixed(1) + "," + (40 + r * Math.sin(ang)).toFixed(1));
        }
        var out = '<polygon points="' + pts.join(" ") + '" fill="' + BLK + '" stroke="' + BLK + '" stroke-width="1.4"/>';
        var da = dotAng * Math.PI / 180;
        var dr = r * 0.45;
        out += '<circle cx="' + (40 + dr * Math.cos(da)).toFixed(1) + '" cy="' + (40 + dr * Math.sin(da)).toFixed(1) + '" r="' + (octSize === 0 ? 2.4 : (octSize === 1 ? 3.1 : 3.7)) + '" fill="' + WHT + '"/>';
        var pos = [[16, 16], [64, 16], [64, 64], [16, 64]];
        for (var j = 0; j < 4; j++) {
          out += '<g transform="translate(' + pos[j][0] + "," + pos[j][1] + ')">' + orgShape(corners[j].k, corners[j].b, 0, 0.85, 0) + "</g>";
        }
        return out;
      }

      /* Soal 5: ? di tengah (1,1). Baris 0..2: oktagon membesar (0,1,2) & posisi 2 hitam bergeser CW (atas -> kanan -> bawah); kolom 0..2: 4 bentuk sudut geser CW + titik putih putar 90° CW */
      var sh5 = ["clover", "bolt2", "drop", "bolt2"];
      var sh5u = ["clover", "bolt2", "drop", "wing"];
      function c5(r, c) {
        var cols = [0, 1, 2, 3].map(function (p) {
          var shapeK = sh5u[(p - c + 4) % 4];
          /* baris 0: hitam di pos 0,1; baris 1: hitam di pos 1,2; baris 2: hitam di pos 2,3 */
          var isBlk = (p === r % 4 || p === (r + 1) % 4) ? 1 : 0;
          return { k: shapeK, b: isBlk };
        });
        return octCell(cols, r, (r * 90 + c * 90) % 360);
      }
      var g5 = [[c5(0, 0), c5(0, 1), c5(0, 2)], [c5(1, 0), c5(1, 1), c5(1, 2)], [c5(2, 0), c5(2, 1), c5(2, 2)]];
      var ans5 = c5(1, 1);
      var d5A = octCell([0, 1, 2, 3].map(function (p) { return { k: sh5u[(p - 1 + 4) % 4], b: (p === 1 || p === 2) ? 1 : 0 }; }), 1, 0); /* titik putih salah arah */
      var d5B = octCell([0, 1, 2, 3].map(function (p) { return { k: sh5u[(p - 1 + 4) % 4], b: (p === 1 || p === 2) ? 1 : 0 }; }), 2, 180); /* oktagon kebesaran */
      var d5C = octCell([0, 1, 2, 3].map(function (p) { return { k: sh5u[(p - 1 + 4) % 4], b: (p === 2 || p === 3) ? 1 : 0 }; }), 1, 180); /* warna sudut salah */
      var d5D = octCell([0, 1, 2, 3].map(function (p) { return { k: sh5u[(p - 2 + 4) % 4], b: (p === 1 || p === 2) ? 1 : 0 }; }), 1, 180); /* bentuk sudut geser salah */
      ITEMS.push({
        id: "figmatriks",
        q: "Perhatikan matriks 3×3 berikut (Model SKD 2026)! Gambar yang tepat untuk melengkapi kotak (?) di tengah adalah...<br>" + matrix3x3(g5, 1, 1),
        o: [d5A, d5B, d5C, d5D, ans5].map(function (x) { return cellSVG(x, true); }),
        a: 4,
        e: "Kunci E. Pecah 3 pola independen: (1) Oktagon pusat membesar dari baris 1 → 2 → 3 (di baris 2 berukuran sedang); (2) Titik putih dalam oktagon berputar 90° CW ke kanan (di baris 2: bawah → kiri → atas, jadi tengah = kiri/180°); (3) Di baris 2, dua sudut kanan (kanan atas & kanan bawah) berwarna hitam, dan keempat bentuk sudut bergeser 1 langkah CW per kolom. A arah titik salah; B oktagon terlalu besar; C warna hitam malah di bawah; D bentuk sudut salah geser."
      });

      /* Soal 6: ? di kanan-bawah (2,2), oktagon mengecil ke kanan (2,1,0) */
      function c6(r, c) {
        var cols = [0, 1, 2, 3].map(function (p) {
          var shapeK = sh5u[(p + r) % 4];
          var isBlk = (p === c % 4 || p === (c + 2) % 4) ? 1 : 0; /* diagonal hitam */
          return { k: shapeK, b: isBlk };
        });
        return octCell(cols, 2 - c, (270 + r * 90 + c * 90) % 360);
      }
      var g6 = [[c6(0, 0), c6(0, 1), c6(0, 2)], [c6(1, 0), c6(1, 1), c6(1, 2)], [c6(2, 0), c6(2, 1), c6(2, 2)]];
      var ans6 = c6(2, 2);
      var d6A = octCell([0, 1, 2, 3].map(function (p) { return { k: sh5u[(p + 2) % 4], b: (p === 2 || p === 0) ? 1 : 0 }; }), 1, 270);
      var d6B = octCell([0, 1, 2, 3].map(function (p) { return { k: sh5u[(p + 2) % 4], b: (p === 2 || p === 0) ? 1 : 0 }; }), 0, 90);
      var d6C = octCell([0, 1, 2, 3].map(function (p) { return { k: sh5u[(p + 2) % 4], b: (p === 1 || p === 3) ? 1 : 0 }; }), 0, 270);
      var d6D = octCell([0, 1, 2, 3].map(function (p) { return { k: sh5u[(p + 1) % 4], b: (p === 2 || p === 0) ? 1 : 0 }; }), 0, 270);
      ITEMS.push({
        id: "figmatriks",
        q: "Perhatikan matriks 3×3 berikut (Model SKD 2026)! Gambar yang tepat melengkapi kotak (?) di kanan bawah adalah...<br>" + matrix3x3(g6, 2, 2),
        o: [d6A, ans6, d6B, d6C, d6D].map(function (x) { return cellSVG(x, true); }),
        a: 1,
        e: "Kunci B. Ke kanan: oktagon pusat mengecil (besar → sedang → kecil), warna sudut selalu berpola diagonal yang bertukar tiap kolom (kolom 3 = kiri atas & kanan bawah hitam), dan titik putih berputar 90° CW (baris 3 kolom 3 = atas/270°). A ukuran sedang; C titik putih di bawah; D diagonal warna tertukar; E posisi bentuk sudut keliru."
      });
    })();

    /* ======================================================================
       MODEL 4 (Ref #6): 4 Elemen Independen (Ranting, Bendera, Spiral, Bintang)
       ====================================================================== */
    (function () {
      function twigSVG(leaves, flip) {
        var out = '<path d="M0,-12 V11" stroke="' + BLK + '" stroke-width="2.4" stroke-linecap="round"/>';
        for (var i = 0; i < leaves; i++) {
          var y = 6 - i * 4.2;
          out += '<path d="M0,' + y + " L10," + (y - 4.5) + '" stroke="' + BLK + '" stroke-width="2.1" stroke-linecap="round"/>';
        }
        return '<g transform="scale(' + (flip ? -1 : 1) + ',1)">' + out + "</g>";
      }
      function flagSVG(sz) {
        var sc = sz === 0 ? 0.58 : (sz === 1 ? 0.85 : 1.15);
        return '<g transform="scale(' + sc + ')"><path d="M-9,8 V-6 C-4,-11 3,-3 10,-7 C8,-1 6,3 0,2 C-4,2 -6,5 -9,8 Z" fill="' + WHT + '" stroke="' + BLK + '" stroke-width="1.8" stroke-linejoin="round"/></g>';
      }
      function spiralSVG(rot) {
        return '<g transform="rotate(' + rot + ')"><path d="M0,0 C2,-3 6,-1 5,3 C4,8 -4,9 -7,4 C-10,-2 -5,-10 3,-10 C10,-10 12,-2 9,6" fill="none" stroke="' + BLK + '" stroke-width="1.8" stroke-linecap="round"/></g>';
      }
      function quad4Cell(leaves, flip, flagSz, spRot, starBlk) {
        return (
          '<g transform="translate(21,21)">' + twigSVG(leaves, flip) + "</g>" +
          '<g transform="translate(58,21)">' + flagSVG(flagSz) + "</g>" +
          '<g transform="translate(21,59)">' + spiralSVG(spRot) + "</g>" +
          '<g transform="translate(58,59)">' + orgShape("ribbon", starBlk, 0, 0.95, 0) + "</g>"
        );
      }

      /* Soal 7: ? di kiri-tengah (1,0).
         - Ranting: jumlah daun = baris + 2 (2, 3, 4), flip selang-seling per kolom (kolom 1 = flip)
         - Bendera: Latin square ukuran (0,1,2 / 1,2,0 / 2,0,1)
         - Spiral: rotasi (r*90 + c*90)
         - Bintang: papan catur (r+c)%2 */
      function c7(r, c) {
        return quad4Cell(r + 2, c % 2 === 1, (r + c) % 3, ((r + c) * 90) % 360, (r + c) % 2);
      }
      var g7 = [[c7(0, 0), c7(0, 1), c7(0, 2)], [c7(1, 0), c7(1, 1), c7(1, 2)], [c7(2, 0), c7(2, 1), c7(2, 2)]];
      var ans7 = c7(1, 0); /* leaves=3, flip=0, flagSz=1, spRot=90, starBlk=1 */
      var d7A = quad4Cell(4, 0, 1, 90, 1); /* daun 4 */
      var d7B = quad4Cell(3, 0, 1, 90, 0); /* bintang putih */
      var d7C = quad4Cell(3, 0, 0, 90, 1); /* bendera kekecilan */
      var d7D = quad4Cell(3, 1, 1, 90, 1); /* ranting menghadap kiri */
      ITEMS.push({
        id: "figmatriks",
        q: "Perhatikan matriks 3×3 berikut (Model SKD 2026)! Gambar yang tepat melengkapi kotak (?) di kiri tengah adalah...<br>" + matrix3x3(g7, 1, 0),
        o: [d7A, ans7, d7C, d7B, d7D].map(function (x) { return cellSVG(x, true); }),
        a: 1,
        e: "Kunci B. Cek 4 elemen terpisah pada baris 2 kolom 1: (1) Ranting: baris 1 = 2 cabang, baris 2 = 3 cabang, baris 3 = 4 cabang; kolom 1 selalu menghadap kanan; (2) Bendera tiap baris selalu berisi 3 ukuran (kecil, sedang, besar) → baris 2 sudah ada besar & kecil, maka tersisa SEDANG; (3) Bintang kanan bawah selang-seling seperti papan catur → baris 2 kolom 1 HITAM; (4) Spiral berputar 90° CW. A jumlah cabang 4; C bendera kecil; D bintang putih; E ranting terbalik ke kiri."
      });

      /* Soal 8: ? di kanan-atas (0,2), daun bertambah ke kanan (2,3,4) */
      function c8(r, c) {
        return quad4Cell(c + 2, r % 2 === 1, (2 - r + c + 3) % 3, (c * 90 + r * 180) % 360, (r + c + 1) % 2);
      }
      var g8 = [[c8(0, 0), c8(0, 1), c8(0, 2)], [c8(1, 0), c8(1, 1), c8(1, 2)], [c8(2, 0), c8(2, 1), c8(2, 2)]];
      var ans8 = c8(0, 2); /* leaves=4, flip=0, flagSz=1, spRot=180, starBlk=1 */
      var d8A = quad4Cell(3, 0, 1, 180, 1);
      var d8B = quad4Cell(4, 0, 2, 180, 1);
      var d8C = quad4Cell(4, 0, 1, 180, 0);
      var d8D = quad4Cell(4, 1, 1, 180, 1);
      ITEMS.push({
        id: "figmatriks",
        q: "Perhatikan matriks 3×3 berikut (Model SKD 2026)! Gambar yang tepat melengkapi kotak (?) di kanan atas adalah...<br>" + matrix3x3(g8, 0, 2),
        o: [d8A, d8B, d8C, d8D, ans8].map(function (x) { return cellSVG(x, true); }),
        a: 4,
        e: "Kunci E. Di baris 1 kolom 3: (1) Cabang ranting bertambah 2 → 3 → 4 ke kanan dan menghadap kanan; (2) Ukuran bendera Latin square (baris 1 sudah ada besar & kecil, maka tersisa SEDANG); (3) Bintang kanan bawah selang-seling hitam → putih → HITAM; (4) Spiral berputar 90° CW tiap kolom (180°). A cabang cuma 3; B bendera kebesaran; C bintang putih; D ranting terbalik."
      });
    })();

    /* ======================================================================
       MODEL 5 (Ref #8): 4 Kelopak Silang (+) Terbagi 2 Warna Dalam-Luar
       ====================================================================== */
    (function () {
      /* states = [N, E, S, W], tiap elemen = 0..3 (0=putih-putih, 1=dalam-hitam/luar-putih, 2=dalam-putih/luar-hitam, 3=hitam-hitam) */
      function petalSVG(rot, st) {
        var inB = (st === 1 || st === 3) ? BLK : WHT;
        var outB = (st === 2 || st === 3) ? BLK : WHT;
        return (
          '<g transform="translate(40,40) rotate(' + rot + ')">' +
            '<path d="M-7,-18 L7,-18 L5,-8 L0,-11 L-5,-8 Z" fill="' + inB + '" stroke="' + BLK + '" stroke-width="1.5" stroke-linejoin="round"/>' +
            '<path d="M-10,-33 L0,-28 L10,-33 L7,-18 L-7,-18 Z" fill="' + outB + '" stroke="' + BLK + '" stroke-width="1.5" stroke-linejoin="round"/>' +
          "</g>"
        );
      }
      function crossCell(states) {
        return petalSVG(0, states[0]) + petalSVG(90, states[1]) + petalSVG(180, states[2]) + petalSVG(270, states[3]);
      }

      /* Soal 9: ? di tengah (1,1). Pola ke kanan: seluruh 4 kelopak berputar 90° CW; Pola ke bawah: status warna tiap kelopak bergeser +1 (mod 4) */
      var base9 = [2, 3, 1, 3];
      function c9(r, c) {
        return crossCell([0, 1, 2, 3].map(function (dir) {
          return (base9[(dir - c + 4) % 4] + r) % 4;
        }));
      }
      var g9 = [[c9(0, 0), c9(0, 1), c9(0, 2)], [c9(1, 0), c9(1, 1), c9(1, 2)], [c9(2, 0), c9(2, 1), c9(2, 2)]];
      var ans9 = c9(1, 1); /* [0, 3, 0, 2] -> wait: base9=[(3+1)%4=0, (2+1)%4=3, (3+1)%4=0, (1+1)%4=2] */
      var d9A = crossCell([1, 3, 0, 2]);
      var d9B = crossCell([0, 2, 0, 2]);
      var d9C = crossCell([0, 3, 1, 2]);
      var d9D = crossCell([0, 3, 0, 1]);
      ITEMS.push({
        id: "figmatriks",
        q: "Perhatikan matriks 3×3 pola 4 kelopak silang berikut (Model SKD 2026)! Gambar yang tepat melengkapi kotak (?) di tengah adalah...<br>" + matrix3x3(g9, 1, 1),
        o: [d9A, d9B, ans9, d9C, d9D].map(function (x) { return cellSVG(x, true); }),
        a: 2,
        e: "Kunci C. Pola ke kanan di setiap baris sangat konsisten: keempat kelopak berputar utuh 90° searah jarum jam (atas → kanan → bawah → kiri). Maka kotak tengah (baris 2 kolom 2) cukup memutar kotak baris 2 kolom 1 sebesar 90° CW: kelopak atas (hitam penuh) pindah ke KANAN, kanan (putih penuh) ke BAWAH, bawah (luar-hitam) ke KIRI, dan kiri (putih penuh) ke ATAS. A, B, D, E masing-masing meleset di 1 kelopak."
      });

      /* Soal 10: ? di kanan-bawah (2,2), putar 90° CCW ke kanan */
      var base10 = [3, 1, 2, 0];
      function c10(r, c) {
        return crossCell([0, 1, 2, 3].map(function (dir) {
          return (base10[(dir + c) % 4] + r) % 4;
        }));
      }
      var g10 = [[c10(0, 0), c10(0, 1), c10(0, 2)], [c10(1, 0), c10(1, 1), c10(1, 2)], [c10(2, 0), c10(2, 1), c10(2, 2)]];
      var ans10 = c10(2, 2);
      var d10A = crossCell([1, 2, 1, 3]);
      var d10B = crossCell([0, 1, 1, 3]);
      var d10C = crossCell([0, 2, 2, 3]);
      var d10D = crossCell([0, 2, 1, 2]);
      ITEMS.push({
        id: "figmatriks",
        q: "Perhatikan matriks 3×3 pola 4 kelopak silang berikut (Model SKD 2026)! Gambar yang tepat melengkapi kotak (?) di kanan bawah adalah...<br>" + matrix3x3(g10, 2, 2),
        o: [ans10, d10A, d10B, d10C, d10D].map(function (x) { return cellSVG(x, true); }),
        a: 0,
        e: "Kunci A. Di tiap baris ke kanan, seluruh 4 kelopak berputar 90° berlawanan arah jarum jam (CCW: kanan → atas → kiri → bawah). Putar kotak baris 3 kolom 2 sebesar 90° CCW untuk langsung mendapat kotak kanan bawah. B, C, D, E masing-masing salah isi warna pada salah satu kelopak."
      });
    })();

    /* ======================================================================
       MODEL 6 (Ref #9): Jaringan Garis Z / N + Bintang Pusat + 4 Simpul Sudut
       ====================================================================== */
    (function () {
      /* isN: false = garis Z (TL-TR, TL-BR, BL-BR), true = garis N (TL-BL, BL-TR, TR-BR) */
      function netCell(isN, starRot, nodes) {
        var lines = isN
          ? '<path d="M16,16 L16,64 L64,16 L64,64" fill="none" stroke="' + BLK + '" stroke-width="2" stroke-linejoin="round"/>'
          : '<path d="M64,16 L16,16 L64,64 L16,64" fill="none" stroke="' + BLK + '" stroke-width="2" stroke-linejoin="round"/>';
        var pos = [[16, 16], [64, 16], [64, 64], [16, 64]];
        var out = lines + '<g transform="translate(40,40)">' + orgShape("star5", 1, starRot, 0.9, 0) + "</g>";
        for (var i = 0; i < 4; i++) {
          out += '<g transform="translate(' + pos[i][0] + "," + pos[i][1] + ')">' + orgShape(nodes[i].k, nodes[i].b, 0, 0.82, 0) + "</g>";
        }
        return out;
      }

      /* Soal 11: ? di kanan-bawah (2,2). Kolom 0,1,2 -> garis Z, N, Z; 4 simpul sudut geser CW per kolom & balik warna per baris; bintang pusat rotasi 45° per langkah */
      var nd11 = [
        { k: "wing", b: 1 },
        { k: "drop", b: 1 },
        { k: "helmet", b: 0 },
        { k: "clover", b: 0 }
      ];
      function c11(r, c) {
        var arr = [0, 1, 2, 3].map(function (p) {
          var src = nd11[(p - c + 4) % 4];
          return { k: src.k, b: (src.b + r) % 2 };
        });
        return netCell(c % 2 === 1, (r * 45 + c * 45) % 360, arr);
      }
      var g11 = [[c11(0, 0), c11(0, 1), c11(0, 2)], [c11(1, 0), c11(1, 1), c11(1, 2)], [c11(2, 0), c11(2, 1), c11(2, 2)]];
      var ans11 = c11(2, 2);
      var d11A = netCell(true, 180, [0, 1, 2, 3].map(function (p) { var s = nd11[(p - 2 + 4) % 4]; return { k: s.k, b: s.b }; })); /* garis N salah */
      var d11B = netCell(false, 180, [0, 1, 2, 3].map(function (p) { var s = nd11[(p - 2 + 4) % 4]; return { k: s.k, b: (s.b + 1) % 2 }; })); /* warna terbalik */
      var d11C = netCell(false, 180, [0, 1, 2, 3].map(function (p) { var s = nd11[(p - 1 + 4) % 4]; return { k: s.k, b: s.b }; })); /* posisi geser salah */
      var d11D = netCell(false, 0, [0, 1, 2, 3].map(function (p) { var s = nd11[(p - 2 + 4) % 4]; return { k: s.k, b: s.b }; })); /* bintang rotasi salah */
      ITEMS.push({
        id: "figmatriks",
        q: "Perhatikan matriks 3×3 pola jaringan garis Z/N berikut (Model SKD 2026)! Gambar yang tepat melengkapi kotak (?) di kanan bawah adalah...<br>" + matrix3x3(g11, 2, 2),
        o: [d11A, d11B, d11C, ans11, d11D].map(function (x) { return cellSVG(x, true); }),
        a: 3,
        e: "Kunci D. Perhatikan 3 pola: (1) Garis penghubung bergantian Z → N → Z dari kiri ke kanan (kolom 3 pasti berbentuk Z); (2) Keempat simpul sudut bergeser 1 langkah CW tiap pindah kolom, dan warnanya berbalik tiap turun baris (baris 3 kembali sama warna dengan baris 1); (3) Bintang hitam di tengah berputar 45° CW tiap langkah (baris 3 kolom 3 = 180°, menghadap bawah). A bentuk garis N; B warna simpul tertukar; C posisi simpul kurang geser; E arah bintang salah."
      });

      /* Soal 12: ? di tengah (1,1), garis N di kolom tengah */
      function c12(r, c) {
        var arr = [0, 1, 2, 3].map(function (p) {
          var src = nd11[(p + r) % 4];
          return { k: src.k, b: (src.b + c) % 2 };
        });
        return netCell((r + c) % 2 === 0, (c * 90) % 360, arr);
      }
      var g12 = [[c12(0, 0), c12(0, 1), c12(0, 2)], [c12(1, 0), c12(1, 1), c12(1, 2)], [c12(2, 0), c12(2, 1), c12(2, 2)]];
      var ans12 = c12(1, 1);
      var d12A = netCell(false, 90, [0, 1, 2, 3].map(function (p) { var s = nd11[(p + 1) % 4]; return { k: s.k, b: (s.b + 1) % 2 }; }));
      var d12B = netCell(true, 90, [0, 1, 2, 3].map(function (p) { var s = nd11[(p + 1) % 4]; return { k: s.k, b: s.b }; }));
      var d12C = netCell(true, 0, [0, 1, 2, 3].map(function (p) { var s = nd11[(p + 1) % 4]; return { k: s.k, b: (s.b + 1) % 2 }; }));
      var d12D = netCell(true, 90, [0, 1, 2, 3].map(function (p) { var s = nd11[(p + 2) % 4]; return { k: s.k, b: (s.b + 1) % 2 }; }));
      ITEMS.push({
        id: "figmatriks",
        q: "Perhatikan matriks 3×3 pola jaringan garis Z/N berikut (Model SKD 2026)! Gambar yang tepat melengkapi kotak (?) di tengah adalah...<br>" + matrix3x3(g12, 1, 1),
        o: [d12A, ans12, d12B, d12C, d12D].map(function (x) { return cellSVG(x, true); }),
        a: 1,
        e: "Kunci B. Pola garis Z/N berselang-seling seperti papan catur (di tengah baris 2 kolom 2 = N). Warna simpul berbalik tiap kolom ke kanan, posisi simpul bergeser 1 langkah CCW tiap turun baris, dan bintang pusat berputar 90° CW tiap kolom. A garis berbentuk Z; C warna simpul tidak berbalik; D bintang tidak berputar; E posisi simpul meleset."
      });
    })();

    /* ======================================================================
       MODEL 7 (Ref #10): Baling-Baling Pusat 3/4/5 Daun + 4 Sudut Berotasi
       ====================================================================== */
    (function () {
      function propSVG(nPetals, rot) {
        var out = '<g transform="translate(40,40) rotate(' + (rot || 0) + ')">';
        for (var i = 0; i < nPetals; i++) {
          var a = (i * 360 / nPetals);
          out += '<ellipse cx="0" cy="-9.5" rx="3.4" ry="7.2" fill="' + BLK + '" transform="rotate(' + a + ')"/>';
        }
        out += '<circle cx="0" cy="0" r="2.6" fill="' + WHT + '" stroke="' + BLK + '" stroke-width="1.2"/></g>';
        return out;
      }
      function propCell(nPetals, pRot, corners) {
        var pos = [[16, 16], [64, 16], [64, 64], [16, 64]];
        var out = propSVG(nPetals, pRot);
        for (var i = 0; i < 4; i++) {
          out += '<g transform="translate(' + pos[i][0] + "," + pos[i][1] + ')">' + orgShape(corners[i].k, corners[i].b, corners[i].r, 0.85, 0) + "</g>";
        }
        return out;
      }

      /* Soal 13: ? di kanan-bawah (2,2). Baling-baling Latin square {3,4,5} di tiap baris & kolom! 4 sudut geser CW ke kanan & berganti warna */
      var cr13 = [
        { k: "wing", b: 1 },
        { k: "helmet", b: 0 },
        { k: "star5", b: 0 },
        { k: "clover", b: 1 }
      ];
      function c13(r, c) {
        var petals = 3 + ((r + c) % 3); /* Baris 0: 3,4,5; Baris 1: 4,5,3; Baris 2: 5,3,4 */
        var arr = [0, 1, 2, 3].map(function (p) {
          var s = cr13[(p - c + 4) % 4];
          return { k: s.k, b: (s.b + r) % 2, r: (c * 90) % 360 };
        });
        return propCell(petals, r * 30, arr);
      }
      var g13 = [[c13(0, 0), c13(0, 1), c13(0, 2)], [c13(1, 0), c13(1, 1), c13(1, 2)], [c13(2, 0), c13(2, 1), c13(2, 2)]];
      var ans13 = c13(2, 2); /* petals=4 */
      var d13A = propCell(3, 60, [0, 1, 2, 3].map(function (p) { var s = cr13[(p - 2 + 4) % 4]; return { k: s.k, b: s.b, r: 180 }; })); /* 3 daun */
      var d13B = propCell(5, 60, [0, 1, 2, 3].map(function (p) { var s = cr13[(p - 2 + 4) % 4]; return { k: s.k, b: s.b, r: 180 }; })); /* 5 daun */
      var d13C = propCell(4, 60, [0, 1, 2, 3].map(function (p) { var s = cr13[(p - 2 + 4) % 4]; return { k: s.k, b: (s.b + 1) % 2, r: 180 }; })); /* warna salah */
      var d13D = propCell(4, 60, [0, 1, 2, 3].map(function (p) { var s = cr13[(p - 2 + 4) % 4]; return { k: s.k, b: s.b, r: 90 }; })); /* rotasi sudut salah */
      ITEMS.push({
        id: "figmatriks",
        q: "Perhatikan matriks 3×3 pola baling-baling pusat berikut (Model SKD 2026)! Gambar yang tepat melengkapi kotak (?) di kanan bawah adalah...<br>" + matrix3x3(g13, 2, 2),
        o: [d13A, d13C, ans13, d13B, d13D].map(function (x) { return cellSVG(x, true); }),
        a: 2,
        e: "Kunci C. Kunci tercepat ada di baling-baling pusat: tiap baris dan kolom selalu berisi tepat satu pola 3 daun, 4 daun, dan 5 daun (Latin Square). Baris 3 sudah punya 5 daun dan 3 daun, jadi kotak (?) wajib 4 DAUN (langsung coret A dan D!). Selanjutnya cek 4 sudut: tiap kolom bergeser 1 langkah CW dan berputar 90° CW (kolom 3 = 180°), serta baris 3 kembali sama warna dengan baris 1 (sayap & semanggi hitam). B warna sudut tertukar; E rotasi sudut kurang 90°."
      });

      /* Soal 14: ? di kiri-tengah (1,0), Latin square {5,4,3} */
      function c14(r, c) {
        var petals = 3 + ((2 - r + c + 3) % 3); /* Baris 0: 5,3,4; Baris 1: 4,5,3; Baris 2: 3,4,5 */
        var arr = [0, 1, 2, 3].map(function (p) {
          var s = cr13[(p + r) % 4];
          return { k: s.k, b: (s.b + c) % 2, r: (r * 90) % 360 };
        });
        return propCell(petals, c * 30, arr);
      }
      var g14 = [[c14(0, 0), c14(0, 1), c14(0, 2)], [c14(1, 0), c14(1, 1), c14(1, 2)], [c14(2, 0), c14(2, 1), c14(2, 2)]];
      var ans14 = c14(1, 0); /* petals=4 */
      var d14A = propCell(5, 0, [0, 1, 2, 3].map(function (p) { var s = cr13[(p + 1) % 4]; return { k: s.k, b: s.b, r: 90 }; }));
      var d14B = propCell(4, 0, [0, 1, 2, 3].map(function (p) { var s = cr13[(p + 1) % 4]; return { k: s.k, b: (s.b + 1) % 2, r: 90 }; }));
      var d14C = propCell(4, 0, [0, 1, 2, 3].map(function (p) { var s = cr13[(p + 1) % 4]; return { k: s.k, b: s.b, r: 0 }; }));
      var d14D = propCell(3, 0, [0, 1, 2, 3].map(function (p) { var s = cr13[(p + 1) % 4]; return { k: s.k, b: s.b, r: 90 }; }));
      ITEMS.push({
        id: "figmatriks",
        q: "Perhatikan matriks 3×3 pola baling-baling pusat berikut (Model SKD 2026)! Gambar yang tepat melengkapi kotak (?) di kiri tengah adalah...<br>" + matrix3x3(g14, 1, 0),
        o: [d14A, d14B, d14C, d14D, ans14].map(function (x) { return cellSVG(x, true); }),
        a: 4,
        e: "Kunci E. Di baris 2, baling-baling sudah memiliki 5 daun dan 3 daun, maka kotak kiri tengah wajib 4 DAUN (coret A dan D). Cek 4 sudut di kolom 1: warna tetap sama seperti baris 1 & 3 (sayap & semanggi hitam), posisi bergeser 1 langkah CCW dari baris 1, dan setiap objek berputar 90° CW. B warna tertukar; C objek sudut belum berputar 90°."
      });
    })();

    /* ==================== 1. TAMBAH MATERI + CORETAN SVG KE MATERI.figmatriks ==================== */
    if (typeof MATERI !== "undefined" && typeof MATERI.figmatriks === "string" && MATERI.figmatriks.indexOf("fg2026-guide") < 0) {
      var miniSvg =
        '<div class="dwg drz" id="fg2026-coret">' +
        '<svg class="dw" viewBox="0 0 340 278" role="img" aria-label="Peta 7 pola baru Matriks 3 kali 3 SKD 2026">' +
          '<text x="10" y="24" font-size="18" font-weight="700" text-anchor="start">7 Pola Matriks 3×3 SKD 2026</text>' +
          '<path d="M10 31 Q130 28 242 32" fill="none" stroke="#E5484D" stroke-width="3" stroke-linecap="round"/>' +
          /* Baris 1: 4 kotak mini (Model 1-4) */
          '<g transform="translate(10,44)">' +
            '<rect x="0" y="0" width="74" height="74" rx="4" fill="#FFFFFF" stroke="#111827" stroke-width="1.6"/>' +
            '<g transform="translate(19,19) scale(.65)">' + orgShape("hook", 1, 0, 1, 0) + '</g>' +
            '<g transform="translate(55,19) scale(.65)">' + orgShape("ribbon", 0, 0, 1, 0) + '</g>' +
            '<g transform="translate(19,55) scale(.65)">' + orgShape("leaf4", 0, 0, 1, 0) + '</g>' +
            '<g transform="translate(55,55) scale(.65)">' + orgShape("wing", 1, 0, 1, 0) + '</g>' +
            '<text x="37" y="90" font-size="11.5" font-weight="700" text-anchor="middle">1. 4 Kuadran</text>' +
          '</g>' +
          '<g transform="translate(92,44)">' +
            '<rect x="0" y="0" width="74" height="74" rx="4" fill="#FFFFFF" stroke="#111827" stroke-width="1.6"/>' +
            '<rect x="8" y="19" width="58" height="9" fill="#111827"/>' +
            '<rect x="8" y="46" width="58" height="9" fill="#111827"/>' +
            '<rect x="19" y="8" width="9" height="58" fill="#FFFFFF" stroke="#111827" stroke-width="1.5"/>' +
            '<rect x="46" y="8" width="9" height="58" fill="#FFFFFF" stroke="#111827" stroke-width="1.5"/>' +
            '<circle cx="13" cy="50.5" r="3" fill="#FFFFFF"/>' +
            '<text x="37" y="90" font-size="11.5" font-weight="700" text-anchor="middle">2. Anyaman #</text>' +
          '</g>' +
          '<g transform="translate(174,44)">' +
            '<rect x="0" y="0" width="74" height="74" rx="4" fill="#FFFFFF" stroke="#111827" stroke-width="1.6"/>' +
            '<circle cx="37" cy="37" r="13" fill="#111827"/><circle cx="42" cy="37" r="3.2" fill="#FFFFFF"/>' +
            '<circle cx="14" cy="14" r="5" fill="#111827"/><circle cx="60" cy="14" r="5" fill="#111827"/>' +
            '<circle cx="14" cy="60" r="5" fill="#FFFFFF" stroke="#111827" stroke-width="1.5"/><circle cx="60" cy="60" r="5" fill="#FFFFFF" stroke="#111827" stroke-width="1.5"/>' +
            '<text x="37" y="90" font-size="11.5" font-weight="700" text-anchor="middle">3. Pusat +4</text>' +
          '</g>' +
          '<g transform="translate(256,44)">' +
            '<rect x="0" y="0" width="74" height="74" rx="4" fill="#FFFFFF" stroke="#111827" stroke-width="1.6"/>' +
            '<path d="M18,10 V32 M18,26 L28,21 M18,20 L28,15 M18,14 L28,9" stroke="#111827" stroke-width="2" stroke-linecap="round"/>' +
            '<path d="M46,28 V14 C52,10 58,18 64,14 C62,21 58,24 52,22 Z" fill="#FFFFFF" stroke="#111827" stroke-width="1.5"/>' +
            '<circle cx="20" cy="54" r="9" fill="none" stroke="#111827" stroke-width="1.6"/><circle cx="20" cy="54" r="4" fill="none" stroke="#111827" stroke-width="1.5"/>' +
            '<g transform="translate(54,54) scale(.6)">' + orgShape("ribbon", 1, 0, 1, 0) + '</g>' +
            '<text x="37" y="90" font-size="11.5" font-weight="700" text-anchor="middle">4. 4 Bebas</text>' +
          '</g>' +
          /* Baris 2: 3 kotak mini (Model 5-7) */
          '<g transform="translate(46,148)">' +
            '<rect x="0" y="0" width="74" height="74" rx="4" fill="#FFFFFF" stroke="#111827" stroke-width="1.6"/>' +
            '<rect x="31" y="7" width="12" height="12" fill="#111827"/><rect x="31" y="19" width="12" height="10" fill="#FFFFFF" stroke="#111827" stroke-width="1.4"/>' +
            '<rect x="31" y="55" width="12" height="12" fill="#FFFFFF" stroke="#111827" stroke-width="1.4"/><rect x="31" y="45" width="12" height="10" fill="#111827"/>' +
            '<rect x="7" y="31" width="22" height="12" fill="#111827"/><rect x="45" y="31" width="22" height="12" fill="#111827"/>' +
            '<text x="37" y="90" font-size="11.5" font-weight="700" text-anchor="middle">5. Kelopak +</text>' +
          '</g>' +
          '<g transform="translate(133,148)">' +
            '<rect x="0" y="0" width="74" height="74" rx="4" fill="#FFFFFF" stroke="#111827" stroke-width="1.6"/>' +
            '<path d="M58,16 L16,16 L58,58 L16,58" fill="none" stroke="#111827" stroke-width="2"/>' +
            '<circle cx="16" cy="16" r="5" fill="#111827"/><circle cx="58" cy="16" r="5" fill="#111827"/>' +
            '<circle cx="16" cy="58" r="5" fill="#FFFFFF" stroke="#111827" stroke-width="1.5"/><circle cx="58" cy="58" r="5" fill="#FFFFFF" stroke="#111827" stroke-width="1.5"/>' +
            '<g transform="translate(37,37) scale(.65)">' + orgShape("star5", 1, 0, 1, 0) + '</g>' +
            '<text x="37" y="90" font-size="11.5" font-weight="700" text-anchor="middle">6. Garis Z / N</text>' +
          '</g>' +
          '<g transform="translate(220,148)">' +
            '<rect x="0" y="0" width="74" height="74" rx="4" fill="#FFFFFF" stroke="#111827" stroke-width="1.6"/>' +
            '<g transform="translate(37,37)"><ellipse cx="0" cy="-9" rx="3" ry="7" fill="#111827"/><ellipse cx="0" cy="-9" rx="3" ry="7" fill="#111827" transform="rotate(90)"/><ellipse cx="0" cy="-9" rx="3" ry="7" fill="#111827" transform="rotate(180)"/><ellipse cx="0" cy="-9" rx="3" ry="7" fill="#111827" transform="rotate(270)"/><circle cx="0" cy="0" r="2.5" fill="#FFFFFF"/></g>' +
            '<circle cx="14" cy="14" r="4.5" fill="#111827"/><circle cx="60" cy="60" r="4.5" fill="#FFFFFF" stroke="#111827" stroke-width="1.4"/>' +
            '<text x="37" y="90" font-size="11.5" font-weight="700" text-anchor="middle">7. Daun 3-4-5</text>' +
          '</g>' +
          '<text x="170" y="264" font-size="14" font-weight="700" class="rd" text-anchor="middle">Kunci 1 elemen dulu → coret 3 opsi dalam 10 detik!</text>' +
        '</svg>' +
        '<div class="dwc">Tujuh pola Matriks 3×3 hitam-putih SKD 2026. Cek posisi <b>(?)</b> terlebih dulu karena tidak selalu di kanan bawah.</div>' +
        '</div>';

      var guideHtml =
        "<h4>Model Baru Matriks 3×3 SKD 2026 (7 Pola Multi-Elemen)</h4>" +
        miniSvg +
        '<div id="fg2026-guide" class="mc-cx" style="margin:12px 0;padding:15px 16px;border-radius:14px;background:#FFFFFF;border:1px solid rgba(15,23,42,.1);color:#0F172A">' +
        '<p style="margin:0 0 10px;font-size:13.8px;line-height:1.6;color:#334155">Soal Matriks 3×3 terbaru SKD 2026 memakai gaya <b>hitam-putih penuh dengan 3 sampai 5 elemen independen</b> dalam satu kotak, dan tanda tanya <b>(?) tidak selalu di pojok kanan bawah</b> (bisa di tengah, kiri bawah, kanan atas, atau kiri tengah).</p>' +
        '<ol style="margin:0 0 12px;padding-left:20px;font-size:13.5px;line-height:1.65;color:#1E293B">' +
          "<li><b>4 Kuadran Bentuk Organik:</b> amati pergeseran posisi (CW/CCW), arah hadap (cermin/rotasi), dan pembalikan warna hitam-putih.</li>" +
          "<li><b>Anyaman Pagar (#):</b> pisahkan 3 hal sekaligus: warna batang vertikal vs horizontal, batang mana yang menindih di atas, dan posisi ujung bulat berlubang.</li>" +
          "<li><b>Oktagon Pusat Membesar + 4 Sudut:</b> cek ukuran objek tengah (kecil → sedang → besar) dan rotasi titik putih di dalamnya sebelum mengecek 4 sudut.</li>" +
          "<li><b>4 Elemen Independen (Ranting, Bendera, Spiral, Bintang):</b> cukup kunci 1 elemen paling mudah (misalnya jumlah cabang ranting atau ukuran bendera) untuk langsung mencoret 3 opsi.</li>" +
          "<li><b>4 Kelopak Silang (+) Terbagi 2 Warna:</b> perhatikan apakah seluruh silang berputar utuh 90° CW/CCW atau warna bagian dalam-luar bertukar.</li>" +
          "<li><b>Jaringan Garis Z / N + Simpul Sudut:</b> cek dulu bentuk garis utamanya (Z atau N), biasanya langsung mengeliminasi 2 sampai 3 pengecoh dalam 3 detik.</li>" +
          "<li><b>Baling-Baling Pusat 3/4/5 Daun (Latin Square):</b> setiap baris dan kolom selalu berisi tepat satu pola 3 daun, 4 daun, dan 5 daun.</li>" +
        "</ol>" +
        '<div style="padding-top:9px;border-top:1px solid rgba(15,23,42,.08);font-size:13px;line-height:1.55;color:#475569"><b style="color:#0F172A">Trik 15 Detik CAT BKN:</b> Jangan pernah mencoba membaca seluruh kotak sekaligus! Kunci <b>1 elemen paling mencolok</b> (jumlah daun, bentuk garis Z/N, atau ukuran pusat) untuk membuang 2-3 opsi salah, baru cek detail warna/rotasi di 2 opsi tersisa.</div>' +
        "</div>";

      var targetH = "<h4>Jebakan";
      var idx = MATERI.figmatriks.indexOf(targetH);
      if (idx >= 0) MATERI.figmatriks = MATERI.figmatriks.slice(0, idx) + guideHtml + MATERI.figmatriks.slice(idx);
      else MATERI.figmatriks += guideHtml;

      if (typeof OUTLINE !== "undefined" && Array.isArray(OUTLINE.figmatriks)) {
        OUTLINE.figmatriks.push({ g: "Model SKD 2026", i: [{ t: "Model Baru Matriks 3×3 SKD 2026 (7 Pola Multi-Elemen)" }] });
      }
    }

    /* ==================== 2. WIRE 14 SOAL KE QZ & ARENA TRYOUT ==================== */
    if (typeof QZ !== "undefined") {
      ITEMS.forEach(function (it) {
        if (!Array.isArray(QZ[it.id])) QZ[it.id] = [];
        var dup = QZ[it.id].some(function (x) { return x && x.q === it.q; });
        if (!dup) QZ[it.id].push({ q: it.q, o: it.o, a: it.a, e: it.e, _fig404: 1 });
      });
    }
    if (window.__ARENA_NEW && Array.isArray(window.__ARENA_NEW.tiu)) {
      var existing = new Set(window.__ARENA_NEW.tiu.map(function (r) { return String(r[1] || ""); }));
      ITEMS.forEach(function (it) {
        if (!existing.has(it.q)) window.__ARENA_NEW.tiu.push([it.id, it.q, it.o, it.a, it.e]);
      });
    }
    /* Expose ke Drilling Figural HOTS, TIU, & Gabungan (dengan fig: true untuk layout grid 5 kolom CAT BKN) */
    window.SKD_FIGMATRIKS_2026 = ITEMS.map(function (it) {
      return { g: "TIU · Matriks 3×3 BKN 2026", fig: true, q: it.q, o: it.o, a: it.a, e: it.e };
    });
  } catch (e) {
    console.error("figmatriks-bkn2026-v404", e);
  }
})();
