const vm=require('vm'),fs=require('fs'),assert=require('assert/strict');
const lines=require('../../engine/story408.js')[2],s={grade:'1'},r={id:'c7e3',owner:s};
const c=vm.createContext({s,hmRun:r,hmRender(){},hmNext:d=>r.line+=d,hmState:()=>({completed:[]}),HMCore:{episodes:[{id:r.id,lines}]}});
vm.runInContext(fs.readFileSync('game/engine/finale411.js','utf8'),c);
const i=lines.findIndex(l=>l[1].includes('みんなの 光を つなごう'));assert.equal(i,9);assert.equal(lines[i][0],'リボン');assert(lines[i+1][1].includes('虹'));
for(const progress of [0,1,2,3]){
 r.line=i-1;r.finale411=progress;c.hmNext(1);assert.equal(r.line,i);c.hmNext(1);assert.equal(r.line,progress===3?i+1:i);
}
console.log('PASS c7e3 11 lines, 10th page challenge; 0/1/2 blocked, 3 unlocks rainbow');
