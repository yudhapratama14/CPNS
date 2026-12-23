/* ==========================================================================
   Saku CPNS — Progres Plus (#61–#70), Bundle Clarity (#79–#80), Pull-to-Refresh (#97)
   Defensif penuh (try/catch) agar #view-progres tidak pernah error di data kosong.
   ========================================================================== */
(function () {
  "use strict";

  function jget(k, fb) {
    try {
      var v = localStorage.getItem(k);
      return v ? JSON.parse(v) : fb;
    } catch (e) { return fb; }
  }
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, String(v)); } catch (e) {} }

  function getStats() {
    var scores = jget("skd-skorlog", []);
    if (!Array.isArray(scores)) scores = [];
    var act = jget("skd-actlog", {});
    if (!act || typeof act !== "object") act = {};
    var streak = parseInt(lsGet("skd-streak") || "0", 10) || 0;
    var best = { twk: 0, tiu: 0, tkp: 0, tot: 0 };
    scores.forEach(function (s) {
      if (!s || typeof s !== "object") return;
      var w = +s.twk || +s.w || 0;
      var i = +s.tiu || +s.i || 0;
      var k = +s.tkp || +s.k || 0;
      var t = +s.total || +s.t || (w + i + k);
      if (w > best.twk) best.twk = w;
      if (i > best.tiu) best.tiu = i;
      if (k > best.tkp) best.tkp = k;
      if (t > best.tot) best.tot = t;
    });
    return { scores: scores, act: act, streak: streak, best: best };
  }

  function renderProgresPlus() {
    var host = document.querySelector("#view-progres .view-inner");
    if (!host || document.getElementById("skdPgPlus")) return;
    var st = getStats();
    var wrap = document.createElement("section");
    wrap.id = "skdPgPlus";
    wrap.setAttribute("aria-label", "Analitik dan target belajar");

    // #61 Heatmap 16 minggu (112 hari) — hanya dari data nyata skd-actlog
    var cells = [];
    var now = new Date();
    for (var d = 111; d >= 0; d--) {
      var dt = new Date(now.getTime() - d * 86400000);
      var key = dt.toISOString().slice(0, 10);
      var n = +st.act[key] || 0;
      var lv = n >= 20 ? "l4" : n >= 10 ? "l3" : n >= 4 ? "l2" : n > 0 ? "l1" : "";
      cells.push('<i class="' + lv + '" title="' + key + ': ' + n + ' aktivitas"></i>');
    }

    // #62 Countdown ujian
    var exDate = lsGet("skd-exam-date") || "2026-10-01";
    var diffDays = Math.max(0, Math.ceil((new Date(exDate + "T00:00:00").getTime() - Date.now()) / 86400000));

    // #63 Peluang formasi
    var chance = function (ok) { return ok ? '<span class="pgx-pill ok">Aman</span>' : st.best.tot > 0 ? '<span class="pgx-pill mid">Perlu naik</span>' : '<span class="pgx-pill low">Belum ada data</span>'; };
    var uOk = st.best.twk >= 65 && st.best.tiu >= 80 && st.best.tkp >= 166;
    var cOk = st.best.tot >= 311 && st.best.tiu >= 85;
    var dOk = st.best.tot >= 286 && st.best.tiu >= 60;

    // #64 Lencana
    var badges = [
      ["Pejuang Pertama", st.scores.length >= 1],
      ["Streak 3 Hari", st.streak >= 3],
      ["Streak 7 Hari", st.streak >= 7],
      ["TWK 100+", st.best.twk >= 100],
      ["TIU 120+", st.best.tiu >= 120],
      ["TKP 190+", st.best.tkp >= 190],
      ["Target 450+", st.best.tot >= 450]
    ];

    // #65 Streak freeze
    var freezeOn = lsGet("skd-freeze") === "1";

    // #70 Auto-sync status
    var hasKode = false;
    try { hasKode = typeof window.__pdKode === "function" && !!window.__pdKode(); } catch (e) {}

    // #66 Bars vs ambang
    var bar = function (lbl, val, thr, mx) {
      var p = Math.max(0, Math.min(100, Math.round((val / mx) * 100)));
      var tp = Math.round((thr / mx) * 100);
      return '<div class="pgx-bar-row"><span>' + lbl + '</span><span class="pgx-bar-t"><i style="width:' + p + '%"></i><b style="left:' + tp + '%" title="Ambang ' + thr + '"></b></span><span>' + val + '/' + mx + '</span></div>';
    };

    wrap.innerHTML =
      // #61 Heatmap
      '<div class="pgx-card"><h3><span>Heatmap Belajar (16 minggu)</span><small style="opacity:.7">Streak: ' + st.streak + ' hari</small></h3>' +
      '<div class="pgx-hm">' + cells.join("") + '</div></div>' +

      // #62 Countdown
      '<div class="pgx-card"><h3><span>Target Ujian SKD</span></h3>' +
      '<div class="pgx-cd-row"><span class="pgx-cd-num" id="pgxDays">' + diffDays + ' hari</span>' +
      '<span class="pgx-sub" style="margin:0">menuju tanggal target:</span>' +
      '<input type="date" id="pgxDate" value="' + exDate + '" aria-label="Tanggal ujian target"></div></div>' +

      // #66 Bars & #63 Peluang formasi
      '<div class="pgx-card"><h3><span>Skor Terbaik vs Ambang Batas</span></h3>' +
      '<div class="pgx-bars">' + bar("TWK", st.best.twk, 65, 150) + bar("TIU", st.best.tiu, 80, 175) + bar("TKP", st.best.tkp, 166, 225) + '</div>' +
      '<div class="pgx-chances" style="margin-top:10px">' +
      '<div><span>Umum (TWK 65 · TIU 80 · TKP 166)</span>' + chance(uOk) + '</div>' +
      '<div><span>Cum laude / Diaspora (311 · TIU 85)</span>' + chance(cOk) + '</div>' +
      '<div><span>Disabilitas / Papua (286 · TIU 60)</span>' + chance(dOk) + '</div></div></div>' +

      // #64 Badges
      '<div class="pgx-card"><h3><span>Lencana Pencapaian</span></h3>' +
      '<div class="pgx-badges">' + badges.map(function (b) { return '<span class="pgx-badge' + (b[1] ? " on" : "") + '">' + (b[1] ? "🏅 " : "🔒 ") + b[0] + '</span>'; }).join("") + '</div></div>' +

      // #65 Freeze, #67 Wrapped, #68 Reminder, #69 Weak CTA, #70 Sync status
      '<div class="pgx-card"><h3><span>Kontrol & Ringkasan</span><small style="opacity:.75">' + (hasKode ? "✓ Sync aktif" : "Sync belum aktif") + '</small></h3>' +
      '<div class="pgx-acts">' +
      '<button type="button" class="pgx-btn pri" id="pgxWrap">📋 Salin Weekly Wrapped</button>' +
      '<button type="button" class="pgx-btn" id="pgxFreeze">' + (freezeOn ? "🧊 Streak Freeze: ON" : "🧊 Aktifkan Streak Freeze") + '</button>' +
      '<button type="button" class="pgx-btn" id="pgxNotif">🔔 Pengingat Harian</button>' +
      '<button type="button" class="pgx-btn" id="pgxSync">' + (hasKode ? "☁ Sync Sekarang" : "☁ Aktifkan Sync") + '</button>' +
      '</div><p class="pgx-sub" id="pgxMsg" style="margin:8px 0 0" role="status"></p></div>';

    host.appendChild(wrap);

    var say = function (t) { var m = wrap.querySelector("#pgxMsg"); if (m) m.textContent = t; };
    wrap.querySelector("#pgxDate").addEventListener("change", function () {
      lsSet("skd-exam-date", this.value);
      var dd = Math.max(0, Math.ceil((new Date(this.value + "T00:00:00").getTime() - Date.now()) / 86400000));
      wrap.querySelector("#pgxDays").textContent = dd + " hari";
    });
    wrap.querySelector("#pgxFreeze").addEventListener("click", function () {
      var next = lsGet("skd-freeze") !== "1";
      lsSet("skd-freeze", next ? "1" : "0");
      this.textContent = next ? "🧊 Streak Freeze: ON" : "🧊 Aktifkan Streak Freeze";
      say(next ? "Streak Freeze aktif: 1 hari bolong tidak mereset streak." : "Streak Freeze dimatikan.");
    });
    wrap.querySelector("#pgxWrap").addEventListener("click", function () {
      var txt = "📊 Ringkasan Saku CPNS gw\n• Skor terbaik: " + st.best.tot + "/550 (TWK " + st.best.twk + " · TIU " + st.best.tiu + " · TKP " + st.best.tkp + ")\n• Streak belajar: " + st.streak + " hari\n• Sisa waktu ke target ujian: " + diffDays + " hari\nBelajar gratis di https://yudhapratama14.github.io/CPNS";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () { say("✓ Weekly Wrapped tersalin! Siap paste ke Story/WA."); }, function () { say("Gagal menyalin otomatis."); });
      } else say("Browser belum mendukung salin otomatis.");
    });
    wrap.querySelector("#pgxNotif").addEventListener("click", function () {
      if (!("Notification" in window)) { say("Browser ini tidak mendukung notifikasi."); return; }
      Notification.requestPermission().then(function (p) {
        say(p === "granted" ? "✓ Pengingat aktif! Gw bakal ingetin saat lu buka aplikasi." : "Izin notifikasi belum diberikan.");
      });
    });
    wrap.querySelector("#pgxSync").addEventListener("click", function () {
      if (typeof window.__pdOpen === "function") window.__pdOpen();
      else say("Menu Sync bisa dibuka dari tombol Progres Saya di atas.");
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
        '<div style="margin-top:6px">• <b>Rp5.000 (Progres Saya):</b> buka analitik + download <b>PDF Pembahasan Tryout</b> + sync lintas HP/laptop.<br>' +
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
      if (window.scrollY <= 0 && e.touches.length === 1) {
        startY = e.touches[0].clientY;
        pulling = true;
      }
    }, { passive: true });
    window.addEventListener("touchmove", function (e) {
      if (!pulling) return;
      var dy = e.touches[0].clientY - startY;
      if (dy > 95 && window.scrollY <= 0) ind.classList.add("show");
      else ind.classList.remove("show");
    }, { passive: true });
    window.addEventListener("touchend", function () {
      if (pulling && ind.classList.contains("show")) {
        ind.textContent = "Memuat ulang...";
        setTimeout(function () { location.reload(); }, 180);
      }
      pulling = false;
      ind.classList.remove("show");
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
