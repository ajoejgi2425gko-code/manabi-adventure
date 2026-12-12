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
 function checkpoint971(){
  const c=s.hmStoryResume971,e=HMCore.episodes.find(x=>x.id===c?.id);
  if(!e||!Number.isInteger(c.line)||c.line<0||c.line>e.lines.length||!HMCore.unlocked(hmState(),e.id)||hmState().completed.includes(e.id))return null;
  if(c.line===e.lines.length&&c.choice!=null&&(!Number.isInteger(c.choice)||!e.choices[c.choice]))return null;
  return c;
 }
 function resume971(){const c=checkpoint971();if(!c||profileBlocked971)return;hmRun={owner:s,id:c.id,line:c.line,choice:c.choice??null,branchDone780:c.branchDone780===true};hmRender()}
 const render=hmRender;hmRender=function(...args){
  const result=render.apply(this,args),p=hmRun,e=HMCore.episodes.find(x=>x.id===p?.id);
  if(p?.owner!==s||!e||hmState().completed.includes(e.id))return result;
  const dialogue=p.line<e.lines.length&&app.querySelector('.story285 .hmDialog');
  const branch=p.line===e.lines.length&&app.querySelector('.branch780,.mission298,.story285Choices,button[onclick^="hmChoose("],button[onclick="hmFinish()"],button[onclick="hmGarden(true)"],button[onclick="hmBattleStart(true)"],button[onclick="hmRescueStart()"]');
  if(!dialogue&&!branch)return result;
  const next={id:p.id,line:p.line,choice:dialogue?null:p.choice??null,branchDone780:!dialogue&&p.branchDone780===true};
  const old=s.hmStoryResume971;if(old?.id===next.id&&old.line===next.line&&(old.choice??null)===next.choice&&!!old.branchDone780===next.branchDone780)return result;
  // dev976: an unsaved story position must be visible and retryable without repeating dialogue or rewards.
  const owner=s, panel=app.querySelector('.hmPanel'), notice=document.getElementById('notice');
  const current=()=>owner===s&&hmRun===p&&panel?.isConnected&&p.id===next.id&&p.line===next.line&&(dialogue?null:p.choice??null)===next.choice&&(!dialogue&&p.branchDone780===true)===next.branchDone780;
  const savePosition=()=>{if(!current())return false;const before=owner.hmStoryResume971;owner.hmStoryResume971=next;if(save()===false){if(before===undefined)delete owner.hmStoryResume971;else owner.hmStoryResume971=before;return false}return true};
  const clearNotice=()=>{if(notice?.textContent==='プロフィールを保存できません。保護者画面からバックアップしてください。')notice.textContent=''};
  if(!savePosition()){
   const target=panel?.querySelector('.hmDialog,.branchBox780,.mission298,.story285Choices');
   if(target){const warning=document.createElement('div');warning.className='storySaveRetry976';warning.setAttribute('role','group');const message=document.createElement('span');message.setAttribute('role','alert');message.textContent='つづきの ほぞんが できなかったよ。';const retry=document.createElement('button');retry.type='button';retry.textContent='もういちど ほぞん';retry.onclick=()=>{if(!current()||!warning.isConnected)return;if(savePosition()){warning.remove();clearNotice()}else clearNotice()};warning.append(message,retry);target.append(warning);clearNotice()}
  }
  return result;
 };
 const title=hmTitle293;hmTitle293=function(){title();const c=checkpoint971(),p=app.querySelector('.titleActions293');if(!c||!p||profileBlocked971)return;const b=document.createElement('button');b.type='button';b.className='resumeStory971';b.textContent='ものがたりの つづき';b.onclick=resume971;p.querySelector('button')?.after(b)};
 const chapters=hmChapters;hmChapters=function(...args){const result=chapters.apply(this,args),c=checkpoint971(),p=app.querySelector('.hmPanel');if(c&&p){const b=document.createElement('button');b.type='button';b.className='resumeStory971 resumeStory972';b.textContent='ものがたりの つづき';b.onclick=resume971;(p.querySelector('.storySide734')||p).prepend(b)}return result};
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
  let ok=!error;if(ok&&requested){try{ok=persist()!==false}catch(e){ok=false;error=e}}
  if(ok)return result;
  if(s===owner){restore(owner,snapshot);restore(run,{...runSnapshot,owner});hmRun=run;app.replaceChildren(...nodes);if(input)input.value=value;if(portrait&&src)portrait.setAttribute('src',src);
   const message=section.querySelector('#missionStatus298');if(message){message.textContent='ほぞん できなかったよ。こたえを もういちど えらんでね。';message.setAttribute('role','alert');}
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
  const owner=s;if(!Object.hasOwn(careNeed513,k)||!app.querySelector('.care512')||careState513(s.careNeed513)[k]>=100)return care.call(this,k,...args);
  const before=copyRecord(owner),count=careRead512(owner.care512).counts[k],persist=save;let requested=false,result,error;
  save=()=>{requested=true;return true};try{result=care.call(this,k,...args)}catch(e){error=e}finally{save=persist}
  let ok=!error;try{if(ok&&requested)ok=persist()!==false}catch(e){error=e;ok=false}
  if(!ok&&owner===s){for(const key of Object.keys(owner))delete owner[key];Object.assign(owner,before);hmMityLife();
   const p=app.querySelector('.mity287Dialogue');if(p){const msg=make('p','careRetry974','ほぞん できなかったよ。もういちど おせわ しよう。');msg.setAttribute('role','alert');p.append(msg)}
  }else if(ok&&requested&&owner===s&&careRead512(owner.care512).counts[k]>count){
   const p=app.querySelector('.mity287Dialogue');if(p){const names={feed:'ごはん',wash:'おふろ',play:'あそぶ',sleep:'ねんね'},msg=make('p','careDone974','♡ '+names[k]+' できたよ！');msg.setAttribute('role','status');p.append(msg)}
  }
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
