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

      // 1a. Dedup judul <h4> yang persis sama dalam 1 bab
      var seenCount = {};
      var titles = blocks.map(function (b) {
        var i = b.indexOf("</h4>");
        return i >= 0 ? b.slice(0, i).trim() : "";
      });
      var totals = {};
      titles.forEach(function (t) {
        var k = t.replace(/<[^>]+>/g, "").trim().toLowerCase();
        if (k) totals[k] = (totals[k] || 0) + 1;
      });
      blocks = blocks.map(function (b, idx) {
        var t = titles[idx];
        var k = t.replace(/<[^>]+>/g, "").trim().toLowerCase();
        if (k && totals[k] > 1) {
          seenCount[k] = (seenCount[k] || 0) + 1;
          var i = b.indexOf("</h4>");
          return t + " (" + seenCount[k] + ")" + b.slice(i);
        }
        return b;
      });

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
      ".skd-mid{margin:16px 0;border-radius:14px;border:1px solid rgba(16,44,82,.14);background:#F5F8FD;padding:0;transition:border-color .16s ease,box-shadow .16s ease}" +
      "html[data-theme='dark'] .skd-mid{background:#131E31;border-color:rgba(148,163,184,.22)}" +
      ".skd-mid-h{cursor:pointer;list-style:none;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 16px;text-transform:none;letter-spacing:0;margin:0}" +
      ".skd-mid-h::-webkit-details-marker{display:none}" +
      ".skd-feyn{margin:16px 0 10px;border-radius:15px;border:1.5px solid rgba(217,119,6,.26);background:rgba(245,158,11,.06);padding:14px 15px}" +
      "html[data-theme='dark'] .skd-feyn{background:rgba(251,191,36,.07);border-color:rgba(251,191,36,.24)}" +
      ".skd-feyn-h{margin:0 0 4px;font-size:14px;font-weight:800;color:#b45309}" +
      "html[data-theme='dark'] .skd-feyn-h{color:#fcd34d}" +
      ".skd-feyn-sub{margin:0 0 8px;font-size:12.5px;opacity:.82;line-height:1.45}" +
      ".skd-feyn-ta{width:100%;box-sizing:border-box;min-height:66px;padding:10px 12px;border-radius:10px;border:1.5px solid rgba(16,44,82,.18);background:var(--card,#fff);color:inherit;font:500 13.5px/1.5 inherit;resize:vertical}" +
      "html[data-theme='dark'] .skd-feyn-ta{background:#18202c;border-color:rgba(255,255,255,.14)}" +
      ".skd-feyn-row{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:8px;flex-wrap:wrap}" +
      ".skd-feyn-st{font-size:12px;opacity:.75}" +
      ".skd-flow{display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding:9px 12px;border-radius:13px;background:linear-gradient(90deg,rgba(16,44,82,.05),rgba(15,118,110,.06));border:1px solid rgba(16,44,82,.1);font-size:12px}" +
      "html[data-theme='dark'] .skd-flow{background:linear-gradient(90deg,rgba(56,189,248,.08),rgba(45,212,191,.07));border-color:rgba(255,255,255,.1)}" +
      ".skd-fl-step{display:inline-flex;align-items:center;gap:4px;padding:4px 9px;border-radius:999px;border:1px solid rgba(16,44,82,.16);background:var(--card,#fff);color:inherit;font-size:11.8px;font-weight:700;cursor:pointer;transition:all .15s}" +
      "html[data-theme='dark'] .skd-fl-step{background:#18202c;border-color:rgba(255,255,255,.14)}" +
      ".skd-fl-step.done{background:#15803d;border-color:#15803d;color:#fff}" +
      ".skd-fl-arr{opacity:.45;font-weight:800;font-size:11px}" +
      "@media print{.skd-ls-wrap,.skd-mid,.skd-feyn,.skd-flow{display:none!important}.skd-ls-hide{display:block!important}}";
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

    /* 0. Placeholder ringan (stepper 4-kotak dihapus agar bacaan tidak ramai) */
    var flow = document.createElement("div");

    /* A. Filter 3 Tahap Belajar — HANYA tampil jika bab panjang (>= 7 kartu) & punya pembeda nyata (tidak pernah 0!) */
    var showCore = coreN > 0 && coreN < cardNodes.length;
    var showTrap = trapN > 0 && trapN < cardNodes.length;
    if (cardNodes.length >= 7 && (showCore || showTrap)) {
      var stageBar = document.createElement("div");
      stageBar.className = "skd-ls-stages";
      stageBar.innerHTML =
        '<span class="skd-ls-lbl">Tahap Belajar:</span>' +
        '<button type="button" class="skd-ls-btn is-on" data-st="all">Semua (' + cardNodes.length + ')</button>' +
        (showCore ? '<button type="button" class="skd-ls-btn" data-st="core">Inti 3 Menit (' + coreN + ')</button>' : '') +
        (showTrap ? '<button type="button" class="skd-ls-btn" data-st="trap">Trik &amp; Jebakan (' + trapN + ')</button>' : '');

      stageBar.addEventListener("click", function (ev) {
        var b = ev.target.closest && ev.target.closest(".skd-ls-btn");
        if (!b) return;
        var st = b.dataset.st;
        stageBar.querySelectorAll(".skd-ls-btn").forEach(function (x) { x.classList.toggle("is-on", x === b); });
        var opened = 0;
        cardNodes.forEach(function (el) {
          var show = st === "all" || (st === "core" && el.dataset.lsCore === "1") || (st === "trap" && el.dataset.lsTrap === "1");
          el.classList.toggle("skd-ls-hide", !show);
          if (show && st !== "all" && opened < 2) { el.open = true; opened++; }
        });
      });
      wrap.appendChild(stageBar);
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
              '<span class="skd-chal-tx"><b>Tes Insting 15 Detik (Pre-Test)</b><small>Coba 1 soal kilat sebelum baca biar langsung tau bagian mana yang wajib lu fokusin.</small></span>' +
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
            var fPre = flow.querySelector('[data-fl="pre"]');
            if (fPre) fPre.classList.add("done");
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

    mat.insertBefore(wrap, mat.firstChild);

    /* C. Interpolated Micro-Check (dilipat rapi agar tidak memotong fokus bacaan) */
    if (pool.length >= 2 && cardNodes.length >= 3 && !mat.querySelector(":scope > .skd-mid")) {
      var midItem = pool[(Math.floor(Math.random() * pool.length) + 1) % pool.length];
      var L2 = ["A", "B", "C", "D", "E"];
      var mid = document.createElement("details");
      mid.className = "skd-mid";
      mid.innerHTML =
        '<summary class="skd-mid-h skd-chal-hd">' +
          '<span class="skd-chal-l">' +
            '<span class="skd-chal-ic is-mid" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/></svg></span>' +
            '<span class="skd-chal-tx"><b>Tantangan 1 Soal Tengah Bab</b><small>Cek cepat apakah bacaan tadi udah beneran nempel atau masih gampang kejebak.</small></span>' +
          '</span>' +
          '<span class="skd-chal-cta">Tes sekarang →</span>' +
        '</summary>' +
        '<div class="skd-chal-body">' +
        '<div class="skd-pre-q">' + midItem.q + '</div>' +
        '<div class="skd-pre-opts">' +
        midItem.o.map(function (opt, j) {
          return '<button type="button" class="skd-pre-opt" data-j="' + j + '"><b>' + L2[j] + '.</b> <span>' + opt + '</span></button>';
        }).join("") +
        '</div>' +
        '<div class="skd-pre-fb" hidden></div>' +
        '</div>';
      mid.querySelectorAll(".skd-pre-opt").forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (mid.dataset.done === "1") return;
          mid.dataset.done = "1";
          var fBaca = flow.querySelector('[data-fl="baca"]');
          if (fBaca) fBaca.classList.add("done");
          var pk = parseInt(btn.dataset.j, 10);
          var ok = pk === midItem.a;
          mid.querySelectorAll(".skd-pre-opt").forEach(function (o, j) {
            o.disabled = true;
            if (j === midItem.a) o.classList.add("ok");
            else if (j === pk) o.classList.add("no");
          });
          var fb = mid.querySelector(".skd-pre-fb");
          fb.hidden = false;
          fb.innerHTML = (ok
            ? '<b>✓ Fokus terjaga!</b> Pemahaman lu sudah pas, lanjut baca sisanya.'
            : '<b>Bagus dicek sekarang.</b> Kunci: ' + L2[midItem.a] + '. ' + (midItem.e || ''));
        });
      });
      var anchor = cardNodes[Math.min(1, cardNodes.length - 1)];
      if (anchor && anchor.parentNode === mat) anchor.insertAdjacentElement("afterend", mid);
    }

    /* D. Uji Feynman — Self-Explanation 1 Kalimat di Akhir Bab (Chi et al.; Fiorella & Mayer) */
    if (!mat.querySelector(":scope > .skd-feyn")) {
      var lid = (window.__les && window.__les.id) || "umum";
      var fKey = "skd-feyn-" + lid;
      var savedF = "";
      try {
        savedF = localStorage.getItem(fKey) || "";
        if (!savedF) {
          var legacyNotes = JSON.parse(localStorage.getItem("skd-notes") || "{}");
          if (legacyNotes && legacyNotes[lid]) savedF = String(legacyNotes[lid]).slice(0, 400);
        }
      } catch (e) {}
      var feyn = document.createElement("div");
      feyn.className = "skd-feyn";
      feyn.innerHTML =
        '<h4 class="skd-feyn-h">Uji Feynman (30 Detik)</h4>' +
        '<p class="skd-feyn-sub">Tulis inti bab ini dalam <b>1–2 kalimat versi bahasa lu sendiri</b> seolah lagi ngajarin teman. Kalau lu bisa jelasin sederhana, berarti udah 100% nempel!</p>' +
        '<textarea class="skd-feyn-ta" maxlength="400" placeholder="Contoh: Inti bab ini adalah... Jebakan paling sering adalah..."></textarea>' +
        '<div class="skd-feyn-row"><span class="skd-feyn-st">' + (savedF ? '✓ Catatan Feynman tersimpan di HP ini' : 'Otomatis tersimpan saat lu mengetik') + '</span></div>';
      var ta = feyn.querySelector(".skd-feyn-ta");
      ta.value = savedF;
      if (savedF.trim()) {
        var fFeyn = flow.querySelector('[data-fl="feyn"]');
        if (fFeyn) fFeyn.classList.add("done");
      }
      var feynSyncT = 0;
      ta.addEventListener("input", function () {
        try {
          localStorage.setItem(fKey, ta.value);
          var notes = JSON.parse(localStorage.getItem("skd-notes") || "{}") || {};
          notes[lid] = ta.value;
          localStorage.setItem("skd-notes", JSON.stringify(notes));
        } catch (e) {}
        clearTimeout(feynSyncT);
        feynSyncT = setTimeout(function () {
          try { window.dispatchEvent(new Event("skd-pd-change")); } catch (e) {}
        }, 800);
        var st = feyn.querySelector(".skd-feyn-st");
        var fFeyn2 = flow.querySelector('[data-fl="feyn"]');
        if (fFeyn2) fFeyn2.classList.toggle("done", ta.value.trim().length > 5);
        if (st) st.textContent = ta.value.trim() ? "✓ Tersimpan (" + ta.value.trim().length + " karakter)" : "Otomatis tersimpan saat lu mengetik";
      });
      mat.appendChild(feyn);
    }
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

  function tick() {
    setTimeout(mountLearningScience, 140);
    setTimeout(mountLearningScience, 420);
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
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
