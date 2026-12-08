/* Legacy hands-on lessons: atomic completion and retry; no change to question, rewards or IDs. */
(()=>{
 const restore=(obj,snap)=>{for(const k of Object.keys(obj))delete obj[k];Object.assign(obj,snap)};
 function wrap(fn,getRun,isFinal){return function(...args){
  const run=getRun(),owner=s;if(!run||!isFinal(run))return fn.apply(this,args);
  const before=copyRecord(owner),state=copyRecord(run),nodes=[...app.childNodes],persist=save;
  let requested=false,result,error;save=()=>{requested=true;return true};
  try{result=fn.apply(this,args)}catch(e){error=e}finally{save=persist}
  let ok=!error;if(ok&&requested){try{ok=persist()!==false}catch(e){ok=false;error=e}}
  if(ok)return result;
  if(s===owner){restore(owner,before);restore(run,state);app.replaceChildren(...nodes);app.querySelector('.retry859')?.remove();const note=document.createElement('p');note.className='retry858 retry859';note.setAttribute('role','alert');note.textContent='ほぞん できなかったよ。もういちど つぎへ すすんでね。';const actions=app.querySelector('.handsActions763')||app.firstElementChild;actions?.prepend(note);}
  if(error)throw error;return false;
 }}
 cakeNext94=wrap(cakeNext94,()=>cake94,r=>r.ok&&r.i===tasks94.length-1);
 windowNext95=wrap(windowNext95,()=>window95,r=>r.ok&&r.i===windowTasks95.length-1);
 ribbonNext97=wrap(ribbonNext97,()=>ribbon97,r=>r.ok&&r.i===2);
 juiceNext98=wrap(juiceNext98,()=>juice98,r=>r.ok&&r.i===2);
 letterNext99=wrap(letterNext99,()=>letter99,r=>r.ok&&r.i===2);
 boxNext105=wrap(boxNext105,()=>box105,r=>r.ok&&r.i===2);
 gemNext106=wrap(gemNext106,()=>gem106,r=>r.ok&&r.i===2);
 longNext107=wrap(longNext107,()=>long107,r=>r.ok&&r.i===2);
 storyNext108=wrap(storyNext108,()=>story108,r=>r.phase===2&&r.i===storyTasks108.length-1);
 shareNext109=wrap(shareNext109,()=>share109,r=>r.ok&&r.i===r.rounds.length-1);
 potionNext110=wrap(potionNext110,()=>potion110,r=>r.ok&&r.i===3);
 weighNext111=wrap(weighNext111,()=>weigh111,r=>r.ok&&r.i===3);
 pizzaNext112=wrap(pizzaNext112,()=>pizza112,r=>r.ok&&r.i===pizzaTasks112.length-1);
})();
