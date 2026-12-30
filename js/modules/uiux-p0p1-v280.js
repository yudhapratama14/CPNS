/* ==========================================================================
   Saku CPNS — UI/UX P0 (#8) & P1 (#11–#25) Runtime Module (v280)
   Lightweight, non-destructive, zero body-subtree MutationObserver.
   ========================================================================== */
(function () {
  "use strict";

  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsJson(k, fb) { try { var v = lsGet(k); return v ? JSON.parse(v) : fb; } catch (e) { return fb; } }

  /* ---- P0 #8: Async Action Button Busy State ---- */
  var BUSY_SEL = "#pdSave, #pdLoad, .kp-pdfget, .kp-pdfcek, #srSend, #rkSend";
  document.addEventListener("click", function (e) {
    var b = e.target && e.target.closest && e.target.closest(BUSY_SEL);
    if (!b || b.disabled || b.classList.contains("skd-is-busy")) return;
    b.classList.add("skd-is-busy");
    clearTimeout(b._skdBusyT);
    b._skdBusyT = setTimeout(function () { b.classList.remove("skd-is-busy"); }, 2200);
  }, true);

  /* ---- P1 #11: Peta Materi (#peta .lcard) Exercise Progress Badge ---- */
  function enhancePeta() {
    var peta = document.getElementById("peta");
    if (!peta || peta.hidden) return;
    var qzMap = typeof QZ !== "undefined" ? QZ : window.QZ;
    if (!qzMap) return;
    var pr = lsJson("skd-progress", {}) || {};
    var topMap = {};
    try {
      if (typeof TOP === "function") TOP().forEach(function (l) { if (l && l.id) topMap[l.id] = l.subs || null; });
    } catch (e) {}
    var subsFallback = {
      pilar: ["pancasila", "uud", "nkri", "bti"],
      verbal: ["silo", "induktif", "analitis"],
      numerik: ["hitung", "deret", "banding", "cerita", "ctabel"],
      figural: ["figanalogi", "figserial", "figmatriks"]
    };
    peta.querySelectorAll(".lcard[data-id]").forEach(function (card) {
      var id = card.getAttribute("data-id");
      if (!id) return;
      var sids = Array.isArray(topMap[id]) ? topMap[id] : (subsFallback[id] || [id]);
      var total = 0, done = 0;
      sids.forEach(function (sid) {
        var arr = qzMap[sid];
        if (!Array.isArray(arr)) return;
        total += arr.length;
        for (var i = 0; i < arr.length; i++) {
          if (pr["qz|" + sid + "|" + i] !== undefined || pr["qp|" + sid + "|" + i] !== undefined || pr[sid + "|" + i] !== undefined) done++;
        }
      });
      if (!total) return;
      var tx = card.querySelector(".tx");
      if (!tx) return;
      var badge = tx.querySelector(".skd-peta-qbadge");
      if (!badge) {
        badge = document.createElement("span");
        badge.className = "skd-peta-qbadge";
        var st = tx.querySelector("strong");
        if (st) st.insertAdjacentElement("afterend", badge);
        else tx.appendChild(badge);
      }
      var txt = done + "/" + total + " soal";
      if (badge.textContent !== txt) badge.textContent = txt;
      badge.classList.toggle("is-done", done >= total && total > 0);
    });
  }

  /* ---- P1 #14, #15, #16, #18: Latihan Soal Jump Grid, Filters & Wrong-Option Bullets ---- */
  function formatWrongReasons(qz) {
    var box = qz.querySelector(".pk-detail .pt-w-auto");
    if (!box || box.dataset.skdFmt === "1") return;
    var raw = (box.textContent || "").trim();
    if (!raw) return;
    var clean = raw.replace(/^(?:Kenapa (?:opsi|pilihan) lain salah|Cek opsi lain)\s*:?\s*/i, "").trim();
    var parts = clean.split(/(?=(?:\bOpsi\s+[A-E]\b|(?:^|[.;]\s+)[A-E]\s*[:.)]\s+))/g).map(function (s) {
      return s.trim().replace(/^[.;]\s*/, "").replace(/[;,\s]+$/, "");
    }).filter(Boolean);
    var parsed = parts.map(function (p) {
      var m = p.match(/^(?:Opsi\s+)?([A-E])\s*[:.)-]+\s*([\s\S]+)$/);
      return m ? { k: m[1], t: m[2].trim() } : null;
    }).filter(Boolean);
    if (parsed.length < 2) {
      box.dataset.skdFmt = "1";
      return;
    }
    var ul = document.createElement("ul");
    ul.className = "skd-wrong-list";
    parsed.forEach(function (it) {
      var li = document.createElement("li");
      var k = document.createElement("span");
      k.className = "skd-wl-k";
      k.textContent = it.k;
      var sp = document.createElement("span");
      sp.textContent = it.t;
      li.appendChild(k);
      li.appendChild(sp);
      ul.appendChild(li);
    });
    box.innerHTML = "<strong>Kenapa opsi lain salah:</strong>";
    box.appendChild(ul);
    box.dataset.skdFmt = "1";
  }

  function enhanceQuiz() {
    var les = document.getElementById("lesson");
    if (!les || les.hidden) return;
    var qz = les.querySelector(".lc.qz.lt");
    if (!qz) return;

    formatWrongReasons(qz);

    if (qz.querySelector(".skd-qz-tools")) return;
    var qhd = qz.querySelector(".qhd");
    var dots = Array.prototype.slice.call(qz.querySelectorAll(".lt-dots button[data-qi], .qdots button, .qdots [data-qi]"));
    if (!qhd || dots.length < 2) return;

    var total = dots.length;
    var okIdx = [], noIdx = [], unIdx = [], curIdx = 0;
    dots.forEach(function (d, idx) {
      var cl = d.classList;
      if (cl.contains("now") || cl.contains("cur") || cl.contains("is-cur") || d.getAttribute("aria-current") === "true") curIdx = idx;
      if (cl.contains("ok") || cl.contains("good")) okIdx.push(idx);
      else if (cl.contains("no") || cl.contains("bad")) noIdx.push(idx);
      else unIdx.push(idx);
    });

    var tools = document.createElement("div");
    tools.className = "skd-qz-tools";
    tools.innerHTML =
      '<div class="skd-qz-filters">' +
        '<button type="button" class="skd-qz-pill is-on" data-qact="all">Semua (' + total + ')</button>' +
        (unIdx.length ? '<button type="button" class="skd-qz-pill" data-qact="un">Belum dijawab (' + unIdx.length + ')</button>' : '') +
        (noIdx.length ? '<button type="button" class="skd-qz-pill" data-qact="no">Pernah salah (' + noIdx.length + ')</button>' : '') +
        '<button type="button" class="skd-qz-pill" data-qact="rnd" title="Lompat ke soal acak agar tidak hafal urutan">Acak</button>' +
        (total >= 12 ? '<button type="button" class="skd-qz-pill" data-qact="latest" title="Langsung coba soal HOTS panjang terbaru">HOTS terbaru</button>' : '') +
      '</div>' +
      '<button type="button" class="skd-qz-pill" data-qact="grid" aria-expanded="false">Peta soal (1-' + total + ')</button>';

    var grid = document.createElement("div");
    grid.className = "skd-qz-grid";
    grid.hidden = true;
    dots.forEach(function (d, idx) {
      var nb = document.createElement("button");
      nb.type = "button";
      nb.className = "skd-qz-num" +
        (idx === curIdx ? " is-cur" : "") +
        ((d.classList.contains("ok") || d.classList.contains("good")) ? " is-ok" : "") +
        ((d.classList.contains("no") || d.classList.contains("bad")) ? " is-no" : "");
      nb.textContent = String(idx + 1);
      nb.setAttribute("aria-label", "Ke soal nomor " + (idx + 1));
      nb.addEventListener("click", function () { d.click(); });
      grid.appendChild(nb);
    });

    qhd.insertAdjacentElement("afterend", grid);
    qhd.insertAdjacentElement("afterend", tools);

    function jumpFromList(arr) {
      if (!arr.length) return;
      var next = arr.find(function (i) { return i > curIdx; });
      if (next === undefined) next = arr[0];
      if (dots[next]) dots[next].click();
    }

    tools.addEventListener("click", function (ev) {
      var btn = ev.target && ev.target.closest && ev.target.closest("[data-qact]");
      if (!btn) return;
      var act = btn.getAttribute("data-qact");
      if (act === "grid") {
        grid.hidden = !grid.hidden;
        btn.classList.toggle("is-on", !grid.hidden);
        btn.setAttribute("aria-expanded", String(!grid.hidden));
      } else if (act === "un") {
        jumpFromList(unIdx);
      } else if (act === "no") {
        jumpFromList(noIdx);
      } else if (act === "rnd") {
        var pool = unIdx.filter(function (i) { return i !== curIdx; });
        if (!pool.length) {
          for (var ri = 0; ri < total; ri++) if (ri !== curIdx) pool.push(ri);
        }
        if (pool.length) {
          var pick = pool[Math.floor(Math.random() * pool.length)];
          if (dots[pick]) dots[pick].click();
        }
      } else if (act === "latest") {
        var startLat = Math.max(0, total - 10);
        var cand = [];
        for (var li = total - 1; li >= startLat; li--) if (li !== curIdx) cand.push(li);
        var nextLat = cand.find(function (i) { return unIdx.indexOf(i) !== -1; });
        if (nextLat === undefined) nextLat = cand[0] !== undefined ? cand[0] : total - 1;
        if (dots[nextLat]) dots[nextLat].click();
      } else if (act === "all") {
        if (dots[0]) dots[0].click();
      }
    });
  }

  /* ---- P1 #20, #21, #22: Tryout CAT Mobile Drawer Auto-Close, Passing Grade Card & Review Filters ---- */
  function enhanceArena() {
    var ar = document.getElementById("ar");
    if (!ar) return;

    // P1 #21: Passing Grade Summary Card on Tryout Result
    if (!ar.querySelector("#arT") && !ar.querySelector(".skd-pg-card")) {
      var resHost = ar.querySelector(".ar-res, .ar-done, .ar-sum");
      if (resHost) {
        var txt = resHost.textContent || "";
        var mW = txt.match(/TWK\D{0,18}(\d{1,3})/i);
        var mI = txt.match(/TIU\D{0,18}(\d{1,3})/i);
        var mK = txt.match(/TKP\D{0,18}(\d{1,3})/i);
        if (mW && mI && mK) {
          var w = +mW[1], i = +mI[1], k = +mK[1];
          var pg = [
            { l: "TWK", v: w, min: 65, max: 150 },
            { l: "TIU", v: i, min: 80, max: 175 },
            { l: "TKP", v: k, min: 166, max: 225 }
          ];
          var allPass = pg.every(function (x) { return x.v >= x.min; });
          var card = document.createElement("div");
          card.className = "skd-pg-card";
          card.innerHTML =
            '<div class="skd-pg-hd"><b>Ringkasan Ambang Batas (Passing Grade SKD)</b>' +
            '<span class="skd-pg-verdict ' + (allPass ? "pass" : "fail") + '">' +
            (allPass ? "Lulus Passing Grade" : "Belum Lulus Passing Grade") + '</span></div>' +
            '<div class="skd-pg-rows">' +
            pg.map(function (x) {
              var ok = x.v >= x.min;
              var diff = x.v - x.min;
              var pct = Math.min(100, Math.round((x.v / x.max) * 100));
              var minPct = Math.min(96, Math.max(4, Math.round((x.min / x.max) * 100)));
              return '<div class="skd-pg-item">' +
                '<div class="skd-pg-top"><b>' + x.l + '</b><span>' + x.v + ' / PG ' + x.min + '</span></div>' +
                '<div class="skd-pg-bar"><i class="' + (ok ? "ok" : "no") + '" style="width:' + pct + '%"></i><span class="skd-pg-mark" style="left:' + minPct + '%" title="Ambang batas PG ' + x.min + '"></span></div>' +
                '<div class="skd-pg-diff">' + (diff >= 0 ? "+" + diff + " di atas PG" : diff + " dari PG") + '</div>' +
              '</div>';
            }).join("") + '</div>';
          resHost.insertAdjacentElement("afterbegin", card);
        }
      }
    }

    // P1 #22: Tryout Review Quick Filters ("Semua", "Salah & Kosong", "TKP Skor < 5")
    var revs = Array.prototype.slice.call(ar.querySelectorAll(".ar-rev"));
    if (revs.length > 0 && !ar.querySelector(".skd-rev-filters")) {
      var bar = document.createElement("div");
      bar.className = "skd-rev-filters";
      var wrongN = revs.filter(function (r) {
        var st = r.getAttribute("data-s") || "";
        return st === "wr" || st === "kos" || r.classList.contains("st-wr") || r.classList.contains("st-kos");
      }).length;
      var tkpLowN = revs.filter(function (r) {
        return r.getAttribute("data-g") === "tkp" && !/✓ Benar/.test(r.textContent || "");
      }).length;

      bar.innerHTML =
        '<button type="button" class="skd-qz-pill is-on" data-rf="all">Semua (' + revs.length + ')</button>' +
        '<button type="button" class="skd-qz-pill" data-rf="wrong">Salah &amp; Kosong (' + wrongN + ')</button>' +
        '<button type="button" class="skd-qz-pill" data-rf="tkp">TKP Skor &lt; 5 (' + tkpLowN + ')</button>';

      revs[0].insertAdjacentElement("beforebegin", bar);
      bar.addEventListener("click", function (ev) {
        var b = ev.target && ev.target.closest && ev.target.closest("[data-rf]");
        if (!b) return;
        var mode = b.getAttribute("data-rf");
        bar.querySelectorAll("[data-rf]").forEach(function (x) { x.classList.toggle("is-on", x === b); });
        revs.forEach(function (r) {
          if (mode === "all") { r.hidden = false; return; }
          if (mode === "wrong") {
            var st = r.getAttribute("data-s") || "";
            r.hidden = !(st === "wr" || st === "kos" || r.classList.contains("st-wr") || r.classList.contains("st-kos"));
          } else if (mode === "tkp") {
            r.hidden = !(r.getAttribute("data-g") === "tkp" && !/✓ Benar/.test(r.textContent || ""));
          }
        });
      });
    }
  }

  // P1 #20: Auto-close mobile CAT grid drawer on number tap
  document.addEventListener("click", function (ev) {
    if (window.innerWidth > 768) return;
    var n = ev.target && ev.target.closest && ev.target.closest("#ar .ar-n, #ar .ar-nav button");
    if (!n) return;
    var drawer = n.closest(".ar-side.open, .ar-drawer.open, .ar-sheet.open");
    if (drawer) drawer.classList.remove("open");
  }, true);

  /* ---- P1 #23 & #24: Progres Saya Empty State & Cloud Sync Status Bar ---- */
  function fmtWaktu(ms) {
    if (!ms || !isFinite(ms)) return "";
    try {
      var d = new Date(ms);
      return d.toLocaleDateString("id-ID", { day: "numeric", month: "short" }) + ", " +
        d.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
    } catch (e) { return ""; }
  }

  function enhanceProgres() {
    var vp = document.getElementById("view-progres");
    if (!vp || !vp.classList.contains("is-active")) return;
    var host = vp.querySelector(".view-inner") || vp;
    if (!host) return;

    // P1 #24: Cloud Sync Status Bar
    var bar = vp.querySelector(".skd-sync-bar");
    if (!bar) {
      bar = document.createElement("div");
      bar.className = "skd-sync-bar";
      var hdr = host.querySelector(".pg-hd, .pg-hero, header, h1");
      if (hdr && hdr.parentElement === host) hdr.insertAdjacentElement("afterend", bar);
      else host.insertAdjacentElement("afterbegin", bar);
    }
    var hasKode = false;
    try { hasKode = !!(typeof window.__pdKode === "function" && window.__pdKode()) || !!lsGet("pd-kode"); } catch (e) {}
    var lastSync = +(lsGet("pd-last-sync") || lsGet("pd-waktu") || 0);
    var online = navigator.onLine !== false;
    var dotCls = hasKode ? (online ? "ok" : "warn") : "";
    var label = hasKode
      ? (online ? ("Tersimpan di Cloud" + (lastSync ? " · " + fmtWaktu(lastSync) : " · Siap sinkron")) : "Offline · Progres aman tersimpan di perangkat")
      : "Tersimpan di perangkat ini (lokal)";

    bar.innerHTML =
      '<span><i class="skd-sync-dot ' + dotCls + '"></i>' + label + '</span>' +
      '<button type="button" class="skd-sync-btn" id="skdSyncNowBtn">' + (hasKode ? "Sinkronkan" : "Aktifkan Cloud") + '</button>';
    var sb = bar.querySelector("#skdSyncNowBtn");
    if (sb) {
      sb.onclick = function () {
        var pdBtn = document.getElementById("pdBtn") || document.querySelector("[data-pd]");
        if (pdBtn) pdBtn.click();
      };
    }

    // P1 #23: Friendly 1-2-3 Starter Empty State when user has 0 exercises & 0 tryouts
    var pr = lsJson("skd-progress", {}) || {};
    var hist = lsJson("arena-hist", []) || [];
    var isEmpty = Object.keys(pr).length === 0 && (!Array.isArray(hist) || hist.length === 0);
    var emptyCard = vp.querySelector(".skd-empty-card");
    if (isEmpty && !emptyCard) {
      emptyCard = document.createElement("div");
      emptyCard.className = "skd-empty-card";
      emptyCard.innerHTML =
        '<h3>Baru mulai? Ikuti 3 langkah cepat ini</h3>' +
        '<p style="margin:0;font-size:13px;opacity:.82">Begitu lu mulai baca materi atau ngerjain soal, grafik skor dan analisis kelemahan lu otomatis terisi di sini.</p>' +
        '<ol class="skd-empty-steps">' +
          '<li><b>1. Baca 1 bab materi</b>Pilih TWK, TIU, atau TKP yang paling pengen lu kuasai dulu.</li>' +
          '<li><b>2. Tes 5 soal latihan</b>Langsung cek alasan tiap opsi salah biar konsep nempel.</li>' +
          '<li><b>3. Coba Tryout Paket 1</b>Ukur skor awal lu terhadap Passing Grade 2026.</li>' +
        '</ol>';
      bar.insertAdjacentElement("afterend", emptyCard);
    } else if (!isEmpty && emptyCard) {
      emptyCard.remove();
    }
  }

  /* ---- Orchestration (Scoped Observers, Zero body subtree) ---- */
  function runAll() {
    enhancePeta();
    enhanceQuiz();
    enhanceArena();
    enhanceProgres();
  }

  var t = 0;
  function sched() {
    clearTimeout(t);
    t = setTimeout(runAll, 160);
  }

  function init() {
    runAll();
    var les = document.getElementById("lesson");
    if (les) new MutationObserver(sched).observe(les, { childList: true, attributes: true, attributeFilter: ["hidden"] });
    var peta = document.getElementById("peta");
    if (peta) new MutationObserver(sched).observe(peta, { childList: true, attributes: true, attributeFilter: ["hidden"] });
    var ar = document.getElementById("ar");
    if (ar) new MutationObserver(sched).observe(ar, { childList: true });
    var vp = document.getElementById("view-progres");
    if (vp) new MutationObserver(sched).observe(vp, { attributes: true, attributeFilter: ["class"] });

    window.addEventListener("skd-lesson-change", sched);
    window.addEventListener("skd-pd-change", sched);
    window.addEventListener("online", sched);
    window.addEventListener("offline", sched);
    document.addEventListener("click", function (ev) {
      if (ev.target && ev.target.closest && ev.target.closest(".nav-btn, #lesson .tabs2 button, #qCek, #qNext")) {
        sched();
      }
    }, true);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
