/* dev753: shared room transactions, independent existing persistence adapters.
   History belongs to the active profile object and room key, never to the catalog. */
const HMRoom753=(()=>{
 const histories=new WeakMap(),slots=['wall','floor'];
 const clone=v=>JSON.parse(JSON.stringify(v));
 const stack=(owner,key)=>{let m=histories.get(owner);if(!m)histories.set(owner,m=new Map());if(!m.has(key))m.set(key,[]);return m.get(key)};
 const validFinish=(slot,id,owned,items)=>slots.includes(slot)&&(id==='original'||(owned.includes(id)&&items[id]?.slot===slot));
 function normalize(value,catalog,fit,owned,items){const ids=new Set(catalog.filter(d=>d.owned!==false).map(d=>d.id)),seen=new Set();const positions=[];for(const v of Array.isArray(value.positions)?value.positions:[]){if(!v||!ids.has(v.id)||seen.has(v.id)||!Number.isFinite(v.x)||!Number.isFinite(v.y))continue;seen.add(v.id);positions.push(fit({...v}));}const finish={};for(const slot of slots){const id=value.finish?.[slot];if(id&&id!=='original'&&validFinish(slot,id,owned,items))finish[slot]=id;}return {positions,finish}}
 function change(adapter,update){const old=adapter.read(),next=adapter.normalize(update(clone(old)));if(JSON.stringify(old)===JSON.stringify(next))return false;if(adapter.write(next)===false)return false;const h=stack(adapter.owner,adapter.key);h.push(clone(old));if(h.length>20)h.shift();return true}
 function undo(adapter){const h=stack(adapter.owner,adapter.key);if(!h.length)return false;const next=adapter.normalize(h.at(-1));if(adapter.write(next)===false)return false;h.pop();return true}
 function finish(adapter,slot,id){if(!adapter.validFinish(slot,id))return false;return change(adapter,v=>{if(id==='original')delete v.finish[slot];else v.finish[slot]=id;return v})}
 function pieces(list,catalog,selected,edit,geometry,depth,mark,escape,friend=false){return list.map((v,i)=>{const d=catalog.find(d=>d.id===v.id);if(!d)return '';const active=edit&&v.id===selected,tag=edit?'button':'span',[w,h]=geometry(v.id);return `<${tag} class="roomPiece499 ${active?'selected499':''}" style="width:${w}%;height:${h}%;left:${v.x}%;top:${v.y}%;z-index:${active?110:depth(v)};transform:translate(-50%,-50%) scale(${v.scale||1})" ${edit?`${friend?'data-fpiece="'+escape(v.id)+'"':'data-piece="'+i+'"'} aria-label="${escape(d.name)}"`:''}>${mark(d)}</${tag}>`}).join('')}
 const panoramic=active=>slots.every(slot=>!active[slot]||active[slot]==='original'||new RegExp('^'+slot+'pattern[1-8]$').test(active[slot]));
 return Object.freeze({normalize,validFinish,change,undo,finish,pieces,panoramic,count:a=>stack(a.owner,a.key).length,clear:a=>stack(a.owner,a.key).splice(0)});
})();
if(typeof module!=='undefined')module.exports=HMRoom753;
function roomAdapter753(f='ribbon'){
 const owner=s,friend=f!=='ribbon',catalog=()=>HMCatalog349.read(owner.hmCatalog349);
 const norm=v=>HMRoom753.normalize(v,roomCatalog499(),roomFit511,catalog().owned,HMCatalog349.items);
 return {owner,key:f,normalize:norm,validFinish:(slot,id)=>HMRoom753.validFinish(slot,id,catalog().owned,HMCatalog349.items),read:()=>norm({positions:friend?friendRoomRead551(f):roomPositions499(),finish:friend?owner.friendFinish552?.[f]:catalog().active}),write:v=>{if(owner!==s||(friend&&!friendAllowed552(f)))return false;const keys=friend?['friendRooms551','friendFinish552']:['hmCatalog349','roomFree499','roomFurniture501'];const before=keys.map(k=>[k,Object.hasOwn(owner,k),owner[k]]);if(friend){owner.friendRooms551={...owner.friendRooms551,[f]:v.positions};owner.friendFinish552={...owner.friendFinish552,[f]:{...owner.friendFinish552?.[f],wall:v.finish.wall||'original',floor:v.finish.floor||'original'}}}else{const n=catalog();for(const slot of ['wall','floor']){if(v.finish[slot])n.active[slot]=v.finish[slot];else delete n.active[slot]}owner.hmCatalog349=n;owner.roomFree499=v.positions;owner.roomFurniture501=true;}if(save()===false){for(const [k,has,value] of before){if(has)owner[k]=value;else delete owner[k]}return false}return true}};
}
if(typeof app!=='undefined')(()=>{
 // All placement paths, including window placement and automatic arrangement, use the same history.
 roomCommit499=a=>HMRoom753.change(roomAdapter753(),v=>({...v,positions:a}));
 friendRoomSave551=(f,a)=>{if(friendAllowed552(f))return HMRoom753.change(roomAdapter753(f),v=>({...v,positions:a}))};
 friendFinish552=(f,slot,id)=>{if(!friendAllowed552(f))return;HMRoom753.finish(roomAdapter753(f),slot,id);friendRoom551(f)};
 friendUndo552=f=>{if(friendAllowed552(f)&&HMRoom753.undo(roomAdapter753(f)))friendRoom551(f)};
 const friend=friendRoom551;friendRoom551=function(f,...args){friend(f,...args);if(!friendAllowed552(f))return;const b=app.querySelector('button[onclick^="friendUndo552("]');if(b){b.disabled=!HMRoom753.count(roomAdapter753(f));b.textContent='↶ もどす';b.title=`あと ${HMRoom753.count(roomAdapter753(f))}かい もどせる`}};
})();

// Common stage markup, finish painting and geometry for every room; character and guest layers remain caller-supplied.
function roomStage753(f,edit,selected=''){
 const a=roomAdapter753(f).read(),friend=f!=='ribbon';
 return `<div class="roomFree499 ${edit?'editing499':''} ${friend?'friendRoom551':''}" data-room753="${esc(f)}" aria-label="おへや"><span class="finishWall643" aria-hidden="true"></span><span class="finishFloor643" aria-hidden="true"></span>${HMRoom753.pieces(a.positions,roomCatalog499(),selected,edit,roomSize526,roomDepth565,roomMark499,esc,friend)}</div>`;
}
function roomPaint753(stage,active){if(!stage)return;HMRoomFinish687.paint(stage,active);const wall=stage.querySelector('.finishWall643');const patterned=/^wallpattern[1-8]$/.test(active.wall||'');wall?.classList.toggle('pattern705',patterned);if(patterned)stage.style.setProperty('--wall544','transparent');}
function roomGeometry753(stage,active){if(!stage)return false;const wide=HMRoom753.panoramic(active);stage.classList.toggle('panoramaStage724',wide);stage.dataset.wideWall725=active.wall||'';stage.dataset.wideFloor725=active.floor||'';for(const el of stage.querySelectorAll('.roomPiece499')){const width=parseFloat(el.style.width);if(Number.isFinite(width)){el.style.setProperty('--widePiece724',`${width*941/1672}%`);if(!wide){const x=parseFloat(el.style.left),scale=Number(el.style.transform.match(/scale\(([^)]+)\)/)?.[1])||1,half=width*scale/2;if(Number.isFinite(x))el.style.left=`${Math.max(half,Math.min(100-half,x))}%`}}}return wide;}

// v745 formally accepted story scenes: preserve dev749 on overlapping Aqua scene.
const storyArt753=Object.freeze({"c1e1": ["cg745-c1e1.webp", 4, "窓辺の星"], "c1e2": ["cg745-c1e2.webp", 7, "色をなくした庭"], "c1e4": ["cg745-c1e4.webp", 1, "はじめての共闘"], "c1e5": ["cg745-c1e5.webp", 2, "ふたりの約束"], "c2e1": ["cg745-c2e1.webp", 2, "消えたランタン"], "c2e2": ["cg745-c2e2.webp", 4, "赤いリボンの少女"], "c2e3": ["cg745-c2e3.webp", 1, "小さな火の精"], "c2e5": ["cg757-c2e5.webp", 0, "星明かりのダンス"], "c3e1": ["cg757-c3e1.webp", 0, "森からの手紙"], "c3e3": ["cg757-c3e3.webp", 0, "迷子の小鳥"], "c4e1": ["cg757-c4e1.webp", 7, "眠れない夜"], "c4e3": ["cg760-c4e3.webp", 3, "ルルの鈴"], "c5e1": ["cg760-c5e1.webp", 1, "星の手紙"], "c5e3": ["cg760-c5e3.webp", 0, "騎士の灯台"]});
if(typeof app!=='undefined')(()=>{const previous=hmRender;hmRender=function(...a){previous(...a);const r=hmRun,m=storyArt753[r?.id],owner=s;if(!m||r.owner!==owner||r.line!==m[1])return;const frame=app.querySelector('.story285Frame'),scene=frame?.querySelector('.hmScene,.hmCG259');if(!scene||!frame.querySelector('.hmDialog')||scene.querySelector('.success615'))return;const img=new Image();img.alt=m[2];const ready=()=>{if(s!==owner||hmRun!==r||r.line!==m[1]||!scene.isConnected||!img.naturalWidth)return;scene.replaceChildren(img);scene.classList.remove('portrait707','ensemble719');scene.classList.add('cgScene749');frame.classList.add('cgFrame749');cgUnlock710(m[0],owner)};img.addEventListener('load',ready,{once:true});img.src='assets/'+m[0];if(img.complete)queueMicrotask(ready)};const guest=teaGuest650;teaGuest650=function(f,happy=false){const r=teaRun357;if(f==='luna'&&happy&&r?.finished&&r.friend===f&&r.served.at(-1)==='fruit'&&friendLookIndex681(f)===0)return 'assets/art745-luna-cheer.webp';return guest(f,happy)};})();
