// Pointer input is confined to game surfaces; buttons remain available.
const v4Start=start,v4Question=question,v4Render=renderQ,v4Paint=gamePaint,v4Home=home;
let bookLaunch=false;
start=function(k){s.bookBasic=bookLaunch;bookLaunch=false;save();v4Start(k)};
bookStart=function(k){bookLaunch=true;s.focus=k;start(k)};
const words=[['🍎','りんご'],['🐰','うさぎ'],['🐱','ねこ'],['🐶','いぬ'],['🌸','さくら'],['🍇','ぶどう'],['🐼','ぱんだ'],['🚗','くるま'],['🐘','ぞう'],['🍌','ばなな'],['🐟','さかな'],['🍓','いちご']];
units.order=['🔤','もじを ならべよう'];units.puzzle=['🧩','かたち パズル'];
const oldAvailable=available; // prep menu includes new games through its own home links.
question=function(k){if(k==='order'){let pool=words.filter(x=>x[1].length<=(s.grade==='prep'?3:7));let [v,c]=pick(pool);if(s.grade==='1'&&foreignWords.has(c))c=c.replace(/[ぁ-ゖ]/g,x=>String.fromCharCode(x.charCodeAt(0)+96));return {t:'えの なまえを ならべよう',v,c,opts:[c],game:'order',hint:'さいしょの おとを かんがえよう'}}if(k==='puzzle'){let c=pick(['●','▲','■']);return {t:'おなじ かたちを はめよう',v:'',c,opts:[c],game:'puzzle',hint:'かどや まるい ところを みよう'}}let q=v4Question(k);if(k==='hira')q.hint='おとを もういちど きいてみよう';return q};
const foreignWords=new Set("らいおん こあら ぱんだ ばなな ぱいなっぷる きうい とまと ぱん らーめん けーき くっきー どーなつ ぷりん あいす ちーず どれす りゅっく ぷれぜんと ぴあの ぎたー へりこぷたー ちゅうりっぷ".split(" "));
function drag(source,drop,done){let id=null,ghost=null,sx=0,sy=0;
 function cancelDrag(){
  const pointer=id;id=null;ghost?.remove();ghost=null;
  window.removeEventListener('hmPracticeCancel1387',cancelDrag);
  if(pointer!==null&&source.hasPointerCapture?.(pointer))source.releasePointerCapture(pointer);
 }
  source.addEventListener('pointerdown',e=>{if(id!==null||!e.isPrimary||session?.locked||e.button!==0)return;id=e.pointerId;sx=e.clientX;sy=e.clientY;source.setPointerCapture(id);window.addEventListener('hmPracticeCancel1387',cancelDrag);ghost=document.createElement('div');ghost.className='dragghost';ghost.textContent=source.textContent;document.body.append(ghost);move(e);e.preventDefault()});function move(e){if(!source.isConnected){cancelDrag();return}if(e.pointerId===id&&ghost){ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px'}}function end(e,ok){if(e.pointerId!==id)return;let b=drop.getBoundingClientRect();cancelDrag();if(!source.isConnected||!drop.isConnected)return;if(ok&&e.clientX>=b.left&&e.clientX<=b.right&&e.clientY>=b.top&&e.clientY<=b.bottom&&!session?.locked)done();else if(ok&&Math.hypot(e.clientX-sx,e.clientY-sy)<10&&!session?.locked)done()}source.addEventListener('click',e=>{if(e.detail>0){e.preventDefault();e.stopImmediatePropagation()}},true);source.addEventListener('pointermove',move);source.addEventListener('pointerup',e=>end(e,true));source.addEventListener('pointercancel',e=>end(e,false));source.addEventListener('lostpointercapture',e=>end(e,false))}
function clockDrag(){const owner=session,q=owner.q;let svg=$('play').querySelector('svg');if(!svg)return;const live=()=>session===owner&&owner.q===q&&!owner.locked&&svg.isConnected;svg.style.touchAction='none';let active=null,last=0,hand='m';
 function cancelClock(){
  const pointer=active;active=null;
  globalThis.removeEventListener?.('hmPracticeCancel1387',cancelClock);
  if(pointer!==null&&svg.hasPointerCapture?.(pointer))svg.releasePointerCapture(pointer);
 }
 function clockPoint(e){
  const b=svg.getBoundingClientRect(),size=Math.min(b.width,b.height);
  const x=e.clientX-b.left-b.width/2,y=e.clientY-b.top-b.height/2;
  const radius=200*Math.hypot(x,y)/size;
  if(!size||radius<8)return null;
  return {radius,a:(Math.atan2(x,-y)*180/Math.PI+360)%360};
 }
 svg.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||active!==null||!live())return;
  const point=clockPoint(e);if(!point)return;
  const {a,radius}=point,dist=(x,y)=>Math.abs((x-y+540)%360-180);
  const short=(hour%12+minute/60)*30,long=minute*6;hand=dist(short,long)<8?(radius<=52?'h':'m'):dist(a,short)<dist(a,long)?'h':'m';active=e.pointerId;last=a;svg.setPointerCapture(active);globalThis.addEventListener?.('hmPracticeCancel1387',cancelClock);e.preventDefault()});svg.addEventListener('pointermove',e=>{if(e.pointerId!==active||!live())return;
  const point=clockPoint(e);
  // A finger passing over the spindle has no meaningful angle.
  if(!point){last=null;return}
  if(last===null){last=point.a;return}
  const delta=(point.a-last+540)%360-180,step=hand==='m'?6:30,n=Math.round(delta/step);if(!n)return;last=(last+n*step+360)%360;if(hand==='m'){let t=(hour%12*60+minute+n+720)%720;hour=Math.floor(t/60)||12;minute=t%60}else hour=(hour-1+n+12)%12+1;let fresh=document.createElement('div');fresh.innerHTML=clockArt(hour,minute);svg.innerHTML=fresh.firstElementChild.innerHTML});for(let ev of ['pointerup','pointercancel','lostpointercapture'])svg.addEventListener(ev,e=>{if(e.pointerId===active)cancelClock()})}
gamePaint=function(){v4Paint();if(session.q.game==='clock')clockDrag()};
let letters=[];function paintLetters(){let target=$('letterTarget');target.textContent=letters.map(x=>x.c).join('')||'ここに おいてね';const undo=$('letterUndo1386');if(undo)undo.disabled=!letters.length;document.querySelectorAll('[data-letter]').forEach(b=>b.disabled=letters.some(x=>x.i===Number(b.dataset.letter)))}
function addLetter(i,c){if(session.locked||letters.some(x=>x.i===i))return;letters.push({i,c});paintLetters()}
renderQ=function(){v4Render();let q=session.q;let choices=document.querySelector('.choices');if(q.audio){let b=document.createElement('button');b.className='secondary';b.textContent='おとが きこえない とき';b.onclick=()=>{if(session.locked)return;let c=q.audio;session.q=make('おなじ もじを さがそう（かたちの れんしゅう）',c,shuffle([...kana].filter(x=>x!==c)),c,'かたちを よく みよう');session.q.gamePractice=true;session.seen.push(session.q.t+session.q.v);renderQ()};choices.before(b)}if(['cake','money'].includes(q.game)){let b=document.createElement('button');b.className='dragSource';b.textContent=q.game==='cake'?'🍓':'10円';b.setAttribute('aria-label','指で運ぶ、またはタップして追加');b.onclick=()=>moveGame(q.game==='cake'?1:10);$('play').before(b);drag(b,$('play'),()=>moveGame(q.game==='cake'?1:10));$('play').classList.add('dropzone')}if(q.game==='clock')$('play').insertAdjacentHTML('afterend','<p class="muted">はりが かさなったら、みじかい はりは まんなかの ちかく、ながい はりは さきを さわってね。ボタンでも うごかせるよ。</p>');if(q.game==='order'||q.game==='puzzle'){letters=[];const owner=session,live=()=>session===owner&&owner.q===q&&!owner.locked&&choices.isConnected;let pool=q.game==='order'?shuffle([...q.c]):shuffle(['●','▲','■']);choices.innerHTML=`<div class="dropzone" role="status" id="letterTarget" style="grid-column:1/-1">ここに おいてね</div><div class="row" id="letterPool" style="grid-column:1/-1"></div>${q.game==='order'?'<button id="letterUndo1386" disabled>ひとつ もどす</button>':''}<button id="letterReset1386">やりなおす</button><button id="choice0">できた！</button>`;if(q.game==='order')$('letterUndo1386').onclick=()=>{if(live()){letters.pop();paintLetters()}};else $('letterTarget').insertAdjacentHTML('beforebegin','<p class="shapeExample1387">おてほん：'+q.c+'</p>');$('letterReset1386').onclick=()=>{if(live()){letters=[];paintLetters()}};paintLetters();pool.forEach((c,i)=>{let b=document.createElement('button');b.textContent=c;b.dataset.letter=i;b.className='dragSource';$('letterPool').append(b);let f=()=>{if(!live())return;if(q.game==='puzzle')letters=[];addLetter(i,c)};b.onclick=f;drag(b,$('letterTarget'),f)});$('choice0').onclick=()=>{if(!live())return;if(letters.map(x=>x.c).join('')===q.c)answer(0);else {session.attempts=(session.attempts||0)+1;hint()}}}};
home=function(){s.bookBasic=false;v4Home();let panel=document.createElement('section');panel.className='panel';panel.innerHTML='<h2>ゆびで あそぼう</h2><div class="grid"><button onclick="start(\'order\')">🔤 もじを ならべる</button><button onclick="start(\'puzzle\')">🧩 かたち パズル</button></div>';app.append(panel)};

