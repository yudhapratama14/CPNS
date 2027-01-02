/* #91-#94, #99: Unified Zero-Bug Verification Suite for Saku CPNS */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const cp = require("child_process");

let bad = 0;
const fail = (m) => { console.error("VERIFY FAIL:", m); bad++; };
const warn = (m) => { console.warn("VERIFY WARN:", m); };

function runStep(label, cmd) {
  console.log(`\n--- ${label} ---`);
  try {
    cp.execSync(cmd, { stdio: "inherit" });
  } catch (e) {
    fail(`${label} failed`);
  }
}

// 1. Run core CI & Smoke checks
runStep("CI Check", "node scripts/ci-check.js");
runStep("Smoke Check", "node scripts/smoke-check.js");

// 2. #93 Duplicate DOM ID check in index.html
console.log("\n--- #93 Duplicate DOM ID Check ---");
const html = fs.readFileSync("index.html", "utf8");
const idMap = new Map();
for (const m of html.matchAll(/\bid="([^"]+)"/g)) {
  const id = m[1];
  idMap.set(id, (idMap.get(id) || 0) + 1);
}
const dupIds = [...idMap.entries()].filter(([, n]) => n > 1);
if (dupIds.length) {
  dupIds.forEach(([id, n]) => fail(`Duplicate DOM id="${id}" (${n}x) in index.html`));
} else {
  console.log(`PASS: ${idMap.size} unique DOM IDs in index.html.`);
}

// 3. #92 Bundle Size Budget Check
console.log("\n--- #92 Bundle Size Budget Check ---");
function dirKB(d) {
  let bytes = 0, files = 0;
  for (const f of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, f.name);
    if (f.isDirectory()) { const sub = dirKB(p); bytes += sub.bytes; files += sub.files; }
    else { bytes += fs.statSync(p).size; files++; }
  }
  return { bytes, kb: Math.round(bytes / 1024), files };
}
const cssStat = dirKB("css");
const jsStat = dirKB("js");
const bodyHtml = html.slice(html.indexOf("<body"));
const blockingBody = (bodyHtml.match(/<script\s+src="[^"]+">/g) || []).length;
console.log(`CSS: ${cssStat.files} files (${cssStat.kb} KB) | JS: ${jsStat.files} files (${jsStat.kb} KB) | Blocking body scripts: ${blockingBody}`);
if (cssStat.kb > 1650) fail(`CSS total exceeds 1650 KB hard budget (${cssStat.kb} KB)`);
if (jsStat.kb > 10500) fail(`JS total exceeds 10500 KB hard budget (${jsStat.kb} KB)`);
if (blockingBody > 0) warn(`${blockingBody} render-blocking <script> found in <body>`);

// 4. #94 Orphan Asset Detector (report only, warn if new orphan appears)
console.log("\n--- #94 Orphan Asset Check ---");
const sw = fs.readFileSync("sw.js", "utf8");
const allRef = html + "\n" + sw;
const orphans = [];
for (const dir of ["css", "js/modules", "js/data"]) {
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir)) {
    if (!/\.(css|js)$/.test(f)) continue;
    const rel = `${dir}/${f}`;
    if (!allRef.includes(rel)) orphans.push(rel);
  }
}
if (orphans.length) console.log(`Note: ${orphans.length} lazy/unreferenced asset(s): ${orphans.slice(0, 6).join(", ")}`);
else console.log("PASS: 0 orphan CSS/JS assets.");

// 5. #99 Figural Monochrome Stress Test (20 seeds x 20 Qs = 400 Qs)
console.log("\n--- #99 Figural HOTS Stress Test ---");
if (fs.existsSync("js/data/drilling-bank-v307.js")) {
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync("js/data/drilling-bank-v307.js", "utf8"), ctx);
  let totalF = 0;
  for (let s = 3001; s <= 3020; s++) {
    const qs = ctx.window.SKD_DRILL_FIGURAL(s, 20);
    if (!Array.isArray(qs) || qs.length !== 20) fail(`Figural seed ${s}: expected 20 Qs`);
    qs.forEach((q, idx) => {
      totalF++;
      if (!Array.isArray(q.o) || q.o.length !== 5 || new Set(q.o).size !== 5) {
        fail(`Figural seed ${s}[${idx}] (${q.g}): invalid/duplicate options`);
      }
      if (typeof q.a !== "number" || q.a < 0 || q.a > 4) {
        fail(`Figural seed ${s}[${idx}] (${q.g}): bad answer index ${q.a}`);
      }
      if (/NaN|undefined|—/.test(q.q + q.e + q.o.join(""))) {
        fail(`Figural seed ${s}[${idx}] (${q.g}): bad token/em-dash`);
      }
    });
  }
  console.log(`PASS: ${totalF} Figural HOTS questions verified across 20 seeds.`);
}

if (bad) {
  console.error(`\nVERIFY FAILED with ${bad} error(s).`);
  process.exit(1);
}
console.log("\nALL VERIFY-ALL CHECKS PASSED (ZERO BUG)!");
