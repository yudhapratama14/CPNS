/* ==========================================================================
   Saku CPNS — One-Time Announcement Modal (v236)
   Menampilkan pengumuman 1x saja (disimpan di localStorage: skd-ann-v236)
   tentang upgrade metode belajar berbasis jurnal riset kognitif terbaik.
   Tidak menumpuk dengan tur onboarding (.ob-ov) atau modal lain; print-safe.
   ========================================================================== */
(function () {
  "use strict";

  var KEY = "skd-ann-v236";
  function lget(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lset(k, v) { try { localStorage.setItem(k, String(v)); } catch (e) {} }

  if (lget(KEY) === "1") return;

  function injectStyle() {
    if (document.getElementById("skdAnnStyle")) return;
    var s = document.createElement("style");
    s.id = "skdAnnStyle";
    s.textContent =
      "#skdAnnOv{position:fixed;inset:0;z-index:10055;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(15,23,42,.58);opacity:0;visibility:hidden;transition:opacity .22s ease,visibility .22s ease}" +
      "#skdAnnOv.is-open{opacity:1;visibility:visible}" +
      ".skd-ann-card{width:100%;max-width:490px;max-height:88vh;overflow-y:auto;background:var(--card,#fff);color:var(--ink,#0f172a);border-radius:22px;padding:22px 20px 18px;box-shadow:0 24px 64px rgba(15,23,42,.32);border:1px solid rgba(16,44,82,.1)}" +
      "html[data-theme='dark'] .skd-ann-card{background:#161c28;color:#eef2f7;border-color:rgba(255,255,255,.12)}" +
      "html[data-theme='sepia'] .skd-ann-card{background:#fbf5e6;color:#2c2419;border-color:rgba(92,70,40,.16)}" +
      ".skd-ann-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}" +
      ".skd-ann-pill{display:inline-flex;align-items:center;gap:6px;padding:4px 11px;border-radius:999px;background:#102c52;color:#fde68a;font-size:11px;font-weight:800;letter-spacing:.05em;text-transform:uppercase}" +
      ".skd-ann-x{border:none;background:transparent;color:inherit;opacity:.65;font-size:21px;line-height:1;padding:4px 8px;cursor:pointer;border-radius:8px}" +
      ".skd-ann-x:hover{opacity:1;background:rgba(148,163,184,.16)}" +
      ".skd-ann-h{margin:0 0 8px;font-size:19px;font-weight:800;line-height:1.28}" +
      ".skd-ann-sub{margin:0 0 12px;font-size:13.5px;line-height:1.55;opacity:.88}" +
      ".skd-ann-list{list-style:none;margin:0 0 14px;padding:0;display:flex;flex-direction:column;gap:8px}" +
      ".skd-ann-list li{display:flex;align-items:flex-start;gap:9px;padding:9px 11px;border-radius:12px;background:rgba(16,44,82,.04);border:1px solid rgba(16,44,82,.08);font-size:13px;line-height:1.48}" +
      "html[data-theme='dark'] .skd-ann-list li{background:rgba(255,255,255,.04);border-color:rgba(255,255,255,.08)}" +
      ".skd-ann-ic{font-size:16px;line-height:1.2;flex:0 0 auto}" +
      ".skd-ann-go{width:100%;padding:12px 16px;border:none;border-radius:13px;background:#102c52;color:#fff;font-size:14.5px;font-weight:800;cursor:pointer}" +
      ".skd-ann-go:hover{filter:brightness(1.08)}" +
      "@media (max-width:440px){.skd-ann-card{padding:18px 15px 15px;border-radius:18px}.skd-ann-h{font-size:17px}}" +
      "@media print{#skdAnnOv{display:none!important}}";
    document.head.appendChild(s);
  }

  function showAnn() {
    if (lget(KEY) === "1") return;
    // Jangan menumpuk jika ada tur onboarding atau modal lain yang sedang terbuka
    if (document.querySelector(".ob-ov, #skdDoaOv.is-open, .kp-ov.is-open, .pd-ov:not([hidden])")) return;
    injectStyle();
    var ov = document.createElement("div");
    ov.id = "skdAnnOv";
    ov.setAttribute("role", "dialog");
    ov.setAttribute("aria-modal", "true");
    ov.setAttribute("aria-labelledby", "skdAnnTitle");
    ov.innerHTML =
      '<div class="skd-ann-card">' +
        '<div class="skd-ann-top">' +
          '<span class="skd-ann-pill">✨ Update Terbaru · Sains Belajar</span>' +
          '<button type="button" class="skd-ann-x" aria-label="Tutup">×</button>' +
        '</div>' +
        '<h3 class="skd-ann-h" id="skdAnnTitle">Saku CPNS di-upgrade pakai metode belajar terbaik dunia!</h3>' +
        '<p class="skd-ann-sub">Biar belajar SKD lu makin cepat nempel dan nggak gampang lupa, seluruh materi, latihan, &amp; tryout sekarang dirancang mengikuti prinsip jurnal riset belajar terbaik:</p>' +
        '<ul class="skd-ann-list">' +
          '<li><span class="skd-ann-ic">⚡</span><div><b>Pre-Test 15 Detik &amp; Filter 3 Tahap</b> — uji insting sebelum baca (<i>Pre-Testing Effect</i>) + pilih mode <i>Inti 3 Menit</i> atau <i>Trik &amp; Jebakan</i> biar otak nggak overload.</div></li>' +
          '<li><span class="skd-ann-ic">🧠</span><div><b>Cek Fokus Tengah Bab &amp; Uji Feynman</b> — 1 soal kilat di tengah bacaan (anti-melamun) + rangkuman 1 kalimat versi lu sendiri di akhir bab.</div></li>' +
          '<li><span class="skd-ann-ic">🎯</span><div><b>Kenapa Opsi Lain Salah + SM-2 Buku Salah</b> — bedah jebakan di semua latihan &amp; tryout, langsung nyambung ke Radar Peta Kelemahan Progres Saya.</div></li>' +
          '<li><span class="skd-ann-ic">📐</span><div><b>Pecahan Bertingkat, Bank Soal HOTS 2026/2027, &amp; Doa Belajar</b> — ratusan soal penalaran terbaru (TWK, TIU, Figural, Cerita Tabel) + doa 6 agama sebelum mulai belajar.</div></li>' +
        '</ul>' +
        '<button type="button" class="skd-ann-go" id="skdAnnGo">Mantap, Gas Belajar →</button>' +
      '</div>';
    document.body.appendChild(ov);
    requestAnimationFrame(function () { ov.classList.add("is-open"); });

    var close = function () {
      lset(KEY, "1");
      ov.classList.remove("is-open");
      setTimeout(function () { if (ov.parentNode) ov.remove(); }, 240);
    };
    ov.querySelector(".skd-ann-x").addEventListener("click", close);
    ov.querySelector("#skdAnnGo").addEventListener("click", close);
    ov.addEventListener("click", function (e) { if (e.target === ov) close(); });
    document.addEventListener("keydown", function onKey(e) {
      if (e.key === "Escape" && ov.classList.contains("is-open")) {
        e.stopPropagation();
        document.removeEventListener("keydown", onKey, true);
        close();
      }
    }, true);
  }

  function boot() {
    setTimeout(showAnn, 650);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
