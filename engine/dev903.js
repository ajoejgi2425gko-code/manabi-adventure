/* dev903: alpha-bound contact shadows; presentation only. */
const HMRoom903=Object.freeze({
 bounds:Object.freeze({"assets/furn644-1.webp":[498,412,8,8,490,404],"assets/furn644-2.webp":[416,508,8,8,408,500],"assets/furn644-3.webp":[389,501,8,8,381,493],"assets/furn644-4.webp":[469,436,8,8,461,428],"assets/furn644-5.webp":[332,470,8,8,324,462],"assets/furn644-6.webp":[443,466,8,8,435,458],"assets/furn662-1.webp":[357,397,15,14,342,382],"assets/furn662-2.webp":[462,498,14,14,447,483],"assets/furn662-3.webp":[410,477,16,15,396,462],"assets/furn662-4.webp":[362,480,15,14,347,466],"assets/furn662-5.webp":[269,480,15,14,255,466],"assets/furn662-6.webp":[235,504,15,15,220,490],"assets/furn662-7.webp":[478,513,15,15,462,499],"assets/furn662-8.webp":[440,445,15,15,425,431],"assets/furniture-bedmoon.webp":[560,560,56,97,504,463],"assets/furniture-bedrose.webp":[560,560,57,100,503,459],"assets/bed744-rose.webp":[1616,1104,186,61,1433,1044],"assets/bed903-aqua.webp":[1110,820,54,55,1015,751],"assets/bed903-flare.webp":[1143,820,75,58,1061,759],"assets/bed906-flora.webp":[1539,1094,149,53,1435,1031],"assets/bed906-stella.webp":[1052,918,69,50,994,860]}),
 shadow(path,w,h){
  const a=this.bounds[path];if(!a||!(w>0&&h>0))return null;
  const [iw,ih,l,t,r,b]=a,k=Math.min(w/iw,h/ih);
  return {x:(w+(l+r-iw)*k)/2,y:(h-ih*k)/2+b*k,width:(r-l)*k*.82,height:Math.max(2,Math.min(h*.075,(r-l)*k*.13))};
 }
});
if(typeof module!=='undefined')module.exports=HMRoom903;
if(typeof app!=='undefined'){
 const active=new WeakMap();
 const tracked=new Set();
 function release(el){
  const previous=active.get(el);
  previous?.ro.disconnect();previous?.shadow.remove();
  active.delete(el);tracked.delete(el);
 }
 // One observer for removed furniture, including screen navigation where a
 // ResizeObserver notification is not guaranteed.
 const cleanup=new MutationObserver(records=>{
  if(!records.some(r=>r.removedNodes.length))return;
  for(const el of tracked)if(!el.isConnected)release(el);
 });
 cleanup.observe(app,{childList:true,subtree:true});
 const original=window.roomPerspectiveStage769;
 window.roomPerspectiveStage769=function(stage,f){
  original?.(stage,f);window.roomShadows903(stage);
 };
 window.roomShadows903=function(stage){
  if(!stage?.classList.contains('flat816'))return;
  for(const el of stage.querySelectorAll(':scope > .roomPiece499')){
   const img=el.querySelector('img');
   const path=img?.getAttribute('src');
   const previous=active.get(el);
   if(!HMRoom903.bounds[path]||roomWall534(el.dataset.roomItem)){
    release(el);continue;
   }
   if(previous&&previous.path===path&&previous.shadow.parentNode===el){previous.update();continue;}
   release(el);
   const shadow=document.createElement('span');shadow.className='roomContact903';shadow.setAttribute('aria-hidden','true');el.prepend(shadow);
   const update=()=>{
    if(!el.isConnected)return;
    const g=HMRoom903.shadow(path,el.clientWidth,el.clientHeight);
    if(!g)return;
    shadow.style.left=g.x+'px';shadow.style.top=g.y+'px';shadow.style.width=g.width+'px';shadow.style.height=g.height+'px';
   };
   const ro=new ResizeObserver(()=>{if(!el.isConnected){ro.disconnect();if(active.get(el)?.ro===ro)release(el);return}update()});
   active.set(el,{path,shadow,ro,update});tracked.add(el);ro.observe(el);
   requestAnimationFrame(update);
  }
 };
}
