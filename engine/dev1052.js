/* Save screen and gift exploration navigation; retain existing handlers. */
(()=>{
 const add=(p)=>{const h=p?.querySelector(':scope > .giftHead782');if(!h||h.querySelector('.home1052'))return;const b=document.createElement('button');b.type='button';b.className='home1052';b.textContent='⌂ トップへ';b.onclick=()=>home();h.prepend(b)};
 const saveMenu=hmSaveMenu969;hmSaveMenu969=function(...a){const ret=saveMenu.apply(this,a);HMShell1047('セーブ','ribbon-room.webp',()=>home(),'⌂ トップへ');return ret};
 const gift=hmGiftMenu;hmGiftMenu=function(...a){const ret=gift.apply(this,a);add(app.querySelector('.gift782'));return ret};
 const map=hmExploreMap;hmExploreMap=function(...a){const ret=map.apply(this,a);add(app.querySelector('.gift782'));return ret};
 const place=hmExplorePlace;hmExplorePlace=function(...a){const ret=place.apply(this,a);const p=app.querySelector('.gift782');add(p);if(p){const f=p.dataset.giftRecipient757;p.addEventListener('click',()=>{const q=app.querySelector(':scope > .hmPanel[data-gift-recipient757]');if(q&&q!==p&&!q.querySelector('.giftHead782'))HMShell1047('宝物を みつけたよ！','royal-garden.webp',()=>hmGiftMenu(f),'‹ プレゼントへ')})}return ret};
 const action=hmKingdomAction;hmKingdomAction=function(...a){const ret=action.apply(this,a);add(app.querySelector('.gift782'));return ret};
})();
