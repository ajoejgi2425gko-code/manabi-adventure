/* Normal quiz: commit answer, reward and review records together; restore on save failure. */
(()=>{
 const restore=(target,snapshot)=>{for(const k of Object.keys(target))delete target[k];Object.assign(target,snapshot)};
 const capture=z=>({...z,seen:z.seen?.slice()}); // preserve identity-bearing references (school owner, question)
 const interactive=z=>['cake','money','clock'].includes(z?.q?.game);
 const eligible=z=>!!(z&&(!z.q?.game&&!z.q?.gamePractice&&z.k!=='trace'||interactive(z))&&app.querySelector('.study687')&&$('feedback'));
 function notice(text){const el=$('feedback')||app.firstElementChild;if(!el)return;el.querySelector('.retry858')?.remove();const p=document.createElement('p');p.className='retry858';p.setAttribute('role','alert');p.textContent=text;el.append(p)}
 function transaction(fn){const persist=save;let requested=false,result,error;save=()=>{requested=true;return true};try{result=fn()}catch(e){error=e}finally{save=persist}let ok=!error;if(ok&&requested){try{ok=persist()!==false}catch(e){error=e;ok=false}}return {ok,result,error}}
 const oldAnswer=answer;
 answer=function(i){const z=session,owner=s;
  if(interactive(z)&&!z.locked&&(z.q.game==='clock'?(hour!==z.q.h||minute!==z.q.m):gameValue!==z.q.c))return;
  if(!eligible(z)||z.locked||!Number.isInteger(i)||!$('choice'+i)||$('choice'+i).disabled||z.q.opts[i]!==z.q.c)return oldAnswer.apply(this,arguments);
  const input=interactive(z)?{gameValue,hour,minute}:null;
  const before=copyRecord(owner),state=capture(z),wrong=[...app.querySelectorAll('[id^="choice"]')].filter(b=>b.disabled).map(b=>b.id);
  const outcome=transaction(()=>oldAnswer.call(this,i));if(outcome.ok)return outcome.result;
  if(s===owner){restore(owner,before);restore(z,state);session=z;renderQ();restore(z,state);if(input){gameValue=input.gameValue;hour=input.hour;minute=input.minute;gamePaint()}for(const id of wrong){const b=$(id);if(b){b.disabled=true;b.classList.add('wrong429')}}notice(input?'ほぞん できなかったよ。もういちど「できた！」を おしてね。':'ほぞん できなかったよ。こたえを もういちど えらんでね。ジュエルは まだ ふえていないよ。')}
  if(outcome.error)throw outcome.error;return false;
 };
 const oldNext=next;
 next=function(){const z=session,owner=s;
  // Special legacy journey/letter transitions have their own state; do not alter them.
  if(!eligible(z)||!z.locked||z.preview||z.school394?.owner!==owner||journeyRun?.z===z||adventureRun?.z===z||letterMode395)return oldNext.apply(this,arguments);
  const before=copyRecord(owner),state=capture(z),nodes=[...app.childNodes];
  const outcome=transaction(()=>oldNext.call(this));if(outcome.ok)return outcome.result;
  if(s===owner){restore(owner,before);restore(z,state);session=z;app.replaceChildren(...nodes);notice('ほぞん できなかったよ。もういちど つぎへ すすんでね。')}
  if(outcome.error)throw outcome.error;return false;
 };
})();
