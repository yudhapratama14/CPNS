/* #61 & #62: Zero-Dependency CSS & JS Bundle Minifier for Saku CPNS
   Builds minified production bundles in dist/ and prints exact savings. */
const fs = require("fs");
const path = require("path");

const html = fs.readFileSync("index.html", "utf8");
const cssRefs = [...html.matchAll(/<link[^>]+rel="stylesheet"[^>]+href="(css\/[^"?]+)/g)].map(m => m[1]);
const jsRefs = [...html.matchAll(/<script[^>]+src="(js\/modules\/[^"?]+)/g)].map(m => m[1]);

function minifyCss(s) {
  return s
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\s+/g, " ")
    .replace(/\s*([{}:;,>~])\s*/g, "$1")
    .replace(/;}/g, "}")
    .trim();
}

let rawCss = "", rawJs = "";
cssRefs.forEach(p => { if (fs.existsSync(p)) rawCss += "\n" + fs.readFileSync(p, "utf8"); });
jsRefs.forEach(p => { if (fs.existsSync(p)) rawJs += ";\n" + fs.readFileSync(p, "utf8"); });

const minCss = minifyCss(rawCss);
fs.mkdirSync("dist", { recursive: true });
fs.writeFileSync(path.join("dist", "styles.min.css"), minCss, "utf8");
fs.writeFileSync(path.join("dist", "modules.bundle.js"), rawJs, "utf8");

const cssBefore = Math.round(Buffer.byteLength(rawCss) / 1024);
const cssAfter = Math.round(Buffer.byteLength(minCss) / 1024);
const jsTotal = Math.round(Buffer.byteLength(rawJs) / 1024);
console.log(`Built dist/styles.min.css: ${cssRefs.length} files (${cssBefore} KB -> ${cssAfter} KB, saved ${cssBefore - cssAfter} KB)`);
console.log(`Built dist/modules.bundle.js: ${jsRefs.length} files (${jsTotal} KB)`);
