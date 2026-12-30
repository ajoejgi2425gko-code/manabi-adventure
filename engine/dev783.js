/* dev783: one context-aware store flow. Existing purchase and save functions are authoritative. */
(()=>{
 const node=(tag,cls='',text='')=>Object.assign(document.createElement(tag),{className:cls,textContent:text});
 const button=(label,fn,cls='')=>Object.assign(node('button',cls,label),{type:'button',onclick:fn});
 const shopVoice=(text,who='きらら')=>button('🔊 きく',()=>speak(text,who),'sub783');
 const autoVoice783=(text,who,p)=>{if(p?.isConnected&&p===current()&&flow?.owner===s&&!document.hidden&&s.storyAutoVoice611!==false&&s.voiceEnabled1107!==false)speak(text,who)};
 const image=(src,alt='')=>Object.assign(node('img'),{src,alt,draggable:false});
 const current=()=>app.querySelector('.hmPanel');
 const inShop=()=>!!current()?.dataset.shop783;
 let flow=null;
 function caller(){
  const ward=app.querySelector('[data-wardrobe774]'),room=app.querySelector('[data-room-editor755],[data-room-visit756]');
  if(ward){const f=ward.dataset.wardrobe774;return ()=>f==='ribbon'?playRoom():friendDress552(f)}
  if(room&&typeof room.roomReturn838==='function')return room.roomReturn838;
  if(room){const f=room.dataset.roomEditor755||room.dataset.roomVisit756||'ribbon',edit=room.hasAttribute('data-room-editor755');return ()=>edit?(f==='ribbon'?roomEdit348():friendRoom551(f)):roomVisit756(f)}
  return null
 }
 function enter(kind){
  if(!inShop()||flow?.owner!==s){const back=caller();flow={owner:s,rootBack:back||(()=>home()),categoryBack:back||(()=>hmShop()),kind};}
  else if(current().dataset.shop783==='root'){flow.categoryBack=()=>hmShop();flow.kind=kind;}
 }
 function leaveRoot(){const back=flow?.owner===s?flow.rootBack:null;flow=null;friendShop556=null;(back||home)()}
 function leaveCategory(){const back=flow?.owner===s?flow.categoryBack:null;friendShop556=null;(back||hmShop)()}
 function backTo(fn){return ()=>{if(flow?.owner===s)fn();else hmShop()}}
 function top(p,title,back){
  let h=p.querySelector(':scope > .sceneTop715,:scope > .top734,:scope > .shopHead782,:scope > .head783');
  if(!h){h=node('header','head783');p.prepend(h)}h.classList.add('head783');
  let b=h.querySelector('button:not(.growthLink304):not(.top797)');
  if(!b){b=button('‹ もどる',back);h.prepend(b)}
  b.removeAttribute('onclick');b.onclick=back;b.textContent='‹ もどる';b.dataset.return782='yes';
  let t=h.querySelector('h2');if(!t){t=node('h2');h.append(t)}t.textContent=title;
  h.querySelector('.status299')?.remove();
  h.querySelector('.wallet783')?.remove();h.append(node('span','wallet783','💎 '+hmWallet295().jewels+' ジュエル'));
 }
 function mark(kind,title,back){
  const p=current();if(!p)return;p.dataset.shop783=kind;p.classList.add('store783');top(p,title,back);for(const old of p.querySelectorAll(':scope > h2,:scope > .status299'))old.remove();
  for(const b of p.querySelectorAll('button')){if(b.closest('.head783'))continue;const a=b.getAttribute('onclick')||'',t=b.textContent.replace(/\s/g,'');
   if(/^(お店(へ|のいりぐち|みせのいりぐち|へもどる)|おへやへ(もどる)?|クローゼットへ|コレクションへ)$/.test(t)||a==='hmPersonalRoom()')b.remove()
  }
  return p
 }
 const root=hmShop;
 hmShop=function(...args){
  if(!inShop()||flow?.owner!==s){const back=caller();flow={owner:s,rootBack:back||(()=>home()),categoryBack:()=>hmShop(),kind:'root'}}
  const r=root.apply(this,args);const p=current();if(!p?.querySelector('.shop734'))return r;
  mark('root','星の 宝物店',leaveRoot);
  const grid=p.querySelector('.shopButtons734');
  if(grid){const defs=[['宝物・かざり','assets/room-lamp.png',()=>treasures()],['かべ・ゆか・家具','assets/room-free.webp',()=>roomShop690()],['ドレス','assets/ribbon818-floral.webp',()=>dressRoom644()]];
   grid.replaceChildren(...defs.map(([label,src,go])=>{const b=button('',go,'category783');b.append(image(src),node('span','',label));return b}))
  }
  return r
 };
 // Save a shopping goal and its recipient together, before leaving the shop.
 function goal1320(treasure,dress,furniture,recipient){
  const changes={hmGoal297:treasure,hmDressGoal315:dress,hmGoal349:furniture};
  if(recipient)changes.friendGoal557=recipient;
  return shopCommit808(changes,recipient?[]:['friendGoal557']);
 }
 hmSetGoal297=function(id){
  if(!Object.hasOwn(HMEconomy.prices,id)||hmState().kingdom.owned.includes(id))return;
  if(goal1320(id,false,null))hmShop();
 };
 setDressGoal315=function(){
  if(dressOwned314()||goal1320(null,true,null))hmDressShop314();
 };
 clearDressGoal315=function(){
  if(shopCommit808({hmDressGoal315:false}))hmDressShop314();
 };
 goal349=function(id){
  if(!Object.hasOwn(HMCatalog349.items,id)||HMCatalog349.read(s.hmCatalog349).owned.includes(id))return;
  if(friendShop556&&!friendAllowed552(friendShop556))return;
  if(goal1320(null,false,id,friendShop556?{friend:friendShop556,id}:null))hmPractice295();
 };
 window.hmStudyGoal1320=function(panel){
  const owner=s,item=goal352Item(),id=hmGoal297(),friend=s.friendGoal557;
  let label,price,go;
  if(item){
   label=item.name;price=item.price;
   go=()=>{
    if(s.hmGoal349!==item.id)return;
    if(friend?.id===item.id)return friendGoalReturn557();
    friendShop556=null;roomStyle349(item.id);
   };
  }else if(dressGoal315()){
   label=names240[4];price=HMDress314.price;go=()=>hmDressShop314();
  }else if(id){
   label=HMKingdomData.shop[id].name;price=HMEconomy.prices[id];go=treasures;
  }else return;
  const left=price-hmWallet295().jewels;
  const back=button(label+'　'+(left>0?'あと '+left+' ジュエル':'もう かえるよ！')+'　お店へ ›',()=>{
   if(owner===s&&back.isConnected)go();
  },'artButton776');
  panel.prepend(back);
 };
 function treasures(){
  enter('treasure');hmPage('宝物・かざり','');const p=current();p.replaceChildren();mark('treasure','宝物・かざり',leaveCategory);
  const body=node('div','catalogBody783'),cast=node('div','catalogCast783'),list=node('div','catalogList783');cast.append(image('assets/npc737-clerk-guide.webp','きらら'),node('p','shopTalk783','きらら：すてきな 宝物を えらんでね！'),shopVoice('すてきな 宝物を えらんでね！'));
  const n=hmState(),w=hmWallet295().jewels;
  for(const [id,d] of Object.entries(HMKingdomData.shop)){
   const card=node('article','product783'),cost=HMEconomy.prices[id],owned=n.kingdom.owned.includes(id);
   card.append(image('assets/room-'+id+'.png',d.name),node('strong','',d.name),node('small','',owned?'もっている':cost+' ジュエル'));
   if(!owned)card.append(button(w>=cost?'かう':'これが ほしい',()=>w>=cost?hmConfirm297(id):hmSetGoal297(id),'main783'));
   card.append(button('おためし',()=>roomPreview347(id),'sub783'));list.append(card)
  }
  body.append(cast,list);p.append(body);autoVoice783('すてきな 宝物を えらんでね！','きらら',p)
 }
 const magic=hmDressShop314,dress=dressRoom644,room=roomStyle349,preview=dressPreview346,treasurePreview=roomPreview347;
 // One shared catalog, including the legacy special dress without changing its ownership key.
 function dressCatalog1217(p,selected){
  const controls=p?.querySelector('.sceneControls715');if(!controls)return;
  let grid=controls.querySelector('.previewChoices346');if(!grid){grid=node('div','previewChoices346');controls.prepend(grid);for(const d of HMDress644.items){const b=button('',()=>dressRoom644(d.id));b.setAttribute('aria-pressed',String(selected===d.id));b.append(image(d.art),node('span','',d.name),node('small','',HMDress644.read(s.hmDressOwned644).includes(d.id)?'もっている':d.price===0?'プレゼント':d.price+' ジュエル'));grid.append(b)}}
  const summary=controls.querySelector('.shopScroll716 > p');if(summary&&selected!=='magic')summary.textContent='いま '+hmWallet295().jewels+' ジュエル ・ '+(HMDress644.read(s.hmDressOwned644).length+Number(dressOwned314()))+'/'+(HMDress644.items.length+1)+' ちゃく';
  const b=button('',()=>hmDressShop314());b.setAttribute('aria-pressed',String(selected==='magic'));b.append(image(sprites240[4]),node('span','',names240[4]),node('small','',dressOwned314()?'もっている':HMDress314.price+' ジュエル'));grid.append(b);
 }
 hmDressShop314=function(...a){enter('magic');const r=magic.apply(this,a);const p=mark('magic','ドレス',leaveCategory);dressCatalog1217(p,'magic');return r};
 dressRoom644=function(...a){enter('dress');const r=dress.apply(this,a);const p=mark('dress','ドレス',leaveCategory);dressCatalog1217(p,HMDress644.items.find(d=>d.id===(a[0]??s.hmDressActive644??1))?.id??HMDress644.items[0].id);return r};
 roomStyle349=function(...a){enter('room');const r=room.apply(this,a);const p=mark('room','かべ・ゆか・家具',leaveCategory),tabs=p?.querySelector('.tabs350'),grid=p?.querySelector('.choices349');if(tabs&&grid&&!grid.contains(tabs))tabs.after(grid);return r};
 function previewLayout(kind,title,back,scopeSelector,stageSelector){
  const p=mark(kind,title,back),scope=p?.querySelector(scopeSelector),stage=scope?.querySelector(stageSelector);if(!stage)return;
  p.querySelector(':scope > .status299')?.remove();const body=node('div','previewBody783'),view=node('div','previewView783'),controls=node('div','previewControls783');
  for(const ch of [...scope.children])if(ch!==stage)controls.append(ch);view.append(stage);body.append(view,controls);scope.replaceWith(body);pinPreview(controls);
 }
 dressPreview346=function(...a){enter('magic');const r=preview.apply(this,a);previewLayout('trial','ドレスの しちゃく',backTo(()=>hmDressShop314()),'.preview346','.dressStage284');return r};
 roomPreview347=function(id){enter('treasure');const r=treasurePreview(id);previewLayout('treasureTrial','宝物の おためし',backTo(treasures),'.preview347','.stage347');return r};
 function pinPreview(controls){const actions=[...controls.children].filter(x=>x.matches('button'));if(!actions.length)return;const scroll=node('div','previewScroll783'),bar=node('div','previewActions783');for(const ch of [...controls.children])if(actions.includes(ch))bar.append(ch);else scroll.append(ch);controls.append(scroll,bar)}
 function confirmPurchase(name,cost,act){
  const p=current();if(!p?.dataset.shop783||flow?.owner!==s||p.querySelector('.confirm783'))return false;
  const owner=s,dialog=node('div','confirm783'),card=node('div','confirmCard783');
  dialog.setAttribute('role','dialog');dialog.setAttribute('aria-modal','true');dialog.setAttribute('aria-label','こうにゅうの かくにん');
  const prior=document.activeElement;const close=()=>{dialog.remove();if(prior?.isConnected)prior.focus()};const cancel=button('やめる',close,'sub783');
  const balance=hmWallet295().jewels;
  const ok=button('うん、かう！',()=>{
   if(owner!==s||!dialog.isConnected||current()!==p||ok.disabled)return;
   if(balance!==hmWallet295().jewels){
    ok.disabled=true;
    const warning=node('p','','ジュエルの 数が 変わったよ。お店で もう一度 たしかめてね。');
    warning.setAttribute('role','alert');card.prepend(warning);cancel.focus();return;
   }
   ok.disabled=true;close();if(balance>=cost)act();
  },'main783');
  card.append(node('h3','','これを かう？'),node('strong','',name),node('p','',cost+' ジュエル'),node('p','','のこり '+(hmWallet295().jewels-cost)+' ジュエル'),shopVoice('これを かう？'),ok,cancel);dialog.append(card);p.append(dialog);dialog.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();close()}else if(e.key==='Tab'){e.preventDefault();const buttons=[...card.querySelectorAll('button')],i=buttons.indexOf(document.activeElement);buttons[(i+(e.shiftKey?-1:1)+buttons.length)%buttons.length].focus()}});cancel.focus();autoVoice783('これを かう？','きらら',p);return true
 }
 const oldMagicConfirm=hmDressConfirm314,oldTreasureConfirm=hmConfirm297;
 hmDressConfirm314=function(){if(current()?.querySelector('.confirm783'))return;if(!dressOwned314()&&hmWallet295().jewels>=HMDress314.price&&confirmPurchase(names240[4],HMDress314.price,()=>hmDressBuy314()))return;return oldMagicConfirm()};
 hmConfirm297=function(id){if(current()?.querySelector('.confirm783'))return;const cost=HMEconomy.prices[id];if(cost!==undefined&&!hmState().kingdom.owned.includes(id)&&hmWallet295().jewels>=cost&&confirmPurchase(HMKingdomData.shop[id].name,cost,()=>hmJewelBuy295(id)))return;return oldTreasureConfirm(id)};
 app.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||!inShop()||flow?.owner!==s)return;const modal=current()?.querySelector('.confirm783');if(modal&&!modal.contains(b)){e.preventDefault();e.stopImmediatePropagation();return}
  const a=b.getAttribute('onclick')||'';let mat=a.match(/^buy349\('([^']+)'\)$/),item=mat&&HMCatalog349.items[mat[1]],act=mat&&(()=>buy349(mat[1]));
  if(!item){const md=a.match(/^dressBuy644\((\d+)\)$/);if(md){item=HMDress644.items.find(x=>x.id===Number(md[1]));act=()=>dressBuy644(Number(md[1]))}}
  if(item&&item.price>0&&hmWallet295().jewels>=item.price&&confirmPurchase(item.name,item.price,act)){e.preventDefault();e.stopImmediatePropagation()}
 },true);
 // Keep the existing purchase actions, but replace obsolete navigation on the receipt.
 function receipt(kind,again){const p=current(),scope=p?.querySelector('.purchase360');if(!scope)return false;
  const back=flow?.owner===s?flow.categoryBack:null;
  mark('receipt','おかいもの できたよ！',()=>{if(back){back()}else hmShop()});
  const stage=scope.querySelector('.dressStage284,.stage349,.hmScene');if(stage){const body=node('div','previewBody783'),view=node('div','previewView783'),controls=node('div','previewControls783');for(const ch of [...scope.children])if(ch!==stage){if(ch.matches('.spark360,button[onclick^="hmShop"],button[onclick^="hmDressShop314"],button[onclick^="roomStyle349"]'))ch.remove();else controls.append(ch)}view.append(stage);controls.append(shopVoice('おかいもの できたよ！','リボン'),button('おかいものを つづける',again,'main783'));if(kind==='dress'||kind==='magic'){
   controls.querySelector('button[onclick="playRoom()"]')?.remove();
   HMFashion1419.reveal(stage,controls,()=>{flow=null;friendShop556=null;playRoom()});
  }body.append(view,controls);scope.replaceWith(body);pinPreview(controls);autoVoice783('おかいもの できたよ！','リボン',p)}return true
 }
 const magicBuy=hmDressBuy314,treasureBuy=hmJewelBuy295,roomBuy=buy349,ordinaryBuy=dressBuy644;
 hmDressBuy314=function(...a){const active=inShop()&&flow?.owner===s,before=dressOwned314(),r=magicBuy.apply(this,a);if(active&&!before&&dressOwned314())receipt('magic',()=>hmDressShop314());return r};
 hmJewelBuy295=function(id){const active=inShop()&&flow?.owner===s,before=hmState().kingdom.owned.includes(id),r=treasureBuy(id);if(active&&!before&&hmState().kingdom.owned.includes(id))receipt('treasure',treasures);return r};
 dressBuy644=function(id){const item=HMDress644.items.find(x=>x.id===id),before=HMDress644.read(s.hmDressOwned644).includes(id),active=inShop()&&flow?.owner===s,r=ordinaryBuy(id);if(active&&item&&!before&&HMDress644.read(s.hmDressOwned644).includes(id)){purchase360(item.name,item.price,`<div class="dressStage284"><img src="${item.art}" alt=""></div>`,'');receipt('dress',()=>dressRoom644(id));if(item.price===0){
   const description=current()?.querySelector('.previewScroll783 p');
   if(description)description.textContent='おみせからの プレゼントだよ！';
   const h=current()?.querySelector('.head783 h2');if(h)h.textContent='プレゼントを もらったよ！'}}return r};
 buy349=function(id){const active=inShop()&&flow?.owner===s,before=HMCatalog349.read(s.hmCatalog349).owned.includes(id),friend=friendShop556,r=roomBuy(id);if(active&&!before&&HMCatalog349.read(s.hmCatalog349).owned.includes(id)){const context=flow;friendShop556=friend;const interim=current();if(interim)interim.dataset.shop783='room';flow=context;roomStyle349(id);flow=context;const p=current();if(p?.dataset.shop783==='room'){top(p,'かべ・ゆか・家具',leaveCategory);const msg=node('p','bought797',HMCatalog349.items[id].name+' を てにいれたよ！');msg.setAttribute('role','status');p.querySelector('.head783')?.after(msg)}}return r};
})();
