/* Keep story completion and its save/reward operations together. */
(()=>{
 const finish=hmFinish;
 hmFinish=function(...args){
  const active=hmRun,owner=s;
  if(active?.owner!==owner||!app.querySelector('button[onclick="hmFinish()"]'))return finish.apply(this,args);
  const before=copyRecord(owner),run=copyRecord(Object.fromEntries(Object.entries(active).filter(([k])=>k!=='owner'))),persist=save;
  let requested=false,result,error;
  save=()=>{requested=true;return true};
  try{result=finish.apply(this,args)}catch(e){error=e}finally{save=persist}
  if(!error&&(!requested||persist()!==false))return result;
  if(s===owner){for(const k of Object.keys(owner))delete owner[k];Object.assign(owner,before);hmRun={...run,owner};hmRender();
   const p=app.querySelector('.hmPanel');if(p){const note=document.createElement('p');note.className='saveRetry856';note.setAttribute('role','alert');note.textContent='ほぞん できなかったよ。もういちど おはなしを おえてね。';p.prepend(note)}
  }
  if(error)throw error;return false;
 };
})();
