/* === script#160 #ux-max-js === */
(function(){var t,r=document.documentElement,bar=document.getElementById("uxProg"),tk=false;function prog(){tk=false;if(!bar)return;var h=r.scrollHeight-innerHeight;bar.style.transform="scaleX("+(h>0?Math.min(1,scrollY/h):0)+")"}addEventListener("scroll",function(){r.classList.add("ux-scroll");clearTimeout(t);t=setTimeout(function(){r.classList.remove("ux-scroll")},700);if(!tk){tk=true;requestAnimationFrame(prog)}},{passive:true});document.addEventListener("click",function(e){var o=e.target.closest&&e.target.closest(".qz .opt");if(!o||innerWidth>899)return;setTimeout(function(){try{o.scrollIntoView({block:"center",behavior:"smooth"})}catch(x){}},120)})})();
;

/* === script#161 #shx-js === */
(function(){
/* ===== Poster renderer: murni canvas 2D, tanpa dependensi ===== */
var SHX_C={navy:"#102C52",deep:"#0A1F3D",ink:"#14161C",cream:"#FBF5E6",org:"#E69725",amb:"#F8B461",teal:"#35A7A9",vio:"#A58BD6",ok:"#147B54",okBg:"#E3F6EE",line:"#E3E6EB",soft:"#4A5058",mut:"#AEBBDA"};

function shxRR(x,a,b,w,h,r){r=Math.min(r,w/2,h/2);x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+r,b,r);x.closePath()}

/* pecah teks jadi baris sesuai lebar; baris terakhir diberi elipsis bila kepanjangan */
function shxWrap(x,text,maxW,maxLines){
  var words=String(text).replace(/\s+/g," ").trim().split(" "),lines=[],cur="",i;
  for(i=0;i<words.length;i++){
    var t=cur?cur+" "+words[i]:words[i];
    if(x.measureText(t).width<=maxW||!cur){cur=t}else{lines.push(cur);cur=words[i]}
  }
  if(cur)lines.push(cur);
  if(maxLines&&lines.length>maxLines){
    lines=lines.slice(0,maxLines);var l=lines[maxLines-1];
    while(l.length>1&&x.measureText(l+"…").width>maxW)l=l.slice(0,-1);
    lines[maxLines-1]=l.replace(/[\s.,;:]+$/,"")+"…";
  }
  /* satu kata yang lebih lebar dari kotak: potong keras */
  return lines.map(function(s){if(x.measureText(s).width<=maxW)return s;while(s.length>1&&x.measureText(s+"…").width>maxW)s=s.slice(0,-1);return s+"…"});
}

function shxSticker(x,cx,cy,w,h,rot,fill,txt,font,size,tc){
  x.save();x.translate(cx,cy);x.rotate(rot*Math.PI/180);
  x.fillStyle=SHX_C.ink;shxRR(x,-w/2+6,-h/2+7,w,h,h/2);x.fill();
  x.fillStyle=fill;shxRR(x,-w/2,-h/2,w,h,h/2);x.fill();
  x.lineWidth=4;x.strokeStyle=SHX_C.ink;x.stroke();
  x.fillStyle=tc||SHX_C.ink;x.font="800 "+size+"px "+font;x.textAlign="center";x.textBaseline="middle";x.fillText(txt,0,2);
  x.restore();x.textAlign="left";x.textBaseline="alphabetic";
}

/* stickman: kepala, badan, kaki, satu tangan menunjuk gambar, gelembung tanya */
function shxStick(x,cx,gy,k,C){
  x.save();x.strokeStyle=C.ink;x.fillStyle="#fff";x.lineWidth=6*k;x.lineCap="round";x.lineJoin="round";
  var hy=gy-128*k,nk=gy-108*k,hp=gy-56*k;
  x.beginPath();x.arc(cx,hy,19*k,0,6.283);x.fill();x.stroke();
  x.fillStyle=C.ink;x.beginPath();x.arc(cx-6*k,hy-2*k,2.6*k,0,6.283);x.arc(cx+7*k,hy-2*k,2.6*k,0,6.283);x.fill();
  x.beginPath();x.arc(cx,hy+4*k,6*k,.2,2.9);x.stroke();
  x.beginPath();x.moveTo(cx,nk);x.lineTo(cx,hp);x.stroke();                                   /* badan */
  x.beginPath();x.moveTo(cx,nk+10*k);x.lineTo(cx-34*k,hp-8*k);x.stroke();                      /* tangan kiri */
  x.beginPath();x.moveTo(cx,nk+10*k);x.lineTo(cx+40*k,nk-14*k);x.lineTo(cx+62*k,nk-30*k);x.stroke(); /* tangan menunjuk */
  x.beginPath();x.moveTo(cx,hp);x.lineTo(cx-22*k,gy);x.moveTo(cx,hp);x.lineTo(cx+22*k,gy);x.stroke(); /* kaki */
  x.fillStyle=C.org;x.beginPath();x.arc(cx+34*k,hy-34*k,15*k,0,6.283);x.fill();x.lineWidth=3*k;x.stroke();
  x.fillStyle=C.ink;x.font="800 "+Math.round(20*k)+"px sans-serif";x.textAlign="center";x.textBaseline="middle";x.fillText("?",cx+34*k,hy-33*k);
  x.restore();x.textAlign="left";x.textBaseline="alphabetic";
}

/*
 o = {font, logo(Image|null), url, soalText, tag, sample:{t,k,an,svg}}
*/
function drawPoster(x,W,H,o){
  var C=SHX_C,F=o.font,s=o.sample,i;
  /* --- latar --- */
  var g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,C.navy);g.addColorStop(1,C.deep);x.fillStyle=g;x.fillRect(0,0,W,H);
  x.save();x.globalAlpha=.07;x.fillStyle="#fff";
  for(var gy=34;gy<H;gy+=48)for(var gx=34;gx<W;gx+=48){x.beginPath();x.arc(gx,gy,2.2,0,6.283);x.fill()}
  x.restore();
  var rg=x.createRadialGradient(W-60,70,10,W-60,70,520);rg.addColorStop(0,"rgba(230,151,37,.34)");rg.addColorStop(1,"rgba(230,151,37,0)");x.fillStyle=rg;x.fillRect(0,0,W,H);

  /* --- kepala: logo + nama --- */
  x.fillStyle="#fff";shxRR(x,70,62,100,100,26);x.fill();
  if(o.logo){
    var iw=o.logo.naturalWidth||o.logo.width||1,ih=o.logo.naturalHeight||o.logo.height||1,k=Math.min(78/iw,78/ih);
    x.drawImage(o.logo,70+50-iw*k/2,62+50-ih*k/2,iw*k,ih*k);
  }else{
    x.fillStyle=C.navy;x.font="800 64px "+F;x.textAlign="center";x.textBaseline="middle";x.fillText("S",120,114);x.textAlign="left";x.textBaseline="alphabetic";
    x.fillStyle=C.org;x.beginPath();x.arc(150,86,9,0,6.283);x.fill();
  }
  x.fillStyle="#fff";x.font="800 54px "+F;x.fillText("Saku CPNS",194,114);
  x.fillStyle=C.amb;x.font="700 28px "+F;x.fillText("Belajar dan tryout SKD CPNS 2026",196,152);
  shxSticker(x,W-150,106,200,64,5,C.org,"GRATIS",F,34,C.ink);

  /* --- judul --- */
  x.fillStyle="#fff";x.font="800 86px "+F;x.fillText("Belajar SKD CPNS",70,282);
  x.fillText("yang bikin ",70,376);
  var w1=x.measureText("yang bikin ").width;x.fillStyle=C.amb;x.fillText("paham.",70+w1,376);
  /* garis bawah tangan */
  var w2=x.measureText("paham.").width;x.strokeStyle=C.org;x.lineWidth=8;x.lineCap="round";x.beginPath();x.moveTo(70+w1+4,396);x.quadraticCurveTo(70+w1+w2/2,410,70+w1+w2-4,394);x.stroke();

  /* --- chip subtes --- */
  var chips=[["TWK",C.teal],["TIU",C.amb],["TKP",C.vio],["Tryout",C.org]],cx0=70;
  x.font="800 30px "+F;
  chips.forEach(function(c){
    var w=x.measureText(c[0]).width+56;
    x.fillStyle=C.ink;shxRR(x,cx0+4,436+5,w,56,28);x.fill();
    x.fillStyle=c[1];shxRR(x,cx0,436,w,56,28);x.fill();x.lineWidth=4;x.strokeStyle=C.ink;x.stroke();
    x.fillStyle=C.ink;x.fillText(c[0],cx0+28,474);cx0+=w+18;
  });

  /* --- kartu "screenshot" aplikasi --- */
  var CX=70,CY=526,CW=W-140,CH=612,PAD=36;
  x.fillStyle="#050E1F";shxRR(x,CX+14,CY+16,CW,CH,40);x.fill();
  x.fillStyle="#fff";shxRR(x,CX,CY,CW,CH,40);x.fill();x.lineWidth=6;x.strokeStyle=C.ink;x.stroke();
  /* strip atas */
  x.save();shxRR(x,CX,CY,CW,70,40);x.clip();x.fillStyle="#F6F7F9";x.fillRect(CX,CY,CW,70);x.restore();
  x.fillStyle=C.line;x.fillRect(CX+3,CY+68,CW-6,3);
  ["#EF4B4B",C.amb,"#1FA971"].forEach(function(c,n){x.fillStyle=c;x.beginPath();x.arc(CX+40+n*30,CY+35,9,0,6.283);x.fill()});
  x.font="800 26px "+F;x.fillStyle=C.soft;x.textAlign="right";x.fillText(o.tag||"Contoh materi",CX+CW-PAD,CY+44);x.textAlign="left";

  var ix=CX+PAD,iw2=CW-PAD*2,y=CY+70+34;
  /* judul materi */
  x.fillStyle=C.ink;x.font="800 40px "+F;
  x.fillText(shxWrap(x,s.t,iw2,1)[0],ix,y+32);y+=32+22;
  /* kotak analogi: ukur dulu, tempel di dasar kartu */
  x.font="600 21px "+F;
  var el=shxWrap(x,s.an,iw2-44,2),eh=24+30+el.length*27+6,ey=CY+CH-PAD+4-eh;
  /* konsep */
  x.fillStyle=C.ink;x.font="600 24px "+F;
  var kl=shxWrap(x,s.k,iw2,2);
  kl.forEach(function(l,n){x.fillText(l,ix,y+22+n*33)});y+=kl.length*33+18;
  /* gambar svg materi + stickman */
  var ah=ey-14-y,aw=iw2;
  if(ah>90){
    x.fillStyle="#F6F7F9";shxRR(x,ix,y,aw,ah,18);x.fill();x.lineWidth=3;x.strokeStyle=C.line;x.stroke();
    shxStick(x,ix+84,y+ah-14,Math.min(1.05,ah/190),C);
    if(o.fig){
      var fw=o.fig.naturalWidth||o.fig.width||200,fh=o.fig.naturalHeight||o.fig.height||150;
      var fx0=ix+170,fwMax=aw-170-24,fhMax=ah-24,k2=Math.min(fwMax/fw,fhMax/fh,3);
      x.fillStyle="#fff";shxRR(x,fx0+(fwMax-fw*k2)/2-8,y+(ah-fh*k2)/2-8,fw*k2+16,fh*k2+16,12);x.fill();
      x.drawImage(o.fig,fx0+(fwMax-fw*k2)/2,y+(ah-fh*k2)/2,fw*k2,fh*k2);
    }
  }
  /* kotak analogi */
  x.fillStyle="#FFF4DC";shxRR(x,ix,ey,iw2,eh,18);x.fill();x.lineWidth=3;x.strokeStyle="#E6C27A";x.stroke();
  x.fillStyle="#B9690A";x.font="800 18px "+F;x.fillText("ANALOGI BIAR NEMPEL",ix+22,ey+30);
  x.fillStyle=C.ink;x.font="600 21px "+F;
  el.forEach(function(l,k){x.fillText(l,ix+22,ey+58+k*27)});
  /* stiker miring di pojok kartu */
  shxSticker(x,CX+CW-128,CY-34,232,56,5,C.cream,"materi lengkap",F,24,C.ink);

  /* --- statistik --- */
  var st=[[o.soalText||"Ratusan soal","latihan"],["TWK · TIU · TKP","materi dan teknik cepat"],["Arena Tryout","simulasi SKD"]];
  var sx=70,sw=(W-140-2*16)/3;
  st.forEach(function(t,n){
    var X=sx+n*(sw+16);
    x.fillStyle="rgba(255,255,255,.08)";shxRR(x,X,CY+CH+40,sw,72,22);x.fill();x.lineWidth=2;x.strokeStyle="rgba(255,255,255,.18)";x.stroke();
    x.fillStyle="#fff";x.font="800 27px "+F;
    var a=shxWrap(x,t[0],sw-28,1)[0];x.fillText(a,X+16,CY+CH+76);
    x.fillStyle=C.mut;x.font="600 20px "+F;var b=shxWrap(x,t[1],sw-28,1)[0];x.fillText(b,X+16,CY+CH+101);
  });

  /* --- CTA --- */
  var uy=H-88,label=String(o.url||"").replace(/^https?:\/\//,"");
  x.fillStyle=C.org;shxRR(x,70,uy,W-140,66,33);x.fill();
  x.fillStyle=C.ink;x.font="800 30px "+F;x.fillText("Coba gratis",104,uy+43);
  x.textAlign="right";x.font="800 30px "+F;x.fillText(label+"  →",W-104,uy+43);x.textAlign="left";
}

/* sampel cadangan bila data aplikasi tidak terbaca */
var SHX_FALLBACK={t:"Penalaran Matriks",k:"Tiap baris dan kolom punya aturan yang konsisten, jadi sel kosong bisa ditebak dari sel di sekitarnya.",an:"Penalaran matriks itu kayak sudoku bergambar: aturan konsisten, sel kosong bisa ditebak.",svg:""};

/* ===== Bagikan Saku CPNS: jendela, kanal, thread X ===== */
(function(){
"use strict";
var URL_APP="https://yudhapratama14.github.io/CPNS";
var W=1080,H=1350;
var ICON={
  wa:'<path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35M12.05 21.78h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88M20.46 3.49A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.17-3.48-8.42z"/>',
  x:'<path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23zm-1.16 17.52h1.83L7.08 4.13H5.12z"/>',
  fb:'<path d="M24 12.07C24 5.45 18.63.07 12 .07S0 5.45 0 12.07c0 5.99 4.39 10.95 10.13 11.85v-8.39H7.08v-3.47h3.05V9.43c0-3.01 1.79-4.67 4.53-4.67 1.31 0 2.69.23 2.69.23v2.95h-1.52c-1.49 0-1.96.93-1.96 1.87v2.25h3.33l-.53 3.47h-2.8v8.39C19.61 23.03 24 18.06 24 12.07z"/>',
  tg:'<path d="M11.94 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm4.96 7.22c.1 0 .32.02.47.14a.5.5 0 0 1 .17.33c.02.09.04.31.02.47-.18 1.9-.96 6.5-1.36 8.63-.17.9-.5 1.2-.82 1.23-.7.06-1.23-.46-1.9-.9-1.06-.7-1.65-1.13-2.68-1.8-1.19-.78-.42-1.21.26-1.91.18-.18 3.25-2.98 3.31-3.23.01-.03.01-.15-.06-.21s-.17-.04-.25-.02c-.11.02-1.79 1.14-5.06 3.35-.48.33-.91.49-1.3.48-.43-.01-1.25-.24-1.87-.44-.75-.25-1.35-.37-1.3-.79.03-.22.33-.44.89-.66 3.5-1.52 5.83-2.53 7-3.01 3.33-1.39 4.03-1.63 4.48-1.64z"/>',
  sh:'<path d="M12 3v12M7.5 7.5 12 3l4.5 4.5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  cp:'<rect x="9" y="9" width="11" height="11" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5 15V6.5A2.5 2.5 0 0 1 7.5 4H15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  im:'<rect x="3" y="4" width="18" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="9" cy="10" r="1.6"/><path d="m4 18 5-5 3.5 3.5L16 13l4 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  dl:'<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  rf:'<path d="M20 11a8 8 0 0 0-14-4.5L4 8.5M4 4v4.5h4.5M4 13a8 8 0 0 0 14 4.5l2-2M20 20v-4.5h-4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  xx:'<path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
  th2:'<path d="M5 6h14M5 12h14M5 18h9" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
  bk:'<path d="M15 5 8 12l7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>'
};
function svg(k){return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">'+ICON[k]+'</svg>'}

/* ---------- util ---------- */
var $=function(q,r){return(r||document).querySelector(q)};
var state={open:false,blob:null,blobUrl:"",busy:false,sample:null,tag:"",last:null,seen:{},view:"main",from:null};
var box,ov,img,ta,msgEl,tmr;

function strip(h){
  if(h==null)return"";h=String(h);
  if(/class=|<svg|<table|<span|<div|<ul|<ol|<img|<math/i.test(h))return null;
  var t=h.replace(/<br\s*\/?>/gi," ").replace(/<\/?(b|i|u|em|strong|sup|sub)>/gi,"");
  if(/[<>]/.test(t))return null;
  var d=document.createElement("textarea");d.innerHTML=t;
  return d.value.replace(/\s+/g," ").trim();
}

/* ---------- ambil sampel soal asli dari aplikasi ---------- */
var GN={twk:"TWK",tiu:"TIU",tkp:"TKP"};
var TKPK={pel:1,jej:1,sos:1,tik:1,prof:1,anti:1};
var TIUK={hitung:"Berhitung",deret:"Deret",banding:"Perbandingan",cerita:"Soal cerita",ctabel:"Soal tabel",induktif:"Penalaran induktif",analitis:"Penalaran analitis"};
function pool(){
  var out=[],k,arr,j,it;
  try{
    if(typeof QZ==="undefined")return out;
    for(k in QZ){
      arr=QZ[k];if(!Array.isArray(arr))continue;
      var les=null;try{les=(typeof LESSONS!=="undefined"?LESSONS:[]).filter(function(l){return l&&l.id===k})[0]||null}catch(e){}
      if(TKPK[k]||(les&&les.g==="tkp"))continue;   /* TKP tidak punya satu jawaban benar */
      for(j=0;j<arr.length;j++){
        it=arr[j];if(!it||typeof it!=="object"||typeof it.q!=="string"||!Array.isArray(it.o))continue;
        out.push({k:k,i:j,it:it,les:les});
      }
    }
  }catch(e){}
  return out;
}
function countSoal(){
  var n=0;try{for(var k in QZ){var a=QZ[k];if(Array.isArray(a))for(var j=0;j<a.length;j++)if(a[j]&&typeof a[j]==="object"&&typeof a[j].q==="string")n++}}catch(e){}
  return n;
}
/* ---------- generator soal matriks: acak tiap klik, gambar mandiri (tanpa CSS aplikasi) ---------- */
function genMatrix(){
  var R=function(n){return Math.floor(Math.random()*n)};
  var INK="#102C52",PAL=["#E8590C","#1C7ED6","#2F9E44","#7048E8","#D6336C"],FF="Arial,Helvetica,sans-serif";
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=R(i+1),t=a[i];a[i]=a[j];a[j]=t}return a}
  function shape(t,cx,cy,sz,col,rot){
    var h=sz/2,g='<g transform="translate('+cx+' '+cy+') rotate('+(rot||0)+')" fill="'+col+'" stroke="'+INK+'" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">';
    if(t==="o")g+='<circle r="'+h+'"/>';
    else if(t==="s")g+='<rect x="'+(-h)+'" y="'+(-h)+'" width="'+sz+'" height="'+sz+'" rx="3"/>';
    else if(t==="t")g+='<path d="M0 '+(-h)+' L'+h+' '+h+' L'+(-h)+' '+h+' Z"/>';
    else if(t==="d")g+='<path d="M0 '+(-h)+' L'+h+' 0 L0 '+h+' L'+(-h)+' 0 Z"/>';
    else g+='<path d="M0 '+(-h)+' L'+h+' 0 L'+(h*.35)+' 0 L'+(h*.35)+' '+h+' L'+(-h*.35)+' '+h+' L'+(-h*.35)+' 0 L'+(-h)+' 0 Z"/>';
    return g+'</g>';
  }
  function dots(n,cx,cy,col,k){
    var o='',rows=Math.ceil(n/3),cols=Math.min(3,n),i,x,y;
    for(i=0;i<n;i++){x=cx+((i%3)-(cols-1)/2)*13*k;y=cy+(Math.floor(i/3)-(rows-1)/2)*13*k;
      o+='<circle cx="'+x+'" cy="'+y+'" r="'+(4.6*k)+'" fill="'+col+'" stroke="'+INK+'" stroke-width="1.6"/>'}
    return o;
  }
  function draw(sp,cx,cy,k){return sp.k==="dots"?dots(sp.n,cx,cy,sp.col,k):shape(sp.t,cx,cy,30*k,sp.col,sp.rot)}
  var type=R(4),grid=[],ans,opts=[],r,c,col=PAL[R(PAL.length)],pal3=shuf(PAL).slice(0,3);
  if(type===0){
    var pr=[[1,1],[1,2],[2,1]][R(3)],b=1+R(2),n=function(r,c){return b+r*pr[0]+c*pr[1]};
    for(r=0;r<3;r++)for(c=0;c<3;c++)grid.push({k:"dots",n:n(r,c),col:col});
    ans=grid[8];var ds=[ans.n-1,ans.n+1,ans.n+2,ans.n-2].filter(function(x){return x>=1}).slice(0,3);
    opts=[ans].concat(ds.map(function(x){return{k:"dots",n:x,col:col}}));
  }else if(type===1){
    var cs=[1,3][R(2)],rs=R(3),rot=function(r,c){return((r*rs+c*cs)%4)*90};
    for(r=0;r<3;r++)for(c=0;c<3;c++)grid.push({k:"shape",t:"a",col:col,rot:rot(r,c)});
    ans=grid[8];opts=[ans].concat([0,90,180,270].filter(function(x){return x!==ans.rot}).map(function(x){return{k:"shape",t:"a",col:col,rot:x}}));
  }else if(type===2){
    var all=shuf(["o","s","t","d"]),set=all.slice(0,3),kk=[1,2][R(2)];
    for(r=0;r<3;r++)for(c=0;c<3;c++)grid.push({k:"shape",t:set[(r+c*kk)%3],col:col,rot:0});
    ans=grid[8];opts=[ans].concat(all.filter(function(x){return x!==ans.t}).map(function(x){return{k:"shape",t:x,col:col,rot:0}}));
  }else{
    var sh=shuf(["o","s","t","d"]).slice(0,3);
    for(r=0;r<3;r++)for(c=0;c<3;c++)grid.push({k:"shape",t:sh[r],col:pal3[c],rot:0});
    ans=grid[8];
    opts=[ans,{k:"shape",t:sh[2],col:pal3[1],rot:0},{k:"shape",t:sh[1],col:pal3[2],rot:0},{k:"shape",t:sh[1],col:pal3[0],rot:0}];
  }
  var okIdx=0;opts=opts.map(function(o,i){return{o:o,ok:i===0}});opts=shuf(opts);
  opts.forEach(function(x,i){if(x.ok)okIdx=i});
  var W=640,H=218,out='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'" font-family="'+FF+'">';
  for(r=0;r<3;r++)for(c=0;c<3;c++){
    var x0=10+c*68,y0=10+r*68,last=r===2&&c===2;
    out+='<rect x="'+x0+'" y="'+y0+'" width="62" height="62" rx="9" fill="'+(last?"#FFF3C4":"#FFFFFF")+'" stroke="'+(last?"#E8A317":"#C9D3E3")+'" stroke-width="2"'+(last?' stroke-dasharray="5 4"':'')+'/>';
    out+=last?'<text x="'+(x0+31)+'" y="'+(y0+43)+'" text-anchor="middle" font-size="34" font-weight="800" fill="#B45309">?</text>':draw(grid[r*3+c],x0+31,y0+31,1);
  }
  var RULES=[["Jumlah titik","bertambah teratur","ke kanan & ke bawah"],["Panah berputar","tiap langkah dengan","sudut yang sama"],["Tiap bentuk muncul","sekali di setiap","baris dan kolom"],["Baris menentukan","bentuk, kolom","menentukan warna"]][type];
  out+='<text x="236" y="26" font-size="14" font-weight="800" fill="#4A5058">PILIHAN</text>';
  opts.forEach(function(x,i){
    var ox=236+(i%2)*82,oy=36+Math.floor(i/2)*82,ok=i===okIdx;
    out+='<rect x="'+ox+'" y="'+oy+'" width="72" height="72" rx="10" fill="'+(ok?"#E3F6EE":"#FFFFFF")+'" stroke="'+(ok?"#147B54":"#C9D3E3")+'" stroke-width="'+(ok?3.5:2)+'"/>';
    out+=draw(x.o,ox+36,oy+40,1.05);
    out+='<text x="'+(ox+8)+'" y="'+(oy+18)+'" font-size="15" font-weight="800" fill="'+(ok?"#147B54":"#4A5058")+'">'+"ABCD".charAt(i)+'</text>';
  });
  out+='<text x="420" y="26" font-size="14" font-weight="800" fill="#E69725">ATURAN</text>';
  RULES.forEach(function(l,i){out+='<text x="420" y="'+(54+i*25)+'" font-size="18" font-weight="700" fill="'+INK+'">'+l.replace("&","&amp;")+'</text>'});
  out+='<text x="420" y="148" font-size="14" font-weight="800" fill="#147B54">JAWABAN</text>';
  out+='<text x="420" y="205" font-size="62" font-weight="800" fill="#147B54">'+"ABCD".charAt(okIdx)+'</text>';
  return out+'</svg>';
}
function pickSample(){
  var good=[],id,les,d,ps,k,i,t,an,svgs,sv,vb,w,h,cand;
  var FIG={figanalogi:1,figmatriks:1,figserial:1};
  try{
    for(id in MATERI){
      if(!FIG[id])continue;
      les=null;for(i=0;i<LESSONS.length;i++)if(LESSONS[i]&&LESSONS[i].id===id){les=LESSONS[i];break}
      if(!les||!GN[les.g]||typeof ANALOGI==="undefined"||!ANALOGI[id])continue;
      svgs=MATERI[id].match(/<svg[\s\S]*?<\/svg>/g)||[];
      cand=[];
      for(i=0;i<svgs.length;i++){
        sv=svgs[i];vb=/viewBox="([\d.\s-]+)"/.exec(sv);if(!vb)continue;
        vb=vb[1].trim().split(/\s+/).map(Number);w=vb[2];h=vb[3];
        if(!(w>=90&&h>=60)||sv.length>9000||/url\(#|<image|<foreignObject|\sclass=|var\(|<style/.test(sv))continue;
        if(!/xmlns=/.test(sv))sv=sv.replace("<svg",'<svg xmlns="http://www.w3.org/2000/svg"');
        sv=sv.replace(/\swidth="[^"]*"/,"").replace(/\sheight="[^"]*"/,"").replace("<svg",'<svg width="'+w+'" height="'+h+'"');
        cand.push(sv);
      }
      if(id==="figmatriks")cand=[genMatrix()];
      if(!cand.length)continue;
      d=new DOMParser().parseFromString("<body>"+MATERI[id]+"</body>","text/html");
      k=null;ps=d.querySelectorAll("p");
      for(i=0;i<ps.length;i++){t=ps[i].textContent.replace(/\s+/g," ").trim();if(t.length>=50&&t.length<=230){k=t;break}}
      an=(Array.isArray(ANALOGI[id])?ANALOGI[id][1]:ANALOGI[id]).replace(/\s+/g," ").trim();
      if(!k||an.length<30||an.length>190)continue;
      good.push({key:id,t:String(les.t||"").replace(/\s+/g," ").trim(),g:les.g,k:k,an:an,svg:cand[Math.floor(Math.random()*cand.length)],w:FIG[id]?4:1});
    }
  }catch(e){}
  if(!good.length)return{s:{t:SHX_FALLBACK.t,k:SHX_FALLBACK.k,an:SHX_FALLBACK.an,svg:genMatrix()},tag:"TIU · Figural",key:"fallback"};
  var fresh=good.filter(function(g){return!state.seen[g.key]});
  if(!fresh.length){state.seen={};fresh=good}
  var bag=[];fresh.forEach(function(g){for(var n=0;n<g.w;n++)bag.push(g)});
  var g=bag[Math.floor(Math.random()*bag.length)];state.seen[g.key]=1;
  return{s:{t:g.t,k:g.k,an:g.an,svg:g.svg},tag:"TIU · Figural",key:g.key};
}

function loadFig(svg){
  return new Promise(function(res){
    if(!svg)return res(null);
    var done=false,fin=function(v){if(done)return;done=true;res(v)};
    setTimeout(function(){fin(null)},2500);
    try{var im=new Image();im.onload=function(){fin(im)};im.onerror=function(){fin(null)};im.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg)}catch(e){fin(null)}
  });
}

/* ---------- logo dari CSS variable aplikasi ---------- */
var logoImg;
function loadLogo(){
  if(logoImg!==undefined)return Promise.resolve(logoImg);
  return new Promise(function(res){
    var done=false,fin=function(v){if(done)return;done=true;logoImg=v;res(v)};
    setTimeout(function(){fin(null)},1800);          /* jangan sampai logo menahan pembuatan gambar */
    try{
      var v=getComputedStyle(document.documentElement).getPropertyValue("--logo-img");
      var m=/url\((['"]?)(data:image\/[^'")]+)\1\)/.exec(v||"");
      if(!m)return fin(null);
      var im=new Image();im.onload=function(){fin(im)};im.onerror=function(){fin(null)};im.src=m[2];
    }catch(e){fin(null)}
  });
}
function fontsReady(){
  try{
    if(!document.fonts||!document.fonts.load)return Promise.resolve();
    var p=Promise.all([document.fonts.load('400 24px "Figtree"'),document.fonts.load('600 24px "Figtree"'),document.fonts.load('800 24px "Figtree"')]);
    return Promise.race([p,new Promise(function(r){setTimeout(r,1500)})]).catch(function(){});
  }catch(e){return Promise.resolve()}
}

/* ---------- render gambar ---------- */
function render(){
  if(state.busy)return Promise.resolve();
  state.busy=true;box.classList.add("is-busy");
  var pick=pickSample();state.sample=pick.s;state.tag=pick.tag;
  return Promise.all([loadLogo(),fontsReady(),loadFig(pick.s.svg)]).then(function(r){
    var c=document.createElement("canvas");c.width=W;c.height=H;
    var n=countSoal(),soalText=n>=100?(Math.floor(n/100)*100).toLocaleString("id-ID")+"+ soal":"Banyak soal";
    drawPoster(c.getContext("2d"),W,H,{font:'"Figtree","Inter",system-ui,-apple-system,"Segoe UI",sans-serif',logo:r[0],fig:r[2],url:URL_APP,soalText:soalText,tag:pick.tag,sample:pick.s});
    return new Promise(function(done){
      c.toBlob(function(b){
        if(b){
          if(state.blobUrl)URL.revokeObjectURL(state.blobUrl);
          state.blob=b;state.blobUrl=URL.createObjectURL(b);img.src=state.blobUrl;
        }else say("Gagal membuat gambar. Coba tekan Ganti materi.");
        done();
      },"image/png");
    });
  }).catch(function(){say("Gagal membuat gambar. Coba tekan Ganti materi.")}).then(function(){state.busy=false;box.classList.remove("is-busy")});
}

/* ---------- teks bagikan ---------- */
function defaultCaption(){
  return URL_APP;
}
function capNoUrl(){return""}
function capFull(){return URL_APP}
function enc(s){return encodeURIComponent(s)}

var THREAD=[
  "Belajar SKD CPNS 2026 yang bikin paham: Saku CPNS, gratis. Ada materi, teknik cepat, dan latihan soal dengan pembahasan. Thread singkat isinya apa saja.",
  "1) Materi TWK, TIU, TKP dengan animasi dan teknik cepat. Isinya sudah diperbarui mengacu pada Kepmenpan RB 674/2026.",
  "2) Latihan soal ada pembahasannya, termasuk coret-coretan cara cepat mengerjakan, jadi tahu kenapa jawabannya begitu.",
  "3) Arena Tryout untuk simulasi SKD, dan Progres Saya untuk lihat tren skor serta estimasi hari H.",
  "Coba gratis di sini:\n"+URL_APP
];
function tweetLen(t){return t.replace(/https?:\/\/\S+/g,"x".repeat(23)).length}

/* ---------- link kanal ---------- */
function links(){
  var full=capFull(),nu=capNoUrl();
  return{
    wa:"https://wa.me/?text="+enc(full),
    x:"https://x.com/intent/tweet?url="+enc(URL_APP),
    fb:"https://www.facebook.com/sharer/sharer.php?u="+enc(URL_APP),
    tg:"https://t.me/share/url?url="+enc(URL_APP)
  };
}
function syncLinks(){var L=links();["wa","x","fb","tg"].forEach(function(k){var a=$('[data-ch="'+k+'"]',box);if(a)a.href=L[k]});var n=$("[data-xt]",box);if(n)n.href="https://x.com/intent/tweet?text="+enc(THREAD[0])}
function xlen(){var n=tweetLen(capFull()),el=$("[data-cnt]",box);if(el){el.textContent=n+" karakter";el.classList.toggle("over",n>280)}}

/* ---------- aksi ---------- */
function say(t){
  if(!msgEl)return;msgEl.textContent=t;msgEl.classList.add("on");clearTimeout(tmr);tmr=setTimeout(function(){msgEl.classList.remove("on")},4200);
}
function fileObj(){return state.blob?new File([state.blob],"saku-cpns.png",{type:"image/png"}):null}
function canShareFile(){try{var f=fileObj();return!!(f&&navigator.canShare&&navigator.canShare({files:[f]})&&navigator.share)}catch(e){return false}}
function nativeShare(){
  var data={url:URL_APP};
  if(navigator.share){navigator.share(data).catch(function(e){if(e&&e.name!=="AbortError")say("Tidak bisa membuka menu bagikan di perangkat ini.")})}
  else say("Perangkat ini belum mendukung menu bagikan. Pakai tombol kanal atau Unduh gambar.");
}
function copyText(t,okMsg){
  function fb(){try{var a=document.createElement("textarea");a.value=t;a.setAttribute("readonly","");a.style.cssText="position:fixed;opacity:0;top:0;left:0";document.body.appendChild(a);a.select();var ok=document.execCommand("copy");a.remove();say(ok?okMsg:"Gagal menyalin. Blok teksnya lalu salin manual.")}catch(e){say("Gagal menyalin. Blok teksnya lalu salin manual.")}}
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(function(){say(okMsg)},fb)}else fb();
}
function copyImage(){
  if(!state.blob){say("Gambar belum siap, tunggu sebentar.");return}
  try{
    if(navigator.clipboard&&window.ClipboardItem){
      navigator.clipboard.write([new ClipboardItem({"image/png":state.blob})]).then(function(){say("Gambar disalin. Tempel (Ctrl+V atau tahan lama) di kotak posting.")},function(){say("Browser menolak menyalin gambar. Pakai Unduh gambar.")});
    }else say("Browser ini belum bisa menyalin gambar. Pakai Unduh gambar.");
  }catch(e){say("Browser menolak menyalin gambar. Pakai Unduh gambar.")}
}
function download(){
  if(!state.blob){say("Gambar belum siap, tunggu sebentar.");return}
  var a=document.createElement("a");a.href=state.blobUrl;a.download="saku-cpns-bagikan.png";document.body.appendChild(a);a.click();a.remove();say("Gambar diunduh. Lampirkan di postingan lu.");
}

/* ---------- tampilan thread ---------- */
function drawThread(){
  var list=$("[data-tl]",box);
  list.innerHTML=THREAD.map(function(t,i){
    var n=tweetLen(t);
    return '<li class="shx-tw"><div class="shx-tw-h"><b>'+(i+1)+'/'+THREAD.length+'</b><span class="'+(n>280?"over":"")+'">'+n+'/280</span></div><textarea rows="'+Math.max(3,Math.ceil(t.length/46))+'" data-ti="'+i+'" aria-label="Tweet '+(i+1)+'">'+t.replace(/&/g,"&amp;").replace(/</g,"&lt;")+'</textarea><button type="button" class="shx-mini" data-tc="'+i+'">Salin</button></li>';
  }).join("");
}
function setView(v){
  state.view=v;box.setAttribute("data-view",v);
  var t=$("#shxT",box);t.textContent=v==="thread"?"Thread di X":"Bagikan Saku CPNS";
  var s=$("[data-sub]",box);s.textContent=v==="thread"?"Edit dulu kalau perlu. Mulai dari tweet pertama, lalu tambahkan sisanya lewat tombol + di X.":"Ajak teman lu belajar bareng lewat link.";
  if(v==="thread"){drawThread();syncLinks();$("[data-back]",box).focus()}
  else $("[data-close]",box).focus();
}

/* ---------- bangun jendela ---------- */
function build(){
  ov=document.createElement("div");ov.id="shxOv";ov.className="shx-ov";ov.hidden=true;
  ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");ov.setAttribute("aria-labelledby","shxT");
  ov.innerHTML=
  '<div class="shx-box" data-view="main">'+
   '<button type="button" class="shx-x" data-close aria-label="Tutup">'+svg("xx")+'</button>'+
   '<button type="button" class="shx-back" data-back aria-label="Kembali">'+svg("bk")+'<span>Kembali</span></button>'+
   '<h2 id="shxT" class="shx-t">Bagikan Saku CPNS</h2>'+
   '<p class="shx-sub" data-sub>Ajak teman lu belajar bareng lewat link.</p>'+
   '<div class="shx-pane shx-main">'+
    '<div class="shx-pv"><div class="shx-skel" aria-hidden="true"></div><img alt="Pratinjau gambar bagikan Saku CPNS" width="1080" height="1350" data-img>'+
     '<button type="button" class="shx-re" data-re>'+svg("rf")+'<span>Ganti materi</span></button></div>'+
    '<button type="button" class="shx-pri" data-native hidden>'+svg("sh")+'<span>Bagikan link</span></button>'+
    '<div class="shx-grid">'+
     '<a class="shx-ch c-wa" data-ch="wa" target="_blank" rel="noopener noreferrer">'+svg("wa")+'<span>WhatsApp</span><small>chat atau grup</small></a>'+
     '<a class="shx-ch c-x" data-ch="x" target="_blank" rel="noopener noreferrer">'+svg("x")+'<span>X</span><small>satu posting</small></a>'+
     '<button type="button" class="shx-ch c-th" data-copytxt>'+svg("cp")+'<span>Salin link</span><small>tempel di mana saja</small></button>'+
     '<a class="shx-ch c-fb" data-ch="fb" target="_blank" rel="noopener noreferrer">'+svg("fb")+'<span>Facebook</span><small>beranda atau grup</small></a>'+
     '<a class="shx-ch c-tg" data-ch="tg" target="_blank" rel="noopener noreferrer">'+svg("tg")+'<span>Telegram</span><small>chat atau grup</small></a>'+
     '<button type="button" class="shx-ch c-ot" data-native2>'+svg("sh")+'<span>Lainnya</span><small>menu perangkat</small></button>'+
    '</div>'+
    '<div class="shx-tools">'+
     '<button type="button" data-copyimg>'+svg("im")+'<span>Salin gambar</span></button>'+
     '<button type="button" data-dl>'+svg("dl")+'<span>Unduh gambar</span></button>'+
    '</div>'+
    '<p class="shx-note" data-note></p>'+
   '</div>'+
   '<div class="shx-pane shx-thr">'+
    '<ol class="shx-tl" data-tl></ol>'+
    '<div class="shx-row"><a class="shx-pri" data-xt target="_blank" rel="noopener noreferrer">'+svg("x")+'<span>Mulai thread di X</span></a>'+
    '<button type="button" class="shx-sec" data-copyall>'+svg("cp")+'<span>Salin semua</span></button></div>'+
    '<p class="shx-note">X hanya membuka satu kotak posting per tautan, jadi tweet pertama terisi otomatis. Setelah itu tekan tombol + di X, lalu tempel tweet berikutnya dari sini.</p>'+
   '</div>'+
   '<div class="shx-toast" role="status" aria-live="polite" data-msg></div>'+
  '</div>';
  document.body.appendChild(ov);
  box=$(".shx-box",ov);img=$("[data-img]",box);ta=document.createElement("textarea");msgEl=$("[data-msg]",box);
  ta.value=defaultCaption();

  ov.addEventListener("click",function(e){
    var t=e.target;
    if(t===ov){close();return}
    var b=t.closest&&t.closest("button,a");if(!b||!box.contains(b))return;
    if(b.hasAttribute("data-close"))close();
    else if(b.hasAttribute("data-back"))setView("main");
    else if(b.hasAttribute("data-re"))render();
    else if(b.hasAttribute("data-native")||b.hasAttribute("data-native2"))nativeShare();
    else if(b.hasAttribute("data-dl"))download();
    else if(b.hasAttribute("data-copyimg"))copyImage();
    else if(b.hasAttribute("data-copytxt"))copyText(URL_APP,"Link disalin.");
    else if(b.hasAttribute("data-thread"))setView("thread");
    else if(b.hasAttribute("data-copyall"))copyText(THREAD.map(function(t,i){return(i+1)+"/"+THREAD.length+"\n"+t}).join("\n\n"),"Seluruh thread disalin.");
    else if(b.hasAttribute("data-tc")){var i=+b.getAttribute("data-tc");copyText(THREAD[i],"Tweet "+(i+1)+" disalin.")}
  });
  ov.addEventListener("input",function(e){
    var t=e.target;
    if(t===ta){syncLinks();xlen()}
    else if(t.hasAttribute&&t.hasAttribute("data-ti")){
      var i=+t.getAttribute("data-ti");THREAD[i]=t.value;var n=tweetLen(t.value),sp=t.parentNode.querySelector(".shx-tw-h span");sp.textContent=n+"/280";sp.classList.toggle("over",n>280);
      if(i===0)syncLinks();
    }
  });
  ov.addEventListener("keydown",function(e){
    if(e.key==="Escape"){e.preventDefault();state.view==="thread"?setView("main"):close();return}
    if(e.key!=="Tab")return;
    var f=[].slice.call(box.querySelectorAll('button,a[href],textarea')).filter(function(n){return n.offsetParent!==null&&!n.disabled});
    if(!f.length)return;var a=f[0],z=f[f.length-1];
    if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}
    else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}
  });
}

function open(from){
  if(!ov)build();
  state.from=from||document.activeElement;
  var nat=canShareFile();
  ov.hidden=false;state.open=true;document.documentElement.classList.add("shx-lock");
  requestAnimationFrame(function(){ov.classList.add("on")});
  setView("main");syncLinks();xlen();
  $("[data-native]",box).hidden=!navigator.share;
  $("[data-note]",box).textContent="Yang dibagikan cuma link Saku CPNS. Gambar di atas opsional: Salin atau Unduh kalau mau ditempel di postingan.";
  if(!state.blob)render();
  $("[data-close]",box).focus();
}
function close(){
  if(!ov||!state.open)return;
  state.open=false;ov.classList.remove("on");document.documentElement.classList.remove("shx-lock");
  setTimeout(function(){if(!state.open)ov.hidden=true},180);
  try{state.from&&state.from.focus&&state.from.focus()}catch(e){}
}

document.addEventListener("click",function(e){
  var b=e.target.closest&&e.target.closest("[data-shx-open]");
  if(b){e.preventDefault();open(b)}
});
window.SakuShare={open:open,close:close};
})();

})();
;

/* === script#162 #ux-v2-js === */
(function(){
"use strict";
var R=document.documentElement,mq=window.matchMedia("(max-width:899px)"),last=window.scrollY||0,tk=false;
function onScroll(){
  tk=false;
  if(!mq.matches){R.classList.remove("ux-nav-hide");return}
  var y=window.scrollY||0,d=y-last;
  if(y<90||d<-7){R.classList.remove("ux-nav-hide")}
  else if(d>9&&y>140){R.classList.add("ux-nav-hide")}
  if(Math.abs(d)>6)last=y;
}
window.addEventListener("scroll",function(){if(!tk){tk=true;requestAnimationFrame(onScroll)}},{passive:true});
window.addEventListener("resize",function(){if(!mq.matches)R.classList.remove("ux-nav-hide")});
document.addEventListener("focusin",function(e){var t=e.target;if(t&&/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))R.classList.remove("ux-nav-hide")});
document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest(".nav-btn"))R.classList.remove("ux-nav-hide")},true);
function sync(){
  var m=document.querySelector('meta[name="theme-color"]');if(!m)return;
  m.setAttribute("content",R.getAttribute("data-theme")==="dark"?"#0B1220":"#102C52");
}
try{new MutationObserver(sync).observe(R,{attributes:true,attributeFilter:["data-theme"]})}catch(e){}
sync();
var MAP={"1":"belajar","2":"tryout","3":"progres"};
document.addEventListener("keydown",function(e){
  if(!e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
  var v=MAP[e.key];if(!v)return;
  var t=e.target;if(t&&(/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)||t.isContentEditable))return;
  var b=document.querySelector('.nav-btn[data-view="'+v+'"]');
  if(b){e.preventDefault();b.click()}
});
if(window.matchMedia("(hover:hover) and (min-width:900px)").matches){
  Object.keys(MAP).forEach(function(k){
    var b=document.querySelector('.nav-btn[data-view="'+MAP[k]+'"]');
    if(b&&!b.querySelector(".kbd-hint")){var s=document.createElement("span");s.className="kbd-hint";s.setAttribute("aria-hidden","true");s.textContent="Alt+"+k;b.appendChild(s);b.setAttribute("aria-keyshortcuts","Alt+"+k)}
  });
}
})();
;
