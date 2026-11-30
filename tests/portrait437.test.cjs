const assert=require('node:assert/strict'),P=require('../engine/portrait437.js');
const legacy=(o,m,p)=>`assets/${o}-${m}-${p}.webp`, req={character:'ribbon',outfit:'casual',mood:'angry',pose:'normal'};
const base=legacy('casual','angry','normal'),f={...req,approved:true,group:P.groups.casual,base,path:'assets/test-face.webp',anchor:{x:.3,y:.1,width:.4,height:.2,angle:0}};
assert.deepEqual(P.resolve(req,legacy),{mode:'full',base});assert.equal(P.resolve(req,legacy,[f]).mode,'layers');
for(const change of [{approved:false},{group:'wrong'},{base:'wrong'},{anchor:{...f.anchor,width:2}},{path:'https://example.com/a.webp'}])assert.equal(P.resolve(req,legacy,[{...f,...change}]).mode,'full');
for(const change of [{important:true},{character:'aqua'},{pose:'hug'},{outfit:'dress'}])assert.equal(P.resolve({...req,...change},legacy,[f]).mode,'full');
for(const w of [320,390,768]){const g=P.geometry(f.anchor,w,w*1.5);assert.ok(Math.abs(g.left/w-.3)<1e-9);assert.ok(Math.abs(g.height/(w*1.5)-.2)<1e-9)}
console.log('portrait prototype fallback, compatibility and geometry PASS');
