/* One room editor for all six residents; save adapters stay character/profile-specific. */
const HMRoom755=Object.freeze({
 ids:Object.freeze(['ribbon','aqua','flare','flora','luna','stella']),
 compact(list,fit){return list.map(v=>(HMRoomWindow772.isCurtain(v.id)||HMRoom816.isWindow(v.id))?{...v}:fit({...v,scale:Math.max(.5,v.scale*.75)}))},
 windowPosition(list,id,fit){if(!HMRoomWindow772.isCurtain(id))return list;return [...list.filter(v=>!HMRoomWindow772.isCurtain(v.id)),fit({id,x:12,y:26,scale:1.3})]},
 // Normalized horizontal bounds use the flat-room drawing aspect, not the original square stage.
 autoPosition(list,id,size,wall,fit){
  if(typeof HMRoom901!=='undefined'&&HMRoom901.eligible(id,wall)&&!list.some(v=>v.id===id))
   return HMRoom901.place(list,id,size,wall,fit,()=>list);

  if(list.some(v=>v.id===id))return list;
  const ratio=941/1672,positions=[],seen=new Set(),isWall=wall(id);
  const box=v=>{const [w,h]=size(v.id),k=v.scale||1,curtain=HMRoomWindow772.isCurtain(v.id);return {w:w*k*ratio*(curtain?1.09:1),h:h*k*(curtain?1.04:1)}};
  const overlap=v=>{const b=box(v);return list.reduce((sum,o)=>{if(o.id==='rug565'||id==='rug565'||wall(o.id)!==isWall)return sum;const a=box(o);return sum+Math.max(0,Math.min(v.x+b.w/2,o.x+a.w/2)-Math.max(v.x-b.w/2,o.x-a.w/2))*Math.max(0,Math.min(v.y+b.h/2,o.y+a.h/2)-Math.max(v.y-b.h/2,o.y-a.h/2))},0)};
  for(const y of isWall?[24,38,12,30,18,44]:[76,88,65,82,70,94])for(const x of [27,75,50,13,87,39,62,20,80,6,94]){
   const v=fit({id,x,y,scale:1}),key=`${v.x}/${v.y}`;if(seen.has(key))continue;seen.add(key);positions.push({v,score:overlap(v)});
  }
  positions.sort((a,b)=>a.score-b.score);return [...list,positions[0].v];
 },
 shopItem(category){return ({furniture:'furn644-1',wall:'rose',floor:'cream',bed:'bedrose',window:'window816-sea',curtain:'curtainrose',light:'lightheart',petbed:'petbed',pettoy:'pettoy',tea:'teatable'})[category]||'furn644-1'},
 key(f){return this.ids.includes(f)?f:null}
});
if(typeof module!=='undefined')module.exports=HMRoom755;
if(typeof app!=='undefined')(()=>{
 const prefs=new WeakMap(),el=(tag,cls='',text='')=>Object.assign(document.createElement(tag),{className:cls,textContent:text});
 const icons={furniture:'assets/furn644-1.webp',wall:'assets/finish687-wall-rose.webp',floor:'assets/finish687-floor-cream.webp',bed:'assets/bed744-rose.webp',window:'assets/window816-basic.webp',curtain:'assets/furniture-curtainrose.webp',light:'assets/furniture-lightheart.webp',petbed:'assets/furniture-petbed.webp',pettoy:'assets/furniture-pettoy.webp',tea:'assets/tea-627-pot.png'};
 const allowed=f=>f==='ribbon'||friendAllowed552(f);
 const roomName=f=>f==='ribbon'?'リボン':HMKingdomData.friends[f].name;
 const pref=f=>{let rooms=prefs.get(s);if(!rooms){rooms=new Map();prefs.set(s,rooms)}if(!rooms.has(f))rooms.set(f,{category:'furniture',view:false,scroll:0,scrollY:0});return rooms.get(f)};
 const makeImage=(src,alt)=>Object.assign(document.createElement('img'),{src,alt});
 // Same resident wrapper, placement and jewellery rendering for editor and Ribbon's existing visit screen.
 function residentData(f){if(f!=='ribbon')return {src:'assets/'+friendLook552(f),jewels:Object.entries(friendJewels553(f))};const i=outfit240(),dress=HMDress644.items.find(d=>d.id===s.hmDressActive644&&HMDress644.read(s.hmDressOwned644).includes(d.id)),coord=HMRoom638.art(s.hmRoomCoord638);return {src:dress?.art||coord||sprites240[i],jewels:dress||coord?[]:jewelOrder531(i).map(k=>[k,[...jewelPosition506(i,k),jewelScale517(i,k)]])}}
 function figure(f,role='resident'){const d=residentData(f),wrap=el('div','roomFigure755 '+(role==='guest'?'roomGuestFigure755 friendGuest736':'roomResident754'));wrap.dataset.roomResident755=f;wrap.dataset.role755=role;const im=makeImage(d.src,roomName(f));wrap.append(im);for(const [k,[x,y,z]] of d.jewels){const j=el('span','roomJewel755');j.dataset.roomJewel=k;j.style.cssText=`left:${x}%;top:${y}%;width:${15*z}%`;j.innerHTML=window.HMWardrobe774?.art(f,k)??jewelry313(k);wrap.append(j)}const fit=()=>{if(!im.naturalWidth||!im.naturalHeight||!wrap.isConnected)return;const w=wrap.clientWidth,h=wrap.clientHeight;if(!w||!h)return;const ratio=window.hmBaseRatio1262?.(d.src,im.getAttribute("src"))||im.naturalWidth/im.naturalHeight;const width=Math.min(w,h*ratio),height=width/ratio;const inner=wrap.querySelector('.roomFigureArt755');if(inner){inner.style.width=width+'px';inner.style.height=height+'px'}};const inner=el('div','roomFigureArt755');inner.append(...wrap.children);wrap.append(inner);window.HMWardrobe774?.decorate(inner,f);im.addEventListener('load',fit);const ro=new ResizeObserver(()=>{if(!wrap.isConnected){ro.disconnect();return}fit()});ro.observe(wrap);return wrap}
 function cast(stage,f){if(!stage||!allowed(f))return;stage.querySelectorAll(':scope > .roomFigure755,:scope > .roomPortrait529,:scope > .roomRibbon720,:scope > .friendPortrait552,:scope > .friendGuest736,:scope > .mityGuest734').forEach(n=>n.remove());stage.append(figure(f));roomApplyFigures1012(stage,f);if(f!=='ribbon')return;if(s.roomMity735===true){const grown=typeof HMMityGrowth913!=='undefined'&&HMMityGrowth913.stage(careRead512(s.care512))===2;const m=makeImage(grown?'assets/mity913-fairy.webp':'assets/mity-normal.webp','ミティ');m.className='mityGuest734 roomMity755';stage.append(m)}const g=s.roomFriend736;if(g&&friendAllowed552(g)&&HMRoomGuests.available(hmState(),g))stage.append(figure(g,'guest'));roomApplyFigures1012(stage,f)}
 window.roomCast755=cast;

 function friendClubReturn756(f){hmFriendClub();app.querySelector('[data-friend734="'+f+'"]')?.click()}
 function invite756(panel,stage,btn){
  const existing=panel.querySelector('.invite734');if(existing){existing.remove();return}
  const detail=el('details','invite734 invite756');detail.open=true;detail.append(el('summary','','おともだちを よぶ'));const list=el('div','inviteList734');detail.append(list);const owner=s;
  function change(key,value){if(owner!==s||!panel.isConnected)return false;const had=Object.hasOwn(s,key),old=s[key];if(value===undefined)delete s[key];else s[key]=value;if(!roomSave1318()){if(had)s[key]=old;else delete s[key];return false}return true}
  function refresh(){if(!panel.isConnected||owner!==s)return;cast(stage,'ribbon');if(typeof HMFriends1423!=='undefined')HMFriends1423.roomMagic?.(stage,()=>panel.isConnected&&owner===s);list.replaceChildren();const n=hmState(),g=HMRoomGuests.available(n,s.roomFriend736)?s.roomFriend736:null;list.append(el('p','guestNote736',g?hmFriendNames[g]+'が あそびに きているよ！':'おともだちを ひとり よべるよ。'));const m=btn(s.roomMity735===true?'ミティを おくる':'ミティを よぶ',()=>{if(change('roomMity735',s.roomMity735!==true))refresh()});m.setAttribute('aria-pressed',String(s.roomMity735===true));list.append(m);if(g)list.append(btn(hmFriendNames[g]+'を おくる',()=>{if(!change('roomFriend736',undefined))return;refresh();
 const id=s.hmDressActive644,img=stage.querySelector('[data-room-resident755="ribbon"] img'),normal='assets/dress644-'+id+'.webp';
 if(img&&!s.hmCloset866?.active&&[2,3,4,5,6].includes(id)&&HMDress644.read(s.hmDressOwned644).includes(id)&&img.getAttribute('src')===normal){const pose='assets/exp1178/ribbon-d'+id+'-bow.webp';img.dataset.farewell1203='bow';img.addEventListener('error',()=>{if(img.getAttribute('src')===pose){delete img.dataset.farewell1203;img.src=normal}});img.src=pose;}
 list.querySelector('.guestNote736').textContent=hmFriendNames[g]+'、また あそぼうね！';
 }));for(const id of Object.keys(HMRoomGuests.stories)){if(id===g||!HMLife.available(n,id))continue;list.append(btn(hmFriendNames[id]+'を よぶ'+(HMRoomGuests.available(n,id)?'':'（じょうけん）'),()=>{let next=hmState();if(!HMRoomGuests.available(next,id)){if(!HMKeepsakes.read(next.keepsakes).includes(id)&&HMKeepsakes.available(next,id))next=HMKeepsakes.collect(next,id);if(HMKeepsakes.read(next.keepsakes).includes(id)&&!HMRoomGuests.available(next,id))next=HMDisplay.toggle(next,id)||next;if(!HMRoomGuests.available(next,id)){list.querySelector('.guestNote736').textContent='友情の 宝物を もらって かざると よべるよ。';return}}hmGuestVisit(id,next)}))}for(const id of HMKeepsakes.read(n.keepsakes)){const shown=HMDisplay.read(n.displayKeepsakes,n.keepsakes).includes(id);const b=btn((HMFriends1423.relics?.[id]?.[0]||HMKeepsakes.items[id][0])+'：'+(shown?'しまう':'かざる'),()=>{if(change('hmCampaign',HMDisplay.toggle(hmState(),id)))refresh()});b.setAttribute('aria-pressed',String(shown));list.append(b)}list.append(btn('たからものを かざる',()=>HMFriends1423.openAlbum(g,refresh,'treasure')),btn('とじる',()=>detail.remove()))}
  panel.querySelector('.roomBody755').append(detail);refresh();
 }
 function render(f,selected='',pick='',visit=false,saveFailed=false){
  if(!HMRoom755.key(f)||!allowed(f))return;HMMusic.start('room');const owner=s,ribbon=f==='ribbon',a=roomAdapter753(f),v=a.read(),catalog=roomCatalog499(),p=pref(f);friendShop556=null;
  let writeFailed=false;const notice=document.getElementById('notice'),roomError='プロフィールを保存できません。保護者画面からバックアップしてください。';const write=a.write;a.write=value=>{const ok=write(value);writeFailed=ok===false;if(writeFailed&&notice?.textContent===roomError)notice.classList.add('roomSaveNotice811');if(!writeFailed&&notice?.classList.contains('roomSaveNotice811')&&notice.textContent===roomError){notice.textContent='';notice.classList.remove('roomSaveNotice811')}return ok};
  if(!v.positions.some(x=>x.id===selected))selected='';if(!catalog.some(x=>x.id===pick&&x.owned))pick='';if(selected||pick||visit){p.figureTools1418=false;p.figureTap1014=false;}if(pick||selected){const item=catalog.find(x=>x.id===(pick||selected));if(item)p.category=HMRoom754.slot(item);}if(!HMRoom754.categories.some(([k])=>k===p.category))p.category='furniture';
  if(ribbon){roomMode348=!visit;roomPick499=pick||null;roomSelected499=v.positions.findIndex(x=>x.id===selected)}else roomMode348=false;
  const panel=el('section','panel hmPanel roomShell756 '+(visit?'roomVisit756':('roomEditor755 '+(ribbon?'room499':'roomFriend755'))));if(visit)panel.dataset.roomVisit756=f;else panel.dataset.roomEditor755=f;const live=()=>owner===s&&panel.isConnected&&allowed(f),redraw=(id='',next='')=>{if(!live())return;const old=panel.querySelector('.roomActions755');const keep=!!old&&id===selected&&next===pick&&!p.view;const y=keep?old.scrollTop:0;writeFailed?render(f,selected,pick,false,true):render(f,id,next);const current=app.querySelector('.roomEditor755 .roomActions755');if(current&&keep)current.scrollTop=y},btn=(label,fn,cls='secondary')=>{const b=el('button',cls,label);b.type='button';b.onclick=()=>{if(live())fn()};return b};
  const clearMove=()=>{p.furnitureTap1016=null;p.figureTap1014=false;p.figureTools1418=false};const back=()=>{clearMove();return visit?(ribbon?hmRoomMenu301():friendClubReturn756(f)):render(f,'','',true)};const top=el('header','roomTop755');const title=el('h2','',roomName(f)+'の おへや');const view=visit?btn('もようがえ',()=>{p.view=false;redraw()}):btn(p.view?'かぐを えらぶ':'ひろく みる',()=>{p.view=!p.view;clearMove();redraw(selected,pick)});view.setAttribute('aria-expanded',String(!visit&&!p.view));
  // Capture the actual editor state for the contextual shop return; do not reset the category.
  panel.roomReturn838=()=>{if(owner===s&&allowed(f))render(f,selected,pick,visit);else home()};
  const shop=btn(visit?'おみせ':'お店',()=>{clearMove();friendShop556=ribbon?null:f;roomStyle349(HMRoom755.shopItem(p.category))},'roomShop555');const clothes=btn('きせかえ',()=>{clearMove();return ribbon?roomWardrobe682():friendDress552(f)});top.append(btn('‹ もどる',back),title,view,clothes,shop);
  const body=el('div','roomBody755');const surface=el('div','roomSurface755');const t=document.createElement('template');t.innerHTML=roomStage753(f,!visit,selected);const stage=t.content.firstElementChild;roomPaint753(stage,v.finish);const wide=roomGeometry753(stage,v.finish);window.roomPerspectiveStage769?.(stage,f);window.roomWindow772?.(stage,selected);panel.classList.toggle('roomWide755',wide);surface.append(stage);body.append(surface);
  panel.classList.add('flatShell816');if(visit){panel.classList.add('roomView755','roomVisit762');const nav=el('nav','roomVisitActions762');nav.setAttribute('aria-label','おへやの あそび');for(const [b,icon] of [[view,'furniture-bedrose.webp'],[clothes,'ch-ribbon-magic.webp'],[shop,'accessory-star.webp']]){const im=makeImage('assets/'+icon,'');im.setAttribute('aria-hidden','true');b.prepend(im);nav.append(b)}if(ribbon){const record=btn('おへやの きろく',()=>{clearMove();roomFavorites385()});record.dataset.roomFavorites1023='';const im=makeImage('assets/ribbon-room.webp','');im.setAttribute('aria-hidden','true');record.prepend(im);nav.append(record)}body.append(nav);panel.append(top,body);finishPartial();app.replaceChildren(panel);cast(stage,f);if(ribbon){const guest=btn('おともだちを よぶ',()=>invite756(panel,stage,btn));guest.classList.add('guestOpen756');surface.append(guest);const growth=btn('Lv.'+HMEconomy.level(hmWallet295()),()=>hmGrowth304());growth.classList.add('roomGrowth756');surface.append(growth)}
   HMRoom1417.mount({panel,stage,nav,f,live,catalog,
    invite:()=>{if(!panel.querySelector('.invite734'))invite756(panel,stage,btn)},
    edit:(id,slot)=>{
     clearMove();p.view=false;p.category=slot;p.scroll=p.scrollY=0;
     if(['wall','floor'].includes(slot)){writeFailed=false;HMRoom753.finish(a,slot,id);redraw()}
     else window.roomShopPlace845(f,id);
    }});
   if(ribbon&&typeof HMFriends1423!=='undefined')HMFriends1423.roomMagic?.(stage,live);
   if(ribbon&&typeof HMFriends1423!=='undefined')HMFriends1423.door(nav,live,()=>{if(live())render(f,selected,pick,true)});window.scrollTo(0,0);return;}
  const controls=el('section','roomControls755');const tabs=el('div','roomTabs755 '+(ribbon?'roomTabs720':'friendTabs741'));const shelf=el('div','roomShelf755'),items=el('div','roomItems755 roomChoices499');const actions=el('div','roomActions755');
  HMRoom754.tabs(tabs,p.category,key=>{if(!live())return;p.category=key;p.scroll=0;p.scrollY=0;redraw()},HMRoom754.categories,(b,key,label)=>{b.className='roomTab755';if(ribbon)b.dataset.category720=key;b.append(makeImage(icons[key],''));b.prepend(b.lastChild);b.setAttribute('aria-label',label)});
  if(['wall','floor'].includes(p.category)){HMRoom754.finishCards(items,p.category,HMCatalog349.read(s.hmCatalog349).owned,v.finish,id=>{if(live()){p.scroll=items.scrollLeft;p.scrollY=items.scrollTop;writeFailed=false;HMRoom753.finish(a,p.category,id);redraw()}})}else{
   for(const d of catalog.filter(x=>x.owned&&!x.copy1012&&HMRoom754.slot(x)===p.category)){
    const placed=v.positions.filter(x=>roomOriginal1012(x.id)===d.id),nextItem=roomNext1038(catalog,v.positions,d.id),active=roomOriginal1012(pick||selected)===d.id;
    const b=btn('',()=>{p.scroll=items.scrollLeft;p.scrollY=items.scrollTop;if(nextItem)redraw('',nextItem.id);else if(placed.length)redraw(placed[0].id);
    const next=[...app.querySelectorAll('.roomEditor755 .roomItems755 button')].find(e=>(e.dataset.id||e.dataset.fpick)===d.id);next?.focus({preventScroll:true})},'roomItem755');
    b.dataset[ribbon?'id':'fpick']=d.id;b.setAttribute('aria-pressed',String(active));b.innerHTML=roomMark499(d)+`<small>${esc(d.name)}</small>`;b.classList.toggle('placed755',!!placed.length);
    if(placed.length){const badge=el('span','roomPlaced973',placed.length+'こ');badge.setAttribute('aria-hidden','true');b.append(badge)}
    b.setAttribute('aria-label',d.name+'、'+placed.length+'こ かざり中、'+(nextItem?'おく':'えらぶ'));items.append(b)
   }
   if(ribbon&&p.category==='furniture'&&typeof HMFriends1423!=='undefined'&&HMFriends1423.relics){
    const n=hmState();
    for(const id of HMKeepsakes.read(n.keepsakes)){
     const [title,icon]=HMFriends1423.relics[id],shown=HMDisplay.read(n.displayKeepsakes,n.keepsakes).includes(id);
     const b=btn('',()=>{
      const next=HMDisplay.toggle(hmState(),id);
      if(!next||!hmCommit865(next)){b.textContent='もういちど';return}
      p.scroll=items.scrollLeft;p.scrollY=items.scrollTop;redraw();
     },'roomItem755');
     b.append(HMFriends1423.relicArt(id),el('small','',title+(shown?'を しまう':'を かざる')));
     b.setAttribute('aria-pressed',String(shown));items.append(b);
    }
   }
   if(!items.children.length)items.append(el('p','roomEmpty755','まだ もっていないよ。お店で さがそう！'));
  }
  const more=btn('おみせ',()=>shop.click(),'roomMore928');more.setAttribute('aria-label','この しゅるいを お店で さがす');items.prepend(more);
  const status=el('p','roomStatus755',pick&&HMRoomWindow772.isCurtain(pick)?'まどに おこう！':selected&&HMRoomWindow772.isCurtain(selected)?'カーテンは まどに ぴったり あわせるよ。':pick?'おきたい ばしょを タッチしてね。':selected&&(HMRoom901.bed(selected)||HMRoom901.large(selected))?'かべに かさなっても いいよ。＋で おおきく！':selected?'かぐを ひっぱるか、やじるしで うごかそう。':['wall','floor'].includes(p.category)?'すきな もようを えらぼう。':'かぐを えらぼう。');if(pick||selected){const name=catalog.find(x=>x.id===(pick||selected))?.name;if(name)status.textContent=name+'：'+status.textContent}status.setAttribute('role','status');const showFailure=()=>{status.textContent='ほぞん できなかったよ。もういちど ためしてね。（おうちの 人と かくにん）';status.setAttribute('role','alert');status.classList.add('roomSaveFailure811')};if(saveFailed||(notice?.classList.contains('roomSaveNotice811')&&notice.textContent===roomError))showFailure();
  const savePositions=list=>{writeFailed=false;return HMRoom753.change(a,x=>({...x,positions:HMRoom816.link(list)}))};const place=btn('おく',()=>{if(!pick)return;savePositions(HMRoom816.isWindow(pick)?HMRoom816.place(v.positions,pick):HMRoomWindow772.isCurtain(pick)?HMRoom755.windowPosition(a.read().positions,pick,roomFit511):HMRoom755.autoPosition(a.read().positions,pick,roomSize526,roomWall534,roomFit511));redraw(pick)},'place721');place.disabled=!pick;const small=btn('− ちいさく',()=>{}),big=btn('＋ おおきく',()=>{}),remove=btn('しまう',()=>{}),undo=btn('↶ もどす',()=>{writeFailed=false;if(HMRoom753.undo(a))redraw();else if(writeFailed)showFailure()});small.id=ribbon?'roomSmall504':'friendSmall551';big.id=ribbon?'roomBig504':'friendBig551';remove.id=ribbon?'roomRemove499':'friendRemove551';if(ribbon)undo.id='roomUndo499';else undo.setAttribute('onclick',`friendUndo552('${f}')`);undo.onclick=()=>{if(!live())return;writeFailed=false;if(HMRoom753.undo(a)){
   const id=a.read().positions.some(v=>v.id===selected)?selected:'';
   redraw(id);
   const next=app.querySelector('.roomEditor755 [data-room-undo892]');
   const piece=[...app.querySelectorAll('.roomEditor755 [data-room-item]')].find(b=>b.dataset.roomItem===id);
   if(next&&!next.disabled)next.focus({preventScroll:true});
   else if(piece)piece.focus({preventScroll:true});
   else app.querySelector('.roomEditor755 .roomTab755[aria-pressed="true"]')?.focus({preventScroll:true});
  }else if(writeFailed)showFailure()};undo.dataset.roomUndo892='';undo.disabled=!HMRoom753.count(a);undo.title=`あと ${HMRoom753.count(a)}かい もどせる`;for(const b of [small,big,remove])b.disabled=!selected; if(HMRoomWindow772.isCurtain(selected)){small.disabled=true;big.disabled=true;}
  const done=btn('できた！',back,'roomDone498');actions.dataset.roomAction926=pick?'place':selected?'selected':'browse';place.classList.add('roomPlace926');for(const b of [small,big,remove])b.classList.add('roomAdjust926');undo.classList.add('roomUndo926');actions.append(place,small,big,remove,undo,done);
  if(!pick){const moveFigure=btn(p.figureTools1418?'せっていを とじる':'キャラの せってい',()=>{p.figureTools1418=!p.figureTools1418;p.figureTap1014=false;p.furnitureTap1016=null;redraw()});moveFigure.dataset.roomFigureMove1012='';moveFigure.setAttribute('aria-expanded',String(!!p.figureTools1418));actions.insertBefore(moveFigure,done)}panel.classList.toggle('roomFigureEdit1012',!!p.figureTools1418);
  if(v.positions.length&&!p.view){
   const group=el('div','roomFigureLayers1061');group.setAttribute('role','group');group.setAttribute('aria-label','おいた かぐを えらぶ');
   const label=el('label','','おいた かぐ');const chooser=el('select','');chooser.dataset.roomPlaced1102='';chooser.setAttribute('aria-label','おいた かぐを えらぶ');chooser.style.cssText='min-height:44px;max-width:100%;font:inherit';
   const empty=el('option','','かぐを えらんでね');empty.value='';chooser.append(empty);
   const counts={};for(const item of v.positions){const original=roomOriginal1012(item.id);counts[original]=(counts[original]||0)+1;const name=catalog.find(x=>x.id===original)?.name||'かぐ';const opt=el('option','',name+' '+counts[original]+'ばん');opt.value=item.id;chooser.append(opt)}
   chooser.value=selected;chooser.onchange=()=>{if(!live())return;clearMove();redraw(chooser.value);app.querySelector('[data-room-placed1102]')?.focus({preventScroll:true})};label.append(chooser);group.append(label);actions.prepend(group);
  }
  if(selected&&!pick&&roomLayerAllowed1012(selected)){
   const tapMove=btn(p.furnitureTap1016===selected?'いどうを やめる':'タッチで いどう',()=>{p.furnitureTap1016=p.furnitureTap1016===selected?null:selected;redraw(selected)});tapMove.dataset.furnitureTap1016='';tapMove.setAttribute('aria-pressed',String(p.furnitureTap1016===selected));actions.insertBefore(tapMove,done);
   const layer=(front)=>{const list=a.read().positions,next=roomLayer1012(list,selected,front);if(JSON.stringify(list)===JSON.stringify(next))return;savePositions(next);if(writeFailed){showFailure();return}redraw(selected)};
   const before=btn('いちばん まえ',()=>layer(true)),behind=btn('いちばん うしろ',()=>layer(false));const current=v.positions.find(x=>x.id===selected);before.setAttribute('aria-pressed',String(current?.layer1012===109));behind.setAttribute('aria-pressed',String(current?.layer1012===6));before.dataset.roomLayer1012='front';behind.dataset.roomLayer1012='back';actions.insertBefore(before,done);actions.insertBefore(behind,done);
   const auto=btn('しぜんな かさなり',()=>{const list=a.read().positions;const item=list.find(x=>x.id===selected);if(!item||!Number.isFinite(item.layer1012))return;const next=list.map(x=>{if(x.id!==selected)return x;const copy={...x};delete copy.layer1012;return copy});savePositions(next);if(writeFailed){showFailure();return}redraw(selected)});auto.dataset.roomLayer1012='auto';auto.setAttribute('aria-pressed',String(!Number.isFinite(current?.layer1012)));actions.insertBefore(auto,done);
  }
  if(!selected&&!pick&&!p.figureTools1418&&!status.classList.contains('roomSaveFailure811')&&!['wall','floor'].includes(p.category))status.textContent='かぐも キャラも ひっぱって うごかせるよ！';
  // dev891: the same save/undo transaction as dragging; usable on a touch screen.
  if(selected&&!pick&&!HMRoomWindow772.isCurtain(selected)){
   const moveGroup=el('div','roomNudge891');moveGroup.setAttribute('role','group');moveGroup.setAttribute('aria-label','かぐの いちを すこし うごかす');
   moveGroup.append(el('span','roomNudgeLabel891','すこし うごかす'));
   for(const [key,label,dx,dy] of [['left','←',-2,0],['up','↑',0,-2],['down','↓',0,2],['right','→',2,0]]){
    const b=btn(label,()=>{
     const list=a.read().positions,old=list.find(x=>x.id===selected);if(!old||p.view)return;
     const next=HMRoomEdit752.move(list,selected,{x:old.x+dx,y:old.y+dy},v=>HMRoom901.manual(v,roomSize526,roomWall534,roomFit511));
     const ok=savePositions(next);
     if(writeFailed){showFailure();return}
     if(!ok){status.textContent='これいじょうは うごかせないよ。';return}
     redraw(selected);
     app.querySelector('[data-room-nudge891="'+key+'"]')?.focus({preventScroll:true});
    });
    b.dataset.roomNudge891=key;b.setAttribute('aria-label',({left:'ひだり',up:'うえ',down:'した',right:'みぎ'})[key]+'に すこし うごかす');moveGroup.append(b);
   }
   actions.prepend(moveGroup);
  }
const id=pick||selected;if(HMRoom816.isWindow(id)&&pick){place.textContent='まどを おく';}if(HMRoomWindow772.isCurtain(id)){place.textContent='まどに おく';place.disabled=!v.positions.some(x=>HMRoom816.isWindow(x.id));if(place.disabled&&!saveFailed)status.textContent='さきに まどを おいてね。';place.onclick=()=>{if(live()&&!place.disabled){savePositions(HMRoom816.curtain(a.read().positions,id));redraw(id)}};}
  const arrows=d=>{items.scrollBy({left:d*items.clientWidth*.85,behavior:'auto'});p.scroll=items.scrollLeft;syncArrows()};const prev=btn('‹',()=>arrows(-1),'roomArrow755'),next=btn('›',()=>arrows(1),'roomArrow755');prev.setAttribute('aria-label','まえの かぐ');next.setAttribute('aria-label','つぎの かぐ');function syncArrows(){prev.disabled=items.scrollLeft<=1;next.disabled=items.scrollLeft+items.clientWidth>=items.scrollWidth-1} shelf.append(prev,items,next);
  // dev1204: main furniture controls first, followed by precise positioning and secondary tools.
  actions.prepend(place,small,big,remove,undo);
  controls.append(tabs,status,shelf,actions);
  if(['wall','floor'].includes(p.category)&&typeof HMRoom902!=='undefined'){
   const theme=HMRoom902.themes[f],owned=()=>HMCatalog349.read(s.hmCatalog349).owned;
   if(theme){
    let previewing=false;
    const group=el('div','roomTheme902');
    const preview=btn(theme.name+' の おためし',()=>{
     previewing=!previewing;
     roomPaint753(stage,previewing?{...v.finish,wall:theme.wall,floor:theme.floor}:v.finish);
     preview.textContent=previewing?'おためしを やめる':theme.name+' の おためし';
     preview.setAttribute('aria-pressed',String(previewing));
     apply.disabled=!previewing||!HMRoom902.available(f,owned());
     status.textContent=previewing?(HMRoom902.available(f,owned())?'おためし中。きにいったら かざろう。':'おためし中。かべと ゆかは お店で さがせるよ。'):'すきな もようを えらぼう。';
    });
    preview.setAttribute('aria-pressed','false');
    const apply=btn('この もように する',()=>{
     if(!previewing||!live())return;
     writeFailed=false;
     HMRoom902.apply(a,f,owned(),HMRoom753.change);
     redraw();
    });apply.disabled=true;
    group.append(preview,apply);actions.prepend(group);
   }
  }
  if(!p.view)roomPointer1418(stage);
  // dev1016: explicitly move a chosen item even onto another item's hit box.
  if(p.furnitureTap1016&&p.furnitureTap1016===selected&&!pick&&!p.view&&!p.figureTools1418&&roomLayerAllowed1012(selected)){
   if(!status.classList.contains('roomSaveFailure811'))status.textContent=(catalog.find(x=>x.id===selected)?.name||'かぐ')+'：おきたい ばしょを タッチしてね。';
   let start=null;const stop=e=>{e.preventDefault();e.stopImmediatePropagation()};
   stage.addEventListener('pointerdown',e=>{if(!live()||e.button!==0||start)return;stop(e);start={id:e.pointerId,x:e.clientX,y:e.clientY,travel:0};try{stage.setPointerCapture(e.pointerId)}catch{start=null}},true);
   stage.addEventListener('pointermove',e=>{if(!start||start.id!==e.pointerId)return;stop(e);start.travel=Math.max(start.travel,Math.hypot(e.clientX-start.x,e.clientY-start.y))},true);
   stage.addEventListener('pointerup',e=>{if(!start||start.id!==e.pointerId)return;stop(e);const prev=start;start=null;if(!live()||Math.max(prev.travel,Math.hypot(e.clientX-prev.x,e.clientY-prev.y))>12)return;const r=stage.getBoundingClientRect();if(!r.width||!r.height)return;p.lastFurnitureTap1016=performance.now();const pos={x:(e.clientX-r.left)/r.width*100,y:(e.clientY-r.top)/r.height*100};savePositions(HMRoomEdit752.move(a.read().positions,selected,pos,v=>HMRoom901.manual(v,roomSize526,roomWall534,roomFit511)));if(writeFailed){showFailure();return}p.furnitureTap1016=null;redraw(selected)},true);
   stage.addEventListener('pointercancel',()=>{start=null},true);stage.addEventListener('lostpointercapture',()=>{start=null},true);
  }else p.furnitureTap1016=null;
  // dev1014: select any visible character by name, even when it is hidden behind furniture.
  if(p.figureTools1418&&!pick&&!p.view){
   const group=el('div','roomFigureTools1014');group.setAttribute('role','group');group.setAttribute('aria-label','キャラクターの ばしょ');
   const ids=[f];if(ribbon&&s.roomMity735===true)ids.push('mity');if(ribbon&&s.roomFriend736&&friendAllowed552(s.roomFriend736)&&HMRoomGuests.available(hmState(),s.roomFriend736))ids.push(s.roomFriend736);
   const names={ribbon:'リボン',mity:'ミティ',...hmFriendNames};
   if(!ids.includes(p.figureTarget1014))p.figureTarget1014=f;
   const choices=el('div','roomFigureChoices1014');
   for(const id of ids){const b=btn(names[id]||id,()=>{p.figureTarget1014=id;p.figureTap1014=false;redraw()});b.dataset.figureTarget1014=id;b.setAttribute('aria-pressed',String(p.figureTarget1014===id));choices.append(b)}
   const reset=btn('もとの ばしょ',()=>{const id=p.figureTarget1014;if(!a.read().figures[id])return;writeFailed=false;HMRoom753.change(a,z=>{delete z.figures[id];return z});if(writeFailed){showFailure();return}redraw()});reset.dataset.figureReset1014='';reset.disabled=!v.figures[p.figureTarget1014];
   const tap=btn(p.figureTap1014?'いどうを やめる':'タッチで おく',()=>{p.figureTap1014=!p.figureTap1014;redraw()});tap.dataset.figureTap1014='';tap.setAttribute('aria-pressed',String(!!p.figureTap1014));
   const layers=el('div','roomFigureLayers1061');layers.setAttribute('role','group');layers.setAttribute('aria-label','キャラの かさなり');
   layers.append(el('span','','キャラの かさなり'));
   for(const [key,label] of [['front','いちばん まえ'],['auto','じどう'],['back','いちばん うしろ']]){
    const b=btn(label,()=>{const id=p.figureTarget1014,node=[...stage.querySelectorAll(':scope > .roomFigure755,:scope > .roomMity755')].find(n=>roomFigureKey1012(n)===id);if(!node||(a.read().figures[id]?.layer||'auto')===key)return;const r=stage.getBoundingClientRect(),q=node.getBoundingClientRect();if(!r.width||!r.height)return;writeFailed=false;HMRoom753.change(a,z=>({...z,figures:{...z.figures,[id]:{...(z.figures[id]||{x:(q.left+q.width/2-r.left)/r.width*100,foot:(q.bottom-r.top)/r.height*100}),layer:key}}}));if(writeFailed){showFailure();return}redraw()});
    b.dataset.figureLayerChoice1061=key;b.setAttribute('aria-pressed',String((v.figures[p.figureTarget1014]?.layer||'auto')===key));layers.append(b);
   }
   group.append(choices,tap,reset,layers);actions.prepend(group);
   if(!saveFailed)status.textContent=p.figureTap1014?(names[p.figureTarget1014]||'キャラ')+'を おきたい ばしょを タッチしてね。':'キャラを えらんで かさなりや ばしょを きめよう！';
   if(p.figureTap1014){
    let start=null;const stop=e=>{e.preventDefault();e.stopImmediatePropagation()};
    stage.addEventListener('pointerdown',e=>{if(!live()||e.button!==0||start)return;stop(e);start={id:e.pointerId,x:e.clientX,y:e.clientY,travel:0};try{stage.setPointerCapture(e.pointerId)}catch{start=null}},true);
    stage.addEventListener('pointermove',e=>{if(!start||start.id!==e.pointerId)return;stop(e);start.travel=Math.max(start.travel,Math.hypot(e.clientX-start.x,e.clientY-start.y))},true);
   stage.addEventListener('pointerup',e=>{if(!start||start.id!==e.pointerId)return;stop(e);const prev=start;start=null;if(!live()||Math.max(prev.travel,Math.hypot(e.clientX-prev.x,e.clientY-prev.y))>12)return;const r=stage.getBoundingClientRect();if(!r.width||!r.height)return;const id=p.figureTarget1014;writeFailed=false;HMRoom753.change(a,z=>({...z,figures:{...z.figures,[id]:{layer:z.figures[id]?.layer||"auto",x:roomClamp1012((e.clientX-r.left)/r.width*100,0,100),foot:roomClamp1012((e.clientY-r.top)/r.height*100,45,100)}}}));if(writeFailed){showFailure();return}p.figureTap1014=false;redraw()},true);
    stage.addEventListener('pointercancel',()=>{start=null},true);
    stage.addEventListener('lostpointercapture',()=>{start=null},true);
   }
  }else p.figureTap1014=false;
  body.append(controls);panel.append(top,body);
  finishPartial();app.replaceChildren(panel);cast(stage,f);if(ribbon&&typeof HMFriends1423!=='undefined')HMFriends1423.roomMagic?.(stage,live,true);panel.classList.toggle('roomView755',p.view);controls.hidden=p.view;stage.classList.toggle('editing499',!p.view);if(p.view)for(const b of stage.querySelectorAll('button')){b.disabled=true;b.tabIndex=-1}
  items.addEventListener('scroll',()=>{if(live()){p.scroll=items.scrollLeft;p.scrollY=items.scrollTop;syncArrows()}},{passive:true});const shelfObserver=new ResizeObserver(()=>{if(!live()){shelfObserver.disconnect();return}syncArrows()});shelfObserver.observe(items);requestAnimationFrame(()=>{if(live()){items.scrollLeft=p.scroll;items.scrollTop=p.scrollY||0;syncArrows();const active=tabs.querySelector('[aria-pressed=true]');if(active){const b=active.getBoundingClientRect(),r=tabs.getBoundingClientRect();if(b.left<r.left||b.right>r.right)tabs.scrollLeft+=b.left-r.left}}});
  // The panel only exposes names, layering and tap placement. Dragging needs no mode.
  const canDragFigure=()=>live()&&!p.view&&!pick&&!p.figureTap1014&&!p.furnitureTap1016;
  const selectFigure=id=>{
   const close=p.figureTools1418&&p.figureTarget1014===id;
   clearMove();p.figureTarget1014=id;p.figureTools1418=!close;redraw();
  };
  roomBindFigures1012(stage,a,canDragFigure,id=>{
   if(id)p.figureTarget1014=id;
   redraw(selected,pick);
  },showFailure,selectFigure);
  bindRoom752(stage,{read:()=>a.read().positions,save:savePositions,pick:()=>pick,selected:()=>selected,render:redraw,buttons:[[small.id,-.25],[big.id,.25],[remove.id,0]]});
  stage.addEventListener('click',e=>{if(p.figureTap1014||e.detail!==0||e.pointerType||e.sourceCapabilities?.firesTouchEvents||performance.now()-(p.lastFurnitureTap1016??-1000)<500||p.view||!live())return;const b=e.target.closest('[data-piece],[data-fpiece]');if(b){const id=b.dataset.fpiece||a.read().positions[Number(b.dataset.piece)]?.id;redraw(id===selected?'':id);[...app.querySelectorAll('[data-room-item]')].find(x=>x.dataset.roomItem===id)?.focus({preventScroll:true})}});window.scrollTo(0,0);
 }
 // Replace the two independent editor entry paths. Leave legacy non-editor room61 route untouched for compatibility.
 roomOpen61=function(...args){if(!roomMode348)return hmPersonalRoom();return render('ribbon',roomPositions499()[roomSelected499]?.id,roomPick499)};
 roomEdit348=function(){stopStoryVoice611();roomMode348=true;roomPick499=null;roomSelected499=-1;roomUndo499=null;const p=pref('ribbon');p.category='furniture';p.view=false;p.scroll=0;p.scrollY=0;render('ribbon')};
 friendRoom551=function(f,selected='',pick=''){if(!friendAllowed552(f))return;stopStoryVoice611();return render(f,selected,pick)};
 window.roomShopPlace845=(f,id)=>{if(!allowed(f)||!roomCatalog499().some(d=>d.id===id&&d.owned))return;const p=pref(f);p.view=false;p.scroll=0;p.scrollY=0;const placed=roomAdapter753(f).read().positions.some(v=>v.id===id);p.category=HMRoom754.slot(roomCatalog499().find(d=>d.id===id));render(f,placed?id:'',placed?'':id)};
 // Existing personal-room invitation actions and first-visit event remain intact. Only its scene cast uses the shared renderer.
 window.roomVisit756=f=>{if(allowed(f)){stopStoryVoice611();render(f,'','',true)}};
 const personal=hmPersonalRoom;hmPersonalRoom=function(...args){if(!s.events740?.room)return personal(...args);return roomVisit756('ribbon')};
 // Retire remaining direct legacy journals; historical state is kept for save compatibility.
 hmGuestAlbum=()=>hmPersonalRoom();teaAlbum361=()=>hmDiary();hmLifeJournal=()=>hmDiary();
})();
