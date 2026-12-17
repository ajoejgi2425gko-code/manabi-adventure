window.addEventListener('load',async()=>{
 const log=t=>fetch('/qa',{method:'POST',body:t}),wait=ms=>new Promise(r=>setTimeout(r,ms)),q=k=>app.querySelector(k),ck=(v,t)=>{if(!v)throw Error(t)},shot=async k=>{await wait(270);await log('shot '+k)},pick=async f=>{q('[data-friend734="'+f+'"]').click();await wait(60)},src=()=>q('.portrait734 img').getAttribute('src'),resident=()=>q('[data-role755="resident"] img').getAttribute('src');
 try{await wait(320);s.events740={arrival:true,school:true,room:true,shop:true};s.grade='1';s.voiceEnabled1107=false;
 if(sessionStorage.done){roomVisit756('aqua');await wait(600);ck(resident().includes('princess-worried'),'reload '+resident());await log('DONE reload');return}
 hmFriendClub();await pick('aqua');ck(!q('[data-talk1253]'),'locked');
 s.hmCampaign={...hmState(),completed:HMCore.episodes.map(e=>e.id)};s.friendLooks552={};
 hmFriendClub();
 for(let f of ['mity','aqua','flare','flora','luna','stella']){
 await pick(f);const base=src();q('.portrait734').click();await wait(280);ck(src()!==base&&q('.portrait734 img').naturalWidth,'tap '+f+' '+base);await log(f+' '+src())}
 s.friendLooks552.aqua=4;await pick('aqua');q('.portrait734').click();await shot('joy');ck(src().includes('princess-joy'),'princess '+src());q('.portrait734').click();await shot('worried');ck(src().includes('princess-worried'),'worried');await wait(2450);ck(src().includes('3099-03'),'reset');
 friendRoom551('aqua');await shot('editor');let r=q('.pose1253').getBoundingClientRect();ck(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest('.pose1253'),'covered '+JSON.stringify(r));q('.pose1253').click();await shot('menu');const oldsave=save;save=()=>false;q('[data-pose1253="joy"]').click();await wait(350);save=oldsave;ck(resident().includes('3099-03')&&q('.sheet1253 span').innerText.includes('ほぞん'),'rollback');await log('rollback PASS');q('[data-pose1253="worried"]').click();await wait(380);ck(resident().includes('princess-worried'),'edit '+resident());await shot('pose');
 roomVisit756('aqua');await wait(450);ck(resident().includes('princess-worried'),'visit '+resident());await shot('visit');
 s.outfit240=1;roomEdit348();await wait(210);q('.pose1253').click();q('[data-pose1253="joy"]').click();await wait(300);ck(resident().includes('magic-joy'),'ribbon '+resident());await shot('ribbon');
 home();await wait(180);q('.homeRibbon744').click();await wait(180);ck(q('.portrait230 img').src.includes('magic-joy'),'home');
 s.friendLooks552.aqua=0;roomVisit756('aqua');await wait(450);q('[data-sprite880] summary').click();await shot('casual');q('[data-pose880="joy"]').click();await wait(350);ck(resident().includes('casual-joy'),'casual '+resident());
 s.hmDressOwned644=[2];s.hmDressActive644=2;home();await wait(240);q('.homeRibbon744').click();await shot('dress');ck(q('.portrait230 img').src.includes('d2-joy'),'dress home');await wait(2550);ck(q('.portrait230 img').src.includes('dress644-2'),'dress reset');
 for(let i of [2,3]){s.friendLooks552.aqua=i;friendRoom551('aqua');await wait(200);q('.pose1253').click();q('[data-pose1253="read"]').click();await wait(370);ck(resident().includes('-read.webp'),'read');await shot('read'+i)}
 s.friendLooks552.aqua=4;save();sessionStorage.done='1';location.reload()
 }catch(e){await shot('fail');await log('FAIL '+e+' '+e.stack+' '+app.innerText.slice(0,120))}
})
