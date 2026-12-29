/* Keep story completion and its save/reward operations together. */
(()=>{
 const finish=hmFinish;
 hmFinish=function(...args){
  const active=hmRun,owner=s;
  if(active?.owner!==owner)return;
  const ep=typeof HMCore==='undefined'?null:HMCore.episodes.find(e=>e.id===active.id);
  const inline=!!ep?.quiz;
  if(inline){
   if(active.line!==ep.lines.length-1||active.answered!==true||!app.querySelector('.story285 .hmDialog'))return false;
  }else if(!app.querySelector('button[onclick="hmFinish()"]'))return false;
  const before=copyRecord(owner),run=copyRecord(Object.fromEntries(Object.entries(active).filter(([k])=>k!=='owner'))),persist=save;
  // Snapshot the final spoken line first so an unsuccessful write can be retried there.
  if(inline)Object.assign(active,{line:ep.lines.length,choice:0,linear341:true,mission298:true});
  let requested=false,result,error;
  save=()=>{requested=true;return true};
  try{result=finish.apply(this,args)}catch(e){error=e}finally{save=persist}
  if(!error){
   if(!requested&&!inline)return result;
   try{if(requested&&persist()!==false)return result}catch{/* Restore progress and offer the same retry as a failed write. */}
  }
  if(s===owner){for(const k of Object.keys(owner))delete owner[k];Object.assign(owner,before);hmRun={...run,owner};hmRender();
   const p=app.querySelector('.hmPanel');if(p){const note=document.createElement('p');note.className='saveRetry856';note.setAttribute('role','alert');note.textContent='ほぞん できなかったよ。もういちど おはなしを おえてね。';p.prepend(note)}
  }
  if(error)throw error;return false;
 };
})();
