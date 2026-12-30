/* ==========================================================================
   Saku CPNS — Unbelievable UI/UX Suite Runtime (v179)
   13 Flagship Features:
   #1 Command Palette (Ctrl+K), #4 Cloze Active Recall, #9 Bionic Reading,
   #14 Trap-Word Highlight, #24 Score Count-Up, #32 90-Day Study Heatmap,
   #61 5 Calm Themes (Paper/Sepia/Slate/Forest/AMOLED), #73 Term Tooltips,
   #79 Jembatan Keledai Terpadu, #86 Contextual Mascot Tip (Anti-Spam),
   #90 Changelog Drawer, #94 Zero-Jank CSS, #99 Export All Notes (.md)
   ========================================================================== */
(function () {
  "use strict";
  try {
    var VER = "v179";

    /* ---- Helpers ---- */
    function lget(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
    function lset(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
    function esc(s) { return String(s || "").replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

    /* ======================================================================
       #61 5 CURATED CALM THEMES (Paper Light, Warm Sepia, Calm Slate, Forest, AMOLED)
       ====================================================================== */
    function applyThemePreset(preset) {
      var root = document.documentElement;
      if (preset === "light") {
        root.setAttribute("data-theme", "light");
        root.removeAttribute("data-theme-preset");
        root.classList.remove("skd-sepia", "sepia-read");
        lset("saku-theme", "light");
        lset("skd-theme-preset", "light");
      } else if (preset === "sepia") {
        root.setAttribute("data-theme", "light");
        root.removeAttribute("data-theme-preset");
        root.classList.add("skd-sepia");
        lset("saku-theme", "light");
        lset("skd-theme-preset", "sepia");
      } else if (preset === "slate") {
        root.setAttribute("data-theme", "dark");
        root.removeAttribute("data-theme-preset");
        root.classList.remove("skd-sepia", "sepia-read");
        lset("saku-theme", "dark");
        lset("skd-theme-preset", "slate");
      } else if (preset === "forest" || preset === "amoled") {
        root.setAttribute("data-theme", "dark");
        root.setAttribute("data-theme-preset", preset);
        root.classList.remove("skd-sepia", "sepia-read");
        lset("saku-theme", "dark");
        lset("skd-theme-preset", preset);
      }
      document.querySelectorAll(".skd-tp-btn").forEach(function (b) {
        b.classList.toggle("is-on", b.dataset.tp === preset);
      });
    }
    var savedPreset = lget("skd-theme-preset");
    if (savedPreset === "forest" || savedPreset === "amoled") {
      if (document.documentElement.getAttribute("data-theme") === "dark") {
        document.documentElement.setAttribute("data-theme-preset", savedPreset);
      }
    }

    /* ======================================================================
       #79 JEMBATAN KELEDAI TERPADU (Drawer)
       ====================================================================== */
    /* ======================================================================
       #90 CHANGELOG "APA YANG BARU?" DRAWER
       ====================================================================== */
    var CHANGELOG = [
      { v: "v354", d: "Baru!", items: ["Ringkasan Audio Materi di seluruh 25 bab (TWK, TIU, TKP) + kontrol kecepatan 1x-1,5x", "8 kartu Drilling Harian & per-subtes (TWK, TIU, TKP, Figural HOTS hitam-putih CAT BKN)", "Stabilo highlight materi otomatis tersimpan per bab & Stability Engine ringan untuk semua HP/laptop", "Perbaikan opsi & pembahasan Latihan Soal Analitis nomor 30"] },
      { v: "v179", d: "Fitur", items: ["Command Palette (Ctrl+K) lompat instan ke bab, pasal, TO, & tema", "Mode Sembunyikan Kata Kunci (Cloze Active Recall) & Bionic Reading", "Tooltip definisi otomatis istilah CPNS di dalam materi", "Heatmap belajar 90 hari di Progres Saya & Export Semua Catatan (.md)", "5 Tema Tenang (Paper, Sepia, Slate, Nordic Forest, AMOLED) & Jembatan Keledai Terpadu"] },
      { v: "v176–v178", d: "Stabil", items: ["Proteksi anti-campur progres saat sinkronisasi kode + tombol Timpa Server", "Reading hairline bar & tombol kembali ke atas otomatis di materi", "Perluasan 6 aspek TKP lengkap dengan 36 dilema HOTS & stikman adegan"] }
    ];

    function openChangelog() {
      if (typeof window.__skdInfo === "function") {
        lset("skd-seen-ver", VER);
        window.__skdInfo("baru");
        return;
      }
      var ov = document.getElementById("skdLogOv");
      if (!ov) {
        ov = document.createElement("div");
        ov.id = "skdLogOv";
        ov.setAttribute("role", "dialog");
        ov.setAttribute("aria-modal", "true");
        ov.innerHTML =
          '<div class="skd-cmd-box">' +
          '<div class="skd-cmd-top"><b style="font-size:15px;flex:1">Apa yang Baru di Saku CPNS</b><button type="button" class="skd-u-pill" id="skdLogX">Tutup ✕</button></div>' +
          '<div class="skd-mnem-body">' +
          CHANGELOG.map(function (c) {
            return '<div style="padding:12px 14px;border-radius:12px;border:1px solid rgba(100,116,139,.2)">' +
              '<div style="display:flex;align-items:center;gap:8px;margin-bottom:6px"><b style="font-size:14px">' + esc(c.v) + '</b><span class="skd-cmd-tag">' + esc(c.d) + "</span></div>" +
              '<ul style="margin:0;padding-left:18px;font-size:13px;line-height:1.55">' +
              c.items.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") +
              "</ul></div>";
          }).join("") +
          "</div></div>";
        document.body.appendChild(ov);
        ov.addEventListener("click", function (e) { if (e.target === ov || e.target.closest("#skdLogX")) ov.hidden = true; });
      }
      lset("skd-seen-ver", VER);
      ov.hidden = false;
    }

    /* ======================================================================
       #99 EXPORT SEMUA CATATAN PRIBADI KE 1 FILE MARKDOWN (.md)
       ====================================================================== */
    function exportAllNotes() {
      var lines = ["# Buku Catatan Pribadi Saku CPNS", "_Diekspor: " + new Date().toLocaleString("id-ID") + "_", ""];
      var count = 0;
      try {
        var raw = lget("skd-notes");
        if (raw) {
          var obj = JSON.parse(raw);
          if (obj && typeof obj === "object") {
            Object.keys(obj).forEach(function (k) {
              var v = String(obj[k] || "").trim();
              if (v) { count++; lines.push("## " + k.toUpperCase(), "", v, ""); }
            });
          }
        }
        for (var i = 0; i < localStorage.length; i++) {
          var key = localStorage.key(i);
          if (/^skd-note-/.test(key)) {
            var val = String(lget(key) || "").trim();
            if (val) { count++; lines.push("## " + key.replace(/^skd-note-/, "").toUpperCase(), "", val, ""); }
          }
        }
      } catch (e) {}
      if (!count) {
        if (window.__skdToast) window.__skdToast("Belum ada catatan pribadi. Tulis catatan dulu lewat tombol Catatan di dalam materi ya!");
        return;
      }
      var blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "catatan-saku-cpns-" + new Date().toISOString().slice(0, 10) + ".md";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    }

    /* ======================================================================
       #1 COMMAND PALETTE (Ctrl+K / Cmd+K)
       ====================================================================== */
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        var el = document.getElementById("skdLogOv");
        if (el && !el.hidden) el.hidden = true;
      }
    });

    /* ======================================================================
       #73 INTERACTIVE TERM TOOLTIPS IN MATERI
       ====================================================================== */
    var TERMS = {
      "Chauvinisme": "Cinta tanah air berlebihan yang merendahkan bangsa lain (jebakan di TWK Nasionalisme).",
      "Dekonsentrasi": "Pelimpahan wewenang pemerintah pusat kepada Gubernur sebagai wakil pusat di daerah.",
      "Desentralisasi": "Penyerahan urusan pemerintahan oleh pusat ke daerah otonom untuk diatur & diurus sendiri.",
      "Tugas Pembantuan": "Penugasan dari pusat ke daerah disertai pembiayaan, sarana, dan SDM.",
      "Modus Tollens": "Jika P → Q, dan ¬Q (Q salah), maka pasti ¬P (P salah). Pola sah paling sering keluar!",
      "Gratifikasi": "Pemberian terkait jabatan tanpa deal awal; wajib lapor KPK maksimal 30 hari kerja.",
      "Maladministrasi": "Perilaku menyimpang dalam pelayanan publik (penundaan berlarut, pungli, tidak melayani).",
      "Astagatra": "Gabungan 3 aspek alamiah (Trigatra) + 5 aspek sosial (Pancagatra) dalam Wawasan Nusantara.",
      "Perppu": "Peraturan Pemerintah Pengganti UU (Pasal 22); setara UU, wajib dicabut jika ditolak DPR.",
      "Etnosentrisme": "Sikap menilai budaya lain menggunakan standar budaya sendiri dan merasa paling unggul.",
      "Pleonasme": "Pemakaian kata berlebihan yang maknanya ganda (mis. 'para hadirin sekalian', 'naik ke atas').",
      "BerAKHLAK": "7 Core Values ASN (UU 20/2023): Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif."
    };
    var termKeys = Object.keys(TERMS);
    var termRx = new RegExp("\\b(" + termKeys.map(function (k) { return k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }).join("|") + ")\\b", "g");

    var tipPop = null;
    function showTip(el) {
      if (!tipPop) {
        tipPop = document.createElement("div");
        tipPop.id = "skdTipPop";
        document.body.appendChild(tipPop);
      }
      var k = el.dataset.term;
      if (!TERMS[k]) return;
      tipPop.innerHTML = "<b>" + esc(k) + "</b>" + esc(TERMS[k]);
      var rc = el.getBoundingClientRect();
      tipPop.style.left = Math.max(12, Math.min(window.innerWidth - 312, rc.left)) + "px";
      tipPop.style.top = (rc.top > 90 ? rc.top - 74 : rc.bottom + 8) + "px";
      tipPop.classList.add("is-on");
    }
    function hideTip() { if (tipPop) tipPop.classList.remove("is-on"); }

    document.addEventListener("mouseover", function (e) {
      var t = e.target.closest && e.target.closest(".skd-term");
      if (t) showTip(t);
    });
    document.addEventListener("mouseout", function (e) {
      if (e.target.closest && e.target.closest(".skd-term")) hideTip();
    });
    document.addEventListener("click", function (e) {
      var t = e.target.closest && e.target.closest(".skd-term");
      if (t) { showTip(t); setTimeout(hideTip, 3600); return; }
      hideTip();
      /* #4 Cloze peek toggle */
      var lesson = document.getElementById("lesson");
      if (lesson && lesson.classList.contains("skd-cloze-on")) {
        var b = e.target.closest && e.target.closest("#lesson .lc.materi b");
        if (b) b.classList.toggle("is-peek");
      }
    });

    function decorateTerms(root) {
      if (!root || root.dataset.skdTermDone) return;
      root.dataset.skdTermDone = "1";
      var seen = {};
      var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
      var nodes = [];
      var n;
      while ((n = walker.nextNode())) {
        if (!n.nodeValue || n.nodeValue.length < 4) continue;
        var p = n.parentElement;
        if (!p || p.closest("svg, script, style, button, h4, h3, .skd-term, .skd-buku-card, .mc-cx, .skd-uret-card, .anx-q, .anx-o, .anx-d, .qz, .opt, .opts, .q-opt, .q-card, .ar-o, .ar-q, .skd-ls-card, .skd-lab, .skd-i89, .card.sim, #skdLabPane")) continue;
        if (termRx.test(n.nodeValue)) nodes.push(n);
        termRx.lastIndex = 0;
      }
      nodes.forEach(function (tn) {
        var html = esc(tn.nodeValue).replace(termRx, function (m) {
          if (seen[m] >= 2) return m;
          seen[m] = (seen[m] || 0) + 1;
          return '<span class="skd-term" tabindex="0" data-term="' + m + '">' + m + "</span>";
        });
        if (html !== esc(tn.nodeValue)) {
          var sp = document.createElement("span");
          sp.innerHTML = html;
          tn.parentNode.replaceChild(sp, tn);
        }
      });
    }

    /* ======================================================================
       #4 CLOZE + #9 BIONIC + #79 KELEDAI BAR IN MATERI
       ====================================================================== */
    function toggleBionic(root, on) {
      if (!root) return;
      if (!on) {
        root.querySelectorAll("p[data-skd-bio-orig], li[data-skd-bio-orig]").forEach(function (el) {
          el.innerHTML = el.dataset.skdBioOrig;
          delete el.dataset.skdBioOrig;
        });
        root.querySelectorAll(".skd-bio-w").forEach(function (sp) {
          sp.replaceWith(document.createTextNode(sp.textContent));
        });
        root.dataset.skdBio = "";
        return;
      }
      if (root.dataset.skdBio === "1") return;
      root.dataset.skdBio = "1";
      var els = Array.from(root.querySelectorAll("p, li")).filter(function (el) {
        if (el.closest(".skd-buku-card, .mc-cx, .skd-uret-card, .coret, [hidden], details.mc:not([open])")) return false;
        if (el.querySelector("svg, button, input, select, .skd-term")) return false;
        return el.textContent && el.textContent.trim().length > 12;
      }).slice(0, 60);
      els.forEach(function (el) {
        el.dataset.skdBioOrig = el.innerHTML;
        var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
        var tns = [], tn;
        while ((tn = walker.nextNode())) {
          if (tn.nodeValue && tn.nodeValue.trim().length > 3 && !tn.parentElement.closest("b, strong, code, .skd-term, .skd-bio-w")) tns.push(tn);
        }
        tns.forEach(function (t) {
          var html = esc(t.nodeValue).replace(/\b([A-Za-zÀ-ÿ]{4,})\b/g, function (w) {
            var cut = w.length <= 5 ? 2 : 3;
            return '<span class="skd-bio-w"><span class="skd-bio-lead">' + w.slice(0, cut) + "</span>" + w.slice(cut) + "</span>";
          });
          if (html !== esc(t.nodeValue)) {
            var sp = document.createElement("span");
            sp.innerHTML = html;
            t.parentNode.replaceChild(sp, t);
          }
        });
      });
    }

    function mountLessonTools() {
      var lesson = document.getElementById("lesson");
      if (!lesson || lesson.hidden) return;
      var mat = lesson.querySelector(".subm, .lc.materi");
      if (!mat) return;
      decorateTerms(mat);

      var moreTray = lesson.querySelector(".skd-ltool .ltool-more");
      if (!moreTray) {
        if (!lesson._skdUbarRetry) {
          lesson._skdUbarRetry = setTimeout(function () {
            lesson._skdUbarRetry = 0;
            mountLessonTools();
          }, 180);
        }
        return;
      }
      // Remove any legacy .skd-u-bar if already present
      lesson.querySelectorAll(".skd-u-bar").forEach(function (el) { el.remove(); });
      if (moreTray.querySelector("#skdClozeBtn")) return;

      var bar = document.createElement("span");
      bar.className = "skd-u-inline";
      bar.style.display = "contents";
      bar.innerHTML =
        '<button type="button" id="skdClozeBtn" title="Sembunyikan kata kunci tebal untuk latihan hafalan"><span>Hafalan</span></button>' +
        '<button type="button" id="skdBioBtn" title="Tebalkan awal kata untuk baca cepat"><span>Bionic</span></button>';
      moreTray.appendChild(bar);

      bar.querySelector("#skdClozeBtn").addEventListener("click", function () {
        var curMat = lesson.querySelector(".subm, .lc.materi") || mat;
        var on = lesson.classList.toggle("skd-cloze-on");
        this.classList.toggle("is-on", on);
        if (!on && curMat) curMat.querySelectorAll("b.is-peek").forEach(function (b) { b.classList.remove("is-peek"); });
      });
      bar.querySelector("#skdBioBtn").addEventListener("click", function () {
        var curMat = lesson.querySelector(".subm, .lc.materi") || mat;
        var on = !this.classList.contains("is-on");
        this.classList.toggle("is-on", on);
        toggleBionic(curMat, on);
      });
    }

    /* ======================================================================
       #14 INSTANT "KENAPA SALAH" DIFF HIGHLIGHT (Hanya saat jawaban SALAH!)
       ====================================================================== */
    var TRAP_RX = /\b(kecuali|tidak termasuk|bukan merupakan|bukan termasuk|bukan|setelah|sesudah|sebelum|paling tepat|paling utama|selain|tanpa|hanya|semua|selalu|tidak dapat|tidak boleh|dilarang)\b/gi;
    function applyTrapToEl(qEl) {
      if (!qEl || qEl.dataset.skdTrapDone) return false;
      var walker = document.createTreeWalker(qEl, NodeFilter.SHOW_TEXT, null);
      var list = [], tn;
      while ((tn = walker.nextNode())) {
        if (tn.nodeValue && !tn.parentElement.closest("svg, .skd-trap-w, .skd-trap-note") && TRAP_RX.test(tn.nodeValue)) {
          list.push(tn);
        }
        TRAP_RX.lastIndex = 0;
      }
      if (!list.length) return false;
      qEl.dataset.skdTrapDone = "1";
      list.forEach(function (t) {
        var sp = document.createElement("span");
        sp.innerHTML = esc(t.nodeValue).replace(TRAP_RX, '<span class="skd-trap-w skd-trap-pulse">$1</span>');
        t.parentNode.replaceChild(sp, t);
      });
      if (!qEl.parentElement.querySelector(".skd-trap-note")) {
        var note = document.createElement("div");
        note.className = "skd-trap-note";
        note.textContent = "🎯 Kata kunci jebakan di soal disorot merah, cek lagi konteks kata tersebut!";
        qEl.insertAdjacentElement("afterend", note);
      }
      return true;
    }

    function highlightTrapWords() {
      /* 1. Latihan Soal (#lesson): sorot HANYA jika user memilih jawaban SALAH */
      var lesson = document.getElementById("lesson");
      if (lesson && !lesson.hidden) {
        var wrongOpt = lesson.querySelector(".opt.no, .opt.wrong, .opt.bad, .opt.salah, .opt.is-wrong");
        if (wrongOpt) {
          var qBox = wrongOpt.closest(".qcard, .qbox, .lc.latihan, .lc, #lesson");
          var qEl = qBox && (qBox.querySelector(".qt, .qtxt, .q-t, .qq, .q-txt") || (wrongOpt.parentElement && wrongOpt.parentElement.querySelector("p")));
          if (qEl) applyTrapToEl(qEl);
        }
      }
      /* 2. Pembahasan Tryout (#ar): sorot HANYA pada item soal yang SALAH / skor TKP rendah */
      var ar = document.getElementById("ar");
      if (ar) {
        ar.querySelectorAll(".ar-rev-item, .ar-card, .rev-item").forEach(function (item) {
          var isWrong = item.classList.contains("bad") ||
            item.classList.contains("wrong") ||
            !!item.querySelector(".ar-o.no, .ar-o.wrong, .ar-b.no, .ar-st-bad, .bad");
          if (!isWrong) return;
          var qEl = item.querySelector(".ar-q, .ar-rev-q, .qtxt");
          if (qEl) applyTrapToEl(qEl);
        });
      }
    }

    /* ======================================================================
       #6 INTERACTIVE STICKMAN COMIC STEPPER (Panel 1 → 2 → 3 → 4)
       ====================================================================== */
    function mountComicSteppers() {
      var lesson = document.getElementById("lesson");
      if (!lesson || lesson.hidden) return;
      lesson.querySelectorAll(".lc.materi svg").forEach(function (svg) {
        if (svg.dataset.skdCstep) return;
        /* Deteksi panel komik stikman: direct child <g transform="translate(...)"> yang punya kotak panel besar */
        var panels = Array.from(svg.children).filter(function (ch) {
          if (!ch.tagName || ch.tagName.toLowerCase() !== "g") return false;
          if (!/translate/i.test(ch.getAttribute("transform") || "")) return false;
          var r = ch.querySelector("rect");
          if (!r) return false;
          var w = parseFloat(r.getAttribute("width") || 0);
          var h = parseFloat(r.getAttribute("height") || 0);
          return w >= 140 && h >= 120;
        });
        if (panels.length < 2 || panels.length > 6) return;
        svg.dataset.skdCstep = "1";
        svg.classList.add("skd-cstep-svg");
        panels.forEach(function (p, i) { p.setAttribute("data-cpanel", String(i)); });

        var cur = -1; /* -1 = semua panel terlihat penuh */
        var bar = document.createElement("div");
        bar.className = "skd-cstep";
        bar.setAttribute("role", "group");
        bar.setAttribute("aria-label", "Navigasi panel komik stikman");

        function buildBtns() {
          var h = '<button type="button" class="skd-cstep-b" data-act="prev" aria-label="Panel sebelumnya">◀</button>';
          for (var i = 0; i < panels.length; i++) {
            h += '<button type="button" class="skd-cstep-b" data-act="go" data-idx="' + i + '">Panel ' + (i + 1) + "</button>";
          }
          h += '<button type="button" class="skd-cstep-b" data-act="next" aria-label="Panel berikutnya">▶</button>';
          h += '<button type="button" class="skd-cstep-b is-on" data-act="all">Semua</button>';
          bar.innerHTML = h;
        }
        buildBtns();

        function setPanel(idx) {
          cur = idx;
          var stepping = idx >= 0;
          svg.classList.toggle("is-stepping", stepping);
          panels.forEach(function (p, i) { p.classList.toggle("is-act", stepping && i === idx); });
          bar.querySelectorAll(".skd-cstep-b").forEach(function (b) {
            var act = b.dataset.act;
            if (act === "all") b.classList.toggle("is-on", !stepping);
            else if (act === "go") b.classList.toggle("is-on", stepping && +b.dataset.idx === idx);
          });
        }

        bar.addEventListener("click", function (e) {
          var b = e.target.closest(".skd-cstep-b");
          if (!b) return;
          e.stopPropagation();
          var act = b.dataset.act;
          if (act === "all") setPanel(-1);
          else if (act === "go") setPanel(+b.dataset.idx);
          else if (act === "next") setPanel(cur < 0 ? 0 : (cur + 1) % panels.length);
          else if (act === "prev") setPanel(cur <= 0 ? panels.length - 1 : cur - 1);
        });

        panels.forEach(function (p, i) {
          p.addEventListener("click", function (e) {
            if (e.target.closest("a, button")) return;
            e.stopPropagation();
            setPanel(cur === i ? -1 : i);
          });
        });

        svg.insertAdjacentElement("afterend", bar);
      });
    }

    /* ======================================================================
       #24 POST-TRYOUT ANIMATED SCORE REVEAL
       ====================================================================== */
    function animateScores() {
      document.querySelectorAll("#ar .ar-sc-num, #ar .ar-tot-num, #ar .ar-r-tot b").forEach(function (el) {
        if (el.dataset.skdAnimDone) return;
        var target = parseInt((el.textContent || "").replace(/\D/g, ""), 10);
        if (!target || target < 5 || target > 600) return;
        el.dataset.skdAnimDone = "1";
        var start = performance.now(), dur = 650;
        function step(now) {
          var p = Math.min(1, (now - start) / dur);
          var ease = 1 - Math.pow(1 - p, 3);
          el.textContent = String(Math.round(target * ease));
          if (p < 1) requestAnimationFrame(step);
          else el.textContent = String(target);
        }
        requestAnimationFrame(step);
      });
    }

    /* ======================================================================
       #32 GITHUB-STYLE 90-DAY STUDY HEATMAP + #61 THEME PRESETS + #99 EXPORT NOTES
       ====================================================================== */
    function mountProgresExtras() {
      var vp = document.getElementById("view-progres");
      if (!vp || !vp.classList.contains("is-active")) return;
      var host = document.getElementById("skdPgPlus");
      if (!host) return;

      /* 90-Day Heatmap -> Tab Rencana (auto-scoped by #skdPgPlus + ux-pro-v118.js) */
      var activeTabEl = document.querySelector("#bpPanel .pg-tab.is-on");
      var curTab = activeTabEl ? (activeTabEl.dataset.pgtab || "peta") : "peta";

      if (!document.getElementById("skdHm90Card")) {
        var log = {};
        try { log = JSON.parse(lget("skd-actlog") || "{}") || {}; } catch (e) {}
        var cells = [], activeDays = 0, today = new Date();
        for (var i = 89; i >= 0; i--) {
          var d = new Date(today.getTime() - i * 86400000);
          var key = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
          var n = +log[key] || 0;
          if (n > 0) activeDays++;
          var lv = n >= 20 ? 4 : n >= 10 ? 3 : n >= 4 ? 2 : n >= 1 ? 1 : 0;
          cells.push('<span class="skd-hm-c" data-lv="' + lv + '" title="' + key + ": " + n + ' aktivitas"></span>');
        }
        var hm = document.createElement("div");
        hm.id = "skdHm90Card";
        hm.className = "pgx-card skd-hm-card";
        hm.style.display = curTab === "rencana" ? "" : "none";
        hm.innerHTML =
          '<div class="skd-hm-head"><h3 style="margin:0;font-size:15px">📅 Heatmap Belajar 90 Hari Terakhir</h3><span class="skd-cmd-tag">' + activeDays + ' hari aktif</span></div>' +
          '<div class="skd-hm-grid">' + cells.join("") + "</div>" +
          '<div class="skd-hm-leg"><span>90 hari lalu → Hari ini</span><span>Lebih sedikit · Lebih rajin</span></div>';
        host.appendChild(hm);
      }

      /* Theme presets + Export Notes + Changelog -> Tab Target (Alat Cepat) */
      if (!document.getElementById("skdUPrefsCard")) {
        var curP = lget("skd-theme-preset") || (document.documentElement.getAttribute("data-theme") === "dark" ? "slate" : "light");
        var box = document.createElement("div");
        box.id = "skdUPrefsCard";
        box.className = "pgx-card skd-hm-card skd-u-prefs";
        box.style.display = curTab === "target" ? "" : "none";
        box.innerHTML =
          '<div class="skd-hm-head"><h3 style="margin:0;font-size:15px">🎨 Tema Tenang &amp; Alat Cepat</h3><button type="button" class="skd-u-pill" id="skdLogBtn">Apa yang Baru</button></div>' +
          '<div class="skd-tp-row">' +
          [["light", "☀️ Paper"], ["sepia", "📜 Sepia"], ["slate", "🌙 Slate"], ["forest", "🌲 Forest"], ["amoled", "🖤 AMOLED"]].map(function (x) {
            return '<button type="button" class="skd-tp-btn' + (curP === x[0] ? " is-on" : "") + '" data-tp="' + x[0] + '">' + x[1] + "</button>";
          }).join("") +
          "</div>" +
          '<div class="skd-tp-row" style="margin-top:10px">' +
          '<button type="button" class="skd-u-pill" id="skdExpNotesBtn">📝 Export Semua Catatan (.md)</button>' +
          "</div>";
        host.appendChild(box);
        box.querySelectorAll(".skd-tp-btn").forEach(function (b) {
          b.addEventListener("click", function () { applyThemePreset(b.dataset.tp); });
        });
        box.querySelector("#skdExpNotesBtn").addEventListener("click", exportAllNotes);
        box.querySelector("#skdLogBtn").addEventListener("click", openChangelog);
      }
    }

    /* ======================================================================
       #86 CONTEXTUAL MASCOT TIP (Anti-Spam: 3x salah berturut-turut)
       ====================================================================== */
    var wrongStreak = 0, lastTipAt = 0;
    function showCtxTip() {
      var now = Date.now();
      if (now - lastTipAt < 180000) return; /* cooldown 3 menit anti-spam */
      lastTipAt = now;
      var el = document.getElementById("skdCtxTip");
      if (!el) {
        el = document.createElement("div");
        el.id = "skdCtxTip";
        el.innerHTML = '<span>💡 Lagi beberapa kali ketemu jebakan nih! Mau intip <b>Jembatan Keledai</b> biar klik lagi?</span><button type="button" id="skdCtxGo">Buka</button>';
        document.body.appendChild(el);
        el.querySelector("#skdCtxGo").addEventListener("click", function () {
          el.classList.remove("is-on");
          openMnemonics();
        });
      }
      el.classList.add("is-on");
      setTimeout(function () { el.classList.remove("is-on"); }, 7000);
    }
    document.addEventListener("click", function (e) {
      var opt = e.target.closest && e.target.closest("#lesson .opt");
      if (!opt) return;
      setTimeout(function () {
        if (opt.classList.contains("no") || opt.classList.contains("wrong") || opt.classList.contains("is-wrong")) {
          wrongStreak++;
          if (wrongStreak >= 3) { wrongStreak = 0; showCtxTip(); }
        } else if (opt.classList.contains("ok") || opt.classList.contains("right") || opt.classList.contains("is-right")) {
          wrongStreak = 0;
        }
      }, 80);
    });

    /* ---- Main Debounced Observer ---- */
    function tick() {
      mountLessonTools();
      mountComicSteppers();
      highlightTrapWords();
      animateScores();
      mountProgresExtras();
    }
    function init() {
      tick();
      /* Zero-overhead openLesson hook: notifies all UX/lab modules once per lesson change */
      if (typeof window.openLesson === "function" && !window.openLesson.__skdWrapped) {
        var origOpen = window.openLesson;
        window.openLesson = function () {
          var res = origOpen.apply(this, arguments);
          setTimeout(function () { window.dispatchEvent(new Event("skd-lesson-change")); }, 40);
          return res;
        };
        window.openLesson.__skdWrapped = true;
      }
      window.addEventListener("skd-lesson-change", function () { tick(); });
      var lsn = document.getElementById("lesson");
      if (lsn) {
        new MutationObserver(function () {
          if (!lsn._u179T) lsn._u179T = setTimeout(function () { lsn._u179T = 0; tick(); }, 60);
        }).observe(lsn, { childList: true, attributes: true, attributeFilter: ["hidden"] });
      }
      document.addEventListener("click", function (e) {
        if (e.target && e.target.closest && e.target.closest("#lesson .opt, #lesson .sbx-b, #lesson .ltab, #lesson button")) {
          var tgt = e.target.closest("#lesson .opt, #lesson .sbx-b, #lesson .ltab");
          if (tgt) setTimeout(function () { highlightTrapWords(); mountLessonTools(); mountComicSteppers(); }, 100);
        }
      }, { passive: true });
      var vp = document.getElementById("view-progres");
      if (vp) new MutationObserver(function () { if (!vp._u179T) vp._u179T = setTimeout(function () { vp._u179T = 0; mountProgresExtras(); }, 150); }).observe(vp, { attributes: true, attributeFilter: ["class"] });
      var ar = document.getElementById("ar");
      if (ar) new MutationObserver(function () { if (!ar._u179T) ar._u179T = setTimeout(function () { ar._u179T = 0; highlightTrapWords(); animateScores(); }, 180); }).observe(ar, { childList: true });
      window.__skdHighlightTraps = highlightTrapWords;
      window.__skdCmdAdd = function (it) { if (it && it.l && typeof it.fn === "function") CMD_ITEMS.push(it); };
      window.__skdChangelogOpen = openChangelog;
      window.__skdExportNotes = exportAllNotes;
      window.__skdApplyTheme = applyThemePreset;
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
    else init();
  } catch (e) {
    try { console.error("ux-unbelievable-v179", e); } catch (_) {}
  }
})();
