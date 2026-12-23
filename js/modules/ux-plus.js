/* ==========================================================================
   Saku CPNS — UX Plus (#11–#30, #33, #36, #43, #44)
   Ringan, aman, tanpa mengubah data soal atau koneksi backend yang ada.
   ========================================================================== */
(function () {
  "use strict";

  var lsGet = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };
  var lsSet = function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} };

  /* ---- #30: Fuzzy matcher (toleran typo ringan, mis. "sylogisme" -> "silogisme") ---- */
  window.__fuzzyMatch = function (q, target) {
    q = String(q || "").toLowerCase().trim();
    target = String(target || "").toLowerCase();
    if (!q) return true;
    if (target.indexOf(q) >= 0) return true;
    var norm = function (s) { return s.replace(/y/g, "i").replace(/ph/g, "f").replace(/oe/g, "u").replace(/dj/g, "j").replace(/[^a-z0-9]/g, ""); };
    var nq = norm(q), nt = norm(target);
    if (nt.indexOf(nq) >= 0) return true;
    if (nq.length < 4) return false;
    var i = 0, j = 0, hit = 0;
    while (i < nq.length && j < nt.length) {
      if (nq[i] === nt[j]) { i++; hit++; }
      j++;
    }
    return hit >= nq.length - 1;
  };

  /* ---- #11: Tooltip label untuk sidebar ciut 72px ---- */
  function setRailTips() {
    document.querySelectorAll("#nav .nav-btn").forEach(function (b) {
      var sp = b.querySelector("span");
      var t = (b.getAttribute("aria-label") || (sp && sp.textContent) || "").trim();
      if (t) b.setAttribute("data-tip", t);
    });
  }

  /* ---- Default selalu mode terang (dark mode hanya bila user klik tombol bulan) ---- */
  function initAutoTheme() { /* sengaja dinonaktifkan agar default awal selalu terang */ }

  /* ---- #13: Simpan & pulihkan posisi scroll #main per tab ---- */
  var scrollMem = {};
  var curView = "belajar";
  function getScroller() { return document.getElementById("main") || window; }
  function bindScrollMem() {
    document.querySelectorAll("#nav .nav-btn[data-view]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var next = btn.getAttribute("data-view");
        var sc = getScroller();
        scrollMem[curView] = sc === window ? window.scrollY : sc.scrollTop;
        curView = next;
        setTimeout(function () {
          var y = scrollMem[next] || 0;
          if (sc === window) window.scrollTo(0, y);
          else sc.scrollTop = y;
        }, 40);
      });
    });
  }

  /* ---- #16: Font size global (A- / A / A+) ---- */
  var FZ_STEPS = [0.92, 1, 1.1];
  function applyFz(v) {
    document.documentElement.style.setProperty("--skd-fz", String(v));
    lsSet("skd-fz", String(v));
  }
  var savedFz = parseFloat(lsGet("skd-fz"));
  if (!isNaN(savedFz)) document.documentElement.style.setProperty("--skd-fz", String(savedFz));

  /* ---- #25: Mode Sepia (sinkron dengan Pengaturan Tampilan) ---- */
  if (lsGet("skd-sepia") === "1") {
    document.documentElement.classList.add("sepia-read", "skd-sepia");
  }

  /* ---- #28: Indonesian Male Natural Text-to-Speech ---- */
  var speaking = false;
  var speakQueue = [];
  var speakTimer = 0;
  var cachedVoices = [];

  function loadVoices() {
    if (!("speechSynthesis" in window)) return [];
    var v = window.speechSynthesis.getVoices() || [];
    if (v.length) cachedVoices = v;
    return cachedVoices;
  }
  if ("speechSynthesis" in window) {
    loadVoices();
    try { window.speechSynthesis.onvoiceschanged = loadVoices; } catch (e) {}
  }

  function pickIdMaleVoice() {
    var voices = loadVoices();
    if (!voices.length) return { voice: null, isMale: false };
    var idVoices = voices.filter(function (v) {
      return /^id([-_]|$)/i.test(v.lang || "") || /indonesi/i.test(v.name || "");
    });
    if (!idVoices.length) return { voice: null, isMale: false };

    var isMaleName = function (n) { return /\b(ardi|andika|budi|dimas|bagas|male|pria|laki|man)\b/i.test(n || ""); };
    var isNatural = function (n) { return /\b(natural|online|neural|google|wavenet|studio)\b/i.test(n || ""); };

    // 1. Prioritas utama: suara Indonesia Laki-laki Natural/Neural (mis. Microsoft Ardi Online Natural)
    var best = idVoices.find(function (v) { return isMaleName(v.name) && isNatural(v.name); });
    if (best) return { voice: best, isMale: true };
    // 2. Suara Indonesia Laki-laki lokal
    best = idVoices.find(function (v) { return isMaleName(v.name); });
    if (best) return { voice: best, isMale: true };
    // 3. Suara Indonesia Natural/Google (bukan female spesifik kalau ada)
    best = idVoices.find(function (v) { return isNatural(v.name) && !/gadis|damayanti|siti|female/i.test(v.name || ""); });
    if (best) return { voice: best, isMale: false };
    // 4. Suara Indonesia Natural terbaik yang tersedia
    best = idVoices.find(function (v) { return isNatural(v.name); }) || idVoices[0];
    return { voice: best, isMale: isMaleName(best.name) };
  }

  function cleanSpeechText(raw) {
    return String(raw || "")
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, " ")
      .replace(/[•·|▪▸►✓✕×★☆🔒⚡🎯📝🔊⏹🖨]/g, ", ")
      .replace(/→|⇒|➔/g, ", menjadi ")
      .replace(/–|—/g, ", ")
      .replace(/%/g, " persen")
      .replace(/\s*,\s*,+/g, ", ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 4200);
  }

  function splitSentences(txt) {
    var parts = txt.split(/(?<=[.!?])\s+/);
    var out = [];
    parts.forEach(function (p) {
      p = p.trim();
      if (!p) return;
      if (p.length <= 220) { out.push(p); return; }
      var sub = p.split(/,\s+/);
      var buf = "";
      sub.forEach(function (s) {
        if ((buf + ", " + s).length > 220 && buf) { out.push(buf); buf = s; }
        else buf = buf ? buf + ", " + s : s;
      });
      if (buf) out.push(buf);
    });
    return out;
  }

  function stopSpeak(btn) {
    clearTimeout(speakTimer);
    speakQueue = [];
    speaking = false;
    try { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); } catch (e) {}
    if (btn) {
      btn.classList.remove("is-on");
      btn.textContent = "🔊 Dengar";
    }
  }

  function extractCleanLessonText(area) {
    if (!area) return "";
    // Ambil HANYA teks materi yang terlihat & berurutan (judul, paragraf, poin) — buang tombol, SVG, toolbar, & simulasi!
    var skipSel = "button, svg, script, style, select, input, textarea, .skd-tb, .skd-toc, .sim, .sx-w, .hs-dots, .ks-bar, .ks-era, .tuj-art, .tuj-pill, [hidden], [aria-hidden='true']";
    var clone = area.cloneNode(true);
    clone.querySelectorAll(skipSel).forEach(function (n) { n.remove(); });

    var blocks = [];
    var seen = new Set();
    var nodes = clone.querySelectorAll("h1, h2, h3, h4, p, li, summary");
    nodes.forEach(function (el) {
      // Hindari duplikasi nested element (mis. <p> di dalam <li>)
      if (el.querySelector("p, li, h2, h3, h4")) return;
      var t = (el.textContent || "").replace(/\s+/g, " ").trim();
      if (t.length < 4 || seen.has(t)) return;
      seen.add(t);
      // Tambahkan titik di akhir judul/poin supaya intonasi jedanya jelas & tidak nyambung
      if (!/[.!?]$/.test(t)) t += ".";
      blocks.push(t);
    });

    var raw = blocks.length ? blocks.join(" ") : (clone.textContent || "");
    return cleanSpeechText(raw);
  }

  function startSpeaking(btn, txt) {
    var picked = pickIdMaleVoice();
    speakQueue = splitSentences(txt);
    if (!speakQueue.length) { stopSpeak(btn); return; }

    window.speechSynthesis.cancel();
    speaking = true;
    btn.classList.add("is-on");
    btn.textContent = "⏹ Stop";

    var idx = 0;
    function nextChunk() {
      if (!speaking || idx >= speakQueue.length) { stopSpeak(btn); return; }
      var u = new SpeechSynthesisUtterance(speakQueue[idx++]);
      u.lang = "id-ID";
      if (picked.voice) u.voice = picked.voice;
      // Tempo natural manusia & timbre suara pria Indonesia yang hangat
      u.rate = 0.94;
      u.pitch = picked.isMale ? 0.95 : 0.76;
      u.volume = 1;
      u.onend = function () {
        if (!speaking) return;
        speakTimer = setTimeout(nextChunk, 180);
      };
      u.onerror = function () { stopSpeak(btn); };
      window.speechSynthesis.speak(u);
    }
    nextChunk();
  }

  function toggleSpeak(btn) {
    if (!("speechSynthesis" in window)) { alert("Browser ini belum mendukung baca suara."); return; }
    if (speaking) { stopSpeak(btn); return; }
    var area = document.querySelector("#lesson .lc.materi");
    if (!area) return;
    var txt = extractCleanLessonText(area);
    if (!txt) return;

    // Pastikan daftar voice browser sudah termuat agar tidak jatuh ke default cewek
    if (!loadVoices().length) {
      btn.textContent = "⏳ Menyiapkan...";
      setTimeout(function () { startSpeaking(btn, txt); }, 180);
    } else {
      startSpeaking(btn, txt);
    }
  }

  /* ---- #27: Kartu Hafalan Harian di beranda ---- */
  var HAFAL = [
    ["Pecahan Istimewa TIU", "1/6 = 16,67% · 1/8 = 12,5% · 3/8 = 37,5% · 5/8 = 62,5% · 7/8 = 87,5%"],
    ["Pasal Kunci UUD 1945", "Pasal 1(3): Negara hukum · Pasal 4(1): Kekuasaan pemerintahan · Pasal 28A–J: HAM"],
    ["Trik Deret Angka", "Cek selisih 1 lapis → 2 lapis → lompat 1–2 angka → kuadrat/pangkat/Fibonacci"],
    ["5 Pilar Bela Negara", "Cinta tanah air · Sadar berbangsa · Setia Pancasila · Rela berkorban · Kemampuan awal"],
    ["Skor Maksimal SKD 2026", "TWK 30 soal (150) · TIU 35 soal (175) · TKP 45 soal (225) · Total 550 / 100 menit"],
    ["Ambang Batas Umum", "TWK min 65 (13 benar) · TIU min 80 (16 benar) · TKP min 166 · Target aman 450+"],
    ["Rumus Cepat Aljabar", "(a+b)² − (a−b)² = 4ab · a² − b² = (a+b)(a−b) · (a+b)² = a² + 2ab + b²"]
  ];
  function mountHafalan() { /* dihapus agar beranda tetap bersih dan tidak menumpuk */ }

  /* ---- #19, #22, #23, #24, #26, #29: Toolbar, Sticky Mini-Bar, Stabilo, Catatan, TOC ---- */
  function getTopicKey() {
    var h = document.querySelector("#lesson h1, #lesson h2");
    return "skd-note-" + ((h && h.textContent) || "umum").trim().toLowerCase().slice(0, 40);
  }
  function escHtml(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }

  function printLessonClean(title) {
    var materi = document.querySelector("#lesson .lc.materi");
    if (!materi) { window.print(); return; }
    // Buka semua <details> sementara agar seluruh sub-materi ikut tercetak rapi
    var closed = [];
    materi.querySelectorAll("details").forEach(function (d) {
      if (!d.open) { d.open = true; closed.push(d); }
    });
    var hdr = document.getElementById("skdPrintHdr");
    if (!hdr) {
      hdr = document.createElement("div");
      hdr.id = "skdPrintHdr";
      materi.insertBefore(hdr, materi.firstChild);
    }
    var dt = new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
    hdr.innerHTML =
      '<div class="sph-kicker">SAKU CPNS · RINGKASAN MATERI SKD 2026</div>' +
      '<div class="sph-title">' + escHtml(title || "Ringkasan Materi") + '</div>' +
      '<div class="sph-meta">Acuan resmi: Kepmen PANRB 674/2026 · Dicetak ' + escHtml(dt) + '</div>';

    var ftr = document.getElementById("skdPrintFtr");
    if (!ftr) {
      ftr = document.createElement("div");
      ftr.id = "skdPrintFtr";
      ftr.textContent = "Saku CPNS (yudhapratama14.github.io/CPNS) — Belajar & Tryout SKD CPNS 2026 Gratis";
      materi.appendChild(ftr);
    }

    document.body.classList.add("skd-printing-bab");
    var cleaned = false;
    function cleanup() {
      if (cleaned) return;
      cleaned = true;
      document.body.classList.remove("skd-printing-bab");
      closed.forEach(function (d) { d.open = false; });
      window.removeEventListener("afterprint", cleanup);
    }
    window.addEventListener("afterprint", cleanup);
    setTimeout(function () { window.print(); }, 80);
    setTimeout(cleanup, 4000);
  }

  function enhanceLesson() {
    var lesson = document.getElementById("lesson");
    if (!lesson || lesson.hidden) {
      if (speaking && "speechSynthesis" in window) { window.speechSynthesis.cancel(); speaking = false; }
      return;
    }
    var titleEl = lesson.querySelector(".lh-t h1, .lh-t h2, h1, h2");
    var title = titleEl ? titleEl.textContent.trim() : "Materi";
    var materi = lesson.querySelector(".lc.materi");
    var changed = lesson.dataset.skdTopic !== title;
    if (changed) {
      lesson.dataset.skdTopic = title;
      if (speaking && "speechSynthesis" in window) { window.speechSynthesis.cancel(); speaking = false; }
      var oldNb = document.getElementById("skdNoteBox");
      if (oldNb) oldNb.remove();
    }

    // #19 Inline reading bar (non-sticky supaya tidak pernah menutupi tab .sbt)
    var mb = document.getElementById("skdMiniBar");
    if (!mb) {
      mb = document.createElement("div");
      mb.id = "skdMiniBar";
      mb.innerHTML = '<span class="smb-t"></span><span class="smb-pct">0%</span><span class="smb-prog"><i></i></span>';
      lesson.insertBefore(mb, lesson.firstChild);
    }
    mb.querySelector(".smb-t").textContent = title;

    // Toolbar (#15, #16, #23, #25, #28, #29)
    if (!lesson.querySelector(".skd-ltool")) {
      var tb = document.createElement("div");
      tb.className = "skd-ltool";
      tb.innerHTML =
        '<button type="button" data-act="focus">Fokus</button>' +
        '<button type="button" data-act="fz-" title="Kecilkan font">A-</button>' +
        '<button type="button" data-act="fz+" title="Besarkan font">A+</button>' +
        '<button type="button" data-act="sepia">Sepia</button>' +
        '<button type="button" data-act="tts">🔊 Dengar</button>' +
        '<button type="button" data-act="note">📝 Catatan</button>' +
        '<button type="button" data-act="print" title="Cetak ringkasan bab ke PDF">🖨 Cetak Bab</button>';
      tb.addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (!b) return;
        var a = b.dataset.act;
        if (a === "focus") {
          var on = document.documentElement.classList.toggle("focus-study");
          b.classList.toggle("is-on", on);
        } else if (a === "fz-" || a === "fz+") {
          var cur = parseFloat(lsGet("skd-fz")) || 1;
          var pos = FZ_STEPS.indexOf(cur);
          if (pos < 0) pos = 1;
          pos = Math.max(0, Math.min(FZ_STEPS.length - 1, pos + (a === "fz+" ? 1 : -1)));
          applyFz(FZ_STEPS[pos]);
        } else if (a === "sepia") {
          var sp = !document.documentElement.classList.contains("skd-sepia");
          if (sp && document.documentElement.getAttribute("data-theme") === "dark") {
            document.documentElement.setAttribute("data-theme", "light");
            lsSet("skd-theme", "light");
          }
          document.documentElement.classList.toggle("sepia-read", sp);
          document.documentElement.classList.toggle("skd-sepia", sp);
          b.classList.toggle("is-on", sp);
          lsSet("skd-sepia", sp ? "1" : "0");
        } else if (a === "tts") {
          toggleSpeak(b);
        } else if (a === "note") {
          var nb = document.getElementById("skdNoteBox");
          if (nb) { nb.hidden = !nb.hidden; return; }
          nb = document.createElement("div");
          nb.id = "skdNoteBox";
          var k = getTopicKey();
          nb.innerHTML = '<b>Catatan pribadi bab ini</b><textarea placeholder="Tulis poin penting atau hafalan di sini..."></textarea>';
          var ta = nb.querySelector("textarea");
          ta.value = lsGet(k) || "";
          ta.addEventListener("input", function () { lsSet(k, ta.value); });
          tb.parentNode.insertBefore(nb, tb.nextSibling);
        } else if (a === "print") {
          printLessonClean(title);
        }
      });
      if (document.documentElement.classList.contains("sepia-read")) tb.querySelector('[data-act="sepia"]').classList.add("is-on");
      mb.parentNode.insertBefore(tb, mb.nextSibling);
    }

    // #24 Jump-to-Section TOC (pakai details.mc > summary atau h4 yang aktif di DOM)
    var oldToc = document.getElementById("skdToc");
    if (materi) {
      var targets = Array.from(materi.querySelectorAll("details.mc > summary, h4")).filter(function (el) {
        return el.offsetParent !== null && (el.textContent || "").trim().length > 2;
      }).slice(0, 14);
      if (targets.length >= 6) {
        var toc = oldToc;
        if (!toc) {
          toc = document.createElement("details");
          toc.id = "skdToc";
          materi.parentNode.insertBefore(toc, materi);
        }
        toc.className = "has-items";
        var links = targets.map(function (el, i) {
          if (!el.id) el.id = "skd-sec-" + i;
          var txt = el.textContent.replace(/^\d+\s*/, "").trim().slice(0, 36);
          return '<a href="#' + el.id + '" data-ti="' + i + '">' + txt + '</a>';
        }).join("");
        toc.innerHTML = '<summary>Lompat cepat ke bagian (' + targets.length + ')</summary><div class="toc-links">' + links + '</div>';
        toc.querySelectorAll("a").forEach(function (a, i) {
          a.addEventListener("click", function (ev) {
            ev.preventDefault();
            var t = targets[i];
            if (!t) return;
            var det = t.closest("details");
            if (det) det.open = true;
            t.scrollIntoView({ behavior: "smooth", block: "start" });
          });
        });
      } else if (oldToc) {
        oldToc.remove();
      }

      // #22 Double-click stabilo paragraf
      if (!materi.dataset.skdHl) {
        materi.dataset.skdHl = "1";
        materi.addEventListener("dblclick", function (e) {
          var el = e.target.closest("p, li");
          if (el) el.classList.toggle("skd-hl");
        });
      }
    } else if (oldToc) {
      oldToc.remove();
    }
  }

  function updateReadingProgress() {
    var mb = document.getElementById("skdMiniBar");
    var lesson = document.getElementById("lesson");
    if (!mb || !lesson || lesson.hidden) return;
    var sc = getScroller();
    var top = sc === window ? window.scrollY : sc.scrollTop;
    var max = sc === window ? (document.documentElement.scrollHeight - window.innerHeight) : (sc.scrollHeight - sc.clientHeight);
    var pct = max > 0 ? Math.max(0, Math.min(100, Math.round((top / max) * 100))) : 0;
    var fill = mb.querySelector(".smb-prog i");
    var lbl = mb.querySelector(".smb-pct");
    if (fill) fill.style.width = pct + "%";
    if (lbl) {
      var minsLeft = Math.max(0, Math.ceil(((100 - pct) / 100) * 6));
      lbl.textContent = pct + "%" + (minsLeft ? " · ±" + minsLeft + " mnt" : "");
    }
  }

  /* ---- #20: Command Palette (Ctrl+K / Cmd+K) ---- */
  function buildCmd() {
    if (document.getElementById("skdCmdOv")) return;
    var ov = document.createElement("div");
    ov.id = "skdCmdOv";
    ov.hidden = true;
    ov.innerHTML = '<div id="skdCmdBox" role="dialog" aria-modal="true" aria-label="Pencarian cepat"><input id="skdCmdIn" type="text" placeholder="Ketik menu, topik, atau aksi... (Esc tutup)"><div id="skdCmdList"></div></div>';
    document.body.appendChild(ov);
    var inp = ov.querySelector("#skdCmdIn"), list = ov.querySelector("#skdCmdList");

    function getItems() {
      var out = [
        { t: "Ruang Belajar", sub: "Menu", run: function () { var b = document.querySelector('.nav-btn[data-view="belajar"]'); b && b.click(); } },
        { t: "Arena Tryout", sub: "Menu", run: function () { var b = document.querySelector('.nav-btn[data-view="tryout"]'); b && b.click(); } },
        { t: "Progres Saya", sub: "Menu", run: function () { var b = document.querySelector('.nav-btn[data-view="progres"]'); b && b.click(); } },
        { t: "Traktir Kopi / PDF", sub: "Aksi", run: function () { var b = document.querySelector("[data-kopi]"); b && b.click(); } },
        { t: "Toggle Mode Fokus", sub: "Aksi", run: function () { document.documentElement.classList.toggle("focus-study"); } },
        { t: "Toggle Mode Sepia", sub: "Aksi", run: function () { var sp = document.documentElement.classList.toggle("sepia-read"); lsSet("skd-sepia", sp ? "1" : "0"); } },
        { t: "Toggle Mode Hemat CPU", sub: "Aksi", run: function () { var b = document.getElementById("skdEcoBtn"); b && b.click(); } }
      ];
      if (typeof MATERI !== "undefined") {
        Object.keys(MATERI).slice(0, 40).forEach(function (k) {
          out.push({
            t: k.toUpperCase(), sub: "Materi",
            run: function () { if (typeof window.__openLesson === "function") window.__openLesson(k); }
          });
        });
      }
      return out;
    }

    function render(q) {
      var items = getItems().filter(function (it) { return window.__fuzzyMatch(q, it.t + " " + it.sub); }).slice(0, 12);
      list.innerHTML = items.length ? "" : '<div style="padding:12px;opacity:.6;font-size:13px">Tidak ada hasil.</div>';
      items.forEach(function (it) {
        var b = document.createElement("button");
        b.type = "button";
        b.innerHTML = '<span>' + it.t + '</span><small>' + it.sub + '</small>';
        b.addEventListener("click", function () { ov.hidden = true; it.run(); });
        list.appendChild(b);
      });
    }
    inp.addEventListener("input", function () { render(inp.value); });
    ov.addEventListener("click", function (e) { if (e.target === ov) ov.hidden = true; });
    window.__openCmd = function () { ov.hidden = false; inp.value = ""; render(""); setTimeout(function () { inp.focus(); }, 20); };
  }

  /* ---- #14: Global Keyboard Shortcuts (/, Esc, 1-5, ArrowLeft/Right) ---- */
  function bindKeys() {
    document.addEventListener("keydown", function (e) {
      var tag = (e.target && e.target.tagName) || "";
      var typing = /INPUT|TEXTAREA|SELECT/.test(tag);
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        window.__openCmd && window.__openCmd();
        return;
      }
      if (e.key === "Escape") {
        var cmd = document.getElementById("skdCmdOv");
        if (cmd && !cmd.hidden) { cmd.hidden = true; return; }
        document.documentElement.classList.remove("focus-study");
        return;
      }
      if (typing) return;
      if (e.key === "/") {
        var sr = document.querySelector('input[type="search"], #qSearch, .search input');
        if (sr) { e.preventDefault(); sr.focus(); }
      } else if (/^[1-5]$/.test(e.key)) {
        var opts = document.querySelectorAll("#ar .opt, #quiz .opt, .q-opts button");
        var idx = parseInt(e.key, 10) - 1;
        if (opts[idx]) opts[idx].click();
      } else if (e.key === "ArrowRight") {
        var nx = document.querySelector("#ar .next, #qNext, button[data-next]");
        if (nx) nx.click();
      } else if (e.key === "ArrowLeft") {
        var pv = document.querySelector("#ar .prev, #qPrev, button[data-prev]");
        if (pv) pv.click();
      }
    });
  }

  /* ---- #33 & #36: Speed Drill 30s bar & "Tampilkan Trik Cepat dulu" ---- */
  var speedTimer = null, speedLeft = 30;
  function mountSpeedDrill() {
    var box = document.querySelector("#lesson .qbox, #lesson .q-wrap");
    if (!box || box.dataset.skdSpd) return;
    box.dataset.skdSpd = "1";
    var btn = document.createElement("button");
    btn.type = "button";
    btn.id = "skdSpeedBtn";
    btn.textContent = "⏱ Speed Drill 30 dtk";
    btn.style.cssText = "margin:0 0 8px;padding:4px 10px;border-radius:999px;border:1px solid rgba(16,44,82,.2);background:#fff;font-size:12px;font-weight:700;cursor:pointer;";
    var bar = document.createElement("div");
    bar.id = "skdSpeedBar";
    bar.hidden = true;
    bar.innerHTML = "<i></i>";
    btn.addEventListener("click", function () {
      if (speedTimer) { clearInterval(speedTimer); speedTimer = null; bar.hidden = true; btn.textContent = "⏱ Speed Drill 30 dtk"; return; }
      speedLeft = 30; bar.hidden = false; btn.textContent = "⏹ Stop Speed Drill";
      var fill = bar.querySelector("i");
      fill.style.width = "100%"; fill.classList.remove("warn");
      speedTimer = setInterval(function () {
        speedLeft--;
        fill.style.width = Math.max(0, (speedLeft / 30) * 100) + "%";
        if (speedLeft <= 8) fill.classList.add("warn");
        if (speedLeft <= 0) {
          clearInterval(speedTimer); speedTimer = null;
          btn.textContent = "⏱ Waktu habis! Ulangi";
        }
      }, 1000);
    });
    box.insertBefore(bar, box.firstChild);
    box.insertBefore(btn, bar);
  }

  /* ---- #44: Filter Pembahasan Pasca-Tryout (Semua / Salah / Kosong / TKP < 5) ---- */
  function mountRevFilters() {
    var rev = document.querySelector("#ar .rev, #view-tryout .rev");
    if (!rev || rev.dataset.skdFlt) return;
    var items = Array.from(rev.querySelectorAll("details, .rev-item"));
    if (items.length < 5) return;
    rev.dataset.skdFlt = "1";
    var bar = document.createElement("div");
    bar.className = "skd-rev-flt";
    [["all", "Semua"], ["bad", "Salah"], ["empty", "Kosong"], ["tkp", "TKP < 5"]].forEach(function (p, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = p[1];
      if (i === 0) b.classList.add("is-on");
      b.addEventListener("click", function () {
        bar.querySelectorAll("button").forEach(function (x) { x.classList.remove("is-on"); });
        b.classList.add("is-on");
        items.forEach(function (it) {
          var txt = (it.textContent || "").toLowerCase();
          var show = true;
          if (p[0] === "bad") show = /\bsalah\b|✗|×/.test(txt) || it.classList.contains("bad");
          else if (p[0] === "empty") show = /kosong|tidak dijawab|belum dijawab/.test(txt);
          else if (p[0] === "tkp") show = /skor\s*[1-4]\b|nilai\s*[1-4]\b/.test(txt);
          it.style.display = show ? "" : "none";
        });
      });
      bar.appendChild(b);
    });
    rev.insertBefore(bar, rev.firstChild);
  }

  function tick() {
    enhanceLesson();
    mountSpeedDrill();
    mountRevFilters();
  }

  function init() {
    initAutoTheme();
    setRailTips();
    bindScrollMem();
    bindKeys();
    buildCmd();
    mountHafalan();
    tick();
    var sc = getScroller();
    var onScroll = window.__throttle ? window.__throttle(updateReadingProgress, 120) : updateReadingProgress;
    sc.addEventListener("scroll", onScroll, { passive: true });
    var obs = new MutationObserver(window.__debounce ? window.__debounce(tick, 220) : tick);
    obs.observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
