(function(){var IMG="assets/images/img-6daaca77.webp",IMG21="assets/images/img-68ec4daa.webp",S=[{s:IMG21,a:"Contoh halaman PDF Jurus Kilat TKP: cheat sheet Profesionalisme",c:"Cheat sheet: ringkasan satu aspek"},{s:IMG,a:"Contoh halaman PDF Jurus Kilat TKP: stikman",c:"Lihat caranya: stikman salah vs benar"},{s:"assets/images/img-c3ec15ad.webp",a:"Contoh halaman PDF Jurus Kilat TIU: cover berisi 25 jurus, 10 jebakan, dan 56 soal latihan",c:"PDF TIU: 25 jurus, 10 jebakan, 56 soal latihan"}],ov,i=0,im,cp,dt,x0=null;
function show(n){i=(n+S.length)%S.length;im.src=S[i].s;im.alt=S[i].a;cp.textContent="Contoh halaman "+(i+1)+" dari "+S.length+" \u00b7 "+S[i].c;var d=dt.children;for(var k=0;k<d.length;k++)d[k].className=k===i?"on":""}
function open(){if(!ov){ov=document.createElement("div");ov.className="pv-ov";ov.hidden=true;ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");ov.setAttribute("aria-label","Preview PDF");
var dots="";for(var k=0;k<S.length;k++)dots+='<button type="button" aria-label="Halaman '+(k+1)+'"></button>';
ov.innerHTML='<div class="pv-in"><button type="button" class="pv-x" aria-label="Tutup">\u00d7</button><div class="pv-stage"><button type="button" class="pv-nv pv-pr" aria-label="Sebelumnya">\u2039</button><img alt=""><button type="button" class="pv-nv pv-nx" aria-label="Berikutnya">\u203a</button></div><p class="pv-cap"></p><div class="pv-dots">'+dots+'</div></div>';
im=ov.querySelector("img");cp=ov.querySelector(".pv-cap");dt=ov.querySelector(".pv-dots");
ov.addEventListener("click",function(e){var t=e.target;if(t===ov||t.closest(".pv-x"))return close();if(t.closest(".pv-pr"))return show(i-1);if(t.closest(".pv-nx"))return show(i+1);var d=t.closest(".pv-dots button");if(d)show([].indexOf.call(dt.children,d))});
ov.addEventListener("touchstart",function(e){x0=e.touches[0].clientX},{passive:true});
ov.addEventListener("touchend",function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>50)show(i+(dx<0?1:-1))});
document.body.appendChild(ov)}show(0);ov.hidden=false}
function close(){if(ov)ov.hidden=true}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".pv-btn");if(!b)return;e.preventDefault();e.stopPropagation();open()},true);
document.addEventListener("keydown",function(e){if(!ov||ov.hidden)return;if(e.key==="Escape")close();else if(e.key==="ArrowLeft")show(i-1);else if(e.key==="ArrowRight")show(i+1)})})();
