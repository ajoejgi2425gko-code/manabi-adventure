/* One home destination per action. Original game handlers and save schema unchanged. */
(()=>{
 const destinations=[['school','まほう学校','magic-library.webp',()=>hmPractice295()],['story','ものがたり','bg-castle-night.webp',()=>hmChapters()],['adventure','ぼうけん','royal-garden.webp',()=>hmAdventureHub()],['friends','なかま','ch-aqua.webp',()=>hmFriendClub()],['life','くらし','room-free.webp',()=>hmRoomMenu301()],['shop','おみせ','bg-shop.webp',()=>hmShop()]];
 const base=home; home=function(...args){base(...args);const p=app.querySelector('.home719'),dock=p?.querySelector('.dock231');if(!dock)return;p.classList.add('home728');
 const extra=document.createElement('details');extra.className='homeExtra728';const summary=document.createElement('summary');summary.textContent='メニュー';extra.append(summary);const body=document.createElement('div');body.className='homeExtraBody728';extra.append(body);
 // Keep tutorial, chapter continuation and existing purchase goals, with original listeners.
 const resume=dock.querySelector(".storyLaunch718");if(resume)dock.querySelector(".journey330")?.append(resume);
 for(const el of [...dock.children]){if(el.matches('.homeActions718,.choices301'))continue;body.append(el)}
 const more=[]; // five main destinations; no retired kingdom directories
 for(const [label,fn] of more){const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;body.append(b)}
 dock.remove();p.querySelector(':scope > .nav301')?.remove();const nav=document.createElement('nav');nav.className='homeNav728';nav.setAttribute('aria-label','あそびを えらぶ');
 for(const [key,label,art,fn] of destinations){const b=document.createElement('button');b.type='button';b.dataset.home728=key;const img=document.createElement('img');img.src='assets/'+art;img.alt='';const text=document.createElement('span');text.textContent=label;b.append(img,text);b.onclick=fn;nav.append(b)}
 // Keep the top strip for the player status and a single menu trigger.
 const gate=p.querySelector('.top231 > button[onclick="parentGate()"]');
 if(gate){
  const owner=s;
  gate.removeAttribute('onclick');gate.type='button';gate.textContent='おうちの かたへ';
  gate.setAttribute('aria-label',gate.textContent);
  gate.onclick=()=>{
   if(s!==owner||!gate.isConnected)return;
   extra.open=false;summary.focus();
   HMStudy1425.familyReport(null,()=>parent());
  };
  body.prepend(gate);
 }
 const gems=p.querySelector('.journey232');
 if(gems){
  const link=gems.querySelector('.gemlink235');
  if(link)link.replaceWith(...link.childNodes);
  body.append(gems);
 }
 p.append(nav,extra);if(typeof HMFriends1423!=='undefined')HMFriends1423.invite(p);
 };
})();
