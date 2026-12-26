/* Automated Pre-Push Smoke & Sync Check (#84) for Saku CPNS */
const fs = require("fs");
let bad = 0;
const fail = (m) => { console.error("SMOKE FAIL:", m); bad++; };

const html = fs.readFileSync("index.html", "utf8");
const sw = fs.readFileSync("sw.js", "utf8");

// 1. Check basic Lighthouse/SEO/PWA meta in index.html
if (!/<html[^>]+lang="id"/i.test(html)) fail('Missing lang="id" on <html>');
if (!/name="description"/i.test(html)) fail('Missing meta description');
if (!/rel="manifest"/i.test(html)) fail('Missing PWA manifest link');

// 2. Check every versioned CSS/JS in sw.js CORE matches exact ?v= in index.html
const swAssets = [...sw.matchAll(/"((?:css|js)\/[^"]+\?v=[^"]+)"/g)].map(m => m[1]);
for (const asset of swAssets) {
  if (!html.includes(asset)) {
    // Allow lazy-loaded arena assets not in index.html static tags
    if (!/arena|paket-/.test(asset)) {
      fail(`SW precache mismatch (not in index.html): ${asset}`);
    }
  }
}

// 3. Check sw.js cache version format
const vMatch = sw.match(/const V = '(saku-cpns-v\d+)';/);
if (!vMatch) fail("Invalid SW cache version format");

if (bad) process.exit(1);
console.log(`Smoke check PASSED (${vMatch[1]}, ${swAssets.length} versioned SW assets synced with index.html).`);
