(()=>{
 const button=(text,fn)=>Object.assign(document.createElement('button'),{type:'button',textContent:text,onclick:fn});
 const key=(who,text)=>JSON.stringify([String(who||'ナレーション'),storySpeech612(text)]);
 let audio=null,active=null,voiceEpoch=0;
 const volume=()=>Math.max(0,Math.min(1,Number(s.voiceVolume1107??80)/100));
 window.HMRecordedSpeaking1109=()=>!!audio&&!audio.paused&&!audio.ended;
 const utterance=hmUtterance1015;hmUtterance1015=function(){const u=utterance.apply(this,arguments);if(u)u.volume=volume();return u};
 const stop=stopStoryVoice611;stopStoryVoice611=function(){voiceEpoch++;if(audio){audio.pause();audio=null}return stop.apply(this,arguments)};
 const originalSpeak=speak;
 function play(who,text,fallback){stopStoryVoice611();if(s.voiceEnabled1107===false)return;const file=(window.HMVoice1107||{})[key(who,text)];if(!file)return fallback();const a=new Audio(file);audio=a;a.__hmPanel1108=app.firstElementChild;a.volume=volume();const fail=()=>{if(audio===a){audio=null;fallback()}};a.onended=()=>{if(audio===a)audio=null};a.onerror=fail;a.play().catch(fail);}
 speak=function(text,who){return play(who,text,()=>originalSpeak(text,who))};
 const oldRead=readStory611;readStory611=function(){const r=hmRun,l=r?.owner===s?HMCore.episodes.find(e=>e.id===r.id)?.lines[r.line]:null;if(l)play(l[0],l[1],()=>oldRead())};hmRead=readStory611;
 const configs=[['.story707','.hmDialog','.story285Frame','.cgScene749,.hmCG259,.hmScene'],['.intro740','.introDialog740',null,':scope > img'],['.replay759','.replayDialog759',null,'.replayArt759'],['.hmPanel','.outingContent924','.outing924','.outingArt924'],['.friendScene716','.sceneControls715','.sceneBody715','.sceneView715'],['.branch780','.branchBox780',null,'.branchStage780']];
 const choiceSelector='button[onclick^="hmChoose"],button[onclick^="hmFriendPick"],button[onclick^="friendshipPick510"],button[onclick^="hmAdventureChoose"],.friendChoices716 button,.story285Choices button,.storySaveRetry976,.cgRetry960,[data-friend-save963],.friendSave865';
 function blocked(frame){return !!frame.querySelector(choiceSelector)|| (frame.matches('.branch780')&&!Array.from(frame.querySelectorAll('.branchControls780 button')).some(b=>b.textContent==='よみあげ'));}
 function adapt(){const p=app.firstElementChild;if(audio&&audio.__hmPanel1108!==p)stopStoryVoice611();if(active&&active!==p)active=null;if(!p)return;const c=configs.find(x=>p.matches(x[0])&&p.querySelector(x[1]));if(!c)return;const d=p.querySelector(c[1]),frame=c[2]?p.querySelector(c[2]):p,art=c[3].split(',').map(q=>frame?.querySelector(q)).find(Boolean);if(!d||!art||!frame)return;
 let toggle=frame.querySelector(':scope > .viewToggle1107');
 frame.classList.add('viewFrame1107');d.classList.add('viewDialog1107');for(const old of frame.querySelectorAll('.viewArt1107'))if(old!==art)old.classList.remove('viewArt1107');art.classList.add('viewArt1107');
 if(blocked(frame)){if(toggle)toggle.remove();frame.classList.remove('artOnly1107');d.hidden=false;return}
 if(toggle){const hidden=frame.classList.contains('artOnly1107');d.hidden=hidden;const label=hidden?'おはなしを もどす':'えを ぜんぶ みる';if(toggle.textContent!==label)toggle.textContent=label;toggle.setAttribute('aria-pressed',String(hidden));return}
 toggle=button('えを ぜんぶ みる',()=>{if(!frame.isConnected)return;const current=frame.querySelector(c[1]);if(!current||blocked(frame))return;const hidden=frame.classList.toggle('artOnly1107');current.hidden=hidden;const label=hidden?'おはなしを もどす':'えを ぜんぶ みる';if(toggle.textContent!==label)toggle.textContent=label;toggle.setAttribute('aria-pressed',String(hidden));if(hidden)stopStoryVoice611();toggle.focus({preventScroll:true})});toggle.className='viewToggle1107';toggle.setAttribute('aria-pressed','false');frame.append(toggle);active=p;
 if(p.matches('.intro740,.replay759')&&s.storyAutoVoice611!==false){const name=d.querySelector('strong')?.textContent||'ナレーション',text=d.querySelector('p')?.textContent;if(text)speak(text,name)}
 }
 new MutationObserver(adapt).observe(app,{childList:true,subtree:true});
 adapt();
 const originalLines=hmSpeakLines1015;
 hmSpeakLines1015=function(lines,onerror){if(s.voiceEnabled1107===false){stopStoryVoice611();return false}const files=lines.map(([who,text])=>(window.HMVoice1107||{})[key(who,text)]);if(!files.length||!files.every(Boolean)){stopStoryVoice611();return originalLines(lines,onerror)}stopStoryVoice611();const epoch=voiceEpoch,owner=s,panel=app.firstElementChild;let i=0;function next(){if(epoch!==voiceEpoch||owner!==s||panel!==app.firstElementChild)return;if(i>=files.length){audio=null;return}const a=new Audio(files[i++]);audio=a;a.__hmPanel1108=app.firstElementChild;a.volume=volume();a.onended=()=>{if(audio===a)next()};const fail=()=>{if(audio!==a||epoch!==voiceEpoch)return;audio=null;originalLines(lines.slice(i-1),onerror)};a.onerror=fail;a.play().catch(fail)}next();return true};
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stopStoryVoice611()});
 window.addEventListener('pagehide',()=>stopStoryVoice611());
 const settings=hmAudioSettings;hmAudioSettings=function(){const ret=settings.apply(this,arguments),p=app.querySelector('.hmPanel');if(!p)return ret;const box=document.createElement('section');box.className='voiceSettings1107';const h=document.createElement('h3');h.textContent='おはなしの こえ';const toggle=button('',()=>{const before=s.voiceEnabled1107;s.voiceEnabled1107=before===false;if(save()===false)s.voiceEnabled1107=before;stopStoryVoice611();refresh()});const label=document.createElement('label');label.textContent='こえの おおきさ ';const range=document.createElement('input');range.type='range';range.min=0;range.max=100;range.step=10;range.value=s.voiceVolume1107??80;range.onchange=()=>{const before=s.voiceVolume1107;s.voiceVolume1107=Number(range.value);if(save()===false){s.voiceVolume1107=before;range.value=before??80}if(audio)audio.volume=Number(range.value)/100};label.append(range);function refresh(){toggle.textContent=s.voiceEnabled1107===false?'こえ OFF':'こえ ON';toggle.setAttribute('aria-pressed',String(s.voiceEnabled1107!==false))}refresh();box.append(h,toggle,label);p.append(box);return ret};
 window.HMVoiceKey1107=key;
})();
