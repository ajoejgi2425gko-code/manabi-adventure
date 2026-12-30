/* dev722: interactive care, visible magic growth, no new economy or save format. */
(()=>{
 const el=(tag,cls,text='')=>{const n=document.createElement(tag);n.className=cls;n.textContent=text;return n};
 const btn=(cls,text,fn)=>{const b=el('button',cls,text);b.type='button';b.onclick=()=>{if(b.isConnected)fn()};return b};
 const plans={feed:{title:'ごはんを あげよう',hint:'ごはんを えらんで、ミティに タッチ！',image:'assets/care696-feed.webp',action:'ごはんを あげる',face:'mity-happy.webp'},wash:{title:'あわで きれいに',hint:'3つの あわを タッチして きれいに しよう！',face:'mity-wink.webp'},sleep:{title:'おやすみ ミティ',hint:'おふとんを かけて、そっと おやすみ。',image:'assets/furniture-petbed.webp',action:'おふとんを かける',face:'mity-sleep.webp'}};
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
 // Add a chooser here when a second distinct game is available.
 function openPlay(p,owner){skyCatch(p,owner)}
 function skyCatch(p,owner,retryScore=0){
  const game=el('section','sky1411'),wide=matchMedia('(orientation: landscape)');
  const grown=typeof HMMityGrowth913!=='undefined'&&HMMityGrowth913.stage(careRead512(owner.care512))===2;
  const state={owner,layer:game,dispose};active=state;
  const live=()=>active===state&&owner===s&&p.isConnected&&game.isConnected;
  const siblings=[...p.children].filter(n=>!n.inert);
  const top=el('div','skyTop1411'),title=el('strong','','ほしぞらキャッチ');
  const meter=el('div','skyMeter1411'),exit=btn('skyExit1411','やめる',home);
  const sky=el('div','skyField1411'),mity=el('img','skyMity1411');
  const foot=el('div','skyFoot1411'),wish=el('strong','skyWish1411'),actions=el('div','skyActions1411');
  const card=el('div','skyCard1411'),words=el('strong',''),note=el('span','');
  let phase='ready',turn=retryScore?30:0,score=retryScore,streak=0,lane=1,target=-1;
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
  function home(){if(live()){dispose();hmMityLife()}}
  function showMeter(){
   meter.textContent='★ '+score+'　あと '+(30-turn)+'こ';
  }
  function move(i){
   lane=i;mity.style.left=(i+.5)*100/3+'%';
   lanes.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
  }
  function next(){
   phase='fall';game.dataset.phase=phase;time=0;previous=null;
   // Each star starts away from Mity.
   const other=[0,1,2].filter(i=>i!==lane);
   target=other[Math.floor(Math.random()*2)];
   duration=Math.max(690,turn===0?2400:1500-turn*30);
   lanes.forEach((b,i)=>{
    b.disabled=false;b.classList.remove('hit1411');
    drops[i].hidden=i!==target;
    b.setAttribute('aria-label',['ひだり','まんなか','みぎ'][i]+(i===target?'に ほし':''));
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
    streak=0;face('surprised');wish.textContent='おしい！';
   }
   if(turn===10||turn===20)game.dataset.sky=turn===10?'moon':'dawn';
   showMeter();
  }
  function finish(retry=false){
   phase='finish';game.dataset.phase=phase;drag=null;exit.hidden=true;
   for(const b of lanes)b.disabled=true;
   card.hidden=false;face(score===30?'wink':score?'excited':'normal');
   const reward=skyReward1413(owner,score);
   words.textContent='★ '+score+' / 30　'+(reward.joy?'ごきげん ＋'+reward.joy:'ごきげん まんたん')+'　♡ なかよし ＋'+reward.bond;
   note.textContent=retry?'ほぞん できなかったよ。もういちど おしてね。':
    score===30?'すごい！ ぜんぶ とれたね！':score>=20?'ふたりで こんなに とれたよ！':score?'いっしょに とべて うれしいな！':'つぎは いっしょに とろうね！';
   wish.textContent='♡ なかよし　'+mityBond1413(owner)+' → '+reward.total;
   const claim=btn('','おへやへ',()=>{
    if(!live()||phase!=='finish')return;
    phase='saving';dispose();
    if(careAct512('play',{caught:score})===false&&owner===s){
     const room=app.querySelector('.mityScene715');
     if(room)skyCatch(room,owner,score);
    }
   });
   actions.replaceChildren(claim);claim.focus({preventScroll:true});
  }
  function tick(now){
   frame=null;if(!live()){dispose();return}
   if(document.hidden||!wide.matches){previous=null;return}
   time+=previous===null?0:Math.min(100,Math.max(0,now-previous));previous=now;
   if(phase==='fall'){paint();if(time>=duration)catchLight()}
   else if(phase==='reaction'&&time>=300){
    if(turn===30){finish();return}
    next();
   }
   schedule();
  }
  function schedule(){
   if(frame===null&&(phase==='reaction'||phase==='fall'))frame=requestAnimationFrame(tick);
  }
  function sync(){
   if(!live()){dispose();return}
   previous=null;
   if(document.hidden||!wide.matches){
    drag=null;if(frame!==null)cancelAnimationFrame(frame);frame=null;
   }else schedule();
  }
  function choose(i){
   if(!live()||phase!=='fall'||!wide.matches||document.hidden)return;
   move(i);
  }
  for(let i=0;i<3;i++){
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
   if(!live()||phase!=='fall'||!e.isPrimary)return;
   drag=e.pointerId;sky.setPointerCapture?.(drag);slide(e);
  });
  function slide(e){
   if(e.pointerId!==drag)return;
   const box=sky.getBoundingClientRect();
   if(box.width)choose(Math.max(0,Math.min(2,Math.floor((e.clientX-box.left)*3/box.width))));
  }
  sky.addEventListener('pointermove',slide);
  for(const name of ['pointerup','pointercancel','lostpointercapture'])sky.addEventListener(name,()=>{drag=null});
  game.addEventListener('keydown',e=>{
   if(!live()||phase!=='fall'||!['ArrowLeft','ArrowRight'].includes(e.key))return;
   e.preventDefault();const i=Math.max(0,Math.min(2,lane+(e.key==='ArrowLeft'?-1:1)));
   lanes[i].focus();move(i);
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
  move(1);showMeter();card.hidden=true;
  if(retryScore)finish(true);
  else{next();lanes[1].focus({preventScroll:true})}
 }
 function begin(k,p){if(active||!p.isConnected||careState513(s.careNeed513)[k]>=100)return;const stage=p.querySelector('.mity287Stage');if(!stage)return;const owner=s,plan=plans[k];const layer=el('section','careGame722');layer.setAttribute('aria-label',plan.title);const state={owner,k,layer,done:false};active=state;const header=el('div','careGameHead722');const title=el('strong','',plan.title);const cancel=btn('careCancel722','やめる',()=>{if(active===state&&s===owner)hmMityLife()});header.append(title,cancel);const play=el('div','carePlay722');const face=el('img','careFace722');const grown=typeof HMMityGrowth913!=='undefined'&&HMMityGrowth913.stage(careRead512(owner.care512))===2;const facePath=name=>grown?({feed:'assets/mity917qa2-feed.webp',wash:'assets/mity917qa2-wash.webp',sleep:'assets/mity917qa2-sleep.webp'}[k]||'assets/mity913-fairy.webp'):'assets/'+name;face.addEventListener('error',()=>{if(grown&&!face.src.endsWith('/mity913-fairy.webp'))face.src='assets/mity913-fairy.webp'});face.src=facePath(plan.face);face.alt=grown?'ようせいの ミティ':'ミティ';play.append(face);const hint=el('p','careHint722',plan.hint);hint.setAttribute('role','status');const footer=el('div','careFooter722');layer.append(header,play,hint,footer);stage.append(layer);const controls=p.querySelector('.sceneControls715');if(controls){controls.inert=true;controls.setAttribute('aria-hidden','true')}
 function valid(){return active===state&&owner===s&&layer.isConnected&&!state.done}
 function complete(){if(!valid())return;state.done=true;active=null;careAct512(k)}
 if(k==='wash'){let n=0;const places=[[18,32],[80,22],[73,74]];for(const [i,[x,y]] of places.entries()){const b=btn('careToken722 '+k,'○',()=>{if(!valid()||b.disabled)return;b.disabled=true;b.classList.add('caught722');n++;face.src=facePath(n===3?'mity-happy.webp':'mity-wink.webp');play.dataset.progress727=String(n);hint.textContent=n===3?'ぜんぶ できたよ！':`あと ${3-n}つ！`;if(n===3)finish.disabled=false});b.setAttribute('aria-label',`あわ ${i+1}`);b.style.left=x+'%';b.style.top=y+'%';play.append(b)}const finish=btn('careFinish722','できた！',complete);finish.disabled=true;footer.append(finish)}else{let selected=false;const faceTap=btn('careFaceTap722','',()=>{if(selected)complete()});faceTap.setAttribute('aria-label',k==='feed'?'ミティに ごはんを あげる':'ミティを ねかせる');faceTap.disabled=true;play.append(faceTap);const item=btn('careItem722','',()=>{if(!valid()||selected)return;selected=true;item.disabled=true;item.classList.add('selected722');hint.textContent=k==='feed'?'ミティに ごはんを あげよう！':'ミティを ねかせて あげよう！';target.disabled=false;faceTap.disabled=false});const im=el('img','');im.src=plan.image;im.alt=k==='feed'?'ごはん':'ベッド';item.append(im,el('span','',k==='feed'?'ごはん':'ベッド'));const target=btn('careTarget722',plan.action,complete);target.disabled=true;footer.append(item,target);}
 }
 // A real spell is determined by existing EXP. Show it next to the battle rather than hiding it in details.
 const battle=hmAdventureRender;hmAdventureRender=function(...a){battle(...a);const p=app.querySelector('.battle718 .battle338art');if(!p||hmAdventureRun?.owner!==s)return;const xp=magicXP339(),spell=HMMagic340.spell(xp),next=HMMagic340.spells.find(x=>x.need>xp);const chip=el('div','spell722');chip.append(el('strong','','✧ '+spell.name),el('small','',next?`つぎまで ${next.need-xp} EXP`:'すべての まほうを おぼえたよ！'));const owner=s,run=hmAdventureRun;chip.append(btn('secondary','🔊 まほうの なまえ',()=>{if(owner===s&&run===hmAdventureRun&&chip.isConnected)speak(spell.name,'リボン')}));p.append(chip);p.dataset.spell722=String(HMMagic340.spells.indexOf(spell))};
 const cast=answer338;answer338=function(){const a=hmAdventureRun,hp=a?.simple338?.hp,spell=HMMagic340.spell(magicXP339());cast();if(!a||a.owner!==s||a!==hmAdventureRun||!(a.simple338?.hp<hp))return;const stage=app.querySelector('.battle718 .battle338art');if(!stage)return;const fx=el('div','spellBurst722 tier'+HMMagic340.spells.indexOf(spell));fx.setAttribute('aria-hidden','true');for(let i=0;i<7;i++){const star=el('i','',i%2?'✦':'✧');star.style.setProperty('--i',i);fx.append(star)}stage.append(fx);setTimeout(()=>fx.remove(),1000)};
 // Use visible count, not a separate points system. Existing first-attempt grading stays authoritative.
 const render=renderQ;renderQ=function(){render();const z=session,stage=app.querySelector('.practice712 .rehearsal712');if(!z||!stage)return;const lang=z.studyTab691==='lang'||schoolGroup416(`start('${z.k}')`)==='language';stage.dataset.magic722=lang?'words':'numbers';const badge=el('span','lessonBadge722');stage.querySelector('.rehearsalMeter712')?.append(badge);growth()};
 function growth(){const badge=app.querySelector('.lessonBadge722');if(!badge)return;const xp=magicXP339(),next=HMMagic340.spells.find(x=>x.need>xp);badge.textContent=next?`つぎの まほうまで ${next.need-xp} EXP`:'まほうを ぜんぶ おぼえたよ！'}
 const answerBase=answer;answer=function(...a){answerBase(...a);growth()};
})();
