window.addEventListener('load',async()=>{
const wait=ms=>new Promise(r=>setTimeout(r,ms)),log=t=>fetch('/qa',{method:'POST',body:t}),$q=k=>document.querySelector(k),shot=async k=>{await wait(300);await log('shot '+k+' '+(hmRun?.id||'')+' '+hmRun?.line)},ck=(v,t)=>{if(!v)throw Error(t)},click=async k=>{const b=$q(k.startsWith('.')?k:'button[onclick="'+k+'"]');ck(b,'absent '+k);b.scrollIntoView({block:'nearest'});b.click();await wait(55)};
try{
await wait(300);let a=JSON.parse(sessionStorage.qa||'null');
if(!a){s.grade='1';s.voiceEnabled1107=false;s.storyAutoVoice611=false;s.events740={arrival:true,school:true,shop:true,room:true};hmStart('c1e1')}
if(a?.end){ck([1,2,3].every(n=>hmState().completed.includes('c1e'+n)),'completed');await log('DONE '+hmState().completed);return}
for(let n=a?.n||1;n<=3;n++){
let id='c1e'+n;
if(a){ck(hmResumeStoryCheckpoint1216(id),'resume');ck($q('.mission298 h3')?.innerText===a.q,'question');await log('resumed '+id)}
else{
ck(hmRun?.id===id,'start '+id);
for(let i=0;i<HMCore.episodes.find(e=>e.id===id).lines.length;i++){ck(hmRun.line===i,'line '+i);await click('hmNext(1)')}
if(n===2){await click('hmGarden(true)');await shot('before');let real=save;try{save=()=>false;await click('hmWater(true)')}finally{save=real}
ck(!hmState().garden&&$q('.friendSave865'),'rollback');await shot('retry');await click('hmWater(true)');ck(hmState().garden,'garden')}
}
for(let j=a?2:0;j<5;j++){
ck(document.querySelectorAll('.missionPath1241 .lit1241').length===j,'progress '+j);
if(j===0){await shot('q'+n);let scene=$q('.story285Frame>.hmScene');await log('scene '+getComputedStyle(scene).backgroundImage+' '+getComputedStyle(scene).backgroundSize);}
if(j===2&&!a){sessionStorage.qa=JSON.stringify({n,q:$q('.mission298 h3').innerText});location.reload();return}
if(n===2)ck(hmState().garden,'garden persistence');
let q=missionQuestion484(hmRun);if(q.options.length)await click('hmMissionAnswer298('+q.options.indexOf(q.answer)+')');else{$q('#number298').value=q.answer;await click('hmMissionAnswer298()')}
}
a=null;await click('hmFinish()');ck(hmState().completed.includes(id),'clear');await shot('clear'+n);if(n<3)await click('.clearNext775')
}
sessionStorage.qa=JSON.stringify({end:true});location.reload()
}catch(e){await shot('error');await log('FAIL '+e+' '+e.stack+' '+document.body.innerText.slice(-240))}
})
