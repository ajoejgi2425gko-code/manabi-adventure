/* dev769: presentation-only furniture perspective, constrained to existing room bounds. */
const HMRoomPerspective769=Object.freeze({
 factor(x,y,w,h,scale,flat=false){
  if(flat||![x,y,w,h,scale].every(Number.isFinite)||w<=0||h<=0||scale<=0)return 1;
  const desired=1.08+.22*Math.max(0,Math.min(1,(y-60)/40));
  const edge=Math.min(2*Math.min(x,100-x)/(w*scale),2*Math.min(y,100-y)/(h*scale));
  return Math.max(1,Math.min(desired,edge));
 }
});
if(typeof module!=='undefined')module.exports=HMRoomPerspective769;
if(typeof app!=='undefined'){
 window.roomPerspective769=(el,v)=>{
  if(!el||!v)return;
  const w=parseFloat(el.style.width),h=parseFloat(el.style.height);
  const scale=v.scale||1;
  // Use the conservative square width, so even the narrow panorama is safe.
  const flat=roomWall534(v.id)||v.id==='rug565'||/^tea/.test(v.id);
  const factor=HMRoomPerspective769.factor(v.x,v.y,w,h,scale,flat);
  el.style.setProperty('--roomScale769',String(scale));
  el.style.setProperty('--roomPerspective769',String(factor));
  el.dataset.roomPerspective769=String(factor);
 };
 window.roomPerspectiveStage769=(stage,f)=>{
  if(!stage?.classList.contains('panoramaStage724'))return;
  const v=roomAdapter753(f).read().positions;
  // Both edit and visit markup are emitted in identical order by HMRoom753.pieces.
  stage.querySelectorAll('.roomPiece499').forEach((el,i)=>roomPerspective769(el,v[i]));
 };
}
