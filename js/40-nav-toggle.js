/* nav-toggle: tombol hide/show sidebar (desktop >=900px), ingat pilihan */
(function(){
  var K='sakuNavHidden',h=document.documentElement,nav=document.getElementById('nav');
  var b=document.createElement('button');
  b.type='button';b.id='navToggle';
  b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9 4v16"/></svg>';
  var mq=window.matchMedia('(min-width:900px)');
  function sync(){
    var v=h.classList.contains('nav-hidden');
    if(nav)nav.inert=v&&mq.matches;
    b.setAttribute('aria-expanded',String(!v));
    var t=v?'Tampilkan menu samping':'Sembunyikan menu samping';
    b.setAttribute('aria-label',t);b.title=t;
  }
  function set(v){
    h.classList.toggle('nav-hidden',v);sync();
    try{localStorage.setItem(K,v?'1':'0')}catch(e){}
  }
  b.addEventListener('click',function(){set(!h.classList.contains('nav-hidden'))});
  var saved=false;try{saved=localStorage.getItem(K)==='1'}catch(e){}
  h.classList.toggle('nav-hidden',saved);
  document.body.appendChild(b);sync();
  (mq.addEventListener?mq.addEventListener('change',sync):mq.addListener(sync));
})();
