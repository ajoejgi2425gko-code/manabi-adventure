/* dev843: atomic finish purchases; retain the actual resident and the shop context. */
(()=>{
 const slots=['wall','floor'], oldBuy=buy349, oldStyle=roomStyle349;
 const target=()=>friendShop556||'ribbon';
 const clearWarning=()=>{const n=document.getElementById('notice');if(n?.textContent==='プロフィールを保存できません。保護者画面からバックアップしてください。')n.textContent=''};
 function status(message,failed=false){
  const panel=app.querySelector('.hmPanel');if(!panel)return;
  const old=panel.querySelector('.bought797,.shopFailure808');old?.remove();
  if(failed){shopFailure808();return}
  const msg=document.createElement('p');msg.className='bought797';msg.setAttribute('role','status');msg.textContent=message;panel.querySelector('.head783')?.after(msg);
 }
 buy349=function(id){
  const item=HMCatalog349.items[id];if(!item||!slots.includes(item.slot))return oldBuy(id);
  const f=target(),owner=s;if(f!=='ribbon'&&!friendAllowed552(f))return;
  const old=HMCatalog349.read(s.hmCatalog349),r=HMCatalog349.buy(s.hmCatalog349,hmWallet295().jewels,id);
  if(!r)return roomStyle349(id);
  // Stage ownership and payment without a save; the room adapter commits them
  // together with the finish in one save and records an ordinary undo entry.
  const keys=['hmCatalog349','hmEconomy','hmGoal349','friendGoal557'];
  const before=keys.map(k=>[k,Object.hasOwn(owner,k),owner[k]]);
  owner.hmCatalog349=HMRoom754.purchaseState(old,r);
  owner.hmEconomy={...hmWallet295(),jewels:r.jewels};
  if(owner.hmGoal349===id){owner.hmGoal349=null;delete owner.friendGoal557;}
  const ok=HMRoom753.finish(roomAdapter753(f),item.slot,id);
  if(!ok){for(const [k,has,v] of before){if(has)owner[k]=v;else delete owner[k]}}
  friendShop556=f==='ribbon'?null:f;
  roomStyle349(id);
  if(ok){clearWarning();status(item.name+' を かって、おへやに かざったよ！')}
  else status('',true);
 };
 roomStyle349=function(id='rose'){
  const r=oldStyle(id),item=HMCatalog349.items[id],f=target();
  if(!item||!slots.includes(item.slot)||(f!=='ribbon'&&!friendAllowed552(f)))return r;
  const panel=app.querySelector('[data-shop783="room"]')||app.querySelector('.hmPanel');
  if(!panel)return r;
  // Friends previously skipped the common landscape shop renderer.
  if(f!=='ribbon'&&!panel.classList.contains('scene716')){
   const body=panel.querySelector('.style349'),stage=body?.querySelector('.roomFree499,.stage349');
   if(body&&stage){
    const view=document.createElement('div'),controls=document.createElement('div'),scroll=document.createElement('div');
    view.className='sceneView715';controls.className='sceneControls715 shopPinned716';scroll.className='shopScroll716';
    const action=body.querySelector('.finishAction687');
    for(const ch of [...body.children])if(ch!==stage&&ch!==action)scroll.append(ch);
    view.append(stage);controls.append(scroll);if(action){action.classList.add('shopAction716');controls.append(action)}
    body.classList.add('sceneBody715');body.append(view,controls);panel.classList.add('scene715','scene716','shopRoom716');
    window.scrollTo(0,0);
   }
  }
  const active=roomAdapter753(f).read().finish[item.slot],owned=HMCatalog349.read(s.hmCatalog349).owned.includes(id);
  if(f!=='ribbon')panel.querySelector('.finishAction687 button.secondary')?.remove();
  const action=panel.querySelector(`button[onclick="equip349('${id}')"]`);
  if(action&&owned){
   action.disabled=active===id;action.textContent=active===id?'いま つかっている':'これに かえる';
   action.onclick=()=>{if(!action.isConnected||active===id)return;const ok=HMRoom753.finish(roomAdapter753(f),item.slot,id);friendShop556=f==='ribbon'?null:f;roomStyle349(id);if(ok){clearWarning();status(item.name+' に かえたよ！')}else status('',true)};
  }
  const reset=panel.querySelector('button[onclick^="roomOriginal548"]');
  if(reset){reset.disabled=!active;reset.onclick=()=>{if(!reset.isConnected)return;const ok=HMRoom753.finish(roomAdapter753(f),item.slot,'original');friendShop556=f==='ribbon'?null:f;roomStyle349(id);if(ok){clearWarning();status('もとの もように もどしたよ！')}else status('',true)}}
  return r;
 };
})();
