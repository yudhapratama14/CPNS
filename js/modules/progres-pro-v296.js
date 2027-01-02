/* ==========================================================================
   Saku CPNS — Pilar J: Eksklusif Progres Saya Rp10.000 (#91–#100) (v296)
   #91 Auto background cloud sync trigger
   #92 Custom Study Plan Generator
   #93 Cetak / PDF Pembahasan Tryout
   #94 Cheat-Sheet A4 per Bab
   #95 Perbandingan 2 Percobaan Tryout (Before vs After)
   #96 Backup 3 Versi Terakhir Progres (Rollback)
   #97 Ujian Khusus Soal Salah Lintas Bab & Tryout
   #98 Rapor Evaluasi Mingguan Siap Cetak
   #99 Early Access Badge & Preview
   #100 Profil Pejuang NIP Khusus (Target Instansi, Formasi & Countdown)
   ========================================================================== */
(function () {
  "use strict";

  function lsGet(k, fb) { try { var v = localStorage.getItem(k); return v === null ? fb : v; } catch (e) { return fb; } }
  function lsSet(k, v) { try { localStorage.setItem(k, String(v)); } catch (e) {} }
  function lsJson(k, fb) { try { var v = lsGet(k, null); return v ? JSON.parse(v) : fb; } catch (e) { return fb; } }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }
  function isPro() {
    try { return (typeof window.__pdKode === "function" && !!window.__pdKode()) || !!lsGet("pd-kode", ""); }
    catch (e) { return false; }
  }
  function openActivate() {
    if (typeof window.__pdOpen === "function") { window.__pdOpen(); return; }
    var b = document.getElementById("pdBtn") || document.querySelector("[data-pd]");
    if (b) b.click();
  }

  /* ---- #91: Background Auto-Sync & #96: Auto-Snapshot (Max 2 Compact Versions, anti-bengkak) ---- */
  function compactHistForSnap(histRaw) {
    if (!histRaw || histRaw.length <= 25000) return histRaw || "[]";
    try {
      var arr = JSON.parse(histRaw);
      if (!Array.isArray(arr)) return "[]";
      return JSON.stringify(arr.slice(0, 15).map(function (r) {
        return r && typeof r === "object"
          ? { t: r.t, p: r.p, twk: r.twk, tiu: r.tiu, tkp: r.tkp, tot: r.tot, l: r.l, m: r.m }
          : r;
      }));
    } catch (e) { return "[]"; }
  }
  function saveSnapshot(reason) {
    try {
      var pr = lsGet("skd-progress", "{}");
      var hist = compactHistForSnap(lsGet("arena-hist", "[]"));
      var drill = lsGet("skd-drill-hist", "[]");
      var snaps = lsJson("skd-pro-snapshots", []);
      if (!Array.isArray(snaps)) snaps = [];
      var sig = pr.length + ":" + hist.length + ":" + drill.length;
      if (snaps[0] && snaps[0].sig === sig) return;
      snaps.unshift({ t: Date.now(), reason: reason || "Auto-backup", sig: sig, pr: pr, hist: hist, drill: drill });
      if (snaps.length > 2) snaps = snaps.slice(0, 2);
      var out = JSON.stringify(snaps);
      if (out.length > 100000) out = JSON.stringify(snaps.slice(0, 1));
      lsSet("skd-pro-snapshots", out);
    } catch (e) {}
  }

  var bgSyncT = 0;
  window.addEventListener("skd-pd-change", function () {
    saveSnapshot("Perubahan progres");
    if (!isPro() || navigator.onLine === false) return;
    clearTimeout(bgSyncT);
    bgSyncT = setTimeout(function () {
      lsSet("pd-last-sync", String(Date.now()));
      if (typeof window.__pdAutoSync === "function") {
        try { window.__pdAutoSync(); } catch (e) {}
      }
    }, 4000);
  });

  /* ---- Helper: Open Clean Printable A4 Window ---- */
  function printA4(title, bodyHtml) {
    var w = window.open("", "_blank", "width=840,height=920");
    if (!w) { window.print(); return; }
    w.document.write(
      '<!doctype html><html lang="id"><head><meta charset="utf-8"><title>' + esc(title) + '</title>' +
      '<style>body{font-family:system-ui,-apple-system,sans-serif;max-width:760px;margin:20px auto;padding:0 16px;color:#111827;line-height:1.55;font-size:13px}' +
      'h1{font-size:18px;margin:0 0 4px;color:#102C52}h2{font-size:14.5px;margin:16px 0 6px;color:#102C52;border-bottom:1px solid #E2E8F0;padding-bottom:4px}' +
      '.meta{font-size:12px;color:#475569;margin-bottom:14px}table{width:100%;border-collapse:collapse;margin:8px 0;font-size:12.5px}' +
      'th,td{border:1px solid #CBD5E1;padding:6px 8px;text-align:left;vertical-align:top}th{background:#F1F5F9}' +
      '.card{border:1px solid #CBD5E1;border-radius:8px;padding:10px 12px;margin:8px 0;break-inside:avoid}' +
      '@media print{.nopr{display:none}}</style></head><body>' +
      '<div class="nopr" style="margin-bottom:12px"><button onclick="window.print()" style="padding:8px 16px;background:#102C52;color:#fff;border:0;border-radius:8px;font-weight:700;cursor:pointer">Cetak / Simpan PDF (A4)</button></div>' +
      '<h1>' + esc(title) + '</h1><div class="meta">Saku CPNS · Dicetak ' + new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }) + '</div>' +
      bodyHtml + '</body></html>'
    );
    w.document.close();
  }

  /* ---- #97: Modal Ujian Khusus Soal Salah Lintas Bab & Buku Salah ---- */
  function openWrongDrill() {
    var pr = lsJson("skd-progress", {}) || {};
    var qzMap = typeof QZ !== "undefined" ? QZ : window.QZ;
    var pool = [];
    var seenQ = {};
    if (qzMap) {
      Object.keys(pr).forEach(function (k) {
        if (k.indexOf("qz|") === 0 && pr[k] !== "paham") {
          var p = k.split("|");
          var sid = p[1], idx = +p[2];
          if (Array.isArray(qzMap[sid]) && qzMap[sid][idx]) {
            var qObj = qzMap[sid][idx];
            if (qObj && Array.isArray(qObj.o) && qObj.o.length) {
              seenQ[String(qObj.q || "").slice(0, 120)] = 1;
              pool.push({ src: "pr", sid: sid, idx: idx, q: qObj });
            }
          }
        }
      });
    }
    var wb = lsJson("wrong-book", []);
    if (Array.isArray(wb)) {
      wb.forEach(function (w, wi) {
        if (!w || !Array.isArray(w.o) || !w.o.length) return;
        var key = String(w.q || "").slice(0, 120);
        if (seenQ[key]) return;
        seenQ[key] = 1;
        pool.push({ src: "wb", wbIdx: wi, sid: w.sid || w.g || "umum", q: w });
      });
    }
    var ov = document.getElementById("skdTkp45Ov");
    if (!ov) {
      ov = document.createElement("div");
      ov.id = "skdTkp45Ov";
      ov.setAttribute("role", "dialog");
      ov.setAttribute("aria-modal", "true");
      ov.innerHTML = '<div class="skd-tkp45-box" id="skdTkp45Box"></div>';
      ov.addEventListener("click", function (ev) { if (ev.target === ov) ov.hidden = true; });
      document.body.appendChild(ov);
    }
    var box = ov.querySelector("#skdTkp45Box");
    if (!pool.length) {
      box.innerHTML = '<div class="skd-tkp45-hd"><h3>Ujian Khusus Soal Salah</h3><button type="button" class="pgx-btn" id="wdX">Tutup</button></div>' +
        '<p style="font-size:14px;line-height:1.6">Belum ada soal yang tercatat salah. Mulai kerjakan Latihan Soal, Drilling, atau Tryout dulu, nanti semua soal salah otomatis terkumpul di sini.</p>';
      box.querySelector("#wdX").onclick = function () { ov.hidden = true; };
      ov.hidden = false;
      return;
    }
    var cur = 0, fixed = 0;
    function renderQ() {
      if (cur >= pool.length) {
        box.innerHTML = '<div class="skd-tkp45-hd"><h3>Drill Soal Salah Selesai</h3><button type="button" class="pgx-btn" id="wdX">Tutup</button></div>' +
          '<p style="font-size:14.5px">Lu berhasil menaklukkan <b>' + fixed + ' dari ' + pool.length + '</b> soal salah lintas bab!</p>';
        box.querySelector("#wdX").onclick = function () { ov.hidden = true; };
        return;
      }
      var it = pool[cur], q = it.q, L = ["A", "B", "C", "D", "E"];
      var ansIdx = typeof q.a === "number" ? q.a : (Array.isArray(q.s) ? q.s.indexOf(5) : 0);
      if (ansIdx < 0) ansIdx = 0;
      box.innerHTML =
        '<div class="skd-tkp45-hd"><h3>Ujian Khusus Soal Salah</h3><button type="button" class="pgx-btn" id="wdX">Tutup</button></div>' +
        '<div class="skd-tkp45-meta">Soal ' + (cur + 1) + ' dari ' + pool.length + ' · Bab: ' + esc(String(it.sid || "UMUM").toUpperCase()) + '</div>' +
        '<div class="skd-tkp45-q">' + q.q + '</div>' +
        '<div class="skd-tkp45-opts">' + q.o.map(function (o, j) {
          return '<button type="button" class="skd-tkp45-opt" data-j="' + j + '"><b>' + L[j] + '.</b> ' + o + '</button>';
        }).join("") + '</div>' +
        '<div class="skd-tkp45-fb" id="wdFb" hidden></div>' +
        '<div class="skd-tkp45-foot"><span></span><button type="button" class="pgx-btn pri" id="wdNx" hidden>Lanjut →</button></div>';
      box.querySelector("#wdX").onclick = function () { ov.hidden = true; };
      var locked = false;
      box.querySelectorAll(".skd-tkp45-opt").forEach(function (b) {
        b.onclick = function () {
          if (locked) return;
          locked = true;
          var pick = +b.dataset.j, ok = pick === ansIdx;
          if (ok) {
            fixed++;
            if (it.src === "pr") {
              pr["qz|" + it.sid + "|" + it.idx] = "paham";
              lsSet("skd-progress", JSON.stringify(pr));
            }
            try { window.dispatchEvent(new Event("skd-pd-change")); } catch (e) {}
          }
          box.querySelectorAll(".skd-tkp45-opt").forEach(function (x, j) {
            if (j === ansIdx) x.classList.add("is-5");
            else if (j === pick) x.classList.add("is-4");
          });
          var fb = box.querySelector("#wdFb");
          fb.hidden = false;
          fb.innerHTML = (ok ? "<b>✓ Tuntas!</b> Status soal ini naik jadi paham. " : "<b>Belum pas.</b> Kunci: " + L[ansIdx] + ". ") + (q.e || "");
          var nx = box.querySelector("#wdNx");
          nx.hidden = false;
          nx.onclick = function () { cur++; renderQ(); };
        };
      });
      if (typeof window.__skdFormatFracs === "function") setTimeout(window.__skdFormatFracs, 40);
    }
    ov.hidden = false;
    renderQ();
  }

  /* ---- #93: Cetak PDF Pembahasan Tryout on Arena Result ---- */
  function mountArenaPdfBtn() {
    var ar = document.getElementById("ar");
    if (!ar || ar.querySelector("#arT") || ar.querySelector("#skdArPdfBtn")) return;
    var revs = ar.querySelectorAll(".ar-rev");
    if (!revs.length) return;
    var host = ar.querySelector(".skd-rev-filters") || revs[0].parentElement;
    if (!host) return;
    var btn = document.createElement("button");
    btn.id = "skdArPdfBtn";
    btn.type = "button";
    btn.className = "skd-qz-pill";
    btn.textContent = isPro() ? "Unduh PDF Pembahasan" : "PDF Pembahasan (Progres Rp10rb)";
    btn.onclick = function () {
      if (!isPro()) { openActivate(); return; }
      var html = Array.prototype.slice.call(revs).map(function (r) {
        return '<div class="card">' + r.innerHTML + '</div>';
      }).join("");
      printA4("Pembahasan Tryout SKD Saku CPNS", html);
    };
    host.appendChild(btn);
  }

  /* ---- Mount All Pilar J Cards Inside #view-progres ---- */
  function mountProgresSuite() {
    var vp = document.getElementById("view-progres");
    if (!vp || !vp.classList.contains("is-active")) return;
    var pro = isPro();
    var bp = vp.querySelector("#bpPanel");
    var host = (bp && !bp.hidden && pro) ? bp : (vp.querySelector(".view-inner") || vp);
    if (!host) return;
    var wrap = vp.querySelector("#skdPilarJ");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.id = "skdPilarJ";
      wrap.className = "skd-pj-wrap";
      host.appendChild(wrap);
    } else if (wrap.parentElement !== host) {
      host.appendChild(wrap);
    }

    var hist = lsJson("arena-hist", []) || [];
    var snaps = lsJson("skd-pro-snapshots", []) || [];
    var stateSig = (pro ? "1" : "0") + "|" + (Array.isArray(hist) ? hist.length : 0) + "|" + (Array.isArray(snaps) ? snaps.length : 0);
    if (wrap.dataset.proState === stateSig && wrap.children.length > 0) return;
    wrap.dataset.proState = stateSig;

    if (!pro) {
      /* #16: Hindari kotak kunci duplikat jika #bpPanel .pg-lock sudah tampil di atas */
      if (vp.querySelector("#bpPanel .pg-lock")) {
        wrap.innerHTML = "";
        return;
      }
      wrap.innerHTML =
        '<div class="skd-pj-card">' +
          '<div class="skd-pj-hd"><h3>Progres Saya · Gratis vs Saku Pro</h3><span class="skd-pro-tag">Rp10.000 Permanen</span></div>' +
          '<p class="skd-pj-sub">Semua materi, latihan soal, drilling harian, tryout CAT 110 soal, dan pembahasan penuh tiap tryout <b>100% gratis</b>. Saku Pro (sekali bayar permanen, bukan langganan) hanya untuk fitur penyimpanan cloud, audio 25 bab, bank soal salah, dan analisis mendalam.</p>' +
          '<div class="skd-pj-cmp">' +
            '<div class="skd-pj-col is-free">' +
              '<div class="skd-pj-col-hd"><b>Pengguna Gratis</b><span>Rp0 · Selamanya</span></div>' +
              '<ul>' +
                '<li>✓ 25 bab materi TWK, TIU, TKP + stikman &amp; analogi</li>' +
                '<li>✓ Latihan Soal per Bab (sesi 10 soal) &amp; Drilling Harian</li>' +
                '<li>✓ Tryout CAT 110 Soal + <b>Pembahasan penuh tiap TO</b></li>' +
                '<li>✓ Glosarium 405+ istilah &amp; Mode Offline (PWA)</li>' +
              '</ul>' +
            '</div>' +
            '<div class="skd-pj-col is-pro">' +
              '<div class="skd-pj-col-hd"><b>Saku Pro (Progres Saya)</b><span>Rp10.000 · 1x Bayar</span></div>' +
              '<ul>' +
                '<li>★ Semua fitur Gratis di atas</li>' +
                '<li>★ <b>Cloud Sync</b> HP &harr; Laptop (Akun Google) + Backup 3 Versi</li>' +
                '<li>★ <b>Ringkasan Audio Tutor 25 Bab</b> (TWK, TIU, TKP)</li>' +
                '<li>★ <b>Bank Soal Salah (Buku Salah)</b> lintas latihan &amp; tryout</li>' +
                '<li>★ Radar Kelemahan, Prediksi Skor, Bandingkan 2 Tryout &amp; Download PDF</li>' +
              '</ul>' +
            '</div>' +
          '</div>' +
          '<div style="margin:0 0 12px;padding:10px 12px;border-radius:12px;background:rgba(16,185,129,0.1);border:1px solid rgba(16,185,129,0.3);font-size:12.5px;line-height:1.5"><b>Pembeli lama (termasuk harga Rp5.000)? Tidak perlu beli lagi!</b> Akun lamamu tetap aktif permanen gratis di sini.</div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:8px">' +
            '<button type="button" class="skd-pj-btn pri" id="skdPjUnlock">Aktifkan Progres Saya (Rp10.000)</button>' +
            '<button type="button" class="skd-pj-btn" id="skdPjRestore">Sudah Punya Kode / Beli Rp5k? Pulihkan Gratis →</button>' +
          '</div>' +
        '</div>';
      wrap.querySelector("#skdPjUnlock").onclick = openActivate;
      wrap.querySelector("#skdPjRestore").onclick = function () {
        openActivate();
        setTimeout(function () {
          var tab = document.querySelector('#pdOv .pd-tabs button[data-t="terima"]');
          if (tab) tab.click();
        }, 60);
      };
      return;
    }

    var prof = lsJson("skd-pg-prof", {}) || {};
    var plan = lsJson("skd-custom-plan", null);
    function calcDaysLeft(tglStr) {
      if (!tglStr || !/^\d{4}-\d{2}-\d{2}$/.test(tglStr)) return "";
      var pts = tglStr.split("-");
      var tgt = new Date(+pts[0], +pts[1] - 1, +pts[2], 12, 0, 0);
      var now = new Date();
      var todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0);
      var diff = Math.round((tgt.getTime() - todayMid.getTime()) / 86400000);
      if (isNaN(diff)) return "";
      return diff >= 0 ? ("H-" + diff + " menuju ujian") : "Ujian sudah lewat";
    }
    var daysLeft = calcDaysLeft(prof.tgl);

    var matKeys = typeof MATERI !== "undefined" ? Object.keys(MATERI).filter(function (k) { return k.indexOf("__") !== 0; }) : [];

    wrap.innerHTML =
      /* #100 & #99: Profil Pejuang NIP + Early Access */
      '<div class="skd-pj-card">' +
        '<div class="skd-pj-hd"><h3>Profil Pejuang NIP &amp; Akses Awal</h3><span class="skd-pro-tag" id="pjEarlyTag">Early Access Aktif' + (daysLeft ? " · " + esc(daysLeft) : "") + '</span></div>' +
        '<div class="skd-pj-grid2">' +
          '<label class="skd-pj-fld">Target Instansi<input type="text" id="pjInst" placeholder="Mis. Kemenkeu / Pemprov DKI" value="' + esc(prof.inst || "") + '"></label>' +
          '<label class="skd-pj-fld">Formasi Impian<input type="text" id="pjForm" placeholder="Mis. Analis Kebijakan" value="' + esc(prof.form || "") + '"></label>' +
          '<label class="skd-pj-fld">Target Skor SKD<input type="number" id="pjSkor" min="311" max="550" value="' + esc(prof.skor || 450) + '"></label>' +
          '<label class="skd-pj-fld">Perkiraan Tanggal Ujian<input type="date" id="pjTgl" value="' + esc(prof.tgl || "") + '"></label>' +
        '</div>' +
        '<div class="skd-pj-row"><button type="button" class="skd-pj-btn pri" id="pjSaveProf">Simpan Profil</button><span id="pjProfSt" style="font-size:12px;opacity:.8"></span></div>' +
      '</div>' +

      /* #92: Custom Study Plan Generator */
      '<div class="skd-pj-card">' +
        '<div class="skd-pj-hd"><h3>Generator Jadwal Belajar Otomatis</h3><span class="skd-pro-tag">Cloud Sync</span></div>' +
        '<div class="skd-pj-grid3">' +
          '<label class="skd-pj-fld">Sisa Hari<select id="pjDays"><option value="14">14 Hari (Kilat)</option><option value="30" selected>30 Hari (Ideal)</option><option value="60">60 Hari (Santai)</option></select></label>' +
          '<label class="skd-pj-fld">Jam / Hari<select id="pjHrs"><option value="1">1 jam/hari</option><option value="2" selected>2 jam/hari</option><option value="3">3 jam/hari</option></select></label>' +
          '<label class="skd-pj-fld">Fokus Utama<select id="pjFoc"><option value="all">Seimbang (TWK+TIU+TKP)</option><option value="tiu">Kebut TIU</option><option value="twk">Kebut TWK</option><option value="tkp">Kebut TKP</option></select></label>' +
        '</div>' +
        '<button type="button" class="skd-pj-btn pri" id="pjGenPlan">Buat Jadwal Otomatis</button>' +
        '<div class="skd-pj-plan" id="pjPlanOut"' + (plan ? "" : " hidden") + '></div>' +
      '</div>' +

      /* #95: Perbandingan 2 Percobaan Tryout */
      '<div class="skd-pj-card">' +
        '<div class="skd-pj-hd"><h3>Perbandingan 2 Percobaan Tryout (Before vs After)</h3></div>' +
        (hist.length >= 2
          ? '<div class="skd-pj-grid2"><label class="skd-pj-fld">Percobaan A (Awal)<select id="pjCmpA"></select></label><label class="skd-pj-fld">Percobaan B (Terbaru)<select id="pjCmpB"></select></label></div><div class="skd-pj-statbox" id="pjCmpOut"></div>'
          : '<p class="skd-pj-sub" style="margin:0">Kerjakan minimal 2 paket Tryout untuk melihat perbandingan kenaikan skor TWK, TIU, TKP secara berdampingan.</p>') +
      '</div>' +

      /* #94, #97, #98: Cheat-Sheet per Bab, Ujian Soal Salah, Rapor Mingguan */
      '<div class="skd-pj-card">' +
        '<div class="skd-pj-hd"><h3>Alat Evaluasi &amp; Cetak A4</h3></div>' +
        '<div class="skd-pj-row" style="margin-bottom:10px">' +
          '<button type="button" class="skd-pj-btn pri" id="pjWrongGo">Ujian Khusus Soal Salah</button>' +
          '<button type="button" class="skd-pj-btn" id="pjRaporBtn">Cetak Rapor Evaluasi Mingguan (A4)</button>' +
        '</div>' +
        '<div class="skd-pj-row">' +
          '<select id="pjCsBab" class="skd-pj-sel" aria-label="Pilih bab Cheat-Sheet">' +
            matKeys.map(function (k) { return '<option value="' + k + '">Cheat-Sheet Bab: ' + k.toUpperCase() + '</option>'; }).join("") +
          '</select>' +
          '<button type="button" class="skd-pj-btn" id="pjCsGo">Cetak Cheat-Sheet Bab (A4)</button>' +
        '</div>' +
      '</div>' +

      /* #96: Backup 3 Versi Terakhir (Rollback) */
      '<div class="skd-pj-card">' +
        '<div class="skd-pj-hd"><h3>Backup 3 Versi Terakhir (Rollback)</h3></div>' +
        '<div id="pjSnapList">' +
          (snaps.length
            ? snaps.map(function (s, idx) {
                var dt = new Date(s.t).toLocaleString("id-ID", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
                return '<div class="skd-pj-snap"><span><b>Versi ' + (idx + 1) + '</b> · ' + dt + ' (' + esc(s.reason) + ')</span><button type="button" class="skd-pj-btn" data-rb="' + idx + '">Pulihkan</button></div>';
              }).join("")
            : '<p class="skd-pj-sub" style="margin:0">Snapshot cadangan otomatis dibuat setiap kali progres lu berubah.</p>') +
        '</div>' +
      '</div>';

    // Bind #100 Save Profile
    wrap.querySelector("#pjSaveProf").onclick = function () {
      var next = {
        inst: wrap.querySelector("#pjInst").value.trim(),
        form: wrap.querySelector("#pjForm").value.trim(),
        skor: +wrap.querySelector("#pjSkor").value || 450,
        tgl: wrap.querySelector("#pjTgl").value
      };
      lsSet("skd-pg-prof", JSON.stringify(next));
      var et = wrap.querySelector("#pjEarlyTag");
      if (et) {
        var dl = calcDaysLeft(next.tgl);
        et.textContent = "Early Access Aktif" + (dl ? " · " + dl : "");
      }
      wrap.querySelector("#pjProfSt").textContent = "✓ Tersimpan & siap sinkron cloud";
      try { window.dispatchEvent(new Event("skd-pd-change")); } catch (e) {}
    };

    // Bind #92 Study Plan Generator
    function renderPlan(p) {
      var out = wrap.querySelector("#pjPlanOut");
      if (!p || !Array.isArray(p.items)) return;
      out.hidden = false;
      out.innerHTML = p.items.map(function (it, i) {
        return '<div class="skd-pj-pitem"><b>Hari ' + (i + 1) + ':</b> <span>' + esc(it) + '</span></div>';
      }).join("");
    }
    if (plan) renderPlan(plan);
    wrap.querySelector("#pjGenPlan").onclick = function () {
      var d = +wrap.querySelector("#pjDays").value || 30;
      var h = +wrap.querySelector("#pjHrs").value || 2;
      var f = wrap.querySelector("#pjFoc").value || "all";
      var tracks = {
        all: ["TWK Konsep + 15 soal", "TIU Berhitung/Deret + 15 soal", "TKP Pelayanan/Jejaring + 15 soal", "TIU Silogisme/Analitis + 15 soal", "TWK UUD/NKRI + 15 soal", "TKP TIK/Prof/Anti + 15 soal", "Simulasi 1 Paket Tryout + Evaluasi Salah"],
        tiu: ["TIU Pecahan & Aljabar + 20 soal", "TIU Deret & P vs Q + 20 soal", "TIU Silogisme & Analitis + 20 soal", "TIU Cerita & Tabel + 20 soal", "TIU Figural Matriks & Rotasi + 20 soal", "Review TWK + TKP 20 soal", "Simulasi 1 Paket Tryout + Evaluasi TIU"],
        twk: ["TWK Nasionalisme & Bela Negara + 20 soal", "TWK Integritas & Tipikor + 20 soal", "TWK Pancasila & 45 Butir + 20 soal", "TWK UUD 1945 & Lembaga + 20 soal", "TWK NKRI & Bhinneka + 20 soal", "TWK EYD V & Kata Baku + 20 soal", "Simulasi 1 Paket Tryout + Evaluasi TWK"],
        tkp: ["TKP Pelayanan Publik + Drill 4 vs 5", "TKP Jejaring Kerja + 20 soal", "TKP Sosial Budaya + 20 soal", "TKP TIK & AI + 20 soal", "TKP Profesionalisme & Dilema + 20 soal", "TKP Anti Radikalisme + 20 soal", "Simulasi 1 Paket Tryout + Evaluasi TKP"]
      };
      var seq = tracks[f] || tracks.all;
      var items = [];
      for (var i = 0; i < d; i++) items.push(seq[i % seq.length] + " (" + h + " jam)");
      var obj = { d: d, h: h, f: f, items: items };
      lsSet("skd-custom-plan", JSON.stringify(obj));
      renderPlan(obj);
      try { window.dispatchEvent(new Event("skd-pd-change")); } catch (e) {}
    };

    // Bind #95 Compare 2 Tryouts (cocokkan arena-hist dengan skd-skorlog agar TWK/TIU/TKP & nama paket akurat)
    if (hist.length >= 2) {
      var selA = wrap.querySelector("#pjCmpA"), selB = wrap.querySelector("#pjCmpB"), outC = wrap.querySelector("#pjCmpOut");
      var skorLogs = lsJson("skd-skorlog", []) || [];
      function resolveSubScores(x) {
        var pk = x.pk != null ? x.pk : (x.p != null ? x.p : x.paket);
        var nm = pk === "acak" ? "Paket Acak" : (pk != null ? ("Paket " + pk) : "Tryout");
        var sc = (x.sc && typeof x.sc === "object") ? x.sc : null;
        if (!sc && Array.isArray(skorLogs)) {
          var match = skorLogs.find(function (l) {
            return l && l.sc && ((x.t && l.t === x.t) || (x.t && String(l.pk) === String(pk) && Math.abs((l.t || 0) - x.t) < 60000));
          });
          if (match) sc = match.sc;
        }
        var w = sc ? (+sc.twk || 0) : (+x.twk || 0);
        var i = sc ? (+sc.tiu || 0) : (+x.tiu || 0);
        var k = sc ? (+sc.tkp || 0) : (+x.tkp || 0);
        var tot = typeof x.total === "number" ? x.total : (w + i + k);
        return { nm: nm, w: w, i: i, k: k, tot: tot, hasSub: !!(sc || x.twk || x.tiu || x.tkp) };
      }
      var resolved = hist.map(resolveSubScores);
      var opts = resolved.map(function (r, idx) {
        return '<option value="' + idx + '">#' + (hist.length - idx) + ' ' + esc(r.nm) + ' (Total ' + r.tot + ')</option>';
      }).join("");
      selA.innerHTML = opts; selB.innerHTML = opts;
      /* arena-hist menyimpan terbaru di index 0, terlama di index terakhir */
      selA.value = String(hist.length - 1);
      selB.value = "0";
      function drawCmp() {
        var a = resolved[+selA.value] || { w: 0, i: 0, k: 0, tot: 0 };
        var b = resolved[+selB.value] || { w: 0, i: 0, k: 0, tot: 0 };
        var row = function (lbl, va, vb) {
          var df = vb - va;
          var cls = df >= 0 ? "skd-pj-delta-up" : "skd-pj-delta-dn";
          return lbl + ": <b>" + va + " → " + vb + '</b> (<span class="' + cls + '">' + (df >= 0 ? "+" : "") + df + "</span>)";
        };
        outC.innerHTML =
          ((a.hasSub || b.hasSub) ? (row("TWK", a.w, b.w) + " · " + row("TIU", a.i, b.i) + " · " + row("TKP", a.k, b.k) + "<br>") : "") +
          row("Total Skor", a.tot, b.tot);
      }
      selA.onchange = drawCmp; selB.onchange = drawCmp;
      drawCmp();
    }

    // Bind #97 Wrong Drill
    wrap.querySelector("#pjWrongGo").onclick = openWrongDrill;

    // Bind #98 Weekly Report A4
    wrap.querySelector("#pjRaporBtn").onclick = function () {
      var pr = lsJson("skd-progress", {}) || {};
      var doneN = Object.keys(pr).filter(function (k) { return k.indexOf("qz|") === 0; }).length;
      var okN = Object.keys(pr).filter(function (k) { return k.indexOf("qz|") === 0 && pr[k] === "paham"; }).length;
      var acc = doneN ? Math.round((okN / doneN) * 100) : 0;
      var dh = lsJson("skd-drill-hist", []);
      var drAvg = (Array.isArray(dh) && dh.length) ? Math.round(dh.reduce(function (s, x) { return s + (+x.pct || 0); }, 0) / dh.length) : 0;
      var body =
        '<h2>Ringkasan Performa</h2>' +
        '<table><tr><th>Target Instansi</th><th>Formasi</th><th>Soal Latihan</th><th>Akurasi Latihan</th><th>Drilling Segar</th><th>Total Tryout</th></tr>' +
        '<tr><td>' + esc(prof.inst || "-") + '</td><td>' + esc(prof.form || "-") + '</td><td>' + doneN + ' soal</td><td>' + acc + '%</td><td>' + (Array.isArray(dh) ? dh.length : 0) + ' sesi (' + drAvg + '%)</td><td>' + hist.length + ' paket</td></tr></table>' +
        '<h2>Rekomendasi 3 Prioritas Minggu Depan</h2>' +
        '<ol><li>Habisi semua soal yang tercatat salah lewat fitur <b>Ujian Khusus Soal Salah</b>.</li>' +
        '<li>Kerjakan minimal 1 paket Tryout dalam <b>Mode CAT BKN Asli</b> dan evaluasi pembahasan per subtes.</li>' +
        '<li>Review ulang kartu <b>Inti 60 Detik</b> pada bab TWK UUD 1945, TIU Pecahan/Aljabar, dan TKP Skor 5 vs 4.</li></ol>';
      printA4("Rapor Evaluasi Belajar Mingguan · Saku CPNS", body);
    };

    // Bind #94 Cheat-Sheet per Bab A4
    wrap.querySelector("#pjCsGo").onclick = function () {
      var k = wrap.querySelector("#pjCsBab").value;
      var html = (typeof MATERI !== "undefined" && MATERI[k]) ? MATERI[k] : "<p>Materi tidak ditemukan.</p>";
      printA4("Cheat-Sheet Ringkas Bab " + k.toUpperCase() + " · Saku CPNS", html);
    };

    // Bind #96 Rollback Snapshot
    wrap.querySelectorAll("[data-rb]").forEach(function (b) {
      b.onclick = function () {
        var idx = +b.getAttribute("data-rb");
        var curSnaps = lsJson("skd-pro-snapshots", []);
        var pick = curSnaps[idx];
        if (!pick) return;
        lsSet("skd-progress", pick.pr);
        lsSet("arena-hist", pick.hist);
        if (pick.drill) lsSet("skd-drill-hist", pick.drill);
        try { window.dispatchEvent(new Event("skd-pd-change")); } catch (e) {}
        b.textContent = "✓ Dipulihkan";
      };
    });
  }

  var t = 0;
  function sched() {
    clearTimeout(t);
    t = setTimeout(function () {
      mountProgresSuite();
      mountArenaPdfBtn();
    }, 100);
  }

  function init() {
    sched();
    var vp = document.getElementById("view-progres");
    if (vp) new MutationObserver(sched).observe(vp, { attributes: true, attributeFilter: ["class"] });
    var ar = document.getElementById("ar");
    if (ar) new MutationObserver(sched).observe(ar, { childList: true });
    window.addEventListener("skd-pd-change", sched);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
