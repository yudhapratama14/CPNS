/* ==========================================================================
   Saku CPNS — Full Sidebar Keyboard Shortcuts + Unified <kbd> Badges (v124)
   Shortcuts (nonaktif saat mengetik di input atau saat ujian Tryout aktif):
     H / 1 = Beranda    B / 2 = Belajar     T / 3 = Tryout     P / 4 = Progres
     G     = Glosarium  S     = Tampilan    E     = Hemat CPU
     D     = Duel Live  M     = Mini TO
   ========================================================================== */
(function () {
  "use strict";

  function addKbd(el, key) {
    if (!el || el.querySelector(".skd-kbd")) return;
    var k = document.createElement("kbd");
    k.className = "skd-kbd";
    k.textContent = key;
    el.appendChild(k);
  }

  function decorateSidebar() {
    var nav = document.getElementById("nav");
    if (!nav) return;
    /* Bersihkan .kbd-hint lama ('Alt+2', 'Alt+3') agar tidak tumpang tindih */
    nav.querySelectorAll(".kbd-hint").forEach(function (old) { old.remove(); });
    addKbd(nav.querySelector('.nav-btn[data-view="home"]'), "H");
    addKbd(nav.querySelector('.nav-btn[data-view="belajar"]'), "B");
    addKbd(nav.querySelector('.nav-btn[data-view="tryout"]'), "T");
    addKbd(nav.querySelector('.nav-btn[data-view="progres"]'), "P");
    addKbd(nav.querySelector('.nav-btn[data-sg="glo"]'), "G");
    addKbd(nav.querySelector('.nav-btn[data-shx-open]'), "L");
    addKbd(nav.querySelector('.nav-btn[data-kopi]'), "K");
    addKbd(document.getElementById("skdSetBtn"), "S");
    addKbd(document.getElementById("skdEcoBtn"), "E");
  }

  function isTyping(target) {
    if (!target) return false;
    var tag = (target.tagName || "").toUpperCase();
    return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || !!target.isContentEditable;
  }
  function isTryoutActive() {
    var ar = document.getElementById("ar");
    return !!(ar && ar.querySelector("#arT, .ar-o"));
  }

  document.addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (isTyping(e.target) || isTryoutActive()) return;
    var k = (e.key || "").toLowerCase();
    var clickSel = null;
    if (k === "h" || k === "1") clickSel = '.nav-btn[data-view="home"]';
    else if (k === "b" || k === "2") clickSel = '.nav-btn[data-view="belajar"]';
    else if (k === "t" || k === "3") clickSel = '.nav-btn[data-view="tryout"]';
    else if (k === "p" || k === "4") clickSel = '.nav-btn[data-view="progres"]';
    else if (k === "g") clickSel = '.nav-btn[data-sg="glo"]';
    else if (k === "l") clickSel = '.nav-btn[data-shx-open]';
    else if (k === "k") clickSel = '.nav-btn[data-kopi]';
    else if (k === "s") clickSel = "#skdSetBtn";
    else if (k === "e") clickSel = "#skdEcoBtn";
    else if (k === "d") {
      var lv = document.getElementById("skdLiveBatBtn");
      if (lv) { e.preventDefault(); lv.click(); }
      return;
    } else if (k === "m") {
      var mt = document.getElementById("skdMiniToBtn");
      if (mt) { e.preventDefault(); mt.click(); }
      return;
    }
    if (clickSel) {
      var el = document.querySelector(clickSel);
      if (el) { e.preventDefault(); el.click(); }
    }
  });

  function init() {
    decorateSidebar();
    if (typeof window.__skdWatch === "function") window.__skdWatch(decorateSidebar);
    else setTimeout(decorateSidebar, 600);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
