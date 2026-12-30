/* ==========================================================================
   Saku CPNS — UX Pro Upgrade v116
   #41 Reading Progress Bar, #42 SVG/Garuda Lightbox Zoom, #51 Coret Opsi,
   #67 Modal Konfirmasi Akhiri Tryout, #78 Share IG Story 9:16,
   #86 Masker Kode Progres, #100 Panel Pengaturan Tampilan Terpadu.
   ========================================================================== */
(function () {
  "use strict";

  var lsGet = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };
  var lsSet = function (k, v) { try { localStorage.setItem(k, String(v)); } catch (e) {} };
  function escHtml(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }

  /* ---- #41: Reading Progress Bar ---- */
  function initReadProg() {
    if (document.getElementById("skdReadProg")) return;
    var bar = document.createElement("div");
    bar.id = "skdReadProg";
    bar.hidden = true;
    document.body.appendChild(bar);
    var mainEl = document.getElementById("main");
    var update = function () {
      var lesson = document.getElementById("lesson");
      if (!lesson || lesson.hidden) { bar.hidden = true; return; }
      var st = (mainEl && mainEl.scrollTop > 0) ? mainEl.scrollTop : (window.scrollY || document.documentElement.scrollTop || 0);
      var sh = (mainEl && mainEl.scrollHeight > mainEl.clientHeight + 40) ? (mainEl.scrollHeight - mainEl.clientHeight) : (document.documentElement.scrollHeight - window.innerHeight);
      if (sh <= 20) { bar.hidden = true; return; }
      bar.hidden = false;
      bar.style.width = Math.max(0, Math.min(100, Math.round((st / sh) * 100))) + "%";
    };
    window.addEventListener("scroll", update, { passive: true });
    if (mainEl) mainEl.addEventListener("scroll", update, { passive: true });
  }

  /* ---- #42: Lightbox Zoom untuk Gambar / Garuda / SVG ---- */
  function initZoom() {
    if (document.getElementById("skdZoomOv")) return;
    var ov = document.createElement("div");
    ov.id = "skdZoomOv";
    ov.hidden = true;
    ov.innerHTML = '<button type="button" id="skdZoomX" aria-label="Tutup zoom">×</button><div id="skdZoomBox"></div>';
    document.body.appendChild(ov);
    var box = ov.querySelector("#skdZoomBox");
    var close = function () { ov.hidden = true; box.innerHTML = ""; };
    ov.addEventListener("click", function (e) { if (e.target === ov) close(); });
    ov.querySelector("#skdZoomX").addEventListener("click", close);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !ov.hidden) close(); });

    document.addEventListener("click", function (e) {
      var img = e.target.closest("#lesson img, #lesson .mc-cx svg, #lesson .skd-buku-card svg, #lesson .skd-uret-card svg, #lesson .twk-up-card svg, #lesson .int-peta-stik svg, #ar .ar-q svg");
      if (!img) return;
      if (img.closest("button, a")) return;
      var w = img.getBoundingClientRect().width || 0;
      if (w < 60) return;
      box.innerHTML = "";
      box.appendChild(img.cloneNode(true));
      ov.hidden = false;
    });
  }

  /* ---- #51: Coret Opsi Jawaban (Klik Kanan untuk Eliminasi) ---- */
  function initOptStrike() {
    document.addEventListener("contextmenu", function (e) {
      var opt = e.target.closest("#ar .ar-o, #lesson .opt");
      if (!opt) return;
      e.preventDefault();
      opt.classList.toggle("skd-opt-strike");
    });
  }

  /* ---- #67: Modal Konfirmasi 'Akhiri sekarang' dengan daftar Ragu & Kosong ---- */
  var allowEndOnce = false;
  function initEndModal() {
    document.addEventListener("click", function (e) {
      var btn = e.target.closest("#arE");
      if (!btn) return;
      if (window.__skdForceEndExam) return;
      if (allowEndOnce) { allowEndOnce = false; return; }
      var navBtns = Array.from(document.querySelectorAll("#ar .ar-nav button"));
      if (!navBtns.length) return;
      e.preventDefault();
      e.stopPropagation();

      var done = 0, flag = [], empty = [];
      navBtns.forEach(function (b, idx) {
        var al = b.getAttribute("aria-label") || "";
        var isAnswered = b.classList.contains("done") || /\bterjawab\b/i.test(al);
        if (b.classList.contains("flag") || /ragu/i.test(al)) flag.push({ n: idx + 1, el: b });
        if (isAnswered) done++;
        else empty.push({ n: idx + 1, el: b });
      });

      var ov = document.getElementById("skdEndOv");
      if (!ov) {
        ov = document.createElement("div");
        ov.id = "skdEndOv";
        ov.innerHTML = '<div id="skdEndBox"></div>';
        ov.addEventListener("click", function (ev) { if (ev.target === ov) ov.hidden = true; });
        document.body.appendChild(ov);
      }
      var jumpHtml = "";
      if (flag.length || empty.length) {
        jumpHtml += '<div style="font-size:12px;font-weight:700;color:#475569;margin-top:6px">Klik nomor untuk lompat cepat:</div><div class="se-jumps">';
        flag.forEach(function (x) { jumpHtml += '<button type="button" class="rg" data-jn="' + (x.n - 1) + '">⚑ ' + x.n + '</button>'; });
        empty.slice(0, 30).forEach(function (x) { jumpHtml += '<button type="button" data-jn="' + (x.n - 1) + '">' + x.n + '</button>'; });
        if (empty.length > 30) jumpHtml += '<span style="font-size:11.5px;align-self:center;opacity:.7">+' + (empty.length - 30) + ' lainnya</span>';
        jumpHtml += '</div>';
      }
      ov.querySelector("#skdEndBox").innerHTML =
        '<h3>Yakin akhiri tryout sekarang?</h3>' +
        '<div class="se-grid">' +
        '<div class="se-stat ok"><strong>' + done + '</strong><small>Terjawab</small></div>' +
        '<div class="se-stat rg"><strong>' + flag.length + '</strong><small>Ragu-ragu</small></div>' +
        '<div class="se-stat no"><strong>' + empty.length + '</strong><small>Kosong</small></div>' +
        '</div>' +
        jumpHtml +
        '<div class="se-acts">' +
        '<button type="button" class="se-cancel" id="seCancel">Balik Kerjain</button>' +
        '<button type="button" class="se-go" id="seConfirm">Akhiri Sekarang</button>' +
        '</div>';
      ov.hidden = false;
      ov.querySelectorAll("[data-jn]").forEach(function (jb) {
        jb.addEventListener("click", function () {
          var target = navBtns[parseInt(jb.dataset.jn, 10)];
          ov.hidden = true;
          if (target) target.click();
        });
      });
      ov.querySelector("#seCancel").onclick = function () { ov.hidden = true; };
      ov.querySelector("#seConfirm").onclick = function () {
        ov.hidden = true;
        window.__skdEndConfirmed = true;
        allowEndOnce = true;
        btn.click();
      };
    }, true);
  }

  /* ---- #78: Share IG Story 9:16 (Canvas 1080x1920) ---- */
  function makeStoryPng(nama, total, twk, tiu, tkp) {
    return new Promise(function (resolve) {
      var W = 1080, H = 1920, c = document.createElement("canvas");
      c.width = W; c.height = H;
      var x = c.getContext("2d");
      var bg = x.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, "#0A1F3D");
      bg.addColorStop(0.55, "#102C52");
      bg.addColorStop(1, "#0B1628");
      x.fillStyle = bg;
      x.fillRect(0, 0, W, H);
      x.strokeStyle = "rgba(245,166,35,0.45)";
      x.lineWidth = 6;
      x.strokeRect(48, 48, W - 96, H - 96);
      x.textAlign = "center";
      x.fillStyle = "#FDE68A";
      x.font = "bold 40px system-ui,sans-serif";
      x.fillText("SAKU CPNS · SKD 2026", W / 2, 240);
      x.fillStyle = "#FFFFFF";
      x.font = "bold 76px system-ui,sans-serif";
      x.fillText(nama.slice(0, 18), W / 2, 410);
      x.fillStyle = "#CBD5E1";
      x.font = "36px system-ui,sans-serif";
      x.fillText("Skor Simulasi Tryout SKD", W / 2, 540);
      x.fillStyle = "#F5A623";
      x.font = "bold 190px system-ui,sans-serif";
      x.fillText(String(total), W / 2, 770);
      x.fillStyle = "#94A3B8";
      x.font = "42px system-ui,sans-serif";
      x.fillText("dari maksimal 550", W / 2, 845);
      [["TWK", twk, "#14B8A6", 1040], ["TIU", tiu, "#F59E0B", 1220], ["TKP", tkp, "#818CF8", 1400]].forEach(function (r) {
        x.fillStyle = "rgba(255,255,255,0.08)";
        x.fillRect(140, r[3] - 88, W - 280, 128);
        x.fillStyle = r[2];
        x.fillRect(140, r[3] - 88, 16, 128);
        x.textAlign = "left";
        x.fillStyle = "#FFFFFF";
        x.font = "bold 48px system-ui,sans-serif";
        x.fillText(r[0], 195, r[3] - 8);
        x.textAlign = "right";
        x.fillStyle = "#FDE68A";
        x.fillText(String(r[1]), W - 185, r[3] - 8);
      });
      x.textAlign = "center";
      x.fillStyle = "#FFFFFF";
      x.font = "bold 36px system-ui,sans-serif";
      x.fillText("Berani adu skor? Cek di:", W / 2, 1640);
      x.fillStyle = "#FDE68A";
      x.font = "bold 34px system-ui,sans-serif";
      x.fillText("yudhapratama14.github.io/CPNS", W / 2, 1705);
      c.toBlob(resolve, "image/png");
    });
  }
  function mountStoryBtn() {
    var cs = document.getElementById("csOut");
    if (!cs || document.getElementById("skdStoryBtn")) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.id = "skdStoryBtn";
    btn.textContent = "📱 Unduh Kartu IG Story (9:16)";
    btn.addEventListener("click", function () {
      var hist = [];
      try { hist = JSON.parse(localStorage.getItem("arena-hist") || "[]"); } catch (e) {}
      var h = hist[0] || {};
      var sc = h.sc || {};
      var nama = (lsGet("skd-nama") || lsGet("rk-nama") || "Pejuang CPNS");
      var twk = +(h.twk || sc.twk || 0), tiu = +(h.tiu || sc.tiu || 0), tkp = +(h.tkp || sc.tkp || 0);
      var tot = +(typeof h.total === "number" ? h.total : (twk + tiu + tkp));
      makeStoryPng(nama, tot, twk, tiu, tkp).then(function (blob) {
        if (!blob) return;
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = "story-skor-saku-cpns.png";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
      });
    });
    cs.parentNode.appendChild(btn);
  }

  /* ---- #86: Masker & Salin Kode Progres 1 Klik ---- */
  function mountKodeMask() {
    var card = document.getElementById("skdEmailRec");
    if (!card || card.querySelector(".skd-kode-mask")) return;
    var kode = "";
    try { kode = typeof window.__pdKode === "function" ? (window.__pdKode() || "") : ""; } catch (e) {}
    if (!kode) return;
    var masked = "•••• " + kode.slice(-4);
    var shown = false;
    var row = document.createElement("div");
    row.className = "skd-kode-mask";
    row.innerHTML = '<code>' + escHtml(masked) + '</code>' +
      '<button type="button" class="pgx-btn" id="kmEye">👁 Lihat</button>' +
      '<button type="button" class="pgx-btn pri" id="kmCpy">Salin</button>';
    row.querySelector("#kmEye").onclick = function () {
      shown = !shown;
      row.querySelector("code").textContent = shown ? kode : masked;
      this.textContent = shown ? "🙈 Tutup" : "👁 Lihat";
    };
    row.querySelector("#kmCpy").onclick = function () {
      var b = this;
      var done = function () {
        b.textContent = "✓ Tersalin";
        setTimeout(function () { b.textContent = "Salin"; }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(kode).then(done, function () {
          try {
            var ta = document.createElement("textarea");
            ta.value = kode;
            ta.style.cssText = "position:fixed;opacity:0;top:0";
            document.body.appendChild(ta);
            ta.select();
            document.execCommand("copy");
            ta.remove();
            done();
          } catch (e) {}
        });
      } else {
        try {
          var ta2 = document.createElement("textarea");
          ta2.value = kode;
          ta2.style.cssText = "position:fixed;opacity:0;top:0";
          document.body.appendChild(ta2);
          ta2.select();
          document.execCommand("copy");
          ta2.remove();
          done();
        } catch (e) {}
      }
    };
    card.insertBefore(row, card.querySelector(".skd-email-rec"));
  }

  /* ---- #100: Panel Pengaturan Tampilan Terpadu ---- */
  function applyFont(f) {
    document.documentElement.classList.remove("skd-font-serif", "skd-font-lexend");
    if (f === "serif") document.documentElement.classList.add("skd-font-serif");
    else if (f === "lexend") document.documentElement.classList.add("skd-font-lexend");
    lsSet("skd-font", f || "default");
  }
  function applySepia(on) {
    var active = !!on;
    if (active && document.documentElement.getAttribute("data-theme") === "dark") {
      document.documentElement.setAttribute("data-theme", "light");
      lsSet("skd-theme", "light");
    }
    document.documentElement.classList.toggle("skd-sepia", active);
    document.documentElement.classList.toggle("sepia-read", active);
    lsSet("skd-sepia", active ? "1" : "0");
    document.querySelectorAll('[data-act="sepia"]').forEach(function (b) { b.classList.toggle("is-on", active); });
  }
  function mountSettingsBtn() {
    var nav = document.getElementById("nav");
    if (!nav || document.getElementById("skdSetBtn")) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.id = "skdSetBtn";
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="currentColor"/><circle cx="15" cy="12" r="2" fill="currentColor"/><circle cx="10" cy="18" r="2" fill="currentColor"/></svg><span>Tampilan</span>';
    btn.addEventListener("click", openSettings);
    var eco = document.getElementById("skdEcoBtn");
    if (eco && eco.parentNode === nav) nav.insertBefore(btn, eco);
    else nav.appendChild(btn);
  }
  function openSettings() {
    var ov = document.getElementById("skdSetOv");
    if (!ov) {
      ov = document.createElement("div");
      ov.id = "skdSetOv";
      ov.innerHTML = '<div id="skdSetBox"></div>';
      ov.addEventListener("click", function (e) { if (e.target === ov) ov.hidden = true; });
      document.body.appendChild(ov);
    }
    var curFont = lsGet("skd-font") || "default";
    var curSepia = lsGet("skd-sepia") === "1";
    var curEco = document.documentElement.classList.contains("skd-lite") || document.documentElement.classList.contains("eco-cpu");
    var isDark = document.documentElement.getAttribute("data-theme") === "dark";
    ov.querySelector("#skdSetBox").innerHTML =
      '<div class="sset-hd"><h3>Pengaturan Tampilan</h3><button type="button" class="pgx-btn" id="ssetX">Tutup</button></div>' +
      '<div class="sset-row"><span>Tema warna</span><button type="button" id="ssetTheme">' + (isDark ? "Gelap" : "Terang") + '</button></div>' +
      '<div class="sset-row"><span>Mode Kertas Sepia</span><button type="button" id="ssetSepia">' + (curSepia ? "ON" : "OFF") + '</button></div>' +
      '<div class="sset-row"><span>Font baca</span><select id="ssetFont"><option value="default"' + (curFont === "default" ? " selected" : "") + '>Figtree (Default)</option><option value="serif"' + (curFont === "serif" ? " selected" : "") + '>Georgia (Serif)</option><option value="lexend"' + (curFont === "lexend" ? " selected" : "") + '>Lega (Easy Read)</option></select></div>' +
      '<div class="sset-row"><span>Mode Ringan (HP Kentang)</span><button type="button" id="ssetEco">' + (curEco ? "ON" : "OFF") + '</button></div>' +
      '<div class="sset-row"><span>Panduan awal</span><button type="button" id="ssetOnb">Lihat ulang</button></div>';
    ov.hidden = false;
    ov.querySelector("#ssetX").onclick = function () { ov.hidden = true; };
    ov.querySelector("#ssetTheme").onclick = function () {
      var nextDark = document.documentElement.getAttribute("data-theme") !== "dark";
      if (nextDark) applySepia(false);
      var t = document.querySelector("[data-theme-toggle], #themeBtn, .theme-btn");
      if (t) t.click();
      else {
        document.documentElement.setAttribute("data-theme", nextDark ? "dark" : "light");
        lsSet("skd-theme", nextDark ? "dark" : "light");
      }
      openSettings();
    };
    ov.querySelector("#ssetSepia").onclick = function () { applySepia(!document.documentElement.classList.contains("skd-sepia")); openSettings(); };
    ov.querySelector("#ssetFont").onchange = function () { applyFont(this.value); };
    ov.querySelector("#ssetEco").onclick = function () {
      var next = !(document.documentElement.classList.contains("skd-lite") || document.documentElement.classList.contains("eco-cpu"));
      if (typeof window.__skdSetLite === "function") window.__skdSetLite(next, true);
      else {
        var eb = document.getElementById("skdEcoBtn");
        if (eb) eb.click();
      }
      openSettings();
    };
    var onb = ov.querySelector("#ssetOnb");
    if (onb) onb.onclick = function () {
      ov.hidden = true;
      if (typeof window.__skdOpenOnboarding === "function") window.__skdOpenOnboarding();
    };
  }

  function tick() {
    mountStoryBtn();
    mountKodeMask();
    mountSettingsBtn();
  }
  function init() {
    applyFont(lsGet("skd-font") || "default");
    if (lsGet("skd-sepia") === "1") applySepia(true);
    initReadProg();
    initZoom();
    initOptStrike();
    initEndModal();
    tick();
    new MutationObserver(window.__debounce ? window.__debounce(tick, 280) : tick)
      .observe(document.getElementById("main") || document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
