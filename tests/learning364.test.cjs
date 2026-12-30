const assert=require('node:assert/strict'),L=require('../engine/learning364.js');
for(const [k,t,c,ones,tens] of [
 ['add43','23 ＋ 14 は？',37,'3＋4＝7','2＋1＝3'],
 ['carry43','28 ＋ 15 は？',43,'8＋5＝13','2＋1＋1＝4'],
 ['carry43','98 ＋ 15 は？',113,'8＋5＝13','9＋1＋1＝11'],
 ['sub43','48 − 23 は？',25,'8−3＝5','4−2＝2'],
 ['borrow43','42 − 17 は？',25,'12−7＝5','3−1＝2']
]){
 const q={t,c,opts:[c,c+1,c+10]},n=L.improve(k,q);
 assert.equal(n.c,c);assert.deepEqual(n.opts,q.opts);
 assert.ok(n.detail.includes(ones));assert.ok(n.detail.includes('十のくらいは '+tens));
 assert.ok(n.detail.endsWith(c+'。'));assert.ok(n.hint.includes('一のくらい'));assert.equal(q.hint,undefined);
 if(c>=100)assert.ok(n.detail.includes('百のくらい'));
 if(k==='borrow43')assert.ok(n.detail.includes('かりて'));
}
console.log('place-value hints, carry and borrowing equations PASS');
