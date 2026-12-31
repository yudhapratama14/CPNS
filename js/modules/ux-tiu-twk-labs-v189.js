/* ==========================================================================
   Saku CPNS — Interactive TIU (6) & TWK (10) Labs Suite (v189)
   TIU: #3 Silogisme Builder, #4 Jaring Kubus 3D, #5 Analogi Jembatan Kalimat,
        #7 Coretan Akar & Kuadrat, #9 Analitis Antrean Linear, #10 Figural 3x3
   TWK: #11 Alur UU & Perppu, #12 Klasifikasi 7 Tipikor, #13 Amandemen I-IV,
        #14 Urusan Absolut vs Konkuren, #15 Duel Sila 2 vs 5, #16 KPST & Aktif/Pasif,
        #17 Roda Astagatra, #18 Match Tokoh Pergerakan, #19 Ius Soli/Sanguinis,
        #20 Detektor Nasionalisme/Chauvinisme/Etnosentrisme
   ========================================================================== */
(function () {
  "use strict";
  try {
    function esc(s) { return String(s || "").replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
    function curLesId() { return (window.__les && window.__les.id) || ""; }
    function subTitle(mat) { return ((mat && mat.querySelector("h3")) || {}).textContent || ""; }
    function mkCard(id, title, sub) {
      var c = document.createElement("div");
      c.id = id;
      c.className = "skd-buku-card skd-ix-wrap";
      c.innerHTML = '<div class="bk-hd"><b>' + title + "</b></div>" + (sub ? '<p class="skd-ix-sub">' + sub + "</p>" : "");
      return c;
    }

    /* ======================================================================
       #3 BUILDER SILOGISME 2 PREMIS INTERAKTIF (verbal -> Silogisme)
       ====================================================================== */
    function mountSiloBuilder(mat) {
      if (!mat || document.getElementById("skdSiloBuildLab")) return;
      if (curLesId() && curLesId() !== "verbal") return;
      if (!/Silogisme/i.test(subTitle(mat))) return;
      var RULES = {
        "p1|q1": { ok: true, chain: "P → Q  &  Q → R  ⇒  P → R", res: "SAH (Silogisme Rantai): Semua ASN berintegritas → Semua ASN taat aturan → Maka semua ASN taat aturan!", tip: "Coret jembatan tengah Q yang sama persis." },
        "p1|q2": { ok: true, chain: "P → Q  &  ¬Q  ⇒  ¬P", res: "SAH (Modus Tollens): Jika Q tidak terjadi, maka pasti P juga tidak terjadi!", tip: "Pola paling sering keluar di TIU!" },
        "p1|q3": { ok: false, chain: "P → Q  &  Q  ⇏  P", res: "SESAT PIKIR (Affirming Consequent): Punya Q belum tentu P! Tidak dapat disimpulkan.", tip: "Hati-hati! Panah logika TIDAK boleh dibalik." },
        "p1|q4": { ok: false, chain: "P → Q  &  ¬P  ⇏  ¬Q", res: "SESAT PIKIR (Denying Antecedent): Bukan P belum tentu bukan Q! Tidak dapat disimpulkan.", tip: "Kalau premis 2 mengingkari P, jangan otomatis ingkari Q." },
        "p2|q1": { ok: true, chain: "Sebagian A=B  &  Semua B=C  ⇒  Sebagian A=C", res: "SAH: Ada irisan A yang otomatis masuk ke C!", tip: "Aturan emas: 1 premis 'Sebagian' → kesimpulan WAJIB 'Sebagian'." },
        "p2|q2": { ok: false, chain: "Sebagian A=B  &  ¬Q", res: "TIDAK PASTI: Premis 'Sebagian' tidak menjamin seluruh kelompok A ikut terkena ¬Q.", tip: "Cek apakah ada jembatan penghubung yang pasti." },
        "p2|q3": { ok: false, chain: "Sebagian + Q", res: "TIDAK DAPAT DISIMPULKAN: Tidak ada kepastian himpunan yang mengikat seluruh A.", tip: "Jangan mengarang kesimpulan 'Sebagian bukan'." },
        "p2|q4": { ok: false, chain: "Sebagian + ¬P", res: "TIDAK DAPAT DISIMPULKAN: Premis kedua tidak nyambung dengan predikat premis pertama.", tip: "Pastikan term tengah (penghubung) muncul di kedua premis." }
      };
      var c = mkCard("skdSiloBuildLab", "Builder Silogisme 2 Premis (Cek Sah vs Sesat Pikir)", "Pilih Premis 1 dan Premis 2 untuk melihat rantai logika & kesimpulannya:");
      c.innerHTML +=
        '<div class="skd-ix-grid2">' +
          '<select class="skd-ix-sel" id="skdSbP1" aria-label="Premis 1">' +
            '<option value="p1">Premis 1: Jika P maka Q (Semua A = B)</option>' +
            '<option value="p2">Premis 1: Sebagian A adalah B</option>' +
          '</select>' +
          '<select class="skd-ix-sel" id="skdSbP2" aria-label="Premis 2">' +
            '<option value="q1">Premis 2: Jika Q maka R (Semua B = C)</option>' +
            '<option value="q2">Premis 2: Ternyata BUKAN Q (¬Q)</option>' +
            '<option value="q3">Premis 2: Ternyata Q terjadi (Q)</option>' +
            '<option value="q4">Premis 2: Ternyata BUKAN P (¬P)</option>' +
          '</select>' +
        '</div>' +
        '<div class="skd-ix-box" id="skdSbOut"></div>';
      mat.appendChild(c);
      function upd() {
        var r = RULES[c.querySelector("#skdSbP1").value + "|" + c.querySelector("#skdSbP2").value];
        c.querySelector("#skdSbOut").innerHTML =
          '<div style="font-family:Coret,cursive;font-size:16px;font-weight:700;color:' + (r.ok ? "#065F46" : "#DC2626") + ';margin-bottom:4px">' + esc(r.chain) + "</div>" +
          "<div><b>" + (r.ok ? "✓ " : "✕ ") + "</b>" + esc(r.res) + "</div>" +
          '<div style="font-size:12px;color:#64748B;margin-top:4px">💡 ' + esc(r.tip) + "</div>";
      }
      c.querySelector("#skdSbP1").onchange = upd;
      c.querySelector("#skdSbP2").onchange = upd;
      upd();
    }

    /* ======================================================================
       #4 SANDBOX JARING-JARING KUBUS 3D INTERAKTIF (figural -> Ketidaksamaan)
       ====================================================================== */
    function mountKubusLab(mat) {
      if (!mat || document.getElementById("skdKubusLab")) return;
      if (curLesId() && curLesId() !== "figural") return;
      if (!/Serial|Ketidaksamaan|Kubus|Spasial/i.test(subTitle(mat))) return;
      var NETS = [
        { n: "Pola 1-4-1 (Salib)", cells: [[1,0,"A",0],[0,1,"B",1],[1,1,"C",2],[2,1,"D",1],[3,1,"E",2],[1,2,"F",0]], pairs: "A ↔ F · B ↔ D · C ↔ E" },
        { n: "Pola 1-4-1 (T-Shape)", cells: [[0,0,"A",0],[0,1,"B",1],[1,1,"C",2],[2,1,"D",1],[3,1,"E",2],[2,2,"F",0]], pairs: "A ↔ F · B ↔ D · C ↔ E" },
        { n: "Pola 2-3-1 (Tangga)", cells: [[0,0,"A",0],[1,0,"B",1],[1,1,"C",2],[2,1,"D",0],[3,1,"E",2],[3,2,"F",1]], pairs: "A ↔ D · B ↔ F · C ↔ E" }
      ];
      var COLS = ["#FEF08A", "#BFDBFE", "#BBF7D0"];
      var STRK = ["#D97706", "#1D4ED8", "#059669"];
      var folded = false, ni = 0;
      var c = mkCard("skdKubusLab", "Sandbox Jaring-Jaring Kubus (Anti-Salah Sisi Berhadapan)", "Warna yang sama = <b>sisi BERHADAPAN</b> (mustahil terlihat bersamaan di 1 kubus 3D!).");
      c.innerHTML +=
        '<div class="skd-lab-ctrl">' +
          NETS.map(function (x, i) { return '<button type="button" class="skd-lab-b' + (i === 0 ? " is-on" : "") + '" data-kn="' + i + '">' + x.n + "</button>"; }).join("") +
          '<button type="button" class="skd-lab-b" id="skdKbFold">🧊 Lipat 3D</button>' +
        '</div>' +
        '<div class="bk-svg" id="skdKbSvg"></div>' +
        '<div class="skd-ix-box" id="skdKbTx" style="text-align:center"></div>';
      mat.appendChild(c);
      function draw() {
        var net = NETS[ni];
        var svg = '<svg viewBox="0 0 360 156" width="360" height="156" style="max-width:100%;display:block;margin:0 auto" font-family="Coret,cursive" role="img" aria-label="Jaring-jaring kubus interaktif">';
        if (!folded) {
          net.cells.forEach(function (cl) {
            var x = 86 + cl[0] * 46, y = 10 + cl[1] * 46;
            svg += '<rect x="' + x + '" y="' + y + '" width="42" height="42" rx="6" fill="' + COLS[cl[3]] + '" stroke="' + STRK[cl[3]] + '" stroke-width="2"/>';
            svg += '<text x="' + (x + 21) + '" y="' + (y + 27) + '" text-anchor="middle" font-size="16" font-weight="700" fill="#102C52">' + cl[2] + "</text>";
          });
        } else {
          /* Isometric 3D cube showing 3 adjacent faces (A, B, C) from 3 different color pairs */
          svg += '<polygon points="180,18 242,48 180,78 118,48" fill="' + COLS[0] + '" stroke="' + STRK[0] + '" stroke-width="2.2"/>';
          svg += '<polygon points="118,48 180,78 180,140 118,110" fill="' + COLS[1] + '" stroke="' + STRK[1] + '" stroke-width="2.2"/>';
          svg += '<polygon points="242,48 180,78 180,140 242,110" fill="' + COLS[2] + '" stroke="' + STRK[2] + '" stroke-width="2.2"/>';
          svg += '<text x="180" y="54" text-anchor="middle" font-size="16" font-weight="700" fill="#102C52">A (Atas)</text>';
          svg += '<text x="148" y="98" text-anchor="middle" font-size="15" font-weight="700" fill="#102C52">B (Kiri)</text>';
          svg += '<text x="212" y="98" text-anchor="middle" font-size="15" font-weight="700" fill="#102C52">C (Kanan)</text>';
        }
        svg += "</svg>";
        c.querySelector("#skdKbSvg").innerHTML = svg;
        c.querySelector("#skdKbTx").innerHTML = "<b>Pasangan Berhadapan (Loncat 1 Kotak):</b> " + net.pairs + "<br><small>Trik CAT: kalau 2 sisi sewarna muncul bareng di 1 gambar kubus → <b>langsung coret, PASTI SALAH!</b></small>";
        c.querySelector("#skdKbFold").textContent = folded ? "📐 Buka Jaring" : "🧊 Lipat 3D";
        c.querySelector("#skdKbFold").classList.toggle("is-on", folded);
        c.querySelectorAll("[data-kn]").forEach(function (b) { b.classList.toggle("is-on", +b.dataset.kn === ni); });
      }
      c.addEventListener("click", function (e) {
        var b = e.target.closest("[data-kn]");
        if (b) { ni = +b.dataset.kn; folded = false; draw(); return; }
        if (e.target.closest("#skdKbFold")) { folded = !folded; draw(); }
      });
      draw();
    }

    /* ======================================================================
       #5 SIMULATOR ANALOGI KATA — JEMBATAN KALIMAT (verbal -> Penalaran Induktif)
       ====================================================================== */
    function mountAnalogiLab(mat) {
      if (!mat || document.getElementById("skdAnalogiLab")) return;
      if (curLesId() && curLesId() !== "verbal") return;
      if (!/Induktif|Analogi/i.test(subTitle(mat))) return;
      var Q = [
        { p: "STETOSKOP : DOKTER", bridge: "___ adalah alat utama yang dipakai oleh ___", opts: ["Cangkul : Petani", "Sawah : Petani", "Obat : Apoteker"], ok: 0 },
        { p: "HAUS : MINUM", bridge: "Karena merasa ___, maka seseorang perlu ___", opts: ["Lelah : Tidur", "Makan : Kenyang", "Sakit : Dokter"], ok: 0 },
        { p: "BAIT : PUISI", bridge: "Kumpulan ___ membentuk satu kesatuan ___", opts: ["Bab : Buku", "Buku : Perpustakaan", "Huruf : Pena"], ok: 0 }
      ];
      var qi = 0;
      var c = mkCard("skdAnalogiLab", "Simulator Analogi Kata (Trik Jembatan Kalimat)", "Pasang 1 jembatan kalimat yang SAMA PERSIS arahnya (kiri → kanan)!");
      c.innerHTML += '<div id="skdAnBody"></div>';
      mat.appendChild(c);
      function draw() {
        var it = Q[qi % Q.length];
        c.querySelector("#skdAnBody").innerHTML =
          '<div class="skd-ix-box" style="text-align:center;margin-bottom:8px"><div style="font-size:16px;font-weight:800;color:#102C52">' + esc(it.p) + '</div><div style="font-family:Coret,cursive;font-size:15px;color:#DC2626;margin-top:3px">Jembatan: "' + esc(it.bridge) + '"</div></div>' +
          '<div class="skd-ix-grid3">' +
          it.opts.map(function (o, i) { return '<button type="button" class="skd-ix-opt" style="text-align:center" data-ao="' + i + '">' + esc(o) + "</button>"; }).join("") +
          '</div><div class="skd-ix-box" id="skdAnFb" style="text-align:center">Pilih pasangan yang cocok masuk ke jembatan kalimat di atas!</div>';
        c.querySelectorAll("[data-ao]").forEach(function (b) {
          b.onclick = function () {
            var ok = +b.dataset.ao === it.ok;
            b.classList.add(ok ? "is-ok" : "is-bad");
            c.querySelector("#skdAnFb").innerHTML = (ok ? '<b style="color:#065F46">✓ Pas banget!</b> Arah jembatan kalimatnya 100% sama.' : '<b style="color:#DC2626">✕ Arahnya terbalik/beda!</b> Yang cocok: <b>' + esc(it.opts[it.ok]) + "</b>.") + ' <button type="button" class="skd-lab-b is-on" id="skdAnNxt" style="margin-left:8px">Soal Berikut →</button>';
            c.querySelector("#skdAnNxt").onclick = function () { qi++; draw(); };
          };
        });
      }
      draw();
    }

    /* ======================================================================
       #7 KALKULATOR CORETAN AKAR & KUADRAT CEPAT (numerik -> Berhitung)
       ====================================================================== */
    function mountAkarLab(mat) {
      if (!mat || document.getElementById("skdAkarLab")) return;
      if (curLesId() && curLesId() !== "numerik") return;
      if (!/Berhitung|Hitung/i.test(subTitle(mat))) return;
      var c = mkCard("skdAkarLab", "Kalkulator Coretan Kuadrat & Akar Cepat", "Pilih angka untuk melihat coret-coretan trik hitung di kepala (≤ 5 detik):");
      c.innerHTML +=
        '<div class="skd-lab-ctrl">' +
          [25, 35, 65, 75, 42, 83].map(function (n, i) { return '<button type="button" class="skd-lab-b' + (i === 1 ? " is-on" : "") + '" data-kn2="' + n + '">' + n + "²</button>"; }).join("") +
        '</div>' +
        '<div class="bk-svg" id="skdAkSvg"></div>';
      mat.appendChild(c);
      function show(n) {
        c.querySelectorAll("[data-kn2]").forEach(function (b) { b.classList.toggle("is-on", +b.dataset.kn2 === n); });
        var a = Math.floor(n / 10), b = n % 10, sq = n * n;
        var svg = '<svg viewBox="0 0 460 116" width="100%" style="max-width:460px;display:block;margin:0 auto" font-family="Coret,cursive" role="img" aria-label="Coretan kuadrat cepat">';
        if (b === 5) {
          svg += '<text x="230" y="26" text-anchor="middle" font-size="16" font-weight="700" fill="#102C52">Trik Akhiran 5: ' + n + '² = ?</text>';
          svg += '<rect x="26" y="42" width="176" height="34" rx="10" fill="rgba(254,240,138,.78)"/>';
          svg += '<text x="114" y="64" text-anchor="middle" font-size="14.5" font-weight="700" fill="#102C52">Depan: ' + a + ' × ' + (a + 1) + ' = ' + (a * (a + 1)) + '</text>';
          svg += '<rect x="220" y="42" width="106" height="34" rx="10" fill="rgba(187,247,208,.78)"/>';
          svg += '<text x="273" y="64" text-anchor="middle" font-size="14.5" font-weight="700" fill="#065F46">Belakang: 25</text>';
          svg += '<rect x="342" y="40" width="96" height="38" rx="14" fill="#FFF" stroke="#DC2626" stroke-width="2.4"/>';
          svg += '<text x="390" y="65" text-anchor="middle" font-size="17" font-weight="700" fill="#DC2626">' + sq + '</text>';
          svg += '<text x="230" y="102" text-anchor="middle" font-size="12.5" font-weight="700" fill="#475569">Tinggal gabung ' + (a * (a + 1)) + ' + 25 = ' + sq + ' · Akar √' + sq + ' langsung ketahuan = ' + n + '!</text>';
        } else {
          svg += '<text x="230" y="26" text-anchor="middle" font-size="16" font-weight="700" fill="#102C52">Trik (a+b)²: ' + n + '² = (' + (a * 10) + ' + ' + b + ')²</text>';
          svg += '<text x="230" y="60" text-anchor="middle" font-size="15" font-weight="700" fill="#102C52">' + (a * a * 100) + '  +  ' + (2 * a * 10 * b) + '  +  ' + (b * b) + '  =  ' + sq + '</text>';
          svg += '<text x="230" y="96" text-anchor="middle" font-size="12.5" font-weight="700" fill="#065F46">Cek cepat satuan: ' + b + '² berakhir angka ' + ((b * b) % 10) + ' → √' + sq + ' = ' + n + '!</text>';
        }
        svg += "</svg>";
        c.querySelector("#skdAkSvg").innerHTML = svg;
      }
      c.addEventListener("click", function (e) { var b = e.target.closest("[data-kn2]"); if (b) show(+b.dataset.kn2); });
      show(35);
    }

    /* ======================================================================
       #9 SANDBOX POSISI ANTREAN & URUTAN TINGGI (verbal -> Analitis)
       ====================================================================== */
    function mountLinearLab(mat) {
      if (!mat || document.getElementById("skdLinearLab")) return;
      if (curLesId() && curLesId() !== "verbal") return;
      if (!/Analitis/i.test(subTitle(mat))) return;
      var arr = ["D", "B", "A", "E", "C"], sel = -1;
      var c = mkCard("skdLinearLab", "Sandbox Antrean Linear (Klik 2 Kartu untuk Tukar!)", "Susun 5 peserta dari kiri (ke-1) ke kanan (ke-5) sampai semua 3 syarat hijau:");
      c.innerHTML += '<div class="skd-ix-row" id="skdLnRow"></div><div class="skd-ix-box" id="skdLnRules"></div>';
      mat.appendChild(c);
      function draw() {
        var r1 = arr.indexOf("A") === 0;
        var r2 = arr.indexOf("B") < arr.indexOf("C") && arr.indexOf("C") < arr.indexOf("D");
        var r3 = arr.indexOf("E") === 4;
        c.querySelector("#skdLnRow").innerHTML = arr.map(function (x, i) {
          return '<button type="button" class="skd-lab-b' + (sel === i ? " is-on" : "") + '" data-li="' + i + '" style="min-width:54px;padding:9px 12px;font-size:14px">' + (i + 1) + ". " + x + "</button>";
        }).join("");
        c.querySelector("#skdLnRules").innerHTML =
          '<div style="color:' + (r1 ? "#065F46" : "#DC2626") + '">' + (r1 ? "✓" : "✕") + " Syarat 1: <b>A</b> berada di urutan paling depan (ke-1).</div>" +
          '<div style="color:' + (r2 ? "#065F46" : "#DC2626") + '">' + (r2 ? "✓" : "✕") + " Syarat 2: <b>C</b> di antara B dan D (urutan B → C → D).</div>" +
          '<div style="color:' + (r3 ? "#065F46" : "#DC2626") + '">' + (r3 ? "✓" : "✕") + " Syarat 3: <b>E</b> berada di posisi paling belakang (ke-5).</div>" +
          (r1 && r2 && r3 ? '<div style="margin-top:6px;font-weight:800;color:#065F46">★ Sempurna! Urutan sah: A – B – C – D – E!</div>' : "");
      }
      c.addEventListener("click", function (e) {
        var b = e.target.closest("[data-li]");
        if (!b) return;
        var i = +b.dataset.li;
        if (sel < 0) sel = i;
        else { var t = arr[sel]; arr[sel] = arr[i]; arr[i] = t; sel = -1; }
        draw();
      });
      draw();
    }

    /* ======================================================================
       #10 SPOT-THE-PATTERN FIGURAL 9-GRID 3×3 MATRIX (figural -> Serial)
       ====================================================================== */
    function mountMat3Lab(mat) {
      if (!mat || document.getElementById("skdMat3Lab")) return;
      if (curLesId() && curLesId() !== "figural") return;
      if (!/Matriks/i.test(subTitle(mat))) return;
      var xray = false;
      var dots = [1, 2, 3, 2, 3, 4, 3, 4, 0];
      var c = mkCard("skdMat3Lab", "Lab Matriks Figural 3×3 (X-Ray Pola Baris & Kolom)", "Setiap baris & kolom menambah <b>+1 titik</b>. Nyalakan X-Ray atau tebak kotak '?'!");
      c.innerHTML +=
        '<div class="skd-m3-grid" id="skdM3G"></div>' +
        '<div class="skd-lab-ctrl">' +
          '<button type="button" class="skd-lab-b" data-m3a="4">4 Titik</button>' +
          '<button type="button" class="skd-lab-b" data-m3a="5">5 Titik</button>' +
          '<button type="button" class="skd-lab-b" data-m3a="6">6 Titik</button>' +
          '<button type="button" class="skd-lab-b is-on" id="skdM3Xr">🔍 X-Ray Aturan</button>' +
        '</div>' +
        '<div class="skd-ix-box" id="skdM3Tx" style="text-align:center">Berapa jumlah titik di kotak tanda tanya (?)</div>';
      mat.appendChild(c);
      function draw() {
        c.querySelector("#skdM3G").innerHTML = dots.map(function (n, i) {
          if (i === 8) return '<div class="skd-m3-cell is-q">' + (xray ? "5 ●" : "?") + "</div>";
          var pts = "";
          for (var k = 0; k < n; k++) pts += '<circle cx="' + (16 + (k % 2) * 20) + '" cy="' + (16 + Math.floor(k / 2) * 18) + '" r="5" fill="#102C52"/>';
          return '<div class="skd-m3-cell"><svg viewBox="0 0 52 52" width="44" height="44">' + pts + "</svg></div>";
        }).join("");
      }
      c.addEventListener("click", function (e) {
        var b = e.target.closest("[data-m3a]");
        if (b) {
          var ok = +b.dataset.m3a === 5;
          c.querySelector("#skdM3Tx").innerHTML = ok ? '<b style="color:#065F46">✓ Tepat! 5 Titik!</b> Baris 3: 3 → 4 → <b>5</b> (sama dengan Kolom 3: 3 → 4 → 5).' : '<b style="color:#DC2626">✕ Coba lagi!</b> Cek pola baris ke-3: 3 titik → 4 titik → ?';
          return;
        }
        if (e.target.closest("#skdM3Xr")) {
          xray = !xray; draw();
          c.querySelector("#skdM3Tx").innerHTML = xray ? "<b>X-Ray Aktif:</b> Tiap geser kanan (+1 titik) & tiap turun bawah (+1 titik) → kotak terakhir pasti <b>5 titik!</b>" : "Berapa jumlah titik di kotak tanda tanya (?)";
        }
      });
      draw();
    }

    /* ======================================================================
       #11 SIMULATOR ALUR PEMBUATAN UU & PERPPU (pilar -> UUD)
       ====================================================================== */
    function mountRuuLab(mat) {
      if (!mat || document.getElementById("skdRuuLab")) return;
      if (curLesId() && curLesId() !== "pilar") return;
      if (!/UUD/i.test(subTitle(mat))) return;
      var FLOWS = {
        uu: [
          "1. RUU diusulkan DPR / Presiden / DPD (Pasal 20 & 22D).",
          "2. Dibahas bersama oleh DPR dan Presiden untuk persetujuan bersama (Pasal 20 ayat 2).",
          "3. Jika ditolak bersama → TIDAK boleh diajukan lagi di masa sidang itu (Pasal 20 ayat 3).",
          "4. Disahkan Presiden; jika tidak ditandatangani dalam 30 HARI → otomatis SAH jadi UU (Pasal 20 ayat 5)!"
        ],
        perppu: [
          "1. Terjadi hal ihwal kegentingan yang memaksa → Presiden menetapkan Perppu (Pasal 22 ayat 1).",
          "2. Kedudukan Perppu SETARA dengan UU (UU 12/2011 Pasal 7).",
          "3. Wajib diajukan ke DPR pada persidangan berikutnya (Pasal 22 ayat 2).",
          "4. Disetujui DPR → jadi UU. Ditolak DPR → WAJIB DICABUT (Pasal 22 ayat 3)!"
        ]
      };
      var mode = "uu", step = 0;
      var c = mkCard("skdRuuLab", "Simulator Alur UU (Pasal 20) vs Perppu (Pasal 22)", "Klik langkah demi langkah untuk membedakan jalur UU normal vs Perppu darurat:");
      c.innerHTML +=
        '<div class="skd-lab-ctrl">' +
          '<button type="button" class="skd-lab-b is-on" data-rm="uu">📜 Jalur UU Normal (Ps. 20)</button>' +
          '<button type="button" class="skd-lab-b" data-rm="perppu">⚡ Jalur Perppu (Ps. 22)</button>' +
        '</div>' +
        '<div class="skd-ix-box" id="skdRuuTx"></div>' +
        '<div class="skd-lab-ctrl"><button type="button" class="skd-lab-b" id="skdRuuPrv">← Sebelumnya</button><button type="button" class="skd-lab-b is-on" id="skdRuuNxt">Langkah Berikut →</button></div>';
      mat.appendChild(c);
      function draw() {
        var f = FLOWS[mode];
        c.querySelectorAll("[data-rm]").forEach(function (b) { b.classList.toggle("is-on", b.dataset.rm === mode); });
        c.querySelector("#skdRuuTx").innerHTML =
          '<div style="font-size:11.5px;font-weight:800;color:#64748B;margin-bottom:4px">LANGKAH ' + (step + 1) + " DARI " + f.length + "</div>" +
          '<div style="font-size:14px;font-weight:700">' + esc(f[step]) + "</div>";
      }
      c.addEventListener("click", function (e) {
        var b = e.target.closest("[data-rm]");
        if (b) { mode = b.dataset.rm; step = 0; draw(); return; }
        if (e.target.closest("#skdRuuNxt")) { step = (step + 1) % FLOWS[mode].length; draw(); }
        if (e.target.closest("#skdRuuPrv")) { step = (step - 1 + FLOWS[mode].length) % FLOWS[mode].length; draw(); }
      });
      draw();
    }

    /* ======================================================================
       #13 PETA AMANDEMEN UUD 1945 I–IV SLIDER (pilar -> UUD)
       ====================================================================== */
    function mountAmandLab(mat) {
      if (!mat || document.getElementById("skdAmandLab")) return;
      if (curLesId() && curLesId() !== "pilar") return;
      if (!/UUD/i.test(subTitle(mat))) return;
      var AM = [
        { t: "Amandemen I (19 Okt 1999)", d: "Membatasi kekuasaan Presiden: maksimal 2 periode (Pasal 7), hak legislasi beralih ke DPR (Pasal 20), Presiden tidak bisa semena-mena bikin UU." },
        { t: "Amandemen II (18 Agt 2000)", d: "Lahir Otonomi Daerah (Pasal 18, 18A, 18B), bab HAM lengkap (Pasal 28A–28J), wilayah negara kepulauan Nusantara (Pasal 25A), serta TNI/Polri (Pasal 30)." },
        { t: "Amandemen III (9 Nov 2001)", d: "Indonesia negara hukum (Pasal 1 ayat 3), Presiden dipilih langsung rakyat (Pasal 6A), lahir lembaga baru: <b>MK (24C), KY (24B), dan DPD (22C)</b>!" },
        { t: "Amandemen IV (10 Agt 2002)", d: "DPA dihapus, anggaran pendidikan minimal 20% APBN/APBD (Pasal 31 ayat 4), perekonomian nasional (Pasal 33), serta NKRI tidak dapat diubah (Pasal 37 ayat 5)." }
      ];
      var c = mkCard("skdAmandLab", "Peta Amandemen UUD 1945 (I → IV) Interaktif", "Geser slider atau klik tahun untuk melihat perubahan kunci di tiap amandemen:");
      c.innerHTML +=
        '<input type="range" class="skd-tl-range" id="skdAmRng" min="0" max="3" value="2" aria-label="Amandemen UUD">' +
        '<div class="skd-lab-ctrl">' + AM.map(function (x, i) { return '<button type="button" class="skd-lab-b' + (i === 2 ? " is-on" : "") + '" data-ai="' + i + '">' + ["I (1999)", "II (2000)", "III (2001)", "IV (2002)"][i] + "</button>"; }).join("") + "</div>" +
        '<div class="skd-ix-box" id="skdAmTx"></div>';
      mat.appendChild(c);
      var rng = c.querySelector("#skdAmRng");
      function setA(i) {
        rng.value = String(i);
        c.querySelectorAll("[data-ai]").forEach(function (b) { b.classList.toggle("is-on", +b.dataset.ai === i); });
        c.querySelector("#skdAmTx").innerHTML = "<b>" + AM[i].t + ":</b> " + AM[i].d;
      }
      rng.oninput = function () { setA(+rng.value); };
      c.addEventListener("click", function (e) { var b = e.target.closest("[data-ai]"); if (b) setA(+b.dataset.ai); });
      setA(2);
    }

    /* ======================================================================
       #12 MESIN KLASIFIKASI 7 TIPIKOR (int -> Integritas)
       ====================================================================== */
    function mountTipikorLab(mat) {
      if (!mat || document.getElementById("skdTipikorLab")) return;
      if (curLesId() && curLesId() !== "int") return;
      var CASES = [
        {
          q: "Kontraktor kasih Rp50 juta di awal supaya menang lelang proyek.",
          ans: "Suap",
          why: "Ada kesepakatan timbal balik (meeting of minds) di awal = Suap.",
          leftLbl: "Kontraktor",
          rightLbl: "Pejabat",
          bubble: "Menangin lelang ya!",
          prop: '<g class="stk-prop"><rect x="172" y="58" width="76" height="36" rx="7" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/><text x="210" y="80" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400E">Rp50 jt ⇄</text></g>'
        },
        {
          q: "Vendor kirim parsel mahal ke rumah pejabat tanpa janji apa-apa, tidak dilapor 30 hari kerja.",
          ans: "Gratifikasi",
          why: "Pemberian terkait jabatan tanpa deal awal + tidak lapor KPK ≤ 30 hari kerja = Gratifikasi.",
          leftLbl: "Vendor",
          rightLbl: "Pejabat",
          bubble: "Hadiah aja kok...",
          prop: '<g class="stk-prop"><rect x="186" y="56" width="48" height="42" rx="7" fill="#FEE2E2" stroke="#DC2626" stroke-width="2"/><path d="M210 56v42M186 76h48" stroke="#DC2626" stroke-width="2.5"/><text x="210" y="114" text-anchor="middle" font-size="10.5" font-weight="800" fill="#B91C1C">30 hari KPK?</text></g>'
        },
        {
          q: "Oknum loket memaksa warga bayar Rp200 ribu agar KTP mau diproses.",
          ans: "Pemerasan",
          why: "Inisiatif paksaan datang dari pejabat/petugas = Pemerasan.",
          leftLbl: "Oknum",
          rightLbl: "Warga",
          bubble: "Bayar 200rb dulu!",
          prop: '<g class="stk-prop"><rect x="176" y="58" width="68" height="34" rx="7" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/><text x="210" y="79" text-anchor="middle" font-size="11" font-weight="800" fill="#1D4ED8">KTP Ditahan</text></g>'
        },
        {
          q: "Pejabat pengadaan diam-diam ikut jadi pemilik perusahaan pemenang tender.",
          ans: "Benturan Kepentingan",
          why: "Turut serta dalam pengadaan yang diurusnya sendiri = Benturan Kepentingan.",
          leftLbl: "Pejabat",
          rightLbl: "PT Sendiri",
          bubble: "Menangin PT-ku!",
          prop: '<g class="stk-prop"><rect x="170" y="58" width="80" height="36" rx="7" fill="#F3E8FF" stroke="#7C3AED" stroke-width="2"/><text x="210" y="80" text-anchor="middle" font-size="11" font-weight="800" fill="#5B21B6">Tender Sendiri</text></g>'
        }
      ];
      var idx = 0, score = 0, answered = false;
      var c = mkCard("skdTipikorLab", "Mini-Game Stikman: Klasifikasi UU Tipikor", "Amati adegan stikman & baca kasusnya, lalu klik kategori Tipikor yang tepat!");
      c.innerHTML +=
        '<div class="stk-hud"><span id="skdTpStep">Kasus 1/4</span><span class="stk-dots" id="skdTpDots"></span><span class="stk-score" id="skdTpScore">Skor: 0/4</span></div>' +
        '<div class="stk-stage" id="skdTpStage" aria-hidden="true"></div>' +
        '<div class="skd-ix-box" id="skdTpQ" style="font-weight:700;text-align:center;margin-bottom:10px"></div>' +
        '<div class="skd-lab-ctrl" id="skdTpBtns">' +
          ["Suap", "Gratifikasi", "Pemerasan", "Benturan Kepentingan"].map(function (k) { return '<button type="button" class="skd-lab-b" data-tk="' + k + '">' + k + "</button>"; }).join("") +
        '</div>' +
        '<div class="skd-ix-box" id="skdTpFb" style="text-align:center">Pilih jenis Tipikor di atas untuk menggerakkan stikman!</div>';
      mat.appendChild(c);

      function renderStage(it, state) {
        var rCls = state === "ok" ? "stk-man is-win" : (state === "no" ? "stk-man is-lose" : "stk-man is-idle");
        var lCls = state === "ok" ? "stk-man is-caught" : "stk-man is-idle";
        var badge = state === "ok"
          ? '<g class="stk-badge"><rect x="148" y="10" width="124" height="24" rx="12" fill="#16A34A"/><text x="210" y="26" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">✓ TEPAT! SAH!</text></g>'
          : state === "no"
          ? '<g class="stk-badge"><rect x="154" y="10" width="112" height="24" rx="12" fill="#DC2626"/><text x="210" y="26" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">✕ KELIRU!</text></g>'
          : '<g><rect x="132" y="10" width="156" height="24" rx="12" fill="#0F294A"/><text x="210" y="26" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">"' + esc(it.bubble) + '"</text></g>';
        var rArms = state === "ok"
          ? '<path d="M325 76 L300 52 M325 76 L350 52" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>'
          : state === "no"
          ? '<path d="M325 76 L308 62 M325 76 L342 62" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>'
          : '<path d="M325 76 L296 80 M325 76 L344 92" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>';
        var rFace = state === "ok"
          ? '<path d="M319 56 Q325 63 331 56" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'
          : state === "no"
          ? '<path d="M319 61 Q325 56 331 61" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'
          : '<circle cx="321" cy="54" r="1.7" fill="currentColor"/><circle cx="329" cy="54" r="1.7" fill="currentColor"/>';
        return '<svg viewBox="0 0 420 152" class="stk-svg' + (state === "no" ? " is-shake" : "") + '">' +
          '<line x1="24" y1="132" x2="396" y2="132" stroke="currentColor" stroke-opacity=".18" stroke-width="2" stroke-linecap="round"/>' +
          badge +
          '<g class="' + lCls + '">' +
            '<circle cx="95" cy="54" r="13" fill="none" stroke="currentColor" stroke-width="3"/>' +
            '<circle cx="91" cy="52" r="1.7" fill="currentColor"/><circle cx="99" cy="52" r="1.7" fill="currentColor"/>' +
            '<path d="M95 67 V104 M95 76 L128 74 M95 76 L76 92 M95 104 L82 130 M95 104 L108 130" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>' +
            '<text x="95" y="147" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor" opacity=".75">' + esc(it.leftLbl) + '</text>' +
          '</g>' +
          it.prop +
          '<g class="' + rCls + '">' +
            '<circle cx="325" cy="54" r="13" fill="none" stroke="currentColor" stroke-width="3"/>' +
            rFace +
            '<path d="M325 67 V104 M325 104 L312 130 M325 104 L338 130" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>' +
            rArms +
            '<text x="325" y="147" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor" opacity=".75">' + esc(it.rightLbl) + '</text>' +
          '</g>' +
        '</svg>';
      }

      function draw() {
        answered = false;
        var it = CASES[idx];
        c.querySelector("#skdTpStep").textContent = "Kasus " + (idx + 1) + "/" + CASES.length;
        c.querySelector("#skdTpScore").textContent = "Skor: " + score + "/" + CASES.length;
        c.querySelector("#skdTpDots").innerHTML = CASES.map(function (_, i) {
          return '<i class="' + (i < idx ? "is-done" : (i === idx ? "is-now" : "")) + '"></i>';
        }).join("");
        c.querySelector("#skdTpStage").innerHTML = renderStage(it, "idle");
        c.querySelector("#skdTpQ").textContent = it.q;
        c.querySelectorAll("[data-tk]").forEach(function (b) {
          b.disabled = false;
          b.classList.remove("is-on", "is-ok", "is-no");
        });
        c.querySelector("#skdTpFb").textContent = "Pilih jenis Tipikor di atas untuk menggerakkan stikman!";
      }

      c.addEventListener("click", function (e) {
        var b = e.target.closest("[data-tk]");
        if (!b || answered) return;
        answered = true;
        var it = CASES[idx], ok = b.dataset.tk === it.ans;
        if (ok) score++;
        c.querySelector("#skdTpScore").textContent = "Skor: " + score + "/" + CASES.length;
        c.querySelector("#skdTpStage").innerHTML = renderStage(it, ok ? "ok" : "no");
        c.querySelectorAll("[data-tk]").forEach(function (x) {
          x.disabled = true;
          if (x.dataset.tk === it.ans) x.classList.add("is-ok");
          else if (x === b && !ok) x.classList.add("is-no");
        });
        var isLast = idx >= CASES.length - 1;
        c.querySelector("#skdTpFb").innerHTML =
          (ok ? '<b style="color:#065F46">✓ Tepat!</b> ' : '<b style="color:#DC2626">✕ Kurang tepat!</b> Jawaban: <b>' + it.ans + "</b>. ") +
          esc(it.why) +
          ' <button type="button" class="skd-lab-b is-on" id="skdTpNxt" style="margin-left:6px">' + (isLast ? "Lihat Skor Akhir" : "Kasus Berikut →") + "</button>";
        c.querySelector("#skdTpNxt").onclick = function () {
          if (isLast) {
            var gelar = score === CASES.length ? "Sempurna! Detektif Anti-Korupsi Pro!" : (score >= 3 ? "Mantap! Tinggal sedikit lagi sempurna!" : "Yuk main lagi biar makin hafal bedanya!");
            c.querySelector("#skdTpStage").innerHTML = renderStage(it, "ok");
            c.querySelector("#skdTpQ").innerHTML = "Selesai! Skor akhir kamu: <b>" + score + "/" + CASES.length + "</b> · " + gelar;
            c.querySelector("#skdTpFb").innerHTML = '<button type="button" class="skd-lab-b is-on" id="skdTpReplay">Main Lagi ↻</button>';
            c.querySelector("#skdTpReplay").onclick = function () { idx = 0; score = 0; draw(); };
          } else {
            idx++;
            draw();
          }
        };
      });
      draw();
    }

    /* ======================================================================
       #14 LAB PEMBEDA 6 URUSAN ABSOLUT vs KONKUREN (pilar -> NKRI)
       ====================================================================== */
    function mountUrusanLab(mat) {
      if (!mat || document.getElementById("skdUrusanLab")) return;
      if (curLesId() && curLesId() !== "pilar") return;
      if (!/NKRI|Negara Kesatuan/i.test(subTitle(mat))) return;
      var ITEMS = [
        { t: "Moneter & Fiskal Nasional", a: "abs" }, { t: "Pendidikan & Kesehatan", a: "kon" },
        { t: "Agama & Yustisi", a: "abs" }, { t: "Pariwisata & Pertanian", a: "kon" },
        { t: "Politik Luar Negeri & Pertahanan", a: "abs" }, { t: "Pekerjaan Umum & Tata Ruang", a: "kon" }
      ];
      var i = 0;
      var c = mkCard("skdUrusanLab", "Lab 6 Urusan Absolut Pusat vs Konkuren (UU 23/2014)", "Ingat rumus <b>Po-Per-Ke-Yu-Mo-A</b> (Politik LN, Pertahanan, Keamanan, Yustisi, Moneter, Agama)!");
      c.innerHTML +=
        '<div class="skd-ix-box" id="skdUrQ" style="text-align:center;font-size:15px;font-weight:800;margin-bottom:8px"></div>' +
        '<div class="skd-lab-ctrl"><button type="button" class="skd-lab-b" data-ur="abs">🏛️ Absolut Pusat</button><button type="button" class="skd-lab-b" data-ur="kon">🏘️ Konkuren (Pusat+Daerah)</button></div>' +
        '<div class="skd-ix-box" id="skdUrFb" style="text-align:center">Masukkan urusan di atas ke kotak yang benar!</div>';
      mat.appendChild(c);
      function draw() { c.querySelector("#skdUrQ").textContent = ITEMS[i % ITEMS.length].t; }
      c.addEventListener("click", function (e) {
        var b = e.target.closest("[data-ur]");
        if (!b) return;
        var it = ITEMS[i % ITEMS.length], ok = b.dataset.ur === it.a;
        c.querySelector("#skdUrFb").innerHTML = (ok ? '<b style="color:#065F46">✓ Benar!</b> ' : '<b style="color:#DC2626">✕ Salah!</b> ') + esc(it.t) + " termasuk urusan <b>" + (it.a === "abs" ? "ABSOLUT PUSAT (Po-Per-Ke-Yu-Mo-A)" : "KONKUREN (dibagi pusat & daerah)") + "</b>.";
        i++; draw();
      });
      draw();
    }

    /* ======================================================================
       #15 DUEL MANA SILA KE-2 vs SILA KE-5 (pilar -> Pancasila)
       ====================================================================== */
    function mountSila25Lab(mat) {
      if (!mat || document.getElementById("skdSila25Lab")) return;
      if (curLesId() && curLesId() !== "pilar") return;
      if (!/Pancasila/i.test(subTitle(mat))) return;
      var Q = [
        { q: "Mengirim tim medis & donor darah untuk korban gempa bumi.", a: 2, w: "Fokus nyawa, empati, dan martabat manusia = Sila ke-2!" },
        { q: "Menyalurkan subsidi listrik & bansos tepat sasaran untuk warga prasejahtera.", a: 5, w: "Fokus pemerataan kesejahteraan & keadilan ekonomi = Sila ke-5!" },
        { q: "Menolak perundungan (bullying) dan diskriminasi terhadap sesama teman.", a: 2, w: "Fokus pengakuan harkat & hak asasi manusia = Sila ke-2!" },
        { q: "Tidak bergaya hidup mewah (hedon) dan menghargai hasil karya orang lain.", a: 5, w: "Butir hidup sederhana, hemat, dan adil sosial = Sila ke-5!" }
      ];
      var idx = 0;
      var c = mkCard("skdSila25Lab", "Duel Anti-Tertukar: Sila ke-2 vs Sila ke-5", "2 sila paling sering jadi jebakan TWK! Bedakan <b>Empati/HAM (Sila 2)</b> vs <b>Pemerataan/Kesejahteraan (Sila 5)</b>:");
      c.innerHTML +=
        '<div class="skd-ix-box" id="skdS25Q" style="text-align:center;font-weight:700;margin-bottom:8px"></div>' +
        '<div class="skd-lab-ctrl"><button type="button" class="skd-lab-b" data-s25="2">⛓️ Sila ke-2 (Kemanusiaan)</button><button type="button" class="skd-lab-b" data-s25="5">🌾 Sila ke-5 (Keadilan Sosial)</button></div>' +
        '<div class="skd-ix-box" id="skdS25Fb" style="text-align:center">Tebak sila yang tepat!</div>';
      mat.appendChild(c);
      function draw() { c.querySelector("#skdS25Q").textContent = Q[idx % Q.length].q; }
      c.addEventListener("click", function (e) {
        var b = e.target.closest("[data-s25]");
        if (!b) return;
        var it = Q[idx % Q.length], ok = +b.dataset.s25 === it.a;
        c.querySelector("#skdS25Fb").innerHTML = (ok ? '<b style="color:#065F46">✓ Tepat!</b> ' : '<b style="color:#DC2626">✕ Tertukar!</b> ') + esc(it.w);
        idx++; draw();
      });
      draw();
    }

    /* ======================================================================
       #16 LAB IMBUHAN KPST LULUH & AKTIF-PASIF EYD V (bhs)
       ====================================================================== */
    function mountKpstLab(mat) {
      if (!mat || document.getElementById("skdKpstLab")) return;
      if (curLesId() && curLesId() !== "bhs") return;
      var WORDS = [
        { k: "meN- + pengaruh + -i", ok: "memengaruhi", why: "Huruf <b>P</b> + vokal → LULUH jadi memengaruhi (bukan mempengaruhi)!" },
        { k: "meN- + sukses + -kan", ok: "menyukseskan", why: "Huruf <b>S</b> + vokal → LULUH jadi menyukseskan (bukan mensukseskan)!" },
        { k: "meN- + kritik", ok: "mengkritik", why: "Kluster 2 konsonan (<b>KR</b>) → TIDAK luluh! Tetap mengkritik." },
        { k: "meN- + ubah", ok: "mengubah", why: "Kata dasarnya <b>ubah</b> (bukan rubah) → mengubah (bukan merubah)!" },
        { k: "meN- + terjemah + -kan", ok: "menerjemahkan", why: "Huruf <b>T</b> + vokal → LULUH jadi menerjemahkan (bukan menterjemahkan)!" }
      ];
      var c = mkCard("skdKpstLab", "Lab Imbuhan meN- (Aturan KPST Luluh EYD V)", "Ketuk kata dasar untuk melihat apakah huruf <b>K-P-S-T</b> luluh atau tetap utuh:");
      c.innerHTML +=
        '<div class="skd-lab-ctrl">' + WORDS.map(function (w, i) { return '<button type="button" class="skd-lab-b' + (i === 0 ? " is-on" : "") + '" data-kp="' + i + '">' + w.k + "</button>"; }).join("") + "</div>" +
        '<div class="skd-ix-box" id="skdKpTx" style="text-align:center"></div>';
      mat.appendChild(c);
      function show(i) {
        c.querySelectorAll("[data-kp]").forEach(function (b) { b.classList.toggle("is-on", +b.dataset.kp === i); });
        c.querySelector("#skdKpTx").innerHTML = '<div style="font-size:17px;font-weight:800;color:#065F46;margin-bottom:3px">→ ' + WORDS[i].ok + "</div><div>" + WORDS[i].why + "</div>";
      }
      c.addEventListener("click", function (e) { var b = e.target.closest("[data-kp]"); if (b) show(+b.dataset.kp); });
      show(0);
    }

    /* ======================================================================
       #17 SIMULATOR WAWASAN NUSANTARA & ASTAGATRA (bela)
       ====================================================================== */
    function mountAstaLab(mat) {
      if (!mat || document.getElementById("skdAstaLab")) return;
      if (curLesId() && curLesId() !== "bela") return;
      var GATRA = [
        { k: "Geografi (Tri)", d: "<b>Trigatra (Alamiah):</b> Posisi silang Indonesia di antara 2 benua & 2 samudra; potensi maritim sekaligus kerawanan batas wilayah." },
        { k: "Demografi (Tri)", d: "<b>Trigatra (Alamiah):</b> Bonus demografi & sebaran penduduk; ancaman jika kualitas SDM & pemerataan timpang." },
        { k: "SKA (Tri)", d: "<b>Trigatra (Alamiah):</b> Sumber Kekayaan Alam (Pasal 33 UUD 1945) dikelola untuk sebesar-besar kemakmuran rakyat." },
        { k: "Ideologi (Panca)", d: "<b>Pancagatra (Sosial):</b> Ketahanan terhadap radikalisme & ideologi transnasional yang bertentangan dengan Pancasila." },
        { k: "Politik (Panca)", d: "<b>Pancagatra (Sosial):</b> Stabilitas demokrasi, pemilu jujur, dan netralitas ASN." },
        { k: "Ekonomi (Panca)", d: "<b>Pancagatra (Sosial):</b> Kemandirian pangan, UMKM, cinta produk dalam negeri." },
        { k: "Sosbud (Panca)", d: "<b>Pancagatra (Sosial):</b> Kerukunan lintas suku/agama, pelestarian budaya lokal di era globalisasi." },
        { k: "Hankam (Panca)", d: "<b>Pancagatra (Sosial):</b> Sishankamrata (Pasal 30): TNI/Polri kekuatan utama, rakyat kekuatan pendukung." }
      ];
      var c = mkCard("skdAstaLab", "Roda Interaktif Astagatra (3 Trigatra + 5 Pancagatra)", "Klik tiap gatra untuk membedakan aspek <b>Alamiah (Tri)</b> vs <b>Sosial (Panca)</b>:");
      c.innerHTML +=
        '<div class="skd-lab-ctrl">' + GATRA.map(function (g, i) { return '<button type="button" class="skd-lab-b' + (i === 0 ? " is-on" : "") + '" data-ag="' + i + '">' + g.k + "</button>"; }).join("") + "</div>" +
        '<div class="skd-ix-box" id="skdAgTx"></div>';
      mat.appendChild(c);
      function show(i) {
        c.querySelectorAll("[data-ag]").forEach(function (b) { b.classList.toggle("is-on", +b.dataset.ag === i); });
        c.querySelector("#skdAgTx").innerHTML = GATRA[i].d;
      }
      c.addEventListener("click", function (e) { var b = e.target.closest("[data-ag]"); if (b) show(+b.dataset.ag); });
      show(0);
    }

    /* ======================================================================
       #20 DETEKTOR NASIONALISME vs CHAUVINISME vs ETNOSENTRISME (nas)
       ====================================================================== */
    function mountNasLabs(mat) {
      if (!mat || (curLesId() && curLesId() !== "nas")) return;
      if (document.getElementById("skdIsmeLab")) return;

      var STMTS = [
        { q: "Bangsa kita paling unggul di dunia, bangsa lain derajatnya lebih rendah!", a: "Chauvinisme", w: "Cinta tanah air yang berlebihan sampai merendahkan bangsa lain disebut Chauvinisme." },
        { q: "Adat suku saya paling benar, budaya daerah lain aneh dan tidak beradab.", a: "Etnosentrisme", w: "Menilai suku atau budaya lain dengan standar superioritas sukunya sendiri disebut Etnosentrisme." },
        { q: "Bangga membeli produk UMKM lokal sambil tetap menghormati karya bangsa lain.", a: "Nasionalisme", w: "Cinta tanah air yang terbuka dan tetap menghargai bangsa lain adalah Nasionalisme sehat." },
        { q: "Negara lain tidak pantas diajak kerja sama karena hanya bangsa kita yang layak memimpin dunia.", a: "Chauvinisme", w: "Merasa bangsa sendiri paling mulia dan menolak kesetaraan antarbangsa adalah ciri Chauvinisme." },
        { q: "Saya hanya mau memilih rekan satu daerah untuk masuk tim kerja karena budaya kami paling unggul.", a: "Etnosentrisme", w: "Menganggap kelompok/budaya daerah sendiri paling unggul hingga mendiskriminasi daerah lain adalah Etnosentrisme." },
        { q: "Menjaga kearifan lokal daerah sendiri sambil aktif belajar dan menghargai tradisi provinsi lain.", a: "Nasionalisme", w: "Menghargai keberagaman dalam bingkai persatuan tanpa merasa paling tinggi adalah wujud Nasionalisme." }
      ];
      var LABELS = ["Nasionalisme", "Chauvinisme", "Etnosentrisme"];
      var si = 0, sc = 0, locked = false;

      var c2 = document.createElement("section");
      c2.id = "skdIsmeLab";
      c2.className = "skd-isme-card";
      c2.setAttribute("aria-label", "Detektor Nasionalisme vs Chauvinisme vs Etnosentrisme");
      mat.appendChild(c2);

      function render() {
        if (si >= STMTS.length) {
          c2.innerHTML =
            '<div class="skd-isme-hd">' +
              '<div><span class="skd-isme-tag">Latihan Cepat TWK</span><h3>Detektor: Nasionalisme vs Chauvinisme vs Etnosentrisme</h3></div>' +
              '<span class="skd-isme-score is-done">Skor ' + sc + '/' + STMTS.length + '</span>' +
            '</div>' +
            '<div class="skd-isme-done">' +
              '<b>' + (sc === STMTS.length ? 'Sempurna! ' : '') + 'Kamu tepat ' + sc + ' dari ' + STMTS.length + ' kasus.</b>' +
              '<p>Ingat patokannya: Nasionalisme = cinta inklusif; Chauvinisme = mengagungkan bangsa sendiri sambil merendahkan bangsa lain; Etnosentrisme = menilai budaya/suku lain lebih rendah dari sukunya sendiri.</p>' +
              '<button type="button" class="skd-isme-next" id="skdIsReset">Ulangi 6 Kasus ↻</button>' +
            '</div>';
          c2.querySelector("#skdIsReset").onclick = function () { si = 0; sc = 0; locked = false; render(); };
          return;
        }
        var it = STMTS[si];
        var pct = Math.round(((si + 1) / STMTS.length) * 100);
        c2.innerHTML =
          '<div class="skd-isme-hd">' +
            '<div><span class="skd-isme-tag">Latihan Cepat TWK</span><h3>Detektor: Nasionalisme vs Chauvinisme vs Etnosentrisme</h3></div>' +
            '<div class="skd-isme-meta"><span>Kasus ' + (si + 1) + '/' + STMTS.length + '</span><span class="skd-isme-score">Skor ' + sc + '</span></div>' +
          '</div>' +
          '<div class="skd-isme-bar"><i style="width:' + pct + '%"></i></div>' +
          '<div class="skd-isme-quote"><span class="skd-isme-qm" aria-hidden="true">“</span><p>' + esc(it.q) + '</p></div>' +
          '<div class="skd-isme-grid">' +
            LABELS.map(function (k, idx) {
              return '<button type="button" class="skd-isme-opt" data-is="' + k + '"><span class="skd-isme-k">' + (idx + 1) + '</span><span>' + k + '</span></button>';
            }).join("") +
          '</div>' +
          '<div class="skd-isme-fb" id="skdIsFb" hidden></div>';

        c2.querySelectorAll("[data-is]").forEach(function (btn) {
          btn.onclick = function () {
            if (locked) return;
            locked = true;
            var pick = btn.dataset.is;
            var ok = pick === it.a;
            if (ok) sc++;
            c2.querySelectorAll("[data-is]").forEach(function (b) {
              b.disabled = true;
              if (b.dataset.is === it.a) b.classList.add("is-ok");
              else if (b.dataset.is === pick) b.classList.add("is-no");
              else b.classList.add("is-dim");
            });
            var scEl = c2.querySelector(".skd-isme-score");
            if (scEl) scEl.textContent = "Skor " + sc;
            var fb = c2.querySelector("#skdIsFb");
            fb.hidden = false;
            fb.className = "skd-isme-fb " + (ok ? "is-ok" : "is-no");
            fb.innerHTML =
              '<div class="skd-isme-fb-tx"><b>' + (ok ? '✓ Tepat!' : '✕ Kurang tepat · Kunci: ' + it.a) + '</b> ' + esc(it.w) + '</div>' +
              '<button type="button" class="skd-isme-next" id="skdIsNext">' + (si + 1 >= STMTS.length ? 'Lihat Ringkasan →' : 'Kasus Berikutnya →') + '</button>';
            fb.querySelector("#skdIsNext").onclick = function () {
              si++;
              locked = false;
              render();
            };
          };
        });
      }
      render();
    }

    /* ======================================================================
       #19 LAB ASAS KEWARGANEGARAAN: IUS SOLI vs IUS SANGUINIS (pilar -> Bhinneka)
       ====================================================================== */
    function mountAsasLab(mat) {
      if (!mat || document.getElementById("skdAsasLab")) return;
      if (curLesId() && curLesId() !== "pilar") return;
      if (!/Bhinneka/i.test(subTitle(mat))) return;
      var c = mkCard("skdAsasLab", "Lab Asas Kewarganegaraan (Ius Soli vs Ius Sanguinis)", "Pilih negara asal orang tua & negara tempat lahir untuk melihat status anak (Apatride / Bipatride):");
      c.innerHTML +=
        '<div class="skd-ix-grid2">' +
          '<select class="skd-ix-sel" id="skdAsOrtu" aria-label="Asas negara orang tua"><option value="soli">Orang tua dari negara IUS SOLI (tempat lahir)</option><option value="sang">Orang tua dari negara IUS SANGUINIS (keturunan)</option></select>' +
          '<select class="skd-ix-sel" id="skdAsLahir" aria-label="Asas negara tempat lahir"><option value="sang">Anak lahir di negara IUS SANGUINIS</option><option value="soli">Anak lahir di negara IUS SOLI</option></select>' +
        '</div>' +
        '<div class="skd-ix-box" id="skdAsOut" style="text-align:center"></div>';
      mat.appendChild(c);
      function upd() {
        var o = c.querySelector("#skdAsOrtu").value, l = c.querySelector("#skdAsLahir").value;
        var msg = "";
        if (o === "soli" && l === "sang") msg = '<b style="color:#DC2626;font-size:15px">APATRIDE (Tanpa Kewarganegaraan)!</b><br>Negara orang tua hanya mengakui yang lahir di sana; negara tempat lahir hanya mengakui keturunan warganya.';
        else if (o === "sang" && l === "soli") msg = '<b style="color:#065F46;font-size:15px">BIPATRIDE (Kewarganegaraan Ganda)!</b><br>Dapat dari keturunan orang tua (Ius Sanguinis) SEKALIGUS dari tempat lahir (Ius Soli).';
        else msg = '<b style="color:#102C52;font-size:15px">Kewarganegaraan Tunggal (Normal)</b><br>Hanya 1 negara yang memberikan status kewarganegaraan sesuai asasnya.';
        c.querySelector("#skdAsOut").innerHTML = msg;
      }
      c.querySelector("#skdAsOrtu").onchange = upd;
      c.querySelector("#skdAsLahir").onchange = upd;
      upd();
    }

    function tick() {
      var lesson = document.getElementById("lesson");
      if (!lesson || lesson.hidden) return;
      var mat = lesson.querySelector(".subm, .lc.materi");
      if (!mat) return;
      mountSiloBuilder(mat);
      mountKubusLab(mat);
      mountAnalogiLab(mat);
      mountAkarLab(mat);
      mountLinearLab(mat);
      mountMat3Lab(mat);
      mountRuuLab(mat);
      mountAmandLab(mat);
      mountTipikorLab(mat);
      mountUrusanLab(mat);
      mountSila25Lab(mat);
      mountKpstLab(mat);
      mountAstaLab(mat);
      mountNasLabs(mat);
      mountAsasLab(mat);
    }

    function init() {
      tick();
      window.addEventListener("skd-lesson-change", tick);
      var lsn = document.getElementById("lesson");
      if (lsn) new MutationObserver(function () { if (!lsn._t189) lsn._t189 = setTimeout(function () { lsn._t189 = 0; tick(); }, 60); }).observe(lsn, { childList: true, attributes: true, attributeFilter: ["hidden"] });
      document.addEventListener("click", function (e) { if (e.target && e.target.closest && e.target.closest("#lesson .sbx-b")) setTimeout(tick, 80); }, { passive: true });
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
    else init();
  } catch (e) {
    try { console.error("ux-tiu-twk-labs-v189", e); } catch (_) {}
  }
})();
