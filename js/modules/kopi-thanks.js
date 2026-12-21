/* === script#105 #kopi-thanks-js === */
(function(){try{var out=[],RE=/\.kopi-quote|\.kq-|\.kopi-wall|\.kw-stack|\.kw-sum|\.kw-go/;function rw(sel){return sel.split(",").map(function(x){x=x.trim();if(!RE.test(x)||x.indexOf("#kopiHome")<0)return null;return x.replace(/#kopiHome:not\(\.kopi-ok\)/g,"#kopiThanks").replace(/#kopiHome/g,"#kopiThanks")}).filter(Boolean).join(",")}function walk(rules,wrap){for(var i=0;i<rules.length;i++){var r=rules[i];if(r.type===1){var n=rw(r.selectorText);if(n)out.push(wrap(n+"{"+r.style.cssText+"}"))}else if(r.type===4){(function(m){walk(m.cssRules,function(t){return wrap("@media "+(m.conditionText||m.media.mediaText)+"{"+t+"}")})})(r)}}}for(var j=0;j<document.styleSheets.length;j++){var sh=document.styleSheets[j],rs;try{rs=sh.cssRules}catch(e){continue}walk(rs,function(t){return t})}if(out.length){var st=document.createElement("style");st.id="kopi-thanks-clone";st.textContent=out.join("\n");document.head.appendChild(st)}}catch(e){}})();
;

/* === script#106 #dbo-bawah-js === */
(function(){try{
var L=document.getElementById("lesson"),S=document.getElementById("dboBtn");
if(!L||!S)return;
function put(){
  if(L.hidden||!L.children.length)return;
  var w=L.querySelector(":scope > .dbo-end");
  if(w&&L.lastElementChild===w)return;
  if(!w){w=document.createElement("div");w.className="dbo-end";var b=S.cloneNode(true);b.removeAttribute("id");w.appendChild(b)}
  L.appendChild(w)
}
__LB.MO(put).observe(L,{childList:true,attributes:true,attributeFilter:["hidden"]});
put()
}catch(e){console.error(e)}})();
;

/* === script#107 #ko-fit-js === */

/* Lebarkan kartu bonus sampai tepi kiri isi kartu traktir (sejajar dengan ikon cangkir) */
(function(){var h=document.getElementById("kopiHome");if(!h)return;var raf=0;
function fit(){raf=0;var o=h.querySelector(".kopi-offer");if(!o)return;o.style.marginLeft="0px";var hr=h.getBoundingClientRect();if(!hr.width)return;var hs=getComputedStyle(h);var left=hr.left+(parseFloat(hs.borderLeftWidth)||0)+(parseFloat(hs.paddingLeft)||0);var d=o.getBoundingClientRect().left-left;o.style.marginLeft=d>1?(-d)+"px":"0px"}
function q(){if(!raf)raf=requestAnimationFrame(fit)}
q();addEventListener("resize",q);addEventListener("load",q);if(window.ResizeObserver)new ResizeObserver(q).observe(h)})();
;
