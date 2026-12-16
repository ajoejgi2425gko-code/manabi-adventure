/* Shared furniture validation and dedicated gift exploration. Legacy saves remain intact. */
const HMRoomEdit751=Object.freeze({normalize(list,catalog,fit){const ids=new Set(catalog.map(d=>d.id));return list.filter(v=>v&&ids.has(v.id)&&Number.isFinite(v.x)&&Number.isFinite(v.y)).map(v=>fit({...v}));}});
(()=>{
 const commit=roomCommit499,friendCommit=friendRoomSave551;
 const normalize=a=>HMRoomEdit751.normalize(a,roomCatalog499(),roomFit511);
 roomCommit499=function(a){return commit(normalize(a))};
 friendRoomSave551=function(f,a){if(!friendAllowed552(f))return;return friendCommit(f,normalize(a))};
 const gift=hmGiftMenu;let context=null;
 const btn=(label,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=()=>{if(b.isConnected)fn()};return b};
 const valid=()=>context&&context.owner===s&&HMLife.available(hmState(),context.f);
 const current=()=>valid()?context:null;
 const giftPage=(ctx,title,body)=>{hmPage(title,body);const p=app.querySelector('.hmPanel');if(p)p.dataset.giftRecipient757=ctx.f;return p};
 const active=()=>{const ctx=current();return ctx&&app.querySelector('.hmPanel[data-gift-recipient757="'+ctx.f+'"]')?ctx:null};
 // dev1201: use only the owned, currently worn full dress. The discovery pose is limited to a successful treasure result.
 function treasureRibbon1201(panel,found=false){
  const id=s.hmDressActive644;if(s.hmCloset866?.active||![2,3,4,5,6].includes(id)||!HMDress644.read(s.hmDressOwned644).includes(id))return;
  const dress=HMDress644.items.find(d=>d.id===id),img=panel.querySelector('.hmScene > img');if(!dress||!img)return;
  const base=img.getAttribute('src'),normal=dress.art,pose='assets/exp1178/ribbon-d'+id+'-surprise.webp';
  img.addEventListener('error',()=>{if(img.getAttribute('src')===pose){delete img.dataset.treasurePose1201;img.src=normal}else if(img.getAttribute('src')===normal&&base&&base!==normal)img.src=base});
  if(found)img.dataset.treasurePose1201='surprise';img.src=found?pose:normal;
 }

 hmGiftMenu=function(f){if(!HMLife.available(hmState(),f))return;context={owner:s,f};gift(f);const p=app.querySelector('.hmPanel');if(!p)return;p.dataset.giftRecipient757=f;const old=p.querySelector('button[onclick="hmExploreMap()"]');const b=btn('プレゼントを さがす',()=>hmExploreMap());if(old)old.replaceWith(b);else p.append(b)};
 hmExploreMap=function(){const ctx=active();if(!ctx)return hmFriendClub();const p=giftPage(ctx,'プレゼントを さがす','<p>'+HMKingdomData.friends[ctx.f].name+'に あげる 宝物を みつけよう！</p>');if(!p)return;for(const [id,d] of Object.entries(HMKingdomData.places))p.append(btn(d.name,()=>hmExplorePlace(id)));p.append(btn('‹ プレゼント',()=>hmGiftMenu(ctx.f)))};
 hmExplorePlace=function(id){const ctx=active();if(!ctx)return hmFriendClub();const d=HMKingdomData.places[id];if(!d)return hmExploreMap();const p=giftPage(ctx,d.name,hmScene(id,'ribbon')+'<p>どこを しらべよう？</p>');if(!p)return;treasureRibbon1201(p);for(const [spot,label] of d.spots)p.append(btn(label,()=>{if(active()!==ctx)return;const r=HMKingdom.explore(hmState(),id,spot);if(!r||!hmCommit865(r.state))return;const q=giftPage(ctx,'宝物を みつけたよ！',hmScene(id,'ribbon'));if(!q)return;treasureRibbon1201(q,true);const msg=document.createElement('p');msg.setAttribute('role','status');msg.textContent=r.message;q.append(msg,btn('🔊 もういちど きく',()=>{if(active()===ctx&&q.isConnected)speak(msg.textContent,'リボン')}),btn('プレゼントへ',()=>hmGiftMenu(ctx.f)),btn('もうすこし さがす',()=>hmExplorePlace(id)))}));p.append(btn('‹ さがす ばしょ',()=>hmExploreMap()))};
 hmWorldMap=()=>home();hmMapVisit=()=>home();hmMapAction=()=>home();hmRoutineWait=()=>home();hmJournal299=()=>home();hmCollection=()=>hmPersonalRoom();hmShopConfirm=()=>hmShop();
 const club=hmFriendClub;hmFriendClub=function(...a){context=null;return club(...a)};
 const top=home;home=function(...a){context=null;return top(...a)};
})();
