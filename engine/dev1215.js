/* dev1215: a story-led adventure route, preserving all existing completion and save handlers. */
(()=>{
 const make=(tag,cls='',text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
 const button=(text,fn,cls='')=>Object.assign(make('button',cls,text),{type:'button',onclick:fn});
 const episodes=HMCore.episodes;
 const index=id=>episodes.findIndex(e=>e.id===id);
 const nextEpisode=id=>episodes[index(id)+1];
 const pendingBefore=(n,id)=>HMAdventureData.find(d=>HMAdventure.available(n,d.id)&&!n.adventure.cleared.includes(d.id)&&(id==null||index(d.unlock)<index(id)));
 function enterAdventure(id){
  // A saved, matching run must resume instead of resetting the battle or its reward state.
  if(s.hmAdventure685?.run?.id===id&&typeof resume684==='function'){
   resume684();if(hmAdventureRun?.owner===s&&hmAdventureRun.run.id===id)return;
  }
  return hmAdventureStart(id);
 }
 // dev1216: resume buttons on every entry point share the same gate.
 const pendingResume=id=>{const n=hmState();return index(id)>=0&&HMCore.unlocked(n,id)&&!n.completed.includes(id)?pendingBefore(n,id):null};
 window.hmStoryResumeGate1216=id=>{const d=pendingResume(id);if(!d)return false;enterAdventure(d.id);return true};
 const labelResume=b=>{if(b&&pendingResume(s.hmStoryResume971?.id))b.textContent='まほうの おはなしの つづき'};
 const title=hmTitle293;hmTitle293=function(...args){const ret=title.apply(this,args);labelResume(app.querySelector('.title293 .resumeStory971'));return ret};
 // The first title may already exist when part1309 finishes loading.
 window.hmAttachExtraResume1355?.();
 labelResume(app.querySelector('.title293 .resumeStory971'));
 const start=hmStart;
 hmStart=function(id,...args){const n=hmState();if(index(id)<0||!HMCore.unlocked(n,id))return;
  const d=pendingBefore(n,id);if(d&&!n.completed.includes(id))return enterAdventure(d.id);
  if(window.hmResumeStoryCheckpoint1216?.(id))return;
  return start.call(this,id,...args);
 };
 const routeAfter=(id,n=hmState(),fromStory=false)=>{
  if(fromStory){
   const adventure=HMAdventureData.find(d=>d.unlock===id&&HMAdventure.available(n,d.id));
   if(adventure)return {title:adventure.title,label:'まほうの ぼうけんへ',run:()=>enterAdventure(adventure.id)};
  }
  const ep=nextEpisode(id),pending=pendingBefore(n,ep?.id);
  if(pending)return {title:pending.title,label:'まほうの ぼうけんへ',run:()=>enterAdventure(pending.id)};
  if(ep&&HMCore.unlocked(n,ep.id))return {title:ep.title,label:'つぎの おはなしへ',run:()=>{if(!window.hmResumeStoryCheckpoint1216?.(ep.id))hmStart(ep.id)}};
  return {title:'ものがたり',label:'おはなしの もくじへ',run:()=>hmChapters()};
 };
 const journey=hmJourney330;
 hmJourney330=function(n=hmState()){const ep=episodes.find(e=>!n.completed.includes(e.id)&&HMCore.unlocked(n,e.id)),d=pendingBefore(n,ep?.id);if(d)return {title:d.title,desc:HMStory382[d.id]?.[1]||'ものがたりの つづきだよ。',route:`hmStoryAdventure1215('${d.id}')`,label:'まほうで たすける'};return journey(n)};
 window.hmStoryAdventure1215=enterAdventure;
 const chapters=hmChapters;
 hmChapters=function(...args){const ret=chapters.apply(this,args),n=hmState(),p=app.querySelector('.heartStory766');if(!p)return ret;
  const side=p.querySelector('.storySide734');
  if(typeof HMCurtain1430!=='undefined')HMCurtain1430.shelf(side,n);

  for(const b of p.querySelectorAll('button[onclick^="hmStart("]')){const id=b.getAttribute('onclick')?.match(/'([^']+)'/)?.[1];if(id&&!n.completed.includes(id)&&pendingBefore(n,id))b.disabled=true}
  for(const b of p.querySelectorAll('button.linked330')){const id=b.getAttribute('onclick')?.match(/'([^']+)'/)?.[1],d=HMAdventure.find(id);if(!d)continue;
   b.removeAttribute('onclick');b.onclick=()=>enterAdventure(id);b.disabled=!HMAdventure.available(n,id)||!!pendingBefore(n,d.unlock);
   const saved=window.hmSavedAdventure1299?.()===id;const label=saved?'（つづき）':n.adventure.cleared.includes(id)?'（クリア）':'（まほうの おはなし）';b.textContent='✧ '+d.title+' '+label;
  }
  // The existing resume button must not bypass an unresolved adventure via a stale story checkpoint.
  labelResume(p.querySelector('.resumeStory972'));

  return ret;
 };
 // The old directory is no longer constructed, even as a transient screen.
 hmAdventureHub=function(){if(!window.hmPauseAdventure1216())return false;hmAdventureRun=null;hmAdventureEffect='';return hmChapters()};
 // Adapt the terminal frame without reconstructing or replacing any mission, quiz, branch, or save buttons.
 function inlineQuestion(run,ep){
  const dialog=app.querySelector('.story285 .hmDialog'),controls=dialog?.querySelector('.story285Controls');
  if(!controls)return;
  const grade=s.grade;
  const variant=typeof HMGrade1434!=='undefined'&&HMGrade1434.inline(ep,grade);
  const {at,options,correct,hint}=variant||ep.quiz;
  let solved=false;
  function say(text){if(live()&&s.voiceEnabled1107!==false)speak(HMGrade1434.voice(text),'レイディ先生')}
  const live=()=>hmRun===run&&run.owner===s&&run.line===at&&controls.isConnected;
  dialog.classList.add('quiz1309');
  const read=(el,text)=>{if(el&&typeof HMQuizRuby1392==='function')storyText419(el,text,HMQuizRuby1392)};
  const prompt=dialog.querySelector(':scope > p');
  if(variant){
   prompt.classList.add('kanjiAnswer1392');
   prompt.textContent=variant.text;
  }else read(prompt,ep.lines[at][1]);
  const status=make('p','quizHint1390');status.setAttribute('role','status');
  const back=button('‹ もどる',()=>{if(live())hmNext(-1)});back.disabled=!at;
  controls.replaceChildren(back);
  options.forEach((label,i)=>{const choice=button(label,()=>{
   if(!live())return;
   if(!variant){
    if(i!==correct){status.textContent=hint;read(status,hint);return}
    run.answered=true;hmNext(1);return;
   }
   if(s.grade!==grade)return hmRender();
   if(solved)return;
   solved=i===correct;
   status.textContent=solved?'せいかい！ '+variant.why:hint;
   if(s.storyAutoVoice611!==false)say(status.textContent);
   if(!solved)return;
   const next=button('つぎへ ›',()=>{
    if(!live()||!solved)return;
    if(s.grade!==grade)return hmRender();
    solved=false;run.answered=true;hmNext(1);
   });
   controls.replaceChildren(back,button('よみあげ',()=>say(status.textContent)),next);
   next.focus({preventScroll:true});
  });
   if(variant||ep.quiz.hideChoiceReading)choice.classList.add('kanjiAnswer1392');
   else read(choice,label);
   controls.append(choice);
  });
  if(variant){
   status.classList.add('kanjiAnswer1392');
   controls.append(button('よみあげ',()=>say(status.textContent||variant.text)));
  }
  controls.before(status);
  if(at){
   const review=make('details');review.append(make('summary','','ここまでの おはなしを 見返す'));
   for(const [speaker,text] of ep.lines.slice(0,at))review.append(make('p','',speaker+'　'+text));
   dialog.append(review);
  }
 }
 const renderStory=hmRender;
 hmRender=function(...args){const ret=renderStory.apply(this,args),r=hmRun,e=episodes.find(x=>x.id===r?.id);
  if(r?.owner!==s||!e)return ret;
  if(r.line<e.lines.length){
   if(e.quiz&&r.line===e.quiz.at)inlineQuestion(r,e);
   return ret;
  }
  const p=app.querySelector('.story285'),frame=p?.querySelector('.story285Frame'),art=frame?.querySelector(':scope > .hmScene,:scope > .hmCG259'),choices=frame?.querySelector('.story285Choices');
  if(!p||!frame||!art||!choices)return ret; // The special c5e4 branch already has its own scenic UI.
  p.classList.add('storyEnd1215');
  const head=p.querySelector('.missionTop740')||make('header','missionTop740');head.classList.add('storyEndHead1215');
  const title=p.querySelector('h2'),meter=p.querySelector('.story285Meter'),top=p.querySelector('.top807')||button('⌂ トップへ',()=>{stopStoryVoice611();home()},'top807');top.classList.remove('topStandalone807');
  head.replaceChildren(button('‹ もくじ',()=>hmChapters()),title||make('h2','',e.title),top);if(meter)head.append(meter);p.prepend(head);
  frame.style.setProperty('--end-bg1215',e.illustration?.(r.line,true).background??`url('${new URL(HMAssets.scene(e.scene),document.baseURI).href}')`);
  if(art.matches('.hmScene:not(.cgScene749)'))art.style.backgroundImage='none';
  for(const b of p.querySelectorAll(':scope > button[onclick="hmChapters()"]'))b.remove();
  const finish=choices.querySelector('button[onclick="hmFinish()"]');if(finish)finish.textContent='おはなしを おえる';
  // Keep any warning/retry that was installed by the checkpoint and transaction wrappers.
  window.scrollTo(0,0);return ret;
 };
 const finishStory=hmFinish;
 hmFinish=function(...args){const old=hmRun,owner=s;const ret=finishStory.apply(this,args);if(ret===false||old?.owner!==owner||s!==owner||hmRun||!hmState().completed.includes(old.id))return ret;
  const p=app.querySelector('.storyClear775'),next=p?.querySelector('.clearNext775');if(next){const route=routeAfter(old.id,hmState(),true);next.textContent=route.label+' ›';next.onclick=()=>{if(s===owner&&p.isConnected)route.run()};const label=next.nextElementSibling;if(label?.tagName==='SMALL')label.textContent=route.title}
  if(old.id==='c7e5'&&typeof HMCurtain1430!=='undefined')HMCurtain1430.complete(p,hmState());return ret;
 };
 // The pause and return callbacks still use the checkpoint-aware hub wrapper.
 const renderAdventure=hmAdventureRender;
 hmAdventureRender=function(...args){const ret=renderAdventure.apply(this,args),a=hmAdventureRun,p=app.querySelector('.hmPanel'),d=HMAdventure.find(a?.run?.id);if(a?.owner!==s||!p||!d)return ret;
  p.classList.add('storyAdventure1215');const scene=a.run.phase==='done'&&['pond','dream','star'].includes(d.id)?d.id+'After':d.scene;
  p.style.setProperty('--adventure-bg1215',`url('${new URL(HMAssets.scene(scene),document.baseURI).href}')`);
  if(a.run.phase==='done'){
   const finish=p.querySelector('button[onclick="hmAdventureFinish()"]');if(finish)finish.textContent='つぎの おはなしへ ›';
   // Do not permit abandoning a completed, unsaved run from the victory page; finishing remains the transaction.
   for(const b of p.querySelectorAll('button[onclick="hmAdventureHub()"]'))b.remove();
  }
  return ret;
 };
 const finishAdventure=hmAdventureFinish;
 hmAdventureFinish=function(...args){const old=hmAdventureRun,owner=s,d=HMAdventure.find(old?.run?.id);const ret=finishAdventure.apply(this,args);
  if(ret===false||old?.owner!==owner||!d||s!==owner||hmAdventureRun||!hmState().adventure.cleared.includes(d.id))return ret;
  const p=app.querySelector('.adventureFinish777');if(!p)return ret;p.classList.add('storyAdventure1215');p.style.setProperty('--adventure-bg1215',`url('${new URL(HMAssets.scene(['pond','dream','star'].includes(d.id)?d.id+'After':d.scene),document.baseURI).href}')`);
  const ending=typeof HMPart1309!=='undefined'&&HMPart1309.shadows?.[d.id]?.ending;
  const nav=p.querySelector('.resultNav777'),ownerPanel=p,route=routeAfter(d.unlock);
  if(ending&&nav)nav.before(make('p','spiritEnding',ending));
  if(nav){nav.replaceChildren(button(route.label+' ›',()=>{if(s===owner&&ownerPanel.isConnected)route.run()},'artButton776'),make('p','nextEpisode1215',route.title),button('おはなしの もくじへ',()=>hmChapters()))}
  for(const b of p.querySelectorAll('button[onclick="hmAdventureHub()"]'))b.remove();
  const banner=p.querySelector('.finished979 p');if(banner)banner.textContent=banner.textContent.replace('おもいでを のこしたよ。','おはなしを すすめられるよ。');
  // Do not discard the actual reward or clear flags. The old duplicate journey card is presentation only.
  p.querySelectorAll('.result777 .journey330').forEach(n=>n.remove());return ret;
 };
})();
