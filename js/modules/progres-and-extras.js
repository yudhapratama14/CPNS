/* ==========================================================================
   Saku CPNS — Progres Saya Plus (v3):
   - Hanya tampil jika Progres PRO aktif (tidak bocor di halaman gratis!)
   - Membaca riwayat tryout ASLI (skd-ar-hist + skd-skorlog)
   - Tanpa duplikasi kartu yang sudah ada di #bpPanel
   - Tetap membawa Bundle Clarity (#79–#80) & Pull-to-Refresh (#97)
   ========================================================================== */
(function () {
  "use strict";

  function jget(k, fb) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; } catch (e) { return fb; } }
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, String(v)); } catch (e) {} }

  function isPro() {
    try { return typeof window.__pdKode === "function" && !!window.__pdKode(); } catch (e) { return false; }
  }

  function getRealStats() {
    var hist = jget("skd-ar-hist", []);
    if (!Array.isArray(hist)) hist = [];
    var logs = jget("skd-skorlog", []);
    if (!Array.isArray(logs)) logs = [];
    var all = hist.concat(logs);
    var act = jget("skd-actlog", {});
    if (!act || typeof act !== "object") act = {};
    var skRaw = jget("skd-streak", null);
    var streak = (skRaw && typeof skRaw === "object")
      ? (+skRaw.n || +skRaw.best || 0)
      : (parseInt(lsGet("skd-streak") || "0", 10) || 0);
    var best = { twk: 0, tiu: 0, tkp: 0, tot: 0 };
    all.forEach(function (s) {
      if (!s || typeof s !== "object") return;
      var sc = s.sc || s;
      var w = +(sc.twk != null ? sc.twk : sc.w) || 0;
      var i = +(sc.tiu != null ? sc.tiu : sc.i) || 0;
      var k = +(sc.tkp != null ? sc.tkp : sc.k) || 0;
      var t = +(s.total != null ? s.total : (s.t > 1000 ? w + i + k : s.t)) || (w + i + k);
      if (w > best.twk) best.twk = w;
      if (i > best.tiu) best.tiu = i;
      if (k > best.tkp) best.tkp = k;
      if (t > best.tot) best.tot = t;
    });
    return { count: all.length, act: act, streak: streak, best: best };
  }

  function renderProgresPlus() {
    var host = document.querySelector("#view-progres .view-inner");
    var existing = document.getElementById("skdPgPlus");
    if (!host) return;

    // Jangan tampilkan di bawah paywall kalau Progres belum aktif
    if (!isPro()) {
      if (existing) existing.remove();
      return;
    }
    if (existing) return;

    var st = getRealStats();
    var wrap = document.createElement("section");
    wrap.id = "skdPgPlus";
    wrap.setAttribute("aria-label", "Fitur tambahan Progres PRO");

    // #61 Heatmap 16 minggu (112 hari)
    var cells = [];
    var now = new Date();
    for (var d = 111; d >= 0; d--) {
      var dt = new Date(now.getTime() - d * 86400000);
      var key = dt.toISOString().slice(0, 10);
      var n = +st.act[key] || 0;
      var lv = n >= 20 ? "l4" : n >= 10 ? "l3" : n >= 4 ? "l2" : n > 0 ? "l1" : "";
      cells.push('<i class="' + lv + '" title="' + key + ': ' + n + ' aktivitas"></i>');
    }

    // #64 Lencana dari data tryout ASLI
    var badges = [
      ["Pejuang Pertama", st.count >= 1],
      ["Streak 3 Hari", st.streak >= 3],
      ["Streak 7 Hari", st.streak >= 7],
      ["TWK 100+", st.best.twk >= 100],
      ["TIU 120+", st.best.tiu >= 120],
      ["TKP 190+", st.best.tkp >= 190],
      ["Target 450+", st.best.tot >= 450]
    ];

    var freezeOn = lsGet("skd-freeze") === "1";

    wrap.innerHTML =
      '<div class="pgx-card"><h3><span>Heatmap Belajar (16 minggu)</span><small style="opacity:.7">Streak: ' + st.streak + ' hari</small></h3>' +
      '<div class="pgx-hm">' + cells.join("") + '</div></div>' +

      '<div class="pgx-card"><h3><span>Lencana Pencapaian</span><small style="opacity:.7">Rekor: ' + st.best.tot + '/550</small></h3>' +
      '<div class="pgx-badges">' + badges.map(function (b) { return '<span class="pgx-badge' + (b[1] ? " on" : "") + '">' + (b[1] ? "🏅 " : "🔒 ") + b[0] + '</span>'; }).join("") + '</div></div>' +

      '<div class="pgx-card pgx-wide"><h3><span>Alat Cepat Progres</span></h3>' +
      '<div class="pgx-acts">' +
      '<button type="button" class="pgx-btn pri" id="pgxWrap">📋 Salin Weekly Wrapped</button>' +
      '<button type="button" class="pgx-btn" id="pgxFreeze">' + (freezeOn ? "🧊 Streak Freeze: ON" : "🧊 Streak Freeze") + '</button>' +
      '<button type="button" class="pgx-btn" id="pgxNotif">🔔 Pengingat Harian</button>' +
      '</div><p class="pgx-sub" id="pgxMsg" style="margin:6px 0 0" role="status"></p></div>';

    host.appendChild(wrap);

    var say = function (t) { var m = wrap.querySelector("#pgxMsg"); if (m) m.textContent = t; };
    wrap.querySelector("#pgxFreeze").addEventListener("click", function () {
      var next = lsGet("skd-freeze") !== "1";
      lsSet("skd-freeze", next ? "1" : "0");
      this.textContent = next ? "🧊 Streak Freeze: ON" : "🧊 Streak Freeze";
      say(next ? "Streak Freeze aktif: 1 hari bolong tidak mereset streak." : "Streak Freeze dimatikan.");
    });
    wrap.querySelector("#pgxWrap").addEventListener("click", function () {
      var cur = getRealStats();
      var txt = "📊 Ringkasan Saku CPNS gw\n• Skor terbaik: " + cur.best.tot + "/550 (TWK " + cur.best.twk + " · TIU " + cur.best.tiu + " · TKP " + cur.best.tkp + ")\n• Streak belajar: " + cur.streak + " hari\nBelajar gratis di https://yudhapratama14.github.io/CPNS";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () { say("✓ Weekly Wrapped tersalin! Siap paste ke Story/WA."); }, function () { say("Gagal menyalin otomatis."); });
      } else say("Browser belum mendukung salin otomatis.");
    });
    wrap.querySelector("#pgxNotif").addEventListener("click", function () {
      if (!("Notification" in window)) { say("Browser ini tidak mendukung notifikasi."); return; }
      Notification.requestPermission().then(function (p) {
        say(p === "granted" ? "✓ Pengingat aktif!" : "Izin notifikasi belum diberikan.");
      });
    });
  }

  /* ---- #79 & #80: Kejelasan Bundle ringkas (collapsed) agar QRIS tetap terlihat di atas ---- */
  function mountBundleNote() {
    document.querySelectorAll(".kp-pdfpromo").forEach(function (box) {
      if (box.querySelector(".skd-bundle-box")) return;
      var d = document.createElement("details");
      d.className = "skd-bundle-box";
      d.innerHTML =
        '<summary style="cursor:pointer;font-weight:700;color:#102C52">Bedanya Progres Rp5rb vs Traktir PDF?</summary>' +
        '<div style="margin-top:6px">• <b>Rp5.000 (Progres PRO):</b> buka analitik Progres Saya + download <b>PDF Pembahasan Tryout</b> + <b>Cetak PDF Ringkasan Bab Materi</b> + sync lintas HP/laptop.<br>' +
        '• <b>Rp20rb / 25rb / 30rb (Traktir Kopi):</b> bonus <b>PDF Jurus Kilat</b> (20rb: TKP · 25rb: TKP+TIU · 30rb: TKP+TIU+TWK).</div>';
      box.appendChild(d);
    });
  }

  /* ---- #97: Smooth Pull-to-Refresh untuk PWA Mobile ---- */
  function initPullToRefresh() {
    if (!("ontouchstart" in window)) return;
    var ind = document.createElement("div");
    ind.id = "skdPtr";
    ind.textContent = "↓ Lepas untuk muat ulang";
    document.body.appendChild(ind);
    var startY = 0, pulling = false;
    window.addEventListener("touchstart", function (e) {
      if (window.scrollY <= 0 && e.touches.length === 1) { startY = e.touches[0].clientY; pulling = true; }
    }, { passive: true });
    window.addEventListener("touchmove", function (e) {
      if (!pulling) return;
      if (e.touches[0].clientY - startY > 95 && window.scrollY <= 0) ind.classList.add("show");
      else ind.classList.remove("show");
    }, { passive: true });
    window.addEventListener("touchend", function () {
      if (pulling && ind.classList.contains("show")) { ind.textContent = "Memuat ulang..."; setTimeout(function () { location.reload(); }, 180); }
      pulling = false; ind.classList.remove("show");
    }, { passive: true });
  }

  function init() {
    try { renderProgresPlus(); } catch (e) {}
    try { mountBundleNote(); } catch (e) {}
    try { initPullToRefresh(); } catch (e) {}
    var obs = new MutationObserver(window.__debounce ? window.__debounce(function () {
      try { renderProgresPlus(); mountBundleNote(); } catch (e) {}
    }, 300) : function () {});
    obs.observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
