// Efectos de la landing: aparecer al bajar, parallax, barra de progreso, números que cuentan.
// Si el teléfono tiene "reducir movimiento", se muestra todo quieto.
(function(){
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var top=document.querySelector('.top'),bar=document.querySelector('.progress'),
      heroBg=document.querySelector('.hero-bg'),steps=document.querySelector('.steps');

  // barra de arriba, progreso y parallax en un solo cuadro por scroll
  var ticking=false;
  function frame(){
    ticking=false;
    var y=window.scrollY,h=document.documentElement.scrollHeight-window.innerHeight;
    top.classList.toggle('solid',y>40);
    if(bar)bar.style.transform='scaleX('+(h>0?Math.min(1,y/h):0)+')';
    if(reduce)return;
    if(heroBg&&y<window.innerHeight*1.2)heroBg.style.translate='0 '+(y*.28).toFixed(1)+'px';
    if(steps){
      var r=steps.getBoundingClientRect(),mid=window.innerHeight*.6;
      var p=Math.max(0,Math.min(1,(mid-r.top)/r.height));
      steps.style.setProperty('--p',p.toFixed(3));
      var lis=steps.children;
      for(var i=0;i<lis.length;i++)lis[i].classList.toggle('lit',lis[i].getBoundingClientRect().top<mid);
    }
  }
  function onScroll(){if(!ticking){ticking=true;requestAnimationFrame(frame)}}
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',onScroll,{passive:true});
  frame();

  if(reduce||!('IntersectionObserver' in window)){
    if(steps)for(var k=0;k<steps.children.length;k++)steps.children[k].classList.add('lit');
    if(steps)steps.style.setProperty('--p',1);
    return;
  }

  // aparecer al bajar, escalonado entre hermanos
  document.documentElement.classList.add('fx');
  var sel='section:not(.hero) .kicker,section:not(.hero) h2,section:not(.hero) .lead,.card,.steps li,.test,.plan,.facts li,details,.split img,section:not(.hero) .btns,.note,.stat';
  var els=document.querySelectorAll(sel);
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(!e.isIntersecting)return;
      e.target.classList.add('in');io.unobserve(e.target);
      if(e.target.classList.contains('stat'))count(e.target.querySelector('b'));
    });
  },{rootMargin:'0px 0px -8% 0px',threshold:.12});
  els.forEach(function(el){
    var sib=el.parentElement?Array.prototype.indexOf.call(el.parentElement.children,el):0;
    el.style.setProperty('--d',Math.min(sib,6)*.08+'s');
    el.classList.add('rv');io.observe(el);
  });

  // números que suben
  function count(b){
    if(!b)return;
    var m=b.textContent.match(/^(\D*)(\d+)(.*)$/);if(!m)return;
    var end=+m[2],t0=null,dur=1300;
    function step(t){
      if(!t0)t0=t;var k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,3);
      b.textContent=m[1]+Math.round(end*e)+m[3];
      if(k<1)requestAnimationFrame(step);
    }
    b.textContent=m[1]+'0'+m[3];requestAnimationFrame(step);
  }

  // luz que sigue al mouse en las tarjetas (solo compu)
  if(window.matchMedia('(hover: hover)').matches){
    document.querySelectorAll('.card,.test,.plan').forEach(function(c){
      c.addEventListener('pointermove',function(ev){
        var r=c.getBoundingClientRect();
        c.style.setProperty('--mx',(ev.clientX-r.left)+'px');
        c.style.setProperty('--my',(ev.clientY-r.top)+'px');
      });
    });
  }
})();
