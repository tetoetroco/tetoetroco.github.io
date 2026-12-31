// Teto & Troco — tema dark/light + barra de leitura
(function(){
  var saved=null; try{saved=localStorage.getItem('teto-troco-theme')}catch(e){}
  if(!document.documentElement.getAttribute('data-theme')&&(saved==='dark'||saved==='light')) document.documentElement.setAttribute('data-theme',saved);
  document.addEventListener('DOMContentLoaded',function(){
    var btn=document.querySelector('.theme-btn');
    function icon(){
      var dark=document.documentElement.getAttribute('data-theme')==='dark'||
        (!document.documentElement.getAttribute('data-theme')&&matchMedia('(prefers-color-scheme: dark)').matches);
      if(btn){btn.textContent=dark?'☀️':'🌙';btn.setAttribute('aria-pressed',dark?'true':'false');}
    }
    icon();
    if(btn) btn.addEventListener('click',function(){
      var cur=document.documentElement.getAttribute('data-theme');
      var dark=cur?cur==='dark':matchMedia('(prefers-color-scheme: dark)').matches;
      var next=dark?'light':'dark';
      document.documentElement.setAttribute('data-theme',next);
      try{localStorage.setItem('teto-troco-theme',next)}catch(e){}
      icon();
    });
    if(document.querySelector('body>article')){
      var bar=document.createElement('div');bar.className='progress';document.body.appendChild(bar);
      bar.style.width='100%';bar.style.transform='scaleX(0)';
      var tick=false;
      addEventListener('scroll',function(){
        if(tick)return;tick=true;
        requestAnimationFrame(function(){
          var h=document.documentElement;
          var max=h.scrollHeight-h.clientHeight;
          bar.style.transform='scaleX('+(max>0?Math.min(1,h.scrollTop/max):0)+')';
          tick=false;
        });
      },{passive:true});
    }
  });
})();
// Resposta imediata: feedback no toque + prefetch/prerender de links internos
(function(){
  var seen={};
  function warm(href){
    if(!href||seen[href])return;seen[href]=1;
    try{var l=document.createElement('link');l.rel='prefetch';l.href=href;document.head.appendChild(l);}catch(e){}
  }
  document.addEventListener('pointerdown',function(e){
    var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;
    var card=a.closest('.card');if(card)card.classList.add('tapped');
    if(a.hostname===location.hostname)warm(a.href);
  },{passive:true});
  // Pré-carrega páginas internas quando o aparelho está ocioso
  function idleWarm(){
    document.querySelectorAll('a[href$=".html"],a[href*=".html#"]').forEach(function(a){
      if(a.hostname===location.hostname)warm(a.href.split('#')[0]);
    });
  }
  if('requestIdleCallback' in window)requestIdleCallback(idleWarm,{timeout:2500});
  else setTimeout(idleWarm,1200);
  try{
    var s=document.createElement('script');s.type='speculationrules';
    s.textContent=JSON.stringify({prerender:[{where:{and:[{href_matches:'/*.html'},{not:{href_matches:'/*#*'}}]},eagerness:'moderate'}]});
    document.head.appendChild(s);
  }catch(e){}
})();
