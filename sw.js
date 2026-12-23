const V='saku-cpns-v54',CORE=["./","index.html","manifest.json","icon-192.png","icon-512.png","css/core.css","css/body.css?v=23","css/ui-upgrade.css?v=32","css/sidebar.css?v=12","css/ux-plus.css?v=1","js/core/config.js?v=34","js/core/head-init.js","js/core/head-init-2.js","js/core/head-init-3.js","js/modules/ui-ux-upgrade.js?v=24","js/modules/perf-and-pdf.js?v=1","js/modules/ux-plus.js?v=1","assets/fonts/font-252063af.woff2","assets/fonts/font-95441060.woff2","assets/fonts/font-c6dc829b.woff2","assets/fonts/font-e175c1f2.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||r.headers.has('range'))return;const u=new URL(r.url);
 if(u.origin!==location.origin)return; /* Apps Script (ranking) dan font eksternal tidak dicache */
 /* no-cache: selalu cek versi terbaru ke server (GitHub Pages menahan file ~10 menit di cache HTTP), cache SW hanya untuk offline */
 e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r).then(h=>h||caches.match('index.html'))))});
