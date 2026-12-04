/* Art direction: shared visual language for the five destinations. Preserve action handlers and save state. */
(()=>{
 const el=(tag,cls,text='')=>Object.assign(document.createElement(tag),{className:cls,textContent:text});
 const img=(src,alt='')=>Object.assign(el('img',''),{src:'assets/'+src,alt,draggable:false});
 const wrap=(fn,after)=>function(...args){const ret=fn.apply(this,args);after();return ret};
 const medallions={school:'magic-library.webp',story:'bg-castle-night.webp',friends:'ch-aqua.webp',life:'room-free.webp',shop:'bg-shop.webp'};
 home=wrap(home,()=>{const p=app.querySelector('.sceneHome714');if(!p)return;p.classList.add('heartHome766');for(const b of p.querySelectorAll('.homeNav728 button')){const icon=b.querySelector('img');if(!icon||b.querySelector('.medal766'))continue;const med=el('span','medal766');icon.replaceWith(med);med.append(icon);med.setAttribute('aria-hidden','true');} });
 hmFriendClub=wrap(hmFriendClub,()=>{const body=app.querySelector('.friends734');if(!body)return;body.closest('.screen734').classList.add('heartFriends766');const roster=body.querySelector('.roster734');if(roster&&!roster.querySelector('.rosterTitle766'))roster.prepend(el('h3','rosterTitle766','なかまを えらぼう'));});
 hmShop=wrap(hmShop,()=>{const body=app.querySelector('.shop734');if(!body)return;body.closest('.screen734').classList.add('heartShop766');});
 hmRoomMenu301=wrap(hmRoomMenu301,()=>{const body=app.querySelector('.life734');if(!body)return;body.closest('.screen734').classList.add('heartLife766');});
 hmChapters=wrap(hmChapters,()=>{const body=app.querySelector('.body734:has(.storySide734)');if(!body)return;body.closest('.screen734').classList.add('heartStory766');const backgrounds=['bg-pond-after.webp','bg-ball.webp','bg-forest.webp','bg-dream-after.webp','bg-star-after.webp','bg-castle-night.webp','royal-garden.webp'];[...body.querySelectorAll('.chapter285')].forEach((chapter,i)=>{const summary=chapter.querySelector('summary');if(summary&&!summary.querySelector('.chapterArt766')){const art=img(backgrounds[i]||backgrounds[0]);art.className='chapterArt766';summary.prepend(art)}});const side=body.querySelector('.storySide734');if(side&&!side.querySelector('.storyCast766')){const art=img('ch-ribbon-magic.webp','リボン');art.className='storyCast766';side.prepend(art)}});
 gradeMenu45=wrap(gradeMenu45,()=>{const hero=app.querySelector('.academyHero291');if(!hero)return;hero.closest('.academy718')?.classList.add('heartSchool766');});
})();
