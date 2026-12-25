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
    var hist = jget("arena-hist", []);
    if (!Array.isArray(hist)) hist = [];
    var hist2 = jget("skd-ar-hist", []);
    if (Array.isArray(hist2) && hist2.length) hist = hist.concat(hist2);
    var logs = jget("skd-skorlog", []);
    if (!Array.isArray(logs)) logs = [];
    var all = logs.length ? logs : hist;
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
    return { count: Math.max(logs.length, hist.length), act: act, streak: streak, best: best };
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
    var st = getRealStats();
    var fp = st.count + "|" + st.streak + "|" + st.best.tot + "|" + st.best.twk + "|" + st.best.tiu + "|" + st.best.tkp;
    if (existing && existing.dataset.fp === fp) return;
    if (existing) existing.remove();

    var wrap = document.createElement("section");
    wrap.id = "skdPgPlus";
    wrap.dataset.fp = fp;
    wrap.setAttribute("aria-label", "Fitur tambahan Progres PRO");

    // #61 Heatmap 16 minggu (112 hari) — pakai tanggal lokal (WIB), bukan UTC
    var cells = [];
    var now = new Date();
    function localYmd(x) {
      var m = x.getMonth() + 1, day = x.getDate();
      return x.getFullYear() + "-" + (m < 10 ? "0" : "") + m + "-" + (day < 10 ? "0" : "") + day;
    }
    for (var d = 111; d >= 0; d--) {
      var dt = new Date(now.getTime() - d * 86400000);
      var key = localYmd(dt);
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
      '</div><p class="pgx-sub" id="pgxPlusMsg" style="margin:6px 0 0" role="status"></p></div>';

    host.appendChild(wrap);
    try { window.dispatchEvent(new Event("skd-pgplus-ready")); } catch (e) {}

    var say = function (t) { var m = wrap.querySelector("#pgxPlusMsg"); if (m) m.textContent = t; };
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

  /* ---- #97: Pull-to-Refresh dinonaktifkan (mencegah reload mendadak saat scroll di iPad / Pembahasan) ---- */
  function initPullToRefresh() {
    /* Browser & PWA sudah punya pull-to-refresh bawaan; handler touchmove kustom berbahaya pada container scroll internal & iPad */
  }

  function init() {
    var run = function () {
      try { renderProgresPlus(); } catch (e) {}
      try { mountBundleNote(); } catch (e) {}
    };
    run();
    try { initPullToRefresh(); } catch (e) {}
    window.addEventListener("skd-pd-change", function () { setTimeout(run, 60); });
    document.addEventListener("click", function (ev) {
      var t = ev.target && ev.target.closest && ev.target.closest('[data-view="progres"], [data-kopi], #kpBtn, .pg-tab');
      if (t) setTimeout(run, 120);
    }, { passive: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
