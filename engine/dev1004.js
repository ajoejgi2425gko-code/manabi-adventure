/* dev1004: use seated artwork for tea, modernize treasure and invitation routes. */
(()=>{
 const E=(tag,cls='',txt='')=>Object.assign(document.createElement(tag),{className:cls,textContent:txt});
 const B=(txt,fn)=>Object.assign(E('button','',txt),{type:'button',onclick:fn});
 // dev1011: append new trial designs; never shift legacy saved wardrobe indexes.
 for(const item of [["stella1011-princess.webp","おひめさま",3],["stella1011-tea.webp","おちゃかい",6]]){if(!friendLooks552.stella.includes(item[0])){friendOutfits703.stella.push(item);friendLooks552.stella.push(item[0])}}
 const seat={ribbon:'ch-ribbon-casual-seat688.webp',aqua:'ch-aqua-casual-seat692.webp',flare:'ch-flare-casual-seat688.webp',flora:'ch-flora-casual-seat688.webp',luna:'ch-luna-casual-seat692.webp',stella:'ch-stella-casual-seat688.webp'};
 const tea=teaRender357;
 teaRender357=function(...a){const ret=tea.apply(this,a),stage=app.querySelector('.teaStage622'),r=teaRun357;if(!stage||!r)return ret;const imgs=stage.querySelectorAll(':scope > img');for(const [i,f] of ['ribbon',r.friend].entries()){if(!seat[f]||!imgs[i])continue;const special=f==='ribbon'&&!s.hmCloset866?.active&&teaRibbon650()==='assets/dress644-5.webp';const teaOutfits={aqua:'art703-3099-06.webp',flare:'art703-3100-06.webp',flora:'flora663-6.webp',luna:'art703-3102-06.webp',stella:'stella1011-tea.webp'};const guestTea=!!teaOutfits[f]&&friendLook552(f)===teaOutfits[f];imgs[i].src='assets/'+(special?'tea1004-ribbon-seat.webp':guestTea?(f==='stella'?'tea1011-stella-seat.webp':'tea1004-'+f+'-seat.webp'):seat[f]);imgs[i].classList.add('seat688',i?'guest688':'host688');}stage.classList.add('seating688','teaSeated1004');const back=app.querySelector('.teaBack739');if(back)back.onclick=()=>friend(r.friend);const controls=app.querySelector('.sceneTeaControls714');if(controls){const note=E('p','teaNote1004',[!s.hmCloset866?.active&&teaRibbon650()==='assets/dress644-5.webp'?'リボンは おちゃかい服。':'リボンは ふだんぎ。',['assets/tea1004-'+r.friend+'-seat.webp','assets/tea1011-stella-seat.webp'].includes(imgs[1]?.getAttribute('src'))?'なかまは おちゃかい服。':'なかまは ふだんぎ。'].join(' '));controls.append(note)}return ret};
 function friend(f){hmFriendClub();if(f)app.querySelector(`[data-friend734="${f}"]`)?.click()}
 function shell(p,title,back,bg='magic-library.webp'){const status=p.querySelector('.status299');const nodes=[...p.children].filter(x=>!x.matches('h2,.status299,.hmNav,.nav301,.nav299'));const top=E('header','top734');top.append(B('‹ もどる',back),E('h2','',title));if(status)top.append(status);const body=E('div','body734 treasure1004'),list=E('div','list734 treasureList1004');list.append(...nodes);body.append(list);p.classList.add('screen734');p.style.setProperty('--bg734',`url('${new URL('assets/'+bg,document.baseURI).href}')`);p.replaceChildren(top,body);return list}
 let treasureBack=()=>friend();
 const treasure=hmTreasure505;
 function openTreasure(){const from=app.querySelector('.friends734'),room=app.querySelector('.roomScene715,[data-room-visit756="ribbon"],[data-room-editor755="ribbon"]'),f=from?.querySelector('[data-friend734][aria-pressed="true"]')?.dataset.friend734;if(from)treasureBack=()=>friend(f);else if(room)treasureBack=()=>hmPersonalRoom();else if(!app.querySelector('.treasure1004'))treasureBack=()=>friend();treasure();const p=app.querySelector('.hmPanel');if(!p)return;const list=shell(p,'友情と ぼうけんの 宝物',treasureBack,'ribbon-room.webp');for(const b of list.querySelectorAll('button[onclick]')){const a=b.getAttribute('onclick');if(a==='hmPersonalRoom()')b.textContent='おへやを みる';}}
 hmTreasure505=hmTreasure310=hmTreasure311=hmKeepsakeBox=openTreasure;
 hmGiftDisplay505=function(f){const n=HMDisplay.toggle(hmState(),f);if(n&&!hmCommit865(n))return;openTreasure()};
 hmKeepsakeCollect=function(f){const n=HMKeepsakes.collect(hmState(),f);if(n&&!hmCommit865(n))return;openTreasure()};
 hmDisplayToggle311=function(id){
  const a=HMDisplay311.toggle(s.hmDisplay311,HMRewards310.owned(hmState()),id);
  if(a===null)return;
  const list=app.querySelector('.treasureList1004');
  if(!list)return;
  if(commitFields1399({hmDisplay311:a})){openTreasure();return}
  list.querySelector('.failure1399')?.remove();
  const msg=document.createElement('p');
  msg.className='failure1399';
  msg.setAttribute('role','alert');
  msg.textContent='ほぞん できなかったよ。もういちど ためしてね。';
  const button=list.querySelector('button[onclick="hmDisplayToggle311(\''+id+'\')"]');
  if(button)button.after(msg);else list.prepend(msg);
 };
 const page=hmPage;hmPage=function(title,...a){const ret=page.call(this,title,...a);if(title==='おへやに よぼう'){const p=app.querySelector('.hmPanel');if(p){const f=app.dataset.lastFriend1004;shell(p,title,()=>friend(f),'ribbon-room.webp');}}return ret};
 const club=hmFriendClub;hmFriendClub=function(...a){const ret=club.apply(this,a);const refresh=()=>{const f=app.querySelector('[data-friend734][aria-pressed="true"]')?.dataset.friend734;const img=app.querySelector('.portrait734 img');if(f&&img&&Object.hasOwn(friendLooks552,f)&&HMLife.available(hmState(),f))img.src='assets/'+friendLook552(f)};for(const b of app.querySelectorAll('[data-friend734]'))b.addEventListener('click',()=>{app.dataset.lastFriend1004=b.dataset.friend734;refresh()});refresh();return ret};
 // Long outings used a separate compact legacy shell even after short conversations were migrated.
 const outing=hmFriendStoryRender;
 hmFriendStoryRender=function(...a){const ret=outing.apply(this,a),r=hmFriendRun,p=app.querySelector('.hmPanel'),frame=p?.querySelector('.outing924');if(!r||r.owner!==s||!frame)return ret;
  const top=E('header','top734');top.append(B('‹ なかま',()=>{if(hmFriendRun!==r)return;hmFriendRun=null;if(r.replay914&&r.origin914==='book')friendshipBook510(r.f);else friend(r.f)}),E('h2','',HMFriendScenes[r.f][0]));const status=p.querySelector('.status299');if(status)top.append(status);
  const body=E('div','body734 outing1004'),content=frame.querySelector('.outingContent924');for(const child of [...p.children]){if(child===frame||child===status||child.matches('h2,.hmNav,.nav301,.nav299'))continue;content.append(child)}body.append(frame);p.classList.add('screen734');p.style.setProperty('--bg734',`url('${new URL('assets/ribbon-room.webp',document.baseURI).href}')`);p.replaceChildren(top,body);return ret};
 const commit=hmFriendCommit;hmFriendCommit=function(...a){const r=hmFriendRun,owner=s,ret=commit.apply(this,a);if(ret===true&&r&&!r.replay914&&owner===s&&hmFriendRun===null)friend(r.f);return ret};
 // A successful invitation must not jump to the old single-card screen either.
 hmGuestVisit=function(f,prepared=null){const fromRoom=!!app.querySelector('.roomScene715,[data-room-editor755],[data-room-visit756]');const n=HMRoomGuests.visit(prepared||hmState(),f);if(!n)return false;const had=Object.hasOwn(s,'roomFriend736'),old=s.roomFriend736;s.roomFriend736=f;if(!hmCommit865(n)){if(had)s.roomFriend736=old;else delete s.roomFriend736;return false}
  hmPage('おへやで いっしょに','');const p=app.querySelector('.hmPanel');if(!p)return true;const status=p.querySelector('.status299'),top=E('header','top734');top.append(B(fromRoom?'‹ おへや':'‹ なかま',()=>fromRoom?hmPersonalRoom():friend(f)),E('h2','','おへやで いっしょに'));if(status)top.append(status);
  const body=E('div','body734 outing1004'),frame=E('section','outing924'),art=E('div','outingArt924'),visual=E('div','hmScene'),content=E('div','outingContent924');visual.style.backgroundImage="url('assets/ribbon-room.webp')";
  for(const [src,name] of [[teaRibbon650(),'リボン'],['assets/'+friendLook552(f),hmFriendNames[f]]]){const img=E('img');img.src=src;img.alt=name;visual.append(img);
   // A successful invitation is a greeting, never a general wardrobe substitution.
   const dress=s.hmDressActive644;
   if(name==='リボン'&&!s.hmCloset866?.active&&[2,3,4,5,6].includes(dress)&&HMDress644.read(s.hmDressOwned644).includes(dress)&&src==='assets/dress644-'+dress+'.webp'){
    const pose='assets/exp1178/ribbon-d'+dress+'-wave.webp';img.dataset.greeting1202='wave';img.addEventListener('error',()=>{if(img.getAttribute('src')===pose){delete img.dataset.greeting1202;img.src=src}});img.src=pose;
   }}art.append(visual);const text=E('div','friendBubble620');text.append(E('p','',hmFriendNames[f]+'：'+HMRoomGuests.stories[f][0]),E('p','','リボン：'+HMRoomGuests.stories[f][1]));content.append(text,B('おへやで あそぶ',()=>hmPersonalRoom()));frame.append(art,content);body.append(frame);p.classList.add('screen734');p.style.setProperty('--bg734',`url('${new URL('assets/ribbon-room.webp',document.baseURI).href}')`);p.replaceChildren(top,body);return true};
})();

/* dev1009: migrate remaining room collection and saved-room list without changing their data. */
(()=>{
 const prior=hmPage;
 hmPage=function(title,...args){
  const ret=prior.call(this,title,...args);
  if(title!=='おへやの コレクション'&&title!=='おきにいりの おへや')return ret;
  const p=app.querySelector('.hmPanel');if(!p||p.classList.contains('screen734'))return ret;
  const status=p.querySelector('.status299'),nodes=[...p.children].filter(x=>!x.matches('h2,.status299,.hmNav,.nav301,.nav299'));
  const top=document.createElement('header');top.className='top734';
  const back=document.createElement('button');back.type='button';back.textContent=title==='おへやの コレクション'?'‹ もどる':'‹ おへやへ';back.dataset.roomListBack1025='';back.setAttribute('aria-label',title==='おへやの コレクション'?'コレクションの前の画面へ もどる':'おへやへ もどる');back.onclick=()=>title==='おへやの コレクション'?roomStyle349():hmPersonalRoom();
  const heading=document.createElement('h2');heading.textContent=title;top.append(back,heading);if(status)top.append(status);
  const body=document.createElement('div');body.className='body734 roomList1009';
  const list=document.createElement('div');list.className='list734 roomListContent1009';list.append(...nodes);body.append(list);
  p.classList.add('screen734','roomListPanel1025');p.style.setProperty('--bg734',"url('assets/ribbon-room.webp')");p.replaceChildren(top,body);
  return ret;
 };
})();

/* dev1010: restore the letter -> keepsake -> invitation progression from the current roster. */
(()=>{
 const el=(tag,cls='',text='')=>Object.assign(document.createElement(tag),{className:cls,textContent:text});
 const btn=(text,fn)=>Object.assign(el('button','',text),{type:'button',onclick:fn});
 let sender=null;
 function back(){hmFriendClub();if(sender)app.querySelector(`[data-friend734="${sender}"]`)?.click()}
 hmLetterBox=function(f){
  if(Object.hasOwn(HMLetters.messages,f))sender=f;
  else if(!app.querySelector('.letters1010'))sender=app.querySelector('[data-friend734][aria-pressed="true"]')?.dataset.friend734||null;
  const n=hmState(),received=HMLetters.read(n.letters);
  hmPage('仲間からの お手紙','');const p=app.querySelector('.hmPanel');if(!p)return;
  const status=p.querySelector('.status299'),top=el('header','top734');top.append(btn('‹ なかま',back),el('h2','','仲間からの お手紙'));if(status)top.append(status);
  const body=el('div','body734 roomList1009 letters1010'),list=el('div','list734 roomListContent1009');
  list.append(el('p','','なかよし度が 3になると お手紙が とどくよ。5になると 友情の 宝物を もらえるよ。'));
  const keys=Object.keys(HMLetters.messages).filter(k=>HMLife.available(n,k)||received.includes(k));
  if(sender&&keys.includes(sender))keys.splice(keys.indexOf(sender),1),keys.unshift(sender);
  for(const k of keys){const card=el('article','letterCard1010'),img=el('img'),content=el('div');img.src='assets/'+friendLook552(k);img.alt=hmFriendNames[k];content.append(el('h3','',hmFriendNames[k]));
   if(received.includes(k)){content.append(el('p','',HMLetters.messages[k]),el('small','','♡ よんだ お手紙'))}
   else if(HMLetters.available(n,k))content.append(btn('お手紙を ひらく',()=>hmLetterCollect(k)));
   else content.append(el('p','','なかよし度 '+(n.life.bonds[k]||0)+' / 3'));
   if(HMLife.available(n,k))content.append(btn('おてがみと おへんじ',()=>HMFriends1423.open(k,'mail')));card.dataset.letterFriend1010=k;card.append(img,content);list.append(card);
  }
  if(!keys.length)list.append(el('p','','まだ お手紙は ないよ。ものがたりを すすめよう！'));
  list.append(btn('なかまへ もどる',back));body.append(list);p.classList.add('screen734');p.style.setProperty('--bg734',"url('assets/ribbon-room.webp')");p.replaceChildren(top,body);
 };
 hmLetterCollect=function(f){const n=HMLetters.collect(hmState(),f);if(!n)return;if(!hmCommit865(n))return;hmLetterBox()};
 const prior=hmFriendClub;hmFriendClub=function(...a){const ret=prior.apply(this,a),detail=app.querySelector('.friendDetail734');if(!detail)return ret;
  function refresh(){detail.querySelector('[data-letter1010]')?.remove();const f=app.querySelector('[data-friend734][aria-pressed="true"]')?.dataset.friend734,n=hmState();if(!Object.hasOwn(HMLetters.messages,f)||!HMLife.available(n,f))return;
   const read=HMLetters.read(n.letters).includes(f),ready=HMLetters.available(n,f);const b=btn(read?'お手紙を よみかえす':ready?'💌 お手紙が とどいたよ':'お手紙ノート',()=>hmLetterBox(f));b.dataset.letter1010=f;detail.append(b);
  }
  for(const card of app.querySelectorAll('[data-friend734]'))card.addEventListener('click',refresh);refresh();return ret;
 };
})();

/* dev1019: keep Mity's earned fairy form in tea and modernize repeat guest selection. */
(()=>{
 const guest=teaGuest650;
 teaGuest650=function(f,...args){return f==='mity'&&HMMityGrowth913.stage(careRead512(s.care512))===2?'assets/mity913-fairy.webp':guest.call(this,f,...args)};
 const render=teaRender357;
 teaRender357=function(...args){const ret=render.apply(this,args);if(teaRun357?.friend==='mity'){const img=app.querySelector('.teaStage622 > img.fairy622'),note=app.querySelector('.teaNote1004');if(img){img.alt=HMMityGrowth913.stage(careRead512(s.care512))===2?'ようせいの ミティ':'ミティ';}if(note)note.textContent=note.textContent.replace(/なかまは ふだんぎ。$/,'ミティも いっしょ。');}return ret};
 const menu=teaMenu357;
 teaMenu357=function(...args){const selected=teaRun357?.friend||app.querySelector('[data-friend734][aria-pressed="true"]')?.dataset.friend734;const ret=menu.apply(this,args),p=app.querySelector('.hmPanel'),choices=p?.querySelector('.teaGuests357');if(!choices)return ret;
 const top=document.createElement('header');top.className='top734';const back=document.createElement('button');back.type='button';back.textContent='‹ なかま';back.onclick=()=>{hmFriendClub();if(selected)app.querySelector(`[data-friend734="${selected}"]`)?.click()};const title=document.createElement('h2');title.textContent='おちゃかい';top.append(back,title);const status=p.querySelector('.status299');if(status)top.append(status);
 const body=document.createElement('div');body.className='body734 roomList1009';const list=document.createElement('div');list.className='list734 roomListContent1009 teaPick1019';const hint=document.createElement('p');hint.textContent='だれと おちゃかいを する？';list.append(HMTea1421.nextInvitation(),hint,choices);for(const b of choices.querySelectorAll('button'))b.classList.add('card734');body.append(list);p.classList.add('screen734');p.style.setProperty('--bg734',"url('assets/bg-tea-623.webp')");p.replaceChildren(top,body);return ret};
})();
