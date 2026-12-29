/* ==========================================================================
   Saku CPNS v350 — Stabilo / Highlight Teks Materi (#8)
   Bersih tanpa toolbar TTS robotik; munculkan pill "🖍 Stabilo" saat user blok teks
   dan tombol hapus hanya jika bab memiliki stabilo tersimpan.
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
    syncHlChip(bab);
  }

  function syncHlChip(bab) {
    var ls = document.getElementById("lesson");
    if (!ls || ls.hidden) return;
    var map = getAllHl();
    var n = (bab && Array.isArray(map[bab])) ? map[bab].length : 0;
    var clr = ls.querySelector("#skdHlClr");
    if (n === 0) {
      if (clr) clr.remove();
      return;
    }
    if (!clr) {
      var h = ls.querySelector("h2");
      if (!h) return;
      clr = document.createElement("button");
      clr.type = "button";
      clr.id = "skdHlClr";
      clr.className = "skd-mt-btn is-hl";
      clr.style.margin = "8px 0 6px";
      clr.onclick = function () {
        var bNow = curBabKey();
        if (!bNow) return;
        ls.querySelectorAll("mark.skd-hl").forEach(function (mk) {
          var p = mk.parentNode;
          if (p) { p.replaceChild(document.createTextNode(mk.textContent || ""), mk); p.normalize(); }
        });
        var m2 = getAllHl();
        delete m2[bNow];
        saveAllHl(m2);
        syncHlChip(bNow);
      };
      h.insertAdjacentElement("afterend", clr);
    }
    clr.textContent = "🖍 Stabilo (" + n + ") · Hapus semua";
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
      syncHlChip(bab);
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
      syncHlChip(bab);
    }
  });

  function mountHl() {
    var ls = document.getElementById("lesson");
    if (!ls || ls.hidden) { hideHlPop(); return; }
    var bab = curBabKey();
    if (!bab) return;
    if (ls.dataset.hlBab !== bab) {
      ls.dataset.hlBab = bab;
      applyHighlightsForBab(bab);
    }
    syncHlChip(bab);
  }

  function init() {
    mountHl();
    var obs = new MutationObserver(mountHl);
    obs.observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
