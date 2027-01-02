// Only awakened members perform their own call. The original page owns progress and saves.
(()=>{
 'use strict';
 const members=[
  ['リボン','ribbon','magic','#ff9bc7'],
  ['アクア','aqua','magic','#83e4ff'],
  ['フレア','flare','normal','#ff826c'],
  ['フローラ','flora','normal','#8ceab0'],
  ['ルーナ','luna','','#d4aeff'],
  ['ステラ','stella','','#ffe378']
 ];
 const size={pond:1,lantern:2,tree:3,dream:5,star:6};
 const events={
  c2e1:[0,2,'広場の みんなを 守ろう！'],
  c3e2:[6,3,'花時計の かげから みんなを 守ろう！'],
  c6e3:[4,6,'バラに からまった 光を ほどこう！'],
  c7e3:[1,6,'みんなの 光で 門を 支えよう！']
 };
 const art=['cg-transform743.webp','cg-aqua-transform1396.png','cg-flare-transform1469.png','cg-flora-transform1469.png','cg-luna-transform1469.png','cg-stella-transform1469.png'];
 const finale='cg-team1468.png';
 let active=null;
 function show(count,title,valid,next){
  if(active||!valid())return;
  const dialog=document.createElement('dialog');
  if(typeof dialog.showModal!=='function')return next();
  const owner=s,group=members.slice(0,count);
  const live=()=>active===dialog&&dialog.isConnected&&owner===s&&valid();
  const wide=globalThis.matchMedia?.('(orientation: landscape)');
  const paused=()=>document.hidden||wide?.matches===false;
  const make=(tag,cls,text='')=>Object.assign(document.createElement(tag),{className:cls,textContent:text});
  dialog.className='team1301';
  dialog.setAttribute('aria-label','プリズムチェンジ');
  const heading=make('h2','',title),stage=make('div','teamStage1301');
  const line=make('p',''),button=make('button','step1467','へんしん！'),skip=make('button','skip1467','スキップ');
  button.type=skip.type='button';
  const caption=t=>{if(typeof storyText419==='function')storyText419(heading,t);else heading.textContent=t};
  caption(title);
  dialog.append(heading,stage,line,button,skip);
  document.body.append(dialog);active=dialog;
  let restoreMusic,index=-1,timer,serial=0,resume=null;
  function stop(){if(typeof stopStoryVoice611==='function')stopStoryVoice611()}
  function reset(){
   serial++;clearTimeout(timer);resume=null;
  }
  function close(proceed){
   if(active!==dialog)return;
   const ok=live();
   reset();active=null;
   document.removeEventListener?.('visibilitychange',sync);
   wide?.removeEventListener?.('change',sync);
   if(dialog.open)dialog.close();
   dialog.remove();
   restoreMusic?.(ok&&proceed);
   if(ok)stop();
   if(ok&&proceed)next();
  }
  function sync(){
   if(!live())return close(false);
   if(!paused()&&resume){const fn=resume;resume=null;fn()}
  }
  function later(fn,delay){
   const token=serial;
   clearTimeout(timer);
   timer=setTimeout(()=>{
    if(serial!==token)return;
    if(!live())return close(false);
    if(paused()){resume=()=>later(fn,delay);return}
    fn();
   },delay);
  }
  function portrait(member,magic){
   const [name,id,form,color]=member,unit=make('div','teamMember1301'),img=make('img','');
   unit.style.setProperty('--jewel',color);
   img.alt=name;
   img.onerror=()=>{img.hidden=true};
   img.src=magic&&id!=='ribbon'&&id!=='aqua'?'assets/ch-'+id+'-item1470.png':'assets/ch-'+id+(magic?(form?'-'+form:''):'-casual')+'.webp';
   unit.append(img,make('span','',name));return unit;
  }
  function lineup(magic){
   stage.style.setProperty('--n',count);
   stage.replaceChildren(...group.map(member=>portrait(member,magic)));
  }
  function reveal(){
   if(restoreMusic)HMMusic.effect1304('25');
   else if(typeof HMAudio!=='undefined')HMAudio.play?.('transform');
  }
  function finish(){
   stage.dataset.phase='final';dialog.classList.add('lit1301');
   caption(title);line.textContent=count===1?'リボン、へんしん かんりょう！':'みんなの こころを ひとつに！';
   button.textContent='つぎへ ›';skip.hidden=true;
   lineup(true);reveal();
   if(count!==6)return;
   const image=make('img','teamCG1467');
   image.alt='ハートミネラル 6にん しゅうごう！';
   image.onload=()=>{
    if(!live()||index!==count)return;
    stage.replaceChildren(image);stage.style.setProperty('--n',1);
    dialog.classList.add('final1467');
   };
   image.src='assets/'+finale;
  }
  function step(){
   if(!live())return close(false);
   if(paused())return;
   if(index===count)return close(true);
   reset();stop();
   if(++index===count)return finish();
   const token=serial,[name,,,color]=group[index];
   const phrase=(index===0?'ハート':name)+'・プリズムチェンジ！';
   heading.textContent=name+'　'+(index+1)+' / '+count;
   line.textContent=phrase;button.textContent='つぎへ ›';
   stage.style.setProperty('--n',1);stage.style.setProperty('--jewel',color);
   stage.dataset.phase='solo';dialog.classList.add('solo1467');
   stage.replaceChildren(portrait(group[index],false));
   const image=make('img','teamCG1467');image.alt=name+'の へんしん';
   let shown=false;
   function play(loaded){
    if(shown||token!==serial)return;
    if(!live())return close(false);
    if(paused()){resume=()=>play(loaded);return}
    shown=true;resume=null;clearTimeout(timer);
    stage.replaceChildren(loaded?image:portrait(group[index],true));
    const done=()=>{if(token===serial)later(step,420)};
    later(step,2400);
    if(s.storyAutoVoice611!==false&&s.voiceEnabled1107!==false&&typeof hmSpeakLines1015==='function'){
     later(step,6500);
     if(!hmSpeakLines1015([[name,phrase]],done,{done}))later(step,2400);
    }
   }
   image.onload=()=>{if(token===serial&&!shown)later(()=>play(true),300)};
   image.onerror=()=>play(false);
   later(()=>play(false),2000);
   image.src='assets/'+art[index];
  }
  dialog.addEventListener('cancel',e=>{e.preventDefault();if(!paused())close(true)});
  button.onclick=step;skip.onclick=()=>{if(!paused())close(true)};
  try{dialog.showModal()}catch{close(true);return}
  document.addEventListener?.('visibilitychange',sync);
  wide?.addEventListener?.('change',sync);
  if(typeof HMMusic!=='undefined')restoreMusic=HMMusic.team1304?.(count);
  stop();line.textContent='プリズムチェンジ！';
  stage.dataset.size=String(count);lineup(false);later(step,1300);
 }
 function story(ep,index,valid,next){
  const event=events[ep.id];
  if(!event||event[0]!==index)return next();
  show(event[1],event[2],valid,next);
 }
 window.HMTeam1301=Object.freeze({story,size:Object.freeze(size)});
 const advance=hmNext;
 hmNext=function(d){
  const run=hmRun;
  if(d!==1||run?.owner!==s||!events[run.id])return advance.call(this,d);
  const i=run.line;
  return story(run,i,()=>hmRun===run&&run.line===i,()=>advance(1));
 };
 // Story quests begin only from the end-of-episode button. Never replay on a
 // spell, a rescue step, a training battle, or a restored in-progress fight.
 const quests={c1e4:2,c2e4:3,c3e4:4,c4e4:5,c5e4:6,c6e4:6,c7e4:6};
 function quest(title,next){
  const p=hmRun,count=quests[p?.id];
  if(!count)return next();
  if(p.owner!==s)return;
  const i=p.line;
  return show(count,title,()=>hmRun===p&&p.line===i,next);
 }
 const battle=hmBattleStart,rescue=hmRescueStart;
 hmBattleStart=function(back){
  if(!back)return battle(back);
  return quest('黒い もやに 光を とどけよう！',()=>battle(back));
 };
 hmRescueStart=function(){
  return quest('かげの 中の 声を たすけよう！',rescue);
 };
 const choose=hmAdventureChoose;
 hmAdventureChoose=function(friend){
  const a=hmAdventureRun;
  if(a?.owner!==s||a.run.phase!=='choose')return;
  const count=size[a.run.id];
  if(!count||!HMLife.available(hmState(),friend))return choose(friend);
  show(count,HMAdventure.find(a.run.id).title+'　かげが あらわれた！',
   ()=>hmAdventureRun===a&&a.run.phase==='choose',()=>choose(friend));
 };
})();
