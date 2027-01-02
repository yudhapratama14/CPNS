/* ==========================================================================
   Saku CPNS — Akun Google Login, Saku Pro & Cloud Sync (Supabase REST + PKCE)
   - Materi, Latihan, Tryout CAT & Pembahasan: 100% Gratis
   - Saku Pro: Cloud Sync lintas perangkat, Rapor Progres, Audio 25 Bab, PDF
   - User lama pemilik Kode Progres: tautkan 1x -> verifikasi asli -> Saku Pro
   ========================================================================== */
(function () {
  "use strict";
  // Pengumuman resmi perpindahan domain khusus pengunjung yudhapratama14.github.io/CPNS
  if (location.hostname === "yudhapratama14.github.io") {
    function showGithubMigration() {
      if (document.getElementById("skdMigOv")) return;
      var savedKode = "";
      try {
        var rawK = String(localStorage.getItem("pd-kode") || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
        if (rawK.length === 8) savedKode = rawK.slice(0, 4) + " " + rawK.slice(4);
      } catch (e) {}
      var st = document.createElement("style");
      st.id = "skdMigCss";
      st.textContent =
        "@keyframes skdBorderSpin{0%{transform:translate(-50%,-50%) rotate(0deg)}100%{transform:translate(-50%,-50%) rotate(360deg)}}" +
        "html.skd-mig-lock,html.skd-mig-lock body{overflow:hidden!important}" +
        "#skdMigOv{position:fixed;inset:0;z-index:99999;background:rgba(15,23,42,.76);display:flex;align-items:center;justify-content:center;padding:16px;overflow-y:auto}" +
        ".skd-mig-shell{position:relative;width:100%;max-width:476px;padding:2.5px;border-radius:20px;overflow:hidden;box-shadow:0 26px 64px rgba(10,22,46,.42)}" +
        ".skd-mig-shell::before{content:'';position:absolute;top:50%;left:50%;width:160%;aspect-ratio:1;background:conic-gradient(from 0deg,#102C52 0deg,#38BDF8 75deg,#E2E8F0 140deg,#10B981 205deg,#F59E0B 280deg,#102C52 360deg);animation:skdBorderSpin 5.5s linear infinite;pointer-events:none}" +
        ".skd-mig-card{position:relative;z-index:1;width:100%;box-sizing:border-box;max-height:calc(92vh - 5px);overflow-y:auto;background:#fff;color:#0F172A;border-radius:17.5px;padding:22px 22px 20px;font-family:var(--font,system-ui,-apple-system,sans-serif)}" +
        "html[data-theme='dark'] .skd-mig-card{background:#111827;color:#F8FAFC}" +
        ".skd-mig-brand{display:flex;align-items:center;gap:10px;margin-bottom:14px}" +
        ".skd-mig-brand img{width:36px;height:36px;border-radius:10px;border:1px solid #E2E8F0;flex:none}" +
        "html[data-theme='dark'] .skd-mig-brand img{border-color:rgba(148,163,184,.22)}" +
        ".skd-mig-brand b{display:block;font-size:14px;font-weight:800;line-height:1.2}" +
        ".skd-mig-brand small{display:block;font-size:11.5px;color:#64748B;font-weight:600;margin-top:1px}" +
        "html[data-theme='dark'] .skd-mig-brand small{color:#94A3B8}" +
        ".skd-mig-route{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:8px 12px;border-radius:10px;background:#F8FAFC;border:1px solid #E2E8F0;margin-bottom:14px;font-size:12px}" +
        "html[data-theme='dark'] .skd-mig-route{background:rgba(255,255,255,.04);border-color:rgba(148,163,184,.16)}" +
        ".skd-mig-old{color:#94A3B8;text-decoration:line-through;font-family:ui-monospace,SFMono-Regular,monospace;font-size:11.5px}" +
        ".skd-mig-new{display:inline-flex;align-items:center;gap:4px;font-weight:800;color:#102C52;background:#EFF6FF;border:1px solid #BFDBFE;padding:3px 9px;border-radius:7px;font-family:ui-monospace,SFMono-Regular,monospace;font-size:12px;text-decoration:none;transition:background .15s,border-color .15s,transform .12s}" +
        ".skd-mig-new:hover{background:#DBEAFE;border-color:#93C5FD;transform:translateY(-1px)}" +
        "html[data-theme='dark'] .skd-mig-new{color:#93C5FD;background:rgba(37,99,235,.22);border-color:rgba(96,165,250,.35)}" +
        ".skd-mig-card h2{margin:0 0 10px;font-size:18.5px;font-weight:800;line-height:1.3;letter-spacing:-.02em;color:inherit}" +
        ".skd-mig-card p{margin:0 0 10px;font-size:13.3px;line-height:1.58;color:#334155}" +
        "html[data-theme='dark'] .skd-mig-card p{color:#CBD5E1}" +
        ".skd-mig-list{margin:12px 0 14px;display:grid;gap:8px;font-size:12.6px;line-height:1.5;color:#1E293B}" +
        "html[data-theme='dark'] .skd-mig-list{color:#E2E8F0}" +
        ".skd-mig-item{padding:10px 12px;border-radius:10px;background:#F8FAFC;border:1px solid #E2E8F0;border-left:3px solid #102C52}" +
        ".skd-mig-item.is-g{border-left-color:#10B981}" +
        "html[data-theme='dark'] .skd-mig-item{background:rgba(255,255,255,.035);border-color:rgba(148,163,184,.16);border-left-color:#3B82F6}" +
        "html[data-theme='dark'] .skd-mig-item.is-g{border-left-color:#34D399}" +
        ".skd-mig-kode{margin:0 0 14px;padding:11px 14px;border-radius:12px;background:#F0FDF4;border:1px solid #BBF7D0;color:#166534;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;font-size:12.5px}" +
        "html[data-theme='dark'] .skd-mig-kode{background:rgba(16,185,129,.12);border-color:rgba(52,211,153,.28);color:#6EE7B7}" +
        ".skd-mig-kode.is-b{background:#EFF6FF;border-color:#BFDBFE;color:#1E3A8A}" +
        "html[data-theme='dark'] .skd-mig-kode.is-b{background:rgba(37,99,235,.16);border-color:rgba(96,165,250,.35);color:#BFDBFE}" +
        ".skd-mig-dlnote{width:100%;margin-top:8px;padding:10px 12px;border-radius:10px;background:#fff;border:1px solid #93C5FD;color:#0F172A;font-size:12.2px;line-height:1.5}" +
        "html[data-theme='dark'] .skd-mig-dlnote{background:#0F172A;border-color:rgba(96,165,250,.4);color:#E2E8F0}" +
        ".skd-mig-dlgo{display:flex;align-items:center;justify-content:center;gap:6px;padding:9px 12px;border-radius:9px;background:#102C52;color:#fff;font-weight:700;font-size:12.5px;text-decoration:none}" +
        "html[data-theme='dark'] .skd-mig-dlgo{background:#2563EB;color:#fff}" +
        ".skd-mig-kode b{font-size:15px;letter-spacing:.08em;display:block;margin-top:2px}" +
        ".skd-mig-copyk{padding:6px 12px;border-radius:8px;border:1px solid currentColor;background:transparent;color:inherit;font-weight:700;font-size:12px;cursor:pointer}" +
        "@keyframes skdWarpBeam{0%{transform:translateX(-160%) skewX(-24deg);opacity:0}20%{opacity:.95}55%{transform:translateX(260%) skewX(-24deg);opacity:0}100%{transform:translateX(260%) skewX(-24deg);opacity:0}}" +
        "@keyframes skdWarpRing{0%{transform:scale(.75);opacity:.8}70%{transform:scale(1.85);opacity:0}100%{transform:scale(1.85);opacity:0}}" +
        "@keyframes skdWarpSpin{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}" +
        "@keyframes skdWarpCore{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}" +
        ".skd-mig-go{position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;gap:11px;width:100%;box-sizing:border-box;padding:14px 18px;border-radius:14px;background-color:#0B2242;background-image:radial-gradient(rgba(147,197,253,.16) 1px,transparent 1px),radial-gradient(circle at 86% 50%,rgba(56,189,248,.28) 0%,transparent 48%),linear-gradient(135deg,#0A1F3D 0%,#14396E 52%,#0B2244 100%);background-size:10px 10px,100% 100%,100% 100%;color:#fff;font-weight:800;font-size:14.2px;letter-spacing:.01em;text-decoration:none;text-align:center;margin-bottom:9px;border:1px solid rgba(147,197,253,.32);box-shadow:0 12px 28px -8px rgba(10,31,61,.68),0 0 0 1px rgba(56,189,248,.14),inset 0 1px 0 rgba(255,255,255,.24),inset 0 -2px 6px rgba(2,6,23,.38);transition:transform .22s cubic-bezier(.22,1,.36,1),box-shadow .22s ease,border-color .22s ease}" +
        ".skd-mig-go::after{content:'';position:absolute;top:-10%;left:0;width:46%;height:120%;background:linear-gradient(90deg,transparent 0%,rgba(125,211,252,.12) 28%,rgba(224,242,254,.36) 50%,rgba(125,211,252,.12) 72%,transparent 100%);pointer-events:none;animation:skdWarpBeam 4.2s cubic-bezier(.4,0,.2,1) infinite}" +
        ".skd-mig-go:hover{transform:translateY(-2px);border-color:rgba(125,211,252,.58);box-shadow:0 16px 32px -8px rgba(14,40,78,.78),0 0 18px -4px rgba(56,189,248,.45),inset 0 1px 0 rgba(255,255,255,.32)}" +
        ".skd-mig-go:active{transform:scale(.985)}" +
        ".skd-mig-go.is-warp{transform:scale(1.02);border-color:#7DD3FC;box-shadow:0 0 28px rgba(56,189,248,.7),inset 0 0 18px rgba(186,230,253,.35)}" +
        ".skd-mig-portal{position:relative;display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;flex:none}" +
        ".skd-mig-portal::before,.skd-mig-portal::after{content:'';position:absolute;inset:1px;border-radius:50%;border:1.5px solid rgba(125,211,252,.72);pointer-events:none;animation:skdWarpRing 2.2s cubic-bezier(.16,1,.3,1) infinite}" +
        ".skd-mig-portal::after{animation-delay:1.1s}" +
        ".skd-mig-pcore{position:relative;z-index:1;width:22px;height:22px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#E0F2FE 0%,#38BDF8 55%,#1D4ED8 100%);color:#08203E;font-size:12.5px;font-weight:900;display:inline-flex;align-items:center;justify-content:center;box-shadow:0 0 10px rgba(56,189,248,.65);animation:skdWarpCore 2.2s ease-in-out infinite}" +
        ".skd-mig-pring{position:absolute;inset:-2px;border-radius:50%;border:1.5px dashed rgba(186,230,253,.6);animation:skdWarpSpin 7s linear infinite;pointer-events:none}" +
        "@media (prefers-reduced-motion:reduce){.skd-mig-shell::before,.skd-mig-go::after,.skd-mig-portal::before,.skd-mig-portal::after,.skd-mig-pcore,.skd-mig-pring{animation:none!important}}" +
        ".skd-mig-row{display:grid;grid-template-columns:1fr 1fr;gap:8px}" +
        ".skd-mig-subbtn{display:inline-flex;align-items:center;justify-content:center;gap:6px;width:100%;padding:9px 12px;border-radius:10px;border:1px solid #CBD5E1;background:#fff;color:#0F172A;font-weight:600;font-size:12.6px;cursor:pointer}" +
        ".skd-mig-subbtn:hover{background:#F8FAFC}" +
        "html[data-theme='dark'] .skd-mig-subbtn{border-color:rgba(148,163,184,.24);background:transparent;color:#F1F5F9}" +
        "html[data-theme='dark'] .skd-mig-subbtn:hover{background:rgba(255,255,255,.06)}";
      document.head.appendChild(st);
      var ov = document.createElement("div");
      ov.id = "skdMigOv";
      ov.setAttribute("role", "dialog");
      ov.setAttribute("aria-modal", "true");
      ov.setAttribute("aria-label", "Saku CPNS pindah ke sakucpns.my.id");
      var destUrl = "https://sakucpns.my.id/?from=github" + (savedKode ? "#mk=" + savedKode.replace(/\s+/g, "") : "");
      async function buildRichMigUrl() {
        var parts = [];
        if (savedKode) parts.push("mk=" + savedKode.replace(/\s+/g, ""));
        try {
          var fullKeys = [
            "skd-progress", "skd-lt-state", "skd-bab-hwm", "skd-mat-100",
            "mat-read", "mat-paham", "sk-done", "arena-best", "arena-hist",
            "skd-skorlog", "skd-radar", "skd-radar-to", "skd-drill-hist",
            "skd-drill-types", "skd-streak", "skd-day", "skd-actlog",
            "skd-read-babs", "rk-nama", "skd-nama", "skd-target", "skd-plan",
            "skd-pomo-total", "skd-freeze", "skd-roadmap-30", "skd-custom-plan",
            "skd-todo-v454", "skd-notes", "skd-bab-hl", "skd-bookmarks-v419", "wrong-book"
          ];
          var coreKeys = [
            "skd-progress", "skd-lt-state", "skd-bab-hwm", "skd-mat-100",
            "mat-read", "mat-paham", "sk-done", "arena-best", "arena-hist",
            "skd-skorlog", "skd-radar", "skd-radar-to", "skd-drill-hist",
            "skd-streak", "skd-day", "skd-actlog", "skd-read-babs",
            "rk-nama", "skd-nama", "skd-target"
          ];
          function collectMig(keyList, slim) {
            var mpObj = {};
            keyList.forEach(function (k) {
              var v = localStorage.getItem(k);
              if (!v || v === "{}" || v === "[]") return;
              if (k === "arena-hist") {
                try {
                  var ah = JSON.parse(v);
                  if (Array.isArray(ah)) {
                    v = JSON.stringify(ah.slice(0, slim ? 20 : 40).map(function (r) {
                      if (!r || typeof r !== "object") return r;
                      var cp = Object.assign({}, r);
                      delete cp.all;
                      delete cp.rev;
                      return cp;
                    }));
                  }
                } catch (e) {}
              } else if (k === "wrong-book") {
                try {
                  var wb = JSON.parse(v);
                  if (Array.isArray(wb) && wb.length > 25) v = JSON.stringify(wb.slice(-25));
                } catch (e) {}
              }
              mpObj[k] = v;
            });
            return mpObj;
          }
          var toB64Url = function (u8) {
            var bin = "";
            for (var i = 0; i < u8.length; i++) bin += String.fromCharCode(u8[i]);
            return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
          };
          var encodeObj = async function (obj) {
            if (!Object.keys(obj).length) return "";
            var rawBytes = new TextEncoder().encode(JSON.stringify(obj));
            if (window.CompressionStream && typeof Blob === "function") {
              try {
                var gzStream = new Blob([rawBytes]).stream().pipeThrough(new CompressionStream("gzip"));
                var gzBuf = await Promise.race([
                  new Response(gzStream).arrayBuffer(),
                  new Promise(function (_, rej) { setTimeout(function () { rej(new Error("to")); }, 2500); })
                ]);
                var gzB64 = toB64Url(new Uint8Array(gzBuf));
                if (gzB64.length <= 32000) return "mgz=" + gzB64;
              } catch (e) {}
            }
            var plainB64 = toB64Url(rawBytes);
            if (plainB64.length <= 14000) return "mp=" + plainB64;
            return "";
          };
          var enc = await encodeObj(collectMig(fullKeys, false));
          if (!enc) enc = await encodeObj(collectMig(coreKeys, true));
          if (enc) parts.push(enc);
        } catch (e) {}
        return "https://sakucpns.my.id/?from=github" + (parts.length ? "#" + parts.join("&") : "");
      }
      var localSummary = "";
      try {
        var prO = JSON.parse(localStorage.getItem("skd-progress") || "{}");
        var ahA = JSON.parse(localStorage.getItem("arena-hist") || "[]");
        var dhA = JSON.parse(localStorage.getItem("skd-drill-hist") || "[]");
        var mrO = JSON.parse(localStorage.getItem("mat-read") || "{}");
        var stO = JSON.parse(localStorage.getItem("skd-streak") || "{}");
        var pN = (prO && typeof prO === "object") ? Object.keys(prO).length : 0;
        var aN = Array.isArray(ahA) ? ahA.length : 0;
        var dN = Array.isArray(dhA) ? dhA.length : 0;
        var mN = (mrO && typeof mrO === "object") ? Object.keys(mrO).length : 0;
        var sN = (stO && (stO.cur || stO.best)) ? (stO.cur || stO.best) : 0;
        var bits = [];
        if (pN) bits.push(pN + " catatan latihan");
        if (aN) bits.push(aN + " riwayat tryout");
        if (dN && !pN) bits.push(dN + " sesi drilling");
        if (mN) bits.push(mN + " bab dibaca");
        if (sN) bits.push("streak " + sN + " hari");
        if (bits.length) localSummary = bits.join(" · ");
      } catch (e) {}
      ov.innerHTML =
        '<div class="skd-mig-shell"><div class="skd-mig-card">' +
          '<div class="skd-mig-brand">' +
            '<img src="./icon-192.png" alt="Saku CPNS" width="36" height="36">' +
            '<div><b>Saku CPNS</b><small>Pengumuman Pindah Alamat Resmi</small></div>' +
          '</div>' +
          '<div class="skd-mig-route">' +
            '<span class="skd-mig-old">yudhapratama14.github.io/CPNS</span>' +
            '<span aria-hidden="true">→</span>' +
            '<a class="skd-mig-new" href="' + destUrl + '">sakucpns.my.id ↗</a>' +
          '</div>' +
          '<h2>Mohon Maaf Sebesar-Besarnya, Saku CPNS Resmi Pindah ke sakucpns.my.id</h2>' +
          '<p>Halo Pejuang CPNS, aku sebagai pembuat Saku CPNS memohon maaf yang sebesar-besarnya atas ketidaknyamanan perpindahan alamat web ini.</p>' +
          '<p>Perpindahan ke <b>sakucpns.my.id</b> dilakukan karena <b>aku benar-benar mendengar seluruh saran dan masukan dari teman-teman sekalian</b> untuk meng-upgrade web ini agar jauh lebih cepat, lebih ringan di HP/laptop, bebas lag, dan kini hadir dengan <b>fitur Akun Google</b> supaya progres belajarmu aman di semua perangkat.</p>' +
          '<div class="skd-mig-list">' +
            '<div class="skd-mig-item is-g"><b>Belajar Tetap Gratis:</b> Semua 25 Bab Materi TWK/TIU/TKP, Latihan Soal, Tryout CAT 110 Soal &amp; Pembahasan tetap 100% gratis seperti biasa.</div>' +
            '<div class="skd-mig-item"><b>Khusus Pemilik Kode Progres Lama:</b> Kalau sebelumnya kamu sudah pernah aktivasi fitur tambahan <b>Progres Cloud &amp; Audio</b>, <b>tidak perlu bayar lagi</b>. Cukup buka <b>sakucpns.my.id</b> → <b>Progres Saya</b> → masuk Google → tautkan kode lamamu sekali, langsung aktif permanen.</div>' +
          '</div>' +
          (localSummary
            ? '<div class="skd-mig-kode is-b"><div><span>Progres lokal terdeteksi (<strong style="font-weight:700">otomatis ikut terbawa</strong> saat klik Beralih):</span><b style="font-size:13px;letter-spacing:0">' + localSummary + '</b></div><button type="button" class="skd-mig-copyk" id="skdMigDlJson">Unduh Cadangan</button></div>'
            : '') +
          (savedKode
            ? '<div class="skd-mig-kode"><div><span>Kode Progres lama di perangkat ini terdeteksi:</span><b>' + savedKode + '</b></div><button type="button" class="skd-mig-copyk" id="skdMigCopyK">Salin Kode</button></div>'
            : '') +
          '<a class="skd-mig-go" id="skdMigGo" href="' + destUrl + '"><span id="skdMigGoTx">Beralih &amp; Bawa Progres ke sakucpns.my.id</span><span class="skd-mig-portal" aria-hidden="true"><span class="skd-mig-pring"></span><span class="skd-mig-pcore">→</span></span></a>' +
          '<div class="skd-mig-row">' +
            '<button type="button" class="skd-mig-subbtn" id="skdMigShare"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg><span>Bagikan ke Teman</span></button>' +
            '<button type="button" class="skd-mig-subbtn" id="skdMigCopyU"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg><span>Salin Link</span></button>' +
          '</div>' +
          '<div style="text-align:center;margin-top:10px"><button type="button" id="skdMigClose" style="background:none;border:0;color:#64748B;font-size:12px;font-weight:600;text-decoration:underline;cursor:pointer;padding:4px 8px">Tutup sementara (cek / simpan progres di web lama dulu)</button></div>' +
        '</div></div>';
      document.documentElement.classList.add("skd-mig-lock");
      document.body.appendChild(ov);
      var goA = document.getElementById("skdMigGo");
      var topNew = ov.querySelector(".skd-mig-new");
      var doTeleport = async function (e) {
        e.preventDefault();
        if (goA) goA.classList.add("is-warp");
        var tx = document.getElementById("skdMigGoTx");
        if (tx) tx.textContent = "Membawa seluruh progresmu ke sakucpns.my.id...";
        var finalUrl = destUrl;
        try { finalUrl = await buildRichMigUrl(); } catch (_) {}
        setTimeout(function () { location.href = finalUrl; }, 160);
      };
      if (goA) goA.onclick = doTeleport;
      if (topNew) topNew.onclick = doTeleport;
      var ck = document.getElementById("skdMigCopyK");
      if (ck) ck.onclick = function () {
        if (navigator.clipboard) navigator.clipboard.writeText(savedKode.replace(/\s+/g, "")).catch(function () {});
        ck.textContent = "Tersalin ✓";
      };
      var dlBtn = document.getElementById("skdMigDlJson");
      if (dlBtn) dlBtn.onclick = function () {
        try {
          var dump = {};
          for (var i = 0; i < localStorage.length; i++) {
            var k = localStorage.key(i);
            if (!k || /^(skd-offline-|skd-cache-|skd-sw-|skd-sb-)/.test(k)) continue;
            if (/^(skd-|arena-|mat-|wrong-book|rk-nama|sk-done|pd-kode)/.test(k)) {
              var val = localStorage.getItem(k);
              if (val != null && val.length < 400000) dump[k] = val;
            }
          }
          var blob = new Blob([JSON.stringify({ v: 1, t: Date.now(), data: dump })], { type: "application/json" });
          var blobUrl = URL.createObjectURL(blob);
          var a = document.createElement("a");
          a.href = blobUrl;
          a.download = "cadangan-saku-cpns.json";
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(function () { try { URL.revokeObjectURL(blobUrl); } catch (e) {} }, 4000);
          dlBtn.textContent = "Terunduh ✓";
          var impUrl = "https://sakucpns.my.id/?import=1" + (savedKode ? "#mk=" + savedKode.replace(/\s+/g, "") : "");
          var noteEl = document.getElementById("skdMigDlNote");
          if (!noteEl) {
            noteEl = document.createElement("div");
            noteEl.id = "skdMigDlNote";
            noteEl.className = "skd-mig-dlnote";
            dlBtn.parentNode.appendChild(noteEl);
          }
          noteEl.innerHTML =
            "<div style='margin-bottom:8px'><strong style='font-weight:800'>Langkah 1 selesai!</strong> File <code style='font-weight:700'>cadangan-saku-cpns.json</code> sudah tersimpan di perangkatmu.</div>" +
            "<div style='margin-bottom:9px'>Sekarang klik tombol di bawah untuk langsung masuk ke halaman <strong style='font-weight:700'>Impor Progres</strong> di <strong style='font-weight:700'>sakucpns.my.id</strong>, lalu pilih file yang barusan diunduh:</div>" +
            "<a class='skd-mig-dlgo' href='" + impUrl + "'>Lanjut ke sakucpns.my.id &amp; Impor File →</a>";
        } catch (e) {}
      };
      var clBtn = document.getElementById("skdMigClose");
      if (clBtn) clBtn.onclick = function () {
        document.documentElement.classList.remove("skd-mig-lock");
        ov.remove();
      };
      var cs = document.getElementById("skdMigShare");
      if (cs) cs.onclick = function () {
        var msg = "Eh, Saku CPNS sekarang resmi pindah alamat ke https://sakucpns.my.id ya! Lebih ngebut, bebas lag, udah ada login Google, dan materi + tryout CAT-nya tetap 100% gratis!";
        if (navigator.share) {
          navigator.share({ title: "Saku CPNS Pindah ke sakucpns.my.id", text: msg, url: "https://sakucpns.my.id" }).catch(function () {});
        } else {
          window.open("https://wa.me/?text=" + encodeURIComponent(msg), "_blank", "noopener");
        }
      };
      var cu = document.getElementById("skdMigCopyU");
      if (cu) cu.onclick = function () {
        if (navigator.clipboard) navigator.clipboard.writeText("https://sakucpns.my.id").catch(function () {});
        cu.querySelector("span").textContent = "Link tersalin ✓";
      };
    }
    if (document.readyState !== "loading") showGithubMigration();
    else document.addEventListener("DOMContentLoaded", showGithubMigration);
    return;
  }

  var SB_URL = "https://jokzlpwpezclelocmtnc.supabase.co";
  var SB_KEY = "sb_publishable_pLDf_-p8Zi5CYWjaXf9s3g_AIjtZtf0";
  var SESS_KEY = "skd-sb-sess";
  var VERIF_KEY = "skd-sb-pkce";
  var LAST_SYNC_KEY = "skd-sb-lastsync";
  var PRO_CACHE_KEY = "skd-sb-pro";

  var SYNC_EXACT = [
    "skd-progress", "skd-lt-state", "skd-bab-hwm", "skd-mat-100", "skd-agama",
    "skd-roadmap-30", "skd-custom-plan", "skd-drill-hist", "skd-drill-types",
    "skd-highlights", "arena-best", "arena-hist", "arena-hist-del", "arena-prof",
    "wrong-book", "skd-radar", "skd-radar-to", "skd-day", "skd-glo", "rk-nama", "rk-instansi",
    "skd-nama", "skd-onb", "skd-plan", "skd-target", "skd-skorlog", "skd-pers",
    "skd-streak", "skd-freeze", "mat-read", "mat-paham", "sk-done", "skd-actlog", "skd-time",
    "skd-pg-prof", "skd-pomo-total", "skd-fav-q", "skd-notes", "skd-bab-hl", "skd-sm2",
    "skd-bookmarks-v419", "skd-todo-v454", "skd-read-babs", "skd-last-bab",
    "skd-screentime-v452", "skd-read-pos-v1", "skd-mat-marks-v1",
    "pd-kode", "pd-nama", "skd-bookmarks", "skd-audio-unlocked", "skd-goal",
    "skd-fz", "skd-theme", "skd-seen-q", "skd-bm-mat", "skd-seen-to", "skd-mix-seen-v1"
  ];
  var SYNC_PREFIX = /^(?:cpns-|skd-fx-|skd-quiz-|skd-to-|skd-mat-|qz-)/;

  var state = {
    sess: null,
    syncing: false,
    linking: false,
    linkErr: "",
    lastSync: 0,
    legacyCode: "",
    isPro: false,
    pushTimer: null
  };

  function lget(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lset(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function ldel(k) { try { localStorage.removeItem(k); } catch (e) {} }
  function escHtml(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }
  function toast(msg, ms) {
    if (typeof window.__skdToast === "function") window.__skdToast(msg, ms || 3200);
  }

  function hasLocalPro() {
    try {
      if (state.isPro || lget(PRO_CACHE_KEY) === "1") return true;
      if (lget("pd-kode")) return true;
    } catch (e) {}
    return false;
  }

  // Sambungkan status Pro dari akun Google ke global window.__skdPro
  function patchGlobalPro() {
    if (window.__skdPro && !window.__skdPro.__sbPatched) {
      var origIsPro = window.__skdPro.isPro;
      window.__skdPro.isPro = function () {
        return hasLocalPro() || (typeof origIsPro === "function" && !!origIsPro());
      };
      window.__skdPro.__sbPatched = true;
    }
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
    else { ldel(SESS_KEY); ldel(PRO_CACHE_KEY); }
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
    return { verifier: verifier, challenge: b64url(digest) };
  }

  /* ---- Auth Flows ---- */
  async function signInGoogle() {
    try {
      var pkce = await makePkce();
      try { sessionStorage.setItem(VERIF_KEY, pkce.verifier); } catch (e) {}
      lset(VERIF_KEY, pkce.verifier);
      var redirectTo = location.origin + location.pathname;
      location.href = SB_URL + "/auth/v1/authorize?provider=google" +
        "&redirect_to=" + encodeURIComponent(redirectTo) +
        "&code_challenge=" + encodeURIComponent(pkce.challenge) +
        "&code_challenge_method=s256";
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
        await syncAccountProfile(true);
        // v605: Auto-tautkan kode lama yang terbawa dari github.io setelah login Google selesai
        var pendMk = String(lget("skd-pending-mk") || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
        if (!state.isPro && pendMk.length === 8) {
          ldel("skd-pending-mk");
          await linkLegacyCode(pendMk);
        }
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
  function collectLocalData(compact) {
    var out = {};
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k || k === SESS_KEY || k === VERIF_KEY) continue;
        if (SYNC_EXACT.indexOf(k) >= 0 || SYNC_PREFIX.test(k)) {
          if (compact && (k === "skd-actlog" || k === "skd-screentime-v452" || k === "skd-highlights" || /^skd-fx-/.test(k))) continue;
          var v = lget(k);
          if (v == null) continue;
          if (compact && k === "arena-hist" && v.length > 35000) {
            try {
              var ah = JSON.parse(v);
              if (Array.isArray(ah)) {
                var hsigFn = function (x) {
                  if (!x) return "";
                  var h = 5381, t = (x.id || "") + "|" + (x.q || "") + "|" + JSON.stringify(x.o || []);
                  for (var hi = 0; hi < t.length; hi++) h = (h * 33 ^ t.charCodeAt(hi)) >>> 0;
                  return h.toString(36);
                };
                v = JSON.stringify(ah.slice(0, 25).map(function (r) {
                  if (!r || typeof r !== "object") return r;
                  var outR = { id: r.id, t: r.t, pk: r.pk, prof: r.prof, total: r.total, tmax: r.tmax, allOk: r.allOk, twk: r.twk, tiu: r.tiu, tkp: r.tkp };
                  if (Array.isArray(r.all) && r.all.length) {
                    outR.ans = r.all.map(function (z) { return z && z.a !== undefined ? z.a : -1; });
                    outR.sg = r.all.map(function (z) { return hsigFn(z && z.x); });
                  } else if (Array.isArray(r.ans) && Array.isArray(r.sg)) {
                    outR.ans = r.ans;
                    outR.sg = r.sg;
                  }
                  return outR;
                }));
              }
            } catch (e) {}
          }
          if (compact && v.length > 45000) continue;
          out[k] = v;
        }
      }
    } catch (e) {}
    return out;
  }

  var MERGE_OBJ_KEYS = {
    "skd-progress": 1, "skd-lt-state": 1, "mat-read": 1, "mat-paham": 1,
    "skd-bab-hwm": 1, "skd-mat-100": 1, "sk-done": 1, "skd-notes": 1, "skd-bab-hl": 1,
    "arena-best": 1, "skd-read-babs": 1, "skd-radar": 1, "skd-radar-to": 1,
    "skd-actlog": 1, "skd-day": 1, "skd-streak": 1
  };
  var MERGE_ARR_KEYS = {
    "arena-hist": 1, "skd-skorlog": 1, "skd-drill-hist": 1, "wrong-book": 1, "skd-bookmarks-v419": 1
  };

  var needCoreReload = false;
  function maybeReloadAfterSync() {
    if (!needCoreReload) return;
    needCoreReload = false;
    try {
      var sig = String((lget("skd-progress") || "").length) + ":" + String((lget("arena-hist") || "").length) + ":" + String((lget("skd-lt-state") || "").length);
      if (sessionStorage.getItem("skd-sb-reloaded-sig") !== sig) {
        sessionStorage.setItem("skd-sb-reloaded-sig", sig);
        setTimeout(function () { location.reload(); }, 450);
      }
    } catch (e) {}
  }

  var CORE_RELOAD_KEYS = {
    "skd-progress": 1, "skd-lt-state": 1, "arena-hist": 1, "skd-skorlog": 1,
    "skd-radar": 1, "skd-radar-to": 1, "skd-drill-hist": 1,
    "skd-streak": 1, "skd-actlog": 1, "mat-read": 1, "mat-paham": 1, "sk-done": 1
  };
  var cloudHadData = false;
  function hasCoreLocalData() {
    try {
      var pr = JSON.parse(lget("skd-progress") || "{}");
      if (pr && typeof pr === "object" && Object.keys(pr).length > 0) return true;
      var ah = JSON.parse(lget("arena-hist") || "[]");
      if (Array.isArray(ah) && ah.length > 0) return true;
      var dh = JSON.parse(lget("skd-drill-hist") || "[]");
      if (Array.isArray(dh) && dh.length > 0) return true;
      var mr = JSON.parse(lget("mat-read") || "{}");
      if (mr && typeof mr === "object" && Object.keys(mr).length > 0) return true;
    } catch (e) {}
    return false;
  }

  function applyCloudData(cloudObj) {
    if (!cloudObj || typeof cloudObj !== "object") return 0;
    var applied = 0;
    var hadCoreUpdate = false;
    Object.keys(cloudObj).forEach(function (k) {
      if (k === SESS_KEY || k === VERIF_KEY) return;
      if (SYNC_EXACT.indexOf(k) < 0 && !SYNC_PREFIX.test(k)) return;
      var cv = cloudObj[k];
      if (typeof cv !== "string" || !cv) return;
      var lv = lget(k);
      if (lv == null || lv === "" || lv === "{}" || lv === "[]") {
        lset(k, cv);
        applied++;
        if (CORE_RELOAD_KEYS[k]) hadCoreUpdate = true;
        return;
      }
      if (MERGE_OBJ_KEYS[k]) {
        try {
          var co = JSON.parse(cv), lo = JSON.parse(lv);
          if (co && typeof co === "object" && !Array.isArray(co) && lo && typeof lo === "object" && !Array.isArray(lo)) {
            var changed = false;
            var merged = Object.assign({}, co, lo);
            if (k === "arena-best" || k === "skd-actlog") {
              Object.keys(co).forEach(function (bk) {
                var cvn = +co[bk] || 0, lvn = +lo[bk] || 0;
                if (cvn > lvn) {
                  merged[bk] = cvn;
                  changed = true;
                } else if (lvn > 0) {
                  merged[bk] = lvn;
                }
              });
            } else if (k === "skd-day") {
              var cd = String(co.d || ""), ld = String(lo.d || "");
              if (cd > ld) {
                merged = Object.assign({}, co);
                changed = true;
              } else if (cd === ld && (+co.n || 0) > (+lo.n || 0)) {
                merged = { d: ld, n: +co.n };
                changed = true;
              } else {
                merged = Object.assign({}, lo);
              }
            } else if (k === "skd-streak") {
              var cLast = String(co.last || co.d || ""), lLast = String(lo.last || lo.d || "");
              var cCur = +(co.cur != null ? co.cur : co.n) || 0;
              var lCur = +(lo.cur != null ? lo.cur : lo.n) || 0;
              var bestV = Math.max(+co.best || 0, +lo.best || 0, cCur, lCur);
              var pick = (cLast > lLast || (cLast === lLast && cCur > lCur)) ? co : lo;
              var nextCur = +(pick.cur != null ? pick.cur : pick.n) || 0;
              if (lLast && cLast && lLast > cLast && cCur > lCur) {
                var dayGap = Math.round((new Date(lLast + "T12:00:00") - new Date(cLast + "T12:00:00")) / 86400000);
                if (dayGap === 1) {
                  nextCur = cCur + 1;
                  bestV = Math.max(bestV, nextCur);
                }
              }
              merged = Object.assign({}, pick, { best: bestV });
              if (pick.cur != null || co.cur != null || lo.cur != null) merged.cur = nextCur;
              else merged.n = nextCur;
              if (JSON.stringify(merged) !== JSON.stringify(lo)) changed = true;
            } else {
              Object.keys(co).forEach(function (ck) {
                if (!Object.prototype.hasOwnProperty.call(lo, ck)) changed = true;
              });
            }
            if (changed) {
              lset(k, JSON.stringify(merged));
              applied++;
              if (CORE_RELOAD_KEYS[k]) hadCoreUpdate = true;
            }
            return;
          }
        } catch (e) {}
      }
      if (MERGE_ARR_KEYS[k]) {
        try {
          var ca = JSON.parse(cv), la = JSON.parse(lv);
          if (Array.isArray(ca) && Array.isArray(la)) {
            var byId = {}, order = [];
            var histRank = function (it) {
              if (!it || typeof it !== "object") return 0;
              if (Array.isArray(it.all) && it.all.length) return 3;
              if (Array.isArray(it.ans) && it.ans.length && Array.isArray(it.sg) && it.sg.length) return 2;
              if (Array.isArray(it.rev) && it.rev.length) return 1;
              return 0;
            };
            var upgraded = false;
            la.concat(ca).forEach(function (item) {
              if (!item) return;
              var id = item.t ? String(item.t) : (item.q ? String(item.q).slice(0, 60) : JSON.stringify(item).slice(0, 60));
              if (!byId[id]) {
                byId[id] = item;
                order.push(id);
              } else if (k === "arena-hist" && histRank(item) > histRank(byId[id])) {
                byId[id] = item;
                upgraded = true;
              }
            });
            var out = order.map(function (id) { return byId[id]; });
            if (out.length > la.length || upgraded) {
              if (out.length > 120) out = k === "arena-hist" ? out.slice(0, 120) : out.slice(-120);
              lset(k, JSON.stringify(out));
              applied++;
              if (k === "arena-hist" || k === "skd-drill-hist") hadCoreUpdate = true;
            }
            return;
          }
        } catch (e) {}
      }
      if (cv.length > lv.length) {
        lset(k, cv);
        applied++;
      }
    });
    if (hadCoreUpdate) {
      needCoreReload = true;
      try { window.dispatchEvent(new Event("skd-pd-change")); } catch (e) {}
    }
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

  /* ---- Cloud Profile & Pro Sync ---- */
  async function syncAccountProfile(showNotice) {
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
      // v605 ANTI-WIPE: Jika GET dari Supabase gagal, JANGAN pernah lanjut push data lokal yang mungkin masih kosong!
      if (!res.ok) {
        if (showNotice) toast("Gagal memuat data cloud sementara. Coba klik Sinkron Sekarang sebentar lagi.");
        return;
      }
      var rows = await res.json();
      if (Array.isArray(rows) && rows.length) {
        var row = rows[0];
        state.legacyCode = row.legacy_code || "";
        state.isPro = !!(row.is_pro || row.legacy_code);
        if (row.data && typeof row.data === "object" && Object.keys(row.data).length > 0) cloudHadData = true;
        if (state.isPro) lset(PRO_CACHE_KEY, "1");
        if (state.legacyCode && !lget("pd-kode")) lset("pd-kode", state.legacyCode);
        if (state.isPro) {
          var n = applyCloudData(row.data);
          if (n > 0 && showNotice) toast("Progres Saku Pro berhasil dipulihkan (" + n + " data).");
        }
      }
      // Jika user sudah punya kode lama lokal, otomatis sinkronkan status Pro-nya
      if (!state.isPro && lget("pd-kode")) {
        state.legacyCode = lget("pd-kode");
        state.isPro = true;
        lset(PRO_CACHE_KEY, "1");
      }
      // v587: Tarik otomatis progres lama dari server sebelumnya dengan DecompressionStream anti-deadlock
      if (state.legacyCode && state.legacyCode !== "ADMPRO99" && lget("skd-sb-legacy-pulled-v3") !== state.legacyCode && window.SAKU_ENDPOINT) {
        var rawDevAuto = lget("rk-dev") || "";
        var devIdAuto = /^[a-z0-9]{8,40}$/i.test(rawDevAuto)
          ? rawDevAuto
          : ("sb" + String(state.sess.user.id || "web12345").replace(/[^a-z0-9]/gi, "").slice(0, 18));
        var pulledN = await pullLegacyFromSheets(window.SAKU_ENDPOINT, state.legacyCode, devIdAuto);
        if (pulledN > 0) {
          lset("skd-sb-legacy-pulled-v3", state.legacyCode);
          toast("Progres lama dari web sebelumnya (" + pulledN + " data) berhasil dipulihkan!");
        }
      }
      await syncPushInternal(tok);
      renderButtons();
      renderModalContent();
      maybeReloadAfterSync();
    } catch (e) {
    } finally {
      state.syncing = false;
      updateModalStatus();
    }
  }

  async function syncPushInternal(existingTok) {
    if (!state.sess) return { ok: false, status: 0, detail: "no_session" };
    var tok = existingTok || (await ensureFreshToken());
    if (!tok) return { ok: false, status: 401, detail: "no_token" };
    var u = state.sess.user;
    var isProNow = hasLocalPro();
    var rawLocalCode = String(lget("pd-kode") || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
    var finalLegacy = (state.legacyCode || (rawLocalCode.length === 8 ? rawLocalCode : "") || null);

    function makePayload(compact) {
      var dataObj = isProNow ? collectLocalData(compact) : {};
      if (!compact) {
        try {
          if (JSON.stringify(dataObj).length > 160000) dataObj = collectLocalData(true);
        } catch (e) {}
      }
      var obj = {
        user_id: u.id,
        email: u.email || null,
        display_name: getUserName(u) || null,
        avatar_url: getUserAvatar(u) || null,
        legacy_code: finalLegacy,
        is_pro: isProNow,
        updated_at: new Date().toISOString()
      };
      // v605 ANTI-WIPE: Jangan pernah timpa kolom data di Supabase dengan objek kosong jika cloud sudah punya data
      if (!cloudHadData || hasCoreLocalData()) {
        obj.data = dataObj;
      }
      return obj;
    }

    async function doPost(useTok, payloadObj) {
      var res = await fetch(SB_URL + "/rest/v1/user_progress?on_conflict=user_id", {
        method: "POST",
        headers: {
          "apikey": SB_KEY,
          "Authorization": "Bearer " + useTok,
          "Content-Type": "application/json",
          "Prefer": "resolution=merge-duplicates,return=minimal"
        },
        body: JSON.stringify(payloadObj)
      });
      var txt = "";
      if (!res.ok) { try { txt = await res.text(); } catch (e) {} }
      return { ok: res.ok, status: res.status, detail: txt };
    }

    async function doPatch(useTok, payloadObj) {
      var bodyObj = Object.assign({}, payloadObj);
      delete bodyObj.user_id;
      var res = await fetch(SB_URL + "/rest/v1/user_progress?user_id=eq." + encodeURIComponent(u.id), {
        method: "PATCH",
        headers: {
          "apikey": SB_KEY,
          "Authorization": "Bearer " + useTok,
          "Content-Type": "application/json",
          "Prefer": "return=minimal"
        },
        body: JSON.stringify(bodyObj)
      });
      var txt = "";
      if (!res.ok) { try { txt = await res.text(); } catch (e) {} }
      return { ok: res.ok, status: res.status, detail: txt };
    }

    var p1 = makePayload(false);
    var patchOnly = (p1.data === undefined);
    var out = patchOnly ? await doPatch(tok, p1) : await doPost(tok, p1);
    if (!out.ok && out.status === 401 && state.sess && state.sess.refresh_token) {
      state.sess.expires_at = 0;
      var freshTok = await ensureFreshToken();
      if (freshTok) {
        tok = freshTok;
        out = patchOnly ? await doPatch(tok, p1) : await doPost(tok, p1);
      }
    }
    var isDup = out.status === 409 || /23505|duplicate|unique/i.test(out.detail || "");
    if (!out.ok && !isDup && !patchOnly) {
      var p2 = makePayload(true);
      out = await doPatch(tok, p2);
      isDup = out.status === 409 || /23505|duplicate|unique/i.test(out.detail || "");
      if (!out.ok && !isDup) {
        out = await doPost(tok, p2);
      }
    }
    if (out.ok) {
      if (isProNow) {
        state.lastSync = Date.now();
        lset(LAST_SYNC_KEY, String(state.lastSync));
      }
      return { ok: true, status: out.status };
    }
    return out;
  }

  function schedulePush() {
    if (!state.sess || !hasLocalPro()) return;
    clearTimeout(state.pushTimer);
    state.pushTimer = setTimeout(function () {
      if (!navigator.onLine) return;
      syncPushInternal().then(function () { updateModalStatus(); }).catch(function () {});
    }, 2500);
  }

  /* ---- Tarik & Gabungkan Progres Lama dari Google Sheets (pindah-ambil, anti-deadlock) ---- */
  async function pullLegacyFromSheets(ep, clean, devId) {
    for (var attempt = 0; attempt < 2; attempt++) {
      var ctl = typeof AbortController === "function" ? new AbortController() : null;
      var tmr = ctl ? setTimeout(function () { ctl.abort(); }, 25000) : null;
      try {
        var opts = {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({ a: "pindah-ambil", kode: clean, dev: devId })
        };
        if (ctl) opts.signal = ctl.signal;
        var r = await fetch(ep, opts);
        if (tmr) clearTimeout(tmr);
        if (!r.ok) continue;
        var j = await r.json();
        if (!j || !j.ok || !j.data) return 0;
        var raw = String(j.data).replace(/\s+/g, "");
        var m = /^SKD([01])\.([A-Za-z0-9+\/_=-]+)$/.exec(raw);
        if (!m) return 0;
        var b64 = m[2].replace(/-/g, "+").replace(/_/g, "/");
        while (b64.length % 4) b64 += "=";
        var bin = atob(b64);
        var bytes = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        if (m[1] === "1") {
          if (!window.DecompressionStream) return 0;
          var stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
          var buf = await Promise.race([
            new Response(stream).arrayBuffer(),
            new Promise(function (_, rej) { setTimeout(function () { rej(new Error("timeout")); }, 10000); })
          ]);
          bytes = new Uint8Array(buf);
        }
        var parsed = JSON.parse(new TextDecoder().decode(bytes));
        if (parsed && parsed.d && typeof parsed.d === "object") {
          return applyCloudData(parsed.d);
        }
        return 0;
      } catch (e) {
        if (tmr) clearTimeout(tmr);
      }
    }
    return 0;
  }

  /* ---- Impor File Cadangan (.json) dari Web Lama / Backup Lokal ---- */
  async function importBackupJsonFile(file) {
    if (!file) return;
    try {
      var txt = await file.text();
      var j = JSON.parse(txt);
      var rawObj = null;
      if (j && typeof j.data === "string") {
        var raw = String(j.data).replace(/\s+/g, "");
        var m = /^SKD([01])\.([A-Za-z0-9+\/_=-]+)$/.exec(raw);
        if (m) {
          var b64 = m[2].replace(/-/g, "+").replace(/_/g, "/");
          while (b64.length % 4) b64 += "=";
          var bin = atob(b64);
          var bytes = new Uint8Array(bin.length);
          for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
          if (m[1] === "1" && window.DecompressionStream && typeof Blob === "function") {
            var stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
            var buf = await Promise.race([
              new Response(stream).arrayBuffer(),
              new Promise(function (_, rej) { setTimeout(function () { rej(new Error("timeout")); }, 10000); })
            ]);
            bytes = new Uint8Array(buf);
          }
          var parsed = JSON.parse(new TextDecoder().decode(bytes));
          if (parsed && parsed.d && typeof parsed.d === "object") rawObj = parsed.d;
        }
      } else if (j && j.data && typeof j.data === "object" && !Array.isArray(j.data)) {
        rawObj = j.data;
      } else if (j && j.d && typeof j.d === "object" && !Array.isArray(j.d)) {
        rawObj = j.d;
      }
      if (!rawObj) {
        toast("Format file cadangan tidak dikenali. Pastikan pilih file .json dari Saku CPNS.", 3800);
        return;
      }
      var n = applyCloudData(rawObj);
      if (n > 0) {
        if (state.sess && hasLocalPro()) {
          try { await syncPushInternal(); } catch (e) {}
        }
        try { sessionStorage.setItem("skd-open-progres-after-reload", "1"); } catch (e) {}
        toast("Berhasil memulihkan " + n + " data progres dari file cadangan! Memuat ulang...", 3200);
        setTimeout(function () { location.reload(); }, 950);
      } else {
        toast("Semua data di file cadangan sudah ada di perangkat ini.", 3200);
      }
    } catch (e) {
      toast("Gagal membaca file cadangan (.json). Pastikan file tidak rusak.", 3600);
    }
  }

  /* ---- Verifikasi Asli Kode Progres Lama ke Apps Script ---- */
  function fmtCode(c) {
    var s = String(c || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
    return s.length === 8 ? s.slice(0, 4) + " " + s.slice(4) : s;
  }

  async function linkLegacyCode(rawInput) {
    if (state.linking) return false;
    state.linkErr = "";
    var clean = String(rawInput || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (clean.length !== 8) {
      state.linkErr = "Kode harus 8 huruf/angka tanpa simbol (contoh: ABCD 1234).";
      renderButtons();
      renderModalContent();
      return false;
    }
    var userEmail = String((state.sess && state.sess.user && state.sess.user.email) || "").toLowerCase();
    var isOwnerAdminCode = (clean === "ADMPRO99" && userEmail === "yudhapratama14n@gmail.com");
    var ep = window.SAKU_ENDPOINT;
    if (!ep && !isOwnerAdminCode) {
      state.linkErr = "Server verifikasi belum siap. Coba muat ulang halaman (F5) lalu ulangi.";
      renderButtons();
      renderModalContent();
      return false;
    }
    state.linking = true;
    renderButtons();
    renderModalContent();
    var ctl = typeof AbortController === "function" ? new AbortController() : null;
    var tmr = ctl ? setTimeout(function () { ctl.abort(); }, 18000) : null;
    try {
      var rawRkDev = lget("rk-dev") || "";
      var devId = /^[a-z0-9]{8,40}$/i.test(rawRkDev)
        ? rawRkDev
        : ("sb" + String((state.sess && state.sess.user && state.sess.user.id) || "web12345678").replace(/[^a-z0-9]/gi, "").slice(0, 18));
      var restoredN = 0;
      if (!isOwnerAdminCode) {
        var fOpts = {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({ a: "pindah-cek", kode: clean, dev: devId })
        };
        if (ctl) fOpts.signal = ctl.signal;
        var r = await fetch(ep, fOpts);
        if (tmr) clearTimeout(tmr);
        var res = null;
        try { res = await r.json(); } catch (e) {}
        if (!r.ok || !res || res.err || res.ok === false || res.status === "salah") {
          state.linkErr = (res && res.err)
            ? res.err
            : "Kode tidak ditemukan. Cek huruf O vs angka 0, pastikan 8 karakter sesuai bukti bayar.";
          return false;
        }
        // Tarik seluruh progres lama dari Google Sheets sebelum mendorong ke Supabase (#SV-WDB9)
        restoredN = await pullLegacyFromSheets(ep, clean, devId);
      } else if (tmr) {
        clearTimeout(tmr);
      }
      var prevCode = state.legacyCode;
      var prevPro = state.isPro;
      state.legacyCode = clean;
      state.isPro = true;
      lset(PRO_CACHE_KEY, "1");
      lset("pd-kode", clean);
      var pushRes = await syncPushInternal();
      if (pushRes && pushRes.ok) {
        state.linkErr = "";
        if (restoredN > 0) lset("skd-sb-legacy-pulled-v3", clean);
        try { window.dispatchEvent(new Event("skd-pd-change")); } catch (e) {}
        toast(restoredN > 0
          ? "Kode " + fmtCode(clean) + " terverifikasi! " + restoredN + " data progres lama dipulihkan & Saku Pro aktif permanen."
          : "Kode " + fmtCode(clean) + " terverifikasi! Akun Google kamu sekarang Saku Pro permanen.");
        maybeReloadAfterSync();
        return true;
      }
      // Hanya rollback jika benar-benar 409 duplikat (kode sudah tertaut ke akun Google lain)
      if (pushRes && (pushRes.status === 409 || /23505|duplicate|unique/i.test(pushRes.detail || ""))) {
        state.legacyCode = prevCode;
        state.isPro = prevPro;
        if (!prevPro) ldel(PRO_CACHE_KEY);
        if (!prevCode) ldel("pd-kode");
        state.linkErr = "Kode " + fmtCode(clean) + " sudah tertaut ke akun Google lain. Masuk pakai akun Google tersebut atau hubungi admin jika ini milikmu.";
        return false;
      }
      // Jika kode SUDAH valid tapi cloud sementara gagal (misal jaringan/HTTP non-409), tetap aktifkan Saku Pro lokal & jadwalkan sync ulang
      state.linkErr = "";
      try { window.dispatchEvent(new Event("skd-pd-change")); } catch (e) {}
      schedulePush();
      toast("Kode " + fmtCode(clean) + " aktif! Sinkronisasi cloud akan dicoba ulang otomatis.");
      return true;
    } catch (e) {
      if (tmr) clearTimeout(tmr);
      state.linkErr = (e && e.name === "AbortError")
        ? "Koneksi ke server verifikasi terlalu lama (timeout). Pastikan internet stabil lalu coba lagi."
        : "Koneksi ke server verifikasi terganggu. Coba lagi beberapa detik ya.";
      return false;
    } finally {
      state.linking = false;
      renderButtons();
      renderModalContent();
    }
  }

  /* ---- UI Styling & Native Sidebar Rendering ---- */
  function injectStyle() {
    if (document.getElementById("skdSbAuthCss")) return;
    var s = document.createElement("style");
    s.id = "skdSbAuthCss";
    s.textContent =
      ".skd-nav-av{width:20px;height:20px;border-radius:50%;object-fit:cover;flex:none;background:#102C52;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:10.5px;font-weight:700}" +
      "html[data-theme='dark'] .skd-nav-av{background:#2563EB}" +
      ".skd-nav-pro{margin-left:auto;font-size:10px;font-weight:700;padding:2px 6px;border-radius:6px;background:rgba(16,185,129,.14);color:#047857;letter-spacing:.03em}" +
      "html[data-theme='dark'] .skd-nav-pro{background:rgba(16,185,129,.22);color:#6EE7B7}" +
      "#skdAuthOv{position:fixed;inset:0;z-index:10120;background:rgba(15,23,42,.52);display:flex;align-items:center;justify-content:center;padding:16px}" +
      "#skdAuthOv[hidden]{display:none!important}" +
      ".skd-auth-card{width:100%;max-width:400px;background:var(--card,#fff);color:var(--ink,#0F172A);border-radius:20px;padding:22px;box-shadow:0 24px 60px -12px rgba(15,23,42,.28);border:1px solid var(--bd,rgba(15,41,74,.1))}" +
      "html[data-theme='dark'] .skd-auth-card{background:#111827;color:#F1F5F9;border-color:rgba(148,163,184,.16)}" +
      ".skd-auth-hd{display:flex;align-items:center;justify-content:space-between;margin-bottom:16px}" +
      ".skd-auth-hd h3{margin:0;font-size:16.5px;font-weight:800;letter-spacing:-.01em}" +
      ".skd-auth-x{width:30px;height:30px;border-radius:999px;background:rgba(15,41,74,.06);border:0;font-size:18px;line-height:1;cursor:pointer;color:inherit;display:inline-flex;align-items:center;justify-content:center}" +
      "html[data-theme='dark'] .skd-auth-x{background:rgba(255,255,255,.08)}" +
      ".skd-auth-prof{display:flex;align-items:center;gap:12px;padding:13px 14px;border-radius:14px;background:rgba(15,41,74,.035);border:1px solid rgba(15,41,74,.08);margin-bottom:14px}" +
      "html[data-theme='dark'] .skd-auth-prof{background:rgba(255,255,255,.04);border-color:rgba(148,163,184,.14)}" +
      ".skd-auth-prof img,.skd-auth-prof .skd-nav-av{width:42px;height:42px;font-size:16px}" +
      ".skd-auth-name{font-weight:700;font-size:14.5px;line-height:1.25;display:flex;align-items:center;gap:7px;flex-wrap:wrap}" +
      ".skd-auth-mail{font-size:12px;opacity:.68;margin-top:2px;word-break:break-all}" +
      ".skd-auth-tier{font-size:10.5px;font-weight:700;padding:2px 8px;border-radius:999px;letter-spacing:.02em}" +
      ".skd-auth-tier.is-pro{background:#DCFCE7;color:#166534}" +
      ".skd-auth-tier.is-free{background:#F1F5F9;color:#475569}" +
      "html[data-theme='dark'] .skd-auth-tier.is-pro{background:rgba(16,185,129,.22);color:#6EE7B7}" +
      "html[data-theme='dark'] .skd-auth-tier.is-free{background:rgba(148,163,184,.18);color:#CBD5E1}" +
      ".skd-auth-box{font-size:12.8px;line-height:1.5;margin:0 0 14px;padding:11px 13px;border-radius:12px;background:rgba(15,41,74,.035);color:inherit}" +
      ".skd-auth-box.is-ok{background:#ECFDF5;color:#065F46}" +
      "html[data-theme='dark'] .skd-auth-box{background:rgba(255,255,255,.04)}" +
      "html[data-theme='dark'] .skd-auth-box.is-ok{background:rgba(16,185,129,.15);color:#6EE7B7}" +
      ".skd-auth-row{display:flex;gap:8px;margin-bottom:10px}" +
      ".skd-auth-pri{flex:1;padding:10px 14px;border-radius:12px;border:0;background:#102C52;color:#fff;font-weight:700;font-size:13.5px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:8px}" +
      "html[data-theme='dark'] .skd-auth-pri{background:#2563EB}" +
      ".skd-auth-sec{padding:10px 14px;border-radius:12px;border:1px solid rgba(15,41,74,.16);background:transparent;color:inherit;font-weight:600;font-size:13px;cursor:pointer}" +
      "html[data-theme='dark'] .skd-auth-sec{border-color:rgba(148,163,184,.24)}" +
      ".skd-auth-gbtn{width:100%;padding:11px 14px;border-radius:12px;border:1px solid rgba(15,41,74,.18);background:#fff;color:#0F172A;font-weight:700;font-size:13.5px;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:10px}" +
      "html[data-theme='dark'] .skd-auth-gbtn{background:#1E293B;color:#F8FAFC;border-color:rgba(148,163,184,.24)}" +
      ".skd-auth-leg{margin-top:14px;padding-top:14px;border-top:1px solid rgba(15,41,74,.09)}" +
      "html[data-theme='dark'] .skd-auth-leg{border-top-color:rgba(148,163,184,.14)}" +
      ".skd-auth-leg label{display:block;font-size:12.2px;font-weight:600;margin-bottom:7px;opacity:.85}" +
      ".skd-auth-leg input{flex:1;min-width:0;padding:9px 11px;border-radius:10px;border:1px solid rgba(15,41,74,.18);background:transparent;color:inherit;font-size:13px;letter-spacing:.06em}" +
      ".skd-auth-leg input::placeholder{letter-spacing:0;opacity:.55}" +
      ".skd-auth-badge{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:600;padding:6px 10px;border-radius:9px;background:rgba(37,99,235,.1);color:#1D4ED8}" +
      "html[data-theme='dark'] .skd-auth-badge{background:rgba(37,99,235,.22);color:#93C5FD}" +
      "#skdAuthPgCard{margin:0 0 16px;padding:18px 20px;border-radius:18px;background:var(--card,#fff);border:1px solid var(--bd,rgba(15,41,74,.1));box-shadow:0 4px 18px -8px rgba(15,23,42,.08)}" +
      "html[data-theme='dark'] #skdAuthPgCard{background:#111827;border-color:rgba(148,163,184,.16)}" +
      ".skd-pg-top{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap}" +
      ".skd-pg-left{display:flex;align-items:center;gap:12px;min-width:0;flex:1 1 220px}" +
      ".skd-pg-left img,.skd-pg-left .skd-nav-av{width:42px;height:42px;font-size:16px}" +
      ".skd-pg-act{display:flex;align-items:center;gap:8px;flex-wrap:wrap}" +
      ".skd-pg-sub{font-size:12.5px;opacity:.75;margin-top:3px;line-height:1.45}" +
      ".skd-pg-leg{margin-top:14px;padding-top:13px;border-top:1px dashed rgba(15,41,74,.12);display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}" +
      "html[data-theme='dark'] .skd-pg-leg{border-top-color:rgba(148,163,184,.18)}" +
      ".skd-pg-leg-f{display:flex;gap:8px;align-items:center;flex:1 1 240px;max-width:340px}" +
      ".skd-pg-leg-f input{flex:1;min-width:0;padding:8px 11px;border-radius:10px;border:1px solid rgba(15,41,74,.18);background:transparent;color:inherit;font-size:13px;letter-spacing:.06em}" +
      ".skd-flow-tabs{display:inline-flex;gap:4px;padding:4px;border-radius:12px;background:rgba(15,41,74,.055);margin:12px 0 10px}" +
      "html[data-theme='dark'] .skd-flow-tabs{background:rgba(255,255,255,.06)}" +
      ".skd-flow-tab{border:0;background:transparent;color:inherit;font:700 12.5px/1.2 var(--font,system-ui,sans-serif);padding:7px 12px;border-radius:9px;cursor:pointer;opacity:.72;transition:background .15s,opacity .15s}" +
      ".skd-flow-tab.is-on{background:#fff;opacity:1;box-shadow:0 2px 6px rgba(15,23,42,.08);color:#102C52}" +
      "html[data-theme='dark'] .skd-flow-tab.is-on{background:#1E293B;color:#F8FAFC}" +
      ".skd-flow-steps{display:grid;gap:7px;margin:0 0 12px;padding:11px 13px;border-radius:12px;background:rgba(15,41,74,.03);border:1px solid rgba(15,41,74,.07);font-size:12.8px;line-height:1.5}" +
      "html[data-theme='dark'] .skd-flow-steps{background:rgba(255,255,255,.035);border-color:rgba(148,163,184,.12)}" +
      ".skd-flow-st{display:flex;align-items:flex-start;gap:8px}" +
      ".skd-flow-n{width:20px;height:20px;border-radius:50%;background:#102C52;color:#fff;font-size:11px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;flex:none;margin-top:1px}" +
      "html[data-theme='dark'] .skd-flow-n{background:#2563EB}" +
      ".skd-flow-n.is-done{background:#10B981}" +
      ".skd-link-err{margin-top:9px;padding:9px 12px;border-radius:10px;background:#FEF2F2;border:1px solid rgba(220,38,38,.22);color:#991B1B;font-size:12.5px;line-height:1.5}" +
      "html[data-theme='dark'] .skd-link-err{background:rgba(239,68,68,.14);border-color:rgba(248,113,113,.28);color:#FCA5A5}" +
      ".skd-link-help{margin-top:6px;display:inline-block;background:none;border:0;padding:0;color:inherit;font-size:12px;font-weight:700;text-decoration:underline;cursor:pointer}" +
      ".skd-lupa-box{margin-top:10px;padding:12px 13px;border-radius:12px;background:rgba(15,41,74,.035);border:1px solid rgba(15,41,74,.1);font-size:12.5px;line-height:1.5}" +
      "html[data-theme='dark'] .skd-lupa-box{background:rgba(255,255,255,.04);border-color:rgba(148,163,184,.18)}" +
      ".skd-lupa-row{display:flex;gap:8px;margin-top:8px;flex-wrap:wrap}" +
      ".skd-lupa-row input{flex:1 1 170px;min-width:0;padding:8px 11px;border-radius:10px;border:1px solid rgba(15,41,74,.18);background:#fff;color:#0F172A;font-size:13px}" +
      "html[data-theme='dark'] .skd-lupa-row input{background:#1E293B;color:#F8FAFC;border-color:rgba(148,163,184,.26)}" +
      ".skd-lupa-msg{margin:8px 0 0;font-size:12.3px;font-weight:600;line-height:1.45}" +
      ".skd-lupa-msg.ok{color:#047857}" +
      ".skd-lupa-msg.er{color:#B91C1C}" +
      "html[data-theme='dark'] .skd-lupa-msg.ok{color:#6EE7B7}" +
      "html[data-theme='dark'] .skd-lupa-msg.er{color:#FCA5A5}" +
      "#skdGhOb{position:fixed;inset:0;z-index:10150;background:rgba(15,23,42,.68);display:flex;align-items:center;justify-content:center;padding:16px;overflow-y:auto}" +
      ".skd-gob-card{width:100%;max-width:468px;max-height:92vh;overflow-y:auto;background:#fff;color:#0F172A;border-radius:20px;padding:22px 22px 20px;box-shadow:0 24px 60px rgba(15,23,42,.3);border:1px solid #E2E8F0;border-top:4px solid #102C52}" +
      "html[data-theme='dark'] .skd-gob-card{background:#111827;color:#F8FAFC;border-color:rgba(148,163,184,.2);border-top-color:#3B82F6}" +
      ".skd-gob-top{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px}" +
      ".skd-gob-dots{display:flex;gap:6px;align-items:center}" +
      ".skd-gob-dots i{display:block;height:6px;width:18px;border-radius:999px;background:#E2E8F0;transition:width .2s,background .2s}" +
      ".skd-gob-dots i.on{width:30px;background:#102C52}" +
      "html[data-theme='dark'] .skd-gob-dots i{background:rgba(148,163,184,.25)}" +
      "html[data-theme='dark'] .skd-gob-dots i.on{background:#3B82F6}" +
      ".skd-gob-step{font-size:11.5px;font-weight:700;color:#64748B}" +
      "html[data-theme='dark'] .skd-gob-step{color:#94A3B8}" +
      ".skd-gob-card h3{margin:0 0 8px;font-size:18px;font-weight:800;line-height:1.3;letter-spacing:-.015em}" +
      ".skd-gob-card p{margin:0 0 12px;font-size:13.3px;line-height:1.58;color:#334155}" +
      "html[data-theme='dark'] .skd-gob-card p{color:#CBD5E1}" +
      ".skd-gob-box{display:grid;gap:8px;margin:0 0 14px;font-size:12.7px;line-height:1.5}" +
      ".skd-gob-it{padding:10px 12px;border-radius:11px;background:#F8FAFC;border:1px solid #E2E8F0;border-left:3px solid #102C52}" +
      ".skd-gob-it.is-g{border-left-color:#10B981;background:#F0FDF4;border-color:#BBF7D0;color:#166534}" +
      "html[data-theme='dark'] .skd-gob-it{background:rgba(255,255,255,.04);border-color:rgba(148,163,184,.16);border-left-color:#3B82F6}" +
      "html[data-theme='dark'] .skd-gob-it.is-g{background:rgba(16,185,129,.12);border-color:rgba(52,211,153,.28);border-left-color:#34D399;color:#6EE7B7}" +
      ".skd-gob-ft{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:14px;flex-wrap:wrap}" +
      ".skd-gob-skip{background:none;border:0;color:#64748B;font-size:12.5px;font-weight:600;cursor:pointer;padding:6px 4px;text-decoration:underline}" +
      "html[data-theme='dark'] .skd-gob-skip{color:#94A3B8}" +
      ".skd-gob-acts{display:flex;gap:8px;margin-left:auto}" +
      "@keyframes skdOmnIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}" +
      "#skdOldMigNotif{position:fixed;right:18px;bottom:18px;z-index:10110;width:min(380px,calc(100vw - 36px));box-sizing:border-box;background:#fff;color:#0F172A;border-radius:16px;padding:15px 16px 14px;border:1px solid #CBD5E1;border-left:4px solid #102C52;box-shadow:0 16px 38px -10px rgba(15,23,42,.24);font-family:var(--font,system-ui,-apple-system,sans-serif);animation:skdOmnIn .24s ease-out}" +
      "html[data-theme='dark'] #skdOldMigNotif{background:#111827;color:#F1F5F9;border-color:rgba(148,163,184,.24);border-left-color:#3B82F6;box-shadow:0 18px 42px -10px rgba(0,0,0,.6)}" +
      ".skd-omn-hd{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;margin-bottom:6px}" +
      ".skd-omn-hd b{font-size:13.6px;font-weight:800;line-height:1.35;letter-spacing:-.01em}" +
      ".skd-omn-x{width:26px;height:26px;border-radius:999px;border:0;background:rgba(15,41,74,.06);color:inherit;font-size:16px;line-height:1;cursor:pointer;flex:none;display:inline-flex;align-items:center;justify-content:center}" +
      "html[data-theme='dark'] .skd-omn-x{background:rgba(255,255,255,.08)}" +
      "#skdOldMigNotif p{margin:0 0 11px;font-size:12.6px;line-height:1.52;color:#334155}" +
      "html[data-theme='dark'] #skdOldMigNotif p{color:#CBD5E1}" +
      ".skd-omn-act{display:flex;align-items:center;gap:8px;flex-wrap:wrap}" +
      ".skd-omn-go{display:inline-flex;align-items:center;justify-content:center;gap:5px;padding:8px 12px;border-radius:10px;background:#102C52;color:#fff;font-weight:700;font-size:12.4px;text-decoration:none;flex:1;min-width:150px}" +
      ".skd-omn-go:hover{background:#173B6D}" +
      "html[data-theme='dark'] .skd-omn-go{background:#2563EB;color:#fff}" +
      "html[data-theme='dark'] .skd-omn-go:hover{background:#1D4ED8}" +
      ".skd-omn-ok{padding:8px 12px;border-radius:10px;border:1px solid #CBD5E1;background:transparent;color:inherit;font-weight:600;font-size:12.4px;cursor:pointer}" +
      "html[data-theme='dark'] .skd-omn-ok{border-color:rgba(148,163,184,.28)}" +
      "@media (max-width:899px){#skdOldMigNotif{left:12px;right:12px;bottom:76px;width:auto;padding:13px 14px}}" +
      "@media (prefers-reduced-motion:reduce){#skdOldMigNotif{animation:none!important}}" +
      "#skdImpGuide{margin:0 0 14px;padding:16px 18px;border-radius:16px;background:#EFF6FF;border:1.5px solid #93C5FD;color:#0F172A;box-shadow:0 8px 24px -12px rgba(29,78,216,.24)}" +
      "html[data-theme='dark'] #skdImpGuide{background:rgba(37,99,235,.16);border-color:rgba(96,165,250,.42);color:#F1F5F9}" +
      ".skd-ig-top{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:6px}" +
      ".skd-ig-pill{font-size:11px;font-weight:800;letter-spacing:.03em;text-transform:uppercase;color:#1D4ED8;background:#DBEAFE;padding:3px 9px;border-radius:999px}" +
      "html[data-theme='dark'] .skd-ig-pill{color:#BFDBFE;background:rgba(59,130,246,.28)}" +
      "#skdImpGuide h3{margin:0 0 6px;font-size:15.5px;font-weight:800;line-height:1.3}" +
      "#skdImpGuide p{margin:0 0 12px;font-size:13px;line-height:1.55;opacity:.88}" +
      ".skd-ig-act{display:flex;align-items:center;gap:8px;flex-wrap:wrap}";
    document.head.appendChild(s);
  }

  var activeFlowTab = "baru";

  function syncProBodyClass() {
    document.documentElement.classList.add("skd-sb-on");
    var on = !!(state.sess && state.sess.user && hasLocalPro());
    document.documentElement.classList.toggle("skd-sb-pro-on", on);
    if (on && typeof window.__pgRender === "function") {
      try { window.__pgRender(); } catch (e) {}
    }
  }

  var GOOGLE_SVG =
    '<svg viewBox="0 0 24 24" width="18" height="18" style="flex:none" aria-hidden="true">' +
    '<path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/>' +
    '<path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/>' +
    '<path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/>' +
    '<path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/>' +
    '</svg>';

  function renderPdGmailSlot() {
    var slot = document.getElementById("pdGmailSlot");
    if (!slot) return;
    var u = state.sess && state.sess.user;
    if (u) {
      slot.innerHTML =
        '<div class="pd-gm-ok"><span>✓</span><div><b>Sudah masuk Gmail: ' + escHtml(u.email || getUserName(u)) + '</b><small>Begitu bukti terverifikasi, Saku Pro langsung aktif permanen di akun Google ini.</small></div></div>';
    } else {
      slot.innerHTML =
        '<div class="pd-gm-ask"><div><b>Langkah awal: Masuk Gmail dulu</b><small>Supaya setelah bayar Rp10.000, status Saku Pro langsung tersimpan permanen di akun Google kamu.</small></div><button type="button" class="skd-auth-gbtn" id="pdGmGo" style="width:auto;padding:8px 13px;font-size:12.5px">' + GOOGLE_SVG + '<span>Masuk Google</span></button></div>';
      var b = slot.querySelector("#pdGmGo");
      if (b) b.onclick = signInGoogle;
    }
  }

  function renderButtons() {
    syncProBodyClass();
    renderPdGmailSlot();
    var oldWrap = document.getElementById("skdAuthNavWrap");
    if (oldWrap) oldWrap.remove();
    var oldBtn = document.getElementById("skdAuthBtn");
    if (oldBtn) oldBtn.remove();

    var pgInner = document.querySelector("#view-progres .view-inner");
    if (!pgInner) return;
    var card = document.getElementById("skdAuthPgCard");
    if (!card) {
      card = document.createElement("section");
      card.id = "skdAuthPgCard";
      card.setAttribute("aria-label", "Akun Saku CPNS");
      var head = pgInner.querySelector(".pg-head");
      if (head && head.nextSibling) pgInner.insertBefore(card, head.nextSibling);
      else pgInner.insertBefore(card, pgInner.firstChild);
    }

    var u = state.sess && state.sess.user;
    var isProNow = hasLocalPro();

    // Tampilan saat sudah login Google + Saku Pro aktif (super bersih, tanpa tab alur lagi)
    if (u && isProNow) {
      var nameP = getUserName(u);
      var avP = getUserAvatar(u);
      var avHtmlP = avP
        ? '<img class="skd-nav-av" src="' + escHtml(avP) + '" alt="" referrerpolicy="no-referrer">'
        : '<span class="skd-nav-av">' + escHtml(nameP.charAt(0).toUpperCase() || "U") + "</span>";
      var legBadge =
        '<div class="skd-pg-leg">' +
          (state.legacyCode
            ? '<span class="skd-auth-badge">✓ Kode Progres lama tertaut permanen: ' + escHtml(fmtCode(state.legacyCode)) + '</span>'
            : '<span class="skd-pg-sub" style="margin:0">Punya file cadangan <code>.json</code> dari web lama?</span>') +
          '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
            (state.legacyCode && state.legacyCode !== "ADMPRO99" ? '<button type="button" class="skd-auth-sec" id="skdPgPullLeg" style="padding:6px 11px;font-size:12px">Tarik Ulang Progres Lama</button>' : '') +
            '<label class="skd-auth-sec" style="padding:6px 11px;font-size:12px;display:inline-flex;align-items:center;cursor:pointer"><input type="file" id="skdPgImpIn" accept=".json,application/json" style="display:none">Impor Cadangan (.json)</label>' +
          '</div>' +
        '</div>';
      card.innerHTML =
        '<div class="skd-pg-top">' +
          '<div class="skd-pg-left">' + avHtmlP +
            '<div>' +
              '<div class="skd-auth-name">' + escHtml(nameP) + ' <span class="skd-auth-tier is-pro">Saku Pro</span></div>' +
              '<div class="skd-auth-mail">' + escHtml(u.email || "") + '</div>' +
              '<div class="skd-pg-sub"><span id="skdPgStat">' + escHtml(formatSyncTime()) + '</span></div>' +
            '</div>' +
          '</div>' +
          '<div class="skd-pg-act">' +
            '<button type="button" class="skd-auth-pri" id="skdPgSync" style="flex:none">Sinkron Sekarang</button>' +
            '<button type="button" class="skd-auth-sec" id="skdPgOut">Keluar</button>' +
          '</div>' +
        '</div>' +
        legBadge;
      card.querySelector("#skdPgSync").onclick = function () {
        syncAccountProfile(false).then(function () { toast("Progres berhasil disinkronkan!"); });
      };
      var pullLegBtn = card.querySelector("#skdPgPullLeg");
      if (pullLegBtn) {
        pullLegBtn.onclick = async function () {
          if (!window.SAKU_ENDPOINT || !state.legacyCode) return;
          pullLegBtn.disabled = true;
          pullLegBtn.textContent = "Menarik data...";
          try {
            var rawDev = lget("rk-dev") || "";
            var devId = /^[a-z0-9]{8,40}$/i.test(rawDev)
              ? rawDev
              : ("sb" + String((state.sess && state.sess.user && state.sess.user.id) || "web12345").replace(/[^a-z0-9]/gi, "").slice(0, 18));
            var n = await pullLegacyFromSheets(window.SAKU_ENDPOINT, state.legacyCode, devId);
            if (n > 0) {
              lset("skd-sb-legacy-pulled-v3", state.legacyCode);
              await syncPushInternal();
              toast("Berhasil memulihkan " + n + " data progres lama! Memuat ulang...");
              maybeReloadAfterSync();
            } else {
              toast("Semua data dari server lama sudah cocok / belum ada cadangan baru.");
            }
          } catch (e) {
            toast("Gagal menghubungi server lama. Coba lagi sebentar ya.");
          } finally {
            pullLegBtn.disabled = false;
            pullLegBtn.textContent = "Tarik Ulang Progres Lama";
          }
        };
      }
      var impInPro = card.querySelector("#skdPgImpIn");
      if (impInPro) impInPro.onchange = function (ev) {
        var f = ev.target.files && ev.target.files[0];
        ev.target.value = "";
        if (f) importBackupJsonFile(f);
      };
      card.querySelector("#skdPgOut").onclick = signOut;
      return;
    }

    // Tampilan Alur Pengguna Baru vs Pengguna Lama (Punya Kode)
    var headerHtml = "";
    if (u) {
      var name = getUserName(u);
      var av = getUserAvatar(u);
      var avHtml = av
        ? '<img class="skd-nav-av" src="' + escHtml(av) + '" alt="" referrerpolicy="no-referrer">'
        : '<span class="skd-nav-av">' + escHtml(name.charAt(0).toUpperCase() || "U") + "</span>";
      headerHtml =
        '<div class="skd-pg-top">' +
          '<div class="skd-pg-left">' + avHtml +
            '<div>' +
              '<div class="skd-auth-name">' + escHtml(name) + ' <span class="skd-auth-tier is-free">Gratis</span></div>' +
              '<div class="skd-auth-mail">' + escHtml(u.email || "") + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="skd-pg-act"><button type="button" class="skd-auth-sec" id="skdPgOut">Keluar</button></div>' +
        '</div>';
    } else {
      headerHtml =
        '<div class="skd-pg-top">' +
          '<div class="skd-pg-left">' +
            '<span class="skd-nav-av" style="background:rgba(15,41,74,.07);color:inherit">' + GOOGLE_SVG + '</span>' +
            '<div>' +
              '<div class="skd-auth-name">Akun Saku CPNS &amp; Saku Pro</div>' +
              '<div class="skd-pg-sub">Materi 25 Bab, Latihan &amp; Tryout CAT tetap <b>100% gratis</b>. Pilih jalurmu di bawah untuk aktifkan Saku Pro (Rp10.000 sekali bayar):</div>' +
            '</div>' +
          '</div>' +
        '</div>';
    }

    var isBaru = activeFlowTab === "baru";
    var tabsHtml =
      '<div class="skd-flow-tabs" role="tablist" aria-label="Pilih jalur pengguna">' +
        '<button type="button" role="tab" class="skd-flow-tab' + (isBaru ? ' is-on' : '') + '" data-ft="baru">Pengguna Baru</button>' +
        '<button type="button" role="tab" class="skd-flow-tab' + (!isBaru ? ' is-on' : '') + '" data-ft="lama">Pengguna Lama (Punya Kode)</button>' +
      '</div>';

    var bodyHtml = "";
    if (isBaru) {
      bodyHtml =
        '<div class="skd-flow-steps">' +
          '<div class="skd-flow-st"><span class="skd-flow-n' + (u ? ' is-done' : '') + '">' + (u ? '✓' : '1') + '</span><span>' + (u ? '<b>Sudah masuk Google</b> (' + (u.email || '') + ').' : '<b>Masuk Google (1 klik)</b> untuk menyimpan progres lintas HP, Tablet &amp; Laptop. <i>Sudah pernah aktifkan Saku Pro di perangkat lain? Cukup login dengan akun Google yang sama, langsung aktif otomatis!</i>') + '</span></div>' +
          '<div class="skd-flow-st"><span class="skd-flow-n">2</span><span><b>Aktifkan Saku Pro (Rp10.000 sekali bayar)</b> untuk membuka Sinkronisasi Cloud lintas perangkat, Peta Kelemahan, PDF Pembahasan, dan Audio 25 Bab.</span></div>' +
        '</div>' +
        '<div class="skd-pg-act">' +
          (u
            ? '<button type="button" class="skd-auth-pri" id="skdPgUp" style="flex:none">Aktifkan Saku Pro (Rp10.000)</button>'
            : '<button type="button" class="skd-auth-gbtn" id="skdPgGo" style="width:auto;padding:9px 15px">' + GOOGLE_SVG + '<span>1. Masuk Google Dulu</span></button>' +
              '<button type="button" class="skd-auth-pri" id="skdPgUp" style="flex:none">Aktifkan Saku Pro (Rp10.000)</button>') +
        '</div>';
    } else {
      bodyHtml =
        '<div class="skd-flow-steps">' +
          '<div class="skd-flow-st"><span class="skd-flow-n is-done">✓</span><span><b>Tidak perlu bayar lagi!</b> Khusus pengguna lama dari <code>yudhapratama14.github.io/CPNS</code> yang sudah punya kode progres, cukup tautkan sekali ke akun Google di bawah.</span></div>' +
          '<div class="skd-flow-st"><span class="skd-flow-n' + (u ? ' is-done' : '') + '">' + (u ? '✓' : '1') + '</span><span>' + (u ? '<b>Sudah masuk Google</b>. Lanjut masukkan kode progres lamamu di bawah.' : '<b>Masuk Google (1 klik)</b> dulu supaya kode lamamu bisa dipindahkan permanen ke akun Google.') + '</span></div>' +
          '<div class="skd-flow-st"><span class="skd-flow-n">2</span><span><b>Tautkan Kode Progres lama</b> (8 huruf/angka, contoh: <b>ABCD 1234</b>). Setelah terverifikasi, akunmu langsung aktif <b>Saku Pro permanen</b> tanpa bayar ulang dan tanpa perlu ketik kode lagi!</span></div>' +
          '<div class="skd-flow-st"><span class="skd-flow-n">!</span><span>Progres lama belum sempat tersimpan? <a href="https://yudhapratama14.github.io/CPNS/" style="color:inherit;font-weight:700;text-decoration:underline">Buka web lama dulu</a> untuk simpan/unduh cadangan <code>.json</code> atau klik <b>Beralih &amp; Bawa Progres</b> agar langsung terbawa otomatis.</span></div>' +
        '</div>' +
        (u
          ? '<div class="skd-pg-leg-f" style="max-width:100%">' +
              '<input id="skdPgLegIn" type="text" maxlength="12" placeholder="Masukkan 8 karakter kode lama" autocomplete="off" value="' + (function(){try{var mk=sessionStorage.getItem("skd-from-gh-kode")||"";return mk.length===8?fmtCode(mk):""}catch(e){return""}})() + '">' +
              '<button type="button" class="skd-auth-pri" id="skdPgLegBtn" style="flex:none"' + (state.linking ? ' disabled' : '') + '>' + (state.linking ? 'Mengecek...' : 'Tautkan & Pindah ke Google') + '</button>' +
            '</div>' +
            (state.linkErr ? '<div class="skd-link-err">' + escHtml(state.linkErr) + '<br><button type="button" class="skd-link-help" id="skdPgLegHelp">Lupa kode atau butuh bantuan admin? Klik di sini</button></div>' : '') +
            '<div style="margin-top:10px;display:flex;align-items:center;gap:8px;flex-wrap:wrap"><label class="skd-auth-sec" style="padding:7px 12px;font-size:12.2px;display:inline-flex;align-items:center;cursor:pointer"><input type="file" id="skdPgImpIn" accept=".json,application/json" style="display:none">Impor File Cadangan (.json)</label><button type="button" class="skd-auth-sec" id="skdPgLupaTog" style="padding:7px 12px;font-size:12.2px">Lupa Kode? Lacak via No HP</button></div>' +
            '<div class="skd-lupa-box" id="skdPgLupaBox" hidden><b>Lacak &amp; Pulihkan Kode via Nomor HP</b><div style="opacity:.82;margin-top:2px">Masukkan nomor WhatsApp/HP yang dulu dipakai saat aktivasi kode (format <code>08...</code> atau <code>+628...</code>). Permintaan akan diteruskan ke admin untuk kirim ulang kodemu ke WA tersebut.</div><div class="skd-lupa-row"><input type="tel" id="skdPgLupaHp" placeholder="Contoh: 081234567890" autocomplete="tel"><button type="button" class="skd-auth-pri" id="skdPgLupaGo" style="flex:none;padding:8px 14px;font-size:12.5px">Lacak Kode</button></div><p class="skd-lupa-msg" id="skdPgLupaMsg" role="status" hidden></p><div style="margin-top:6px;font-size:11.8px;opacity:.78">Belum pernah isi nomor HP? <a href="https://ig.me/m/yud.prt" target="_blank" rel="noopener noreferrer" style="color:inherit;font-weight:700;text-decoration:underline">DM @yud.prt dengan bukti transfer</a></div></div>'
          : '<div class="skd-pg-act"><button type="button" class="skd-auth-gbtn" id="skdPgGo" style="width:auto;padding:9px 15px">' + GOOGLE_SVG + '<span>1. Masuk Google untuk Tautkan Kode</span></button><label class="skd-auth-sec" style="padding:9px 13px;font-size:12.5px;display:inline-flex;align-items:center;cursor:pointer"><input type="file" id="skdPgImpIn" accept=".json,application/json" style="display:none">Impor Cadangan (.json)</label><button type="button" class="skd-auth-sec" id="skdPgLupaTog" style="padding:9px 13px;font-size:12.5px">Lupa Kode? Lacak via No HP</button></div>' +
            '<div class="skd-lupa-box" id="skdPgLupaBox" hidden><b>Lacak &amp; Pulihkan Kode via Nomor HP</b><div style="opacity:.82;margin-top:2px">Masukkan nomor WhatsApp/HP yang dulu dipakai saat aktivasi kode (format <code>08...</code> atau <code>+628...</code>). Permintaan akan diteruskan ke admin untuk kirim ulang kodemu ke WA tersebut.</div><div class="skd-lupa-row"><input type="tel" id="skdPgLupaHp" placeholder="Contoh: 081234567890" autocomplete="tel"><button type="button" class="skd-auth-pri" id="skdPgLupaGo" style="flex:none;padding:8px 14px;font-size:12.5px">Lacak Kode</button></div><p class="skd-lupa-msg" id="skdPgLupaMsg" role="status" hidden></p><div style="margin-top:6px;font-size:11.8px;opacity:.78">Belum pernah isi nomor HP? <a href="https://ig.me/m/yud.prt" target="_blank" rel="noopener noreferrer" style="color:inherit;font-weight:700;text-decoration:underline">DM @yud.prt dengan bukti transfer</a></div></div>');
    }

    card.innerHTML = headerHtml + tabsHtml + bodyHtml;

    card.querySelectorAll(".skd-flow-tab").forEach(function (tb) {
      tb.onclick = function () { activeFlowTab = tb.dataset.ft; renderButtons(); };
    });
    var goBtn = card.querySelector("#skdPgGo");
    if (goBtn) goBtn.onclick = signInGoogle;
    var upBtn = card.querySelector("#skdPgUp");
    if (upBtn) upBtn.onclick = function () {
      if (window.__skdPro && typeof window.__skdPro.openActivate === "function") window.__skdPro.openActivate();
    };
    var outBtn = card.querySelector("#skdPgOut");
    if (outBtn) outBtn.onclick = signOut;
    var legBtn = card.querySelector("#skdPgLegBtn");
    if (legBtn) legBtn.onclick = function () {
      var inp = card.querySelector("#skdPgLegIn");
      if (inp) linkLegacyCode(inp.value);
    };
    var helpBtn = card.querySelector("#skdPgLegHelp");
    if (helpBtn) helpBtn.onclick = function () {
      if (window.__skdPro && typeof window.__skdPro.openActivate === "function") window.__skdPro.openActivate();
    };
    var impIn = card.querySelector("#skdPgImpIn");
    if (impIn) impIn.onchange = function (ev) {
      var f = ev.target.files && ev.target.files[0];
      ev.target.value = "";
      if (f) importBackupJsonFile(f);
    };
    var lupaTog = card.querySelector("#skdPgLupaTog");
    var lupaBox = card.querySelector("#skdPgLupaBox");
    var lupaGo = card.querySelector("#skdPgLupaGo");
    if (lupaTog && lupaBox) {
      lupaTog.onclick = function () {
        lupaBox.hidden = !lupaBox.hidden;
        if (!lupaBox.hidden) {
          var hpEl = card.querySelector("#skdPgLupaHp");
          if (hpEl) hpEl.focus();
        }
      };
    }
    if (lupaGo) {
      lupaGo.onclick = async function () {
        var hpEl = card.querySelector("#skdPgLupaHp");
        var msgEl = card.querySelector("#skdPgLupaMsg");
        if (!hpEl || !msgEl) return;
        var hp = String(hpEl.value || "").replace(/[^0-9+]/g, "").replace(/^\+62/, "0").replace(/^62/, "0");
        msgEl.hidden = false;
        if (!/^08[0-9]{8,13}$/.test(hp)) {
          msgEl.className = "skd-lupa-msg er";
          msgEl.textContent = "Format nomor HP belum valid. Awali dengan 08 atau +628 (10-15 digit).";
          return;
        }
        if (!window.SAKU_ENDPOINT) {
          msgEl.className = "skd-lupa-msg er";
          msgEl.textContent = "Server pelacakan belum siap. Coba muat ulang halaman lalu ulangi.";
          return;
        }
        lupaGo.disabled = true;
        lupaGo.textContent = "Melacak...";
        msgEl.className = "skd-lupa-msg";
        msgEl.textContent = "Mengecek nomor HP ke server...";
        try {
          var rawD = lget("rk-dev") || "";
          var dev = /^[a-z0-9]{8,40}$/i.test(rawD) ? rawD : ("sb" + Math.random().toString(36).slice(2, 12));
          var r = await fetch(window.SAKU_ENDPOINT, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify({ a: "pindah-lupa", noHp: hp, dev: dev })
          });
          var j = await r.json();
          msgEl.className = "skd-lupa-msg " + (j && j.ok ? "ok" : "er");
          msgEl.textContent = (j && (j.pesan || j.err)) || "Permintaan pelacakan terkirim. Cek WhatsApp atau DM @yud.prt jika belum masuk.";
        } catch (e) {
          msgEl.className = "skd-lupa-msg er";
          msgEl.textContent = "Gagal menghubungi server. Pastikan sinyal stabil lalu coba lagi.";
        } finally {
          lupaGo.disabled = false;
          lupaGo.textContent = "Lacak Kode";
        }
      };
    }
  }

  function ensureModal() {
    var ov = document.getElementById("skdAuthOv");
    if (ov) return ov;
    ov = document.createElement("div");
    ov.id = "skdAuthOv";
    ov.hidden = true;
    ov.innerHTML = '<div class="skd-auth-card" role="dialog" aria-modal="true" aria-label="Akun Saku CPNS"><div id="skdAuthBody"></div></div>';
    ov.addEventListener("click", function (e) { if (e.target === ov) closeModal(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !ov.hidden) closeModal(); });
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
    if (state.syncing) return "Sedang menyinkronkan progres...";
    var t = state.lastSync || parseInt(lget(LAST_SYNC_KEY) || "0", 10);
    if (!t) return "Sinkronisasi otomatis lintas perangkat aktif.";
    var sec = Math.max(0, Math.floor((Date.now() - t) / 1000));
    if (sec < 60) return "Progres tersinkron · baru saja";
    var min = Math.floor(sec / 60);
    if (min < 60) return "Progres tersinkron · " + min + " menit lalu";
    return "Progres tersinkron · " + Math.floor(min / 60) + " jam lalu";
  }

  function updateModalStatus() {
    var txt = formatSyncTime();
    var el = document.getElementById("skdAuthStat");
    if (el) el.textContent = txt;
    var pgEl = document.getElementById("skdPgStat");
    if (pgEl) pgEl.textContent = txt;
  }

  function renderModalContent() {
    var body = document.getElementById("skdAuthBody");
    if (!body) return;
    var u = state.sess && state.sess.user;
    if (!u) {
      body.innerHTML =
        '<div class="skd-auth-hd"><h3>Akun Saku CPNS</h3><button type="button" class="skd-auth-x" id="skdAuthX" aria-label="Tutup">×</button></div>' +
        '<p style="margin:0 0 16px;font-size:13.5px;line-height:1.55;opacity:.85">Masuk 1 klik pakai Google untuk menyimpan akunmu dan membuka fitur <b>Saku Pro</b> di semua HP &amp; Laptop.</p>' +
        '<button type="button" class="skd-auth-gbtn" id="skdAuthGo">' + GOOGLE_SVG + '<span>Lanjutkan dengan Google</span></button>' +
        '<p style="margin:12px 0 0;font-size:12px;opacity:.65;text-align:center">Materi, Latihan &amp; Tryout CAT tetap 100% gratis tanpa wajib login.</p>';
      body.querySelector("#skdAuthX").onclick = closeModal;
      body.querySelector("#skdAuthGo").onclick = signInGoogle;
      return;
    }

    var name = getUserName(u);
    var av = getUserAvatar(u);
    var isProNow = hasLocalPro();
    var avHtml = av
      ? '<img class="skd-nav-av" src="' + escHtml(av) + '" alt="" referrerpolicy="no-referrer">'
      : '<span class="skd-nav-av">' + escHtml(name.charAt(0).toUpperCase() || "U") + "</span>";
    var tierBadge = isProNow
      ? '<span class="skd-auth-tier is-pro">Saku Pro</span>'
      : '<span class="skd-auth-tier is-free">Gratis</span>';

    var midHtml = isProNow
      ? '<div class="skd-auth-box is-ok" id="skdAuthStat">' + escHtml(formatSyncTime()) + '</div>' +
        '<div class="skd-auth-row">' +
          '<button type="button" class="skd-auth-pri" id="skdAuthSync">Sinkron Sekarang</button>' +
          '<button type="button" class="skd-auth-sec" id="skdAuthOut">Keluar</button>' +
        '</div>'
      : '<div class="skd-auth-box"><b>Materi, Latihan &amp; Tryout CAT 100% gratis.</b> Upgrade ke <b>Saku Pro</b> untuk sinkronisasi progres otomatis lintas HP &amp; Laptop, Rapor Kelemahan, dan Audio 25 Bab.</div>' +
        '<div class="skd-auth-row">' +
          '<button type="button" class="skd-auth-pri" id="skdAuthUp">Aktifkan Saku Pro</button>' +
          '<button type="button" class="skd-auth-sec" id="skdAuthOut">Keluar</button>' +
        '</div>';

    var legHtml = state.legacyCode
      ? '<div class="skd-auth-badge">✓ Kode Progres tertaut: ' + escHtml(state.legacyCode) + '</div>'
      : '<label for="skdAuthLegIn">Sudah pernah beli Kode Progres? Tautkan ke akun ini:</label>' +
        '<div class="skd-auth-row"><input id="skdAuthLegIn" type="text" maxlength="12" placeholder="Masukkan 8 karakter kode" autocomplete="off"><button type="button" class="skd-auth-sec" id="skdAuthLegBtn"' + (state.linking ? ' disabled' : '') + '>' + (state.linking ? 'Mengecek...' : 'Tautkan') + '</button></div>';

    body.innerHTML =
      '<div class="skd-auth-hd"><h3>Akun Saku CPNS</h3><button type="button" class="skd-auth-x" id="skdAuthX" aria-label="Tutup">×</button></div>' +
      '<div class="skd-auth-prof">' + avHtml + '<div><div class="skd-auth-name">' + escHtml(name) + ' ' + tierBadge + '</div><div class="skd-auth-mail">' + escHtml(u.email || "") + '</div></div></div>' +
      midHtml +
      '<div class="skd-auth-leg">' + legHtml + '</div>';

    body.querySelector("#skdAuthX").onclick = closeModal;
    body.querySelector("#skdAuthOut").onclick = signOut;
    var syncBtn = body.querySelector("#skdAuthSync");
    if (syncBtn) {
      syncBtn.onclick = function () {
        syncAccountProfile(false).then(function () { toast("Progres berhasil disinkronkan!"); });
      };
    }
    var upBtn = body.querySelector("#skdAuthUp");
    if (upBtn) {
      upBtn.onclick = function () {
        closeModal();
        if (window.__skdPro && typeof window.__skdPro.openActivate === "function") {
          window.__skdPro.openActivate();
        }
      };
    }
    var legBtn = body.querySelector("#skdAuthLegBtn");
    if (legBtn) {
      legBtn.onclick = function () {
        var inp = body.querySelector("#skdAuthLegIn");
        if (inp) linkLegacyCode(inp.value);
      };
    }
  }

  /* ---- Auto-Sync Triggers (Pro Only) ---- */
  function hookAutoSync() {
    window.addEventListener("online", function () { if (state.sess && hasLocalPro()) syncAccountProfile(false); });
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "hidden" && state.sess && hasLocalPro()) schedulePush();
    });
    window.addEventListener("skd-pd-change", function () {
      var raw = String(lget("pd-kode") || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
      if (raw.length === 8) {
        state.legacyCode = raw;
        state.isPro = true;
        lset(PRO_CACHE_KEY, "1");
        if (state.sess) syncPushInternal().catch(function () {});
      }
      renderButtons();
      renderModalContent();
    });
    document.addEventListener("click", function (e) {
      if (e.target && e.target.closest && e.target.closest("[data-pd]")) {
        setTimeout(renderPdGmailSlot, 40);
      }
      if (!state.sess || !hasLocalPro()) return;
      var t = e.target && e.target.closest && e.target.closest("button");
      if (!t) return;
      var txt = (t.textContent || "").toLowerCase();
      if (/paham|selesai|kumpul|cek jawaban|simpan|tutup/.test(txt)) schedulePush();
    }, true);
  }

  /* ---- Panduan Langsung Impor File Cadangan (?import=1 dari github.io) ---- */
  function showGuidedImportCard() {
    var pgInner = document.querySelector("#view-progres .view-inner");
    if (!pgInner) return;
    if (document.getElementById("skdImpGuide")) return;
    var box = document.createElement("section");
    box.id = "skdImpGuide";
    box.setAttribute("aria-label", "Langkah 2: Impor File Cadangan");
    box.innerHTML =
      '<div class="skd-ig-top">' +
        '<span class="skd-ig-pill">Langkah 2 dari 2 · Pulihkan Progres</span>' +
        '<button type="button" class="skd-omn-x" id="skdIgX" aria-label="Tutup panduan impor">×</button>' +
      '</div>' +
      '<h3>Pilih File <code>cadangan-saku-cpns.json</code> yang Barusan Diunduh</h3>' +
      '<p>Klik tombol di bawah lalu pilih file <b>cadangan-saku-cpns.json</b> dari folder Download/Unduhan di perangkatmu. Seluruh catatan latihan, riwayat Tryout, dan streak akan langsung digabungkan ke sini.</p>' +
      '<div class="skd-ig-act">' +
        '<label class="skd-auth-pri" style="flex:none;cursor:pointer"><input type="file" id="skdIgFile" accept=".json,application/json" style="display:none">Pilih File cadangan-saku-cpns.json</label>' +
        '<button type="button" class="skd-auth-sec" id="skdIgClose">Nanti Saja</button>' +
      '</div>';
    var card = document.getElementById("skdAuthPgCard");
    if (card && card.parentNode === pgInner) pgInner.insertBefore(box, card);
    else pgInner.insertBefore(box, pgInner.firstChild);
    var fin = box.querySelector("#skdIgFile");
    if (fin) fin.onchange = function (ev) {
      var f = ev.target.files && ev.target.files[0];
      ev.target.value = "";
      if (f) importBackupJsonFile(f);
    };
    var closeIg = function () { box.remove(); };
    var xBtn = box.querySelector("#skdIgX");
    var cBtn = box.querySelector("#skdIgClose");
    if (xBtn) xBtn.onclick = closeIg;
    if (cBtn) cBtn.onclick = closeIg;
    try { box.scrollIntoView({ behavior: "smooth", block: "start" }); } catch (e) {}
  }

  /* ---- Onboarding Terarah Khusus Pengunjung Pindahan dari github.io ---- */
  async function checkFromGithubOnboarding() {
    var params = new URLSearchParams(location.search);
    var fromGh = params.get("from") === "github";
    var wantImport = params.get("import") === "1";
    var hashMk = "";
    var hm = /mk=([A-Za-z0-9]{8})/.exec(location.hash || "");
    if (hm) hashMk = hm[1].toUpperCase();
    if (wantImport) {
      try {
        if (hashMk) {
          sessionStorage.setItem("skd-from-gh-kode", hashMk);
          lset("skd-pending-mk", hashMk);
        }
        params.delete("import");
        var qi = params.toString();
        history.replaceState(null, "", location.pathname + (qi ? "?" + qi : ""));
        localStorage.setItem("ob-done", "1");
      } catch (e) {}
      activeFlowTab = "lama";
      renderButtons();
      var openPg = function () {
        var nb = document.querySelector('#nav .nav-btn[data-view="progres"]');
        if (nb) nb.click();
        showGuidedImportCard();
      };
      setTimeout(openPg, 120);
      return true;
    }
    // v605: Bawa otomatis progres penuh dari web lama (gzip #mgz=... atau plain #mp=...)
    var mgzMatch = /mgz=([A-Za-z0-9_-]+)/.exec(location.hash || "");
    var mpMatch = /mp=([A-Za-z0-9_-]+)/.exec(location.hash || "");
    var carriedCount = 0;
    if (mgzMatch && window.DecompressionStream && typeof Blob === "function") {
      try {
        var b64g = mgzMatch[1].replace(/-/g, "+").replace(/_/g, "/");
        while (b64g.length % 4) b64g += "=";
        var binG = atob(b64g);
        var u8g = new Uint8Array(binG.length);
        for (var gi = 0; gi < binG.length; gi++) u8g[gi] = binG.charCodeAt(gi);
        var gStream = new Blob([u8g]).stream().pipeThrough(new DecompressionStream("gzip"));
        var gBuf = await Promise.race([
          new Response(gStream).arrayBuffer(),
          new Promise(function (_, rej) { setTimeout(function () { rej(new Error("to")); }, 6000); })
        ]);
        var mgzParsed = JSON.parse(new TextDecoder().decode(new Uint8Array(gBuf)));
        if (mgzParsed && typeof mgzParsed === "object") {
          carriedCount = applyCloudData(mgzParsed);
        }
      } catch (e) {}
    } else if (mpMatch) {
      try {
        var b64 = mpMatch[1].replace(/-/g, "+").replace(/_/g, "/");
        while (b64.length % 4) b64 += "=";
        var binStr = atob(b64);
        var u8 = new Uint8Array(binStr.length);
        for (var bi = 0; bi < binStr.length; bi++) u8[bi] = binStr.charCodeAt(bi);
        var mpParsed = JSON.parse(new TextDecoder().decode(u8));
        if (mpParsed && typeof mpParsed === "object") {
          carriedCount = applyCloudData(mpParsed);
        }
      } catch (e) {}
    }
    if (carriedCount > 0) {
      toast("Progres belajarmu dari web lama berhasil terbawa (" + carriedCount + " data)!", 3600);
      if (!fromGh) maybeReloadAfterSync();
    }
    if (!fromGh && !hashMk && !carriedCount) return false;

    try {
      sessionStorage.setItem("skd-from-gh", "1");
      if (hashMk) {
        sessionStorage.setItem("skd-from-gh-kode", hashMk);
        lset("skd-pending-mk", hashMk);
      }
    } catch (e) {}

    // Bersihkan ?from=github & #mk= dari URL
    try {
      params.delete("from");
      var q = params.toString();
      history.replaceState(null, "", location.pathname + (q ? "?" + q : ""));
    } catch (e) {}

    // Tandai onboarding lama selesai supaya tidak tabrakan dua onboarding sekaligus
    try { localStorage.setItem("ob-done", "1"); } catch (e) {}

    if (hashMk) activeFlowTab = "lama";
    var step = 0;
    var ov = document.createElement("div");
    ov.id = "skdGhOb";
    ov.setAttribute("role", "dialog");
    ov.setAttribute("aria-modal", "true");
    ov.setAttribute("aria-label", "Panduan pindah ke sakucpns.my.id");

    function closeOb() {
      ov.remove();
      if (carriedCount > 0) maybeReloadAfterSync();
    }

    function goProgres() {
      ov.remove();
      if (hashMk) activeFlowTab = "lama";
      if (carriedCount > 0) {
        try { sessionStorage.setItem("skd-open-progres-after-reload", "1"); } catch (e) {}
        maybeReloadAfterSync();
        return;
      }
      renderButtons();
      var nb = document.querySelector('#nav .nav-btn[data-view="progres"]');
      if (nb) nb.click();
    }

    function draw() {
      var dots = [0, 1, 2].map(function (i) { return '<i class="' + (i === step ? 'on' : '') + '"></i>'; }).join("");
      var body = "";
      var acts = "";
      if (step === 0) {
        body =
          '<h3>Selamat Datang di Rumah Baru: sakucpns.my.id</h3>' +
          '<p>Terima kasih sudah ikut pindah ke alamat resmi baru! Semua saranmu dari survei kemarin sudah kita terapkan di sini:</p>' +
          '<div class="skd-gob-box">' +
            '<div class="skd-gob-it is-g"><b>1. Jauh Lebih Cepat &amp; Ringan:</b> Berjalan di server CDN Indonesia dan sudah dioptimalkan agar bebas lag di HP, Tablet/iPad, maupun Laptop.</div>' +
            '<div class="skd-gob-it"><b>2. Materi &amp; Tryout Tetap 100% Gratis:</b> 25 Bab Materi, Latihan per Bab, Drilling Harian, dan 23 Paket Tryout CAT 110 Soal tetap bisa diakses gratis tanpa wajib login.</div>' +
            '<div class="skd-gob-it"><b>3. Akun Google (Baru!):</b> Kini tersedia login Google 1 klik di menu <b>Progres Saya</b> untuk sinkronisasi lintas perangkat yang lebih stabil.</div>' +
          '</div>';
        acts = '<button type="button" class="skd-auth-pri" id="gobNext" style="flex:none">Lanjut: Cara Pindah Progres →</button>';
      } else if (step === 1) {
        body =
          '<h3>' + (hashMk ? 'Kode Progres Lamamu Terbawa Otomatis!' : 'Langkah Pindah: Pengguna Gratis vs Pemilik Kode Lama') + '</h3>' +
          (hashMk
            ? '<p>Kabar baik! Kode progres lama dari browser sebelumnya (<b>' + fmtCode(hashMk) + '</b>) otomatis kami siapkan agar kamu tinggal menautkannya ke akun Google tanpa bayar lagi.</p>'
            : '<p>Ikuti jalur yang sesuai dengan kondisimu saat memakai web lama:</p>') +
          '<div class="skd-gob-box">' +
            '<div class="skd-gob-it is-g"><b>Kalau Sebelumnya Punya Kode Progres (Tidak Perlu Bayar Lagi):</b><br>1) Buka menu <b>Progres Saya</b> → pilih tab <b>Pengguna Lama (Punya Kode)</b>.<br>2) Klik <b>Masuk Google (1 klik)</b>.<br>3) Tempel kode 8 karaktermu' + (hashMk ? ' (sudah terisi otomatis!)' : '') + ' → klik <b>Tautkan</b>. Akunmu langsung aktif <b>Saku Pro permanen</b> di HP, Tablet &amp; Laptop!</div>' +
            '<div class="skd-gob-it"><b>Kalau Pengguna Gratis (Belum Punya Kode):</b><br>Kamu langsung bisa belajar semua materi, drilling, dan tryout CAT secara gratis tanpa perlu login apa pun.</div>' +
          '</div>';
        acts =
          '<button type="button" class="skd-auth-sec" id="gobPrev">Kembali</button>' +
          '<button type="button" class="skd-auth-pri" id="gobNext" style="flex:none">Lanjut: Tips Cepat →</button>';
      } else {
        body =
          '<h3>3 Tips Biar Belajar Makin Nyaman di sakucpns.my.id</h3>' +
          '<p>Supaya nggak bingung cari alamat lagi ke depannya, cek 3 hal ini:</p>' +
          '<div class="skd-gob-box">' +
            '<div class="skd-gob-it"><b>1. Simpan / Pasang ke Layar Utama:</b> Bookmark <b>sakucpns.my.id</b> atau klik <b>Pasang Aplikasi</b> di sidebar agar bisa dibuka sekali tap dari HP.</div>' +
            '<div class="skd-gob-it"><b>2. Atur Tampilan Materi Sesuai Gaya Belajarmu:</b> Pakai tombol <b>Ringkas Inti</b> atau <b>Teks Saja</b> di atas materi jika ingin fokus teks tanpa gambar/coretan.</div>' +
            '<div class="skd-gob-it is-g"><b>3. Pakai di Banyak Perangkat Sekaligus:</b> Setelah akun Saku Pro tertaut ke Google, progres belajarmu otomatis sinkron antara HP, Tablet/iPad, dan Laptop.</div>' +
          '</div>';
        acts =
          '<button type="button" class="skd-auth-sec" id="gobPrev">Kembali</button>' +
          (hashMk
            ? '<button type="button" class="skd-auth-pri" id="gobProgres" style="flex:none">Tautkan Kode di Progres Saya →</button>'
            : '<button type="button" class="skd-auth-sec" id="gobProgres">Buka Progres Saya</button><button type="button" class="skd-auth-pri" id="gobDone" style="flex:none">Mulai Belajar</button>');
      }

      ov.innerHTML =
        '<div class="skd-gob-card">' +
          '<div class="skd-gob-top"><div class="skd-gob-dots">' + dots + '</div><span class="skd-gob-step">Panduan Pindah · ' + (step + 1) + ' dari 3</span></div>' +
          body +
          '<div class="skd-gob-ft"><button type="button" class="skd-gob-skip" id="gobSkip">Lewati</button><div class="skd-gob-acts">' + acts + '</div></div>' +
        '</div>';

      ov.querySelector("#gobSkip").onclick = closeOb;
      var nx = ov.querySelector("#gobNext");
      if (nx) nx.onclick = function () { step++; draw(); };
      var pv = ov.querySelector("#gobPrev");
      if (pv) pv.onclick = function () { step--; draw(); };
      var pg = ov.querySelector("#gobProgres");
      if (pg) pg.onclick = goProgres;
      var dn = ov.querySelector("#gobDone");
      if (dn) dn.onclick = closeOb;
    }

    draw();
    document.body.appendChild(ov);
    return true;
  }

  /* ---- Notifikasi 1x di sakucpns.my.id khusus Pengguna Lama agar ke web lama dulu ---- */
  function maybeShowOldUserNotif(alreadyMigrated) {
    var NOTIF_KEY = "skd-old-mig-notif-v1";
    if (alreadyMigrated) {
      lset(NOTIF_KEY, "1");
      return;
    }
    if (lget(NOTIF_KEY) === "1") return;
    setTimeout(function () {
      if (lget(NOTIF_KEY) === "1" || document.getElementById("skdOldMigNotif") || document.getElementById("skdGhOb")) return;
      lset(NOTIF_KEY, "1");
      var box = document.createElement("aside");
      box.id = "skdOldMigNotif";
      box.setAttribute("role", "status");
      box.setAttribute("aria-live", "polite");
      box.setAttribute("aria-label", "Info pindah progres untuk pengguna lama");
      box.innerHTML =
        '<div class="skd-omn-hd">' +
          '<b>Pengguna lama dari yudhapratama14.github.io?</b>' +
          '<button type="button" class="skd-omn-x" id="skdOldMigX" aria-label="Tutup notifikasi">×</button>' +
        '</div>' +
        '<p>Kalau progres belajarmu dari web lama belum muncul di sini, buka dulu <b>yudhapratama14.github.io/CPNS</b> untuk simpan/unduh cadangan atau klik <b>Beralih &amp; Bawa Progres</b> agar riwayat latihan, TO, dan streak ikut terbawa otomatis.</p>' +
        '<div class="skd-omn-act">' +
          '<a class="skd-omn-go" id="skdOldMigGo" href="https://yudhapratama14.github.io/CPNS/">Buka Web Lama Dulu ↗</a>' +
          '<button type="button" class="skd-omn-ok" id="skdOldMigOk">Mengerti</button>' +
        '</div>';
      document.body.appendChild(box);
      var dismiss = function () {
        lset(NOTIF_KEY, "1");
        box.remove();
      };
      var xBtn = box.querySelector("#skdOldMigX");
      var okBtn = box.querySelector("#skdOldMigOk");
      if (xBtn) xBtn.onclick = dismiss;
      if (okBtn) okBtn.onclick = dismiss;
    }, 1200);
  }

  /* ---- Boot ---- */
  async function boot() {
    injectStyle();
    patchGlobalPro();
    state.sess = loadSess();
    if (lget(PRO_CACHE_KEY) === "1") state.isPro = true;
    renderButtons();
    setTimeout(renderPdGmailSlot, 600);
    hookAutoSync();
    try {
      if (sessionStorage.getItem("skd-open-progres-after-reload") === "1") {
        sessionStorage.removeItem("skd-open-progres-after-reload");
        setTimeout(function () {
          var nb = document.querySelector('#nav .nav-btn[data-view="progres"]');
          if (nb) nb.click();
        }, 120);
      }
    } catch (e) {}
    var cameFromGh = await checkFromGithubOnboarding();
    var loggedInJustNow = await handleAuthCallback();
    if (!loggedInJustNow && state.sess) {
      setTimeout(function () { syncAccountProfile(false); }, 1200);
    }
    maybeShowOldUserNotif(!!cameFromGh);
  }

  window.__skdAuth = {
    open: openModal,
    signIn: signInGoogle,
    signOut: signOut,
    syncNow: function () { return syncAccountProfile(false); },
    getUser: function () { return state.sess ? state.sess.user : null; },
    isPro: hasLocalPro
  };

  if (document.readyState !== "loading") boot();
  else document.addEventListener("DOMContentLoaded", boot);
})();
