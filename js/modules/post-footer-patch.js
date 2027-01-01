/* === script#163 === */

(function(){
  function run(){
  var b=document.querySelector('#peta a.bk-line'),end=document.getElementById('dboHome');
  if(b&&end&&b.nextElementSibling!==end){b.style.marginTop='24px';end.before(b);}
  }
  run();
  document.addEventListener('DOMContentLoaded',run);
  window.addEventListener('load',run);
  var peta=document.getElementById('peta');
  var _pt=0;function sched(){clearTimeout(_pt);_pt=setTimeout(run,180);}
  if(peta) new MutationObserver(sched).observe(peta,{childList:true});
})();
;
