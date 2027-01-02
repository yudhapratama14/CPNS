/* ==========================================================================
   bookmark-soal-v419.js — Bookmark Soal Sulit + Menu "Soal Tersimpan" (v419)
   Tombol simpan (☆/★) di Latihan Soal, Drilling Harian, & Arena Tryout CAT.
   Modal "Soal Tersimpan" di Sidebar dengan filter TWK/TIU/TKP & mode Latih Ulang!
   ========================================================================== */
(function () {
  "use strict";
  if (window.__skdBookmark419) return;
  window.__skdBookmark419 = true;

  var LS_KEY = "skd-bookmarks-v1";
  var MAX_BM = 200;

  function loadBms() {
    try {
      var raw = localStorage.getItem(LS_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }
  function saveBms(arr) {
    try { localStorage.setItem(LS_KEY, JSON.stringify(arr.slice(0, MAX_BM))); } catch (e) {}
    syncNavBadge();
  }
  function normKey(txt) {
    return String(txt || "").replace(/\s+/g, " ").trim().slice(0, 120).toLowerCase();
  }
  function isBookmarked(key) {
    return loadBms().some(function (x) { return x && x.key === key; });
  }
  function toggleBookmark(item) {
    var list = loadBms();
    var idx = list.findIndex(function (x) { return x && x.key === item.key; });
    var added = false;
    if (idx >= 0) {
      list.splice(idx, 1);
    } else {
      list.unshift(item);
      added = true;
    }
    saveBms(list);
    if (typeof window.__skdToast === "function") {
      window.__skdToast(added ? "★ Soal disimpan ke Soal Tersimpan" : "Soal dihapus dari simpanan", 2200);
    }
    return added;
  }

  /* Lookup answer & explanation from QZ or drilling banks if question hasn't been answered yet */
  function enrichFromBank(qText) {
    var nk = normKey(qText);
    if (!nk) return null;
    try {
      if (typeof QZ !== "undefined" && QZ && typeof QZ === "object") {
        var keys = Object.keys(QZ);
        for (var i = 0; i < keys.length; i++) {
          var arr = QZ[keys[i]];
          if (!Array.isArray(arr)) continue;
          for (var j = 0; j < arr.length; j++) {
            var it = arr[j];
            if (it && normKey(it.q) === nk) {
              return { o: it.o, a: it.a, e: it.e || "", bab: keys[i] };
            }
          }
        }
      }
      var pools = [window.SKD_DRILL_EXTRA, window.SKD_DRILL_HARD, window.SKD_DRILL_HOTS_V347, window.SKD_DRILL_TWK_405, window.SKD_DRILL_TIU_418];
      for (var p = 0; p < pools.length; p++) {
        var pool = pools[p];
        if (!Array.isArray(pool)) continue;
        for (var k = 0; k < pool.length; k++) {
          var d = pool[k];
          if (d && normKey(d.q) === nk) {
            return { o: d.o, a: d.a, e: d.e || "", g: d.g || "" };
          }
        }
      }
    } catch (e) {}
    return null;
  }

  function inferGroup(babOrLabel) {
    var s = String(babOrLabel || "").toUpperCase();
    if (/TKP|PEL|JEJ|SOS|TIK|PROF|ANTI/.test(s)) return "TKP";
    if (/TIU|SILO|INDUK|ANALIT|HITUNG|DERET|BANDING|CERITA|CTABEL|FIG|VERBAL|NUMERIK/.test(s)) return "TIU";
    return "TWK";
  }

  function makeBmBtn(getItemFn, key) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "skd-bm-btn" + (isBookmarked(key) ? " is-saved" : "");
    btn.dataset.bmKey = key;
    btn.innerHTML = isBookmarked(key) ? "★ Tersimpan" : "☆ Simpan";
    btn.setAttribute("aria-label", "Simpan soal sulit");
    btn.onclick = function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      var item = getItemFn();
      if (!item || !item.q) return;
      var on = toggleBookmark(item);
      btn.classList.toggle("is-saved", on);
      btn.innerHTML = on ? "★ Tersimpan" : "☆ Simpan";
    };
    return btn;
  }

  /* ---- 1. Mount Bookmark Button on Latihan Soal (#lesson .lc.qz.lt) ---- */
  function mountLatihanBm() {
    var qz = document.querySelector("#lesson .lc.qz.lt");
    if (!qz) return;
    var qhd = qz.querySelector(".qhd");
    var qt = qz.querySelector(".qt");
    if (!qhd || !qt) return;
    var qTxt = (qt.textContent || "").trim();
    if (!qTxt) return;
    var key = normKey(qTxt);
    var old = qhd.querySelector(".skd-bm-btn");
    if (old && old.dataset.bmKey === key) return;
    if (old) old.remove();

    var babId = (window.__les && window.__les.id) ? String(window.__les.id) : "";
    var activeSub = document.querySelector("#lesson .sbx-b.is-active[data-sb]");
    if (activeSub) babId = activeSub.getAttribute("data-sb") || babId;

    var btn = makeBmBtn(function () {
      var opts = Array.prototype.slice.call(qz.querySelectorAll(".opt .ot")).map(function (el) { return (el.textContent || "").trim(); });
      var okIdx = -1;
      qz.querySelectorAll(".opt").forEach(function (el, idx) { if (el.classList.contains("ok")) okIdx = idx; });
      var expEl = qz.querySelector(".pk-detail");
      var exp = expEl ? (expEl.textContent || "").trim() : "";
      var bank = enrichFromBank(qTxt);
      if (bank) {
        if (!opts.length && Array.isArray(bank.o)) opts = bank.o.slice();
        if (okIdx < 0 && typeof bank.a === "number") okIdx = bank.a;
        if (!exp && bank.e) exp = bank.e;
      }
      return {
        key: key,
        g: inferGroup(babId),
        src: "Latihan",
        q: qTxt,
        o: opts,
        a: okIdx,
        e: exp,
        ts: Date.now()
      };
    }, key);
    qhd.appendChild(btn);
  }

  /* ---- 2. Mount Bookmark Button on Drilling (#skdDrillOv) ---- */
  function mountDrillingBm() {
    var ov = document.getElementById("skdDrillOv");
    if (!ov || ov.hidden) return;
    var qEl = ov.querySelector(".skd-dr-q");
    if (!qEl) return;
    var qTxt = (qEl.textContent || "").trim();
    if (!qTxt) return;
    var key = normKey(qTxt);
    var old = ov.querySelector(".skd-bm-btn");
    if (old && old.dataset.bmKey === key) return;
    if (old) old.remove();

    var tagEl = ov.querySelector(".skd-dr-tag, .skd-dr-sub, h3");
    var tagTxt = tagEl ? tagEl.textContent : "";

    var btn = makeBmBtn(function () {
      var opts = Array.prototype.slice.call(ov.querySelectorAll(".skd-dr-opt")).map(function (el) {
        return (el.textContent || "").replace(/^[A-E]\.?\s*/, "").trim();
      });
      var okIdx = -1;
      ov.querySelectorAll(".skd-dr-opt").forEach(function (el, idx) {
        if (el.classList.contains("is-ok") || el.classList.contains("ok")) okIdx = idx;
      });
      var expEl = ov.querySelector(".skd-dr-exp, .skd-dr-fb");
      var exp = expEl ? (expEl.textContent || "").trim() : "";
      var bank = enrichFromBank(qTxt);
      if (bank) {
        if (!opts.length && Array.isArray(bank.o)) opts = bank.o.slice();
        if (okIdx < 0 && typeof bank.a === "number") okIdx = bank.a;
        if (!exp && bank.e) exp = bank.e;
      }
      return {
        key: key,
        g: inferGroup(tagTxt || (bank && bank.g)),
        src: "Drilling",
        q: qTxt,
        o: opts,
        a: okIdx,
        e: exp,
        ts: Date.now()
      };
    }, key);
    qEl.insertAdjacentElement("beforebegin", btn);
  }

  /* ---- 3. Mount Bookmark Button on Arena Tryout (live exam only) ---- */
  function mountArenaBm() {
    var ar = document.getElementById("ar");
    if (!ar || !ar.querySelector("#arT")) return;
    var aq = ar.querySelector(".ar-q");
    if (aq) {
      var qTxt = (aq.textContent || "").trim();
      if (qTxt) {
        var key = normKey(qTxt);
        var old = ar.querySelector(".ar-bm-live");
        if (!old || old.dataset.bmKey !== key) {
          if (old) old.remove();
          var btn = makeBmBtn(function () {
            var opts = Array.prototype.slice.call(ar.querySelectorAll(".ar-o")).map(function (el) {
              return (el.textContent || "").replace(/^[A-E]\.?\s*/, "").trim();
            });
            var bank = enrichFromBank(qTxt);
            return {
              key: key,
              g: inferGroup(ar.textContent.slice(0, 120)),
              src: "Tryout CAT",
              q: qTxt,
              o: opts.length ? opts : (bank && bank.o ? bank.o.slice() : []),
              a: bank && typeof bank.a === "number" ? bank.a : -1,
              e: bank && bank.e ? bank.e : "",
              ts: Date.now()
            };
          }, key);
          btn.classList.add("ar-bm-live");
          aq.insertAdjacentElement("beforebegin", btn);
        }
      }
    }
  }

  /* ---- 4. Sidebar Menu "Soal Tersimpan" ---- */
  function syncNavBadge() {
    var n = loadBms().length;
    var b = document.getElementById("skdBmCnt");
    if (b) {
      b.textContent = n > 0 ? String(n) : "";
      b.hidden = n === 0;
    }
  }

  function mountNavButton() {
    var ul = document.querySelector("#nav .nav-list");
    if (!ul || document.getElementById("skdBmNavBtn")) return;
    var li = document.createElement("li");
    li.innerHTML =
      '<button type="button" class="nav-btn" id="skdBmNavBtn" aria-haspopup="dialog" aria-label="Soal Tersimpan">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12a1 1 0 0 1 1 1v16l-7-4-7 4V5a1 1 0 0 1 1-1z"/></svg>' +
        '<span class="skd-bm-lbl-d">Soal Tersimpan</span><span class="skd-bm-lbl-m">Simpan</span>' +
        '<em id="skdBmCnt" class="skd-bm-cnt" hidden>0</em>' +
      "</button>";
    // Insert right after Progres Saya (3rd item)
    var ref = ul.children[3] || null;
    ul.insertBefore(li, ref);
    li.querySelector("#skdBmNavBtn").onclick = openBookmarkModal;
    syncNavBadge();
  }

  /* ---- 5. Modal "Soal Tersimpan" + Mode Latih Ulang Interaktif ---- */
  var bmOv = null;
  var bmFilter = "ALL";
  var pracList = null;
  var pracIdx = 0;
  var pracPick = -1;

  function escHtml(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function cleanExp(s) {
    return String(s || "")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<\/(p|div|li|h[1-6])>/gi, "\n")
      .replace(/<[^>]+>/g, " ")
      .replace(/&nbsp;/gi, " ")
      .replace(/&amp;/gi, "&")
      .replace(/&lt;/gi, "<")
      .replace(/&gt;/gi, ">")
      .replace(/[ \t]+/g, " ")
      .replace(/\n\s*\n+/g, "\n")
      .trim();
  }

  function ensureModal() {
    if (bmOv) return bmOv;
    bmOv = document.createElement("div");
    bmOv.id = "skdBmOv";
    bmOv.className = "skd-bm-ov";
    bmOv.hidden = true;
    bmOv.setAttribute("role", "dialog");
    bmOv.setAttribute("aria-modal", "true");
    bmOv.setAttribute("aria-label", "Soal Tersimpan");
    bmOv.innerHTML =
      '<div class="skd-bm-card">' +
        '<div class="skd-bm-hd">' +
          '<b id="skdBmTitle">Soal Tersimpan</b>' +
          '<button type="button" class="skd-bm-x" aria-label="Tutup">&times;</button>' +
        "</div>" +
        '<div id="skdBmBody" class="skd-bm-body"></div>' +
      "</div>";
    document.body.appendChild(bmOv);
    bmOv.addEventListener("click", function (ev) {
      if (ev.target === bmOv || ev.target.closest(".skd-bm-x")) {
        bmOv.hidden = true;
        pracList = null;
      }
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && bmOv && !bmOv.hidden) {
        bmOv.hidden = true;
        pracList = null;
      }
    });
    return bmOv;
  }

  function renderPractice() {
    var body = bmOv.querySelector("#skdBmBody");
    var ttl = bmOv.querySelector("#skdBmTitle");
    if (!pracList || !pracList.length) {
      pracList = null;
      renderList();
      return;
    }
    var item = pracList[pracIdx];
    ttl.textContent = "Latih Soal Tersimpan (" + (pracIdx + 1) + "/" + pracList.length + ")";
    var hasOpts = Array.isArray(item.o) && item.o.length >= 2;
    var answered = pracPick >= 0;

    body.innerHTML =
      '<div class="skd-bmp-top">' +
        '<button type="button" class="skd-bmp-back">&larr; Kembali ke daftar</button>' +
        '<span class="skd-bm-g">' + escHtml(item.g) + " · " + escHtml(item.src || "Simpanan") + "</span>" +
      "</div>" +
      '<div class="skd-bmp-q">' + escHtml(item.q).replace(/\n/g, "<br>") + "</div>" +
      (hasOpts
        ? '<div class="skd-bmp-opts">' +
            item.o.map(function (op, j) {
              var cls = "skd-bmp-opt";
              if (answered) {
                if (item.a === j) cls += " is-ok";
                else if (pracPick === j) cls += " is-no";
              }
              return '<button type="button" class="' + cls + '" data-pj="' + j + '"' + (answered ? " disabled" : "") + '>' +
                '<b>' + "ABCDE"[j] + '</b><span>' + escHtml(op) + "</span></button>";
            }).join("") +
          "</div>"
        : '<p class="skd-bm-muted">Opsi soal tidak tersimpan lengkap, baca pembahasan di bawah.</p>') +
      ((answered || !hasOpts) && item.e
        ? '<div class="skd-bmp-exp"><b>Pembahasan:</b><p>' + escHtml(cleanExp(item.e)).replace(/\n/g, "<br>") + "</p></div>"
        : "") +
      '<div class="skd-bmp-ft">' +
        '<button type="button" class="skd-bmp-del">✓ Sudah paham (hapus)</button>' +
        '<div class="skd-bmp-nav">' +
          '<button type="button" class="skd-bmp-mv" data-d="-1"' + (pracIdx === 0 ? " disabled" : "") + ">&larr; Prev</button>" +
          '<button type="button" class="skd-bmp-mv" data-d="1"' + (pracIdx >= pracList.length - 1 ? " disabled" : "") + ">Next &rarr;</button>" +
        "</div>" +
      "</div>";

    body.querySelector(".skd-bmp-back").onclick = function () { pracList = null; renderList(); };
    body.querySelectorAll(".skd-bmp-opt").forEach(function (b) {
      b.onclick = function () { pracPick = Number(b.getAttribute("data-pj")); renderPractice(); };
    });
    body.querySelector(".skd-bmp-del").onclick = function () {
      var list = loadBms().filter(function (x) { return x.key !== item.key; });
      saveBms(list);
      pracList.splice(pracIdx, 1);
      if (pracIdx >= pracList.length) pracIdx = Math.max(0, pracList.length - 1);
      pracPick = -1;
      renderPractice();
    };
    body.querySelectorAll(".skd-bmp-mv").forEach(function (b) {
      b.onclick = function () {
        pracIdx = Math.max(0, Math.min(pracList.length - 1, pracIdx + Number(b.getAttribute("data-d"))));
        pracPick = -1;
        renderPractice();
      };
    });
  }

  function renderList() {
    var body = bmOv.querySelector("#skdBmBody");
    var ttl = bmOv.querySelector("#skdBmTitle");
    var all = loadBms();
    ttl.textContent = "Soal Tersimpan (" + all.length + ")";
    var filtered = bmFilter === "ALL" ? all : all.filter(function (x) { return x.g === bmFilter; });

    body.innerHTML =
      '<div class="skd-bm-bar">' +
        '<div class="skd-bm-tabs">' +
          ["ALL", "TWK", "TIU", "TKP"].map(function (f) {
            return '<button type="button" class="skd-bm-tab' + (bmFilter === f ? " is-on" : "") + '" data-bf="' + f + '">' + (f === "ALL" ? "Semua" : f) + "</button>";
          }).join("") +
        "</div>" +
        (filtered.length
          ? '<button type="button" class="skd-bm-start">Latih Soal Tersimpan (' + filtered.length + ')</button>'
          : "") +
      "</div>" +
      (!filtered.length
        ? '<div class="skd-bm-empty"><p>Belum ada soal tersimpan' + (bmFilter === "ALL" ? "" : " untuk " + bmFilter) + '.</p><small>Klik tombol <b>☆ Simpan</b> di soal Latihan, Drilling, atau Tryout CAT untuk menandai soal sulit buat diulang menjelang ujian.</small></div>'
        : '<div class="skd-bm-list">' +
            filtered.map(function (it, idx) {
              var prev = it.q.length > 130 ? it.q.slice(0, 128) + "..." : it.q;
              return '<div class="skd-bm-row">' +
                '<div class="skd-bm-rmain">' +
                  '<div class="skd-bm-rmeta"><span class="skd-bm-g">' + escHtml(it.g) + '</span><small>' + escHtml(it.src || "Latihan") + "</small></div>" +
                  '<p class="skd-bm-rq">' + escHtml(prev) + "</p>" +
                "</div>" +
                '<div class="skd-bm-ract">' +
                  '<button type="button" class="skd-bm-go" data-pi="' + idx + '">Latih</button>' +
                  '<button type="button" class="skd-bm-rm" data-rk="' + escHtml(it.key) + '" aria-label="Hapus">&times;</button>' +
                "</div>" +
              "</div>";
            }).join("") +
          "</div>");

    body.querySelectorAll("[data-bf]").forEach(function (b) {
      b.onclick = function () { bmFilter = b.getAttribute("data-bf"); renderList(); };
    });
    var stBtn = body.querySelector(".skd-bm-start");
    if (stBtn) {
      stBtn.onclick = function () {
        pracList = filtered.slice();
        pracIdx = 0;
        pracPick = -1;
        renderPractice();
      };
    }
    body.querySelectorAll(".skd-bm-go").forEach(function (b) {
      b.onclick = function () {
        pracList = filtered.slice();
        pracIdx = Number(b.getAttribute("data-pi")) || 0;
        pracPick = -1;
        renderPractice();
      };
    });
    body.querySelectorAll(".skd-bm-rm").forEach(function (b) {
      b.onclick = function () {
        var rk = b.getAttribute("data-rk");
        saveBms(loadBms().filter(function (x) { return x.key !== rk; }));
        renderList();
      };
    });
  }

  function openBookmarkModal() {
    ensureModal();
    pracList = null;
    bmOv.hidden = false;
    renderList();
  }
  window.__openBookmarks = openBookmarkModal;

  var tmr = 0;
  function runAll() {
    tmr = 0;
    if (document.hidden) return;
    mountNavButton();
    var les = document.getElementById("lesson");
    if (les && !les.hidden) mountLatihanBm();
    if (document.getElementById("skdDrillOv")) mountDrillingBm();
    var vt = document.getElementById("view-tryout");
    if (vt && vt.classList.contains("is-active")) mountArenaBm();
  }
  function sched() {
    if (tmr) return;
    tmr = setTimeout(runAll, 220);
  }

  function init() {
    runAll();
    var obs = new MutationObserver(sched);
    obs.observe(document.getElementById("main") || document.body, { childList: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
