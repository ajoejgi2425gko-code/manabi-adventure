/* dev720: room decorating tray; reuse the existing furniture geometry and save format. */
(()=>{
 const categories=[['furniture','かぐ','🛋'],['wall','かべ','▧'],['floor','ゆか','▱'],['bed','ベッド','🛏'],['curtain','カーテン','🎀'],['light','あかり','✧'],['petbed','ミティのベッド','♡'],['pettoy','おもちゃ','🧸'],['tea','おちゃかい','☕']];
 const make=(tag,cls,text)=>{const e=document.createElement(tag);e.className=cls||'';if(text)e.textContent=text;return e};
 const button=(text,fn,cls='secondary')=>{const b=make('button',cls,text);b.type='button';b.onclick=()=>{if(b.isConnected)fn()};return b};
 let category='furniture',owner=null,wideView=false,history=null,trayScroll=0,undos=[],previous=null;
 const snapshot=()=>({positions:roomPositions499().map(v=>({...v})),active:{...HMCatalog349.read(s.hmCatalog349).active}});
 function record(){const now=snapshot();if(previous&&JSON.stringify(previous)!==JSON.stringify(now)){undos.push(previous);if(undos.length>20)undos.shift()}previous=now;}
 function undoAll(){if(owner!==s||!undos.length)return;const old=undos.pop(),n=HMCatalog349.read(s.hmCatalog349);for(const slot of ['wall','floor']){const id=old.active[slot];if(id&&n.owned.includes(id))n.active[slot]=id;else delete n.active[slot]}s.hmCatalog349=n;s.roomFree499=old.positions;s.roomFurniture501=true;roomPick499=null;roomSelected499=-1;roomUndo499=null;history=null;previous=snapshot();save();roomOpen61()}
 const slotOf=d=>d.slot||HMCatalog349.items[d.id]?.slot||(d.id==='chandelier565'?'light':'furniture');
 const entry=roomEdit348;roomEdit348=function(...a){category='furniture';owner=s;wideView=false;history=null;trayScroll=0;undos=[];previous=null;return entry(...a)};
 const commit=roomCommit499;roomCommit499=function(a){if(owner===s&&roomMode348)history={kind:'furniture',owner:s};return commit(a)};
 const prevOpen=roomOpen61;
 function art(slot,id){const files={wall:['rose','moon','mint','lavender','peach','pearl'],floor:['berry','sky','honey','lilac','peachfloor','cream']};if(files[slot]?.includes(id))return `assets/finish687-${slot}-${id}.webp`;if(['aqua','lemon','snow'].includes(id))return `assets/finish690-${slot}-${id}.webp`;if(id==='jade')return 'assets/finish694-floor-jade.webp';const im=HMCatalog349.items[id]?.image;return im?assetURL690(im):'assets/room-free.webp'}
 function chooseFinish(slot,id){const n=HMCatalog349.read(s.hmCatalog349);if(id!=='original'&&(!n.owned.includes(id)||HMCatalog349.items[id]?.slot!==slot))return;const old=n.active[slot];if(old===id||(!old&&id==='original'))return;history={kind:'finish',owner:s,slot,old};if(id==='original')delete n.active[slot];else n.active[slot]=id;s.hmCatalog349=n;save();roomPick499=null;roomSelected499=-1;roomOpen61()}
 function restoreFinish(){if(history?.owner!==s||history.kind!=='finish')return;const n=HMCatalog349.read(s.hmCatalog349);if(history.old&&n.owned.includes(history.old))n.active[history.slot]=history.old;else delete n.active[history.slot];s.hmCatalog349=n;history=null;roomUndo499=null;save();roomOpen61()}
 roomOpen61=function(...a){prevOpen(...a);const p=app.querySelector('.roomEditScene715'),stage=p?.querySelector('.roomFree499'),view=p?.querySelector('.sceneView715'),controls=p?.querySelector('.sceneControls715'),top=p?.querySelector('.sceneTop715'),body=p?.querySelector('.sceneBody715'),items=p?.querySelector('.roomChoices499');if(!stage||!view||!controls||!top||!body||!items)return;
 if(owner!==s){owner=s;category='furniture';history=null;wideView=false;trayScroll=0;roomUndo499=null;undos=[];previous=null}record();
 if(roomPick499){const d=roomCatalog499().find(x=>x.id===roomPick499);if(d)category=slotOf(d)}
 p.classList.add('room720');p.classList.toggle('roomViewOnly720',wideView);
 const catalog=roomCatalog499(),n=HMCatalog349.read(s.hmCatalog349),placed=roomPositions499(),all=[...items.querySelectorAll('button[data-id]')],hint=controls.querySelector('.roomHint499'),count=controls.querySelector('.roomCount511');
 const remove=controls.querySelector('#roomRemove499'),undo=controls.querySelector('#roomUndo499'),small=controls.querySelector('#roomSmall504'),big=controls.querySelector('#roomBig504'),fit=controls.querySelector('.roomSpace719 button'),done=controls.querySelector('.roomDone498'),shop=controls.querySelector('.roomShop555');
 // Move existing handler-bound nodes rather than cloning them. Keep other legacy routes reachable via the existing shop.
 const left=make('div','roomTools720'),right=make('div','roomInfo720'),tray=make('div','roomTray720'),tabs=make('div','roomTabs720'),shelf=make('div','roomShelf720'),actions=make('div','roomActions720');
 const toggle=button(wideView?'かぐを えらぶ':'ひろく みる',()=>{wideView=!wideView;p.classList.toggle('roomViewOnly720',wideView);toggle.textContent=wideView?'かぐを えらぶ':'ひろく みる';toggle.setAttribute('aria-expanded',String(!wideView))});toggle.setAttribute('aria-expanded',String(!wideView));top.append(toggle);
 const wallet=make('span','roomWallet720',`◆ ${hmWallet295().jewels} ジュエル`);top.append(wallet);
 if(hint)right.append(hint);if(count)right.append(count);
 const selected=placed[roomSelected499];if(selected)right.append(make('strong','roomSelected720',catalog.find(d=>d.id===selected.id)?.name));
 if(small){small.textContent='− ちいさく';left.append(small)}if(big){big.textContent='＋ おおきく';left.append(big)}if(fit){fit.textContent='かぐを まとめる';left.append(fit)}
 if(undo){undo.disabled=!undos.length;undo.onclick=()=>{if(undo.isConnected)undoAll()};undo.textContent='↶ もどす';undo.title=`あと ${undos.length}かい もどせる`;actions.append(undo)}
 if(remove){remove.textContent='しまう';actions.append(remove)}if(done){done.textContent='できた！';actions.append(done)}if(shop){shop.textContent='お店';top.insertBefore(shop,wallet)}
 const help=make('p','roomHelp720',roomPick499?'おきたい ばしょを タッチしてね。':selected?'かぐを ひっぱって うごかそう。':'かぐを えらぼう。');right.append(help);
 const icons={furniture:'assets/furn644-1.webp',wall:'assets/finish687-wall-rose.webp',floor:'assets/finish687-floor-cream.webp',bed:'assets/bed711-pink.webp',curtain:'assets/furniture-curtainrose.webp',light:'assets/furniture-lightheart.webp',petbed:'assets/furniture-petbed.webp',pettoy:'assets/furniture-pettoy.webp',tea:'assets/tea-627-pot.png'};
 const ribbon=make('img','roomRibbon720');ribbon.src=teaRibbon650();ribbon.alt='リボン';stage.append(ribbon);
 for(const [key,label,icon] of categories){const b=button('',()=>{category=key;trayScroll=0;roomPick499=null;roomSelected499=-1;roomOpen61()});b.dataset.category720=key;b.setAttribute('aria-pressed',String(category===key));const im=make('img','roomIcon721');im.src=icons[key];im.alt='';b.append(im,make('span','',label));tabs.append(b)}
 const scroll=()=>{trayScroll=items.scrollLeft};items.addEventListener('scroll',scroll,{passive:true});items.classList.add('roomItems720');
 if(category==='wall'||category==='floor'){
  items.replaceChildren();for(const id of ['original',...n.owned.filter(k=>HMCatalog349.items[k]?.slot===category)]){const d=HMCatalog349.items[id],b=button('',()=>{trayScroll=items.scrollLeft;chooseFinish(category,id)});b.dataset.finish720=id;b.setAttribute('aria-pressed',String(id===(n.active[category]||'original')));const im=make('img','');im.src=art(category,id);im.alt='';b.append(im,make('small','',d?.name||'もとの もよう'));items.append(b)}
  if(hint)hint.textContent='すきな もようを えらぼう';if(remove)remove.disabled=true;
 }else{
  for(const b of all){const d=catalog.find(x=>x.id===b.dataset.id);if(!d||slotOf(d)!==category){b.remove();continue}const old=b.onclick;b.onclick=e=>{trayScroll=items.scrollLeft;old.call(b,e)};const label=b.querySelector('small');if(label)label.textContent=d.name;b.title=d.name;b.classList.toggle('placed720',placed.some(v=>v.id===d.id));}
  if(!items.children.length)items.append(make('p','roomEmpty720','まだ もっていないよ。お店で さがそう！'));
 }
 const place=button(roomPick499?'おく ばしょを えらぶ':'おく',()=>{const pick=roomPick499;if(!pick)return;const a=roomPositions499();const existing=a.findIndex(v=>v.id===pick);if(existing>=0){roomSelected499=existing;roomPick499=null;roomOpen61();return}const [w,h]=roomSize526(pick),candidates=[];for(const y of roomWall534(pick)?[24,38,12]:[76,88,65])for(const x of [27,75,50,13,87])candidates.push(roomFit511({id:pick,x,y,scale:1}));const overlap=v=>a.reduce((sum,o)=>{if(o.id==='rug565'||pick==='rug565'||roomWall534(o.id)!==roomWall534(pick))return sum;const [ow,oh]=roomSize526(o.id);return sum+Math.max(0,(w*v.scale+ow*o.scale)/2-Math.abs(v.x-o.x))*Math.max(0,(h*v.scale+oh*o.scale)/2-Math.abs(v.y-o.y))},0);candidates.sort((x,y)=>overlap(x)-overlap(y));a.push(candidates[0]);roomSelected499=a.length-1;roomPick499=null;roomCommit499(a);roomOpen61()},'place721');place.textContent='おく';place.disabled=!roomPick499||category==='wall'||category==='floor';place.title='あいている ばしょに おく';actions.prepend(place);
 const arrows=delta=>{items.scrollBy({left:delta*items.clientWidth*.75,behavior:'auto'});trayScroll=items.scrollLeft};shelf.append(button('‹',()=>arrows(-1),'roomArrow720'),items,button('›',()=>arrows(1),'roomArrow720'),actions);tray.append(tabs,shelf);
 controls.replaceChildren(tray);body.append(left,right);requestAnimationFrame(()=>{if(items.isConnected){items.scrollLeft=trayScroll;const active=tabs.querySelector('[aria-pressed="true"]');if(active){const a=active.getBoundingClientRect(),r=tabs.getBoundingClientRect();if(a.left<r.left||a.right>r.right)tabs.scrollLeft+=a.left-r.left}}});
 };
 // One entry for the same activity. No separate wall/floor submenus are needed.
 window.roomDecor690=function(){roomEdit348()};
})();
