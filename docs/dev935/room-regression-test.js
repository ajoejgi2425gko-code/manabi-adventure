const assert=require('node:assert/strict');const R=require('./dev901.js'), E=require('./dev752.js');
function roomSize526(id){return ({"furn662-1":[22, 28],"furn662-2":[38, 42],"furn662-3":[32, 39],"furn662-4":[27, 39],"furn662-5":[15, 28],"furn662-6":[13, 36],"furn662-7":[39, 40],"furn662-8":[32, 32],"furn644-1":[32,24],"furn644-2":[24,32],"furn644-3":[22,32],"furn644-4":[30,26],"furn644-5":[16,25],"furn644-6":[25,27],teatable:[30,29],teacup:[9,9],teapot:[12,13],teacake:[12,12],teacookie:[11,10],teafruit:[12,12],rug565:[48,24],chandelier565:[23,21],bedflora:[44,38],bedstella:[44,38],bedaqua:[44,38],bedflare:[44,38],bedrose:[28,28],bedmoon:[28,28],petbed:[19,19],curtainrose:[32,28],curtainstar:[32,28],d7:[12,15],d5:[21,27],d1:[17,20],d2:[12,14],lightheart:[12,15],lightmoon:[12,15],pettoy:[22,22]})[id]||[16,22]}
function roomWall534(id){return ["curtainrose","curtainstar","curtain826-lavender","lightheart","lightmoon","d7","chandelier565"].includes(id)}
function roomFit511(v){const [w,h]=roomSize526(v.id);const limit=Math.min(2,100/w,(roomWall534(v.id)?55:43)/h);const scale=Math.max(.5,Math.min(limit,Number.isFinite(v.scale)?v.scale:1));const mx=w/2*scale,my=h/2*scale;return {...v,scale,x:Math.max(mx,Math.min(100-mx,v.x)),y:roomWall534(v.id)?Math.max(my,Math.min(Math.max(my,55-my),v.y)):Math.max(Math.min((/^tea(?!table$)/.test(v.id)?40:57)+my,100-my),Math.min(100-my,v.y))}}

const fit=v=>R.fit(v,roomSize526,roomWall534,roomFit511), manual=v=>R.manual(v,roomSize526,roomWall534,fit);
let count=0;
for(const id of Object.keys(R.alpha932)){
 for(const x of [0,50,100])for(const y of [0,30,57,100]){
 const scale=R.preferred(id,roomSize526);
 const v=E.place([],id,{x,y},manual,scale)[0];
 assert(v.y+R.visibleFoot932(id,roomSize526,v.scale)>=57-1e-8);
 const b=R.box(v,roomSize526);assert(b.l>=-1e-8&&b.r<=100+1e-8&&b.t>=-1e-8&&b.b<=100+1e-8);
 assert.equal(v.scale,scale);
 const moved=E.move([v],id,{x:0,y:0},manual)[0];assert(moved.y+R.visibleFoot932(id,roomSize526,moved.scale)>=57-1e-8);
 const resized=E.resize([v],id,-.25,manual)[0];assert(resized.y+R.visibleFoot932(id,roomSize526,resized.scale)>=57-1e-8);
 count++;
 }}
for(const id of ['rug565','curtainrose','teacup','d1']){const v={id,x:20,y:20,scale:1};assert.deepEqual(manual(v),fit(v));}
console.log(JSON.stringify({cases:count,move:count,resize:count,legacy:4}));

const O=require('./dev933-reference.js');
let crowded=0,better=0;
for(const id of Object.keys(R.alpha932)){
 for(let j=0;j<12;j++){
 const list=Object.keys(R.alpha932).filter(x=>x!==id).slice(j%5,j%5+5).map((id,i)=>manual({id,x:12+i*18,y:75+(i%2)*12,scale:1.4}));
 const before=JSON.stringify(list), fallback=()=>{throw Error('unexpected fallback')};
 const a=O.place(list,id,roomSize526,roomWall534,fit,fallback).at(-1);
 const b=R.place(list,id,roomSize526,roomWall534,fit,fallback).at(-1);
 const score=v=>{const box=R.visibleBox934(v,roomSize526);return 3*list.reduce((n,o)=>n+R.intersection(box,R.visibleBox934(o,roomSize526)),0)+2*R.intersection(box,{l:45,r:79,t:33,b:88});};
 assert(score(b)<=score(a)+1e-8);if(score(b)<score(a)-1e-8)better++;
 assert.equal(b.scale,a.scale);assert.equal(JSON.stringify(list),before);
 assert(b.y+R.visibleFoot932(id,roomSize526,b.scale)>=57-1e-8);crowded++;
 }}
console.log(JSON.stringify({crowded,better}));

let anchored=0,clamped=0,legacyResize=0;
const anchor=(old,next,fit)=>R.anchorResize935(old,next,roomSize526,roomWall534,fit);
for(const id of Object.keys(R.alpha932))for(const x of [10,50,90])for(const y of [57,72,85,99])for(const scale of [.5,1,1.5,2])for(const d of [-.25,.25]){
 const old=manual({id,x,y,scale}), other={id:'d1',x:40,y:80,scale:1};
 const list=[old,other], before=JSON.stringify(list);
 const next=E.resize(list,id,d,manual,anchor)[0];
 const foot=v=>v.y+R.visibleFoot932(id,roomSize526,v.scale);
 const target=old.y+R.visibleFoot932(id,roomSize526,old.scale)-R.visibleFoot932(id,roomSize526,next.scale);
 const expected=manual({...next,y:target});
 assert(Math.abs(next.y-expected.y)<1e-8);
 assert(foot(next)>=57-1e-8);
 const b=R.box(next,roomSize526);assert(b.l>=-1e-8&&b.r<=100+1e-8&&b.t>=-1e-8&&b.b<=100+1e-8);
 assert.equal(JSON.stringify(list),before);
 assert.equal(E.resize(list,id,d,manual,anchor)[1],other);
 if(Math.abs(foot(old)-foot(next))<1e-8)anchored++;else clamped++;
}
for(const id of ['rug565','curtainrose','teacup','d1'])for(const d of [-.25,.25]){
 const list=[manual({id,x:40,y:75,scale:1})];assert.deepEqual(E.resize(list,id,d,manual,anchor),E.resize(list,id,d,manual));legacyResize++;
}
console.log(JSON.stringify({anchored,clamped,legacyResize}));
