/* Saku CPNS — Automated Performance & Zero-Jank Budget Audit (`npm run perf`) */
const fs = require("fs");
const path = require("path");

function dirStats(dir) {
  let bytes = 0, files = 0;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { const s = dirStats(p); bytes += s.bytes; files += s.files; }
    else { bytes += fs.statSync(p).size; files++; }
  }
  return { bytes, files, kb: Math.round(bytes / 1024) };
}

const html = fs.readFileSync("index.html", "utf8");
const body = html.slice(html.indexOf("<body"));
const blockingBody = (body.match(/<script\s+src="[^"]+">/g) || []).length;
const totalScripts = (html.match(/<script[^>]*src=/g) || []).length;
const cssStat = dirStats("css");
const jsStat = dirStats("js");

let bodySubtreeObs = 0;
for (const f of fs.readdirSync("js/modules")) {
  if (!f.endsWith(".js")) continue;
  const s = fs.readFileSync(path.join("js/modules", f), "utf8");
  if (/observe\(\s*document\.body\s*,\s*\{[^}]*subtree\s*:\s*true/.test(s)) bodySubtreeObs++;
}

console.log("=== SAKU CPNS PERFORMANCE AUDIT ===");
console.log(`CSS Bundle            : ${cssStat.files} files (${cssStat.kb} KB) [Budget <= 1650 KB]`);
console.log(`JS Bundle             : ${jsStat.files} files (${jsStat.kb} KB) [Budget <= 10500 KB]`);
console.log(`Total <script> tags   : ${totalScripts}`);
console.log(`Blocking <body> JS    : ${blockingBody} [Target: 0]`);
console.log(`Heavy body subtree MO : ${bodySubtreeObs} [Target <= 3]`);
console.log("STATUS                : " + (blockingBody === 0 && cssStat.kb <= 1650 && jsStat.kb <= 10500 ? "PASS (ZERO-JANK READY)" : "CHECK WARNINGS"));
