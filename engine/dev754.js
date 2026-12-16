/* Shared room controls, finish shop transactions and preview. No new save schema. */
const HMRoom754=Object.freeze({
 categories:[['furniture','かぐ'],['wall','かべ'],['floor','ゆか'],['bed','ベッド'],['window','まど'],['curtain','カーテン'],['light','あかり'],['petbed','ミティのベッド'],['pettoy','おもちゃ'],['tea','おちゃかい']],
 slot:d=>d.slot||HMCatalog349.items[d.id]?.slot||(d.id==='chandelier565'?'light':/^tea/.test(d.id)?'tea':'furniture'),
 finishChoices:(owned,items,slot)=>['original',...owned.filter(id=>items[id]?.slot===slot)],
 purchaseState:(old,result)=>({...result.state,active:{...old.active}}),
 nextFinish:(active,slot,id)=>active[slot]===id?'original':id,
 tabs(container,active,choose,categories,decorate){for(const [key,label] of categories){const b=document.createElement('button');b.type='button';b.dataset.roomCategory754=key;b.textContent=label;b.setAttribute('aria-pressed',String(active===key));b.onclick=()=>{if(b.isConnected)choose(key)};if(decorate)decorate(b,key,label);container.append(b)}},
 finishCards(container,slot,owned,active,choose){for(const id of this.finishChoices(owned,HMCatalog349.items,slot)){const d=HMCatalog349.items[id],b=document.createElement('button');b.type='button';b.className='secondary finishCard754';b.dataset.finish720=id;b.setAttribute('aria-pressed',String(id===(active[slot]||'original')));const im=document.createElement('img');im.src=assetURL690(window.roomFinishArt1201?.(slot,id)||HMRoomFinish687.material(slot,id)||d?.image||'assets/room-free.webp');im.alt='';const label=document.createElement('small');label.textContent=d?.name||'もとの もよう';b.append(im,label);b.onclick=()=>{if(b.isConnected)choose(id)};container.append(b)}},
 portrait(stage,node){if(!stage||!node)return;node.classList.add('roomResident754');stage.append(node)}
});
if(typeof module!=='undefined')module.exports=HMRoom754;
if(typeof app!=='undefined')(()=>{
 // Legacy star-exchange UI is retired; keep earned stars and purchased items in the old save schema.
 const kingdom=hmKingdomAction;hmKingdomAction=function(action,id,...args){if(action==='buy')return hmJewelBuy295(id);return kingdom(action,id,...args)};
 // The original shop entry points are still used; all finish changes now share the room history.
 window.equipFinish690=function(slot,id){if(!['wall','floor'].includes(slot))return;HMRoom753.finish(roomAdapter753(),slot,id);window.ownedFinish690(slot)};
 const original=roomOriginal548;roomOriginal548=function(slot){if(!['wall','floor'].includes(slot))return original(slot);const f=friendShop556;if(f&&friendAllowed552(f))return friendFinish552(f,slot,'original');HMRoom753.finish(roomAdapter753(),slot,'original');roomStyle349(slot==='wall'?'rose':'cream')};
 const equip=equip349;equip349=function(id){const slot=HMCatalog349.items[id]?.slot;if(!['wall','floor'].includes(slot))return equip(id);const f=friendShop556||'ribbon';if(f!=='ribbon'&&!friendAllowed552(f))return;const a=roomAdapter753(f);HMRoom753.finish(a,slot,HMRoom754.nextFinish(a.read().finish,slot,id));if(f==='ribbon')roomStyle349(id);else friendRoom551(f)};
 // Use the actual target room, not the Ribbon furniture, in a friend's finish shop preview.
 const style=roomStyle349;roomStyle349=function(id='rose'){style(id);const slot=HMCatalog349.items[id]?.slot,f=friendShop556;if(!f||!friendAllowed552(f)||!['wall','floor'].includes(slot))return;const old=app.querySelector('.finishPreview547');if(!old)return;const t=document.createElement('template');t.innerHTML=roomStage753(f,false);const stage=t.content.firstElementChild;stage.classList.add('finishPreview547');roomPaint753(stage,{...roomAdapter753(f).read().finish,[slot]:id});old.replaceWith(stage)};
})();
