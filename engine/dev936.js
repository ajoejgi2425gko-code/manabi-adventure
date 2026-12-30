/* dev937-qa1: actual room wall is .finishWall643.
   CSS handles panel layout directly; no full-DOM background scan or observer needed.
   No changes to the saved wall ID, ownership, floor or furniture. */

/* dev969: optional manual save in the existing home menu. */
(()=>{
 const base=home;
 home=function(...args){
  const ret=base.apply(this,args),p=app.querySelector('.sceneHome714 .homeExtraBody728');
  if(!p||p.querySelector('[data-save969]'))return ret;
  const b=document.createElement('button');b.type='button';b.dataset.save969='';b.className='secondary';b.textContent='セーブ';b.onclick=()=>hmSaveMenu969();p.append(b);
  return ret;
 };
})();

if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>{if(app.querySelector('.sceneHome714'))hmTitle293()},{once:true});
else if(app.querySelector('.sceneHome714'))hmTitle293();

/* dev972: checkpoint dialogue and branch result, without granting rewards or changing episode IDs. */
(()=>{
 function anchor1257(e,i){
  if(i===e.lines.length)return 'end';
  const key=JSON.stringify(e.lines[i]);
  const occurrence=e.lines.slice(0,i).filter(l=>JSON.stringify(l)===key).length;
  return JSON.stringify([key,occurrence]);
 }
 function checkpoint971(){
  let c=s.hmStoryResume971;
  const e=HMCore.episodes.find(x=>x.id===c?.id);
  if(!e||!Number.isInteger(c.line)||c.line<0)return null;
  if(c.anchor1257==='end')c={...c,line:e.lines.length};
  else if(typeof c.anchor1257==='string'){
   const pos=e.lines.findIndex((_,i)=>anchor1257(e,i)===c.anchor1257);
   if(pos>=0)c={...c,line:pos};
  }else if(c.line<e.lines.length&&[0,1].includes(c.choice)){
   // Before dev1255 a non-null choice was written only at the episode boundary.
   const added={c1e2:4,c2e1:4,c3e1:4,c4e1:3,c5e5:5,c6e1:4,c7e3:4};
   if(c.line===e.lines.length-added[e.id])c={...c,line:e.lines.length};
  }
  if(!e||!Number.isInteger(c.line)||c.line<0||c.line>e.lines.length||!HMCore.unlocked(hmState(),e.id)||hmState().completed.includes(e.id))return null;
  if(e.quiz&&c.line===e.lines.length)c={...c,line:c.answered===true?e.lines.length-1:e.quiz.at,choice:null};
  if(e.quiz&&c.line>e.quiz.at&&c.answered!==true)return null;
  if(!e.quiz&&c.line===e.lines.length&&c.choice!=null&&(!Number.isInteger(c.choice)||!e.choices[c.choice]))return null;
  return c;
 }
 function resume971(){const c=checkpoint971();if(!c||profileBlocked971)return false;
  // The title and chapter-list resume actions must obey the same adventure gate as hmStart.
  if(window.hmStoryResumeGate1216?.(c.id))return true;
  hmRun={owner:s,id:c.id,line:c.line,choice:c.choice??null,branchDone780:c.branchDone780===true};
  if(c.answered===true)hmRun.answered=true;
  if(c.id==='c1e2'){
   if(c.transformed1294===true&&c.line>=2){
    hmRun.transformed1294=true;
    hmRun.lastChoice1333=c.lastChoice1333==='together'?'together':'protect';
   }
   else if(c.line===1&&c.transform1295&&window.hmResumeTransform1295?.(hmRun,c.transform1295))return true;
  }
  hmRender();return true}
 window.hmResumeStoryCheckpoint1216=id=>checkpoint971()?.id===id&&resume971();
 const render=hmRender;hmRender=function(...args){
  const result=render.apply(this,args),p=hmRun,e=HMCore.episodes.find(x=>x.id===p?.id);
  if(p?.owner!==s||!e||hmState().completed.includes(e.id))return result;
  const dialogue=p.line<e.lines.length&&app.querySelector('.story285 .hmDialog');
  const branch=p.line===e.lines.length&&app.querySelector('.branch780,.mission298,.story285Choices,button[onclick^="hmChoose("],button[onclick="hmFinish()"],button[onclick="hmGarden(true)"],button[onclick="hmBattleStart(true)"],button[onclick="hmRescueStart()"]');
  if(!dialogue&&!branch)return result;
  persistPosition(p,e,dialogue);
  return result;
 };
 window.hmSaveTransform1295=(p,transform)=>{
  if(p!==hmRun||p.owner!==s||p.id!=='c1e2'||p.line!==1||hmState().completed.includes(p.id))return;
  persistPosition(p,HMCore.episodes.find(e=>e.id===p.id),true,transform);
 };
 function persistPosition(p,e,dialogue,transform){
  const next={id:p.id,line:p.line,anchor1257:anchor1257(e,p.line),choice:dialogue?null:p.choice??null,branchDone780:!dialogue&&p.branchDone780===true};
  if(e.quiz&&p.answered)next.answered=true;
  if(transform)next.transform1295=transform;
  if(p.id==='c1e2'&&p.transformed1294){next.transformed1294=true;next.lastChoice1333=p.lastChoice1333}
  const old=s.hmStoryResume971;if(old?.id===next.id&&old.line===next.line&&old.anchor1257===next.anchor1257&&(old.choice??null)===next.choice&&!!old.branchDone780===next.branchDone780&&
    old.transformed1294===next.transformed1294&&old.transform1295?.beat===transform?.beat&&old.transform1295?.choice===transform?.choice)return;
  // dev976: an unsaved story position must be visible and retryable without repeating dialogue or rewards.
  const owner=s, panel=app.querySelector('.hmPanel'), notice=document.getElementById('notice');
  const current=()=>owner===s&&hmRun===p&&(!transform||p.transform1295===transform)&&panel?.isConnected&&p.id===next.id&&p.line===next.line&&(dialogue?null:p.choice??null)===next.choice&&(!dialogue&&p.branchDone780===true)===next.branchDone780;
  const savePosition=()=>{if(!current())return false;const before=owner.hmStoryResume971;owner.hmStoryResume971=next;let ok=false;try{ok=save()!==false}catch{}if(!ok){if(before===undefined)delete owner.hmStoryResume971;else owner.hmStoryResume971=before;return false}return true};
  const clearNotice=()=>{if(notice?.textContent==='プロフィールを保存できません。保護者画面からバックアップしてください。')notice.textContent=''};
  if(!savePosition()){
   const target=transform?panel?.querySelector('.introDialog740'):panel?.querySelector('.hmDialog,.branchBox780,.mission298,.story285Choices');
   if(target){const warning=document.createElement('div');warning.className='storySaveRetry976';warning.setAttribute('role','group');const message=document.createElement('span');message.setAttribute('role','alert');message.textContent='つづきの ほぞんが できなかったよ。';const retry=document.createElement('button');retry.type='button';retry.textContent='もういちど ほぞん';retry.onclick=()=>{if(!current()||!warning.isConnected)return;if(savePosition()){warning.remove();clearNotice()}else clearNotice()};warning.append(message,retry);target.append(warning);clearNotice()}
  }
 }

 window.hmAttachExtraResume1355=()=>{
  const panel=app.querySelector('.title293 .titleActions293');
  if(panel&&!panel.querySelector('.resumeStory971'))resumeButton971(panel,false);
 };
 function resumeButton971(panel,chapters){
  if(!panel||profileBlocked971)return;
  const owner=s,main=checkpoint971();
  if(!main)return;
  const b=document.createElement('button');
  b.type='button';
  b.className='resumeStory971'+(chapters?' resumeStory972':'');
  b.textContent='ものがたりの つづき';
  b.onclick=()=>{
   if(s!==owner||profileBlocked971||!b.isConnected)return false;
   if(checkpoint971()?.id===main.id)return resume971();
  };
  if(chapters)(panel.querySelector('.storySide734')||panel).prepend(b);
  else panel.querySelector('button')?.after(b);
 }
 const title=hmTitle293;hmTitle293=function(){title();resumeButton971(app.querySelector('.titleActions293'),false)};
 const chapters=hmChapters;hmChapters=function(...args){const result=chapters.apply(this,args);resumeButton971(app.querySelector('.hmPanel'),true);return result};
 if(app.querySelector('.title293'))hmTitle293();
})();

/* dev973: commit a story mission answer, study log and resume checkpoint as one transaction. */
(()=>{
 const answer=hmMissionAnswer298;
 const restore=(target,snapshot)=>{for(const key of Object.keys(target))delete target[key];Object.assign(target,snapshot)};
 hmMissionAnswer298=function(...args){
  const owner=s,run=hmRun,section=app.querySelector('.mission298');
  if(run?.owner!==owner||run.choice===null||run.mission298||!section)return answer.apply(this,args);
  const snapshot=copyRecord(owner),runSnapshot=copyRecord(Object.fromEntries(Object.entries(run).filter(([k])=>k!=='owner'))),nodes=[...app.childNodes],persist=save;
  const input=section.querySelector('#number298'),value=input?.value,portrait=section.querySelector('#missionPortrait487'),src=portrait?.getAttribute('src');
  let requested=false,result,error;save=()=>{requested=true;return true};
  try{result=answer.apply(this,args)}catch(e){error=e}finally{save=persist}
  let ok=!error;if(ok&&requested){try{ok=persist()!==false}catch(_){ok=false}}
  if(ok){
   if(requested)section.querySelector('.missionSave1409')?.remove();
   return result;
  }
  if(s===owner){restore(owner,snapshot);restore(run,{...runSnapshot,owner});hmRun=run;app.replaceChildren(...nodes);if(input)input.value=value;if(portrait&&src)portrait.setAttribute('src',src);
   const message=section.querySelector('#missionStatus298');
   if(message&&!error){
    message.textContent='こたえを ほぞん できなかったよ。';
    message.setAttribute('role','alert');
    const retry=document.createElement('button'),progress=run.progress484||0;
    retry.type='button';retry.textContent='こたえを もういちど ほぞん';
    retry.onclick=()=>{
     if(!retry.isConnected||s!==owner||hmRun!==run||run.mission298||(run.progress484||0)!==progress||app.querySelector('.mission298')!==section)return;
     if(input&&input.value!==value){message.textContent='こたえを かえたら、けっていを おしてね。';return}
     hmMissionAnswer298(...args);
    };
    message.append(retry);
   }
  }
  if(error)throw error;return false;
 };
})();

/* dev974: make care completion durable, and let children resume existing long outings. */
(()=>{
 const make=(tag,cls,text='')=>Object.assign(document.createElement(tag),{className:cls,textContent:text});
 const render=hmFriendStoryRender;
 hmFriendStoryRender=function(...args){
  const ret=render.apply(this,args),r=hmFriendRun,progress=app.querySelector('.outingProgress924');
  if(r?.owner!==s||!progress)return ret;
  const m=progress.textContent.match(/(\d+) \/ (\d+)/);if(m){const meter=make('progress','outingMeter974');meter.max=+m[2];meter.value=+m[1];meter.setAttribute('aria-label','おはなしの すすみぐあい');progress.after(meter)}
  return ret;
 };
 const club=hmFriendClub;let selectedOwner=null,selectedFriend=null;
 hmFriendClub=function(...args){
  const ret=club.apply(this,args),body=app.querySelector('.friends734'),detail=body?.querySelector('.friendDetail734');if(!detail)return ret;
  const cards=[...body.querySelectorAll('[data-friend734]')];
  if(selectedOwner!==s){selectedOwner=s;selectedFriend=null}
  const update=()=>{const f=body.querySelector('[data-friend734][aria-pressed=true]')?.dataset.friend734;if(!f)return;selectedFriend=f;
   const c=friendCheckpoint974(f),b=detail.querySelector('button[onclick^="hmFriendStory("]');if(c&&b&&!b.disabled)b.textContent='おでかけの つづき';
  };
  for(const card of cards)card.addEventListener('click',update);
  const prior=cards.find(b=>b.dataset.friend734===selectedFriend);if(prior&&prior.getAttribute('aria-pressed')!=='true')prior.click();update();return ret;
 };
 const care=careAct512;
 careAct512=function(k,...args){
  const owner=s;if(!Object.hasOwn(careNeed513,k)||!app.querySelector('.care512'))return care.call(this,k,...args);
  // Commit the catch reward and care changes in the same profile save.
  const caught=k==='play'&&Number.isInteger(args[0]?.caught)&&args[0].caught>=1&&args[0].caught<=30?args[0].caught:0;
  const full=careState513(s.careNeed513)[k]>=100;
  if(full&&!caught){const result=care.call(this,k,...args),p=app.querySelector('.mity287Dialogue p');if(p&&s.storyAutoVoice611!==false)speak(storySpeech612(p.innerHTML),'ミティ');return result;}
  const before=copyRecord(owner),count=careRead512(owner.care512).counts[k],persist=save;let requested=false,result,error;
  save=()=>{requested=true;return true};try{
   if(caught)owner.hmEconomy=HMEconomy.earn(owner.hmEconomy,caught);
   if(full){requested=true;hmMityLife()}
   else result=care.call(this,k,...args);
  }catch(e){error=e}finally{save=persist}
  let ok=!error;try{if(ok&&requested)ok=persist()!==false}catch(e){error=e;ok=false}
  if(!ok&&owner===s){for(const key of Object.keys(owner))delete owner[key];Object.assign(owner,before);hmMityLife();
   const p=app.querySelector('.mity287Dialogue');if(p&&!caught){const msg=make('p','careRetry974','ほぞん できなかったよ。もういちど おせわ しよう。');msg.setAttribute('role','alert');p.append(msg)}
  }else if(ok&&requested&&owner===s&&careRead512(owner.care512).counts[k]>count){
   const p=app.querySelector('.mity287Dialogue');if(p){const names={feed:'ごはん',wash:'おふろ',play:'あそぶ',sleep:'ねんね'},msg=make('p','careDone974','♡ '+names[k]+' できたよ！');msg.setAttribute('role','status');p.append(msg)}
  }
  if(ok&&requested&&owner===s&&s.storyAutoVoice611!==false){const line=app.querySelector('.growthReveal917 p');if(line)speak(line.textContent,'ミティ');}
  if(error)throw error;return ok?result:false;
 };
})();

/* dev977: show the progress of the existing friendship episodes, without creating a parallel talk system. */
(()=>{
 const render=friendshipRender510;
 friendshipRender510=function(...args){const ret=render.apply(this,args),r=friendshipRun510,head=app.querySelector('.friendScene716 .sceneTop715');if(!head||r?.owner!==s)return ret;
 const label=document.createElement('span');label.className='friendProgress977';label.textContent=`おはなし ${r.i+1} / ${friendship510[r.f].length}`;head.append(label);return ret;};
})();
/* dev977: concrete post-answer multiplication/division explanations only.
   Keep the problem, hint, answer choices, game puzzles and reward mechanics unchanged. */
(()=>{
 const prior=question;
 question=function(k){const q=prior(k);if(!q||q.game||q.gamePractice||typeof q.t!=='string')return q;
  const m=q.t.match(/^\s*(\d+)\s*([×÷])\s*(\d+)\s*は[？?]\s*$/);if(!m)return q;
  const a=Number(m[1]),b=Number(m[3]),op=m[2],c=op==='×'?a*b:b?a/b:NaN;
  if(!Number.isSafeInteger(c)||c<0||q.c!==c||a>999||b>999)return q;
  const detail=op==='×'?(b>=2&&b<=9?`${a}を ${b}回 たすと ${Array(b).fill(a).join(' ＋ ')} ＝ ${c}。だから ${a} × ${b} ＝ ${c} だよ。`:`${a}こずつの まとまりが ${b}つ。${a} × ${b} ＝ ${c} だよ。`):`${a}こを ${b}人に おなじ 数ずつ わけると、1人 ${c}こ。${b} × ${c} ＝ ${a} で たしかめられるよ。`;
  return {...q,answerDetail977:detail};
 };
 const grade=answer;
 answer=function(i,...args){const z=session,was=!!z&&!z.locked;const ret=grade.call(this,i,...args);if(was&&session===z&&z.locked&&z.q.answerDetail977){const explain=app.querySelector("[data-explain964]");if(explain)explain.textContent="かんがえかた："+z.q.answerDetail977;}return ret;};
})();

/* dev1004: complete friendship conversations without the obsolete memory page. */
(()=>{
 const el=(tag,cls='',text='')=>Object.assign(document.createElement(tag),{className:cls,textContent:text});
 const button=(text,fn)=>Object.assign(el('button','',text),{type:'button',onclick:fn});
 const available=f=>Object.hasOwn(friendship510,f)&&HMLife.available(hmState(),f);
 function returnFriend(f){hmFriendClub();app.querySelector(`[data-friend734="${f}"]`)?.click()}
 const book=friendshipBook510;
 friendshipBook510=function(f){
  if(!available(f))return;
  const result=book.apply(this,arguments),p=app.querySelector('.hmPanel');if(!p)return result;
  const status=p.querySelector('.status299'),title=HMKingdomData.friends[f].name+'との おはなし';
  const nodes=[...p.children].filter(x=>!x.matches('h2,.status299,.hmNav,.nav301,.nav299'));
  const top=el('header','top734');top.append(button('‹ なかま',()=>returnFriend(f)),el('h2','',title));if(status)top.append(status);
  const body=el('div','body734 memory1004'),portrait=el('div','memoryPortrait1004'),list=el('div','list734 memoryList1004');
  const img=el('img');img.src='assets/'+friendLook552(f);img.alt=HMKingdomData.friends[f].name;portrait.append(img);
  for(const node of nodes){if(node.matches('button[onclick="hmFriendClub()"]')){node.onclick=()=>returnFriend(f)}if(node.matches('button[onclick="hmDiary()"]')){node.onclick=()=>hmDiary()}list.append(node)}
  body.dataset.memoryFriend1005=f;body.append(portrait,list);p.classList.add('screen734');p.style.setProperty('--bg734',`url('${new URL('assets/magic-library.webp',document.baseURI).href}')`);p.replaceChildren(top,body);window.scrollTo(0,0);return result;
 };
 function pictureFrame(f,call,args){const before=app.firstElementChild,ret=call.apply(null,args),p=app.querySelector('.hmPanel');if(!p||p===before||!p.querySelector('.hmCG259'))return ret;const top=el('header','top734'),title=p.querySelector('h2');top.append(button('‹ おはなし',()=>friendshipBook510(f)),el('h2','',title?.textContent||'おもいで'));const body=el('div','body734 memoryCG1004'),picture=p.querySelector('.hmCG259');body.append(picture);const replay=p.querySelector('[data-replay914]');if(replay){const actions=el('div','memoryCGAction1004');actions.append(replay);body.append(actions)}p.classList.add('screen734');p.style.setProperty('--bg734',`url('${new URL('assets/magic-library.webp',document.baseURI).href}')`);p.replaceChildren(top,body);return ret}
 const cg=friendCGView545,outing=friendOutingView549;friendCGView545=function(f){return pictureFrame(f,cg,arguments)};friendOutingView549=function(f){return pictureFrame(f,outing,arguments)};
 const club=hmFriendClub;
 hmFriendClub=function(...args){const ret=club.apply(this,args),body=app.querySelector('.friends734'),detail=body?.querySelector('.friendDetail734');if(!detail)return ret;
  function refresh(){detail.querySelector('[data-memory1004]')?.remove();const f=body.querySelector('[data-friend734][aria-pressed="true"]')?.dataset.friend734;if(!available(f)||!friendshipRead510(hmState().friendship510)[f].length)return;
   const b=button('おはなしを もういちど',()=>friendshipBook510(f));b.dataset.memory1004=f;detail.append(b)}
  for(const card of body.querySelectorAll('[data-friend734]'))card.addEventListener('click',refresh);refresh();return ret;
 };
 const render=friendshipRender510;
 friendshipRender510=function(...args){const ret=render.apply(this,args),r=friendshipRun510;if(!r||r.owner!==s)return ret;
  const finish=app.querySelector('.friendScene716 button[onclick="friendshipFinish510()"]');if(finish){finish.textContent=r.replay?'おはなしを とじる':'おはなしを おえる';const note=app.querySelector('.friendSave894');if(note)note.textContent='';}return ret;
 };
 const finish=friendshipFinish510;
 friendshipFinish510=function(...args){const r=friendshipRun510,owner=s,ret=finish.apply(this,args);if(r&&r.owner===owner&&s===owner&&!r.replay&&ret===true&&friendshipRun510===null)returnFriend(r.f);return ret};
})();

/* dev1189: costume-specific short dialogue reactions. Seated tea art remains unchanged. */
(()=>{
 const prior=friendshipRender510;
 friendshipRender510=function(...args){
  const result=prior.apply(this,args),r=friendshipRun510;
  if(!r||r.owner!==s||!['flora','aqua','stella','flare','luna'].includes(r.f)||!(r.f==='stella'?[0,1,4]:[0,1]).includes(r.i))return result;
  const outfit={flora:'flora663-6.webp',aqua:'art703-3099-06.webp',stella:'stella1011-tea.webp',flare:'art703-3100-06.webp',luna:'art703-3102-06.webp'}[r.f];
  if(friendLook552(r.f)!==outfit)return result;
  const pose=r.f==='stella'?(r.choice===null?(r.i===4?'wave':'worried'):'joy'):(r.choice===null?(r.i===0?'worried':'wave'):'joy');
  const src='assets/exp1178/'+r.f+'-tea-'+pose+'.webp';
  const imgs=app.querySelectorAll('.friendScene716 .hmScene > img');
  if(imgs.length===2){
   const img=imgs[1],base=img.getAttribute('src');
   const recover=()=>{
    if(!img.isConnected){img.removeEventListener('error',recover);return}
    const failed=img.getAttribute('src');
    if(failed===src&&base&&base!==src){img.src=base;return}
    img.removeEventListener('error',recover);
    if(failed===base||failed===src){img.style.visibility='hidden';img.setAttribute('aria-hidden','true');img.alt=''}
   };
   img.addEventListener('error',recover);
   img.src=src;
  }
  return result;
 };
})();
