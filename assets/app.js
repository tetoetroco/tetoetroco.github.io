// MEI no Azul — tema dark/light + barra de leitura
(function(){
  var saved=null; try{saved=localStorage.getItem('mei-azul-theme')}catch(e){}
  if(saved==='dark'||saved==='light') document.documentElement.setAttribute('data-theme',saved);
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
      try{localStorage.setItem('mei-azul-theme',next)}catch(e){}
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
