/* ==========================================================================
   Saku CPNS — Share via Scannable & Downloadable QR Code (v271)
   100% offline, zero external API: standard ISO/IEC 18004 QR Version 3-M
   (29x29 modules, 15% error correction) rendered to crisp downloadable PNGs.
   ========================================================================== */
(function () {
  "use strict";

  var URL_APP = "https://yudhapratama14.github.io/CPNS";

  /* ---- Minimal ISO/IEC 18004 QR Encoder (Version 3, ECC-M, Byte mode, <= 42 bytes) ---- */
  function encodeQrV3M(text) {
    var N = 29; // Version 3 = 29x29
    var DATA_CW = 44, EC_CW = 26; // Version 3-M: 1 block of 44 data + 26 EC codewords

    // 1. UTF-8 bytes
    var bytes = [];
    for (var i = 0; i < text.length; i++) {
      var ch = text.charCodeAt(i);
      if (ch < 128) bytes.push(ch);
      else if (ch < 2048) bytes.push(192 | (ch >> 6), 128 | (ch & 63));
      else bytes.push(224 | (ch >> 12), 128 | ((ch >> 6) & 63), 128 | (ch & 63));
    }

    // 2. Bit buffer: Mode 0100 (Byte) + 8-bit length + bytes + terminator + pad
    var bits = [];
    function pushBits(val, len) {
      for (var k = len - 1; k >= 0; k--) bits.push((val >>> k) & 1);
    }
    pushBits(4, 4);
    pushBits(bytes.length, 8);
    for (var b = 0; b < bytes.length; b++) pushBits(bytes[b], 8);
    pushBits(0, Math.min(4, DATA_CW * 8 - bits.length));
    while (bits.length % 8 !== 0) bits.push(0);
    var cw = [];
    for (var p = 0; p < bits.length; p += 8) {
      var v = 0;
      for (var q = 0; q < 8; q++) v = (v << 1) | bits[p + q];
      cw.push(v);
    }
    var padIdx = 0;
    while (cw.length < DATA_CW) cw.push(padIdx++ % 2 === 0 ? 0xEC : 0x11);

    // 3. Reed-Solomon EC over GF(256) with primitive polynomial 0x11D
    function gfMul(x, y) {
      var r = 0;
      for (var bit = 7; bit >= 0; bit--) {
        r = (r << 1) ^ ((r >>> 7) * 0x11D);
        if ((y >>> bit) & 1) r ^= x;
      }
      return r;
    }
    var gen = [1];
    var root = 1;
    for (var g = 0; g < EC_CW; g++) {
      var next = new Array(gen.length + 1).fill(0);
      for (var j = 0; j < gen.length; j++) {
        next[j] ^= gen[j];
        next[j + 1] ^= gfMul(gen[j], root);
      }
      gen = next;
      root = gfMul(root, 2);
    }
    var ec = new Array(EC_CW).fill(0);
    for (var d = 0; d < cw.length; d++) {
      var factor = cw[d] ^ ec.shift();
      ec.push(0);
      for (var e = 0; e < EC_CW; e++) ec[e] ^= gfMul(gen[e + 1], factor);
    }
    var allCw = cw.concat(ec);

    // 4. Matrix & function patterns
    var mat = Array.from({ length: N }, function () { return new Array(N).fill(0); });
    var isFunc = Array.from({ length: N }, function () { return new Array(N).fill(false); });
    function setFunc(r, c, dark) {
      if (r >= 0 && r < N && c >= 0 && c < N) { mat[r][c] = dark ? 1 : 0; isFunc[r][c] = true; }
    }
    function drawFinder(r0, c0) {
      for (var dr = -1; dr <= 7; dr++) {
        for (var dc = -1; dc <= 7; dc++) {
          var dist = Math.max(Math.abs(dr - 3), Math.abs(dc - 3));
          setFunc(r0 + dr, c0 + dc, dist !== 2 && dist !== 4);
        }
      }
    }
    drawFinder(0, 0);
    drawFinder(0, N - 7);
    drawFinder(N - 7, 0);

    // Alignment pattern for Version 3 at (22, 22)
    for (var ar = -2; ar <= 2; ar++) {
      for (var ac = -2; ac <= 2; ac++) {
        setFunc(22 + ar, 22 + ac, Math.max(Math.abs(ar), Math.abs(ac)) !== 1);
      }
    }
    // Timing patterns
    for (var t = 8; t < N - 8; t++) {
      setFunc(6, t, t % 2 === 0);
      setFunc(t, 6, t % 2 === 0);
    }
    // Reserve format areas + dark module (4*V+9, 8) = (21, 8)
    for (var f = 0; f < 9; f++) { setFunc(8, f, false); setFunc(f, 8, false); }
    for (var f2 = 0; f2 < 8; f2++) { setFunc(8, N - 1 - f2, false); setFunc(N - 1 - f2, 8, false); }
    setFunc(21, 8, true);

    // 5. Place data + EC bits in zigzag columns
    var bitIdx = 0;
    var totalBits = allCw.length * 8;
    for (var right = N - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (var vert = 0; vert < N; vert++) {
        for (var j2 = 0; j2 < 2; j2++) {
          var col = right - j2;
          var upward = ((right + 1) & 2) === 0;
          var row = upward ? N - 1 - vert : vert;
          if (!isFunc[row][col]) {
            var bitVal = 0;
            if (bitIdx < totalBits) {
              bitVal = (allCw[bitIdx >>> 3] >>> (7 - (bitIdx & 7))) & 1;
              bitIdx++;
            }
            mat[row][col] = bitVal;
          }
        }
      }
    }

    // 6. Apply Mask 0 ((r + c) % 2 === 0) & write Format Info for ECC-M (00) + Mask 0 (000)
    // Format bits for ECC-M (00) + Mask 0 (000): data = 0b00000 -> BCH = 0 -> XOR 0x5412 = 0x5412
    // Verify with standard mask 0..7 best penalty:
    var bestMask = 0, bestPen = 1e9, bestMat = null;
    var FORMAT_M = [0x5412, 0x5125, 0x5E7C, 0x5B4B, 0x45F9, 0x40CE, 0x4F97, 0x4AA0];
    function maskCond(m, r, c) {
      if (m === 0) return (r + c) % 2 === 0;
      if (m === 1) return r % 2 === 0;
      if (m === 2) return c % 3 === 0;
      if (m === 3) return (r + c) % 3 === 0;
      if (m === 4) return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
      if (m === 5) return ((r * c) % 2) + ((r * c) % 3) === 0;
      if (m === 6) return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
      return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
    }

    for (var m = 0; m < 8; m++) {
      var cand = mat.map(function (rowArr, r) {
        return rowArr.map(function (val, c) {
          return (!isFunc[r][c] && maskCond(m, r, c)) ? (val ^ 1) : val;
        });
      });
      var fmt = FORMAT_M[m];
      for (var k2 = 0; k2 <= 5; k2++) cand[8][k2] = (fmt >>> (14 - k2)) & 1;
      cand[8][7] = (fmt >>> 8) & 1;
      cand[8][8] = (fmt >>> 7) & 1;
      cand[7][8] = (fmt >>> 6) & 1;
      for (var k3 = 9; k3 < 15; k3++) cand[14 - k3][8] = (fmt >>> (14 - k3)) & 1;
      for (var k4 = 0; k4 < 8; k4++) cand[8][N - 1 - k4] = (fmt >>> k4) & 1;
      for (var k5 = 0; k5 < 7; k5++) cand[N - 1 - k5][8] = (fmt >>> (14 - k5)) & 1;
      cand[21][8] = 1;

      // Simple balance + run-length penalty
      var pen = 0, darkCount = 0;
      for (var r2 = 0; r2 < N; r2++) {
        var run = 1;
        for (var c2 = 0; c2 < N; c2++) {
          darkCount += cand[r2][c2];
          if (c2 > 0) {
            if (cand[r2][c2] === cand[r2][c2 - 1]) { run++; if (run === 5) pen += 3; else if (run > 5) pen += 1; }
            else run = 1;
          }
        }
      }
      pen += Math.abs(Math.round((darkCount * 100) / (N * N)) - 50) * 2;
      if (pen < bestPen) { bestPen = pen; bestMask = m; bestMat = cand; }
    }
    return bestMat;
  }

  /* ---- Render QR to Canvas (Polos or Poster Card) ---- */
  function renderQrCanvas(mode) {
    var mat = encodeQrV3M(URL_APP);
    var N = mat.length;
    var c = document.createElement("canvas");
    var x = c.getContext("2d");

    if (mode === "plain") {
      var scale = 20, qz = 4;
      var size = (N + qz * 2) * scale;
      c.width = size; c.height = size;
      x.fillStyle = "#FFFFFF";
      x.fillRect(0, 0, size, size);
      x.fillStyle = "#0F172A";
      for (var r = 0; r < N; r++) {
        for (var col = 0; col < N; col++) {
          if (mat[r][col]) x.fillRect((col + qz) * scale, (r + qz) * scale, scale, scale);
        }
      }
      return c;
    }

    // Editorial Poster Card (900 x 1120)
    var W = 900, H = 1120;
    c.width = W; c.height = H;
    x.fillStyle = "#102C52";
    x.fillRect(0, 0, W, H);

    // Subtle warm top accent bar
    x.fillStyle = "#D4A138";
    x.fillRect(0, 0, W, 14);

    // Header text
    x.fillStyle = "#FFFFFF";
    x.font = "800 50px Figtree, system-ui, -apple-system, sans-serif";
    x.textAlign = "center";
    x.fillText("Saku CPNS", W / 2, 108);

    x.fillStyle = "#E5B64C";
    x.font = "600 26px Figtree, system-ui, -apple-system, sans-serif";
    x.fillText("Belajar & Tryout SKD CPNS 2026 · Gratis", W / 2, 152);

    // White QR container card with generous quiet zone
    var cardSize = 620, cardX = (W - cardSize) / 2, cardY = 205;
    x.fillStyle = "#FFFFFF";
    x.beginPath();
    x.roundRect ? x.roundRect(cardX, cardY, cardSize, cardSize, 28) : x.rect(cardX, cardY, cardSize, cardSize);
    x.fill();

    var mod = 16; // 29 * 16 = 464px inside 620px (78px quiet zone each side!)
    var qrPx = N * mod;
    var ox = Math.round((W - qrPx) / 2);
    var oy = Math.round(cardY + (cardSize - qrPx) / 2);
    x.fillStyle = "#0F172A";
    for (var r2 = 0; r2 < N; r2++) {
      for (var c2 = 0; c2 < N; c2++) {
        if (mat[r2][c2]) x.fillRect(ox + c2 * mod, oy + r2 * mod, mod, mod);
      }
    }

    // Footer instruction
    x.fillStyle = "#FFFFFF";
    x.font = "700 32px Figtree, system-ui, -apple-system, sans-serif";
    x.fillText("Scan QR untuk langsung belajar", W / 2, 912);

    x.fillStyle = "#CBD5E1";
    x.font = "500 24px Figtree, system-ui, -apple-system, sans-serif";
    x.fillText("yudhapratama14.github.io/CPNS", W / 2, 960);

    x.fillStyle = "#94A3B8";
    x.font = "500 20px Figtree, system-ui, -apple-system, sans-serif";
    x.fillText("TWK · TIU · TKP · 22 Paket Tryout HOTS Kepmen PANRB 674/2026", W / 2, 1028);

    return c;
  }

  function downloadQr(mode) {
    var cvs = renderQrCanvas(mode);
    var fname = mode === "plain" ? "QR-Polos-Saku-CPNS.png" : "QR-Saku-CPNS.png";
    cvs.toBlob(function (blob) {
      if (!blob) return;
      var u = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = u;
      a.download = fname;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(u); }, 5000);
    }, "image/png");
  }

  function injectStyle() {
    if (document.getElementById("skdQrStyle")) return;
    var s = document.createElement("style");
    s.id = "skdQrStyle";
    s.textContent =
      /* Align all 6 share channel cards uniformly & stretch Salin/Unduh gambar full width */
      "#shxOv .shx-ch{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;text-align:center!important}" +
      "#shxOv .shx-tools{display:grid!important;grid-template-columns:1fr 1fr!important;gap:8px!important;width:100%!important}" +
      "#shxOv .shx-tools button{width:100%!important;justify-content:center!important;border-style:solid!important}" +
      /* Full-width balanced horizontal QR strip at bottom of modal (eliminates empty left-column void) */
      "#shxOv .skd-qr-card{grid-column:1 / -1;display:flex;align-items:center;gap:18px;margin:4px 0 0;padding:16px 18px;border-radius:14px;border:1px solid rgba(16,44,82,.12);background:var(--cp-soft,#F7F9FC);text-align:left}" +
      "html[data-theme='dark'] #shxOv .skd-qr-card{background:#182338;border-color:rgba(148,163,184,.2)}" +
      ".skd-qr-wrap{flex:none;padding:8px;border-radius:12px;background:#fff;border:1px solid rgba(16,44,82,.10)}" +
      ".skd-qr-wrap canvas{display:block;width:116px;height:116px;image-rendering:pixelated}" +
      ".skd-qr-info{flex:1;min-width:0}" +
      ".skd-qr-card h4{margin:0 0 4px;font-size:14.5px;font-weight:700;color:var(--ink,#102C52)}" +
      "html[data-theme='dark'] .skd-qr-card h4{color:#F8FAFC}" +
      ".skd-qr-card p{margin:0 0 12px;font-size:12.5px;line-height:1.5;color:var(--ink-soft,#556275)}" +
      "html[data-theme='dark'] .skd-qr-card p{color:#94A3B8}" +
      ".skd-qr-acts{display:flex;gap:8px;flex-wrap:wrap}" +
      ".skd-qr-btn{padding:8px 14px;border-radius:10px;border:1px solid rgba(16,44,82,.18);background:#fff;color:#102C52;font-size:12.5px;font-weight:600;cursor:pointer}" +
      ".skd-qr-btn.pri{background:#102C52;color:#fff;border-color:#102C52}" +
      "html[data-theme='dark'] .skd-qr-btn{background:#131D2E;color:#E6EDF7;border-color:rgba(148,163,184,.24)}" +
      "html[data-theme='dark'] .skd-qr-btn.pri{background:#D4A138;color:#0F172A;border-color:#D4A138}" +
      "@media (max-width:640px){#shxOv .skd-qr-card{flex-direction:column;text-align:center;gap:12px}.skd-qr-wrap canvas{width:148px;height:148px}.skd-qr-acts{justify-content:center}}";
    document.head.appendChild(s);
  }

  function mountQrInShareModal() {
    var ov = document.getElementById("shxOv");
    if (!ov) return;
    var mainPane = ov.querySelector(".shx-main");
    if (!mainPane || mainPane.querySelector("#skdQrCard")) return;

    injectStyle();
    var card = document.createElement("div");
    card.id = "skdQrCard";
    card.className = "skd-qr-card";
    card.innerHTML =
      '<div class="skd-qr-wrap" id="skdQrPreview"></div>' +
      '<div class="skd-qr-info">' +
        '<h4>Bagikan lewat QR Code (Scan)</h4>' +
        '<p>Arahkan kamera HP untuk langsung buka Saku CPNS, atau unduh PNG untuk dibagikan ke teman &amp; grup belajar.</p>' +
        '<div class="skd-qr-acts">' +
          '<button type="button" class="skd-qr-btn pri" id="skdQrDlCard">Unduh Kartu QR (PNG)</button>' +
          '<button type="button" class="skd-qr-btn" id="skdQrDlPlain">Unduh QR Polos</button>' +
        '</div>' +
      '</div>';

    var preview = card.querySelector("#skdQrPreview");
    preview.appendChild(renderQrCanvas("plain"));
    card.querySelector("#skdQrDlCard").onclick = function () { downloadQr("card"); };
    card.querySelector("#skdQrDlPlain").onclick = function () { downloadQr("plain"); };

    var note = mainPane.querySelector("[data-note]");
    if (note) note.insertAdjacentElement("beforebegin", card);
    else mainPane.appendChild(card);
  }

  window.__skdDownloadQr = downloadQr;

  // Hook when user clicks any "Bagikan Saku CPNS" button
  document.addEventListener("click", function (ev) {
    if (ev.target && ev.target.closest && ev.target.closest("[data-shx-open]")) {
      setTimeout(mountQrInShareModal, 60);
      setTimeout(mountQrInShareModal, 240);
    }
  }, true);
})();
