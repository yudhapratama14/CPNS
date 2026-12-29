/* ==========================================================================
   Saku CPNS — UI/UX P3 (#44, #48) Runtime Guards & Helpers (v283)
   - #44 Unsaved form close guard on Kotak Saran (.sr-ov)
   - #48 1-click "Reset pencarian" button when search returns 0 results
   ========================================================================== */
(function () {
  "use strict";

  /* ---- P3 #44: Unsaved Form Close Guard (Kotak Saran .sr-ov) ---- */
  document.addEventListener("click", function (ev) {
    var ov = document.querySelector(".sr-ov");
    if (!ov) return;
    var isClose = ev.target === ov || (ev.target && ev.target.closest && ev.target.closest(".sr-x"));
    if (!isClose) return;
    var ta = ov.querySelector("textarea");
    if (!ta || (ta.value || "").trim().length < 5) return;
    if (ov.dataset.skdDirtyOk === "1") {
      ov.dataset.skdDirtyOk = "";
      return;
    }
    ev.preventDefault();
    ev.stopImmediatePropagation();
    if (typeof window.sakuConfirm === "function") {
      window.sakuConfirm("Ketikan saran lu belum dikirim. Yakin mau tutup?", {
        title: "Tutup Kotak Saran?",
        ok: "Ya, tutup",
        cancel: "Lanjut nulis",
        danger: true
      }).then(function (yes) {
        if (!yes) return;
        ov.dataset.skdDirtyOk = "1";
        var x = ov.querySelector(".sr-x");
        if (x) x.click();
      });
    } else if (typeof window.__skdConfirm === "function") {
      window.__skdConfirm("Tutup kotak saran?", "Ketikan saran lu belum dikirim. Yakin mau tutup?", "Tutup", function () {
        ta.value = "";
        b.click();
      });
      e.preventDefault();
      e.stopPropagation();
      return;
    } else {
      ov.dataset.skdDirtyOk = "1";
      var x2 = ov.querySelector(".sr-x");
      if (x2) x2.click();
    }
  }, true);

  /* ---- P3 #48: 1-Click Reset Button on Empty Global Search Results ---- */
  function enhanceEmptySearch() {
    var sg = document.querySelector(".sg-ov.is-open");
    if (!sg) return;
    var inp = sg.querySelector("input");
    var res = sg.querySelector(".sg-res, .sg-list");
    if (!inp || !res || !(inp.value || "").trim()) return;
    var empty = res.querySelector(".sg-empty");
    if (empty && !empty.querySelector(".skd-empty-reset")) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "skd-empty-reset";
      btn.textContent = "Reset pencarian";
      btn.addEventListener("click", function () {
        var clr = sg.querySelector(".sg-clr");
        if (clr) { clr.click(); return; }
        inp.value = "";
        inp.dispatchEvent(new Event("input", { bubbles: true }));
        inp.focus();
      });
      empty.appendChild(document.createElement("br"));
      empty.appendChild(btn);
    }
  }

  document.addEventListener("input", function (ev) {
    if (ev.target && ev.target.closest && ev.target.closest(".sg-ov")) {
      setTimeout(enhanceEmptySearch, 80);
    }
  }, true);
})();
