/* ==========================================================================
   Saku CPNS v454 - To-Do List Belajar Harian di Progres Saya
   Checklist harian target belajar (bisa centang, tambah tugas sendiri,
   hapus, reset harian otomatis, dan progress bar harian).
   ========================================================================== */
(function () {
  "use strict";
  if (window.__skdTodoPro454) return;
  window.__skdTodoPro454 = true;

  var LS_KEY = "skd-todo-v1";
  var DEFAULT_TASKS = [
    { id: "d1", txt: "Baca 1 bab materi + dengar Audio Ringkasan" },
    { id: "d2", txt: "Kerjakan Drilling Soal Harian hari ini" },
    { id: "d3", txt: "Ulangi Soal Tersimpan atau soal yang masih salah" },
    { id: "d4", txt: "Latihan 15 soal pada subtes terlemah" }
  ];

  function todayKey() {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }

  function loadState() {
    var tk = todayKey();
    try {
      var raw = localStorage.getItem(LS_KEY);
      if (raw) {
        var o = JSON.parse(raw);
        if (o && Array.isArray(o.items)) {
          if (o.day !== tk) {
            o.day = tk;
            o.done = {};
          }
          if (!o.done || typeof o.done !== "object") o.done = {};
          return o;
        }
      }
    } catch (e) {}
    return {
      day: tk,
      items: DEFAULT_TASKS.map(function (x) { return { id: x.id, txt: x.txt }; }),
      done: {}
    };
  }

  var state = loadState();

  function saveState() {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(state));
      window.dispatchEvent(new Event("skd-pd-change"));
    } catch (e) {}
  }

  function renderTodo() {
    var vp = document.getElementById("view-progres");
    if (!vp || !vp.classList.contains("is-active")) return;
    var host = document.getElementById("skdPgPlus") || vp.querySelector(".view-inner");
    if (!host) return;

    var tk = todayKey();
    if (state.day !== tk) {
      state.day = tk;
      state.done = {};
      saveState();
    }

    var card = document.getElementById("skdTodoCard");
    if (!card) {
      card = document.createElement("div");
      card.id = "skdTodoCard";
      card.className = "pgx-card pgx-wide skd-td-card";
      var stCard = document.getElementById("skdStCard");
      if (stCard && stCard.parentNode === host) stCard.insertAdjacentElement("beforebegin", card);
      else host.insertBefore(card, host.firstChild);
    }

    var items = state.items || [];
    var doneN = items.filter(function (x) { return !!state.done[x.id]; }).length;
    var totalN = items.length;
    var pct = totalN ? Math.round((doneN / totalN) * 100) : 0;
    var tglLbl = new Date().toLocaleDateString("id-ID", { weekday: "short", day: "numeric", month: "short" });

    card.innerHTML =
      '<div class="skd-td-hd">' +
        '<div><h3>To-Do List Belajar Hari Ini</h3><span class="skd-td-sub">' + esc(tglLbl) + ' · otomatis reset tiap hari</span></div>' +
        '<span class="skd-td-pill' + (totalN && doneN === totalN ? ' is-all' : '') + '">' + doneN + '/' + totalN + ' selesai (' + pct + '%)</span>' +
      '</div>' +
      '<div class="skd-td-trk" aria-hidden="true"><i style="width:' + pct + '%"></i></div>' +
      '<form class="skd-td-form" id="skdTdForm">' +
        '<input type="text" id="skdTdIn" maxlength="100" placeholder="Tambah target hari ini, misal: Hafal Pasal 28A-28J..." autocomplete="off">' +
        '<button type="submit" class="skd-td-add">+ Tambah</button>' +
      '</form>' +
      '<div class="skd-td-list">' +
        (items.length
          ? items.map(function (it) {
              var on = !!state.done[it.id];
              return '<div class="skd-td-row' + (on ? ' is-done' : '') + '" data-td="' + esc(it.id) + '">' +
                '<label class="skd-td-lbl">' +
                  '<input type="checkbox" class="skd-td-chk" data-td="' + esc(it.id) + '"' + (on ? ' checked' : '') + '>' +
                  '<span>' + esc(it.txt) + '</span>' +
                '</label>' +
                '<button type="button" class="skd-td-del" data-del="' + esc(it.id) + '" aria-label="Hapus target" title="Hapus">&times;</button>' +
              '</div>';
            }).join("")
          : '<div class="skd-td-empty">Belum ada target hari ini. Tambahkan di atas atau klik Muat Default.</div>') +
      '</div>' +
      '<div class="skd-td-ft">' +
        '<button type="button" class="skd-td-sm" id="skdTdDef">Muat Target Default</button>' +
        (doneN > 0 ? '<button type="button" class="skd-td-sm" id="skdTdClr">Reset Centang</button>' : '') +
      '</div>';

    var form = card.querySelector("#skdTdForm");
    var inp = card.querySelector("#skdTdIn");
    if (form) {
      form.onsubmit = function (ev) {
        ev.preventDefault();
        var v = (inp ? inp.value : "").trim();
        if (!v) return;
        state.items.push({ id: "u" + Date.now().toString(36), txt: v });
        saveState();
        renderTodo();
      };
    }

    card.querySelectorAll(".skd-td-chk").forEach(function (chk) {
      chk.onchange = function () {
        var id = chk.getAttribute("data-td");
        if (chk.checked) state.done[id] = 1;
        else delete state.done[id];
        saveState();
        renderTodo();
      };
    });

    card.querySelectorAll(".skd-td-del").forEach(function (btn) {
      btn.onclick = function () {
        var id = btn.getAttribute("data-del");
        state.items = state.items.filter(function (x) { return x.id !== id; });
        delete state.done[id];
        saveState();
        renderTodo();
      };
    });

    var defBtn = card.querySelector("#skdTdDef");
    if (defBtn) {
      defBtn.onclick = function () {
        var have = {};
        state.items.forEach(function (x) { have[x.txt] = 1; });
        DEFAULT_TASKS.forEach(function (d) {
          if (!have[d.txt]) state.items.push({ id: d.id + "_" + Date.now().toString(36), txt: d.txt });
        });
        saveState();
        renderTodo();
      };
    }

    var clrBtn = card.querySelector("#skdTdClr");
    if (clrBtn) {
      clrBtn.onclick = function () {
        state.done = {};
        saveState();
        renderTodo();
      };
    }
  }

  function init() {
    var vp = document.getElementById("view-progres");
    if (vp && typeof MutationObserver !== "undefined") {
      new MutationObserver(function () {
        if (vp.classList.contains("is-active")) setTimeout(renderTodo, 90);
      }).observe(vp, { attributes: true, attributeFilter: ["class"] });
    }
    setTimeout(renderTodo, 350);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
