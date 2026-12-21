(function(){try{
if(typeof MATERI==="undefined"||MATERI.__sisa)return;MATERI.__sisa=1;
var S='stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"',N='fill="none" '+S;
function tx(x,y,z,t,c,b,a){return '<text x="'+x+'" y="'+y+'" font-size="'+z+'"'+(b?' font-weight="700"':'')+' text-anchor="'+(a||"middle")+'"'+(c?' class="'+c+'"':'')+'>'+t+'</text>'}
function p(d,e){return '<path d="'+d+'" '+(e||N)+'/>'}
function line(d,c){return p(d,'fill="none" stroke="'+c+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"')}
function box(d,c){return p(d,'style="fill:'+c+';fill-opacity:.28" '+S)}
function man(x,y,l,r,sad,c){var s=y-31,h=y-45;return (c?box('M'+(x-7)+' '+(y-34)+'h14v18h-14z',c):'')+'<circle cx="'+x+'" cy="'+h+'" r="9" style="fill:var(--dwp)" '+S+'/>'+p('M'+x+' '+(y-36)+'V'+(y-16)+'L'+(x-8)+' '+y+'M'+x+' '+(y-16)+'L'+(x+8)+' '+y+'M'+(x+l[0])+' '+(s+l[1])+'L'+x+' '+s+'L'+(x+r[0])+' '+(s+r[1]))+p('M'+(x-3)+' '+(h-2)+'v.1M'+(x+3)+' '+(h-2)+'v.1M'+(x-4)+' '+(h+(sad?5:2))+'q4 '+(sad?-4:4)+' 8 0','fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"')}
function wrap(id,h,lb,g,t,cap){return '<div class="dwg drz" id="'+id+'"><svg class="dw" viewBox="0 0 340 '+h+'" role="img" aria-label="'+lb+'"><g filter="url(#bdwob)">'+g+'</g>'+t+'</svg><div class="dwc">'+cap+'</div></div>'}
function ins(k,h,html){var v=MATERI[k];if(typeof v!=="string")return;var i=v.indexOf(h);MATERI[k]=i<0?v+html:v.slice(0,i)+html+v.slice(i)}
var R='#E5484D',G='#1FA971',B='#3B82F6',Y='#FFB020',g,t;
/* 1 pancasila: lambang resmi Garuda Pancasila */
var GRD=window.GRD='assets/images/svg-ac795b92.svg',im=function(e){return '<image href="'+GRD+'" x="288" y="0" width="553.9" height="595.3" '+e+'/>'};
g=p('M84 364h34M254 364h-30M90 446h24M256 446h-30M170 321v60','fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="4 4"');
t=tx(6,24,20,'Garuda Pancasila = 5 sila','',1,'start')+
im('transform="translate(50 36) scale(.4333) translate(-288 0)"')+
tx(170,316,15,'1 bintang (tengah)','',1)+
'<clipPath id="grd-clip" clipPathUnits="userSpaceOnUse"><path d="M473 213H657V347Q657 405 565 440Q473 405 473 347Z"/></clipPath>'+
im('transform="translate(100 326) scale(.753) translate(-472 -213)" clip-path="url(#grd-clip)"')+
g+tx(50,366,15,'4 banteng','',1)+tx(290,366,15,'3 beringin','',1)+tx(50,442,15,'5 padi','',1)+tx(50,461,15,'dan kapas','',1)+tx(290,450,15,'2 rantai','',1)+
tx(170,522,16,'Urut: bintang – rantai – beringin – banteng – padi','gr',1);
ins('pancasila','<h4>Jebakan soal Pancasila',wrap('sisa-d1',534,'Lambang negara Garuda Pancasila dan perbesaran perisainya dengan lima lambang sila','',t,'Dibaca <b>mulai dari bintang tengah</b>, lalu rantai (kanan bawah), naik ke beringin (kanan atas), banteng (kiri atas), padi dan kapas (kiri bawah).'));
/* 2 uud: pembentuk, pelaksana, penguji */
g=box('M12 40h92v32h-92z',B)+box('M124 40h92v32h-92z',G)+box('M236 40h92v32h-92z',Y)+line('M106 56h16','#E5484D')+line('M218 56h16','#E5484D')+
man(58,170,[-14,8],[24,-10])+p('M80 128h20v26h-20zM84 136h12M84 142h12')+man(170,170,[-14,8],[22,-14])+box('M186 118h22v14h-22z',R)+man(282,170,[-16,-14],[16,-14])+p('M258 106h48M282 106v-14')+p('M262 106l-6 14h12zM302 106l-6 14h12z');
t=tx(6,24,20,'Siapa berbuat apa?','',1,'start')+tx(58,61,15,'DPR','',1)+tx(170,61,15,'Presiden','',1)+tx(282,61,15,'MA dan MK','',1)+tx(58,204,15,'membentuk UU','',1)+tx(170,204,15,'menjalankan UU','',1)+tx(282,204,15,'menguji','',1)+tx(58,224,13,'legislatif','sm')+tx(170,224,13,'eksekutif (PP)','sm')+tx(282,224,13,'yudikatif','sm')+tx(170,252,16,'MK: UU → UUD   |   MA: di bawah UU → UU','rd',1);
ins('uud','<h4>Pasal 33',wrap('sisa-d2',268,'Stikmen membedakan DPR pembentuk undang-undang, Presiden pelaksana, MA dan MK penguji',g,t,'Soal kasus lembaga: tanya dulu <b>membuat, menjalankan, atau menguji</b>. Menguji UU terhadap UUD = MK.'));
/* 3 bti: beda tetap satu */
var cs=[R,G,B,Y];g=line('M170 30v110','#2B2F3A')+box('M170 30h54v28h-54z',R)+box('M170 58h54v14h-54z','#fff')+[[50,0],[108,1],[232,2],[290,3]].map(function(a){return man(a[0],150,[a[0]<170?18:-18,-14],[a[0]<170?24:-24,-14],0,cs[a[1]])}).join('');
var gy='';for(var i=0;i<5;i++)gy+=man(40+i*65,250,[-13,10],[13,10],0,'#888');
g+=gy+line('M16 196l308 66','#E5484D');
t=tx(6,24,20,'Beda-beda, tetap satu','',1,'start')+tx(170,176,16,'warna beda, satu tujuan','gr',1)+tx(170,290,16,'dilebur sama semua = bukan Bhinneka','rd',1);
ins('bti','<h4>Jebakan soal Bhinneka',wrap('sisa-d3',302,'Stikmen berbeda warna memegang satu bendera, dibanding stikmen yang seragam',g,t,'Bhinneka Tunggal Ika: <b>perbedaan dihargai, persatuan dijaga</b>. Menyeragamkan atau jalan sendiri-sendiri sama-sama salah.'));
/* 4 bhs: letak kalimat utama */
var rows=[['Deduktif','utama di awal',[0]],['Induktif','utama di akhir',[3]],['Campuran','awal dan akhir',[0,3]],['Ineratif','di tengah',[1]]];g='';t=tx(6,24,20,'Di mana kalimat utamanya?','',1,'start');
rows.forEach(function(r,i){var y=54+i*62;g+=p('M130 '+y+'h190M130 '+(y+14)+'h190M130 '+(y+28)+'h190M130 '+(y+42)+'h190','fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" opacity=".35"');r[2].forEach(function(k){g+=line('M130 '+(y+k*14)+'h190',R)+'<path d="M112 '+(y+k*14-6)+'l3 6l6 1l-5 4l1 6l-5-3l-5 3l1-6l-5-4l6-1z" fill="'+Y+'" '+S+'/>'});t+=tx(6,y+14,17,r[0],'',1,'start')+tx(6,y+34,13,r[1],'sm',0,'start')});
ins('bhs','<h4>Simpulan paragraf',wrap('sisa-d4',304,'Empat paragraf dengan bintang di baris kalimat utama: awal, akhir, awal dan akhir, tengah',g,t,'Tebak dari <b>kalimat pertama dan terakhir</b>. Kata <i>jadi</i> atau <i>dengan demikian</i> di akhir = induktif.'));
/* 5 induktif: tren dan peluang */
g=p('M30 30v180h290','fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity=".6"')+p('M60 170L110 146L160 122L210 98','fill="none" stroke="#2B2F3A" stroke-width="2.4"')+[[60,170],[110,146],[160,122],[210,98]].map(function(a){return '<circle cx="'+a[0]+'" cy="'+a[1]+'" r="5" style="fill:'+G+'" '+S+'/>'}).join('')+line('M210 98L262 74','#3B82F6')+'<circle cx="262" cy="74" r="14" style="fill:#3B82F6;fill-opacity:.25;stroke-dasharray:4 4" '+S+'/>'+'<circle cx="300" cy="34" r="10" style="fill:#E5484D;fill-opacity:.25" '+S+'/>'+line('M288 22l24 24M312 22l-24 24',R);
t=tx(6,24,20,'Tren → perkiraan','',1,'start')+tx(60,230,13,'Jan','sm')+tx(110,230,13,'Feb','sm')+tx(160,230,13,'Mar','sm')+tx(210,230,13,'Apr','sm')+tx(262,230,13,'Mei','sm')+tx(262,56,15,'sekitar','gr',1)+tx(270,100,18,'?','',1)+tx(300,64,14,'pasti','rd',1)+tx(170,262,16,'Aman: cenderung, sekitar, mungkin','gr',1)+tx(170,284,16,'Bahaya: pasti, semua, selalu, hanya','rd',1);
ins('induktif','<h4>Jebakan penalaran induktif',wrap('sisa-d5',296,'Grafik tren naik dengan titik perkiraan sekitar dan tanda silang pada kata pasti',g,t,'Induktif itu <b>peluang, bukan kepastian</b>. Opsi dengan kata mutlak hampir selalu pengecoh.'));
/* 6 hitung: urutan operasi */
g=box('M6 100h80v50h80v50h80v50h88v40H6z',Y)+p('M86 100v50M166 150v50M246 200v50')+man(46,100,[-14,8],[20,-10])+p('M64 80l14 8l-4 -12');
t=tx(6,24,20,'Urutan operasi: tangga turun','',1,'start')+tx(46,130,17,'( )','',1)+tx(126,180,15,'pangkat','',1)+tx(206,230,17,'× ÷','',1)+tx(290,280,17,'+ −','',1)+tx(46,148,13,'1','rd',1)+tx(126,198,13,'2','rd',1)+tx(206,248,13,'3','rd',1)+tx(290,298,13,'4','rd',1)+tx(170,332,15,'× ÷ sama kuat, + − sama kuat: dari kiri','gr',1);
ins('hitung','<h4>Jebakan berhitung',wrap('sisa-d6',344,'Stikmen menuruni tangga urutan operasi: kurung, pangkat, kali bagi, tambah kurang',g,t,'Kurung dulu, pangkat, lalu kali dan bagi, terakhir tambah dan kurang. <b>Jangan menjumlah lebih dulu</b>.'));
/* 7 banding: timbangan */
g=p('M170 70v130M120 200h100M60 70h220')+p('M60 70v26M280 70v26')+box('M26 96q34 26 68 0z',B)+box('M246 96q34 26 68 0z',G)+man(170,60,[-10,6],[10,6]);
t=tx(6,24,20,'Timbang P dan Q','',1,'start')+tx(60,88,18,'P','',1)+tx(280,88,18,'Q','',1)+tx(60,130,15,'P > Q','',1)+tx(170,224,15,'P = Q','',1)+tx(280,130,15,'P < Q','',1)+tx(170,250,16,'Ada huruf? uji 0,5 ; 1 ; 2','gr',1)+tx(170,272,16,'hasil beda-beda → tidak dapat ditentukan','rd',1);
ins('banding','<h4>Jebakan perbandingan',wrap('sisa-d7',284,'Timbangan membandingkan P dan Q dengan tiga kemungkinan hasil',g,t,'Hitung kedua sisi dulu. Kalau ada variabel dan hasilnya <b>berubah-ubah</b> saat dicoba, jawabannya tidak dapat ditentukan.'));
/* 8 cerita: senilai vs berbalik */
g=box('M30 120h26v-30h-26zM66 120h26v-72h-26z',B)+box('M130 120h26v-24h-26zM166 120h26v-60h-26z',G)+line('M96 80h30','#E5484D')+box('M30 270h26v-30h-26zM66 270h26v-72h-26z',B)+box('M130 270h26v-72h-26zM166 270h26v-30h-26z',R)+line('M96 232h30','#E5484D')+line('M20 124h190','#2B2F3A')+line('M20 274h190','#2B2F3A');
t=tx(6,24,20,'Senilai atau berbalik nilai?','',1,'start')+tx(268,60,15,'SENILAI','gr',1)+tx(268,82,14,'sama-sama naik','',0)+tx(268,102,14,'a ÷ b tetap','',0)+tx(268,210,15,'BERBALIK','rd',1)+tx(268,232,14,'satu naik, satu turun','',0)+tx(268,252,14,'a × b tetap','',0)+tx(60,142,12,'buku','sm')+tx(160,142,12,'tinta','sm')+tx(60,292,12,'pekerja','sm')+tx(160,292,12,'hari','sm');
ins('cerita','<h4>Jebakan soal cerita',wrap('sisa-d8',304,'Dua pasang batang: senilai naik bersama, berbalik nilai satu naik satu turun',g,t,'Tanya dulu: kalau yang satu <b>naik</b>, yang lain ikut naik (senilai) atau turun (berbalik nilai)?'));
/* 9 ctabel: saringan */
g='';for(var j=0;j<5;j++)g+=box('M'+(30+j*58)+' 40h44v26h-44z',B);g+=box('M20 90h300l-100 56h-100z',Y)+box('M130 168h80l-20 36h-40z',G)+box('M120 226h100v34h-100z',G)+line('M170 70v18','#2B2F3A')+line('M170 146v20','#2B2F3A')+line('M170 204v20','#2B2F3A')+line('M148 52l20 14M168 52l-20 14',R)+line('M264 52l20 14M284 52l-20 14',R);
t=tx(6,24,20,'Saring dulu, baru hitung','',1,'start');['A','B','C','D','E'].forEach(function(c,j){t+=tx(52+j*58,58,15,c,'',1)});t+=tx(170,108,13,'1. ketentuan (murah dicek)','',1)+tx(170,124,11,'jumlah, ukuran, batas','sm')+tx(170,192,13,'2. harga','',1)+tx(170,248,15,'termurah','gr',1)+tx(170,288,15,'opsi termurah sering gugur di ketentuan','rd',1);
ins('ctabel','<h4>Jebakan cerita tabel',wrap('sisa-d9',300,'Saringan dua tahap: opsi disaring dengan ketentuan lalu dihitung harganya',g,t,'Ketentuan itu murah dicek, harga itu mahal dihitung. <b>Saring kasar ke halus.</b>'));
}catch(e){console.error("coret-svg-sisa",e)}})();

