(function(){
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  /* segmented control with a sliding indicator */
  var seg=$('#seg'), btns=$$('.seg__b'), panes=$$('.pane'), ink=$('.seg__ink');
  var i=0;
  function moveInk(){
    var b=btns[i];
    if(!b||!ink) return;
    ink.style.width=b.offsetWidth+'px';
    ink.style.transform='translateX('+b.offsetLeft+'px)';
  }
  function show(n,focus){
    n=Math.max(0,Math.min(btns.length-1,n));
    i=n;
    btns.forEach(function(b,j){
      b.classList.toggle('is-on',j===n);
      b.setAttribute('aria-selected',j===n?'true':'false');
      b.tabIndex=j===n?0:-1;
    });
    panes.forEach(function(p,j){ p.classList.toggle('is-on',j===n); p.hidden = j!==n; });
    moveInk();
    if(focus) btns[n].focus();
  }
  btns.forEach(function(b,j){
    b.tabIndex=j===0?0:-1;
    b.addEventListener('click',function(){show(j,false)});
    b.addEventListener('keydown',function(e){
      var n=null;
      if(e.key==='ArrowLeft'||e.key==='ArrowDown')n=(j+1)%btns.length;
      else if(e.key==='ArrowRight'||e.key==='ArrowUp')n=(j-1+btns.length)%btns.length;
      else if(e.key==='Home')n=0; else if(e.key==='End')n=btns.length-1;
      if(n!==null){e.preventDefault();show(n,true)}
    });
  });
  show(0,false);
  addEventListener('resize',moveInk);
  if(document.fonts && document.fonts.ready){ document.fonts.ready.then(moveInk); }

  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
    },{rootMargin:'0px 0px -6% 0px',threshold:.06});
    $$('.pl li,.why__g li,.chips li,.q,.head,.strip__in,.hero__card').forEach(function(e){ e.classList.add('rv'); io.observe(e); });
  }
})();
