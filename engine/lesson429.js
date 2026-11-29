/* Presentation only; existing answer and reward logic remains authoritative. */
if(typeof renderQ!=='undefined'){
const render429=renderQ;renderQ=function(){render429();const f=$('feedback'),p=f?.closest('.panel');if(!p||!session)return;p.classList.add('lesson429');const choices=p.querySelector('.choices');if(choices&&!session.q.game&&session.k!=='trace'&&session.q.opts.some(o=>String(o).length>9))choices.classList.add('long429');f.setAttribute('aria-live','polite');};
const answer429=answer;answer=function(i){const z=session,b=$('choice'+i);const was=z?.locked;answer429(i);if(!z||was||session!==z||!b)return;const f=$('feedback');if(!f)return;if(z.locked){f.classList.add('correct429');f.classList.remove('retry429');const n=$('next');if(n)n.classList.add('ready429');}else if(b.disabled){b.classList.add('wrong429');f.classList.add('retry429');if(!f.textContent.startsWith('もういちど'))f.prepend('もういちど かんがえよう。 ');}};
}
