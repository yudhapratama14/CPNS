/* ==========================================================================
   Saku CPNS — Extras v2 (#37 Mini Scratchpad, #32 SM-2 Buku Salah, #94 1v1 Battle)
   ========================================================================== */
(function () {
  "use strict";

  var lsGet = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };
  var lsSet = function (k, v) { try { localStorage.setItem(k, String(v)); } catch (e) {} };
  function jget(k, fb) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; } catch (e) { return fb; } }

  /* ========================================================================
     #37: MINI SCRATCHPAD (Kanvas Coret-Coretan Layar untuk TIU/Latihan/Tryout)
     ======================================================================== */
  var padColor = "#102C52", strokes = [], curStroke = null;
  function initScratchpad() {
    if (document.getElementById("skdPadBtn")) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.id = "skdPadBtn";
    btn.hidden = true;
    btn.textContent = "✏️ Coret-coret";
    document.body.appendChild(btn);

    var ov = document.createElement("div");
    ov.id = "skdPadOv";
    ov.hidden = true;
    ov.innerHTML =
      '<div id="skdPadWrap">' +
      '<div id="skdPadBar">' +
      '<b>✏️ Kertas Coret-Coretan TIU</b>' +
      '<div class="sp-g">' +
      '<button type="button" class="sp-col on" data-c="#102C52" style="background:#102C52" aria-label="Tinta Navy"></button>' +
      '<button type="button" class="sp-col" data-c="#DC2626" style="background:#DC2626" aria-label="Tinta Merah"></button>' +
      '<button type="button" class="sp-col" data-c="#059669" style="background:#059669" aria-label="Tinta Hijau"></button>' +
      '<button type="button" id="spUndo">↶ Undo</button>' +
      '<button type="button" id="spClr">🗑 Hapus</button>' +
      '<button type="button" id="spCls">✕ Tutup</button>' +
      '</div></div>' +
      '<canvas id="skdPadCvs"></canvas></div>';
    document.body.appendChild(ov);

    var cvs = ov.querySelector("#skdPadCvs");
    var ctx = cvs.getContext("2d");

    function resizeCvs() {
      var r = cvs.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      cvs.width = Math.max(300, Math.round(r.width * dpr));
      cvs.height = Math.max(200, Math.round(r.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      redraw();
    }
    function redraw() {
      ctx.clearRect(0, 0, cvs.width, cvs.height);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      strokes.forEach(function (st) {
        if (!st.pts.length) return;
        ctx.strokeStyle = st.c;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(st.pts[0][0], st.pts[0][1]);
        for (var i = 1; i < st.pts.length; i++) ctx.lineTo(st.pts[i][0], st.pts[i][1]);
        ctx.stroke();
      });
    }
    function pt(e) {
      var r = cvs.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    }
    cvs.addEventListener("pointerdown", function (e) {
      e.preventDefault();
      cvs.setPointerCapture(e.pointerId);
      curStroke = { c: padColor, pts: [pt(e)] };
      strokes.push(curStroke);
      redraw();
    });
    cvs.addEventListener("pointermove", function (e) {
      if (!curStroke) return;
      curStroke.pts.push(pt(e));
      redraw();
    });
    var endDraw = function () { curStroke = null; };
    cvs.addEventListener("pointerup", endDraw);
    cvs.addEventListener("pointercancel", endDraw);

    ov.querySelectorAll(".sp-col").forEach(function (b) {
      b.addEventListener("click", function () {
        padColor = b.dataset.c;
        ov.querySelectorAll(".sp-col").forEach(function (x) { x.classList.remove("on"); });
        b.classList.add("on");
      });
    });
    ov.querySelector("#spUndo").addEventListener("click", function () { strokes.pop(); redraw(); });
    ov.querySelector("#spClr").addEventListener("click", function () { strokes = []; redraw(); });
    ov.querySelector("#spCls").addEventListener("click", function () { ov.hidden = true; });
    ov.addEventListener("click", function (e) { if (e.target === ov) ov.hidden = true; });

    btn.addEventListener("click", function () {
      ov.hidden = false;
      requestAnimationFrame(resizeCvs);
    });
    window.addEventListener("resize", function () { if (!ov.hidden) resizeCvs(); });

    function updatePadVis() {
      var lesson = document.getElementById("lesson");
      var ar = document.getElementById("ar");
      var inLesson = lesson && !lesson.hidden;
      var inTryout = ar && ar.querySelector(".opt, .q-card, .ar-q");
      btn.hidden = !(inLesson || inTryout);
    }
    updatePadVis();
    new MutationObserver(window.__debounce ? window.__debounce(updatePadVis, 250) : updatePadVis)
      .observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["hidden", "class"] });
  }

  /* ========================================================================
     #32: SPACED REPETITION (SM-2) DI BUKU SALAH (jeda 1 -> 3 -> 7 -> 14 hari)
     ======================================================================== */
  var SM2_KEY = "skd-sm2";
  var INTERVALS = [1, 3, 7, 14, 30];

  function recordWrongFromDom() {
    var bad = document.querySelector("#lesson .qfb.bad");
    if (!bad || bad.dataset.sm2Saved) return;
    bad.dataset.sm2Saved = "1";
    var qEl = document.querySelector("#lesson .qq, #lesson .q-stem, #lesson h3");
    var qTxt = ((qEl && qEl.textContent) || "").replace(/\s+/g, " ").trim().slice(0, 180);
    if (qTxt.length < 12) return;
    var db = jget(SM2_KEY, {});
    if (!db || typeof db !== "object") db = {};
    var id = qTxt.slice(0, 60);
    if (!db[id]) {
      db[id] = { q: qTxt, step: 0, due: Date.now() + 86400000 };
      lsSet(SM2_KEY, JSON.stringify(db));
    }
  }

  function mountSm2Card() {
    var host = document.getElementById("skdPgPlus");
    if (!host || document.getElementById("skdSm2Card")) return;
    var db = jget(SM2_KEY, {});
    var keys = Object.keys(db || {});
    var now = Date.now();
    var dueKeys = keys.filter(function (k) { return (db[k].due || 0) <= now; });

    var card = document.createElement("div");
    card.id = "skdSm2Card";
    card.className = "pgx-card";
    var idx = 0;

    function draw() {
      db = jget(SM2_KEY, {});
      keys = Object.keys(db || {});
      dueKeys = keys.filter(function (k) { return (db[k].due || 0) <= Date.now(); });
      var head = '<h3><span>Spaced Repetition · Buku Salah (SM-2)</span><small style="opacity:.75">' + dueKeys.length + ' jatuh tempo / ' + keys.length + ' total</small></h3>';
      if (!dueKeys.length) {
        card.innerHTML = head + '<p class="pgx-sub" style="margin:0">' + (keys.length ? 'Semua soal salah sudah diulang hari ini! Jadwal ulang otomatis: 1 → 3 → 7 → 14 hari.' : 'Belum ada soal salah tercatat. Setiap jawaban salah di Latihan otomatis masuk jadwal ulang 1 → 3 → 7 hari di sini.') + '</p>';
        return;
      }
      var k = dueKeys[idx % dueKeys.length];
      var it = db[k];
      var nextDays = INTERVALS[Math.min(INTERVALS.length - 1, (it.step || 0) + 1)];
      card.innerHTML = head +
        '<div class="sm2-qbox">' + it.q + '</div>' +
        '<div class="pgx-acts">' +
        '<button type="button" class="pgx-btn pri" id="sm2Ok">✓ Sudah Hafal (ulang ' + nextDays + ' hari lagi)</button>' +
        '<button type="button" class="pgx-btn" id="sm2No">✕ Masih Lupa (ulang besok)</button>' +
        '</div>';
      card.querySelector("#sm2Ok").addEventListener("click", function () {
        it.step = Math.min(INTERVALS.length - 1, (it.step || 0) + 1);
        it.due = Date.now() + INTERVALS[it.step] * 86400000;
        db[k] = it; lsSet(SM2_KEY, JSON.stringify(db)); draw();
      });
      card.querySelector("#sm2No").addEventListener("click", function () {
        it.step = 0; it.due = Date.now() + 86400000;
        db[k] = it; lsSet(SM2_KEY, JSON.stringify(db)); draw();
      });
    }
    draw();
    host.insertBefore(card, host.firstChild);
  }

  /* ========================================================================
     #94: MODE TANTANG TEMAN (1v1 BATTLE LINK — 15 Soal HOTS Deterministik)
     ======================================================================== */
  function mulberry32(a) {
    return function () {
      var t = a += 0x6D2B79F5;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function getBattlePool(seed, count) {
    var all = [];
    if (window.__ARENA_NEW) {
      ["twk", "tiu"].forEach(function (sec) {
        (window.__ARENA_NEW[sec] || []).forEach(function (x) {
          if (Array.isArray(x) && typeof x[3] === "number" && Array.isArray(x[2]) && x[2].length === 5) {
            all.push({ sec: sec.toUpperCase(), q: x[1], o: x[2], a: x[3] });
          }
        });
      });
    }
    if (!all.length) return [];
    var rnd = mulberry32(seed || 2026);
    var copy = all.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(rnd() * (i + 1));
      var tmp = copy[i]; copy[i] = copy[j]; copy[j] = tmp;
    }
    return copy.slice(0, Math.min(count || 15, copy.length));
  }

  function copyText(txt, cb) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () { cb && cb(); }, function () { fallbackCopy(txt, cb); });
    } else {
      fallbackCopy(txt, cb);
    }
  }
  function fallbackCopy(txt, cb) {
    try {
      var ta = document.createElement("textarea");
      ta.value = txt; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select(); document.execCommand("copy");
      document.body.removeChild(ta); cb && cb();
    } catch (e) {}
  }

  function launchBattle(seed, challenger) {
    var qs = getBattlePool(seed, 15);
    if (!qs.length) {
      alert("Soal battle sedang dimuat, tunggu 1–2 detik lalu klik lagi ya.");
      return;
    }
    var ov = document.getElementById("skdBatOv");
    if (!ov) {
      ov = document.createElement("div");
      ov.id = "skdBatOv";
      ov.innerHTML = '<div id="skdBatBox"></div>';
      ov.addEventListener("click", function (e) { if (e.target === ov) ov.hidden = true; });
      document.body.appendChild(ov);
    }
    ov.hidden = false;
    var box = ov.querySelector("#skdBatBox");
    var idx = 0, score = 0, t0 = Date.now(), locked = false;

    function renderQ() {
      locked = false;
      if (idx >= qs.length) {
        var secs = Math.max(1, Math.round((Date.now() - t0) / 1000));
        var shareUrl = location.origin + location.pathname + "?battle=" + seed;
        var shareTxt = "⚔️ Hasil Battle 1v1 Saku CPNS (Seed #" + seed + ")\nSkor gw: " + score + "/" + qs.length + " benar (" + (score * 5) + " poin) dalam " + secs + " detik!\nBerani ngalahin gw? Klik: " + shareUrl;
        box.innerHTML =
          '<div class="bat-head"><h3>⚔️ Hasil 1v1 Battle</h3><button type="button" class="pgx-btn" id="batX">Tutup</button></div>' +
          '<p style="font-size:18px;font-weight:800;margin:8px 0">' + score + ' / ' + qs.length + ' Benar (' + (score * 5) + ' poin) · ' + secs + ' dtk</p>' +
          '<p style="font-size:13px;opacity:.8">Bagikan hasil + link ini ke teman lu supaya dia mengerjakan 15 soal yang sama persis!</p>' +
          '<div class="pgx-acts"><button type="button" class="pgx-btn pri" id="batShare">📋 Salin Hasil &amp; Link Tantangan</button></div>' +
          '<p id="batMsg" style="font-size:12px;margin-top:8px"></p>';
        box.querySelector("#batX").addEventListener("click", function () { ov.hidden = true; });
        box.querySelector("#batShare").addEventListener("click", function () {
          copyText(shareTxt, function () {
            var m = box.querySelector("#batMsg");
            if (m) m.textContent = "✓ Tersalin! Paste ke WA / IG Story sekarang.";
          });
        });
        return;
      }
      var it = qs[idx];
      var L = ["A", "B", "C", "D", "E"];
      box.innerHTML =
        '<div class="bat-head"><b>⚔️ 1v1 Battle' + (challenger ? " vs " + challenger : "") + ' · Soal ' + (idx + 1) + '/' + qs.length + ' (' + it.sec + ')</b><button type="button" class="pgx-btn" id="batX">Keluar</button></div>' +
        '<div class="bat-q">' + it.q + '</div>' +
        '<div class="bat-opts">' + it.o.map(function (o, i) { return '<button type="button" data-i="' + i + '"><b>' + L[i] + '.</b> ' + o + '</button>'; }).join("") + '</div>';
      box.querySelector("#batX").addEventListener("click", function () { ov.hidden = true; });
      box.querySelectorAll(".bat-opts button").forEach(function (b) {
        b.addEventListener("click", function () {
          if (locked) return;
          locked = true;
          var pick = parseInt(b.dataset.i, 10);
          if (pick === it.a) { score++; b.classList.add("ok"); }
          else {
            b.classList.add("bad");
            var cor = box.querySelector('.bat-opts button[data-i="' + it.a + '"]');
            if (cor) cor.classList.add("ok");
          }
          setTimeout(function () { idx++; renderQ(); }, 650);
        });
      });
    }
    renderQ();
  }

  function mountBattleBtn() {
    var bar = document.getElementById("skdArTools");
    if (!bar || document.getElementById("skdBatBtn")) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.id = "skdBatBtn";
    btn.textContent = "⚔️ Tantang Teman (1v1)";
    btn.addEventListener("click", function () {
      var seed = Math.floor(100000 + Math.random() * 900000);
      var nama = (lsGet("skd-nama") || "Teman").slice(0, 20);
      var url = location.origin + location.pathname + "?battle=" + seed + "&vs=" + encodeURIComponent(nama);
      copyText(url);
      launchBattle(seed, "");
    });
    bar.appendChild(btn);
  }

  function checkBattleUrl() {
    try {
      var p = new URLSearchParams(location.search);
      var b = parseInt(p.get("battle"), 10);
      if (b > 0) setTimeout(function () { launchBattle(b, (p.get("vs") || "").slice(0, 20)); }, 900);
    } catch (e) {}
  }

  function tick() {
    recordWrongFromDom();
    mountSm2Card();
    mountBattleBtn();
  }
  function init() {
    initScratchpad();
    checkBattleUrl();
    tick();
    new MutationObserver(window.__debounce ? window.__debounce(tick, 280) : tick)
      .observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
