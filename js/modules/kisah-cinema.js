/* ==========================================================================
   Saku CPNS — Kisah Panjang Cinema Animator
   Menghidupkan 29 bab "Kisah panjang: dari penjajahan sampai amandemen UUD 1945"
   dengan gerak awan, burung, matahari, langkah stikman, kibaran bendera,
   dan efek atmosfer khusus sesuai era sejarah.
   ========================================================================== */
(function () {
  "use strict";

  var SVG_NS = "http://www.w3.org/2000/svg";
  function el(tag, attrs) {
    var n = document.createElementNS(SVG_NS, tag);
    for (var k in attrs) n.setAttribute(k, String(attrs[k]));
    return n;
  }

  function detectEra(sv) {
    var box = sv.closest(".sx-w, .card, #lesson") || document;
    var active = box.querySelector(".ks-era span.on");
    var txt = ((active && active.textContent) || "").toLowerCase();
    var title = ((box.querySelector(".hs-cap strong") && box.querySelector(".hs-cap strong").textContent) || "").toLowerCase();
    if (/proklamasi|merdeka|17 agustus|soekarno/.test(title) || /proklamasi/.test(txt)) return "proklamasi";
    if (/reformasi|amandemen|1998|mempertahankan/.test(title + " " + txt)) return "reformasi";
    if (/jepang|romusha|bpupki/.test(title + " " + txt)) return "jepang";
    if (/pergerakan|sumpah pemuda|budi utomo/.test(title + " " + txt)) return "pergerakan";
    return "daerah";
  }

  function animateStage(sv) {
    if (!sv || sv.dataset.ksCin === "1") return;
    if (!sv.children || sv.children.length < 2) return;
    sv.dataset.ksCin = "1";

    // 1) Hidupkan elemen bawaan tiap adegan TANPA menimpa atribut SVG transform="translate(...)"!
    var marchIdx = 0;
    Array.from(sv.children).forEach(function (node) {
      if (node.classList && node.classList.contains("ks-fx-layer")) return;
      var tag = (node.tagName || "").toLowerCase();
      var fill = (node.getAttribute("fill") || "").toLowerCase();
      var hasTf = node.hasAttribute && node.hasAttribute("transform");
      if (tag === "circle" && !hasTf) {
        var r = parseFloat(node.getAttribute("r") || "0");
        var cy = parseFloat(node.getAttribute("cy") || "200");
        if (r >= 16 && cy < 160) node.classList.add("ks-anim-sun");
      } else if ((tag === "path" || tag === "ellipse") && !hasTf) {
        var d = node.getAttribute("d") || "";
        if ((fill === "#fff" || fill === "#ffffff" || fill.indexOf("255,255,255") >= 0) && /q|c|a/i.test(d)) {
          node.classList.add("ks-anim-cloud");
          node.style.animationDelay = ((marchIdx++ % 4) * 1.1) + "s";
        } else if (fill === "none" && d.length < 48 && /q/i.test(d)) {
          node.classList.add("ks-anim-bird");
          node.style.animationDelay = ((marchIdx++ % 3) * 1.3) + "s";
        }
      } else if (tag === "g") {
        // Jangan goyang balon teks / judul!
        if (node.querySelector("text")) return;
        // Jika <g> punya SVG transform="translate(...)", bungkus isi di <g> dalam agar posisi asli TIDAK ketimpa CSS transform!
        if (hasTf) {
          if (!node.querySelector(":scope > g.ks-anim-march")) {
            var inner = el("g", { "class": "ks-anim-march" });
            inner.style.animationDelay = ((marchIdx++ % 5) * 0.22).toFixed(2) + "s";
            while (node.firstChild) inner.appendChild(node.firstChild);
            node.appendChild(inner);
          }
        } else {
          node.classList.add("ks-anim-march");
          node.style.animationDelay = ((marchIdx++ % 5) * 0.22).toFixed(2) + "s";
        }
        node.querySelectorAll("rect, polygon").forEach(function (sh) {
          if (sh.hasAttribute("transform")) return;
          var sf = (sh.getAttribute("fill") || "").toLowerCase();
          if (/^(#e|#d|#c|#b|red|crimson)/.test(sf)) sh.classList.add("ks-anim-flag");
        });
      }
    });

    // 2) Tambahkan lapisan efek atmosfer sesuai era cerita (hapus yang lama jika ada)
    sv.querySelectorAll(".ks-fx-layer").forEach(function (old) { old.remove(); });
    var era = detectEra(sv);
    var fx = el("g", { "class": "ks-fx-layer", "pointer-events": "none" });

    if (era === "proklamasi") {
      // Konfeti Merah-Putih & sinar hangat kemerdekaan
      var colors = ["#DC2626", "#FFFFFF", "#F59E0B", "#DC2626", "#FFFFFF", "#FBBF24"];
      for (var p = 0; p < 10; p++) {
        fx.appendChild(el("rect", {
          x: 34 + p * 44, y: 12 + (p % 3) * 14, width: 6, height: 4, rx: 1,
          fill: colors[p % colors.length], "class": "ks-fx-fall",
          style: "animation-delay:" + (p * 0.42).toFixed(2) + "s"
        }));
      }
    } else if (era === "reformasi") {
      // Percikan semangat reformasi & gelombang aspirasi naik
      for (var r2 = 0; r2 < 8; r2++) {
        fx.appendChild(el("circle", {
          cx: 45 + r2 * 56, cy: 225 - (r2 % 3) * 16, r: 2.8,
          fill: r2 % 2 ? "#F59E0B" : "#EF4444", "class": "ks-fx-rise",
          style: "animation-delay:" + (r2 * 0.45).toFixed(2) + "s"
        }));
      }
    } else if (era === "pergerakan") {
      // Kilau ide emas pergerakan nasional
      for (var s = 0; s < 7; s++) {
        fx.appendChild(el("circle", {
          cx: 55 + s * 62, cy: 210 - (s % 2) * 24, r: 2.6,
          fill: "#FBBF24", "class": "ks-fx-rise",
          style: "animation-delay:" + (s * 0.52).toFixed(2) + "s"
        }));
      }
    } else {
      // Bara/asap lembut perjuangan daerah & masa Jepang
      for (var e2 = 0; e2 < 7; e2++) {
        fx.appendChild(el("circle", {
          cx: 40 + e2 * 64, cy: 235 - (e2 % 3) * 12, r: 2.5,
          fill: e2 % 2 ? "#F97316" : "#94A3B8", "class": "ks-fx-rise",
          style: "animation-delay:" + (e2 * 0.5).toFixed(2) + "s"
        }));
      }
    }
    sv.appendChild(fx);
  }

  function safeAnimate(sv) {
    if (!sv || sv._ksBusy) return;
    if (sv.querySelector(".ks-fx-layer") && sv.dataset.ksCin === "1") return;
    sv._ksBusy = true;
    try {
      delete sv.dataset.ksCin;
      animateStage(sv);
      if (sv._ksObs) sv._ksObs.takeRecords();
    } finally {
      sv._ksBusy = false;
    }
  }

  function watchAll() {
    document.querySelectorAll("svg.ks-sv").forEach(function (sv) {
      if (sv._ksObs) {
        if (!sv.querySelector(".ks-fx-layer")) safeAnimate(sv);
        return;
      }
      safeAnimate(sv);
      sv._ksObs = new MutationObserver(function (muts) {
        if (sv._ksBusy) return;
        // Abaikan jika mutasi hanya berasal dari .ks-fx-layer milik kita sendiri
        var realChange = muts.some(function (m) {
          return Array.from(m.addedNodes).some(function (n) {
            return !(n.classList && n.classList.contains("ks-fx-layer"));
          }) || Array.from(m.removedNodes).some(function (n) {
            return !(n.classList && n.classList.contains("ks-fx-layer"));
          });
        });
        if (!realChange) return;
        safeAnimate(sv);
      });
      sv._ksObs.observe(sv, { childList: true });
    });
  }

  function init() {
    watchAll();
    new MutationObserver(window.__debounce ? window.__debounce(watchAll, 250) : watchAll)
      .observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
