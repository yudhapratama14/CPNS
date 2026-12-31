/* #100: Automated Versioned Release Bumper for Saku CPNS
   Usage: node scripts/bump.js 347 [file1 file2 ...]
   If no files are passed, bumps any git-modified css/js files automatically. */
const fs = require("fs");
const cp = require("child_process");

const rawVer = process.argv[2] || "";
const verNum = String(rawVer).replace(/^v/i, "");
if (!/^\d+$/.test(verNum)) {
  console.error("Usage: node scripts/bump.js <versionNumber> [assetPaths...]");
  process.exit(1);
}

let targets = process.argv.slice(3).map(x => x.replace(/\\/g, "/"));
if (!targets.length) {
  try {
    const out = cp.execSync("git status --porcelain", { encoding: "utf8" });
    targets = out.split(/\r?\n/)
      .map(l => l.slice(3).trim().replace(/\\/g, "/"))
      .filter(f => /^(?:css|js)\/.+\.(?:css|js)$/.test(f));
  } catch (e) {}
}

for (const file of ["index.html", "sw.js"]) {
  let s = fs.readFileSync(file, "utf8");
  if (file === "sw.js") s = s.replace(/saku-cpns-v\d+/, "saku-cpns-v" + verNum);
  for (const t of targets) {
    const esc = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = new RegExp(esc + "(?:\\?v=\\d+)?(?=['\"])", "g");
    s = s.replace(re, t + "?v=" + verNum);
  }
  fs.writeFileSync(file, s, "utf8");
}

const commPath = "js/modules/community-perf-v295.js";
if (fs.existsSync(commPath)) {
  let c = fs.readFileSync(commPath, "utf8");
  c = c.replace(/var APP_VER = "v\d+/, 'var APP_VER = "v' + verNum);
  fs.writeFileSync(commPath, c, "utf8");
}

console.log(`Bumped Saku CPNS to v${verNum} (${targets.length} asset(s) version-synced).`);
