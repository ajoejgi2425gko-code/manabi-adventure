/* One home destination per action. Original game handlers and save schema unchanged. */
(()=>{
 const destinations=[['school','まほう学校','magic-library.webp',()=>hmPractice295()],['story','ものがたり','bg-castle-night.webp',()=>hmChapters()],['adventure','ぼうけん','royal-garden.webp',()=>hmAdventureHub()],['friends','なかま','ch-aqua.webp',()=>hmFriendClub()],['life','くらし','room-free.webp',()=>hmRoomMenu301()],['shop','おみせ','bg-shop.webp',()=>hmShop()]];
 const base=home; home=function(...args){base(...args);const p=app.querySelector('.home719'),dock=p?.querySelector('.dock231');if(!dock)return;p.classList.add('home728');
 const extra=document.createElement('details');extra.className='homeExtra728';const summary=document.createElement('summary');summary.textContent='メニュー';extra.append(summary);const body=document.createElement('div');body.className='homeExtraBody728';extra.append(body);
 // Keep tutorial, chapter continuation and existing purchase goals, with original listeners.
 const resume=dock.querySelector(".storyLaunch718");if(resume)dock.querySelector(".journey330")?.append(resume);
 for(const el of [...dock.children]){if(el.matches('.homeActions718,.choices301'))continue;body.append(el)}
 const more=[['ミティ',()=>hmMityLife()],['アルバム',()=>hmDiary()],['王国の 地図',()=>hmWorldMap()],['クエスト手帳',()=>hmJournal299()],['舞踏会',()=>hmBall316()],['宝物ノート',()=>hmCollection()]];
 for(const [label,fn] of more){const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;body.append(b)}
 dock.remove();p.querySelector(':scope > .nav301')?.remove();const nav=document.createElement('nav');nav.className='homeNav728';nav.setAttribute('aria-label','あそびを えらぶ');
 for(const [key,label,art,fn] of destinations){const b=document.createElement('button');b.type='button';b.dataset.home728=key;const img=document.createElement('img');img.src='assets/'+art;img.alt='';const text=document.createElement('span');text.textContent=label;b.append(img,text);b.onclick=fn;nav.append(b)}
 p.append(nav,extra);
 };
})();
