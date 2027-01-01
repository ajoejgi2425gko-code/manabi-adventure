/* dev1275: explicit CG load failure fallback and chapter story audit. */
(()=>{'use strict';
const beats=[
 ['リボン','水路の中を、光が逆さに流れてる。あっ、黒いバラのつるが、こっちに伸びてくる！'],
 ['ミティ','ピンクの光を追ってるんだ！　リボン、この石を受け取って！'],
 ['ミティ','ぼくが持ってきたピンクの魔法石だよ。ほら、今は色もない。光はきみの中にあるから。'],
 ['リボン','わたしの手に近づけると、少しずつ色が戻ってく……。でも、こんな小さな光で、どうやって？'],
 ['ミティ','石を握って。きみがぼくに手を伸ばしたとき、光はさっきよりずっと強くなったんだ。'],
 ['リボン','でも、もしわたしが失敗したら、残った光まで取られちゃう。'],
 ['ミティ','だったら、ぼくがきみを守る。……ねえ、リボン。きみは、どうしたい？'],
 ['リボン','怖いけど……みんなを守りたい！'],
 ['ミティ','魔法石を胸に当てて、「ハート・プリズムチェンジ！」って言うの！'],
 ['リボン','ピンクの魔法石よ、心に光を！'],
 ['リボン','ハート・プリズムチェンジ！'],
 ['リボン','これが……わたしの魔法……！'],
 ['ミティ','石に色が戻った！　リボン、杖を握って！'],
 ['リボン','みんなの心を結ぶ、愛と勇気の魔法！ 魔法少女リボン！'],
 ['リボン','今度はわたしが、みんなを守る番だよ！']
];
const spellIndex=beats.findIndex(([who,t])=>who==='リボン'&&t==='ハート・プリズムチェンジ！');
if(typeof hmNext==='function'){
 const advance=hmNext;
 hmNext=function(d){
  const run=hmRun;
  if(run?.owner!==s||run.id!=='c1e2')return advance.call(this,d);
  if(d===-1&&run.line===2){
   run.line=1;
   delete run.transformed1294;
   start(run,{beat:beats.length-1,choice:run.lastChoice1333==='together'?'together':'protect'});
   return;
  }
  if(d!==1||run.line!==1)return advance.call(this,d);
  delete run.transformed1294;
  start(run);
 };
 window.hmResumeTransform1295=(run,state)=>{
  const {beat,choice}=state;
  if(!Number.isInteger(beat)||beat<0||beat>=beats.length)return false;
  if(choice!==null&&choice!=='protect'&&choice!=='together')return false;
  if((beat<7&&choice!==null)||(beat>7&&choice===null))return false;
  start(run,state);return true;
 };
 function start(run,state){
  scene(false,done=>{
   if(run.owner!==s||hmRun!==run)return;
   delete run.transform1295;
   if(done){run.transformed1294=true;advance(1)}else hmRender();
  },state,run);
 }
}
function scene(replay,resume,state,run){
 const owner=s;hmPage('','');const panel=app.querySelector('.hmPanel');if(!panel)return;
 panel.className='hmPanel story285 story707 story719 transform1271';panel.style.backgroundImage="url('assets/bg-garden-before1241.webp')";
 panel.style.setProperty?.('background','url("assets/bg-garden-before1241.webp") center / cover no-repeat','important');panel.replaceChildren();
 const node=(tag,cls)=>{const el=document.createElement(tag);el.className=cls;return el};
 const frame=node('div','story285Frame viewFrame1107'),stage=node('div','hmScene portrait707 viewArt1107');
 frame.style.backgroundImage=panel.style.backgroundImage;
 const head=node('div','storyHead707'),title=node('h2',''),meter=node('div','story285Meter');
 const count=node('span',''),progress=node('progress','');progress.max=beats.length;meter.append(count,progress);
 const write=(el,t)=>{if(typeof storyText419==='function')storyText419(el,t);else el.textContent=t};
 write(title,'色をなくした庭');
 const top=node('button','storyHome707 top807');top.type='button';top.textContent='⌂ トップへ';
 top.onclick=()=>{if(live()&&!blocked()){stop();home()}};
 const exit=node('button','');exit.type='button';exit.textContent=replay?'‹ アルバム':'‹ もくじ';
 exit.onclick=()=>{if(live()&&!blocked()){stop();if(replay)back();else hmChapters()}};
 head.append(exit,title,meter,top);
 const tools=node('span','storyTools1432'),flow=node('button','flow1430');flow.type='button';tools.append(flow);
 let auto=false,epoch=0,pause,previewed=false,reading=false;
 function setAuto(value){
  auto=value;flow.textContent=value?'Ⅱ AUTO':'▶ AUTO';flow.setAttribute('aria-pressed',String(value));
 }
 function silence(){
  epoch++;if(pause!=null)clearTimeout(pause);reading=false;
  if(typeof stopStoryVoice611==='function')stopStoryVoice611();
 }
 function stop(){setAuto(false);silence();stopWait()}
 const textAt=()=>i===7&&choice==='together'?'ミティと一緒なら、わたしも前に進める！':beats[i][1];
 function read(){
  if(!live()||blocked()||wait||dialog.hidden||typeof hmSpeakLines1015!=='function')return;
  silence();
  const token=epoch;
  const fail=()=>{if(token===epoch){reading=false;setAuto(false)}};
  const done=()=>{
   if(token!==epoch)return;
   reading=false;
   if(!auto)return;
   pause=setTimeout(()=>{
    if(token!==epoch||!auto)return;
    if(!live()||blocked()||dialog.hidden||wait||flow.hidden||dialog.querySelector?.('.storySaveRetry976')||line.scrollHeight>line.clientHeight+2){setAuto(false);return}
    controls.children[controls.children.length-1].click();
   },850);
  };
  reading=true;
  if(!hmSpeakLines1015([[beats[i][0],textAt()]],fail,{done}))fail();
 }
 flow.onclick=()=>{if(!live()||blocked()||flow.hidden)return;setAuto(!auto);if(auto&&!reading)read()};
 tools.addEventListener('click',e=>{if(e.target!==flow){setAuto(false);silence()}},true);
 if(typeof storyVoiceRow611==='function'){
  const voice=storyVoiceRow611(read);head.append(voice);compactStoryVoice707(head);
  voice.addEventListener('click',()=>{flow.hidden=i===beats.length-1||i===7&&choice===null||!!wait||s.storyAutoVoice611===false||s.voiceEnabled1107===false;if(s.storyAutoVoice611===false){setAuto(false);silence()}});
 }
 setAuto(false);
 const portrait=document.createElement('img');portrait.src='assets/ch-ribbon-casual.webp';portrait.alt='リボン（変身前）';
 const dialog=document.createElement('div');dialog.className='hmDialog introDialog740 dialog759 viewDialog1107';dialog.setAttribute('role','group');dialog.setAttribute('aria-label','リボンの初変身');const who=node('strong','story285Name dialogName759');const line=document.createElement('p');line.setAttribute('aria-live','polite');const controls=document.createElement('div');controls.className='story285Controls dialogControls759 transformControls1271';
 const button=(label,fn)=>{const el=document.createElement('button');el.type='button';write(el,label);el.addEventListener('click',()=>{if(live()&&!blocked()&&!el.disabled&&el.parentNode===controls)fn()});return el};
 let i=state?.beat??0,choice=state?.choice??null,cgShown=false;
 const cg=new Image();let cgFailed=false;cg.src='assets/cg-transform743.webp';cg.alt='リボンの初変身CG';cg.className='transformCG743';
 const back=()=>{if(owner!==s)return;if(resume)return resume(false);if(replay&&typeof hmDiary==='function')hmDiary();else if(typeof home==='function')home()};
 const wide=globalThis.matchMedia?.('(orientation: landscape)');
 const blocked=()=>document.hidden||wide?.matches===false;
 const live=()=>owner===s&&app.contains(panel)&&(!run||run===hmRun);
 let wait=null;
 function stopWait(){
  if(!wait)return;
  clearTimeout(wait.timer);
  document.removeEventListener?.('visibilitychange',wait.sync);
  if(wide?.removeEventListener)wide.removeEventListener('change',wait.sync);
  else wide?.removeListener?.(wait.sync);
  wait=null;
 }
 function startWait(){
  if(wait)return;
  const job=wait={left:3000,start:null,timer:null,sync};
  function sync(){
   if(job!==wait)return;
   if(!live()||i!==spellIndex){stopWait();return}
   const now=globalThis.performance?.now()??Date.now();
   if(blocked()){
    if(job.start!==null){
     job.left=Math.max(0,job.left-Math.max(0,now-job.start));
     clearTimeout(job.timer);job.start=null;
    }
    return;
   }
   if(cgFailed||(cg.complete&&cg.naturalWidth>0)){render(true);return}
   if(job.start!==null)return;
   job.start=now;
   job.timer=setTimeout(()=>{
    if(job!==wait||job.start===null)return;
    if(!live()){stopWait();return}
    if(blocked()){sync();return}
    cgFailed=!(cg.complete&&cg.naturalWidth>0);render(true);
   },job.left);
  }
  document.addEventListener?.('visibilitychange',sync);
  if(wide?.addEventListener)wide.addEventListener('change',sync);
  else wide?.addListener?.(sync);
  sync();
 }
 let musicBeat=-1;
 function render(artOnly=false){if(!live()){stopWait();return}
  if(typeof HMMusic!=='undefined'&&HMMusic.trial1304?.()&&musicBeat!==i){
   musicBeat=i;
   HMMusic.start(i>=spellIndex-1?'prism':'story');
   HMMusic.stopEffect1304();
   if(i===2)HMMusic.effect1304('01');
   if(i===spellIndex)HMMusic.effect1304('25');
  }
  if(run&&!artOnly){
   dialog.querySelector?.('.storySaveRetry976')?.remove();
   run.lastChoice1333=choice;
   run.transform1295={beat:i,choice};
   window.hmSaveTransform1295?.(run,run.transform1295);
  }
  if(!artOnly){silence();previewed=false;who.textContent=beats[i][0];write(line,textAt());}
  const waiting=i===spellIndex&&(blocked()||(!cgFailed&&!(cg.complete&&cg.naturalWidth>0)));
  if(waiting)startWait();else stopWait();
  if(i===spellIndex&&!waiting){
   portrait.src='assets/ch-ribbon-magic.webp';portrait.alt='魔法少女リボン';
   if(!cgFailed&&cg.complete&&cg.naturalWidth>0){
    if(portrait.parentNode===stage)portrait.replaceWith(cg);
    else if(cg.parentNode!==stage)stage.append(cg);
    if(!cgShown){cgShown=true;if(!replay&&typeof cgUnlock710==='function')cgUnlock710('cg-transform743.webp',owner)}
    panel.classList.add('transformArt743');
   }else{
    if(cg.parentNode===stage)cg.replaceWith(portrait);
    else if(portrait.parentNode!==stage)stage.append(portrait);
    panel.classList.remove('transformArt743');
   }
   panel.classList.add('magicDone742');
  }else{
   portrait.src=i>spellIndex?'assets/ch-ribbon-magic.webp':'assets/ch-ribbon-casual.webp';portrait.alt=i>spellIndex?'魔法少女リボン':'リボン（変身前）';
   if(cg.parentNode===stage)cg.replaceWith(portrait);
   else if(portrait.parentNode!==stage)stage.append(portrait);
   panel.classList.toggle('magicDone742',i>spellIndex);panel.classList.remove('transformArt743');
  }
  controls.replaceChildren();controls.setAttribute('aria-label','場面 '+(i+1)+' / '+beats.length);
  controls.append(button('‹ もどる',()=>{stop();if(i===0){back();return;}i--;if(i<=7)choice=null;render()}));
  const choiceOpen=i===7&&choice===null;
  if(!choiceOpen)controls.append(button('よみあげ',read));
  if(choiceOpen){controls.append(button('みんなを守りたい',()=>{choice='protect';render()}),button('ミティと一緒なら',()=>{choice='together';render()}));}
  else controls.append(button(i===beats.length-1?(replay?'アルバムへ':'つぎへ'):'つぎへ',()=>{if(owner!==s)return;if(i===beats.length-1){stop();if(resume)return resume(true);if(replay&&typeof hmDiary==='function')hmDiary();else if(typeof hmIntro302==='function')hmIntro302();else back();return;}i++;if(i===spellIndex&&!replay&&!(typeof HMMusic!=='undefined'&&HMMusic.trial1304?.())&&typeof HMAudio!=='undefined'&&typeof HMAudio.play==='function')HMAudio.play('transform');render()}));
  if(waiting){
   controls.children[1].disabled=true;
   const next=controls.children[controls.children.length-1];next.disabled=true;next.textContent='まほうの じゅんび中…';
  }
  flow.hidden=waiting||choiceOpen||i===beats.length-1||s.voiceEnabled1107===false||s.storyAutoVoice611===false;
  if(!waiting&&flow.hidden)setAuto(false);
  count.textContent='おはなし '+(i+1)+' / '+beats.length;progress.value=i+1;
  const full=i===spellIndex&&cg.parentNode===stage&&!waiting;
  stage.classList.toggle('portrait707',!full);
  stage.classList.toggle('cgScene749',full);
  frame.classList.toggle('cgFrame749',full);
  const speak=()=>{if(s.storyAutoVoice611!==false&&s.voiceEnabled1107!==false)read()};
  tools.viewPicture=null;
  if(full&&typeof HMCurtain1430!=='undefined'){
   tools.viewPicture=()=>HMCurtain1430.previewArt(panel,cg.src,false,()=>live()&&i===spellIndex,speak);
   if(!previewed){previewed=true;silence();tools.viewPicture();return}
  }
  if(!waiting&&(!artOnly||!previewed))speak();
 }
 cg.addEventListener('load',()=>{cgFailed=false;if(i!==spellIndex||!live())return;if(blocked())startWait();else render(true)});
 cg.addEventListener('error',()=>{cgFailed=true;if(i===spellIndex&&!blocked())render(true)});
 dialog.append(tools,who,line,controls);stage.append(portrait);frame.append(head,stage,dialog);panel.append(frame);if(typeof HMMusic!=='undefined')HMMusic.start('story');render();
}
if(typeof firstMagic373==='function'&&typeof replayMagic374==='function'){
 firstMagic373=()=>scene(false);replayMagic374=()=>scene(true);
 window.HMFirstTransform1271=Object.freeze({integrated:true,revision:1295,beatCount:beats.length,asset:'assets/cg-transform743.webp',saveWrites:'story-checkpoint'});
}else window.HMFirstTransform1271=Object.freeze({integrated:false,reason:'intro entrypoints unavailable'});
})();
