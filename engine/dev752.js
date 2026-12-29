/* dev752: shared furniture mutation and pointer interaction, independent save adapters. */
const HMRoomEdit752=Object.freeze({
 move(a,id,pos,fit){return a.map(v=>v.id===id?fit({...v,...pos}):v)},
 place(a,id,pos,fit,scale=1){return a.some(v=>v.id===id)?this.move(a,id,pos,fit):[...a,fit({id,...pos,scale})]},
 resize(a,id,d,fit,anchor){return a.map(v=>{if(v.id!==id)return v;const next=fit({...v,scale:(v.scale||1)+d});if(next.scale===v.scale)return v;return anchor?anchor(v,next,fit):next})},
 remove(a,id){return a.filter(v=>v.id!==id)}
});
if(typeof module!=='undefined')module.exports=HMRoomEdit752;
if(typeof app!=='undefined')(()=>{
 const fit=v=>typeof HMRoom901!=='undefined'?HMRoom901.manual(v,roomSize526,roomWall534,roomFit511):roomFit511(v);
 const anchor=(old,next,fit)=>typeof HMRoom901!=='undefined'?HMRoom901.anchorResize935(old,next,roomSize526,roomWall534,fit):next;
 const initial=id=>typeof HMRoom901!=='undefined'&&HMRoom901.eligible(id,roomWall534)&&(HMRoom901.bed(id)||HMRoom901.large(id))?HMRoom901.preferred(id,roomSize526):1;
 function bind(stage,adapter){
  if(!stage)return;const owner=s;let drag=null;
  const valid=()=>owner===s&&stage.isConnected&&!stage.closest('.roomViewOnly720,.friendView741,.roomView755');
  const point=e=>{const r=stage.getBoundingClientRect();return r.width>0&&r.height>0?{x:(e.clientX-r.left)/r.width*100,y:(e.clientY-r.top)/r.height*100}:null};
  const stop=e=>{e.stopImmediatePropagation();e.preventDefault()};
  // A drag belongs to exactly one pointer. Once it crosses the threshold, always
  // recompute from its starting position (including when the child moves back).
  const movable=d=>d.original&&!adapter.pick()&&!(stage.dataset.room753&&window.HMRoomWindow772?.isCurtain(d.id));
  const update=(d,e)=>{if(!movable(d))return;const dx=e.clientX-d.x,dy=e.clientY-d.y;if(!d.moved&&Math.hypot(dx,dy)<5)return;const r=stage.getBoundingClientRect();if(!(r.width>0&&r.height>0))return;d.moved=true;const v=d.original;d.preview=fit({...v,x:Math.abs(dx)<0.5?d.savedX:v.x+dx/r.width*100,y:v.y+dy/r.height*100});d.b.style.left=roomDisplayX1012(d.preview,r.width/r.height)+'%';d.b.style.top=d.preview.y+'%';d.b.style.zIndex=roomDepth565(d.preview);window.roomPerspective769?.(d.b,d.preview);if(HMRoom816.isWindow(d.id))for(const c of stage.querySelectorAll('.linkedCurtain816')){c.style.left=d.preview.x+'%';c.style.top=d.preview.y+'%'}};
  stage.addEventListener('pointerdown',e=>{if(e.button!==0)return;stop(e);if(!valid()||drag)return;const b=e.target.closest('[data-piece],[data-fpiece]'),a=adapter.read(),id=b?(b.dataset.fpiece||a[Number(b.dataset.piece)]?.id):null;const original=a.find(v=>v.id===id);const coord=(value,fallback)=>Number.isFinite(parseFloat(value))?parseFloat(value):fallback;const {width,height,left,top}=stage.getBoundingClientRect();if(!(width>0&&height>0))return;drag={width,height,left,top,id,b,savedX:original?.x,original:original?{...original,x:coord(b.style.left,original.x),y:coord(b.style.top,original.y)}:null,x:e.clientX,y:e.clientY,pointer:e.pointerId,moved:false,travel:0};try{stage.setPointerCapture(e.pointerId)}catch{drag=null}},true);
  // Do not apply a displacement measured across two different room layouts.
  const resized=()=>{
   const r=stage.getBoundingClientRect();
   return ['width','height','left','top'].some(k=>drag[k]!==r[k]);
  };
  stage.addEventListener('pointermove',e=>{if(!drag||drag.pointer!==e.pointerId)return;if(resized())return cancel(e);stop(e);drag.travel=Math.max(drag.travel,Math.hypot(e.clientX-drag.x,e.clientY-drag.y));if(valid())update(drag,e)},true);
  const cancel=e=>{if(!drag||drag.pointer!==e.pointerId)return;stop(e);drag=null;if(valid())adapter.render(adapter.selected(),adapter.pick()||'')};stage.addEventListener('pointercancel',cancel,true);stage.addEventListener('lostpointercapture',cancel,true);
  stage.addEventListener('pointerup',e=>{if(!drag||drag.pointer!==e.pointerId)return;if(resized())return cancel(e);stop(e);const d=drag;drag=null;if(!valid())return;const a=adapter.read(),pick=adapter.pick(),selected=adapter.selected(),pos=point(e);d.travel=Math.max(d.travel,Math.hypot(e.clientX-d.x,e.clientY-d.y));if(!pos||((pick||!movable(d))&&d.travel>12))return;if(pick){if(stage.classList.contains('flat816')&&HMRoomWindow772.isCurtain(pick)&&!a.some(v=>HMRoom816.isWindow(v.id)))return;if(roomCatalog499().some(v=>v.id===pick&&v.owned)){adapter.save(stage.classList.contains('flat816')&&HMRoom816.isWindow(pick)?HMRoom816.place(a,pick,pos):stage.classList.contains('flat816')&&HMRoomWindow772.isCurtain(pick)?HMRoom816.curtain(a,pick):stage.dataset.room753&&window.HMRoomWindow772?.isCurtain(pick)?HMRoom755.windowPosition(a,pick,fit):HMRoomEdit752.place(a,pick,pos,fit,initial(pick)));adapter.render(pick)}return}update(d,e);if(d.moved&&d.preview){const old=a.find(v=>v.id===d.id);if(old&&Math.hypot(d.preview.x-old.x,d.preview.y-old.y)>0.001)adapter.save(HMRoomEdit752.move(a,d.id,d.preview,fit));adapter.render(d.id)}else if(d.id){adapter.render(d.id===selected?'':d.id)}else if(selected&&!(stage.dataset.room753&&window.HMRoomWindow772?.isCurtain(selected))){adapter.save(HMRoomEdit752.move(a,selected,pos,fit));adapter.render(selected)}},true);
  // Keyboard arrows on a focused piece use the same save/undo path. Curtains
  // remain linked to their window, and inspection-only rooms cannot be edited.
  stage.addEventListener('keydown',e=>{const delta={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!delta||!valid()||drag||adapter.pick())return;const piece=e.target.closest('[data-room-item]'),id=piece?.dataset.roomItem,a=adapter.read(),v=a.find(x=>x.id===id);if(!v||HMRoomWindow772.isCurtain(id))return;stop(e);adapter.save(HMRoomEdit752.move(a,id,{x:v.x+delta[0],y:v.y+delta[1]},fit));adapter.render(id);const next=[...app.querySelectorAll('[data-room-item]')].find(x=>x.dataset.roomItem===id);next?.focus({preventScroll:true})},true);
  stage.addEventListener('click',e=>{if(e.detail!==0)stop(e)},true);
  for(const [id,d] of adapter.buttons){const b=app.querySelector('#'+id);if(!b)continue;b.onclick=()=>{if(!valid())return;const selected=adapter.selected(),a=adapter.read();if(!a.some(v=>v.id===selected)||(d!==0&&stage.dataset.room753&&window.HMRoomWindow772?.isCurtain(selected)))return;const next=d===0?HMRoomEdit752.remove(a,selected):HMRoomEdit752.resize(a,selected,d,fit,anchor);
    if(d!==0&&JSON.stringify(a)===JSON.stringify(next)){
     const status=app.querySelector('.roomStatus755');
     if(status&&!status.classList.contains('roomSaveFailure811'))status.textContent=d>0?'これいじょうは おおきく できないよ。':'これいじょうは ちいさく できないよ。';
     return;
    }
    const ok=adapter.save(next);
    // Keep the selection on failed removal; preserve the same control for repeated resizing.
    const still=adapter.read().some(v=>v.id===selected);
    adapter.render(still?selected:'');
    const editor=app.querySelector('.roomEditor755');if(editor){
     const same=editor.querySelector('#'+id);
     const item=[...editor.querySelectorAll('.roomItems755 button')].find(e=>(e.dataset.id||e.dataset.fpick)===selected);
     const category=editor.querySelector('.roomTab755[aria-pressed="true"]');
     if(same&&!same.disabled&&still)same.focus({preventScroll:true});
     else (item||category)?.focus({preventScroll:true});
    }}}
 }
 window.bindRoom752=bind;
 const ribbon=roomOpen61;roomOpen61=function(...args){ribbon(...args);if(!roomMode348)return;bind(app.querySelector('.room499 .roomFree499'),{read:roomPositions499,save:roomCommit499,pick:()=>roomPick499,selected:()=>roomPositions499()[roomSelected499]?.id,render:(id,next='')=>{roomPick499=next||null;roomSelected499=roomPositions499().findIndex(v=>v.id===id);roomOpen61()},buttons:[['roomSmall504',-.25],['roomBig504',.25],['roomRemove499',0]]})};
 const friend=friendRoom551;friendRoom551=function(f,selected='',pick=''){friend(f,selected,pick);if(!friendAllowed552(f))return;bind(app.querySelector('.friendRoom551'),{read:()=>friendRoomRead551(f),save:a=>friendRoomSave551(f,a),pick:()=>pick,selected:()=>selected,render:(id,next='')=>friendRoom551(f,id,next),buttons:[['friendSmall551',-.25],['friendBig551',.25],['friendRemove551',0]]})};
})();
