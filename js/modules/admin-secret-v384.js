/* ==========================================================================
   Saku CPNS v385 - Hidden Admin Console (Ctrl+Shift+A + PIN)
   - Nol tombol terlihat di UI publik; DOM baru dibuat saat admin membuka panel.
   - 4 Tab: Sistem (kesehatan & traffic), Donate Terakhir, Saran Terakhir, QA & Data.
   ========================================================================== */
(function () {
  "use strict";

  var DEFAULT_HASH = "90be05b59e2efef6c61670fb672cb03e9da8772e0f09a2ad879ae8828356177b";
  var PIN_KEY = "skd-adm-pin-hash";
  var SESS_KEY = "skd-adm-sess";
  var LINKS_KEY = "skd-adm-links";
  var SIM_BAK_KEY = "skd-adm-sim-bak";
  var ADM_KEY_LS = "skd-adm-backend-key";

  var tab = "sys";
  var donQuery = "";
  var sarFilter = "all";
  var sarSel = {};
  var sarShowPrev = false;

  var state = {
    sysLoading: false,
    sysLoaded: false,
    apiOk: null,
    apiMs: null,
    online: null,
    proCount: null,
    cacheInfo: null,
    donLoading: false,
    donLoaded: false,
    donErr: "",
    donList: [],
    donFromAdmin: false,
    donStat: null,
    sarLoading: false,
    sarLoaded: false,
    sarErr: "",
    sarList: [],
    sarStat: null
  };

  function lsGet(k, fb) { try { var v = localStorage.getItem(k); return v === null ? fb : v; } catch (e) { return fb; } }
  function lsSet(k, v) { try { localStorage.setItem(k, String(v)); } catch (e) {} }
  function lsDel(k) { try { localStorage.removeItem(k); } catch (e) {} }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }
  function notify(msg) {
    if (typeof window.__skdToast === "function") window.__skdToast(msg, 3600);
  }
  function fmtNum(n) {
    var x = Number(n);
    if (!isFinite(x)) return "-";
    try { return x.toLocaleString("id-ID"); } catch (e) { return String(x); }
  }
  function fmtRp(n) {
    var x = Number(n);
    if (!isFinite(x) || x <= 0) return "-";
    return "Rp" + fmtNum(x);
  }
  function relTime(ms) {
    if (!ms || !isFinite(ms)) return "-";
    var diff = Math.max(0, Math.floor((Date.now() - ms) / 1000));
    if (diff < 60) return "baru saja";
    if (diff < 3600) return Math.floor(diff / 60) + " mnt lalu";
    if (diff < 86400) return Math.floor(diff / 3600) + " jam lalu";
    var d = Math.floor(diff / 86400);
    if (d < 30) return d + " hari lalu";
    return Math.floor(d / 30) + " bln lalu";
  }
  function fmtDate(ms) {
    if (!ms || !isFinite(ms)) return "";
    try {
      return new Date(ms).toLocaleString("id-ID", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
    } catch (e) { return ""; }
  }
  function tierInfo(v) {
    var n = Number(v) || 0;
    if (n >= 4) return { label: "50rb+ Leader", cls: "t4" };
    if (n === 3) return { label: "25rb+", cls: "t3" };
    if (n === 2) return { label: "20rb+", cls: "t2" };
    if (n === 1) return { label: "10rb+", cls: "t1" };
    return { label: "<10rb", cls: "t0" };
  }
  function katLabel(k) {
    var m = { "bug": "Bug", "soal-salah": "Soal Salah", "materi-keliru": "Materi Keliru", "saran": "Saran", "lainnya": "Lainnya" };
    return m[String(k || "").toLowerCase()] || String(k || "Saran");
  }
  function sarKey(x, idx) {
    return String(x.t || 0) + "|" + String(x.pesan || "").slice(0, 40) + "|" + (idx != null ? idx : "");
  }
  function getSelectedSaran() {
    var list = state.sarList || [];
    var out = [];
    for (var i = 0; i < list.length; i++) {
      if (sarSel[sarKey(list[i], i)]) out.push(list[i]);
    }
    return out;
  }
  function buildFixPrompt(items) {
    var ver = (window.__skdDiag && typeof window.__skdDiag.getVersion === "function") ? window.__skdDiag.getVersion() : "Saku CPNS";
    var tgl = new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
    var order = ["bug", "soal-salah", "materi-keliru", "saran", "lainnya"];
    var groups = {};
    items.forEach(function (x) {
      var k = String(x.kat || "lainnya").toLowerCase();
      if (order.indexOf(k) < 0) k = "lainnya";
      if (!groups[k]) groups[k] = [];
      groups[k].push(x);
    });
    var lines = [
      "Tolong kerjakan daftar laporan/saran pengguna Saku CPNS berikut sampai tuntas dan zero-bug.",
      "Konteks: " + ver + " · Tanggal: " + tgl + " · Total dipilih: " + items.length + " item.",
      ""
    ];
    var num = 1;
    order.forEach(function (k) {
      var arr = groups[k];
      if (!arr || !arr.length) return;
      lines.push("## " + katLabel(k) + " (" + arr.length + ")");
      arr.forEach(function (x) {
        var meta = [];
        if (x.hal) meta.push("Halaman: " + x.hal);
        if (x.nama) meta.push("Dari: " + x.nama);
        if (x.t) meta.push("Waktu: " + fmtDate(x.t));
        lines.push(num + ". " + String(x.pesan || "").replace(/\s+/g, " ").trim());
        if (meta.length) lines.push("   [" + meta.join(" · ") + "]");
        num++;
      });
      lines.push("");
    });
    lines.push("## Instruksi Pengerjaan:");
    lines.push("1. Investigasi akar masalah setiap poin di atas pada codebase Saku CPNS dan perbaiki secara tuntas.");
    lines.push("2. Jika menyangkut UI/UX, pastikan rapi di desktop, mobile (390px), dan dark mode, serta hindari gaya AI-slop.");
    lines.push("3. Jika menyangkut soal/materi, cek juga soal serupa agar konsisten dan akurat.");
    lines.push("4. Setelah semua selesai, bump versi (node scripts/bump.js), jalankan npm run verify sampai 100% lulus tanpa error, lalu commit & push ke main (jangan commit folder backend/).");
    return lines.join("\n");
  }
  function downloadTextFile(filename, content) {
    var blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { try { URL.revokeObjectURL(a.href); } catch (e) {} }, 2000);
  }
  function printPromptPdf(content) {
    var w = window.open("", "_blank", "width=820,height=720");
    if (!w) { notify("Pop-up diblokir browser. Pakai tombol Download .txt atau Salin Prompt."); return; }
    w.document.write(
      '<!doctype html><html><head><meta charset="utf-8"><title>Prompt Perbaikan Saku CPNS</title>' +
      '<style>body{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;padding:28px;color:#0F172A;line-height:1.55;font-size:13px;white-space:pre-wrap;word-break:break-word}@media print{body{padding:10px}}</style>' +
      '</head><body>' + esc(content) + '</body></html>'
    );
    w.document.close();
    setTimeout(function () { try { w.focus(); w.print(); } catch (e) {} }, 250);
  }

  async function sha256(str) {
    var buf = new TextEncoder().encode("saku-adm:" + String(str || "").trim());
    var hashBuf = await crypto.subtle.digest("SHA-256", buf);
    return Array.from(new Uint8Array(hashBuf)).map(function (b) {
      return b.toString(16).padStart(2, "0");
    }).join("");
  }

  function isAuthed() {
    try { return (+sessionStorage.getItem(SESS_KEY) || 0) > Date.now(); }
    catch (e) { return false; }
  }
  function setAuthed(on) {
    try {
      if (on) sessionStorage.setItem(SESS_KEY, String(Date.now() + 30 * 60 * 1000));
      else sessionStorage.removeItem(SESS_KEY);
    } catch (e) {}
  }

  function getLocalStats() {
    var qzMap = typeof QZ !== "undefined" ? QZ : window.QZ;
    var matMap = typeof MATERI !== "undefined" ? MATERI : window.MATERI;
    var qN = 0, mN = 0, lsBytes = 0;
    if (qzMap) Object.keys(qzMap).forEach(function (k) { if (Array.isArray(qzMap[k])) qN += qzMap[k].length; });
    if (matMap) mN = Object.keys(matMap).filter(function (k) { return k.indexOf("__") !== 0; }).length;
    var topKeys = [];
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k) continue;
        var b = (k.length + (localStorage.getItem(k) || "").length) * 2;
        lsBytes += b;
        topKeys.push({ k: k, kb: b / 1024 });
      }
      topKeys.sort(function (a, b) { return b.kb - a.kb; });
    } catch (e) {}
    var kb = lsBytes / 1024;
    var pct = Math.min(100, Math.round((kb / 1800) * 100));
    var pro = !!(window.__skdPro ? window.__skdPro.isPro() : lsGet("pd-kode", ""));
    var simOn = lsGet("pd-kode", "") === "ADMPRO99";
    var tier = document.documentElement.getAttribute("data-perf-tier") || "-";
    var lite = document.documentElement.classList.contains("skd-lite");
    var swOn = "serviceWorker" in navigator && !!navigator.serviceWorker.controller;
    var errs = (window.__skdDiag && typeof window.__skdDiag.getErrors === "function") ? window.__skdDiag.getErrors() : [];
    var ver = (window.__skdDiag && typeof window.__skdDiag.getVersion === "function") ? window.__skdDiag.getVersion() : "-";

    var dcl = "-", loadMs = "-", fcp = "-";
    try {
      var nav = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
      if (nav) {
        if (nav.domContentLoadedEventEnd > 0) dcl = Math.round(nav.domContentLoadedEventEnd) + " ms";
        if (nav.loadEventEnd > 0) loadMs = Math.round(nav.loadEventEnd) + " ms";
      }
      var paints = performance.getEntriesByType && performance.getEntriesByType("paint");
      if (paints) {
        for (var j = 0; j < paints.length; j++) {
          if (paints[j].name === "first-contentful-paint") fcp = Math.round(paints[j].startTime) + " ms";
        }
      }
    } catch (e) {}

    return {
      qN: qN, mN: mN, kb: kb.toFixed(1), pct: pct, topKeys: topKeys.slice(0, 3),
      pro: pro, simOn: simOn, tier: tier, lite: lite,
      swOn: swOn, errs: errs, ver: ver,
      dcl: dcl, loadMs: loadMs, fcp: fcp,
      onlineNet: navigator.onLine !== false
    };
  }

  function getLinks() {
    try {
      var o = JSON.parse(lsGet(LINKS_KEY, "{}"));
      return (o && typeof o === "object") ? o : {};
    } catch (e) { return {}; }
  }

  function fetchJson(url, opts, ms) {
    var ctl = typeof AbortController === "function" ? new AbortController() : null;
    var timer = ctl ? setTimeout(function () { ctl.abort(); }, ms || 12000) : null;
    var o = Object.assign({ cache: "no-store" }, opts || {});
    if (ctl) o.signal = ctl.signal;
    return fetch(url, o).then(function (r) {
      if (timer) clearTimeout(timer);
      return r.json();
    }, function (e) {
      if (timer) clearTimeout(timer);
      throw e;
    });
  }

  function loadSystemData(ov, force) {
    if (state.sysLoading || (state.sysLoaded && !force)) return;
    state.sysLoading = true;
    renderPanel(ov);

    var ep = window.SAKU_ENDPOINT;
    var tasks = [];

    if ("caches" in window) {
      tasks.push(
        caches.keys().then(function (keys) {
          return Promise.all(keys.map(function (k) {
            return caches.open(k).then(function (c) { return c.keys(); }).then(function (reqs) { return reqs.length; });
          })).then(function (counts) {
            var sum = counts.reduce(function (a, b) { return a + b; }, 0);
            state.cacheInfo = { caches: keys.length, items: sum, latest: keys[keys.length - 1] || "-" };
          });
        }).catch(function () { state.cacheInfo = null; })
      );
    }

    if (ep) {
      var t0 = performance.now();
      tasks.push(
        fetchJson(ep + "?a=online", null, 12000).then(function (j) {
          state.apiMs = Math.round(performance.now() - t0);
          state.apiOk = !!(j && j.ok);
          if (j && j.ok) state.online = j;
        }).catch(function () {
          state.apiOk = false;
          state.apiMs = null;
        })
      );
      tasks.push(
        fetchJson(ep + "?a=jumlah", null, 12000).then(function (j) {
          if (j && j.ok && j.jumlah != null) state.proCount = j.jumlah;
        }).catch(function () {})
      );
    }

    Promise.all(tasks).then(function () {
      state.sysLoading = false;
      state.sysLoaded = true;
      renderPanel(ov);
    });
  }

  function loadAdminBundle(ov, force) {
    var key = lsGet(ADM_KEY_LS, "").trim();
    var ep = window.SAKU_ENDPOINT;
    if (!key || !ep) return Promise.resolve(false);
    if (state.sarLoading && !force) return Promise.resolve(false);
    state.sarLoading = true;
    state.sarErr = "";
    renderPanel(ov);

    return fetchJson(ep, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ a: "admin_ringkasan", k: key })
    }, 15000).then(function (j) {
      state.sarLoading = false;
      if (j && j.ok && Array.isArray(j.saran)) {
        state.sarLoaded = true;
        state.sarList = j.saran;
        state.sarStat = j.saranStat || null;
        if (Array.isArray(j.traktir)) {
          state.donLoading = false;
          state.donLoaded = true;
          state.donFromAdmin = true;
          state.donList = j.traktir.map(function (x) {
            return { n: x.nama, p: x.pesan, t: x.t, v: x.tier, nominal: x.nominal, status: x.status };
          });
          state.donStat = j.traktirStat || null;
        }
        renderPanel(ov);
        return true;
      }
      state.sarLoaded = true;
      state.sarErr = (j && j.err) || "Endpoint admin_ringkasan belum aktif di Apps Script (atau Admin Key salah).";
      renderPanel(ov);
      return false;
    }).catch(function (e) {
      state.sarLoading = false;
      state.sarLoaded = true;
      state.sarErr = "Gagal menghubungi server: " + ((e && e.message) || "timeout");
      renderPanel(ov);
      return false;
    });
  }

  function loadDonors(ov, force) {
    if (state.donLoading || (state.donLoaded && !force)) return;
    var key = lsGet(ADM_KEY_LS, "").trim();
    var ep = window.SAKU_ENDPOINT;
    if (!ep) { state.donErr = "SAKU_ENDPOINT tidak ditemukan."; renderPanel(ov); return; }

    state.donLoading = true;
    state.donErr = "";
    renderPanel(ov);

    var runPublic = function () {
      fetchJson(ep, null, 12000).then(function (j) {
        state.donLoading = false;
        state.donLoaded = true;
        if (j && j.ok && Array.isArray(j.list)) {
          state.donFromAdmin = false;
          state.donList = j.list;
          state.donStat = null;
        } else {
          state.donErr = "Format data donatur tidak sesuai.";
        }
        renderPanel(ov);
      }).catch(function (e) {
        state.donLoading = false;
        state.donLoaded = true;
        state.donErr = "Gagal mengambil data donatur: " + ((e && e.message) || "offline");
        renderPanel(ov);
      });
    };

    if (key) {
      loadAdminBundle(ov, force).then(function (ok) {
        if (!ok) {
          runPublic();
        } else if (state.donLoading) {
          state.donLoading = false;
          renderPanel(ov);
        }
      });
    } else {
      runPublic();
    }
  }

  function closeModal() {
    var ov = document.getElementById("skdAdmOv");
    if (ov) ov.hidden = true;
    if (typeof window.__skdSyncModalLock === "function") window.__skdSyncModalLock();
    else document.documentElement.classList.remove("skd-modal-lock");
  }

  function renderSystemTab(st) {
    var healthCls = "ok", healthTxt = "Sistem Sehat";
    if (st.errs.length > 0 || state.apiOk === false || st.pct >= 90) {
      healthCls = "bad";
      healthTxt = st.errs.length > 0 ? (st.errs.length + " Error Lokal") : (state.apiOk === false ? "API Bermasalah" : "Storage Penuh");
    } else if (!st.swOn || (state.apiMs && state.apiMs > 3000) || st.pct >= 70) {
      healthCls = "warn";
      healthTxt = "Perlu Cek";
    }

    var on = state.online;
    var perHtml = "";
    if (on && on.per && typeof on.per === "object") {
      var ks = Object.keys(on.per);
      if (ks.length) {
        perHtml = '<div class="adm-pills">' + ks.map(function (k) {
          return '<span class="adm-pill">' + esc(k) + ': <b>' + esc(on.per[k]) + '</b></span>';
        }).join("") + '</div>';
      }
    }

    var meterCls = st.pct >= 90 ? "bad" : (st.pct >= 70 ? "warn" : "ok");
    var cacheStr = state.cacheInfo
      ? (state.cacheInfo.caches + " cache · " + state.cacheInfo.items + " file")
      : (st.swOn ? "Aktif" : "Belum aktif");

    var errHtml = st.errs.length
      ? '<div class="adm-err-list">' + st.errs.map(function (e, idx) {
          return '<div class="adm-err-item"><span>#' + (idx + 1) + '</span>' + esc(e) + '</div>';
        }).join("") + '</div>'
      : '<div class="adm-ok-bar">0 error runtime lokal terdeteksi di sesi ini.</div>';

    return (
      '<div class="adm-bar">' +
        '<span class="adm-health is-' + healthCls + '">' + esc(healthTxt) + '</span>' +
        '<span class="adm-ver">' + esc(st.ver) + '</span>' +
        '<button type="button" class="adm-btn sm" id="admRefSys"' + (state.sysLoading ? " disabled" : "") + '>' + (state.sysLoading ? "Memuat..." : "Refresh") + '</button>' +
      '</div>' +

      '<div class="adm-sec">' +
        '<h4>Traffic &amp; Backend Live</h4>' +
        '<div class="adm-grid four">' +
          '<div class="adm-stat"><small>Online Sekarang</small><b>' + (on ? fmtNum(on.online) : (state.sysLoading ? "..." : "-")) + '</b></div>' +
          '<div class="adm-stat"><small>Pengunjung Hari Ini</small><b>' + (on ? fmtNum(on.hariIni) : (state.sysLoading ? "..." : "-")) + '</b></div>' +
          '<div class="adm-stat"><small>Total Pengunjung</small><b>' + (on ? fmtNum(on.total) : (state.sysLoading ? "..." : "-")) + '</b></div>' +
          '<div class="adm-stat"><small>Pengguna Progres</small><b>' + (state.proCount != null ? fmtNum(state.proCount) : (state.sysLoading ? "..." : "-")) + '</b></div>' +
        '</div>' +
        perHtml +
        '<div class="adm-grid" style="margin-top:8px">' +
          '<div class="adm-stat"><small>Status &amp; Latensi API</small><b>' + (state.apiOk === true ? ("OK · " + state.apiMs + " ms") : (state.apiOk === false ? "Offline / Gagal" : "Menguji...")) + '</b></div>' +
          '<div class="adm-stat"><small>Bank Konten &amp; Audio</small><b>' + st.mN + ' bab · ' + st.qN + ' soal · 25 MP3</b></div>' +
        '</div>' +
      '</div>' +

      '<div class="adm-sec">' +
        '<h4>Performa &amp; Penyimpanan Perangkat</h4>' +
        '<div class="adm-grid four">' +
          '<div class="adm-stat"><small>FCP</small><b>' + esc(st.fcp) + '</b></div>' +
          '<div class="adm-stat"><small>DOM Ready</small><b>' + esc(st.dcl) + '</b></div>' +
          '<div class="adm-stat"><small>Full Load</small><b>' + esc(st.loadMs) + '</b></div>' +
          '<div class="adm-stat"><small>Tier · Mode Ringan</small><b>' + esc(st.tier) + ' · ' + (st.lite ? "ON" : "OFF") + '</b></div>' +
        '</div>' +
        '<div class="adm-meter-box">' +
          '<div class="adm-meter-top"><span>LocalStorage: <b>' + st.kb + ' KB</b> / 1.800 KB (' + st.pct + '%)</span><span>SW: <b>' + esc(cacheStr) + '</b></span></div>' +
          '<div class="adm-meter"><i class="is-' + meterCls + '" style="width:' + st.pct + '%"></i></div>' +
          '<div class="adm-meter-top" style="margin-top:8px;font-size:11.5px;opacity:.85;flex-wrap:wrap;gap:6px">' +
            '<span>Terbesar: ' + (st.topKeys && st.topKeys.length ? st.topKeys.map(function (x) { return '<code>' + esc(x.k) + '</code> (' + x.kb.toFixed(0) + ' KB)'; }).join(", ") : "-") + '</span>' +
            '<button type="button" class="adm-btn sm" id="admCleanLs">Bersihkan Cache</button>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="adm-sec">' +
        '<div class="adm-sec-hd"><h4>Log Error Lokal</h4><div class="adm-acts">' +
          '<button type="button" class="adm-btn sm" id="admCopyDiag">Salin Diagnostik</button>' +
          (st.errs.length ? '<button type="button" class="adm-btn sm" id="admClrErr">Bersihkan</button>' : '') +
        '</div></div>' +
        errHtml +
      '</div>'
    );
  }

  function renderDonateTab() {
    var list = state.donList || [];
    var q = donQuery.trim().toLowerCase();
    var filtered = q ? list.filter(function (x) {
      return String(x.n || "").toLowerCase().indexOf(q) > -1 || String(x.p || "").toLowerCase().indexOf(q) > -1;
    }) : list;

    var leaderN = 0, midN = 0;
    list.forEach(function (x) {
      var v = Number(x.v) || 0;
      if (v >= 4) leaderN++;
      else if (v >= 2) midN++;
    });
    var latestRel = list.length && list[0].t ? relTime(list[0].t) : "-";

    var statsHtml = state.donFromAdmin && state.donStat
      ? '<div class="adm-grid four">' +
          '<div class="adm-stat"><small>Approved</small><b>' + fmtNum(state.donStat.approved) + '</b></div>' +
          '<div class="adm-stat"><small>Pending Cek</small><b>' + fmtNum(state.donStat.pending) + '</b></div>' +
          '<div class="adm-stat"><small>Total Nominal</small><b>' + fmtRp(state.donStat.totalNominal) + '</b></div>' +
          '<div class="adm-stat"><small>Terakhir Masuk</small><b>' + esc(latestRel) + '</b></div>' +
        '</div>'
      : '<div class="adm-grid four">' +
          '<div class="adm-stat"><small>Donatur Tampil</small><b>' + fmtNum(list.length) + '</b></div>' +
          '<div class="adm-stat"><small>The Leader (50rb+)</small><b>' + fmtNum(leaderN) + '</b></div>' +
          '<div class="adm-stat"><small>Tier 20rb - 49rb</small><b>' + fmtNum(midN) + '</b></div>' +
          '<div class="adm-stat"><small>Terakhir Masuk</small><b>' + esc(latestRel) + '</b></div>' +
        '</div>';

    var rowsHtml = "";
    if ((state.donLoading || !state.donLoaded) && !list.length) {
      rowsHtml = '<div class="adm-empty">Mengambil daftar donatur terbaru...</div>';
    } else if (state.donErr && !list.length) {
      rowsHtml = '<div class="adm-err">' + esc(state.donErr) + '</div>';
    } else if (!filtered.length) {
      rowsHtml = '<div class="adm-empty">Tidak ada donatur yang cocok.</div>';
    } else {
      rowsHtml = '<div class="adm-list">' + filtered.slice(0, 500).map(function (x) {
        var ti = tierInfo(x.v);
        var badge = (state.donFromAdmin && x.nominal)
          ? '<span class="adm-badge ' + ti.cls + '">' + esc(fmtRp(x.nominal)) + '</span>'
          : '<span class="adm-badge ' + ti.cls + '">' + esc(ti.label) + '</span>';
        var stBadge = (state.donFromAdmin && x.status && x.status !== "approved")
          ? '<span class="adm-badge pend">' + esc(x.status) + '</span>'
          : "";
        return (
          '<div class="adm-row">' +
            '<div class="adm-row-top">' +
              '<div class="adm-row-name"><b>' + esc(x.n || "Anonim") + '</b>' + badge + stBadge + '</div>' +
              '<span class="adm-row-time" title="' + esc(fmtDate(x.t)) + '">' + esc(relTime(x.t)) + '</span>' +
            '</div>' +
            (x.p ? '<p class="adm-row-msg">' + esc(x.p) + '</p>' : '') +
          '</div>'
        );
      }).join("") + '</div>';
    }

    return (
      statsHtml +
      '<div class="adm-toolbar">' +
        '<input type="search" id="admDonSearch" placeholder="Cari nama atau pesan donatur..." value="' + esc(donQuery) + '">' +
        '<button type="button" class="adm-btn sm" id="admRefDon"' + (state.donLoading ? " disabled" : "") + '>' + (state.donLoading ? "Memuat..." : "Refresh") + '</button>' +
      '</div>' +
      '<div id="admDonListWrap">' + rowsHtml + '</div>' +
      (!state.donFromAdmin ? '<p class="adm-note">Menampilkan maks 100 donatur approved terbaru. Isi Admin Key di tab Saran untuk melihat nominal asli &amp; status pending.</p>' : '')
    );
  }

  function renderSaranTab() {
    var key = lsGet(ADM_KEY_LS, "").trim();
    var lk = getLinks();

    if (!key || state.sarErr) {
      return (
        '<div class="adm-setup">' +
          '<h4>Hubungkan Ringkasan Saran Terakhir</h4>' +
          '<p class="adm-sub">Sheet <b>Saran</b> bersifat privat di backend. Untuk membaca 50 saran terbaru langsung di sini:</p>' +
          '<ol class="adm-ol">' +
            '<li>Deploy versi terbaru <code>backend/Code.gs</code> (sudah ditambah fungsi <code>adminRingkasan_</code>) di Google Apps Script.</li>' +
            '<li>Di Apps Script buka <b>Project Settings &gt; Script Properties</b>, tambah property <code>ADMIN_KEY</code> dengan kode rahasia bebas.</li>' +
            '<li>Masukkan <code>ADMIN_KEY</code> yang sama di bawah (hanya tersimpan lokal di browser ini).</li>' +
          '</ol>' +
          '<div class="adm-pin-form" style="margin-top:10px">' +
            '<input type="password" id="admKeyIn" placeholder="Masukkan ADMIN_KEY..." value="' + esc(key) + '" autocomplete="off">' +
            '<button type="button" class="adm-btn pri" id="admSaveKey">Simpan &amp; Muat</button>' +
          '</div>' +
          (state.sarErr ? '<p class="adm-err">' + esc(state.sarErr) + '</p>' : '') +
          '<div class="adm-acts" style="margin-top:10px">' +
            (lk.sheet ? '<a class="adm-btn sm" href="' + esc(lk.sheet) + '" target="_blank" rel="noopener noreferrer">Buka Google Sheet</a>' : '') +
            (lk.gas ? '<a class="adm-btn sm" href="' + esc(lk.gas) + '" target="_blank" rel="noopener noreferrer">Buka Apps Script</a>' : '') +
            (key ? '<button type="button" class="adm-btn sm" id="admDelKey">Hapus Key Lokal</button>' : '') +
          '</div>' +
        '</div>'
      );
    }

    if ((state.sarLoading || !state.sarLoaded) && !state.sarList.length) {
      return '<div class="adm-empty">Mengambil rangkuman saran terbaru...</div>';
    }

    var ss = state.sarStat || { total: state.sarList.length, baru: 0, bug: 0, soalSalah: 0, materiKeliru: 0, saran: 0 };
    var list = state.sarList || [];
    var indexed = list.map(function (x, i) { return { item: x, key: sarKey(x, i) }; });
    var filtered = indexed.filter(function (o) {
      var x = o.item;
      if (sarFilter === "all") return true;
      if (sarFilter === "baru") return String(x.status || "").toLowerCase() === "baru";
      return String(x.kat || "").toLowerCase() === sarFilter;
    });

    var selItems = getSelectedSaran();
    var selCount = selItems.length;
    var allVisSelected = filtered.length > 0 && filtered.every(function (o) { return !!sarSel[o.key]; });

    var filters = [
      ["all", "Semua (" + list.length + ")"],
      ["baru", "Baru (" + ss.baru + ")"],
      ["bug", "Bug (" + ss.bug + ")"],
      ["soal-salah", "Soal (" + ss.soalSalah + ")"],
      ["materi-keliru", "Materi (" + ss.materiKeliru + ")"],
      ["saran", "Saran (" + ss.saran + ")"]
    ];

    var promptBar =
      '<div class="adm-pbar">' +
        '<div class="adm-pbar-l">' +
          '<button type="button" class="adm-btn sm" id="admSelAll">' + (allVisSelected ? "Batal Pilih" : "Pilih Semua") + '</button>' +
          (selCount ? '<button type="button" class="adm-btn sm" id="admSelClr">Reset (' + selCount + ')</button>' : '<span class="adm-pbar-hint">Centang saran untuk buat prompt</span>') +
        '</div>' +
        '<div class="adm-acts">' +
          '<button type="button" class="adm-btn sm pri" id="admCopyPrompt"' + (selCount ? "" : " disabled") + '>Salin Prompt</button>' +
          '<button type="button" class="adm-btn sm" id="admDlTxt"' + (selCount ? "" : " disabled") + '>.txt</button>' +
          '<button type="button" class="adm-btn sm" id="admDlPdf"' + (selCount ? "" : " disabled") + '>PDF</button>' +
          '<button type="button" class="adm-btn sm" id="admTogPrev"' + (selCount ? "" : " disabled") + '>' + (sarShowPrev ? "Tutup" : "Preview") + '</button>' +
        '</div>' +
      '</div>' +
      (sarShowPrev && selCount ? '<textarea class="adm-prev" id="admPrevTa" readonly>' + esc(buildFixPrompt(selItems)) + '</textarea>' : '');

    var rowsHtml = filtered.length
      ? '<div class="adm-list">' + filtered.map(function (o) {
          var x = o.item, k = o.key, on = !!sarSel[k];
          var isBaru = String(x.status || "").toLowerCase() === "baru";
          return (
            '<div class="adm-row adm-pick' + (on ? " is-sel" : "") + '" data-sk="' + esc(k) + '">' +
              '<div class="adm-row-top">' +
                '<div class="adm-row-name">' +
                  '<input type="checkbox" class="adm-chk" data-sk="' + esc(k) + '"' + (on ? " checked" : "") + ' aria-label="Pilih saran">' +
                  '<span class="adm-badge kat-' + esc(String(x.kat || "saran").toLowerCase()) + '">' + esc(katLabel(x.kat)) + '</span>' +
                  '<span class="adm-badge ' + (isBaru ? "pend" : "t0") + '">' + esc(x.status || "baru") + '</span>' +
                  '<b>' + esc(x.nama || "Anonim") + '</b>' +
                '</div>' +
                '<span class="adm-row-time" title="' + esc(fmtDate(x.t)) + '">' + esc(relTime(x.t)) + '</span>' +
              '</div>' +
              '<p class="adm-row-msg">' + esc(x.pesan) + '</p>' +
              (x.hal ? '<div class="adm-row-meta">Halaman: ' + esc(x.hal) + '</div>' : '') +
            '</div>'
          );
        }).join("") + '</div>'
      : '<div class="adm-empty">Tidak ada saran pada filter ini.</div>';

    return (
      '<div class="adm-grid four">' +
        '<div class="adm-stat"><small>Total Saran</small><b>' + fmtNum(ss.total) + '</b></div>' +
        '<div class="adm-stat"><small>Belum Dibaca</small><b>' + fmtNum(ss.baru) + '</b></div>' +
        '<div class="adm-stat"><small>Laporan Bug</small><b>' + fmtNum(ss.bug) + '</b></div>' +
        '<div class="adm-stat"><small>Soal / Materi</small><b>' + fmtNum(ss.soalSalah + ss.materiKeliru) + '</b></div>' +
      '</div>' +
      '<div class="adm-toolbar">' +
        '<div class="adm-chips">' + filters.map(function (f) {
          return '<button type="button" class="adm-chip' + (sarFilter === f[0] ? " is-on" : "") + '" data-sf="' + f[0] + '">' + esc(f[1]) + '</button>';
        }).join("") + '</div>' +
        '<div class="adm-acts">' +
          '<button type="button" class="adm-btn sm" id="admRefSar"' + (state.sarLoading ? " disabled" : "") + '>' + (state.sarLoading ? "Memuat..." : "Refresh") + '</button>' +
          '<button type="button" class="adm-btn sm" id="admDelKey">Putuskan Key</button>' +
        '</div>' +
      '</div>' +
      promptBar +
      rowsHtml
    );
  }

  function renderQaTab(st) {
    var lk = getLinks();
    return (
      '<div class="adm-sec" style="margin-top:0">' +
        '<h4>Simulasi &amp; Preview Cepat</h4>' +
        '<div class="adm-acts">' +
          '<button type="button" class="adm-btn pri" id="admTogPro">' + (st.simOn ? "Matikan Simulasi PRO (Kembali Gratis)" : "Aktifkan Simulasi Progres Saya (PRO)") + '</button>' +
          '<button type="button" class="adm-btn" id="admPrevUpd">Preview Pop-up Update</button>' +
          '<button type="button" class="adm-btn" id="admPrevPd">Preview Modal Aktivasi</button>' +
          '<button type="button" class="adm-btn" id="admTestToast">Test Toast</button>' +
        '</div>' +
      '</div>' +
      '<div class="adm-sec">' +
        '<h4>Data Lokal &amp; Cache</h4>' +
        '<div class="adm-acts">' +
          '<button type="button" class="adm-btn" id="admExpJson">Export Backup JSON</button>' +
          '<button type="button" class="adm-btn" id="admImpJson">Import Backup JSON</button>' +
          '<button type="button" class="adm-btn" id="admRstFlags">Reset Flag Pop-up</button>' +
          '<button type="button" class="adm-btn" id="admClrCache">Bersihkan Cache &amp; SW</button>' +
        '</div>' +
        '<input type="file" id="admImpFile" accept="application/json" hidden>' +
      '</div>' +
      '<div class="adm-sec">' +
        '<h4>Ganti PIN Admin (Lokal Perangkat Ini)</h4>' +
        '<div class="adm-pin-form">' +
          '<input type="password" id="admNewPin" inputmode="numeric" maxlength="16" placeholder="PIN baru (min 4 digit)">' +
          '<button type="button" class="adm-btn" id="admSavePin">Simpan PIN</button>' +
        '</div>' +
      '</div>' +
      '<div class="adm-sec">' +
        '<h4>Shortcut Backend (Tersimpan Lokal)</h4>' +
        '<div class="adm-form">' +
          '<label><span>Google Sheet Donatur / Saran</span><input type="url" id="admLkSheet" placeholder="https://docs.google.com/spreadsheets/..." value="' + esc(lk.sheet || "") + '"></label>' +
          '<label><span>Google Apps Script Editor</span><input type="url" id="admLkGas" placeholder="https://script.google.com/..." value="' + esc(lk.gas || "") + '"></label>' +
          '<label><span>Dashboard Saweria / QRIS</span><input type="url" id="admLkPay" placeholder="https://saweria.co/..." value="' + esc(lk.pay || "") + '"></label>' +
        '</div>' +
        '<div class="adm-acts" style="margin-top:8px">' +
          '<button type="button" class="adm-btn pri" id="admSaveLinks">Simpan Shortcut</button>' +
          (lk.sheet ? '<a class="adm-btn" href="' + esc(lk.sheet) + '" target="_blank" rel="noopener noreferrer">Buka Sheet</a>' : '') +
          (lk.gas ? '<a class="adm-btn" href="' + esc(lk.gas) + '" target="_blank" rel="noopener noreferrer">Buka Apps Script</a>' : '') +
          (lk.pay ? '<a class="adm-btn" href="' + esc(lk.pay) + '" target="_blank" rel="noopener noreferrer">Buka Saweria</a>' : '') +
        '</div>' +
      '</div>'
    );
  }

  var srvSel = {};
  var srvShowPrev = false;
  var srvStar = 0;
  var srvHideDone = false;
  var DONE_REFS_KEY = "skd-adm-done-refs";

  function getDoneRefs() {
    try {
      var o = JSON.parse(lsGet(DONE_REFS_KEY, "{}"));
      return (o && typeof o === "object") ? o : {};
    } catch (e) { return {}; }
  }
  function setDoneRef(ref, on) {
    var m = getDoneRefs();
    if (on) m[ref] = Date.now();
    else delete m[ref];
    lsSet(DONE_REFS_KEY, JSON.stringify(m));
  }
  function makeRefCode(prefix, t, txt) {
    var s = String(t || "") + "|" + String(txt || "").trim().slice(0, 120);
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return "#" + prefix + "-" + ((h >>> 0).toString(36).toUpperCase().padStart(4, "0").slice(-4));
  }

  function isSurveyRow(x) {
    if (!x) return false;
    var p = String(x.pesan || "");
    var h = String(x.hal || "");
    return /^\[SURVEI\]/i.test(p) || /survei/i.test(h);
  }

  function parseSurveyRow(x, idx) {
    var p = String(x.pesan || "");
    var mR = /Rating:\s*(\d)\s*\/\s*5/i.exec(p);
    var mF = /Fitur:\s*([^|]+)/i.exec(p);
    var mP = /Prioritas:\s*([^|]+)/i.exec(p);
    var mD = /Perangkat:\s*([^|]+)/i.exec(p);
    var mS = /Saran:\s*([\s\S]+)$/i.exec(p);
    var fitur = mF ? mF[1].split(",").map(function (s) { return s.trim(); }).filter(function (s) { return s && s !== "-"; }) : [];
    var saranTxt = mS ? mS[1].trim() : "";
    return {
      key: "sv_" + String(x.t || idx) + "_" + idx,
      ref: makeRefCode("SV", x.t, saranTxt || p),
      rating: mR ? Number(mR[1]) : 0,
      fitur: fitur,
      prio: mP ? mP[1].trim() : "-",
      dev: mD ? mD[1].trim() : "-",
      saran: saranTxt,
      nama: x.nama || "Anonim",
      t: x.t || ""
    };
  }

  function buildSurveyPrompt(rows) {
    var st = getLocalStats();
    var ver = st.ver || "-";
    var tgl = new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
    var total = rows.length;
    var sumR = 0, rCnt = 0, rDist = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    var fMap = {}, pMap = {}, dMap = {};
    rows.forEach(function (r) {
      if (r.rating >= 1 && r.rating <= 5) { sumR += r.rating; rCnt++; rDist[r.rating]++; }
      r.fitur.forEach(function (f) { fMap[f] = (fMap[f] || 0) + 1; });
      if (r.prio && r.prio !== "-") pMap[r.prio] = (pMap[r.prio] || 0) + 1;
      if (r.dev && r.dev !== "-") dMap[r.dev] = (dMap[r.dev] || 0) + 1;
    });
    var avg = rCnt ? (sumR / rCnt).toFixed(2) : "0.00";
    function rankLines(map) {
      var ks = Object.keys(map).sort(function (a, b) { return map[b] - map[a]; });
      if (!ks.length) return ["- (belum ada data)"];
      return ks.map(function (k, i) {
        return (i + 1) + ". " + k + ": " + map[k] + " responden (" + Math.round((map[k] / Math.max(1, total)) * 100) + "%)";
      });
    }
    var lines = [
      "Tolong analisis hasil Survei Pengguna Saku CPNS berikut dan kerjakan rencana peningkatannya sampai tuntas dan zero-bug.",
      "Konteks: " + ver + " · Tanggal: " + tgl + " · Total responden dianalisis: " + total + " · Rata-rata rating: " + avg + "/5.",
      "",
      "## 1. Distribusi Rating",
      "- Bintang 5: " + rDist[5] + " | Bintang 4: " + rDist[4] + " | Bintang 3: " + rDist[3] + " | Bintang 2: " + rDist[2] + " | Bintang 1: " + rDist[1],
      "",
      "## 2. Prioritas Perbaikan Terbanyak"
    ].concat(rankLines(pMap), [
      "",
      "## 3. Fitur Paling Sering Dipakai"
    ], rankLines(fMap), [
      "",
      "## 4. Perangkat Pengguna"
    ], rankLines(dMap), [
      "",
      "## 5. Komentar & Saran Jujur Responden"
    ]);

    var notes = rows.filter(function (r) { return !!r.saran; });
    if (notes.length) {
      notes.forEach(function (r, idx) {
        lines.push((idx + 1) + '. "' + r.saran.replace(/\s+/g, " ") + '" [Ref: ' + r.ref + ' · Rating ' + r.rating + '/5 · Prioritas: ' + r.prio + ' · ' + r.dev + (r.t ? ' · ' + fmtDate(r.t) : '') + ']');
      });
    } else {
      lines.push("- (belum ada komentar tertulis, fokuskan pada ranking Prioritas Perbaikan di atas)");
    }
    lines.push("");
    lines.push("## Instruksi Pengerjaan:");
    lines.push("1. Prioritaskan perbaikan sesuai suara terbanyak di Prioritas Perbaikan & komentar responden di atas.");
    lines.push("2. Pastikan tampilan rapi di desktop, mobile (390px), dan dark mode, tanpa gaya AI-slop, serta ringan di HP kentang.");
    lines.push("3. Setelah semua selesai, bump versi (node scripts/bump.js), jalankan npm run verify sampai 100% lulus tanpa error, lalu commit & push ke main (jangan commit folder backend/).");
    return lines.join("\n");
  }

  function renderSurveyTab() {
    var key = lsGet(ADM_KEY_LS, "").trim();
    var toolbar =
      '<div class="adm-toolbar" style="margin-bottom:12px">' +
        (key ? '<button type="button" class="adm-btn sm" id="admRefSrv">Refresh</button>' : '') +
        '<button type="button" class="adm-btn sm" id="admPrevSrv">Preview Modal Survei</button>' +
      '</div>';
    if (!key) {
      return toolbar + '<div class="adm-key-box"><b>Hubungkan Admin Key dulu</b><p>Masuk ke tab <b>Saran</b> lalu simpan ADMIN_KEY untuk memuat hasil Survei live dari Google Sheet.</p></div>';
    }
    if (state.sarLoading && !state.sarLoaded) {
      return toolbar + '<div class="adm-empty">Memuat rekap survei dari server...</div>';
    }
    var rows = (state.sarList || []).filter(isSurveyRow).map(parseSurveyRow);
    var total = rows.length;
    if (!total) {
      return toolbar +
        '<div class="adm-empty"><b>Belum ada responden survei yang masuk.</b><br><small>Survei baru aktif di v426+ (muncul 1x setelah user aktif 90 detik). Klik <b>Preview Modal Survei</b> di atas untuk langsung tes kirim.</small></div>';
    }

    var sumR = 0, rCnt = 0;
    var rDist = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    var fMap = {}, pMap = {}, dMap = {};
    rows.forEach(function (r) {
      if (r.rating >= 1 && r.rating <= 5) { sumR += r.rating; rCnt++; rDist[r.rating]++; }
      r.fitur.forEach(function (f) { fMap[f] = (fMap[f] || 0) + 1; });
      if (r.prio && r.prio !== "-") pMap[r.prio] = (pMap[r.prio] || 0) + 1;
      if (r.dev && r.dev !== "-") dMap[r.dev] = (dMap[r.dev] || 0) + 1;
    });
    var avg = rCnt ? (sumR / rCnt).toFixed(1) : "0.0";
    function topOf(map) {
      var ks = Object.keys(map).sort(function (a, b) { return map[b] - map[a]; });
      return ks.length ? ks[0] : "-";
    }
    function renderBentoBars(title, map, color, fixedKeys) {
      var ks = fixedKeys || Object.keys(map).sort(function (a, b) { return map[b] - map[a]; });
      if (!ks.length) return "";
      return '<div class="adm-srv-box">' +
        '<div class="adm-srv-bt">' + esc(title) + '</div>' +
        ks.map(function (k) {
          var v = map[k] || 0;
          var pct = Math.round((v / Math.max(1, total)) * 100);
          var isStarBar = !!fixedKeys;
          var isAct = isStarBar && String(srvStar) === String(k);
          return '<div class="adm-srv-br' + (isStarBar ? ' adm-srv-br-click' : '') + (isAct ? ' is-on' : '') + '"' + (isStarBar ? ' data-srv-star="' + esc(k) + '" title="Klik untuk filter ★ ' + esc(k) + '"' : '') + '>' +
            '<div class="adm-srv-br-top"><span>' + esc(fixedKeys ? ("★ " + k) : k) + '</span><b>' + v + ' <small>(' + pct + '%)</small></b></div>' +
            '<div class="adm-srv-trk"><i style="width:' + pct + '%;background:' + color + '"></i></div>' +
          '</div>';
        }).join("") +
      '</div>';
    }

    var doneMap = getDoneRefs();
    var visRows = rows.filter(function (r) {
      if (srvStar && r.rating !== srvStar) return false;
      if (srvHideDone && doneMap[r.ref]) return false;
      return true;
    });
    var doneCount = rows.filter(function (r) { return !!doneMap[r.ref]; }).length;
    var selRows = rows.filter(function (r) { return !!srvSel[r.key]; });
    var activeRows = selRows.length ? selRows : visRows;
    var allOn = visRows.length > 0 && visRows.every(function (r) { return !!srvSel[r.key]; });

    var starChips =
      '<div class="adm-chips" style="margin:10px 0 8px">' +
        '<button type="button" class="adm-chip' + (srvStar === 0 ? ' is-on' : '') + '" data-srv-f="0">Semua (' + total + ')</button>' +
        [5, 4, 3, 2, 1].map(function (st) {
          return '<button type="button" class="adm-chip' + (srvStar === st ? ' is-on' : '') + '" data-srv-f="' + st + '">★ ' + st + ' (' + (rDist[st] || 0) + ')</button>';
        }).join("") +
        '<button type="button" class="adm-chip' + (srvHideDone ? ' is-on' : '') + '" id="admSrvHideDone">Belum Selesai (' + (total - doneCount) + ')</button>' +
      '</div>';

    var promptBar =
      '<div class="adm-pbar" style="margin:12px 0">' +
        '<div class="adm-pbar-l">' +
          '<button type="button" class="adm-btn sm" id="admSrvSelAll">' + (allOn ? "Batal Pilih" : "Pilih Semua") + '</button>' +
          (selRows.length
            ? '<button type="button" class="adm-btn sm" id="admSrvMarkDone">✓ Tandai Selesai (' + selRows.length + ')</button>' +
              '<button type="button" class="adm-btn sm" id="admSrvSelClr">Reset (' + selRows.length + ')</button>'
            : '<span class="adm-pbar-hint">Prompt mencakup ' + (srvStar ? ('★ ' + srvStar + ' (' + visRows.length + ')') : ('semua (' + visRows.length + ')')) + ' atau centang sebagian</span>') +
        '</div>' +
        '<div class="adm-acts">' +
          '<button type="button" class="adm-btn sm pri" id="admSrvCopyPrompt">Salin Prompt</button>' +
          '<button type="button" class="adm-btn sm" id="admSrvDlTxt">.txt</button>' +
          '<button type="button" class="adm-btn sm" id="admSrvDlPdf">PDF</button>' +
          '<button type="button" class="adm-btn sm" id="admSrvTogPrev">' + (srvShowPrev ? "Tutup" : "Preview") + '</button>' +
        '</div>' +
      '</div>' +
      (srvShowPrev ? '<textarea class="adm-prev" id="admSrvPrevTa" readonly>' + esc(buildSurveyPrompt(activeRows)) + '</textarea>' : '');

    var listHtml = visRows.length ? visRows.slice(0, 10000).map(function (r) {
      var on = !!srvSel[r.key];
      var isDone = !!doneMap[r.ref];
      return '<div class="adm-row adm-pick adm-srv-row' + (r.saran ? " adm-srv-com" : "") + (on ? " is-sel" : "") + (isDone ? " is-done" : "") + '" data-svk="' + esc(r.key) + '">' +
        '<div class="adm-row-top">' +
          '<div class="adm-row-name">' +
            '<input type="checkbox" class="adm-chk adm-srv-chk" data-svk="' + esc(r.key) + '"' + (on ? " checked" : "") + ' aria-label="Pilih responden">' +
            '<span class="adm-ref-tag" title="Nomor Referensi Unik">' + esc(r.ref) + '</span>' +
            '<b>' + esc(r.nama) + '</b>' +
            '<span class="adm-badge adm-srv-st">★ ' + r.rating + '/5</span>' +
            '<span class="adm-badge adm-srv-dv">' + esc(r.dev) + '</span>' +
            '<button type="button" class="adm-done-tog' + (isDone ? ' is-on' : '') + '" data-done-ref="' + esc(r.ref) + '" title="Tandai sudah/belum dikerjakan">' + (isDone ? '✓ Selesai' : 'Tandai Selesai') + '</button>' +
          '</div>' +
          '<span class="adm-row-time" title="' + esc(fmtDate(r.t)) + '">' + esc(relTime(r.t)) + '</span>' +
        '</div>' +
        (r.saran ? '<div class="adm-srv-qt">"' + esc(r.saran) + '"</div>' : '') +
        '<div class="adm-srv-tags">' +
          '<span class="adm-srv-pr">Prioritas: <b>' + esc(r.prio) + '</b></span>' +
          r.fitur.map(function (f) { return '<span class="adm-srv-ft">' + esc(f) + '</span>'; }).join("") +
        '</div>' +
      '</div>';
    }).join("") : '<div class="adm-empty">Belum ada responden dengan rating ★ ' + srvStar + '.</div>';

    return toolbar +
      '<div class="adm-grid">' +
        '<div class="adm-stat"><small>Total Responden</small><b>' + total + '</b></div>' +
        '<div class="adm-stat"><small>Rata-rata Rating</small><b style="color:#B45309">★ ' + avg + ' / 5</b></div>' +
        '<div class="adm-stat"><small>Prioritas Utama</small><b style="font-size:13px">' + esc(topOf(pMap)) + '</b></div>' +
        '<div class="adm-stat"><small>Perangkat Dominan</small><b style="font-size:13px">' + esc(topOf(dMap)) + '</b></div>' +
      '</div>' +
      promptBar +
      '<div class="adm-srv-bento">' +
        renderBentoBars("Distribusi Rating Bintang", rDist, "#F59E0B", ["5", "4", "3", "2", "1"]) +
        renderBentoBars("Prioritas Perbaikan", pMap, "#2563EB") +
        renderBentoBars("Fitur Paling Sering Dipakai", fMap, "#10B981") +
        renderBentoBars("Perangkat Pengguna", dMap, "#6366F1") +
      '</div>' +
      '<div class="adm-srv-sec-hd">' +
        '<div class="adm-sec" style="margin:0">Responden &amp; Komentar (' + visRows.length + (srvStar ? ' · ★ ' + srvStar : '') + ')</div>' +
        (visRows.length ? '<button type="button" class="adm-btn sm" id="admSrvSelAll2">' + (allOn ? "Batal Pilih" : "Pilih Semua (" + visRows.length + ")") + '</button>' : '') +
      '</div>' +
      starChips +
      '<div class="adm-list">' + listHtml + '</div>';
  }

  function renderPanel(ov) {
    if (!ov || ov.hidden) return;
    var box = ov.querySelector("#skdAdmBox");
    if (!box) return;

    if (!isAuthed()) {
      box.innerHTML =
        '<div class="adm-hd"><h3>Akses Admin</h3><button type="button" class="adm-x" id="admX" aria-label="Tutup">×</button></div>' +
        '<p class="adm-sub">Masukkan PIN admin untuk membuka dashboard pemantauan.</p>' +
        '<form id="admPinForm" class="adm-pin-form">' +
          '<input type="password" id="admPinIn" inputmode="numeric" maxlength="16" placeholder="PIN Admin" autocomplete="off" required>' +
          '<button type="submit" class="adm-btn pri">Masuk</button>' +
        '</form>' +
        '<p class="adm-err" id="admPinErr" hidden></p>';
      box.querySelector("#admX").onclick = closeModal;
      var inp = box.querySelector("#admPinIn");
      setTimeout(function () { if (inp) inp.focus(); }, 30);
      box.querySelector("#admPinForm").onsubmit = async function (ev) {
        ev.preventDefault();
        var err = box.querySelector("#admPinErr");
        try {
          var targetHash = lsGet(PIN_KEY, DEFAULT_HASH) || DEFAULT_HASH;
          var h = await sha256(inp.value);
          if (h === targetHash) {
            setAuthed(true);
            renderPanel(ov);
            loadSystemData(ov, false);
          } else {
            err.textContent = "PIN tidak sesuai.";
            err.hidden = false;
            inp.value = "";
            inp.focus();
          }
        } catch (e) {
          err.textContent = "Gagal memverifikasi PIN di browser ini.";
          err.hidden = false;
        }
      };
      return;
    }

    var st = getLocalStats();
    var body = "";
    if (tab === "sys") body = renderSystemTab(st);
    else if (tab === "don") body = renderDonateTab();
    else if (tab === "sar") body = renderSaranTab();
    else if (tab === "srv") body = renderSurveyTab();
    else body = renderQaTab(st);

    var srvCount = (state.sarList || []).filter(isSurveyRow).length;
    var baruBadge = (state.sarStat && state.sarStat.baru > 0) ? (' <span class="adm-dot">' + state.sarStat.baru + '</span>') : "";
    var srvBadge = srvCount > 0 ? (' <span class="adm-dot" style="background:#2563EB">' + srvCount + '</span>') : "";

    var sameTab = box.dataset.lastTab === tab;
    var prevBoxY = sameTab ? box.scrollTop : 0;
    var prevBodyEl = sameTab ? box.querySelector(".adm-body") : null;
    var prevBodyY = prevBodyEl ? prevBodyEl.scrollTop : 0;
    var prevListYs = sameTab ? Array.prototype.map.call(box.querySelectorAll(".adm-list"), function (el) { return el.scrollTop; }) : [];
    box.dataset.lastTab = tab;

    box.innerHTML =
      '<div class="adm-hd"><h3>Panel Admin Saku CPNS</h3><div class="adm-hd-r"><button type="button" class="adm-btn sm" id="admLock">Kunci</button><button type="button" class="adm-x" id="admX" aria-label="Tutup">×</button></div></div>' +
      '<div class="adm-tabs">' +
        '<button type="button" class="' + (tab === "sys" ? "is-on" : "") + '" data-at="sys">Sistem</button>' +
        '<button type="button" class="' + (tab === "don" ? "is-on" : "") + '" data-at="don">Donate</button>' +
        '<button type="button" class="' + (tab === "sar" ? "is-on" : "") + '" data-at="sar">Saran' + baruBadge + '</button>' +
        '<button type="button" class="' + (tab === "srv" ? "is-on" : "") + '" data-at="srv">Survei' + srvBadge + '</button>' +
        '<button type="button" class="' + (tab === "qa" ? "is-on" : "") + '" data-at="qa">QA &amp; Data</button>' +
      '</div>' +
      '<div class="adm-body">' + body + '</div>';

    if (sameTab) {
      box.scrollTop = prevBoxY;
      var newBodyEl = box.querySelector(".adm-body");
      if (newBodyEl) newBodyEl.scrollTop = prevBodyY;
      box.querySelectorAll(".adm-list").forEach(function (el, idx) {
        if (prevListYs[idx]) el.scrollTop = prevListYs[idx];
      });
    }

    box.querySelector("#admX").onclick = closeModal;
    box.querySelector("#admLock").onclick = function () { setAuthed(false); renderPanel(ov); };
    box.querySelectorAll("[data-at]").forEach(function (b) {
      b.onclick = function () {
        tab = b.getAttribute("data-at");
        renderPanel(ov);
        if (tab === "sys" && !state.sysLoaded) loadSystemData(ov, false);
        if (tab === "don" && !state.donLoaded) loadDonors(ov, false);
        if ((tab === "sar" || tab === "srv") && !state.sarLoaded && lsGet(ADM_KEY_LS, "").trim()) loadAdminBundle(ov, false);
      };
    });

    if (tab === "sys") {
      box.querySelector("#admRefSys").onclick = function () { loadSystemData(ov, true); };
      box.querySelector("#admCopyDiag").onclick = function () {
        var txt = (window.__skdDiag && typeof window.__skdDiag.getText === "function") ? window.__skdDiag.getText() : st.ver;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).then(function () { notify("Info diagnostik disalin."); }, function () { notify(txt); });
        } else { notify(txt); }
      };
      var clr = box.querySelector("#admClrErr");
      if (clr) clr.onclick = function () {
        if (window.__skdDiag && typeof window.__skdDiag.clearErrors === "function") window.__skdDiag.clearErrors();
        renderPanel(ov);
      };
      var clLs = box.querySelector("#admCleanLs");
      if (clLs) clLs.onclick = function () {
        var freed = (typeof window.__skdCleanStorage === "function") ? window.__skdCleanStorage() : 0;
        notify(freed > 0 ? ("Berhasil bersihkan " + freed + " KB cache sampah (progres tetap aman).") : "Cache sudah bersih.");
        renderPanel(ov);
      };
    } else if (tab === "don") {
      box.querySelector("#admRefDon").onclick = function () { loadDonors(ov, true); };
      var ds = box.querySelector("#admDonSearch");
      if (ds) ds.oninput = function () {
        donQuery = ds.value;
        var wrap = box.querySelector("#admDonListWrap");
        if (!wrap) { renderPanel(ov); return; }
        var list = state.donList || [];
        var q = donQuery.trim().toLowerCase();
        var filtered = q ? list.filter(function (x) {
          return String(x.n || "").toLowerCase().indexOf(q) > -1 || String(x.p || "").toLowerCase().indexOf(q) > -1;
        }) : list;
        wrap.innerHTML = filtered.length ? ('<div class="adm-list">' + filtered.slice(0, 500).map(function (x) {
          var ti = tierInfo(x.v);
          var badge = (state.donFromAdmin && x.nominal)
            ? '<span class="adm-badge ' + ti.cls + '">' + esc(fmtRp(x.nominal)) + '</span>'
            : '<span class="adm-badge ' + ti.cls + '">' + esc(ti.label) + '</span>';
          var stBadge = (state.donFromAdmin && x.status && x.status !== "approved")
            ? '<span class="adm-badge pend">' + esc(x.status) + '</span>'
            : "";
          return '<div class="adm-row"><div class="adm-row-top"><div class="adm-row-name"><b>' + esc(x.n || "Anonim") + '</b>' + badge + stBadge + '</div><span class="adm-row-time" title="' + esc(fmtDate(x.t)) + '">' + esc(relTime(x.t)) + '</span></div>' + (x.p ? '<p class="adm-row-msg">' + esc(x.p) + '</p>' : '') + '</div>';
        }).join("") + '</div>') : '<div class="adm-empty">Tidak ada donatur yang cocok.</div>';
      };
    } else if (tab === "srv") {
      var refSrv = box.querySelector("#admRefSrv");
      if (refSrv) refSrv.onclick = function () { loadAdminBundle(ov, true); };
      var prevSrv = box.querySelector("#admPrevSrv");
      if (prevSrv) prevSrv.onclick = function () {
        closeModal();
        if (typeof window.__openSurveyOnce === "function") window.__openSurveyOnce();
      };
      var getVisSrv = function () {
        var allR = (state.sarList || []).filter(isSurveyRow).map(parseSurveyRow);
        var dm = getDoneRefs();
        return allR.filter(function (r) {
          if (srvStar && r.rating !== srvStar) return false;
          if (srvHideDone && dm[r.ref]) return false;
          return true;
        });
      };
      var getActiveSrv = function () {
        var allR = (state.sarList || []).filter(isSurveyRow).map(parseSurveyRow);
        var selR = allR.filter(function (r) { return !!srvSel[r.key]; });
        return selR.length ? selR : getVisSrv();
      };
      var hideDoneBtn = box.querySelector("#admSrvHideDone");
      if (hideDoneBtn) hideDoneBtn.onclick = function () { srvHideDone = !srvHideDone; renderPanel(ov); };
      var markDoneBtn = box.querySelector("#admSrvMarkDone");
      if (markDoneBtn) markDoneBtn.onclick = function () {
        var allR = (state.sarList || []).filter(isSurveyRow).map(parseSurveyRow);
        var n = 0;
        allR.forEach(function (r) { if (srvSel[r.key]) { setDoneRef(r.ref, true); delete srvSel[r.key]; n++; } });
        if (n) notify(n + " item ditandai Selesai.");
        renderPanel(ov);
      };
      box.querySelectorAll("[data-done-ref]").forEach(function (b) {
        b.onclick = function (ev) {
          ev.stopPropagation();
          var ref = b.getAttribute("data-done-ref");
          var dm = getDoneRefs();
          setDoneRef(ref, !dm[ref]);
          renderPanel(ov);
        };
      });
      box.querySelectorAll("[data-srv-f]").forEach(function (c) {
        c.onclick = function () {
          srvStar = parseInt(c.getAttribute("data-srv-f"), 10) || 0;
          renderPanel(ov);
        };
      });
      box.querySelectorAll("[data-srv-star]").forEach(function (br) {
        br.onclick = function () {
          var v = parseInt(br.getAttribute("data-srv-star"), 10) || 0;
          srvStar = (srvStar === v) ? 0 : v;
          renderPanel(ov);
        };
      });
      box.querySelectorAll(".adm-srv-row").forEach(function (row) {
        row.onclick = function (ev) {
          var k = row.getAttribute("data-svk");
          if (!k) return;
          if (ev.target && ev.target.classList && ev.target.classList.contains("adm-srv-chk")) {
            srvSel[k] = !!ev.target.checked;
          } else {
            srvSel[k] = !srvSel[k];
          }
          if (!srvSel[k]) delete srvSel[k];
          renderPanel(ov);
        };
      });
      var svAll = box.querySelector("#admSrvSelAll");
      if (svAll) svAll.onclick = function () {
        var visR = getVisSrv();
        var allOn = visR.length > 0 && visR.every(function (r) { return !!srvSel[r.key]; });
        visR.forEach(function (r) { if (allOn) delete srvSel[r.key]; else srvSel[r.key] = true; });
        renderPanel(ov);
      };
      var svAll2 = box.querySelector("#admSrvSelAll2");
      if (svAll2) svAll2.onclick = function () {
        var visR = getVisSrv();
        var allOn = visR.length > 0 && visR.every(function (r) { return !!srvSel[r.key]; });
        visR.forEach(function (r) { if (allOn) delete srvSel[r.key]; else srvSel[r.key] = true; });
        renderPanel(ov);
      };
      var svClr = box.querySelector("#admSrvSelClr");
      if (svClr) svClr.onclick = function () { srvSel = {}; srvShowPrev = false; renderPanel(ov); };
      var svCopy = box.querySelector("#admSrvCopyPrompt");
      if (svCopy) svCopy.onclick = function () {
        var txt = buildSurveyPrompt(getActiveSrv());
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).then(function () { notify("Prompt survei disalin!"); }, function () { notify("Gagal menyalin, gunakan Preview."); });
        } else { srvShowPrev = true; renderPanel(ov); }
      };
      var svTxt = box.querySelector("#admSrvDlTxt");
      if (svTxt) svTxt.onclick = function () {
        var d = new Date().toISOString().slice(0, 10);
        downloadTextFile("prompt-survei-saku-cpns-" + d + ".txt", buildSurveyPrompt(getActiveSrv()));
      };
      var svPdf = box.querySelector("#admSrvDlPdf");
      if (svPdf) svPdf.onclick = function () { printPromptPdf(buildSurveyPrompt(getActiveSrv())); };
      var svPrev = box.querySelector("#admSrvTogPrev");
      if (svPrev) svPrev.onclick = function () { srvShowPrev = !srvShowPrev; renderPanel(ov); };
    } else if (tab === "sar") {
      var saveKeyBtn = box.querySelector("#admSaveKey");
      var keyIn = box.querySelector("#admKeyIn");
      var doSaveKey = function () {
        var v = (keyIn && keyIn.value || "").trim();
        if (!v) { notify("Masukkan ADMIN_KEY terlebih dahulu."); return; }
        lsSet(ADM_KEY_LS, v);
        state.sarErr = "";
        state.sarLoaded = false;
        loadAdminBundle(ov, true);
      };
      if (saveKeyBtn) saveKeyBtn.onclick = doSaveKey;
      if (keyIn) keyIn.onkeydown = function (ev) { if (ev.key === "Enter") { ev.preventDefault(); doSaveKey(); } };
      var delKeyBtn = box.querySelector("#admDelKey");
      if (delKeyBtn) {
        delKeyBtn.onclick = function () {
          lsDel(ADM_KEY_LS);
          state.sarErr = "";
          state.sarLoaded = false;
          state.sarList = [];
          state.sarStat = null;
          state.donFromAdmin = false;
          state.donStat = null;
          notify("Admin Key lokal dihapus.");
          renderPanel(ov);
        };
      }
      var refSar = box.querySelector("#admRefSar");
      if (refSar) refSar.onclick = function () { loadAdminBundle(ov, true); };
      box.querySelectorAll("[data-sf]").forEach(function (c) {
        c.onclick = function () { sarFilter = c.getAttribute("data-sf"); renderPanel(ov); };
      });
      box.querySelectorAll(".adm-row.adm-pick").forEach(function (row) {
        row.onclick = function (ev) {
          var k = row.getAttribute("data-sk");
          if (!k) return;
          if (ev.target && ev.target.classList && ev.target.classList.contains("adm-chk")) {
            sarSel[k] = !!ev.target.checked;
          } else {
            sarSel[k] = !sarSel[k];
          }
          if (!sarSel[k]) delete sarSel[k];
          renderPanel(ov);
        };
      });
      var selAllBtn = box.querySelector("#admSelAll");
      if (selAllBtn) selAllBtn.onclick = function () {
        var list = state.sarList || [];
        var vis = [];
        for (var i = 0; i < list.length; i++) {
          var x = list[i];
          var match = sarFilter === "all" || (sarFilter === "baru" ? String(x.status || "").toLowerCase() === "baru" : String(x.kat || "").toLowerCase() === sarFilter);
          if (match) vis.push(sarKey(x, i));
        }
        var allOn = vis.length > 0 && vis.every(function (k) { return !!sarSel[k]; });
        vis.forEach(function (k) { if (allOn) delete sarSel[k]; else sarSel[k] = true; });
        renderPanel(ov);
      };
      var selClrBtn = box.querySelector("#admSelClr");
      if (selClrBtn) selClrBtn.onclick = function () { sarSel = {}; sarShowPrev = false; renderPanel(ov); };
      var copyP = box.querySelector("#admCopyPrompt");
      if (copyP) copyP.onclick = function () {
        var items = getSelectedSaran();
        if (!items.length) return;
        var txt = buildFixPrompt(items);
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).then(function () { notify("Prompt (" + items.length + " item) disalin! Tinggal paste ke chat."); }, function () { downloadTextFile("prompt-perbaikan-saku-cpns.txt", txt); });
        } else { downloadTextFile("prompt-perbaikan-saku-cpns.txt", txt); }
      };
      var dlTxt = box.querySelector("#admDlTxt");
      if (dlTxt) dlTxt.onclick = function () {
        var items = getSelectedSaran();
        if (!items.length) return;
        downloadTextFile("prompt-perbaikan-saku-cpns-" + new Date().toISOString().slice(0, 10) + ".txt", buildFixPrompt(items));
        notify("File prompt .txt diunduh.");
      };
      var dlPdf = box.querySelector("#admDlPdf");
      if (dlPdf) dlPdf.onclick = function () {
        var items = getSelectedSaran();
        if (!items.length) return;
        printPromptPdf(buildFixPrompt(items));
      };
      var togPrev = box.querySelector("#admTogPrev");
      if (togPrev) togPrev.onclick = function () { sarShowPrev = !sarShowPrev; renderPanel(ov); };
    } else if (tab === "qa") {
      box.querySelector("#admTogPro").onclick = function () {
        if (lsGet("pd-kode", "") === "ADMPRO99") {
          var bak = lsGet(SIM_BAK_KEY, "");
          if (bak) lsSet("pd-kode", bak); else lsDel("pd-kode");
          lsDel(SIM_BAK_KEY);
          notify("Simulasi PRO dimatikan (kembali ke status asli).");
        } else {
          var cur = lsGet("pd-kode", "");
          if (cur && cur !== "ADMPRO99") lsSet(SIM_BAK_KEY, cur);
          lsSet("pd-kode", "ADMPRO99");
          notify("Simulasi Progres Saya (PRO) aktif lokal! 25 audio & PDF terbuka.");
        }
        try { window.dispatchEvent(new Event("skd-pd-change")); } catch (e) {}
        renderPanel(ov);
      };
      box.querySelector("#admPrevUpd").onclick = function () {
        closeModal();
        if (typeof window.__skdShowUpdatePopup === "function") window.__skdShowUpdatePopup(true);
      };
      box.querySelector("#admPrevPd").onclick = function () {
        closeModal();
        if (window.__skdPro) window.__skdPro.openActivate();
      };
      box.querySelector("#admTestToast").onclick = function () { notify("Test toast admin berhasil."); };
      box.querySelector("#admExpJson").onclick = function () {
        var dump = {};
        try {
          for (var i = 0; i < localStorage.length; i++) {
            var k = localStorage.key(i);
            if (k && k !== PIN_KEY && k !== ADM_KEY_LS) dump[k] = localStorage.getItem(k);
          }
          var blob = new Blob([JSON.stringify(dump, null, 2)], { type: "application/json" });
          var a = document.createElement("a");
          var blobUrl = URL.createObjectURL(blob);
          a.href = blobUrl;
          a.download = "saku-cpns-admin-backup-" + new Date().toISOString().slice(0, 10) + ".json";
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(function () { try { URL.revokeObjectURL(blobUrl); } catch (e) {} }, 4000);
          notify("Backup JSON lokal diunduh.");
        } catch (e) { notify("Gagal export JSON."); }
      };
      var fileIn = box.querySelector("#admImpFile");
      box.querySelector("#admImpJson").onclick = function () { fileIn.click(); };
      fileIn.onchange = function () {
        var f = fileIn.files && fileIn.files[0];
        if (!f) return;
        var r = new FileReader();
        r.onload = function () {
          try {
            var obj = JSON.parse(String(r.result || "{}"));
            Object.keys(obj).forEach(function (k) { if (k !== PIN_KEY && k !== ADM_KEY_LS) lsSet(k, obj[k]); });
            try { window.dispatchEvent(new Event("skd-pd-change")); } catch (e) {}
            notify("Import selesai. Muat ulang halaman untuk sinkron penuh.");
          } catch (e) { notify("File JSON tidak valid."); }
        };
        r.readAsText(f);
      };
      box.querySelector("#admRstFlags").onclick = function () {
        ["skd-upd-seen", "pwa-dismiss", "skd-ob-done"].forEach(lsDel);
        notify("Flag pop-up & onboarding direset.");
      };
      box.querySelector("#admClrCache").onclick = function () {
        closeModal();
        if (typeof window.__skdSafeCacheReset === "function") window.__skdSafeCacheReset();
      };
      box.querySelector("#admSavePin").onclick = async function () {
        var val = (box.querySelector("#admNewPin").value || "").trim();
        if (val.length < 4) { notify("PIN minimal 4 karakter."); return; }
        lsSet(PIN_KEY, await sha256(val));
        box.querySelector("#admNewPin").value = "";
        notify("PIN admin perangkat ini diperbarui.");
      };
      box.querySelector("#admSaveLinks").onclick = function () {
        var data = {
          sheet: (box.querySelector("#admLkSheet").value || "").trim(),
          gas: (box.querySelector("#admLkGas").value || "").trim(),
          pay: (box.querySelector("#admLkPay").value || "").trim()
        };
        lsSet(LINKS_KEY, JSON.stringify(data));
        notify("Shortcut backend disimpan lokal.");
        renderPanel(ov);
      };
    }
  }

  function openAdmin() {
    var ov = document.getElementById("skdAdmOv");
    if (!ov) {
      ov = document.createElement("div");
      ov.id = "skdAdmOv";
      ov.setAttribute("role", "dialog");
      ov.setAttribute("aria-modal", "true");
      ov.setAttribute("aria-label", "Panel Admin");
      ov.innerHTML = '<div class="adm-box" id="skdAdmBox"></div>';
      ov.addEventListener("click", function (ev) { if (ev.target === ov) closeModal(); });
      document.body.appendChild(ov);
    }
    ov.hidden = false;
    if (typeof window.__skdSyncModalLock === "function") window.__skdSyncModalLock();
    else document.documentElement.classList.add("skd-modal-lock");
    renderPanel(ov);
    if (isAuthed()) {
      if (tab === "sys" && !state.sysLoaded) loadSystemData(ov, false);
      if (tab === "don" && !state.donLoaded) loadDonors(ov, false);
      if (tab === "sar" && !state.sarLoaded && lsGet(ADM_KEY_LS, "").trim()) loadAdminBundle(ov, false);
    }
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      var ov = document.getElementById("skdAdmOv");
      if (ov && !ov.hidden) { closeModal(); return; }
    }
    if (e.ctrlKey && e.shiftKey && (e.key === "A" || e.key === "a")) {
      var tag = (document.activeElement && document.activeElement.tagName) || "";
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(tag)) return;
      e.preventDefault();
      e.stopPropagation();
      openAdmin();
    }
  }, true);
})();
