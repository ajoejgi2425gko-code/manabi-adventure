/* Use the real resident's flat room in every furniture shop. Previews never write save data. */
(()=>{
 const finishes=['wall','floor'], special=['window','curtain'];
 const el=(tag,cls='')=>Object.assign(document.createElement(tag),{className:cls});
 function flatPreview(f,item,old){
  const state=roomAdapter753(f).read(),t=document.createElement('template');t.innerHTML=roomStage753(f,false);
  const stage=t.content.firstElementChild;
  const itemArt=item.image||((typeof teaArt631!=='undefined')?teaArt631[item.id]:null)||`assets/furniture-${item.id}.webp`;
  const catalog=roomCatalog499();if(!catalog.some(x=>x.id===item.id))catalog.push({...item,art:itemArt,owned:true});
  // Use exactly the same placement model as the editor, including the linked curtain.
  const missingWindow=!state.positions.some(v=>HMRoom816.isWindow(v.id));
  let list=state.positions;
  if(item.slot==='window')list=HMRoom816.place(list,item.id);
  else if(item.slot==='curtain'){
   if(missingWindow)list=HMRoom816.place(list,HMRoom816.basic);
   list=HMRoom816.curtain(list,item.id);
  }else if(!finishes.includes(item.slot))list=HMRoom755.autoPosition(list,item.id,roomSize526,roomWall534,roomFit511);
  const finish=finishes.includes(item.slot)?{...state.finish,[item.slot]:item.id}:state.finish;
  stage.querySelectorAll('[data-room-item]').forEach(n=>n.remove());
  stage.insertAdjacentHTML('beforeend',HMRoom753.pieces(list,catalog,'',false,roomSize526,roomDepth565,roomMark499,esc,f!=='ribbon'));
  stage.classList.add('flatPreview816');roomPaint753(stage,finish);roomGeometry753(stage,finish);window.roomWindow772(stage);stage.querySelectorAll(".roomPiece499").forEach(el=>{const v=list.find(v=>v.id===el.dataset.roomItem);if(v)window.roomPerspective769?.(el,v)});
  const sample=[...stage.querySelectorAll('[data-room-item]')].find(n=>n.dataset.roomItem===item.id);if(sample){sample.dataset.shopSample845='yes';sample.style.outline='2px dashed #ad648f';sample.style.outlineOffset='2px'}
  old.replaceWith(stage);window.roomShadows903?.(stage);window.roomCast755?.(stage,f);return stage;
 }
 const previous=roomStyle349;
 roomStyle349=function(id='rose'){
  const r=previous(id),item=HMCatalog349.items[id],f=friendShop556||'ribbon',panel=app.querySelector('[data-shop783="room"]'),body=panel?.querySelector('.style349');
  if(!item||!body||f!=='ribbon'&&!friendAllowed552(f))return r;
  let stage=body.querySelector('.roomFree499,.stage349');if(!stage)return r;
  stage=flatPreview(f,item,stage);
  if(!panel.classList.contains('scene716')){
   const view=el('div','sceneView715'),controls=el('div','sceneControls715 shopPinned716'),scroll=el('div','shopScroll716');
   const action=body.querySelector('.finishAction687')||body.querySelector('button[onclick^="buy349("],button[onclick^="equip349("],button[onclick^="goal349("]');
   for(const child of [...body.children])if(child!==stage&&child!==action)scroll.append(child);
   view.append(stage);controls.append(scroll);if(action){action.classList.add('shopAction716');controls.append(action)}
   body.classList.add('sceneBody715');body.append(view,controls);panel.classList.add('scene715','scene716','shopRoom716');
  }
  panel.classList.add('roomShop845');panel.dataset.shopResident845=f;
  const header=panel.querySelector('.head783 h2');if(header)header.textContent=(f==='ribbon'?'リボン':HMKingdomData.friends[f].name)+'の おへやの お店';
  const label=body.querySelector('small:not(.choices349 small)');if(label){const missing=item.slot==='curtain'&&!roomAdapter753(f).read().positions.some(v=>HMRoom816.isWindow(v.id));label.textContent=missing?'まどを おいた ときの おためし。さきに まどを おいてね。': 'おためしの かざりかただよ。まだ おへやは かわっていないよ。';}
  if(!finishes.includes(item.slot)){
   if(HMCatalog349.read(s.hmCatalog349).owned.includes(id)&&!special.includes(item.slot)){
    const placed=roomAdapter753(f).read().positions.some(v=>v.id===id);
    const note=el('p','roomOwned906');note.setAttribute('role','status');
    note.textContent=placed?'この おへやに かざっているよ。':'もう もっているよ。おへやで すきな ばしょに かざろう。';
    const target=body.querySelector('.shopScroll716')||body;target.append(note);
   }
   const action=body.querySelector(`button[onclick="equip349('${id}')"]`);
   if(action){const placed=roomAdapter753(f).read().positions.some(v=>v.id===id);action.textContent=placed?'おへやで いちを かえる':'おへやで かざる';action.onclick=()=>{if(action.isConnected&&HMCatalog349.read(s.hmCatalog349).owned.includes(id)){friendShop556=null;window.roomShopPlace845(f,id)}}}
  }
  // Finish controls must reflect the actual resident, even when the preview is of another selection.
  if(finishes.includes(item.slot)){
   const active=roomAdapter753(f).read().finish[item.slot];
   for(const b of body.querySelectorAll('.choices349 button')){const key=b.getAttribute('onclick')?.match(/roomStyle349\('([^']+)'\)/)?.[1];const small=b.querySelector('small');if(small&&key&&HMCatalog349.items[key])small.textContent=active===key?'つかっている':HMCatalog349.read(s.hmCatalog349).owned.includes(key)?'もっている':HMCatalog349.items[key].price+' ジュエル'}
  }
  return r;
 };
})();
