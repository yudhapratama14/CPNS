/* ==========================================================================
   Saku CPNS — Arena Plus (#41, #42, #45, #46, #50, #55, #57, #76, #98)
   ========================================================================== */
(function () {
  "use strict";

  var lsGet = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };
  var lsSet = function (k, v) { try { localStorage.setItem(k, String(v)); } catch (e) {} };
  function jget(k, fb) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; } catch (e) { return fb; } }
  function escHtml(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }

  function toast(msg, ms) {
    var el = document.getElementById("skdToast");
    if (!el) {
      el = document.createElement("div");
      el.id = "skdToast";
      el.setAttribute("role", "status");
      el.innerHTML = '<span class="skd-t-dot" aria-hidden="true"></span><span class="skd-t-msg"></span><button type="button" class="skd-t-x" aria-label="Tutup">×</button>';
      el.querySelector(".skd-t-x").addEventListener("click", function () {
        clearTimeout(el._t);
        el.hidden = true;
      });
      document.body.appendChild(el);
    }
    var msgEl = el.querySelector(".skd-t-msg");
    if (msgEl) msgEl.textContent = msg;
    else el.textContent = msg;
    el.hidden = false;
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.hidden = true; }, ms || 3800);
  }
  window.__skdToast = toast;

  function skdConfirmModal(title, body, okLabel, onOk) {
    var ov = document.getElementById("skdCfmOv");
    if (!ov) {
      ov = document.createElement("div");
      ov.id = "skdCfmOv";
      ov.setAttribute("role", "dialog");
      ov.setAttribute("aria-modal", "true");
      ov.innerHTML = '<div class="skd-cfm-box"><h3 id="skdCfmT"></h3><p id="skdCfmB"></p><div class="skd-cfm-acts"><button type="button" class="skd-cfm-no" id="skdCfmNo">Batal</button><button type="button" class="skd-cfm-ok" id="skdCfmOk"></button></div></div>';
      ov.addEventListener("click", function (e) { if (e.target === ov) ov.hidden = true; });
      document.body.appendChild(ov);
    }
    ov.querySelector("#skdCfmT").textContent = title || "Konfirmasi";
    ov.querySelector("#skdCfmB").textContent = body || "";
    var okB = ov.querySelector("#skdCfmOk");
    okB.textContent = okLabel || "Ya, lanjut";
    ov.hidden = false;
    ov.querySelector("#skdCfmNo").onclick = function () { ov.hidden = true; };
    okB.onclick = function () { ov.hidden = true; if (typeof onOk === "function") onOk(); };
  }
  window.__skdConfirm = skdConfirmModal;

  /* ---- #98: Offline Tryout Queue & Auto-Sync ---- */
  var QKEY = "skd-offline-q";
  window.__queueOffline = function (payload) {
    var q = jget(QKEY, []);
    if (!Array.isArray(q)) q = [];
    q.push({ at: Date.now(), body: payload });
    lsSet(QKEY, JSON.stringify(q.slice(-20)));
  };
  function flushOffline() {
    if (!navigator.onLine || !window.SAKU_ENDPOINT) return;
    var q = jget(QKEY, []);
    if (!Array.isArray(q) || !q.length) return;
    lsSet(QKEY, "[]");
    var left = [];
    Promise.all(q.map(function (it) {
      return fetch(window.SAKU_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(it.body)
      }).catch(function () { left.push(it); });
    })).then(function () {
      if (left.length) lsSet(QKEY, JSON.stringify(left));
      else toast("✓ Data offline berhasil disinkronkan!");
    });
  }
  function updateOnlineBar() {
    var bar = document.getElementById("skdOfflineBar");
    if (!bar) { bar = document.createElement("div"); bar.id = "skdOfflineBar"; bar.textContent = "Mode offline aktif, tryout tetap bisa jalan & sync otomatis nanti"; document.body.appendChild(bar); }
    bar.hidden = navigator.onLine !== false;
    if (navigator.onLine) flushOffline();
  }
  window.addEventListener("online", updateOnlineBar);
  window.addEventListener("offline", updateOnlineBar);

  /* ---- #42 & #12: Peringatan waktu halus saat Tryout (skip saat tab tersembunyi / tidak di Tryout) ---- */
  var warned = {};
  setInterval(function () {
    if (document.hidden) return;
    var vt = document.getElementById("view-tryout");
    if (!vt || !vt.classList.contains("is-active")) return;
    var tEl = document.querySelector("#ar .timer, #ar [role='timer'], .ex-timer");
    if (!tEl) { warned = {}; return; }
    var m = (tEl.textContent || "").match(/(\d{1,3}):(\d{2})/);
    if (!m) return;
    var mins = parseInt(m[1], 10);
    if ((mins === 30 || mins === 10 || mins === 5) && !warned[mins]) {
      warned[mins] = true;
      toast("⏰ Sisa waktu " + mins + " menit, tetap tenang & cek soal ragu-ragu ya!", 4500);
    }
  }, 5000);

  /* ---- #41 & #50: Toggle Mode CAT BKN Asli + Filter Paket 1–20 ---- */
  function getPkCards(root) {
    return Array.from(root.querySelectorAll("#ar > .card.pk, .ar-pks > *, .ar-grid > *"));
  }
  function mountArenaTools() {
    var root = document.querySelector("#view-tryout .view-inner");
    if (!root || document.getElementById("skdArTools")) return;
    var cards = getPkCards(root);
    if (!cards.length) return;
    var firstCard = cards[0];

    var bar = document.createElement("div");
    bar.id = "skdArTools";
    bar.className = "skd-ar-tools";
    bar.innerHTML =
      '<button type="button" data-f="all" class="is-on">Semua Paket</button>' +
      '<button type="button" data-f="hots">HOTS (15–22)</button>' +
      '<button type="button" data-f="done">Sudah Dikerjakan</button>' +
      '<button type="button" data-f="todo">Belum Dikerjakan</button>' +
      '<button type="button" data-cat="1">🖥 Mode CAT BKN</button>';

    if (lsGet("skd-cat-mode") === "1") {
      document.documentElement.classList.add("cat-bkn-mode");
      bar.querySelector('[data-cat="1"]').classList.add("is-on");
    }

    bar.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b || b.id === "skdBatBtn" || b.id === "skdLiveBatBtn" || b.id === "skdMiniToBtn") return;
      if (b.dataset.cat) {
        var on = document.documentElement.classList.toggle("cat-bkn-mode");
        b.classList.toggle("is-on", on);
        lsSet("skd-cat-mode", on ? "1" : "0");
        toast(on ? "Mode tampilan CAT BKN aktif." : "Mode tampilan normal aktif.");
        return;
      }
      var f = b.dataset.f;
      if (!f) return;
      bar.querySelectorAll("[data-f]").forEach(function (x) { x.classList.remove("is-on"); });
      b.classList.add("is-on");
      getPkCards(root).forEach(function (card) {
        var txt = (card.textContent || "");
        var numM = txt.match(/Paket\s*(\d+)/i);
        var num = numM ? parseInt(numM[1], 10) : 0;
        var hasBest = /Skor terbaik|Terbaik\s*:/i.test(txt);
        var show = true;
        if (f === "hots") show = num >= 15 || !num;
        else if (f === "done") show = hasBest;
        else if (f === "todo") show = !hasBest;
        card.style.display = show ? "" : "none";
      });
    });
    firstCard.parentNode.insertBefore(bar, firstCard);
    try {
      if (typeof window.__skdMountMiniTo === "function") window.__skdMountMiniTo();
      if (typeof window.__skdMountBattle === "function") window.__skdMountBattle();
      if (typeof window.__skdMountLiveBattle === "function") window.__skdMountLiveBattle();
      window.dispatchEvent(new Event("skd-artools-ready"));
    } catch (e) {}
  }

  /* ---- #46: Bandingkan 2 Tryout Berdampingan ---- */
  function mountCompare() {
    var root = document.querySelector("#view-tryout .view-inner");
    if (!root || document.getElementById("skdCmpBox")) return;
    var hist = jget("arena-hist", []);
    var items = [];
    if (Array.isArray(hist) && hist.length >= 2) {
      /* arena-hist terbaru ada di index 0 */
      items = [hist[1], hist[0]].map(function (h) {
        var sc = h.sc || {};
        var w = +(h.twk || sc.twk || 0);
        var i = +(h.tiu || sc.tiu || 0);
        var k = +(h.tkp || sc.tkp || 0);
        var tot = +(typeof h.total === "number" ? h.total : (w + i + k));
        var mx = +(h.tmax || 550);
        var nm = h.pk === "acak" ? "Paket Acak" : (h.pk ? "Paket " + h.pk : "Tryout");
        return { nm: nm, tot: tot, mx: mx, w: w, i: i, k: k };
      });
    } else {
      var logs = jget("skd-skorlog", []);
      if (Array.isArray(logs) && logs.length >= 2) {
        var a = logs[logs.length - 1], b = logs[logs.length - 2];
        var norm = function (s) {
          var w = +s.twk || +s.w || 0, i = +s.tiu || +s.i || 0, k = +s.tkp || +s.k || 0;
          var tot = (typeof s.total === "number" && s.total <= 550) ? s.total : (w + i + k);
          return { nm: s.label || s.paket || "Tryout", tot: tot, mx: 550, w: w, i: i, k: k };
        };
        items = [norm(b), norm(a)];
      }
    }
    if (items.length < 2) return;
    var prev = items[0], curr = items[1];
    if (curr.tot > 550 || prev.tot > 550) return;
    var diff = curr.tot - prev.tot;
    if (Math.abs(diff) > 550) return;
    var sign = diff > 0 ? "+" : "";
    var diffCls = diff > 0 ? "up" : (diff < 0 ? "dn" : "eq");
    var d = document.createElement("details");
    d.id = "skdCmpBox";
    var fmt = function (s, tag) {
      return '<div class="skd-cmp-col"><span class="skd-cmp-tag">' + escHtml(tag) + '</span><b>' + escHtml(s.nm) + '</b>' +
        '<div class="skd-cmp-sc">' + (+s.tot || 0) + '<small>/' + (+s.mx || 550) + '</small></div>' +
        ((s.w || s.i || s.k) ? '<div class="skd-cmp-sub">TWK ' + (+s.w || 0) + ' · TIU ' + (+s.i || 0) + ' · TKP ' + (+s.k || 0) + '</div>' : '') +
        '</div>';
    };
    d.innerHTML =
      '<summary><span>Bandingkan 2 tryout terakhir</span><em class="skd-cmp-diff ' + diffCls + '">' + sign + diff + ' poin</em></summary>' +
      '<div class="skd-cmp-grid">' + fmt(prev, "Sebelumnya") + fmt(curr, "Terakhir") + '</div>';
    var tgt = document.getElementById("skdArTools") || getPkCards(root)[0];
    if (tgt && tgt.parentNode) tgt.parentNode.insertBefore(d, tgt);
  }

  /* ---- #55: Tombol Laporkan Soal 1 Klik ---- */
  function mountReportBtns() {
    document.querySelectorAll("#ar .rev details, #lesson .qfb").forEach(function (el) {
      if (el.dataset.skdRep) return;
      el.dataset.skdRep = "1";
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "skd-rep-btn";
      btn.textContent = "⚑ Laporkan soal ini";
      btn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        var reason = prompt("Tulis singkat masalah soal ini (mis. salah kunci / typo / pembahasan beda):", "");
        if (!reason || !reason.trim()) return;
        var snippet = (el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 140);
        var payload = { a: "lapor-soal", alasan: reason.trim().slice(0, 240), cuplikan: snippet, at: Date.now() };
        var saved = jget("skd-reports", []);
        if (!Array.isArray(saved)) saved = [];
        saved.push(payload);
        lsSet("skd-reports", JSON.stringify(saved.slice(-30)));
        if (navigator.onLine && window.SAKU_ENDPOINT) {
          fetch(window.SAKU_ENDPOINT, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify(payload)
          }).catch(function () { window.__queueOffline(payload); });
        } else {
          window.__queueOffline(payload);
        }
        btn.textContent = "✓ Laporan terkirim";
        btn.classList.add("done");
        btn.disabled = true;
      });
      el.appendChild(btn);
    });
  }

  /* ---- #76 & #37: Simpan Email Pemulihan + Backup Kode Progres (.txt) ---- */
  function mountEmailRecovery() {
    var host = document.getElementById("skdPgPlus");
    if (!host || document.getElementById("skdEmailRec")) return;
    var card = document.createElement("div");
    card.id = "skdEmailRec";
    card.className = "pgx-card";
    var savedEmail = lsGet("skd-recovery-email") || "";
    card.innerHTML =
      '<h3><span>Email Pemulihan &amp; Backup Kode Progres</span></h3>' +
      '<p class="pgx-sub">Simpan email cadangan atau unduh file backup kode 8 karakter supaya aman kalau ganti HP.</p>' +
      '<div class="skd-email-rec">' +
      '<input type="email" id="skdRecIn" value="' + escHtml(savedEmail) + '" placeholder="nama@email.com">' +
      '<button type="button" class="pgx-btn pri" id="skdRecSave">Simpan Email</button>' +
      '<button type="button" class="pgx-btn" id="skdKodeBak">💾 Backup Kode (.txt)</button>' +
      '</div>';
    card.querySelector("#skdRecSave").addEventListener("click", function () {
      var em = card.querySelector("#skdRecIn").value.trim();
      if (!em || em.indexOf("@") < 1) { toast("Masukkan email yang valid ya."); return; }
      lsSet("skd-recovery-email", em);
      toast("✓ Email pemulihan tersimpan di perangkat ini.");
    });
    card.querySelector("#skdKodeBak").addEventListener("click", function () {
      var kode = "";
      try { kode = typeof window.__pdKode === "function" ? (window.__pdKode() || "") : ""; } catch (e) {}
      if (!kode) { toast("Belum ada kode Progres aktif di perangkat ini."); return; }
      var em = (lsGet("skd-recovery-email") || "-");
      var txt = "BACKUP KODE PROGRES SAKU CPNS\n==============================\nKode Akses (8 karakter): " + kode + "\nEmail Cadangan         : " + em + "\nDisimpan pada          : " + new Date().toLocaleString("id-ID") + "\n\nSimpan file ini dengan aman untuk mengaktifkan ulang Progres Saya & Download PDF di HP/laptop lain.\n";
      try {
        var blob = new Blob([txt], { type: "text/plain;charset=utf-8" });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = "backup-kode-saku-cpns.txt";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
        toast("✓ File backup kode berhasil diunduh!");
      } catch (e) {
        toast("Gagal mengunduh file, catat kode lu: " + kode);
      }
    });
    host.appendChild(card);
  }

  /* ---- Upgrade Riwayat Tryout: judul lebih jelas + tombol ⬇ PDF (wajib PRO Rp5.000) ---- */
  function isProPaid() {
    try { return typeof window.__pdKode === "function" && !!window.__pdKode(); } catch (e) { return false; }
  }
  function syncHistPdfBtn(pdfBtn) {
    var paid = isProPaid();
    pdfBtn.classList.toggle("is-locked", !paid);
    pdfBtn.textContent = paid ? "⬇ PDF" : "🔒 PDF · Rp5rb";
    pdfBtn.title = paid
      ? "Buka & langsung download PDF pembahasan tryout ini"
      : "Wajib aktifkan Progres Saya (Rp5.000 sekali bayar) untuk download PDF";
  }
  function enhanceHistPdf() {
    var box = document.querySelector("#view-tryout details.ar-hist");
    if (!box) return;
    var titleEl = box.querySelector("summary strong, summary b");
    if (titleEl && titleEl.textContent.indexOf("Pembahasan") < 0) {
      titleEl.textContent = "📄 Riwayat & Pembahasan Tryout";
    }
    box.querySelectorAll(".skd-hist-pdf").forEach(syncHistPdfBtn);
    box.querySelectorAll("button").forEach(function (btn) {
      if (btn.classList.contains("skd-hist-pdf") || btn.dataset.skdPdfAdded) return;
      if (!/Pembahasan/i.test(btn.textContent || "")) return;
      btn.dataset.skdPdfAdded = "1";
      var wrap = document.createElement("span");
      wrap.className = "skd-hist-acts";
      var pdfBtn = document.createElement("button");
      pdfBtn.type = "button";
      pdfBtn.className = "skd-hist-pdf";
      syncHistPdfBtn(pdfBtn);
      pdfBtn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        if (!isProPaid()) {
          if (typeof window.__pdOpen === "function") {
            window.__pdOpen();
            return;
          }
          btn.click();
          setTimeout(function () {
            var go = document.getElementById("arPdfBtn");
            if (go) go.scrollIntoView({ behavior: "smooth", block: "center" });
          }, 200);
          return;
        }
        btn.click();
        var tries = 0;
        var waitPdf = function () {
          var go = document.getElementById("arPdfBtn");
          if (go) {
            go.scrollIntoView({ behavior: "smooth", block: "center" });
            if (/Download PDF/i.test(go.textContent || "")) go.click();
          } else if (++tries < 10) {
            setTimeout(waitPdf, 120);
          }
        };
        setTimeout(waitPdf, 180);
      });
      btn.parentNode.insertBefore(wrap, btn);
      wrap.appendChild(btn);
      wrap.appendChild(pdfBtn);
      /* #4: Tandai skor 0/550 sebagai 'Tidak selesai' & beri tombol hapus 1 riwayat */
      var row = wrap.closest(".ar-hist-row");
      var hid = btn.dataset.hid;
      if (row) {
        var scEl = row.querySelector(".ar-hist-sc");
        if (scEl && /^0\s*\//.test((scEl.textContent || "").trim()) && !row.querySelector(".skd-hist-inc")) {
          var badge = document.createElement("span");
          badge.className = "skd-hist-inc";
          badge.textContent = "Tidak selesai";
          scEl.parentNode.appendChild(badge);
        }
        if (hid && !row.querySelector(".skd-hist-del")) {
          var del = document.createElement("button");
          del.type = "button";
          del.className = "skd-hist-del";
          del.title = "Hapus riwayat ini";
          del.setAttribute("aria-label", "Hapus riwayat ini");
          del.textContent = "×";
          del.addEventListener("click", function (ev) {
            ev.stopPropagation();
            skdConfirmModal("Hapus Riwayat Tryout?", "Riwayat ini akan dihapus permanen dari perangkat ini dan cloud sync.", "Ya, Hapus", function () {
            var arr = jget("arena-hist", []);
            var removed = null;
            if (Array.isArray(arr)) {
              arr = arr.filter(function (r) {
                if (r && String(r.id) === String(hid)) { removed = r; return false; }
                return true;
              });
              lsSet("arena-hist", JSON.stringify(arr));
            }
            /* Bersihkan juga sisa key lama jika pernah tersimpan */
            try {
              var legacy = jget("skd-ar-hist", []);
              if (Array.isArray(legacy) && legacy.length) {
                lsSet("skd-ar-hist", JSON.stringify(legacy.filter(function (r) { return r && String(r.id) !== String(hid); })));
              }
            } catch (e) {}
            /* Catat tombstone agar cloud sync Progres Saya tidak mengembalikan riwayat yang sudah dihapus */
            try {
              var tomb = jget("arena-hist-del", []);
              if (!Array.isArray(tomb)) tomb = [];
              var sid = String(hid);
              if (tomb.indexOf(sid) < 0) tomb.push(sid);
              if (removed && removed.t) {
                var tsKey = "t:" + String(removed.t);
                if (tomb.indexOf(tsKey) < 0) tomb.push(tsKey);
              }
              lsSet("arena-hist-del", JSON.stringify(tomb.slice(-60)));
            } catch (e) {}
            /* Hapus juga entri terkait di skd-skorlog & skor 0/550 di arena-best agar bersih total */
            if (removed) {
              try {
                var logs = jget("skd-skorlog", []);
                if (Array.isArray(logs) && logs.length) {
                  var nextLogs = logs.filter(function (e) {
                    if (!e) return false;
                    if (removed.t && e.t === removed.t) return false;
                    if (removed.t && String(e.pk) === String(removed.pk) && Math.abs((e.t || 0) - removed.t) < 60000) return false;
                    return true;
                  });
                  if (nextLogs.length !== logs.length) lsSet("skd-skorlog", JSON.stringify(nextLogs));
                }
              } catch (e) {}
              try {
                if (+removed.total === 0 && removed.pk != null) {
                  var best = jget("arena-best", {});
                  if (best && typeof best === "object" && best[removed.pk] && +best[removed.pk].t === 0) {
                    delete best[removed.pk];
                    lsSet("arena-best", JSON.stringify(best));
                  }
                }
              } catch (e) {}
            }
            row.remove();
            if (box) {
              if (!Array.isArray(arr) || !arr.length) {
                box.remove();
              } else {
                var subEl = box.querySelector(".ar-hist-hd small");
                if (subEl) {
                  var top = arr[0];
                  var nm = top.pk === "acak" ? "Acak" : ("Paket " + top.pk);
                  subEl.textContent = arr.length + " riwayat · Terakhir: " + nm + " (" + top.total + "/" + top.tmax + ")";
                }
              }
            }
            try { window.dispatchEvent(new Event("skd-pd-change")); } catch (e) {}
            toast("✓ Riwayat tryout dihapus.");
            });
          });
          wrap.appendChild(del);
        }
      }
    });
  }
  window.addEventListener("skd-pd-change", function () {
    document.querySelectorAll(".skd-hist-pdf").forEach(syncHistPdfBtn);
  });

  /* ---- Leaderboard Periode: Top 10 Hari Ini / Minggu Ini / All-Time ---- */
  function mountRankTabs() {
    var box = document.querySelector("#rkOv .rk-box, .ar-rk-modal, #rkBody");
    if (!box) return;
    var list = box.querySelector(".rk-list, ol, tbody");
    if (!list || box.querySelector("#skdRkTabs")) return;
    var bar = document.createElement("div");
    bar.id = "skdRkTabs";
    bar.className = "skd-rk-tabs";
    bar.innerHTML =
      '<button type="button" data-p="today" class="is-on">Hari Ini (Top 10)</button>' +
      '<button type="button" data-p="week">Minggu Ini</button>' +
      '<button type="button" data-p="all">All-Time</button>';
    var hint = document.createElement("div");
    hint.className = "skd-rk-hint";
    var apply = function (mode) {
      bar.querySelectorAll("button").forEach(function (b) { b.classList.toggle("is-on", b.dataset.p === mode); });
      var rows = Array.from(list.children);
      rows.forEach(function (r, idx) {
        if (mode === "today") {
          r.style.display = idx < 10 ? "" : "none";
        } else if (mode === "week") {
          r.style.display = idx < 25 ? "" : "none";
        } else {
          r.style.display = "";
        }
      });
      hint.textContent = mode === "today"
        ? "Menampilkan Top 10 tercepat & tertinggi, yuk kejar Rank 1 hari ini!"
        : (mode === "week" ? "Menampilkan 25 besar pekan ini." : "Menampilkan seluruh peringkat All-Time.");
    };
    bar.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-p]");
      if (b) apply(b.dataset.p);
    });
    list.parentNode.insertBefore(bar, list);
    list.parentNode.insertBefore(hint, list);
    apply("all");
  }

  /* ---- #13: Virtualisasi bertahap Pembahasan 110 Soal Tryout (anti force close HP kentang) ---- */
  function mountRevVirtualize() {
    var rev = document.querySelector("#ar .rev");
    if (!rev || rev.dataset.skdVirt) return;
    var items = Array.from(rev.querySelectorAll(":scope > details, :scope > .rev-item"));
    if (items.length <= 30) return;
    rev.dataset.skdVirt = "1";
    var PAGE = 25;
    var shown = PAGE;
    for (var i = PAGE; i < items.length; i++) items[i].setAttribute("data-virt-hide", "1");
    var moreBtn = document.createElement("button");
    moreBtn.type = "button";
    moreBtn.className = "skd-virt-more";
    var upd = function () {
      var left = Math.max(0, items.length - shown);
      if (left <= 0) { moreBtn.remove(); return; }
      moreBtn.textContent = "Tampilkan " + Math.min(PAGE, left) + " pembahasan lagi (" + shown + "/" + items.length + ")";
    };
    var showNext = function (all) {
      var target = all ? items.length : Math.min(items.length, shown + PAGE);
      for (var k = shown; k < target; k++) items[k].removeAttribute("data-virt-hide");
      shown = target;
      upd();
    };
    moreBtn.addEventListener("click", function () { showNext(false); });
    rev.appendChild(moreBtn);
    upd();
    /* Jika user klik filter (Salah / Kosong / TKP < 5), buka semua item agar hasil filter akurat */
    rev.addEventListener("click", function (ev) {
      if (ev.target && ev.target.closest && ev.target.closest(".skd-rev-flt button")) {
        showNext(true);
      }
    }, true);
    /* Auto-load halus saat scroll mendekati tombol di bawah */
    if (typeof IntersectionObserver === "function") {
      var io = new IntersectionObserver(function (ents) {
        if (ents[0] && ents[0].isIntersecting) {
          showNext(false);
          if (shown >= items.length) io.disconnect();
        }
      }, { rootMargin: "220px" });
      io.observe(moreBtn);
    }
  }

  function tick() {
    mountArenaTools();
    mountCompare();
    mountReportBtns();
    mountEmailRecovery();
    enhanceHistPdf();
    mountRankTabs();
    mountRevVirtualize();
    mountLessonGreeting();
    trackPracticeStreak();
    mountNotifAsk();
  }
  /* ---- Personalisasi akrab memakai nama panggilan user ---- */
  function userNick() {
    var n = (lsGet("skd-nama") || lsGet("rk-nama") || "").trim().slice(0, 18);
    return n || "Pejuang";
  }

  /* ---- Pengingat lucu saat pindah tab / klik Home / balik ke Beranda ---- */
  var NUDGE_MSGS = [
    "Emang betah bengong? Belajar lah, {N}!",
    "Masih betah tuh di kantor lama? Wkwk belajar lah, {N}",
    "Lah emang udah kelar belajarnya, {N}? Saingan lu noh pada belajar wkwk",
    "Woy {N}, passing grade nggak bakal nungguin lu rebahan nih",
    "Baru segini doang, {N}? TKP skor 5 masih nungguin lu tuh!",
    "Saingan lu lagi ngulik TWK & TIU, lu malah mau kabur nih {N}?",
    "Eits {N}, bentar lagi dong, 5 soal lagi biar makin pede lulus SKD!",
    "Gaji bulan depan nggak naik sendiri kalau lu tutup tab sekarang, {N} wkwk",
    "Scroll medsos bentar nanti jadi sejam lho, {N}. Mending 3 soal dulu!"
  ];
  var STAY_TITLES = [
    "Tunggu dulu, {N}!",
    "Eits, mau ke mana {N}?",
    "Serius udahan, {N}?",
    "Woy, {N}!",
    "Yakin cabut nih, {N}?"
  ];
  var STAY_EMOJIS = ["👀", "😏", "🚨", "🔥", "🤭"];
  var STAY_BTNS = [
    "🔥 Gas Lanjut Belajar",
    "Oke deh, 5 soal lagi!",
    "Balik belajar sekarang"
  ];
  var STUDY_CHEEERS = [
    "Gas tipis-tipis, {N}! 1 bab beres = selangkah lebih dekat ke NIP.",
    "Fokus bentar yuk, {N}, bagian ini langganan keluar di SKD!",
    "Santai tapi serius ya {N}, jangan ketipu opsi jebakan!"
  ];
  var lastNudgeAt = 0, hiddenAt = 0, origTitle = document.title, okStreak = 0, titleTimer = null;
  function pickNudge() {
    return NUDGE_MSGS[Math.floor(Math.random() * NUDGE_MSGS.length)].replace(/\{N\}/g, userNick());
  }
  function stopTitleBlink() {
    if (titleTimer) { clearInterval(titleTimer); titleTimer = null; }
    try { document.title = origTitle; } catch (e) {}
  }
  function startTitleBlink() {
    if (titleTimer) return;
    var msgs = ["Balik belajar woy 👀, Saku CPNS", "Saingan lu gaspol 🔥, Saku CPNS"];
    var k = 0;
    try { document.title = msgs[0]; } catch (e) {}
    titleTimer = setInterval(function () {
      k = 1 - k;
      try { document.title = msgs[k]; } catch (e) {}
    }, 1800);
  }
  function mountNotifAsk() {
    if (typeof Notification === "undefined" || Notification.permission !== "default") return;
    if (sessionStorage.getItem("skd-notif-dismiss") === "1") return;
    var host = document.querySelector("#view-home .view-inner");
    if (!host || document.getElementById("skdNotifAsk")) return;
    var bar = document.createElement("div");
    bar.id = "skdNotifAsk";
    bar.className = "skd-notif-ask";
    bar.innerHTML =
      '<span>🔔 <b>Aktifin notif lucu</b> biar langsung ditegur kalau lu kabur pindah tab!</span>' +
      '<div class="sna-acts">' +
      '<button type="button" class="sna-ok">Aktifkan Notif</button>' +
      '<button type="button" class="sna-x" aria-label="Tutup">×</button>' +
      '</div>';
    bar.querySelector(".sna-ok").addEventListener("click", function () {
      Notification.requestPermission().then(function (perm) {
        bar.remove();
        if (perm === "granted") {
          try {
            new Notification("Saku CPNS 👀", {
              body: "Mantap " + userNick() + "! Kalau lu pindah tab nanti langsung gw tegur wkwk.",
              icon: "icon-192.png",
              tag: "skd-nudge-test"
            });
          } catch (e) {}
          toast("✓ Notif aktif! Coba pindah tab buat tes.", 3600);
        } else {
          toast("Izin notif ditolak, judul tab & toast tetap jalan kok.", 3600);
        }
      });
    });
    bar.querySelector(".sna-x").addEventListener("click", function () {
      try { sessionStorage.setItem("skd-notif-dismiss", "1"); } catch (e) {}
      bar.remove();
    });
    host.insertBefore(bar, host.firstChild);
  }
  function mountLessonGreeting() {
    var lesson = document.getElementById("lesson");
    if (!lesson || lesson.hidden || lesson.querySelector(".skd-greet-pill")) return;
    var h = lesson.querySelector("h2, h3");
    if (!h) return;
    var msg = STUDY_CHEEERS[Math.floor(Math.random() * STUDY_CHEEERS.length)].replace(/\{N\}/g, userNick());
    var pill = document.createElement("div");
    pill.className = "skd-greet-pill";
    pill.textContent = "👋 " + msg;
    var rt = lesson.querySelector(".skd-read-time");
    if (rt && rt.parentNode) rt.insertAdjacentElement("afterend", pill);
    else h.insertAdjacentElement("afterend", pill);
  }
  function trackPracticeStreak() {
    var okEl = document.querySelector("#lesson .qfb.ok");
    if (!okEl || okEl.dataset.skdStrk) return;
    okEl.dataset.skdStrk = "1";
    okStreak++;
    if (okStreak > 0 && okStreak % 3 === 0) {
      toast("🔥 Mantap " + userNick() + "! " + okStreak + " benar beruntun, gas terus!", 3400);
    }
    var badEl = document.querySelector("#lesson .qfb.bad");
    if (badEl && !badEl.dataset.skdStrk) {
      badEl.dataset.skdStrk = "1";
      okStreak = 0;
    }
  }
  function isTryoutActive() {
    var ar = document.getElementById("ar");
    return !!(ar && ar.querySelector("#arT, .ar-o"));
  }
  function fireNudge(msg, allowOsNotif) {
    if (isTryoutActive()) return;
    var now = Date.now();
    if (now - lastNudgeAt < 12000) return;
    lastNudgeAt = now;
    toast(msg, 4800);
    if (allowOsNotif && typeof Notification !== "undefined" && Notification.permission === "granted") {
      try {
        new Notification("Saku CPNS 👀", { body: msg, icon: "icon-192.png", tag: "skd-nudge" });
      } catch (e) {}
    }
  }
  document.addEventListener("visibilitychange", function () {
    if (isTryoutActive()) return;
    if (document.hidden) {
      hiddenAt = Date.now();
      startTitleBlink();
      if (typeof Notification !== "undefined" && Notification.permission === "granted") {
        fireNudge(pickNudge(), true);
      }
    } else {
      stopTitleBlink();
      if (hiddenAt && Date.now() - hiddenAt >= 1200) {
        fireNudge(pickNudge(), false);
      }
      hiddenAt = 0;
    }
  });
  /* ---- Modal Konfirmasi Keluar Belajar + Guard beforeunload (tutup/reload tab) ---- */
  function isInStudy() {
    var vb = document.getElementById("view-belajar");
    var ls = document.getElementById("lesson");
    return !!(vb && vb.classList.contains("is-active") && ls && !ls.hidden);
  }
  function showStayModal(onLeave) {
    var ov = document.getElementById("skdStayOv");
    if (!ov) {
      ov = document.createElement("div");
      ov.id = "skdStayOv";
      ov.innerHTML = '<div id="skdStayBox"></div>';
      document.body.appendChild(ov);
    }
    var pick = function (arr) { return arr[Math.floor(Math.random() * arr.length)].replace(/\{N\}/g, userNick()); };
    var msg = pickNudge();
    ov.querySelector("#skdStayBox").innerHTML =
      '<div class="ss-em">' + pick(STAY_EMOJIS) + '</div>' +
      '<h3>' + escHtml(pick(STAY_TITLES)) + '</h3>' +
      '<p>' + escHtml(msg) + '</p>' +
      '<div class="ss-acts">' +
      '<button type="button" class="ss-stay" id="ssStay">' + escHtml(pick(STAY_BTNS)) + '</button>' +
      '<button type="button" class="ss-go" id="ssLeave">Ya udah, keluar dulu</button>' +
      '</div>';
    ov.hidden = false;
    ov.querySelector("#ssStay").onclick = function () { ov.hidden = true; };
    ov.querySelector("#ssLeave").onclick = function () { ov.hidden = true; onLeave && onLeave(); };
  }
  /* #78: Guard beforeunload hanya saat Tryout aktif (tidak mengganggu saat santai baca materi) */
  window.addEventListener("beforeunload", function (e) {
    if (!isTryoutActive()) return;
    e.preventDefault();
    e.returnValue = "";
  });

  var allowHomeOnce = false, allowExitBack = false;
  function armBackGuard() {
    try {
      var vb = document.getElementById("view-belajar");
      var ls = document.getElementById("lesson");
      if (!vb || !vb.classList.contains("is-active") || (ls && !ls.hidden)) return;
      if (!history.state || !history.state.skdStayGuard) {
        var curSt = (history.state && typeof history.state === "object") ? Object.assign({}, history.state) : { view: "belajar", home: 1 };
        curSt.skdStayGuard = 1;
        if (!curSt.view && !curSt.home) curSt.view = "belajar";
        history.pushState(curSt, "");
      }
    } catch (e) {}
  }
  armBackGuard();
  document.addEventListener("pointerdown", armBackGuard, { once: true, passive: true });
  window.addEventListener("popstate", function () {
    if (allowExitBack || isTryoutActive()) return;
    /* Hanya tahan kalau user benar-benar di layar Beranda (#view-belajar peta) dan tidak sedang buka Glosarium/Lesson */
    var vb = document.getElementById("view-belajar");
    var inHome = !!(vb && vb.classList.contains("is-active"));
    var sgOpen = document.querySelector(".sg-ov.is-open");
    if (!inHome || isInStudy() || sgOpen) return;
    try { history.pushState({ view: "belajar", home: 1, skdStayGuard: 1 }, ""); } catch (e) {}
    showStayModal(function () {
      allowExitBack = true;
      history.back();
      setTimeout(function () { allowExitBack = false; }, 1200);
    });
  });

  /* Klik tombol menu Belajar / Dashboard Utama tidak perlu dicegat modal keluar —
     user masih di dalam aplikasi untuk pindah bab/materi. Modal keluar hanya muncul
     saat user menekan Back di HP/PWA dari Beranda untuk benar-benar keluar aplikasi. */

  function init() {
    updateOnlineBar();
    tick();
    var obs = new MutationObserver(window.__debounce ? window.__debounce(tick, 260) : tick);
    obs.observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
