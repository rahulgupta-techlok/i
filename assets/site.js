(function(){
  var nav=document.getElementById('nav');
  function onScroll(){nav.classList.toggle('scrolled',window.scrollY>8)}
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  var btn=document.getElementById('menuBtn'),links=document.getElementById('links');
  btn.addEventListener('click',function(){var o=links.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
  links.addEventListener('click',function(e){if(e.target.tagName==='A'){links.classList.remove('open');btn.setAttribute('aria-expanded','false')}});
  var toast=document.getElementById('toast'),cb=document.getElementById('copyBtn');
  if(cb&&toast){cb.addEventListener('click',function(){
    var e=cb.getAttribute('data-email');
    function done(){toast.textContent='Email copied: '+e;toast.classList.add('on');setTimeout(function(){toast.classList.remove('on')},2200)}
    if(navigator.clipboard){navigator.clipboard.writeText(e).then(done,function(){location.href='mailto:'+e})}else{location.href='mailto:'+e}
  })}
  var yr=document.getElementById('yr');if(yr)yr.textContent=new Date().getFullYear();
})();
