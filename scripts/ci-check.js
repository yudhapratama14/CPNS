/* Automated CI Quality Checks for Saku CPNS */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

let bad = 0;
const fail = (msg) => { console.error("FAIL:", msg); bad++; };

function walk(d) {
  if (!fs.existsSync(d)) return [];
  return fs.readdirSync(d, { withFileTypes: true })
    .flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
}

// 1. JS syntax across js/ + sw.js
const jsFiles = [...walk("js").filter(x => x.endsWith(".js")), "sw.js"];
for (const f of jsFiles) {
  try { new vm.Script(fs.readFileSync(f, "utf8"), { filename: f }); }
  catch (e) { fail(`SYNTAX ${f}: ${e.message}`); }
}

// 2. Local asset refs in index.html & sw.js
const h = fs.readFileSync("index.html", "utf8");
for (const m of h.matchAll(/(?:src|href)="([^"#:]+?)(?:\?[^"]*)?"/g)) {
  const p = m[1];
  if (p.includes(" ") || p === "menu") continue;
  if (!fs.existsSync(p)) fail(`MISSING in index.html: ${p}`);
}
const sw = fs.readFileSync("sw.js", "utf8");
for (const m of sw.matchAll(/"([^"]+\.(?:js|css|png|woff2|json))(?:\?[^"]*)?"/g)) {
  if (!fs.existsSync(m[1])) fail(`MISSING in sw.js: ${m[1]}`);
}

// 3. No third-party bimbel mentions (Al Faiz / TemanASN / AyoCPNS / JadiASN)
const banned = /Al\s*-?\s*Faiz|TemanASN|AyoCPNS|JadiASN/i;
for (const f of jsFiles) {
  if (banned.test(fs.readFileSync(f, "utf8"))) {
    fail(`BANNED BRAND MENTION found in ${f}`);
  }
}

// 4. Anti-longest = correct check on HOTS 674 question banks
for (const qFile of ["js/modules/twk-tkp-hots-674.js", "js/modules/tiu-hots-674.js"]) {
  if (!fs.existsSync(qFile)) continue;
  const ctx = { QZ: {}, window: {}, console };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(qFile, "utf8"), ctx);
  let total = 0, longest = 0;
  for (const [id, list] of Object.entries(ctx.QZ)) {
    for (const it of list) {
      total++;
      if (!Array.isArray(it.o) || it.o.length !== 5) fail(`${qFile}[${id}]: != 5 options`);
      if (new Set(it.o).size !== 5) fail(`${qFile}[${id}]: duplicate options`);
      const lens = it.o.map(x => String(x).length);
      const maxL = Math.max(...lens);
      if (lens[it.a] === maxL && lens.filter(x => x === maxL).length === 1) longest++;
    }
  }
  const pct = total ? Math.round((100 * longest) / total) : 0;
  console.log(`HOTS check ${qFile}: ${total} Qs, strictly-longest=${longest}/${total} (${pct}%)`);
  if (total && pct > 35) fail(`${qFile}: too many longest=correct (${pct}% > 35%)`);
}

if (bad) process.exit(1);
console.log(`All CI checks passed (${jsFiles.length} JS files verified).`);
