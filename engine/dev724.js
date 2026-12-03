/* dev724: opt-in fullscreen/landscape, and native-aspect panoramic room.
   No save-schema changes; incompatible painted finishes keep their original square scene. */
(()=>{
 const media=matchMedia('(orientation: landscape)');
 const mobile=matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints>0;
 let dismissed=false,portraitPrompt,orientationNote;
 function refresh(){
  if(!portraitPrompt)return;
  portraitPrompt.hidden=!(mobile&&!media.matches&&!dismissed);
  if(media.matches)orientationNote.textContent='';
 }
 async function landscape(){
  try{if(!document.fullscreenElement&&document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();}catch(_){}
  try{if(screen.orientation?.lock)await screen.orientation.lock('landscape');}catch(_){}
  if(!media.matches){dismissed=false;refresh();orientationNote.textContent='スマホの じどうかいてんを オンにして、よこにしてね。';}
 }
 function init(){
  portraitPrompt=document.createElement('aside');portraitPrompt.className='turn724';portraitPrompt.hidden=true;portraitPrompt.setAttribute('aria-label','よこむきで あそぶ');
  portraitPrompt.innerHTML='<div class="turnCard724"><span class="turnIcon724" aria-hidden="true">↻</span><h2>よこむきで あそぼう！</h2><p>スマホを よこにすると、リボンと もっと ひろい がめんで あそべるよ。</p><button type="button" data-turn724>よこむき・ぜんがめん</button><button type="button" data-skip724>たてのまま あそぶ</button><p class="turnNote724" role="status"></p></div>';
  document.body.append(portraitPrompt);orientationNote=portraitPrompt.querySelector('.turnNote724');
  portraitPrompt.querySelector('[data-turn724]').onclick=landscape;
  portraitPrompt.querySelector('[data-skip724]').onclick=()=>{dismissed=true;refresh()};
  media.addEventListener?.('change',refresh);window.addEventListener('resize',refresh,{passive:true});refresh();
 }
 const homeBase=home;home=function(...a){homeBase(...a);const panel=app.querySelector('.sceneHome714'),nav=panel?.querySelector('.nav301');if(!panel||!mobile||!nav)return;const b=document.createElement('button');b.type='button';b.className='fullscreen724';b.textContent='⛶';b.setAttribute('aria-label','よこむき・ぜんがめん');b.title='よこむき・ぜんがめん';b.onclick=landscape;panel.append(b)};
 let wide=true,owner=null;
 function applyRoom(p,edit){
  const stage=p?.querySelector('.roomFree499'),top=p?.querySelector('.sceneTop715');if(!stage||!top)return;
  if(owner!==s){owner=s;wide=true;}
  const active=HMCatalog349.read(s.hmCatalog349).active;
  const compatible=(!active.wall||/^wallpattern[1-8]$/.test(active.wall))&&(!active.floor||/^floorpattern[1-8]$/.test(active.floor));
  const enabled=wide&&compatible;
  p.classList.toggle('panorama724',enabled);stage.classList.toggle('panoramaStage724',enabled);
  if(enabled){stage.dataset.wideWall725=active.wall||'';stage.dataset.wideFloor725=active.floor||'';}
  for(const el of stage.querySelectorAll('.roomPiece499')){const width=parseFloat(el.style.width);if(Number.isFinite(width))el.style.setProperty('--widePiece724',`${width*941/1672}%`)}
  const toggle=document.createElement('button');toggle.type='button';toggle.className='roomLayout724 secondary';toggle.textContent=enabled?'いつもの へや':'ひろい へや';toggle.setAttribute('aria-pressed',String(enabled));toggle.disabled=!compatible;
  toggle.onclick=()=>{if(!toggle.isConnected||owner!==s)return;wide=!wide;edit?roomOpen61():hmPersonalRoom()};top.append(toggle);
  if(!compatible){const note=document.createElement('small');note.className='roomCompatibility724';note.textContent='この かざりつきの かべ・ゆかは いつもの へやで つかえるよ。';(p.querySelector('.roomInfo720')||p.querySelector('.sceneControls715'))?.prepend(note)}
 }
 const editBase=roomOpen61;roomOpen61=function(...a){editBase(...a);applyRoom(app.querySelector('.roomEditScene715'),true)};
 const roomBase=hmPersonalRoom;hmPersonalRoom=function(...a){roomBase(...a);applyRoom(app.querySelector('.roomScene715'),false)};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
