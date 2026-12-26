/* ==========================================================================
   Saku CPNS — Duel Online Realtime 1v1 (Room Kode 6 Huruf via PeerJS WebRTC)
   Gratis tanpa daftar akun / tanpa backend baru!
   Host membuat Room -> kode 6 huruf -> Guest gabung -> Countdown 3-2-1 ->
   15 soal sama persis + skor lawan update LIVE!
   ========================================================================== */
(function () {
  "use strict";

  var lsGet = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };
  function escHtml(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }

  var peerProm = null;
  function loadPeerJS() {
    if (window.Peer) return Promise.resolve(window.Peer);
    if (peerProm) return peerProm;
    peerProm = new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = "https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js";
      s.async = true;
      s.onload = function () { window.Peer ? resolve(window.Peer) : reject(new Error("PeerJS gagal dimuat")); };
      s.onerror = function () { peerProm = null; reject(new Error("CDN PeerJS tidak terjangkau")); };
      document.head.appendChild(s);
    });
    return peerProm;
  }

  function mulberry32(a) {
    return function () {
      var t = a += 0x6D2B79F5;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function getPool(seed, count) {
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
  function randCode() {
    var chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    var out = "";
    for (var i = 0; i < 6; i++) out += chars[Math.floor(Math.random() * chars.length)];
    return out;
  }

  var activePeer = null;
  function closePeer() {
    if (activePeer) { try { activePeer.destroy(); } catch (e) {} activePeer = null; }
  }

  function openRoomModal() {
    if (!window.__ARENA_NEW && typeof window.__skdLoadArena === "function") {
      window.__skdLoadArena();
    }
    var ov = document.getElementById("skdBatOv");
    if (!ov) {
      ov = document.createElement("div");
      ov.id = "skdBatOv";
      ov.innerHTML = '<div id="skdBatBox"></div>';
      ov.addEventListener("click", function (e) { if (e.target === ov) { closePeer(); ov.hidden = true; } });
      document.body.appendChild(ov);
    }
    ov.hidden = false;
    var box = ov.querySelector("#skdBatBox");
    var myName = (lsGet("skd-nama") || lsGet("rk-nama") || "Pejuang").slice(0, 18);

    function showLobby() {
      closePeer();
      box.innerHTML =
        '<div class="bat-head"><h3>Duel Online Realtime (1v1)</h3><button type="button" class="pgx-btn" id="rtX">Tutup</button></div>' +
        '<p class="bat-sub">Main barengan secara <b>live</b> pakai kode room 6 huruf (gratis P2P via WebRTC). Skor lawan langsung update di layar!</p>' +
        '<div style="display:grid;gap:10px">' +
        '<button type="button" class="pgx-btn pri" id="rtHost" style="padding:12px">👑 Buat Room Baru</button>' +
        '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
        '<input type="text" id="rtCodeIn" maxlength="6" placeholder="KODE 6 HURUF" style="flex:1 1 160px;padding:9px 12px;border-radius:12px;border:1.5px solid rgba(16,44,82,.2);text-transform:uppercase;font-weight:800;letter-spacing:.12em">' +
        '<button type="button" class="pgx-btn" id="rtJoin">🚀 Gabung Room</button>' +
        '</div>' +
        '<p id="rtMsg" class="bat-msg" style="color:#64748B"></p>' +
        '</div>';
      box.querySelector("#rtX").onclick = function () { closePeer(); ov.hidden = true; };
      box.querySelector("#rtHost").onclick = hostRoom;
      box.querySelector("#rtJoin").onclick = function () {
        var code = (box.querySelector("#rtCodeIn").value || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6);
        if (code.length !== 6) { box.querySelector("#rtMsg").textContent = "Masukkan kode 6 huruf/angka yang valid."; return; }
        joinRoom(code);
      };
    }

    function runMatch(conn, seed, oppName) {
      var qs = getPool(seed, 15);
      if (!qs.length) { showLobby(); return; }
      var idx = 0, mySc = 0, oppSc = 0, oppDone = false, myDone = false, locked = false, L = ["A", "B", "C", "D", "E"];

      conn.on("data", function (d) {
        if (!d || typeof d !== "object") return;
        if (d.t === "sc") {
          oppSc = +d.v || 0;
          var el = box.querySelector("#rtOppSc");
          if (el) el.textContent = oppSc + "/15";
        } else if (d.t === "fin") {
          oppSc = +d.v || 0;
          oppDone = true;
          if (myDone) renderDone();
        }
      });

      function renderDone() {
        var cls = mySc === oppSc ? "draw" : (mySc > oppSc ? "win" : "lose");
        var txt = mySc === oppSc ? "🤝 SERI!" : (mySc > oppSc ? "🏆 LU MENANG LIVE!" : "😅 LU KALAH");
        box.innerHTML =
          '<div class="bat-head"><h3>🌐 Hasil Duel Live</h3><button type="button" class="pgx-btn" id="rtX">Tutup</button></div>' +
          '<div class="bat-verdict ' + cls + '"><b>' + txt + '</b><span>' + (oppDone ? "Duel selesai!" : "Menunggu " + escHtml(oppName) + " menyelesaikan soal…") + '</span></div>' +
          '<div class="bat-vs">' +
          '<div class="bat-vcol me"><small>' + escHtml(myName) + ' (Lu)</small><strong>' + mySc + '/15</strong></div>' +
          '<div class="bat-vsep">VS</div>' +
          '<div class="bat-vcol"><small>' + escHtml(oppName) + '</small><strong id="rtOppSc">' + oppSc + '/15</strong></div>' +
          '</div>' +
          '<div class="pgx-acts bat-acts"><button type="button" class="pgx-btn pri" id="rtAgain">Main Lagi</button></div>';
        box.querySelector("#rtX").onclick = function () { closePeer(); ov.hidden = true; };
        box.querySelector("#rtAgain").onclick = showLobby;
      }

      function renderQ() {
        locked = false;
        if (idx >= qs.length) {
          myDone = true;
          try { conn.send({ t: "fin", v: mySc }); } catch (e) {}
          return renderDone();
        }
        var it = qs[idx];
        box.innerHTML =
          '<div class="bat-head"><b>⚡ ' + (idx + 1) + '/' + qs.length + ' · ' + escHtml(myName) + ': ' + mySc + ' | ' + escHtml(oppName) + ': <span id="rtOppSc">' + oppSc + '/15</span></b><button type="button" class="pgx-btn" id="rtX">Keluar</button></div>' +
          '<div class="bat-prog"><i style="width:' + Math.round((idx / qs.length) * 100) + '%"></i></div>' +
          '<div class="bat-q">' + it.q + '</div>' +
          '<div class="bat-opts">' + it.o.map(function (o, k) { return '<button type="button" data-k="' + k + '"><b>' + L[k] + '.</b> ' + o + '</button>'; }).join("") + '</div>';
        box.querySelector("#rtX").onclick = function () { closePeer(); ov.hidden = true; };
        box.querySelectorAll(".bat-opts button").forEach(function (b) {
          b.onclick = function () {
            if (locked) return;
            locked = true;
            var p = parseInt(b.dataset.k, 10);
            if (p === it.a) {
              mySc++;
              b.classList.add("ok");
              try { conn.send({ t: "sc", v: mySc }); } catch (e) {}
            } else {
              b.classList.add("bad");
              var cor = box.querySelector('.bat-opts button[data-k="' + it.a + '"]');
              if (cor) cor.classList.add("ok");
            }
            setTimeout(function () { idx++; renderQ(); }, 550);
          };
        });
      }

      var n = 3;
      var cd = function () {
        if (n > 0) {
          box.innerHTML = '<div class="bat-cd"><small>VS ' + escHtml(oppName) + ' (LIVE)</small><strong>' + n + '</strong><span>Mulai barengan…</span></div>';
          n--;
          setTimeout(cd, 650);
        } else renderQ();
      };
      cd();
    }

    function hostRoom() {
      var code = randCode();
      var seed = Math.floor(100000 + Math.random() * 900000);
      box.innerHTML =
        '<div class="bat-head"><h3>Room Dibuat</h3><button type="button" class="pgx-btn" id="rtX">Batal</button></div>' +
        '<div class="bat-target"><span>Bagikan kode room ini ke teman:</span><strong style="font-size:22px;letter-spacing:.14em">' + code + '</strong></div>' +
        '<p class="bat-sub" id="rtStat">Menghubungkan ke server P2P gratis…</p>' +
        '<div class="pgx-acts bat-acts"><button type="button" class="pgx-btn pri" id="rtCopy">Salin Kode</button></div>';
      box.querySelector("#rtX").onclick = showLobby;
      box.querySelector("#rtCopy").onclick = function () {
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code).catch(function () {});
        box.querySelector("#rtStat").textContent = "✓ Kode " + code + " tersalin! Menunggu teman bergabung…";
      };
      loadPeerJS().then(function (Peer) {
        activePeer = new Peer("saku-cpns-" + code);
        activePeer.on("open", function () {
          var st = box.querySelector("#rtStat");
          if (st) st.textContent = "● Room aktif! Menunggu teman memasukkan kode " + code + "…";
        });
        activePeer.on("connection", function (conn) {
          conn.on("open", function () {
            conn.send({ t: "start", seed: seed, name: myName });
          });
          conn.on("data", function (d) {
            if (d && d.t === "hello") runMatch(conn, seed, String(d.name || "Lawan").slice(0, 18));
          });
        });
        activePeer.on("error", function (err) {
          var st = box.querySelector("#rtStat");
          if (st) st.textContent = "Koneksi gagal (" + escHtml(err.type || "error") + "). Coba Buat Room lagi.";
        });
      }).catch(function () {
        var st = box.querySelector("#rtStat");
        if (st) st.textContent = "Gagal memuat modul PeerJS. Cek koneksi internet lu.";
      });
    }

    function joinRoom(code) {
      box.innerHTML =
        '<div class="bat-head"><h3>Gabung Room ' + escHtml(code) + '</h3><button type="button" class="pgx-btn" id="rtX">Batal</button></div>' +
        '<p class="bat-sub" id="rtStat">Menghubungkan ke teman…</p>';
      box.querySelector("#rtX").onclick = showLobby;
      loadPeerJS().then(function (Peer) {
        activePeer = new Peer();
        activePeer.on("open", function () {
          var conn = activePeer.connect("saku-cpns-" + code);
          conn.on("open", function () {
            conn.send({ t: "hello", name: myName });
          });
          conn.on("data", function (d) {
            if (d && d.t === "start") runMatch(conn, +d.seed || 2026, String(d.name || "Host").slice(0, 18));
          });
        });
        activePeer.on("error", function () {
          var st = box.querySelector("#rtStat");
          if (st) st.textContent = "Room " + escHtml(code) + " tidak ditemukan / sudah ditutup.";
        });
      }).catch(function () {
        var st = box.querySelector("#rtStat");
        if (st) st.textContent = "Gagal memuat modul PeerJS. Cek koneksi internet lu.";
      });
    }

    showLobby();
  }

  function mountLiveBtn() {
    /* 1. Di toolbar daftar paket Arena Tryout (#skdArTools) */
    var bar = document.getElementById("skdArTools");
    if (bar && !document.getElementById("skdLiveBatBtn")) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.id = "skdLiveBatBtn";
      btn.textContent = "Duel Live (Room)";
      btn.title = "Duel online realtime 1v1 pakai kode room 6 huruf";
      btn.style.cssText = "background:#ECFDF5;border-color:#059669;color:#065F46;font-weight:800";
      btn.addEventListener("click", openRoomModal);
      bar.appendChild(btn);
    }

    /* 2. Banner cepat di paling atas Arena Tryout (muncul langsung bahkan sebelum isi nama / pilih paket!) */
    var ar = document.getElementById("ar");
    var inExam = ar && ar.querySelector("#arT, .ar-o");
    var existingHub = document.getElementById("skdDuelBanner");
    if (ar && !inExam && !existingHub) {
      var lead = ar.querySelector(".ex-rule") || ar.querySelector(".ar-lead") || ar.querySelector("h1");
      if (lead) {
        var bnr = document.createElement("div");
        bnr.id = "skdDuelBanner";
        bnr.className = "card";
        bnr.style.cssText = "display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;padding:16px 18px;margin:0 0 14px;border:1px solid var(--line,rgba(16,44,82,.12));background:var(--surface,#fff)";
        bnr.innerHTML =
          '<div style="min-width:200px;flex:1">' +
            '<b style="display:block;font-size:14px;color:var(--ink,#102C52)">Battle 1v1 Online Realtime</b>' +
            '<span style="font-size:12.5px;color:var(--ink-soft,#556275)">Adu cepat 15 soal HOTS live pakai kode Room 6 huruf atau kirim link tantangan.</span>' +
          '</div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
            '<button type="button" id="skdBnrLive" style="padding:8px 14px;border-radius:10px;border:0;background:#102C52;color:#fff;font-size:12.5px;font-weight:600;cursor:pointer">Duel Live (Room)</button>' +
            '<button type="button" id="skdBnrLink" style="padding:8px 14px;border-radius:10px;border:1px solid rgba(16,44,82,.18);background:transparent;color:var(--ink,#102C52);font-size:12.5px;font-weight:600;cursor:pointer">Tantang via Link</button>' +
          '</div>';
        bnr.querySelector("#skdBnrLive").onclick = openRoomModal;
        bnr.querySelector("#skdBnrLink").onclick = function () {
          if (typeof window.__skdOpenLinkBattle === "function") window.__skdOpenLinkBattle();
        };
        lead.insertAdjacentElement("afterend", bnr);
      }
    } else if (inExam && existingHub) {
      existingHub.remove();
    }
  }

  window.__skdMountLiveBattle = mountLiveBtn;
  window.__skdOpenLiveBattle = openRoomModal;
  window.addEventListener("skd-artools-ready", mountLiveBtn);

  function init() {
    mountLiveBtn();
    if (typeof window.__skdWatch === "function") window.__skdWatch(mountLiveBtn);
    new MutationObserver(window.__debounce ? window.__debounce(mountLiveBtn, 250) : mountLiveBtn)
      .observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
