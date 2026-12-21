(function(){try{
if(typeof MATERI==="undefined"||typeof MATERI.pancasila!=="string")return;
/* simbol diambil dari lambang resmi Garuda Pancasila */
var E={bintang:['#000000','assets/images/svg-53494d11.svg'],rantai:['#ff0000','assets/images/svg-a9731c6e.svg'],beringin:['#ffffff','assets/images/svg-cbcb484f.svg'],banteng:['#ff0000','assets/images/svg-7d5c3e8a.svg'],padi:['#ffffff','assets/images/svg-ae618ac2.svg']};
var css='.pl-e{position:relative;display:block;flex:none;width:var(--s,60px);height:var(--s,60px);border-radius:14px;overflow:hidden;border:1.5px solid rgba(16,44,82,.25)}.pl-e i{position:absolute;inset:0;background-position:center;background-size:contain;background-repeat:no-repeat}';
css+='.pl{margin:12px 0;text-align:left;container-type:inline-size;color:var(--ink,#111418);line-height:1.45}'+
'.pl-box{border:1.5px solid var(--line,#e3e6eb);background:var(--surface,#fff);border-radius:16px;padding:14px}'+
'.pl-t{font-weight:800;font-size:16px;margin:0 0 10px}'+
'.pl small,.pl .pl-s{display:block;font-size:13px;color:var(--ink-soft,#4b5563)}.pl b{display:block;background:none!important;box-shadow:none!important;padding:0!important}'+
'.pl-5{display:grid;gap:10px}.pl-5>div{display:flex;gap:12px;align-items:center;border:1.5px solid var(--line,#e3e6eb);border-radius:14px;padding:10px}'+
'.pl-n{display:inline-block;font-size:12px;font-weight:800;background:#FFD66B;color:#102C52;border-radius:99px;padding:1px 10px;margin-bottom:4px}'+
'@container (min-width:640px){.pl-5{grid-template-columns:repeat(5,1fr)}.pl-5>div{flex-direction:column;text-align:center;--s:76px}}'+
'.pl-note{font-size:13.5px;margin:12px 0 0}'+
'.pl-grid{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(250px,1fr))}'+
'.pl-row{display:flex;gap:10px;align-items:center;margin-top:8px}.pl-row:first-of-type{margin-top:0}'+
'.pl-2{display:grid;grid-template-columns:1fr 1fr;gap:8px;text-align:center}.pl-2>div{display:flex;flex-direction:column;align-items:center;gap:6px}'+
'.pl-kv{display:flex;justify-content:space-between;gap:10px;padding:7px 0;border-top:1px solid var(--line,#e3e6eb);font-size:14px}.pl-kv span:last-child{text-align:right;color:var(--ink-soft,#4b5563)}'+
'.pl-45{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;text-align:center;font-weight:800;font-size:18px;justify-items:center}.pl-45>div{display:flex;flex-direction:column;align-items:center;gap:4px}'+
'.pl-pyr{display:flex;flex-direction:column;align-items:center;gap:4px}.pl-pyr>div{display:flex;align-items:center;justify-content:center;gap:8px;box-sizing:border-box;min-height:50px;padding:6px;border-radius:10px;color:#102C52;font-weight:800;font-size:13px;line-height:1.2;--s:36px}.pl-pyr .pl-e{border-radius:8px}'+
'.pl-base{font-size:13px;text-align:center;margin:8px 0 0;font-weight:700}';
Object.keys(E).forEach(function(k){css+='.pl-'+k+'{background:'+E[k][0]+'}.pl-'+k+' i{background-image:url("'+E[k][1]+'")}'});
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var e=function(k,s){return '<span class="pl-e pl-'+k+'"'+(s?' style="--s:'+s+'px"':'')+' role="img" aria-label="'+(k==='padi'?'padi dan kapas':k)+'"><i></i></span>'};
var K=['bintang','rantai','beringin','banteng','padi'];
var sila=['Ketuhanan Yang Maha Esa','Kemanusiaan yang Adil dan Beradab','Persatuan Indonesia','Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/<wbr>Perwakilan','Keadilan Sosial bagi Seluruh Rakyat Indonesia'];
var kunci=['ibadah, toleransi','manusia, adil, beradab','persatuan','musyawarah','keadilan merata'];
var lima='<div class="pl"><div class="pl-box"><div class="pl-t">Lima jari, satu genggaman</div><div class="pl-5">'+K.map(function(k,i){return '<div>'+e(k)+'<div><span class="pl-n">Sila '+(i+1)+'</span><b>'+sila[i]+'</b><small>Kata kunci: '+kunci[i]+'</small></div></div>'}).join('')+'</div><p class="pl-note">Di soal, cari kata kuncinya dulu, baru cocokkan ke silanya.</p></div></div>';
var trap=function(k,a,b){return '<div class="pl-row">'+e(k,48)+'<div><b>'+a+'</b><small>'+b+'</small></div></div>'};
var kv=function(a,b){return '<div class="pl-kv"><span><b>'+a+'</b></span><span>'+b+'</span></div>'};
var jebak='<div class="pl"><div class="pl-grid">'+
'<div class="pl-box"><div class="pl-t">Lambang sering ditukar</div><div class="pl-2"><div>'+e('beringin',72)+'<b>Beringin = sila 3</b><small>persatuan</small></div><div>'+e('banteng',72)+'<b>Banteng = sila 4</b><small>musyawarah dan perwakilan</small></div></div></div>'+
'<div class="pl-box"><div class="pl-t">Tiga istilah yang mirip</div>'+kv('Dasar negara','sumber hukum')+kv('Ideologi','cita-cita')+kv('Pandangan hidup','pedoman sehari-hari')+'</div>'+
'<div class="pl-box"><div class="pl-t">Dua tanggal, dua rumusan</div>'+kv('22 Juni 1945','Piagam Jakarta, rumusan awal')+kv('18 Agustus 1945','disahkan PPKI, rumusan final')+'</div>'+
'<div class="pl-box"><div class="pl-t">45 butir pengamalan</div><div class="pl-45">'+[7,10,7,10,11].map(function(n,i){return '<div>'+e(K[i],40)+n+'</div>'}).join('')+'</div><p class="pl-note">P4 (1978) berisi 36 butir. Versi 45 butir lahir setelah reformasi dan umumnya dikaitkan dengan Tap MPR I/MPR/2003.</p></div>'+
'<div class="pl-box"><div class="pl-t">Kelihatan benar, padahal jebakan</div>'+
trap('banteng','Hasil baik tidak membenarkan proses menyimpang','Sila 4 menilai cara memutuskan, bukan hanya hasilnya.')+
trap('padi','Sama rata belum tentu adil','Sila 5 berarti proporsional terhadap kebutuhan.')+
trap('bintang','Mayoritas tidak boleh meniadakan hak dasar minoritas','Misalnya kebebasan beribadah.')+
trap('rantai','Legal belum tentu adil dan beradab','ASN menilai juga dari sisi nilai.')+
'</div></div></div>';
var nama=['Ketuhanan','Kemanusiaan','Persatuan','Kerakyatan','Keadilan sosial'],wr=['#FFD66B','#FFB9B9','#BFE4FF','#CBEDBE','#FFE9A0'];
var pyr='<div class="pl"><div class="pl-box"><div class="pl-pyr">'+[4,3,2,1,0].map(function(n){return '<div style="width:'+(100-n*11)+'%;background:'+wr[n]+'">'+e(K[n])+'<span>'+(n+1)+'. '+nama[n]+'</span></div>'}).join('')+'</div><p class="pl-base">Sila 1 di dasar: menjiwai semua sila di atasnya.</p></div></div>';
var m=MATERI.pancasila;
m=m.replace(/<div class="dwg cb"><div class="dw-t">Lima jari, satu genggaman<\/div><svg[\s\S]*?<\/svg><div class="dwc">[\s\S]*?<\/div><\/div>/,function(){return lima});
m=m.replace(/(<h4>Jebakan soal Pancasila<\/h4>)<ul>[\s\S]*?<\/ul>/,function(_,h){return h+jebak});
m=m.replace(/<div style="margin:10px 0;text-align:center"><svg viewBox="0 0 360 190" role="img" aria-label="Pancasila sebagai piramida[\s\S]*?<\/svg><\/div>/,function(){return pyr});
MATERI.pancasila=m;
}catch(err){console.error(err)}})();
