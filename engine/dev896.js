/* dev896: readable friendship roster and clock guidance. No new assets or reward rules. */
(()=>{
 'use strict';
 const make=(tag,cls,text='')=>Object.assign(document.createElement(tag),{className:cls,textContent:text});
 const heart=(value,compact=false)=>{
  const n=Math.max(0,Math.min(HMLife.bondMax,Number(value)||0)),box=make('span',compact?'bondMini896':'bondFull896');
  box.setAttribute('aria-label','なかよし度 '+n+' / '+HMLife.bondMax);
  const row=make('span','bondHearts896');
  for(let i=0;i<5;i++){const h=make('span','bondHeart896','♥');h.style.setProperty('--fill896',Math.max(0,Math.min(100,(n*5/HMLife.bondMax-i)*100))+'%');row.append(h)}
  row.setAttribute('aria-hidden','true');box.append(row,make('span','bondCount896',n+'/'+HMLife.bondMax));return box;
 };
 const club=hmFriendClub;
 hmFriendClub=function(...args){
  const ret=club.apply(this,args),body=app.querySelector('.friends734'),roster=body?.querySelector('.roster734'),detail=body?.querySelector('.friendDetail734'),owner=s;
  if(!roster||!detail)return ret;
  body.classList.add('friends896');
  const cards=[...roster.querySelectorAll('[data-friend734]')];
  for(const b of cards){const im=b.querySelector('img');if(im){const crop=make('div','friendFace896');im.replaceWith(crop);crop.append(im)}}
  function refresh(){
   if(owner!==s||!body.isConnected)return;
   const n=hmState(),selected=cards.find(b=>b.getAttribute('aria-pressed')==='true'),f=selected?.dataset.friend734;
   for(const b of cards){
    const k=b.dataset.friend734,locked=k!=='mity'&&!HMLife.available(n,k);
    b.classList.toggle('friendLocked896',locked);
    b.querySelector('.bondMini896,.friendBadge896')?.remove();
    b.append(k==='mity'?make('small','friendBadge896','おせわ'):locked?make('small','friendBadge896','まだ あえないよ'):heart(n.life.bonds[k],true));
   }
   if(!f)return;
   detail.querySelector('.bondPanel896')?.remove();
   const previous=[...detail.querySelectorAll(':scope > p')].find(e=>e.textContent.includes('なかよし度'));
   if(previous){const panel=make('div','bondPanel896');panel.append(make('strong','','なかよし度'),heart(n.life.bonds[f]));previous.replaceWith(panel)}
   const buttons=[...detail.querySelectorAll(':scope > button')];
   for(const b of buttons){
    const text=b.textContent;
    b.classList.toggle('friendMain896',/おはなし|おせわ|ものがたりへ/.test(text));
    b.classList.toggle('friendExtra896',/おへやに よぶ|とくべつな おでかけ/.test(text));
   }
   if(f==='mity'||!HMLife.available(n,f))return;
   const order=[/おはなし/,/^おへや$/,/きせかえ/,/^おちゃかい$/, /おくる/,/とくべつな/,/おへやに よぶ/];
   const rank=b=>{const i=order.findIndex(r=>r.test(b.textContent.trim()));return i<0?99:i};
   buttons.sort((a,b)=>rank(a)-rank(b));detail.append(...buttons);HMFriends1423.entry(detail,f);detail.scrollTop=0;
  }
  for(const b of cards)b.addEventListener('click',refresh);
  refresh();return ret;
 };
 function clockGuide(){
  const p=app.querySelector('.clock765'),z=clock96;if(!p||!z||z.i>=z.tasks.length)return;
  const target=z.tasks[z.i],teacher=p.querySelector('.clockTeacher762 .guideText762 p'),mode=p.querySelector('.clockHands762'),dial=p.querySelector('.clock96');
  const update=()=>{
   const hand=mode?.querySelector('[aria-pressed=true]')?.dataset.hand;
   if(mode){mode.dataset.active896=hand||'minute';mode.querySelector('p').textContent=hand==='hour'?'みじかい はりを うごかすよ。':'ながい はりを うごかすよ。'}
  };
  if(mode){for(const b of mode.querySelectorAll('button[data-hand]'))b.addEventListener('click',update);update()}
  if(dial){const short=dial.querySelector('path[stroke="#a64a9a"],path[stroke="#7955a8"]');const long=dial.querySelector('path[stroke="#277b92"]');short?.setAttribute('stroke','#bf3988');long?.setAttribute('stroke','#277b92')}
  if(teacher){
   if(z.ok)teacher.textContent=clockText96(target)+'、ぴったり！ みじかい はりは「じ」、ながい はりは「ふん」だよ。';
   else if(z.hint){
    const h=Math.floor(z.t/60)===Math.floor(target/60),m=z.t%60===target%60;
    teacher.textContent=h?'みじかい はりは あっているよ。ながい はりを 5ふんずつ かぞえてみよう。':m?'ながい はりは あっているよ。みじかい はりの じを たしかめよう。':'みじかい はりで「じ」、ながい はりで「ふん」を それぞれ たしかめよう。';
   }
  }
  const legend=[...p.querySelectorAll('.clockView761 > p')].find(e=>e.textContent.includes('短い針')&&e.textContent.includes('長い針'));
  if(legend)legend.textContent='ピンク：みじかい はり　青：ながい はり';
  if(z.ok){const next=p.querySelector('button[onclick="clockNext96()"]');if(next)next.textContent='つぎへ';}
 }
 const render=clockRender96;clockRender96=function(...args){const ret=render.apply(this,args);clockGuide();return ret};
 const wrap=(fn,kind)=>function(...args){
  const old=app.querySelector('.clock765'),active=document.activeElement,action=old?.contains(active)?active.getAttribute('onclick'):null,owner=s;
  const ret=fn.apply(this,args);
  if(action&&owner===s&&old&&!old.isConnected){
   const p=app.querySelector('.clock765');if(p){
    const wanted=kind==='check'&&clock96.ok?'clockNext96()':kind==='next'?'clockMove96(-60)':action;
    [...p.querySelectorAll('button:not(:disabled)')].find(b=>b.getAttribute('onclick')===wanted)?.focus({preventScroll:true});
   }
  }
  return ret;
 };
 clockMove96=wrap(clockMove96,'move');clockCheck96=wrap(clockCheck96,'check');clockNext96=wrap(clockNext96,'next');
})();
