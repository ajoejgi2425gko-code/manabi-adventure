/* v781: venue art only. Do not modify curriculum, rewards or save keys. */
(()=>{
 const wrap=(f,after)=>function(...args){const r=f.apply(this,args);after();return r};
 const travel=()=>{const p=app.querySelector(':scope > .panel');if(!p)return;p.classList.add('travel781');if(p.querySelector('button[onclick^="englishPick70("]')){p.classList.add('travelQuiz781');const buttons=[...p.querySelectorAll(':scope > button')].filter(b=>!b.classList.contains('englishListen702'));if(buttons.length){const actions=document.createElement('div');actions.className='travelActions781';actions.append(...buttons);p.append(actions)}}if(eng70?.i===eng70?.qs.length&&p.querySelector('button[onclick="englishMenu70()"]')&&!p.querySelector('button[onclick^="englishPick70("]')&&!p.querySelector('button[onclick^="englishPreview70("]')&&!p.querySelector('button[onclick^="englishStart70("]')){const h=p.querySelector('h2');if(h)h.textContent='英語旅行クリア！';}};
 englishMenu70=wrap(englishMenu70,travel);
 englishPreview70=wrap(englishPreview70,travel);
 englishRender70=wrap(englishRender70,travel);
 renderQ=wrap(renderQ,()=>{if(letterMode395&&session&&session.k==='read')app.querySelector('.practice712')?.classList.add('post781')});
 next=wrap(next,()=>{const p=app.querySelector('.practiceResult712');if(p&&!session)p.classList.add('success781')});
})();
