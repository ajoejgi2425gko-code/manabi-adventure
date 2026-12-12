const assert=require('node:assert/strict'), A=require('../../engine/learning363.js'),B=require('../../engine/learning364.js');
let count=0;
for(const k of ['add','sub','add43','sub43','carry43','borrow43'])for(let a=1;a<=(k.length===3?18:99);a++)for(let b=1;b<=(k.length===3?9:99);b++){
 const sub=k.startsWith('sub')||k==='borrow43',c=sub?a-b:a+b;if(c<0)continue;
 const q={t:`${a} ${sub?'−':'＋'} ${b} は？`,c,opts:[c,c+1],hint:'old',detail:'old'};
 const v=(k.length===3?A:B).improve(k,q);
 assert.equal(v.c,c);assert.equal(v.opts,q.opts);assert.equal(v.t,q.t);assert(!v.hint.includes('こたえは'));assert(v.detail.includes(String(c)));assert.equal(q.detail,'old');count++;
}
const q={t:'いちごが 3こ。あと 4こ',c:7,game:'cake'};assert(!A.improve('story',q).detail.includes('＝'));
assert.equal(B.improve('add43',{t:'12 ＋ 34',c:99}).detail,undefined);
console.log(count);
