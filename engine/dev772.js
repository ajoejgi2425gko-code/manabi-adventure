/* Measured window coordinates in native artwork pixels; saved coordinates remain unchanged. */
const HMRoomWindow772=Object.freeze({
 isCurtain:id=>['curtainrose','curtainstar','curtain826-lavender'].includes(id),
 // x,y,width,height in the visible alpha-trimmed art, not the old transparent 560px tile.
 bounds(width){if(width===1254)return [150,150,505,520];const pad=Math.round((width-1672)*.12);return [2+pad,72,397,465]},
 active(list,selected){return list.includes(selected)?selected:list.at(-1)}
});
if(typeof module!=='undefined')module.exports=HMRoomWindow772;
if(typeof app!=='undefined'){
 window.HMRoomWindow772=HMRoomWindow772;
 window.roomWindow772=(stage,selected)=>{
  const pieces=[...stage.querySelectorAll('[data-room-item]')].filter(e=>HMRoomWindow772.isCurtain(e.dataset.roomItem));
  const active=HMRoomWindow772.active(pieces.map(e=>e.dataset.roomItem),selected);
  for(const el of pieces){el.classList.add('windowCurtain772');el.hidden=el.dataset.roomItem!==active;const img=el.querySelector('img');if(img)img.src='assets/window775-'+el.dataset.roomItem+'.webp';}
 };
 // Apply one presentation to all existing hands-on arithmetic views, not just clock.
 const layout=window.HMStudyLayout763.layout;
 // Existing renderers capture layout internally: CSS targets the shared hands763 class.
 // Normal quizzes across grades use a single study687 style, without replacing answer handlers.
 const render=renderQ;renderQ=function(...args){render(...args);const p=app.querySelector('.study687');if(p)p.classList.add('study772');};
}
