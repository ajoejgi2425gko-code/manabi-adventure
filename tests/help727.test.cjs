const {test}=require('node:test'),assert=require('node:assert/strict'),h=require('../engine/dev727.js');
test('retry hints use operands without exposing the answer',()=>{
 assert.equal(h.hint('37 ＋ 28 = ?'),'37 に 20 を たして、つぎに 8 を たそう。');
 assert.equal(h.hint('37 − 28 = ?'),'37 から 20 を ひいて、つぎに 8 を ひこう。');
 assert.equal(h.hint('17 × 6 = ?'),'10 × 6 と 7 × 6 を あわせよう。');
 assert.equal(h.hint('48 ÷ 6 = ?'),'6 × □ = 48 に なる かずを さがそう。');
 assert.equal(h.hint('3 + 2 = ?'),'3 から 2 つ すすもう。');assert.equal(h.hint('invalid'),null);
});
