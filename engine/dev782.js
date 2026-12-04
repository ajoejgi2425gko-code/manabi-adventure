/* dev782: scenic title, context-aware shopping, gift and teacher hint layouts. */
(()=>{
 const el=(tag,cls='',text='')=>Object.assign(document.createElement(tag),{className:cls,textContent:text});
 const btn=(text,fn)=>Object.assign(el('button','',text),{type:'button',onclick:fn});
 const friendBack=f=>{hmFriendClub();app.querySelector(`[data-friend734="${f}"]`)?.click()};
 const title=hmTitle293;hmTitle293=function(){title();app.querySelector('.title293')?.classList.add('title782')};app.querySelector('.title293')?.classList.add('title782');
 let origin=null;
 const shopScreen=()=>app.querySelector('[data-shop782],.shop734,.shopScene716,.shopRoom716,.shopDress716,.preview346,.dressShop314,.dress644,.shop711');
 function remember(kind){if(shopScreen()&&origin?.owner===s){if(app.querySelector('.shop734'))origin={owner:s,kind:'category',back:()=>hmShop()};return;}const ward=app.querySelector('[data-wardrobe774]'),room=app.querySelector('[data-room-editor755],[data-room-visit756]');let back=()=>hmShop();if(ward){const f=ward.dataset.wardrobe774;back=()=>f==='ribbon'?playRoom():friendDress552(f)}else if(room){const f=room.dataset.roomEditor755||room.dataset.roomVisit756||'ribbon';const edit=room.hasAttribute('data-room-editor755');back=()=>edit?(f==='ribbon'?roomEdit348():friendRoom551(f)):roomVisit756(f)}else if(kind==='root')back=()=>home();origin={owner:s,back,kind};}
 function returnOrigin(){const o=origin;origin=null;if(o?.owner===s)o.back();else hmShop()}
 function setup(kind){const p=app.querySelector('.hmPanel');if(!p)return;p.dataset.shop782=kind;const root=!!p.querySelector('.shop734');if(root){origin={owner:s,kind:'root',back:()=>home()};return}
 p.classList.add('shopDetail782');let top=p.querySelector('.sceneTop715,.top734');if(!top){top=el('header','shopHead782');const h=p.querySelector(':scope > h2');if(h)top.append(h);p.prepend(top)}
 let b=top.querySelector('button');if(!b||!b.textContent.includes('もどる')){b=btn('‹ もどる',returnOrigin);top.prepend(b)}else{b.textContent='‹ もどる';b.removeAttribute('onclick');b.onclick=returnOrigin}b.dataset.return782='yes';
 for(const x of p.querySelectorAll('button')){if(x===b)continue;const t=x.textContent.replace(/\s/g,''),a=x.getAttribute('onclick')||'';if(/^(?:‹)?(?:お店へ|おみせ|お店のいりぐち|おへやへ|おへやへもどる|お店へもどる|クローゼットへ)$/.test(t)||a==='hmPersonalRoom()')x.remove()}
 }
 const wrap=(name,fn,kind)=>function(...args){remember(kind);const r=fn.apply(this,args);setup(kind);return r};
 const shop=hmShop;hmShop=function(...a){origin=null;const r=shop.apply(this,a);if(app.querySelector('.shop734,.shopScene716'))setup('root');return r};
 hmDressShop314=wrap('magic',hmDressShop314,'magic');
 dressRoom644=wrap('dress',dressRoom644,'dress');
 roomStyle349=wrap('room',roomStyle349,'room');
 const preview=dressPreview346;dressPreview346=function(...a){remember('preview');const r=preview(...a);setup('preview');const b=app.querySelector('[data-return782]');if(b)b.onclick=()=>hmDressShop314();return r};
 // A category chosen from the shop entrance returns to that entrance, not the home screen.
 
 const gift=hmGiftMenu;hmGiftMenu=function(f){const r=gift(f);const p=app.querySelector('[data-gift-recipient757]');if(!p)return r;const art=p.querySelector(':scope > .hmScene');if(art){const bg=HMAssets.scene(({aqua:'pondAfter',flare:'garden',flora:'forest',luna:'castleNight',stella:'starAfter'})[f]||'room');art.style.backgroundImage=`url("${bg}")`;const im=art.querySelector('img');if(im)im.src='assets/'+friendLook552(f)}scenicGift(p,'プレゼント',()=>friendBack(f));return r};
 function scenicGift(p,name,back){p.classList.add('gift782');const head=el('header','giftHead782');head.append(btn('‹ もどる',back),el('h2','',name));const body=el('div','giftBody782'),art=p.querySelector(':scope > .hmScene'),controls=el('section','giftControls782');for(const n of [...p.children]){if(n===art)continue;if(n.matches('h2,.status299')||n.tagName==='BUTTON'&&n.textContent.replace(/\s/g,'')==='もどる')n.remove();else controls.append(n)}if(art)body.append(art);body.append(controls);p.replaceChildren(head,body);window.scrollTo(0,0)}
 const map=hmExploreMap;hmExploreMap=function(){const r=map();const p=app.querySelector('[data-gift-recipient757]');if(p){const f=p.dataset.giftRecipient757;scenicGift(p,'プレゼントを さがす',()=>hmGiftMenu(f))}return r};
 const place=hmExplorePlace;hmExplorePlace=function(id){const r=place(id);const p=app.querySelector('[data-gift-recipient757]');if(p)scenicGift(p,HMKingdomData.places[id]?.name||'宝物さがし',()=>hmExploreMap());return r};
 const giftAction=hmKingdomAction;hmKingdomAction=function(action,f,...args){const was=action==='gift'&&!!app.querySelector('[data-gift-recipient757="'+f+'"]'),old=app.firstElementChild;const r=giftAction(action,f,...args);if(was&&old!==app.firstElementChild){const p=app.querySelector('.hmPanel');if(p){const a=p.querySelector(':scope > .hmScene');if(a)a.style.backgroundImage=`url("${HMAssets.scene(({aqua:'pondAfter',flare:'garden',flora:'forest',luna:'castleNight',stella:'starAfter'})[f]||'room')}")`;const next=p.querySelector('button[onclick="hmFriendClub()"]');if(next){next.removeAttribute('onclick');next.onclick=()=>friendBack(f)}scenicGift(p,'プレゼントを おくったよ',()=>friendBack(f))}}return r};
 const render=renderQ;renderQ=function(...a){const r=render.apply(this,a),p=app.querySelector('.practice712'),stage=p?.querySelector('.rehearsal712'),controls=p?.querySelector('.practiceControls712'),hintButton=controls?.querySelector('button[onclick="hint()"]'),feedback=controls?.querySelector('#feedback');if(!stage||!hintButton||!feedback)return r;
 p.classList.add('teacherHint782');const guide=stage.querySelector('.teacher739'),panel=el('aside','teacherBox782');const im=el('img','teacherPortrait782');im.src='assets/npc737-teacher-guide.webp';im.alt='レイディ先生';const dialog=el('div','teacherTalk782');if(guide)dialog.append(guide);else dialog.append(el('strong','','レイディ先生'));feedback.setAttribute('role','status');dialog.append(feedback);hintButton.textContent='ヒントを きく';dialog.append(hintButton);panel.append(im,dialog);stage.append(panel);return r};
})();
