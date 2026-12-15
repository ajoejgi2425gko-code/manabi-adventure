
const assert=require('node:assert/strict');
let s={hmCatalog349:{owned:['rose'],active:{wall:'rose'}}};
let roomSet356,roomSet385,personal=0,favorites=0,ok=true,alerts=[];
const HMCatalog349={read:x=>x};
const roomSets356=()=>Array.from({length:3},(_,i)=>s.hmRoomSets356?.[i]??null);
const roomAdapter753=()=>({read:()=>({positions:[],figures:[]}),normalize:x=>x});
const save=()=>ok,hmPersonalRoom=()=>personal++,roomFavorites385=()=>favorites++;
const document={createElement:()=>({setAttribute(k,v){this[k]=v},textContent:''})};
let host='.context385';
const app={querySelector:x=>x===host?{prepend:m=>alerts.push([x,m.role,m.textContent])}:null,prepend:m=>alerts.push(['app',m.role,m.textContent])};
/* dev1013: room presets preserve figure positions and save atomically. */
(()=>{
 const clone=v=>JSON.parse(JSON.stringify(v));
 const slots=v=>Array.from({length:3},(_,i)=>v?.[i]??null);
 let failed=false;
 roomSet356=function(i,action,fromFavorites=false){
  failed=false;if(!Number.isInteger(i)||i<0||i>2||!['save','wear','clear'].includes(action))return false;
  const owner=s,a=roomSets356(),n=HMCatalog349.read(owner.hmCatalog349);if(action==='wear'&&!a[i])return false;
  const keys=['hmRoomSets356','roomLayouts523','roomPresetFigures1013','hmCatalog349','roomFree499','roomFurniture501','roomWindow816','roomFigures1012'];
  const before=keys.map(k=>[k,Object.prototype.hasOwnProperty.call(owner,k),owner[k]]);
  const layouts=slots(owner.roomLayouts523),figures=slots(owner.roomPresetFigures1013);
  if(action==='save'){
   const state=roomAdapter753().read();a[i]={...n.active};layouts[i]=clone(state.positions);figures[i]=clone(state.figures);
  }else if(action==='clear'){a[i]=null;layouts[i]=null;figures[i]=null;}
  else{
   owner.hmCatalog349={owned:n.owned,active:{...a[i]}};
   if(Array.isArray(layouts[i])){owner.roomFree499=roomAdapter753().normalize({positions:layouts[i],finish:a[i]}).positions;owner.roomFurniture501=true;owner.roomWindow816={...owner.roomWindow816,ribbon:true};}
   // Old presets did not store figure positions: retain the current positions in that case.
   if(figures[i]!==null){const normalized=roomAdapter753().normalize({positions:[],finish:{},figures:figures[i]}).figures;owner.roomFigures1012={...owner.roomFigures1012,ribbon:normalized};}
  }
  owner.hmRoomSets356=a;owner.roomLayouts523=layouts;owner.roomPresetFigures1013=figures;
  if(save()===false){for(const [k,had,v] of before){if(had)owner[k]=v;else delete owner[k];}failed=true;return false;}
  if(!fromFavorites)hmPersonalRoom();return true;
 };
 roomSet385=function(i,action){const result=roomSet356(i,action,true);roomFavorites385();if(failed){const message=document.createElement('p');message.setAttribute('role','alert');message.textContent='ほぞん できなかったよ。もういちど ためしてね。';(app.querySelector('.roomListContent1009')||app.querySelector('.context385')||app.querySelector('.hmPanel')||app).prepend(message);}return result;};
})();

assert.equal(roomSet385(0,'save'),true);
assert.equal(alerts.length,0);
const before=JSON.stringify(s);ok=false;
for(const h of ['.roomListContent1009','.context385','.hmPanel','app']){
host=h;assert.equal(roomSet385(0,'clear'),false);assert.equal(JSON.stringify(s),before);assert.equal(alerts.at(-1)[0],h);assert.equal(alerts.at(-1)[1],'alert');assert.ok(alerts.at(-1)[2].includes('ほぞん'));
}
assert.equal(alerts.length,4);
ok=true;assert.equal(roomSet385(0,'clear'),true);assert.equal(alerts.length,4);
console.log('PASS four alert hosts, save success, failure rollback, successful retry');
