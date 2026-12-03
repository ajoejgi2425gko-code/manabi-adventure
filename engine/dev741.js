/* dev741: room usability and contextual private-clothes reactions */
(()=>{
const button=(t,fn)=>Object.assign(document.createElement('button'),{type:'button',textContent:t,onclick:fn});
const categories=()=>HMRoom754.categories;
const state=new WeakMap();
const old=friendRoom551;friendRoom551=function(f,selected='',pick=''){
 if(!friendAllowed552(f))return;old(f,selected,pick);const p=app.querySelector('.friendRoom740'),stage=p?.querySelector('.friendRoom551'),controls=p?.querySelector('.friendControls740');if(!stage||!controls)return;
 const owner=s, prefs=state.get(s)||{};state.set(s,prefs);const cat=prefs[f]||'furniture';p.classList.add('friendRoom741');
 const active=s.friendFinish552?.[f]||{},wide=roomGeometry753(stage,active);p.classList.toggle('friendWide741',wide);
 const shelf=controls.querySelector('.roomChoices499'),tabs=document.createElement('div');tabs.className='friendTabs741';
 const catalog=roomCatalog499();const slot=id=>HMRoom754.slot(catalog.find(d=>d.id===id)||{id});
 HMRoom754.tabs(tabs,cat,key=>{if(owner!==s)return;prefs[f]=key;friendRoom551(f)},categories());
 controls.prepend(tabs);const labels=[...controls.querySelectorAll('label')];for(const label of labels){const k=label.querySelector('select')?.getAttribute('onchange')?.includes("'wall'")?'wall':'floor';label.hidden=k!==cat;}
 if(['wall','floor'].includes(cat)){const cards=document.createElement('div');cards.className='roomChoices499 finishCards754';HMRoom754.finishCards(cards,cat,HMCatalog349.read(s.hmCatalog349).owned,roomAdapter753(f).read().finish,id=>{if(owner===s)friendFinish552(f,cat,id)});tabs.after(cards);for(const label of labels)label.hidden=true;}
 if(shelf){shelf.hidden=['wall','floor'].includes(cat);for(const b of shelf.querySelectorAll('[data-fpick]')){const d=catalog.find(x=>x.id===b.dataset.fpick);b.hidden=!(d?.owned&&(cat==='all'||slot(d.id)===cat));}}
 const top=p.querySelector('.friendTop740');const view=button('ひろく みる',()=>{const on=p.classList.toggle('friendView741');view.textContent=on?'かぐを えらぶ':'ひろく みる'});top.append(view);
 for(const n of controls.querySelectorAll('p:not([role=status])'))n.remove();
 // dev748: shared room presentation convention, lower catalogue overlay and persistent view preference.
 const layout=()=>{p.classList.toggle('friendTray748',wide);p.classList.toggle('friendView741',!!prefs[f+'View']);view.textContent=prefs[f+'View']?'かぐを えらぶ':'ひろく みる'};
 view.onclick=()=>{if(owner!==s)return;prefs[f+'View']=!prefs[f+'View'];layout()};
 const actions=document.createElement('div');actions.className='friendActions748';
 for(const row of [...controls.querySelectorAll(':scope > .roomActions499')]){actions.append(...row.children);row.remove()}
 const shop=controls.querySelector('.roomShop555');if(shop)actions.append(shop);if(actions.children.length)controls.append(actions);
 const done=[...controls.querySelectorAll(':scope > button')].find(b=>b.textContent.trim()==='できた！');done?.remove();
 const title=document.createElement('strong');title.textContent=HMKingdomData.friends[f].name+'の おへや';top.prepend(title);
 layout();
 const id=pick||selected;if(wide&&['curtainrose','curtainstar'].includes(id)){top.append(button('まどに おく',()=>{if(owner!==s)return;const a=friendRoomRead551(f);friendRoomSave551(f,[...a.filter(v=>v.id!==id),{id,x:12,y:26,scale:1.3}]);friendRoom551(f,id)}))}
};
const room=roomOpen61;roomOpen61=function(...a){room(...a);const p=app.querySelector('.room720.panorama724');if(!p)return;const id=roomPick499||roomPositions499()[roomSelected499]?.id;if(!['curtainrose','curtainstar'].includes(id))return;const top=p.querySelector('.sceneTop715');top?.append(button('まどに おく',()=>{const a=roomPositions499(),i=a.findIndex(v=>v.id===id),v={id,x:12,y:26,scale:1.3};if(i<0){a.push(v);roomSelected499=a.length-1}else{a[i]=v;roomSelected499=i}roomPick499=null;roomCommit499(a);roomOpen61()}))};
const reactions={stella:'art741-stella-shy.webp',flora:'art741-flora-shy.webp'};
const guest=teaGuest650;teaGuest650=function(f,happy=false){const base=guest(f,happy),r=teaRun357;if(!reactions[f]||!happy||!r||r.friend!==f||r.finished||friendLookIndex681(f)!==0)return base;return r.served.includes(f==='stella'?'cake':'fruit')?'assets/'+reactions[f]:base};
const fr=friendshipRender510;friendshipRender510=function(){fr();const r=friendshipRun510;if(r?.owner!==s||r.choice===null||!reactions[r.f]||friendLookIndex681(r.f)!==0)return;const imgs=app.querySelectorAll('.friendScene716 .hmScene > img');if(imgs.length===2)imgs[1].src='assets/'+reactions[r.f]};
})();

/* v743: private clothes only, completion reaction after favourite final treat. */
(()=>{
 const guest=teaGuest650;
 teaGuest650=function(f,happy=false){const base=guest(f,happy),r=teaRun357;
 if(!happy||!r?.finished||r.friend!==f||friendLookIndex681(f)!==0)return base;
 if(f==='flare'&&r.served.at(-1)==='cake')return 'assets/art743-flare-reaction.webp';
 if(f==='luna'&&r.served.at(-1)==='cookie')return 'assets/art743-luna-reaction.webp';
 return base;
 };
})();
