/* dev1254: keep the live scene mounted during orientation changes. */
(()=>{
 const media=matchMedia('(orientation: landscape)');
 const mobile=matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints>0;
 const gate=document.getElementById('turn1254'),main=document.querySelector('main');
 let lastFocus=null,wasInert=false,blocked=false;
 function refresh(){
  const need=!media.matches;
  if(need===blocked)return;
  blocked=need;
  if(need){
   window.dispatchEvent(new Event('hmPracticeCancel1387'));
   lastFocus=document.activeElement;wasInert=main.hasAttribute('inert');
   main.setAttribute('inert','');
   if(gate.showModal&&!gate.open)gate.showModal();else gate.setAttribute('open','');
   gate.focus({preventScroll:true});
  }else{
   if(gate.close&&gate.open)gate.close();else gate.removeAttribute('open');
   if(!wasInert)main.removeAttribute('inert');
   if(lastFocus?.isConnected&&lastFocus!==document.body)lastFocus.focus({preventScroll:true});
   lastFocus=null;
  }
 }
 async function landscape(){
  try{if(!document.fullscreenElement&&document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen()}catch(_){}
  try{if(screen.orientation?.lock)await screen.orientation.lock('landscape')}catch(_){}
  refresh();
  if(!media.matches)gate.querySelector('[role=status]').textContent=mobile?'じどうかいてんを オンにしてね。':'ウィンドウを よこに ひろげてね。';
 }
 function init(){
  if(!mobile)gate.querySelector('[role=status]').textContent='ウィンドウを よこに ひろげてね。';
  gate.addEventListener('cancel',e=>e.preventDefault());
  gate.querySelector('button').onclick=landscape;
  const guard=e=>{if(!media.matches&&!gate.contains(e.target)){e.preventDefault();e.stopImmediatePropagation()}};
  for(const name of ['keydown','keyup','click','pointerdown','pointermove','pointerup','touchstart','touchmove','touchend','submit'])window.addEventListener(name,guard,{capture:true,passive:false});
  if(media.addEventListener)media.addEventListener('change',refresh);else media.addListener?.(refresh);
  window.addEventListener('resize',refresh,{passive:true});window.addEventListener('pageshow',refresh);refresh()
 }
 const homeBase=home;home=function(...a){homeBase(...a);const panel=app.querySelector('.sceneHome714'),nav=panel?.querySelector('.nav301');if(!panel||!mobile||!nav)return;const b=document.createElement('button');b.type='button';b.className='fullscreen724';b.textContent='⛶';b.setAttribute('aria-label','よこむき・ぜんがめん');b.title='よこむき・ぜんがめん';b.onclick=landscape;panel.append(b)};
 let wide=true,owner=null;
 function applyRoom(p,edit){
  const stage=p?.querySelector('.roomFree499'),top=p?.querySelector('.sceneTop715');if(!stage||!top)return;
  if(owner!==s){owner=s;wide=true;}
  const active=HMCatalog349.read(s.hmCatalog349).active;
  const enabled=roomGeometry753(stage,active);
  p.classList.toggle('panorama724',enabled);

 }
 const editBase=roomOpen61;roomOpen61=function(...a){editBase(...a);applyRoom(app.querySelector('.roomEditScene715'),true)};
 const roomBase=hmPersonalRoom;hmPersonalRoom=function(...a){roomBase(...a);applyRoom(app.querySelector('.roomScene715'),false)};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
