/* ==========================================================================
   Saku CPNS — 7 Model Baru Figural HOTS SKD 2026/2027 (v209 · 14 Soal SVG)
   Mencakup seluruh 7 pola Analogi, Serial, & Matriks 3x3 (multi-objek,
   rotasi 45/90/30 deg, siklus 3 warna putih-abu-hitam, titik berjalan,
   grid 2x3, cincin tengah, & superposisi XOR sudut).
   Terhubung otomatis ke QZ (figanalogi, figserial, figmatriks),
   Progres Saya (AX/AXG & Radar), Buku Salah, & Arena Tryout (__ARENA_NEW.tiu).
   ========================================================================== */
(function () {
  "use strict";
  try {
    var FILL = ["#FFFFFF", "#9CA3AF", "#111827"];
    var FNAME = ["putih", "abu-abu", "hitam"];
    var STK = "#111827";

    function shapeSVG(kind, fillIdx, rot, sc) {
      var f = FILL[((fillIdx % 3) + 3) % 3];
      var s = sc || 1;
      var body = "";
      switch (kind) {
        case "star5":
          body = '<polygon points="0,-10 2.9,-3.2 10,-3.2 4.2,1.2 6.4,8.5 0,4.2 -6.4,8.5 -4.2,1.2 -10,-3.2 -2.9,-3.2" fill="' + f + '" stroke="' + STK + '" stroke-width="1.5" stroke-linejoin="round"/>';
          break;
        case "star6":
          body = '<polygon points="0,-10 2.8,-4.8 8.7,-5 5.5,0 8.7,5 2.8,4.8 0,10 -2.8,4.8 -8.7,5 -5.5,0 -8.7,-5 -2.8,-4.8" fill="' + f + '" stroke="' + STK + '" stroke-width="1.5" stroke-linejoin="round"/>';
          break;
        case "diamond":
          body = '<polygon points="0,-10 6.5,0 0,10 -6.5,0" fill="' + f + '" stroke="' + STK + '" stroke-width="1.5" stroke-linejoin="round"/>';
          break;
        case "plus":
          body = '<path d="M-3,-9 H3 V-3 H9 V3 H3 V9 H-3 V3 H-9 V-3 H-3 Z" fill="' + f + '" stroke="' + STK + '" stroke-width="1.5" stroke-linejoin="round"/>';
          break;
        case "leaf":
          body = '<path d="M0,-10 C7,-5 7,5 0,10 C-7,5 -7,-5 0,-10 Z" fill="' + f + '" stroke="' + STK + '" stroke-width="1.5" stroke-linejoin="round"/>';
          break;
        case "arrow":
          body = '<path d="M0,-10 L8,-2 H3.5 V10 H-3.5 V-2 H-8 Z" fill="' + f + '" stroke="' + STK + '" stroke-width="1.5" stroke-linejoin="round"/>';
          break;
        case "pent":
          body = '<polygon points="0,-10 9.5,-3.1 5.9,8.1 -5.9,8.1 -9.5,-3.1" fill="' + f + '" stroke="' + STK + '" stroke-width="1.5" stroke-linejoin="round"/>';
          break;
        case "hex":
          body = '<polygon points="0,-10 8.7,-5 8.7,5 0,10 -8.7,5 -8.7,-5" fill="' + f + '" stroke="' + STK + '" stroke-width="1.5" stroke-linejoin="round"/>';
          break;
        case "tri":
          body = '<polygon points="0,-10 9.5,8 -9.5,8" fill="' + f + '" stroke="' + STK + '" stroke-width="1.5" stroke-linejoin="round"/>';
          break;
        case "chev":
          body = '<path d="M0,-9 L9,5 L5.5,7.5 L0,-2.5 L-5.5,7.5 L-9,5 Z" fill="' + f + '" stroke="' + STK + '" stroke-width="1.5" stroke-linejoin="round"/>';
          break;
        case "pin":
          body = '<circle cx="0" cy="2" r="6.5" fill="' + f + '" stroke="' + STK + '" stroke-width="1.5"/><path d="M-1.5,-4.5 L0,-11 L1.5,-4.5 Z" fill="' + STK + '"/>';
          break;
        case "ring":
          body = '<circle cx="0" cy="0" r="10.5" fill="#FFFFFF" stroke="' + STK + '" stroke-width="2.6"/><circle cx="0" cy="0" r="6.2" fill="' + f + '" stroke="' + STK + '" stroke-width="1"/>';
          break;
        case "ringDot":
          body = '<circle cx="0" cy="0" r="10.5" fill="#FFFFFF" stroke="' + STK + '" stroke-width="2.6"/>' +
            (fillIdx % 3 === 0 ? '' : fillIdx % 3 === 1
              ? '<circle cx="0" cy="0" r="6.5" fill="#9CA3AF"/>'
              : '<circle cx="0" cy="0" r="4.8" fill="#111827"/>');
          break;
        case "bolt":
          body = '<polygon points="2,-10 -6,1 0,1 -2,10 6,-1 0,-1" fill="' + f + '" stroke="' + STK + '" stroke-width="1.3" stroke-linejoin="round"/>';
          break;
        default:
          body = '<rect x="-8" y="-8" width="16" height="16" fill="' + f + '" stroke="' + STK + '" stroke-width="1.5"/>';
      }
      return '<g transform="rotate(' + (rot || 0) + ') scale(' + s + ')">' + body + '</g>';
    }

    function cellSVG(inner, optMode) {
      var cls = optMode ? ' class="fg"' : '';
      var st = optMode ? '' : ' style="display:inline-block;vertical-align:middle;width:72px;height:72px;margin:2px"';
      return '<svg viewBox="0 0 80 80"' + cls + st + ' role="img" aria-label="Kotak figural"><rect x="2" y="2" width="76" height="76" fill="#FFFFFF" stroke="#111827" stroke-width="2"/>' + inner + '</svg>';
    }

    function qMarkSVG() {
      return cellSVG('<text x="40" y="53" text-anchor="middle" font-size="38" font-weight="900" fill="#111827">?</text>', false);
    }

    /* Helper: render 4 corners + center (+ optional side dot) */
    var CORNERS = [[19, 19], [61, 19], [61, 61], [19, 61]];
    var SIDES = [[40, 10], [70, 40], [40, 70], [10, 40]]; // 0=top,1=right,2=bottom,3=left
    function render5(corners, center, dotSide) {
      var out = "";
      for (var i = 0; i < 4; i++) {
        var c = corners[i];
        if (c) out += '<g transform="translate(' + CORNERS[i][0] + ',' + CORNERS[i][1] + ')">' + shapeSVG(c.k, c.f, c.r, c.s || 0.95) + '</g>';
      }
      if (center) out += '<g transform="translate(40,40)">' + shapeSVG(center.k, center.f, center.r, center.s || 1.25) + '</g>';
      if (typeof dotSide === "number") {
        var p = SIDES[((dotSide % 4) + 4) % 4];
        out += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.6" fill="#111827"/>';
      }
      return out;
    }

    /* Helper: render 2x3 grid */
    var GRID23 = [[17, 23], [40, 23], [63, 23], [17, 57], [40, 57], [63, 57]];
    function render23(arr) {
      var out = "";
      for (var i = 0; i < 6; i++) {
        var c = arr[i];
        if (c) out += '<g transform="translate(' + GRID23[i][0] + ',' + GRID23[i][1] + ')">' + shapeSVG(c.k, c.f, c.r, c.s || 0.86) + '</g>';
      }
      return out;
    }

    /* Helper: render matrix cell (center + bottom dots + corner diamond) */
    function renderMatDot(center, dots, cornerIdx, cornerRot) {
      var out = '<g transform="translate(40,36)">' + shapeSVG(center.k, center.f, center.r, 1.4) + '</g>';
      var startX = 40 - (dots - 1) * 5.5;
      for (var d = 0; d < dots; d++) {
        out += '<circle cx="' + (startX + d * 11) + '" cy="69" r="3" fill="#111827"/>';
      }
      if (typeof cornerIdx === "number") {
        var cp = [[14, 14], [66, 14], [66, 66], [14, 66]][cornerIdx];
        out += '<g transform="translate(' + cp[0] + ',' + cp[1] + ')">' + shapeSVG("diamond", 2, cornerRot || 0, 0.55) + '</g>';
      }
      return out;
    }

    function analogyStrip(c1, c2, c3) {
      return '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:4px;margin:8px 0">' +
        cellSVG(c1, false) + cellSVG(c2, false) +
        '<span style="font-size:22px;font-weight:900;padding:0 4px">=</span>' +
        cellSVG(c3, false) + qMarkSVG() + '</div>';
    }

    function serialStrip(frames) {
      return '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:4px;margin:8px 0">' +
        frames.map(function (f) { return cellSVG(f, false); }).join("") + qMarkSVG() + '</div>';
    }

    function matrix3x3(cells8) {
      return '<div style="display:grid;grid-template-columns:repeat(3,72px);gap:4px;margin:8px 0">' +
        cells8.map(function (c) { return cellSVG(c, false); }).join("") + qMarkSVG() + '</div>';
    }

    function clone(o) { return JSON.parse(JSON.stringify(o)); }

    /* ==================== BUILD ALL 14 QUESTIONS ==================== */
    var ITEMS = [];

    /* --- POLA 1: ANALOGI 5-OBJEK (CW + rot 45 + siklus warna) · 2 soal --- */
    (function () {
      function step5(st) {
        var nc = [0, 1, 2, 3].map(function (i) {
          var src = st.c[(i + 3) % 4];
          return { k: src.k, f: (src.f + 1) % 3, r: (src.r + 45) % 360, s: src.s };
        });
        var nm = { k: st.m.k, f: (st.m.f + 1) % 3, r: (st.m.r + 45) % 360, s: st.m.s };
        return { c: nc, m: nm };
      }

      // Soal 1 (No. 57 style)
      var a1 = { c: [{ k: "star5", f: 0, r: 0 }, { k: "diamond", f: 1, r: 0 }, { k: "leaf", f: 2, r: 0 }, { k: "plus", f: 0, r: 0 }], m: { k: "star6", f: 1, r: 0 } };
      var a2 = step5(a1);
      var b1 = { c: [{ k: "arrow", f: 2, r: 0 }, { k: "pent", f: 0, r: 0 }, { k: "tri", f: 1, r: 0 }, { k: "hex", f: 2, r: 0 }], m: { k: "chev", f: 1, r: 45 } };
      var ans = step5(b1);
      var dA = clone(ans); var tmp = dA.c[0]; dA.c[0] = dA.c[1]; dA.c[1] = tmp; // sudut atas tertukar
      var dC = clone(ans); dC.c[1].f = 1; // panah jadi abu
      var dD = clone(ans); dD.m.r = (ans.m.r + 45) % 360; // tengah rotasi beda
      var dE = clone(ans); dE.m.f = 0; // tengah warna salah
      ITEMS.push({
        id: "figanalogi",
        q: "Perhatikan analogi gambar berikut! Hubungan (1) → (2) sama dengan (3) → (?).<br>" + analogyStrip(render5(a1.c, a1.m), render5(a2.c, a2.m), render5(b1.c, b1.m)),
        o: [dA, ans, dC, dD, dE].map(function (x) { return cellSVG(render5(x.c, x.m), true); }),
        a: 1,
        e: "Kunci B. Pola (1) → (2): keempat objek sudut bergeser 1 langkah searah jarum jam (CW), masing-masing berputar 45° CW, dan warnanya maju 1 tahap (putih → abu → hitam → putih). Objek tengah tetap di tengah, berputar 45° CW, dan warnanya maju 1 tahap. Pada (3) → (4): panah hitam di kiri atas pindah ke kanan atas menjadi putih & miring 45°; chevron abu di tengah berputar 45° menjadi hitam. A salah posisi; C panah salah warna; D arah tengah salah; E warna tengah salah."
      });

      // Soal 2 (variasi rotasi 90° CW + CCW sudut)
      function step5b(st) {
        var nc = [0, 1, 2, 3].map(function (i) {
          var src = st.c[(i + 1) % 4]; // CCW
          return { k: src.k, f: (src.f + 1) % 3, r: (src.r + 90) % 360, s: src.s };
        });
        var nm = { k: st.m.k, f: (st.m.f + 2) % 3, r: (st.m.r + 90) % 360, s: st.m.s };
        return { c: nc, m: nm };
      }
      var p1 = { c: [{ k: "tri", f: 0, r: 0 }, { k: "arrow", f: 1, r: 0 }, { k: "pent", f: 2, r: 0 }, { k: "leaf", f: 0, r: 0 }], m: { k: "chev", f: 2, r: 0 } };
      var p2 = step5b(p1);
      var q1 = { c: [{ k: "pin", f: 1, r: 0 }, { k: "bolt", f: 2, r: 0 }, { k: "star5", f: 0, r: 0 }, { k: "diamond", f: 1, r: 0 }], m: { k: "arrow", f: 0, r: 0 } };
      var qAns = step5b(q1);
      var qA = clone(qAns); qA.m.r = 270;
      var qB = clone(qAns); qB.m.f = 1;
      var qD = clone(qAns); qD.c[0].f = 1;
      var qE = clone(qAns); var t2 = qE.c[0]; qE.c[0] = qE.c[3]; qE.c[3] = t2;
      ITEMS.push({
        id: "figanalogi",
        q: "Perhatikan analogi gambar berikut! Hubungan (1) → (2) sama dengan (3) → (?).<br>" + analogyStrip(render5(p1.c, p1.m), render5(p2.c, p2.m), render5(q1.c, q1.m)),
        o: [qA, qB, qAns, qD, qE].map(function (x) { return cellSVG(render5(x.c, x.m), true); }),
        a: 2,
        e: "Kunci C. Pola (1) → (2): keempat objek sudut bergeser 1 langkah berlawanan jarum jam (CCW), berputar 90° CW, dan warna maju 1 tingkat (putih → abu → hitam → putih). Objek tengah berputar 90° CW dan warna mundur 1 tingkat (hitam → abu → putih → hitam). Pada (3) → (4): panah putih di tengah berputar 90° ke kanan menjadi hitam; petir hitam di kanan atas pindah ke kiri atas menjadi putih. A arah tengah salah; B warna tengah salah; D warna kiri atas salah; E posisi sudut salah."
      });
    })();

    /* --- POLA 2: ANALOGI GRID 2x3 (baris atas kanan+90 CCW, bawah kiri+90 CW) · 2 soal --- */
    (function () {
      function invBW(f) { return f === 0 ? 2 : f === 2 ? 0 : 1; }
      function step23(arr) {
        var top = [arr[2], arr[0], arr[1]].map(function (x) { return { k: x.k, f: invBW(x.f), r: (x.r + 270) % 360 }; });
        var bot = [arr[4], arr[5], arr[3]].map(function (x) { return { k: x.k, f: invBW(x.f), r: (x.r + 90) % 360 }; });
        return top.concat(bot);
      }

      // Soal 3 (No. 58 style)
      var a1 = [{ k: "star5", f: 0, r: 0 }, { k: "arrow", f: 1, r: 0 }, { k: "leaf", f: 2, r: 0 }, { k: "diamond", f: 2, r: 0 }, { k: "plus", f: 0, r: 0 }, { k: "ring", f: 1, r: 0 }];
      var a2 = step23(a1);
      var b1 = [{ k: "pent", f: 2, r: 0 }, { k: "chev", f: 0, r: 0 }, { k: "tri", f: 1, r: 0 }, { k: "star6", f: 0, r: 0 }, { k: "hex", f: 2, r: 0 }, { k: "pin", f: 1, r: 0 }];
      var ans = step23(b1);
      var dA = clone(ans); dA[1].f = 1; // segi-5 jadi abu
      var dB = clone(ans); var t = dB[4]; dB[4] = dB[5]; dB[5] = t; // bawah tertukar
      var dC = clone(ans); dC[2].r = 90; // chevron menghadap kanan
      var dD = clone(ans); dD[3].f = 1; // segi-6 jadi abu
      ITEMS.push({
        id: "figanalogi",
        q: "Perhatikan analogi grid 2×3 berikut! Hubungan (1) → (2) sama dengan (3) → (?).<br>" + analogyStrip(render23(a1), render23(a2), render23(b1)),
        o: [dA, dB, dC, dD, ans].map(function (x) { return cellSVG(render23(x), true); }),
        a: 4,
        e: "Kunci E. Pola (1) → (2): baris atas bergeser 1 langkah ke kanan (siklis) & berputar 90° berlawanan jarum jam (CCW); baris bawah bergeser 1 langkah ke kiri (siklis) & berputar 90° searah jarum jam (CW). Warna hitam ↔ putih saling bertukar, sedangkan abu-abu tetap. A salah warna segi-5; B posisi bawah tertukar; C arah chevron terbalik; D warna segi-6 salah."
      });

      // Soal 4 (variasi grid 2x3: baris atas kiri, baris bawah kanan, warna maju 1 tahap)
      function step23b(arr) {
        var top = [arr[1], arr[2], arr[0]].map(function (x) { return { k: x.k, f: (x.f + 1) % 3, r: (x.r + 90) % 360 }; });
        var bot = [arr[5], arr[3], arr[4]].map(function (x) { return { k: x.k, f: (x.f + 1) % 3, r: (x.r + 270) % 360 }; });
        return top.concat(bot);
      }
      var p1 = [{ k: "arrow", f: 0, r: 0 }, { k: "tri", f: 1, r: 0 }, { k: "hex", f: 2, r: 0 }, { k: "chev", f: 1, r: 0 }, { k: "leaf", f: 2, r: 0 }, { k: "pent", f: 0, r: 0 }];
      var p2 = step23b(p1);
      var q1 = [{ k: "pin", f: 2, r: 0 }, { k: "chev", f: 0, r: 0 }, { k: "star5", f: 1, r: 0 }, { k: "arrow", f: 0, r: 0 }, { k: "tri", f: 2, r: 0 }, { k: "diamond", f: 1, r: 0 }];
      var qAns = step23b(q1);
      var qB = clone(qAns); qB[1].f = 0;
      var qC = clone(qAns); qC[4].r = 90;
      var qD = clone(qAns); var t3 = qD[0]; qD[0] = qD[2]; qD[2] = t3;
      var qE = clone(qAns); qE[3].f = 0;
      ITEMS.push({
        id: "figanalogi",
        q: "Perhatikan analogi grid 2×3 berikut! Hubungan (1) → (2) sama dengan (3) → (?).<br>" + analogyStrip(render23(p1), render23(p2), render23(q1)),
        o: [qAns, qB, qC, qD, qE].map(function (x) { return cellSVG(render23(x), true); }),
        a: 0,
        e: "Kunci A. Pola (1) → (2): baris atas bergeser ke kiri & berputar 90° CW; baris bawah bergeser ke kanan & berputar 90° CCW; seluruh warna maju 1 tingkat (putih → abu → hitam → putih). B salah warna bintang; C arah panah salah; D urutan baris atas salah; E warna belah ketupat salah."
      });
    })();

    /* --- POLA 3: SERIAL 5-FRAME (5 objek + titik berjalan CCW) · 2 soal --- */
    (function () {
      function nextSer5(st) {
        var nc = [0, 1, 2, 3].map(function (i) {
          var src = st.c[(i + 3) % 4]; // CW
          return { k: src.k, f: (src.f + 1) % 3, r: (src.r + 45) % 360 };
        });
        var nm = { k: st.m.k, f: (st.m.f + 1) % 3, r: (st.m.r + 30) % 360 };
        return { c: nc, m: nm, d: (st.d + 3) % 4 }; // dot CCW
      }

      // Soal 5 (No. 60 style)
      var f1 = { c: [{ k: "star5", f: 0, r: 0 }, { k: "diamond", f: 1, r: 0 }, { k: "leaf", f: 2, r: 0 }, { k: "plus", f: 0, r: 0 }], m: { k: "star6", f: 1, r: 0 }, d: 0 };
      var frames = [f1];
      for (var i = 0; i < 5; i++) frames.push(nextSer5(frames[frames.length - 1]));
      var ans = frames[5];
      var dA = clone(ans); dA.d = 1; // dot di kanan bukan kiri
      var dB = clone(ans); dB.c[1].f = 0; // bintang kanan atas putih
      var dC = clone(ans); dC.m.r = (ans.m.r + 30) % 360; // bintang tengah beda rotasi
      var dE = clone(ans); var t = dE.c[0]; dE.c[0] = dE.c[2]; dE.c[2] = t; // diagonal tertukar
      ITEMS.push({
        id: "figserial",
        q: "Perhatikan urutan gambar berikut! Gambar yang tepat untuk melengkapi kotak (6) adalah...<br>" + serialStrip(frames.slice(0, 5).map(function (x) { return render5(x.c, x.m, x.d); })),
        o: [dA, dB, dC, ans, dE].map(function (x) { return cellSVG(render5(x.c, x.m, x.d), true); }),
        a: 3,
        e: "Kunci D. Tiap langkah: (1) 4 objek sudut bergeser 1 langkah searah jarum jam (CW), berputar 45° CW, dan warna maju 1 tingkat (putih → abu → hitam → putih); (2) bintang tengah berputar 30° CW dengan warna maju 1 tingkat (frame 5 putih → frame 6 hitam); (3) titik hitam bergerak berlawanan jarum jam (atas → kiri → bawah → kanan → atas → kiri). A posisi titik salah; B warna bintang sudut salah; C rotasi bintang tengah salah; E diagonal tertukar."
      });

      // Soal 6 (variasi dot CW, sudut CCW)
      function nextSer5b(st) {
        var nc = [0, 1, 2, 3].map(function (i) {
          var src = st.c[(i + 1) % 4]; // CCW
          return { k: src.k, f: (src.f + 1) % 3, r: (src.r + 90) % 360 };
        });
        var nm = { k: st.m.k, f: (st.m.f + 1) % 3, r: (st.m.r + 45) % 360 };
        return { c: nc, m: nm, d: (st.d + 1) % 4 }; // dot CW
      }
      var g1 = { c: [{ k: "arrow", f: 1, r: 0 }, { k: "hex", f: 2, r: 0 }, { k: "tri", f: 0, r: 0 }, { k: "pent", f: 1, r: 0 }], m: { k: "chev", f: 0, r: 0 }, d: 2 };
      var gf = [g1];
      for (var j = 0; j < 5; j++) gf.push(nextSer5b(gf[gf.length - 1]));
      var gAns = gf[5];
      var gA = clone(gAns); gA.d = 1;
      var gC = clone(gAns); gC.m.f = 0;
      var gD = clone(gAns); gD.m.r = (gAns.m.r + 90) % 360;
      var gE = clone(gAns); gE.c[2].f = 1;
      ITEMS.push({
        id: "figserial",
        q: "Perhatikan urutan gambar berikut! Gambar yang tepat untuk melengkapi kotak (6) adalah...<br>" + serialStrip(gf.slice(0, 5).map(function (x) { return render5(x.c, x.m, x.d); })),
        o: [gA, gAns, gC, gD, gE].map(function (x) { return cellSVG(render5(x.c, x.m, x.d), true); }),
        a: 1,
        e: "Kunci B. Tiap langkah: 4 objek sudut bergeser berlawanan jarum jam (CCW), berputar 90° CW, dan warna maju 1 tingkat; chevron tengah berputar 45° CW dengan warna maju 1 tingkat; titik hitam bergerak searah jarum jam (bawah → kiri → atas → kanan → bawah → kiri). A titik di kanan; C warna chevron salah; D rotasi chevron salah; E warna sudut kanan bawah salah."
      });
    })();

    /* --- POLA 4: SERIAL GRID 2x3 (6 objek jalan melingkar CW + rotasi 90 + siklus warna) · 2 soal --- */
    (function () {
      // Path CW on 2x3: 0 -> 1 -> 2 -> 5 -> 4 -> 3 -> 0
      function nextLoop23(arr) {
        var srcIdx = [3, 0, 1, 4, 5, 2];
        return srcIdx.map(function (si) {
          var x = arr[si];
          return { k: x.k, f: (x.f + 1) % 3, r: (x.r + 90) % 360 };
        });
      }

      // Soal 7 (No. 62 style)
      var s1 = [{ k: "star5", f: 0, r: 0 }, { k: "arrow", f: 1, r: 0 }, { k: "leaf", f: 2, r: 0 }, { k: "diamond", f: 2, r: 0 }, { k: "plus", f: 0, r: 0 }, { k: "pent", f: 1, r: 0 }];
      var sf = [s1];
      for (var i = 0; i < 5; i++) sf.push(nextLoop23(sf[sf.length - 1]));
      var ans = sf[5];
      var dA = clone(ans); dA[3].f = 0; // bintang jadi putih
      var dC = clone(ans); var t = dC[1]; dC[1] = dC[3]; dC[3] = t; // posisi tertukar
      var dD = clone(ans); dD[4].r = (ans[4].r + 90) % 360; // belah ketupat berdiri
      var dE = clone(ans); dE[2].f = 2; // segi-5 hitam
      ITEMS.push({
        id: "figserial",
        q: "Perhatikan deret gambar grid 2×3 berikut! Gambar yang tepat untuk kotak (6) adalah...<br>" + serialStrip(sf.slice(0, 5).map(render23)),
        o: [dA, ans, dC, dD, dE].map(function (x) { return cellSVG(render23(x), true); }),
        a: 1,
        e: "Kunci B. Seluruh 6 objek bergerak melingkar searah jarum jam (kiri atas → tengah atas → kanan atas → kanan bawah → tengah bawah → kiri bawah → kembali ke kiri atas). Di tiap langkah, setiap objek berputar 90° CW dan warnanya maju 1 tingkat (putih → abu → hitam → putih). Pada kotak (6): panah di kiri atas putih menghadap kanan, bintang di kiri bawah hitam, belah ketupat di tengah bawah abu mendatar. A bintang salah warna; C posisi tertukar; D orientasi belah ketupat salah; E segi-5 salah warna."
      });

      // Soal 8 (variasi loop CCW)
      function nextLoop23CCW(arr) {
        var srcIdx = [1, 2, 5, 0, 3, 4];
        return srcIdx.map(function (si) {
          var x = arr[si];
          return { k: x.k, f: (x.f + 1) % 3, r: (x.r + 270) % 360 };
        });
      }
      var r1 = [{ k: "chev", f: 1, r: 0 }, { k: "hex", f: 2, r: 0 }, { k: "tri", f: 0, r: 0 }, { k: "arrow", f: 0, r: 0 }, { k: "pin", f: 1, r: 0 }, { k: "star6", f: 2, r: 0 }];
      var rf = [r1];
      for (var j = 0; j < 5; j++) rf.push(nextLoop23CCW(rf[rf.length - 1]));
      var rAns = rf[5];
      var rA = clone(rAns); rA[0].f = (rAns[0].f + 1) % 3;
      var rB = clone(rAns); rB[4].r = (rAns[4].r + 180) % 360;
      var rC = clone(rAns); var t2 = rC[0]; rC[0] = rC[1]; rC[1] = t2;
      var rD = clone(rAns); rD[5].f = (rAns[5].f + 1) % 3;
      ITEMS.push({
        id: "figserial",
        q: "Perhatikan deret gambar grid 2×3 berikut! Gambar yang tepat untuk kotak (6) adalah...<br>" + serialStrip(rf.slice(0, 5).map(render23)),
        o: [rA, rB, rC, rD, rAns].map(function (x) { return cellSVG(render23(x), true); }),
        a: 4,
        e: "Kunci E. Seluruh 6 objek bergerak melingkar berlawanan jarum jam (CCW), masing-masing berputar 90° CCW, dan warnanya maju 1 tingkat setiap langkah. A warna kiri atas salah; B arah panah salah; C posisi baris atas tertukar; D warna kanan bawah salah."
      });
    })();

    /* --- POLA 5: MATRIKS 3x3 ROTASI + WARNA + TITIK (1-2-3) + SUDUT · 2 soal --- */
    (function () {
      // Soal 9 (No. 63 style)
      var rows = [
        { k: "star6", ci: 0 },
        { k: "leaf", ci: 1 },
        { k: "hex", ci: 2 }
      ];
      var cells = [];
      for (var r = 0; r < 3; r++) {
        for (var c = 0; c < 3; c++) {
          if (r === 2 && c === 2) continue;
          cells.push(renderMatDot({ k: rows[r].k, f: c, r: c * 30 }, c + 1, rows[r].ci, c * 45));
        }
      }
      var ans = renderMatDot({ k: "hex", f: 2, r: 60 }, 3, 2, 90);
      var dA = renderMatDot({ k: "hex", f: 1, r: 60 }, 3, 2, 90); // warna abu
      var dB = renderMatDot({ k: "hex", f: 2, r: 30 }, 3, 2, 90); // rotasi kurang
      var dC = renderMatDot({ k: "hex", f: 2, r: 60 }, 2, 2, 90); // titik cuma 2
      var dD = renderMatDot({ k: "hex", f: 2, r: 60 }, 3, 0, 90); // belah ketupat pindah kiri atas
      ITEMS.push({
        id: "figmatriks",
        q: "Perhatikan matriks 3×3 berikut! Gambar yang tepat untuk mengisi kotak (?) adalah...<br>" + matrix3x3(cells),
        o: [dA, dB, dC, dD, ans].map(function (x) { return cellSVG(x, true); }),
        a: 4,
        e: "Kunci E. Pola tiap baris dari kiri ke kanan: (1) objek tengah berputar 30° CW (0° → 30° → 60°) dengan warna putih → abu → hitam; (2) jumlah titik di bawah bertambah 1 → 2 → 3; (3) belah ketupat kecil tetap di sudutnya (baris 3 di kanan bawah) sambil berputar 45° CW (0° → 45° → 90° mendatar). A warna salah; B rotasi segi-6 kurang; C titik hanya 2; D belah ketupat salah sudut."
      });

      // Soal 10 (variasi: rotasi 45° CCW, titik berkurang 3-2-1)
      var rows2 = [
        { k: "pent", ci: 3 },
        { k: "chev", ci: 0 },
        { k: "arrow", ci: 1 }
      ];
      var cells2 = [];
      for (var r2 = 0; r2 < 3; r2++) {
        for (var c2 = 0; c2 < 3; c2++) {
          if (r2 === 2 && c2 === 2) continue;
          cells2.push(renderMatDot({ k: rows2[r2].k, f: 2 - c2, r: (360 - c2 * 45) % 360 }, 3 - c2, rows2[r2].ci, c2 * 45));
        }
      }
      var ans2 = renderMatDot({ k: "arrow", f: 0, r: 270 }, 1, 1, 90);
      var eA = renderMatDot({ k: "arrow", f: 0, r: 90 }, 1, 1, 90); // panah ke kanan bukan kiri
      var eB = renderMatDot({ k: "arrow", f: 1, r: 270 }, 1, 1, 90); // warna abu
      var eD = renderMatDot({ k: "arrow", f: 0, r: 270 }, 2, 1, 90); // titik 2
      var eE = renderMatDot({ k: "arrow", f: 0, r: 270 }, 1, 0, 90); // sudut salah
      ITEMS.push({
        id: "figmatriks",
        q: "Perhatikan matriks 3×3 berikut! Gambar yang tepat untuk mengisi kotak (?) adalah...<br>" + matrix3x3(cells2),
        o: [eA, eB, ans2, eD, eE].map(function (x) { return cellSVG(x, true); }),
        a: 2,
        e: "Kunci C. Pola ke kanan: objek tengah berputar 45° CCW (0° → 315° → 270° menghadap kiri), warna memudar hitam → abu → putih, jumlah titik berkurang 3 → 2 → 1, dan penanda belah ketupat di kanan atas berputar 45° CW menjadi mendatar. A panah hadap kanan; B warna abu; D jumlah titik 2; E sudut penanda salah."
      });
    })();

    /* --- POLA 6: MATRIKS 3x3 (4 sudut CW + rot 90 + cincin tengah siklus 3-isi) · 2 soal --- */
    (function () {
      function stepMat6(st) {
        var nc = [0, 1, 2, 3].map(function (i) {
          var src = st.c[(i + 3) % 4];
          return { k: src.k, f: (src.f + 1) % 3, r: (src.r + 90) % 360, s: 0.78 };
        });
        return { c: nc, rf: (st.rf + 1) % 3 };
      }
      function drawMat6(st) {
        return render5(st.c, { k: "ringDot", f: st.rf, r: 0, s: 1.05 });
      }

      // Soal 11 (No. 64 style)
      var rStarts = [
        { c: [{ k: "star5", f: 0, r: 0, s: 0.78 }, { k: "diamond", f: 1, r: 0, s: 0.78 }, { k: "leaf", f: 2, r: 0, s: 0.78 }, { k: "plus", f: 1, r: 0, s: 0.78 }], rf: 0 },
        { c: [{ k: "arrow", f: 1, r: 30, s: 0.78 }, { k: "pent", f: 2, r: 0, s: 0.78 }, { k: "hex", f: 0, r: 0, s: 0.78 }, { k: "tri", f: 2, r: 270, s: 0.78 }], rf: 1 },
        { c: [{ k: "chev", f: 2, r: 45, s: 0.78 }, { k: "pin", f: 0, r: 45, s: 0.78 }, { k: "bolt", f: 1, r: 90, s: 0.78 }, { k: "diamond", f: 0, r: 45, s: 0.78 }], rf: 2 }
      ];
      var cells = [], r3c3 = null;
      for (var r = 0; r < 3; r++) {
        var cur = rStarts[r];
        for (var c = 0; c < 3; c++) {
          if (r === 2 && c === 2) r3c3 = cur;
          else cells.push(drawMat6(cur));
          cur = stepMat6(cur);
        }
      }
      var dB = clone(r3c3); dB.c[2].r = (r3c3.c[2].r + 90) % 360;
      var dC = clone(r3c3); var t = dC.c[0]; dC.c[0] = dC.c[2]; dC.c[2] = t;
      var dD = clone(r3c3); dD.rf = 2; // cincin tengah bertitik hitam bukan abu
      var dE = clone(r3c3); dE.c[3].r = (r3c3.c[3].r + 90) % 360;
      ITEMS.push({
        id: "figmatriks",
        q: "Perhatikan matriks 3×3 berikut! Gambar yang tepat untuk melengkapi kotak (?) adalah...<br>" + matrix3x3(cells),
        o: [r3c3, dB, dC, dD, dE].map(function (x) { return cellSVG(drawMat6(x), true); }),
        a: 0,
        e: "Kunci A. Pola ke kanan di setiap baris: (1) cincin tengah bersiklus kosong → abu-abu → titik hitam (baris 3: titik hitam → kosong → abu-abu); (2) 4 objek sudut bergeser 1 langkah searah jarum jam (CW), masing-masing berputar 90° CW, dan warnanya maju 1 tingkat (putih → abu → hitam → putih). B rotasi kanan bawah salah; C posisi diagonal tertukar; D isi cincin tengah salah; E rotasi kiri bawah salah."
      });

      // Soal 12 (variasi CCW 4 sudut + cincin)
      function stepMat6b(st) {
        var nc = [0, 1, 2, 3].map(function (i) {
          var src = st.c[(i + 1) % 4];
          return { k: src.k, f: (src.f + 1) % 3, r: (src.r + 270) % 360, s: 0.78 };
        });
        return { c: nc, rf: (st.rf + 1) % 3 };
      }
      var rStarts2 = [
        { c: [{ k: "tri", f: 0, r: 0, s: 0.78 }, { k: "arrow", f: 2, r: 0, s: 0.78 }, { k: "pent", f: 1, r: 0, s: 0.78 }, { k: "leaf", f: 0, r: 0, s: 0.78 }], rf: 2 },
        { c: [{ k: "star5", f: 1, r: 0, s: 0.78 }, { k: "hex", f: 0, r: 0, s: 0.78 }, { k: "chev", f: 2, r: 0, s: 0.78 }, { k: "bolt", f: 1, r: 0, s: 0.78 }], rf: 0 },
        { c: [{ k: "pin", f: 2, r: 0, s: 0.78 }, { k: "tri", f: 1, r: 0, s: 0.78 }, { k: "arrow", f: 0, r: 0, s: 0.78 }, { k: "plus", f: 2, r: 0, s: 0.78 }], rf: 1 }
      ];
      var cells2 = [], ans6b = null;
      for (var r2 = 0; r2 < 3; r2++) {
        var cur2 = rStarts2[r2];
        for (var c2 = 0; c2 < 3; c2++) {
          if (r2 === 2 && c2 === 2) ans6b = cur2;
          else cells2.push(drawMat6(cur2));
          cur2 = stepMat6b(cur2);
        }
      }
      var fA = clone(ans6b); fA.rf = 2;
      var fB = clone(ans6b); fB.c[0].r = (ans6b.c[0].r + 90) % 360;
      var fC = clone(ans6b); fC.c[1].f = 0;
      var fE = clone(ans6b); var t4 = fE.c[0]; fE.c[0] = fE.c[1]; fE.c[1] = t4;
      ITEMS.push({
        id: "figmatriks",
        q: "Perhatikan matriks 3×3 berikut! Gambar yang tepat untuk melengkapi kotak (?) adalah...<br>" + matrix3x3(cells2),
        o: [fA, fB, fC, ans6b, fE].map(function (x) { return cellSVG(drawMat6(x), true); }),
        a: 3,
        e: "Kunci D. Pola ke kanan: cincin tengah bersiklus abu → titik hitam → kosong (baris 3 kolom 3 = kosong); 4 objek sudut bergeser 1 langkah berlawanan jarum jam (CCW), berputar 90° CCW, dan warna maju 1 tahap. A cincin tengah salah; B rotasi kiri atas salah; C warna kanan atas salah; E posisi sudut atas tertukar."
      });
    })();

    /* --- POLA 7: MATRIKS 3x3 SUPERPOSISI XOR SUDUT + TENGAH + TITIK (No. 65 style) · 2 soal --- */
    (function () {
      function renderXorCell(center, dots, mask, cornerShapes) {
        var out = '<g transform="translate(40,38)">' + shapeSVG(center.k, center.f, center.r, 1.35) + '</g>';
        var startX = 40 - (dots - 1) * 5.5;
        for (var d = 0; d < dots; d++) out += '<circle cx="' + (startX + d * 11) + '" cy="71" r="2.8" fill="#111827"/>';
        var pos = [[14, 14], [66, 14], [66, 63], [14, 63]];
        for (var i = 0; i < 4; i++) {
          if (mask[i]) {
            var cs = cornerShapes[i];
            out += '<g transform="translate(' + pos[i][0] + ',' + pos[i][1] + ')">' + shapeSVG(cs.k, cs.f, cs.r, 0.72) + '</g>';
          }
        }
        return out;
      }

      // Soal 13 (No. 65 style: Kolom 3 sudut = Kolom 1 XOR Kolom 2; ke bawah warna putih->abu->hitam & titik 1->2->3)
      var cs1 = [
        { k: "star5", f: 2, r: 0 },
        { k: "diamond", f: 1, r: 0 },
        { k: "leaf", f: 0, r: 0 },
        { k: "plus", f: 2, r: 0 }
      ];
      var colShape = ["star6", "pent", "hex"];
      // Row masks [TL, TR, BR, BL], col2 = col0 XOR col1
      var m1 = [
        [[1, 1, 0, 1], [0, 1, 1, 0], [1, 0, 1, 1]],
        [[1, 0, 1, 1], [1, 1, 0, 0], [0, 1, 1, 1]],
        [[0, 1, 1, 0], [1, 1, 1, 1], [1, 0, 0, 1]] // Row 3: [0,1,1,0] XOR [1,1,1,1] = [1,0,0,1] -> TL star5 + BL plus!
      ];
      var cells = [];
      for (var r = 0; r < 3; r++) {
        for (var c = 0; c < 3; c++) {
          if (r === 2 && c === 2) continue;
          cells.push(renderXorCell({ k: colShape[c], f: r, r: r * 30 }, r + 1, m1[r][c], cs1));
        }
      }
      var ans = renderXorCell({ k: "hex", f: 2, r: 60 }, 3, [1, 0, 0, 1], cs1);
      var dA = renderXorCell({ k: "hex", f: 2, r: 60 }, 3, [1, 0, 1, 1], cs1); // ekstra daun di kanan bawah
      var dB = renderXorCell({ k: "hex", f: 2, r: 60 }, 3, [0, 0, 0, 1], cs1); // bintang hilang
      var dC = renderXorCell({ k: "hex", f: 1, r: 60 }, 3, [1, 0, 0, 1], cs1); // warna abu
      var dE = renderXorCell({ k: "hex", f: 2, r: 30 }, 3, [1, 0, 0, 1], cs1); // rotasi salah
      ITEMS.push({
        id: "figmatriks",
        q: "Perhatikan matriks 3×3 berikut! Gambar yang tepat untuk melengkapi kotak (?) adalah...<br>" + matrix3x3(cells),
        o: [dA, dB, dC, ans, dE].map(function (x) { return cellSVG(x, true); }),
        a: 3,
        e: "Kunci D. Ada 2 aturan sekaligus: (1) Ke bawah: bentuk tengah tiap kolom tetap (segi-6 di kolom 3), berputar 30° CW, warna maju putih → abu → hitam, dan titik bertambah 1 → 2 → 3; (2) Ke kanan (XOR sudut): objek sudut yang muncul di KEDUA kolom 1 & 2 saling menghilangkan, sedangkan yang muncul di SALAH SATU saja tetap tampil di kolom 3. Baris 3: hanya bintang (kiri atas) dan tanda plus (kiri bawah) yang muncul sekali → tampil di (?). A kelebihan daun; B kurang bintang; C warna abu; E rotasi segi-6 salah."
      });

      // Soal 14 (variasi XOR vertikal: Baris 3 sudut = Baris 1 XOR Baris 2)
      var cs2 = [
        { k: "tri", f: 2, r: 0 },
        { k: "bolt", f: 2, r: 0 },
        { k: "diamond", f: 1, r: 0 },
        { k: "star5", f: 0, r: 0 }
      ];
      var rowShape = ["pent", "hex", "star6"];
      var m2 = [
        [[1, 0, 1, 0], [1, 1, 0, 1], [0, 1, 1, 0]],
        [[1, 1, 0, 0], [0, 1, 1, 1], [1, 1, 0, 1]],
        [[0, 1, 1, 0], [1, 0, 1, 0], [1, 0, 1, 1]] // Col 3: [0,1,1,0] XOR [1,1,0,1] = [1,0,1,1]
      ];
      var cells2 = [];
      for (var r2 = 0; r2 < 3; r2++) {
        for (var c2 = 0; c2 < 3; c2++) {
          if (r2 === 2 && c2 === 2) continue;
          cells2.push(renderXorCell({ k: rowShape[r2], f: c2, r: c2 * 30 }, c2 + 1, m2[r2][c2], cs2));
        }
      }
      var ans2 = renderXorCell({ k: "star6", f: 2, r: 60 }, 3, [1, 0, 1, 1], cs2);
      var gA = renderXorCell({ k: "star6", f: 2, r: 60 }, 3, [1, 1, 1, 1], cs2);
      var gC = renderXorCell({ k: "star6", f: 2, r: 60 }, 2, [1, 0, 1, 1], cs2);
      var gD = renderXorCell({ k: "star6", f: 1, r: 60 }, 3, [1, 0, 1, 1], cs2);
      var gE = renderXorCell({ k: "star6", f: 2, r: 60 }, 3, [0, 0, 1, 1], cs2);
      ITEMS.push({
        id: "figmatriks",
        q: "Perhatikan matriks 3×3 berikut! Gambar yang tepat untuk melengkapi kotak (?) adalah...<br>" + matrix3x3(cells2),
        o: [gA, ans2, gC, gD, gE].map(function (x) { return cellSVG(x, true); }),
        a: 1,
        e: "Kunci B. Pola ke kanan: bentuk tengah baris 3 (bintang-6) berputar 30° CW dengan warna putih → abu → hitam dan titik 1 → 2 → 3. Pola ke bawah (XOR sudut): objek sudut yang sama di baris 1 & 2 saling menghilangkan di baris 3; di kolom 3 petir kanan atas hilang, tersisa segitiga (kiri atas), belah ketupat (kanan bawah), dan bintang (kiri bawah). A petir ikut muncul; C titik cuma 2; D warna abu; E segitiga hilang."
      });
    })();

    /* ==================== WIRE KE QZ & ARENA TRYOUT ==================== */
    if (typeof QZ !== "undefined") {
      ITEMS.forEach(function (it) {
        if (!Array.isArray(QZ[it.id])) QZ[it.id] = [];
        var dup = QZ[it.id].some(function (x) { return x && x.q === it.q; });
        if (!dup) QZ[it.id].push({ q: it.q, o: it.o, a: it.a, e: it.e, _fig209: 1 });
      });
    }
    if (window.__ARENA_NEW && Array.isArray(window.__ARENA_NEW.tiu)) {
      var existing = new Set(window.__ARENA_NEW.tiu.map(function (r) { return String(r[1] || ""); }));
      ITEMS.forEach(function (it) {
        if (!existing.has(it.q)) window.__ARENA_NEW.tiu.push([it.id, it.q, it.o, it.a, it.e]);
      });
    }
  } catch (e) {}
})();
