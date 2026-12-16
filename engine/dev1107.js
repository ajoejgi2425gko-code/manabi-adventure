(()=>{
 const button=(text,fn)=>Object.assign(document.createElement('button'),{type:'button',textContent:text,onclick:fn});
 const recordedText1162=text=>{const e=document.createElement('template');e.innerHTML=String(text??'');e.content.querySelectorAll('rt,rp').forEach(n=>n.remove());return e.content.textContent.trim()};
 const key=(who,text)=>JSON.stringify([String(who||'ナレーション'),recordedText1162(text)]);
 let audio=null,active=null,voiceEpoch=0,queuePanel=null,queueOwner=null;
 const autoRead1160=new WeakMap();
 const lastDialogue1162=new WeakMap();
 const volume=()=>{const v=Number(s.voiceVolume1107??80);return Number.isFinite(v)?Math.max(0,Math.min(1,v/100)):.8};
 window.HMRecordedSpeaking1109=()=>!!audio&&!audio.paused&&!audio.ended;
 const speechText1153=text=>String(text??'').replace(/([ぁ-ゖァ-ヺ一-龯々ー])[\u0020\u3000\t]+(?=[ぁ-ゖァ-ヺ一-龯々ー])/g,'$1');
 const utterance=hmUtterance1015;hmUtterance1015=function(text,who){const clean=speechText1153(storySpeech612(text));let u=utterance.call(this,clean,who);if(!u&&clean&&typeof SpeechSynthesisUtterance==='function'){u=new SpeechSynthesisUtterance(clean);u.lang='ja-JP'}if(u){u.volume=volume();if(who==='リボン'){u.rate=1.02;u.pitch=1.12}}return u};
 const stop=stopStoryVoice611;stopStoryVoice611=function(){voiceEpoch++;queuePanel=null;queueOwner=null;if(audio){const a=audio;audio=null;a.onended=null;a.onerror=null;try{a.pause()}catch{}}return stop.apply(this,arguments)};
 function play(who,text){return hmSpeakLines1015([[who,text]])}
 speak=function(text,who){return play(who,text)};
 readStory611=function(){const r=hmRun,l=r?.owner===s?HMCore.episodes.find(e=>e.id===r.id)?.lines[r.line]:null;if(l){if(s.voiceEnabled1107===false){stopStoryVoice611();return false}return play(l[0],l[1])}};hmRead=readStory611;
 const configs=[['.story707','.hmDialog','.story285Frame','.cgScene749,.hmCG259,.hmScene'],['.intro740','.introDialog740',null,':scope > img'],['.replay759','.replayDialog759',null,'.replayArt759'],['.hmPanel','.outingContent924','.outing924','.outingArt924'],['.friendScene716','.sceneControls715','.sceneBody715','.sceneView715'],['.branch780','.branchBox780',null,'.branchStage780']];
 const choiceSelector='button[onclick^="hmChoose"],button[onclick^="hmFriendPick"],button[onclick^="friendshipPick510"],button[onclick^="hmAdventureChoose"],.friendChoices716 button,.story285Choices button,.storySaveRetry976,.cgRetry960,[data-friend-save963],.friendSave865';
 function blocked(frame){return !!frame.querySelector(choiceSelector)|| (frame.matches('.branch780')&&!Array.from(frame.querySelectorAll('.branchControls780 button')).some(b=>b.textContent==='よみあげ'));}
 function maybeRead1161(p,d,frame){
  if(!p.matches('.intro740,.replay759'))return;
  const name=d.querySelector('strong')?.textContent||'ナレーション',text=d.querySelector('p')?.innerHTML;
  if(!text)return;
  const signature=key(name,text),previous=lastDialogue1162.get(d);
  if(previous!==undefined&&previous!==signature&&queuePanel===p)stopStoryVoice611();
  lastDialogue1162.set(d,signature);
  if(frame.classList.contains('artOnly1107')||s.storyAutoVoice611===false)return;
  if(autoRead1160.get(d)!==signature){autoRead1160.set(d,signature);speak(text,name)}
 }
 function adapt(){const p=app.firstElementChild;if((audio&&audio.__hmPanel1108!==p)||(queuePanel&&(queuePanel!==p||queueOwner!==s)))stopStoryVoice611();if(active&&active!==p)active=null;if(!p)return;const c=configs.find(x=>p.matches(x[0])&&p.querySelector(x[1]));if(!c)return;const d=p.querySelector(c[1]),frame=c[2]?p.querySelector(c[2]):p,art=c[3].split(',').map(q=>frame?.querySelector(q)).find(Boolean);if(!d||!art||!frame)return;
 let toggle=frame.querySelector(':scope > .viewToggle1107');
 frame.classList.add('viewFrame1107');d.classList.add('viewDialog1107');for(const old of frame.querySelectorAll('.viewArt1107'))if(old!==art)old.classList.remove('viewArt1107');art.classList.add('viewArt1107');
 if(blocked(frame)){if(toggle)toggle.remove();frame.classList.remove('artOnly1107');if(d.hidden)d.hidden=false;return}
 if(toggle){const hidden=frame.classList.contains('artOnly1107');if(d.hidden!==hidden)d.hidden=hidden;const label=hidden?'おはなしを もどす':'えを ぜんぶ みる';if(toggle.textContent!==label)toggle.textContent=label;toggle.setAttribute('aria-pressed',String(hidden));maybeRead1161(p,d,frame);return}
 toggle=button('えを ぜんぶ みる',()=>{if(!frame.isConnected||app.firstElementChild!==p||!frame.contains(toggle))return;const current=frame.querySelector(c[1]);if(!current||blocked(frame))return;const hidden=frame.classList.toggle('artOnly1107');current.hidden=hidden;const label=hidden?'おはなしを もどす':'えを ぜんぶ みる';if(toggle.textContent!==label)toggle.textContent=label;toggle.setAttribute('aria-pressed',String(hidden));if(hidden)stopStoryVoice611();toggle.focus({preventScroll:true})});toggle.className='viewToggle1107';toggle.setAttribute('aria-pressed','false');frame.append(toggle);active=p;
 maybeRead1161(p,d,frame);
 }

 const careLine1162=([who,text])=>{
  if(who!=='ミティ'||!app.querySelector('.care512'))return [[who,text]];
  const clean=recordedText1162(text), map=window.HMVoice1107||{};
  if(map[key(who,clean)])return [[who,clean]];
  const match=clean.match(/^(.*?)\s+[^。！？!?\s]+が\s*(?:ばっちり！|アップ！)(\s*なかよし\s+レベルアップ！)?$/u);
  if(!match||!map[key(who,match[1])])return [[who,text]];
  return match[2]?[[who,match[1]],[who,'なかよし レベルアップ！']]:[[who,match[1]]];
 };
 const careLines1156=lines=>{const out=[];for(const line of lines)for(const item of careLine1162(line))out.push(item);return out};
 const voiceAlias1158=t=>String(t).replace(/([ぁ-ゖァ-ヺ一-龯々ー])\s+(?=[ぁ-ゖァ-ヺ一-龯々ー])/gu,'$1').replace(/([。！？、])\s+(?=[ぁ-ゖァ-ヺ一-龯々ー])/gu,'$1');
 let aliasSource1158=null,aliasMap1158=new Map();
 function recorded1158(who,text){
  const map=window.HMVoice1107||{},exact=key(who,text);
  if(map[exact])return map[exact];const phonetic=JSON.stringify([String(who||'ナレーション'),storySpeech612(text)]);if(map[phonetic])return map[phonetic];
  if(aliasSource1158!==map){aliasSource1158=map;aliasMap1158=new Map();for(const [k,path] of Object.entries(map)){let pair;try{pair=JSON.parse(k)}catch{continue}if(!Array.isArray(pair)||pair.length!==2)continue;const a=JSON.stringify([pair[0],voiceAlias1158(pair[1])]);if(!aliasMap1158.has(a))aliasMap1158.set(a,path);else if(aliasMap1158.get(a)!==path)aliasMap1158.set(a,null)}}
  const [speaker,clean]=JSON.parse(exact);return aliasMap1158.get(JSON.stringify([speaker,voiceAlias1158(clean)]))||undefined;
 }
 hmSpeakLines1015=function(lines,onerror){
 lines=careLines1156(lines);
 if(s.voiceEnabled1107===false){stopStoryVoice611();return false}
 // Reported misreadings: do not play the known-bad recording until the original speaker can be re-recorded.
 const readings1215={
  [JSON.stringify(['リボン','わたしに 何が できるか わからない。でも、ひとりで 泣いている ミティを 放っておけないよ。'])]:'わたしに なにが できるか わからない。でも、ひとりで ないている ミティを ほうっておけないよ。',
  [JSON.stringify(['ミティ','リボンの 心から 光が！ これは 王国の 魔法石と 同じ 光だ。'])]:'リボンの こころから ひかりが！ これは おうこくの まほうせきと おなじ ひかりだ。'
 };
 const correction1215=(who,text)=>readings1215[key(who,text)];
 const transformRead1244={
  [JSON.stringify(['ミティ','リボンちゃん、心の ひかりを まほうに かえよう！'])]:'リボンちゃん、こころの ひかりを まほうに かえよう！',
  [JSON.stringify(['リボン','ハートミネラル、へんしん！ みんなを まもるよ！'])]:'ハートミネラル、へんしん！ みんなを まもるよ！'
 };
 const files=lines.map(([who,text])=>correction1215(who,text)?undefined:recorded1158(who,text));
 if(!files.some(Boolean)&&(!window.speechSynthesis||typeof SpeechSynthesisUtterance==="undefined")){stopStoryVoice611();return false}
 stopStoryVoice611();const epoch=voiceEpoch,owner=s,panel=app.firstElementChild;let i=0;queuePanel=panel;queueOwner=owner;
 const valid=()=>epoch===voiceEpoch&&owner===s&&panel===app.firstElementChild&&s.voiceEnabled1107!==false;
 function fallback(who,text){if(!valid())return;let u;try{u=hmUtterance1015(correction1215(who,text)||transformRead1244[key(who,text)]||String(text).replace(/月光の騎士/g,'げっこうのきし'),who)}catch{}if(!u||!window.speechSynthesis){next();return}let done=false;const finish=()=>{if(done)return;done=true;if(valid())next()};u.onend=finish;u.onerror=e=>{if(!valid())return;try{if(onerror)onerror(e)}catch{}finally{finish()}};try{speechSynthesis.speak(u)}catch{finish()}}
 function next(){if(!valid())return;if(i>=lines.length){audio=null;queuePanel=null;queueOwner=null;return}const [who,text]=lines[i],file=files[i++];if(!file){fallback(who,text);return}let a;try{a=new Audio(file)}catch{fallback(who,text);return}audio=a;a.__hmPanel1108=panel;a.volume=volume();a.onended=()=>{if(audio===a&&valid()){audio=null;next()}};const fail=()=>{if(audio!==a||!valid())return;audio=null;a.onended=null;a.onerror=null;try{a.pause()}catch{}fallback(who,text)};a.onerror=fail;try{a.play().catch(fail)}catch{fail()}}
 next();return true};

 document.addEventListener('visibilitychange',()=>{if(document.hidden)stopStoryVoice611()});
 window.addEventListener('pagehide',()=>stopStoryVoice611());
 const settings=hmAudioSettings;hmAudioSettings=function(){const ret=settings.apply(this,arguments),p=app.querySelector('.hmPanel');if(!p)return ret;const box=document.createElement('section');box.className='voiceSettings1107';const h=document.createElement('h3');h.textContent='ゲームの こえ';const toggle=button('',()=>{const before=s.voiceEnabled1107;s.voiceEnabled1107=before===false;if(save()===false)s.voiceEnabled1107=before;stopStoryVoice611();refresh()});const label=document.createElement('label');label.textContent='こえの おおきさ ';const range=document.createElement('input');range.type='range';range.min=0;range.max=100;range.step=10;range.value=s.voiceVolume1107??80;range.onchange=()=>{const before=s.voiceVolume1107;s.voiceVolume1107=Number(range.value);if(save()===false){s.voiceVolume1107=before;range.value=before??80}if(audio)audio.volume=volume()};label.append(range);function refresh(){toggle.textContent=s.voiceEnabled1107===false?'こえ OFF':'こえ ON';toggle.setAttribute('aria-pressed',String(s.voiceEnabled1107!==false))}refresh();const credit=document.createElement("p");credit.textContent="音声：VOICEVOX（春日部つむぎ、櫻歌ミコ、雨晴はう、中国うさぎ、もち子さん、九州そら、ずんだもん、小夜/SAYO、ナースロボ＿タイプＴ、白上虎太郎、四国めたん、冥鳴ひまり、後鬼、玄野武宏、No.7、春歌ナナ）";box.append(h,toggle,label,credit);p.append(box);return ret};
 new MutationObserver(adapt).observe(app,{childList:true,subtree:true,characterData:true});
 adapt();
 window.HMVoiceKey1107=key;
})();

/* dev1206: ordinary choice practice only; preserve original answer and save handlers. */
(()=>{
 const panel=()=>app.querySelector('.practice712.practice1206');
 const feedbackMode=new WeakMap();
 const decorate=()=>{const z=session,p=app.querySelector('.practice712');if(!z||!p||z.q.game||z.q.gamePractice||z.k==='trace')return;
 const choices=p.querySelector('.practiceControls712 .choices');if(!choices||!choices.querySelector('button[id^="choice"]'))return;
 p.classList.add('practice1206');const feedback=p.querySelector('#feedback');if(feedback){feedback.setAttribute('role','status');feedback.setAttribute('aria-live','polite')}
 const hintButton=p.querySelector('button[onclick="hint()"]');if(hintButton){hintButton.classList.add('hint1206');hintButton.textContent='💡 ヒントを みる'}
 const voice=p.querySelector('.learningQuestion292 button');if(voice){voice.classList.add('voice1206');voice.setAttribute('aria-label','もんだいを よみあげる')}
 };
 const refresh=()=>{const p=panel(),z=session;if(!p||!z)return;for(const b of p.querySelectorAll('.choices button[id^="choice"]')){const i=Number(b.id.slice(6));if(!Number.isInteger(i)||i>=z.q.opts.length)continue;delete b.dataset.answer1206;if(z.locked&&z.q.opts[i]===z.q.c)b.dataset.answer1206='correct';else if(b.disabled&&z.q.opts[i]!==z.q.c&&(b.classList.contains('wrong429')||!z.locked))b.dataset.answer1206='retry';}const f=p.querySelector('#feedback');if(f)f.dataset.state1206=f.querySelector('.retry858')?'save-error':z.locked?'correct':feedbackMode.get(z.q)||'ready';};
 const renderBase=renderQ;renderQ=function(...a){const r=renderBase.apply(this,a);decorate();refresh();return r};
 const answerBase=answer;answer=function(...a){const z=session,was=z?.locked,active=panel(),b=active?.querySelector('#choice'+a[0]);if(active&&(!Number.isInteger(a[0])||!b||b.disabled||was))return;const r=answerBase.apply(this,a);if(active&&z&&session===z&&!was&&!z.locked)feedbackMode.set(z.q,'retry');if(z&&session===z){refresh();if(!was&&z.locked&&panel()){const nextButton=panel().querySelector('#next button');if(nextButton)nextButton.focus({preventScroll:true});}}return r};
 const nextBase=next;next=function(...a){const r=nextBase.apply(this,a);refresh();return r};
 const hintBase=hint;hint=function(...a){const z=session,active=panel();if(active&&z?.locked)return;const r=hintBase.apply(this,a);if(active&&z&&session===z&&!z.locked)feedbackMode.set(z.q,'hint');refresh();return r};
})();
