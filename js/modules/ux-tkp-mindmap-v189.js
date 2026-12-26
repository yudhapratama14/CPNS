/* ==========================================================================
   Saku CPNS — Interactive TKP (10) Labs & #41 Interactive SKD Mind-Map (v189)
   TKP: #21 Roleplay Chat Loket, #22 Keyword X-Ray, #23 Dilema Etika ASN,
        #24 Deteksi Hoaks & Phishing, #25 Matriks Eisenhower ASN,
        #26 Radar BerAKHLAK Personal, #27 Speed-Filter 15 Detik,
        #28 Mediasi Konflik Budaya, #29 Ubah Kalimat Jadi Skor 5,
        #30 Duel Aspek TKP
   + #41 Peta Keterkaitan Materi (Interactive Mind-Map SKD)
   ========================================================================== */
(function () {
  "use strict";
  try {
    function esc(s) { return String(s || "").replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
    function curLesId() { return (window.__les && window.__les.id) || ""; }
    function mkCard(id, title, sub) {
      var c = document.createElement("div");
      c.id = id;
      c.className = "skd-buku-card skd-ix-wrap";
      c.innerHTML = '<div class="bk-hd"><b>' + title + "</b></div>" + (sub ? '<p class="skd-ix-sub">' + sub + "</p>" : "");
      return c;
    }

    /* ======================================================================
       #21 ROLEPLAY CHAT LAYANAN PUBLIK + #22 KEYWORD X-RAY (pel)
       ====================================================================== */
    function mountPelLabs(mat) {
      if (!mat || (curLesId() && curLesId() !== "pel")) return;

      /* #21 Roleplay Chat Loket / WA Layanan */
      if (!document.getElementById("skdChatPelLab")) {
        var TURNS = [
          {
            w: "Pak/Bu, antrean sudah 40 menit belum jalan! Sistemnya error terus, gimana sih pelayanannya?!",
            ops: [
              { t: "Tenang Pak, mohon maaf atas ketidaknyamanannya. Silakan duduk dulu, saya cek status antrean Bapak & kabari estimasi waktunya ya.", sc: 5, fb: "Skor 5! Empati + menenangkan + solusi konkret & estimasi." },
              { t: "Mohon maaf Pak, memang server dari pusat lagi gangguan jadi harap sabar menunggu ya.", sc: 3, fb: "Skor 3! Terlalu pasif & melempar tanggung jawab ke server pusat." },
              { t: "Bapak jangan marah-marah di sini, yang lain juga menunggu kok.", sc: 1, fb: "Skor 1! Defensif & memicu eskalasi emosi warga." }
            ]
          },
          {
            w: "Tapi saya buru-buru mau kerja, berkas saya cuma kurang 1 fotokopi KK saja nih!",
            ops: [
              { t: "Saya cek dulu apakah data KK Bapak sudah terhubung di sistem Dukcapil digital kami; kalau belum, Bapak bisa fotokopi di koperasi sebelah tanpa perlu ambil antrean baru.", sc: 5, fb: "Skor 5! Solutif, cek integrasi digital, dan tidak menyulitkan warga!" },
              { t: "Aturan tetap aturan Pak, silakan fotokopi dulu lalu ambil nomor antrean dari awal lagi.", sc: 2, fb: "Skor 2! Kaku birokratis tanpa solusi yang memudahkan." }
            ]
          }
        ];
        var ti = 0, tot = 0, log = [{ who: "w", tx: TURNS[0].w }];
        var c1 = mkCard("skdChatPelLab", "Roleplay Chat Loket Layanan Publik (Skor 1–5)", "Pilih balasan terbaik sebagai ASN berorientasi pelayanan:");
        c1.innerHTML += '<div class="skd-chat-log" id="skdCpLog"></div><div id="skdCpOps" style="display:grid;gap:7px"></div><div class="skd-ix-box" id="skdCpFb" style="margin-top:8px;text-align:center">Skor Kepuasan Warga: <b>0/10</b></div>';
        mat.appendChild(c1);

        function drawC() {
          c1.querySelector("#skdCpLog").innerHTML = log.map(function (m) {
            return '<div class="skd-bub ' + (m.who === "w" ? "is-warga" : "is-asn") + '">' + esc(m.tx) + "</div>";
          }).join("");
          var box = c1.querySelector("#skdCpOps");
          if (ti >= TURNS.length) {
            box.innerHTML = '<button type="button" class="skd-lab-b is-on" id="skdCpRst" style="justify-self:center">↻ Ulangi Roleplay</button>';
            box.querySelector("#skdCpRst").onclick = function () { ti = 0; tot = 0; log = [{ who: "w", tx: TURNS[0].w }]; c1.querySelector("#skdCpFb").innerHTML = "Skor Kepuasan Warga: <b>0/10</b>"; drawC(); };
            return;
          }
          box.innerHTML = TURNS[ti].ops.map(function (o, i) {
            return '<button type="button" class="skd-ix-opt" data-co="' + i + '">' + esc(o.t) + "</button>";
          }).join("");
          box.querySelectorAll("[data-co]").forEach(function (b) {
            b.onclick = function () {
              var o = TURNS[ti].ops[+b.dataset.co];
              tot += o.sc;
              log.push({ who: "a", tx: o.t });
              ti++;
              if (ti < TURNS.length) log.push({ who: "w", tx: TURNS[ti].w });
              c1.querySelector("#skdCpFb").innerHTML = "<b>" + esc(o.fb) + "</b> · Total Skor: <b>" + tot + "/10</b>";
              drawC();
            };
          });
        }
        drawC();
      }

      /* #22 TKP Keyword X-Ray Highlighter */
      if (!document.getElementById("skdTkpXrayLab")) {
        var XR = [
          { asp: "Pelayanan Publik", html: 'Seorang <span class="skd-xr-k">warga lansia</span> datang ke <span class="skd-xr-k">loket pengaduan</span> karena <span class="skd-xr-k">berkas layanan</span> miliknya terlambat diproses.' },
          { asp: "Jejaring Kerja", html: 'Tim lu diminta <span class="skd-xr-k">berkolaborasi lintas dinas</span> untuk menyamakan data, namun <span class="skd-xr-k">mitra unit lain</span> lambat merespons.' },
          { asp: "Anti-Radikalisme", html: 'Rekan kerja mengirim <span class="skd-xr-k">konten intoleran</span> di grup kantor yang <span class="skd-xr-k">merendahkan kelompok lain</span> dan menolak <span class="skd-xr-k">Pancasila</span>.' }
        ];
        var xi = 0, on = false;
        var c2 = mkCard("skdTkpXrayLab", "TKP Keyword X-Ray Highlighter", "Nyalakan X-Ray untuk melihat kata kunci penentu aspek soal TKP dalam 3 detik:");
        c2.innerHTML +=
          '<div class="skd-ix-box" id="skdXrBox" style="margin-bottom:8px"></div>' +
          '<div class="skd-lab-ctrl"><button type="button" class="skd-lab-b is-on" id="skdXrTog">🔍 Nyalakan X-Ray</button><button type="button" class="skd-lab-b" id="skdXrNxt">Ganti Contoh →</button></div>';
        mat.appendChild(c2);
        function drawX() {
          var it = XR[xi % XR.length];
          var bx = c2.querySelector("#skdXrBox");
          bx.classList.toggle("is-xray", on);
          bx.innerHTML = it.html + (on ? '<div style="margin-top:6px;font-size:12px;font-weight:800;color:#065F46">→ Aspek Terdeteksi: ' + it.asp + " (cari opsi paling solutif sesuai aspek ini!)</div>" : "");
          c2.querySelector("#skdXrTog").textContent = on ? "🔍 Matikan X-Ray" : "🔍 Nyalakan X-Ray";
        }
        c2.addEventListener("click", function (e) {
          if (e.target.closest("#skdXrTog")) { on = !on; drawX(); }
          else if (e.target.closest("#skdXrNxt")) { xi++; on = true; drawX(); }
        });
        drawX();
      }
    }

    /* ======================================================================
       #23 DILEMA ETIKA ASN + #25 MATRIKS EISENHOWER ASN (prof)
       ====================================================================== */
    function mountProfLabs(mat) {
      if (!mat || (curLesId() && curLesId() !== "prof")) return;

      /* #23 Simulator Dilema Etika ASN (Konflik Kepentingan) */
      if (!document.getElementById("skdEtikaLab")) {
        var c1 = mkCard("skdEtikaLab", "Simulator Dilema Etika ASN (UU 20/2023 & BerAKHLAK)", "Atasan meminta lu meloloskan berkas proyek milik kerabatnya yang kurang lengkap. Keputusan lu?");
        c1.innerHTML +=
          '<div style="display:grid;gap:7px">' +
            '<button type="button" class="skd-ix-opt" data-et="5">A. Sampaikan sopan &amp; objektif kekurangan berkas sesuai SOP, serta minta kerabat melengkapi seperti peserta lain.</button>' +
            '<button type="button" class="skd-ix-opt" data-et="3">B. Diam saja dan serahkan berkas tersebut ke rekan lain agar tidak berhadapan langsung dengan atasan.</button>' +
            '<button type="button" class="skd-ix-opt" data-et="1">C. Loloskan saja demi menjaga hubungan baik dan loyalitas kepada atasan.</button>' +
          '</div><div class="skd-ix-box" id="skdEtFb" style="margin-top:8px;text-align:center">Pilih keputusan di atas untuk melihat dampaknya!</div>';
        mat.appendChild(c1);
        c1.addEventListener("click", function (e) {
          var b = e.target.closest("[data-et]");
          if (!b) return;
          var sc = +b.dataset.et;
          c1.querySelectorAll("[data-et]").forEach(function (x) { x.classList.remove("is-ok", "is-bad"); });
          b.classList.add(sc === 5 ? "is-ok" : "is-bad");
          c1.querySelector("#skdEtFb").innerHTML = sc === 5
            ? '<b style="color:#065F46">★ Skor 5 (Akuntabel &amp; Loyal pada Aturan)!</b> Loyalitas ASN adalah pada Pancasila, UUD, &amp; aturan, bukan perintah yang melanggar SOP.'
            : (sc === 3 ? '<b style="color:#B45309">▲ Skor 3 (Menghindar)!</b> Melempar masalah ke rekan tidak menyelesaikan pelanggaran prosedur.' : '<b style="color:#DC2626">✕ Skor 1 (Pelanggaran Integritas)!</b> Memenuhi permintaan nepotisme melanggar UU ASN &amp; berisiko pidana.');
        });
      }

      /* #25 Matriks Prioritas Eisenhower ASN */
      if (!document.getElementById("skdEisenLab")) {
        var TASKS = [
          { t: "Laporan kinerja mendesak deadline pukul 15.00 hari ini", ans: "do", why: "Penting + Mendesak → Kerjakan SEKARANG!" },
          { t: "Menyusun rencana pelatihan peningkatan kompetensi bulan depan", ans: "plan", why: "Penting + Tidak Mendesak → Jadwalkan!" },
          { t: "Permintaan rekap data rutin yang bisa dikerjakan staf junior", ans: "del", why: "Mendesak + Rutin → Delegasikan dengan arahan jelas!" },
          { t: "Obrolan grup tidak terkait pekerjaan saat jam pelayanan", ans: "drop", why: "Tidak Penting + Tidak Mendesak → Abaikan / Tunda di luar jam kerja!" }
        ];
        var ti = 0;
        var c2 = mkCard("skdEisenLab", "Matriks Prioritas Eisenhower ASN (Manajemen Tugas)", "Tentukan kuadran prioritas untuk tugas yang masuk di jam kerja:");
        c2.innerHTML +=
          '<div class="skd-ix-box" id="skdEiQ" style="text-align:center;font-weight:700;margin-bottom:8px"></div>' +
          '<div class="skd-ix-grid2">' +
            '<button type="button" class="skd-lab-b" data-ei="do">Penting &amp; Mendesak (Kerjakan!)</button>' +
            '<button type="button" class="skd-lab-b" data-ei="plan">📅 Penting, Tak Mendesak (Jadwalkan)</button>' +
            '<button type="button" class="skd-lab-b" data-ei="del">🤝 Mendesak, Rutin (Delegasikan)</button>' +
            '<button type="button" class="skd-lab-b" data-ei="drop">🚫 Tidak Penting (Tunda/Abaikan)</button>' +
          '</div><div class="skd-ix-box" id="skdEiFb" style="text-align:center">Pilih kuadran yang tepat!</div>';
        mat.appendChild(c2);
        function drawE() { c2.querySelector("#skdEiQ").textContent = "Tugas " + ((ti % TASKS.length) + 1) + "/4: " + TASKS[ti % TASKS.length].t; }
        c2.addEventListener("click", function (e) {
          var b = e.target.closest("[data-ei]");
          if (!b) return;
          var it = TASKS[ti % TASKS.length], ok = b.dataset.ei === it.ans;
          c2.querySelector("#skdEiFb").innerHTML = (ok ? '<b style="color:#065F46">✓ Tepat!</b> ' : '<b style="color:#DC2626">✕ Kurang pas!</b> ') + esc(it.why);
          ti++; drawE();
        });
        drawE();
      }
    }

    /* ======================================================================
       #24 LAB DETEKSI HOAKS & PHISHING ASN (tik)
       ====================================================================== */
    function mountTikLab(mat) {
      if (!mat || document.getElementById("skdPhishLab")) return;
      if (curLesId() && curLesId() !== "tik") return;
      var found = {};
      var c = mkCard("skdPhishLab", "Lab Inspeksi Phishing & Hoaks ASN (Cari 3 Red Flag!)", "Ketuk <b>3 bagian mencurigakan</b> di pesan WA palsu di bawah ini:");
      c.innerHTML +=
        '<div class="skd-ix-box" style="background:#FFFBEB;border-color:#F59E0B;margin-bottom:8px;line-height:1.8">' +
          '<b>Dari:</b> <span class="skd-ph-flag" data-pf="1">admin-bkn-resmi99@gmail.com</span><br>' +
          '"Selamat! Anda lolos verifikasi tunjangan ASN. <span class="skd-ph-flag" data-pf="2">WAJIB klik dalam 10 menit atau NIP dibekukan!</span> Unduh formulir di <span class="skd-ph-flag" data-pf="3">SK_Tunjangan_2026.apk</span> sekarang!"' +
        '</div>' +
        '<div class="skd-ix-box" id="skdPhFb" style="text-align:center">Red flag ditemukan: <b>0/3</b>: klik teks mencurigakan di kotak atas!</div>';
      mat.appendChild(c);
      c.addEventListener("click", function (e) {
        var f = e.target.closest("[data-pf]");
        if (!f) return;
        found[f.dataset.pf] = true;
        f.classList.add("is-found");
        var n = Object.keys(found).length;
        var notes = {
          "1": "Domain palsu! Instansi pemerintah pakai domain <b>.go.id</b>, bukan @gmail.com.",
          "2": "Tekanan urgensi palsu ('10 menit dibekukan') ciri khas social engineering!",
          "3": "File <b>.apk</b> dari chat WA = malware pencuri OTP & data!"
        };
        c.querySelector("#skdPhFb").innerHTML = (n === 3 ? '<b style="color:#065F46">★ 3/3 Semua Red Flag Terbongkar!</b> ' : "<b>(" + n + "/3)</b> ") + notes[f.dataset.pf];
      });
    }

    /* ======================================================================
       #26 RADAR BERAKHLAK PERSONAL + #29 UBAH KALIMAT JADI SKOR 5 (jej)
       ====================================================================== */
    function mountJejLabs(mat) {
      if (!mat || (curLesId() && curLesId() !== "jej")) return;

      /* #26 Radar BerAKHLAK Personal (Live SVG Spider Chart) */
      if (!document.getElementById("skdRadarLab")) {
        var VALS = ["Pelayanan", "Akuntabel", "Kompeten", "Harmonis", "Loyal", "Adaptif", "Kolaboratif"];
        var scores = [4, 4, 3, 4, 5, 3, 4];
        var c1 = mkCard("skdRadarLab", "Radar BerAKHLAK Personal (7 Core Values ASN)", "Klik nilai di bawah untuk menaikkan level latihanmu dan lihat grafik radar berubah live:");
        c1.innerHTML +=
          '<div class="bk-svg" id="skdRadSvg"></div>' +
          '<div class="skd-lab-ctrl">' + VALS.map(function (v, i) { return '<button type="button" class="skd-lab-b" data-rv="' + i + '">' + v + ": " + scores[i] + "</button>"; }).join("") + "</div>";
        mat.appendChild(c1);
        function drawR() {
          var cx = 150, cy = 96, R = 68, pts = [], lbls = "";
          for (var i = 0; i < 7; i++) {
            var ang = (-Math.PI / 2) + (i * 2 * Math.PI / 7);
            var r = (scores[i] / 5) * R;
            pts.push((cx + r * Math.cos(ang)).toFixed(1) + "," + (cy + r * Math.sin(ang)).toFixed(1));
            var lx = cx + (R + 18) * Math.cos(ang), ly = cy + (R + 15) * Math.sin(ang);
            lbls += '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + R * Math.cos(ang)).toFixed(1) + '" y2="' + (cy + R * Math.sin(ang)).toFixed(1) + '" stroke="#CBD5E1" stroke-width="1"/>';
            lbls += '<text x="' + lx.toFixed(1) + '" y="' + (ly + 3).toFixed(1) + '" text-anchor="middle" font-size="10" font-weight="700" fill="#102C52">' + VALS[i] + "</text>";
          }
          c1.querySelector("#skdRadSvg").innerHTML =
            '<svg viewBox="0 0 300 192" width="300" height="192" style="max-width:100%;display:block;margin:0 auto" role="img" aria-label="Grafik Radar 7 Nilai BerAKHLAK">' +
            '<circle cx="150" cy="96" r="68" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.2"/>' +
            '<circle cx="150" cy="96" r="42" fill="none" stroke="#E2E8F0" stroke-dasharray="3 3"/>' +
            lbls +
            '<polygon points="' + pts.join(" ") + '" fill="rgba(16,185,129,.28)" stroke="#059669" stroke-width="2.2"/>' +
            "</svg>";
          c1.querySelectorAll("[data-rv]").forEach(function (b) { var i = +b.dataset.rv; b.textContent = VALS[i] + ": " + scores[i]; });
        }
        c1.addEventListener("click", function (e) {
          var b = e.target.closest("[data-rv]");
          if (!b) return;
          var i = +b.dataset.rv;
          scores[i] = scores[i] >= 5 ? 2 : scores[i] + 1;
          drawR();
        });
        drawR();
      }

      /* #29 TKP "Ubah Kalimat Jadi Skor 5" */
      if (!document.getElementById("skdUpgrade5Lab")) {
        var added = {};
        var CHIPS = [
          { id: "pro", lbl: "+ Proaktif jemput bola", tx: "segera menghubungi unit terkait dengan ramah" },
          { id: "sol", lbl: "+ Tawarkan solusi konkret", tx: "menawarkan template bantu bersama" },
          { id: "jad", lbl: "+ Sepakati jadwal jelas", tx: "menyepakati jadwal serah-terima yang realistis" }
        ];
        var c2 = mkCard("skdUpgrade5Lab", "Ubah Kalimat Skor 3 → Skor 5 (Tap Chip Ajaib!)", "Kalimat awal (Skor 3): <i>\"Saya menunggu unit lain mengirim data sambil mengirim pengingat.\"</i>");
        c2.innerHTML +=
          '<div class="skd-lab-ctrl">' + CHIPS.map(function (ch) { return '<button type="button" class="skd-lab-b" data-up="' + ch.id + '">' + ch.lbl + "</button>"; }).join("") + "</div>" +
          '<div class="skd-ix-box" id="skdUpOut">Ketuk 3 chip di atas untuk meng-upgrade kalimat jadi <b>Skor 5!</b></div>';
        mat.appendChild(c2);
        c2.addEventListener("click", function (e) {
          var b = e.target.closest("[data-up]");
          if (!b) return;
          var id = b.dataset.up;
          added[id] = !added[id];
          b.classList.toggle("is-on", !!added[id]);
          var active = CHIPS.filter(function (x) { return added[x.id]; }).map(function (x) { return x.tx; });
          var sc = 3 + (active.length === 3 ? 2 : (active.length >= 1 ? 1 : 0));
          c2.querySelector("#skdUpOut").innerHTML =
            '<div style="font-weight:800;color:' + (sc === 5 ? "#065F46" : "#102C52") + ';margin-bottom:4px">Level Kalimat Saat Ini: SKOR ' + sc + "/5</div>" +
            (active.length ? '"Saya ' + active.join(", lalu ") + ' agar target tim tercapai tepat waktu."' : '"Saya menunggu unit lain mengirim data sambil mengirim pengingat."');
        });
      }
    }

    /* ======================================================================
       #28 SIMULATOR MEDIASI KONFLIK TIM LINTAS BUDAYA (sos)
       ====================================================================== */
    function mountSosLab(mat) {
      if (!mat || document.getElementById("skdMediasiLab")) return;
      if (curLesId() && curLesId() !== "sos") return;
      var CORRECT = [
        "1. Dengarkan kedua pihak secara netral tanpa menghakimi budaya siapa pun",
        "2. Temukan titik temu & aturan komunikasi tim yang saling menghormati",
        "3. Sepakati komitmen kerja bersama demi target pelayanan publik"
      ];
      var cur = [CORRECT[2], CORRECT[0], CORRECT[1]];
      var c = mkCard("skdMediasiLab", "Simulator Mediasi Konflik Lintas Budaya (Urutkan 1→3)", "2 rekan beda daerah berselisih karena gaya komunikasi. Susun 3 langkah mediasi terbaik:");
      c.innerHTML += '<div class="skd-hk-list" id="skdMdList"></div><div class="skd-lab-ctrl"><button type="button" class="skd-lab-b is-on" id="skdMdChk">✓ Cek Urutan</button></div><div class="skd-ix-box" id="skdMdFb" style="text-align:center">Geser ↑ ↓ sampai alur mediasi tepat!</div>';
      mat.appendChild(c);
      function draw(chk) {
        c.querySelector("#skdMdList").innerHTML = cur.map(function (t, i) {
          var cls = chk ? (t === CORRECT[i] ? " is-ok" : " is-bad") : "";
          return '<div class="skd-hk-row' + cls + '"><span>' + esc(t.replace(/^\d+\.\s*/, "")) + '</span><span><button type="button" class="skd-lab-b" data-mu="' + i + '">↑</button> <button type="button" class="skd-lab-b" data-md="' + i + '">↓</button></span></div>';
        }).join("");
      }
      c.addEventListener("click", function (e) {
        var u = e.target.closest("[data-mu]"), d = e.target.closest("[data-md]");
        if (u) { var i = +u.dataset.mu; if (i > 0) { var t = cur[i - 1]; cur[i - 1] = cur[i]; cur[i] = t; draw(false); } }
        else if (d) { var j = +d.dataset.md; if (j < 2) { var t2 = cur[j + 1]; cur[j + 1] = cur[j]; cur[j] = t2; draw(false); } }
        else if (e.target.closest("#skdMdChk")) {
          var ok = cur.filter(function (x, k) { return x === CORRECT[k]; }).length === 3;
          draw(true);
          c.querySelector("#skdMdFb").innerHTML = ok ? '<b style="color:#065F46">★ 3/3 Tepat!</b> Dengar netral → Cari titik temu → Komitmen bersama!' : '<b style="color:#DC2626">Belum urut!</b> Mulai dari mendengarkan kedua pihak secara netral dulu.';
        }
      });
      draw(false);
    }

    /* ======================================================================
       #27 SPEED-FILTER 15 DETIK (BUANG 3 OPSI) + #30 DUEL ASPEK TKP (anti)
       ====================================================================== */
    function mountAntiLabs(mat) {
      if (!mat || (curLesId() && curLesId() !== "anti")) return;

      /* #27 TKP Speed-Filter: Buang 3 Opsi Terburuk Dulu! */
      if (!document.getElementById("skdFilter15Lab")) {
        var OPS = [
          { t: "Ikut menyebarkan pesan provokatif itu agar rekan lain tahu.", w: 1 },
          { t: "Membiarkan saja karena bukan urusan saya.", w: 2 },
          { t: "Langsung memaki pengirimnya di depan umum hingga ribut.", w: 2 },
          { t: "Menghapus pesan dari HP sendiri tanpa mengingatkan grup.", w: 4 },
          { t: "Verifikasi lewat kanal resmi, ingatkan rekan dengan santun, dan lapor bila melanggar kode etik ASN.", w: 5 }
        ];
        var cut = {};
        var c1 = mkCard("skdFilter15Lab", "TKP Speed-Filter: Coret 3 Opsi Lemah → Pilih Skor 5!", "Teknik pro CAT BKN: klik <b>3 opsi terburuk</b> untuk dicoret dulu, baru pilih pemenang Skor 5:");
        c1.innerHTML += '<div id="skdF15List" style="display:grid;gap:6px"></div><div class="skd-ix-box" id="skdF15Fb" style="margin-top:8px;text-align:center">Langkah 1: Coret <b>3 opsi terlemah</b> dulu (0/3 dicoret).</div>';
        mat.appendChild(c1);
        function drawF() {
          var nCut = Object.keys(cut).length;
          c1.querySelector("#skdF15List").innerHTML = OPS.map(function (o, i) {
            return '<button type="button" class="skd-ix-opt' + (cut[i] ? " is-cut" : "") + '" data-fi="' + i + '">' + String.fromCharCode(65 + i) + ". " + esc(o.t) + "</button>";
          }).join("");
          if (nCut < 3) c1.querySelector("#skdF15Fb").innerHTML = "Langkah 1: Coret <b>3 opsi terlemah</b> dulu (" + nCut + "/3 dicoret).";
          else c1.querySelector("#skdF15Fb").innerHTML = "Langkah 2: Tinggal 2 opsi! Sekarang klik <b>pemenang SKOR 5</b>!";
        }
        c1.addEventListener("click", function (e) {
          var b = e.target.closest("[data-fi]");
          if (!b) return;
          var i = +b.dataset.fi, nCut = Object.keys(cut).length;
          if (nCut < 3) {
            if (OPS[i].w === 5) { c1.querySelector("#skdF15Fb").innerHTML = '<b style="color:#DC2626">Jangan coret itu!</b> Itu calon kuat Skor 5!'; return; }
            cut[i] = true; drawF();
          } else if (!cut[i]) {
            var ok = OPS[i].w === 5;
            b.classList.add(ok ? "is-ok" : "is-bad");
            c1.querySelector("#skdF15Fb").innerHTML = ok ? '<b style="color:#065F46">★ Tepat! Opsi E = Skor 5!</b> Teknik buang 3 opsi bikin akurasi TKP naik drastis!' : '<b style="color:#B45309">▲ Itu Skor 4!</b> Skor 5 melindungi seluruh grup, bukan cuma diri sendiri.';
          }
        });
        drawF();
      }

      /* #30 Duel Aspek TKP (Tebak Ini Masuk Aspek Mana?) */
      if (!document.getElementById("skdAspekLab")) {
        var AQ = [
          { q: "Menjaga kerukunan saat ditempatkan di daerah dengan adat berbeda.", a: "Sosial Budaya" },
          { q: "Menggunakan aplikasi SPBE & menjaga keamanan kata sandi dinas.", a: "TIK" },
          { q: "Menolak ajakan kelompok intoleran yang memecah belah NKRI.", a: "Anti-Radikalisme" },
          { q: "Menyelesaikan laporan tepat waktu meski ada konflik pribadi.", a: "Profesionalisme" }
        ];
        var ai = 0;
        var c2 = mkCard("skdAspekLab", "Duel Aspek TKP (Kenali Kacamata Soal dalam 5 Detik!)", "Tebak soal singkat berikut masuk aspek TKP yang mana:");
        c2.innerHTML +=
          '<div class="skd-ix-box" id="skdAsQ" style="text-align:center;font-weight:700;margin-bottom:8px"></div>' +
          '<div class="skd-lab-ctrl">' + ["Sosial Budaya", "TIK", "Anti-Radikalisme", "Profesionalisme"].map(function (k) { return '<button type="button" class="skd-lab-b" data-ak="' + k + '">' + k + "</button>"; }).join("") + "</div>" +
          '<div class="skd-ix-box" id="skdAsFb" style="text-align:center">Pilih aspek TKP yang tepat!</div>';
        mat.appendChild(c2);
        function drawA() { c2.querySelector("#skdAsQ").textContent = AQ[ai % AQ.length].q; }
        c2.addEventListener("click", function (e) {
          var b = e.target.closest("[data-ak]");
          if (!b) return;
          var it = AQ[ai % AQ.length], ok = b.dataset.ak === it.a;
          c2.querySelector("#skdAsFb").innerHTML = (ok ? '<b style="color:#065F46">✓ Benar!</b> ' : '<b style="color:#DC2626">✕ Kurang tepat!</b> ') + "Ini masuk aspek <b>" + it.a + "</b>.";
          ai++; drawA();
        });
        drawA();
      }
    }

    /* ======================================================================
       #41 PETA KETERKAITAN MATERI — INTERACTIVE MIND-MAP SKD 2026
       ====================================================================== */
    function openMindMap() {
      var ov = document.getElementById("skdMindMapOv");
      if (!ov) {
        ov = document.createElement("div");
        ov.id = "skdMindMapOv";
        ov.className = "skd-by-ov";
        ov.setAttribute("role", "dialog");
        ov.setAttribute("aria-modal", "true");
        ov.innerHTML =
          '<div class="skd-by-box skd-mm-box">' +
            '<div class="skd-by-hd"><h3>🗺️ Peta Keterkaitan Materi SKD 2026 (Klik Node → Buka Bab!)</h3><button type="button" class="skd-lab-b" data-close>Tutup ✕</button></div>' +
            '<div class="skd-by-body">' +
              '<svg viewBox="0 0 600 320" width="100%" style="display:block;margin:0 auto" font-family="Figtree,system-ui,sans-serif" role="img" aria-label="Peta Keterkaitan Materi TWK TIU TKP SKD 2026">' +
                /* Center Hub */
                '<line x1="300" y1="160" x2="115" y2="62" stroke="#94A3B8" stroke-width="2" stroke-dasharray="4 3"/>' +
                '<line x1="300" y1="160" x2="485" y2="62" stroke="#94A3B8" stroke-width="2" stroke-dasharray="4 3"/>' +
                '<line x1="300" y1="160" x2="300" y2="270" stroke="#94A3B8" stroke-width="2" stroke-dasharray="4 3"/>' +
                '<rect x="236" y="138" width="128" height="44" rx="22" fill="#102C52"/>' +
                '<text x="300" y="165" text-anchor="middle" font-size="14" font-weight="800" fill="#FFFFFF">SKD CPNS 2026</text>' +

                /* TWK Cluster (Top-Left) */
                '<text x="115" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#0F766E">TWK · WAWASAN KEBANGSAAN</text>' +
                '<g class="skd-mm-node" data-go="pilar"><rect x="18" y="36" width="92" height="32" rx="10" fill="#CCFBF1" stroke="#0F766E" stroke-width="1.8"/><text x="64" y="56" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0F766E">4 Pilar Negara</text></g>' +
                '<g class="skd-mm-node" data-go="nas"><rect x="120" y="36" width="92" height="32" rx="10" fill="#CCFBF1" stroke="#0F766E" stroke-width="1.8"/><text x="166" y="56" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0F766E">Nasionalisme</text></g>' +
                '<g class="skd-mm-node" data-go="int"><rect x="18" y="76" width="92" height="32" rx="10" fill="#CCFBF1" stroke="#0F766E" stroke-width="1.8"/><text x="64" y="96" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0F766E">Integritas</text></g>' +
                '<g class="skd-mm-node" data-go="bela"><rect x="120" y="76" width="92" height="32" rx="10" fill="#CCFBF1" stroke="#0F766E" stroke-width="1.8"/><text x="166" y="96" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0F766E">Bela Negara</text></g>' +
                '<g class="skd-mm-node" data-go="bhs"><rect x="68" y="116" width="94" height="30" rx="10" fill="#CCFBF1" stroke="#0F766E" stroke-width="1.8"/><text x="115" y="135" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0F766E">Bahasa EYD V</text></g>' +

                /* TIU Cluster (Top-Right) */
                '<text x="485" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#B45309">TIU · INTELEGENSI UMUM</text>' +
                '<g class="skd-mm-node" data-go="verbal"><rect x="392" y="36" width="90" height="34" rx="10" fill="#FEF3C7" stroke="#D97706" stroke-width="1.8"/><text x="437" y="57" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400E">Verbal Logika</text></g>' +
                '<g class="skd-mm-node" data-go="numerik"><rect x="492" y="36" width="90" height="34" rx="10" fill="#FEF3C7" stroke="#D97706" stroke-width="1.8"/><text x="537" y="57" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400E">Numerik Hitung</text></g>' +
                '<g class="skd-mm-node" data-go="figural"><rect x="438" y="80" width="96" height="34" rx="10" fill="#FEF3C7" stroke="#D97706" stroke-width="1.8"/><text x="486" y="101" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400E">Figural Visual</text></g>' +

                /* TKP Cluster (Bottom) */
                '<text x="300" y="218" text-anchor="middle" font-size="12" font-weight="800" fill="#6D28D9">TKP · KARAKTERISTIK PRIBADI (6 ASPEK BERAKHLAK)</text>' +
                '<g class="skd-mm-node" data-go="pel"><rect x="24" y="232" width="88" height="34" rx="10" fill="#EDE9FE" stroke="#7C3AED" stroke-width="1.8"/><text x="68" y="253" text-anchor="middle" font-size="11" font-weight="700" fill="#5B21B6">Pelayanan</text></g>' +
                '<g class="skd-mm-node" data-go="jej"><rect x="118" y="232" width="86" height="34" rx="10" fill="#EDE9FE" stroke="#7C3AED" stroke-width="1.8"/><text x="161" y="253" text-anchor="middle" font-size="11" font-weight="700" fill="#5B21B6">Jejaring</text></g>' +
                '<g class="skd-mm-node" data-go="sos"><rect x="210" y="232" width="86" height="34" rx="10" fill="#EDE9FE" stroke="#7C3AED" stroke-width="1.8"/><text x="253" y="253" text-anchor="middle" font-size="11" font-weight="700" fill="#5B21B6">Sosbud</text></g>' +
                '<g class="skd-mm-node" data-go="tik"><rect x="302" y="232" width="86" height="34" rx="10" fill="#EDE9FE" stroke="#7C3AED" stroke-width="1.8"/><text x="345" y="253" text-anchor="middle" font-size="11" font-weight="700" fill="#5B21B6">TIK Digital</text></g>' +
                '<g class="skd-mm-node" data-go="prof"><rect x="394" y="232" width="88" height="34" rx="10" fill="#EDE9FE" stroke="#7C3AED" stroke-width="1.8"/><text x="438" y="253" text-anchor="middle" font-size="11" font-weight="700" fill="#5B21B6">Profesional</text></g>' +
                '<g class="skd-mm-node" data-go="anti"><rect x="488" y="232" width="88" height="34" rx="10" fill="#EDE9FE" stroke="#7C3AED" stroke-width="1.8"/><text x="532" y="253" text-anchor="middle" font-size="11" font-weight="700" fill="#5B21B6">Anti-Radikal</text></g>' +
                '<text x="300" y="294" text-anchor="middle" font-size="11.5" font-weight="600" fill="#64748B">Ketuk node bab mana pun di atas untuk langsung lompat belajar!</text>' +
              '</svg>' +
            '</div>' +
          '</div>';
        document.body.appendChild(ov);
        ov.addEventListener("click", function (e) {
          if (e.target === ov || e.target.closest("[data-close]")) { ov.hidden = true; return; }
          var nd = e.target.closest("[data-go]");
          if (nd && typeof window.openLesson === "function") {
            ov.hidden = true;
            window.openLesson(nd.dataset.go, 0, "materi");
            setTimeout(tick, 60);
          }
        });
      }
      ov.hidden = false;
    }

    function tick() {
      var lesson = document.getElementById("lesson");
      if (lesson && !lesson.hidden) {
        var mat = lesson.querySelector(".subm, .lc.materi");
        if (mat) {
          mountPelLabs(mat);
          mountProfLabs(mat);
          mountTikLab(mat);
          mountJejLabs(mat);
          mountSosLab(mat);
          mountAntiLabs(mat);
        }
      }
      var byRow = document.getElementById("skdByRow");
      if (byRow && !byRow.querySelector("#skdByMindMap")) {
        byRow.insertAdjacentHTML("beforeend", '<button type="button" class="skd-u-pill" id="skdByMindMap">🗺️ Mind-Map SKD</button>');
        byRow.querySelector("#skdByMindMap").onclick = openMindMap;
      }
    }

    function init() {
      if (typeof window.__skdCmdAdd === "function") {
        window.__skdCmdAdd({ l: "Peta Keterkaitan Materi SKD (Mind-Map Interaktif)", tag: "Peta", fn: openMindMap });
      }
      tick();
      window.addEventListener("skd-lesson-change", tick);
      var lsn = document.getElementById("lesson");
      if (lsn) new MutationObserver(function () { if (!lsn._k189) lsn._k189 = setTimeout(function () { lsn._k189 = 0; tick(); }, 60); }).observe(lsn, { childList: true, attributes: true, attributeFilter: ["hidden"] });
      var vp = document.getElementById("view-progres");
      if (vp) new MutationObserver(function () { if (!vp._k189) vp._k189 = setTimeout(function () { vp._k189 = 0; tick(); }, 80); }).observe(vp, { attributes: true, attributeFilter: ["class"] });
      document.addEventListener("click", function (e) { if (e.target && e.target.closest && e.target.closest("#lesson .sbx-b")) setTimeout(tick, 80); }, { passive: true });
      window.__skdMindMap = openMindMap;
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
    else init();
  } catch (e) {
    try { console.error("ux-tkp-mindmap-v189", e); } catch (_) {}
  }
})();
