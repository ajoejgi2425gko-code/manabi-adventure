function schoolProgress400(i,locked,total=5){return Math.max(0,Math.min(total,(Number(i)||0)+(locked?1:0)))}
if(typeof module!=='undefined')module.exports=schoolProgress400;
if(typeof renderQ!=='undefined'){
const render400=renderQ;renderQ=function(){render400();if(!session||session.preview||!session.school394)return;const f=$('feedback');if(!f)return;const n=schoolProgress400(session.i,session.locked,session.count610||5);f.insertAdjacentHTML('beforebegin',`<div class="school400" role="status"><strong>まほうの 光 ${n} / ${session.count610||5}</strong><div aria-hidden="true">${Array.from({length:session.count610||5},(_,i)=>`<span class="${i<n?'on400':''}">${i<n?'✦':'✧'}</span>`).join('')}</div></div>`)};
const answer400=answer;answer=function(i){const z=session,was=z?.locked;answer400(i);if(!z?.school394||z.preview||was||!z.locked||session!==z)return;const p=app.querySelector('.school400');if(p){const n=schoolProgress400(z.i,true,z.count610||5);p.querySelector('strong').textContent=`まほうの 光 ${n} / ${session.count610||5}`;const star=p.querySelectorAll('span')[n-1];if(star){star.textContent='✦';star.classList.add('on400','new400')}}};
const start400=schoolStart394;schoolStart394=function(k){start400(k);if(session?.school394)renderQ()};
const letter400=letterStart395;letterStart395=function(){letter400();if(session?.school394)renderQ()};
}
