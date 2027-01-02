/* ==========================================================================
   Saku CPNS — Pecahan Bertingkat Otomatis (v221 · Stacked Math Fractions)
   Mengubah teks pecahan datar seperti 1/2, 3/4, (1/x) + (1/y) di soal, opsi,
   dan pembahasan (Latihan Soal, Tryout, Progres Drill) menjadi pecahan
   bertingkat rapi dengan garis per horizontal (atas / garis / bawah).
   Aman: tidak menyentuh tanggal, nomor UU (20/2023), skor (422/550),
   satuan (km/jam, m/hari), URL, atau SVG.
   ========================================================================== */
(function () {
  "use strict";

  function injectStyle() {
    if (document.getElementById("skdFracStyle")) return;
    var s = document.createElement("style");
    s.id = "skdFracStyle";
    s.textContent =
      ".skd-frac{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;margin:0 .18em;line-height:1.08;font-size:.88em;font-weight:600;text-align:center}" +
      ".skd-frac .skd-frac{font-size:.92em;margin:.08em .1em}" +
      ".skd-frac>.fn{display:block;padding:0 .24em .12em!important;border:0!important;border-bottom:1.5px solid currentColor!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;min-width:1.1em}" +
      ".skd-frac>.fd{display:block;padding:.12em .24em 0!important;border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;min-width:1.1em}" +
      ".skd-ql-item{display:block;margin:6px 0 0 2px;padding-left:18px;text-indent:-18px;line-height:1.58}" +
      ".skd-ql-item>b{color:var(--pri,#102c52);margin-right:3px}" +
      "html[data-theme='dark'] .skd-ql-item>b{color:#93c5fd}" +
      ".skd-ql-ask{display:block;margin-top:10px;font-weight:600}";
    document.head.appendChild(s);
  }

  var SKIP_BEFORE = /(?:uu|pp|perpres|permen|permenpan|kepmen|tap|no\.?|nomor|tahun|tgl|tanggal|benar|salah|skor|aspek|tahap|rekor|poin|latihan|baca|paket|soal|urutan|halaman|hal\.?|bab|sila|pasal|bagian|sesi|total|terjawab|dari|target|nilai)\s*$/i;
  var FRAC_RE = /\(([^()]{2,42})\)\s*\/\s*\(([^()]{2,42})\)|\(([^()]{2,42})\)\s*\/\s*([0-9a-zA-Z⁰¹²³⁴⁵⁶⁷⁸⁹]+)|([0-9a-zA-Z⁰¹²³⁴⁵⁶⁷⁸⁹]+)\s*\/\s*\(([^()]{2,42})\)|\(([0-9]{1,5}|[a-zA-Z0-9⁰¹²³⁴⁵⁶⁷⁸⁹+\-]{1,6})\s*\/\s*([0-9]{1,5}|[a-zA-Z0-9⁰¹²³⁴⁵⁶⁷⁸⁹+\-]{1,6})\)|(?<![0-9A-Za-z\/,.])([1-9][0-9]{0,5}|[xyzabcnpqr])\s*\/\s*([1-9][0-9]{0,5}|[xyzabcnpqr])(?![0-9A-Za-z\/]|,\d)/g;

  function isMathExpr(s) {
    return /^[0-9a-zA-Z⁰¹²³⁴⁵⁶⁷⁸⁹√.,+\-−×·\s]+$/.test(s) && /[0-9xyzabcnpqrPQRXYZABC⁰¹²³⁴⁵⁶⁷⁸⁹√]/.test(s);
  }

  function isSafeFrac(num, den, fullStr, offset, isExpr) {
    // Jika ekspresi matematika berkurung (mis. (2028² - 2012²) / 1010), pastikan memang ekspresi math
    if (isExpr) {
      if (!isMathExpr(num) || !isMathExpr(den)) return false;
      if (/[a-zA-Z]{4,}/.test(num) || /[a-zA-Z]{4,}/.test(den)) return false; // cegah kalimat biasa "(X / IG)"
      return true;
    }
    // Jangan ubah 24/7, pembagi 0, atau tahun 4 digit (1900-2099) sebagai penyebut
    if (num === "24" && den === "7") return false;
    if (/^\d+$/.test(den) && (+den === 0 || (+den >= 1900 && +den <= 2099))) return false;
    if (/^\d+$/.test(num) && +num === 0) return false;
    // Jangan ubah rasio huruf tunggal yang bukan konteks matematika (mis. "A/B", "D/E", "B/C")
    if (/^[A-E]$/.test(num) && /^[A-E]$/.test(den)) return false;
    // Jangan ubah jika diawali kata UU, Pasal, Skor, Benar, Latihan, Baca, Bagian, Sesi, dll.
    var before = fullStr.slice(Math.max(0, offset - 20), offset);
    if (SKIP_BEFORE.test(before)) return false;
    // Jangan ubah jika diikuti tahun atau / lagi (tanggal)
    var after = fullStr.slice(offset, offset + 20);
    if (/^\d+\/\d+\/\d+/.test(after)) return false;
    // Jika keduanya huruf, pastikan huruf kecil variabel matematika (x, y, z, a, b, c, n, p, q, r)
    if (/^[a-zA-Z]+$/.test(num) && /^[a-zA-Z]+$/.test(den)) {
      if (!/^[xyzabcnpqr]$/.test(num) || !/^[xyzabcnpqr]$/.test(den)) return false;
    }
    return true;
  }

  function cleanMathText(s) {
    return s
      .replace(/([0-9)⁰¹²³⁴⁵⁶⁷⁸⁹])\s+-\s+([0-9(√])/g, "$1 − $2")
      .replace(/([0-9)⁰¹²³⁴⁵⁶⁷⁸⁹])\s+x\s+([0-9(√])/g, "$1 × $2");
  }

  function formatNode(root) {
    if (!root) return;
    var curTxt = root.textContent || "";
    if (root._skdFracDone && root._skdFracSig === curTxt) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        var v = node.nodeValue;
        if (!v || (v.indexOf("/") === -1 && v.indexOf(" - ") === -1 && v.indexOf(" x ") === -1)) return NodeFilter.FILTER_REJECT;
        var p = node.parentElement;
        if (!p) return NodeFilter.FILTER_REJECT;
        if (p.closest(".skd-frac, svg, code, pre, script, style, a, input, textarea, .qn, .qsc, .lt-dots, .rk-r")) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    var nodes = [];
    var n;
    while ((n = walker.nextNode())) nodes.push(n);

    nodes.forEach(function (textNode) {
      var orig = textNode.nodeValue;
      var txt = cleanMathText(orig);
      if (txt !== orig && txt.indexOf("/") === -1) {
        textNode.nodeValue = txt;
        return;
      }
      FRAC_RE.lastIndex = 0;
      var frag = null;
      var last = 0;
      var m;
      while ((m = FRAC_RE.exec(txt)) !== null) {
        var isExpr = !!(m[1] || m[3] || m[5]);
        var num = (m[1] || m[3] || m[5] || m[7] || m[9] || "").trim();
        var den = (m[2] || m[4] || m[6] || m[8] || m[10] || "").trim();
        if (!num || !den || !isSafeFrac(num, den, txt, m.index, isExpr)) continue;
        if (!frag) frag = document.createDocumentFragment();
        if (m.index > last) frag.appendChild(document.createTextNode(txt.slice(last, m.index)));
        var sp = document.createElement("span");
        sp.className = "skd-frac";
        sp.setAttribute("aria-label", num + " per " + den);
        sp.innerHTML = '<span class="fn">' + num + '</span><span class="fd">' + den + '</span>';
        frag.appendChild(sp);
        last = m.index + m[0].length;
      }
      if (frag) {
        if (last < txt.length) frag.appendChild(document.createTextNode(txt.slice(last)));
        textNode.parentNode.replaceChild(frag, textNode);
      } else if (txt !== orig) {
        textNode.nodeValue = txt;
      }
    });
    root._skdFracDone = true;
    root._skdFracSig = root.textContent || "";
  }

  var SEL = "#lesson .qt, #lesson .ot, #lesson .pk-detail, #lesson .coret .ln, #lesson .exp, #lesson .fb, #lesson .qfb, #lesson .skd-tiu-tip, #ar .qt, #ar .ot, #ar .ar-t, #ar .rev, #ar .ar-rev, #ar .ar-q, #ar .ar-exp, .skd-pre-fb, .tl-q, .tl-o, .tl-exp, #f5fb, .skd-dr-q, .skd-dr-txt, .skd-dr-fb p, .skd-dr-rbox-q, .skd-dr-rbox-e";
  var TIU_IDS = { verbal: 1, numerik: 1, figural: 1, silo: 1, induktif: 1, analitis: 1, hitung: 1, deret: 1, banding: 1, cerita: 1, ctabel: 1, figserial: 1, figanalogi: 1, figmatriks: 1 };
  var raf = 0;
  function isTiuLesson() {
    var les = document.getElementById("lesson");
    if (!les || les.hidden) return false;
    var id = (window.__les && window.__les.id) || les.dataset.id || "";
    if (TIU_IDS[id]) return true;
    var head = (les.textContent || "").slice(0, 160);
    return /TIU|Verbal|Numerik|Figural|Berhitung|Deret|Perbandingan|Soal Cerita|Silogisme|Induktif|Analitis/i.test(head);
  }
  /* Rapikan daftar bernomor 1. ... 2. ... 3. ... atau (1) ... (2) ... jadi urut ke bawah di soal */
  function formatNumberedQ(el) {
    if (!el) return;
    var curTxt = el.textContent || "";
    if (el._skdNumDone && el._skdNumSig === curTxt) return;
    if (el.querySelector("ol, ul, .skd-ql-item")) { el._skdNumDone = true; el._skdNumSig = curTxt; return; }
    var html = el.innerHTML;
    // Hanya format jika ada minimal 2 poin berurutan (1. & 2.) atau ((1) & (2))
    var hasDot = /(?:^|[:.\s>])1\.\s+[A-Z(]/.test(html) && /[\s>]2\.\s+[A-Z(]/.test(html);
    var hasPar = /(?:^|[:.\s>])\(1\)\s+[A-Z(]/.test(html) && /[\s>]\(2\)\s+[A-Z(]/.test(html);
    var hasCPar = /(?:^|[:.\s>])1\)\s+[A-Z(]/.test(html) && /[\s>]2\)\s+[A-Z(]/.test(html);
    var hasPrem = /(?:^|[\s>])(?:Premis|Pernyataan|Syarat|Fakta)\s*1\s*:/i.test(html) && /(?:Premis|Pernyataan|Syarat|Fakta)\s*2\s*:/i.test(html);
    var hasPQ = /\bP\s*=\s*[^<]{2,40}\s+Q\s*=\s*/.test(html) && !/<table/i.test(html);
    if (!hasDot && !hasPar && !hasCPar && !hasPrem && !hasPQ) { el._skdNumDone = true; el._skdNumSig = curTxt; return; }

    var out = html;
    if (hasPrem) {
      out = out.replace(/(?:^|\s+)((?:Premis|Pernyataan|Syarat|Fakta)\s*[1-6]\s*:)\s*/gi, function (_, lbl) {
        return '<span class="skd-ql-item" style="padding-left:0;text-indent:0"><b>' + lbl + '</b> ';
      });
      out = out.replace(/(<span class="skd-ql-item"[^>]*>[\s\S]*?)(?=<span class="skd-ql-item"|$)/g, function (seg) {
        return seg.replace(/(\.)\s+((?:Simpulan|Kesimpulan|Siapakah|Manakah|Berapakah|Apakah|Pernyataan|Berdasarkan)[^<]*)$/, '$1</span><span class="skd-ql-ask">$2</span>') + "</span>";
      });
      out = out.replace(/<\/span><\/span>/g, "</span>");
    } else if (hasDot) {
      // Pisah setiap item 1. 2. 3. 4. 5. 6. 7. jadi baris urut rapi (tetap pertahankan '>' penutup tag HTML!)
      out = out.replace(/([:.\s>])([1-7]\.)\s+(?=[A-Za-z(])/g, function (_, pre, num) {
        return (pre === ":" || pre === "." || pre === ">" ? pre : "") + '<span class="skd-ql-item"><b>' + num + '</b> ';
      });
      out = out.replace(/(<span class="skd-ql-item">[\s\S]*?)(?=<span class="skd-ql-item">|$)/g, function (seg) {
        return seg.replace(/(\.)\s+((?:Siapakah|Manakah|Berapakah|Apakah|Pernyataan|Strategi|Urutan|Kombinasi|Kesimpulan|Simpulan|Berdasarkan|Dari ketentuan|Jika demikian)[^<]*)$/, '$1</span><span class="skd-ql-ask">$2</span>') + (/<\/span>$/.test(seg) ? "" : "</span>");
      });
      out = out.replace(/<\/span><\/span>/g, "</span>");
    } else if (hasPar) {
      out = out.replace(/([:.\s>])(\([1-7]\))\s+(?=[A-Z(])/g, function (_, pre, num) {
        return (pre === ":" || pre === "." || pre === ">" ? pre : "") + '<span class="skd-ql-item"><b>' + num + '</b> ';
      });
      out = out.replace(/(<span class="skd-ql-item">[\s\S]*?)(?=<span class="skd-ql-item">|$)/g, function (seg) {
        return seg.replace(/(\.)\s+((?:Siapakah|Manakah|Berapakah|Apakah|Pernyataan|Strategi|Urutan|Kombinasi|Kesimpulan|Simpulan|Berdasarkan)[^<]*)$/, '$1</span><span class="skd-ql-ask">$2</span>') + "</span>";
      });
      out = out.replace(/<\/span><\/span>/g, "</span>");
    } else if (hasCPar) {
      out = out.replace(/([:.\s>])([1-7]\))\s+(?=[A-Z(])/g, function (_, pre, num) {
        return (pre === ":" || pre === "." || pre === ">" ? pre : "") + '<span class="skd-ql-item"><b>' + num + '</b> ';
      });
      out = out.replace(/(<span class="skd-ql-item">[\s\S]*?)(?=<span class="skd-ql-item">|$)/g, function (seg) {
        return seg.replace(/(\.)\s+((?:Siapakah|Manakah|Berapakah|Apakah|Pernyataan|Strategi|Urutan|Kombinasi|Kesimpulan|Simpulan|Berdasarkan)[^<]*)$/, '$1</span><span class="skd-ql-ask">$2</span>') + "</span>";
      });
      out = out.replace(/<\/span><\/span>/g, "</span>");
    } else if (hasPQ) {
      out = out.replace(/\s+(P\s*=\s*)/, '<br><b>$1</b>').replace(/\s+(Q\s*=\s*)/, '<br><b>$1</b>');
    }

    if (out !== html) {
      el.innerHTML = out;
      el._skdFracDone = false;
    }
    el._skdNumDone = true;
    el._skdNumSig = el.textContent || "";
  }

  function scan() {
    raf = 0;
    injectStyle();
    document.querySelectorAll("#lesson .qt, #ar .qt, #ar .ar-q, .tl-q").forEach(formatNumberedQ);
    document.querySelectorAll(SEL).forEach(formatNode);
    if (isTiuLesson()) {
      document.querySelectorAll("#lesson p, #lesson li, #lesson td, #lesson .kv span, #lesson .memo, #lesson .ex, #lesson .coret, #lesson .anx, #lesson .skd-inti60, #lesson .skd-i60-trick, #lesson .skd-tiu-tip").forEach(formatNode);
    }
  }
  function schedule() {
    if (!raf) raf = requestAnimationFrame(scan);
  }

  window.__skdFormatFracs = scan;
  window.addEventListener("skd-lesson-change", function () { setTimeout(schedule, 80); });
  document.addEventListener("click", function (ev) {
    if (ev.target && ev.target.closest && ev.target.closest("#lesson, #view-tryout, .tl-ov, #peta .lcard, .nav-btn")) {
      setTimeout(schedule, 90);
      setTimeout(schedule, 320);
    }
  }, true);

  function init() {
    schedule();
    ["lesson", "view-tryout"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) new MutationObserver(schedule).observe(el, { childList: true, attributes: true, attributeFilter: ["hidden"] });
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
