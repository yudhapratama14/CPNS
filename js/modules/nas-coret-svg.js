/* === script#151 #yc-sketsa-js === */

(function(){try{
var K="#2B2F3A",R="#C62828",G="#147B54";
var tx=function(x,y,s,c,z){return '<text x="'+x+'" y="'+y+'" font-size="'+(z||12)+'" font-weight="700" fill="'+(c||K)+'" text-anchor="middle">'+s+'</text>'};
var box=function(x,y,w,ans){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+w+'" rx="7" fill="#fff" stroke="'+(ans?G:K)+'" stroke-width="'+(ans?3:1.6)+'"'+(ans?' stroke-dasharray="6 3"':'')+'/>'};
var arrow=function(x1,y,x2){return '<path d="M'+x1+' '+y+'H'+x2+'m-5-4l5 4l-5 4" fill="none" stroke="'+R+'" stroke-width="1.8"/>'};
var fig=function(w,h,body,note,label){return '<div class="cz yc"><svg viewBox="0 0 '+w+' '+h+'" width="'+w+'" role="img" aria-label="'+label+'" style="max-width:100%;height:auto;display:block;margin:0 auto;background:#fff;font-family:inherit"><rect width="'+w+'" height="'+h+'" fill="#fff"/>'+body+'</svg><div class="cz-n">'+note+'</div></div>'};
/* deret kotak: n gambar, gambar terakhir = jawaban */
var strip=function(n,draw,top,bot,note,label){var s="",i,x;for(i=0;i<n;i++){x=6+i*76;var a=i===n-1;s+=box(x,24,60,a)+draw(i,x+30,54)+tx(x+30,101,bot[i],a?G:K,11);if(i<n-1)s+=arrow(x+62,54,x+74)+tx(x+68,16,top[i],R,11)}return fig(6+n*76-10,110,s,note,label)};
var shp=function(t,cx,cy,r,f,rot){var a=' fill="'+f+'" stroke="'+K+'" stroke-width="2"';if(t==="c")return '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'"'+a+'/>';if(t==="s")return '<rect x="'+(cx-r)+'" y="'+(cy-r)+'" width="'+2*r+'" height="'+2*r+'"'+a+'/>';return '<path transform="rotate('+(rot||0)+' '+cx+' '+cy+')" d="M'+cx+' '+(cy-r-1)+'L'+(cx+r+1)+' '+(cy+r)+'H'+(cx-r-1)+'Z"'+a+'/>'};
var F={};
F["Serial: putar tetap"]=function(){return strip(5,function(i,x,y){return '<line x1="'+x+'" y1="'+(y-20)+'" x2="'+x+'" y2="'+(y+20)+'" stroke="'+K+'" stroke-width="4" stroke-linecap="round" transform="rotate('+i*45+' '+x+' '+y+')"/>'},["+45°","+45°","+45°","+45°"],["0°","45°","90°","135°","180° ✓"],"Garis diputar 45° searah jarum jam. Hasil ke-5 tampak sama dengan gambar ke-1.","Serial garis diputar 45 derajat")};
F["Jumlah garis bertingkat"]=function(){var N=[1,2,4,7,11];return strip(5,function(i,x,y){var s="",n=N[i],g=Math.min(8,44/n),k;for(k=0;k<n;k++){var p=x+(k-(n-1)/2)*g;s+='<path d="M'+p+' '+(y-19)+'v38" stroke="'+K+'" stroke-width="2"/>'}return s},["+1","+2","+3","+4"],["1","2","4","7","11 ✓"],"Hitung garisnya, lalu hitung selisihnya: +1, +2, +3, +4.","Serial jumlah garis 1, 2, 4, 7, 11")};
F["Dua ciri dengan aturan berbeda"]=function(){var T=["t","s","c","t"],C=[K,"#fff",K,"#fff"],A=[0,90,180,270];return strip(4,function(i,x,y){return shp(T[i],x,y+5,11,C[i],A[i])+'<path transform="rotate('+A[i]+' '+x+' '+(y+5)+')" d="M'+x+' '+(y-9)+'v-12m-4 5l4-5l4 5" fill="none" stroke="'+R+'" stroke-width="2"/>'},["90°","90°","90°"],["atas","kanan","bawah","kiri ✓"],"Bentuk berulang tiga, warna selang-seling, arah (panah merah) berputar 90°.","Serial bentuk, warna, dan arah")};
F["Dua titik bergeser beda arah"]=function(){var P=[[-18,-18],[18,-18],[18,18],[-18,18]],a=[0,1,2,3],b=[0,3,2,1];return strip(4,function(i,x,y){var s="",k;for(k=0;k<4;k++)s+=tx(x+P[k][0]*.45,y+P[k][1]*.45+4,k+1,"#9AA0AC",10);var p=P[a[i]],q=P[b[i]],m=a[i]===b[i]?6:0;return s+'<circle cx="'+(x+p[0]-m)+'" cy="'+(y+p[1])+'" r="6" fill="'+K+'"/><circle cx="'+(x+q[0]+m)+'" cy="'+(y+q[1])+'" r="5" fill="#fff" stroke="'+R+'" stroke-width="2.5"/>'},["geser","geser","geser"],["awal","ke-1","ke-2","ke-3 ✓"],"Hitam = titik A (searah jarum jam). Lingkaran merah = titik B (berlawanan). Di geseran ke-2 keduanya bertemu di sudut 3.","Dua titik bergeser berlawanan arah")};
/* matriks Raven */
var grid=function(draw){var s="",r,c;for(r=0;r<3;r++)for(c=0;c<3;c++){var x=6+c*62,y=6+r*62,a=r===2&&c===2;s+=box(x,y,56,a)+draw(r,c,x+28,y+28)}return s};
var dots=function(set,x,y){return set.map(function(k){return '<circle cx="'+(x+(k%3-1)*17)+'" cy="'+(y+(Math.floor(k/3)-1)*17)+'" r="5.5" fill="'+K+'"/>'}).join("")};
var row=function(a,b,c,op){return box(6,6,60)+dots(a,36,36)+tx(80,42,op,R,18)+box(94,6,60)+dots(b,124,36)+tx(168,42,"=",R,18)+box(182,6,60,1)+dots(c,212,36)};
F["Distribusi tiga bentuk"]=function(){var W=["#2B2F3A","#A7AEBB","#fff"],M=["tsc","sct","cts"],C=[[0,1,2],[2,0,1],[1,2,0]],s="",r,c,x,y;
var head=function(y,t){return '<text x="4" y="'+y+'" font-size="14" font-weight="700" fill="'+K+'">'+t+'</text>'};
s+=head(16,"Soal");for(r=0;r<3;r++)for(c=0;c<3;c++){x=60+c*62;y=26+r*62;var q=r===2&&c===2;s+=box(x,y,56,q)+(q?tx(x+28,y+39,"?",R,30):shp(M[r][c],x+28,y+28,14,W[C[r][c]]))}
var cek=function(y,draw,lb){for(var i=0;i<3;i++){var x=48+i*76;s+=box(x,y,50,i===2)+draw(i,x+25,y+25)+tx(x+25,y+66,lb[i],i===2?G:K,12)}};
s+=head(236,"1. Cek bentuk di baris 3");cek(246,function(i,x,y){return shp("cts"[i],x,y,12,"none")},["sudah ada","sudah ada","kurang"]);
s+=head(340,"2. Cek warna di baris 3");cek(350,function(i,x,y){return shp("c",x,y,13,W[[1,2,0][i]])},["sudah ada","sudah ada","kurang"]);
s+=head(444,"3. Coret opsi yang tidak cocok");[["s",2,"A","warna"],["c",0,"B","bentuk"],["t",1,"C","bentuk"],["s",0,"D","cocok"]].forEach(function(o,i){var x=6+i*74,ok=i===3;s+=box(x,456,62,ok)+shp(o[0],x+31,487,14,W[o[1]])+tx(x+31,536,o[2]+": "+o[3],ok?G:R,12);if(!ok)s+='<path d="M'+(x+8)+' 464l46 46" stroke="'+R+'" stroke-width="3" stroke-linecap="round"/>'});
return fig(300,546,s,"Tiap baris memuat tiga bentuk dan tiga warna, masing-masing sekali. Jawaban: <b>D, kotak hitam</b>.","Soal matriks 3x3 bentuk dan warna, cara mengecek, dan empat opsi jawaban")};
F["Operasi garis (XOR)"]=function(){var Gl=function(ls,x,y){var s="";if(ls.indexOf("V")>=0)s+='<line x1="'+x+'" y1="'+(y-18)+'" x2="'+x+'" y2="'+(y+18)+'" stroke="'+K+'" stroke-width="3" stroke-linecap="round"/>';if(ls.indexOf("H")>=0)s+='<line x1="'+(x-18)+'" y1="'+y+'" x2="'+(x+18)+'" y2="'+y+'" stroke="'+K+'" stroke-width="3" stroke-linecap="round"/>';if(ls.indexOf("D")>=0)s+='<line x1="'+(x-13)+'" y1="'+(y-13)+'" x2="'+(x+13)+'" y2="'+(y+13)+'" stroke="'+K+'" stroke-width="3" stroke-linecap="round"/>';return s};return fig(248,72,box(6,6,60)+Gl("VH",36,36)+tx(80,42,"⊕",R,18)+box(94,6,60)+Gl("HD",124,36)+tx(168,42,"=",R,18)+box(182,6,60,1)+Gl("VD",212,36),"Garis mendatar muncul di sel 1 dan sel 2, jadi saling menghapus (XOR). Sisanya: garis tegak dan garis miring.","Operasi XOR dua garis")};
F["Aturan ganda baris dan kolom"]=function(){var COL=["#fff","#B9C0CC",K];var dt=function(n,fill,x,y){var s="",i,gap=14,start=x-(n-1)*gap/2;for(i=0;i<n;i++)s+='<circle cx="'+(start+i*gap)+'" cy="'+y+'" r="6" fill="'+fill+'" stroke="'+K+'" stroke-width="1.3"/>';return s};return fig(192,192,grid(function(r,c,x,y){return dt(r+1,COL[c],x,y)}),"Baris menentukan jumlah titik (1, 2, 3). Kolom menentukan warna (putih, abu, hitam). Baris 2 kolom 3: <b>2 titik hitam</b>.","Aturan ganda jumlah titik dan warna berdasarkan baris dan kolom")};
var A=[0,1,4],B=[1,2,7];
var RV=[
["Kotak latin",fig(192,192,grid(function(r,c,x,y){return shp(["c","s","t"][(r+c)%3],x,y,13,K)}),"Tiap baris dan kolom: lingkaran, kotak, segitiga masing-masing sekali. Yang kurang: <b>kotak</b>.","Kotak latin")],
["Bersarang",fig(192,192,grid(function(r,c,x,y){return shp(["c","s","t"][r],x,y+(r===2?3:0),20,"#fff")+shp(["c","s","t"][c],x,y+(r===2?9:0),6,K)}),"Bentuk luar ikut baris, bentuk dalam ikut kolom. Jawaban: <b>segitiga berisi segitiga</b>.","Bentuk bersarang")],
["Gabungan",fig(248,72,row(A,B,[0,1,2,4,7],"+"),"Semua titik dipakai. Titik yang dobel cukup sekali.","Gabungan titik")],
["Selisih",fig(248,72,row(A,B,[0,4],"−"),"Titik gambar 1 dikurangi yang juga ada di gambar 2.","Selisih titik")],
["Titik yang sama-sama ada dihapus",fig(248,72,row(A,B,[0,4,2,7],"⊕"),"Titik kembar hilang, sisanya digabung.","Titik kembar dihapus")],
["Irisan",fig(248,72,row(A,B,[1],"∩"),"Hanya titik yang ada di KEDUA gambar.","Irisan titik")],
["Penjumlahan jumlah",fig(248,72,row([0,8],[2,4,6],[0,2,4,6,8],"+"),"Yang dihitung banyaknya: 2 + 3 = <b>5</b> titik.","Penjumlahan jumlah titik")]];
function run(){
 document.querySelectorAll(".coret:not([data-yc])").forEach(function(c){var t=c.querySelector(".tt"),f=t&&F[t.textContent.trim()];if(!f)return;c.setAttribute("data-yc","1");c.querySelectorAll(".cz").forEach(function(z){z.remove()});c.insertAdjacentHTML("beforeend",f())});
 document.querySelectorAll("table:not([data-yc])").forEach(function(tb){var s=tb.textContent;if(s.indexOf("Kotak latin")<0||s.indexOf("Penjumlahan jumlah")<0||s.indexOf("Irisan")<0)return;tb.setAttribute("data-yc","1");var w=tb.closest(".tbw")||tb;w.insertAdjacentHTML("afterend",'<div class="yc-rv">'+RV.map(function(r){return '<div class="coret"><span class="tt">'+r[0]+'</span>'+r[1]+'</div>'}).join("")+'</div>')});
 document.querySelectorAll("table:not([data-yc])").forEach(function(tb){var s=tb.textContent;if(s.indexOf("Rotasi tetap")<0||s.indexOf("Ukuran mengecil")<0||s.indexOf("Dua aturan")<0)return;tb.setAttribute("data-yc","1");
  var dot=function(n){return function(x,y){var P=[[[0,0]],[[-8,0],[8,0]],[[0,-8],[-8,7],[8,7]],[[-8,-8],[8,-8],[-8,8],[8,8]]][n-1];return P.map(function(p){return shp("c",x+p[0],y+p[1],5,K)}).join("")}};
  var ln=function(d){return function(x,y){return '<line x1="'+x+'" y1="'+(y-13)+'" x2="'+x+'" y2="'+(y+13)+'" stroke="'+K+'" stroke-width="3.5" stroke-linecap="round" transform="rotate('+d+' '+x+' '+y+')"/>'}};
  var sz=function(r){return function(x,y){return shp("s",x,y,r,K)}},col=function(f){return function(x,y){return shp("c",x,y,11,f)}},two=function(d,f){return function(x,y){return shp("t",x,y,10,f,d)}};
  var R={"Rotasi tetap":[[ln(0),ln(45),ln(90),ln(135)],ln(180)],"Jumlah naik":[[dot(1),dot(2),dot(3)],dot(4)],"Jumlah turun":[[dot(4),dot(3),dot(2)],dot(1)],"Ukuran mengecil":[[sz(14),sz(10),sz(7)],sz(4)],"Warna bergantian":[[col(K),col("#fff"),col(K)],col("#fff")],"Dua aturan":[[two(0,K),two(90,"#fff"),two(180,K)],two(270,"#fff")]};
  var pic=function(list,ans){var w=list.length*42-4;return '<svg viewBox="-2 -2 '+(w+4)+' 42" width="'+(w+4)+'" aria-hidden="true" style="display:block;max-width:100%;height:auto;margin-bottom:5px">'+list.map(function(f,i){return box(i*42,0,38,ans)+f(i*42+19,19)}).join("")+'</svg>'};
  Array.prototype.forEach.call(tb.rows,function(r){var c=r.cells,d=c[0]&&R[c[0].textContent.trim()];if(!d||c.length<3)return;c[1].insertAdjacentHTML("afterbegin",pic(d[0]));c[2].insertAdjacentHTML("afterbegin",pic([d[1]],1))})});
}
var q=0;new MutationObserver(function(){if(!q)q=requestAnimationFrame(function(){q=0;run()})}).observe(document.getElementById("lesson")||document.body,{childList:true,subtree:true});run();
}catch(e){console.error(e)}})();
;

/* === script#152 #nas-coret-svg === */
(function(){try{
if(typeof MATERI==="undefined"||typeof MATERI.nas!=="string"||MATERI.nas.indexOf("nas-d1")>=0)return;
var S='stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"',N='fill="none" '+S;
function tx(x,y,z,t,c,b,a){return '<text x="'+x+'" y="'+y+'" font-size="'+z+'"'+(b?' font-weight="700"':'')+' text-anchor="'+(a||"middle")+'"'+(c?' class="'+c+'"':'')+'>'+t+'</text>'}
function p(d,extra){return '<path d="'+d+'" '+(extra||N)+'/>'}
function line(d,col){return p(d,'fill="none" stroke="'+col+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"')}
function box(d,col){return p(d,'style="fill:'+col+';fill-opacity:.28" '+S)}
/* stikmen: x, y kaki, tangan kiri [dx,dy], tangan kanan [dx,dy], sedih */
function man(x,y,l,r,sad){var s=y-31,h=y-45;return '<circle cx="'+x+'" cy="'+h+'" r="9" style="fill:var(--dwp)" '+S+'/>'+
p('M'+x+' '+(y-36)+'V'+(y-16)+'L'+(x-8)+' '+y+'M'+x+' '+(y-16)+'L'+(x+8)+' '+y+'M'+(x+l[0])+' '+(s+l[1])+'L'+x+' '+s+'L'+(x+r[0])+' '+(s+r[1]))+
p('M'+(x-3)+' '+(h-2)+'v.1M'+(x+3)+' '+(h-2)+'v.1M'+(x-4)+' '+(h+(sad?5:2))+'q4 '+(sad?-4:4)+' 8 0','fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"')}
function wrap(id,h,label,g,t,cap){return '<div class="dwg drz" id="'+id+'"><svg class="dw" viewBox="0 0 340 '+h+'" role="img" aria-label="'+label+'"><g filter="url(#bdwob)">'+g+'</g>'+t+'</svg><div class="dwc">'+cap+'</div></div>'}

/* 1: cita-cita & tujuan */
var g=line('M8 33q80 5 200 -1','#E5484D')+
box('M110 160q-24-6-14-34q-6-30 30-32q12-34 56-22q30-22 62-2q42-8 48 26q36 14 20 42q6 32-34 34q-22 24-60 10q-36 16-60-4q-40 6-48-18z','#3B82F6')+
'<circle cx="62" cy="138" r="3.5" '+N+'/><circle cx="78" cy="128" r="6" '+N+'/>'+
man(40,196,[-15,10],[19,-12])+line('M8 212q160 7 324 0','#1FA971')+
/* lindungi */
man(54,340,[-13,10],[30,-4])+box('M60 292q28-36 58 0q-14-8-29 0q-15-8-29 0z','#E5484D')+p('M84 274v32')+man(108,340,[-9,8],[9,8])+
/* sejahtera */
man(212,340,[-13,10],[26,2])+box('M238 307h30q-2 15-15 15t-15-15z','#FFB020')+p('M240 307q13-17 26 0')+man(300,340,[-15,-13],[15,-13])+
/* cerdas */
box('M78 380h76v46h-76z','#1FA971')+p('M90 426l-6 22M142 426l6 22')+man(42,448,[-13,10],[34,-14])+
/* tertib dunia */
'<circle cx="254" cy="423" r="22" style="fill:#3B82F6;fill-opacity:.25" '+S+'/>'+p('M232 423h44M254 401q-18 22 0 44M254 401q18 22 0 44')+man(208,448,[-13,8],[25,6])+man(300,448,[-25,6],[13,8]);
var t=tx(6,26,23,'Cita-cita = mimpinya','',1,'start')+tx(6,53,15,'alinea 2','sm',0,'start')+
['merdeka','bersatu','berdaulat','adil & makmur'].map(function(w,i){return tx(212,103+i*23,20,w,'',1)}).join('')+
tx(6,242,23,'Tujuan = tugasnya','rd',1,'start')+tx(334,242,15,'alinea 4','sm',0,'end')+
tx(85,362,18,'1. Lindungi','',1)+tx(255,362,18,'2. Sejahterakan','',1)+tx(116,408,19,'A B C','',1)+
tx(85,470,18,'3. Cerdaskan','',1)+tx(254,470,18,'4. Tertib dunia','',1)+
tx(170,503,20,'Hafalan: Lin – Ma – Cer – Tib','gr',1);
var d1=wrap('nas-d1',514,'Stikmen membayangkan cita-cita nasional, lalu empat tujuan nasional: lindungi, sejahterakan, cerdaskan, tertib dunia',g,t,
'<b>Cita-cita</b> itu keadaan yang diimpikan, <b>tujuan</b> itu hal yang dikerjakan. Nasionalisme bensinnya, sambil jaga identitas: bahasa, bendera, lambang, lagu, semboyan.');

/* 2: tangga sejarah & kerja bakti */
g=box('M6 190H114V160H224V130H334V242H6Z','#FFB020')+p('M114 190V242M224 160V242')+
man(40,190,[-13,10],[20,8])+man(80,190,[-20,8],[13,10])+
man(166,160,[-16,-12],[16,-12])+
man(262,130,[-14,-14],[20,-6])+p('M282 128V48')+box('M282 48q16-6 32 0v12q-16-6-32 0z','#E5484D')+p('M282 60q16-6 32 0v12q-16-6-32 0')+
[[26,'#E5484D'],[138,'#1FA971'],[250,'#3B82F6']].map(function(h){var x=h[0];return box('M'+x+' 344v-32l32-22l32 22v32z',h[1])+p('M'+(x+25)+' 344v-17h14v17')}).join('')+
[58,170,282].map(function(x){return man(x,400,[8,12],[18,8])+p('M'+(x+2)+' 366L'+(x+30)+' 396m-8 5l14-10m-10 13l14-10')}).join('')+
line('M10 408H330','currentColor')+line('M14 419q20-7 40 0t40 0t40 0t40 0t40 0t40 0t40 0t32 0','#3B82F6')+
man(46,556,[-13,10],[28,-8],1)+p('M86 484h150v34h-130l-24 12l8-16h-4z')+man(294,556,[-9,13],[9,13],1)+
line('M156 532l28 24M184 532l-28 24','#E5484D')+line('M8 572q160 6 324 0','#1FA971');
t=tx(6,26,23,'Tangga sejarah','',1,'start')+tx(166,92,19,'“Satu!”','bl',1)+tx(228,62,19,'Merdeka!','rd',1)+
tx(60,214,21,'1908','',1)+tx(60,233,15,'berorganisasi')+
tx(169,186,21,'1928','',1)+tx(169,207,15,'1 tanah air,')+tx(169,225,15,'1 bahasa')+
tx(279,162,21,'1945','',1)+tx(279,185,15,'berani')+tx(279,203,15,'merdeka')+
tx(6,276,23,'Kerja bakti = nasionalisme','gr',1,'start')+
tx(170,444,18,'rumah beda, got dibersihkan bareng','',1)+
tx(6,476,23,'Chauvinisme','rd',1,'start')+tx(161,508,18,'“Kampung lu jelek!”','rd',1)+
tx(170,598,20,'Di soal: menyatukan atau memecah?','',1)+tx(100,621,19,'satu = ✓','gr',1)+tx(240,621,19,'pecah = ✗','rd',1);
var d2=wrap('nas-d2',632,'Stikmen menaiki tangga sejarah 1908, 1928, 1945, kerja bakti membersihkan got, dan contoh chauvinisme menghina kampung sebelah',g,t,
'Nasionalisme itu bukan sekadar bangga, tapi mau <b>mendahulukan kepentingan bangsa</b>. Kalau sampai merendahkan yang lain, itu chauvinisme.');

MATERI.nas=MATERI.nas.replace(/<h4>Cita-cita dan tujuan nasional<\/h4>\s*<ul>[\s\S]*?<\/ul>/,function(m){return m+d1})
.replace(/<h4>Pahami dulu: penjelasan runtut dan analogi<\/h4>[\s\S]*?<div class="anx">[\s\S]*?<\/div>/,function(m){return m+d2});
/* 3: istilah mirip */
g=line('M8 33q80 5 200 -1','#E5484D')+
man(46,112,[8,6],[22,-2])+p('M76 112V48')+box('M76 48h34v22h-34z','#E5484D')+box('M28 52c-12-9-9-20 0-13c9-7 12 4 0 13z','#E5484D')+
man(46,207,[-12,8],[24,2])+box('M72 160q16 8 30 0q2 30-15 40q-17-10-15-40z','#3B82F6')+p('M128 166l-22 8m8-9l-8 9l11 3M130 192l-24-5m10-5l-10 5l8 8')+
man(46,302,[-12,10],[26,0])+box('M72 250h34v42h-34z','#1FA971')+p('M78 262h22M78 272h22M78 282h14')+
box('M14 372h46v28H14z','#FFB020')+man(37,372,[-9,10],[30,6])+man(108,400,[-9,12],[9,12],1)+line('M124 340l16 16m0-16l-16 16','#E5484D')+
[124,219,314].map(function(y){return p('M10 '+y+'q40 -5 80 0t80 0t80 0t80 0','fill="none" stroke="currentColor" stroke-opacity=".3" stroke-width="2" stroke-dasharray="5 6"')}).join('');
t=tx(6,26,23,'4 istilah mirip','',1,'start')+
[['Cinta tanah air','gr','sayang & bangga','sikap batin',64],['Patriotisme','bl','berani &','rela berkorban',159],['Bela negara','','tindakan nyata,','kewajiban warga',254],['Chauvinisme','rd','merendahkan','bangsa lain ✗',349]]
.map(function(r){return tx(154,r[4],22,r[0],r[1],1,'start')+tx(154,r[4]+22,17,r[2],'',0,'start')+tx(154,r[4]+41,17,r[3],'',0,'start')}).join('');
var d3=wrap('nas-d3',412,'Empat stikmen: cinta tanah air memeluk bendera, patriotisme menahan serangan dengan tameng, bela negara menjalankan kewajiban, chauvinisme merendahkan orang lain',g,t,
'Cuma rasa: <b>cinta tanah air</b>. Ada pengorbanan: <b>patriotisme</b>. Ada aksi atau kewajiban: <b>bela negara</b>. Ada merendahkan: <b>chauvinisme</b>.');

/* 4: kilas cepat */
g=line('M8 33q80 5 150 -1','#E5484D')+line('M10 138H330','#FFB020')+
man(55,134,[-13,10],[20,0])+box('M72 94h24v18H72z','#3B82F6')+
man(170,134,[-18,-12],[18,-12])+
man(272,134,[-12,10],[20,-6])+p('M292 130V56')+box('M292 56h30v11h-30z','#E5484D')+p('M292 67h30v11h-30')+
man(170,344,[-30,-40],[30,-40])+box('M116 240h108v30H116z','#E5484D')+box('M28 314h80v30H28z','#3B82F6')+box('M232 314h80v30h-80z','#FFB020')+
man(55,462,[-13,2],[13,2],1)+man(170,462,[-20,-8],[20,-8],1)+man(285,462,[10,6],[-10,6],1)+
[55,170,285].map(function(x){return line('M'+(x+18)+' 408l16 16m0-16l-16 16','#E5484D')}).join('');
t=tx(6,26,23,'Tiga tonggak','',1,'start')+
[[55,'1908','Budi Utomo'],[170,'1928','Sumpah Pemuda'],[285,'1945','Proklamasi']].map(function(r){return tx(r[0],162,20,r[1],'',1)+tx(r[0],181,15,r[2])}).join('')+
tx(6,222,23,'Inti','gr',1,'start')+tx(170,262,21,'BANGSA','',1)+tx(68,335,18,'pribadi')+tx(272,335,18,'golongan')+tx(170,365,18,'bangsa ditaruh paling atas','gr',1)+
tx(6,395,23,'Lawan','rd',1,'start')+
[[55,'chauvinisme','sok paling hebat'],[170,'separatisme','mau pisah'],[285,'primordialisme','suku sendiri']].map(function(r){return tx(r[0],483,17,r[1],'rd',1)+tx(r[0],501,14,r[2],'sm')}).join('');
var d4=wrap('nas-d4',510,'Tiga tonggak sejarah, inti nasionalisme yaitu bangsa di atas pribadi dan golongan, serta tiga lawannya',g,t,
'Ingat tiga hal: <b>08 – 28 – 45</b>, <b>bangsa di atas</b>, dan lawannya <b>Chau – Sep – Prim</b>.');

/* 5: keluarga satu rumah */
g=line('M8 33q80 5 230 -1','#E5484D')+
box('M18 104L124 46L230 104z','#E5484D')+box('M30 104h188v96H30z','#FFB020')+
man(62,194,[-13,10],[19,4])+man(100,194,[-19,4],[13,10])+man(150,194,[8,12],[18,8])+p('M152 160l28 30m-8 5l14-10m-10 13l14-10')+
man(196,194,[-12,10],[22,-12])+man(298,200,[-22,-12],[12,10])+
box('M10 308l36-30l36 30v42H10z','#FFB020')+man(112,350,[-12,8],[30,2])+man(284,350,[-10,12],[10,12],1)+line('M158 320h84m-10-7l10 7l-10 7','#E5484D')+p('M142 262h176v30H162l-24 10l10-14z')+
box('M20 392h130v94H20z','#3B82F6')+man(85,480,[12,5],[-12,5],1)+p('M150 486v-60')+
box('M16 538h140l-10 20l10 22l-10 22l10 24H16z','#FFB020')+box('M224 530h96v90h-96l10-22l-10-22l10-22z','#1FA971')+man(190,622,[30,-8],[30,2])+man(62,622,[-13,10],[13,10],1);
t=tx(6,26,23,'Keluarga besar, satu rumah','',1,'start')+
tx(170,226,20,'Nasionalisme: rawat, rukun, ramah','gr',1)+
tx(6,254,22,'Chauvinisme','rd',1,'start')+tx(236,283,17,'“Rumahku paling oke!”','rd')+tx(200,372,17,'tamu diusir')+
tx(236,420,20,'Primordialisme','rd',1)+tx(236,444,17,'“Kamarku aja!”')+tx(236,466,17,'urus diri sendiri')+
tx(6,521,22,'Separatisme','rd',1,'start')+tx(170,648,18,'mau pisahin kamar dari rumah');
var d5=wrap('nas-d5',660,'Rumah keluarga besar yang rukun dan ramah, dibandingkan penghuni yang mengusir tamu, mengurung diri di kamar, dan memisahkan kamar dari rumah',g,t,
'Nasionalisme sayang rumah <b>tanpa memusuhi tamu</b>. Usir tamu: chauvinisme. Urus kamar sendiri: primordialisme. Copot kamar: separatisme.');

function after(h,d){var s=MATERI.nas,i=s.indexOf("<h4>"+h+"</h4>");if(i<0){console.warn("coret: judul tidak ketemu",h);return}var j=s.indexOf("<h4",i+4);if(j<0)j=s.length;MATERI.nas=s.slice(0,j)+d+s.slice(j)}
after("Beda dengan istilah yang mirip",d3);after("Kilas cepat",d4);after("Analogi: keluarga besar dalam satu rumah",d5);
/* 6: kilas cepat integritas */
var bub=function(y){return box('M130 '+y+'h196v32H130z','#3B82F6')};
g=line('M8 33q80 5 130 -1','#E5484D')+man(50,158,[-13,10],[22,6])+bub(46)+bub(88)+bub(130)+
p('M60 108L128 62M60 116L128 104M74 133L128 146','fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="3 5" stroke-linecap="round"')+
man(40,292,[-12,10],[26,0])+box('M66 252h28v24H66z','#E5484D')+p('M80 252v24M80 252q-14-14-9 0M80 252q14-14 9 0')+
man(154,292,[-26,-6],[24,6])+line('M122 243v22','#E5484D')+line('M190 270h38m-9-7l9 7l-9 7','#1FA971')+
box('M236 246l46-28l46 28z','#FFB020')+box('M242 246h80v46h-80z','#FFB020')+p('M256 266v26M308 266v26')+
man(45,438,[-13,10],[24,-2])+p('M60 405h22M71 405q0-12 0 0q-9-12 -9 0')+
man(128,438,[-13,10],[20,0])+box('M148 396h20v24h-20z','#1FA971')+p('M152 404l4 4l8-8')+
man(212,438,[-13,10],[13,10])+box('M196 382l16-8l16 8l-16 7z','#3B82F6')+
man(295,438,[-14,2],[14,2])+box('M295 384c-14-9-10-20 0-12c10-8 14 3 0 12z','#E5484D')+
man(85,550,[-12,10],[20,-6])+p('M105 546v-62')+box('M105 484h24v16h-24z','#E5484D')+
man(170,550,[-18,-8],[18,-8])+p('M146 503q24-34 48 0m-9-5l9 5l1-11')+
man(238,550,[-13,8],[17,6])+man(272,550,[-17,6],[13,8]);
t=tx(6,26,23,'Satu kata','',1,'start')+tx(228,68,18,'pikir: jujur','',1)+tx(228,110,18,'ucap: jujur','',1)+tx(228,152,18,'tindak: jujur','',1)+
tx(6,200,23,'Gratifikasi','rd',1,'start')+tx(282,284,18,'KPK','',1)+tx(60,316,16,'dikasih hadiah')+tx(154,316,16,'tolak dulu')+tx(282,316,16,'lapor')+
tx(170,340,19,'kalau diterima: maks. 30 hari kerja','rd',1)+
tx(6,368,23,'BerAKHLAK','gr',1,'start')+
[[45,458,'Ber-Pelayanan'],[128,458,'Akuntabel'],[212,458,'Kompeten'],[295,458,'Harmonis'],[85,570,'Loyal'],[170,570,'Adaptif'],[255,570,'Kolaboratif']].map(function(r){return tx(r[0],r[1],15,r[2],'',1)}).join('');
var d6=wrap('int-d6',582,'Satu kata antara pikiran, ucapan, dan tindakan; gratifikasi ditolak atau dilaporkan ke KPK; tujuh stikmen nilai BerAKHLAK',g,t,
'<b>Integritas</b>: pikir, ucap, tindak sama. <b>Gratifikasi</b>: lapor KPK paling lambat 30 hari kerja. <b>BerAKHLAK</b>: Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif.');
if(typeof MATERI.int==="string"){var s=MATERI.int,i=s.indexOf("<h4>Kilas cepat</h4>");if(i<0)console.warn("coret: Kilas cepat integritas tidak ketemu");else{var j=s.indexOf("<h4",i+4);if(j<0)j=s.length;MATERI.int=s.slice(0,j)+d6+s.slice(j)}}
/* 7: urutan jawaban integritas */
var Y=[112,204,296,388,480];
g=line('M8 33q80 5 230 -1','#E5484D')+
Y.map(function(y){return '<circle cx="18" cy="'+(y-56)+'" r="12" style="fill:#FFD66B;fill-opacity:.6" '+S+'/>'+p('M10 '+(y+12)+'q40 -5 80 0t80 0t80 0t80 0','fill="none" stroke="currentColor" stroke-opacity=".3" stroke-width="2" stroke-dasharray="5 6"')}).join('')+
man(52,112,[-13,10],[24,-8])+p('M76 66v20','fill="none" stroke="#E5484D" stroke-width="4" stroke-linecap="round"')+box('M98 72h34v22H98z','#1FA971')+p('M98 72l17 12l17-12')+line('M104 56l20 20m0-20l-20 20','#E5484D')+
man(52,204,[-13,10],[22,2])+box('M76 150q16 8 30 0q2 30-15 40q-17-10-15-40z','#3B82F6')+box('M110 176h26v26h-26z','#FFB020')+
man(46,296,[-13,10],[26,-2])+p('M72 262h18v22H72zM76 269h10m-10 7h10')+box('M96 268h40v8H96z','#FFB020')+p('M101 276v20M131 276v20')+man(122,296,[-13,8],[10,8])+
man(60,388,[-13,10],[14,-22])+p('M96 386l6-24h8l-4 10l6 6l-4 8zm22 0l-3-9l6-6l-5-9h8l6 24z')+
man(56,480,[-8,12],[8,12],1)+line('M92 440l28 28m0-28l-28 28','#E5484D')+
box('M10 500h320v100H10z','#E5484D')+man(44,590,[-13,10],[22,-2])+box('M66 546h26v22H66z','#FFB020')+p('M79 546v22M79 546q-13-13-8 0M79 546q13-13 8 0');
t=tx(6,26,23,'Urutan pilih jawaban','',1,'start')+
Y.map(function(y,n){return tx(18,y-50,17,n+1,'',1)}).join('')+
[['Jangan ikut melanggar','perintah salah &','imbalan: gugur'],['Selamatkan publik','uang, data, layanan','negara aman'],['Lapor jalur resmi','atasan / inspektorat,','bukan medsos'],['Jujur walau berisiko','akui salah,','jangan ditutupi'],['Hindari opsi pasif','diam / asal aman','= jawaban lemah']]
.map(function(r,n){var y=Y[n];return tx(148,y-60,20,r[0],n===4?'rd':'gr',1,'start')+tx(148,y-37,17,r[1],'',0,'start')+tx(148,y-17,17,r[2],'',0,'start')}).join('')+
tx(108,526,20,'Jebakan!','rd',1,'start')+tx(108,550,17,'terlanjur diterima?','',0,'start')+tx(108,570,17,'lapor KPK / UPG','',1,'start')+tx(108,590,17,'maks. 30 hari kerja','rd',1,'start')+
tx(106,358,16,'ups!','rd',1)+tx(78,425,17,'zzz…','',1);
var d7=wrap('int-d7',610,'Lima urutan memilih jawaban integritas: jangan ikut melanggar, selamatkan kepentingan publik, lapor jalur resmi, jujur, hindari pasif',g,t,
'Cek berurutan: <b>tolak, selamatkan, lapor, jujur</b>, dan coret opsi yang <b>cuma diam</b>.');
if(typeof MATERI.int==="string"){var u=MATERI.int,a=u.indexOf("<h4>Urutan memilih jawaban soal integritas</h4>");if(a<0)console.warn("coret: Urutan integritas tidak ketemu");else{var b=u.indexOf("<h4",a+4);if(b<0)b=u.length;MATERI.int=u.slice(0,b)+d7+u.slice(b)}}
/* 8: lima sisi integritas (ganti diagram lingkaran ASN) */
var dash='fill="none" stroke="#D99A0B" stroke-width="2.4" stroke-dasharray="5 6" stroke-linecap="round"';
g=line('M8 33q80 5 210 -1','#E5484D')+p('M170 140V204M194 232L252 196M192 268L238 322M148 268L102 322M146 232L88 196',dash)+
'<circle cx="170" cy="247" r="40" style="fill:#FFD66B;fill-opacity:.4" '+S+'/>'+man(170,276,[-14,-8],[14,-8])+
man(150,112,[-13,10],[26,0])+box('M176 74h28v18h-28z','#1FA971')+man(220,112,[-24,2],[10,10])+
man(285,214,[-17,-22],[17,-22])+box('M263 138h44v20h-44z','#3B82F6')+
man(265,368,[-14,0],[14,6])+p('M214 368h10m8 0h10M292 368h10m8 0h10')+
man(65,368,[-12,10],[26,-6])+box('M104 322c18 8 18 40 0 42s-18-34 0-42z','#FFB020')+line('M93 318v30','#E5484D')+
man(46,214,[-13,10],[22,-4])+p('M68 210v-62')+box('M68 148h30v11H68z','#E5484D')+p('M68 159h30v11H68');
t=tx(6,26,23,'Lima sisi integritas','',1,'start')+tx(170,306,19,'ASN','',1)+
tx(170,134,17,'Kejujuran','gr',1)+tx(285,234,16,'Tanggung','gr',1)+tx(285,251,16,'jawab','gr',1)+tx(265,390,17,'Konsistensi','gr',1)+
tx(72,390,17,'Keteguhan moral','gr',1)+tx(58,234,16,'Komitmen','gr',1)+tx(58,251,16,'bangsa/negara','gr',1);
var d8=wrap('int-d8',398,'Stikmen ASN dikelilingi lima sisi integritas: kejujuran, tanggung jawab, konsistensi, keteguhan moral, komitmen pada bangsa dan negara',g,t,
'Kembalikan yang bukan hak, pikul tugas lu, langkah tetap sama, tahan godaan, setia pada negara.');

/* 9: satu bangunan lima tiang */
var X=[40,105,170,235,300],K5=['jujur','tanggung','konsisten','moral','bangsa'];
g=line('M8 33q80 5 220 -1','#E5484D')+box('M20 88L170 48L320 88z','#1FA971')+
X.map(function(x){return box('M'+(x-9)+' 88h18v92h-18z','#FFB020')}).join('')+
box('M20 260L170 292L320 260v24L170 316L20 284z','#E5484D')+
[[40,288],[105,302],[235,302],[300,288]].map(function(c){return box('M'+(c[0]-9)+' '+c[1]+'h18V380h-18z','#FFB020')}).join('')+
box('M158 380l3-18l9 7l8-9l3 20z','#FFB020')+man(170,378,[-20,-14],[20,-14],1)+
man(35,520,[-13,10],[22,-6])+man(112,520,[-13,10],[24,0])+box('M136 482h24v18h-24z','#1FA971')+
man(250,520,[-13,10],[28,6])+box('M280 484h36v28h-36z','#FFB020')+line('M205 440v100','currentColor')+line('M64 478l14 2','#3B82F6');
t=tx(6,26,23,'Satu bangunan, lima tiang','',1,'start')+tx(170,78,17,'INTEGRITAS','',1)+
X.map(function(x,n){return tx(x,200,15,K5[n],'',1)}).join('')+
tx(6,240,21,'Satu tiang runtuh = goyah','rd',1,'start')+tx(170,402,17,'konsisten patah!','rd',1)+
tx(100,545,17,'diawasi: jujur','gr',1)+tx(100,564,15,'(ada bos)','sm')+tx(272,545,17,'sendirian: comot','rd',1)+tx(272,564,15,'= tidak konsisten','sm');
var d9=wrap('int-d9',576,'Bangunan integritas dengan lima tiang yang kokoh, lalu goyah saat tiang konsistensi patah karena jujur hanya saat diawasi',g,t,
'Lima tiang harus berdiri semua. <b>Jujur cuma saat diawasi</b> = tidak konsisten, jadi integritasnya goyah.');
if(typeof MATERI.int==="string"){
var re=/<div style="[^"]*"><svg viewBox="0 0 360 232"[^>]*aria-label="Lima sisi integritas[\s\S]*?<\/svg><\/div>/;
if(re.test(MATERI.int))MATERI.int=MATERI.int.replace(re,function(){return d8});else console.warn("coret: diagram ASN tidak ketemu");
var w=MATERI.int,c=w.indexOf("<h4>Gambar: integritas itu satu kesatuan");if(c<0)console.warn("coret: judul Gambar tidak ketemu");else{var e=w.indexOf("<h4",c+4);if(e<0)e=w.length;MATERI.int=w.slice(0,e)+d9+w.slice(e)}}
/* 10: lima nilai dasar bela negara */
g=line('M8 33q80 5 250 -1','#E5484D')+
man(70,140,[8,6],[22,-2])+p('M100 140V66')+box('M100 66h32v22h-32z','#E5484D')+box('M50 78c-12-9-9-20 0-13c9-7 12 4 0 13z','#E5484D')+
man(232,140,[-14,2],[23,6])+man(278,140,[-23,6],[14,2])+box('M255 52c-17 0-18 24-6 30v8h12v-8c12-6 11-30-6-30z','#FFB020')+
man(55,295,[-13,10],[16,-17])+box('M86 224h44v36q-4 18-22 26q-18-8-22-26z','#FFB020')+
box('M214 262q24 11 46 0q2 24-23 33q-25-9-23-33z','#3B82F6')+man(237,295,[-18,-2],[18,-2])+man(298,295,[-9,10],[9,10],1)+p('M186 252l16 14m-9-1l9 1l-2-9')+
man(85,450,[-26,-20],[26,-20])+p('M45 399h80')+box('M37 387h10v24H37zM123 387h10v24h-10z','#1FA971')+
box('M212 416h92v34h-92z','#FFB020')+box('M222 394h72v22h-72z','#E5484D')+[234,246,258,270].map(function(x){return p('M'+x+' 394v-14m0-7v.1')}).join('')+p('M282 394v-14','fill="none" stroke="#E5484D" stroke-width="2.4" stroke-dasharray="3 4"');
t=tx(6,26,23,'Lima nilai bela negara','',1,'start')+
[[85,164,'1. Cinta','tanah air'],[255,164,'2. Sadar berbangsa','& bernegara'],[85,319,'3. Yakin Pancasila','ideologi negara'],[255,319,'4. Rela','berkorban'],[85,474,'5. Kemampuan awal','bela negara']]
.map(function(r){return tx(r[0],r[1],18,r[2],'gr',1)+tx(r[0],r[1]+18,16,r[3])}).join('')+
tx(255,474,18,'Kue 5 bahan','rd',1)+tx(255,492,16,'kurang 1 = gak lengkap')+
tx(170,526,19,'Hafalan: Cin – Sa – Ya – Re – Mam','bl',1);
var d10=wrap('bela-d10',540,'Lima stikmen nilai dasar bela negara: cinta tanah air, sadar berbangsa, yakin Pancasila, rela berkorban, kemampuan awal, dengan analogi kue',g,t,
'<b>Cinta</b> tanah air, <b>sadar</b> berbangsa, <b>yakin</b> Pancasila, <b>rela</b> berkorban, <b>mampu</b> membela. Kurang satu, belum lengkap.');
if(typeof MATERI.bela==="string"){var q=MATERI.bela,m=q.indexOf("<h4>Lima nilai dasar bela negara</h4>");if(m<0)console.warn("coret: Lima nilai tidak ketemu");else{var z=q.indexOf("<h4",m+4);if(z<0)z=q.length;MATERI.bela=q.slice(0,z)+d10+q.slice(z)}}
/* 11: empat anak tangga bela negara */
g=line('M8 33q80 5 260 -1','#E5484D')+
box('M6 250H90V205H172V160H254V115H336V300H6Z','#1FA971')+p('M90 250V300M172 205V300M254 160V300')+
man(46,250,[-13,10],[13,-2])+box('M70 218c-14-10-10-22 0-14c10-8 14 4 0 14z','#E5484D')+
man(128,205,[-13,10],[17,-17])+'<circle cx="155" cy="141" r="10" style="fill:#FFD66B;fill-opacity:.8" '+S+'/>'+p('M151 154h8M155 124v-7M171 141h7M139 141h-7')+
man(210,160,[-13,10],[6,6])+box('M222 118h26v14q-3 14-13 19q-10-5-13-19z','#FFB020')+
man(284,115,[-13,10],[22,-12])+p('M306 113V48')+box('M306 48h28v10h-28z','#E5484D')+p('M306 58h28v10h-28')+
line('M20 312H318m-10-7l10 7l-10 7','#3B82F6');
t=tx(6,26,23,'4 anak tangga bela negara','',1,'start')+
tx(48,271,17,'1. Rasa','',1)+tx(48,290,15,'cinta')+
tx(131,228,17,'2. Sadar','',1)+tx(131,247,15,'berbangsa')+
tx(213,183,17,'3. Yakin','',1)+tx(213,202,15,'Pancasila')+
tx(295,138,17,'4. Aksi','rd',1)+tx(295,157,15,'rela')+tx(295,175,15,'berkorban')+
tx(235,148,15,'★','',1)+
tx(8,336,16,'sikap batin','',0,'start')+tx(334,336,16,'paling konkret','rd',1,'end');
var d11=wrap('bela-d11',346,'Stikmen menaiki empat anak tangga bela negara: rasa cinta, sadar berbangsa, yakin Pancasila, lalu aksi rela berkorban',g,t,
'Makin ke atas makin konkret. Ingat juga nilai dasar ke-5 yang tidak ada di tangga ini: <b>kemampuan awal bela negara</b>.');
if(typeof MATERI.bela==="string"){var k=MATERI.bela,h=k.indexOf("<h4>Gambar: empat anak tangga bela negara");if(h<0)console.warn("coret: tangga bela negara tidak ketemu");else{var n=k.indexOf("<h4",h+4);if(n<0)n=k.length;MATERI.bela=k.slice(0,n)+d11+k.slice(n)}}
/* 12-14: figural (tabel aturan, dua catatan, arsiran) */
var ST='fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"';
function fg(x,y,r,mx,sc){return '<g transform="translate('+x+' '+y+') rotate('+(r||0)+') scale('+((sc||1)*(mx?-1:1))+' '+(sc||1)+')"><circle cx="0" cy="-18" r="7" '+ST+'/><path d="M0-11V6L-7 20M0 6L7 20M-10 2L0-6L12-6V-27" '+ST+'/><path d="M12-27h13v9H12z" fill="#E5484D" stroke="currentColor" stroke-width="1.6"/></g>'}
function dot(x,y,f){return '<circle cx="'+x+'" cy="'+y+'" r="11" style="fill:'+f+'" '+S+'/>'}
function tri(x,y,f){return '<path d="M'+x+' '+(y-12)+'l13 22h-26z" style="fill:'+f+'" '+S+'/>'}
function arrow(x,y){return line('M'+x+' '+y+'h26m-8-6l8 6l-8 6','#1FA971')}
function cross(x,y){return line('M'+(x-7)+' '+(y-7)+'l14 14m0-14l-14 14','#E5484D')}
var R=[95,175,255,335,415,495];
g=line('M8 33q80 5 250 -1','#E5484D')+R.map(function(y,n){return arrow(177,y)+cross(327,y)+(n<5?p('M8 '+(y+40)+'q40 -5 80 0t80 0t80 0t80 0','fill="none" stroke="currentColor" stroke-opacity=".3" stroke-width="2" stroke-dasharray="5 6"'):'')}).join('')+
fg(150,95)+fg(238,95,90)+fg(295,95,0,1)+
fg(150,175)+fg(238,175,180)+fg(295,175,0,1)+
dot(150,255,'#111')+dot(238,255,'#fff')+dot(295,255,'#999')+
[142,160].map(function(x){return fg(x,335,0,0,.6)}).join('')+[220,238,256].map(function(x){return fg(x,335,0,0,.6)}).join('')+[277,289,301,313].map(function(x){return fg(x,335,0,0,.45)}).join('')+
fg(150,415,0,0,.65)+fg(238,415,0,0,1.25)+box('M284 404h22v22h-22z','#3B82F6')+
fg(150,495,0,0,.65)+fg(236,495,90,0,1.2)+fg(295,495,0,0,1.2);
t=tx(6,26,23,'6 aturan versi stikmen','',1,'start')+tx(150,56,15,'A','',1)+tx(236,56,15,'jadi','gr',1)+tx(303,56,15,'jebakan','rd',1)+
[['Rotasi 90°','searah jarum'],['Rotasi 180°','jungkir balik'],['Warna dibalik','hitam ↔ putih'],['Jumlah','cari selisih'],['Ukuran','besar-kecil'],['Dua aturan','satu-satu']].map(function(r,n){return tx(6,R[n]-3,18,r[0],'',1,'start')+tx(6,R[n]+17,15,r[1],'sm',0,'start')}).join('');
var d12=wrap('fig-d12',540,'Stikmen berbendera menunjukkan enam aturan figural: rotasi 90, rotasi 180, warna dibalik, jumlah, ukuran, dan dua aturan sekaligus',g,t,
'Pakai <b>bendera</b> sebagai penanda arah: rotasi memindahkan bendera mengikuti putaran, cermin menukar kiri-kanan.');

var L=function(x,tr){return '<g transform="translate('+x+' 285) '+tr+'"><path d="M-10-20V16H14" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>'};
g=line('M8 33q80 5 220 -1','#E5484D')+dot(40,68,'#fff')+arrow(82,68)+dot(140,68,'#111')+dot(168,68,'#111')+
tri(28,122,'#fff')+tri(58,122,'#fff')+arrow(82,122)+tri(130,122,'#111')+tri(160,122,'#111')+tri(190,122,'#111')+
arrow(82,172)+tri(130,172,'#fff')+tri(160,172,'#fff')+tri(190,172,'#fff')+cross(220,172)+
L(60,'')+L(170,'rotate(90)')+L(280,'scale(-1 1)')+
man(60,424,[10,2],[30,0])+box('M86 378l30-8l8 28l-30 8z','#FFB020')+line('M82 368q24-20 42 2m-1-11l1 11l-11-2','#3B82F6')+
man(230,424,[10,4],[28,2])+box('M258 380q14-8 24 0v28q-10-8-24 0z','#FFB020')+p('M282 380q14-8 24 0v28q-10-8-24 0')+line('M298 370q-16-18-32 0m0-10v10h10','#E5484D');
t=tx(6,26,23,'Dua aturan sekaligus','',1,'start')+tx(262,66,17,'aturan 1: +1')+tx(262,86,17,'aturan 2: hitam')+tx(262,127,19,'✓ benar','gr',1)+tx(262,170,15,'baru aturan 1','rd',1)+
tx(6,232,23,'Rotasi bukan cermin','',1,'start')+tx(60,332,17,'asli','',1)+tx(170,332,17,'putar 90°','gr',1)+tx(280,332,17,'cermin','rd',1)+
tx(80,448,16,'putar kertas = rotasi','gr',1)+tx(260,448,16,'balik halaman = cermin','rd',1);
var d13=wrap('fig-d13',460,'Contoh dua aturan sekaligus dengan lingkaran dan segitiga, serta huruf L diputar dibanding dicerminkan',g,t,
'Kerjakan <b>satu aturan sampai selesai</b>, baru aturan kedua. Untuk arah: putar kertasnya, jangan dibalik.');

function hatch(x,y,s,k){var d='',c;if(k==='h'||k==='v'){for(c=8;c<s;c+=9)d+=k==='h'?'M'+x+' '+(y+c)+'h'+s:'M'+(x+c)+' '+y+'v'+s}else{for(c=10;c<2*s;c+=10){var a=Math.max(0,c-s),b=Math.min(c,s);d+='M'+(k==='a'?x+a:x+s-a)+' '+(y+b)+'L'+(k==='a'?x+b:x+s-b)+' '+(y+a)}}return '<path d="'+d+'" fill="none" stroke="currentColor" stroke-width="1.6"/>'}
function sq(x,y,s){return p('M'+x+' '+y+'h'+s+'v'+s+'h-'+s+'z')}
function pair(x,y,a,b){return hatch(x,y,64,a)+hatch(x+28,y+28,64,b)+'<rect x="'+(x+28)+'" y="'+(y+28)+'" width="36" height="36" style="fill:var(--dwp)"/>'+sq(x,y,64)+sq(x+28,y+28,64)}
g=line('M8 33q80 5 250 -1','#E5484D')+pair(12,52,'a','b')+arrow(116,98)+hatch(156,70,56,'a')+hatch(156,70,56,'b')+sq(156,70,56)+
pair(12,182,'h','v')+arrow(116,228)+hatch(156,200,56,'h')+hatch(156,200,56,'v')+sq(156,200,56)+
man(272,142,[-10,-12],[13,10])+man(272,272,[-30,-14],[14,-14])+
hatch(156,300,44,'h')+sq(156,300,44)+cross(220,322);
t=tx(6,26,23,'Arsiran tumpang tindih','',1,'start')+tx(46,160,17,'(1)','',1)+tx(184,148,17,'(2) gabung','gr',1)+tx(46,290,17,'(3)','',1)+tx(184,278,17,'(4) gabung','gr',1)+
tx(300,86,28,'?','bl',1)+tx(304,214,19,'nah!','gr',1)+tx(236,328,16,'cuma satu arsiran','rd',1,'start')+tx(12,328,16,'jebakan:','rd',1,'start');
var d14=wrap('fig-d14',356,'Dua persegi bertumpuk berarsir digabung menjadi satu kotak dengan kedua arsiran, aturan yang sama dipakai pada gambar tiga untuk mendapat gambar empat',g,t,
'Dari (1) ke (2): <b>kedua arsiran digabung</b>. Pakai aturan yang sama dari (3) ke (4).');

Object.keys(MATERI).forEach(function(key){var v=MATERI[key];if(typeof v!=="string")return;
function end(h){var i=v.indexOf(h);if(i<0)return -1;var j=v.indexOf("<h4",i+h.length);return j<0?v.length:j}
function put(j,d){if(j>=0)v=v.slice(0,j)+d+v.slice(j)}
var H="<h4>Tabel: aturan yang sering keluar dan cara mengecek</h4>",i=v.indexOf(H);
if(i>=0){put(end(H),d13);var e=v.indexOf("</table></div>",i);if(e>=0)put(e+14,d12)}
put(end("<h4>Tipe 1: analogi arsiran tumpang tindih</h4>"),d14);
MATERI[key]=v});
/* 15: pahami dulu analogi gambar (filter foto) */
function panah(x,y,r,sc){return '<g transform="translate('+x+' '+y+') rotate('+r+') scale('+(sc||1)+')"><path d="M0 24V-22M-13-8L0-23L13-8" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>'}
function frame(x,y,s){return box('M'+x+' '+y+'h'+s+'v'+s+'h-'+s+'z','#FFB020')}
g=line('M8 33q80 5 240 -1','#E5484D')+
frame(14,48,80)+fg(52,94)+frame(246,48,80)+fg(286,88,90)+arrow(157,88)+
frame(14,146,80)+panah(54,186,0)+frame(246,146,80)+panah(286,186,90)+arrow(157,186)+
frame(60,272,60)+panah(90,302,-90,.8)+cross(130,284)+frame(204,272,60)+panah(234,302,0,.8)+cross(274,284)+
'<circle cx="90" cy="416" r="30" '+ST+'/><circle cx="250" cy="416" r="30" '+ST+'/>'+
line('M70 416A20 20 0 1 1 90 436m7-7l-7 7l7 7','#1FA971')+line('M270 416A20 20 0 1 0 250 436m-7-7l7 7l-7 7','#E5484D')+
man(40,562,[-12,8],[26,-6])+'<circle cx="76" cy="515" r="12" '+ST+'/>'+p('M67 524l-3 3');
t=tx(6,26,23,'Aturan = filter foto','',1,'start')+tx(24,64,16,'A','',1)+tx(256,64,16,'B','',1)+tx(24,162,16,'C','',1)+tx(256,162,16,'D','',1)+
tx(170,70,15,'filter:')+tx(170,115,18,'PUTAR 90°','gr',1)+tx(170,168,15,'filter sama')+tx(170,214,18,'✓ jawaban','gr',1)+
tx(6,257,21,'Jebakan','rd',1,'start')+tx(90,350,16,'arah kebalik','rd')+tx(234,350,16,'belum diputar','rd')+
tx(90,468,17,'searah jarum','gr',1)+tx(250,468,17,'berlawanan','rd',1)+
tx(96,507,19,'Dua perubahan? Cek per ciri:','',1,'start')+tx(96,530,17,'arah? warna?','',0,'start')+tx(96,551,17,'jumlah? posisi?','',0,'start');
var d15=wrap('figan-d15',574,'Perubahan gambar A ke B sebagai filter foto yang diterapkan ke gambar C, jebakan arah, putaran searah dan berlawanan jarum jam',g,t,
'Sebut aturannya pakai <b>kata kerja</b> (putar, cermin, tambah, warnai, geser), lalu lakukan ke C. Opsi yang cuma benar di satu ciri: coret.');
Object.keys(MATERI).forEach(function(key){var v=MATERI[key];if(typeof v!=="string")return;var m=v.indexOf("Perubahan dari gambar A ke B");if(m<0)return;var j=v.indexOf("<h4",m);if(j<0)j=v.length;MATERI[key]=v.slice(0,j)+d15+v.slice(j)});
/* 16-18: langkah arsiran, tabel gabungan, peta titik */
function isi(x,y,s,a,b){return hatch(x,y,s,a)+(b?hatch(x,y,s,b):'')+sq(x,y,s)}
function sela(y){return p('M10 '+y+'q40 -5 80 0t80 0t80 0t80 0','fill="none" stroke="currentColor" stroke-opacity=".3" stroke-width="2" stroke-dasharray="5 6"')}
g=line('M8 33q80 5 250 -1','#E5484D')+
man(30,120,[-12,10],[22,-4])+isi(62,50,32,'h')+isi(102,50,32,'v')+isi(62,90,32,'b')+isi(102,90,32,'a')+sela(134)+
man(40,228,[-12,10],[24,-6])+isi(88,166,52,'a','b')+'<circle cx="72" cy="184" r="12" '+ST+'/>'+p('M69 196l-5 4')+sela(240)+
man(40,334,[-13,8],[18,-18])+p('M62 262h74v36H88l-16 12l4-12H62z')+sela(346)+
man(30,440,[-12,10],[22,-2])+isi(60,386,40,'h','v')+isi(108,386,32,'h')+cross(124,432);
t=tx(6,26,23,'4 langkah arsiran','',1,'start')+tx(99,286,17,'“tumpuk!”','bl',1)+
[[66,'1. Daftar arsiran','datar, tegak,','turun, naik'],[172,'2. Lihat kotak (2)','salah satu,','gabungan, lain?'],[278,'3. Satu kalimat','dua arsiran','ditumpuk jadi satu'],[384,'4. Terapkan ke (3)','coret salinan (2)','& arsiran tunggal']]
.map(function(r){return tx(150,r[0],20,r[1],'gr',1,'start')+tx(150,r[0]+23,16,r[2],'',0,'start')+tx(150,r[0]+42,16,r[3],'',0,'start')}).join('');
var d16=wrap('arsir-d16',450,'Stikmen mengerjakan empat langkah tipe arsiran: daftar arah garis, lihat kotak dua, rumuskan aturan, terapkan ke gambar tiga',g,t,
'Hafalan: <b>daftar, lihat, rumuskan, terapkan</b>.');

var P=[['h','v','kotak-kotak'],['b','a','anyaman'],['h','a','datar x miring']];
g=line('M8 33q80 5 270 -1','#E5484D')+P.map(function(r,n){var y=48+n*68;return isi(10,y,48,r[0])+p('M66 '+(y+24)+'h16m-8-8v16')+isi(90,y,48,r[1])+arrow(146,y+24)+isi(180,y,48,r[0],r[1])}).join('')+
sela(254)+isi(14,284,56,'h','v')+cross(42,312)+man(130,350,[-30,-18],[30,-18])+isi(188,284,56,'b')+arrow(252,312)+'<circle cx="305" cy="312" r="22" '+ST+'/>';
t=tx(6,26,23,'Tumpuk dua arsiran','',1,'start')+P.map(function(r,n){return tx(236,77+n*68,17,r[2],'gr',1,'start')}).join('')+
tx(305,320,24,'?','bl',1)+tx(42,361,16,'salinan (2)','rd',1)+tx(216,361,16,'cek (3)','gr',1)+tx(170,386,17,'yang disalin aturannya, bukan gambarnya','',1);
var d17=wrap('arsir-d17',398,'Tiga gabungan arsiran yang sering keluar dan stikmen mengingatkan untuk tidak menyalin gambar dua',g,t,
'<b>Jebakan:</b> salinan gambar (2) kelihatan rapi. Yang ditumpuk harus arsiran dari <b>gambar (3)</b>.');

var pt=function(n,r){var a=(22.5+45*n)*Math.PI/180;return [Math.round(170+r*Math.sin(a)),Math.round(132-r*Math.cos(a))]},H8='ABCDEFGH'.split('');
var garis=function(d){return p(d,'fill="none" stroke="#3B82F6" stroke-width="2.4" stroke-dasharray="6 6"')};
g=line('M8 33q80 5 200 -1','#E5484D')+p('M'+H8.map(function(_,n){return pt(n,68).join(' ')}).join('L')+'Z')+
H8.map(function(_,n){var q=pt(n,68);return '<circle cx="'+q[0]+'" cy="'+q[1]+'" r="5" fill="#E5484D"/>'}).join('')+man(170,162,[-18,-6],[22,-14])+
sela(224)+fg(60,268,90)+fg(170,268,-90)+fg(280,268,180)+sela(344)+
fg(68,390,0,0)+fg(112,390,0,1)+garis('M90 358v62')+fg(250,372,0,0,.7)+fg(250,414,180,1,.7)+garis('M215 393h70')+
sela(468)+line('M30 500h60','currentColor')+p('M140 500h60','fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="8 8"')+p('M250 500h60','fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round"');
t=tx(6,26,23,'Peta titik A–H','',1,'start')+H8.map(function(h,n){var q=pt(n,86);return tx(q[0],q[1]+6,19,h,'',1)}).join('')+
tx(60,314,22,'+2','gr',1)+tx(170,314,22,'−2','rd',1)+tx(280,314,22,'+4','bl',1)+tx(60,334,15,'90° searah')+tx(170,334,15,'90° berlawanan')+tx(280,334,15,'180°')+
tx(90,442,16,'cermin kiri-kanan','',1)+tx(90,461,15,'AH BG CF DE')+tx(250,442,16,'cermin atas-bawah','',1)+tx(250,461,15,'AD BC EH FG')+
tx(60,522,16,'utuh')+tx(170,522,16,'putus-putus')+tx(280,522,16,'tebal')+tx(170,550,18,'gaya garis = aturan terpisah','rd',1);
var d18=wrap('titik-d18',562,'Segi delapan titik A sampai H dengan stikmen di tengah, aturan putar, cermin, dan gaya garis',g,t,
'Putar tinggal <b>hitung huruf</b>, cermin tinggal <b>tukar pasangan</b>, gaya garis dicek sendiri.');

Object.keys(MATERI).forEach(function(key){var v=MATERI[key];if(typeof v!=="string")return;
[["<h4>4 langkah mengerjakan tipe arsiran",d16],["<h4>Tabel: gabungan arsiran",d17],["<h4>Tabel: peta perubahan titik",d18]].forEach(function(c){var i=v.indexOf(c[0]);if(i<0)return;var j=v.indexOf("<h4",i+c[0].length);if(j<0)j=v.length;v=v.slice(0,j)+c[1]+v.slice(j)});
MATERI[key]=v});
/* 19: perluasan jenis perubahan */
var kaca=function(d){return p(d,'fill="none" stroke="#3B82F6" stroke-width="2.4" stroke-dasharray="5 5"')};
g=line('M8 33q80 5 270 -1','#E5484D')+[137,239,334,410].map(sela).join('')+
fg(40,92)+fg(120,92,45)+fg(200,92,90)+fg(284,92,180)+
fg(40,192)+kaca('M95 164v50')+fg(70,192)+fg(120,192,0,1)+kaca('M240 190h66')+fg(272,172,0,0,.55)+fg(272,208,180,1,.55)+
fg(24,290,0,0,.65)+arrow(40,288)+[84,104,124].map(function(x){return fg(x,290,0,0,.65)}).join('')+[188,208,228].map(function(x){return fg(x,290,0,0,.65)}).join('')+arrow(246,288)+fg(300,290,0,0,.65)+
dot(34,372,'#111')+arrow(58,372)+dot(110,372,'#fff')+dot(206,372,'#fff')+arrow(230,372)+dot(282,372,'#111')+
fg(30,458,0,0,.6)+arrow(52,456)+fg(112,458,0,0,1.3)+fg(210,458,0,0,1.3)+arrow(240,456)+fg(298,458,0,0,.6);
t=tx(6,26,23,'5 jenis perubahan','',1,'start')+
[[56,'Rotasi'],[154,'Refleksi (cermin)'],[258,'Tambah / kurang'],[354,'Warna'],[430,'Ukuran']].map(function(r){return tx(6,r[0],18,r[1],'gr',1,'start')}).join('')+
tx(40,130,15,'asli')+tx(120,130,15,'45°')+tx(200,130,15,'90°')+tx(284,130,15,'180°')+
tx(40,230,15,'asli')+tx(95,230,15,'kiri-kanan')+tx(272,230,15,'atas-bawah')+
tx(75,322,15,'bertambah')+tx(250,322,15,'berkurang')+tx(72,401,15,'hitam → putih')+tx(244,401,15,'putih → hitam')+
tx(70,498,15,'membesar')+tx(255,498,15,'mengecil');
var d19=wrap('figan-d19',510,'Stikmen berbendera menunjukkan rotasi, refleksi, penambahan atau pengurangan, perubahan warna, dan perubahan ukuran',g,t,
'Cek satu-satu: <b>putar, cermin, jumlah, warna, ukuran</b>. Bisa ada dua sekaligus.');
Object.keys(MATERI).forEach(function(key){var v=MATERI[key];if(typeof v!=="string")return;var H="<h4>Perluasan: jenis perubahan yang umum",i=v.indexOf(H);if(i<0)return;var j=v.indexOf("<h4",i+H.length);if(j<0)j=v.length;MATERI[key]=v.slice(0,j)+d19+v.slice(j)});
}catch(e){console.error(e)}})();
;
