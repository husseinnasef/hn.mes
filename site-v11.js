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
  const copy=[];
  const label={ar:{menu:'القائمة',theme:'تبديل الوضع الفاتح والغامق',wa:'واتساب',name:'حسين ناصف، الرئيسية'},en:{menu:'Menu',theme:'Switch light and dark mode',wa:'WhatsApp',name:'Hussein Nasef, home'}};
  function apply(){
    root.dataset.theme=theme;
    copy.forEach(el=>{el.textContent=el.dataset[lang];});
    if(controls.lang){controls.lang.textContent=lang==='ar'?'EN':'ع';}
    controls.theme.setAttribute('aria-label',label[lang].theme);controls.theme.setAttribute('aria-pressed',String(theme==='light'));
    controls.menu.setAttribute('aria-label',label[lang].menu);
    document.querySelector('.ctrl--wa').setAttribute('aria-label',label[lang].wa);
    document.querySelector('.brand').setAttribute('aria-label',label[lang].name);
    put('hn-lang',lang);put('hn-theme',theme);
  }
  if(controls.lang)controls.lang.addEventListener('click',()=>{lang=lang==='ar'?'en':'ar';apply();});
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

/* ===================== v11: live meters, play, easter egg ===================== */
(function(){
  var D=document, reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FEATHER='<svg viewBox="0 0 48 128" aria-hidden="true"><use href="#phoenixFeather"/></svg>';

  /* live meters */
  var mAge=D.getElementById('mAge'),mDays=D.getElementById('mDays'),mClock=D.getElementById('mClock'),mLeft=D.getElementById('mLeft');
  if(mAge||mDays||mClock||mLeft){
    var fClock=new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Cairo',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false});
    var fParts=new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Cairo',hour:'2-digit',minute:'2-digit',hour12:false});
    var pad=function(n){return n<10?'0'+n:''+n;};
    var tick=function(){
      var now=new Date();
      if(mAge){
        var y=now.getFullYear()-2003, bd=new Date(now.getFullYear(),3,6);
        if(now<bd)y--;
        mAge.textContent=String(y);
        if(mDays){ mDays.textContent=String(Math.floor((now-new Date(now.getFullYear(),0,1))/864e5)+1); }
      }
      if(mClock)mClock.textContent=fClock.format(now);
      if(mLeft){
        var p=fParts.formatToParts(now),h=0,m=0,i;
        for(i=0;i<p.length;i++){ if(p[i].type==='hour')h=(+p[i].value)%24; if(p[i].type==='minute')m=+p[i].value; }
        var rem=1440-(h*60+m);
        mLeft.textContent=Math.floor(rem/60)+':'+pad(rem%60);
      }
    };
    tick(); setInterval(tick,1000);
  }

  function burst(x,y,n){
    if(reduce)return;
    n=n||16;
    for(var i=0;i<n;i++){
      var s=D.createElement('span'); s.className='burst'; s.innerHTML=FEATHER;
      var a=Math.random()*Math.PI*2, r=70+Math.random()*170;
      s.style.left=x+'px'; s.style.top=y+'px';
      s.style.setProperty('--bx',(Math.cos(a)*r).toFixed(0)+'px');
      s.style.setProperty('--by',(Math.sin(a)*r+110).toFixed(0)+'px');
      s.style.setProperty('--br',(Math.random()*560-280).toFixed(0)+'deg');
      s.style.animationDelay=(Math.random()*.12).toFixed(2)+'s';
      D.body.appendChild(s);
      (function(el){setTimeout(function(){el.remove();},1600);})(s);
    }
  }
  function toast(msg){
    var t=D.querySelector('.toast'); if(t)t.remove();
    t=D.createElement('div'); t.className='toast'; t.textContent=msg; t.setAttribute('role','status');
    D.body.appendChild(t);
    setTimeout(function(){t.remove();},3800);
  }

  /* surprise */
  var sb=D.getElementById('surpriseBtn'), so=D.getElementById('surpriseOut');
  var lines=['مفيش سبب. وده أحسن سبب.','دي كانت تجربة. نجحت.','اللي بيدوس الأزرار دي بيلاقي حاجات.','الزر ده مش بيعمل حاجة. زي معظم الأزرار.','شفتك. تمام.'];
  if(sb) sb.addEventListener('click',function(){
    var r=sb.getBoundingClientRect();
    burst(r.left+r.width/2, r.top+r.height/2, 14);
    if(so) so.textContent=lines[Math.floor(Math.random()*lines.length)];
  });

  /* catch the feathers */
  var field=D.getElementById('catchField');
  if(field){
    var scoreEl=D.getElementById('catchScore'), timeEl=D.getElementById('catchTime'), bestEl=D.getElementById('catchBest'), startBtn=D.getElementById('catchStart');
    var items=[], running=false, score=0, left=25, raf=null, last=0, spawnT=0;
    var best=+(localStorage.getItem('hn_catch_best')||0);
    if(bestEl)bestEl.textContent=best?best:'0';
    function clearItems(){ for(var i=0;i<items.length;i++)items[i].el.remove(); items=[]; }
    function spawn(){
      var el=D.createElement('span'); el.className='catch__f'; el.innerHTML=FEATHER;
      var x=Math.random()*Math.max(10,field.clientWidth-36);
      el.style.transform='translate3d('+x+'px,-44px,0)';
      var it={el:el,x:x,y:-44,vy:70+Math.random()*95,rot:Math.random()*360,vr:(Math.random()*2-1)*80};
      el.addEventListener('pointerdown',function(ev){
        ev.preventDefault(); if(!running)return;
        score++; if(scoreEl)scoreEl.textContent=String(score);
        el.remove(); items=items.filter(function(o){return o!==it;});
      });
      field.appendChild(el); items.push(it);
    }
    function end(){
      running=false; if(raf)cancelAnimationFrame(raf); clearItems();
      var b=+(localStorage.getItem('hn_catch_best')||0);
      if(score>b){ b=score; localStorage.setItem('hn_catch_best',String(b)); }
      if(bestEl)bestEl.textContent=String(b);
      var ov=D.createElement('div'); ov.className='catch__end';
      ov.innerHTML='<b>'+score+' ريشة</b><p>أحسن نتيجة ليك: '+b+'</p>';
      var again=D.createElement('button'); again.type='button'; again.className='btn'; again.textContent='تاني';
      ov.appendChild(again); field.appendChild(ov);
      again.addEventListener('click',function(){ ov.remove(); start(); });
    }
    function loop(t){
      if(!running)return;
      if(!last)last=t;
      var dt=Math.min(48,t-last)/1000; last=t;
      spawnT+=dt; if(spawnT>.5){ spawnT=0; spawn(); }
      left-=dt;
      if(timeEl)timeEl.textContent=String(Math.max(0,Math.ceil(left)));
      if(left<=0){ end(); return; }
      for(var i=items.length-1;i>=0;i--){
        var it=items[i]; it.y+=it.vy*dt; it.rot+=it.vr*dt;
        if(it.y>field.clientHeight+44){ it.el.remove(); items.splice(i,1); continue; }
        it.el.style.transform='translate3d('+it.x+'px,'+it.y+'px,0) rotate('+it.rot+'deg)';
      }
      raf=requestAnimationFrame(loop);
    }
    function start(){
      clearItems(); score=0; left=25; last=0; spawnT=.45; running=true;
      if(scoreEl)scoreEl.textContent='0'; if(timeEl)timeEl.textContent='25';
      raf=requestAnimationFrame(loop);
    }
    if(startBtn) startBtn.addEventListener('click',start);
  }

  /* eye test */
  var eye=D.getElementById('eyeField');
  if(eye){
    var eyeOut=D.getElementById('eyeOut'), eyeBest=D.getElementById('eyeBest');
    var state='idle', t0=0, timer=null;
    var eb=+(localStorage.getItem('hn_eye_best')||0);
    if(eyeBest)eyeBest.textContent=eb?eb+'ms':'—';
    function arm(){
      eye.className='eye'; eye.textContent='استنى... لما اللون يتغير دوس';
      state='wait';
      timer=setTimeout(function(){ eye.className='eye is-go'; eye.textContent='دوس دلوقتي'; t0=performance.now(); state='go'; },1200+Math.random()*2600);
    }
    eye.addEventListener('click',function(){
      if(state==='idle'||state==='done'){ arm(); return; }
      if(state==='wait'){
        clearTimeout(timer); state='done'; eye.className='eye is-done'; eye.textContent='بدري.';
        if(eyeOut)eyeOut.textContent='متعجل. استنى اللون يتغير الأول.';
        setTimeout(function(){ state='idle'; eye.textContent='دوس تاني'; },900);
        return;
      }
      var ms=Math.round(performance.now()-t0); state='done';
      eye.className='eye is-done'; eye.textContent=ms+'ms';
      var b=+(localStorage.getItem('hn_eye_best')||0);
      if(!b||ms<b){ b=ms; localStorage.setItem('hn_eye_best',String(b)); }
      if(eyeBest)eyeBest.textContent=b+'ms';
      if(eyeOut)eyeOut.textContent=ms<200?'سريع. إيدك أسرع من عينك.':ms<300?'كويس. ده الطبيعي.':ms<420?'إيدك كانت بتفكر شوية.':'يمكن كنت بتقرا. جرّب تاني.';
      setTimeout(function(){ state='idle'; eye.className='eye'; eye.textContent='دوس تاني'; },1000);
    });
  }

  /* rock paper scissors */
  var rps=D.getElementById('rps');
  if(rps){
    var out=D.getElementById('rpsOut'), meEl=D.getElementById('rpsMe'), siteEl=D.getElementById('rpsSite');
    var names={r:'حجر',p:'ورقة',s:'مقص'}, opts=['r','p','s'], w1=0, w2=0;
    rps.addEventListener('click',function(e){
      var b=e.target.closest?e.target.closest('[data-pick]'):null; if(!b)return;
      var me=b.getAttribute('data-pick'), you=opts[Math.floor(Math.random()*3)], res;
      if(me===you) res='تعادل. '+names[me]+' في '+names[you]+'. تاني.';
      else if((me==='r'&&you==='s')||(me==='p'&&you==='r')||(me==='s'&&you==='p')){ w1++; res='كسبت إنت. '+names[me]+' بتغلب '+names[you]+'.'; }
      else { w2++; res='كسبت أنا. '+names[you]+' بتغلب '+names[me]+'.'; }
      if(meEl)meEl.textContent=String(w1); if(siteEl)siteEl.textContent=String(w2);
      if(out)out.textContent=res;
    });
  }

  /* easter egg */
  var found=false, keys='';
  function reveal(){
    if(found)return; found=true;
    burst(innerWidth/2, innerHeight*0.55, 22);
    toast('لقيتها. إنت من الناس اللي بتقرا الكود.');
  }
  D.addEventListener('keydown',function(e){
    if(!e.key||e.key.length!==1)return;
    keys=(keys+e.key.toLowerCase()).slice(-4);
    if(keys.indexOf('hn')>-1)reveal();
  });
  var taps=0, brand=D.querySelector('.brand');
  if(brand) brand.addEventListener('click',function(){ taps++; if(taps>=5)reveal(); });
})();

/* ===== languages ===== */
(function(){
  var sel=document.getElementById('langSelect'); if(!sel)return;
  var langs=['ar','arz','en','fr','ja','ko'];
  function apply(l){
    if(langs.indexOf(l)<0)l='ar';
    var root=document.documentElement;
    root.setAttribute('lang',l);
    root.setAttribute('dir',(l==='ar'||l==='arz')?'rtl':'ltr');
    var els=document.querySelectorAll('[data-ar]');
    for(var i=0;i<els.length;i++){
      var el=els[i];
      var v=el.getAttribute('data-'+l)||el.getAttribute('data-en')||el.getAttribute('data-ar');
      if(v)el.textContent=v;
    }
    try{localStorage.setItem('hn_lang',l);}catch(e){}
    sel.value=l;
  }
  sel.addEventListener('change',function(){apply(sel.value);});
  var saved=null; try{saved=localStorage.getItem('hn_lang');}catch(e){}
  if(saved&&saved!=='ar')apply(saved); else sel.value='ar';
})();
