/* ==========================================================================
   Saku CPNS — Akun Google Login & Cloud Sync (Supabase REST + PKCE OAuth)
   Zero external SDK bloat, offline-first, supports legacy Kode Progres link.
   ========================================================================== */
(function () {
  "use strict";
  // Hanya aktif di domain baru (sakucpns.my.id / workers.dev / localhost), tidak mengganggu github.io lama
  if (location.hostname === "yudhapratama14.github.io") return;

  var SB_URL = "https://jokzlpwpezclelocmtnc.supabase.co";
  var SB_KEY = "sb_publishable_pLDf_-p8Zi5CYWjaXf9s3g_AIjtZtf0";
  var SESS_KEY = "skd-sb-sess";
  var VERIF_KEY = "skd-sb-pkce";
  var LAST_SYNC_KEY = "skd-sb-lastsync";

  // Kunci localStorage yang disinkronkan ke cloud (tanpa batas 44 KB)
  var SYNC_EXACT = [
    "mat-read", "arena-best", "arena-hist", "wrong-book", "pd-kode", "pd-nama",
    "skd-notes", "skd-highlights", "skd-bookmarks", "skd-audio-unlocked",
    "skd-drill-hist", "skd-streak", "skd-goal", "skd-fz", "skd-theme",
    "skd-seen-q", "skd-bm-mat"
  ];
  var SYNC_PREFIX = /^(?:cpns-|skd-fx-|skd-quiz-|skd-to-|skd-mat-|qz-)/;

  var state = {
    sess: null,
    syncing: false,
    lastSync: 0,
    legacyCode: "",
    isPro: false,
    pushTimer: null
  };

  function lget(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lset(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function ldel(k) { try { localStorage.removeItem(k); } catch (e) {} }
  function toast(msg, ms) {
    if (typeof window.__skdToast === "function") window.__skdToast(msg, ms || 3000);
  }

  function loadSess() {
    try {
      var raw = lget(SESS_KEY);
      if (!raw) return null;
      var s = JSON.parse(raw);
      return (s && s.access_token && s.user && s.user.id) ? s : null;
    } catch (e) { return null; }
  }

  function saveSess(s) {
    state.sess = s;
    if (s) lset(SESS_KEY, JSON.stringify(s));
    else ldel(SESS_KEY);
    renderButtons();
  }

  /* ---- PKCE Helpers ---- */
  function b64url(buf) {
    var bin = "";
    var bytes = new Uint8Array(buf);
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  async function makePkce() {
    var arr = new Uint8Array(32);
    crypto.getRandomValues(arr);
    var verifier = b64url(arr);
    var digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier));
    var challenge = b64url(digest);
    return { verifier: verifier, challenge: challenge };
  }

  /* ---- Auth Flows ---- */
  async function signInGoogle() {
    try {
      var pkce = await makePkce();
      try { sessionStorage.setItem(VERIF_KEY, pkce.verifier); } catch (e) {}
      lset(VERIF_KEY, pkce.verifier);
      var redirectTo = location.origin + location.pathname;
      var url = SB_URL + "/auth/v1/authorize?provider=google" +
        "&redirect_to=" + encodeURIComponent(redirectTo) +
        "&code_challenge=" + encodeURIComponent(pkce.challenge) +
        "&code_challenge_method=s256";
      location.href = url;
    } catch (e) {
      toast("Gagal memulai login Google. Coba muat ulang halaman.");
    }
  }

  async function handleAuthCallback() {
    var params = new URLSearchParams(location.search);
    var code = params.get("code");
    if (!code) return false;
    var verifier = "";
    try { verifier = sessionStorage.getItem(VERIF_KEY) || ""; } catch (e) {}
    if (!verifier) verifier = lget(VERIF_KEY) || "";
    try { sessionStorage.removeItem(VERIF_KEY); } catch (e) {}
    ldel(VERIF_KEY);

    // Bersihkan ?code= dari URL segera
    try {
      params.delete("code");
      var q = params.toString();
      history.replaceState(null, "", location.pathname + (q ? "?" + q : "") + location.hash);
    } catch (e) {}

    if (!verifier) return false;
    try {
      var res = await fetch(SB_URL + "/auth/v1/token?grant_type=pkce", {
        method: "POST",
        headers: { "apikey": SB_KEY, "Content-Type": "application/json" },
        body: JSON.stringify({ auth_code: code, code_verifier: verifier })
      });
      if (!res.ok) return false;
      var data = await res.json();
      if (data && data.access_token && data.user) {
        data.expires_at = Math.floor(Date.now() / 1000) + (data.expires_in || 3600);
        saveSess(data);
        toast("Berhasil masuk sebagai " + (getUserName(data.user) || data.user.email) + "!");
        await syncPullThenPush(true);
        return true;
      }
    } catch (e) {}
    return false;
  }

  async function ensureFreshToken() {
    var s = state.sess;
    if (!s || !s.access_token) return null;
    var now = Math.floor(Date.now() / 1000);
    if (s.expires_at && s.expires_at - now > 90) return s.access_token;
    if (!s.refresh_token) return s.access_token;
    try {
      var res = await fetch(SB_URL + "/auth/v1/token?grant_type=refresh_token", {
        method: "POST",
        headers: { "apikey": SB_KEY, "Content-Type": "application/json" },
        body: JSON.stringify({ refresh_token: s.refresh_token })
      });
      if (!res.ok) {
        if (res.status === 400 || res.status === 401) saveSess(null);
        return null;
      }
      var next = await res.json();
      if (next && next.access_token) {
        next.expires_at = Math.floor(Date.now() / 1000) + (next.expires_in || 3600);
        if (!next.user) next.user = s.user;
        saveSess(next);
        return next.access_token;
      }
    } catch (e) {}
    return s.access_token;
  }

  async function signOut() {
    var tok = state.sess && state.sess.access_token;
    saveSess(null);
    state.legacyCode = "";
    state.isPro = false;
    closeModal();
    toast("Kamu sudah keluar dari akun Google.");
    if (tok) {
      fetch(SB_URL + "/auth/v1/logout", {
        method: "POST",
        headers: { "apikey": SB_KEY, "Authorization": "Bearer " + tok }
      }).catch(function () {});
    }
  }

  /* ---- Local Progress Snapshot & Merge ---- */
  function collectLocalData() {
    var out = {};
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k || k === SESS_KEY || k === VERIF_KEY) continue;
        if (SYNC_EXACT.indexOf(k) >= 0 || SYNC_PREFIX.test(k)) {
          var v = lget(k);
          if (v != null) out[k] = v;
        }
      }
    } catch (e) {}
    return out;
  }

  function applyCloudData(cloudObj) {
    if (!cloudObj || typeof cloudObj !== "object") return 0;
    var applied = 0;
    Object.keys(cloudObj).forEach(function (k) {
      if (k === SESS_KEY || k === VERIF_KEY) return;
      if (SYNC_EXACT.indexOf(k) < 0 && !SYNC_PREFIX.test(k)) return;
      var cv = cloudObj[k];
      if (typeof cv !== "string") return;
      var lv = lget(k);
      if (lv == null || cv.length > lv.length) {
        lset(k, cv);
        applied++;
      }
    });
    return applied;
  }

  function getUserName(u) {
    if (!u) return "";
    var m = u.user_metadata || {};
    return m.full_name || m.name || (u.email ? u.email.split("@")[0] : "Pengguna");
  }

  function getUserAvatar(u) {
    if (!u) return "";
    var m = u.user_metadata || {};
    return m.avatar_url || m.picture || "";
  }

  /* ---- Cloud Pull & Push ---- */
  async function syncPullThenPush(showNotice) {
    if (!state.sess || state.syncing) return;
    var tok = await ensureFreshToken();
    if (!tok) return;
    state.syncing = true;
    updateModalStatus();
    try {
      var uid = state.sess.user.id;
      var res = await fetch(SB_URL + "/rest/v1/user_progress?user_id=eq." + encodeURIComponent(uid) + "&select=*", {
        headers: { "apikey": SB_KEY, "Authorization": "Bearer " + tok }
      });
      if (res.ok) {
        var rows = await res.json();
        if (Array.isArray(rows) && rows.length) {
          var row = rows[0];
          state.legacyCode = row.legacy_code || "";
          state.isPro = !!row.is_pro;
          if (state.legacyCode && !lget("pd-kode")) lset("pd-kode", state.legacyCode);
          var n = applyCloudData(row.data);
          if (n > 0 && showNotice) toast("Progres dari cloud berhasil dipulihkan (" + n + " data).");
        }
      }
      await syncPushInternal(tok);
    } catch (e) {
    } finally {
      state.syncing = false;
      updateModalStatus();
    }
  }

  async function syncPushInternal(existingTok) {
    if (!state.sess) return false;
    var tok = existingTok || (await ensureFreshToken());
    if (!tok) return false;
    var u = state.sess.user;
    var localCode = (lget("pd-kode") || "").trim().toUpperCase();
    var finalCode = state.legacyCode || localCode || null;
    var payload = {
      user_id: u.id,
      email: u.email || null,
      display_name: getUserName(u) || null,
      avatar_url: getUserAvatar(u) || null,
      legacy_code: finalCode,
      is_pro: !!(state.isPro || finalCode),
      data: collectLocalData(),
      updated_at: new Date().toISOString()
    };
    var res = await fetch(SB_URL + "/rest/v1/user_progress", {
      method: "POST",
      headers: {
        "apikey": SB_KEY,
        "Authorization": "Bearer " + tok,
        "Content-Type": "application/json",
        "Prefer": "resolution=merge-duplicates"
      },
      body: JSON.stringify(payload)
    });
    if (res.ok) {
      state.lastSync = Date.now();
      lset(LAST_SYNC_KEY, String(state.lastSync));
      if (finalCode) state.legacyCode = finalCode;
      if (payload.is_pro) state.isPro = true;
      return true;
    }
    return false;
  }

  function schedulePush() {
    if (!state.sess) return;
    clearTimeout(state.pushTimer);
    state.pushTimer = setTimeout(function () {
      if (!navigator.onLine) return;
      syncPushInternal().then(function () { updateModalStatus(); }).catch(function () {});
    }, 2500);
  }

  async function linkLegacyCode(rawInput) {
    var clean = String(rawInput || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (clean.length !== 8) {
      toast("Kode progres lama harus 8 huruf/angka (contoh: ADMP RO99).");
      return false;
    }
    var formatted = clean.slice(0, 4) + " " + clean.slice(4);
    state.legacyCode = formatted;
    state.isPro = true;
    lset("pd-kode", formatted);
    var ok = await syncPushInternal();
    if (ok) {
      toast("Kode progres lama (" + formatted + ") berhasil ditautkan ke akun Google!");
      renderModalContent();
      return true;
    }
    toast("Gagal menyimpan ke server. Coba lagi saat sinyal stabil.");
    return false;
  }

  /* ---- UI Styling & Rendering ---- */
  function injectStyle() {
    if (document.getElementById("skdSbAuthCss")) return;
    var s = document.createElement("style");
    s.id = "skdSbAuthCss";
    s.textContent =
      ".skd-auth-btn{display:flex;align-items:center;gap:10px;width:100%;padding:9px 12px;border-radius:11px;border:1px solid rgba(15,41,74,.14);background:#fff;color:#0F172A;font:600 13.5px/1.2 var(--font,system-ui,sans-serif);cursor:pointer;transition:background .15s,border-color .15s;text-align:left}" +
      ".skd-auth-btn:hover{background:#F8FAFC;border-color:rgba(15,41,74,.28)}" +
      "html[data-theme='dark'] .skd-auth-btn{background:#161F2E;color:#F1F5F9;border-color:rgba(148,163,184,.2)}" +
      "html[data-theme='dark'] .skd-auth-btn:hover{background:#1E293B}" +
      ".skd-auth-av{width:22px;height:22px;border-radius:50%;object-fit:cover;flex:none;background:#2563EB;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:700}" +
      ".skd-auth-dot{width:7px;height:7px;border-radius:50%;background:#10B981;margin-left:auto;flex:none}" +
      ".skd-auth-tx{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1}" +
      "#skdAuthOv{position:fixed;inset:0;z-index:10120;background:rgba(15,23,42,.52);display:flex;align-items:center;justify-content:center;padding:16px}" +
      "#skdAuthOv[hidden]{display:none!important}" +
      ".skd-auth-card{width:100%;max-width:420px;background:#fff;color:#0F172A;border-radius:18px;padding:20px;box-shadow:0 20px 50px rgba(15,23,42,.25);border:1px solid rgba(15,41,74,.1)}" +
      "html[data-theme='dark'] .skd-auth-card{background:#111827;color:#F1F5F9;border-color:rgba(148,163,184,.18)}" +
      ".skd-auth-hd{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px}" +
      ".skd-auth-hd h3{margin:0;font-size:16px;font-weight:700}" +
      ".skd-auth-x{background:none;border:0;font-size:20px;line-height:1;cursor:pointer;color:inherit;opacity:.65;padding:4px 8px}" +
      ".skd-auth-prof{display:flex;align-items:center;gap:12px;padding:12px;border-radius:12px;background:#F8FAFC;border:1px solid rgba(15,41,74,.08);margin-bottom:14px}" +
      "html[data-theme='dark'] .skd-auth-prof{background:#1E293B;border-color:rgba(148,163,184,.14)}" +
      ".skd-auth-prof img,.skd-auth-prof .skd-auth-av{width:40px;height:40px;font-size:16px}" +
      ".skd-auth-name{font-weight:700;font-size:14.5px;line-height:1.3}" +
      ".skd-auth-mail{font-size:12px;opacity:.7;word-break:break-all}" +
      ".skd-auth-stat{font-size:12.5px;margin:0 0 12px;padding:8px 11px;border-radius:10px;background:#ECFDF5;color:#065F46}" +
      "html[data-theme='dark'] .skd-auth-stat{background:rgba(16,185,129,.15);color:#6EE7B7}" +
      ".skd-auth-row{display:flex;gap:8px;margin-bottom:12px}" +
      ".skd-auth-pri{flex:1;padding:10px 14px;border-radius:11px;border:0;background:#102C52;color:#fff;font-weight:700;font-size:13.5px;cursor:pointer}" +
      "html[data-theme='dark'] .skd-auth-pri{background:#2563EB}" +
      ".skd-auth-sec{padding:10px 14px;border-radius:11px;border:1px solid rgba(15,41,74,.18);background:transparent;color:inherit;font-weight:600;font-size:13.5px;cursor:pointer}" +
      "html[data-theme='dark'] .skd-auth-sec{border-color:rgba(148,163,184,.25)}" +
      ".skd-auth-leg{margin-top:12px;padding-top:12px;border-top:1px dashed rgba(15,41,74,.15)}" +
      "html[data-theme='dark'] .skd-auth-leg{border-top-color:rgba(148,163,184,.2)}" +
      ".skd-auth-leg label{display:block;font-size:12.5px;font-weight:600;margin-bottom:6px}" +
      ".skd-auth-leg input{flex:1;padding:9px 11px;border-radius:10px;border:1px solid rgba(15,41,74,.2);background:transparent;color:inherit;font-size:13.5px;letter-spacing:.08em;text-transform:uppercase}" +
      ".skd-auth-badge{display:inline-flex;align-items:center;gap:6px;font-size:12.5px;font-weight:600;padding:6px 10px;border-radius:8px;background:#DBEAFE;color:#1E40AF}" +
      "html[data-theme='dark'] .skd-auth-badge{background:rgba(37,99,235,.22);color:#93C5FD}";
    document.head.appendChild(s);
  }

  var GOOGLE_SVG =
    '<svg viewBox="0 0 24 24" width="18" height="18" style="flex:none" aria-hidden="true">' +
    '<path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/>' +
    '<path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/>' +
    '<path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/>' +
    '<path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/>' +
    '</svg>';

  function renderButtons() {
    var nav = document.getElementById("nav");
    if (!nav) return;
    var wrap = document.getElementById("skdAuthNavWrap");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.id = "skdAuthNavWrap";
      wrap.style.cssText = "padding:8px 10px 4px;";
      var foot = nav.querySelector(".nav-foot, .nav-kopi, #skdLiteBtn");
      if (foot && foot.parentNode) foot.parentNode.insertBefore(wrap, foot);
      else nav.appendChild(wrap);
    }
    var u = state.sess && state.sess.user;
    if (u) {
      var name = getUserName(u);
      var av = getUserAvatar(u);
      var avHtml = av
        ? '<img class="skd-auth-av" src="' + av + '" alt="" referrerpolicy="no-referrer">'
        : '<span class="skd-auth-av">' + (name.charAt(0).toUpperCase() || "U") + "</span>";
      wrap.innerHTML =
        '<button type="button" class="skd-auth-btn" id="skdAuthBtn">' +
        avHtml + '<span class="skd-auth-tx">' + name + '</span><span class="skd-auth-dot" title="Tersinkron"></span></button>';
    } else {
      wrap.innerHTML =
        '<button type="button" class="skd-auth-btn" id="skdAuthBtn">' +
        GOOGLE_SVG + '<span class="skd-auth-tx">Masuk Google</span></button>';
    }
    var btn = document.getElementById("skdAuthBtn");
    if (btn) btn.onclick = function () { openModal(); };
  }

  function ensureModal() {
    var ov = document.getElementById("skdAuthOv");
    if (ov) return ov;
    ov = document.createElement("div");
    ov.id = "skdAuthOv";
    ov.hidden = true;
    ov.innerHTML = '<div class="skd-auth-card" role="dialog" aria-modal="true" aria-label="Akun Saku CPNS"><div id="skdAuthBody"></div></div>';
    ov.addEventListener("click", function (e) { if (e.target === ov) closeModal(); });
    document.body.appendChild(ov);
    return ov;
  }

  function openModal() {
    ensureModal().hidden = false;
    renderModalContent();
  }

  function closeModal() {
    var ov = document.getElementById("skdAuthOv");
    if (ov) ov.hidden = true;
  }

  function formatSyncTime() {
    if (state.syncing) return "Sedang menyinkronkan ke cloud...";
    var t = state.lastSync || parseInt(lget(LAST_SYNC_KEY) || "0", 10);
    if (!t) return "Siap sinkron otomatis ke cloud (Singapore).";
    var sec = Math.max(0, Math.floor((Date.now() - t) / 1000));
    if (sec < 60) return "Tersinkron ke cloud · baru saja";
    var min = Math.floor(sec / 60);
    if (min < 60) return "Tersinkron ke cloud · " + min + " menit lalu";
    return "Tersinkron ke cloud · " + Math.floor(min / 60) + " jam lalu";
  }

  function updateModalStatus() {
    var el = document.getElementById("skdAuthStat");
    if (el) el.textContent = formatSyncTime();
  }

  function renderModalContent() {
    var body = document.getElementById("skdAuthBody");
    if (!body) return;
    var u = state.sess && state.sess.user;
    if (!u) {
      body.innerHTML =
        '<div class="skd-auth-hd"><h3>Akun Saku CPNS</h3><button type="button" class="skd-auth-x" id="skdAuthX" aria-label="Tutup">×</button></div>' +
        '<p style="margin:0 0 14px;font-size:13.5px;line-height:1.55;opacity:.85">Masuk 1 klik pakai Google biar progres materi, riwayat Tryout CAT, bookmark, dan catatan belajar kamu aman di semua HP &amp; Laptop.</p>' +
        '<button type="button" class="skd-auth-btn" id="skdAuthGo" style="justify-content:center;padding:11px 14px;font-weight:700">' + GOOGLE_SVG + '<span>Lanjutkan dengan Google</span></button>' +
        '<p style="margin:12px 0 0;font-size:12px;opacity:.65;text-align:center">Gratis 100%. Materi &amp; Tryout tetap bisa dipakai tanpa login.</p>';
      body.querySelector("#skdAuthX").onclick = closeModal;
      body.querySelector("#skdAuthGo").onclick = signInGoogle;
      return;
    }

    var name = getUserName(u);
    var av = getUserAvatar(u);
    var avHtml = av
      ? '<img class="skd-auth-av" src="' + av + '" alt="" referrerpolicy="no-referrer">'
      : '<span class="skd-auth-av">' + (name.charAt(0).toUpperCase() || "U") + "</span>";
    var legHtml = state.legacyCode
      ? '<div class="skd-auth-badge">✓ Kode Progres Lama Tertaut: ' + state.legacyCode + '</div>'
      : '<label for="skdAuthLegIn">Punya Kode Progres lama? Tautkan ke akun ini:</label>' +
        '<div class="skd-auth-row"><input id="skdAuthLegIn" type="text" maxlength="12" placeholder="Contoh: ADMP RO99" autocomplete="off"><button type="button" class="skd-auth-sec" id="skdAuthLegBtn">Tautkan</button></div>';

    body.innerHTML =
      '<div class="skd-auth-hd"><h3>Akun Saku CPNS</h3><button type="button" class="skd-auth-x" id="skdAuthX" aria-label="Tutup">×</button></div>' +
      '<div class="skd-auth-prof">' + avHtml + '<div><div class="skd-auth-name">' + name + '</div><div class="skd-auth-mail">' + (u.email || "") + '</div></div></div>' +
      '<div class="skd-auth-stat" id="skdAuthStat">' + formatSyncTime() + '</div>' +
      '<div class="skd-auth-row">' +
        '<button type="button" class="skd-auth-pri" id="skdAuthSync">Sinkron Sekarang</button>' +
        '<button type="button" class="skd-auth-sec" id="skdAuthOut">Keluar</button>' +
      '</div>' +
      '<div class="skd-auth-leg">' + legHtml + '</div>';

    body.querySelector("#skdAuthX").onclick = closeModal;
    body.querySelector("#skdAuthSync").onclick = function () {
      syncPullThenPush(false).then(function () { toast("Progres berhasil disinkronkan ke cloud!"); });
    };
    body.querySelector("#skdAuthOut").onclick = signOut;
    var legBtn = body.querySelector("#skdAuthLegBtn");
    if (legBtn) {
      legBtn.onclick = function () {
        var inp = body.querySelector("#skdAuthLegIn");
        if (inp) linkLegacyCode(inp.value);
      };
    }
  }

  /* ---- Auto-Sync Triggers ---- */
  function hookAutoSync() {
    window.addEventListener("online", function () { if (state.sess) syncPullThenPush(false); });
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "hidden" && state.sess) schedulePush();
    });
    // Hook ringan setiap kali user menyelesaikan aksi belajar (klik tombol latihan/paham/tryout)
    document.addEventListener("click", function (e) {
      if (!state.sess) return;
      var t = e.target && e.target.closest && e.target.closest("button");
      if (!t) return;
      var txt = (t.textContent || "").toLowerCase();
      if (/paham|selesai|kumpul|cek jawaban|simpan|tutup/.test(txt)) schedulePush();
    }, true);
  }

  /* ---- Boot ---- */
  async function boot() {
    injectStyle();
    state.sess = loadSess();
    renderButtons();
    hookAutoSync();
    var loggedInJustNow = await handleAuthCallback();
    if (!loggedInJustNow && state.sess) {
      setTimeout(function () { syncPullThenPush(false); }, 1200);
    }
  }

  window.__skdAuth = {
    open: openModal,
    signIn: signInGoogle,
    signOut: signOut,
    syncNow: function () { return syncPullThenPush(false); },
    getUser: function () { return state.sess ? state.sess.user : null; }
  };

  if (document.readyState !== "loading") boot();
  else document.addEventListener("DOMContentLoaded", boot);
})();
