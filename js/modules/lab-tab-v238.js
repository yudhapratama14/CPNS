/* ==========================================================================
   Saku CPNS — Dedicated "🧪 Lab Interaktif" Tab di Setiap Materi (v238)
   Memisahkan seluruh lab interaktif & simulator (.skd-lab, .skd-i89,
   .card.sim, dll.) dari bawah halaman bacaan Materi ke tab tersendiri
   di #lesson .tabs2 agar tab Materi tetap bersih, fokus, & tidak menumpuk.
   - Event listener semua lab tetap hidup 100% (DOM dipindah, bukan di-clone)
   - Otomatis tersembunyi di @media print (Cetak PDF tetap bersih)
   - Zero subtree:true MutationObserver on document.body
   ========================================================================== */
(function () {
  "use strict";

  var LAB_SEL = [
    ".skd-lab",
    ".skd-i89",
    ".skd-i89-card",
    ".skd-ix-wrap",
    ".skd-by-card",
    "#skdHistTl",
    "#skdVennLab",
    "#skdMapLab",
    "#skdFigLab",
    "#skdSilaLab",
    "#skdHkLab",
    "#skdLembLab",
    "#skdBhsLab",
    "#skdMejaLab",
    "#skdPecLab",
    "#skdDeretLab",
    "#skdPvqLab",
    "#skdCerLab",
    ".card.sim"
  ].join(", ");

  function injectStyle() {
    if (document.getElementById("skdLabTabCss")) return;
    var s = document.createElement("style");
    s.id = "skdLabTabCss";
    s.textContent =
      "#lesson .tabs2{display:flex;flex-wrap:wrap;gap:6px}" +
      "#lesson .tabs2 button[data-skd-labtab]{display:inline-flex;align-items:center;justify-content:center;gap:6px}" +
      "#skdLabPane{margin:12px 0 24px;display:flex;flex-direction:column;gap:14px}" +
      "#skdLabPane[hidden]{display:none!important}" +
      ".skd-lp-hd{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:12px 15px;border-radius:14px;background:rgba(16,44,82,.05);border:1px solid rgba(16,44,82,.1)}" +
      "html[data-theme='dark'] .skd-lp-hd{background:rgba(255,255,255,.05);border-color:rgba(255,255,255,.1)}" +
      ".skd-lp-hd h3{margin:0;font-size:15px;font-weight:800}" +
      ".skd-lp-hd small{display:block;font-size:12px;opacity:.75;margin-top:2px}" +
      ".skd-lp-back{padding:7px 12px;border-radius:10px;border:1.5px solid rgba(16,44,82,.2);background:transparent;color:inherit;font-size:12.5px;font-weight:700;cursor:pointer}" +
      ".skd-lp-hidden-by-lab{display:none!important}" +
      "#lesson .lc.materi .skd-ix-wrap,#lesson .subm .skd-ix-wrap,#lesson .lc.materi .card.sim,#lesson .subm .card.sim,#lesson .lc.materi .skd-lab,#lesson .subm .skd-lab,#lesson .simhold:empty,#lesson .simhold[hidden]{display:none!important}" +
      "@media print{#skdLabPane,#lesson .tabs2 button[data-skd-labtab]{display:none!important}.skd-lp-hidden-by-lab{display:block!important}}";
    document.head.appendChild(s);
  }

  function setLabMode(les, on) {
    var tabs2 = les.querySelector(".tabs2");
    var pane = les.querySelector("#skdLabPane");
    if (!tabs2 || !pane) return;
    var labBtn = tabs2.querySelector("button[data-skd-labtab]");
    var matBtn = tabs2.querySelector('button[data-t="materi"]');
    var latBtn = tabs2.querySelector('button[data-t="latihan"]');

    les.dataset.skdLabOn = on ? "1" : "0";
    pane.hidden = !on;
    if (labBtn) labBtn.classList.toggle("is-on-lab", on);
    if (on) {
      if (labBtn) labBtn.classList.add("is-active");
      if (matBtn) matBtn.classList.remove("is-active");
      if (latBtn) latBtn.classList.remove("is-active");
    } else {
      if (labBtn) labBtn.classList.remove("is-active");
    }

    // Sembunyikan/tampilkan konten bacaan di bawah .tabs2
    var sib = tabs2.nextElementSibling;
    while (sib) {
      if (sib !== pane) {
        sib.classList.toggle("skd-lp-hidden-by-lab", on);
      }
      sib = sib.nextElementSibling;
    }
    if (on) window.scrollTo({ top: Math.max(0, tabs2.getBoundingClientRect().top + window.pageYOffset - 76), behavior: "smooth" });
  }

  function collectLabs() {
    var les = document.getElementById("lesson");
    if (!les || les.hidden) return;
    var tabs2 = les.querySelector(".tabs2");
    if (!tabs2) return;

    // Jangan kumpulkan saat sedang di tab Latihan
    var latBtn = tabs2.querySelector('button[data-t="latihan"]');
    if (latBtn && latBtn.classList.contains("is-active")) {
      var oldPane = les.querySelector("#skdLabPane");
      if (oldPane) oldPane.hidden = true;
      return;
    }

    injectStyle();
    var pane = les.querySelector("#skdLabPane");
    if (!pane) {
      pane = document.createElement("div");
      pane.id = "skdLabPane";
      pane.hidden = true;
      pane.innerHTML =
        '<div class="skd-lp-hd">' +
          '<div><h3>Lab Interaktif</h3><small>Latihan visual langsung biar konsep makin paham.</small></div>' +
          '<button type="button" class="skd-lp-back">← Kembali ke Materi</button>' +
        '</div>';
      pane.querySelector(".skd-lp-back").addEventListener("click", function () {
        setLabMode(les, false);
        var mb = tabs2.querySelector('button[data-t="materi"]');
        if (mb) mb.classList.add("is-active");
      });
      tabs2.insertAdjacentElement("afterend", pane);
    }

    // Awasi .lc.materi / .subm agar lab yang baru di-mount langsung dipindah ke #skdLabPane
    var mat = les.querySelector(".subm, .lc.materi");
    if (mat && !mat._skdLabObs) {
      mat._skdLabObs = true;
      try {
        new MutationObserver(function () {
          if (!mat._skdLabT) mat._skdLabT = setTimeout(function () { mat._skdLabT = 0; collectLabs(); }, 20);
        }).observe(mat, { childList: true });
      } catch (e) {}
    }

    // Temukan semua lab top-level di dalam #lesson yang belum ada di dalam #skdLabPane
    var found = Array.from(les.querySelectorAll(LAB_SEL)).filter(function (el) {
      if (pane.contains(el)) return false;
      // Jangan pindahkan elemen yang berada di dalam lab lain
      var par = el.parentElement;
      while (par && par !== les) {
        if (par.matches && par.matches(LAB_SEL)) return false;
        par = par.parentElement;
      }
      return true;
    });

    found.forEach(function (el) {
      if (el.id && pane.querySelector("#" + el.id)) {
        el.remove();
        return;
      }
      pane.appendChild(el);
    });

    // Sembunyikan wrapper .simhold yang kosong (atau isinya sudah dipindah ke Lab Interaktif)
    // agar badge pseudo-element "SIMULASI" tidak melayang yatim di halaman Materi.
    les.querySelectorAll(".simhold").forEach(function (sh) {
      var hasVisible = Array.prototype.some.call(sh.children, function (ch) {
        return !ch.hidden && ch.style.display !== "none" && !ch.matches(LAB_SEL);
      });
      sh.hidden = !hasVisible;
    });

    var count = pane.children.length - 1; // kurangi header .skd-lp-hd
    var labBtn = tabs2.querySelector("button[data-skd-labtab]");
    if (count > 0) {
      if (!labBtn) {
        labBtn = document.createElement("button");
        labBtn.type = "button";
        labBtn.setAttribute("data-skd-labtab", "1");
        labBtn.addEventListener("click", function () { setLabMode(les, true); });
        tabs2.appendChild(labBtn);
      }
      labBtn.innerHTML = '<svg class="skd-lt-ic" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h6"/><path d="M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3"/><path d="M8.5 14h7"/></svg><span>Lab Interaktif</span><span class="tb-n">' + count + '</span>';
      // Pastikan klik Materi/Latihan keluar dari mode Lab
      tabs2.querySelectorAll('button[data-t]').forEach(function (b) {
        if (b._skdLabHooked) return;
        b._skdLabHooked = true;
        b.addEventListener("click", function () { setLabMode(les, false); }, true);
      });
      // v683: Tambah tombol "Coba Lab Interaktif dulu" di kartu penutup Selesai baca materi
      var endCard = les.querySelector(".lc-act.endcard");
      if (endCard) {
        var ecLab = endCard.querySelector("#ecLab");
        if (!ecLab) {
          ecLab = document.createElement("button");
          ecLab.type = "button";
          ecLab.id = "ecLab";
          ecLab.className = "btn ec-sec ec-lab";
          ecLab.onclick = function () {
            setLabMode(les, true);
            window.scrollTo({ top: 0, behavior: "smooth" });
          };
          var ecBack = endCard.querySelector("#ecBack");
          if (ecBack) endCard.insertBefore(ecLab, ecBack);
          else endCard.appendChild(ecLab);
        }
        ecLab.textContent = "Coba Lab Interaktif dulu (" + count + ")";
      }
    } else {
      if (labBtn) {
        labBtn.remove();
        if (les.dataset.skdLabOn === "1") setLabMode(les, false);
      }
      var oldEcLab = les.querySelector("#ecLab");
      if (oldEcLab) oldEcLab.remove();
    }
  }

  function schedule() {
    setTimeout(collectLabs, 40);
    setTimeout(collectLabs, 180);
    setTimeout(collectLabs, 520);
    setTimeout(collectLabs, 950);
  }

  window.addEventListener("skd-lesson-change", schedule);
  document.addEventListener("click", function (ev) {
    if (ev.target && ev.target.closest && ev.target.closest("#peta .lcard, #lbCard, #lesson .sub-tabs button, #lesson .sbx-b, #lesson .tabs2 button[data-t='materi']")) {
      schedule();
    }
  }, true);

  function init() {
    var les = document.getElementById("lesson");
    if (les) new MutationObserver(schedule).observe(les, { childList: true, attributes: true, attributeFilter: ["hidden"] });
    schedule();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
