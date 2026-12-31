// Grade-aware arithmetic: retain the existing first through third grade and damage values.
const HMBattle684={question(g,hard,seed){const n=Math.abs(Math.trunc(seed))%90,a=2+n%8,b=1+Math.floor(n/8)%8;let x,y,op,v;
 if(g==='prep'){x=1+n%5;y=1+n%4;op='＋';v=x+y;if(hard&&n%2){x=5+n%5;y=1+n%5;op='−';v=x-y}}
 else if(['4','5','6'].includes(g)){if(hard){if(g==='4'||n%2===0){x=12+n%28;y=a;op='×';v=x*y}else{x=(12+n%28)*a;y=a;op='÷';v=x/y}}else{x=30+n%40;y=10+b;op=n%2?'−':'＋';v=op==='−'?x-y:x+y}}
 else return null;return {text:`${x} ${op} ${y} = ?`,answer:String(v),damage:hard?3:1};}};
if(typeof module!=='undefined')module.exports=HMBattle684;
if(typeof app!=='undefined'){
 const question684=HMBattle338.question;HMBattle338.question=function(hard,seed){return HMBattle684.question(s.grade,hard,seed)||question684(hard,seed)};
 // dev685: the checkpoint lives inside each existing profile record, not a separate storage key.
 const copy685=x=>JSON.parse(JSON.stringify(x));
 function checkpoint685(){const c=s.hmAdventure685,d=HMAdventure.find(c?.run?.id),r=c?.run,z=c?.simple338;
  if(!d||!r||!z||!HMAdventure.available(hmState(),r.id)||!HMLife.available(hmState(),r.friend))return null;
  if(!['cast','done'].includes(r.phase)||r.step!==(r.phase==='done'?d.steps.length:0)||!Number.isInteger(z.hp)||z.hp<0||z.hp>6||(r.phase==='done')!==(z.hp===0)||typeof z.hard!=='boolean'||typeof z.used!=='boolean'||!/^\d{1,3}$/.test(z.q?.answer)||!/^\d+ [＋−×÷] \d+ = \?$/.test(z.q?.text)||z.q.damage!==(z.hard?3:1))return null;
  const m=z.q.text.match(/^(\d+) ([＋−×÷]) (\d+) = \?$/),x=Number(m[1]),y=Number(m[3]),v=m[2]==='＋'?x+y:m[2]==='−'?x-y:m[2]==='×'?x*y:x/y;if(!Number.isInteger(v)||v!==Number(z.q.answer))return null;
  return {owner:s,run:{id:r.id,phase:r.phase,step:r.step,friend:r.friend},simple338:{...(typeof HMQuest1428!=="undefined"?HMQuest1428.restore(z):{}),hp:z.hp,hard:z.hard,used:z.used,q:{text:z.q.text,answer:z.q.answer,damage:z.q.damage,...(typeof z.q.grade1435==='string'?{grade1435:z.q.grade1435}:{})}},clue398:c.clue398===true};}
 function snapshot685(){const a=hmAdventureRun;if(a?.owner!==s||!a.simple338||!['cast','done'].includes(a.run.phase))return false;
  const c={run:copy685(a.run),simple338:copy685(a.simple338),clue398:a.clue398===true};if(JSON.stringify(c)===JSON.stringify(s.hmAdventure685))return false;s.hmAdventure685=c;return true;}
 // Defer intermediate writes until wallet, checkpoint and first-clear reward are consistent.
 let transaction685=false;const save685=save;save=function(){if(transaction685)return true;return save685()};
 function atomic685(fn){
  if(transaction685)return fn();
  const owner=s, before=copy685(s), active=hmAdventureRun;
  const checkpoint=active?copy685(Object.fromEntries(Object.entries(active).filter(([k])=>k!=='owner'))):null;
  let result, error;
  transaction685=true;
  try{result=fn()}catch(e){error=e}finally{transaction685=false}
  if(!error){try{if(save685()!==false)return result}catch(e){console.warn('Adventure save failed',e)}}
  // Keep the original profile identity so other active screens and guards remain valid.
  if(s===owner){for(const k of Object.keys(owner))delete owner[k];Object.assign(owner,before);
   hmAdventureRun=checkpoint?{...checkpoint,owner}:null;hmAdventureEffect='';
   transaction685=true;try{if(hmAdventureRun)hmAdventureRender('ほぞん できなかったよ。もういちど やってみよう。')}finally{transaction685=false}
   const panel=app.querySelector('.hmPanel');if(panel){const note=document.createElement('p');note.className='saveRetry856';note.setAttribute('role','alert');note.textContent='ほぞん できなかったよ。まえの きろくに もどしたよ。もういちど やってみよう。';panel.prepend(note)}
  }
  if(error)throw error;return false;
 }
 const answer685=answer338;answer338=function(){if(!app.querySelector('.battle338')||app.querySelector('.battle338').hidden)return;const a=hmAdventureRun,z=a?.simple338,v=$('answer338')?.value.normalize('NFKC').trim();if(a?.owner!==s||!z||!/^\d{1,3}$/.test(v||'')||Number(v)!==Number(z.q.answer))return answer685();
 // Sound cannot be rolled back. Only play for a committed hit on this profile.
 const hp=z.hp,key=HMAdventure.find(a.run.id)?.steps[a.run.step]?.[1];
 const result=atomic685(()=>answer685());
 if(result!==false&&s===a.owner&&hmAdventureRun===a&&z.hp<hp){
  if(key)HMAudio.play(key);
  if(z.hp===0&&a.run.phase==='done')HMAudio.play('victory');
 }
 if(result===false&&s===a.owner&&hmAdventureRun?.owner===s&&hmAdventureRun.run.phase==='cast'){
  const input=$('answer338');if(input){input.value=v;input.focus({preventScroll:true})}
 }
 return result};
 const finish685=hmAdventureFinish;hmAdventureFinish=function(){const a=hmAdventureRun;if(a?.owner!==s||a.run.phase!=='done')return;return atomic685(()=>{if(typeof HMQuest1428!=="undefined")HMQuest1428.award(a);delete s.hmAdventure685;return finish685()})};
 function capture684(){
  if(hmAdventureRun?.owner!==s)return true;
  const old=s.hmAdventure685;
  if(snapshot685()&&save()===false){
   if(old===undefined)delete s.hmAdventure685;else s.hmAdventure685=old;
   alert('ほぞん できなかったよ。もういちど おやすみを おしてね。');return false;
  }
  hmAdventureRun=null;hmAdventureEffect='';return true;
 }
 // Use the checkpoint-aware pause directly when the retired adventure directory redirects to the story list.
 window.hmPauseAdventure1216=capture684;
 function resume684(){const a=checkpoint685();if(!a)return;hmAdventureRun=a;hmAdventureEffect='';hmAdventureRender(a.run.phase==='done'?'クリアしたよ！ つづきへ すすもう！':'つづきから はじめよう！')}
 function resumeCard685(){const a=checkpoint685();if(!a)return '';const done=a.run.phase==='done';return `<section class="journey330 resume685"><p>${HMAdventure.find(a.run.id).title}・${done?'クリア！ つづきへ すすもう':'とどけた 光 '+(6-a.simple338.hp)+' / 6'}</p><button onclick="resume684()">ぼうけんの つづき</button><button class="secondary" onclick="discard684()">おわる</button></section>`}
 const hub684=hmAdventureHub;hmAdventureHub=function(){if(!capture684())return false;hub684();app.querySelector('.hmPanel h2')?.insertAdjacentHTML('afterend',resumeCard685())};
 function clearCheckpoint857(){const old=s.hmAdventure685;delete s.hmAdventure685;if(save()!==false)return true;s.hmAdventure685=old;alert('ほぞん できなかったよ。ぼうけんの きろくは のこしたよ。');return false;}
 function discard684(){if(checkpoint685()&&confirm('とちゅうの ぼうけんを おわる？ ジュエルは のこるよ。')){if(!clearCheckpoint857())return;hmAdventureRun=null;hmAdventureHub()}}
 // Choosing a destination must not erase the previous checkpoint. Commit the
 // replacement together with the first valid question, after partner selection.
 const start684=hmAdventureStart;
 hmAdventureStart=function(id){
  if(!HMAdventure.available(hmState(),id))return;
  const saved=checkpoint685();
  if(saved?.run.id===id)return resume684();
  if(saved&&!confirm('なかまを えらぶと、まえの ぼうけんの つづきは きえるよ。すすむ？'))return;
  return start684(id);
 };
 const choose685=hmAdventureChoose;
 hmAdventureChoose=function(friend){
  const a=hmAdventureRun;
  if(a?.owner!==s||a.run.phase!=='choose')return;
  if(!HMLife.available(hmState(),friend))return choose685(friend);
  return atomic685(()=>choose685(friend));
 };
 const switchMode685=mode338;
 mode338=function(hard){
  const a=hmAdventureRun,z=a?.simple338,b=app.querySelector('.battle338');
  if(a?.owner!==s||a.run.phase!=='cast'||!z||typeof hard!=='boolean'||hard===z.hard||!b||b.hidden)return;
  return atomic685(()=>switchMode685(hard));
 };
 window.hmSavedAdventure1299=()=>checkpoint685()?.run.id;
 const home684=home;home=function(...a){if(!capture684())return false;const result=home684(...a);const panel=app.querySelector('.dock231 .journey330')||app.querySelector('.dock231');if(panel&&checkpoint685())panel.insertAdjacentHTML('beforebegin',resumeCard685());return result};
 const kingdom684=hmHub;hmHub=function(...a){if(!capture684())return false;return kingdom684(...a)};
 app.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||hmAdventureRun?.owner!==s)return;if(b.closest('.hmNav,.dock299,.nav299')||b.getAttribute('onclick')?.match(/^(home|hmHub|hmWorldMap)\(/)){if(!capture684()){e.preventDefault();e.stopImmediatePropagation()}}},true);
 leaveBattle683=function(){if(!app.querySelector('.battle338'))return;if(confirm('ぼうけんを おわる？ あつめた ジュエルは のこるよ。')){if(!clearCheckpoint857())return;hmAdventureRun=null;stopStoryVoice611();hmAdventureHub()}};
 const render684=hmAdventureRender;hmAdventureRender=function(...a){render684(...a);const old=s.hmAdventure685;if(snapshot685()&&save()===false){if(old===undefined)delete s.hmAdventure685;else s.hmAdventure685=old;}const b=app.querySelector('.battle338');if(!b)return;const pause=document.createElement('button');pause.className='secondary';pause.textContent='いったん おやすみ（つづきから あそべる）';pause.onclick=()=>hmAdventureHub();b.after(pause);const z=hmAdventureRun?.simple338;if(z){const label=b.querySelector('h2');label?.setAttribute('aria-label',z.q.text.replace('×','かける').replace('÷','わる'));}};
 const care684=hmMityLife;hmMityLife=function(...a){care684(...a);const p=app.querySelector('.care512');if(!p)return;const lv=careLevel518(),note=document.createElement('section');note.className='journey330';note.innerHTML=`<strong>なかよし レベル ${lv}</strong><p>${lv>=3?'ぼうけんで ミティが まほうを おてつだい！':'ごはん・おふろ・あそぶ・ねんねで なかよくなろう。レベル3で ぼうけんを おてつだい！'}</p>`;p.append(note)};
 // Preserve the equipped outfit: only substitute new full-body variants for the matching casual outfit.
 const teaGuest684=teaGuest650;teaGuest650=function(f,happy=false){const base=teaGuest684(f,happy),r=teaRun357;if(r?.friend===f&&happy&&base==='assets/ch-flora-casual.webp'&&r.served.length===0)return 'assets/ch-flora-casual-think684.webp';if(r?.friend===f&&happy&&base==='assets/ch-stella-casual.webp'&&r.finished)return 'assets/ch-stella-casual-cheer685.webp';if(r?.friend===f&&happy&&base==='assets/ch-luna-casual.webp'&&r.finished)return 'assets/ch-luna-casual-cast684.webp';return base};
}
