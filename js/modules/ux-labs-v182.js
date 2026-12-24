/* ==========================================================================
   Saku CPNS — Interactive Labs & Power Features Runtime (v182)
   16 Features:
   #6  Smart "Skor TKP 4 -> 5" Trainer
   #11 Pohon Hierarki Hukum Interaktif (uud)
   #12 Lab Bedah Kalimat Efektif EYD V - Coret Kata Mubazir (bhs)
   #13 Interactive Timbangan Lembaga Negara (uud)
   #14 Visual Deret Angka X-Ray Lompatan (deret)
   #15 Lab Uji 4 Angka P vs Q Interaktif (banding)
   #16 Meja Bundar 6 Kursi Sandbox (analitis)
   #17 Simulasi Senilai vs Berbalik Nilai (cerita)
   #18 Perisai Garuda 5 Sila Explorer (pancasila)
   #19 Visual Pecahan Istimewa Wheel (hitung)
   #20 Live Pasal Duel 30 Detik (uud + Alat Cepat)
   #39 Kosakata Baku vs Tidak Baku EYD V Swipe/Quiz (bhs + Alat Cepat)
   #40 Pejuang Hall of Fame Trophy Shelf (Progres Saya -> Target)
   #41 Wake Lock API (Tahan Layar Nyala)
   #42 Battery-Saver Auto-Mode (<20%)
   #49 Auto-Backup Mingguan (.json) Reminder
   ========================================================================== */
(function () {
  "use strict";
  try {
    function lget(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
    function lset(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
    function esc(s) { return String(s || "").replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

    function openModal(id, title, html) {
      var ov = document.getElementById(id);
      if (!ov) {
        ov = document.createElement("div");
        ov.id = id;
        ov.className = "skd-by-ov";
        ov.setAttribute("role", "dialog");
        ov.setAttribute("aria-modal", "true");
        ov.innerHTML =
          '<div class="skd-by-box">' +
          '<div class="skd-by-hd"><h3>' + esc(title) + '</h3><button type="button" class="skd-lab-b" data-close>Tutup ✕</button></div>' +
          '<div class="skd-by-body"></div>' +
          "</div>";
        document.body.appendChild(ov);
        ov.addEventListener("click", function (e) {
          if (e.target === ov || e.target.closest("[data-close]")) {
            ov.hidden = true;
            if (typeof ov._onClose === "function") ov._onClose();
          }
        });
      } else if (typeof ov._onClose === "function") {
        ov._onClose();
      }
      ov._onClose = null;
      ov.querySelector(".skd-by-hd h3").textContent = title;
      ov.querySelector(".skd-by-body").innerHTML = html;
      ov.hidden = false;
      return ov;
    }

    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      var openOvs = Array.from(document.querySelectorAll(".skd-by-ov")).filter(function (ov) { return !ov.hidden; });
      if (!openOvs.length) return;
      var top = openOvs[openOvs.length - 1];
      top.hidden = true;
      if (typeof top._onClose === "function") top._onClose();
      e.preventDefault();
      e.stopImmediatePropagation();
    }, true);

    function showToast(msg, btnLabel, onBtn) {
      var el = document.getElementById("skdSysToast");
      if (!el) {
        el = document.createElement("div");
        el.id = "skdSysToast";
        document.body.appendChild(el);
      }
      el.innerHTML = "<span>" + msg + "</span>" + (btnLabel ? '<button type="button" id="skdSysTBtn">' + esc(btnLabel) + "</button>" : "");
      el.classList.add("is-on");
      if (btnLabel && onBtn) {
        el.querySelector("#skdSysTBtn").onclick = function () { el.classList.remove("is-on"); onBtn(); };
      }
      clearTimeout(el._t);
      el._t = setTimeout(function () { el.classList.remove("is-on"); }, 8000);
    }

    /* ======================================================================
       #6 SMART "SKOR TKP 4 -> 5" TRAINER
       ====================================================================== */
    var TKP_PAIRS = [
      { q: "Server loket melambat dan seorang warga marah sambil merekam video.", s5: "Tenangkan warga, ajak ke meja pengaduan agar antrean nyaman, jelaskan estimasi waktu, dan pantau berkasnya sampai tuntas.", s4: "Minta maaf sopan di loket dan jelaskan gangguan berasal dari server pusat sehingga warga diminta menunggu.", why: "Skor 5 aktif memberi solusi konkret + menjaga kenyamanan antrean lain, bukan sekadar minta maaf pasif." },
      { q: "Unit lain lambat mengirim data penting untuk laporan bersama.", s5: "Hubungi asertif, tanya kendala mereka, tawarkan format bantu, dan sepakati jadwal serah-terima bertahap.", s4: "Kirim surat pengingat resmi secara berkala sambil menunggu kesiapan unit tersebut.", why: "Skor 5 membangun kolaborasi aktif (jemput bola & cari akar hambatan), bukan pasif menunggu." },
      { q: "Rekan senior kebingungan memakai aplikasi persuratan digital baru.", s5: "Pelajari aplikasinya lalu dampingi rekan dengan sabar sampai ia bisa mengoperasikannya sendiri.", s4: "Bantu mengerjakan seluruh input surat miliknya agar pekerjaan unit cepat selesai.", why: "Skor 5 memberdayakan rekan (sustainable); mengerjakan terus-menerus bikin ketergantungan." },
      { q: "Anggota keluarga dekat ikut seleksi pengadaan di unit tempat lu jadi panitia.", s5: "Laporkan potensi konflik kepentingan ke atasan dan mundur dari tim penilai agar objektif.", s4: "Tetap bertugas sebagai panitia sambil berjanji menilai secara profesional tanpa memihak.", why: "Skor 5 mencegah konflik kepentingan secara struktural dengan mundur dari penilaian." },
      { q: "Ada pesan WA berisi file .apk mengatasnamakan BKN masuk ke grup kantor.", s5: "Jangan klik, cek lewat kanal resmi, laporkan ke tim TI, dan segera ingatkan rekan di grup.", s4: "Tidak mengklik tautan tersebut dan langsung menghapus pesannya dari ponsel sendiri.", why: "Skor 5 melindungi seluruh rekan & melapor tim TI, bukan hanya menyelamatkan diri sendiri." },
      { q: "Warga lansia dari desa terpencil kurang 1 fotokopi dokumen di loket.", s5: "Persilakan duduk di kursi prioritas, cek apakah data ada di sistem terintegrasi, dan arahkan fotokopi terdekat tanpa harus antre ulang dari awal.", s4: "Jelaskan dengan ramah kekurangan berkasnya lalu persilakan melengkapi dan ambil nomor antrean baru.", why: "Skor 5 solutif & berpihak pada kelompok rentan tanpa melanggar SOP." }
    ];

    function openTkp45Trainer() {
      var idx = 0, score = 0;
      var ov = openModal("skdTkp45Ov", "🎯 Trainer TKP: Beda Tipis Skor 5 vs Skor 4", "");
      function render() {
        var it = TKP_PAIRS[idx % TKP_PAIRS.length];
        var flip = Math.random() < 0.5;
        var ops = flip ? [{ t: it.s4, ok: false }, { t: it.s5, ok: true }] : [{ t: it.s5, ok: true }, { t: it.s4, ok: false }];
        ov.querySelector(".skd-by-body").innerHTML =
          '<div style="font-size:12px;color:#64748B;margin-bottom:6px">Kasus ' + (idx + 1) + "/" + TKP_PAIRS.length + " · Tepat Skor 5: <b>" + score + "</b></div>" +
          '<div style="font-size:14px;font-weight:700;line-height:1.5;margin-bottom:10px">' + esc(it.q) + "</div>" +
          '<div style="display:grid;gap:8px">' +
          ops.map(function (o, i) {
            return '<button type="button" class="skd-lab-b" data-ti="' + i + '" style="text-align:left;border-radius:12px;padding:10px 12px;line-height:1.45"><b>Opsi ' + (i + 1) + ":</b> " + esc(o.t) + "</button>";
          }).join("") +
          "</div>" +
          '<div id="skdT45Fb" class="skd-lab-info" hidden></div>' +
          '<div class="skd-lab-ctrl"><button type="button" class="skd-lab-b is-on" id="skdT45Nxt" hidden>Kasus Berikutnya →</button></div>';

        var locked = false;
        ov.querySelectorAll("[data-ti]").forEach(function (b) {
          b.onclick = function () {
            if (locked) return;
            locked = true;
            var picked = ops[+b.dataset.ti];
            if (picked.ok) score++;
            b.classList.add("is-on");
            var fb = ov.querySelector("#skdT45Fb");
            fb.hidden = false;
            fb.innerHTML = (picked.ok ? '<b style="color:#065F46">★ Tepat! Ini Skor 5.</b> ' : '<b style="color:#B45309">▲ Itu Jebakan Skor 4!</b> ') + esc(it.why);
            ov.querySelector("#skdT45Nxt").hidden = false;
          };
        });
        ov.querySelector("#skdT45Nxt").onclick = function () { idx = (idx + 1) % TKP_PAIRS.length; render(); };
      }
      render();
    }

    /* ======================================================================
       #20 LIVE "PASAL DUEL" (30 Detik)
       ====================================================================== */
    var PASAL_Q = [
      { q: "Menguji UU terhadap UUD 1945 (wewenang MK)", a: "Pasal 24C", b: "Pasal 24A", ok: 0 },
      { q: "Menguji peraturan di bawah UU terhadap UU (wewenang MA)", a: "Pasal 24C", b: "Pasal 24A", ok: 1 },
      { q: "Perppu ditetapkan Presiden dalam kegentingan memaksa", a: "Pasal 22", b: "Pasal 20(5)", ok: 0 },
      { q: "RUU tidak disahkan Presiden dalam 30 hari → sah jadi UU", a: "Pasal 22", b: "Pasal 20(5)", ok: 1 },
      { q: "Lambang Negara Garuda Pancasila & Bhinneka Tunggal Ika", a: "Pasal 36A", b: "Pasal 36B", ok: 0 },
      { q: "Lagu Kebangsaan Indonesia Raya", a: "Pasal 36A", b: "Pasal 36B", ok: 1 },
      { q: "Bela negara adalah hak sekaligus kewajiban tiap WNI", a: "Pasal 27(3)", b: "Pasal 30(2)", ok: 0 },
      { q: "TNI & Polri kekuatan utama, rakyat kekuatan pendukung", a: "Pasal 27(3)", b: "Pasal 30(2)", ok: 1 },
      { q: "Bentuk Negara Kesatuan tidak dapat diubah", a: "Pasal 37(5)", b: "Pasal 18B(2)", ok: 0 },
      { q: "Negara mengakui kesatuan masyarakat hukum adat", a: "Pasal 37(5)", b: "Pasal 18B(2)", ok: 1 }
    ];

    function openPasalDuel() {
      var sec = 30, pts = 0, qi = 0, iv = null;
      var ov = openModal("skdPasalOv", "⚡ Pasal Duel 30 Detik (UUD 1945)",
        '<div style="display:flex;justify-content:space-between;font-size:13px;font-weight:800;margin-bottom:10px"><span>⏱️ Sisa: <b id="skdPdSec">30</b> dtk</span><span>🏆 Skor: <b id="skdPdPts">0</b></span></div>' +
        '<div id="skdPdQ" style="font-size:15px;font-weight:700;text-align:center;margin:12px 0;min-height:46px"></div>' +
        '<div class="skd-lab-ctrl"><button type="button" class="skd-lab-b" id="skdPdA" style="min-width:120px;padding:10px 16px"></button><button type="button" class="skd-lab-b" id="skdPdB" style="min-width:120px;padding:10px 16px"></button></div>' +
        '<div id="skdPdFb" class="skd-lab-info" style="text-align:center">Pilih pasal yang benar secepat mungkin!</div>'
      );
      function draw() {
        var x = PASAL_Q[qi % PASAL_Q.length];
        ov.querySelector("#skdPdQ").textContent = x.q;
        ov.querySelector("#skdPdA").textContent = x.a;
        ov.querySelector("#skdPdB").textContent = x.b;
      }
      function pick(choice) {
        if (sec <= 0) return;
        var x = PASAL_Q[qi % PASAL_Q.length];
        var ok = choice === x.ok;
        if (ok) pts++;
        ov.querySelector("#skdPdPts").textContent = String(pts);
        ov.querySelector("#skdPdFb").innerHTML = ok ? '<b style="color:#065F46">✓ Benar!</b>' : '<b style="color:#DC2626">✕ Salah!</b> Yang tepat: <b>' + (x.ok === 0 ? x.a : x.b) + "</b>";
        qi++;
        draw();
      }
      ov.querySelector("#skdPdA").onclick = function () { pick(0); };
      ov.querySelector("#skdPdB").onclick = function () { pick(1); };
      draw();
      iv = setInterval(function () {
        sec--;
        var sEl = ov.querySelector("#skdPdSec");
        if (sEl) sEl.textContent = String(Math.max(0, sec));
        if (sec <= 0) {
          clearInterval(iv);
          iv = null;
          var fb = ov.querySelector("#skdPdFb");
          if (fb) {
            fb.innerHTML = '🏁 Waktu habis! Skor akhir lu: <b>' + pts + ' benar</b> dalam 30 detik! <button type="button" class="skd-lab-b is-on" id="skdPdRetry" style="margin-left:8px">↻ Main Lagi</button>';
            var rb = fb.querySelector("#skdPdRetry");
            if (rb) rb.onclick = openPasalDuel;
          }
        }
      }, 1000);
      ov._onClose = function () { if (iv) { clearInterval(iv); iv = null; } };
    }

    /* ======================================================================
       #39 INTERACTIVE KOSAKATA BAKU vs TIDAK BAKU EYD V
       ====================================================================== */
    var EYD_PAIRS = [
      ["apotek", "apotik"], ["risiko", "resiko"], ["nasihat", "nasehat"], ["hakikat", "hakekat"],
      ["pascasarjana", "pasca sarjana"], ["izin", "ijin"], ["praktik", "praktek"], ["analisis", "analisa"],
      ["sistem", "sistim"], ["atlet", "atlit"], ["karier", "karir"], ["kualitas", "kwalitas"],
      ["sekretaris", "sekertaris"], ["efektif", "efektip"], ["objektif", "obyektif"], ["napas", "nafas"]
    ];
    function openEydSwipe() {
      var idx = 0, streak = 0, nxtT = null;
      var ov = openModal("skdEydOv", "✍️ Duel Kata Baku EYD V", "");
      ov._onClose = function () { if (nxtT) { clearTimeout(nxtT); nxtT = null; } };
      function draw() {
        var p = EYD_PAIRS[idx % EYD_PAIRS.length];
        var flip = Math.random() < 0.5;
        var a = flip ? p[1] : p[0], b = flip ? p[0] : p[1];
        var locked = false;
        ov.querySelector(".skd-by-body").innerHTML =
          '<div style="text-align:center;font-size:12.5px;color:#64748B;margin-bottom:8px">Pilih bentuk <b>BAKU sesuai KBBI &amp; EYD V</b> · Streak: <b style="color:#0F766E">' + streak + "</b></div>" +
          '<div class="skd-lab-ctrl">' +
          '<button type="button" class="skd-lab-b" data-eyd="' + esc(a) + '" style="font-size:16px;padding:12px 20px">' + esc(a) + "</button>" +
          '<button type="button" class="skd-lab-b" data-eyd="' + esc(b) + '" style="font-size:16px;padding:12px 20px">' + esc(b) + "</button>" +
          "</div>" +
          '<div id="skdEydFb" class="skd-lab-info" style="text-align:center">Ketuk kata yang baku!</div>';
        ov.querySelectorAll("[data-eyd]").forEach(function (btn) {
          btn.onclick = function () {
            if (locked) return;
            locked = true;
            var ok = btn.dataset.eyd === p[0];
            streak = ok ? streak + 1 : 0;
            btn.classList.add("is-on");
            ov.querySelector("#skdEydFb").innerHTML = ok
              ? '<b style="color:#065F46">✓ Benar!</b> Bentuk baku: <b>' + esc(p[0]) + "</b> (bukan <s>" + esc(p[1]) + "</s>)"
              : '<b style="color:#DC2626">✕ Kurang tepat!</b> Yang baku: <b>' + esc(p[0]) + "</b>";
            idx++;
            nxtT = setTimeout(function () { nxtT = null; if (!ov.hidden) draw(); }, 850);
          };
        });
      }
      draw();
    }

    /* ======================================================================
       #11–#19 INTERACTIVE IN-LESSON VISUAL LABS
       ====================================================================== */

    function curLesId() { return (window.__les && window.__les.id) || ""; }

    /* #11 Hierarki Hukum (uud) + #13 Timbangan Lembaga Negara (uud) */
    function mountUudLabs(mat) {
      if (!mat) return;
      if (curLesId() && curLesId() !== "pilar") return;
      var txt = (mat.querySelector("h3") || {}).textContent || "";
      if (!/UUD/i.test(txt)) return;

      /* #11 Pohon Hierarki Hukum Interaktif */
      if (!mat.querySelector("#skdHkLab")) {
        var CORRECT = ["1. UUD NRI Tahun 1945", "2. Ketetapan MPR (TAP MPR)", "3. UU / Perppu (Setara)", "4. Peraturan Pemerintah (PP)", "5. Peraturan Presiden (Perpres)", "6. Perda Provinsi", "7. Perda Kabupaten/Kota"];
        var cur = [CORRECT[2], CORRECT[0], CORRECT[4], CORRECT[1], CORRECT[3], CORRECT[6], CORRECT[5]];
        var c1 = document.createElement("div");
        c1.id = "skdHkLab";
        c1.className = "skd-buku-card";
        c1.innerHTML =
          '<div class="bk-hd"><b>Lab Urutkan 7 Hierarki Hukum (UU 12/2011)</b></div>' +
          '<div class="skd-hk-list" id="skdHkList"></div>' +
          '<div class="skd-lab-ctrl"><button type="button" class="skd-lab-b is-on" id="skdHkChk">✓ Cek Urutan</button><button type="button" class="skd-lab-b" id="skdHkFix">Lihat Urutan Benar</button><button type="button" class="skd-lab-b" id="skdHkDuel">⚡ Main Pasal Duel 30 dtk</button></div>' +
          '<div class="skd-lab-info" id="skdHkFb" style="text-align:center">Geser naik/turun pakai tombol ↑ ↓ sampai urutan 1 → 7 tepat!</div>';
        mat.appendChild(c1);

        function drawHk(checked) {
          c1.querySelector("#skdHkList").innerHTML = cur.map(function (it, i) {
            var cls = checked ? (it === CORRECT[i] ? " is-ok" : " is-bad") : "";
            return '<div class="skd-hk-row' + cls + '"><span>' + esc(it.replace(/^\d+\.\s*/, "")) + '</span><span><button type="button" class="skd-lab-b" data-up="' + i + '" aria-label="Naik">↑</button> <button type="button" class="skd-lab-b" data-dn="' + i + '" aria-label="Turun">↓</button></span></div>';
          }).join("");
        }
        drawHk(false);
        c1.addEventListener("click", function (e) {
          var u = e.target.closest("[data-up]"), d = e.target.closest("[data-dn]");
          if (u) { var i = +u.dataset.up; if (i > 0) { var t = cur[i - 1]; cur[i - 1] = cur[i]; cur[i] = t; drawHk(false); } }
          else if (d) { var j = +d.dataset.dn; if (j < cur.length - 1) { var t2 = cur[j + 1]; cur[j + 1] = cur[j]; cur[j] = t2; drawHk(false); } }
          else if (e.target.closest("#skdHkChk")) {
            var ok = cur.filter(function (x, k) { return x === CORRECT[k]; }).length;
            drawHk(true);
            c1.querySelector("#skdHkFb").innerHTML = ok === 7 ? '<b style="color:#065F46">★ 7/7 Sempurna!</b> Urutan UU 12/2011 Pasal 7(1) sudah nempel!' : "Baru <b>" + ok + "/7</b> yang tepat posisinya — cek yang merah!";
          } else if (e.target.closest("#skdHkFix")) {
            cur = CORRECT.slice(); drawHk(true);
            c1.querySelector("#skdHkFb").innerHTML = "<b>Urutan resmi:</b> UUD 1945 → TAP MPR → UU/Perppu → PP → Perpres → Perda Prov → Perda Kab/Kota.";
          } else if (e.target.closest("#skdHkDuel")) {
            openPasalDuel();
          }
        });
      }

      /* #13 Interactive Timbangan Lembaga Negara */
      if (!mat.querySelector("#skdLembLab")) {
        var REL = [
          { k: "Presiden ↔ DPR", d: "<b>Checks &amp; Balances:</b> Presiden TIDAK bisa membubarkan DPR (Pasal 7C). RUU dibahas bersama; Perppu wajib disetujui DPR atau dicabut (Pasal 22)." },
          { k: "MK ↔ UU", d: "<b>Pasal 24C:</b> MK menguji <b>UU terhadap UUD 1945</b>, memutus sengketa pemilu/lembaga, pembubaran parpol, dan wajib memutus pendapat DPR soal pemakzulan." },
          { k: "MA ↔ PP/Perpres", d: "<b>Pasal 24A:</b> MA menguji peraturan <b>di bawah UU terhadap UU</b> (PP, Perpres, Perda) dan memutus perkara tingkat kasasi." },
          { k: "BPK ↔ DPR/DPD", d: "<b>Pasal 23E:</b> BPK memeriksa pengelolaan keuangan negara secara bebas &amp; mandiri, hasilnya diserahkan ke DPR, DPD, dan DPRD." },
          { k: "KY ↔ Hakim", d: "<b>Pasal 24B:</b> Komisi Yudisial mengusulkan pengangkatan Hakim Agung dan menjaga kehormatan serta perilaku hakim." }
        ];
        var c2 = document.createElement("div");
        c2.id = "skdLembLab";
        c2.className = "skd-buku-card";
        c2.innerHTML =
          '<div class="bk-hd"><b>Timbangan Checks &amp; Balances Lembaga Negara</b></div>' +
          '<div class="skd-lab-ctrl">' +
          REL.map(function (r, i) { return '<button type="button" class="skd-lab-b' + (i === 0 ? " is-on" : "") + '" data-ri="' + i + '">' + r.k + "</button>"; }).join("") +
          "</div>" +
          '<div class="skd-lab-info" id="skdLembTx">' + REL[0].d + "</div>";
        mat.appendChild(c2);
        c2.addEventListener("click", function (e) {
          var b = e.target.closest("[data-ri]");
          if (!b) return;
          var i = +b.dataset.ri;
          c2.querySelectorAll("[data-ri]").forEach(function (x) { x.classList.toggle("is-on", +x.dataset.ri === i); });
          c2.querySelector("#skdLembTx").innerHTML = REL[i].d;
        });
      }
    }

    /* #12 Lab Bedah Kalimat Efektif EYD V (bhs) */
    function mountBhsLab(mat) {
      if (!mat || mat.querySelector("#skdBhsLab")) return;
      var lid = curLesId();
      var isBhs = lid ? lid === "bhs" : /Bahasa/i.test((document.querySelector("#lesson h1, #lesson h2") || {}).textContent || "");
      if (!isBhs) return;
      var SENT = [
        { w: ["Para", "hadirin", "sekalian", "dimohon", "duduk", "kembali."], bad: [0, 2], ok: "Hadirin dimohon duduk kembali." },
        { w: ["Warga", "saling", "tolong-menolong", "saat", "kerja", "bakti."], bad: [1], ok: "Warga tolong-menolong saat kerja bakti." },
        { w: ["Rapat", "membahas", "mengenai", "rencana", "anggaran", "desa."], bad: [2], ok: "Rapat membahas rencana anggaran desa." }
      ];
      var si = 0;
      var card = document.createElement("div");
      card.id = "skdBhsLab";
      card.className = "skd-buku-card";
      mat.appendChild(card);

      function draw() {
        var s = SENT[si % SENT.length];
        card.innerHTML =
          '<div class="bk-hd"><b>Lab Coret Kata Mubazir (EYD V)</b></div>' +
          '<div style="text-align:center;font-size:17px;line-height:1.9;margin:8px 0">' +
          s.w.map(function (word, i) { return '<span class="skd-eyd-w" data-wi="' + i + '">' + esc(word) + "</span>"; }).join(" ") +
          "</div>" +
          '<div class="skd-lab-info" id="skdBhsFb" style="text-align:center">Ketuk kata yang <b>pleonasme / mubazir</b> di kalimat atas untuk mencoretnya!</div>' +
          '<div class="skd-lab-ctrl"><button type="button" class="skd-lab-b" id="skdBhsNxt">Kalimat Lain →</button><button type="button" class="skd-lab-b is-on" id="skdBhsEyd">✍️ Duel Kata Baku EYD V</button></div>';
        card.querySelectorAll("[data-wi]").forEach(function (sp) {
          sp.onclick = function () {
            var i = +sp.dataset.wi;
            var isBad = s.bad.indexOf(i) >= 0;
            sp.classList.toggle("is-cut", isBad);
            sp.classList.toggle("is-keep", !isBad);
            card.querySelector("#skdBhsFb").innerHTML = isBad
              ? '<b style="color:#065F46">✓ Tepat dicoret!</b> Kalimat efektif: <b>"' + esc(s.ok) + '"</b>'
              : '<b style="color:#B45309">Kata itu penting!</b> Coba cari kata yang maknanya ganda/mubazir.';
          };
        });
        card.querySelector("#skdBhsNxt").onclick = function () { si++; draw(); };
        card.querySelector("#skdBhsEyd").onclick = openEydSwipe;
      }
      draw();
    }

    /* #14 Visual Deret Angka X-Ray Lompatan (deret) */
    function mountDeretLab(mat) {
      if (!mat || mat.querySelector("#skdDeretLab")) return;
      if (curLesId() && curLesId() !== "numerik") return;
      var txt = (mat.querySelector("h3") || {}).textContent || "";
      if (!/Deret/i.test(txt)) return;
      var PATS = [
        { n: "Bertingkat (+2,+4,+6,+8)", nums: [3, 5, 9, 15, 23, 33], jumps: ["+2", "+4", "+6", "+8", "+10"], note: "Selisihnya naik tetap +2 tiap langkah → 23 + 10 = <b>33</b>!" },
        { n: "Loncat 2 (Ganjil/Genap)", nums: [2, 10, 4, 13, 8, 16, 16], jumps: ["×2", "+3", "×2", "+3", "×2", "+3"], note: "Pisah posisi ganjil (2→4→8→16) & genap (10→13→16)!" },
        { n: "Fibonacci (+2 sebelumnya)", nums: [2, 3, 5, 8, 13, 21, 34], jumps: ["+1", "+2", "+3", "+5", "+8", "+13"], note: "Tiap suku adalah jumlah 2 suku di depannya → 13 + 21 = <b>34</b>!" }
      ];
      var card = document.createElement("div");
      card.id = "skdDeretLab";
      card.className = "skd-buku-card";
      card.innerHTML =
        '<div class="bk-hd"><b>X-Ray Lompatan Deret Angka</b></div>' +
        '<div class="bk-svg" id="skdDeretSvg"></div>' +
        '<div class="skd-lab-ctrl">' +
        PATS.map(function (p, i) { return '<button type="button" class="skd-lab-b' + (i === 0 ? " is-on" : "") + '" data-di="' + i + '">' + p.n + "</button>"; }).join("") +
        "</div>" +
        '<div class="skd-lab-info" id="skdDeretTx" style="text-align:center"></div>';
      mat.appendChild(card);

      function setP(i) {
        var p = PATS[i];
        var step = Math.floor(420 / p.nums.length);
        var svg = '<svg viewBox="0 0 460 94" width="100%" style="max-width:460px;display:block;margin:0 auto" font-family="Coret,cursive">';
        p.nums.forEach(function (v, k) {
          var cx = 36 + k * step;
          var isLast = k === p.nums.length - 1;
          svg += '<circle cx="' + cx + '" cy="62" r="18" fill="' + (isLast ? "#DCFCE7" : "#EFF6FF") + '" stroke="' + (isLast ? "#059669" : "#102C52") + '" stroke-width="2"/>';
          svg += '<text x="' + cx + '" y="67" text-anchor="middle" font-size="14" font-weight="700" fill="' + (isLast ? "#065F46" : "#102C52") + '">' + v + "</text>";
          if (k < p.nums.length - 1 && i !== 1) {
            var nx = 36 + (k + 1) * step, mx = (cx + nx) / 2;
            svg += '<path d="M' + cx + ' 42 Q' + mx + ' 16 ' + nx + ' 42" fill="none" stroke="#DC2626" stroke-width="1.8"/>';
            svg += '<text x="' + mx + '" y="24" text-anchor="middle" font-size="11.5" font-weight="700" fill="#DC2626">' + (p.jumps[k] || "") + "</text>";
          }
        });
        if (i === 1) {
          svg += '<path d="M36 42 Q96 10 156 42 Q216 10 276 42 Q336 10 396 42" fill="none" stroke="#DC2626" stroke-width="1.8"/>';
          svg += '<text x="216" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#DC2626">Ganjil: ×2 · ×2 · ×2</text>';
        }
        svg += "</svg>";
        card.querySelector("#skdDeretSvg").innerHTML = svg;
        card.querySelector("#skdDeretTx").innerHTML = p.note;
        card.querySelectorAll("[data-di]").forEach(function (b) { b.classList.toggle("is-on", +b.dataset.di === i); });
      }
      card.addEventListener("click", function (e) { var b = e.target.closest("[data-di]"); if (b) setP(+b.dataset.di); });
      setP(0);
    }

    /* #15 Lab Uji 4 Angka P vs Q Interaktif (banding) */
    function mountBandingLab(mat) {
      if (!mat || mat.querySelector("#skdPvqLab")) return;
      if (curLesId() && curLesId() !== "numerik") return;
      var txt = (mat.querySelector("h3") || {}).textContent || "";
      if (!/Perbandingan/i.test(txt)) return;
      var VALS = [
        { lbl: "x = −2", p: "4", q: "−2", rel: "P > Q" },
        { lbl: "x = 0", p: "0", q: "0", rel: "P = Q" },
        { lbl: "x = 1/2", p: "1/4 (0,25)", q: "1/2 (0,5)", rel: "P < Q" },
        { lbl: "x = 2", p: "4", q: "2", rel: "P > Q" }
      ];
      var card = document.createElement("div");
      card.id = "skdPvqLab";
      card.className = "skd-buku-card";
      card.innerHTML =
        '<div class="bk-hd"><b>Lab Uji 4 Angka: P = x² vs Q = x</b></div>' +
        '<div class="skd-lab-ctrl">' +
        VALS.map(function (v, i) { return '<button type="button" class="skd-lab-b' + (i === 2 ? " is-on" : "") + '" data-pi="' + i + '">' + v.lbl + "</button>"; }).join("") +
        "</div>" +
        '<div class="skd-lab-info" id="skdPvqTx" style="text-align:center"></div>';
      mat.appendChild(card);

      function setX(i) {
        var v = VALS[i];
        card.querySelectorAll("[data-pi]").forEach(function (b) { b.classList.toggle("is-on", +b.dataset.pi === i); });
        card.querySelector("#skdPvqTx").innerHTML =
          "Saat <b>" + v.lbl + "</b> → P = <b>" + v.p + "</b>, Q = <b>" + v.q + "</b> ⇒ <b style=\"color:#DC2626\">" + v.rel + "</b><br>" +
          "Karena hasilnya berubah-ubah (bisa &gt;, =, &lt;), maka hubungan P dan Q <b>Tidak Dapat Ditentukan!</b>";
      }
      card.addEventListener("click", function (e) { var b = e.target.closest("[data-pi]"); if (b) setX(+b.dataset.pi); });
      setX(2);
    }

    /* #16 Meja Bundar 6 Kursi Sandbox (analitis) */
    function mountMejaBundarLab(mat) {
      if (!mat || mat.querySelector("#skdMejaLab")) return;
      if (curLesId() && curLesId() !== "verbal") return;
      var txt = (mat.querySelector("h3") || {}).textContent || "";
      if (!/Analitis/i.test(txt)) return;
      var seats = ["A", "B", "C", "D", "E", "F"], sel = -1;
      var pos = [[150, 26], [218, 56], [218, 120], [150, 150], [82, 120], [82, 56]];
      var card = document.createElement("div");
      card.id = "skdMejaLab";
      card.className = "skd-buku-card";
      card.innerHTML =
        '<div class="bk-hd"><b>Sandbox Meja Bundar 6 Kursi (Klik 2 Kursi untuk Tukar!)</b></div>' +
        '<div class="bk-svg" id="skdMejaSvg"></div>' +
        '<div class="skd-lab-info" id="skdMejaTx" style="text-align:center">Pasangan berhadapan: <b>A↔D</b> · <b>B↔E</b> · <b>C↔F</b></div>';
      mat.appendChild(card);

      function draw() {
        var s = '<svg viewBox="0 0 300 176" width="300" height="176" style="max-width:100%;display:block;margin:0 auto" font-family="Coret,cursive">' +
          '<circle cx="150" cy="88" r="46" fill="#F8FAFC" stroke="#102C52" stroke-width="2"/>' +
          '<line x1="150" y1="42" x2="150" y2="134" stroke="#94A3B8" stroke-dasharray="4 3"/>' +
          '<line x1="110" y1="65" x2="190" y2="111" stroke="#94A3B8" stroke-dasharray="4 3"/>' +
          '<line x1="110" y1="111" x2="190" y2="65" stroke="#94A3B8" stroke-dasharray="4 3"/>';
        pos.forEach(function (pt, i) {
          var isSel = sel === i;
          s += '<g class="skd-seat" data-si="' + i + '"><circle cx="' + pt[0] + '" cy="' + pt[1] + '" r="18" fill="' + (isSel ? "#FEF3C7" : "#EFF6FF") + '" stroke="' + (isSel ? "#D97706" : "#102C52") + '" stroke-width="2.2"/>' +
            '<text x="' + pt[0] + '" y="' + (pt[1] + 5) + '" text-anchor="middle" font-size="14" font-weight="700" fill="#102C52">' + seats[i] + "</text></g>";
        });
        s += "</svg>";
        card.querySelector("#skdMejaSvg").innerHTML = s;
        card.querySelector("#skdMejaTx").innerHTML = "Pasangan berhadapan: <b>" + seats[0] + "↔" + seats[3] + "</b> · <b>" + seats[1] + "↔" + seats[4] + "</b> · <b>" + seats[2] + "↔" + seats[5] + "</b>";
      }
      card.addEventListener("click", function (e) {
        var g = e.target.closest("[data-si]");
        if (!g) return;
        var i = +g.dataset.si;
        if (sel < 0) sel = i;
        else { var tmp = seats[sel]; seats[sel] = seats[i]; seats[i] = tmp; sel = -1; }
        draw();
      });
      draw();
    }

    /* #17 Simulasi Senilai vs Berbalik Nilai + Coret-Coretan & Trik Cepat (cerita) */
    function mountCeritaLab(mat) {
      if (!mat || mat.querySelector("#skdCerLab")) return;
      if (curLesId() && curLesId() !== "numerik") return;
      var txt = (mat.querySelector("h3") || {}).textContent || "";
      if (!/Soal Cerita/i.test(txt)) return;
      var mode = "balik";
      var card = document.createElement("div");
      card.id = "skdCerLab";
      card.className = "skd-buku-card";
      card.innerHTML =
        '<div class="bk-hd"><b>Coret-Coretan &amp; Simulasi: Senilai vs Berbalik Nilai</b></div>' +
        '<div class="bk-svg" id="skdCerSvg"></div>' +
        '<div class="skd-lab-ctrl">' +
          '<button type="button" class="skd-lab-b is-on" data-cm="balik">⚡ Berbalik Nilai (Pekerja × Hari)</button>' +
          '<button type="button" class="skd-lab-b" data-cm="senilai">📈 Senilai (Bensin × Jarak)</button>' +
        '</div>' +
        '<input type="range" class="skd-tl-range" id="skdCerRng" min="3" max="24" step="3" value="6" aria-label="Geser simulasi perbandingan">' +
        '<div class="skd-lab-info" id="skdCerTx" style="text-align:center"></div>' +
        '<div style="margin-top:12px;padding:6px 4px 2px;font-family:Coret,cursive;font-size:15px;line-height:1.65;color:#102C52">' +
          '<div style="font-size:16.5px;font-weight:700;color:#DC2626;margin-bottom:4px;text-decoration:underline;text-decoration-color:#F59E0B;text-decoration-thickness:2.5px">⚡ Trik Kilat Coretaan CAT BKN (≤ 10 Detik):</div>' +
          '<div>• <b>Tes Arah 2 Detik:</b> A↑ B↑ → <span style="background:rgba(254,240,138,.75);padding:0 4px;border-radius:4px"><b>Senilai (Kali Silang ✕)</b></span> · A↑ B↓ → <span style="background:rgba(187,247,208,.75);padding:0 4px;border-radius:4px"><b>Berbalik (Kali Lurus ══)</b></span></div>' +
          '<div>• <b>Rumus Sakti Proyek Terhenti:</b> <span style="background:rgba(254,240,138,.85);padding:0 5px;border-radius:4px;color:#991B1B"><b>Tambah = (Pekerja Awal × Hari Libur) ÷ Sisa Hari</b></span></div>' +
          '<div>• <b>Coret Dulu Baru Kali:</b> Coret angka kelipatan atas-bawah biar ngitung di kepala!</div>' +
          '<div>• <b>Awas Jebakan "Tambahan":</b> Selalu kurangi pekerja awal (<b style="color:#DC2626">P₂ − P₁</b>)!</div>' +
        '</div>' +
        '<div style="margin-top:10px;padding-top:8px;border-top:1.5px dashed rgba(16,44,82,.22)">' +
          '<div style="font-family:Coret,cursive;font-size:16.5px;font-weight:700;color:#102C52;margin-bottom:6px">✏️ Coret-Coretan Contoh Soal (Pilih Tipe):</div>' +
          '<div class="skd-lab-ctrl" style="justify-content:flex-start;margin:2px 0 8px">' +
            '<button type="button" class="skd-lab-b is-on" data-cex="0">1. Senilai</button>' +
            '<button type="button" class="skd-lab-b" data-cex="1">2. Berbalik Nilai</button>' +
            '<button type="button" class="skd-lab-b" data-cex="2">3. Proyek Terhenti</button>' +
          '</div>' +
          '<div class="bk-svg" id="skdCerEx"></div>' +
        '</div>';
      mat.appendChild(card);

      var CER_EX = [
        '<svg viewBox="0 0 460 156" width="100%" style="max-width:460px;display:block;margin:0 auto" font-family="Coret,cursive" role="img" aria-label="Coret-coretan contoh soal senilai kali silang">' +
          '<text x="12" y="22" font-size="13.5" font-weight="700" fill="#102C52">Soal: 4 L bensin → 60 km. Kalau 10 L → berapa km?</text>' +
          '<line x1="12" y1="28" x2="360" y2="28" stroke="#F59E0B" stroke-width="2.2" stroke-linecap="round"/>' +
          /* Kiri: skema kali silang */
          '<text x="36" y="62" text-anchor="middle" font-size="13.5" font-weight="700" fill="#102C52">4 L</text>' +
          '<text x="128" y="62" text-anchor="middle" font-size="13.5" font-weight="700" fill="#102C52">60 km</text>' +
          '<text x="36" y="108" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1D4ED8">10 L</text>' +
          '<text x="128" y="108" text-anchor="middle" font-size="13.5" font-weight="700" fill="#DC2626">x km</text>' +
          '<line x1="56" y1="58" x2="102" y2="102" stroke="#DC2626" stroke-width="2" stroke-dasharray="4 3"/>' +
          '<line x1="56" y1="102" x2="102" y2="58" stroke="#DC2626" stroke-width="2" stroke-dasharray="4 3"/>' +
          '<text x="80" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="#1D4ED8">A↑ B↑ → Kali Silang!</text>' +
          /* Panah ke kanan */
          '<path d="M168 82 L198 82 M191 76 L198 82 L191 88" fill="none" stroke="#102C52" stroke-width="2" stroke-linecap="round"/>' +
          /* Kanan: pecahan dicoret merah */
          '<text x="218" y="84" font-size="15" font-weight="700" fill="#102C52">x =</text>' +
          '<text x="278" y="72" text-anchor="middle" font-size="15" font-weight="700" fill="#102C52">10 × 60</text>' +
          '<line x1="244" y1="80" x2="314" y2="80" stroke="#102C52" stroke-width="2.2"/>' +
          '<text x="278" y="100" text-anchor="middle" font-size="15" font-weight="700" fill="#102C52">4</text>' +
          /* Coretan miring merah 60->15 dan 4->1 */
          '<line x1="286" y1="74" x2="310" y2="56" stroke="#DC2626" stroke-width="2.4"/>' +
          '<text x="304" y="52" text-anchor="middle" font-size="13.5" font-weight="700" fill="#DC2626">15</text>' +
          '<line x1="268" y1="104" x2="290" y2="86" stroke="#DC2626" stroke-width="2.4"/>' +
          '<text x="296" y="108" text-anchor="middle" font-size="12.5" font-weight="700" fill="#DC2626">1</text>' +
          /* Hasil dilingkari merah + stabilo */
          '<text x="330" y="84" font-size="15" font-weight="700" fill="#102C52">=</text>' +
          '<rect x="348" y="64" width="96" height="32" rx="14" fill="rgba(254,240,138,.7)" stroke="#DC2626" stroke-width="2.4"/>' +
          '<text x="396" y="86" text-anchor="middle" font-size="16" font-weight="700" fill="#065F46">150 km!</text>' +
          '<text x="328" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="#475569">Coret 60÷4 = 15 dulu → 10×15 = 150</text>' +
        '</svg>',

        '<svg viewBox="0 0 460 156" width="100%" style="max-width:460px;display:block;margin:0 auto" font-family="Coret,cursive" role="img" aria-label="Coret-coretan contoh soal berbalik nilai kali lurus">' +
          '<text x="12" y="22" font-size="13.5" font-weight="700" fill="#102C52">Soal: 12 org → 15 hr. Dipercepat 10 hr → tambahan?</text>' +
          '<line x1="12" y1="28" x2="386" y2="28" stroke="#10B981" stroke-width="2.2" stroke-linecap="round"/>' +
          /* Kiri: skema kali lurus */
          '<text x="38" y="62" text-anchor="middle" font-size="13.5" font-weight="700" fill="#102C52">12 org</text>' +
          '<line x1="66" y1="58" x2="96" y2="58" stroke="#DC2626" stroke-width="2.4"/>' +
          '<text x="126" y="62" text-anchor="middle" font-size="13.5" font-weight="700" fill="#102C52">15 hr</text>' +
          '<text x="38" y="104" text-anchor="middle" font-size="13.5" font-weight="700" fill="#DC2626">P org</text>' +
          '<line x1="66" y1="100" x2="96" y2="100" stroke="#DC2626" stroke-width="2.4"/>' +
          '<text x="126" y="104" text-anchor="middle" font-size="13.5" font-weight="700" fill="#065F46">10 hr</text>' +
          '<text x="82" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="#065F46">Hari↓ Org↑ → Kali Lurus!</text>' +
          /* Panah ke kanan */
          '<path d="M162 78 L186 78 M179 72 L186 78 L179 84" fill="none" stroke="#102C52" stroke-width="2" stroke-linecap="round"/>' +
          /* Kanan: pecahan dicoret merah */
          '<text x="206" y="76" font-size="14.5" font-weight="700" fill="#102C52">P =</text>' +
          '<text x="266" y="66" text-anchor="middle" font-size="14.5" font-weight="700" fill="#102C52">12 × 15</text>' +
          '<line x1="232" y1="74" x2="302" y2="74" stroke="#102C52" stroke-width="2.2"/>' +
          '<text x="266" y="94" text-anchor="middle" font-size="14.5" font-weight="700" fill="#102C52">10</text>' +
          '<line x1="274" y1="68" x2="296" y2="52" stroke="#DC2626" stroke-width="2.2"/>' +
          '<text x="292" y="48" text-anchor="middle" font-size="12.5" font-weight="700" fill="#DC2626">3</text>' +
          '<line x1="256" y1="96" x2="278" y2="80" stroke="#DC2626" stroke-width="2.2"/>' +
          '<text x="284" y="100" text-anchor="middle" font-size="12.5" font-weight="700" fill="#DC2626">2</text>' +
          '<text x="342" y="76" text-anchor="middle" font-size="14.5" font-weight="700" fill="#102C52">= 18 org</text>' +
          /* Jebakan tambahan */
          '<rect x="204" y="112" width="242" height="32" rx="12" fill="rgba(254,240,138,.78)" stroke="#DC2626" stroke-width="2.2"/>' +
          '<text x="325" y="133" text-anchor="middle" font-size="14" font-weight="700" fill="#991B1B">Tambahan = 18 − 12 = 6 org!</text>' +
        '</svg>',

        '<svg viewBox="0 0 460 156" width="100%" style="max-width:460px;display:block;margin:0 auto" font-family="Coret,cursive" role="img" aria-label="Coret-coretan rumus sakti proyek terhenti">' +
          '<text x="12" y="22" font-size="13" font-weight="700" fill="#102C52">Soal: Target 30 hr (15 org). Jalan 10 hr, libur 5 hr → +?</text>' +
          '<line x1="12" y1="28" x2="410" y2="28" stroke="#DC2626" stroke-width="2.2" stroke-linecap="round"/>' +
          /* Langkah 1: Sisa hari */
          '<rect x="16" y="42" width="206" height="30" rx="8" fill="rgba(254,240,138,.72)"/>' +
          '<text x="119" y="62" text-anchor="middle" font-size="13.5" font-weight="700" fill="#102C52">Sisa = 30 − 10 − 5 = 15 hr</text>' +
          /* Langkah 2: Rumus Sakti + coretan 15 atas-bawah */
          '<text x="24" y="114" font-size="14.5" font-weight="700" fill="#102C52">Tambah =</text>' +
          '<text x="150" y="102" text-anchor="middle" font-size="15" font-weight="700" fill="#102C52">15 × 5</text>' +
          '<line x1="112" y1="110" x2="188" y2="110" stroke="#102C52" stroke-width="2.2"/>' +
          '<text x="150" y="132" text-anchor="middle" font-size="15" font-weight="700" fill="#102C52">15</text>' +
          /* Coretan merah 15 atas & bawah */
          '<line x1="120" y1="104" x2="146" y2="86" stroke="#DC2626" stroke-width="2.6"/>' +
          '<line x1="136" y1="136" x2="164" y2="118" stroke="#DC2626" stroke-width="2.6"/>' +
          /* Hasil dilingkari */
          '<text x="208" y="114" font-size="15" font-weight="700" fill="#102C52">=</text>' +
          '<rect x="228" y="92" width="136" height="36" rx="16" fill="rgba(187,247,208,.75)" stroke="#DC2626" stroke-width="2.4"/>' +
          '<text x="296" y="116" text-anchor="middle" font-size="16" font-weight="700" fill="#065F46">5 pekerja!</text>' +
          '<text x="352" y="62" text-anchor="middle" font-size="12.5" font-weight="700" fill="#DC2626">Coret 15 atas-bawah</text>' +
          '<text x="352" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#475569">→ 3 detik langsung kelar!</text>' +
        '</svg>'
      ];
      function setEx(i) {
        card.querySelectorAll("[data-cex]").forEach(function (x) { x.classList.toggle("is-on", +x.dataset.cex === i); });
        card.querySelector("#skdCerEx").innerHTML = CER_EX[i] || CER_EX[0];
      }
      setEx(0);

      var rng = card.querySelector("#skdCerRng");
      function drawSvg(val, res) {
        var isBalik = mode === "balik";
        var s =
          '<svg viewBox="0 0 460 154" width="100%" style="max-width:460px;display:block;margin:0 auto" font-family="Coret,cursive" role="img" aria-label="Coret-coretan perbandingan senilai kali silang dan berbalik nilai kali lurus">' +
          /* Panel Kiri: SENILAI */
          '<rect x="6" y="8" width="216" height="138" rx="12" fill="' + (isBalik ? "#F8FAFC" : "#EFF6FF") + '" stroke="' + (isBalik ? "#94A3B8" : "#1D4ED8") + '" stroke-width="' + (isBalik ? "1.6" : "2.4") + '"/>' +
          '<text x="114" y="27" text-anchor="middle" font-size="13" font-weight="700" fill="#1D4ED8">SENILAI (A↑  B↑)</text>' +
          '<text x="114" y="43" text-anchor="middle" font-size="11" font-weight="700" fill="#DC2626">Rumus: KALI SILANG (✕)</text>' +
          '<text x="58" y="68" text-anchor="middle" font-size="12.5" font-weight="700" fill="#102C52">2 L</text>' +
          '<text x="170" y="68" text-anchor="middle" font-size="12.5" font-weight="700" fill="#102C52">30 km</text>' +
          '<text x="58" y="106" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0F766E">' + (isBalik ? "6 L" : val + " L") + '</text>' +
          '<text x="170" y="106" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0F766E">' + (isBalik ? "90 km" : res + " km") + '</text>' +
          '<line x1="78" y1="65" x2="144" y2="101" stroke="#DC2626" stroke-width="2" stroke-dasharray="4 3"/>' +
          '<line x1="78" y1="101" x2="144" y2="65" stroke="#DC2626" stroke-width="2" stroke-dasharray="4 3"/>' +
          '<text x="114" y="132" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">2 × ' + (isBalik ? 90 : res) + ' = ' + (isBalik ? 6 : val) + ' × 30</text>' +

          /* Panel Kanan: BERBALIK NILAI */
          '<rect x="238" y="8" width="216" height="138" rx="12" fill="' + (isBalik ? "#ECFDF5" : "#F8FAFC") + '" stroke="' + (isBalik ? "#059669" : "#94A3B8") + '" stroke-width="' + (isBalik ? "2.4" : "1.6") + '"/>' +
          '<text x="346" y="27" text-anchor="middle" font-size="13" font-weight="700" fill="#065F46">BERBALIK (A↑  B↓)</text>' +
          '<text x="346" y="43" text-anchor="middle" font-size="11" font-weight="700" fill="#DC2626">Rumus: KALI LURUS (══)</text>' +
          /* Mini stikman + panah */
          '<circle cx="264" cy="60" r="5" fill="none" stroke="#102C52" stroke-width="1.8"/>' +
          '<line x1="264" y1="65" x2="264" y2="77" stroke="#102C52" stroke-width="1.8"/>' +
          '<line x1="258" y1="70" x2="270" y2="70" stroke="#102C52" stroke-width="1.8"/>' +
          '<text x="302" y="68" text-anchor="middle" font-size="12.5" font-weight="700" fill="#102C52">6 org</text>' +
          '<line x1="326" y1="64" x2="366" y2="64" stroke="#DC2626" stroke-width="2.2"/>' +
          '<text x="404" y="68" text-anchor="middle" font-size="12.5" font-weight="700" fill="#102C52">12 hr</text>' +
          '<text x="302" y="106" text-anchor="middle" font-size="12.5" font-weight="700" fill="#065F46">' + (isBalik ? val + " org" : "18 org") + '</text>' +
          '<line x1="326" y1="102" x2="366" y2="102" stroke="#DC2626" stroke-width="2.2"/>' +
          '<text x="404" y="106" text-anchor="middle" font-size="12.5" font-weight="700" fill="#065F46">' + (isBalik ? res + " hr" : "4 hr") + '</text>' +
          '<text x="346" y="132" text-anchor="middle" font-size="11" font-weight="700" fill="#065F46">' + (isBalik ? val + " × " + res : "18 × 4") + ' = 6 × 12 = 72</text>' +
          '</svg>';
        card.querySelector("#skdCerSvg").innerHTML = s;
      }

      function upd() {
        if (mode === "balik") {
          var p = +rng.value, h = Math.round((72 / p) * 10) / 10;
          var men = Array(Math.min(12, Math.round(p / 2))).fill("🧍").join("");
          drawSvg(p, h);
          card.querySelector("#skdCerTx").innerHTML =
            '<div style="font-size:17px;letter-spacing:2px">' + men + "</div>" +
            "<b>" + p + " pekerja</b> menyelesaikan proyek dalam <b>" + h + " hari</b> (Kali Lurus: " + p + " × " + h + " = <b>72</b>).<br>" +
            "<small>Makin BANYAK pekerja → makin SEDIKIT hari (<b>Berbalik Nilai!</b>)</small>";
        } else {
          var l = +rng.value, km = l * 15;
          drawSvg(l, km);
          card.querySelector("#skdCerTx").innerHTML =
            '<div style="font-size:17px;letter-spacing:2px">⛽ ' + l + ' Liter → 🚗 ' + km + ' km</div>' +
            "<b>" + l + " liter bensin</b> menempuh jarak <b>" + km + " km</b> (Kali Silang: " + l + "/2 = " + km + "/30).<br>" +
            "<small>Makin BANYAK bensin → makin JAUH jarak (<b>Senilai!</b>)</small>";
        }
      }

      card.addEventListener("click", function (e) {
        var ex = e.target.closest("[data-cex]");
        if (ex) { setEx(+ex.dataset.cex); return; }
        var b = e.target.closest("[data-cm]");
        if (!b) return;
        mode = b.dataset.cm;
        card.querySelectorAll("[data-cm]").forEach(function (x) { x.classList.toggle("is-on", x.dataset.cm === mode); });
        if (mode === "balik") { rng.min = "3"; rng.max = "24"; rng.step = "3"; rng.value = "6"; }
        else { rng.min = "2"; rng.max = "16"; rng.step = "2"; rng.value = "6"; }
        upd();
      });
      rng.addEventListener("input", upd);
      upd();
    }

    /* #18 Perisai Garuda 5 Sila Explorer (pancasila) */
    function mountGarudaExplorer(mat) {
      if (!mat || mat.querySelector("#skdSilaLab")) return;
      if (curLesId() && curLesId() !== "pilar") return;
      var txt = (mat.querySelector("h3") || {}).textContent || "";
      if (!/Pancasila/i.test(txt)) return;
      var SILA = [
        { k: "★ Sila 1", t: "Ketuhanan (Bintang)", d: "Fokus: kebebasan beribadah, toleransi antarumat, tidak memaksakan agama, tidak menghakimi ibadah orang lain." },
        { k: "⛓️ Sila 2", t: "Kemanusiaan (Rantai)", d: "Fokus: martabat & nyawa manusia, HAM, empati, bantu korban bencana, anti-bully, tidak semena-mena." },
        { k: "🌳 Sila 3", t: "Persatuan (Beringin)", d: "Fokus: cinta tanah air, produk lokal, persatuan lintas suku/daerah, rela berkorban untuk bangsa & NKRI." },
        { k: "🐃 Sila 4", t: "Kerakyatan (Banteng)", d: "Fokus: musyawarah mufakat, tidak memaksakan kehendak saat rapat, hormati & laksanakan keputusan bersama." },
        { k: "🌾 Sila 5", t: "Keadilan Sosial (Padi Kapas)", d: "Fokus: pemerataan kesejahteraan, upah/hak layak, subsidi tepat sasaran, tidak bergaya hidup mewah, hak & kewajiban seimbang." }
      ];
      var card = document.createElement("div");
      card.id = "skdSilaLab";
      card.className = "skd-buku-card";
      card.innerHTML =
        '<div class="bk-hd"><b>Explorer 5 Perisai Garuda (Anti-Tertukar Sila!)</b></div>' +
        '<div class="skd-lab-ctrl">' +
        SILA.map(function (s, i) { return '<button type="button" class="skd-lab-b' + (i === 1 ? " is-on" : "") + '" data-sl="' + i + '">' + s.k + "</button>"; }).join("") +
        "</div>" +
        '<div class="skd-lab-info" id="skdSilaTx"></div>';
      mat.appendChild(card);

      function setS(i) {
        var s = SILA[i];
        card.querySelectorAll("[data-sl]").forEach(function (b) { b.classList.toggle("is-on", +b.dataset.sl === i); });
        card.querySelector("#skdSilaTx").innerHTML = "<b>" + s.t + ":</b> " + s.d;
      }
      card.addEventListener("click", function (e) { var b = e.target.closest("[data-sl]"); if (b) setS(+b.dataset.sl); });
      setS(1);
    }

    /* #19 Visual Pecahan Istimewa Wheel (hitung) */
    function mountPecahanWheel(mat) {
      if (!mat || mat.querySelector("#skdPecLab")) return;
      if (curLesId() && curLesId() !== "numerik") return;
      var txt = (mat.querySelector("h3") || {}).textContent || "";
      if (!/Berhitung|Hitung/i.test(txt)) return;
      var FRAC = [
        ["1/8", "12,5%", "0,125"], ["3/8", "37,5%", "0,375"], ["5/8", "62,5%", "0,625"], ["7/8", "87,5%", "0,875"],
        ["1/6", "16,67%", "0,1667"], ["5/6", "83,33%", "0,8333"], ["1/3", "33,33%", "0,3333"], ["2/3", "66,67%", "0,6667"]
      ];
      var card = document.createElement("div");
      card.id = "skdPecLab";
      card.className = "skd-buku-card";
      card.innerHTML =
        '<div class="bk-hd"><b>Roda Pecahan Istimewa Kilat (Ketuk untuk Konversi!)</b></div>' +
        '<div class="skd-lab-ctrl">' +
        FRAC.map(function (f, i) { return '<button type="button" class="skd-lab-b' + (i === 0 ? " is-on" : "") + '" data-fi="' + i + '">' + f[0] + "</button>"; }).join("") +
        "</div>" +
        '<div class="skd-lab-info" id="skdPecTx" style="text-align:center;font-size:15px"></div>';
      mat.appendChild(card);

      function setF(i) {
        var f = FRAC[i];
        card.querySelectorAll("[data-fi]").forEach(function (b) { b.classList.toggle("is-on", +b.dataset.fi === i); });
        card.querySelector("#skdPecTx").innerHTML = "<b>" + f[0] + "</b>  =  <b style=\"color:#0F766E\">" + f[1] + "</b>  =  <b>" + f[2] + "</b>";
      }
      card.addEventListener("click", function (e) { var b = e.target.closest("[data-fi]"); if (b) setF(+b.dataset.fi); });
      setF(0);
    }

    /* ======================================================================
       #40 PEJUANG HALL OF FAME — PERSONAL TROPHY SHELF (Progres Saya -> Target)
       ====================================================================== */
    function renderTrophyInner(card) {
      var prog = {}, hist = [], streak = {};
      try { prog = JSON.parse(lget("skd-progress") || "{}") || {}; } catch (e) {}
      try { hist = JSON.parse(lget("arena-hist") || "[]") || []; } catch (e) {}
      try { streak = JSON.parse(lget("skd-streak") || "{}") || {}; } catch (e) {}
      var doneQ = Object.keys(prog).length;
      var bestTot = hist.reduce(function (m, h) { return Math.max(m, +(h && h.tot) || 0); }, 0);
      var bestStr = +(streak.best || streak.n || 0);

      var trophies = [
        { ic: "🚀", t: "Pejuang Pertama", s: "Mulai belajar", on: doneQ >= 1 || hist.length >= 1 },
        { ic: "🔥", t: "Streak 7 Hari", s: bestStr + "/7 hari", on: bestStr >= 7 },
        { ic: "💯", t: "100 Soal Paham", s: doneQ + "/100 soal", on: doneQ >= 100 },
        { ic: "🎯", t: "Tryout Perdana", s: hist.length + " paket TO", on: hist.length >= 1 },
        { ic: "🏆", t: "Tembus 400+", s: "Rekor: " + bestTot, on: bestTot >= 400 },
        { ic: "👑", t: "NIP Ready", s: "Rekor 430+", on: bestTot >= 430 }
      ];

      card.innerHTML =
        '<div class="skd-hm-head"><h3 style="margin:0;font-size:15px">🏆 Pejuang Hall of Fame (Rak Piala)</h3><span class="skd-cmd-tag">' + trophies.filter(function (x) { return x.on; }).length + "/" + trophies.length + " Terbuka</span></div>" +
        '<div class="skd-trophy-grid">' +
        trophies.map(function (t) {
          return '<div class="skd-trophy ' + (t.on ? "is-on" : "is-lock") + '"><div class="skd-trophy-ic">' + t.ic + '</div><div class="skd-trophy-t">' + esc(t.t) + '</div><div class="skd-trophy-s">' + esc(t.s) + "</div></div>";
        }).join("") +
        "</div>";
    }

    function mountTrophyShelf(forceRefresh) {
      var host = document.getElementById("skdPgPlus");
      if (!host) return;
      var card = document.getElementById("skdTrophyCard");
      if (card) {
        if (forceRefresh) renderTrophyInner(card);
        return;
      }
      var activeTabEl = document.querySelector("#bpPanel .pg-tab.is-on");
      var curTab = activeTabEl ? (activeTabEl.dataset.pgtab || "peta") : "peta";

      card = document.createElement("div");
      card.id = "skdTrophyCard";
      card.className = "pgx-card skd-hm-card";
      card.style.display = curTab === "target" ? "" : "none";
      renderTrophyInner(card);
      host.appendChild(card);
    }

    /* ======================================================================
       #41 WAKE LOCK API (Tahan Layar Nyala)
       ====================================================================== */
    var wakeLock = null, wakeWanted = false;
    function syncWakeBtn(on) {
      var b = document.getElementById("skdByWake");
      if (b) b.classList.toggle("is-on", !!on);
    }
    async function toggleWakeLock(btn) {
      if (!("wakeLock" in navigator)) {
        showToast("☀️ Browser ini belum mendukung Wake Lock API — atur timeout layar di pengaturan HP ya!");
        return;
      }
      if (wakeLock) {
        wakeWanted = false;
        try { await wakeLock.release(); } catch (e) {}
        wakeLock = null;
        if (btn) btn.classList.remove("is-on");
        syncWakeBtn(false);
        showToast("🌙 Mode Tahan Layar Nyala dimatikan.");
        return;
      }
      try {
        wakeLock = await navigator.wakeLock.request("screen");
        wakeWanted = true;
        if (btn) btn.classList.add("is-on");
        syncWakeBtn(true);
        showToast("☀️ Layar ditahan tetap nyala selama lu baca materi!");
      } catch (e) {
        showToast("Tidak bisa mengaktifkan Wake Lock saat ini.");
      }
    }
    document.addEventListener("visibilitychange", function () {
      if (wakeWanted && document.visibilityState === "visible" && navigator.wakeLock) {
        navigator.wakeLock.request("screen").then(function (w) { wakeLock = w; syncWakeBtn(true); }).catch(function () {});
      }
    });

    /* ======================================================================
       #42 BATTERY-SAVER AUTO-MODE (<20%)
       ====================================================================== */
    var prevThemeBeforeBat = null;
    function enableBatterySaver(on) {
      var next = !!on;
      document.documentElement.classList.toggle("skd-bat-save", next);
      if (next) {
        var root = document.documentElement;
        prevThemeBeforeBat = lget("skd-theme-preset") || (root.classList.contains("skd-sepia") ? "sepia" : (root.getAttribute("data-theme-preset") || root.getAttribute("data-theme") || "light"));
        if (typeof window.__skdApplyTheme === "function") window.__skdApplyTheme("amoled");
      } else if (prevThemeBeforeBat && typeof window.__skdApplyTheme === "function") {
        window.__skdApplyTheme(prevThemeBeforeBat);
        prevThemeBeforeBat = null;
      }
    }
    function checkBattery() {
      try {
        if (!navigator.getBattery) return;
        navigator.getBattery().then(function (bat) {
          if (bat.level <= 0.2 && !bat.charging && !sessionStorage.getItem("skd-bat-asked")) {
            sessionStorage.setItem("skd-bat-asked", "1");
            showToast("🔋 Baterai tinggal " + Math.round(bat.level * 100) + "%! Aktifkan Mode Hemat Baterai (AMOLED)?", "Aktifkan", function () {
              enableBatterySaver(true);
            });
          }
        }).catch(function () {});
      } catch (e) {}
    }

    /* ======================================================================
       #49 AUTO-BACKUP MINGGUAN (.json) REMINDER + 1-KLIK EXPORT JSON
       ====================================================================== */
    function downloadBackupJson() {
      try {
        var dump = { app: "Saku CPNS", exportedAt: new Date().toISOString(), data: {} };
        for (var i = 0; i < localStorage.length; i++) {
          var k = localStorage.key(i);
          if (k && /^(skd-|mat-|arena-|pd-|saku-)/.test(k)) dump.data[k] = localStorage.getItem(k);
        }
        var blob = new Blob([JSON.stringify(dump, null, 2)], { type: "application/json" });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = "saku-cpns-backup-" + new Date().toISOString().slice(0, 10) + ".json";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function () { try { URL.revokeObjectURL(url); } catch (e) {} }, 1000);
        lset("skd-last-bak-at", String(Date.now()));
        showToast("💾 Cadangan progres .json berhasil diunduh!");
        return true;
      } catch (e) {
        showToast("Gagal membuat file backup .json.");
        return false;
      }
    }
    function checkWeeklyBackup() {
      try {
        var prog = lget("skd-progress");
        if (!prog || prog.length < 20) return;
        var last = +lget("skd-last-bak-at") || 0;
        if (last && (Date.now() - last) < 7 * 86400000) return;
        if (sessionStorage.getItem("skd-bak-rem")) return;
        sessionStorage.setItem("skd-bak-rem", "1");
        setTimeout(function () {
          showToast("💾 Sudah 7 hari nih — mau simpan cadangan progres ke file .json?", "Unduh .json", downloadBackupJson);
        }, 6500);
      } catch (e) {}
    }

    /* ======================================================================
       MOUNT ALL LABS & EXTEND ALAT CEPAT + CTRL+K (Zero Duplicates!)
       ====================================================================== */
    function tick() {
      var lesson = document.getElementById("lesson");
      if (lesson && !lesson.hidden) {
        var mat = lesson.querySelector(".subm, .lc.materi");
        if (mat) {
          mountUudLabs(mat);
          mountBhsLab(mat);
          mountDeretLab(mat);
          mountBandingLab(mat);
          mountMejaBundarLab(mat);
          mountCeritaLab(mat);
          mountGarudaExplorer(mat);
          mountPecahanWheel(mat);
        }
      }
      mountTrophyShelf();

      var byRow = document.getElementById("skdByRow");
      if (byRow && !byRow.querySelector("#skdByTkp45")) {
        byRow.insertAdjacentHTML("beforeend",
          '<button type="button" class="skd-u-pill" id="skdByTkp45">🎯 TKP 4 vs 5</button>' +
          '<button type="button" class="skd-u-pill" id="skdByPasal">⚡ Pasal Duel</button>' +
          '<button type="button" class="skd-u-pill" id="skdByEyd">✍️ Baku EYD V</button>' +
          '<button type="button" class="skd-u-pill" id="skdByWake">☀️ Tahan Layar</button>'
        );
        byRow.querySelector("#skdByTkp45").onclick = openTkp45Trainer;
        byRow.querySelector("#skdByPasal").onclick = openPasalDuel;
        byRow.querySelector("#skdByEyd").onclick = openEydSwipe;
        byRow.querySelector("#skdByWake").onclick = function () { toggleWakeLock(this); };
      }
    }

    function registerCmds() {
      if (typeof window.__skdCmdAdd !== "function") return;
      [
        { l: "Trainer TKP: Beda Tipis Skor 5 vs Skor 4", tag: "TKP", fn: openTkp45Trainer },
        { l: "Pasal Duel 30 Detik (UUD 1945)", tag: "TWK", fn: openPasalDuel },
        { l: "Duel Kata Baku vs Tidak Baku EYD V", tag: "EYD V", fn: openEydSwipe },
        { l: "Tahan Layar Nyala (Wake Lock)", tag: "Layar", fn: function () { toggleWakeLock(null); } },
        { l: "Toggle Mode Hemat Baterai (AMOLED + Tanpa Animasi)", tag: "Hemat", fn: function () {
          var next = !document.documentElement.classList.contains("skd-bat-save");
          enableBatterySaver(next);
          showToast(next ? "🔋 Mode Hemat Baterai aktif (AMOLED + tanpa animasi)." : "⚡ Mode Hemat Baterai dimatikan.");
        } },
        { l: "Unduh Backup Progres (.json)", tag: "Backup", fn: downloadBackupJson }
      ].forEach(window.__skdCmdAdd);
    }

    function init() {
      registerCmds();
      tick();
      checkBattery();
      checkWeeklyBackup();
      var lsn = document.getElementById("lesson");
      if (lsn) new MutationObserver(function () { if (!lsn._lbT) lsn._lbT = setTimeout(function () { lsn._lbT = 0; tick(); }, 60); }).observe(lsn, { childList: true, subtree: true, attributes: true, attributeFilter: ["hidden"] });
      var vp = document.getElementById("view-progres");
      if (vp) new MutationObserver(function () { if (!vp._lbT) vp._lbT = setTimeout(function () { vp._lbT = 0; tick(); }, 80); }).observe(vp, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
      window.addEventListener("skd-pd-change", function () { setTimeout(function () { mountTrophyShelf(true); }, 120); });
      document.addEventListener("click", function () { setTimeout(tick, 90); }, { passive: true });
      window.__skdLabs = {
        tkp45: openTkp45Trainer,
        pasalDuel: openPasalDuel,
        eydSwipe: openEydSwipe,
        wakeLock: toggleWakeLock,
        batterySaver: enableBatterySaver,
        backupJson: downloadBackupJson,
        refreshTrophy: function () { mountTrophyShelf(true); }
      };
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
    else init();
  } catch (e) {
    try { console.error("ux-labs-v182", e); } catch (_) {}
  }
})();
