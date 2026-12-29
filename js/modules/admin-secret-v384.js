/* ==========================================================================
   Saku CPNS v384 - Hidden Admin Console (Ctrl+Shift+A + PIN)
   - Nol tombol terlihat di UI publik; DOM baru dibuat saat admin membuka panel.
   - 3 Tab: Simulasi & QA, Data Lokal, Shortcut Backend (URL tersimpan lokal saja).
   ========================================================================== */
(function () {
  "use strict";

  var DEFAULT_HASH = "90be05b59e2efef6c61670fb672cb03e9da8772e0f09a2ad879ae8828356177b";
  var PIN_KEY = "skd-adm-pin-hash";
  var SESS_KEY = "skd-adm-sess";
  var LINKS_KEY = "skd-adm-links";
  var SIM_BAK_KEY = "skd-adm-sim-bak";
  var tab = "qa";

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

  async function sha256(str) {
    var buf = new TextEncoder().encode("saku-adm:" + String(str || "").trim());
    var hashBuf = await crypto.subtle.digest("SHA-256", buf);
    return Array.from(new Uint8Array(hashBuf)).map(function (b) {
      return b.toString(16).padStart(2, "0");
    }).join("");
  }

  function isAuthed() {
    try {
      var exp = +sessionStorage.getItem(SESS_KEY) || 0;
      return exp > Date.now();
    } catch (e) { return false; }
  }
  function setAuthed(on) {
    try {
      if (on) sessionStorage.setItem(SESS_KEY, String(Date.now() + 30 * 60 * 1000));
      else sessionStorage.removeItem(SESS_KEY);
    } catch (e) {}
  }

  function getStats() {
    var qzMap = typeof QZ !== "undefined" ? QZ : window.QZ;
    var matMap = typeof MATERI !== "undefined" ? MATERI : window.MATERI;
    var qN = 0, mN = 0, lsBytes = 0;
    if (qzMap) Object.keys(qzMap).forEach(function (k) { if (Array.isArray(qzMap[k])) qN += qzMap[k].length; });
    if (matMap) mN = Object.keys(matMap).filter(function (k) { return k.indexOf("__") !== 0; }).length;
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k) continue;
        lsBytes += (k.length + (localStorage.getItem(k) || "").length) * 2;
      }
    } catch (e) {}
    var pro = !!(window.__skdPro ? window.__skdPro.isPro() : lsGet("pd-kode", ""));
    var simOn = lsGet("pd-kode", "") === "ADMPRO99";
    var tier = document.documentElement.getAttribute("data-perf-tier") || "-";
    var lite = document.documentElement.classList.contains("skd-lite");
    return {
      qN: qN, mN: mN,
      kb: (lsBytes / 1024).toFixed(1),
      pro: pro, simOn: simOn,
      tier: tier, lite: lite
    };
  }

  function getLinks() {
    try {
      var o = JSON.parse(lsGet(LINKS_KEY, "{}"));
      return (o && typeof o === "object") ? o : {};
    } catch (e) { return {}; }
  }

  function closeModal() {
    var ov = document.getElementById("skdAdmOv");
    if (ov) ov.hidden = true;
    document.documentElement.classList.remove("skd-modal-lock");
  }

  function renderPanel(ov) {
    var box = ov.querySelector("#skdAdmBox");
    if (!isAuthed()) {
      box.innerHTML =
        '<div class="adm-hd"><h3>Akses Admin</h3><button type="button" class="adm-x" id="admX" aria-label="Tutup">×</button></div>' +
        '<p class="adm-sub">Masukkan PIN admin untuk membuka panel kontrol lokal.</p>' +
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

    var st = getStats();
    var body = "";
    if (tab === "qa") {
      body =
        '<div class="adm-grid">' +
          '<div class="adm-stat"><small>Sub-bab / Soal</small><b>' + st.mN + ' / ' + st.qN + '</b></div>' +
          '<div class="adm-stat"><small>LocalStorage</small><b>' + st.kb + ' KB</b></div>' +
          '<div class="adm-stat"><small>Status Progres</small><b>' + (st.simOn ? "Simulasi PRO" : (st.pro ? "PRO Asli" : "Gratis")) + '</b></div>' +
          '<div class="adm-stat"><small>Perf Tier / Lite</small><b>' + esc(st.tier) + ' · ' + (st.lite ? "ON" : "OFF") + '</b></div>' +
        '</div>' +
        '<div class="adm-sec">' +
          '<h4>Simulasi &amp; Preview Cepat</h4>' +
          '<div class="adm-acts">' +
            '<button type="button" class="adm-btn pri" id="admTogPro">' + (st.simOn ? "Matikan Simulasi PRO (Kembali Gratis)" : "Aktifkan Simulasi Progres Saya (PRO)") + '</button>' +
            '<button type="button" class="adm-btn" id="admPrevUpd">Preview Pop-up Update</button>' +
            '<button type="button" class="adm-btn" id="admPrevPd">Preview Modal Aktivasi (#pdOv)</button>' +
            '<button type="button" class="adm-btn" id="admTestToast">Test Toast Notifikasi</button>' +
            '<button type="button" class="adm-btn" id="admPingApi">Ping Backend API</button>' +
          '</div>' +
          '<p class="adm-note" id="admQaOut"></p>' +
        '</div>';
    } else if (tab === "data") {
      body =
        '<div class="adm-sec">' +
          '<h4>Kelola Data Lokal &amp; Cache</h4>' +
          '<div class="adm-acts">' +
            '<button type="button" class="adm-btn pri" id="admExpJson">Export Backup JSON</button>' +
            '<button type="button" class="adm-btn" id="admImpJson">Import Backup JSON</button>' +
            '<button type="button" class="adm-btn" id="admRstFlags">Reset Flag Pop-up &amp; Onboarding</button>' +
            '<button type="button" class="adm-btn" id="admClrCache">Bersihkan Cache &amp; SW (Progres Aman)</button>' +
          '</div>' +
          '<input type="file" id="admImpFile" accept="application/json" hidden>' +
        '</div>' +
        '<div class="adm-sec">' +
          '<h4>Ganti PIN Admin (Lokal Perangkat Ini)</h4>' +
          '<div class="adm-pin-form">' +
            '<input type="password" id="admNewPin" inputmode="numeric" maxlength="16" placeholder="PIN baru (min 4 digit)">' +
            '<button type="button" class="adm-btn" id="admSavePin">Simpan PIN</button>' +
          '</div>' +
        '</div>';
    } else {
      var lk = getLinks();
      body =
        '<div class="adm-sec">' +
          '<h4>Shortcut Backend (Tersimpan Lokal, Tidak Ada di Kode Publik)</h4>' +
          '<div class="adm-form">' +
            '<label><span>Google Sheet Donatur / Kode Progres</span><input type="url" id="admLkSheet" placeholder="https://docs.google.com/spreadsheets/..." value="' + esc(lk.sheet || "") + '"></label>' +
            '<label><span>Google Apps Script Editor</span><input type="url" id="admLkGas" placeholder="https://script.google.com/..." value="' + esc(lk.gas || "") + '"></label>' +
            '<label><span>Dashboard Saweria / QRIS</span><input type="url" id="admLkPay" placeholder="https://saweria.co/..." value="' + esc(lk.pay || "") + '"></label>' +
          '</div>' +
          '<div class="adm-acts" style="margin-top:10px">' +
            '<button type="button" class="adm-btn pri" id="admSaveLinks">Simpan Shortcut</button>' +
            (lk.sheet ? '<a class="adm-btn" href="' + esc(lk.sheet) + '" target="_blank" rel="noopener noreferrer">Buka Sheet</a>' : "") +
            (lk.gas ? '<a class="adm-btn" href="' + esc(lk.gas) + '" target="_blank" rel="noopener noreferrer">Buka Apps Script</a>' : "") +
            (lk.pay ? '<a class="adm-btn" href="' + esc(lk.pay) + '" target="_blank" rel="noopener noreferrer">Buka Saweria</a>' : "") +
          '</div>' +
          '<p class="adm-note">Endpoint aktif: <code>' + esc(window.SAKU_ENDPOINT || "(belum diset)") + '</code></p>' +
        '</div>';
    }

    box.innerHTML =
      '<div class="adm-hd"><h3>Panel Admin Terpencil</h3><div class="adm-hd-r"><button type="button" class="adm-btn sm" id="admLock">Kunci</button><button type="button" class="adm-x" id="admX" aria-label="Tutup">×</button></div></div>' +
      '<div class="adm-tabs">' +
        '<button type="button" class="' + (tab === "qa" ? "is-on" : "") + '" data-at="qa">Simulasi &amp; QA</button>' +
        '<button type="button" class="' + (tab === "data" ? "is-on" : "") + '" data-at="data">Data Lokal</button>' +
        '<button type="button" class="' + (tab === "be" ? "is-on" : "") + '" data-at="be">Backend</button>' +
      '</div>' +
      body;

    box.querySelector("#admX").onclick = closeModal;
    box.querySelector("#admLock").onclick = function () { setAuthed(false); renderPanel(ov); };
    box.querySelectorAll("[data-at]").forEach(function (b) {
      b.onclick = function () { tab = b.getAttribute("data-at"); renderPanel(ov); };
    });

    if (tab === "qa") {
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
      box.querySelector("#admTestToast").onclick = function () {
        notify("Test toast admin berhasil.");
      };
      box.querySelector("#admPingApi").onclick = function () {
        var out = box.querySelector("#admQaOut");
        var ep = window.SAKU_ENDPOINT;
        if (!ep) { out.textContent = "SAKU_ENDPOINT tidak ditemukan."; return; }
        var t0 = performance.now();
        out.textContent = "Menguji koneksi ke backend...";
        fetch(ep + "?a=jumlah", { cache: "no-store" })
          .then(function (r) { return r.json(); })
          .then(function (j) {
            out.textContent = "Backend OK (" + Math.round(performance.now() - t0) + " ms) · jumlah=" + (j && j.jumlah != null ? j.jumlah : "-");
          })
          .catch(function (e) { out.textContent = "Gagal ping backend: " + (e && e.message || e); });
      };
    } else if (tab === "data") {
      box.querySelector("#admExpJson").onclick = function () {
        var dump = {};
        try {
          for (var i = 0; i < localStorage.length; i++) {
            var k = localStorage.key(i);
            if (k && k !== PIN_KEY) dump[k] = localStorage.getItem(k);
          }
          var blob = new Blob([JSON.stringify(dump, null, 2)], { type: "application/json" });
          var a = document.createElement("a");
          a.href = URL.createObjectURL(blob);
          a.download = "saku-cpns-admin-backup-" + new Date().toISOString().slice(0, 10) + ".json";
          document.body.appendChild(a);
          a.click();
          a.remove();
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
            Object.keys(obj).forEach(function (k) { if (k !== PIN_KEY) lsSet(k, obj[k]); });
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
    } else {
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
    document.documentElement.classList.add("skd-modal-lock");
    renderPanel(ov);
  }

  /* Trigger utama: Ctrl + Shift + A (tidak terpicu saat sedang mengetik di input/textarea) */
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
