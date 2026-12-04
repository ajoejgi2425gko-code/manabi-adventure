/* dev752: shared furniture mutation and pointer interaction, independent save adapters. */
const HMRoomEdit752=Object.freeze({
 move(a,id,pos,fit){return a.map(v=>v.id===id?fit({...v,...pos}):v)},
 place(a,id,pos,fit){return a.some(v=>v.id===id)?this.move(a,id,pos,fit):[...a,fit({id,...pos,scale:1})]},
 resize(a,id,d,fit){return this.move(a,id,{scale:(a.find(v=>v.id===id)?.scale||1)+d},fit)},
 remove(a,id){return a.filter(v=>v.id!==id)}
});
if(typeof module!=='undefined')module.exports=HMRoomEdit752;
if(typeof app!=='undefined')(()=>{
 const fit=v=>roomFit511(v);
 function bind(stage,adapter){
  if(!stage)return;const owner=s;let drag=null;
  const valid=()=>owner===s&&stage.isConnected&&!stage.closest('.roomViewOnly720,.friendView741,.roomView755');
  const point=e=>{const r=stage.getBoundingClientRect();return {x:(e.clientX-r.left)/r.width*100,y:(e.clientY-r.top)/r.height*100}};
  const stop=e=>{e.stopImmediatePropagation();e.preventDefault()};
  stage.addEventListener('pointerdown',e=>{if(e.button!==0)return;stop(e);if(!valid())return;const b=e.target.closest('[data-piece],[data-fpiece]'),a=adapter.read(),id=b?(b.dataset.fpiece||a[Number(b.dataset.piece)]?.id):null;const original=a.find(v=>v.id===id);drag={id,b,original:original?{...original,x:parseFloat(b.style.left)||original.x,y:parseFloat(b.style.top)||original.y}:null,x:e.clientX,y:e.clientY,pointer:e.pointerId};stage.setPointerCapture(e.pointerId)},true);
  stage.addEventListener('pointermove',e=>{if(!drag||drag.pointer!==e.pointerId)return;stop(e);if(!drag.original||(stage.dataset.room753&&window.HMRoomWindow772?.isCurtain(drag.id))||adapter.pick()||Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<5)return;const r=stage.getBoundingClientRect(),v=drag.original;drag.preview=fit({...v,x:v.x+(e.clientX-drag.x)/r.width*100,y:v.y+(e.clientY-drag.y)/r.height*100});drag.b.style.left=drag.preview.x+'%';drag.b.style.top=drag.preview.y+'%';drag.b.style.zIndex=110;window.roomPerspective769?.(drag.b,drag.preview)},true);
  const cancel=e=>{if(!drag||drag.pointer!==e.pointerId)return;stop(e);drag=null;if(valid())adapter.render(adapter.selected())};stage.addEventListener('pointercancel',cancel,true);stage.addEventListener('lostpointercapture',cancel,true);
  stage.addEventListener('pointerup',e=>{if(!drag||drag.pointer!==e.pointerId)return;stop(e);const d=drag;drag=null;if(!valid())return;const a=adapter.read(),pick=adapter.pick(),selected=adapter.selected();if(pick){if(roomCatalog499().some(v=>v.id===pick&&v.owned)){adapter.save(stage.dataset.room753&&window.HMRoomWindow772?.isCurtain(pick)?HMRoom755.windowPosition(a,pick,fit):HMRoomEdit752.place(a,pick,point(e),fit));adapter.render(pick)}return}if(d.preview){adapter.save(HMRoomEdit752.move(a,d.id,d.preview,fit));adapter.render(d.id)}else if(d.id){adapter.render(d.id===selected?'':d.id)}else if(selected&&!(stage.dataset.room753&&window.HMRoomWindow772?.isCurtain(selected))){adapter.save(HMRoomEdit752.move(a,selected,point(e),fit));adapter.render(selected)}},true);
  stage.addEventListener('click',e=>{if(e.detail!==0)stop(e)},true);
  for(const [id,d] of adapter.buttons){const b=app.querySelector('#'+id);if(!b)continue;b.onclick=()=>{if(!valid())return;const selected=adapter.selected(),a=adapter.read();if(!a.some(v=>v.id===selected)||(d!==0&&stage.dataset.room753&&window.HMRoomWindow772?.isCurtain(selected)))return;adapter.save(d===0?HMRoomEdit752.remove(a,selected):HMRoomEdit752.resize(a,selected,d,fit));adapter.render(d===0?'':selected)}}
 }
 window.bindRoom752=bind;
 const ribbon=roomOpen61;roomOpen61=function(...args){ribbon(...args);if(!roomMode348)return;bind(app.querySelector('.room499 .roomFree499'),{read:roomPositions499,save:roomCommit499,pick:()=>roomPick499,selected:()=>roomPositions499()[roomSelected499]?.id,render:id=>{roomPick499=null;roomSelected499=roomPositions499().findIndex(v=>v.id===id);roomOpen61()},buttons:[['roomSmall504',-.25],['roomBig504',.25],['roomRemove499',0]]})};
 const friend=friendRoom551;friendRoom551=function(f,selected='',pick=''){friend(f,selected,pick);if(!friendAllowed552(f))return;bind(app.querySelector('.friendRoom551'),{read:()=>friendRoomRead551(f),save:a=>friendRoomSave551(f,a),pick:()=>pick,selected:()=>selected,render:id=>friendRoom551(f,id),buttons:[['friendSmall551',-.25],['friendBig551',.25],['friendRemove551',0]]})};
})();
