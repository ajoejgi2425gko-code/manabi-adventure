const assert=require('node:assert/strict'),O=require('./old.js'),N=require('../../engine/dev901.js'),E=require('../../engine/dev752.js');
const sizes={bedmoon:[28,28],bedrose:[44,38],bedaqua:[44,38],bedflare:[44,38],bedflora:[44,38],bedstella:[44,38], 'furn662-2':[38,42]};
const size=id=>sizes[id]||[30,32],wall=id=>id==='curtainrose',legacy=v=>v;
const fit=(R,v)=>R.fit(v,size,wall,legacy),manual=(R,v)=>R.manual(v,size,wall,x=>fit(R,x));
let preserved=0,placed=0,resized=0,other=0;
for(const id of [...Object.keys(N.alpha932),'curtainrose','rug565','teacup'])for(const x of [0,10,25,50,75,90,100])for(const y of [0,30,57,72,85,99,100])for(const scale of [.5,1,1.5,1.75,2]){
 const v={id,x,y,scale};assert.deepEqual(fit(N,v),fit(O,v));preserved++;
 if(id!=='bedmoon'){assert.equal(N.preferred(id,size),O.preferred(id,size));other++;}
}
const scale=N.preferred('bedmoon',size);assert(scale>2&&scale<2.5);
for(const x of [0,10,25,50,75,90,100])for(const y of [0,30,57,72,85,99,100]){
 const v=E.place([],'bedmoon',{x,y},v=>manual(N,v),scale)[0];
 const a=N.place([],'bedmoon',size,wall,v=>fit(N,v),()=>{throw Error('fallback')})[0];
 for(const p of [v,a]){
  const b=N.box(p,size);assert(b.l>=-1e-8&&b.r<=100+1e-8&&b.t>=-1e-8&&b.b<=100+1e-8);
  assert(p.y+N.visibleFoot932(p.id,size,p.scale)>=57-1e-8);assert.equal(p.scale,scale);
  assert.deepEqual(fit(N,p),p);placed++;
  for(const d of [-.25,.25]){
   const q=E.resize([p],p.id,d,v=>manual(N,v),(old,next,fit)=>N.anchorResize935(old,next,size,wall,fit))[0];
   assert(q.scale<=2.5);assert(q.y+N.visibleFoot932(q.id,size,q.scale)>=57-1e-8);
   const box=N.box(q,size);assert(box.t>=-1e-8&&box.b<=100+1e-8);resized++;
  }
 }
}
assert.equal(N.maxScale946('bedrose'),2);assert.equal(fit(N,{id:'bedmoon',x:50,y:65,scale:9}).scale,2.5);
console.log(JSON.stringify({preserved,other,placed,resized,oldPreferred:O.preferred('bedmoon',size),newPreferred:scale,max:N.maxScale946('bedmoon')}));
