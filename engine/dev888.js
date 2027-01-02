/* dev892: all five companions use fixed-art cast reactions; preserve state and victory art. */
(()=>{
 'use strict';
 const specs=Object.freeze({
  aqua:{base:'assets/ch-aqua-magic.webp',pose:'assets/sprite888/aqua-cast.webp'},
  flare:{base:'assets/ch-flare-item1470.png'},
  flora:{base:'assets/ch-flora-item1470.png'},
  luna:{base:'assets/ch-luna-item1470.png'},
  stella:{base:'assets/ch-stella-item1470.png'}
 });
 const limit=600, duration=1350, cached=new Map();
 // A replay can select friends unlocked much later. Only the current chapter
 // determines who can transform, even on the victory screen.
 const order=['aqua','flare','flora','luna','stella'];
 function beforeAwakening(id,friend){
  const index=order.indexOf(friend);
  const count=typeof HMTeam1301!=='undefined'?HMTeam1301.size?.[id]:undefined;
  const members=count??({pond:1,lantern:2,tree:3,dream:5,star:6})[id];
  return index>=0&&index+1>=members;
 }
 function reaction(run){
  return run&&!beforeAwakening(run.id,run.friend)?specs[run.friend]:null;
 }
 const oldKey=hmAdventureFriendKey;
 hmAdventureFriendKey=function(friend,phase){
  const id=hmAdventureRun?.run?.id;
  if(beforeAwakening(id,friend))return friend+'Casual';
  if(phase==='cast'&&friend==='flare')return 'flareNormal';
  if(phase==='cast'&&friend==='flora')return 'floraNormal';
  return oldKey.apply(this,arguments);
 };
 function preload(path){
  if(cached.has(path))return cached.get(path);
  const pending=new Promise((resolve,reject)=>{
   const im=new Image();let timer=setTimeout(()=>reject(Error('timeout')),8000);
   im.onload=()=>{clearTimeout(timer);im.naturalWidth===1024&&im.naturalHeight===1536?resolve():reject(Error('size'))};
   im.onerror=()=>{clearTimeout(timer);reject(Error('image'))};im.src=path;
  });
  cached.set(path,pending);pending.catch(()=>{if(cached.get(path)===pending)cached.delete(path)});
  return pending;
 }
 let active=null;
 function stop(job=active){
  if(!job||job.cancelled)return;
  job.cancelled=true;clearTimeout(job.timer);job.observer?.disconnect();job.mutation?.disconnect();
  job.im.removeEventListener('error',job.error);
  if(job.im.getAttribute('src')===job.spec.pose)job.im.src=job.spec.base;
  delete job.im.dataset.castPose888;
  if(active===job)active=null;
 }
 function show(im,run,owner,spec){
  const job={im,run,owner,spec,cancelled:false};active=job;
  const live=()=>!job.cancelled&&s===owner&&hmAdventureRun===run&&im.isConnected&&app.contains(im)&&!document.hidden;
  const size=()=>{const b=im.getBoundingClientRect();return Math.min(b.height,b.width*1.5)};
  const update=()=>{
   if(!live()||size()<=0||size()>limit){stop(job);return}
   const src=im.getAttribute('src');
   if(src!==spec.base&&src!==spec.pose){stop(job);return}
   if(job.ready&&src!==spec.pose){im.src=spec.pose;im.dataset.castPose888='yes'}
  };
  job.error=()=>{if(im.getAttribute('src')===spec.pose){cached.delete(spec.pose);stop(job)}};
  im.addEventListener('error',job.error);
  job.observer=new ResizeObserver(update);job.observer.observe(im);
  job.mutation=new MutationObserver(()=>{if(!live())stop(job)});job.mutation.observe(app,{childList:true,subtree:true});
  job.timer=setTimeout(()=>stop(job),duration);
  preload(spec.pose).then(()=>{job.ready=true;update()},()=>stop(job));
 }
 const cutIn='assets/cg-ribbon-heart1396.png';
 let victoryArt;
 const render=hmAdventureRender;
 hmAdventureRender=function(...args){
  stop();
  const ret=render.apply(this,args),a=hmAdventureRun;
  if(a?.owner===s&&a.run.phase==='cast'&&!victoryArt&&typeof Image!=='undefined'){
   victoryArt=new Image();victoryArt.src=cutIn;
  }
  const spec=reaction(a?.run);
  if(spec?.pose&&a?.owner===s&&a.run.phase==='cast'&&app.querySelector('.combat708 .battle338'))preload(spec.pose).catch(()=>{});
  return ret;
 };
 // The win has already been saved. This scene never casts again or awards jewels.
 function finish1367(id){
  const rescue={pond:'いずみに にじが かかったよ！',lantern:'ランタンが みんなの みちを てらしたよ！',tree:'はなどけいが うたいはじめたよ！',dream:'ルルの ところまで ひかりが とどいたよ！',star:'ほしの はしで みんなが かえれたよ！'};
  const panel=app.querySelector('.victory708');
  if(!panel||panel.querySelector('.finish1367'))return;
  const scene=document.createElement('dialog');
  scene.className='finish1367';
  scene.setAttribute('aria-label','ハートの光！');
  const sparks=Array.from({length:14},(_,i)=>'<i style="--angle:'+i*137.5+'deg;--delay:'+(800+i%5*85)+'ms;--tone:'+(328+i%5*7)+'deg"></i>').join('');
  scene.innerHTML='<img class="caster" alt="リボンがピンクのハートの光を放つ">'+
   '<div class="prism1394" aria-hidden="true"><span></span>'+sparks+'</div>'+
   '<div class="triumph1394"><strong>ハートの<ruby>光<rt>ひかり</rt></ruby>！</strong><small>'+ (rescue[id]||'やったね！')+'</small></div><button type="button">つぎへ ›</button>';
  const art=scene.querySelector('.caster');
  art.onerror=()=>{art.onerror=null;art.className='caster fallback1394';scene.classList?.add('fallbackHeart1396');art.src='assets/ribbon-magic-resolve.webp'};
  art.src=cutIn;
  if(typeof HMQuest1428!=='undefined')HMQuest1428.decorate(scene,id,hmAdventureRun.run.friend);
  panel.append(scene);
  const wide=globalThis.matchMedia?.('(orientation: landscape)');
  let remaining=5400,start=null,timer,closed=false;
  const close=()=>{
   if(closed)return;
   closed=true;clearTimeout(timer);
   document.removeEventListener?.('visibilitychange',sync);
   if(wide?.removeEventListener)wide.removeEventListener('change',sync);
   else wide?.removeListener?.(sync);
   scene.remove();
  };
  function sync(){
   if(closed)return;
   if(scene.isConnected===false){close();return}
   const now=globalThis.performance?.now()??Date.now();
   if(document.hidden||wide?.matches===false){
    if(start!==null){remaining-=Math.max(0,now-start);start=null;clearTimeout(timer)}
   }else if(start===null){
    start=now;
    timer=setTimeout(()=>{if(start!==null)close()},Math.max(0,remaining));
   }
  }
  document.addEventListener('visibilitychange',sync);
  if(wide?.addEventListener)wide.addEventListener('change',sync);
  else wide?.addListener?.(sync);
  sync();
  scene.querySelector('button').onclick=close;
  scene.oncancel=close;
  if(scene.showModal)scene.showModal();else scene.open=true;
 }
 const old=answer338;
 answer338=function(...args){
  const a=hmAdventureRun,owner=s,hp=a?.simple338?.hp,spec=reaction(a?.run);
  const panel=app.querySelector('.combat708 .battle338');
  const eligible=!!(spec&&panel&&!panel.hidden&&a?.owner===owner&&a.run.phase==='cast');
  stop();
  const ret=old.apply(this,args);
  if(ret!==false&&s===owner&&a?.owner===owner&&a===hmAdventureRun&&a.simple338?.hp<hp&&!document.hidden&&s.storyAutoVoice611!==false){
   const line=a.simple338.hp===0?'ハートの ひかり':'せいかい！';
   speak(line,'リボン');
  }
  if(ret!==false&&owner===s&&a?.owner===owner&&a===hmAdventureRun&&hp>0&&a.simple338.hp===0&&a.run.phase==='done'&&!document.hidden)finish1367(a.run.id);
  if(!eligible||ret===false||s!==owner||a!==hmAdventureRun||!(a.simple338?.hp<hp)||document.hidden)return ret;
  const stage=app.querySelector('.combat708 .battle338art')||app.querySelector('.victory708 .lastArt708');
  const im=[...(stage?.querySelectorAll('.hmScene img')||[])].find(e=>e.getAttribute('src')===spec.base);
  if(im&&spec.pose)show(im,a,owner,spec);
  else if(im&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   // Keep the item in hand during a successful cast.
   im.animate?.([{filter:'brightness(1)'},{filter:'brightness(1.24) drop-shadow(0 0 9px #fff3a7)'},{filter:'brightness(1)'}],{duration:680});
  }
  return ret;
 };
 addEventListener('resize',()=>stop());
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
})();
