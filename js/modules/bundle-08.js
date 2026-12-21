/* === script#102 #alur-js === */
(function(){try{if(typeof LESSONS==="undefined"||typeof stat!=="function")return;
var PD=function(){try{return typeof window.__pdKode==="function"&&!!window.__pdKode()}catch(e){return false}};var ST=function(l){if(!PD())return[0,0];try{var r=stat(l);return[r[0],r[1]]}catch(e){return[0,0]}};
var tun=function(s){return s[1]>0&&s[0]/s[1]>=0.8};
var vis=function(){return LESSONS.filter(function(l){return!l.hid})};
var lastId=function(){try{return localStorage.getItem("last-lesson")}catch(e){return null}};
var nextOf=function(){var a=vis();if(!PD())return a[0];var li=lastId(),l=li&&a.filter(function(x){return x.id===li})[0];if(l&&!tun(ST(l)))return l;return a.filter(function(x){return!tun(ST(x))})[0]||a[0]};
function renderMap(){var d=document.getElementById("petaMap");if(!d)return;var all=vis(),done=all.filter(function(l){return tun(ST(l))}).length,n=nextOf(),sn=ST(n);
var C={twk:"var(--twk,#35A7A9)",tiu:"var(--tiu,#F8B461)",tkp:"var(--tkp,#8B6FD6)"};
var h='<h2>Peta belajar Kepmen PANRB 674/2026</h2><p class="pm-sub">110 soal, 100 menit. Ambang 65, 80, 166 (kumulatif 311).</p>';
h+='<button type="button" class="pm-go" data-id="'+n.id+'"><span><small>'+(sn[0]?"Lanjutkan belajar · "+sn[0]+"/"+sn[1]+" soal paham":"Mulai dari sini")+'</small>'+n.t+'</span><span aria-hidden="true">&rsaquo;</span></button>';
if(PD())h+='<p class="pm-ov">'+done+' dari '+all.length+' bab tuntas (80% soal latihan ditandai paham).</p>';
GROUPS.forEach(function(g){var ls=all.filter(function(l){return l.g===g.k});if(!ls.length)return;h+='<div class="pm-g" style="--c:'+C[g.k]+'"><div class="pm-gh"><div><i></i>'+g.n+' · '+g.s+'</div><span>'+g.i+'</span></div><div class="pm-c">'+ls.map(function(l){var s=ST(l),p=s[1]?Math.round(s[0]/s[1]*100):0;return'<button type="button" data-id="'+l.id+'" class="'+(tun(s)?"done":"")+'" style="--p:'+p+'%">'+l.t+(s[1]?"<em>"+s[0]+"/"+s[1]+"</em>":"")+"</button>"}).join("")+"</div></div>"});
d.innerHTML=h}
var P=document.getElementById("peta");
if(P)new MutationObserver(function(){if(!P.hidden)renderMap()}).observe(P,{attributes:true,attributeFilter:["hidden"]});
renderMap()}catch(e){console.error(e)}})();
;

/* === script#103 #ux-final-v7-js === */
(function(){try{var R=document.documentElement;var PD=function(){try{return typeof window.__pdKode==="function"&&!!window.__pdKode()}catch(e){return false}};
var mark=function(){R.classList.toggle("free-user",!PD())};mark();
var P=document.getElementById("peta");if(P&&!document.getElementById("promoEnd")){var w=document.createElement("div");w.id="promoEnd";var t=[].slice.call(P.querySelectorAll(".card")).filter(function(c){return/Target 450/.test(c.textContent)})[0];
["#kopiHome","#kopiThanks","a.bk-line"].forEach(function(s){var e=P.querySelector(s);if(e)w.appendChild(e)});
if(w.children.length){var mk=P.querySelector(".mk-row");if(mk&&mk.parentNode)mk.parentNode.insertBefore(w,mk.nextSibling);else if(t&&t.parentNode)t.parentNode.insertBefore(w,t.nextSibling);else P.appendChild(w)}}
var autoMin=function(){if(innerWidth>=900)return;var m=document.querySelector(".mkm"),L=document.getElementById("lesson");if(!m||!L||L.hidden)return;try{if(sessionStorage.getItem("mkm-auto"))return;sessionStorage.setItem("mkm-auto","1")}catch(e){return}var b=m.querySelector(".mkm-min");if(b)b.click()};
document.addEventListener("click",function(){setTimeout(function(){mark();autoMin()},600)},true)}catch(e){console.error(e)}})();
;
