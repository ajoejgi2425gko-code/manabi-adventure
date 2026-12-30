/* dev722: interactive care, visible magic growth, no new economy or save format. */
(()=>{
 const el=(tag,cls,text='')=>{const n=document.createElement(tag);n.className=cls;n.textContent=text;return n};
 const btn=(cls,text,fn)=>{const b=el('button',cls,text);b.type='button';b.onclick=()=>{if(b.isConnected)fn()};return b};
 const plans={feed:{title:'ごはんを あげよう',hint:'ごはんを えらんで、ミティに タッチ！',image:'assets/care696-feed.webp',action:'ごはんを あげる',face:'mity-happy.webp'},wash:{title:'あわで きれいに',hint:'3つの あわを タッチして きれいに しよう！',face:'mity-wink.webp'},play:{title:'おほしさま あそび',hint:'3つの おほしさまを つかまえよう！',face:'mity-excited.webp'},sleep:{title:'おやすみ ミティ',hint:'おふとんを かけて、そっと おやすみ。',image:'assets/furniture-petbed.webp',action:'おふとんを かける',face:'mity-sleep.webp'}};
 let active=null;
 const baseCare=hmMityLife;
 hmMityLife=function(...a){
  active?.dispose?.();active=null;baseCare(...a);
  const p=app.querySelector('.mityScene715'),owner=s;if(!p)return;
  for(const k of Object.keys(plans)){
   const b=p.querySelector(`button[onclick="careAct512('${k}')"]`);
   if(!b)continue;
   if(k==='play'){
    b.disabled=false;
    b.removeAttribute('aria-disabled');
    b.onclick=()=>{if(s===owner&&p.isConnected&&!active)skyCatch(p,owner)};
   }else if(!b.disabled)b.onclick=()=>{if(s===owner)begin(k,p)};
  }
 };
 // The three paths share one round. Only finishing the whole outing calls the existing care action.
 function skyCatch(p,owner){
  const game=el('section','sky1411'),wide=matchMedia('(orientation: landscape)');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const grown=typeof HMMityGrowth913!=='undefined'&&HMMityGrowth913.stage(careRead512(owner.care512))===2;
  const full=()=>careState513(owner.careNeed513).play>=100;
  const state={owner,layer:game,dispose};active=state;
  const live=()=>active===state&&owner===s&&p.isConnected&&game.isConnected;
  const siblings=[...p.children].filter(n=>!n.inert);
  const marks=[['★','ほし'],['♥','ハート'],['☾','つき'],['◆','ほうせき']];
  const pick=a=>a[Math.floor(Math.random()*a.length)];
  const top=el('div','skyTop1411'),title=el('strong','','ほしぞらキャッチ');
  const meter=el('div','skyMeter1411'),exit=btn('skyExit1411','やめる',()=>leave(played));
  const sky=el('div','skyField1411'),mity=el('img','skyMity1411');
  const foot=el('div','skyFoot1411'),wish=el('strong','skyWish1411'),actions=el('div','skyActions1411');
  const card=el('div','skyCard1411'),words=el('strong',''),note=el('span','');
  let phase='menu',step=false,score=0,streak=0,best=0,lane=1,target=-1,order=[],last=-1;
  let frame=null,previous=null,time=0,duration=0,drag=null,played=false,rescue=false,goal=5;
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
  function leave(credit){
   if(!live())return;
   dispose();
   if(credit&&!full())careAct512('play');else hmMityLife();
  }
  function showMeter(){
   meter.replaceChildren();
   if(goal===30){meter.setAttribute('aria-label',score+' / 30');meter.append(el('span','lit1411','★ '+score+' / 30'));return}
   for(let i=0;i<5;i++)meter.append(el('span',i<score?'lit1411':'',i<score?'★':'☆'));
   meter.setAttribute('aria-label',score+' / 5');
  }
  function move(i){
   lane=i;mity.style.left=(i+.5)*100/3+'%';
   lanes.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
  }
  function action(label,fn){return btn('',label,()=>{if(live()&&!document.hidden&&wide.matches)fn()})}
  function menu(){
   face('excited');showMeter();move(1);
   words.textContent='ミティと そらを とぼう！';
   note.textContent='ほしい かたちの したを タッチしてね。';
   wish.textContent=full()?'ごきげん まんたん！ なんどでも あそぼう。':'ひかりを ５こ あつめよう！';
   const fly=action('そらを とぶ',()=>start(false)),easy=action('ゆっくり',()=>start(true));
   const quick=action('ほしを３つ',()=>{dispose();begin('play',p)});
   actions.replaceChildren(...(reduced?[easy,fly,quick]:[fly,easy,quick]));
   actions.firstElementChild.focus({preventScroll:true});
  }
  function start(slow){
   rescue=false;goal=5;game.dataset.sky='night';step=slow;score=streak=best=0;last=-1;
   card.hidden=true;game.dataset.mode=slow?'step':'fly';
   game.classList.remove('aurora1411');exit.textContent=played?'おわる':'やめる';
   resume();
  }
  function resume(){
   card.hidden=true;
   actions.replaceChildren(action(step?'とびながら':'ゆっくり',()=>{
    if(phase!=='fall')return;
    rescue=false;step=!step;game.dataset.mode=step?'step':'fly';
    actions.firstElementChild.textContent=step?'とびながら':'ゆっくり';
    time=0;previous=null;paint();prompt();sync();
   }));
   showMeter();next();lanes[lane].focus({preventScroll:true});
  }
  function prompt(){
   const [symbol,name]=marks[order[target]];
   wish.textContent=symbol+' '+name+' が ほしいな！'+(step?'　タッチしてね':'');
  }
  function next(){
   phase='fall';game.dataset.phase=phase;time=0;
   const pool=[0,1,2,3];order=[];
   while(order.length<3)order.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]);
   target=pick([0,1,2].filter(i=>i!==lane));
   if(order[target]===last)order[target]=pool[0];
   last=order[target];duration=Math.max(1250,2600-score*85);
   lanes.forEach((b,i)=>{
    b.disabled=false;b.classList.remove('hit1411');
    const [symbol,name]=marks[order[i]];drops[i].textContent=symbol;drops[i].dataset.mark=String(order[i]);
    b.setAttribute('aria-label',['ひだり','まんなか','みぎ'][i]+'の '+name);
   });
   face('determined');prompt();paint();sync();
  }
  function paint(){
   sky.style.setProperty('--fall1411',(step?32:10+Math.min(1,time/duration)*63)+'%');
  }
  function catchLight(){
   if(phase!=='fall'||!live())return;
   drag=null;const hit=lane===target;phase='reaction';game.dataset.phase=phase;time=0;
   lanes[target].classList.add('hit1411');
   if(hit){
    score++;streak++;best=Math.max(best,streak);showMeter();
    if(streak>=3)game.classList.add('aurora1411');
    face(streak>=3?'wink':'happy');
    wish.textContent=streak>=3?streak+'れんぞく！ そらが ひかったよ！':pick(['やった！ とれたよ！','ぴったり！ ありがとう！','もう１こ いこう！']);
    if(score===10||score===20){
     game.dataset.sky=score===10?'moon':'dawn';
     wish.textContent=score===10?'１０こ！ つきまで とどいたよ！':'２０こ！ あさやけだよ！';
    }
    if(typeof HMAudio!=='undefined')HMAudio.play('heart');
   }else{
    streak=0;face('surprised');
    wish.textContent=marks[order[target]][1]+' は '+['ひだり','まんなか','みぎ'][target]+'だよ。いっしょに とろう！';
   }
   game.dataset.result=hit?'hit':'miss';sync();
  }
  function finish(){
   if(rescue){step=rescue=false;game.dataset.mode='fly'}
   phase='finish';game.dataset.phase=phase;played=true;
   for(const b of lanes)b.disabled=true;
   card.hidden=false;face('excited');
   words.textContent=goal===30?(best===30?'３０れんぞく！ かんぺき！':'３０こ！ ふたりで そらを わたったよ！'):best===5?'５れんぞく！ ほしぞらの ふたり！':best>=3?'オーロラが でたよ！':'５こで おほしさまが できたよ！';
   note.textContent=goal===5?'ミティ「３０こまで とんでみる？」':'ミティ「また いっしょに とぼうね！」';
   wish.textContent='いちばん ながく つづいたのは '+best+'かい！';
   exit.textContent='おわる';
   actions.replaceChildren(goal===5?action('３０こに ちょうせん',()=>{goal=30;exit.textContent='おわる';resume()}):action('もういちど',()=>start(step)),action('おへやへ',()=>leave(true)));
   actions.lastElementChild.focus({preventScroll:true});
  }
  function tick(now){
   frame=null;if(!live()){dispose();return}
   if(document.hidden||!wide.matches){previous=null;return}
   time+=previous===null?0:Math.min(100,Math.max(0,now-previous));previous=now;
   if(phase==='fall'){paint();if(time>=duration)catchLight()}
   else if(phase==='reaction'&&time>=(lane===target?(score%10===0?1050:goal===30?420:700):1300)){
    if(score===goal){finish();return}
    if(lane!==target){rescue=rescue||!step;game.dataset.mode='step';
     phase='fall';game.dataset.phase=phase;time=0;step=true;actions.firstElementChild.textContent='とびながら';paint();prompt();
    }else{
     if(rescue){step=rescue=false;game.dataset.mode='fly';actions.firstElementChild.textContent='ゆっくり'}
     next();
    }
   }
   schedule();
  }
  function schedule(){
   if(frame===null&&(phase==='reaction'||(phase==='fall'&&!step)))frame=requestAnimationFrame(tick);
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
   move(i);if(step)catchLight();
  }
  for(let i=0;i<3;i++){
   const b=btn('skyLane1411','',()=>choose(i)),drop=el('span','skyDrop1411');
   b.disabled=true;b.append(drop);lanes.push(b);drops.push(drop);sky.append(b);
  }
  sky.addEventListener('pointerdown',e=>{
   if(!live()||step||phase!=='fall'||!e.isPrimary)return;
   drag=e.pointerId;sky.setPointerCapture?.(drag);slide(e);
  });
  function slide(e){
   if(step||e.pointerId!==drag)return;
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
  foot.append(wish,actions);game.append(top,sky,foot);p.append(game);
  document.addEventListener('visibilitychange',sync);window.addEventListener('resize',sync);
  if(wide.addEventListener)wide.addEventListener('change',sync);else wide.addListener?.(sync);
  menu();
 }
 function begin(k,p){if(active||!p.isConnected||(k!=='play'&&careState513(s.careNeed513)[k]>=100))return;const stage=p.querySelector('.mity287Stage');if(!stage)return;const owner=s,plan=plans[k];const layer=el('section','careGame722');layer.setAttribute('aria-label',plan.title);const state={owner,k,layer,done:false};active=state;const header=el('div','careGameHead722');const title=el('strong','',plan.title);const cancel=btn('careCancel722','やめる',()=>{if(active===state&&s===owner)hmMityLife()});header.append(title,cancel);const play=el('div','carePlay722');const face=el('img','careFace722');const grown=typeof HMMityGrowth913!=='undefined'&&HMMityGrowth913.stage(careRead512(owner.care512))===2;const facePath=name=>grown?({feed:'assets/mity917qa2-feed.webp',play:'assets/mity917qa2-play.webp',wash:'assets/mity917qa2-wash.webp',sleep:'assets/mity917qa2-sleep.webp'}[k]||'assets/mity913-fairy.webp'):'assets/'+name;face.addEventListener('error',()=>{if(grown&&!face.src.endsWith('/mity913-fairy.webp'))face.src='assets/mity913-fairy.webp'});face.src=facePath(plan.face);face.alt=grown?'ようせいの ミティ':'ミティ';play.append(face);const hint=el('p','careHint722',plan.hint);hint.setAttribute('role','status');const footer=el('div','careFooter722');layer.append(header,play,hint,footer);stage.append(layer);const controls=p.querySelector('.sceneControls715');if(controls){controls.inert=true;controls.setAttribute('aria-hidden','true')}
 function valid(){return active===state&&owner===s&&layer.isConnected&&!state.done}
 function complete(){if(!valid())return;state.done=true;active=null;if(k==='play'&&careState513(s.careNeed513).play>=100)hmMityLife();else careAct512(k)}
 if(k==='wash'||k==='play'){let n=0;const places=[[18,32],[80,22],[73,74]];for(const [i,[x,y]] of places.entries()){const b=btn('careToken722 '+k,k==='wash'?'○':'★',()=>{if(!valid()||b.disabled)return;b.disabled=true;b.classList.add('caught722');n++;face.src=facePath(n===3?'mity-happy.webp':k==='wash'?'mity-wink.webp':n===1?'mity-happy.webp':'mity-excited.webp');play.dataset.progress727=String(n);hint.textContent=n===3?'ぜんぶ できたよ！':`あと ${3-n}つ！`;if(n===3)finish.disabled=false});b.setAttribute('aria-label',`${k==='wash'?'あわ':'おほしさま'} ${i+1}`);b.style.left=x+'%';b.style.top=y+'%';play.append(b)}const finish=btn('careFinish722','できた！',complete);finish.disabled=true;footer.append(finish)}else{let selected=false;const faceTap=btn('careFaceTap722','',()=>{if(selected)complete()});faceTap.setAttribute('aria-label',k==='feed'?'ミティに ごはんを あげる':'ミティを ねかせる');faceTap.disabled=true;play.append(faceTap);const item=btn('careItem722','',()=>{if(!valid()||selected)return;selected=true;item.disabled=true;item.classList.add('selected722');hint.textContent=k==='feed'?'ミティに ごはんを あげよう！':'ミティを ねかせて あげよう！';target.disabled=false;faceTap.disabled=false});const im=el('img','');im.src=plan.image;im.alt=k==='feed'?'ごはん':'ベッド';item.append(im,el('span','',k==='feed'?'ごはん':'ベッド'));const target=btn('careTarget722',plan.action,complete);target.disabled=true;footer.append(item,target);}
 }
 // A real spell is determined by existing EXP. Show it next to the battle rather than hiding it in details.
 const battle=hmAdventureRender;hmAdventureRender=function(...a){battle(...a);const p=app.querySelector('.battle718 .battle338art');if(!p||hmAdventureRun?.owner!==s)return;const xp=magicXP339(),spell=HMMagic340.spell(xp),next=HMMagic340.spells.find(x=>x.need>xp);const chip=el('div','spell722');chip.append(el('strong','','✧ '+spell.name),el('small','',next?`つぎまで ${next.need-xp} EXP`:'すべての まほうを おぼえたよ！'));const owner=s,run=hmAdventureRun;chip.append(btn('secondary','🔊 まほうの なまえ',()=>{if(owner===s&&run===hmAdventureRun&&chip.isConnected)speak(spell.name,'リボン')}));p.append(chip);p.dataset.spell722=String(HMMagic340.spells.indexOf(spell))};
 const cast=answer338;answer338=function(){const a=hmAdventureRun,hp=a?.simple338?.hp,spell=HMMagic340.spell(magicXP339());cast();if(!a||a.owner!==s||a!==hmAdventureRun||!(a.simple338?.hp<hp))return;const stage=app.querySelector('.battle718 .battle338art');if(!stage)return;const fx=el('div','spellBurst722 tier'+HMMagic340.spells.indexOf(spell));fx.setAttribute('aria-hidden','true');for(let i=0;i<7;i++){const star=el('i','',i%2?'✦':'✧');star.style.setProperty('--i',i);fx.append(star)}stage.append(fx);setTimeout(()=>fx.remove(),1000)};
 // Use visible count, not a separate points system. Existing first-attempt grading stays authoritative.
 const render=renderQ;renderQ=function(){render();const z=session,stage=app.querySelector('.practice712 .rehearsal712');if(!z||!stage)return;const lang=z.studyTab691==='lang'||schoolGroup416(`start('${z.k}')`)==='language';stage.dataset.magic722=lang?'words':'numbers';const badge=el('span','lessonBadge722');stage.querySelector('.rehearsalMeter712')?.append(badge);growth()};
 function growth(){const badge=app.querySelector('.lessonBadge722');if(!badge)return;const xp=magicXP339(),next=HMMagic340.spells.find(x=>x.need>xp);badge.textContent=next?`つぎの まほうまで ${next.need-xp} EXP`:'まほうを ぜんぶ おぼえたよ！'}
 const answerBase=answer;answer=function(...a){answerBase(...a);growth()};
})();
