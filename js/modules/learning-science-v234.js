/* ==========================================================================
   Saku CPNS — Learning Science Upgrade (v234)
   1. Auto-Dedup judul <h4> duplikat & Advance Organizer (Ausubel, 1968):
      - Judul "Contoh berpembahasan" ganda otomatis dibedakan (1), (2), dst.
      - Blok "Model Baru SKD 2026" & "5 Strategi Wajib" dinaikkan dekat puncak.
   2. Filter 3 Tahap Belajar (Sweller Cognitive Load Theory):
      - 📚 Semua · ⚡ Inti 3 Menit · 🎯 Trik & Jebakan
      - Pangkas cognitive overload tanpa menghapus satu huruf pun materi.
   3. Pre-Test 1 Soal Kilat ("Uji Insting 15 Detik", Kornell et al., 2009):
      - 1 soal nyata dari QZ bab aktif sebelum baca materi untuk memicu
        kepekaan otak (Pre-Testing Effect).
   Zero subtree:true MutationObserver on document.body; print-safe.
   ========================================================================== */
(function () {
  "use strict";
  /* v640: Bersihkan kunci lama agar pengguna tidak terjebak Mode Teks Saja permanen (stikman & coret-coretan hilang) */
  try { localStorage.removeItem("skd-text-only"); } catch (e) {}
  try {
    if (sessionStorage.getItem("skd-text-only-sess") === "1") document.documentElement.classList.add("skd-text-only");
    else document.documentElement.classList.remove("skd-text-only");
  } catch (e) {}

  var ALL_IDS = [
    "nas", "int", "bela", "pancasila", "uud", "nkri", "bti", "bhs",
    "silo", "induktif", "analitis", "hitung", "deret", "banding", "cerita", "ctabel",
    "figserial", "figanalogi", "figmatriks",
    "pel", "jej", "sos", "tik", "prof", "anti"
  ];

  /* ========================================================================
     1. AUTO-DEDUP <h4> & ADVANCE ORGANIZER (dijalankan 1x saat boot)
     ======================================================================== */
  function dedupAndOrganizeMateri() {
    if (typeof MATERI === "undefined") return;
    ALL_IDS.forEach(function (id) {
      var raw = MATERI[id];
      if (typeof raw !== "string" || raw.indexOf("<h4>") === -1) return;
      var parts = raw.split("<h4>");
      var lead = parts[0];
      var blocks = parts.slice(1);
      if (blocks.length < 2) return;

      // 1a. True Dedup & Merge judul <h4> yang sama / hampir sama + pangkas <li>/<p> duplikat lintas blok (#SV-OQ6S, #SV-9MKA)
      var seenIdx = {};
      var seenLi = {};
      var seenToks = [];
      var STOP_DD = { yang:1, dan:1, atau:1, dari:1, pada:1, untuk:1, dengan:1, dalam:1, adalah:1, agar:1, bukan:1, tidak:1, bisa:1, harus:1, wajib:1, jika:1, kalau:1, soal:1, opsi:1, pilih:1, lebih:1, karena:1, tetap:1, sudah:1, juga:1, akan:1, saat:1 };
      function tokSet(txt) {
        var m = {}, arr = txt.replace(/[^a-z0-9\s]/g, " ").split(/\s+/);
        for (var k = 0; k < arr.length; k++) {
          var w = arr[k];
          if (w.length >= 4 && !STOP_DD[w]) m[w] = 1;
        }
        return m;
      }
      function isNearDup(txt) {
        var ts = tokSet(txt), ks = Object.keys(ts);
        if (ks.length < 5) return false;
        for (var p = 0; p < seenToks.length; p++) {
          var prev = seenToks[p], hit = 0;
          for (var j = 0; j < ks.length; j++) if (prev.m[ks[j]]) hit++;
          var jac = hit / (ks.length + prev.n - hit);
          if (jac >= 0.68 || (hit >= 5 && hit / Math.min(ks.length, prev.n) >= 0.82)) return true;
        }
        seenToks.push({ m: ts, n: ks.length });
        return false;
      }
      var merged = [];
      blocks.forEach(function (b) {
        var i = b.indexOf("</h4>");
        if (i < 0) { merged.push(b); return; }
        var titleHtml = b.slice(0, i).trim();
        var bodyHtml = b.slice(i + 5).trim();
        var norm = titleHtml.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim().toLowerCase();
        // Pangkas blok pengulangan narasi jika bab sudah padat
        if ((norm === "pahami dulu: penjelasan runtut dan analogi" || norm === "ringkasan 1 menit: pola jebakan twk 2026") && blocks.length >= 6) {
          return;
        }
        // Gabungkan variasi judul yang membahas hal sama agar tidak menclo-menclo
        if (/strategi\s+(cepat:\s*)?5\s+langkah.*twk/.test(norm)) {
          norm = "__strat5_twk__";
        } else if (/^(pengingat kata kunci|kata kunci|pegangan di soal)$/.test(norm)) {
          norm = "__katakunci__";
        } else if (/^(jebakan tambahan|jebakan yang sering muncul|jebakan soal)$/.test(norm)) {
          norm = "__jebakan__";
        }
        // Pangkas <li> yang persis atau hampir sama (Jaccard >= 0.68) lintas blok dalam 1 bab
        bodyHtml = bodyHtml.replace(/<li\b[^>]*>[\s\S]*?<\/li>/gi, function (liMatch) {
          var lt = liMatch.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().toLowerCase();
          if (lt.length < 24) return liMatch;
          var key = lt.slice(0, 52);
          if (seenLi[key] || (lt.length >= 46 && isNearDup(lt))) return "";
          seenLi[key] = 1;
          return liMatch;
        }).replace(/<ul\b[^>]*>\s*<\/ul>/gi, "");

        var cleanBodyTxt = bodyHtml.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().toLowerCase();
        if (!cleanBodyTxt || cleanBodyTxt.length < 20) return;

        if (norm && Object.prototype.hasOwnProperty.call(seenIdx, norm)) {
          var prevIdx = seenIdx[norm];
          var prevBlock = merged[prevIdx];
          var prevTxt = prevBlock.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().toLowerCase();
          var probe = cleanBodyTxt.slice(0, Math.min(72, cleanBodyTxt.length));
          if (prevTxt.indexOf(probe) !== -1) return;
          merged[prevIdx] = prevBlock + '<hr class="skd-m-sep">' + bodyHtml;
        } else {
          if (norm) seenIdx[norm] = merged.length;
          merged.push(titleHtml + "</h4>" + bodyHtml);
        }
      });
      blocks = merged;

      // 1b. Advance Organizer: naikkan blok "5 Strategi Wajib" / "Model Baru SKD 2026" / "Cheat-Sheet"
      //     ke posisi tepat setelah blok pembuka (index 1), jika sebelumnya tertaruh di bawah.
      var pri = [];
      var rest = [];
      blocks.forEach(function (b, idx) {
        var h = b.slice(0, b.indexOf("</h4>")).replace(/<[^>]+>/g, "");
        if (idx > 2 && /5 Strategi Wajib|Model Baru SKD 2026|Cheat-Sheet|Ringkasan 1 Menit/i.test(h)) {
          pri.push(b);
        } else {
          rest.push(b);
        }
      });
      if (pri.length && rest.length >= 1) {
        blocks = [rest[0]].concat(pri, rest.slice(1));
      }

      MATERI[id] = lead + "<h4>" + blocks.join("<h4>");
    });
  }

  /* ========================================================================
     2 & 3. UI STYLE (Light, Sepia, Dark, Mobile-first, Print-hidden)
     ======================================================================== */
  function injectStyle() {
    if (document.getElementById("skdLsStyle")) return;
    var s = document.createElement("style");
    s.id = "skdLsStyle";
    s.textContent =
      ".skd-ls-wrap{margin:10px 0 14px;display:flex;flex-direction:column;gap:10px}" +
      ".skd-m-sep{border:0;border-top:1px dashed rgba(15,41,74,.14);margin:14px 0}" +
      "html[data-theme='dark'] .skd-m-sep{border-top-color:rgba(255,255,255,.14)}" +
      ".skd-ls-stages{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:10px 12px;border-radius:14px;background:rgba(16,44,82,.04);border:1px solid rgba(16,44,82,.1)}" +
      "html[data-theme='dark'] .skd-ls-stages{background:rgba(255,255,255,.04);border-color:rgba(255,255,255,.1)}" +
      "html[data-theme='sepia'] .skd-ls-stages{background:rgba(92,70,40,.06);border-color:rgba(92,70,40,.14)}" +
      ".skd-ls-lbl{font-size:11.5px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;opacity:.7;margin-right:4px}" +
      ".skd-ls-btn{padding:6px 11px;border-radius:999px;border:1.5px solid rgba(16,44,82,.18);background:transparent;color:inherit;font-size:12.5px;font-weight:700;cursor:pointer;transition:background .15s,color .15s,border-color .15s}" +
      "html[data-theme='dark'] .skd-ls-btn{border-color:rgba(148,163,184,.3)}" +
      ".skd-ls-btn.is-on{background:#102c52;border-color:#102c52;color:#fff}" +
      "html[data-theme='dark'] .skd-ls-btn.is-on{background:#38bdf8;border-color:#38bdf8;color:#0f172a}" +
      ".skd-ls-hide{display:none!important}" +
      ".skd-pre{border-radius:14px;border:1.5px solid rgba(15,118,110,.22);background:rgba(15,118,110,.05);padding:12px 14px}" +
      "html[data-theme='dark'] .skd-pre{background:rgba(45,212,191,.07);border-color:rgba(45,212,191,.24)}" +
      "html[data-theme='sepia'] .skd-pre{background:rgba(15,118,110,.06);border-color:rgba(15,118,110,.24)}" +
      ".skd-pre>summary{cursor:pointer;font-weight:800;font-size:13.5px;color:#0f766e;list-style:none;display:flex;align-items:center;justify-content:space-between;gap:8px}" +
      "html[data-theme='dark'] .skd-pre>summary{color:#5eead4}" +
      ".skd-pre>summary::-webkit-details-marker{display:none}" +
      ".skd-pre-q{margin:10px 0 8px;font-size:13.8px;line-height:1.55;font-weight:600}" +
      ".skd-pre-opts{display:flex;flex-direction:column;gap:6px}" +
      ".skd-pre-opt{text-align:left;padding:10px 12px;border-radius:12px;border:1.5px solid rgba(16,44,82,.14);background:var(--card,#fff);color:inherit;font-size:calc(14px * var(--skd-fz,1));line-height:1.48;cursor:pointer;display:flex;align-items:flex-start;gap:10px}" +
      ".skd-pre-opt > b{flex:none;display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:999px;background:rgba(16,44,82,.08);color:#102C52;font-size:12px;font-weight:800;white-space:nowrap;margin-top:1px}" +
      "html[data-theme='dark'] .skd-pre-opt > b{background:rgba(148,163,184,.18);color:#E2E8F0}" +
      ".skd-pre-opt > span{flex:1;min-width:0}" +
      "html[data-theme='dark'] .skd-pre-opt{background:#18202c;border-color:rgba(255,255,255,.12)}" +
      ".skd-pre-opt.ok{border-color:#15803d!important;background:rgba(22,163,74,.14)!important;font-weight:700}" +
      ".skd-pre-opt.no{border-color:#dc2626!important;background:rgba(220,38,38,.12)!important}" +
      ".skd-pre-fb{margin-top:8px;font-size:12.8px;line-height:1.5;padding:9px 11px;border-radius:10px;background:rgba(16,44,82,.05)}" +
      "html[data-theme='dark'] .skd-pre-fb{background:rgba(255,255,255,.06)}" +
      ".skd-pre-nx{margin-top:8px;padding:6px 11px;border-radius:9px;border:1px solid rgba(15,118,110,.35);background:transparent;color:#0f766e;font-size:12px;font-weight:700;cursor:pointer}" +
      "html[data-theme='dark'] .skd-pre-nx{color:#5eead4;border-color:rgba(94,234,212,.35)}" +
      "@media print{.skd-ls-wrap{display:none!important}.skd-ls-hide{display:block!important}}";
    document.head.appendChild(s);
  }

  /* ========================================================================
     HELPER: Deteksi sub-ID materi aktif untuk Pre-Test QZ
     ======================================================================== */
  var SUBS = {
    pilar: ["pancasila", "uud", "nkri", "bti"],
    verbal: ["silo", "induktif", "analitis"],
    numerik: ["hitung", "deret", "banding", "cerita", "ctabel"],
    figural: ["figserial", "figanalogi", "figmatriks"]
  };

  function getActiveQzPool() {
    if (typeof QZ === "undefined") return [];
    var lid = (window.__les && window.__les.id) || "";
    var activeSub = document.querySelector("#lesson .sub-tabs button.is-active, #lesson .qf button.is-active");
    var subTxt = activeSub ? (activeSub.dataset.qf || activeSub.dataset.sub || activeSub.textContent || "").toLowerCase() : "";
    var candidates = SUBS[lid] ? SUBS[lid].slice() : [lid];
    if (subTxt) {
      var hit = candidates.find(function (c) { return subTxt.indexOf(c) !== -1; });
      if (hit) candidates = [hit];
    }
    var pool = [];
    candidates.forEach(function (cid) {
      if (Array.isArray(QZ[cid])) {
        QZ[cid].forEach(function (q) {
          if (q && q.q && Array.isArray(q.o) && q.o.length === 5 && typeof q.a === "number" && !/<svg/i.test(q.o[0])) {
            pool.push(q);
          }
        });
      }
    });
    return pool;
  }

  function classifyCard(el, idx) {
    var h = ((el.querySelector("summary, h3, h4, b") && el.querySelector("summary, h3, h4, b").textContent) || "").toLowerCase();
    var bodySample = (el.textContent || "").slice(0, 260).toLowerCase();
    var isCore = idx < 3 || /tujuan|kenalan|konsep|inti|pegangan|kata kunci|wajib ingat|5 strategi|cheat-sheet|model baru|ringkasan/i.test(h);
    var isTrap = /jebakan|trik|cepat|beda tipis|contoh|kasus|latihan|strategi|kompas|skema|duel|coret|rumus|skor/i.test(h) || /jebakan|trik cepat|cara cepat|beda tipis|contoh soal/i.test(bodySample);
    return { core: isCore, trap: isTrap };
  }

  function mountIntoContainer(les, mat, cardNodes) {
    if (!mat || mat.querySelector(":scope > .skd-ls-wrap") || cardNodes.length < 3) return;
    injectStyle();

    var coreN = 0, trapN = 0;
    cardNodes.forEach(function (el, idx) {
      var c = classifyCard(el, idx);
      var keepCore = c.core && coreN < 6;
      el.dataset.lsCore = keepCore ? "1" : "0";
      el.dataset.lsTrap = c.trap ? "1" : "0";
      if (keepCore) coreN++;
      if (c.trap) trapN++;
    });

    var wrap = document.createElement("div");
    wrap.className = "skd-ls-wrap";

    /* A. Filter 3 Tahap Belajar — tampil jika bab >= 5 kartu & punya pembeda nyata (Mode Ringkas vs Lengkap) */
    var showCore = coreN > 0 && coreN < cardNodes.length;
    var showTrap = trapN > 0 && trapN < cardNodes.length;
    if (cardNodes.length >= 5 && (showCore || showTrap)) {
      var stageBar = document.createElement("div");
      stageBar.className = "skd-ls-stages";
      stageBar.innerHTML =
        '<span class="skd-ls-lbl">Tampilan:</span>' +
        '<button type="button" class="skd-ls-btn is-on" data-st="all">Lengkap (' + cardNodes.length + ')</button>' +
        (showCore ? '<button type="button" class="skd-ls-btn" data-st="core">Ringkas Inti (' + coreN + ')</button>' : '') +
        (showTrap ? '<button type="button" class="skd-ls-btn" data-st="trap">Trik &amp; Jebakan (' + trapN + ')</button>' : '') +
        '<button type="button" class="skd-ls-btn' + (document.documentElement.classList.contains("skd-text-only") ? ' is-on' : '') + '" data-st="textonly" title="Sembunyikan gambar/coretan stikman agar fokus teks saja">Teks Saja</button>' +
        '<span class="skd-ls-fz" aria-label="Atur ukuran huruf materi">' +
          '<button type="button" class="skd-ls-fzb" onclick="window.__skdStepFz&&window.__skdStepFz(-1)" title="Perkecil huruf materi">A-</button>' +
          '<span class="fz-val skd-ls-fzpct">' + Math.round((parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--skd-fz")) || 1) * 100) + '%</span>' +
          '<button type="button" class="skd-ls-fzb" onclick="window.__skdStepFz&&window.__skdStepFz(1)" title="Perbesar huruf materi">A+</button>' +
        '</span>';

      function setTextOnlyMode(on) {
        document.documentElement.classList.toggle("skd-text-only", !!on);
        try { sessionStorage.setItem("skd-text-only-sess", on ? "1" : "0"); } catch (e) {}
        document.querySelectorAll('.skd-ls-btn[data-st="textonly"]').forEach(function (x) { x.classList.toggle("is-on", !!on); });
      }

      stageBar.addEventListener("click", function (ev) {
        var b = ev.target.closest && ev.target.closest(".skd-ls-btn");
        if (!b) return;
        var st = b.dataset.st;
        if (st === "textonly") {
          setTextOnlyMode(!document.documentElement.classList.contains("skd-text-only"));
          return;
        }
        /* v640: Klik "Lengkap" otomatis menampilkan lagi stikman & gambar coret-coretan */
        if (st === "all" && document.documentElement.classList.contains("skd-text-only")) {
          setTextOnlyMode(false);
        }
        stageBar.querySelectorAll('.skd-ls-btn:not([data-st="textonly"])').forEach(function (x) { x.classList.toggle("is-on", x === b); });
        var opened = 0;
        cardNodes.forEach(function (el) {
          var show = st === "all" || (st === "core" && el.dataset.lsCore === "1") || (st === "trap" && el.dataset.lsTrap === "1");
          el.classList.toggle("skd-ls-hide", !show);
          if (show && st !== "all" && opened < 2) { el.open = true; opened++; }
        });
      });
      wrap.appendChild(stageBar);

      var txoBar = document.createElement("div");
      txoBar.className = "skd-txo-bar";
      txoBar.innerHTML =
        '<span><b>Mode Teks Saja aktif:</b> stikman &amp; gambar coret-coretan sedang disembunyikan.</span>' +
        '<button type="button" data-txo-off="1">Tampilkan Gambar &amp; Stikman</button>';
      txoBar.addEventListener("click", function (ev) {
        if (ev.target.closest && ev.target.closest("[data-txo-off]")) setTextOnlyMode(false);
      });
      wrap.appendChild(txoBar);
    }

    /* B. Pre-Test 1 Soal Kilat ("Uji Insting 15 Detik") */
    var pool = getActiveQzPool();
    if (pool.length) {
      var pre = document.createElement("details");
      pre.className = "skd-pre";
      var qIdx = Math.floor(Math.random() * pool.length);

      function renderPre() {
        var item = pool[qIdx % pool.length];
        var L = ["A", "B", "C", "D", "E"];
        pre.innerHTML =
          '<summary class="skd-chal-hd">' +
            '<span class="skd-chal-l">' +
              '<span class="skd-chal-ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg></span>' +
              '<span class="skd-chal-tx"><b>Cek cepat 1 soal dulu</b><small>Jawab 1 soal sebelum baca materi biar langsung ketahuan bagian mana yang perlu difokusin.</small></span>' +
            '</span>' +
            '<span class="skd-chal-cta">Coba 1 soal →</span>' +
          '</summary>' +
          '<div class="skd-chal-body">' +
          '<div class="skd-pre-q">' + item.q + '</div>' +
          '<div class="skd-pre-opts">' +
          item.o.map(function (opt, j) {
            return '<button type="button" class="skd-pre-opt" data-j="' + j + '"><b>' + L[j] + '</b><span>' + opt + '</span></button>';
          }).join("") +
          '</div>' +
          '<div class="skd-pre-fb" hidden></div>' +
          '<button type="button" class="skd-pre-nx">↻ Ganti soal kilat</button>' +
          '</div>';

        pre.querySelectorAll(".skd-pre-opt").forEach(function (btn) {
          btn.addEventListener("click", function () {
            if (pre.dataset.done === "1") return;
            pre.dataset.done = "1";
            var pick = parseInt(btn.dataset.j, 10);
            var ok = pick === item.a;
            pre.querySelectorAll(".skd-pre-opt").forEach(function (o, j) {
              o.disabled = true;
              if (j === item.a) o.classList.add("ok");
              else if (j === pick) o.classList.add("no");
            });
            var fb = pre.querySelector(".skd-pre-fb");
            fb.hidden = false;
            fb.innerHTML = (ok
              ? '<b>✓ Insting lu tajam!</b> Jawaban tepat (' + L[item.a] + '). Baca materi di bawah biar konsepnya makin ngunci.'
              : '<b>Belum tepat (kunci ' + L[item.a] + ').</b> Justru bagus, otak lu sekarang lebih peka menangkap polanya saat baca materi di bawah.') +
              (item.e ? '<div style="margin-top:6px;opacity:.92">' + item.e + '</div>' : '');
            if (typeof window.__skdFormatFracs === "function") setTimeout(window.__skdFormatFracs, 40);
          });
        });

        pre.querySelector(".skd-pre-nx").addEventListener("click", function () {
          pre.dataset.done = "0";
          qIdx = (qIdx + 1) % pool.length;
          renderPre();
          pre.open = true;
        });

        if (typeof window.__skdFormatFracs === "function") setTimeout(window.__skdFormatFracs, 40);
      }

      renderPre();
      wrap.appendChild(pre);
    }

    /* C. Trik Cepat Mengingat Bab Ini (#SV-FFAM) */
    var TRIK_MAP = {
      nas: "<b>BU-SP-RI-DJ:</b> 1908 Budi Utomo (organisasi) -> 1928 Sumpah Pemuda -> 1945 Proklamasi -> 1957 Deklarasi Djuanda (laut 12 mil). Bedakan: <b>Nasionalisme</b> = cinta inklusif, <b>Chauvinisme</b> = merendahkan bangsa lain, <b>Etnosentrisme</b> = merendahkan suku/budaya lain.",
      int: "<b>JU-PE-MA-DI-TA-KE-SE-BE-A</b> (9 Nilai KPK: Jujur, Peduli, Mandiri, Disiplin, Tanggung jawab, Kerja keras, Sederhana, Berani, Adil). Gratifikasi wajib lapor ke KPK/UPG maks <b>30 hari kerja</b>. Suap = ada kesepakatan timbal balik; Pemerasan = pejabat memaksa.",
      bela: "<b>5 Nilai Bela Negara (CS-SD-PA-RE-KE):</b> Cinta tanah air, Sadar berbangsa & bernegara, Setia pada Pancasila, Rela berkorban, Kemampuan awal bela negara. Komponen Utama = TNI (Pasal 30), Cadangan = dimobilisasi, Pendukung = non-mobilisasi.",
      pilar: "<b>Pancasila</b> = dasar & ideologi (Sila 2 kemanusiaan/martabat vs Sila 5 keadilan sosial/hak publik). <b>UUD 1945</b> = konstitusi (Pasal 14: <b>G-R = MA</b>, <b>A-A = DPR</b>; Uji UU ke UUD = <b>MK</b>, bawah UU ke UU = <b>MA</b>). <b>NKRI</b> = 6 urusan absolut pusat (Polugri, Hankam, Yustisi, Moneter-Fiskal, Agama).",
      bhs: "<b>Cek cepat EYD V:</b> (1) Kata baku wajib (aktivitas, apotek, analisis, risiko, sistem, praktik, objek); (2) Kalimat efektif = S+P jelas, tanpa pleonasme ('para hadirin', 'sangat sekali'); (3) Ide pokok = kalimat utama (deduktif di awal / induktif di akhir).",
      verbal: "<b>Silogisme:</b> Modus Ponens (P->Q, P => Q), Modus Tollens (P->Q, ~Q => ~P). <b>Jebakan:</b> 'Sebagian A adalah B' TIDAK otomatis berarti 'sebagian lain bukan', dan 'Semua A adalah B' JANGAN dibalik jadi 'Semua B adalah A'. <b>Analitis:</b> gambar garis urutan 1..N dari syarat paling pasti dulu.",
      numerik: "<b>Pecahan Wajib Hafal:</b> 12,5% = 1/8 · 25% = 1/4 · 33,3% = 1/3 · 37,5% = 3/8 · 62,5% = 5/8 · 75% = 3/4. <b>Perbandingan:</b> Senilai = kali silang; Berbalik nilai (pekerja vs hari) = kali sejajar (P1 x H1 = P2 x H2). <b>Deret:</b> cek selisih tingkat 1, tingkat 2, lalu pola loncat 2.",
      figural: "<b>Rumus 3 Cek Figural (RO-JU-WA):</b> (1) <b>RO</b>tasi (45/90/180 derajat searah atau berlawanan jarum jam); (2) <b>JU</b>mlah sisi/titik/garis (bertambah/berkurang konstan); (3) <b>WA</b>rna isian (hitam-putih bergantian / pencerminan kiri-kanan).",
      pel: "<b>Kunci Skor 5 Pelayanan Publik:</b> Ramah + Solutif + Taat SOP + Cepat + Prioritaskan kelompok rentan (lansia/disabilitas/ibu hamil). Hindari opsi melanggar aturan meski demi warga, atau menolak ketus tanpa solusi.",
      jej: "<b>Kunci Skor 5 Jejaring Kerja:</b> Aktif membangun kolaborasi lintas unit, komunikasi terbuka berbasis data, dan tidak bekerja sendiri (ego sektoral) maupun langsung mengadu tanpa tabayyun.",
      sos: "<b>Kunci Skor 5 Sosial Budaya:</b> Menghormati adat/keyakinan berbeda, menengahi konflik dengan dialog adil tanpa memihak, serta beradaptasi cepat dengan lingkungan baru.",
      tik: "<b>Kunci Skor 5 TIK:</b> Adaptif mempelajari aplikasi baru, menjaga keamanan data/sandi (waspada phishing, verifikasi ke tim TI), dan pakai jalur resmi untuk pelaporan error.",
      prof: "<b>Kunci Skor 5 Profesionalisme:</b> Fokus target & tenggat, jujur mengakui & segera memperbaiki kesalahan, pisahkan urusan pribadi dari dinas, dan tolak gratifikasi/konflik kepentingan.",
      anti: "<b>Kunci Skor 5 Anti Radikalisme:</b> Tegas menolak paham/provokasi anti-Pancasila, verifikasi informasi sebelum menyebarkan, jaga kerukunan, dan laporkan lewat jalur resmi bila ada tekanan."
    };
    var curLid = (window.__les && window.__les.id) || "";
    if (TRIK_MAP[curLid]) {
      var trik = document.createElement("details");
      trik.className = "skd-trik-box";
      trik.innerHTML =
        '<summary><b>Trik Cepat Mengingat Bab Ini</b><span>Buka ringkasan hafalan 10 detik</span></summary>' +
        '<div class="skd-trik-body">' + TRIK_MAP[curLid] + '</div>';
      wrap.appendChild(trik);
    }

    mat.insertBefore(wrap, mat.firstChild);
    if (typeof window.__skdFormatFracs === "function") setTimeout(window.__skdFormatFracs, 50);
  }

  function mountLearningScience() {
    var les = document.getElementById("lesson");
    if (!les || les.hidden) return;
    // Cari semua grup kontainer details.mc (mendukung bab langsung MAUPUN sub-bab di pilar/verbal/numerik/figural)
    var seenParents = [];
    les.querySelectorAll("details.mc").forEach(function (mc) {
      var p = mc.parentElement;
      if (p && seenParents.indexOf(p) === -1) seenParents.push(p);
    });
    seenParents.forEach(function (mat) {
      var nodes = Array.from(mat.querySelectorAll(":scope > details.mc"));
      mountIntoContainer(les, mat, nodes);
    });
  }

  dedupAndOrganizeMateri();

  var _lsT1 = 0, _lsT2 = 0;
  function tick() {
    clearTimeout(_lsT1);
    clearTimeout(_lsT2);
    _lsT1 = setTimeout(mountLearningScience, 140);
    _lsT2 = setTimeout(mountLearningScience, 420);
  }

  window.addEventListener("skd-lesson-change", tick);
  document.addEventListener("click", function (ev) {
    if (ev.target && ev.target.closest && ev.target.closest("#peta .lcard, #lbCard, #lesson .sub-tabs button, #lesson [data-t='materi'], #lesson .subm > summary")) {
      tick();
    }
  }, true);

  function init() {
    var les = document.getElementById("lesson");
    if (les) new MutationObserver(tick).observe(les, { childList: true, attributes: true, attributeFilter: ["hidden"] });
    tick();

    /* ---- v576 (#SV-O80F): Pertahankan halaman & posisi baca terakhir saat pindah tab / reload ---- */
    var LR_KEY = "skd-last-read-v2";
    var wasLesOpen = !!(les && !les.hidden);
    var restoring = false;

    function readActiveTab() {
      var on = les && les.querySelector(".tabs2 button.on[data-t], [data-t].on");
      return (on && on.getAttribute("data-t")) || "materi";
    }
    function readActiveSgi() {
      var on = les && les.querySelector(".sbt button.on[data-sgi], .sbt button[aria-selected='true'][data-sgi]");
      return on ? on.getAttribute("data-sgi") : "";
    }
    function saveLastRead() {
      if (restoring || !les || les.hidden) return;
      var id = window.__les && window.__les.id;
      if (!id) return;
      try {
        localStorage.setItem(LR_KEY, JSON.stringify({
          id: id,
          t: readActiveTab(),
          sgi: readActiveSgi(),
          y: Math.max(0, Math.round(window.scrollY || document.documentElement.scrollTop || 0)),
          ts: Date.now()
        }));
      } catch (e) {}
    }
    function clearLastRead() {
      try { localStorage.removeItem(LR_KEY); } catch (e) {}
    }

    if (les) {
      new MutationObserver(function () {
        var isOpen = !les.hidden;
        if (isOpen) {
          wasLesOpen = true;
          saveLastRead();
        } else if (wasLesOpen) {
          wasLesOpen = false;
          clearLastRead();
        }
      }).observe(les, { attributes: true, attributeFilter: ["hidden"] });
    }

    var lrScrollT = 0;
    window.addEventListener("scroll", function () {
      if (!les || les.hidden || restoring) return;
      clearTimeout(lrScrollT);
      lrScrollT = setTimeout(saveLastRead, 650);
    }, { passive: true });

    document.addEventListener("click", function (ev) {
      var t = ev.target && ev.target.closest;
      if (!t) return;
      if (ev.target.closest("#lesson .back, .nav-btn, #navHome, .home-logo")) {
        clearLastRead();
        return;
      }
      if (ev.target.closest("#lesson .sbt button[data-sgi], #lesson .tabs2 button[data-t]")) {
        setTimeout(saveLastRead, 140);
      }
    }, true);

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) saveLastRead();
    });
    window.addEventListener("pagehide", saveLastRead);

    setTimeout(function () {
      if (!les || !les.hidden) return;
      if (location.search || location.hash) return;
      if (document.getElementById("skdGhOb") || document.getElementById("skdGhMigOv")) return;
      var vb = document.getElementById("view-belajar");
      if (vb && vb.hidden) return;
      if (typeof window.__openLesson !== "function") return;
      var saved = null;
      try { saved = JSON.parse(localStorage.getItem(LR_KEY) || "null"); } catch (e) {}
      if (!saved || !saved.id || !saved.ts || (Date.now() - saved.ts) > 24 * 3600 * 1000) return;
      restoring = true;
      try {
        window.__openLesson(saved.id, 0, saved.t || "materi");
        wasLesOpen = true;
        if (saved.sgi) {
          setTimeout(function () {
            var btn = les.querySelector('.sbt button[data-sgi="' + saved.sgi + '"]');
            if (btn && !btn.classList.contains("on")) btn.click();
          }, 180);
        }
        setTimeout(function () {
          if (saved.y && saved.y > 40) window.scrollTo({ top: saved.y, behavior: "auto" });
          restoring = false;
          if (typeof window.__skdToast === "function") {
            window.__skdToast("Melanjutkan dari posisi baca terakhirmu", 2400);
          }
        }, 360);
      } catch (e) {
        restoring = false;
      }
    }, 240);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
