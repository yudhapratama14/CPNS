/* ==========================================================================
   ui-tier1-v413.js — Tier 1 High-Impact UI/UX Pack (v413)
   #22 Kontrol ukuran font baca (A-/A+)
   #25 Sticky Jump Pills per bab materi
   #30 Navigasi Bab Sebelumnya / Bab Berikutnya
   #42 Tap-to-Zoom Lightbox untuk SVG Figural & Coret-coretan
   #53 Warna bertingkat badge skor TKP (5-1)
   #62 Peringatan visual timer Tryout CAT (<=10m kuning, <=5m merah)
   ========================================================================== */
(function () {
  if (window.__skdUiTier1v413) return;
  window.__skdUiTier1v413 = true;

  function lsGet(k, d) { try { var v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  /* ---- #22: Font-size baca materi (sinkron penuh dengan window.__skdFs 75%-135%) ---- */
  var SCALES = (window.__skdFs && window.__skdFs.levels) ? window.__skdFs.levels : [0.75, 0.82, 0.9, 1, 1.1, 1.22, 1.35];
  function getCurReadScale() {
    if (window.__skdFs && typeof window.__skdFs.get === "function") return window.__skdFs.get();
    var idx = parseInt(lsGet("skd-read-scale-idx", "3"), 10);
    if (isNaN(idx) || idx < 0 || idx >= SCALES.length) idx = 3;
    return SCALES[idx];
  }
  function applyReadScale() {
    var v = getCurReadScale();
    document.documentElement.style.setProperty("--skd-read-scale", String(v));
    var ind = document.getElementById("skdFontInd");
    if (ind) ind.textContent = Math.round(v * 100) + "%";
  }
  window.addEventListener("skd-fs", applyReadScale);
  applyReadScale();

  /* ---- #25: Sticky Jump Pills + #22 Font Controls Bar ---- */
  function buildReadTools(ls) {
    var mat = ls.querySelector(".lc.materi");
    var oldBar = ls.querySelector("#skdReadTools");
    if (!mat) { if (oldBar) oldBar.remove(); return; }

    var babKey = (window.__les && window.__les.id ? window.__les.id : "") + ":" +
      (ls.querySelector(".sbx-b.is-active[data-sb]") ? ls.querySelector(".sbx-b.is-active[data-sb]").getAttribute("data-sb") : "") +
      ":" + (mat.querySelectorAll("h2,h3,.cr-b,.anx").length);

    if (oldBar && oldBar.dataset.key === babKey) return;
    if (oldBar) oldBar.remove();

    var targets = [];
    var seen = {};
    var nodes = mat.querySelectorAll("h2, h3, .cr-b, .anx, #fg2026-coret");
    for (var i = 0; i < nodes.length && targets.length < 6; i++) {
      var n = nodes[i];
      if (!n || n.offsetParent === null) continue;
      var label = "";
      if (n.classList.contains("cr-b") || n.id === "fg2026-coret") {
        label = "Coret-coretan";
      } else if (n.classList.contains("anx")) {
        label = "Contoh Soal";
      } else {
        label = (n.textContent || "").replace(/^\s*[\d.)•·-]+\s*/, "").trim();
        if (label.length > 22) label = label.slice(0, 20).trim() + "..";
      }
      if (!label || seen[label]) continue;
      seen[label] = 1;
      targets.push({ el: n, label: label });
    }

    var bar = document.createElement("div");
    bar.id = "skdReadTools";
    bar.className = "skd-rtools";
    bar.dataset.key = babKey;

    var pillsHtml = targets.map(function (t, idx) {
      return '<button type="button" class="skd-jp-btn" data-jp="' + idx + '">' + t.label.replace(/</g, "&lt;") + "</button>";
    }).join("");

    bar.innerHTML =
      '<div class="skd-jp-wrap" role="navigation" aria-label="Lompat bagian materi">' + pillsHtml + "</div>" +
      '<div class="skd-font-ctl" aria-label="Ukuran huruf baca">' +
        '<button type="button" class="skd-fbtn" data-fd="-1" aria-label="Perkecil huruf" title="Perkecil huruf">A-</button>' +
        '<span id="skdFontInd" class="skd-find">' + Math.round(getCurReadScale() * 100) + '%</span>' +
        '<button type="button" class="skd-fbtn" data-fd="1" aria-label="Perbesar huruf" title="Perbesar huruf">A+</button>' +
      "</div>";

    bar.addEventListener("click", function (ev) {
      var jp = ev.target && ev.target.closest && ev.target.closest("[data-jp]");
      if (jp) {
        var t = targets[Number(jp.getAttribute("data-jp"))];
        if (t && t.el) {
          t.el.scrollIntoView({ behavior: document.documentElement.classList.contains("skd-lite") ? "auto" : "smooth", block: "start" });
          bar.querySelectorAll(".skd-jp-btn").forEach(function (b) { b.classList.remove("is-on"); });
          jp.classList.add("is-on");
        }
        return;
      }
      var fb = ev.target && ev.target.closest && ev.target.closest("[data-fd]");
      if (fb) {
        var d = Number(fb.getAttribute("data-fd")) || 0;
        if (window.__skdFs && typeof window.__skdFs.step === "function") {
          window.__skdFs.step(d);
        } else {
          var cur = getCurReadScale();
          var ci = SCALES.indexOf(cur); if (ci < 0) ci = 3;
          var ni = Math.max(0, Math.min(SCALES.length - 1, ci + d));
          lsSet("skd-read-scale-idx", String(ni));
        }
        applyReadScale();
      }
    });

    mat.insertAdjacentElement("beforebegin", bar);
  }

  /* ---- #30: Navigasi Bab Sebelumnya / Bab Berikutnya ---- */
  var BAB_ORDER = [
    { id: "nas", t: "Nasionalisme", g: "TWK" },
    { id: "int", t: "Integritas", g: "TWK" },
    { id: "bela", t: "Bela Negara", g: "TWK" },
    { id: "pancasila", t: "Pancasila", g: "TWK" },
    { id: "uud", t: "UUD 1945", g: "TWK" },
    { id: "nkri", t: "NKRI", g: "TWK" },
    { id: "bti", t: "Bhinneka Tunggal Ika", g: "TWK" },
    { id: "bhs", t: "Bahasa Negara", g: "TWK" },
    { id: "silo", t: "Silogisme", g: "TIU", parent: "verbal" },
    { id: "induktif", t: "Penalaran Induktif", g: "TIU", parent: "verbal" },
    { id: "analitis", t: "Penalaran Analitis", g: "TIU", parent: "verbal" },
    { id: "hitung", t: "Berhitung Cepat", g: "TIU", parent: "numerik" },
    { id: "deret", t: "Deret Angka", g: "TIU", parent: "numerik" },
    { id: "banding", t: "Perbandingan P vs Q", g: "TIU", parent: "numerik" },
    { id: "cerita", t: "Soal Cerita", g: "TIU", parent: "numerik" },
    { id: "ctabel", t: "Soal Cerita Tabel", g: "TIU", parent: "numerik" },
    { id: "figanalogi", t: "Figural Analogi", g: "TIU", parent: "figural" },
    { id: "figmatriks", t: "Penalaran Matriks", g: "TIU", parent: "figural" },
    { id: "figserial", t: "Figural Serial", g: "TIU", parent: "figural" },
    { id: "pel", t: "Pelayanan Publik", g: "TKP" },
    { id: "jej", t: "Jejaring Kerja", g: "TKP" },
    { id: "sos", t: "Sosial Budaya", g: "TKP" },
    { id: "tik", t: "Adaptasi TIK", g: "TKP" },
    { id: "prof", t: "Profesionalisme", g: "TKP" },
    { id: "anti", t: "Anti Radikalisme", g: "TKP" }
  ];

  function getCurBabId(ls) {
    var activeSub = ls.querySelector(".sbx-b.is-active[data-sb]");
    if (activeSub) return activeSub.getAttribute("data-sb") || "";
    return (window.__les && window.__les.id) ? String(window.__les.id) : "";
  }

  function scrollTopAll() {
    var go = function () {
      try {
        var mn = document.getElementById("main");
        if (mn) mn.scrollTop = 0;
        window.scrollTo(0, 0);
        if (document.documentElement) document.documentElement.scrollTop = 0;
        if (document.body) document.body.scrollTop = 0;
      } catch (e) {}
    };
    go();
    requestAnimationFrame(go);
    setTimeout(go, 80);
  }

  function openBabTarget(item) {
    if (!item) return;
    // If target is a TIU sub-bab inside current parent, click its sub-button directly
    var subBtn = document.querySelector('#lesson .sbx-b[data-sb="' + item.id + '"]');
    if (subBtn) {
      subBtn.click();
      scrollTopAll();
      return;
    }
    var targetId = item.parent || item.id;
    if (typeof window.__openLesson === "function") {
      window.__openLesson(targetId, 0, "materi");
    } else {
      var tile = document.querySelector('.tile[data-id="' + targetId + '"], .pm-go[data-id="' + targetId + '"], [data-bab="' + targetId + '"]');
      if (tile) tile.click();
    }
    if (item.parent) {
      setTimeout(function () {
        var sb = document.querySelector('#lesson .sbx-b[data-sb="' + item.id + '"]');
        if (sb) sb.click();
        scrollTopAll();
      }, 140);
    } else {
      scrollTopAll();
    }
  }

  function buildBabNav(ls) {
    var mat = ls.querySelector(".lc.materi");
    var oldNav = ls.querySelector("#skdBabNav");
    if (!mat) { if (oldNav) oldNav.remove(); return; }
    var curId = getCurBabId(ls);
    var idx = -1;
    for (var i = 0; i < BAB_ORDER.length; i++) {
      if (BAB_ORDER[i].id === curId) { idx = i; break; }
    }
    if (idx < 0) { if (oldNav) oldNav.remove(); return; }
    if (oldNav && oldNav.dataset.bab === curId) return;
    if (oldNav) oldNav.remove();

    var prev = idx > 0 ? BAB_ORDER[idx - 1] : null;
    var next = idx < BAB_ORDER.length - 1 ? BAB_ORDER[idx + 1] : null;

    var nav = document.createElement("nav");
    nav.id = "skdBabNav";
    nav.className = "skd-bab-nav";
    nav.dataset.bab = curId;
    nav.setAttribute("aria-label", "Navigasi antar bab");
    nav.innerHTML =
      (prev
        ? '<button type="button" class="skd-bn-btn is-prev" data-dir="-1"><small>Bab sebelumnya · ' + prev.g + '</small><b>&larr; ' + prev.t + '</b></button>'
        : '<span class="skd-bn-empty"></span>') +
      (next
        ? '<button type="button" class="skd-bn-btn is-next" data-dir="1"><small>Bab berikutnya · ' + next.g + '</small><b>' + next.t + ' &rarr;</b></button>'
        : '<span class="skd-bn-empty"></span>');

    nav.addEventListener("click", function (ev) {
      var b = ev.target && ev.target.closest && ev.target.closest(".skd-bn-btn");
      if (!b) return;
      openBabTarget(b.getAttribute("data-dir") === "-1" ? prev : next);
    });
    mat.insertAdjacentElement("afterend", nav);
  }

  /* ---- #42: SVG & Figural Tap-to-Zoom Lightbox ---- */
  var zoomOv = null;
  var zoomScale = 1;
  function ensureZoomModal() {
    if (zoomOv) return zoomOv;
    zoomOv = document.createElement("div");
    zoomOv.id = "skdSvgZoom";
    zoomOv.className = "skd-sz-ov";
    zoomOv.hidden = true;
    zoomOv.setAttribute("role", "dialog");
    zoomOv.setAttribute("aria-modal", "true");
    zoomOv.setAttribute("aria-label", "Perbesar diagram");
    zoomOv.innerHTML =
      '<div class="skd-sz-card">' +
        '<div class="skd-sz-hd">' +
          '<b class="skd-sz-ttl">Tampilan Diperbesar</b>' +
          '<div class="skd-sz-acts">' +
            '<button type="button" class="skd-sz-scl" data-s="1">1x</button>' +
            '<button type="button" class="skd-sz-scl" data-s="1.4">1.4x</button>' +
            '<button type="button" class="skd-sz-scl" data-s="1.8">1.8x</button>' +
            '<button type="button" class="skd-sz-x" aria-label="Tutup">&times;</button>' +
          "</div>" +
        "</div>" +
        '<div class="skd-sz-body"><div class="skd-sz-stage"></div></div>' +
      "</div>";
    document.body.appendChild(zoomOv);

    function setScale(s) {
      zoomScale = s;
      var st = zoomOv.querySelector(".skd-sz-stage");
      if (st) st.style.transform = "scale(" + s + ")";
      zoomOv.querySelectorAll(".skd-sz-scl").forEach(function (b) {
        b.classList.toggle("is-on", Number(b.getAttribute("data-s")) === s);
      });
    }
    zoomOv.addEventListener("click", function (ev) {
      if (ev.target === zoomOv || ev.target.closest(".skd-sz-x")) {
        zoomOv.hidden = true;
        return;
      }
      var sb = ev.target.closest(".skd-sz-scl");
      if (sb) setScale(Number(sb.getAttribute("data-s")) || 1);
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && zoomOv && !zoomOv.hidden) zoomOv.hidden = true;
    });
    zoomOv._setScale = setScale;
    return zoomOv;
  }

  function openSvgZoom(svgEl) {
    if (!svgEl) return;
    var ov = ensureZoomModal();
    var stage = ov.querySelector(".skd-sz-stage");
    stage.innerHTML = "";
    var clone = svgEl.cloneNode(true);
    clone.style.maxWidth = "100%";
    clone.style.height = "auto";
    clone.style.display = "block";
    stage.appendChild(clone);
    ov._setScale(1);
    ov.hidden = false;
  }

  function markZoomableSvgs(ls) {
    // Only attach custom zoom to standalone Figural SVGs that are NOT inside <figure> (which already has native zoom)
    var svgs = ls.querySelectorAll(".fg-m svg, .fg26-grid svg, .fg26-card svg");
    svgs.forEach(function (svg) {
      if (svg.dataset.skdZoom === "1") return;
      if (svg.closest("figure, [data-zoom], button, a")) return;
      var rect = svg.getBoundingClientRect();
      if (rect.width > 0 && rect.width < 48 && rect.height < 48) return;
      svg.dataset.skdZoom = "1";
      svg.classList.add("skd-zoomable-svg");
      svg.setAttribute("title", "Klik untuk perbesar gambar");
    });
  }

  document.addEventListener("click", function (ev) {
    var svg = ev.target && ev.target.closest && ev.target.closest("#lesson svg.skd-zoomable-svg");
    if (!svg) return;
    if (svg.closest("button, a, .anx-o, .qz-o, figure")) return;
    ev.preventDefault();
    ev.stopPropagation();
    openSvgZoom(svg);
  }, true);

  /* ---- #53: Tiered TKP Score Badges (5..1) ---- */
  function decorateTkpScores() {
    var els = document.querySelectorAll(".qz-o, .dr-opt, .anx-o > i, .ar-rev");
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.dataset.tkpTier === "1") continue;
      var m = /\bSkor\s*([1-5])\b/i.exec(el.textContent || "");
      if (!m) continue;
      el.dataset.tkpTier = "1";
      el.setAttribute("data-tkp-score", m[1]);
    }
  }

  /* ---- #62: Tryout CAT Timer Warning (<=10 min warn, <=5 min danger) ---- */
  function checkCatTimer() {
    var tEl = document.getElementById("arT");
    if (!tEl) return;
    var txt = (tEl.textContent || "").trim();
    var parts = txt.split(":").map(function (n) { return parseInt(n, 10); });
    if (parts.some(isNaN)) return;
    var sec = 0;
    if (parts.length === 3) sec = parts[0] * 3600 + parts[1] * 60 + parts[2];
    else if (parts.length === 2) sec = parts[0] * 60 + parts[1];
    else return;
    tEl.classList.toggle("is-warn", sec > 300 && sec <= 600);
    tEl.classList.toggle("is-danger", sec > 0 && sec <= 300);
  }

  /* ---- #14: Pencarian Cepat 25 Bab di dalam Sidebar (#nav) ---- */
  function mountSidebarSearch() {
    var nav = document.getElementById("nav");
    if (!nav || document.getElementById("skdNavSearch")) return;
    var list = nav.querySelector(".nav-list");
    if (!list) return;

    var box = document.createElement("div");
    box.id = "skdNavSearch";
    box.className = "skd-ns-box";
    box.innerHTML =
      '<div class="skd-ns-in">' +
        '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>' +
        '<input type="search" id="skdNavQ" class="skd-ns-q" placeholder="Cari 25 bab..." autocomplete="off" aria-label="Cari cepat 25 bab materi">' +
      "</div>" +
      '<div id="skdNavRes" class="skd-ns-res" hidden></div>';
    list.insertAdjacentElement("beforebegin", box);

    var inp = box.querySelector("#skdNavQ");
    var res = box.querySelector("#skdNavRes");

    function renderMatches() {
      var q = (inp.value || "").trim().toLowerCase();
      if (!q) { res.hidden = true; res.innerHTML = ""; return; }
      var hits = BAB_ORDER.filter(function (b) {
        return b.t.toLowerCase().indexOf(q) >= 0 || b.g.toLowerCase().indexOf(q) >= 0 || b.id.indexOf(q) >= 0;
      }).slice(0, 7);
      if (!hits.length) {
        res.innerHTML = '<div class="skd-ns-empty">Bab tidak ditemukan</div>';
        res.hidden = false;
        return;
      }
      res.innerHTML = hits.map(function (b) {
        return '<button type="button" class="skd-ns-item" data-bid="' + b.id + '"><span class="skd-ns-g">' + b.g + "</span><b>" + b.t + "</b></button>";
      }).join("");
      res.hidden = false;
    }

    inp.addEventListener("input", renderMatches);
    inp.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") { inp.value = ""; renderMatches(); inp.blur(); }
      else if (ev.key === "Enter") {
        var first = res.querySelector(".skd-ns-item");
        if (first) { ev.preventDefault(); first.click(); }
      }
    });
    res.addEventListener("click", function (ev) {
      var btn = ev.target && ev.target.closest && ev.target.closest(".skd-ns-item");
      if (!btn) return;
      var bid = btn.getAttribute("data-bid");
      var found = BAB_ORDER.find(function (b) { return b.id === bid; });
      if (!found) return;
      var belBtn = document.querySelector('#nav .nav-btn[data-view="belajar"]');
      if (belBtn && !belBtn.classList.contains("is-active")) belBtn.click();
      setTimeout(function () { openBabTarget(found); }, 60);
      inp.value = "";
      renderMatches();
    });
    document.addEventListener("click", function (ev) {
      if (!box.contains(ev.target)) { res.hidden = true; }
    });
  }

  /* ---- #57: Highlight tombol "Ulangi yang salah" di hasil Latihan (.lt-res) ---- */
  function enhanceWrongRetryBtn() {
    var btn = document.getElementById("qWrongGo");
    if (btn && !btn.classList.contains("skd-wrong-cta")) {
      btn.classList.add("skd-wrong-cta");
    }
  }

  /* ---- #97: State "Mengirim..." cegah klik ganda pada tombol submit ---- */
  document.addEventListener("click", function (ev) {
    var btn = ev.target && ev.target.closest && ev.target.closest("#pdSend, #saranSend, #pdClaim, #srSend, #kpSend, button[data-submit-guard]");
    if (!btn || btn.disabled || btn.dataset.skdBusy === "1") return;
    btn.dataset.skdBusy = "1";
    var origTxt = btn.textContent;
    btn.classList.add("is-sending");
    btn.setAttribute("aria-busy", "true");
    setTimeout(function () {
      if (btn.disabled) return; // original handler already disabled it
      btn.textContent = "Mengirim...";
    }, 30);
    setTimeout(function () {
      btn.dataset.skdBusy = "0";
      btn.classList.remove("is-sending");
      btn.removeAttribute("aria-busy");
      if (btn.textContent === "Mengirim...") btn.textContent = origTxt;
    }, 2600);
  }, true);

  /* ---- Debounced mount loop ---- */
  var rafT = 0;
  function runAll() {
    rafT = 0;
    mountSidebarSearch();
    var ls = document.getElementById("lesson");
    if (ls && !ls.hidden) {
      buildReadTools(ls);
      buildBabNav(ls);
      markZoomableSvgs(ls);
      enhanceWrongRetryBtn();
    }
    decorateTkpScores();
    checkCatTimer();
  }
  function sched() {
    if (rafT) return;
    rafT = setTimeout(runAll, 200);
  }

  function init() {
    runAll();
    var obs = new MutationObserver(sched);
    ["lesson", "view-tryout", "peta"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) obs.observe(el, { childList: true, subtree: true, attributes: true, attributeFilter: ["hidden", "class"] });
    });
    setInterval(function () {
      if (!document.hidden && document.getElementById("arT")) checkCatTimer();
    }, 1000);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
