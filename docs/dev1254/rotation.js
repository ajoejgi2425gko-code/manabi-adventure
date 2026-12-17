window.addEventListener('load',async()=>{
 const log=t=>fetch('/qa',{method:'POST',body:t}),wait=ms=>new Promise(r=>setTimeout(r,ms)),q=k=>document.querySelector(k),ck=(v,t)=>{if(!v)throw Error(t)},shot=async k=>{await wait(350);await log('shot '+k+' '+innerWidth+'x'+innerHeight)},click=async k=>{ck(q(k),'no '+k);q(k).click();await wait(80)},gate=q('#turn1254');
 async function size(w,h){
  await log('size '+w+'x'+h);
  for(let j=0;j<35&&innerWidth!==w;j++)await wait(80);
  await wait(280);ck(innerWidth===w&&innerHeight===h,'resize '+innerWidth+'/'+innerHeight);
  ck(gate.open===(w<=h)&&q('main').hasAttribute('inert')===gate.open,'inert');
  ck((getComputedStyle(gate).display!=='none')===gate.open,'visibility');
 }
 try{
 await wait(500);ck(gate.open,'boot');await shot('turn');await size(844,390);
 s.events740={arrival:true,school:true,room:true,shop:true};s.grade='1';s.voiceEnabled1107=false;s.storyAutoVoice611=false;
 hmStart('c1e1');for(let i=0;i<15;i++)await click('[onclick="hmNext(1)"]');
 const mission=q('.mission298'),text=mission.innerText,progress=hmRun.progress484;
 await size(390,844);await click('.mission298 button');ck(hmRun.progress484===progress,'blocked');
 await size(844,390);ck(q('.mission298')===mission&&text===mission.innerText,'question');await shot('learn');
 s.hmCampaign={...hmState(),completed:HMCore.episodes.map(e=>e.id)};s.friendLooks552={aqua:4};
 hmFriendClub();await click('[data-friend734=aqua]');
 for(const k of ['joy','wave','surprise','worried','bow']){
 await click('.portrait734');await shot(k);ck(q('.portrait734 img').src.includes('princess-'+k),'pose '+k+' '+q('.portrait734 img').src)}
 friendRoom551('aqua');await wait(400);await click('.pose1253');const menu=q('.sheet1253');await size(320,568);await shot('small');await size(568,320);ck(q('.sheet1253')===menu,'menu');await shot('narrow');
 await click('[data-pose1253=bow]');await wait(500);const resident=()=>q('[data-role755=resident] img');ck(resident().src.includes('princess-bow'),'bow');
 await size(390,844);await size(1280,720);ck(resident().src.includes('princess-bow'),'room');await shot('room');await log('DONE')
 }catch(e){await shot('error');await log('FAIL '+e+' '+e.stack+' '+document.body.innerText.slice(-150))}
})
