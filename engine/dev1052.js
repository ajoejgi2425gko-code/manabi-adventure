/* Save screen and gift exploration navigation; retain existing handlers. */
(()=>{
 const add=(p)=>{const h=p?.querySelector(':scope > .giftHead782');if(!h||h.querySelector('.home1052'))return;const b=document.createElement('button');b.type='button';b.className='home1052';b.textContent='⌂ トップへ';b.onclick=()=>home();h.prepend(b)};
 const saveMenu=hmSaveMenu969;hmSaveMenu969=function(...a){const ret=saveMenu.apply(this,a);HMShell1047('セーブ','ribbon-room.webp',()=>home(),'⌂ トップへ');return ret};
 const gift=hmGiftMenu;hmGiftMenu=function(...a){const ret=gift.apply(this,a);add(app.querySelector('.gift782'));return ret};
 const map=hmExploreMap;hmExploreMap=function(...a){const ret=map.apply(this,a);add(app.querySelector('.gift782'));return ret};
 const place=hmExplorePlace;hmExplorePlace=function(...a){const ret=place.apply(this,a);const p=app.querySelector('.gift782');add(p);if(p){const f=p.dataset.giftRecipient757;p.addEventListener('click',()=>{const q=app.querySelector(':scope > .hmPanel[data-gift-recipient757]');if(q&&q!==p&&!q.querySelector('.giftHead782'))HMShell1047('宝物を みつけたよ！','royal-garden.webp',()=>hmGiftMenu(f),'‹ プレゼントへ')})}return ret};
 const action=hmKingdomAction;hmKingdomAction=function(...a){const entry=app.querySelector('[data-gift-recipient757]'),owner=s,id=s.hmDressActive644;
 const eligible=a[0]==='gift'&&entry?.dataset.giftRecipient757===a[1]&&!s.hmCloset866?.active&&[2,3,4,5,6].includes(id)&&HMDress644.read(s.hmDressOwned644).includes(id);
 const ret=action.apply(this,a),panel=app.querySelector('.gift782');add(panel);
 if(ret===true&&eligible&&owner===s&&panel&&panel!==entry){const scene=panel.querySelector('.giftBody782 .hmScene'),guest=scene?.querySelector('img');if(guest){const img=document.createElement('img'),normal='assets/dress644-'+id+'.webp',pose='assets/exp1178/ribbon-d'+id+'-gift.webp';img.alt='リボン';img.dataset.giftRibbon1203='gift';img.addEventListener('error',()=>{if(img.getAttribute('src')===pose){delete img.dataset.giftRibbon1203;img.src=normal}else if(img.getAttribute('src')===normal){img.remove();scene.classList.remove('giftPair1203')}});img.src=pose;scene.classList.add('giftPair1203');scene.prepend(img)}}
 return ret};
})();
