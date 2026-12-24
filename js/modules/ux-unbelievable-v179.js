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
    var MNEMONICS = [
      { t: "9 Nilai KPK: JU-PE-MAN-DI-TA-KE-SEDER-BE-AD", b: "Jujur · Peduli · Mandiri · Disiplin · Tanggung jawab · Kerja keras · Sederhana · Berani · Adil." },
      { t: "Core Values ASN: BerAKHLAK (UU 20/2023)", b: "Berorientasi Pelayanan · Akuntabel · Kompeten · Harmonis · Loyal · Adaptif · Kolaboratif." },
      { t: "4 Simbol Negara: Be-Ba-La-La (Pasal 35–36B)", b: "Pasal 35 Bendera · Pasal 36 Bahasa · Pasal 36A Lambang (Garuda & BTI) · Pasal 36B Lagu (Indonesia Raya) → lanjut UU 24/2009." },
      { t: "5 Nilai Bela Negara: CI-SA-SE-RE-KE", b: "Cinta tanah air · Sadar berbangsa & bernegara · Setia Pancasila · Rela berkorban · Kemampuan awal bela negara." },
      { t: "Bulu Garuda Pancasila: 17 - 8 - 19 - 45", b: "17 bulu sayap · 8 bulu ekor · 19 pangkal ekor · 45 bulu leher = Proklamasi 17 Agustus 1945." },
      { t: "Astagatra = Trigatra (3) + Pancagatra (5)", b: "Trigatra (alamiah): Geografi, Demografi, SKA. Pancagatra (sosial): Ideologi, Politik, Ekonomi, Sosbud, Hankam." },
      { t: "6 Urusan Absolut Pusat (UU 23/2014)", b: "Po-Per-Ke-Yu-Mo-A: Politik Luar Negeri · Pertahanan · Keamanan · Yustisi · Moneter & Fiskal · Agama." },
      { t: "7 Hierarki UU 12/2011 Pasal 7(1)", b: "UUD 1945 → TAP MPR → UU/Perppu (setara!) → PP → Perpres → Perda Provinsi → Perda Kab/Kota." },
      { t: "4S Pelayanan Publik + 4P Sosial Budaya", b: "Pelayanan Publik: Sapa · Simak · Solusi SOP · Selesai. Sosial Budaya: Pahami · Hormati · Pendekatan tokoh · Persatuan NKRI." },
      { t: "Uji 4 Angka Soal P vs Q (TIU)", b: "Selalu uji x = −2, 0, 1/2, dan 2. Kalau 2 angka menghasilkan tanda beda (< dan >), jawabannya pasti Tidak Dapat Ditentukan!" }
    ];

    function openMnemonics() {
      var ov = document.getElementById("skdMnemOv");
      if (!ov) {
        ov = document.createElement("div");
        ov.id = "skdMnemOv";
        ov.setAttribute("role", "dialog");
        ov.setAttribute("aria-modal", "true");
        ov.innerHTML =
          '<div class="skd-cmd-box">' +
          '<div class="skd-cmd-top"><b style="font-size:15px;flex:1">🧠 Jembatan Keledai &amp; Hafalan Sakti SKD 2026</b><button type="button" class="skd-u-pill" id="skdMnemX">Tutup ✕</button></div>' +
          '<div class="skd-mnem-body">' +
          MNEMONICS.map(function (m) {
            return '<div class="skd-mnem-item"><h5>' + esc(m.t) + "</h5><p>" + esc(m.b) + "</p></div>";
          }).join("") +
          "</div></div>";
        document.body.appendChild(ov);
        ov.addEventListener("click", function (e) { if (e.target === ov || e.target.closest("#skdMnemX")) ov.hidden = true; });
      }
      ov.hidden = false;
    }

    /* ======================================================================
       #90 CHANGELOG "APA YANG BARU?" DRAWER
       ====================================================================== */
    var CHANGELOG = [
      { v: "v179", d: "Baru!", items: ["Command Palette (Ctrl+K) lompat instan ke bab, pasal, TO, & tema", "Mode Sembunyikan Kata Kunci (Cloze Active Recall) & Bionic Reading", "Tooltip definisi otomatis istilah CPNS di dalam materi", "Heatmap belajar 90 hari di Progres Saya & Export Semua Catatan (.md)", "5 Tema Tenang (Paper, Sepia, Slate, Nordic Forest, AMOLED) & Jembatan Keledai Terpadu"] },
      { v: "v176–v178", d: "Stabil", items: ["Proteksi anti-campur progres saat sinkronisasi kode + tombol Timpa Server", "Reading hairline bar & tombol kembali ke atas otomatis di materi", "Perluasan 6 aspek TKP lengkap dengan 36 dilema HOTS & stikman adegan"] },
      { v: "v171", d: "Visual", items: ["Sapu bersih 100% kartu coretan ke gaya buku tulis bergaris Coret", "Penjelasan 'Kenapa opsi lain salah' di seluruh 1.118+ soal Latihan & Tryout"] }
    ];

    function openChangelog() {
      var ov = document.getElementById("skdLogOv");
      if (!ov) {
        ov = document.createElement("div");
        ov.id = "skdLogOv";
        ov.setAttribute("role", "dialog");
        ov.setAttribute("aria-modal", "true");
        ov.innerHTML =
          '<div class="skd-cmd-box">' +
          '<div class="skd-cmd-top"><b style="font-size:15px;flex:1">✨ Apa yang Baru di Saku CPNS</b><button type="button" class="skd-u-pill" id="skdLogX">Tutup ✕</button></div>' +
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
        alert("Belum ada catatan pribadi yang tersimpan. Tulis catatan dulu lewat tombol Catatan di dalam materi ya!");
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
    var CMD_ITEMS = [
      { l: "TWK · Nasionalisme", tag: "Materi", fn: function () { openLesson("nas", 0, "materi"); } },
      { l: "TWK · Integritas", tag: "Materi", fn: function () { openLesson("int", 0, "materi"); } },
      { l: "TWK · Bela Negara", tag: "Materi", fn: function () { openLesson("bela", 0, "materi"); } },
      { l: "TWK · Pilar Negara (Pancasila, UUD, NKRI, BTI)", tag: "Materi", fn: function () { openLesson("pilar", 0, "materi"); } },
      { l: "TWK · Bahasa Indonesia (EYD V)", tag: "Materi", fn: function () { openLesson("bhs", 0, "materi"); } },
      { l: "TIU · Kemampuan Verbal (Silogisme, Induktif, Analitis)", tag: "Materi", fn: function () { openLesson("verbal", 0, "materi"); } },
      { l: "TIU · Kemampuan Numerik (Hitung, Deret, P vs Q, Cerita, Tabel)", tag: "Materi", fn: function () { openLesson("numerik", 0, "materi"); } },
      { l: "TIU · Kemampuan Figural (Serial, Analogi, Matriks)", tag: "Materi", fn: function () { openLesson("figural", 0, "materi"); } },
      { l: "TKP · Pelayanan Publik", tag: "Materi", fn: function () { openLesson("pel", 0, "materi"); } },
      { l: "TKP · Jejaring Kerja", tag: "Materi", fn: function () { openLesson("jej", 0, "materi"); } },
      { l: "TKP · Sosial Budaya", tag: "Materi", fn: function () { openLesson("sos", 0, "materi"); } },
      { l: "TKP · Teknologi Informasi (TIK & UU PDP)", tag: "Materi", fn: function () { openLesson("tik", 0, "materi"); } },
      { l: "TKP · Profesionalisme (BerAKHLAK)", tag: "Materi", fn: function () { openLesson("prof", 0, "materi"); } },
      { l: "TKP · Anti Radikalisme", tag: "Materi", fn: function () { openLesson("anti", 0, "materi"); } },
      { l: "Arena Tryout CAT BKN (Paket 1–20 & Battle 1v1)", tag: "Navigasi", fn: function () { var b = document.querySelector('.nav-btn[data-view="tryout"]'); if (b) b.click(); } },
      { l: "Progres Saya & Heatmap 90 Hari", tag: "Navigasi", fn: function () { var b = document.querySelector('.nav-btn[data-view="progres"]'); if (b) b.click(); } },
      { l: "Jembatan Keledai & Hafalan Sakti SKD", tag: "Hafalan", fn: openMnemonics },
      { l: "Apa yang Baru? (Changelog)", tag: "Info", fn: openChangelog },
      { l: "Export Semua Catatan Pribadi (.md)", tag: "Ekspor", fn: exportAllNotes },
      { l: "Pindah Progres / Kode Akses Cloud", tag: "Sync", fn: function () { if (typeof window.__pdOpen === "function") window.__pdOpen(); } },
      { l: "Tema: Paper Light (Terang)", tag: "Tema", fn: function () { applyThemePreset("light"); } },
      { l: "Tema: Warm Sepia (Kertas Hangat)", tag: "Tema", fn: function () { applyThemePreset("sepia"); } },
      { l: "Tema: Calm Slate Dark (Gelap Tenang)", tag: "Tema", fn: function () { applyThemePreset("slate"); } },
      { l: "Tema: Nordic Forest (Hutan Gelap Tenang)", tag: "Tema", fn: function () { applyThemePreset("forest"); } },
      { l: "Tema: AMOLED Pure Black (Hemat Baterai)", tag: "Tema", fn: function () { applyThemePreset("amoled"); } }
    ];

    function openCmdPalette() {
      var ov = document.getElementById("skdQuickCmdOv");
      if (!ov) {
        ov = document.createElement("div");
        ov.id = "skdQuickCmdOv";
        ov.setAttribute("role", "dialog");
        ov.setAttribute("aria-modal", "true");
        ov.innerHTML =
          '<div class="skd-cmd-box">' +
          '<div class="skd-cmd-top"><span>🔎</span><input type="text" id="skdQuickCmdIn" placeholder="Cari bab, TKP, hafalan, tema, atau fitur..." autocomplete="off"><span class="skd-cmd-kbd">ESC</span></div>' +
          '<div class="skd-cmd-list" id="skdQuickCmdList"></div>' +
          "</div>";
        document.body.appendChild(ov);
        ov.addEventListener("click", function (e) { if (e.target === ov) ov.hidden = true; });
        var inp = ov.querySelector("#skdQuickCmdIn");
        var list = ov.querySelector("#skdQuickCmdList");
        var selIdx = 0, cur = [];

        function renderCmd(q) {
          var qq = String(q || "").trim().toLowerCase();
          cur = CMD_ITEMS.filter(function (it) {
            return !qq || it.l.toLowerCase().indexOf(qq) >= 0 || it.tag.toLowerCase().indexOf(qq) >= 0;
          });
          selIdx = 0;
          list.innerHTML = cur.length
            ? cur.map(function (it, i) {
                return '<button type="button" class="skd-cmd-item' + (i === 0 ? " is-sel" : "") + '" data-ci="' + i + '"><span>' + esc(it.l) + '</span><span class="skd-cmd-tag">' + esc(it.tag) + "</span></button>";
              }).join("")
            : '<div style="padding:18px;text-align:center;font-size:13px;color:#64748B">Tidak ketemu. Coba kata kunci lain (mis. TKP, Deret, Tema, Keledai).</div>';
        }
        inp.addEventListener("input", function () { renderCmd(inp.value); });
        inp.addEventListener("keydown", function (e) {
          if (e.key === "ArrowDown") { e.preventDefault(); selIdx = Math.min(cur.length - 1, selIdx + 1); }
          else if (e.key === "ArrowUp") { e.preventDefault(); selIdx = Math.max(0, selIdx - 1); }
          else if (e.key === "Enter" && cur[selIdx]) { e.preventDefault(); ov.hidden = true; cur[selIdx].fn(); return; }
          else return;
          list.querySelectorAll(".skd-cmd-item").forEach(function (b, i) { b.classList.toggle("is-sel", i === selIdx); });
        });
        list.addEventListener("click", function (e) {
          var b = e.target.closest(".skd-cmd-item");
          if (!b) return;
          var it = cur[+b.dataset.ci];
          ov.hidden = true;
          if (it) it.fn();
        });
        ov._render = renderCmd;
      }
      ov.hidden = false;
      var inpEl = ov.querySelector("#skdQuickCmdIn");
      inpEl.value = "";
      if (typeof ov._render === "function") ov._render("");
      setTimeout(function () { inpEl.focus(); }, 30);
    }

    document.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && String(e.key).toLowerCase() === "k") {
        e.preventDefault();
        openCmdPalette();
      } else if (e.key === "Escape") {
        ["skdQuickCmdOv", "skdMnemOv", "skdLogOv"].forEach(function (id) {
          var el = document.getElementById(id);
          if (el && !el.hidden) el.hidden = true;
        });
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
        if (!p || p.closest("svg, script, style, button, h4, h3, .skd-term, .skd-buku-card, .mc-cx, .skd-uret-card")) continue;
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
        root.querySelectorAll(".skd-bio-w").forEach(function (sp) {
          sp.replaceWith(document.createTextNode(sp.textContent));
        });
        root.dataset.skdBio = "";
        return;
      }
      if (root.dataset.skdBio === "1") return;
      root.dataset.skdBio = "1";
      root.querySelectorAll("p, li").forEach(function (el) {
        if (el.closest(".skd-buku-card, .mc-cx, .skd-uret-card, .coret")) return;
        var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
        var tns = [], tn;
        while ((tn = walker.nextNode())) {
          if (tn.nodeValue && tn.nodeValue.trim().length > 3 && !tn.parentElement.closest("b, strong, code, .skd-term, .skd-bio-w")) tns.push(tn);
        }
        tns.forEach(function (t) {
          var parts = t.nodeValue.split(/(\s+)/);
          var frag = document.createDocumentFragment();
          parts.forEach(function (w) {
            if (!w || /^\s+$/.test(w) || w.length < 4) { frag.appendChild(document.createTextNode(w)); return; }
            var cut = w.length <= 5 ? 2 : 3;
            var s = document.createElement("span");
            s.className = "skd-bio-w";
            s.innerHTML = '<span class="skd-bio-lead">' + esc(w.slice(0, cut)) + "</span>" + esc(w.slice(cut));
            frag.appendChild(s);
          });
          t.parentNode.replaceChild(frag, t);
        });
      });
    }

    function mountLessonTools() {
      var lesson = document.getElementById("lesson");
      if (!lesson || lesson.hidden) return;
      var mat = lesson.querySelector(".lc.materi");
      if (!mat) return;
      decorateTerms(mat);
      if (mat.querySelector(".skd-u-bar")) return;
      var bar = document.createElement("div");
      bar.className = "skd-u-bar";
      bar.innerHTML =
        '<button type="button" class="skd-u-pill" id="skdClozeBtn" title="Sembunyikan kata kunci tebal untuk latihan hafalan">🙈 Hafalan</button>' +
        '<button type="button" class="skd-u-pill" id="skdBioBtn" title="Tebalkan awal kata untuk baca cepat">⚡ Bionic</button>' +
        '<button type="button" class="skd-u-pill" id="skdMnemBtn" title="Daftar semua singkatan & jembatan keledai SKD">🧠 Keledai</button>' +
        '<button type="button" class="skd-u-pill" id="skdCmdBtn" title="Pencarian cepat (Ctrl+K)">🔎 Ctrl+K</button>';
      mat.insertBefore(bar, mat.firstChild);

      bar.querySelector("#skdClozeBtn").addEventListener("click", function () {
        var on = lesson.classList.toggle("skd-cloze-on");
        this.classList.toggle("is-on", on);
        if (!on) mat.querySelectorAll("b.is-peek").forEach(function (b) { b.classList.remove("is-peek"); });
      });
      bar.querySelector("#skdBioBtn").addEventListener("click", function () {
        var on = !this.classList.contains("is-on");
        this.classList.toggle("is-on", on);
        toggleBionic(mat, on);
      });
      bar.querySelector("#skdMnemBtn").addEventListener("click", openMnemonics);
      bar.querySelector("#skdCmdBtn").addEventListener("click", openCmdPalette);
    }

    /* ======================================================================
       #14 INSTANT TRAP-WORD HIGHLIGHT IN QUESTIONS
       ====================================================================== */
    var TRAP_RX = /\b(kecuali|tidak termasuk|bukan merupakan|bukan termasuk|setelah|sesudah|paling tepat|selain|tanpa)\b/gi;
    function highlightTrapWords() {
      document.querySelectorAll("#lesson .qtxt, #ar .ar-q").forEach(function (el) {
        if (el.dataset.skdTrapDone) return;
        el.dataset.skdTrapDone = "1";
        var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
        var list = [], tn;
        while ((tn = walker.nextNode())) {
          if (tn.nodeValue && !tn.parentElement.closest("svg, .skd-trap-w") && TRAP_RX.test(tn.nodeValue)) list.push(tn);
          TRAP_RX.lastIndex = 0;
        }
        list.forEach(function (t) {
          var sp = document.createElement("span");
          sp.innerHTML = esc(t.nodeValue).replace(TRAP_RX, '<span class="skd-trap-w">$1</span>');
          t.parentNode.replaceChild(sp, t);
        });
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

      /* 90-Day Heatmap in Ringkasan tab */
      if (!vp.querySelector(".skd-hm-card")) {
        var host = vp.querySelector(".pg-sec[data-pgsec='ringkas'], #pgSecRingkas, .view-inner");
        if (host) {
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
          hm.className = "skd-hm-card";
          hm.setAttribute("data-pgtab-owner", "ringkas");
          hm.innerHTML =
            '<div class="skd-hm-head"><h4>📅 Heatmap Belajar 90 Hari Terakhir</h4><span class="skd-cmd-tag">' + activeDays + ' hari aktif</span></div>' +
            '<div class="skd-hm-grid">' + cells.join("") + "</div>" +
            '<div class="skd-hm-leg"><span>90 hari lalu → Hari ini</span><span>Lebih sedikit · Lebih rajin</span></div>';
          host.appendChild(hm);
        }
      }

      /* Theme presets + Export Notes + Changelog in Pengaturan tab */
      if (!vp.querySelector(".skd-u-prefs")) {
        var setHost = vp.querySelector(".pg-sec[data-pgsec='atur'], #pgSecAtur, .view-inner");
        if (setHost) {
          var curP = lget("skd-theme-preset") || (document.documentElement.getAttribute("data-theme") === "dark" ? "slate" : "light");
          var box = document.createElement("div");
          box.className = "skd-hm-card skd-u-prefs";
          box.setAttribute("data-pgtab-owner", "atur");
          box.innerHTML =
            '<div class="skd-hm-head"><h4>🎨 Tema Tenang &amp; Utilitas Cepat</h4><button type="button" class="skd-u-pill" id="skdLogBtn">✨ Apa yang Baru</button></div>' +
            '<div class="skd-tp-row">' +
            [["light", "☀️ Paper"], ["sepia", "📜 Sepia"], ["slate", "🌙 Slate"], ["forest", "🌲 Forest"], ["amoled", "🖤 AMOLED"]].map(function (x) {
              return '<button type="button" class="skd-tp-btn' + (curP === x[0] ? " is-on" : "") + '" data-tp="' + x[0] + '">' + x[1] + "</button>";
            }).join("") +
            "</div>" +
            '<div class="skd-tp-row" style="margin-top:10px">' +
            '<button type="button" class="skd-u-pill" id="skdExpNotesBtn">📝 Export Semua Catatan (.md)</button>' +
            '<button type="button" class="skd-u-pill" id="skdOpenMnem2">🧠 Jembatan Keledai</button>' +
            '<button type="button" class="skd-u-pill" id="skdOpenCmd2">🔎 Pencarian Cepat (Ctrl+K)</button>' +
            "</div>";
          setHost.appendChild(box);
          box.querySelectorAll(".skd-tp-btn").forEach(function (b) {
            b.addEventListener("click", function () { applyThemePreset(b.dataset.tp); });
          });
          box.querySelector("#skdExpNotesBtn").addEventListener("click", exportAllNotes);
          box.querySelector("#skdOpenMnem2").addEventListener("click", openMnemonics);
          box.querySelector("#skdOpenCmd2").addEventListener("click", openCmdPalette);
          box.querySelector("#skdLogBtn").addEventListener("click", openChangelog);
        }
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
      highlightTrapWords();
      animateScores();
      mountProgresExtras();
    }
    function init() {
      tick();
      var obs = new MutationObserver(window.__debounce ? window.__debounce(tick, 220) : tick);
      obs.observe(document.body, { childList: true, subtree: true });
      window.__skdCmdOpen = openCmdPalette;
      window.__skdMnemOpen = openMnemonics;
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
