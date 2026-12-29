/* ==========================================================================
   Saku CPNS v347 — Materi Tools: Audio Ringkasan TTS (#7) & Stabilo (#8)
   Zero-lag, auto-cleanup on view switch, persisted per bab in localStorage
   ========================================================================== */
(function () {
  "use strict";

  var HL_KEY = "skd-highlights";
  function lsGet(k, fb) { try { var v = localStorage.getItem(k); return v === null ? fb : v; } catch (e) { return fb; } }
  function lsSet(k, v) { try { localStorage.setItem(k, String(v)); } catch (e) {} }
  function lsJson(k, fb) { try { var v = lsGet(k, null); return v ? JSON.parse(v) : fb; } catch (e) { return fb; } }

  function curBabKey() {
    var ls = document.getElementById("lesson");
    if (!ls || ls.hidden) return "";
    var h = ls.querySelector("h2");
    return (h && h.textContent ? h.textContent.trim().toLowerCase().replace(/\s+/g, "-").slice(0, 48) : "");
  }

  /* ---- #7: Audio Ringkasan Materi (SpeechSynthesis id-ID, chunked anti-cutoff) ---- */
  var synth = window.speechSynthesis || null;
  var ttsActive = false, ttsPaused = false, ttsChunks = [], ttsIdx = 0;
  var ttsRate = +(lsGet("skd-tts-rate", "1") || 1);
  if ([1, 1.25, 1.5].indexOf(ttsRate) < 0) ttsRate = 1;

  function pickIdVoice() {
    if (!synth || !synth.getVoices) return null;
    var vs = synth.getVoices() || [];
    return vs.find(function (v) { return /^id[-_]/i.test(v.lang || ""); }) ||
      vs.find(function (v) { return /indonesia/i.test(v.name || ""); }) || null;
  }

  function stopTts() {
    ttsActive = false;
    ttsPaused = false;
    ttsChunks = [];
    ttsIdx = 0;
    try { if (synth) synth.cancel(); } catch (e) {}
    syncTtsBtns();
  }

  function speakNext() {
    if (!ttsActive || !synth) return;
    if (ttsIdx >= ttsChunks.length) { stopTts(); return; }
    var u = new SpeechSynthesisUtterance(ttsChunks[ttsIdx]);
    var v = pickIdVoice();
    if (v) u.voice = v;
    u.lang = "id-ID";
    u.rate = ttsRate;
    u.onend = function () {
      if (!ttsActive) return;
      ttsIdx++;
      speakNext();
    };
    u.onerror = function () { stopTts(); };
    try { synth.speak(u); } catch (e) { stopTts(); }
  }

  function extractLessonText() {
    var ls = document.getElementById("lesson");
    if (!ls) return [];
    var parts = [];
    ls.querySelectorAll(".lc.materi h3, .lc.materi h4, .lc.materi p, .lc.materi li").forEach(function (el) {
      if (el.closest("details:not([open])") || el.closest(".qbox, .qz")) return;
      var t = (el.textContent || "").replace(/\s+/g, " ").trim();
      if (t.length >= 8) parts.push(t);
    });
    if (!parts.length) {
      var fallback = (ls.textContent || "").replace(/\s+/g, " ").trim();
      if (fallback) parts.push(fallback.slice(0, 1200));
    }
    var chunks = [];
    parts.forEach(function (p) {
      if (p.length <= 180) { chunks.push(p); return; }
      p.split(/(?<=[.!?])\s+/).forEach(function (s) {
        if (s.trim()) chunks.push(s.trim().slice(0, 220));
      });
    });
    return chunks.slice(0, 80);
  }

  function syncTtsBtns() {
    var pb = document.getElementById("skdTtsPlay");
    var sb = document.getElementById("skdTtsStop");
    var rb = document.getElementById("skdTtsRate");
    if (pb) {
      pb.classList.toggle("is-on", ttsActive);
      pb.textContent = !ttsActive ? "🔊 Dengar Materi" : (ttsPaused ? "▶ Lanjut" : "⏸ Jeda");
    }
    if (sb) sb.hidden = !ttsActive;
    if (rb) rb.textContent = ttsRate + "×";
  }

  /* ---- #8: Stabilo / Highlight Teks Materi (Persistent per Bab) ---- */
  function getAllHl() {
    var o = lsJson(HL_KEY, {});
    return (o && typeof o === "object" && !Array.isArray(o)) ? o : {};
  }
  function saveAllHl(o) {
    lsSet(HL_KEY, JSON.stringify(o));
    try { window.dispatchEvent(new Event("skd-pd-change")); } catch (e) {}
  }

  function applyHighlightsForBab(bab) {
    var ls = document.getElementById("lesson");
    if (!ls || !bab) return;
    var map = getAllHl();
    var list = Array.isArray(map[bab]) ? map[bab] : [];
    if (!list.length) return;
    var targets = ls.querySelectorAll(".lc.materi p, .lc.materi li");
    list.forEach(function (snippet) {
      if (!snippet || snippet.length < 3) return;
      for (var i = 0; i < targets.length; i++) {
        var el = targets[i];
        if (el.querySelector("mark.skd-hl") && el.textContent.indexOf(snippet) >= 0) {
          var already = Array.prototype.some.call(el.querySelectorAll("mark.skd-hl"), function (m) {
            return m.textContent === snippet;
          });
          if (already) break;
        }
        var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
        var node, found = false;
        while ((node = walker.nextNode())) {
          if (node.parentElement && node.parentElement.tagName === "MARK") continue;
          var pos = node.nodeValue.indexOf(snippet);
          if (pos >= 0) {
            try {
              var range = document.createRange();
              range.setStart(node, pos);
              range.setEnd(node, pos + snippet.length);
              var mark = document.createElement("mark");
              mark.className = "skd-hl";
              mark.title = "Klik untuk hapus stabilo";
              range.surroundContents(mark);
              found = true;
            } catch (e) {}
            break;
          }
        }
        if (found) break;
      }
    });
    syncHlCount(bab);
  }

  function syncHlCount(bab) {
    var clr = document.getElementById("skdHlClr");
    if (!clr) return;
    var map = getAllHl();
    var n = (bab && Array.isArray(map[bab])) ? map[bab].length : 0;
    clr.hidden = n === 0;
    clr.textContent = "🖍 Stabilo (" + n + ") ×";
  }

  var popEl = null;
  function hideHlPop() { if (popEl) popEl.hidden = true; }
  function showHlPop(rect, text, range) {
    if (!popEl) {
      popEl = document.createElement("button");
      popEl.type = "button";
      popEl.id = "skdHlPop";
      popEl.textContent = "🖍 Stabilo";
      document.body.appendChild(popEl);
    }
    popEl.style.left = Math.max(12, Math.min(window.innerWidth - 110, rect.left + rect.width / 2 - 48)) + "px";
    popEl.style.top = Math.max(12, rect.top + window.scrollY - 40) + "px";
    popEl.hidden = false;
    popEl.onmousedown = function (ev) { ev.preventDefault(); };
    popEl.onclick = function () {
      var bab = curBabKey();
      if (!bab) { hideHlPop(); return; }
      try {
        var mark = document.createElement("mark");
        mark.className = "skd-hl";
        mark.title = "Klik untuk hapus stabilo";
        range.surroundContents(mark);
      } catch (e) {}
      var map = getAllHl();
      if (!Array.isArray(map[bab])) map[bab] = [];
      if (map[bab].indexOf(text) < 0) {
        map[bab].push(text);
        if (map[bab].length > 40) map[bab] = map[bab].slice(-40);
        saveAllHl(map);
      }
      syncHlCount(bab);
      try { window.getSelection().removeAllRanges(); } catch (e) {}
      hideHlPop();
      if (typeof window.__skdToast === "function") window.__skdToast("🖍 Teks distabilo & tersimpan.");
    };
  }

  document.addEventListener("mouseup", function () {
    setTimeout(function () {
      var ls = document.getElementById("lesson");
      if (!ls || ls.hidden) { hideHlPop(); return; }
      var sel = window.getSelection ? window.getSelection() : null;
      if (!sel || sel.isCollapsed || !sel.rangeCount) { hideHlPop(); return; }
      var txt = String(sel.toString() || "").replace(/\s+/g, " ").trim();
      if (txt.length < 3 || txt.length > 240) { hideHlPop(); return; }
      var range = sel.getRangeAt(0);
      var anc = range.commonAncestorContainer;
      var el = anc.nodeType === 1 ? anc : anc.parentElement;
      if (!el || !el.closest("#lesson .lc.materi")) { hideHlPop(); return; }
      var rect = range.getBoundingClientRect();
      if (rect && rect.width > 4) showHlPop(rect, txt, range);
    }, 20);
  });

  document.addEventListener("click", function (ev) {
    var m = ev.target && ev.target.closest && ev.target.closest("#lesson mark.skd-hl");
    if (!m) {
      if (popEl && ev.target !== popEl) hideHlPop();
      return;
    }
    var txt = m.textContent || "";
    var bab = curBabKey();
    var parent = m.parentNode;
    if (parent) {
      parent.replaceChild(document.createTextNode(txt), m);
      parent.normalize();
    }
    if (bab) {
      var map = getAllHl();
      if (Array.isArray(map[bab])) {
        map[bab] = map[bab].filter(function (s) { return s !== txt; });
        if (!map[bab].length) delete map[bab];
        saveAllHl(map);
      }
      syncHlCount(bab);
    }
  });

  function mountBar() {
    var ls = document.getElementById("lesson");
    if (!ls || ls.hidden) {
      if (ttsActive) stopTts();
      hideHlPop();
      return;
    }
    var bab = curBabKey();
    if (!bab) return;
    if (!ls.querySelector("#skdMatTools")) {
      var h = ls.querySelector("h2");
      if (!h) return;
      var bar = document.createElement("div");
      bar.id = "skdMatTools";
      bar.className = "skd-mat-tools";
      bar.innerHTML =
        (synth
          ? '<button type="button" class="skd-mt-btn" id="skdTtsPlay">🔊 Dengar Materi</button>' +
            '<button type="button" class="skd-mt-btn" id="skdTtsRate" title="Kecepatan suara">' + ttsRate + '×</button>' +
            '<button type="button" class="skd-mt-btn is-stop" id="skdTtsStop" hidden>⏹ Stop</button>'
          : '') +
        '<span class="skd-mt-tip">Blok teks di materi untuk stabilo 🖍</span>' +
        '<button type="button" class="skd-mt-btn is-hl" id="skdHlClr" hidden></button>';
      h.insertAdjacentElement("afterend", bar);

      if (synth) {
        bar.querySelector("#skdTtsPlay").onclick = function () {
          if (!ttsActive) {
            ttsChunks = extractLessonText();
            if (!ttsChunks.length) return;
            ttsActive = true;
            ttsPaused = false;
            ttsIdx = 0;
            try { synth.cancel(); } catch (e) {}
            speakNext();
            syncTtsBtns();
          } else if (ttsPaused) {
            ttsPaused = false;
            try { synth.resume(); } catch (e) {}
            syncTtsBtns();
          } else {
            ttsPaused = true;
            try { synth.pause(); } catch (e) {}
            syncTtsBtns();
          }
        };
        bar.querySelector("#skdTtsStop").onclick = stopTts;
        bar.querySelector("#skdTtsRate").onclick = function () {
          var steps = [1, 1.25, 1.5];
          ttsRate = steps[(steps.indexOf(ttsRate) + 1) % steps.length];
          lsSet("skd-tts-rate", String(ttsRate));
          syncTtsBtns();
          if (ttsActive && !ttsPaused) {
            try { synth.cancel(); } catch (e) {}
            speakNext();
          }
        };
      }
      bar.querySelector("#skdHlClr").onclick = function () {
        var bNow = curBabKey();
        if (!bNow) return;
        ls.querySelectorAll("mark.skd-hl").forEach(function (mk) {
          var p = mk.parentNode;
          if (p) { p.replaceChild(document.createTextNode(mk.textContent || ""), mk); p.normalize(); }
        });
        var map = getAllHl();
        delete map[bNow];
        saveAllHl(map);
        syncHlCount(bNow);
      };
    }
    if (ls.dataset.hlBab !== bab) {
      ls.dataset.hlBab = bab;
      applyHighlightsForBab(bab);
    }
    syncHlCount(bab);
    syncTtsBtns();
  }

  document.addEventListener("visibilitychange", function () { if (document.hidden && ttsActive) stopTts(); });
  window.addEventListener("beforeunload", stopTts);

  function init() {
    mountBar();
    var obs = new MutationObserver(mountBar);
    obs.observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
