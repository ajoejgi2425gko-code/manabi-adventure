(()=>{
 const button=(text,fn)=>Object.assign(document.createElement('button'),{type:'button',textContent:text,onclick:fn});
 const key=(who,text)=>JSON.stringify([String(who||'ナレーション'),storySpeech612(text)]);
 let audio=null,active=null,voiceEpoch=0,queuePanel=null,queueOwner=null;
 const volume=()=>{const v=Number(s.voiceVolume1107??80);return Number.isFinite(v)?Math.max(0,Math.min(1,v/100)):.8};
 window.HMRecordedSpeaking1109=()=>!!audio&&!audio.paused&&!audio.ended;
 const utterance=hmUtterance1015;hmUtterance1015=function(){const u=utterance.apply(this,arguments);if(u)u.volume=volume();return u};
 const stop=stopStoryVoice611;stopStoryVoice611=function(){voiceEpoch++;queuePanel=null;queueOwner=null;if(audio){audio.pause();audio=null}return stop.apply(this,arguments)};
 function play(who,text){return hmSpeakLines1015([[who,text]])}
 speak=function(text,who){return play(who,text)};
 readStory611=function(){const r=hmRun,l=r?.owner===s?HMCore.episodes.find(e=>e.id===r.id)?.lines[r.line]:null;if(l){if(s.voiceEnabled1107===false){stopStoryVoice611();return false}return play(l[0],l[1])}};hmRead=readStory611;
 const configs=[['.story707','.hmDialog','.story285Frame','.cgScene749,.hmCG259,.hmScene'],['.intro740','.introDialog740',null,':scope > img'],['.replay759','.replayDialog759',null,'.replayArt759'],['.hmPanel','.outingContent924','.outing924','.outingArt924'],['.friendScene716','.sceneControls715','.sceneBody715','.sceneView715'],['.branch780','.branchBox780',null,'.branchStage780']];
 const choiceSelector='button[onclick^="hmChoose"],button[onclick^="hmFriendPick"],button[onclick^="friendshipPick510"],button[onclick^="hmAdventureChoose"],.friendChoices716 button,.story285Choices button,.storySaveRetry976,.cgRetry960,[data-friend-save963],.friendSave865';
 function blocked(frame){return !!frame.querySelector(choiceSelector)|| (frame.matches('.branch780')&&!Array.from(frame.querySelectorAll('.branchControls780 button')).some(b=>b.textContent==='よみあげ'));}
 function adapt(){const p=app.firstElementChild;if((audio&&audio.__hmPanel1108!==p)||(queuePanel&&(queuePanel!==p||queueOwner!==s)))stopStoryVoice611();if(active&&active!==p)active=null;if(!p)return;const c=configs.find(x=>p.matches(x[0])&&p.querySelector(x[1]));if(!c)return;const d=p.querySelector(c[1]),frame=c[2]?p.querySelector(c[2]):p,art=c[3].split(',').map(q=>frame?.querySelector(q)).find(Boolean);if(!d||!art||!frame)return;
 let toggle=frame.querySelector(':scope > .viewToggle1107');
 frame.classList.add('viewFrame1107');d.classList.add('viewDialog1107');for(const old of frame.querySelectorAll('.viewArt1107'))if(old!==art)old.classList.remove('viewArt1107');art.classList.add('viewArt1107');
 if(blocked(frame)){if(toggle)toggle.remove();frame.classList.remove('artOnly1107');d.hidden=false;return}
 if(toggle){const hidden=frame.classList.contains('artOnly1107');if(d.hidden!==hidden)d.hidden=hidden;const label=hidden?'おはなしを もどす':'えを ぜんぶ みる';if(toggle.textContent!==label)toggle.textContent=label;toggle.setAttribute('aria-pressed',String(hidden));return}
 toggle=button('えを ぜんぶ みる',()=>{if(!frame.isConnected||app.firstElementChild!==p||!frame.contains(toggle))return;const current=frame.querySelector(c[1]);if(!current||blocked(frame))return;const hidden=frame.classList.toggle('artOnly1107');current.hidden=hidden;const label=hidden?'おはなしを もどす':'えを ぜんぶ みる';if(toggle.textContent!==label)toggle.textContent=label;toggle.setAttribute('aria-pressed',String(hidden));if(hidden)stopStoryVoice611();toggle.focus({preventScroll:true})});toggle.className='viewToggle1107';toggle.setAttribute('aria-pressed','false');frame.append(toggle);active=p;
 if(p.matches('.intro740,.replay759')&&s.storyAutoVoice611!==false){const name=d.querySelector('strong')?.textContent||'ナレーション',text=d.querySelector('p')?.textContent;if(text)speak(text,name)}
 }
 new MutationObserver(adapt).observe(app,{childList:true,subtree:true});
 adapt();
 hmSpeakLines1015=function(lines,onerror){
 if(s.voiceEnabled1107===false){stopStoryVoice611();return false}
 const files=lines.map(([who,text])=>(window.HMVoice1107||{})[key(who,text)]);
 if(!files.some(Boolean)&&(!window.speechSynthesis||typeof SpeechSynthesisUtterance==="undefined")){stopStoryVoice611();return false}
 stopStoryVoice611();const epoch=voiceEpoch,owner=s,panel=app.firstElementChild;let i=0;queuePanel=panel;queueOwner=owner;
 const valid=()=>epoch===voiceEpoch&&owner===s&&panel===app.firstElementChild&&s.voiceEnabled1107!==false;
 function fallback(who,text){if(!valid())return;let u;try{u=hmUtterance1015(text,who)}catch{}if(!u||!window.speechSynthesis){next();return}let done=false;const finish=()=>{if(done)return;done=true;if(valid())next()};u.onend=finish;u.onerror=e=>{if(!valid())return;try{if(onerror)onerror(e)}finally{finish()}};try{speechSynthesis.speak(u)}catch{finish()}}
 function next(){if(!valid())return;if(i>=lines.length){audio=null;queuePanel=null;queueOwner=null;return}const [who,text]=lines[i],file=files[i++];if(!file){fallback(who,text);return}let a;try{a=new Audio(file)}catch{fallback(who,text);return}audio=a;a.__hmPanel1108=panel;a.volume=volume();a.onended=()=>{if(audio===a&&valid()){audio=null;next()}};const fail=()=>{if(audio!==a||!valid())return;audio=null;a.onended=null;a.onerror=null;try{a.pause()}catch{}fallback(who,text)};a.onerror=fail;try{a.play().catch(fail)}catch{fail()}}
 next();return true};

 document.addEventListener('visibilitychange',()=>{if(document.hidden)stopStoryVoice611()});
 window.addEventListener('pagehide',()=>stopStoryVoice611());
 const settings=hmAudioSettings;hmAudioSettings=function(){const ret=settings.apply(this,arguments),p=app.querySelector('.hmPanel');if(!p)return ret;const box=document.createElement('section');box.className='voiceSettings1107';const h=document.createElement('h3');h.textContent='ゲームの こえ';const toggle=button('',()=>{const before=s.voiceEnabled1107;s.voiceEnabled1107=before===false;if(save()===false)s.voiceEnabled1107=before;stopStoryVoice611();refresh()});const label=document.createElement('label');label.textContent='こえの おおきさ ';const range=document.createElement('input');range.type='range';range.min=0;range.max=100;range.step=10;range.value=s.voiceVolume1107??80;range.onchange=()=>{const before=s.voiceVolume1107;s.voiceVolume1107=Number(range.value);if(save()===false){s.voiceVolume1107=before;range.value=before??80}if(audio)audio.volume=Number(range.value)/100};label.append(range);function refresh(){toggle.textContent=s.voiceEnabled1107===false?'こえ OFF':'こえ ON';toggle.setAttribute('aria-pressed',String(s.voiceEnabled1107!==false))}refresh();const credit=document.createElement("p");credit.textContent="音声：VOICEVOX（春日部つむぎ、櫻歌ミコ、雨晴はう、中国うさぎ、もち子さん、九州そら、ずんだもん、小夜/SAYO、ナースロボ＿タイプＴ、白上虎太郎、四国めたん、冥鳴ひまり、後鬼）";box.append(h,toggle,label,credit);p.append(box);return ret};
 window.HMVoiceKey1107=key;
})();
