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
      '<b>✏️ Kertas Coret-Coretan</b>' +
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
      var nextPt = pt(e);
      var prevPt = curStroke.pts[curStroke.pts.length - 1];
      curStroke.pts.push(nextPt);
      if (prevPt) {
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.strokeStyle = curStroke.c;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(prevPt[0], prevPt[1]);
        ctx.lineTo(nextPt[0], nextPt[1]);
        ctx.stroke();
      }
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
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !ov.hidden) ov.hidden = true;
    });

    btn.addEventListener("click", function () {
      ov.hidden = false;
      requestAnimationFrame(resizeCvs);
    });
    window.addEventListener("resize", function () { if (!ov.hidden) resizeCvs(); });

    function updatePadVis() {
      var vb = document.getElementById("view-belajar");
      var vt = document.getElementById("view-tryout");
      var vs = document.getElementById("view-simpan");
      var lesson = document.getElementById("lesson");
      var drillOv = document.getElementById("skdDrillOv");
      var inLesson = !!(vb && vb.classList.contains("is-active") && lesson && !lesson.hidden);
      var inTryout = !!(vt && vt.classList.contains("is-active") && (vt.querySelector("#arT") || vt.querySelector(".ar-rev")));
      var inDrill = !!(drillOv && !drillOv.hidden);
      var inSimpan = !!(vs && vs.classList.contains("is-active"));
      btn.hidden = !(inLesson || inTryout || inDrill || inSimpan);
    }
    window.__skdOpenPad = function () {
      ov.hidden = false;
      requestAnimationFrame(resizeCvs);
    };
    updatePadVis();
    var debPad = window.__debounce ? window.__debounce(updatePadVis, 160) : updatePadVis;
    ["view-belajar", "view-tryout", "view-simpan"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) new MutationObserver(debPad).observe(el, { childList: true, attributes: true, attributeFilter: ["class", "hidden"] });
    });
    var lesEl = document.getElementById("lesson");
    if (lesEl) new MutationObserver(debPad).observe(lesEl, { attributes: true, attributeFilter: ["hidden"] });
    document.addEventListener("click", function (ev) {
      if (ev.target && ev.target.closest && ev.target.closest(".nav-btn, .tabs2 button, #peta .lcard, .tile, #ar, .skd-drill-btn, #skdDrillOv, #lBack, #ecBack")) {
        setTimeout(updatePadVis, 90);
      }
    }, true);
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

    function syncFromWrongBook(dbObj) {
      var wb = jget("wrong-book", []);
      if (!Array.isArray(wb) || !wb.length) return dbObj;
      var changed = false;
      wb.forEach(function (w) {
        if (!w || !w.q) return;
        var plain = String(w.q).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 180);
        if (!plain) return;
        var key = plain.slice(0, 80);
        if (!dbObj[key]) {
          dbObj[key] = { q: plain, step: 0, due: Date.now() };
          changed = true;
        }
      });
      if (changed) { try { localStorage.setItem(SM2_KEY, JSON.stringify(dbObj)); } catch (e) {} }
      return dbObj;
    }

    function draw() {
      db = syncFromWrongBook(jget(SM2_KEY, {}) || {});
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
        '<div class="sm2-qbox">' + escHtml(it.q) + '</div>' +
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

  function escHtml(s) {
    return String(s || "").replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }

  function launchBattle(seed, challenger, targetSc, targetTm) {
    if (!window.__ARENA_NEW && typeof window.__skdLoadArena === "function") {
      window.__skdLoadArena(function () { launchBattle(seed, challenger, targetSc, targetTm); });
      return;
    }
    var qs = getBattlePool(seed, 15);
    if (!qs.length) {
      if (window.__skdToast) window.__skdToast("Soal battle sedang dimuat, tunggu 1-2 detik lalu klik lagi ya.");
      return;
    }
    var hasTarget = typeof targetSc === "number" && !isNaN(targetSc) && targetSc >= 0 && targetSc <= 15;
    var hasTm = typeof targetTm === "number" && !isNaN(targetTm) && targetTm > 0;
    var myName = (lsGet("skd-nama") || lsGet("rk-nama") || "Pejuang").slice(0, 20);
    var vsName = challenger ? challenger.slice(0, 20) : "Teman";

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
    var idx = 0, score = 0, t0 = Date.now(), locked = false, picks = [];

    function renderCountdown() {
      var n = 3;
      var tick = function () {
        if (n > 0) {
          box.innerHTML =
            '<div class="bat-cd">' +
            '<small>' + (challenger ? 'VS ' + escHtml(vsName) : '15 SOAL TWK &amp; TIU') + '</small>' +
            '<strong>' + n + '</strong>' +
            '<span>Siap-siap fokus…</span>' +
            '</div>';
          n--;
          setTimeout(tick, 680);
        } else {
          idx = 0; score = 0; picks = []; t0 = Date.now();
          renderQ();
        }
      };
      tick();
    }

    function buildShareUrl(sc, tm) {
      var u = location.origin + location.pathname + "?battle=" + seed + "&vs=" + encodeURIComponent(myName);
      if (typeof sc === "number") u += "&sc=" + sc;
      if (typeof tm === "number") u += "&tm=" + tm;
      return u;
    }

    function renderIntro() {
      var plainUrl = buildShareUrl();
      box.innerHTML =
        '<div class="bat-head"><h3>' + (challenger ? '⚔️ Tantangan dari ' + escHtml(vsName) : '⚔️ Tantang Teman (1v1)') + '</h3><button type="button" class="pgx-btn" id="batX">Tutup</button></div>' +
        '<p class="bat-sub">' + (challenger
          ? 'Ada <b>15 soal TWK &amp; TIU</b> yang sama persis. Kerjain cepat &amp; teliti buat ngalahin skor <b>' + escHtml(vsName) + '</b>!'
          : '<b>Mode Link (bukan duel live):</b> lu kerjain dulu 15 soal TWK &amp; TIU. Abis selesai, skor + waktu lu otomatis nempel di link buat dikirim ke teman, pas dia selesai langsung keluar <b>MENANG / KALAH</b>!') +
        '</p>' +
        (hasTarget ? '<div class="bat-target"><span>Target <b>' + escHtml(vsName) + '</b></span><strong>' + targetSc + ' / 15 benar' + (hasTm ? ' · ' + targetTm + ' dtk' : '') + '</strong></div>' : '') +
        '<div class="bat-meta"><span>📝 15 soal acak (# ' + seed + ')</span><span>⏱ Timer jalan otomatis</span></div>' +
        '<div class="pgx-acts bat-acts">' +
        '<button type="button" class="pgx-btn pri" id="batStart">' + (challenger ? '⚔️ Terima Tantangan &amp; Mulai' : '🚀 Mulai 15 Soal') + '</button>' +
        '<button type="button" class="pgx-btn" id="batCopyPre">📋 Salin Link</button>' +
        '</div>' +
        '<p id="batMsg" class="bat-msg"></p>';
      box.querySelector("#batX").addEventListener("click", function () { ov.hidden = true; });
      box.querySelector("#batStart").addEventListener("click", function () {
        renderCountdown();
      });
      box.querySelector("#batCopyPre").addEventListener("click", function () {
        copyText(plainUrl, function () {
          var m = box.querySelector("#batMsg");
          if (m) m.textContent = "✓ Link tersalin! Kalau mau skor lu ikut dibandingkan, selesaikan 15 soal dulu lalu salin link hasil.";
        });
      });
    }

    function renderResult() {
      var secs = Math.max(1, Math.round((Date.now() - t0) / 1000));
      var shareUrl = buildShareUrl(score, secs);
      var verdictHtml = "";
      if (hasTarget) {
        var win = false, draw = false;
        if (score > targetSc) win = true;
        else if (score === targetSc) {
          if (hasTm) {
            if (secs < targetTm) win = true;
            else if (secs === targetTm) draw = true;
          } else {
            draw = true;
          }
        }
        var cls = draw ? "draw" : (win ? "win" : "lose");
        var headline = draw ? "🤝 SERI!" : (win ? "🏆 LU MENANG!" : "😅 LU KALAH");
        var note = draw
          ? "Skor & waktu sama persis, seri sengit!"
          : (score !== targetSc
              ? "Selisih " + Math.abs(score - targetSc) + " soal benar."
              : "Skor sama (" + score + "/15), selisih waktu " + Math.abs(secs - targetTm) + " dtk.");
        verdictHtml =
          '<div class="bat-verdict ' + cls + '"><b>' + headline + '</b><span>' + note + '</span></div>' +
          '<div class="bat-vs">' +
          '<div class="bat-vcol me"><small>Lu (' + escHtml(myName) + ')</small><strong>' + score + '/15</strong><span>' + secs + ' detik</span></div>' +
          '<div class="bat-vsep">VS</div>' +
          '<div class="bat-vcol"><small>' + escHtml(vsName) + '</small><strong>' + targetSc + '/15</strong><span>' + (hasTm ? targetTm + ' detik' : ', ') + '</span></div>' +
          '</div>';
      } else {
        verdictHtml =
          '<div class="bat-vs one">' +
          '<div class="bat-vcol me"><small>Skor lu (' + escHtml(myName) + ')</small><strong>' + score + ' / ' + qs.length + '</strong><span>' + (score * 5) + ' poin · ' + secs + ' detik</span></div>' +
          '</div>';
      }

      var shareTxt = hasTarget
        ? "⚔️ Hasil Battle 1v1 Saku CPNS vs " + vsName + " (Seed #" + seed + ")\nSkor gw: " + score + "/" + qs.length + " (" + secs + " dtk) vs " + vsName + ": " + targetSc + "/" + qs.length + (hasTm ? " (" + targetTm + " dtk)" : "") + "\nMau coba juga? Klik: " + shareUrl
        : "⚔️ Tantangan Battle 1v1 Saku CPNS (Seed #" + seed + ")\nSkor gw: " + score + "/" + qs.length + " benar (" + (score * 5) + " poin) dalam " + secs + " detik!\nBerani ngalahin gw? Klik: " + shareUrl;

      var L = ["A", "B", "C", "D", "E"];
      var revHtml =
        '<details class="bat-rev"><summary>Lihat ringkasan kunci &amp; jawaban (' + score + '/' + qs.length + ' benar)</summary>' +
        '<ol class="bat-rev-list">' +
        qs.map(function (it, i) {
          var p = picks[i];
          var ok = p === it.a;
          var qShort = String(it.q || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 110);
          return '<li class="' + (ok ? "ok" : "bad") + '"><span class="br-st">' + (ok ? "✓" : "✕") + '</span><div><p>' + escHtml(qShort) + (qShort.length >= 110 ? "…" : "") + '</p><small>Lu: <b>' + (p >= 0 ? L[p] : "-") + '</b> · Kunci: <b>' + L[it.a] + '</b> (' + escHtml(String(it.o[it.a] || "").slice(0, 48)) + ')</small></div></li>';
        }).join("") +
        '</ol></details>';

      box.innerHTML =
        '<div class="bat-head"><h3>⚔️ Hasil 1v1 Battle</h3><button type="button" class="pgx-btn" id="batX">Tutup</button></div>' +
        verdictHtml +
        '<p class="bat-sub" style="margin-top:10px">Kirim link ini ke teman lu, skor &amp; waktu lu sudah otomatis tersimpan di dalam link!</p>' +
        '<div class="pgx-acts bat-acts">' +
        '<button type="button" class="pgx-btn pri" id="batShare">📋 Salin Hasil &amp; Link Tantangan</button>' +
        '<button type="button" class="pgx-btn" id="batNew">🔁 Tantang Baru</button>' +
        '</div>' +
        '<p id="batMsg" class="bat-msg"></p>' +
        revHtml;
      box.querySelector("#batX").addEventListener("click", function () { ov.hidden = true; });
      box.querySelector("#batShare").addEventListener("click", function () {
        copyText(shareTxt, function () {
          var m = box.querySelector("#batMsg");
          if (m) m.textContent = "✓ Tersalin! Paste ke WA / IG Story sekarang.";
        });
      });
      box.querySelector("#batNew").addEventListener("click", function () {
        var newSeed = Math.floor(100000 + Math.random() * 900000);
        launchBattle(newSeed, "", null, null);
      });
    }

    function renderQ() {
      locked = false;
      if (idx >= qs.length) return renderResult();
      var it = qs[idx];
      var L = ["A", "B", "C", "D", "E"];
      var pct = Math.round(((idx) / qs.length) * 100);
      box.innerHTML =
        '<div class="bat-head"><b>⚔️ 1v1' + (challenger ? " vs " + escHtml(vsName) : "") + ' · Soal ' + (idx + 1) + '/' + qs.length + ' (' + it.sec + ')</b><button type="button" class="pgx-btn" id="batX">Keluar</button></div>' +
        '<div class="bat-prog"><i style="width:' + pct + '%"></i></div>' +
        '<div class="bat-q">' + it.q + '</div>' +
        '<div class="bat-opts">' + it.o.map(function (o, i) { return '<button type="button" data-i="' + i + '"><b>' + L[i] + '.</b> ' + o + '</button>'; }).join("") + '</div>';
      box.querySelector("#batX").addEventListener("click", function () { ov.hidden = true; });
      box.querySelectorAll(".bat-opts button").forEach(function (b) {
        b.addEventListener("click", function () {
          if (locked) return;
          locked = true;
          var pick = parseInt(b.dataset.i, 10);
          picks[idx] = pick;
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
    renderIntro();
  }

  function openNewLinkBattle() {
    var seed = Math.floor(100000 + Math.random() * 900000);
    launchBattle(seed, "", null, null);
  }

  function mountBattleBtn() {
    var bar = document.getElementById("skdArTools");
    if (!bar || document.getElementById("skdBatBtn")) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.id = "skdBatBtn";
    btn.textContent = "⚔️ Tantang Teman (1v1)";
    btn.title = "Kerjain 15 soal sama & kirim link skor ke teman";
    btn.addEventListener("click", openNewLinkBattle);
    bar.appendChild(btn);
  }

  window.__skdMountBattle = mountBattleBtn;
  window.__skdOpenLinkBattle = openNewLinkBattle;
  window.addEventListener("skd-artools-ready", mountBattleBtn);

  function cleanBattleName(raw) {
    return String(raw || "").replace(/[\u0000-\u001f\u007f<>"'`]/g, "").trim().slice(0, 20);
  }
  function checkBattleUrl() {
    try {
      var p = new URLSearchParams(location.search);
      var bRaw = p.get("battle");
      if (!bRaw || !/^\d+$/.test(bRaw)) return;
      var b = parseInt(bRaw, 10);
      if (!(b >= 1 && b <= 999999999)) return;
      var vs = cleanBattleName(p.get("vs"));
      var scRaw = p.get("sc"), tmRaw = p.get("tm");
      var sc = (scRaw !== null && /^\d+$/.test(scRaw)) ? parseInt(scRaw, 10) : null;
      if (sc !== null && (sc < 0 || sc > 15)) sc = null;
      var tm = (tmRaw !== null && /^\d+$/.test(tmRaw)) ? parseInt(tmRaw, 10) : null;
      if (tm !== null && (tm < 1 || tm > 7200)) tm = null;
      setTimeout(function () { launchBattle(b, vs, sc, tm); }, 900);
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
    window.addEventListener("skd-pgplus-ready", mountSm2Card);
    var debTick = window.__debounce ? window.__debounce(tick, 240) : tick;
    ["view-progres", "view-tryout", "lesson"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) new MutationObserver(debTick).observe(el, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "hidden"] });
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
