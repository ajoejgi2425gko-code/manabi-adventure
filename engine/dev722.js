/* dev722: interactive care, visible magic growth, no new economy or save format. */
(()=>{
 const el=(tag,cls,text='')=>{const n=document.createElement(tag);n.className=cls;n.textContent=text;return n};
 const btn=(cls,text,fn)=>{const b=el('button',cls,text);b.type='button';b.onclick=()=>{if(b.isConnected)fn()};return b};
 const plans={feed:'ミティの ごはん',wash:'ミティの おふろ',sleep:'おやすみ ミティ'};
 let active=null;
 const baseCare=hmMityLife;
 hmMityLife=function(...a){
  active?.dispose?.();active=null;baseCare(...a);
  const p=app.querySelector('.mityScene715'),owner=s;if(!p)return;
  for(const k of [...Object.keys(plans),'play']){
   const b=p.querySelector(`button[onclick="careAct512('${k}')"]`);
   if(!b)continue;
   if(k==='play'){
    b.setAttribute('aria-label','あそぶ　なかよし '+mityBond1413(owner));
    b.disabled=false;
    b.removeAttribute('aria-disabled');
    b.onclick=()=>{if(s===owner&&p.isConnected&&!active)openPlay(p,owner)};
   }else if(!b.disabled)b.onclick=()=>{if(s===owner)begin(k,p)};
  }
 };
 const turns={hide:10,dance:15,snack:15,race:20,sky:20};
 const games1414=[
  ['ほしぞらキャッチ','ほしを あつめる','sky','bg-castle-night','excited'],
  ['かくれんぼ','はこを おいかける','hide','bg-forest','wink'],
  ['まねっこダンス','おどりを おぼえる','dance','bg-ball','magic'],
  ['おやつキャッチ','おやつを えらぶ','snack','bg-tea-623','happy'],
  ['ふわふわレース','くもを よける','race','bg-dream-after','determined']
 ];
 function openPlay(p,owner){
  const menu=el('section','sky1411 menu1414'),header=el('div','skyTop1411'),list=el('div','choices1414');
  const siblings=[...p.children].filter(n=>!n.inert);
  const state={owner,layer:menu,dispose};active=state;
  function dispose(){for(const n of siblings)n.inert=false;menu.remove();if(active===state)active=null}
  function start(mode){
   if(active!==state||owner!==s||!p.isConnected||document.hidden||!matchMedia('(orientation: landscape)').matches)return;
   dispose();if(mode)playRound(p,owner,mode);else hmMityLife();
  }
  menu.setAttribute('role','dialog');menu.setAttribute('aria-label','ミティと あそぶ');
  header.append(el('strong','','ミティと あそぶ　♡ ３かい ミスで おしまい'),el('span','','♡ なかよし '+mityBond1413(owner)),btn('','おへやへ',()=>start(null)));
  const grown=typeof HMMityGrowth913!=='undefined'&&HMMityGrowth913.stage(careRead512(owner.care512))===2;
  for(const [label,hint,id,bg,expression] of games1414){
   const b=btn('choice1414','',()=>start(id)),pic=el('img','');
   b.dataset.game=id;b.style.setProperty('--scene','url("../assets/'+bg+'.webp")');
   pic.alt='';pic.src='assets/'+(grown?'mity917qa2-play':'mity-'+expression)+'.webp';
   b.append(pic,el('strong','',label),el('small','',hint+'　'+turns[id]+'かい'));list.append(b);
  }
  for(const n of siblings)n.inert=true;
  menu.append(header,list);p.append(menu);list.firstElementChild.focus({preventScroll:true});
 }
 function playRound(p,owner,mode,retryScore=null){
  const [label,,id,bg]=games1414.find(g=>g[2]===mode);
  const game=el('section','sky1411'),wide=matchMedia('(orientation: landscape)');
  const grown=typeof HMMityGrowth913!=='undefined'&&HMMityGrowth913.stage(careRead512(owner.care512))===2;
  const state={owner,layer:game,dispose};active=state;
  const live=()=>active===state&&owner===s&&p.isConnected&&game.isConnected;
  const siblings=[...p.children].filter(n=>!n.inert);
  game.dataset.game=id;game.style.setProperty('--scene','url("../assets/'+bg+'.webp")');
  const top=el('div','skyTop1411'),title=el('strong','',label);
  const meter=el('div','skyMeter1411'),exit=btn('skyExit1411','やめる',home);
  const sky=el('div','skyField1411'),mity=el('img','skyMity1411');
  const foot=el('div','skyFoot1411'),wish=el('strong','skyWish1411'),actions=el('div','skyActions1411');
  const card=el('div','skyCard1411'),words=el('strong',''),note=el('span','');
  const count=mode==='sky'||mode==='race'?5:mode==='hide'?4:3;
  const center=Math.floor(count/2);
  let phase='ready',turn=0,score=retryScore??0,streak=0,lane=center,target=-1,misses=0;
  let frame=null,previous=null,time=0,duration=0,drag=null;
  const lanes=[],drops=[];
  game.setAttribute('role','dialog');game.setAttribute('aria-label',title.textContent);
  wish.setAttribute('role','status');meter.setAttribute('aria-label','あつめた ひかり');
  mity.alt=grown?'ようせいの ミティ':'ミティ';mity.draggable=false;
  function face(name){mity.src='assets/'+(grown?'mity917qa2-play':'mity-'+name)+'.webp'}
  mity.addEventListener('error',()=>{mity.src='assets/'+(grown?'mity913-fairy':'mity-normal')+'.webp'},{once:true});
  function dispose(){
   if(frame!==null)cancelAnimationFrame(frame);
   document.removeEventListener('visibilitychange',sync);
   window.removeEventListener('resize',sync);
   if(wide.removeEventListener)wide.removeEventListener('change',sync);else wide.removeListener?.(sync);
   for(const n of siblings)n.inert=false;
   game.remove();if(active===state)active=null;
  }
  function home(){if(live()){dispose();openPlay(p,owner)}}
  function showMeter(){
   meter.textContent='★ '+score+'　'+'♥'.repeat(3-misses)+'♡'.repeat(misses)+'　'+turn+'/'+total;
   meter.setAttribute('aria-label','ほし '+score+'　あと '+(3-misses)+'かい ミスで おしまい');
  }
  function move(i){
   lane=i;mity.style.left=(i+.5)*100/count+'%';
   lanes.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
  }
  function next(){
   phase='fall';game.dataset.phase=phase;time=0;previous=null;
   // Each star starts away from Mity.
   const other=indices.filter(i=>i!==lane);
   target=other[rand(other.length)];
   duration=pace(2000,1300,440);
   lanes.forEach((b,i)=>{
    b.disabled=false;b.classList.remove('hit1411');
    drops[i].hidden=i!==target;
    b.setAttribute('aria-label',['ひだり','ひだりより','まんなか','みぎより','みぎ'][i]+(i===target?'に ほし':''));
   });
   face('determined');
   wish.textContent=turn<3?'ほしの したを タッチ！':streak>=3?streak+'れんぞく！':'いっしょに とろう！';
   paint();schedule();
  }
  function paint(){
   sky.style.setProperty('--fall1411',(10+Math.min(1,time/duration)*58)+'%');
  }
  function catchLight(){
   const hit=lane===target;phase='reaction';game.dataset.phase=phase;time=0;turn++;
   game.dataset.result=hit?'hit':'miss';
   if(hit){
    score++;streak++;lanes[target].classList.add('hit1411');
    if(streak===3)game.classList.add('aurora1411');
    face(streak>=3?'wink':'happy');
    wish.textContent=streak>=3?streak+'れんぞく！':'やった！';
    if(typeof HMAudio!=='undefined')HMAudio.play('heart');
   }else{
    misses++;streak=0;face('surprised');wish.textContent='おしい！';
   }
   if(turn===Math.round(total/3))game.dataset.sky='moon';
   if(turn===Math.round(2*total/3))game.dataset.sky='dawn';
   showMeter();
  }
  // Accelerate more sharply after halfway. Keep the first turn slow for orientation.
  function pace(first,base,end){
   const f=turn/(total-1);
   return turn===0?first:Math.round(base-(base-end)*(f<.5?f*.7:.35+(f-.5)*1.3));
  }
  const indices=Array.from({length:count},(_,i)=>i);
  const rand=n=>Math.floor(Math.random()*n);
  const shuffle=()=>{const a=indices.slice();for(let j=count-1;j>0;j--){const i=rand(j+1);[a[i],a[j]]=[a[j],a[i]]}return a};
  const foods=[['ケーキ','cake'],['クッキー','cookie'],['くだもの','fruit']];
  const poses=['←','↑','→'],directions=['ひだり','ジャンプ','みぎ'];
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const total=turns[mode];
  let route=[],beat=0,positions=[],swaps=0,pair=[],last=-1;
  const sample=el('img','order1414');
  const replay=btn('','もういちど みる',()=>{
   if(!live()||phase!=='copy'||beat!==0||!wide.matches||document.hidden)return;
   wish.textContent='もういちど みてね！';stage('ready',550);lanes[1].focus({preventScroll:true});
  });
  function stage(name,ms=0){
   phase=name;game.dataset.phase=name;time=0;duration=ms;previous=null;
   if(mode==='dance')replay.hidden=name!=='copy'||beat!==0;
   lanes.forEach(b=>b.setAttribute('aria-disabled',String(!['find','copy','serve','fly'].includes(name))));
   schedule();
  }
  function progress(){showMeter()}
  function initActivity(){
   lanes.forEach((b,i)=>{
    b.disabled=false;const d=drops[i];d.textContent='';
    b.setAttribute('aria-pressed','false');
    if(mode==='hide'){d.className='parcel1414';d.textContent='♥'}
    if(mode==='dance'){d.className='pose1414';d.textContent=poses[i];b.setAttribute('aria-label',directions[i])}
    if(mode==='snack'){
     d.className='plate1414';const img=el('img','');img.src='assets/tea-627-'+foods[i][1]+'.png';img.alt=foods[i][0];d.append(img);
     b.setAttribute('aria-label',foods[i][0]);
    }
    if(mode==='race'){
     d.className='cloud1414';d.textContent='☁';b.setAttribute('aria-label',['うえ','うえより','まんなか','したより','した'][i]);
    }
   });
   if(mode==='snack'){sample.alt='';actions.replaceChildren(sample)}
   if(mode==='dance')actions.replaceChildren(replay);
   progress();startTurn();lanes[center].focus({preventScroll:true});
  }
  function startTurn(){
   face('determined');game.dataset.result='';
   for(const b of lanes)b.classList.remove('hit1411');
   if(mode==='hide'){
    positions=indices.slice();target=rand(count);swaps=2+Math.floor(turn/2);pair=[];
    positions.forEach((pos,i)=>{lanes[i].style.left=(pos+.5)*100/count+'%';lanes[i].setAttribute('aria-label','はこ')});
    move(target);face('wink');wish.textContent='この はこに かくれるよ！';stage('peek',turn?900:1700);
   }else if(mode==='dance'){
    route=[];beat=0;
    const count=turn<2?2:turn<5?3:turn<9?4:6;
    while(route.length<count)route.push(shuffle().find(n=>n!==route.at(-1)));
    move(1);wish.textContent='ミティの おどりを みてね！';stage('ready',turn?800:1550);
   }else if(mode==='snack'){
    move(1);positions=shuffle();target=shuffle().find(n=>n!==last);last=target;
    sample.src=drops[target].firstElementChild.src;
    wish.textContent=foods[target][0]+' を タッチしてね！';
    stage('serve',pace(2700,1800,700));drawTurn();
   }else{
    target=shuffle().find(n=>n!==lane);
    drops.forEach((d,i)=>d.hidden=i===target);
    wish.textContent='くもの ない みちを タッチ！';
    stage('fly',pace(2300,1500,510));fly(lane);drawTurn();
   }
  }
  function hideSwap(){
   if(!swaps){
    lanes.forEach((b,i)=>b.setAttribute('aria-label',(positions[i]+1)+'ばんめ'+'の はこ'));
    wish.textContent='ミティは どこかな？';stage('find');return;
   }
   // Avoid reversing the previous swap. The hidden box always moves at least once.
   const a=pair.length?shuffle().find(i=>!pair.includes(i)):target;
   pair=[a,shuffle().find(i=>i!==a)];swaps--;stage('shuffle',760-turn*45);
  }
  function pose(i){
   move(i);game.dataset.pose=String(i);face(i===1?'excited':'happy');
  }
  function demo(){
   pose(route[beat]);wish.textContent=(beat+1)+'　'+directions[route[beat]]+'！';stage('demo',720-20*turn);
  }
  function fly(i){
   lane=i;mity.style.setProperty('--flight',(i+.5)*100/count+'%');
   lanes.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
  }
  function drawTurn(){
   const t=Math.min(1,time/duration);
   if(phase==='shuffle'){
    const [a,b]=pair,f=(1-Math.cos(Math.PI*t))/2;
    for(const i of pair){
     const dest=positions[i===a?b:a];
     lanes[i].style.left=(.5+positions[i]*(1-f)+dest*f)*100/count+'%';
     lanes[i].style.top=50+(i===a?-1:1)*22*Math.sin(Math.PI*t)+'%';
    }
   }
   if(phase==='serve'){
    sky.style.setProperty('--left1414',(100-t*100)+'%');
    positions.forEach((pos,i)=>{
     lanes[i].style.left=(pos+.5)*100/3+(reduced?0:4*Math.sin(t*6+turn))+'%';
    });
   }
   if(phase==='fly')sky.style.setProperty('--cloud',(92-76*t)+'%');
  }
  function respond(i){
   const right=mode==='dance'?route[beat]:target,hit=i===right;
   turn++;if(!hit)misses++;if(hit)score++;streak=hit?streak+1:0;
   if(mode==='hide')move(positions[target]);
   if(mode==='dance')pose(right);
   if(mode==='snack')mity.style.left=lanes[target].style.left;
   lanes[right].classList.add('hit1411');
   if(streak===3)game.classList.add('aurora1411');
   game.dataset.result=hit?'hit':'miss';
   face(hit?streak>=3?'wink':'happy':'surprised');
   wish.textContent=hit?({hide:'みつかった！',dance:'ぴったり！',snack:'おいしい！',race:'すいすい！'})[mode]:
    (mode==='dance'?directions[right]+' だよ！':mode==='hide'?'ここだよ！':'おしい！');
   progress();stage('feedback',mode==='dance'?440:mode==='race'?260:mode==='snack'?440:750);
   if(hit&&typeof HMAudio!=='undefined')HMAudio.play('heart');
  }
  function updateTurn(){
   drawTurn();if(time<duration)return;
   switch(phase){
    case 'peek':lanes.forEach(b=>b.setAttribute('aria-pressed','false'));wish.textContent='はこを よく みてね！';stage('cover',500);break;
    case 'cover':hideSwap();break;
    case 'shuffle':{
     const [a,b]=pair;[positions[a],positions[b]]=[positions[b],positions[a]];
     hideSwap();break;
    }
    case 'ready':demo();break;
    case 'demo':
     if(++beat<route.length)demo();
     else{beat=0;move(1);game.dataset.pose='';wish.textContent='おなじ じゅんに タッチ！ １ / '+route.length;stage('copy')}
     break;
    case 'serve':respond(-1);break;
    case 'fly':respond(lane);break;
    case 'feedback':
     if(misses>=3||turn===total){finish();break}
     if(mode==='dance'&&++beat<route.length){
      for(const b of lanes)b.classList.remove('hit1411');
      game.dataset.pose='';move(1);wish.textContent='つぎは？ '+(beat+1)+' / '+route.length;stage('copy');
     }else startTurn();
     break;
   }
  }
  function finish(retry=false){
   phase='finish';game.dataset.phase=phase;drag=null;exit.hidden=true;
   // Display actual hits. Only the shared care reward uses a 30-point scale.
   const points=Math.round(score*30/total),result='★ '+score+' / '+total;
   game.dataset.pose='';meter.textContent=result;meter.setAttribute('aria-label',result);
   for(const b of lanes)b.disabled=true;
   card.hidden=false;face(score===total?'wink':score?'excited':'normal');
   const reward=skyReward1413(owner,points);
   words.textContent=result+'　'+(reward.joy?'ごきげん ＋'+reward.joy:'ごきげん まんたん')+'　♡ なかよし ＋'+reward.bond;
   note.textContent=retry?'ほぞん できなかったよ。もういちど おしてね。':
    misses>=3?'３かい ミス！ もういちど ちょうせんしよう！':score===total?'すごい！ パーフェクト！':points>=20?'ふたりの いきが ぴったりだね！':score?'いっしょに あそべて うれしいな！':'また いっしょに あそぼうね！';
   wish.textContent='♡ なかよし　'+mityBond1413(owner)+' → '+reward.total;
   function saveRound(again){
    if(!live()||phase!=='finish'||!wide.matches||document.hidden)return;
    phase='saving';dispose();
    const saved=careAct512('play',{caught:points})!==false;
    if(owner!==s)return;
    const room=app.querySelector('.mityScene715');
    if(!room)return;
    if(!saved)playRound(room,owner,mode,score);
    else if(again&&!room.querySelector('.growthReveal917')){if(again==='retry')playRound(room,owner,mode);else openPlay(room,owner)}
   }
   const claim=btn('','おへやへ',()=>saveRound(false));
   actions.replaceChildren(claim,btn('','もう１かい',()=>saveRound('retry')),btn('','ほかの あそび',()=>saveRound(true)));claim.focus({preventScroll:true});
  }
  function tick(now){
   frame=null;if(!live()){dispose();return}
   if(document.hidden||!wide.matches){previous=null;return}
   time+=previous===null?0:Math.min(100,Math.max(0,now-previous));previous=now;
   if(mode!=='sky'){updateTurn();schedule();return}
   if(phase==='fall'){paint();if(time>=duration)catchLight()}
   else if(phase==='reaction'&&time>=300){
    if(misses>=3||turn===total){finish();return}
    next();
   }
   schedule();
  }
  function schedule(){
   if(frame===null&&['fall','reaction','peek','cover','shuffle','ready','demo','serve','fly','feedback'].includes(phase))frame=requestAnimationFrame(tick);
  }
  function sync(){
   if(!live()){dispose();return}
   previous=null;
   if(document.hidden||!wide.matches){
    drag=null;if(frame!==null)cancelAnimationFrame(frame);frame=null;
   }else schedule();
  }
  function choose(i){
   if(!live()||!wide.matches||document.hidden)return;
   if(phase==='fall')move(i);
   else if(phase==='fly')fly(i);
   else if(['find','copy','serve'].includes(phase))respond(i);
  }
  for(let i=0;i<count;i++){
   const b=btn('skyLane1411','',()=>choose(i)),drop=el('span','skyDrop1411','★');
   const burst=el('span','skyBurst1413');
   burst.setAttribute('aria-hidden','true');
   for(let n=0;n<8;n++){
    const spark=el('i','',n%2?'✦':'♥');
    spark.style.setProperty('--ray',n*45+'deg');burst.append(spark);
   }
   b.disabled=true;b.append(drop,burst);lanes.push(b);drops.push(drop);sky.append(b);
  }
  sky.addEventListener('pointerdown',e=>{
   if(!live()||!['fall','fly'].includes(phase)||!e.isPrimary)return;
   drag=e.pointerId;sky.setPointerCapture?.(drag);slide(e);
  });
  function slide(e){
   if(e.pointerId!==drag)return;
   const box=sky.getBoundingClientRect();
   const fraction=mode==='race'?(e.clientY-box.top)/box.height:(e.clientX-box.left)/box.width;
   if(Number.isFinite(fraction))choose(Math.max(0,Math.min(count-1,Math.floor(fraction*count))));
  }
  sky.addEventListener('pointermove',slide);
  for(const name of ['pointerup','pointercancel','lostpointercapture'])sky.addEventListener(name,()=>{drag=null});
  game.addEventListener('keydown',e=>{
   if(!live()||!wide.matches||document.hidden)return;
   const keys=phase==='fly'?['ArrowUp','ArrowDown']:['ArrowLeft','ArrowRight'];
   if(!keys.includes(e.key)||!['fly','fall'].includes(phase))return;
   e.preventDefault();const i=Math.max(0,Math.min(count-1,lane+(e.key===keys[0]?-1:1)));
   lanes[i].focus();choose(i);
  });
  for(const n of siblings)n.inert=true;
  top.append(title,meter,exit);card.append(words,note);sky.append(mity,card);
  actions.append(el('strong','','♡ なかよし '+mityBond1413(owner)));
  foot.append(wish,actions);game.append(top,sky,foot);p.append(game);
  document.addEventListener('visibilitychange',sync);window.addEventListener('resize',sync);
  if(wide.addEventListener)wide.addEventListener('change',sync);else wide.addListener?.(sync);
  const lights=el('div','skyLights1413');
  lights.setAttribute('aria-hidden','true');
  for(let i=0;i<18;i++){
   const point=el('i','');
   point.style.left=(3+i*37%94)+'%';point.style.top=(4+i*23%84)+'%';
   point.style.animationDelay=-(i*.37)+'s';lights.append(point);
  }
  game.append(lights);
  move(center);showMeter();card.hidden=true;
  if(retryScore!==null)finish(true);
  else if(mode!=='sky')initActivity();
  else{next();lanes[center].focus({preventScroll:true})}
 }
 // The three routines share touch handling and the original single care transaction.
 function begin(k,p,retry=false){
  if(active||!p.isConnected||careState513(s.careNeed513)[k]>=100)return;
  const owner=s,wide=matchMedia('(orientation: landscape)');
  const grown=typeof HMMityGrowth913!=='undefined'&&HMMityGrowth913.stage(careRead512(owner.care512))===2;
  const bond=mityBond1413(owner),surprise=!retry&&Math.random()<1/3;
  const layer=el('section','sky1411 touch1415'),head=el('div','skyTop1411');
  const body=el('div','room1415'),scene=el('div','scene1415'),tray=el('div','tray1415');
  const foot=el('div','skyFoot1411'),hint=el('strong',''),meter=el('span','meter1415');
  const actor=btn('pet1415','',tap),face=el('img','face1415'),glow=el('span','shine1415','✦　♡　✧');
  const tool=el('span','tool1415'),ghost=el('span','ghost1415');
  const siblings=[...p.children].filter(n=>!n.inert),state={owner,layer,dispose};
  let phase='',n=0,goal=0,drag=null,food=-1,breath=null,lastStroke=0;
  const live=()=>active===state&&s===owner&&p.isConnected&&layer.isConnected;
  const ready=()=>live()&&wide.matches&&!document.hidden;
  function dispose(){
   pause();document.removeEventListener('visibilitychange',pause);
   window.removeEventListener('resize',clearDrag);
   wide.removeEventListener?.('change',pause);
   for(const a of siblings)a.inert=false;
   layer.remove();if(active===state)active=null;
  }
  function pause(){
   clearDrag();
   if(breath){try{breath.stop()}catch{}breath=null}
  }
  function clearDrag(){drag=null;ghost.hidden=true;tool.hidden=true}
  function picture(src,alt=''){
   const img=el('img','');img.src='assets/'+src;img.alt=alt;img.draggable=false;return img;
  }
  function look(name){
   const id=grown?(name==='normal'||(k==='sleep'&&name!=='sleep')?'mity913-fairy':'mity917qa2-'+k):'mity-'+name;
   const art=!grown&&((k==='feed'&&name!=='happy')||
    (k==='wash'&&step<2)||(k==='sleep'&&name==='sleep'));
   face.src=art?'assets/mity1416-'+k+'.png':'assets/'+id+'.webp';
   layer.dataset.art=art?k:'';

  }
  function say(text){hint.textContent=text}
  function phaseIs(name,label,count=0){
   clearDrag();phase=name;layer.dataset.step=name;goal=count;n=0;
   actor.setAttribute('aria-label',label);say(label);tray.replaceChildren();progress();
  }
  function progress(){meter.textContent=goal?'♡ '+n+' / '+goal:''}
  function action(label,fn,cls=''){
   const b=btn('action1415 '+cls,label,()=>{if(ready())fn()});tray.append(b);return b;
  }
  function sparkle(){
   layer.dataset.pulse=layer.dataset.pulse==='a'?'b':'a';
   if(k!=='sleep'&&typeof HMAudio!=='undefined')HMAudio.play(k==='wash'&&step===1?'water':'heart');
  }
  function affection(){
   if(!ready()||phase!=='done')return;
   const hug=bond>=40;
   layer.dataset.close=hug?'hug':'pet';
   if(!grown)face.src=hug?'assets/mity-happy.webp':'assets/mity-wink.webp';
   say(hug?'ぎゅーっ！ リボン、だいすき！':'えへへ、もっと なでてほしいな。');
   sparkle();
  }
  function finish(text){
   phaseIs('done',text);head.lastElementChild.hidden=true;
   actor.setAttribute('aria-disabled','true');
   if(!retry&&k!=='sleep'&&bond>=20){
    const ribbon=picture('ch-ribbon-casual.webp','リボン');ribbon.className='ribbon1416';scene.append(ribbon);
    action(bond>=40?'♡ ぎゅっと する':'♡ なでる',affection,'cuddle1416');
   }else if(!retry)tray.append(el('strong','thanks1415',k==='feed'?'♡ ごちそうさま':k==='wash'?'✦ ぴかぴか！':'☾ いい ゆめを'));
   const done=action('おへやへ',()=>{
    if(phase!=='done')return;
    dispose();
    if(careAct512(k)===false&&s===owner){
     const room=app.querySelector('.mityScene715');if(room)begin(k,room,true);
    }
   });
   done.focus({preventScroll:true});sparkle();
  }
  const foods=dishes1416,favorite=favorite1416();
  function dish(i){
   const bowl=el('span','dish1415');
   bowl.append(foods[i][1]?picture(foods[i][1]):el('span','egg1415','♥'));return bowl;
  }
  function position(node,e){
   const box=layer.getBoundingClientRect();
   node.style.left=(e.clientX-box.left)+'px';node.style.top=(e.clientY-box.top)+'px';
  }
  function onPet(e){
   const r=actor.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
   return x>=0&&x<=1&&y>=0&&y<=1&&(k!=='feed'||(x>.09&&x<.91&&y<.79));
  }
  function menu(){
   phaseIs('menu','きょうは '+foods[favorite][0]+' が たべたいな！');
   for(let i=0;i<foods.length;i++){
    const item=action('',()=>select(i),'food1415');
    item.append(dish(i),el('span','',foods[i][0]));
    if(i===favorite)item.append(el('span','heart1415','♥'));
   }
  }
  function select(i){
   food=i;phaseIs('eat','おくちに はこんでね。タッチでも いいよ！',4);
   layer.dataset.favorite=String(i===favorite);
   const plate=action('',()=>tap(),'food1415 meal1415');
   plate.append(dish(i),el('span','',foods[i][0]));
   plate.setAttribute('aria-label',foods[i][0]+' を あげる');
   ghost.replaceChildren(dish(i));actor.focus({preventScroll:true});
   plate.addEventListener('pointerdown',e=>{
    if(!ready()||!e.isPrimary||phase!=='eat'||drag)return;
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false};
    plate.setPointerCapture?.(e.pointerId);position(ghost,e);ghost.hidden=false;
   });
   plate.addEventListener('pointermove',e=>{
    if(!drag||e.pointerId!==drag.id)return;
    if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>7)drag.moved=true;
    position(ghost,e);
   });
   plate.addEventListener('pointerup',e=>{
    if(!drag||e.pointerId!==drag.id)return;
    const ok=(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<=7)||onPet(e);clearDrag();
    if(ok)tap();else say('ミティの おくちまで はこんでね！');
   });
   plate.onclick=e=>{if(!e?.detail&&plate.isConnected)tap()};
   plate.addEventListener('pointercancel',clearDrag);
   plate.addEventListener('lostpointercapture',clearDrag);
   action('えらびなおす',()=>{if(n===0)menu()});
  }
  function bite(){
   if(n===1)tray.lastElementChild.remove();
   const morsel=dish(food);morsel.className+=' morsel1415';actor.append(morsel);
   morsel.addEventListener('animationend',()=>morsel.remove(),{once:true});
   const plate=tray.firstElementChild.firstElementChild;
   plate.style.setProperty('--bite',(n*22)+'%');
   ghost.firstElementChild.style.setProperty('--bite',(n*22)+'%');
   look(n===4?'happy':n%2?'excited':'wink');
   if(n===4&&food===0&&surprise){
    phaseIs('cream','ほっぺに クリーム！ ふいてくれる？');
    const dab=el('span','cream1416');actor.append(dab);
    action('ふいて あげる',tap);sparkle();return;
   }
   if(n===4){finish(food===favorite?'だいすきな '+foods[food][0]+'！ しあわせ〜♡':'ごちそうさま！ おいしかったよ！');return}
   say(n===3?'あと ひとくち！':food===favorite?'わあ、だいすき！ もぐもぐ♡':'もぐもぐ…… おいしい！');
   sparkle();
  }
  const steps=[
   ['soap','スポンジ','くるくる こすって あわあわに！',6,'🧽'],
   ['rinse','シャワー','シャワーで あわを ながそう！',6,'🚿'],
   ['towel','タオル','タオルで やさしく ふこう！',4,''],
   ['dry','ドライヤー','かぜを あてて ふわふわに！',4,'']
  ];
  let step=0;
  const bubbles=[],beads=[];
  function wash(){
   const [id,title,label,count,icon]=steps[step];
   phaseIs(id,label,count);
   const b=action('',tap,'wash1415');b.append(el('span','icon1415 '+id,icon),el('strong','',title));
   tray.append(el('small','','なでるか タッチしてね'));
   tool.className='tool1415 icon1415 '+id;tool.textContent=icon;
   look(step===1?'wink':'happy');
  }
  function washMove(){
   if(tool.hidden){tool.hidden=false;tool.style.left='41%';tool.style.top='59%'}
   if(step===0)bubbles.slice((n-1)*3,n*3).forEach(a=>a.hidden=false);
   if(step===1){
    if(n===1&&layer.dataset.crown==='yes'){actor.lastElementChild.remove();layer.dataset.crown=''}
    bubbles.slice((n-1)*3,n*3).forEach(a=>a.hidden=true);
    if(n<=4)beads[n-1].hidden=false;
   }
   if(step===2)beads[n-1].hidden=true;
   if(step===3)face.style.setProperty('--fluff',String(1+n*.025));
   if(n!==goal)return;
   if(++step<steps.length){
    sparkle();wash();
    if(step===1&&surprise){
     const crown=el('span','crown1416','♛');
     crown.setAttribute('aria-hidden','true');actor.append(crown);layer.dataset.crown='yes';
     say('あわの おうかん！ おひめさま みたい？');
    }
    return;
   }
   look('excited');finish('ふわっふわ！ いい かおり〜♡');
  }
  const night=el('span','night1415'),shirt=el('span','shirt1415'),quilt=el('span','quilt1415');
  function patterns(type){
   const isShirt=type==='pj';
   phaseIs(type,isShirt?'どの パジャマに しようかな？':'おふとんを えらんでね！');
   for(const [color,name,mark] of [['rose','ハート','♥'],['moon','おつきさま','☾'],['mint','おほしさま','★']]){
    const b=action('',()=>{
     const cloth=isShirt?shirt:quilt;cloth.dataset.color=color;cloth.textContent=mark;cloth.hidden=false;
     if(isShirt)patterns('quilt');
     else{
      phaseIs('tuck','おふとんを かけてね');
      action('かける',tuck);
     }
    },'pattern1415');
    b.dataset.color=color;b.append(el('span','',mark),el('strong','',name));
   }
  }
  function tuck(){
   phaseIs('stroke','あたまを やさしく なでてね',6);
   action('なでる',tap);actor.focus({preventScroll:true});
  }
  function stroke(){
   if(n===2){look('happy');say('うとうと……')}
   if(n===4){layer.dataset.drowsy='true';look('sleep');say('ふわぁ…… ねむく なってきたよ')}
   if(n===goal){
    phaseIs('lamp','あかりを けしてね');
    action('あかりを けす',lightsOut);
   }
  }
  // Two short, filtered air sounds. Use the game's effects switch and audio context.
  function sleepyBreath(){
   if(typeof HMAudio==='undefined'||!HMAudio.enabled?.())return;
   try{
    const A=window.AudioContext||window.webkitAudioContext;
    const c=HMAudio.ctx||(HMAudio.ctx=new A());
    if(c.state==='suspended')c.resume().catch(()=>{});
    const noise=c.createBuffer(1,c.sampleRate*5,c.sampleRate),data=noise.getChannelData(0);
    for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
    const air=c.createBufferSource(),filter=c.createBiquadFilter(),volume=c.createGain(),now=c.currentTime;
    air.buffer=noise;filter.type='bandpass';filter.frequency.value=710;filter.Q.value=.8;
    volume.gain.setValueAtTime(0,now);
    for(const offset of [0,2.5]){
     volume.gain.linearRampToValueAtTime(.048,now+offset+.85);
     volume.gain.linearRampToValueAtTime(0,now+offset+2.2);
     volume.gain.setValueAtTime(0,now+offset+2.5);
    }
    air.connect(filter);filter.connect(volume);volume.connect(c.destination);
    breath=air;HMAudio.active.push(air);
    air.onended=()=>{HMAudio.active=HMAudio.active.filter(a=>a!==air);air.disconnect();filter.disconnect();volume.disconnect()};
    air.start();
   }catch{ /* Silent devices still show breathing and the dream. */ }
  }
  function lightsOut(){
   night.hidden=false;look('sleep');sleepyBreath();
   const dream=el('span','dream1415');
   if(surprise){
    dream.append(picture('ch-ribbon-casual.webp','リボンの ゆめ'));layer.dataset.dream='ribbon';
   }else dream.append(dish(favorite));
   scene.append(dream);
   finish(surprise?'むにゃ…… リボン、いっしょに とぼう……':bond>=20?'リボンの そば、あったかい…… すぅ……':'すぅ…… すぅ…… おやすみ、ミティ。');
  }
  function tap(){
   if(!ready()||phase==='done')return;
   if(phase==='cream'){actor.lastElementChild.remove();look('wink');finish('とれた？ ありがとう、リボン！');return}
   if(phase==='tuck'){tuck();return}
   if(!goal||n>=goal)return;
   n++;progress();layer.dataset.beat=n%2?'a':'b';
   if(phase==='eat')bite();else if(phase==='stroke')stroke();else washMove();
  }
  actor.addEventListener('pointerdown',e=>{
   if(!ready()||!e.isPrimary||drag||!goal||phase==='eat')return;
   drag={id:e.pointerId,x:e.clientX,y:e.clientY,distance:0};
   actor.setPointerCapture?.(e.pointerId);
   if(k==='wash'){position(tool,e);tool.hidden=false}
   lastStroke=e.timeStamp;
  });
  actor.addEventListener('pointermove',e=>{
   if(!drag||drag.id!==e.pointerId||!ready()||!onPet(e))return;
   if(k==='wash')position(tool,e);
   drag.distance+=Math.hypot(e.clientX-drag.x,e.clientY-drag.y);drag.x=e.clientX;drag.y=e.clientY;
   if(drag.distance>=Math.max(24,actor.getBoundingClientRect().width*.23)&&e.timeStamp-lastStroke>=125){
    lastStroke=e.timeStamp;drag.distance=0;drag.moved=true;tap();
   }
  });
  actor.addEventListener('pointerup',e=>{
   if(!drag||e.pointerId!==drag.id)return;
   const single=!drag.moved&&onPet(e);clearDrag();if(single)tap();
  });
  actor.onclick=e=>{if(!e?.detail||phase==='eat'||phase==='tuck'||phase==='cream')tap()};
  for(const event of ['pointercancel','lostpointercapture'])actor.addEventListener(event,clearDrag);
  active=state;
  layer.dataset.care=k;layer.dataset.grown=String(grown);
  layer.setAttribute('role','dialog');layer.setAttribute('aria-label',plans[k]);
  hint.setAttribute('role','status');
  head.append(el('strong','',plans[k]),meter,btn('','やめる',()=>{if(ready()){dispose();hmMityLife()}}));
  face.alt='ミティ';face.draggable=false;face.addEventListener('error',()=>{face.src='assets/'+(grown?'mity913-fairy':'mity-normal')+'.webp'},{once:true});
  look('normal');actor.append(face);night.hidden=shirt.hidden=quilt.hidden=tool.hidden=ghost.hidden=true;
  if(k==='sleep'){
   scene.append(night,picture('furniture-petbed.webp'));actor.append(shirt,quilt);
  }
  if(k==='wash'){
   for(let i=0;i<18;i++){
    const b=el('span','bubble1415');b.hidden=true;b.style.left=(7+i*31%82)+'%';b.style.top=(50+i*17%39)+'%';
    b.style.width=(11+i%4*3)+'%';actor.append(b);bubbles.push(b);
   }
   for(let i=0;i<4;i++){
    const drop=el('span','bead1415');drop.hidden=true;drop.style.left=(14+i*22)+'%';drop.style.top=(54+i%2*20)+'%';actor.append(drop);beads.push(drop);
   }
  }
  actor.append(glow);scene.append(actor);body.append(scene,tray);foot.append(hint);layer.append(head,body,foot,tool,ghost);
  for(const a of siblings)a.inert=true;
  p.append(layer);
  window.addEventListener('resize',clearDrag);document.addEventListener('visibilitychange',pause);
  wide.addEventListener?.('change',pause);
  if(retry){look(k==='sleep'?'sleep':'happy');finish('ほぞん できなかったよ。もういちど おしてね。');return}
  if(k==='feed')menu();else if(k==='wash')wash();else patterns('pj');
  tray.firstElementChild.focus({preventScroll:true});
 }
 // A real spell is determined by existing EXP. Show it next to the battle rather than hiding it in details.
 const battle=hmAdventureRender;hmAdventureRender=function(...a){battle(...a);const p=app.querySelector('.battle718 .battle338art');if(!p||hmAdventureRun?.owner!==s)return;const xp=magicXP339(),spell=HMMagic340.spell(xp),next=HMMagic340.spells.find(x=>x.need>xp);const chip=el('div','spell722');chip.append(el('strong','','✧ '+spell.name),el('small','',next?`つぎまで ${next.need-xp} EXP`:'すべての まほうを おぼえたよ！'));p.append(chip);p.dataset.spell722=String(HMMagic340.spells.indexOf(spell))};
 const cast=answer338;answer338=function(){const a=hmAdventureRun,hp=a?.simple338?.hp,spell=HMMagic340.spell(magicXP339());cast();if(!a||a.owner!==s||a!==hmAdventureRun||!(a.simple338?.hp<hp))return;const stage=app.querySelector('.battle718 .battle338art');if(!stage)return;const fx=el('div','spellBurst722 tier'+HMMagic340.spells.indexOf(spell));fx.setAttribute('aria-hidden','true');for(let i=0;i<7;i++){const star=el('i','',i%2?'✦':'✧');star.style.setProperty('--i',i);fx.append(star)}stage.append(fx);setTimeout(()=>fx.remove(),1000)};
 // Use visible count, not a separate points system. Existing first-attempt grading stays authoritative.
 const render=renderQ;renderQ=function(){render();const z=session,stage=app.querySelector('.practice712 .rehearsal712');if(!z||!stage)return;const lang=z.studyTab691==='lang'||schoolGroup416(`start('${z.k}')`)==='language';stage.dataset.magic722=lang?'words':'numbers';const badge=el('span','lessonBadge722');stage.querySelector('.rehearsalMeter712')?.append(badge);growth()};
 function growth(){const badge=app.querySelector('.lessonBadge722');if(!badge)return;const xp=magicXP339(),next=HMMagic340.spells.find(x=>x.need>xp);badge.textContent=next?`つぎの まほうまで ${next.need-xp} EXP`:'まほうを ぜんぶ おぼえたよ！'}
 const answerBase=answer;answer=function(...a){answerBase(...a);growth()};
})();
