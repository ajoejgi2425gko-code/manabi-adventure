const assert=require('node:assert/strict'),{improve}=require('../engine/learning363.js');
for(let a=1;a<=18;a++)for(let b=1;b<=9;b++)for(const k of ['add','sub','story']){
 const minus=k==='sub';if(minus&&b>a)continue;
 const c=minus?a-b:a+b,sign=minus?'−':'＋';
 const q={t:k==='story'?'いちごを '+a+'こ、あと '+b+'こ':a+' '+sign+' '+b+' は？',c,opts:[c,c+1,c+2],hint:'answer',detail:'answer'};
 const n=improve(k,q);assert.equal(n.c,c);assert.deepEqual(n.opts,q.opts);
 assert.equal(n.hint,minus?a+'こ ならべて、'+b+'こ かくしてみよう。':a+'から はじめて、'+b+'つ かぞえたそう。');
 const detail=n.detail.replaceAll(' ','');
 if(minus?a>10&&c<10:a<10&&c>10){
  const part=Math.abs(10-a),rest=b-part;
  assert.ok(detail.includes(b+'を'+part+'と'+rest+'にわけよう。'));
  assert.ok(detail.includes(a+sign+part+'＝10、10'+sign+rest+'＝'+c+'だよ。'));
 }else assert.equal(detail,a+sign+b+'＝'+c+'だよ。');
 assert.equal(q.detail,'answer');
}
assert.equal(improve('kanji',{hint:'x'}).hint,'x');
assert.match(improve('read',{t:'x',c:'パン'}).hint,/なにを/);
console.log('learning hints and worked equations PASS');
