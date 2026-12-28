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
  var bb=document.getElementById('bookBtn'),bk=document.getElementById('booking');
  if(bb&&bk){
    var fr=document.getElementById('bookFrame'),bc=document.getElementById('bookClose');
    bb.addEventListener('click',function(e){
      e.preventDefault();
      if(!fr.firstChild){
        var f=document.createElement('iframe');
        f.title='Book a call with Rahul Gupta (Calendly)';
        f.src=bb.href+'?embed_type=Inline&embed_domain='+encodeURIComponent(location.hostname||'localhost')+'&background_color=ffffff&text_color=16181d&primary_color=0f766e';
        fr.appendChild(f);
      }
      bk.hidden=false;bb.setAttribute('aria-expanded','true');
      bk.scrollIntoView({behavior:'smooth',block:'start'});
    });
    bc.addEventListener('click',function(){bk.hidden=true;bb.setAttribute('aria-expanded','false');bb.focus()});
  }
  var mw=document.getElementById('moreWork'),mb=document.getElementById('moreWorkBtn');
  if(mw&&mb){mb.addEventListener('click',function(){
    var o=mw.hidden;mw.hidden=!o;mb.setAttribute('aria-expanded',o);
    mb.querySelector('.t').textContent=o?'Show fewer projects':'Show more projects';mb.querySelector('.pm').textContent=o?'\u2212':'+';
  })}
  /* layers: Experience, Skills, About open on top of the page (links fall back to more.html) */
  Array.prototype.forEach.call(document.querySelectorAll('[data-open]'),function(el){
    el.addEventListener('click',function(e){
      var d=document.getElementById(el.getAttribute('data-open'));
      if(!d||typeof d.showModal!=='function')return;
      e.preventDefault();
      links.classList.remove('open');btn.setAttribute('aria-expanded','false');
      d.showModal();d.querySelector('.layer-body').scrollTop=0;document.documentElement.classList.add('layer-open');
    });
  });
  Array.prototype.forEach.call(document.querySelectorAll('dialog.layer'),function(d){
    d.addEventListener('close',function(){document.documentElement.classList.remove('layer-open')});
    d.addEventListener('click',function(e){if(e.target===d||e.target.hasAttribute('data-close'))d.close()});
  });
  var yr=document.getElementById('yr');if(yr)yr.textContent=new Date().getFullYear();
})();
