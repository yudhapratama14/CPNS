/* === script#154 #coret-svg-figural === */
(function(){try{
if(typeof MATERI==="undefined"||MATERI.__fig)return;MATERI.__fig=1;
var S='stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"',N='fill="none" '+S;
function tx(x,y,z,t,c,b,a){return '<text x="'+x+'" y="'+y+'" font-size="'+z+'"'+(b?' font-weight="700"':'')+' text-anchor="'+(a||"middle")+'"'+(c?' class="'+c+'"':'')+'>'+t+'</text>'}
function p(d,e){return '<path d="'+d+'" '+(e||N)+'/>'}
function line(d,c){return p(d,'fill="none" stroke="'+c+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"')}
function box(d,c){return p(d,'style="fill:'+c+';fill-opacity:.28" '+S)}
function man(x,y,l,r,sad,c){var s=y-31,h=y-45;return (c?box('M'+(x-7)+' '+(y-34)+'h14v18h-14z',c):'')+'<circle cx="'+x+'" cy="'+h+'" r="9" style="fill:var(--dwp)" '+S+'/>'+p('M'+x+' '+(y-36)+'V'+(y-16)+'L'+(x-8)+' '+y+'M'+x+' '+(y-16)+'L'+(x+8)+' '+y+'M'+(x+l[0])+' '+(s+l[1])+'L'+x+' '+s+'L'+(x+r[0])+' '+(s+r[1]))+p('M'+(x-3)+' '+(h-2)+'v.1M'+(x+3)+' '+(h-2)+'v.1M'+(x-4)+' '+(h+(sad?5:2))+'q4 '+(sad?-4:4)+' 8 0','fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"')}
function wrap(id,h,lb,g,t,cap){return '<div class="dwg drz" id="'+id+'"><svg class="dw" viewBox="0 0 340 '+h+'" role="img" aria-label="'+lb+'"><g filter="url(#bdwob)">'+g+'</g>'+t+'</svg><div class="dwc">'+cap+'</div></div>'}
function ins(k,h,html){var v=MATERI[k];if(typeof v!=="string")return;var i=v.indexOf(h);MATERI[k]=i<0?v+html:v.slice(0,i)+html+v.slice(i)}
var R='#E5484D',G='#1FA971',B='#3B82F6',Y='#FFB020',g,t;
function ar(x,y,a,c){return '<g transform="translate('+x+' '+y+') rotate('+a+')">'+p('M0 14V-14M-8 -6L0 -14L8 -6',c||N)+'</g>'}
function cell(x,y,w,h,c,tt){return box('M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'z',c||'#fff')+(tt?tx(x+w/2,y+h/2+6,18,tt,'',1):'')}
/* 1 figanalogi: 5 langkah */
g='';var st=['Lihat A ke B','Tulis aturannya','Terapkan ke C','Coret opsi yang salah','Sisa satu = jawab'];
st.forEach(function(s,i){var y=40+i*46;g+=box('M24 '+y+'h292v34h-292z',[B,B,G,R,Y][i]);});
t=tx(6,24,20,'5 langkah analogi gambar','',1,'start');st.forEach(function(s,i){t+=tx(40,63+i*46,16,(i+1)+'. '+s,'',1,'start')});t+=tx(170,282,15,'aturan dari A→B dipakai persis untuk C→?','gr',1);
g+=man(300,262,[-10,6],[12,-10]);
ins('figanalogi','<h4>Perluasan: langkah aman',wrap('fgl-d1',296,'Lima langkah mengerjakan analogi gambar',g,t,'Tulis aturan dengan <b>kata-kata</b> dulu, baru cari di opsi. Jangan melihat opsi sebelum aturan jadi.'));
/* 2 figmatriks: dua cara baca 3x3 */
g='';for(var r=0;r<3;r++)for(var c=0;c<3;c++)g+=cell(70+c*62,50+r*52,54,44,(r==2&&c==2)?Y:'#fff',(r==2&&c==2)?'?':'');
g+=line('M62 72h200','#E5484D')+p('M258 66l8 6l-8 6',N)+line('M101 40v0','#3B82F6');
t=tx(6,24,20,'Dua cara baca 3 x 3','',1,'start')+tx(270,72,13,'baris','rd',1,'start')+tx(170,250,16,'Coba BARIS dulu; kalau buntu, coba KOLOM','gr',1)+tx(170,272,15,'aturan harus sama di semua baris / kolom','rd',1);
ins('figmatriks','<h4>Dua cara baca',wrap('fgl-d2',284,'Matriks tiga kali tiga dibaca per baris atau per kolom',g,t,'Satu aturan yang <b>konsisten di semua baris</b> (atau semua kolom) adalah kuncinya.'));
/* 3 figmatriks: 2x2 */
g=cell(60,50,80,70,B,'A')+cell(150,50,80,70,B,'B')+cell(60,130,80,70,G,'C')+cell(150,130,80,70,Y,'?')+line('M144 85h0','#fff')+line('M96 124v0','#fff');
g+=line('M148 62h0','#2B2F3A')+p('M232 85h40M268 79l8 6l-8 6',N)+p('M100 205v24',N);
t=tx(6,24,20,'Matriks 2 x 2','',1,'start')+tx(296,72,13,'aturan','rd',1)+tx(170,250,16,'aturan A→B sama dengan C→?','gr',1)+tx(170,272,15,'cek yang mana saja: baris atau kolom','sm');
ins('figmatriks','<h4>Contoh matriks 2x2',wrap('fgl-d3',284,'Matriks dua kali dua: A ke B sama seperti C ke tanda tanya',g,t,'Sel kosong ikut aturan <b>yang sama</b> dengan pasangan di sebelahnya.'));
/* 4 figserial: ciri */
g='';var cr=['bentuk','ukuran','warna','jumlah','posisi','arah'];cr.forEach(function(c,i){var x=24+(i%3)*104,y=44+Math.floor(i/3)*70;g+=box('M'+x+' '+y+'h92v46h-92z',[B,G,Y,R,B,G][i]);});
t=tx(6,24,20,'Enam ciri, lacak satu-satu','',1,'start');cr.forEach(function(c,i){t+=tx(70+(i%3)*104,72+Math.floor(i/3)*70,16,c,'',1)});t+=tx(170,210,15,'ubah satu ciri? lacak ciri itu saja','gr',1);
g+=man(300,222,[-10,6],[10,6]);
ins('figserial','<h4>Enam ciri',wrap('fgl-d4',236,'Enam ciri serial gambar: bentuk, ukuran, warna, jumlah, posisi, arah',g,t,'Jangan melihat semuanya sekaligus. <b>Satu ciri, satu jalur.</b>'));
/* 5 figserial: rotasi panah */
g=ar(50,100,0)+ar(140,100,90)+ar(230,100,180)+ar(320,100,270);
t=tx(6,24,20,'Putar 90° searah jarum jam','',1,'start')+tx(50,150,14,'atas','',1)+tx(140,150,14,'kanan','',1)+tx(230,150,14,'bawah','',1)+tx(320,150,14,'kiri','',1)+tx(95,106,15,'→','rd',1)+tx(185,106,15,'→','rd',1)+tx(275,106,15,'→','rd',1)+tx(170,190,16,'atas → kanan → bawah → kiri → atas','gr',1)+tx(170,212,14,'ulang tiap 4 langkah','sm');
ins('figserial','<h4>Tabel rotasi panah',wrap('fgl-d5',224,'Panah berputar sembilan puluh derajat searah jarum jam: atas, kanan, bawah, kiri',g,t,'Kalau panah berputar <b>berlawanan</b> arah jarum jam, urutannya dibalik: atas → kiri → bawah → kanan.'));
/* 6 figserial: siklus */
g='<circle cx="170" cy="110" r="64" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="5 5" opacity=".5"/>';
[[170,46,'1'],[234,110,'2'],[170,174,'3'],[106,110,'4']].forEach(function(a){g+='<circle cx="'+a[0]+'" cy="'+a[1]+'" r="17" style="fill:'+B+';fill-opacity:.28" '+S+'/>'});
g+=p('M222 62q14 14 12 30M222 160q-14 14-30 12M118 158q-14-14-12-30M118 62q14-14 30-12');
t=tx(6,24,20,'Rumus siklus','',1,'start')+tx(170,52,16,'1','',1)+tx(234,116,16,'2','',1)+tx(170,180,16,'3','',1)+tx(106,116,16,'4','',1)+tx(170,114,14,'siklus 4','sm')+tx(170,226,16,'langkah ke-n: bagi n dengan 4, lihat sisanya','gr',1)+tx(170,248,15,'sisa 0 = posisi 4 | contoh n = 10: sisa 2 → posisi 2','rd',1);
ins('figserial','<h4>Rumus siklus',wrap('fgl-d6',260,'Empat posisi berputar; langkah ke-n dicari dari sisa pembagian dengan empat',g,t,'Panjang siklus 4: sisa bagi 1,2,3 = posisi itu, sisa 0 = posisi terakhir.'));
}catch(e){console.error("coret-svg-figural",e)}})();
;

/* === script#155 #coret-svg-figural2 === */
(function(){try{
if(typeof MATERI==="undefined"||MATERI.__fig2)return;MATERI.__fig2=1;
var S='stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"',N='fill="none" '+S;
function tx(x,y,z,t,c,b,a){return '<text x="'+x+'" y="'+y+'" font-size="'+z+'"'+(b?' font-weight="700"':'')+' text-anchor="'+(a||"middle")+'"'+(c?' class="'+c+'"':'')+'>'+t+'</text>'}
function p(d,e){return '<path d="'+d+'" '+(e||N)+'/>'}
function line(d,c){return p(d,'fill="none" stroke="'+c+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"')}
function box(d,c){return p(d,'style="fill:'+c+';fill-opacity:.28" '+S)}
function man(x,y,l,r,sad,c){var s=y-31,h=y-45;return (c?box('M'+(x-7)+' '+(y-34)+'h14v18h-14z',c):'')+'<circle cx="'+x+'" cy="'+h+'" r="9" style="fill:var(--dwp)" '+S+'/>'+p('M'+x+' '+(y-36)+'V'+(y-16)+'L'+(x-8)+' '+y+'M'+x+' '+(y-16)+'L'+(x+8)+' '+y+'M'+(x+l[0])+' '+(s+l[1])+'L'+x+' '+s+'L'+(x+r[0])+' '+(s+r[1]))+p('M'+(x-3)+' '+(h-2)+'v.1M'+(x+3)+' '+(h-2)+'v.1M'+(x-4)+' '+(h+(sad?5:2))+'q4 '+(sad?-4:4)+' 8 0','fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"')}
function wrap(id,h,lb,g,t,cap){return '<div class="dwg drz" id="'+id+'"><svg class="dw" viewBox="0 0 340 '+h+'" role="img" aria-label="'+lb+'"><g filter="url(#bdwob)">'+g+'</g>'+t+'</svg><div class="dwc">'+cap+'</div></div>'}
function ins(k,h,html){var v=MATERI[k];if(typeof v!=="string")return;var i=v.indexOf(h);MATERI[k]=i<0?v+html:v.slice(0,i)+html+v.slice(i)}
var R='#E5484D',G='#1FA971',B='#3B82F6',Y='#FFB020',g,t;
function after(k,h,html){var v=MATERI[k];if(typeof v!=="string")return;var i=v.indexOf(h);if(i<0){MATERI[k]=v+html;return}var j=v.indexOf("<h4",i+4);if(j<0)j=v.length;MATERI[k]=v.slice(0,j)+html+v.slice(j)}
function c(x,y,s){return box('M'+x+' '+y+'h46v46h-46z','#fff')+(s||'')}
function A(x,y){return line('M'+(x+8)+' '+(y+23)+'h30','#3B82F6')}
function Bv(x,y){return line('M'+(x+23)+' '+(y+8)+'v30','#E5484D')}
/* 1 operasi gambar */
g='';var ops=[['Gabung','A+B',[A,0],[Bv,0],[A,Bv]],['Hilang yang sama','B',[A,Bv],[A,0],[Bv,0]],['Irisan','A',[A,Bv],[A,0],[A,0]]];
t=tx(6,24,20,'Tiga operasi gambar','',1,'start');
ops.forEach(function(o,i){var y=64+i*84,xs=[16,96,236];t+=tx(6,y-8,14,o[0],'rd',1,'start');
[2,3,4].forEach(function(n,k){var x=xs[k];g+=c(x,y);[o[n][0],o[n][1]].forEach(function(f2){if(f2)g+=f2(x,y)})});
t+=tx(76,y+30,22,'+','',1)+tx(166,y+30,22,'→','rd',1);
if(i==1)t+=tx(290,y+66,12,'yang sama hilang','sm');});
t+=tx(170,312,15,'garis A (biru) dan B (merah): terapkan di baris kosong','gr',1);
ins('figmatriks','<h4>Urutan memilih',wrap('fgm-d1',324,'Tiga operasi gambar pada matriks: gabung, hilang yang sama, irisan',g,t,'Sel 1 dan sel 2 diolah menjadi sel 3. <b>Cek satu garis demi satu garis.</b>'));
/* 2 peta aturan */
var rl=[['Progres baris','naik ke kanan'],['Progres kolom','naik ke bawah'],['Distribusi','tiap sekali'],['Operasi gambar','1 + 2 = 3'],['Rotasi diagonal','berputar diagonal'],['Simetri','saling cermin']];g='';t=tx(6,24,20,'Enam aturan matriks','',1,'start')+tx(57,204,16,'+','',1)+tx(93,204,16,'=','',1);
rl.forEach(function(r,i){var x=16+(i%3)*110,y=44+Math.floor(i/3)*110;g+=box('M'+x+' '+y+'h98v62h-98z',[B,G,Y,R,B,G][i]);t+=tx(x+49,y+80,13,r[0],'',1)+tx(x+49,y+96,11,r[1],'sm')});
g+='<circle cx="36" cy="75" r="3" '+N+'/><circle cx="65" cy="75" r="6" '+N+'/><circle cx="94" cy="75" r="9" '+N+'/>'+
'<circle cx="175" cy="54" r="3" '+N+'/><circle cx="175" cy="70" r="5" '+N+'/><circle cx="175" cy="90" r="7" '+N+'/>'+
'<circle cx="260" cy="62" r="6" '+N+'/><path d="M252 100l10-16l10 16z" '+N+'/><path d="M290 54h14v14h-14z" '+N+'/>'+
'<path d="M30 190h18v18h-18zM66 190h18v18h-18zM102 190h18v18h-18z" '+N+'/>'+
p('M144 206L196 172M196 172h-12M196 172v12')+
p('M290 164v46M276 200l-14 10h14zM304 200l14 10h-14z','fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0"');
ins('figmatriks','<h4>Operasi gambar: tiga',wrap('fgm-d2',284,'Peta enam aturan matriks dengan ikon singkat',g,t,'Cocokkan <b>ciri</b> di soal dengan salah satu dari enam kotak ini, baru isi sel kosong.'));
/* 3 kotak angka silang */
g=box('M120 96h100v50h-100z','#fff')+line('M120 96l100 50M220 96l-100 50','#2B2F3A')+'<circle cx="170" cy="121" r="4" '+N+'/>';
t=tx(6,24,20,'Kotak angka silang','',1,'start')+tx(170,76,24,'7','',1)+tx(170,186,24,'3','',1)+tx(86,130,24,'6','',1)+tx(254,130,24,'4','',1)+tx(86,152,12,'kiri','sm')+tx(254,152,12,'kanan','sm')+tx(206,58,12,'atas','sm')+tx(206,206,12,'bawah','sm')+tx(170,236,17,'6 + 4 = 10   dan   7 + 3 = 10','gr',1)+tx(170,262,15,'cocok di semua kotak? baru jadi aturan','rd',1);
g+=line('M96 124h18','#1FA971')+line('M226 124h18','#1FA971')+line('M170 76v14','#E5484D')+line('M170 152v14','#E5484D');
ins('figmatriks','<h4>Tabel: hubungan angka',wrap('fgm-d3',276,'Kotak angka silang dengan empat angka di kiri, kanan, atas, bawah',g,t,'Coba <b>jumlah, selisih, kali</b>. Aturan yang benar harus cocok di empat kotak sekaligus.'));
/* 4 raven */
g='';t=tx(6,24,20,'Dua unsur, dua aturan','',1,'start');var pos=[[14,14],[42,14],[42,42],[14,42]];
for(var i=0;i<5;i++){var x=10+i*66,y=50;g+=box('M'+x+' '+y+'h56v56h-56z','#fff');var q=pos[i%4];g+='<circle cx="'+(x+q[0])+'" cy="'+(y+q[1])+'" r="5" style="fill:'+(i==4?'none':'#E5484D')+'" '+S+'/>';g+='<circle cx="'+(x+28)+'" cy="'+(y+28)+'" r="8" style="fill:'+(i%2?'#2B2F3A':'#fff')+'" '+S+'/>';t+=tx(x+28,y+72,13,i==4?'?':(i+1),'',1)}
g+=line('M12 166h316','#3B82F6')+line('M12 214h316','#E5484D');
t+=tx(6,156,14,'titik tepi: geser 1 sudut searah jarum jam (siklus 4)','gr',1,'start')+tx(6,204,14,'tengah: putih – hitam bergantian (siklus 2)','rd',1,'start')+tx(170,250,16,'langkah 5 = kiri-atas, tengah putih','gr',1)+tx(170,272,14,'lacak tiap unsur sendiri-sendiri','sm');
after('figserial','<h4>Level super sulit',wrap('fgm-d4',284,'Lima langkah dengan titik tepi bergeser searah jarum jam dan lingkaran tengah bergantian putih hitam',g,t,'Pisahkan unsur, tulis aturan tiap unsur, lalu <b>gabungkan</b> untuk langkah berikutnya.'));
}catch(e){console.error("coret-svg-figural2",e)}})();
;

/* === script#156 #fgm-konsep-svg === */
(function(){try{
if(typeof MATERI==="undefined"||MATERI.__fgmk||typeof MATERI.figmatriks!=="string")return;MATERI.__fgmk=1;
var S='stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"',N='fill="none" '+S;
function tx(x,y,z,t,c,b,a){return '<text x="'+x+'" y="'+y+'" font-size="'+z+'"'+(b?' font-weight="700"':'')+' text-anchor="'+(a||"middle")+'"'+(c?' class="'+c+'"':'')+'>'+t+'</text>'}
function p(d,e){return '<path d="'+d+'" '+(e||N)+'/>'}
function box(d,c){return p(d,'style="fill:'+c+';fill-opacity:.28" '+S)}
function line(d,c){return p(d,'fill="none" stroke="'+c+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"')}
function man(x,y,l,r,sad,c){var s=y-31,h=y-45;return '<circle cx="'+x+'" cy="'+h+'" r="9" style="fill:var(--dwp)" '+S+'/>'+p('M'+x+' '+(y-36)+'V'+(y-16)+'L'+(x-8)+' '+y+'M'+x+' '+(y-16)+'L'+(x+8)+' '+y+'M'+(x+l[0])+' '+(s+l[1])+'L'+x+' '+s+'L'+(x+r[0])+' '+(s+r[1]))+p('M'+(x-3)+' '+(h-2)+'v.1M'+(x+3)+' '+(h-2)+'v.1M'+(x-4)+' '+(h+(sad?5:2))+'q4 '+(sad?-4:4)+' 8 0','fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"')}
function wrap(id,h,lb,g,t,cap){return '<div class="dwg drz" id="'+id+'"><svg class="dw" viewBox="0 0 340 '+h+'" role="img" aria-label="'+lb+'"><g filter="url(#bdwob)">'+g+'</g>'+t+'</svg><div class="dwc">'+cap+'</div></div>'}
var R='#E5484D',G='#1FA971',B='#3B82F6',Y='#FFB020';
function shp(k,x,y){var f='style="fill:'+[B,G,R][k]+';fill-opacity:.32" '+S;return k===0?'<circle cx="'+x+'" cy="'+y+'" r="6.5" '+f+'/>':k===1?p('M'+(x-6)+' '+(y-6)+'h12v12h-12z',f):p('M'+x+' '+(y-7)+'l7.5 13h-15z',f)}
var X=[30,98,166],Yy=[44,104,164],W=60,H=52,g='',t;
for(var r=0;r<3;r++)for(var c=0;c<3;c++){var empty=r===2&&c===2;g+=box('M'+X[c]+' '+Yy[r]+'h'+W+'v'+H+'h-'+W+'z',empty?Y:'#fff');if(!empty)for(var n=0;n<=c;n++)g+=shp(r,X[c]+W/2+(n-c/2)*16,Yy[r]+H/2)}
g+=p('M229 70h18M241 64l7 6l-7 6',N)+line('M30 228h176','#3B82F6')+p('M200 222l8 6l-8 6',N);
g+=man(298,204,[-10,6],[12,-10]);
t=tx(6,24,20,'Matriks gambar 3 x 3','',1,'start')+tx(X[2]+W/2,Yy[2]+H/2+9,26,'?','',1)+tx(252,66,15,'baris:','rd',1,'start')+tx(252,84,14,'bentuk sama','rd',0,'start')+tx(124,252,15,'kolom 1, 2, 3: jumlah sama ke bawah','bl',1)+tx(170,276,15,'isi ? = 3 segitiga','gr',1);
var h4='<h4>Jenis aturan pada matriks';
var v=MATERI.figmatriks,i=v.indexOf(h4);if(i<0)return;
MATERI.figmatriks=v.slice(0,i)+wrap('fgm-k1',288,'Matriks tiga kali tiga: bentuk sama per baris, jumlah sama per kolom, sel kosong diisi tiga segitiga',g,t,'Tiap sel mengikuti <b>aturan tetap</b>. Baca dari baris dan kolom, lalu isi sel kosong yang cocok dengan keduanya.')+v.slice(i);
}catch(e){console.error("fgm-konsep-svg",e)}})();
;

/* === script#157 #fgm-analogi-svg === */
(function(){try{
if(typeof MATERI==="undefined"||MATERI.__fgmk2||typeof MATERI.figmatriks!=="string")return;MATERI.__fgmk2=1;
var S='stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"',N='fill="none" '+S;
function tx(x,y,z,t,c,b,a){return '<text x="'+x+'" y="'+y+'" font-size="'+z+'"'+(b?' font-weight="700"':'')+' text-anchor="'+(a||"middle")+'"'+(c?' class="'+c+'"':'')+'>'+t+'</text>'}
function p(d,e){return '<path d="'+d+'" '+(e||N)+'/>'}
function box(d,c){return p(d,'style="fill:'+c+';fill-opacity:.28" '+S)}
function line(d,c){return p(d,'fill="none" stroke="'+c+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"')}
function man(x,y,l,r,sad){var s=y-31,h=y-45;return '<circle cx="'+x+'" cy="'+h+'" r="9" style="fill:var(--dwp)" '+S+'/>'+p('M'+x+' '+(y-36)+'V'+(y-16)+'L'+(x-8)+' '+y+'M'+x+' '+(y-16)+'L'+(x+8)+' '+y+'M'+(x+l[0])+' '+(s+l[1])+'L'+x+' '+s+'L'+(x+r[0])+' '+(s+r[1]))+p('M'+(x-3)+' '+(h-2)+'v.1M'+(x+3)+' '+(h-2)+'v.1M'+(x-4)+' '+(h+(sad?5:2))+'q4 '+(sad?-4:4)+' 8 0','fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"')}
function wrap(id,h,lb,g,t,cap){return '<div class="dwg drz" id="'+id+'"><svg class="dw" viewBox="0 0 340 '+h+'" role="img" aria-label="'+lb+'"><g filter="url(#bdwob)">'+g+'</g>'+t+'</svg><div class="dwc">'+cap+'</div></div>'}
var R='#E5484D',G='#1FA971',B='#3B82F6',Y='#FFB020';
function shp(k,x,y){var f='style="fill:'+[B,G,R][k]+';fill-opacity:.32" '+S;return k===0?'<circle cx="'+x+'" cy="'+y+'" r="9" '+f+'/>':k===1?p('M'+(x-8)+' '+(y-8)+'h16v16h-16z',f):p('M'+x+' '+(y-10)+'l10 18h-20z',f)}
var X=[70,134,198],Yy=[62,118,174],W=56,H=50,L=[[0,1,2],[1,2,0],[2,0,-1]],g='',t;
g+=p('M62 58L162 32L262 58',N);
for(var r=0;r<3;r++)for(var c=0;c<3;c++){var k=L[r][c];g+=box('M'+X[c]+' '+Yy[r]+'h'+W+'v'+H+'h-'+W+'z',k<0?Y:'#fff');if(k>=0)g+=shp(k,X[c]+W/2,Yy[r]+H/2)}
g+=line('M262 66v42','#E5484D')+line('M50 66v152','#3B82F6')+p('M43 210l7 9l7-9');
g+=man(302,214,[-10,6],[12,-10]);
t=tx(6,24,20,'Denah kos 3 lantai','',1,'start')+tx(X[2]+W/2,Yy[2]+H/2+9,26,'?','',1)+tx(272,84,16,'lantai','rd',1,'start')+tx(272,102,14,'= baris','rd',0,'start')
+'<text transform="rotate(-90 30 142)" x="30" y="142" font-size="16" font-weight="700" text-anchor="middle" class="bl">lorong = kolom</text>'
+tx(160,250,16,'kamar kosong = kotak','gr',1)+tx(160,272,15,'tiap lantai dan lorong punya','rd',1)+tx(160,292,15,'bulat, kotak, segitiga masing-masing 1x','rd',1);
var re=/(<h4>Pahami dulu: penjelasan runtut dan analogi<\/h4>[\s\S]*?<div class="anx">[\s\S]*?<\/div>)/;
if(!re.test(MATERI.figmatriks))return;
MATERI.figmatriks=MATERI.figmatriks.replace(re,function(m){return m+wrap('fgm-k2',304,'Denah kos tiga lantai: tiap lantai dan tiap lorong berisi bulat, kotak, segitiga sekali; kamar kosong diisi kotak',g,t,'Tiap <b>lantai (baris)</b> dan tiap <b>lorong (kolom)</b> punya aturan yang sama, jadi kamar kosong bisa ditebak dari keduanya.')});
}catch(e){console.error("fgm-analogi-svg",e)}})();
;

/* === script#158 #fgm-langkah-svg === */
(function(){try{
if(typeof MATERI==="undefined"||MATERI.__fgmk3||typeof MATERI.figmatriks!=="string")return;MATERI.__fgmk3=1;
var S='stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"',N='fill="none" '+S;
function tx(x,y,z,t,c,b,a){return '<text x="'+x+'" y="'+y+'" font-size="'+z+'"'+(b?' font-weight="700"':'')+' text-anchor="'+(a||"middle")+'"'+(c?' class="'+c+'"':'')+'>'+t+'</text>'}
function p(d,e){return '<path d="'+d+'" '+(e||N)+'/>'}
function box(d,c){return p(d,'style="fill:'+c+';fill-opacity:.28" '+S)}
function line(d,c){return p(d,'fill="none" stroke="'+c+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"')}
function wrap(id,h,lb,g,t,cap){return '<div class="dwg drz" id="'+id+'"><svg class="dw" viewBox="0 0 340 '+h+'" role="img" aria-label="'+lb+'"><g filter="url(#bdwob)">'+g+'</g>'+t+'</svg><div class="dwc">'+cap+'</div></div>'}
var R='#E5484D',G='#1FA971',B='#3B82F6',Y='#FFB020';
function dot(x,y,r){return '<circle cx="'+x+'" cy="'+y+'" r="'+(r||2.6)+'" style="fill:'+B+';fill-opacity:.55" stroke="currentColor" stroke-width="1.4"/>'}
function mc(x,y,w,h,n,c){var o=box('M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'z',c||'#fff'),i;for(i=0;i<n;i++)o+=dot(x+w/2+(i-(n-1)/2)*6.5,y+h/2);return o}
function add(h4,html){var re=new RegExp('(<h4>'+h4+'<\\/h4>[\\s\\S]*?)(?=<h4>|$)');if(!re.test(MATERI.figmatriks))return;MATERI.figmatriks=MATERI.figmatriks.replace(re,function(m){return m+html})}
/* A: 4 langkah mengerjakan */
var g='',t,ry=[38,96,154,212],col=[B,G,Y,R],i,y;
ry.forEach(function(v,k){g+=box('M14 '+v+'h312v50h-312z',col[k])});
y=ry[0];g+=mc(22,y+13,24,24,1)+mc(52,y+13,24,24,2)+mc(82,y+13,24,24,3);
y=ry[1];[0,1].forEach(function(r){[1,2,3].forEach(function(n,c){g+=mc(22+c*26,y+7+r*21,22,17,n)})});g+=p('M104 '+(y+34)+'l5 6l10-12',N.replace('currentColor',G)).replace('stroke="currentColor"','stroke="'+G+'"');
y=ry[2];g+=mc(22,y+13,24,24,1)+mc(52,y+13,24,24,2)+box('M82 '+(y+13)+'h24v24h-24z',Y)+p('M50 '+(y+3)+'q22-6 44 0m-6-5l6 5l-6 5',N);
y=ry[3];for(i=0;i<5;i++){g+=box('M'+(22+i*19)+' '+(y+17)+'h16v16h-16z','#fff');g+=i<4?line('M'+(25+i*19)+' '+(y+20)+'l10 10m0-10l-10 10',R):line('M'+(25+i*19)+' '+(y+26)+'l4 5l8-10',G)}
t=tx(6,24,20,'4 langkah, urut','',1,'start')+tx(94,ry[2]+31,20,'?','',1);
[['1. Baca baris 1','apa yang berubah antar sel?'],['2. Uji di baris 2','tidak cocok? coba kolom'],['3. Terapkan aturan','ke sel kosong'],['4. Eliminasi pilihan','cek satu ciri sekali']].forEach(function(a,k){t+=tx(124,ry[k]+22,17,a[0],'',1,'start')+tx(124,ry[k]+41,14,a[1],'sm',0,'start')});
t+=tx(170,290,15,'ciri: jumlah, bentuk, warna, arah','gr',1);
add('4 langkah mengerjakan',wrap('fgm-l1',302,'Empat langkah: baca baris pertama, uji baris kedua, terapkan ke sel kosong, eliminasi pilihan satu ciri sekali',g,t,'Jangan loncat ke pilihan jawaban. Aturan harus <b>lolos di dua baris</b> dulu sebelum dipakai.'));
/* B: contoh matriks 2x2 */
function D(n,cx,cy){var o='',a={2:[[-9,0],[9,0]],3:[[0,-10],[-10,9],[10,9]],4:[[-9,-9],[9,-9],[-9,9],[9,9]]}[n]||[];a.forEach(function(q){o+=dot(cx+q[0],cy+q[1],5)});return o}
g='';g+=box('M24 50h72v62h-72z','#fff')+D(2,60,81)+box('M134 50h72v62h-72z','#fff')+D(4,170,81)+box('M24 136h72v62h-72z','#fff')+D(3,60,167)+box('M134 136h72v62h-72z',Y);
g+=p('M100 81h28m-6-6l6 6l-6 6',N.replace('currentColor',R)).replace('stroke="currentColor"','stroke="'+R+'"')+p('M100 167h28m-6-6l6 6l-6 6','fill="none" stroke="'+R+'" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"');
g+=p('M60 116v16m-6-6l6 6l6-6','fill="none" stroke="'+B+'" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"')+p('M170 116v16m-6-6l6 6l6-6','fill="none" stroke="'+B+'" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="3 5"')+line('M178 118l14 10m0-10l-14 10',R);
for(i=0;i<6;i++)g+=dot(54+(i%3)*14,232+Math.floor(i/3)*14,5);
t=tx(6,24,20,'Matriks 2 x 2','',1,'start')+tx(114,72,15,'x2','rd',1)+tx(114,158,15,'x2','rd',1)+tx(76,130,15,'+1','bl',1,'start')+tx(170,167,26,'?','',1)+tx(222,66,17,'baris: x2','rd',1,'start')+tx(222,84,14,'lolos di 2 baris','sm',0,'start')+tx(222,134,17,'kolom: gagal','bl',1,'start')+tx(222,152,14,'pola tidak tetap','sm',0,'start')+tx(222,170,14,'jadi dibuang','sm',0,'start')+tx(220,240,18,'? = 3 x 2 = 6 titik','gr',1);
add('Contoh matriks 2x2',wrap('fgm-l2',272,'Matriks dua kali dua: baris dikali dua berlaku di dua baris, kolom tidak tetap, sel kosong berisi enam titik',g,t,'Pakai perspektif yang <b>konsisten</b>. Di sini baris dikali 2 lolos dua kali, kolom tidak.'));
}catch(e){console.error("fgm-langkah-svg",e)}})();
;

/* === script#159 #fgm-tabel-urutan-svg === */
(function(){try{
if(typeof MATERI==="undefined"||MATERI.__fgmk4||typeof MATERI.figmatriks!=="string")return;MATERI.__fgmk4=1;
var S='stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"',N='fill="none" '+S;
function tx(x,y,z,t,c,b,a){return '<text x="'+x+'" y="'+y+'" font-size="'+z+'"'+(b?' font-weight="700"':'')+' text-anchor="'+(a||"middle")+'"'+(c?' class="'+c+'"':'')+'>'+t+'</text>'}
function p(d,e){return '<path d="'+d+'" '+(e||N)+'/>'}
function box(d,c){return p(d,'style="fill:'+c+';fill-opacity:.28" '+S)}
function line(d,c){return p(d,'fill="none" stroke="'+c+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"')}
function man(x,y,l,r,sad){var s=y-31,h=y-45;return '<circle cx="'+x+'" cy="'+h+'" r="9" style="fill:var(--dwp)" '+S+'/>'+p('M'+x+' '+(y-36)+'V'+(y-16)+'L'+(x-8)+' '+y+'M'+x+' '+(y-16)+'L'+(x+8)+' '+y+'M'+(x+l[0])+' '+(s+l[1])+'L'+x+' '+s+'L'+(x+r[0])+' '+(s+r[1]))+p('M'+(x-3)+' '+(h-2)+'v.1M'+(x+3)+' '+(h-2)+'v.1M'+(x-4)+' '+(h+(sad?5:2))+'q4 '+(sad?-4:4)+' 8 0','fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"')}
function wrap(id,h,lb,g,t,cap){return '<div class="dwg drz" id="'+id+'"><svg class="dw" viewBox="0 0 340 '+h+'" role="img" aria-label="'+lb+'"><g filter="url(#bdwob)">'+g+'</g>'+t+'</svg><div class="dwc">'+cap+'</div></div>'}
var R='#E5484D',G='#1FA971',B='#3B82F6',Y='#FFB020';
function add(h4,html){var re=new RegExp('(<h4>'+h4+'<\\/h4>[\\s\\S]*?)(?=<h4>|$)');if(!re.test(MATERI.figmatriks))return;MATERI.figmatriks=MATERI.figmatriks.replace(re,function(m){return m+html})}
function cl(x,y,w,h){return box('M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'z','#fff')}
/* A: tabel hubungan angka */
var g='',t=tx(6,24,20,'Empat hubungan, cek satu-satu','',1,'start'),y,rows=[
['jumlah',B,'3','+','4','7','pengecoh: 3 − 4 (dikurangi)'],
['selisih',G,'9','−','4','5','pengecoh: 9 + 4 (dijumlah)'],
['kali',Y,'3','×','4','12','pengecoh: 3 + 4 (dijumlah)']];
rows.forEach(function(r,i){y=36+i*62;g+=box('M6 '+y+'h328v54h-328z',r[1])+cl(92,y+6,40,30)+cl(156,y+6,40,30)+cl(220,y+6,50,30);
t+=tx(14,y+27,17,r[0],'',1,'start')+tx(112,y+28,18,r[2],'',1)+tx(144,y+28,20,r[3],'rd',1)+tx(176,y+28,18,r[4],'',1)+tx(208,y+28,20,'=','',1)+tx(245,y+28,18,r[5],'',1)+tx(92,y+49,13,r[6],'rd',0,'start')});
y=36+3*62;g+=box('M6 '+y+'h328v54h-328z',R)+cl(92,y+4,40,38)+cl(220,y+4,40,38)+p('M142 '+(y+23)+'h68m-8-6l8 6l-8 6',N);
t+=tx(14,y+27,17,'tukar','',1,'start')+tx(112,y+19,16,'5','',1)+tx(112,y+37,16,'2','',1)+tx(240,y+19,16,'2','',1)+tx(240,y+37,16,'5','',1)+tx(176,y+17,13,'tukar','rd',0)+tx(274,y+19,13,'atas','sm',0,'start')+tx(274,y+37,13,'bawah','sm',0,'start');
t+=tx(170,306,16,'aturan harus pas di semua kotak','gr',1);
add('Tabel: hubungan angka yang sering keluar',wrap('fgm-t1',318,'Contoh hubungan angka: jumlah, selisih, kali, dan atas bawah tertukar beserta pengecohnya',g,t,'Tiap hubungan punya <b>pengecoh</b> yang kelihatan benar. Uji di kotak lain sebelum yakin.'));
/* B: urutan memilih sudut pandang (contoh soal bergambar) */
function hl(x,y,w,h,c){return '<path d="M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'z" style="fill:'+c+';fill-opacity:.3" stroke="'+c+'" stroke-width="3" stroke-linejoin="round"/>'}
function grid(x,y,s){var d='',i;for(i=0;i<4;i++)d+='M'+x+' '+(y+i*s)+'h'+3*s+'M'+(x+i*s)+' '+y+'v'+3*s;return p(d)}
function shp(cx,cy,k,n){var o=k==='s'?p('M'+cx+' '+(cy-15)+'l13 21h-26z'):k==='k'?p('M'+(cx-11)+' '+(cy-13)+'h22v19h-22z'):'<circle cx="'+cx+'" cy="'+(cy-4)+'" r="11" '+N+'/>';for(var i=0;i<n;i++)o+='<circle cx="'+(cx+(i-(n-1)/2)*9)+'" cy="'+(cy+14)+'" r="3" fill="currentColor"/>';return o}
var SH=[['s1','k2','l3'],['k1','l2','s3'],['l1','s2','?']];
function soal(y,row){var g2=hl(8,y+row*44,132,44,row<2?B:Y),t2='';SH.forEach(function(r,i){r.forEach(function(c,j){var cx=30+j*44,cy=y+22+i*44;if(c==='?')t2+=tx(cx,cy+9,26,'?','rd',1);else g2+=shp(cx,cy,c[0],+c[1])})});return [g2+grid(8,y,44),t2]}
function baris(y,i,ls){ls.forEach(function(l,k){t+=tx(154,y+34+k*22,k?14:17,l[0],l[1]||'',!k,'start')})}
g='';t=tx(6,22,19,'Contoh soal: isi kotak ?','',1,'start');
[[0,[['1. Baca baris 1'],['bentuknya beda-beda'],['segitiga, kotak, bulat'],['titik: 1, 2, 3','gr']]],
 [1,[['2. Uji di baris 2'],['tiga bentuk lengkap'],['titik 1, 2, 3 juga'],['cocok!','gr']]],
 [2,[['3. Terapkan ke ?'],['bentuk yang belum: kotak'],['titik berikutnya: 3'],['jadi: kotak, 3 titik','gr']]]
].forEach(function(st,i){var y=36+i*146,q=soal(y,st[0]);g+=q[0];t+=q[1];baris(y,i,st[1])});
t+=tx(6,492,17,'4. Coret opsi, satu ciri sekali','',1,'start');
[['A','k2'],['B','l3'],['C','k3'],['D','s3']].forEach(function(o,i){var x=10+i*82,cx=x+37;if(o[0]==='C')g+=hl(x,504,74,58,G);g+=box('M'+x+' 504h74v58h-74z','none')+shp(cx,533,o[1][0],+o[1][1]);t+=tx(cx,582,16,o[0],o[0]==='C'?'gr':'rd',1);if(o[0]!=='C')g+=line('M'+(x+8)+' 512l58 42',R)});
t+=tx(10,604,13,'B, D dicoret: bukan kotak. A dicoret: titiknya 2.','sm',0,'start');
/* kalau baris tidak cocok */
function angka(x,y,m,mark,c){var g2='';mark.forEach(function(k){g2+=hl(x+k[1]*36,y+k[0]*36,36,36,c)});m.forEach(function(r,i){r.forEach(function(v,j){t+=tx(x+18+j*36,y+25+i*36,18,v,v==='?'?'rd':'',1)})});g+=g2+grid(x,y,36)}
t+=tx(6,640,17,'Baris tidak cocok? Coba kolom','',1,'start');
angka(8,654,[['2','7','4'],['4','14','8'],['6','21','?']],[[0,0],[1,0],[2,0]],G);
[['baris 2, 7, 4: acak'],['kolom 1: 2, 4, 6 (+2)'],['kolom 2: 7, 14, 21 (+7)'],['kolom 3: 4, 8, ? = 12','gr']].forEach(function(l,i){t+=tx(130,678+i*24,14,l[0],l[1]||'',0,'start')});
add('Urutan memilih sudut pandang',wrap('fgm-t2',772,'Contoh soal matriks bentuk dan titik: baca baris pertama, uji baris kedua, isi kotak kosong dengan kotak bertitik tiga, coret opsi lain. Contoh kedua memakai pola kolom.',g,t,'Kalau <b>tidak cocok</b>, ganti sudut pandang, jangan memaksa satu aturan.'));
/* C: urutan cek soal matriks angka */
g='';t='';
[['1. Per baris: dikali 2',[['2','4','8'],['3','6','12'],['5','10','?']],[[0,0],[0,1],[0,2]],B,['2 → 4 → 8','3 → 6 → 12','5 → 10 → ?'],'? = 20'],
 ['2. Kolom 3 = kolom 1 + kolom 2',[['2','3','5'],['4','1','5'],['6','2','?']],[[0,2],[1,2],[2,2]],G,['2 + 3 = 5','4 + 1 = 5','6 + 2 = ?'],'? = 8'],
 ['3. Cek diagonal',[['2','8','5'],['9','4','1'],['6','3','?']],[[0,0],[1,1],[2,2]],Y,['baris dan kolom acak','diagonal: 2, 4, ?','naik 2'],'? = 6'],
 ['4. Uji ke semua baris',[['2','2','4'],['3','4','12'],['5','3','?']],[[1,0],[1,1],[1,2]],R,['baris 1: + atau × sama-sama 4','baris 2: 3 + 4 = 7, salah','3 × 4 = 12, pakai ×'],'? = 15']
].forEach(function(st,i){var y=i*148;t+=tx(6,y+22,17,st[0],'',1,'start');angka(8,y+32,st[1],st[2],st[3]);st[4].forEach(function(l,k){t+=tx(128,y+56+k*24,14,l,'',0,'start')});t+=tx(128,y+132,17,st[5],'gr',1,'start')});
add('Urutan cek soal matriks',wrap('fgm-t3',592,'Empat contoh matriks angka: pola per baris, per kolom, diagonal, dan uji semua baris',g,t,'Aturan yang benar harus berlaku di <b>semua</b> baris.'));
/* D: jebakan tambahan */
function tri(cx,cy,rot,isi){return '<path transform="rotate('+rot+' '+cx+' '+cy+')" d="M'+cx+' '+(cy-15)+'l14 26h-28z" style="fill:'+(isi?'currentColor':'none')+'" '+S+'/>'}
function kartu(x,y,w,ok){if(ok)g+=hl(x,y,w,58,G);g+=box('M'+x+' '+y+'h'+w+'v58h-'+w+'z','none')}
function judul(y,a){t+=tx(6,y,17,a,'',1,'start')}
function ket(x,y,list){list.forEach(function(l,k){t+=tx(x,y+k*23,14,l[0],l[1]||'',0,'start')})}
g='';t='';
judul(22,'1. Cocok di baris 1 saja');
angka(8,32,[['2','4','6'],['3','4','7'],['5','1','?']],[[1,0],[1,1],[1,2]],R);
ket(130,54,[['tebakan: naik 2'],['baris 2: 3, 4, 7 gagal','rd'],['aturan: kiri + tengah'],['? = 6','gr']]);
judul(174,'2. Opsi setengah benar');
t+=tx(6,198,14,'Dicari: segitiga hitam, hadap kanan','',0,'start');
[['A',90,0,'warna salah'],['B',0,1,'arah salah'],['C',90,1,'benar']].forEach(function(o,i){var x=8+i*110,ok=i===2;kartu(x,210,100,ok);g+=tri(x+50,239,o[1],o[2]);t+=tx(x+50,286,13,o[0]+': '+o[3],ok?'gr':'rd',1)});
judul(322,'3. Abaikan ciri yang tetap');
[1,2,0].forEach(function(n,i){var x=8+i*64;g+=box('M'+x+' 332h58v58h-58z','none');if(n)g+=shp(x+29,361,'k',n);else t+=tx(x+29,371,28,'?','rd',1)});
ket(206,350,[['bentuk: tetap kotak'],['titik: 1, 2, ...'],['? = 3 titik','gr']]);
judul(426,'4. Baris buntu, pindah kolom');
angka(8,436,[['5','1','8'],['10','3','16'],['15','5','?']],[[0,0],[1,0],[2,0]],G);
ket(130,458,[['baris 5, 1, 8: acak','rd'],['kolom 1: 5, 10, 15'],['kolom 2: 1, 3, 5'],['kolom 3: 8, 16, ? = 24','gr']]);
add('Jebakan tambahan',wrap('fgm-t4',556,'Empat contoh jebakan matriks: aturan hanya cocok di baris pertama, opsi setengah benar, ciri yang tetap, dan memaksakan satu sudut pandang',g,t,'Sebelum memilih, cek <b>semua baris</b> dan <b>semua ciri</b>.'));
/* E: dua cara baca matriks 3x3 (menggantikan coretan resep) */
function papan(y,m,mark,c){var g2='';mark.forEach(function(k){g2+=hl(8+k[1]*44,y+k[0]*44,44,44,c)});m.forEach(function(r,i){r.forEach(function(v,j){var cx=30+j*44,cy=y+22+i*44;if(v==='?')t+=tx(cx,cy+9,26,'?','rd',1);else g2+=shp(cx,cy,v[0],+v[1])})});g+=g2+grid(8,y,44)}
function sel(x,y,isi){var d='';if(isi.indexOf('V')>=0)d+='M'+(x+24)+' '+(y+9)+'v30';if(isi.indexOf('H')>=0)d+='M'+(x+9)+' '+(y+24)+'h30';if(isi.indexOf('D')>=0)d+='M'+(x+12)+' '+(y+12)+'l24 24';g+=box('M'+x+' '+y+'h48v48h-48z','none')+line(d,'currentColor')}
g='';t='';
judul(22,'1. Baca per baris (kiri ke kanan)');
papan(32,[['s1','s2','s3'],['k1','k2','k3'],['l1','l2','?']],[[2,0],[2,1],[2,2]],B);
ket(152,60,[['bentuk tetap'],['titik naik: 1, 2, 3'],['? = bulat, 3 titik','gr']]);
judul(194,'2. Baca per kolom (atas ke bawah)');
papan(204,[['s1','k1','l1'],['s2','k2','l2'],['s3','k3','?']],[[0,2],[1,2],[2,2]],G);
ket(152,232,[['bentuk tetap'],['titik naik ke bawah'],['? = bulat, 3 titik','gr']]);
judul(366,'3. Buntu? Cek diagonal');
papan(376,[['l1','s2','k3'],['k2','l1','s1'],['s3','k2','?']],[[0,0],[1,1],[2,2]],Y);
ket(152,404,[['diagonal selalu'],['bulat, 1 titik'],['? = bulat, 1 titik','gr']]);
judul(538,'4. Atau digabung / diiris');
[[550,'V','H','+','VH','gabungan: semua garis dipakai'],[632,'VH','HD','∩','H','irisan: hanya garis yang sama']].forEach(function(r){sel(24,r[0],r[1]);t+=tx(98,r[0]+32,22,r[3],'rd',1);sel(124,r[0],r[2]);t+=tx(198,r[0]+32,22,'=','',1);sel(224,r[0],r[4]);t+=tx(24,r[0]+68,13,r[5],'sm',0,'start')});
MATERI.figmatriks=MATERI.figmatriks.replace('<h4>Dua cara baca matriks 3x3</h4>',function(m){return m+wrap('fgm-t5',710,'Contoh matriks dibaca per baris, per kolom, diagonal, serta gabungan dan irisan garis',g,t,'Coba <b>baris</b> dulu, lalu <b>kolom</b>. Cara lain baru dipakai kalau keduanya buntu.')});
}catch(e){console.error("fgm-tabel-urutan-svg",e)}})();
;
