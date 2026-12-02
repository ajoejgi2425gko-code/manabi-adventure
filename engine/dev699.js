/* dev699: complete missing activity presentation, direct clock interaction, protect tea memory. */
(function(){
 const geo=geoRender65;geoRender65=function(){geo();const z=geo65;if(z)hmDecorateActivity691('にほんの たび',z.i,z.qs.length,z.answered,z.hint)};
 const map=mapRender66;mapRender66=function(){map();const z=trip66;if(z)hmDecorateActivity691('ちずの たび',z.i,z.qs.length,z.done,z.wrong)};
 const plant=plantRender67;plantRender67=function(){plant();const z=grow67;if(z)hmDecorateActivity691('あさがおの かんさつ',z.i,plant67.length,z.ok,z.hint)};
 const lab=labRender68;labRender68=function(){lab();const z=experiment68;if(z){hmDecorateActivity691('たねの はつが じっけん',z.i,lab68.length,!!z.phase,false);if(z.phase&&z.prediction!==0){const t=app.querySelector('.activityBuddy691 p');if(t)t.textContent='よそうと けっかを くらべよう！'}}};
 const bug=bugRender69;bugRender69=function(){bug();const z=bug69;if(z)hmDecorateActivity691('こんちゅうの かんさつ',z.i,insects69[z.n].stages.length+1,z.done,z.hint)};
 const images={'🐶':'dog','🐱':'cat','🐰':'rabbit','🍎':'apple','🍌':'banana','🍊':'orange','🍇':'grape','🥚':'egg'};
 function englishArt(){for(const el of app.querySelectorAll('span,h3[lang="ja"]')){if(el.children.length)continue;const token=el.textContent.trim(),key=images[token];if(!key)continue;const im=document.createElement('img');im.className='englishArt699';im.src=key==='egg'?'assets/tea695-egg.webp':`assets/study694-${key}.webp`;im.alt=english70.flatMap(x=>x[1]).find(x=>x[2]===token)?.[1]||'';im.onerror=()=>im.replaceWith(document.createTextNode(token));el.replaceChildren(im)}}
 const english=englishRender70;englishRender70=function(){english();const z=eng70;if(z){hmDecorateActivity691('えいごの たび',z.i,z.qs.length,z.ok,z.hint);englishArt()}};
 const preview=englishPreview70;englishPreview70=function(n){preview(n);englishArt()};
 // Clock face is touchable. Retain all four original keyboard-accessible increment buttons.
 let hand='minute',clockOwner=null;
 const startClock=clockStart96;clockStart96=function(){hand='minute';clockOwner=s;startClock()};
 const renderClock=clockRender96;clockRender96=function(){renderClock();const z=clock96,face=app.querySelector('.clock96');if(!z||z.ok||z.i>=z.tasks.length||!face)return;const mode=document.createElement('div');mode.className='clockTouch699';mode.innerHTML='<p>うごかす はりを えらんで、とけいを タッチ！</p><div><button type="button" data-hand="hour">みじかい はり</button><button type="button" data-hand="minute">ながい はり</button></div>';face.before(mode);const update=()=>mode.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.hand===hand)));update();mode.querySelectorAll('button').forEach(b=>b.onclick=()=>{hand=b.dataset.hand;update()});face.classList.add('clockDial699');face.addEventListener('pointerup',e=>{if(clockOwner!==s||clock96!==z||!face.isConnected||z.ok)return;const r=face.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;if(Math.hypot(x,y)<r.width*.16)return;const tick=(Math.round(Math.atan2(x,-y)/(Math.PI/6))+12)%12;z.t=hand==='hour'?tick*60+z.t%60:Math.floor(z.t/60)*60+tick*5;z.hint=false;clockRender96()});};
 // An unavailable guest must not replace the active memory, even if an old callback runs.
 const teaStart=teaStart357;teaStart357=function(f){if(!teaGuests357().includes(f))return;return teaStart(f)};
 const teaRender=teaRender357;teaRender357=function(){teaRender();const z=teaRun357,p=app.querySelector('.tea622');if(!p||!z||teaMemory361?.owner!==s)return;const food=p.querySelector('.teaFood622');if(food){const line=document.createElement('p');line.className='teaProgress699';line.textContent=z.finished?'ぜんぶ いっしょに たべたよ！':`おやつ ${z.served.length} / ${HMTea357.foods.length}　あと ${HMTea357.foods.length-z.served.length} つ`;food.before(line)}};
 // Invalidate transient activities when either backup restore replaces the record.
 function resetTea(){bake359=null;teaRun357=null;teaMemory361=null;clockOwner=null}
 const restoreOne=restore;restore=async function(f){const old=s;try{return await restoreOne(f)}finally{if(s!==old)resetTea()}};
 const restoreAll=importFamily20;importFamily20=async function(f){const old=s;try{return await restoreAll(f)}finally{if(s!==old)resetTea()}};
 // Show a distinguishable spell effect on successful attacks. Damage and economy unchanged.
 const battle=hmAdventureRender;hmAdventureRender=function(message=''){battle(message);const stage=app.querySelector('.battle338art .hmMagicStage');if(!stage||!/ジュエル|かげが きえた/.test(message))return;const xp=magicXP339(),spell=HMMagic340.spell(xp),level=HMMagic340.spells.indexOf(spell);stage.classList.add('spell699','spell699-'+level);const effect=document.createElement('div');effect.className='spellBurst699';effect.setAttribute('aria-hidden','true');for(let i=0;i<5+level*4;i++){const t=document.createElement('span');t.textContent=level===0?'♡':level===1?'✦':'✧';t.style.setProperty('--a',`${i*360/(5+level*4)}deg`);t.style.setProperty('--d',`${i%3*65}ms`);effect.append(t)}stage.append(effect)};
})();
