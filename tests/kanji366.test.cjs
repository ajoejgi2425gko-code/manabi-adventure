const assert=require('node:assert/strict'), {improve}=require('../engine/kanji366.js');
const records=[{kanji:'山',reading:'やま'},{kanji:'手',reading:'て'}];
for(const [k,q] of [['kanji',{t:'（やま）に のぼる',c:'山',opts:['山','川','木']}],['read43',{t:'「手」は どう よむ？',c:'て',opts:['て','め','みみ']} ]]){const r=improve(k,q,records);assert.deepEqual(r.opts,q.opts);assert.equal(r.c,q.c);assert.equal(r.t,q.t);assert.ok(r.hint&&r.detail);assert.ok(!r.detail.includes(k==='kanji'?'山':'て'));}const q={c:3};assert.equal(improve('add',q,records),q);console.log('kanji366 PASS');
