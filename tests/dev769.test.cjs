const {test}=require('node:test'),a=require('node:assert/strict'),P=require('../engine/dev769.js');
test('perspective increases only floor furniture, not wall/rugs/tea',()=>{
 a.ok(P.factor(50,80,15,15,1)>1);a.ok(P.factor(50,88,12,10,1)>P.factor(50,70,12,10,1));
 a.equal(P.factor(50,80,15,15,1,true),1);
});
test('perspective cannot exceed fitted bounds; no change for edge cases',()=>{
 a.equal(P.factor(10,80,20,15,1),1);a.equal(P.factor(50,90,15,20,1),1);
 for(let y=60;y<=95;y+=5)for(let x=10;x<=90;x+=5){
 const s=P.factor(x,y,16,10,1);
 a.ok(x-s*8>=-1e-9&&x+s*8<=100+1e-9&&y+s*5<=100+1e-9);
 }
 a.equal(P.factor(NaN,70,10,10,1),1);
});
