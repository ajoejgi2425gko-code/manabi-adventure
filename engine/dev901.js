/* dev901: floor contact and character-aware placement for existing furniture artwork. */
const HMRoom901=Object.freeze({
 ratio:941/1672,
 original(id){return String(id).replace(/-copy1012(?:-[3-6])?$/,'')},
 alpha(id){return this.alpha932[this.original(id)]},
 alpha932:Object.freeze({"furn662-2":[462,498,14,14,447,484],"furn644-1":[498,412,8,8,490,404],"furn644-2":[416,508,8,8,408,500],"furn644-3":[389,501,8,8,381,493],"furn644-4":[469,436,8,8,461,428],"furn662-3":[410,477,15,15,396,463],"furn662-4":[362,480,15,14,348,466],"furn662-7":[478,513,14,14,463,499],"furn662-8":[440,445,14,15,425,431],"bedrose":[1616,1104,185,60,1433,1045],"bedaqua":[1110,820,54,55,1016,751],"bedflare":[1143,820,75,57,1062,759],"bedflora":[1539,1094,149,53,1436,1031],"bedstella":[1052,918,69,48,998,861],"bedmoon":[560,560,56,97,504,463]}),
 visibleFoot932(id,size,scale){const a=this.alpha(id);if(!a)return size(id)[1]*scale/2;const [w,h]=size(id),k=Math.min(w/a[0],h/a[1]);return (a[5]-a[1]/2)*k*scale},
 maxScale946(id){id=this.original(id);return this.alpha(id)&&(this.bed(id)||this.large(id))?3:id==="bedmoon"?2.5:2},
 // dev1204: measured large art uses its visible alpha bounds, not transparent padding.
 // Sizes are expressed relative to the stage height; the narrowest room is 16:9.
 largeGeometry1204(id,size){const a=this.alpha(id);if(!a||!(this.bed(id)||this.large(id)))return null;const [w,h]=size(id),u=Math.min(w/a[0],h/a[1]);return {left:(a[0]/2-a[2])*u*this.ratio,right:(a[4]-a[0]/2)*u*this.ratio,top:(a[1]/2-a[3])*u,bottom:(a[5]-a[1]/2)*u}},
 preferred(id,size){const [w,h]=size(id);return this.bed(id)?Math.min(this.maxScale946(id),66/h):this.large(id)?Math.min(1.8,55/h):h>=32?1.35:w>=30?1.25:1},
 manual(v,size,wall,fit){const out=fit(v);if(!this.eligible(v.id,wall)||!this.alpha(v.id))return out;return {...out,y:Math.max(out.y,57-this.visibleFoot932(v.id,size,out.scale))}},
 anchorResize935(old,next,size,wall,fit){if(!this.eligible(old.id,wall)||!this.alpha(old.id)||old.scale===next.scale)return next;const foot=old.y+this.visibleFoot932(old.id,size,old.scale);return fit({...next,y:foot-this.visibleFoot932(old.id,size,next.scale)})},
 bed(id){id=this.original(id);return /^bed/.test(id)||id==='furn662-2'},
 large(id){id=this.original(id);return ['furn644-1','furn644-2','furn644-3','furn644-4','furn662-3','furn662-4','furn662-7','furn662-8'].includes(id)},
 eligible(id,wall){id=this.original(id);return !wall(id)&&id!=='rug565'&&!/^tea(?!table$)/.test(id)},
 fit(v,size,wall,legacy){
  if(!this.eligible(v.id,wall))return legacy(v);
  const [w,h]=size(v.id);
  const g=this.largeGeometry1204(v.id,size);
  if(g){
   const limit=Math.min(this.maxScale946(v.id),98/(g.left+g.right),98/(g.top+g.bottom));
   const scale=Math.max(.5,Math.min(limit,Number.isFinite(v.scale)?v.scale:1));
   const left=g.left*scale,right=g.right*scale,top=g.top*scale,bottom=g.bottom*scale;
   return {...v,scale,x:Math.max(left,Math.min(100-right,v.x)),y:Math.max(top,57-bottom,Math.min(100-bottom,v.y))};
  }
  // Preserve every old legal position. Allow tall furniture to extend above the floor,
  // but require its bottom to remain on the floor and its entire image box in the room.
  const scale=Math.max(.5,Math.min(this.maxScale946(v.id),100/w,100/h,Number.isFinite(v.scale)?v.scale:1));
  const mx=w*scale*this.ratio/2,my=h*scale/2;
  return {...v,scale,x:Math.max(mx,Math.min(100-mx,v.x)),y:Math.max(my,57-my,Math.min(100-my,v.y))};
 },
 box(v,size){const [w,h]=size(v.id),k=v.scale||1;return {l:v.x-w*k*this.ratio/2,r:v.x+w*k*this.ratio/2,t:v.y-h*k/2,b:v.y+h*k/2}},
 visibleBox934(v,size){const a=this.alpha(v.id);if(!a)return this.box(v,size);const [w,h]=size(v.id),k=Math.min(w/a[0],h/a[1])*(v.scale||1);return {l:v.x+(a[2]-a[0]/2)*k*this.ratio,r:v.x+(a[4]-a[0]/2)*k*this.ratio,t:v.y+(a[3]-a[1]/2)*k,b:v.y+(a[5]-a[1]/2)*k}},
 intersection(a,b){return Math.max(0,Math.min(a.r,b.r)-Math.max(a.l,b.l))*Math.max(0,Math.min(a.b,b.b)-Math.max(a.t,b.t))},
 place(list,id,size,wall,fit,legacy){
  if(list.some(v=>v.id===id)||!this.eligible(id,wall))return legacy(list,id,size,wall,fit);
  const [w,h]=size(id);
  const bed=this.bed(id),large=this.large(id),preferred=this.preferred(id,size);
  const candidates=[],seen=new Set(),measured=!!this.alpha(id);
  // The existing panoramic portrait area is reserved for the resident. This is a soft penalty,
  // never a prohibition on manual placement.
  const resident={l:45,r:79,t:33,b:88};
  for(const scale of bed||large?[preferred]:[...new Set([preferred,1,.85])]){
   for(const foot of bed?[78,86,94,99]:[86,94,76,99])for(const x of (measured?[24,76,13,87,32,68,50,6,94,40,60,18,82]:[24,76,13,87,32,68,50])){
    const v=fit({id,x,y:foot-this.visibleFoot932(id,size,scale),scale}),b=this.box(v,size);
    const contact=v.y+this.visibleFoot932(id,size,v.scale);
    if(this.alpha(id)&&contact<57)continue;
    const key=`${v.x}/${v.y}/${v.scale}`;if(seen.has(key))continue;seen.add(key);
    const visual=measured?this.visibleBox934(v,size):b;
    const occupied=list.filter(o=>o.id!=='rug565').reduce((sum,o)=>sum+this.intersection(visual,measured?this.visibleBox934(o,size):this.box(o,size)),0);
    const score=occupied*3+this.intersection(visual,resident)*2+(preferred-v.scale)*80;
    candidates.push({v,score});
   }
  }
  candidates.sort((a,b)=>a.score-b.score);
  return candidates.length?[...list,candidates[0].v]:legacy(list,id,size,wall,fit);
 }
});
if(typeof module!=='undefined')module.exports=HMRoom901;
if(typeof roomFit511==='function'){
 const fit901=roomFit511;
 roomFit511=function(v){return HMRoom901.fit(v,roomSize526,roomWall534,fit901)};
}
