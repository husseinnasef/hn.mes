(()=>{
  'use strict';
  const root=document.documentElement, body=document.body;
  const get=(key)=>{try{return localStorage.getItem(key)}catch{return null}};
  const put=(key,value)=>{try{localStorage.setItem(key,value)}catch{}};
  const controls={theme:document.getElementById('themeToggle'),lang:document.getElementById('langToggle'),menu:document.getElementById('menuToggle'),pause:document.getElementById('motionToggle')};
  const pref=matchMedia('(prefers-reduced-motion: reduce)');
  const tiny=(navigator.deviceMemory>0&&navigator.deviceMemory<=2)||(navigator.hardwareConcurrency>0&&navigator.hardwareConcurrency<=2);
  let paused=get('hn-motion-paused')==='1', lang=get('hn-lang')==='en'?'en':'ar', theme=get('hn-theme')==='light'?'light':'dark';
  root.toggleAttribute('data-tiny',tiny);
  const setMotion=()=>{root.dataset.motion=paused?'paused':pref.matches||tiny?'gentle':'full';controls.pause.setAttribute('aria-pressed',String(paused));};
  setMotion();pref.addEventListener?.('change',setMotion);
  controls.pause.addEventListener('click',()=>{paused=!paused;put('hn-motion-paused',paused?'1':'0');setMotion();});
  const copy=[...document.querySelectorAll('[data-ar][data-en]')];
  const label={ar:{menu:'القائمة',theme:'تبديل الوضع الفاتح والغامق',wa:'واتساب',name:'حسين ناصف، الرئيسية'},en:{menu:'Menu',theme:'Switch light and dark mode',wa:'WhatsApp',name:'Hussein Nasef, home'}};
  function apply(){
    root.lang=lang;root.dir=lang==='ar'?'rtl':'ltr';root.dataset.theme=theme;
    copy.forEach(el=>{el.textContent=el.dataset[lang];});
    controls.lang.textContent=lang==='ar'?'EN':'ع';controls.lang.setAttribute('aria-label',lang==='ar'?'Switch to English':'العربية');
    controls.theme.setAttribute('aria-label',label[lang].theme);controls.theme.setAttribute('aria-pressed',String(theme==='light'));
    controls.menu.setAttribute('aria-label',label[lang].menu);
    document.querySelector('.ctrl--wa').setAttribute('aria-label',label[lang].wa);
    document.querySelector('.brand').setAttribute('aria-label',label[lang].name);
    put('hn-lang',lang);put('hn-theme',theme);
  }
  controls.lang.addEventListener('click',()=>{lang=lang==='ar'?'en':'ar';apply();});
  controls.theme.addEventListener('click',()=>{theme=theme==='light'?'dark':'light';apply();});
  apply();
  const drawer=document.getElementById('drawer');
  function menu(open,focusBack=false){drawer.hidden=!open;controls.menu.setAttribute('aria-expanded',String(open));if(focusBack)controls.menu.focus();}
  controls.menu.addEventListener('click',()=>menu(drawer.hidden));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!drawer.hidden)menu(false,true);});
  document.addEventListener('click',e=>{if(!drawer.hidden&&!drawer.contains(e.target)&&!controls.menu.contains(e.target))menu(false);});
  const els=[...document.querySelectorAll('.reveal')];
  if('IntersectionObserver' in window){
    root.classList.add('can-reveal');
    const io=new IntersectionObserver(es=>{for(const e of es){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}},{rootMargin:'0px 0px 5% 0px',threshold:.08});
    els.forEach(el=>io.observe(el));
  }else els.forEach(el=>el.classList.add('in'));

  // Input controls color intensity across a fixed full-screen wash, no mouse-following circle.
  let px=.5, py=.5, x=.5, y=.5, mouseFrame=0;
  const wash=document.querySelector('.wash');
  if(matchMedia('(any-pointer:fine)').matches){
    addEventListener('pointermove',e=>{
      if(paused||e.pointerType==='touch')return;
      px=e.clientX/innerWidth;py=e.clientY/innerHeight;
      if(!mouseFrame)mouseFrame=requestAnimationFrame(drawWash);
    },{passive:true});
    function drawWash(){
      mouseFrame=0;if(paused)return;
      x+=(px-x)*.19;y+=(py-y)*.19;
      wash.style.setProperty('--wash-x',x.toFixed(3));wash.style.setProperty('--wash-y',y.toFixed(3));
      if(Math.abs(px-x)+Math.abs(py-y)>.012)mouseFrame=requestAnimationFrame(drawWash);
    }
  }
  let scrollFrame=0;
  function drawScroll(){scrollFrame=0;const height=root.scrollHeight-innerHeight;root.style.setProperty('--scroll',height>0?String(Math.max(0,Math.min(1,scrollY/height))):'0');}
  addEventListener('scroll',()=>{if(!scrollFrame)scrollFrame=requestAnimationFrame(drawScroll);},{passive:true});
  addEventListener('resize',drawScroll,{passive:true});drawScroll();
  const bar=document.querySelector('.bar');
  if(bar){const syncBar=()=>bar.classList.toggle('bar--tight',scrollY>24);addEventListener('scroll',syncBar,{passive:true});syncBar();}
  const here=location.pathname.replace(/index\.html$/,'')||'/';
  document.querySelectorAll('.bar__nav a,.foot__routes a,.drawer__links a').forEach(a=>{try{const p=new URL(a.getAttribute('href'),location.origin).pathname;if(p===here)a.setAttribute('aria-current','page');}catch(e){}});
  const form=document.getElementById('waForm');
  if(form)form.addEventListener('submit',e=>{
    e.preventDefault();const name=form.elements.name.value.trim(), msg=form.elements.message.value.trim();
    if(!msg)return;
    const txt=(name?(lang==='ar'?'الاسم: ':'Name: ')+name+'\n\n':'')+msg;
    open('https://wa.me/201270193544?text='+encodeURIComponent(txt),'_blank','noopener');
  });
})();
