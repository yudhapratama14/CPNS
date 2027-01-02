const V = 'saku-cpns-v733';
const DATA_CACHE = 'saku-cpns-data-v1';
const IS_HEAVY_DATA = /\/(?:js\/core\/(?:app-core|app-sync|arena)\.js|js\/data\/|js\/modules\/(?:(?:twk|tiu|tkp)-bank|hots-sulit|stikman-and-live|maskot-and-twk-core)|assets\/fonts\/)/;
const CORE = [
  "./","index.html","manifest.json","icon-192.png","icon-512.png",
  "css/core.css","css/body.css?v=395","css/ui-upgrade.css?v=288","css/sidebar.css?v=13",
  "css/ux-plus.css?v=732","css/progres-plus.css?v=5","css/arena-plus.css?v=654","css/extras-v2.css?v=4",
  "css/ux-pro-v116.css?v=5","css/dark-calm-v117.css?v=733","css/perf-v122.css?v=2","css/sidebar-polish-v124.css?v=476",
  "css/progres-premium-v137.css?v=8","css/mobile-ux-v162.css?v=472","css/ux-polish-v178.css?v=1",
  "css/ux-unbelievable-v179.css?v=3","css/ux-beyond-v181.css?v=1","css/ux-labs-v182.css?v=2","css/ux-interactive-v189.css?v=11","css/craft-polish-v253.css?v=510","css/reading-calm-v259.css?v=8","css/features-v270.css?v=2","css/uiux-p0p1-v280.css?v=298","css/uiux-p2-v282.css?v=343","css/uiux-p3-v283.css?v=300","css/materi-pedagogi-v287.css?v=2","css/community-perf-v295.css?v=300","css/progres-pro-v296.css?v=2","css/lite-kentang-v300.css?v=733",
  "js/core/config.js?v=620","js/core/head-init.js","js/core/head-init-2.js","js/core/head-init-3.js?v=599",
  "js/modules/ui-ux-upgrade.js?v=503","js/modules/perf-and-pdf.js?v=728","js/modules/ux-plus.js?v=650",
  "js/modules/progres-and-extras.js?v=549","js/modules/hafalan-uret-svg.js?v=658","js/modules/tkp-materi-luas-674.js?v=394",
  "js/modules/arena-plus.js?v=728","js/modules/scratchpad-battle-sm2.js?v=530","js/modules/ux-pro-v116.js?v=544",
  "js/modules/ux-pro-v117.js?v=729","js/modules/ux-pro-v118.js?v=366","js/modules/battle-realtime-v118.js?v=625",
  "js/modules/user-feedback-v167.js?v=729","js/modules/ux-polish-v178.js?v=3","js/modules/ux-unbelievable-v179.js?v=509",
  "js/modules/ux-beyond-v181.js?v=603","js/modules/ux-labs-v182.js?v=279","js/modules/ux-tiu-twk-labs-v189.js?v=631",
  "js/modules/ux-tkp-mindmap-v189.js?v=279","js/modules/doa-belajar-v210.js?v=493","js/modules/math-frac-v221.js?v=696","js/modules/learning-science-v234.js?v=664","js/modules/announce-v236.js?v=366","js/modules/lab-tab-v238.js?v=683","js/modules/features-v270.js?v=728","js/modules/share-qr-v271.js?v=544","js/modules/uiux-p0p1-v280.js?v=714","js/modules/uiux-p2-v282.js?v=343","js/modules/uiux-p3-v283.js?v=366","js/modules/community-perf-v295.js?v=724",
  './js/modules/supabase-auth-v545.js?v=719',"js/modules/progres-pro-v296.js?v=730","js/data/drilling-bank-v307.js?v=372","js/data/drilling-hard-v313.js?v=410","js/data/bank-hots-v347.js?v=347","js/modules/materi-tools-v347.js?v=636","js/modules/stability-v348.js?v=689","js/modules/pwa-perf-v347.js?v=732","js/modules/drilling-mingguan-v300.js?v=664","js/modules/ui-tier1-v413.js?v=656","js/modules/ux-upgrade-v418.js?v=698","js/modules/bookmark-soal-v419.js?v=728","js/modules/survey-once-v426.js?v=671","js/modules/screentime-v452.js?v=490","js/modules/todo-progres-v454.js?v=454","js/modules/admin-secret-v384.js?v=634","js/modules/tkp-twk-coret-v388.js?v=538","js/data/glo-analogi-v392.js?v=397","js/modules/materi-p0-twk-v285.js?v=715","js/modules/materi-p0-tiu-v285.js?v=732","js/modules/materi-p0-tkp-v285.js?v=528","js/modules/materi-p1-twk-v286.js?v=715","js/modules/materi-p1-tiu-v286.js?v=715","js/modules/materi-p1-tkp-v286.js?v=715","js/modules/materi-pedagogi-v287.js?v=732","js/modules/materi-interaktif-v642.js?v=686","js/modules/twk-hots-exp-v643.js?v=675","js/modules/tiu-hots-exp-v643.js?v=706","js/modules/tkp-hots-exp-v643.js?v=643","js/modules/materi-hots-analitis-bela-v197.js?v=1","js/modules/materi-hots-tabel-tiu-v198.js?v=3","js/modules/super-hots-674-v200.js?v=3","js/modules/twk-penalaran-2026-v204.js?v=1","js/modules/twk-bank-a-v205.js?v=528","js/modules/twk-bank-b-v205.js?v=528","js/modules/tkp-bank50-a-v268.js?v=372","js/modules/tkp-bank50-b-v268.js?v=528","js/modules/tkp-bank50-c-v268.js?v=528","js/modules/twk-bank50-a-v270.js?v=528","js/modules/twk-bank50-b-v270.js?v=528","js/modules/tiu-bank50-a-v270.js?v=627","js/modules/tiu-bank50-b-v270.js?v=1","js/modules/twk-aktual-wapres-v207.js?v=528","js/modules/tiu-hots-6model-v208.js?v=1","js/modules/figural-hots-7model-v209.js?v=1","js/modules/figmatriks-bkn2026-v404.js?v=528","js/modules/twk-penalaran-hots-v405.js?v=408","js/modules/tiu-hots-2026-v418.js?v=418","js/modules/hots-update-v435.js?v=536","js/modules/tiu-stepbystep-v435.js?v=437","js/modules/ctabel-bank-13-v232.js?v=1","js/modules/perf-hub-v122.js?v=300","js/modules/sidebar-shortcuts-v124.js?v=3",
  "js/modules/onboarding-v128.js?v=456",
  "assets/fonts/font-252063af.woff2","assets/fonts/font-95441060.woff2",
  "assets/fonts/font-c6dc829b.woff2","assets/fonts/font-e175c1f2.woff2"
];

function fetchTimeout(req, opts, ms) {
  if (typeof AbortController === 'undefined') return fetch(req, opts);
  const ac = new AbortController();
  const t = setTimeout(() => { try { ac.abort(); } catch (_) {} }, ms);
  return fetch(req, Object.assign({}, opts, { signal: ac.signal })).finally(() => clearTimeout(t));
}

/* #70 + v376: Ultra-light Precache (hanya 5 file shell inti <120KB agar install SW <150ms,
   tidak pernah membanjiri koneksi HTTP/2 GitHub Pages atau bikin browser stuck saat pertama buka!
   Seluruh CSS/JS lainnya di-cache otomatis on-demand lewat fetch handler saat browser memuatnya.) */
self.addEventListener('install', e => {
  const shell = CORE.filter(u => /^(?:\.\/|index\.html|manifest\.json|css\/core\.css|js\/core\/config\.js)/.test(u));
  e.waitUntil(
    caches.open(V)
      .then(c => Promise.allSettled(shell.map(u => c.add(u).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

let warmingPromise = null;
function broadcast(msg) {
  return self.clients.matchAll({ includeUncontrolled: true, type: 'window' })
    .then(cs => cs.forEach(c => { try { c.postMessage(msg); } catch (_) {} }))
    .catch(() => {});
}

async function warmOffline(urls) {
  const seen = new Set();
  const list = [];
  const raw = ['./', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png'].concat(Array.isArray(urls) ? urls : CORE);
  for (let i = 0; i < raw.length; i++) {
    const u = raw[i];
    if (!u || typeof u !== 'string') continue;
    try {
      const abs = new URL(u, self.registration.scope);
      if (abs.origin !== location.origin || abs.pathname.endsWith('.mp3')) continue;
      const key = abs.href;
      if (seen.has(key)) continue;
      seen.add(key);
      list.push(key);
    } catch (_) {}
  }
  const total = list.length;
  let cached = 0;
  const missing = [];
  for (let i = 0; i < list.length; i++) {
    const hit = await caches.match(list[i]);
    if (hit) cached++;
    else missing.push(list[i]);
  }
  await broadcast({ type: 'OFFLINE_PROGRESS', cached, total, done: missing.length === 0 });
  if (!missing.length) return;

  const [vCache, dCache] = await Promise.all([caches.open(V), caches.open(DATA_CACHE)]);
  const BATCH = 3;
  for (let i = 0; i < missing.length; i += BATCH) {
    const slice = missing.slice(i, i + BATCH);
    await Promise.allSettled(slice.map(async href => {
      try {
        const res = await fetchTimeout(href, { credentials: 'same-origin' }, 20000);
        if (res && res.ok) {
          const p = new URL(href).pathname;
          await (IS_HEAVY_DATA.test(p) ? dCache : vCache).put(href, res.clone());
          cached++;
        }
      } catch (_) {}
    }));
    await broadcast({ type: 'OFFLINE_PROGRESS', cached, total, done: i + BATCH >= missing.length });
    if (i + BATCH < missing.length) await new Promise(r => setTimeout(r, 140));
  }
}

self.addEventListener('message', e => {
  const d = e && e.data;
  if (!d) return;
  if (d.type === 'SKIP_WAITING') { self.skipWaiting(); return; }
  if (d.type === 'WARM_OFFLINE') {
    if (!warmingPromise) {
      warmingPromise = warmOffline(d.urls).finally(() => { warmingPromise = null; });
    }
    if (e.waitUntil) e.waitUntil(warmingPromise);
  }
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== V && k !== DATA_CACHE).map(k => caches.delete(k))))
      .then(() => caches.open(DATA_CACHE).then(c => c.keys().then(reqs => {
        const byPath = new Map();
        reqs.forEach(req => {
          try {
            const u = new URL(req.url);
            const vMatch = /[?&]v=(\d+)/.exec(u.search);
            const ver = vMatch ? parseInt(vMatch[1], 10) : 0;
            const prev = byPath.get(u.pathname);
            if (!prev || ver >= prev.ver) {
              if (prev) c.delete(prev.req).catch(() => {});
              byPath.set(u.pathname, { ver, req });
            } else {
              c.delete(req).catch(() => {});
            }
          } catch (_) {}
        });
      })).catch(() => {}))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || r.headers.has('range')) return;
  const u = new URL(r.url);
  if (u.origin !== location.origin || u.pathname.endsWith('.mp3')) return;

  const isNav = r.mode === 'navigate' || u.pathname.endsWith('/') || u.pathname.endsWith('/index.html');

  /* 1. HTML Navigation: Instant cached fallback if offline, otherwise Network-First 3.5s timeout */
  if (isNav) {
    e.respondWith(
      (!self.navigator || self.navigator.onLine !== false)
        ? fetchTimeout(r, { cache: 'no-cache' }, 3500)
            .then(res => {
              if (res && res.ok) {
                const cp = res.clone();
                caches.open(V).then(c => c.put('index.html', cp)).catch(() => {});
              }
              return res;
            })
            .catch(() => caches.match(r).then(h => h || caches.match('index.html') || caches.match('./')))
        : caches.match(r).then(h => h || caches.match('index.html') || caches.match('./'))
    );
    return;
  }

  /* 2. Static Assets (JS/CSS/Fonts/Images): Cache-First + persistent DATA_CACHE for heavy Tryout/Font bundles */
  const targetCache = IS_HEAVY_DATA.test(u.pathname) ? DATA_CACHE : V;
  e.respondWith(
    caches.match(r).then(cached => {
      if (cached) {
        /* Refresh unversioned assets gently in background */
        if (!u.search) {
          fetchTimeout(r, { cache: 'no-cache' }, 12000)
            .then(res => { if (res && res.ok) caches.open(targetCache).then(c => c.put(r, res.clone())).catch(() => {}); })
            .catch(() => {});
        }
        return cached;
      }
      return fetchTimeout(r, {}, 20000).then(res => {
        if (res && res.ok) {
          const cp = res.clone();
          caches.open(targetCache).then(c => c.put(r, cp)).catch(() => {});
        }
        return res;
      }).catch(() => caches.match(r, { ignoreSearch: true }));
    })
  );
});
