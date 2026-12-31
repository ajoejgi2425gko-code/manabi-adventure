// Story missions: one meaningful challenge before each new memory, no replay farming.
const HMStoryMission298=(()=>{const keys={prep:['count','compare'],'1':['add','sub'],'2':['add43','sub43'],'3':['div45','frac45'],'4':['area45','angle45'],'5':['avg45','volume45'],'6':['ratio45','circle45']};function question(i,j=0){const lang=({prep:'word','1':'read43','2':'kanji47_2','3':'kanji47_3','4':'kanji47_4','5':'kanji47_5','6':'kanji47_6'})[s.grade]||'read43',k=j===2||j===4?lang:(keys[s.grade]||keys['1'])[(i+j)%2],q=question484(k);return {key:k,text:q.t,answer:String(q.c),options:q.opts.map(String),hint:q.hint||'もういちど かんがえよう。'}}const normalize=v=>String(v).normalize("NFKC").trim();
return {question,correct:(q,v)=>normalize(v)===normalize(q.answer)}})();
function question484(k){return question(k)}
function missionQuestion484(p){
 const switched=p.grade1434!==undefined&&String(p.grade1434)!==String(s.grade);
 const saved=p.questions484?(switched?{grade:p.grade1434,questions:p.questions484,progress:p.progress484||0}:null):s.hmMission485?.[p.id];
 const changed=String(saved?.grade)!==String(s.grade);
 if(Array.isArray(saved?.questions)&&saved.questions.length===5&&saved.questions.every(q=>q&&typeof q.text==='string'&&typeof q.answer==='string'&&Array.isArray(q.options)&&q.options.every(v=>typeof v==='string')&&typeof q.hint==='string')&&Number.isInteger(saved.progress)&&saved.progress>=0&&saved.progress<=5){p.questions484=saved.questions.map((q,j)=>{
 // Preserve completed questions and free-entry items. Repair only unreachable choices.
 if(j<saved.progress||(!changed&&(!q.options.length||q.options.some(v=>HMStoryMission298.correct(q,v)))))return q;
 return HMStoryMission298.question(HMCore.episodes.findIndex(e=>e.id===p.id),j);
});p.progress484=saved.progress;p.miss486=!changed&&!!saved.miss;p.elapsed488=!changed&&Number.isFinite(saved.elapsed)&&saved.elapsed>=0?Math.min(saved.elapsed,1800000):0;p.mission298=saved.progress===5}
 p.grade1434=s.grade;
 p.questions484??=Array.from({length:5},(_,j)=>HMStoryMission298.question(HMCore.episodes.findIndex(e=>e.id===p.id),j));return p.questions484[Math.min(4,p.progress484||0)]}
// Count visible question time only, with a five-minute idle cap per interval.
function missionTick488(p){const now=globalThis.studyNow1403?.()??Date.now();if(p.tick488!=null&&p.visible488&&app.querySelector(".mission298"))p.elapsed488=Math.min(1800000,(p.elapsed488||0)+Math.max(0,Math.min(300000,now-p.tick488)));p.tick488=now;p.visible488=!document.hidden;}
function missionSave485(p){
 const owner=s,had=Object.hasOwn(owner,'hmMission485'),before=owner.hmMission485;
 owner.hmMission485={...before,[p.id]:{grade:p.grade1434??owner.grade,questions:p.questions484,progress:p.progress484||0,miss:!!p.miss486,elapsed:p.elapsed488||0}};
 try{if(save()!==false)return true}catch(_){}
 if(had)owner.hmMission485=before;else delete owner.hmMission485;
 return false;
}
function missionNotice1409(p,ok){
 const section=app.querySelector('.mission298');
 if(!section||p!==hmRun||p.owner!==s)return;
 const previous=section.querySelector('.missionSave1409');
 if(ok){previous?.remove();return}
 if(previous)return;
 const warning=document.createElement('div'),message=document.createElement('span'),retry=document.createElement('button');
 warning.className='storySaveRetry976 missionSave1409';
 message.setAttribute('role','alert');message.textContent='もんだいの ほぞんが できなかったよ。';
 retry.type='button';retry.textContent='もんだいを ほぞん';
 const progress=p.progress484||0;
 retry.onclick=()=>{
  if(!warning.isConnected||hmRun!==p||p.owner!==s||p.mission298||progress!==(p.progress484||0)||app.querySelector('.mission298')!==section)return;
  missionTick488(p);
  missionNotice1409(p,missionSave485(p));
 };
 warning.append(message,retry);section.prepend(warning);
}
document.addEventListener('visibilitychange',()=>{
 const p=hmRun;
 if(p?.owner===s&&!p.mission298&&p.questions484&&app.querySelector('.mission298')){
  missionTick488(p);missionNotice1409(p,missionSave485(p));
 }
});
const render298=hmRender;hmRender=function(){const active=hmRun;if(active?.owner===s&&app.querySelector(".mission298"))missionTick488(active);render298();const p=hmRun;if(p?.owner!==s||p.choice===null )return;const btn=app.querySelector('button[onclick="hmFinish()"]');if(!btn)return;const episode=HMCore.episodes.find(e=>e.id===p.id);
 if(episode?.quiz){p.mission298=p.answered===true;btn.disabled=!p.mission298;return}
 const q=missionQuestion484(p);if(p.mission298){btn.insertAdjacentHTML('beforebegin',`<img id="missionSuccess493" src="${learningPortrait292(outfit240(),'success')}" alt="リボン" style="display:block;width:120px;height:145px;object-fit:contain;margin:auto"><p class="reward295" role="status">魔法成功！ やったね！</p>`);return}p.tick488=globalThis.studyNow1403?.()??Date.now();p.visible488=!document.hidden;const saved=missionSave485(p);
 const kind=typeof HMStudy1425!=='undefined'&&HMStudy1425.reading(q.key,q.text);
 btn.outerHTML=`<section class="mission298"><img id="missionPortrait487" src="${learningPortrait292(outfit240(),p.miss486?'retry':'ready')}" alt="リボン" style="display:block;width:120px;height:145px;object-fit:contain;margin:auto"><small>ものがたりの 魔法ミッション ${ (p.progress484||0)+1 } / 5</small><h3 class="${kind?'kanjiAnswer1392':''}">${q.text}</h3>${q.options.length?q.options.map((v,j)=>`<button onclick="hmMissionAnswer298(${j})">${v}</button>`).join(''):`<label>こたえ <input id="number298" inputmode="numeric" maxlength="3" autocomplete="off"></label><div class="keys296">${[1,2,3,4,5,6,7,8,9,0].map(v=>`<button onclick="hmMissionKey298('${v}')">${v}</button>`).join('')}<button onclick="hmMissionKey298('clear')">けす</button><button onclick="hmMissionAnswer298()">決定</button></div>`}<details><summary>ヒント</summary>${kind?HMStudy1425.clue(kind):q.hint}</details><p id="missionStatus298" role="status"></p></section>`;if(saved===false)missionNotice1409(p,false)};
function hmMissionKey298(k){const e=$('number298');if(e)e.value=k==='clear'?'':(e.value+k).slice(0,3)}
function hmMissionAnswer298(j){const p=hmRun;if(p?.owner!==s||p.choice===null||p.mission298||!app.querySelector('.mission298'))return;if(p.grade1434!==undefined&&String(p.grade1434)!==String(s.grade)){hmRender();return}const q=missionQuestion484(p);const input=$('number298'),answer=q.options.length?q.options[j]:input?.value;if(answer==null||String(answer).trim()===''){$('missionStatus298').textContent='こたえを いれてね。';return}missionTick488(p);if(!HMStoryMission298.correct(q,answer)){if(input)input.value=''; p.miss486=true;missionSave485(p);$('missionPortrait487').src=learningPortrait292(outfit240(),'retry');$('missionStatus298').textContent=q.retry1401||'だいじょうぶ。もういちど かんがえよう！';return}if(q.key&&units[q.key]){const c=p.miss486?0:1,u=s.units[q.key]||{n:0,c:0};u.n++;u.c+=c;s.units[q.key]=u;if(!c){s.due??={};const now=Date.now(),prior=s.due[q.key];s.due[q.key]={stage:0,at:Math.min(now+86400000,Number.isFinite(prior?.at)?prior.at:Infinity),last:today()};}s.logs.push({date:today(),k:q.key,n:1,c,seconds:Math.round((p.elapsed488||0)/1000),source:'story486'});}p.elapsed488=0;p.tick488=null;p.miss486=false;p.progress484=(p.progress484||0)+1;missionSave485(p);if(p.progress484<5){hmRender();return}p.mission298=true;hmRender()}
const finish298=hmFinish;hmFinish=function(){const p=hmRun;if(p?.owner!==s)return;const first=!hmState().completed.includes(p.id);if(!p.mission298)return;finish298();if(hmState().completed.includes(p.id)&&s.hmMission485?.[p.id]){delete s.hmMission485[p.id];save()}if(first&&!p.linear341&&hmState().completed.includes(p.id)){hmEarn295(20,20);app.querySelector('.hmPanel')?.insertAdjacentHTML('beforeend','<p class="reward295">ミッションクリア！ ジュエル +20</p>')}};
// Direct return to the current shopping goal after practice.
const next298=next;next=function(){const z=session;next298();if(z&&!session&&hmGoal297()){const p=app.querySelector('.panel');if(p&&!p.querySelector('.goal297'))p.insertAdjacentHTML('afterbegin',hmGoalCard297());p?.insertAdjacentHTML('beforeend','<button onclick="hmShop()">目標の 宝物を みにいく</button>')}};
