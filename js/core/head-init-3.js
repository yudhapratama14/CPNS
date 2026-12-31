/* === script#6 #theme-init === */
(function(){try{var m=localStorage.getItem("saku-theme");if(m!=="dark"&&m!=="auto")m="light";var d=m==="dark"||m==="auto"&&window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches;var r=document.documentElement;r.setAttribute("data-theme",d?"dark":"light");r.setAttribute("data-theme-pref",m);var tc=document.querySelector('meta[name="theme-color"]');if(tc)tc.setAttribute("content",d?"#060914":"#102C52")}catch(e){}})();
;

/* === script#7 #fs-init (v501: skala merata 75%-135% sinkron --fs, --skd-fz, --qfs) === */
(function(){var K="skd-fs",L=[.75,.82,.9,1,1.1,1.22,1.35],R=document.documentElement;function nearest(v){if(isNaN(v))return 1;var b=1,bd=9;L.forEach(function(x){var d=Math.abs(x-v);if(d<bd){bd=d;b=x}});return b}function get(){try{var v=parseFloat(localStorage.getItem(K)||localStorage.getItem("skd-fz"));return isNaN(v)?1:nearest(v)}catch(e){return 1}}function apply(v){var s=String(v);R.style.setProperty("--fs",s);R.style.setProperty("--skd-fz",s);R.style.setProperty("--qfs",s);R.setAttribute("data-fs",s);R.setAttribute("data-fz-scaled",v===1?"0":"1")}window.__skdFs={levels:L,get:get,set:function(v){var nv=nearest(parseFloat(v));try{localStorage.setItem(K,String(nv));localStorage.setItem("skd-fz",String(nv))}catch(e){}apply(nv);window.__fsT=Date.now();try{window.dispatchEvent(new CustomEvent("skd-fs",{detail:nv}))}catch(e){}},step:function(d){var i=Math.max(0,Math.min(L.length-1,L.indexOf(get())+d));this.set(L[i]);return L[i]}};apply(get())})();
;

/* === script#8 #rm-init === */
(function(){var mq=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)");if(!mq)return;function fix(o){if(mq.matches&&o&&typeof o==="object"&&o.behavior==="smooth"){var c={};for(var k in o)c[k]=o[k];c.behavior="auto";return c}return o}["scrollTo","scroll","scrollBy"].forEach(function(n){var f=window[n];if(typeof f!=="function")return;window[n]=function(a){return typeof a==="object"&&a!==null?f.call(window,fix(a)):f.apply(window,arguments)}});["scrollIntoView","scrollTo","scroll","scrollBy"].forEach(function(n){var f=Element.prototype[n];if(typeof f!=="function")return;Element.prototype[n]=function(a){return typeof a==="object"&&a!==null?f.call(this,fix(a)):f.apply(this,arguments)}});var mo=null,t=0;function strip(){t=0;if(!mq.matches)return;document.querySelectorAll("svg animate,svg animateTransform,svg animateMotion,svg set").forEach(function(a){a.remove()})}function watch(){if(mo||!document.body)return;mo=new MutationObserver(function(){if(!t)t=setTimeout(strip,120)});mo.observe(document.body,{childList:true,subtree:true});strip()}function unwatch(){if(mo){mo.disconnect();mo=null}}function sync(){mq.matches?watch():unwatch()}if(mq.addEventListener)mq.addEventListener("change",sync);else if(mq.addListener)mq.addListener(sync);if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",sync);else sync()})();
;

/* === script#9 #lesson-bus-js === */
(function(){var RealMO=window.MutationObserver;if(!RealMO||window.__LB)return;var IDS={lesson:1,main:1,bpPanel:1},hubs={};
function hubOf(t){if(!t||t.nodeType!==1||!IDS[t.id])return null;var h=hubs[t.id]||(hubs[t.id]={host:null,io:null,subs:[]});return(!h.host||h.host===t)?h:null}
function union(h){var ch=false,at=false,dp=false,fl=[],nf=false;h.subs.forEach(function(s){var o=s.o;if(o.childList)ch=true;if(o.subtree)dp=true;if(o.attributes){at=true;if(o.attributeFilter){o.attributeFilter.forEach(function(a){if(fl.indexOf(a)<0)fl.push(a)})}else nf=true}});var r={childList:ch,subtree:dp};if(at){r.attributes=true;if(!nf)r.attributeFilter=fl}return r}
function match(h,s,r){var o=s.o;if(r.type==="childList"){if(!o.childList)return false}else if(r.type==="attributes"){if(!o.attributes)return false;if(o.attributeFilter&&o.attributeFilter.indexOf(r.attributeName)<0)return false}else return false;return !!o.subtree||r.target===h.host}
function key(o){return(o.childList?1:0)+""+(o.attributes?1:0)+(o.subtree?1:0)+(o.attributeFilter?o.attributeFilter.join(","):"*")}
function fire(h,rs){var cache={};h.subs.slice().forEach(function(s){if(h.subs.indexOf(s)<0)return;var k=key(s.o),f=cache[k];if(!f){f=cache[k]=rs.filter(function(r){return match(h,s,r)})}if(f.length){try{s.cb.call(s.api,f,s.api)}catch(e){try{console.error(e)}catch(_){}}}})}
function sched(h,rs){if(!h.q)h.q=[];for(var i=0;i<rs.length&&h.q.length<300;i++)h.q.push(rs[i]);if(h.t)return;var run=function(){h.t=0;var batch=h.q;h.q=[];if(batch&&batch.length)fire(h,batch)};h.t=window.requestAnimationFrame?requestAnimationFrame(run):setTimeout(run,16)}
function sync(h){if(!h.host)return;if(!h.subs.length){if(h.io){h.io.disconnect();h.io=null}return}if(!h.io)h.io=new RealMO(function(rs){sched(h,rs)});h.io.observe(h.host,union(h))}
function MO(cb){var real=null,mine=null,mh=null;var api={observe:function(t,o){o=o||{};var h=hubOf(t);if(h){h.host=t;if(mine)mh.subs.splice(mh.subs.indexOf(mine),1);mine={cb:cb,o:o,api:api};mh=h;h.subs.push(mine);sync(h)}else{real=real||new RealMO(cb);real.observe(t,o)}},disconnect:function(){if(mine){mh.subs.splice(mh.subs.indexOf(mine),1);mine=null;sync(mh)}if(real)real.disconnect()},takeRecords:function(){return real?real.takeRecords():[]}};return api}
window.__LB={MO:MO,count:function(id){var h=hubs[id];return h?h.subs.length:0}}})();
;

/* === script#10 #materi-ux3-js === */
(function(){var KEY="mat-read",R={};try{R=JSON.parse(localStorage.getItem(KEY)||"{}")||{}}catch(e){}var save=function(){try{localStorage.setItem(KEY,JSON.stringify(R))}catch(e){}};var L=function(){return document.getElementById("lesson")};var title=function(){var l=L(),h=l&&l.querySelector("h1,h2");return h?h.textContent.trim().slice(0,60):"materi"};var kk=function(d){var s=d.querySelector("summary");return title()+"|"+(s?s.textContent.trim().slice(0,60):"")};var visible=function(){var l=L();if(!l)return[];var g=l.querySelector(".sgrp:not([hidden])");return[].slice.call((g||l).querySelectorAll("details.mc"))};function info(){var bar=document.getElementById("mxBar");if(!bar)return;var v=visible(),w=0;v.forEach(function(d){w+=(d.textContent||"").split(/\s+/).length});var m=Math.max(1,Math.round(w/180)),n=v.filter(function(d){return d.classList.contains("is-read")}).length;var t=bar.querySelector(".mx-i");if(t)t.textContent=n+"/"+v.length+" bagian dibaca · ±"+m+" mnt";var bt=bar.querySelector("button");if(bt){var allOpen=v.length&&v.every(function(d){return d.open});bt.textContent=allOpen?"Tutup semua":"Buka semua";bt.dataset.a=allOpen?"close":"open"}}function enhance(){var l=L();if(!l||l.hidden)return;var all=l.querySelectorAll("details.mc");all.forEach(function(d){if(R[kk(d)])d.classList.add("is-read")});var old=document.getElementById("mxBar");if(all.length<3){if(old)old.remove();return}if(!old){var bar=document.createElement("div");bar.id="mxBar";bar.className="mx-bar";bar.innerHTML='<span class="mx-i"></span><span class="mx-b"><button type="button" data-a="open">Buka semua</button></span>';var anchor=l.querySelector(".sbt");if(anchor)anchor.insertAdjacentElement("afterend",bar);else{var f=all[0];f.parentNode.insertBefore(bar,f)}bar.addEventListener("click",function(e){var b=e.target.closest("button[data-a]");if(!b)return;var v=visible();var o=!(v.length&&v.every(function(d){return d.open}));v.forEach(function(d){d.open=o;if(o){d.classList.add("is-read");R[kk(d)]=1}});if(o)save();info();setTimeout(info,30)})}info()}var tmr,t0=0;var mo=__LB.MO(function(){t0=Date.now();clearTimeout(tmr);tmr=setTimeout(enhance,60)});var boot=function(){var l=L();if(l){mo.observe(l,{childList:true});enhance()}};if(document.readyState!=="loading")boot();else document.addEventListener("DOMContentLoaded",boot);document.addEventListener("toggle",function(e){var d=e.target;if(!d||!d.matches||!d.matches("#lesson details.mc"))return;if(Date.now()-t0<700){info();return}if(d.open){d.classList.add("is-read");R[kk(d)]=1;save()}info()},true);document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest(".sbt button")){setTimeout(info,0);setTimeout(info,60)}})})();
;

/* === script#11 === */
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".sbt button");if(!b)return;setTimeout(function(){try{var bar=b.closest(".sbt");if(bar&&bar.scrollWidth>bar.clientWidth){bar.scrollTo({left:Math.max(0,b.offsetLeft-(bar.clientWidth-b.offsetWidth)/2),behavior:"auto"})}}catch(x){}},30)});
;

/* === script#12 #kp-v3-js === */
(function(){
function rapih(ov){
  var isi=ov.querySelector("#kp-isi");if(!isi||isi.querySelector(".kp-claim"))return;
  var pc=isi.querySelector(".kp-pdfcek");if(!pc)return;
  var pro=isi.querySelector(".kp-pdfpromo"),hero=isi.querySelector(".kp-hero p");
  if(hero)hero.textContent="Materi dan soal gratis. Kalau kepake, traktir kopi biar gw terus nambah soal baru.";
  if(pro&&!isi.querySelector(".kp-nom3")){
    var t=document.createElement("div");t.className="kp-nom3";
    t.innerHTML='<span class="kt-h">Nominal bebas, nama lu tetap tampil di daftar</span><div class="kt-r"><i>Rp20rb = PDF TKP</i><i>Rp25rb = TKP + TIU</i><i style="grid-column:1/-1">Rp30rb = TKP + TIU + TWK</i><i class="kt-lead" style="grid-column:1/-1"><span class="kl-top"><span class="kl-cr">♛</span><b class="kl-pr">Rp50rb</b></span><span class="kl-in">= TKP + TIU + TWK</span><span class="kl-tag">+ Gelar The Leader</span></i></div>';
    pro.insertAdjacentElement("beforebegin",t)}
  var d=document.createElement("details");d.className="kp-claim";
  var sdh=false;try{sdh=localStorage.getItem("kopi-done")==="1"||!!localStorage.getItem("kopi-kode")}catch(_){}
  d.open=sdh;
  var sm=document.createElement("summary");sm.textContent="Udah pernah traktir? Ambil PDF-ku";
  var inn=document.createElement("div");inn.className="kp-claim-in";
  var kb=isi.querySelector(".kp-kodebox"),pm=isi.querySelector(".kp-pdfmsg");
  [kb,pc,pm].forEach(function(x){if(x)inn.appendChild(x)});
  d.appendChild(sm);d.appendChild(inn);
  (pro||isi).appendChild(d);
}
function pasang(){
  var ov=document.querySelector(".kp-ov");if(!ov)return setTimeout(pasang,300);
  new MutationObserver(function(){if(ov.classList.contains("is-open"))rapih(ov)}).observe(ov,{attributes:true,attributeFilter:["class"]});
  if(ov.classList.contains("is-open"))rapih(ov);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",pasang);else pasang();
})();
;

/* === script#13 #kx-js === */
(function(){
var M=['Hihi, geli! 😆','Eh eh, jangan dicolek terus 😳','Mmm, wangi kopi~ ☕','Lu baik banget, makasih ya 🥹','Gw haus nih... traktir kopi dong? ☕'],
F=['♥','✨','☕','♥'],MO={w:'M22.1 33.3a1.4 1.9 0 1 0 2.8 0a1.4 1.9 0 1 0-2.8 0z',l:'M19.4 33q4.1 6.6 8.2 0z'},
n=0,tm,tn,raf,closed=false,look={x:0,y:0};
function ss(){return [].slice.call(document.querySelectorAll('.kopi-ic svg'))}
function draw(s){var g=s.querySelector('.kc-eyes');if(!g)return;g.style.transformBox='fill-box';g.style.transformOrigin='50% 50%';g.style.transition='transform .12s';g.style.transform='translate('+look.x+'px,'+look.y+'px) scaleY('+(closed?.12:1)+')'}
function mouth(s,d){var p=s.querySelector('path[fill="#E8606E"]');if(!p)return;if(!p.dataset.d)p.dataset.d=p.getAttribute('d');p.setAttribute('d',d||p.dataset.d)}
function heart(c){var h=document.createElement('i');h.className='kx-h';h.textContent=F[Math.random()*4|0];h.style.setProperty('--x',(Math.random()*60-30|0)+'px');h.style.setProperty('--r',(Math.random()*50-25|0)+'deg');h.style.animationDelay=(Math.random()*.25)+'s';c.appendChild(h);setTimeout(function(){h.remove()},1500)}
function react(c,i){var s=c.querySelector('svg');if(!s)return;var k=i-1,b=c.querySelector('.kx-b');
c.classList.add('kx-on');
if(!b){b=document.createElement('span');b.className='kx-b';c.appendChild(b)}
b.textContent=M[k];b.classList.remove('kx-show');void b.offsetWidth;b.classList.add('kx-show');
s.classList.remove('kx-a');void s.getBoundingClientRect();s.classList.add('kx-a');
mouth(s,(k===0||k===3)?MO.l:k===1?MO.w:null);
closed=(k===2||k===3);draw(s);
for(var j=0;j<(k===4?10:6);j++)heart(c);
clearTimeout(tm);tm=setTimeout(function(){c.classList.remove('kx-on');s.classList.remove('kx-a');mouth(s,null);closed=false;draw(s)},2300)}
document.addEventListener('click',function(e){var c=e.target.closest&&e.target.closest('.kopi-ic');if(!c)return;
n++;clearTimeout(tn);tn=setTimeout(function(){n=0},8000);
if(n>5){n=0;return}
e.stopPropagation();e.preventDefault();react(c,n)},true);
})();
;

/* === script#14 #kx-skin === */
(function(){
var K='#1E293B',S=''
+'<g class="kp-st kp-st1" fill="none" stroke="#92400E" stroke-width="1.9" stroke-linecap="round"><path d="M16.5 14.5c-1.4-2.2 1.4-3.6 0-6"/></g>'
+'<g class="kp-st kp-st2" fill="none" stroke="#B45309" stroke-width="2.1" stroke-linecap="round"><path d="M23 13.5c-1.6-2.5 1.6-4 0-6.8"/></g>'
+'<g class="kp-st kp-st3" fill="none" stroke="#92400E" stroke-width="1.9" stroke-linecap="round"><path d="M29.5 14.5c-1.4-2.2 1.4-3.6 0-6"/></g>'
+'<ellipse cx="23" cy="40.8" rx="16.5" ry="3.2" fill="#FDE68A" stroke="'+K+'" stroke-width="2"/>'
+'<ellipse cx="23" cy="40.2" rx="11.5" ry="1.6" fill="#F59E0B" opacity=".28"/>'
+'<path d="M35.5 22.8h2.6a4.7 4.7 0 0 1 0 9.4h-3.6" fill="none" stroke="'+K+'" stroke-width="2.3" stroke-linecap="round"/>'
+'<path d="M9.5 19.2h27v9.8c0 6.8-5.6 11.2-13.5 11.2S9.5 35.8 9.5 29z" fill="#FFFFFF" stroke="'+K+'" stroke-width="2.2" stroke-linejoin="round"/>'
+'<path d="M27.5 20.4h7.8v8.4c0 5.4-3.6 9-9.2 10 3.2-1.8 4.4-5.2 4.4-9.8v-8.6z" fill="#F5E6D3" opacity=".75"/>'
+'<path d="M13 24.2v5.4" fill="none" stroke="#FDE68A" stroke-width="2.3" stroke-linecap="round" opacity=".9"/>'
+'<ellipse cx="23" cy="19.2" rx="13.5" ry="3.6" fill="#7C3F1D" stroke="'+K+'" stroke-width="2"/>'
+'<ellipse cx="23" cy="19.4" rx="11" ry="2.2" fill="#B4693A" opacity=".55"/>'
+'<path d="M23 20.7c-2.2-1.1-2.8-2.4-1.6-3.1.7-.4 1.4 0 1.6.6.2-.6.9-1 1.6-.6 1.2.7.6 2-1.6 3.1z" fill="#FFF7ED"/>'
+'<g class="kc-eyes"><ellipse cx="17.8" cy="29" rx="2.1" ry="2.5" fill="'+K+'"/><ellipse cx="28.2" cy="29" rx="2.1" ry="2.5" fill="'+K+'"/><circle cx="18.5" cy="28" r=".75" fill="#FFFFFF"/><circle cx="28.9" cy="28" r=".75" fill="#FFFFFF"/></g>'
+'<ellipse cx="14.2" cy="32.4" rx="2" ry="1.2" fill="#FDA4AF" opacity=".62"/><ellipse cx="31.8" cy="32.4" rx="2" ry="1.2" fill="#FDA4AF" opacity=".62"/>'
+'<path d="M20.6 32.8q2.4 3.1 4.8 0z" fill="#E8606E" stroke="'+K+'" stroke-width="1.4" stroke-linejoin="round"/>';
function skin(){document.querySelectorAll('.kopi-ic svg:not([data-kx])').forEach(function(s){s.setAttribute('data-kx','1');s.innerHTML=S})}
var q;function go(){if(q)return;q=requestAnimationFrame(function(){q=0;skin()})}
function init(){skin();setTimeout(skin,800)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
;

/* === script#15 #mk-bubble-stabil === */

(function(){
function init(){
  var bubble=document.querySelector(".mk-bubble"),txt=document.getElementById("mkBubbleText"),orig=window.__mkSay;
  if(!bubble||!txt||typeof orig!=="function"||orig.__stabil)return;
  var texts=[],reserved=false;
  try{
    var s=document.getElementById("tg5-js").textContent,re=/\["((?:[^"\\]|\\.)*)","[a-z]+"\]/g,m;
    while((m=re.exec(s)))texts.push(JSON.parse('"'+m[1]+'"'));
  }catch(e){}
  function measure(list){
    var w=bubble.getBoundingClientRect().width;if(!w)return 0;
    var host=bubble.parentNode,max=0,c=bubble.cloneNode(true);
    c.removeAttribute("id");
    c.style.cssText+=";position:absolute;left:-9999px;top:0;visibility:hidden;pointer-events:none;animation:none;min-height:0;max-width:none;width:"+w+"px";
    var ct=c.querySelector("#mkBubbleText");if(ct)ct.removeAttribute("id");
    host.appendChild(c);
    list.forEach(function(x){(ct||c).textContent=x;var h=c.getBoundingClientRect().height;if(h>max)max=h});
    host.removeChild(c);
    return Math.ceil(max);
  }
  function reserve(list){var h=measure(list);if(h)bubble.style.minHeight=h+"px"}
  window.__mkSay=function(t){
    try{
      if(window.__mkHold&&texts.length){
        if(!reserved){reserved=true;reserve(texts)}
      }else if(typeof t==="string"){
        var h=measure([t]),cur=parseFloat(bubble.style.minHeight)||0;
        if(h>cur)bubble.style.minHeight=h+"px";
      }
    }catch(e){}
    return orig.apply(this,arguments);
  };
  window.__mkSay.__stabil=1;
  var rt;
  addEventListener("resize",function(){clearTimeout(rt);rt=setTimeout(function(){if(reserved){bubble.style.minHeight="";reserve(texts)}},200)});
}
if(document.readyState==="complete")init();else addEventListener("load",init);
})();
;
