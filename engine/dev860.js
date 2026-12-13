/* Remaining activities with existing completion counters: atomic save and retry. */
(()=>{
 const restore=(target,snapshot)=>{for(const k of Object.keys(target))delete target[k];Object.assign(target,snapshot)};
 function wrap(fn,getRun,isFinal){return function(...args){
  const run=getRun(),owner=s;if(!run||!isFinal(run,args))return fn.apply(this,args);
  const before=copyRecord(owner),state=typeof structuredClone==='function'?structuredClone(run):copyRecord(run),nodes=[...app.childNodes],persist=save;
  let requested=false,result,error;save=()=>{requested=true;return true};
  try{result=fn.apply(this,args)}catch(e){error=e}finally{save=persist}
  let ok=!error;if(ok&&requested){try{ok=persist()!==false}catch(e){ok=false;error=e}}
  if(ok)return result;
  if(s===owner){restore(owner,before);restore(run,state);app.replaceChildren(...nodes);app.querySelector('.retry860')?.remove();
   const note=document.createElement('p');note.className='retry860';note.setAttribute('role','alert');note.textContent='ほぞん できなかったよ。もういちど やってみてね。';
   const actions=app.querySelector('.handsActions763,.sceneControls715,.travelQuiz781')||app.firstElementChild;actions?.prepend(note);
  }
  if(error)throw error;return false;
 }}
 coinPay54=wrap(coinPay54,()=>shop53,r=>!r.paid&&coinCorrect54(r.order,r.coins||[]));
 libraryNext55=wrap(libraryNext55,()=>library55,r=>r.opened&&r.i===2);
 castleCheck56=wrap(castleCheck56,()=>castle56,r=>!r.done&&castleCorrect56(r.w,r.h,r.cells));
 columnAnswer58=wrap(columnAnswer58,()=>col58,(r,a)=>r.i===r.steps.length-1&&a[0]===r.steps[r.i]);
 geoNext65=wrap(geoNext65,()=>geo65,r=>r.answered&&r.i===r.qs.length-1);
 mapNext66=wrap(mapNext66,()=>trip66,r=>r.done&&r.i===r.qs.length-1);
 plantNext67=wrap(plantNext67,()=>grow67,r=>r.ok&&r.i===plant67.length-1);
 labNext68=wrap(labNext68,()=>experiment68,r=>r.phase&&r.i===lab68.length-1);
 bugBody69=wrap(bugBody69,()=>bug69,(r,a)=>!r.done&&r.phase===1&&a[0]===1);
 englishNext70=wrap(englishNext70,()=>eng70,r=>r.ok&&r.i===r.qs.length-1);
 dialogNext73=wrap(dialogNext73,()=>dialog73,r=>r.ok&&r.i===2);
 clockNext96=wrap(clockNext96,()=>clock96,r=>r.ok&&r.i===2);
})();
