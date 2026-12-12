/* dev894: clearer lesson feedback and reversible friendship choices before saving. */
(()=>{
 'use strict';
 const button=(text,fn)=>{const b=document.createElement('button');b.type='button';b.className='secondary';b.textContent=text;b.onclick=fn;return b};
 const render=friendshipRender510;
 friendshipRender510=function(...args){
  const result=render.apply(this,args),r=friendshipRun510;
  if(!r||r.owner!==s)return result;
  const panel=app.querySelector('.friendScene716'),finish=panel?.querySelector('button[onclick="friendshipFinish510()"]');
  if(!panel)return result;
  if(finish&&!panel.querySelector('[data-choice894]')){
   const change=button('えらびなおす',()=>{
    if(s!==r.owner||friendshipRun510!==r||!change.isConnected)return;
    r.choice=null;friendshipRender510();
    app.querySelector('button[onclick="friendshipPick510(0)"]')?.focus({preventScroll:true});
   });
   change.dataset.choice894='';finish.after(change);
   const status=document.createElement('p');status.className='friendSave894';status.setAttribute('role','status');status.textContent=r.replay?'もういちど おはなしを たのしもう。':'この おへんじで よければ 思い出に のこそう。';finish.before(status);
  }
  // Replay must return to the same memory book; normal stories return to the selected friend.
  const back=panel.querySelector('.sceneTop715 button[onclick*="friendshipRun510=null"]');
  if(back&&/もどる/.test(back.textContent)){
   back.removeAttribute('onclick');back.dataset.friendBack894='';back.onclick=()=>{if(s!==r.owner||friendshipRun510!==r)return;friendshipRun510=null;
    if(r.replay)friendshipBook510(r.f);else{hmFriendClub();app.querySelector('[data-friend734="'+r.f+'"]')?.click();}
   };
  }
  return result;
 };
 const commit=friendshipFinish510;
 friendshipFinish510=function(...args){
  const r=friendshipRun510,finish=app.querySelector('.friendScene716 button[onclick="friendshipFinish510()"]');
  const ret=commit.apply(this,args);
  if(ret===false&&r===friendshipRun510&&r?.owner===s&&finish?.isConnected){
   const msg=app.querySelector('.friendSave894');if(msg){msg.textContent='ほぞん できなかったよ。もういちど ためしてね。';msg.setAttribute('role','alert');}
   finish.focus({preventScroll:true});
  }
  return ret;
 };
 function lessonState(focus=false){
  const z=session,p=app.querySelector('.practice712');if(!z||!p)return;
  const choices=[...p.querySelectorAll('button[id^="choice"]')],h=p.querySelector('button[onclick="hint()"]');
  if(z.locked){
   for(const b of choices)b.disabled=true;
   if(h)h.disabled=true;
   if(focus)p.querySelector('#next button')?.focus({preventScroll:true});
  }else if(focus){choices.find(b=>!b.disabled)?.focus({preventScroll:true});}
 }
 const lessonRender=renderQ;
 renderQ=function(...args){const ret=lessonRender.apply(this,args);lessonState();return ret};
 let grading=false;
 const answerBase=answer;
 answer=function(i,...args){
  const z=session,valid=!!(z&&!z.locked&&Number.isInteger(i)&&document.getElementById('choice'+i)&&!document.getElementById('choice'+i).disabled);
  let ret;grading=true;try{ret=answerBase.call(this,i,...args)}finally{grading=false}
  if(valid&&session===z){
   lessonState(true);
   if(z.locked&&!z.q.game&&!z.q.gamePractice&&z.k!=='trace'){
    const feedback=document.getElementById('feedback'),detail=z.q.detail||z.q.hint;
    if(feedback&&typeof detail==='string'&&detail.trim()&&!feedback.querySelector('[data-explain964]')){
     const p=document.createElement('p');p.dataset.explain964='';p.className='lessonExplain964';
     p.textContent='かんがえかた：'+detail;feedback.append(p);
    }
   }
  }
  return ret;
 };
 const hintBase=hint;
 hint=function(...args){
  const z=session,was=z&&!z.locked;
  const ret=hintBase.apply(this,args);
  // Explicit hint requests are not presented as an incorrect answer.
  if(was&&session===z&&!z.locked&&!grading){
   const speech=app.querySelector('.practice712 .rehearsalSpeech712 strong');
   if(speech)speech.textContent='ヒントを よんで、いっしょに かんがえよう。';
  }
  return ret;
 };
})();
