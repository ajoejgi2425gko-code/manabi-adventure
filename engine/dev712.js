/* Magic rehearsal scene. Existing lesson engine remains the authority for answers, records and rewards. */
(()=>{
 const art={ready:'assets/ribbon-magic-resolve.webp',success:'assets/ribbon-magic-joy.webp',retry:'assets/ribbon-magic-worried.webp',great:'assets/ribbon-magic-cheer.webp',practice:'assets/ribbon-magic-smile.webp'};
 // dev985: the visible stage must follow an owned, currently worn dress, not the hidden reaction panel.
 function wornPortrait(mode){
  if(typeof HMDress644==='undefined'||s.hmCloset866?.active)return null;
  const id=s.hmDressActive644;
  if(!HMDress644.read(s.hmDressOwned644).includes(id)||!HMDress644.items.some(d=>d.id===id))return null;
  return learningPortrait292(outfit240(),mode);
 }
 const total=z=>z.count610||5;
 const completed=z=>Math.min(total(z),z.i+Number(!!z.locked));
 function scene(z,finish=false){
  const n=finish?total(z):completed(z),t=total(z),perfect=finish&&z.quizN===t&&z.first===t;
  const stage=document.createElement('section');stage.className='rehearsal712';
  stage.innerHTML='<div class="rehearsalMeter712"><strong></strong><span class="rehearsalCount712"></span><div class="rehearsalGems712" aria-hidden="true"></div></div><img class="rehearsalRibbon712" alt="リボン"><img class="rehearsalFx712" src="assets/fx-heart.webp" alt=""><div class="rehearsalSpeech712" role="status"><small>リボン</small><strong></strong></div>';
  stage.querySelector('.rehearsalMeter712 strong').textContent=finish?(perfect?'まほう 大成功！':'まほう 成功！'):'まほうの れんしゅう';
  stage.querySelector('.rehearsalCount712').textContent=`${n} / ${t} もん`;
  const gems=stage.querySelector('.rehearsalGems712');for(let i=0;i<t;i++){const gem=document.createElement('i');gem.textContent='◆';if(i<n)gem.className='lit712';gems.append(gem)}
  const portrait=stage.querySelector('.rehearsalRibbon712');
  const fallback=art[finish?(perfect?'great':'success'):z.locked?'success':'ready'];
  const candidate=finish?(perfect?'assets/sprite879/gem.webp':null):z.locked?null:z.i===0?'assets/sprite879/guard.webp':'assets/sprite879/focus.webp';
  portrait.addEventListener('error',()=>{if(candidate&&portrait.getAttribute('src')===candidate)portrait.src=fallback;});
  const worn=wornPortrait(finish||z.locked?'success':'ready');stage.classList.toggle('wearDress985',!!worn);portrait.src=worn||candidate||fallback;
  stage.querySelector('.rehearsalSpeech712 strong').textContent=finish?(perfect?'ぜんぶ いちどで せいかい！':'さいごまで よく がんばったね！'):(z.locked?'まほうが うまく いったよ！':`あと ${t-n} もん！ いっしょに れんしゅうしよう。`);
  if(finish){stage.classList.add('finishScene712',perfect?'great712':'complete712');stage.querySelector('.rehearsalFx712').classList.add('cast712');}
  return stage;
 }
 function update(z,state,portraitMode=state){const p=app.querySelector('.practice712'),st=p?.querySelector('.rehearsal712');if(!st)return;const n=completed(z),t=total(z);st.dataset.state=state;st.querySelector('.rehearsalCount712').textContent=`${n} / ${t} もん`;st.querySelectorAll('.rehearsalGems712 i').forEach((g,i)=>g.classList.toggle('lit712',i<n));const worn=wornPortrait(portraitMode);st.classList.toggle('wearDress985',!!worn);st.querySelector('.rehearsalRibbon712').src=worn||art[state];st.querySelector('.rehearsalSpeech712 strong').textContent=state==='success'?(n===t?'ぜんぶ できたよ！':'やった！ まほうが うまく いったよ！'):state==='practice'?'れんしゅう できたね！':'だいじょうぶ。もういちど やってみよう！';if(state==='success'||state==='practice'){st.querySelector('.rehearsalFx712').classList.add('cast712');const b=p.querySelector('#next button');if(b){b.textContent=n===t?'けっかを みる':'つぎの まほうへ';const controls=p.querySelector('.practiceControls712');if(controls&&b.getBoundingClientRect().bottom>controls.getBoundingClientRect().bottom)controls.scrollTop+=b.getBoundingClientRect().bottom-controls.getBoundingClientRect().bottom+8;}}}
 const render=renderQ;renderQ=function(){render();const z=session,p=app.querySelector('.study687');if(!z||!p)return;const old=p.querySelector('.lessonMagic711'),nav=p.querySelector('.studyNav630'),bar=p.querySelector('.studyProgress687');if(!old||!nav||!bar)return;
  p.classList.add('practice712');const stage=scene(z),head=document.createElement('div');head.className='practiceHead712';head.append(nav);const title=document.createElement('span');title.textContent=z.mix691?'おまかせの まほう':units[z.k]?.[1]||'まほう学校';head.append(title);p.prepend(head,stage);
  // Keep the legacy status and progress nodes available to existing updates and tests, but show a single visual meter.
  const assist=document.createElement('div');assist.className='practiceAssist712';assist.append(bar,old);p.append(assist);
  const controls=document.createElement('div');controls.className='practiceControls712';for(const el of [...p.children])if(![head,stage,assist].includes(el))controls.append(el);p.append(controls);
  const reward=controls.querySelector('.reward572');if(reward)controls.append(reward);const voice=controls.querySelector('#reaction27 button');if(voice){voice.textContent='🔊 リボンの こえ';stage.querySelector('.rehearsalSpeech712').append(voice);}
  if(z.locked)update(z,z.q.game||z.q.gamePractice||z.k==='trace'?'practice':'success');
  window.scrollTo(0,0);
 };
 const answerBase=answer;answer=function(i){const z=session,owner=s,was=z?.locked;if(!z||was||!Number.isInteger(i)||i<0||i>=z.q.opts.length)return;answerBase(i);if(session!==z||s!==owner||!app.querySelector('.practice712'))return;update(z,z.locked?(z.q.game||z.q.gamePractice||z.k==='trace'?'practice':'success'):'retry');};
 const hintBase=hint;hint=function(){const z=session;hintBase();if(z&&session===z&&!z.locked)update(z,'retry','hint');};
 const nextBase=next;next=function(){const z=session,owner=s,done=z?.locked&&z.i===total(z)-1&&!!app.querySelector('.practice712');nextBase();if(!done||session||s!==owner)return;const p=app.querySelector(':scope > .panel');if(!p)return;const stage=scene(z,true);p.classList.add('practiceResult712');p.prepend(stage);const h=p.querySelector(':scope > h2');if(h)h.textContent=z.quizN===total(z)&&z.first===total(z)?'大成功！':'れんしゅう 成功！';const stat=document.createElement('p');stat.className='resultCount712';stat.textContent=z.quizN===total(z)?`${total(z)}もん クリア！　いちどで せいかい ${z.first}/${total(z)}もん`:`${total(z)}もんの れんしゅう クリア！`;stage.after(stat);const back=[...p.querySelectorAll(':scope > button')].find(b=>/べんきょう|ホーム/.test(b.textContent));if(back)stat.after(back);window.scrollTo(0,0);};
})();
