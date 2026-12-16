const vm=require('vm'),fs=require('fs'),assert=require('node:assert/strict');
const c=vm.createContext({s:{}});
const lines=fs.readFileSync('game/engine/ui313.js','utf8').split('\n').filter(x=>/^(const HMJewelryPositions313=|function (jewelPosition506|jewelScale517)\()/.test(x));
vm.runInContext(lines.join('\n'),c);
const pts=[];
for(const k of ['pond','lantern','tree','dream','star']){
 const [x,y]=c.jewelPosition506(2,k);
 assert.equal(c.jewelScale517(2,k),1);
 assert(x>=7.5&&y>=7.5&&Math.max(x,y)<=92.5);
 for(const [a,b] of pts)assert(Math.hypot(x-a,y-b)>=13);
 pts.push([x,y]);
 for(const [a,b] of [[47,23],[55,22],[52,26],[52,34],[61,11]])assert(Math.hypot(x-a,y-b)>8);
 c.s.hmJewelPositions506={2:{[k]:[17,89]}};
 assert.deepEqual([...c.jewelPosition506(2,k)],[17,89]);c.s={};
 console.log(k,x,y,'PASS default, clearance from eyes/mouth and two stars, saved position override');
}
assert.deepEqual([...c.jewelPosition506(1,'star')],[50,9]);
