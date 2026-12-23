// All members switch as one frame. The original page owns progress and saves.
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
 const chant='みんな、せーの！ ハートミネラル・プリズムチェンジ！';
 let active=null;
 function show(count,title,valid,next){
  if(active||!valid())return;
  const dialog=document.createElement('dialog');
  if(typeof dialog.showModal!=='function')return next();
  const owner=s;
  const live=()=>active===dialog&&dialog.isConnected&&owner===s&&valid();
  const make=(tag,cls,text='')=>Object.assign(document.createElement(tag),{className:cls,textContent:text});
  dialog.className='team1301';
  dialog.setAttribute('aria-label','プリズムチェンジ');
  const heading=make('h2','',title),stage=make('div','teamStage1301');
  const line=make('p','',count===1?'ハート・プリズムチェンジ！':chant);
  const button=make('button','','へんしん！');
  button.type='button';
  const group=members.slice(0,count);
  stage.style.setProperty('--n',count);
  stage.dataset.size=String(count);
  const ready=[];
  function portraits(magic){
   return group.map(([name,id,form,color])=>{
    const unit=make('div','teamMember1301'),img=make('img','');
    unit.style.setProperty('--jewel',color);
    img.alt='';
    ready.push(new Promise(resolve=>{
     img.onload=resolve;
     img.onerror=()=>{img.hidden=true;resolve()};
    }));
    img.src='assets/ch-'+id+(magic?(form?'-'+form:''):'-casual')+'.webp';
    unit.append(img,make('span','',name));
    return unit;
   });
  }
  const before=portraits(false),after=portraits(true);
  stage.replaceChildren(...before);
  dialog.append(heading,stage,line,button);
  document.body.append(dialog);
  active=dialog;
  let restoreMusic;
  let changed=false,loaded=false,requested=false,timer,timeout;
  const stop=()=>{if(typeof stopStoryVoice611==='function')stopStoryVoice611()};
  function close(proceed){
   if(active!==dialog)return;
   const ok=live();
   active=null;clearTimeout(timer);clearTimeout(timeout);
   if(dialog.open)dialog.close();
   dialog.remove();
   restoreMusic?.(ok&&proceed);
   if(ok)stop();
   if(ok&&proceed)next();
  }
  function transform(){
   if(changed)return;
   if(!live())return close(false);
   changed=true;
   clearTimeout(timer);clearTimeout(timeout);
   stage.replaceChildren(...after);
   dialog.classList.add('lit1301');
   button.textContent='つぎへ ›';
   if(restoreMusic)HMMusic.effect1304('25');
   else if(typeof HMAudio!=='undefined')HMAudio.play?.('transform');
  }
  dialog.addEventListener('cancel',e=>{e.preventDefault();close(true)});
  button.onclick=()=>{
   if(changed)return close(true);
   if(loaded)return transform();
   requested=true;button.textContent='まほうの じゅんび中…';
  };
  try{dialog.showModal()}catch{close(true);return}
  if(typeof HMMusic!=='undefined')restoreMusic=HMMusic.team1304?.(count);
  stop();
  if(s.storyAutoVoice611!==false&&s.voiceEnabled1107!==false&&typeof hmSpeakLines1015==='function'){
   hmSpeakLines1015([['リボン',line.textContent]]);
  }
  // A slow or missing image may appear later, never alongside the previous costume.
  timeout=setTimeout(transform,3500);
  Promise.all(ready).then(()=>{
   loaded=true;
   if(!live()||changed)return;
   if(requested)transform();else timer=setTimeout(transform,1500);
  });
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
