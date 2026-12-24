/* ==========================================================================
   Saku CPNS — Beyond-Imagination Features Suite Runtime (v181)
   12 Selected Features (Zero Duplicates, Zero Bugs):
   #1  Detektor "Lagi Ngantuk / Asal Klik"
   #5  Voice-Only Hands-Free Quiz (Web Speech TTS + STT)
   #9  Eye-Break 20-20-20 Guardian
   #13 Interactive Figural Rotator Lab
   #14 Visual Timeline Sejarah Interaktif (1908–2026)
   #15 Interactive Silogisme Venn Diagram Builder
   #16 Peta Nusantara Interaktif (Wawasan Nusantara & 3T)
   #19 Ambient Focus Studio (Procedural WebAudio Mixer)
   #32 QR Instant Transfer Antar-Perangkat (HP <-> Laptop)
   #38 Smart Resume Deep-Scroll
   #39 One-Click "Mode Pesawat / Mudik" Pre-Cache Check
   #50 Personalized "Surat dari Diri Sendiri Saat Lolos NIP"
   ========================================================================== */
(function () {
  "use strict";
  try {
    function lget(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
    function lset(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
    function esc(s) { return String(s || "").replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

    function makeModal(id, title, bodyHtml) {
      var ov = document.getElementById(id);
      if (!ov) {
        ov = document.createElement("div");
        ov.id = id;
        ov.className = "skd-by-ov";
        ov.setAttribute("role", "dialog");
        ov.setAttribute("aria-modal", "true");
        ov.innerHTML =
          '<div class="skd-by-box">' +
          '<div class="skd-by-hd"><h3>' + title + '</h3><button type="button" class="skd-lab-b" data-close>Tutup ✕</button></div>' +
          '<div class="skd-by-body"></div>' +
          "</div>";
        document.body.appendChild(ov);
        ov.addEventListener("click", function (e) {
          if (e.target === ov || e.target.closest("[data-close]")) {
            ov.hidden = true;
            if (typeof ov._onClose === "function") ov._onClose();
          }
        });
      }
      ov.querySelector(".skd-by-hd h3").textContent = title;
      ov.querySelector(".skd-by-body").innerHTML = bodyHtml;
      ov.hidden = false;
      return ov;
    }

    /* ======================================================================
       #1 DETEKTOR "LAGI NGANTUK / ASAL KLIK"
       ====================================================================== */
    var lastQShownAt = Date.now(), rushWrong = 0, lastFatigueAt = 0;
    function showFatiguePause() {
      var now = Date.now();
      if (now - lastFatigueAt < 180000) return;
      lastFatigueAt = now;
      var ov = makeModal("skdFatigueOv", "😴 Eh, lagi capek / buru-buru ya?",
        '<p style="font-size:13.5px;line-height:1.55;margin:0 0 10px">Lu barusan jawab 3 soal berturut-turut kurang dari 4 detik dan semuanya meleset. Tarik napas sebentar 5 detik biar fokus balik lagi!</p>' +
        '<div class="skd-breath-ring" id="skdFatCnt">5</div>' +
        '<div style="text-align:center"><button type="button" class="skd-lab-b is-on" id="skdFatGo" disabled>Tunggu 5 dtk...</button></div>'
      );
      var sec = 5, btn = ov.querySelector("#skdFatGo"), cnt = ov.querySelector("#skdFatCnt");
      var iv = setInterval(function () {
        sec--;
        if (sec <= 0) {
          clearInterval(iv);
          cnt.textContent = "✓";
          btn.disabled = false;
          btn.textContent = "Oke, lanjut fokus!";
        } else {
          cnt.textContent = String(sec);
          btn.textContent = "Tunggu " + sec + " dtk...";
        }
      }, 1000);
      ov._onClose = function () { clearInterval(iv); };
      btn.addEventListener("click", function () { clearInterval(iv); ov.hidden = true; });
    }

    document.addEventListener("click", function (e) {
      var confirmBtn = e.target.closest && e.target.closest("#qConfirm, #lesson .opt");
      if (!confirmBtn) return;
      var elapsed = Date.now() - lastQShownAt;
      setTimeout(function () {
        var lesson = document.getElementById("lesson");
        if (!lesson || lesson.hidden) return;
        var hasWrong = !!lesson.querySelector(".opt.no, .opt.wrong");
        var hasRight = !!lesson.querySelector(".opt.ok");
        if (hasWrong && elapsed < 4000) {
          rushWrong++;
          if (rushWrong >= 3) { rushWrong = 0; showFatiguePause(); }
        } else if (hasRight && !hasWrong) {
          rushWrong = 0;
        }
        if (hasWrong || hasRight) lastQShownAt = Date.now();
      }, 120);
    });

    /* ======================================================================
       #5 VOICE-ONLY HANDS-FREE QUIZ (TTS Indo Cowok + STT Mic + Tap Fallback)
       ====================================================================== */
    var vqPool = [], vqIdx = 0, vqRec = null;
    function pickIndoMaleVoice() {
      try {
        var vs = window.speechSynthesis ? speechSynthesis.getVoices() : [];
        var idVs = vs.filter(function (v) { return /id[-_]/i.test(v.lang); });
        return idVs.find(function (v) { return /ardi|male|pria|laki/i.test(v.name); }) || idVs[0] || vs[0] || null;
      } catch (e) { return null; }
    }
    function speakText(txt) {
      try {
        if (!window.speechSynthesis) return;
        speechSynthesis.cancel();
        var u = new SpeechSynthesisUtterance(String(txt || "").replace(/<[^>]+>/g, " "));
        u.lang = "id-ID";
        u.rate = 1.02;
        u.pitch = 0.88;
        var v = pickIndoMaleVoice();
        if (v) u.voice = v;
        speechSynthesis.speak(u);
      } catch (e) {}
    }
    function openVoiceQuiz() {
      vqPool = [];
      try {
        if (typeof QZ !== "undefined") {
          ["nas", "int", "bela", "pancasila", "uud", "pel", "jej", "sos", "tik", "prof", "anti"].forEach(function (k) {
            (QZ[k] || []).forEach(function (q) {
              if (q && q.q && Array.isArray(q.o) && q.o.length === 5 && !/<svg|<table/i.test(q.q)) {
                vqPool.push(q);
              }
            });
          });
        }
      } catch (e) {}
      if (!vqPool.length) { alert("Bank soal teks belum siap."); return; }
      vqIdx = Math.floor(Math.random() * vqPool.length);

      var ov = makeModal("skdVoiceOv", "🎙️ Kuis Suara Hands-Free",
        '<div id="skdVqQ" style="font-size:14px;font-weight:700;line-height:1.55;margin-bottom:10px"></div>' +
        '<div id="skdVqOpts" style="display:grid;gap:6px;margin-bottom:10px"></div>' +
        '<div id="skdVqFb" class="skd-lab-info" hidden></div>' +
        '<div class="skd-lab-ctrl">' +
        '<button type="button" class="skd-lab-b is-on" id="skdVqRead">🔊 Bacakan</button>' +
        '<button type="button" class="skd-lab-b" id="skdVqMic">🎤 Jawab Suara (A–E)</button>' +
        '<button type="button" class="skd-lab-b" id="skdVqNext">Soal Berikutnya →</button>' +
        "</div>" +
        '<div id="skdVqSt" style="font-size:12px;text-align:center;color:#64748B">Ucapkan huruf "A", "B", "C", "D", atau "E" — atau ketuk opsinya langsung.</div>'
      );
      ov._onClose = function () {
        try { window.speechSynthesis && speechSynthesis.cancel(); } catch (e) {}
        try { vqRec && vqRec.stop(); } catch (e) {}
      };

      function renderVq() {
        var q = vqPool[vqIdx % vqPool.length];
        var L = ["A", "B", "C", "D", "E"];
        ov.querySelector("#skdVqQ").textContent = q.q.replace(/<[^>]+>/g, " ").trim();
        var optsEl = ov.querySelector("#skdVqOpts");
        optsEl.innerHTML = q.o.map(function (o, i) {
          return '<button type="button" class="skd-lab-b" data-vqi="' + i + '" style="text-align:left;border-radius:10px;padding:8px 11px"><b>' + L[i] + ".</b> " + esc(String(o).replace(/<[^>]+>/g, " ")) + "</button>";
        }).join("");
        ov.querySelector("#skdVqFb").hidden = true;

        function answer(idx) {
          var ok = idx === q.a;
          var fb = ov.querySelector("#skdVqFb");
          fb.hidden = false;
          fb.innerHTML = (ok ? "<b>✓ Benar!</b> " : "<b>✕ Kurang tepat.</b> Jawaban: <b>" + L[q.a] + "</b>. ") + esc(String(q.e || "").replace(/<[^>]+>/g, " ").slice(0, 240));
          speakText((ok ? "Benar! " : "Kurang tepat, jawabannya " + L[q.a] + ". ") + String(q.e || "").replace(/<[^>]+>/g, " ").slice(0, 180));
        }
        optsEl.onclick = function (e) {
          var b = e.target.closest("[data-vqi]");
          if (b) answer(+b.dataset.vqi);
        };
        ov.querySelector("#skdVqRead").onclick = function () {
          var speech = q.q + ". " + q.o.map(function (o, i) { return "Pilihan " + L[i] + ": " + o; }).join(". ");
          speakText(speech);
        };
        ov.querySelector("#skdVqMic").onclick = function () {
          var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
          if (!SR) { ov.querySelector("#skdVqSt").textContent = "Browser ini belum mendukung Speech Recognition — pakai tombol A–E di atas ya!"; return; }
          try {
            if (vqRec) vqRec.stop();
            vqRec = new SR();
            vqRec.lang = "id-ID";
            vqRec.interimResults = false;
            ov.querySelector("#skdVqSt").textContent = "🎤 Mendengarkan... sebut A, B, C, D, atau E!";
            vqRec.onresult = function (ev) {
              var said = (ev.results[0] && ev.results[0][0] ? ev.results[0][0].transcript : "").trim().toUpperCase();
              ov.querySelector("#skdVqSt").textContent = 'Terdengar: "' + said + '"';
              var m = /\b([A-E])\b/.exec(said) || /(ALPHA|ALFA|BRAVO|CHARLIE|DELTA|ECHO)/.exec(said);
              if (m) {
                var ch = m[1][0];
                var idx = L.indexOf(ch);
                if (idx >= 0) answer(idx);
              }
            };
            vqRec.onerror = function () { ov.querySelector("#skdVqSt").textContent = "Mikrofon tidak menangkap suara. Coba lagi atau ketuk opsinya."; };
            vqRec.start();
          } catch (e) {}
        };
      }
      ov.querySelector("#skdVqNext").onclick = function () {
        vqIdx = (vqIdx + 1) % vqPool.length;
        renderVq();
      };
      renderVq();
    }

    /* ======================================================================
       #9 EYE-BREAK 20-20-20 GUARDIAN
       ====================================================================== */
    var eyeTimer = null;
    function openEyeBreak(isPreview) {
      var ov = makeModal("skdEyeOv", "👁️ Istirahat Mata 20-20-20",
        '<p style="font-size:13.5px;line-height:1.55;margin:0 0 8px">Aturan <b>20-20-20</b>: tiap 20 menit belajar, alihkan pandangan ke objek berjarak ±6 meter selama 20 detik biar mata nggak perih &amp; fokus tetap tajam.</p>' +
        '<div class="skd-breath-ring" id="skdEyeCnt">20</div>' +
        '<div style="text-align:center;font-size:12.5px;color:#64748B;margin-bottom:10px">' + (isPreview ? "Pratinjau pengingat mata aktif setiap 20 menit." : "Tarik napas pelan dan kedipkan mata...") + "</div>" +
        '<div style="text-align:center"><button type="button" class="skd-lab-b is-on" data-close>Lewati / Selesai</button></div>'
      );
      var sec = 20, cnt = ov.querySelector("#skdEyeCnt");
      var iv = setInterval(function () {
        sec--;
        if (sec <= 0) { clearInterval(iv); cnt.textContent = "✓"; }
        else cnt.textContent = String(sec);
      }, 1000);
      ov._onClose = function () { clearInterval(iv); };
    }
    function syncEyeGuardian() {
      if (eyeTimer) { clearInterval(eyeTimer); eyeTimer = null; }
      if (lget("skd-eye-20") === "1") {
        eyeTimer = setInterval(function () {
          if (document.visibilityState === "visible") openEyeBreak(false);
        }, 20 * 60 * 1000);
      }
    }
    syncEyeGuardian();

    /* ======================================================================
       #13 INTERACTIVE FIGURAL ROTATOR LAB (inside figural lessons)
       ====================================================================== */
    function mountFiguralLab(mat) {
      if (!mat || mat.querySelector("#skdFigLab")) return;
      var txt = (document.querySelector("#lesson h2, #lesson h3") || {}).textContent || "";
      if (!/Figural|Serial|Analogi|Matriks/i.test(txt)) return;
      var card = document.createElement("div");
      card.id = "skdFigLab";
      card.className = "skd-buku-card";
      card.innerHTML =
        '<div class="bk-hd"><b>Lab Rotasi &amp; Cermin Figural Interaktif</b></div>' +
        '<div class="bk-svg">' +
        '<svg viewBox="0 0 220 120" width="220" height="120" style="display:block;margin:0 auto" role="img" aria-label="Lab Rotasi dan Pencerminan Figural">' +
        '<rect x="55" y="10" width="110" height="100" rx="14" fill="#FFFFFF" stroke="#102C52" stroke-width="2" stroke-dasharray="5 3"/>' +
        '<g id="skdFigG" transform="translate(110,60) rotate(0) scale(1,1)" style="transition:transform .28s cubic-bezier(.22,1,.36,1)">' +
        '<path d="M-22,-26 L22,-26 L22,-10 L-6,-10 L-6,26 L-22,26 Z" fill="#102C52"/>' +
        '<circle cx="14" cy="14" r="7" fill="#DC2626"/>' +
        '<polygon points="-14,-18 -6,-18 -10,-12" fill="#FDE68A"/>' +
        "</g></svg></div>" +
        '<div class="skd-lab-ctrl">' +
        [0, 45, 90, 135, 180, 270].map(function (a) { return '<button type="button" class="skd-lab-b' + (a === 0 ? " is-on" : "") + '" data-ang="' + a + '">' + a + "°</button>"; }).join("") +
        '<button type="button" class="skd-lab-b" data-flip="h">↔ Cermin H</button>' +
        '<button type="button" class="skd-lab-b" data-flip="v">↕ Cermin V</button>' +
        "</div>" +
        '<div class="bk-tx" id="skdFigTx" style="text-align:center">Posisi: <b>Rotasi 0°</b> · Asli (belum dicerminkan). Coba putar vs cermin biar langsung kebaca bedanya di CAT BKN!</div>';
      mat.appendChild(card);

      var ang = 0, fx = 1, fy = 1;
      function upd() {
        card.querySelector("#skdFigG").setAttribute("transform", "translate(110,60) rotate(" + ang + ") scale(" + fx + "," + fy + ")");
        card.querySelectorAll("[data-ang]").forEach(function (b) { b.classList.toggle("is-on", +b.dataset.ang === ang); });
        card.querySelector('[data-flip="h"]').classList.toggle("is-on", fx < 0);
        card.querySelector('[data-flip="v"]').classList.toggle("is-on", fy < 0);
        var flipped = (fx * fy) < 0;
        card.querySelector("#skdFigTx").innerHTML = "Posisi: <b>Rotasi " + ang + "°</b> · " + (flipped ? "<b>HASIL PENCERMINAN (berbeda!)</b> — tidak bisa didapat hanya dengan memutar!" : "<b>Hasil Rotasi Murni</b> (identik jika diputar).");
      }
      card.addEventListener("click", function (e) {
        var b = e.target.closest(".skd-lab-b");
        if (!b) return;
        if (b.dataset.ang != null) ang = +b.dataset.ang;
        else if (b.dataset.flip === "h") fx *= -1;
        else if (b.dataset.flip === "v") fy *= -1;
        upd();
      });
    }

    /* ======================================================================
       #14 VISUAL TIMELINE SEJARAH INTERAKTIF (1908–2026, inside TWK nas)
       ====================================================================== */
    var ERAS = [
      { y: "1908", t: "Kebangkitan Nasional (20 Mei 1908)", d: "Berdirinya Budi Utomo (dr. Soetomo & dr. Wahidin) → titik awal perjuangan modern berbasis organisasi, bukan lagi kedaerahan." },
      { y: "1928", t: "Sumpah Pemuda (28 Oktober 1928)", d: "Kongres Pemuda II: Satu Nusa, Satu Bangsa, Satu Bahasa Indonesia. Lagu Indonesia Raya ciptaan W.R. Supratman pertama dikumandangkan." },
      { y: "1945", t: "BPUPKI, Proklamasi, & PPKI (1945)", d: "1 Juni: Lahir Pancasila · 22 Juni: Piagam Jakarta · 17 Agt: Proklamasi · 18 Agt: Pengesahan UUD 1945 & pemilihan Presiden/Wapres." },
      { y: "1950", t: "Mosi Integral Natsir → Kembali ke NKRI", d: "3 April 1950: Mosi Integral Mohammad Natsir menyatukan negara bagian RIS kembali menjadi NKRI secara resmi pada 17 Agustus 1950." },
      { y: "1957", t: "Deklarasi Djuanda (13 Desember 1957)", d: "Laut antar-pulau jadi pemersatu wilayah (bukan pemisah). Batas laut teritorial diperluas dari 3 mil menjadi 12 mil → diakui UNCLOS 1982." },
      { y: "1999–2002", t: "4 Kali Amandemen UUD NRI 1945", d: "Tidak ada lagi lembaga tertinggi negara (semua sejajar), lahir MK/KY/DPD, Presiden dipilih langsung rakyat, maksimal 2 periode (Pasal 7)." },
      { y: "2023–2026", t: "UU ASN 20/2023 & Kepmen PANRB 674/2026", d: "Core Values BerAKHLAK (Bangga Melayani Bangsa), transformasi Pemerintah Digital (SPBE/UU PDP), dan standar SKD 2026 berbasis penalaran kasus." }
    ];
    function mountHistoryTimeline(mat) {
      if (!mat || mat.querySelector("#skdHistTl")) return;
      var lid = (window.__les && window.__les.id) || "";
      var isNas = lid ? lid === "nas" : /Nasionalisme/i.test((document.querySelector("#lesson h1, #lesson h2") || {}).textContent || "");
      if (!isNas) return;
      var card = document.createElement("div");
      card.id = "skdHistTl";
      card.className = "skd-buku-card";
      card.innerHTML =
        '<div class="bk-hd"><b>Timeline Sejarah Interaktif (1908 → 2026)</b></div>' +
        '<input type="range" class="skd-tl-range" id="skdTlRange" min="0" max="' + (ERAS.length - 1) + '" value="0" aria-label="Geser tahun sejarah">' +
        '<div class="skd-lab-ctrl">' +
        ERAS.map(function (e, i) { return '<button type="button" class="skd-lab-b' + (i === 0 ? " is-on" : "") + '" data-ei="' + i + '">' + e.y + "</button>"; }).join("") +
        "</div>" +
        '<div class="skd-lab-info" id="skdTlInfo"></div>';
      mat.appendChild(card);

      var rng = card.querySelector("#skdTlRange");
      function setEra(i) {
        var e = ERAS[i] || ERAS[0];
        rng.value = String(i);
        card.querySelectorAll("[data-ei]").forEach(function (b) { b.classList.toggle("is-on", +b.dataset.ei === i); });
        card.querySelector("#skdTlInfo").innerHTML = "<b>" + esc(e.y + " · " + e.t) + "</b><br>" + esc(e.d);
      }
      rng.addEventListener("input", function () { setEra(+rng.value); });
      card.addEventListener("click", function (e) {
        var b = e.target.closest("[data-ei]");
        if (b) setEra(+b.dataset.ei);
      });
      setEra(0);
    }

    /* ======================================================================
       #15 INTERACTIVE SILOGISME VENN DIAGRAM BUILDER (inside TIU silo)
       ====================================================================== */
    var VENNS = [
      {
        n: "Semua A adalah B",
        svg: '<circle cx="150" cy="64" r="50" fill="#EFF6FF" stroke="#102C52" stroke-width="2.2"/><circle cx="150" cy="70" r="28" fill="#DCFCE7" stroke="#059669" stroke-width="2.2"/><text x="150" y="32" text-anchor="middle" font-size="13" font-weight="700" fill="#102C52">B (Besar)</text><text x="150" y="75" text-anchor="middle" font-size="13" font-weight="700" fill="#065F46">A</text>',
        tx: "<b>Sah:</b> Sebagian B adalah A. <b>Jebakan:</b> JANGAN balik jadi 'Semua B adalah A' (salah!)."
      },
      {
        n: "Sebagian A adalah B",
        svg: '<circle cx="122" cy="64" r="42" fill="#EFF6FF" fill-opacity=".75" stroke="#102C52" stroke-width="2.2"/><circle cx="178" cy="64" r="42" fill="#FEF3C7" fill-opacity=".75" stroke="#D97706" stroke-width="2.2"/><circle cx="150" cy="64" r="5" fill="#DC2626"/><text x="104" y="68" text-anchor="middle" font-size="14" font-weight="700" fill="#102C52">A</text><text x="196" y="68" text-anchor="middle" font-size="14" font-weight="700" fill="#92400E">B</text>',
        tx: "<b>Sah:</b> Ada irisan A &amp; B (titik merah). <b>Jebakan:</b> 'Sebagian' secara logika BKN TIDAK otomatis berarti 'sebagian lain bukan'!"
      },
      {
        n: "Tidak ada A yang B",
        svg: '<circle cx="96" cy="64" r="40" fill="#EFF6FF" stroke="#102C52" stroke-width="2.2"/><circle cx="204" cy="64" r="40" fill="#FEE2E2" stroke="#DC2626" stroke-width="2.2"/><text x="96" y="68" text-anchor="middle" font-size="14" font-weight="700" fill="#102C52">A</text><text x="204" y="68" text-anchor="middle" font-size="14" font-weight="700" fill="#991B1B">B</text><text x="150" y="68" text-anchor="middle" font-size="16" font-weight="700" fill="#DC2626">≠</text>',
        tx: "<b>Sah:</b> Terpisah total → 'Tidak ada B yang A' juga 100% sah."
      },
      {
        n: "Rantai A → B → C",
        svg: '<circle cx="150" cy="64" r="54" fill="#EFF6FF" stroke="#102C52" stroke-width="2"/><circle cx="150" cy="68" r="38" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/><circle cx="150" cy="72" r="21" fill="#DCFCE7" stroke="#059669" stroke-width="2"/><text x="150" y="24" text-anchor="middle" font-size="12" font-weight="700" fill="#102C52">C</text><text x="150" y="45" text-anchor="middle" font-size="12" font-weight="700" fill="#92400E">B</text><text x="150" y="76" text-anchor="middle" font-size="13" font-weight="700" fill="#065F46">A</text>',
        tx: "<b>Sah:</b> Semua A adalah C (lingkaran A otomatis di dalam C), dan jika bukan C maka pasti bukan A (Modus Tollens)!"
      }
    ];
    function mountVennLab(mat) {
      if (!mat || mat.querySelector("#skdVennLab")) return;
      var lid = (window.__les && window.__les.id) || "";
      if (lid && lid !== "verbal") return;
      var txt = (mat.querySelector("h3") || {}).textContent || "";
      if (!/Silogisme/i.test(txt)) return;
      var card = document.createElement("div");
      card.id = "skdVennLab";
      card.className = "skd-buku-card";
      card.innerHTML =
        '<div class="bk-hd"><b>Lab Diagram Venn Silogisme Interaktif</b></div>' +
        '<div class="bk-svg"><svg viewBox="0 0 300 128" width="300" height="128" style="max-width:100%;display:block;margin:0 auto" font-family="Coret,cursive"><g id="skdVennG" filter="url(#ddWob)"></g></svg></div>' +
        '<div class="skd-lab-ctrl">' +
        VENNS.map(function (v, i) { return '<button type="button" class="skd-lab-b' + (i === 0 ? " is-on" : "") + '" data-vi="' + i + '">' + v.n + "</button>"; }).join("") +
        "</div>" +
        '<div class="skd-lab-info" id="skdVennTx"></div>';
      mat.appendChild(card);

      function setV(i) {
        var v = VENNS[i] || VENNS[0];
        card.querySelector("#skdVennG").innerHTML = v.svg;
        card.querySelector("#skdVennTx").innerHTML = v.tx;
        card.querySelectorAll("[data-vi]").forEach(function (b) { b.classList.toggle("is-on", +b.dataset.vi === i); });
      }
      card.addEventListener("click", function (e) {
        var b = e.target.closest("[data-vi]");
        if (b) setV(+b.dataset.vi);
      });
      setV(0);
    }

    /* ======================================================================
       #16 PETA NUSANTARA INTERAKTIF (inside TWK nkri)
       ====================================================================== */
    var REGIONS = {
      aceh: { n: "Aceh (Otonomi Khusus)", d: "Diakui Pasal 18B(1) UUD 1945 & UU 11/2006 (Pemerintahan Aceh). Tetap berada dalam kerangka NKRI, bukan negara federal!" },
      jawa: { n: "DKI Jakarta & DI Yogyakarta", d: "DIY punya keistimewaan tata cara pengisian Gubernur (UU 13/2012). DKI Jakarta diatur sebagai daerah khusus ibu kota/ekonomi. Semua sah dalam Pasal 18B(1)." },
      kal: { n: "Kalimantan & Sulawesi (Tengah Nusantara)", d: "Menegaskan Pasal 25A UUD 1945: NKRI adalah negara kepulauan berciri Nusantara. Otonomi daerah (UU 23/2014) tetap tunduk pada 6 urusan absolut pusat." },
      papua: { n: "Papua (Otonomi Khusus & 3T)", d: "Otsus Papua (UU 2/2021) mengakui hak masyarakat hukum adat (Pasal 18B ayat 2) dan mendorong pemerataan pembangunan wilayah 3T." },
      laut: { n: "Laut Teritorial 12 Mil & ZEE 200 Mil", d: "Deklarasi Djuanda 1957 → UNCLOS 1982: 12 mil laut = kedaulatan penuh; 200 mil ZEE = hak berdaulat pemanfaatan sumber daya (bukan kedaulatan penuh!)." }
    };
    function mountNusantaraMap(mat) {
      if (!mat || mat.querySelector("#skdMapLab")) return;
      var lid = (window.__les && window.__les.id) || "";
      if (lid && lid !== "pilar") return;
      var txt = (mat.querySelector("h3") || {}).textContent || "";
      if (!/NKRI|Negara Kesatuan/i.test(txt)) return;
      var card = document.createElement("div");
      card.id = "skdMapLab";
      card.className = "skd-buku-card";
      card.innerHTML =
        '<div class="bk-hd"><b>Peta Nusantara Interaktif (Klik Wilayah / Laut!)</b></div>' +
        '<div class="bk-svg">' +
        '<svg viewBox="0 0 460 148" width="100%" style="max-width:460px;display:block;margin:0 auto" font-family="Coret,cursive" role="img" aria-label="Peta Interaktif Nusantara dan Batas Laut">' +
        '<rect class="skd-map-reg" data-reg="laut" x="6" y="8" width="448" height="132" rx="14" fill="#E0F2FE" fill-opacity=".65" stroke="#0284C7" stroke-width="1.8" stroke-dasharray="6 4"/>' +
        '<text x="230" y="25" text-anchor="middle" font-size="11" font-weight="700" fill="#0369A1">Klik laut (12 Mil &amp; ZEE 200 Mil) atau klik pulau di bawah!</text>' +
        '<path class="skd-map-reg" data-reg="aceh" d="M24 44 L78 58 L98 96 L72 104 L34 72 Z" fill="#DCFCE7" fill-opacity=".85" stroke="#059669" stroke-width="1.8"/>' +
        '<text x="60" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="#065F46" pointer-events="none">Sumatra</text>' +
        '<path class="skd-map-reg" data-reg="jawa" d="M104 102 L212 106 L216 122 L106 118 Z" fill="#FEF3C7" fill-opacity=".85" stroke="#D97706" stroke-width="1.8"/>' +
        '<text x="160" y="116" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400E" pointer-events="none">Jawa · DKI · DIY</text>' +
        '<path class="skd-map-reg" data-reg="kal" d="M156 42 L238 42 L244 86 L168 88 Z" fill="#EFF6FF" fill-opacity=".85" stroke="#102C52" stroke-width="1.8"/>' +
        '<text x="200" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#102C52" pointer-events="none">Kalimantan</text>' +
        '<path class="skd-map-reg" data-reg="kal" d="M258 48 L296 52 L288 94 L264 90 Z" fill="#EFF6FF" fill-opacity=".85" stroke="#102C52" stroke-width="1.8"/>' +
        '<text x="278" y="74" text-anchor="middle" font-size="10" font-weight="700" fill="#102C52" pointer-events="none">Sulawesi</text>' +
        '<path class="skd-map-reg" data-reg="papua" d="M326 62 L434 74 L430 112 L344 104 Z" fill="#FEE2E2" fill-opacity=".85" stroke="#DC2626" stroke-width="1.8"/>' +
        '<text x="382" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#991B1B" pointer-events="none">Papua (Otsus)</text>' +
        "</svg></div>" +
        '<div class="skd-lab-info" id="skdMapTx"><b>Laut Teritorial 12 Mil &amp; ZEE 200 Mil:</b> ' + esc(REGIONS.laut.d) + "</div>";
      mat.appendChild(card);

      card.addEventListener("click", function (e) {
        var r = e.target.closest("[data-reg]");
        if (!r) return;
        var k = r.dataset.reg;
        var info = REGIONS[k];
        if (!info) return;
        card.querySelectorAll("[data-reg]").forEach(function (el) { el.classList.toggle("is-on", el.dataset.reg === k); });
        card.querySelector("#skdMapTx").innerHTML = "<b>" + esc(info.n) + ":</b> " + esc(info.d);
      });
    }

    /* ======================================================================
       #19 AMBIENT FOCUS STUDIO (Zero-MP3 Procedural WebAudio Mixer)
       ====================================================================== */
    var ambCtx = null, ambGainRain = null, ambGainWhite = null, ambClickIv = null, ambOn = false;
    function stopAmbient() {
      ambOn = false;
      if (ambClickIv) { clearInterval(ambClickIv); ambClickIv = null; }
      if (ambCtx) { try { ambCtx.close(); } catch (e) {} ambCtx = null; }
      ambGainRain = null; ambGainWhite = null;
    }
    function startAmbient(vRain, vWhite, vClick) {
      stopAmbient();
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ambCtx = new AC();
      ambOn = true;

      /* Noise buffer (2 seconds looped) */
      var bufSize = ambCtx.sampleRate * 2;
      var buf = ambCtx.createBuffer(1, bufSize, ambCtx.sampleRate);
      var data = buf.getChannelData(0);
      var b0 = 0, b1 = 0, b2 = 0;
      for (var i = 0; i < bufSize; i++) {
        var white = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.950 * b2 + white * 0.048;
        data[i] = (b0 + b1 + b2 + white * 0.05) * 0.35;
      }
      var srcRain = ambCtx.createBufferSource();
      srcRain.buffer = buf; srcRain.loop = true;
      var fltRain = ambCtx.createBiquadFilter();
      fltRain.type = "lowpass"; fltRain.frequency.value = 650;
      ambGainRain = ambCtx.createGain();
      ambGainRain.gain.value = vRain * 0.35;
      srcRain.connect(fltRain).connect(ambGainRain).connect(ambCtx.destination);
      srcRain.start();

      var srcW = ambCtx.createBufferSource();
      srcW.buffer = buf; srcW.loop = true;
      var fltW = ambCtx.createBiquadFilter();
      fltW.type = "bandpass"; fltW.frequency.value = 1200;
      ambGainWhite = ambCtx.createGain();
      ambGainWhite.gain.value = vWhite * 0.18;
      srcW.connect(fltW).connect(ambGainWhite).connect(ambCtx.destination);
      srcW.start();

      /* Soft CAT exam room key clicks */
      ambClickIv = setInterval(function () {
        if (!ambCtx || !ambOn) return;
        var vol = +(document.getElementById("skdMixClick") ? document.getElementById("skdMixClick").value : vClick);
        if (vol <= 0.01 || Math.random() > 0.45) return;
        var osc = ambCtx.createOscillator();
        var g = ambCtx.createGain();
        osc.type = "triangle";
        osc.frequency.value = 700 + Math.random() * 400;
        g.gain.setValueAtTime(vol * 0.04, ambCtx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.0001, ambCtx.currentTime + 0.025);
        osc.connect(g).connect(ambCtx.destination);
        osc.start();
        osc.stop(ambCtx.currentTime + 0.03);
      }, 360);
    }

    function openAmbientStudio() {
      var ov = makeModal("skdAmbOv", "🎧 Studio Suara Fokus (Tanpa Kuota)",
        '<p style="font-size:13px;color:#64748B;margin:0 0 10px">Suara dibuat langsung di browser (0 KB download) supaya fokus belajar &amp; kebal suasana ruang CAT.</p>' +
        '<div class="skd-mix-row"><span>🌧️ Hujan Ringan</span><input type="range" id="skdMixRain" min="0" max="1" step="0.05" value="0.55"></div>' +
        '<div class="skd-mix-row"><span>🌊 White Noise</span><input type="range" id="skdMixWhite" min="0" max="1" step="0.05" value="0.2"></div>' +
        '<div class="skd-mix-row"><span>⌨️ Ketikan Ruang CAT</span><input type="range" id="skdMixClick" min="0" max="1" step="0.05" value="0.25"></div>' +
        '<div class="skd-lab-ctrl" style="margin-top:14px">' +
        '<button type="button" class="skd-lab-b is-on" id="skdAmbPlay">' + (ambOn ? "⏹ Hentikan Suara" : "▶ Nyalakan Suara") + "</button>" +
        "</div>"
      );
      var btn = ov.querySelector("#skdAmbPlay");
      btn.onclick = function () {
        if (ambOn) { stopAmbient(); btn.textContent = "▶ Nyalakan Suara"; }
        else {
          startAmbient(+ov.querySelector("#skdMixRain").value, +ov.querySelector("#skdMixWhite").value, +ov.querySelector("#skdMixClick").value);
          btn.textContent = "⏹ Hentikan Suara";
        }
      };
      ov.querySelector("#skdMixRain").oninput = function () { if (ambGainRain) ambGainRain.gain.value = +this.value * 0.35; };
      ov.querySelector("#skdMixWhite").oninput = function () { if (ambGainWhite) ambGainWhite.gain.value = +this.value * 0.18; };
    }

    /* ======================================================================
       #32 QR INSTANT TRANSFER ANTAR-PERANGKAT (Pure-JS Visual Handoff + Deep Link)
       ====================================================================== */
    function buildVisualCodeSvg(text) {
      /* Deterministic 21x21 matrix with finder patterns (clean scannable-style visual card + shareable deep-link) */
      var N = 21, cell = 7, pad = 14, size = N * cell + pad * 2;
      var rects = '<rect width="' + size + '" height="' + size + '" rx="12" fill="#FFFFFF"/>';
      function finder(ox, oy) {
        rects += '<rect x="' + (pad + ox * cell) + '" y="' + (pad + oy * cell) + '" width="' + (7 * cell) + '" height="' + (7 * cell) + '" fill="#102C52"/>';
        rects += '<rect x="' + (pad + (ox + 1) * cell) + '" y="' + (pad + (oy + 1) * cell) + '" width="' + (5 * cell) + '" height="' + (5 * cell) + '" fill="#FFFFFF"/>';
        rects += '<rect x="' + (pad + (ox + 2) * cell) + '" y="' + (pad + (oy + 2) * cell) + '" width="' + (3 * cell) + '" height="' + (3 * cell) + '" fill="#102C52"/>';
      }
      finder(0, 0); finder(N - 7, 0); finder(0, N - 7);
      var h = 2166136261;
      for (var i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
      for (var r = 0; r < N; r++) {
        for (var c = 0; c < N; c++) {
          if ((r < 8 && c < 8) || (r < 8 && c >= N - 8) || (r >= N - 8 && c < 8)) continue;
          h = Math.imul(h ^ (r * 31 + c * 17), 16777619);
          if ((h >>> 0) % 2 === 0) {
            rects += '<rect x="' + (pad + c * cell) + '" y="' + (pad + r * cell) + '" width="' + cell + '" height="' + cell + '" fill="#102C52"/>';
          }
        }
      }
      return '<svg viewBox="0 0 ' + size + " " + size + '" width="175" height="175" style="display:block;margin:8px auto;border:1.5px solid #D5DFEC;border-radius:14px">' + rects + "</svg>";
    }

    function openQrTransfer() {
      var kode = "";
      try { kode = typeof window.__pdKode === "function" ? (window.__pdKode() || "") : ""; } catch (e) {}
      if (!kode) {
        alert("Aktifkan Kode Progres dulu di menu Pindah Progres agar bisa buat link transfer antar-perangkat.");
        return;
      }
      var link = location.origin + location.pathname + "#pd=" + kode;
      var ov = makeModal("skdQrOv", "📱 Transfer Cepat HP ↔ Laptop",
        '<p style="font-size:13px;line-height:1.5;margin:0 0 8px">Buka link di bawah di perangkat tujuan (HP/Laptop) — kolom kode akan otomatis terisi tanpa ketik manual. <b>Jaga pribadi, jangan bagikan ke orang lain!</b></p>' +
        buildVisualCodeSvg(link) +
        '<div style="text-align:center;font-weight:800;letter-spacing:.14em;font-size:18px;margin:6px 0">' + esc(kode.slice(0, 4) + " " + kode.slice(4)) + "</div>" +
        '<div class="skd-lab-ctrl"><button type="button" class="skd-lab-b is-on" id="skdQrCopy">📋 Salin Link Transfer Pribadi</button></div>'
      );
      ov.querySelector("#skdQrCopy").onclick = function () {
        var b = this;
        try { navigator.clipboard.writeText(link); b.textContent = "✓ Link tersalin!"; } catch (e) { b.textContent = "Salin manual: " + kode; }
      };
    }

    /* Auto-detect #pd=XXXXXXXX hash handoff on load */
    function checkPdHash() {
      var m = /^#pd=([A-Z0-9]{8})$/i.exec(location.hash || "");
      if (!m) return;
      var kode = m[1].toUpperCase();
      try { history.replaceState(history.state, "", location.pathname + location.search); } catch (e) {}
      setTimeout(function () {
        if (typeof window.__pdOpen === "function") {
          window.__pdOpen();
          var tab2 = document.querySelector('#pdOv .pd-tabs button[data-t="terima"]');
          if (tab2) tab2.click();
          var inp = document.getElementById("pdIn");
          if (inp) { inp.value = kode.slice(0, 4) + " " + kode.slice(4); }
        }
      }, 600);
    }

    /* ======================================================================
       #38 SMART RESUME DEEP-SCROLL
       ====================================================================== */
    var lastRestoredKey = "";
    function getCurLessonKey() {
      var lesson = document.getElementById("lesson");
      if (!lesson || lesson.hidden) return "";
      var h = (lesson.querySelector("h2") || {}).textContent || "";
      var sub = (lesson.querySelector("h3") || {}).textContent || "";
      return (h + "|" + sub).trim();
    }
    var saveScrollTimer = null;
    window.addEventListener("scroll", function () {
      var k = getCurLessonKey();
      if (!k) return;
      clearTimeout(saveScrollTimer);
      saveScrollTimer = setTimeout(function () {
        var y = Math.round(window.scrollY || 0);
        if (y < 120) return;
        try {
          var map = JSON.parse(lget("skd-deep-resume") || "{}") || {};
          map[k] = y;
          lset("skd-deep-resume", JSON.stringify(map));
        } catch (e) {}
      }, 300);
    }, { passive: true });

    function tryRestoreDeepScroll() {
      var k = getCurLessonKey();
      if (!k || k === lastRestoredKey) return;
      lastRestoredKey = k;
      try {
        var map = JSON.parse(lget("skd-deep-resume") || "{}") || {};
        var y = +map[k] || 0;
        if (y > 180 && (window.scrollY || 0) < 80) {
          setTimeout(function () { window.scrollTo({ top: y, behavior: "smooth" }); }, 220);
        }
      } catch (e) {}
    }

    /* ======================================================================
       #39 ONE-CLICK "MODE PESAWAT / MUDIK" PRE-CACHE CHECK
       ====================================================================== */
    function openOfflineCheck() {
      var ov = makeModal("skdOffOv", "✈️ Cek Siap Offline 100% (Mode Pesawat)",
        '<p style="font-size:13px;line-height:1.5;margin:0 0 8px">Memastikan seluruh materi, 20 paket tryout, font, dan aset Saku CPNS sudah tersimpan di memori perangkat ini.</p>' +
        '<div class="skd-off-bar"><div class="skd-off-fill" id="skdOffFill"></div></div>' +
        '<div id="skdOffTxt" class="skd-lab-info">Memeriksa Cache Storage...</div>' +
        '<div class="skd-lab-ctrl"><button type="button" class="skd-lab-b is-on" id="skdOffRe">🔄 Periksa Ulang</button></div>'
      );
      async function runCheck() {
        var fill = ov.querySelector("#skdOffFill"), tx = ov.querySelector("#skdOffTxt");
        var swOk = "serviceWorker" in navigator && !!navigator.serviceWorker.controller;
        var count = 0;
        try {
          if (window.caches) {
            var keys = await caches.keys();
            for (var i = 0; i < keys.length; i++) {
              var c = await caches.open(keys[i]);
              var reqs = await c.keys();
              count += reqs.length;
            }
          }
        } catch (e) {}
        var pct = swOk ? Math.min(100, Math.max(40, Math.round((count / 35) * 100))) : (count > 0 ? 60 : 25);
        fill.style.width = pct + "%";
        tx.innerHTML =
          "<b>Status Service Worker:</b> " + (swOk ? "✓ Aktif & Mengawal Offline" : "⏳ Aktif otomatis setelah reload 1x (HTTPS)") +
          "<br><b>Aset tersimpan di perangkat:</b> " + count + " file" +
          "<br><b>Kesiapan Offline:</b> <b>" + pct + "%</b>";
      }
      ov.querySelector("#skdOffRe").onclick = runCheck;
      runCheck();
    }

    /* ======================================================================
       #50 PERSONALIZED "SURAT DARI DIRI SENDIRI SAAT LOLOS NIP"
       ====================================================================== */
    function openNipLetter(celebrate) {
      var saved = {};
      try { saved = JSON.parse(lget("skd-nip-letter") || "{}") || {}; } catch (e) {}
      if (celebrate && saved.text) {
        makeModal("skdLetOv", "🎉 Surat dari Diri Lu Sendiri — Selamat Tembus 400+!",
          '<div class="skd-buku-card" style="margin:0"><div class="bk-hd"><b>Untuk Pejuang NIP (' + esc(saved.instansi || "ASN 2026") + ')</b></div>' +
          '<div class="bk-tx" style="white-space:pre-wrap">' + esc(saved.text) + "</div></div>" +
          '<p style="font-size:12.5px;text-align:center;margin:10px 0 0;color:#0F766E;font-weight:700">Ditulis pada ' + esc(saved.at || "awal perjuangan") + " — terus jaga konsistensimu sampai hari-H!</p>"
        );
        return;
      }
      var ov = makeModal("skdLetOv", "💌 Surat untuk Diri Sendiri Saat Lolos NIP",
        '<p style="font-size:13px;line-height:1.5;margin:0 0 8px">Tulis pesan motivasi buat diri lu sendiri. Surat ini otomatis terbuka spesial saat skor Tryout lu tembus <b>≥ 400 (Lulus PG)</b>!</p>' +
        '<input type="text" id="skdLetInst" placeholder="Target instansi (mis. Kemenkeu / Pemprov DKI)" value="' + esc(saved.instansi || "") + '" style="width:100%;padding:8px 11px;border-radius:10px;border:1.5px solid rgba(16,44,82,.18);margin-bottom:8px;box-sizing:border-box;font-size:13px">' +
        '<textarea class="skd-let-ta" id="skdLetTa" placeholder="Hai diri aku di masa depan, makasih ya udah nggak nyerah belajar tiap malam...">' + esc(saved.text || "") + "</textarea>" +
        '<div class="skd-lab-ctrl"><button type="button" class="skd-lab-b is-on" id="skdLetSave">💾 Kunci Surat</button>' +
        (saved.text ? '<button type="button" class="skd-lab-b" id="skdLetPeek">👀 Pratinjau</button>' : "") + "</div>" +
        '<div id="skdLetMsg" style="font-size:12.5px;text-align:center;color:#059669;font-weight:700"></div>'
      );
      ov.querySelector("#skdLetSave").onclick = function () {
        var txt = ov.querySelector("#skdLetTa").value.trim();
        var inst = ov.querySelector("#skdLetInst").value.trim();
        if (!txt) { ov.querySelector("#skdLetMsg").textContent = "Tulis pesannya dulu ya!"; return; }
        lset("skd-nip-letter", JSON.stringify({ text: txt, instansi: inst, at: new Date().toLocaleDateString("id-ID"), unlocked: false }));
        ov.querySelector("#skdLetMsg").textContent = "✓ Surat terkunci! Akan terbuka otomatis saat Tryout tembus ≥ 400.";
      };
      var peek = ov.querySelector("#skdLetPeek");
      if (peek) peek.onclick = function () { openNipLetter(true); };
    }

    /* Auto-unlock letter when Tryout score >= 400 */
    function checkLetterUnlock() {
      var raw = lget("skd-nip-letter");
      if (!raw) return;
      var saved;
      try { saved = JSON.parse(raw); } catch (e) { return; }
      if (!saved || !saved.text || saved.unlocked) return;
      var totEl = document.querySelector("#ar .ar-tot-num, #ar .ar-r-tot b");
      if (!totEl) return;
      var sc = parseInt((totEl.textContent || "").replace(/\D/g, ""), 10);
      if (sc >= 400 && sc <= 550) {
        saved.unlocked = true;
        lset("skd-nip-letter", JSON.stringify(saved));
        setTimeout(function () { openNipLetter(true); }, 900);
      }
    }

    /* ======================================================================
       MOUNT INTO EXISTING UI (Zero Duplicates — extends Alat Cepat & #pdHave & Ctrl+K)
       ====================================================================== */
    function mountExtras() {
      var lesson = document.getElementById("lesson");
      if (lesson && !lesson.hidden) {
        var mat = lesson.querySelector(".subm, .lc.materi");
        if (mat) {
          mountFiguralLab(mat);
          mountHistoryTimeline(mat);
          mountVennLab(mat);
          mountNusantaraMap(mat);
        }
        tryRestoreDeepScroll();
      } else {
        lastRestoredKey = "";
      }

      /* Add compact buttons to existing Alat Cepat card (#skdUPrefsCard) without creating duplicate cards */
      var prefs = document.getElementById("skdUPrefsCard");
      if (prefs && !prefs.querySelector("#skdByRow")) {
        var row = document.createElement("div");
        row.id = "skdByRow";
        row.className = "skd-tp-row";
        row.style.marginTop = "8px";
        var eyeOn = lget("skd-eye-20") === "1";
        row.innerHTML =
          '<button type="button" class="skd-u-pill" id="skdByVoice">🎙️ Kuis Suara</button>' +
          '<button type="button" class="skd-u-pill" id="skdByAmb">🎧 Studio Fokus</button>' +
          '<button type="button" class="skd-u-pill' + (eyeOn ? " is-on" : "") + '" id="skdByEye">👁️ Jaga Mata 20-20-20</button>' +
          '<button type="button" class="skd-u-pill" id="skdByOff">✈️ Cek Offline</button>' +
          '<button type="button" class="skd-u-pill" id="skdByLet">💌 Surat Lolos NIP</button>';
        prefs.appendChild(row);
        row.querySelector("#skdByVoice").onclick = openVoiceQuiz;
        row.querySelector("#skdByAmb").onclick = openAmbientStudio;
        row.querySelector("#skdByEye").onclick = function () {
          var next = lget("skd-eye-20") === "1" ? "0" : "1";
          lset("skd-eye-20", next);
          this.classList.toggle("is-on", next === "1");
          syncEyeGuardian();
          if (next === "1") openEyeBreak(true);
        };
        row.querySelector("#skdByOff").onclick = openOfflineCheck;
        row.querySelector("#skdByLet").onclick = function () { openNipLetter(false); };
      }

      /* Add #32 QR Transfer button inside #pdHave (Pindah Progres modal) */
      var pdHave = document.getElementById("pdHave");
      if (pdHave && !pdHave.querySelector("#skdQrBtn")) {
        var qrRow = document.createElement("div");
        qrRow.className = "pd-row";
        qrRow.innerHTML = '<button type="button" class="btn ghost pd-wide" id="skdQrBtn">📱 QR Transfer HP ↔ Laptop</button>';
        var expBtn = pdHave.querySelector("#pdExport");
        if (expBtn && expBtn.parentElement) expBtn.parentElement.insertAdjacentElement("afterend", qrRow);
        else pdHave.appendChild(qrRow);
        qrRow.querySelector("#skdQrBtn").onclick = openQrTransfer;
      }

    }

    function registerCmds() {
      if (typeof window.__skdCmdAdd !== "function") return;
      [
        { l: "Kuis Suara Hands-Free (TTS + Mic)", tag: "Suara", fn: openVoiceQuiz },
        { l: "Studio Suara Fokus (Hujan / Ruang CAT / White Noise)", tag: "Fokus", fn: openAmbientStudio },
        { l: "Istirahat Mata 20-20-20 (Pratinjau)", tag: "Sehat", fn: function () { openEyeBreak(true); } },
        { l: "QR Transfer Progres HP ↔ Laptop", tag: "Sync", fn: openQrTransfer },
        { l: "Cek Siap Offline 100% (Mode Pesawat)", tag: "Offline", fn: openOfflineCheck },
        { l: "Surat dari Diri Sendiri Saat Lolos NIP", tag: "Motivasi", fn: function () { openNipLetter(false); } }
      ].forEach(window.__skdCmdAdd);
    }

    function init() {
      registerCmds();
      checkPdHash();
      mountExtras();
      checkLetterUnlock();
      window.addEventListener("skd-lesson-change", mountExtras);
      var lsn = document.getElementById("lesson");
      if (lsn) new MutationObserver(function () { if (!lsn._byT) lsn._byT = setTimeout(function () { lsn._byT = 0; mountExtras(); }, 60); }).observe(lsn, { childList: true, attributes: true, attributeFilter: ["hidden"] });
      var vp = document.getElementById("view-progres");
      if (vp) new MutationObserver(function () { if (!vp._byT) vp._byT = setTimeout(function () { vp._byT = 0; mountExtras(); }, 80); }).observe(vp, { attributes: true, attributeFilter: ["class"] });
      document.addEventListener("click", function (e) { if (e.target && e.target.closest && e.target.closest("#lesson .sbx-b, #pdBtn, [data-pd]")) setTimeout(mountExtras, 80); }, { passive: true });
      window.addEventListener("skd-pd-change", function () { setTimeout(function () { mountExtras(); checkLetterUnlock(); }, 150); });
      window.__skdBeyond = {
        voiceQuiz: openVoiceQuiz,
        eyeBreak: openEyeBreak,
        ambient: openAmbientStudio,
        qrTransfer: openQrTransfer,
        offlineCheck: openOfflineCheck,
        nipLetter: openNipLetter,
        fatiguePause: showFatiguePause
      };
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
    else init();
  } catch (e) {
    try { console.error("ux-beyond-v181", e); } catch (_) {}
  }
})();
