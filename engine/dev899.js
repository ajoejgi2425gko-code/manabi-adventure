/* dev899: staged arithmetic guidance; no question, answer or reward changes. */
(function(root){
 const keys=new Set(['add','sub','book3','book4','add43','sub43','carry43','borrow43','add344','sub344','mul44','div45']);
 function improve(k,q){
  if(!keys.has(k)||!q||q.game||q.gamePractice||typeof q.t!=='string')return q;
  const m=q.t.match(/^\s*(\d+)\s*([＋+−－\-×÷])\s*(\d+)\s*は[？?]\s*$/);
  if(!m)return q;
  const a=Number(m[1]),b=Number(m[3]),op=m[2],plus=/[＋+]/.test(op),minus=/[−－\-]/.test(op);
  if(!Number.isSafeInteger(a)||!Number.isSafeInteger(b)||a>999||b>999)return q;
  const c=plus?a+b:minus?a-b:op==='×'?a*b:b?a/b:NaN;
  if(!Number.isInteger(c)||c<0||q.c!==c)return q;
  let hint,detail;
  if(plus){
   if(a<10&&b<10&&a+b>10){const gap=10-a;hint=`${a} に いくつ たすと 10に なるかな？`;detail=`${b}を ${gap}と ${b-gap}に わけよう。まず 10を つくって、のこりを たそう。`;}
   else if(a>=10||b>=10){hint='一のくらいから たそう。';detail='10以上に なった くらいは、10を ひとつ上の くらいに くり上げよう。';}
   else{hint=`${a}から ${b}つ すすもう。`;detail='ゆびや えを つかって、ひとつずつ たしてみよう。';}
  }else if(minus){
   if(a>10&&a<20&&b<10&&a-b<10){const gap=a-10;hint=`${a}から まず 10まで もどろう。`;detail=`${b}を ${gap}と ${b-gap}に わけよう。10から のこりを ひこう。`;}
   else if(a>=10){hint='一のくらいから ひこう。';detail='ひけない くらいは、ひとつ上の くらいから 10を かりよう。';}
   else{hint=`${a}から ${b}つ もどろう。`;detail='ひく 数だけ えを かくして、のこりを かぞえよう。';}
  }else if(op==='×'){hint=`${a}こずつの まとまりが ${b}つ あるよ。`;detail=`${a}を ${b}回 たしてみよう。`;}
  else{hint=`${a}こを ${b}人に おなじ 数ずつ わけよう。`;detail=`${b} × □ = ${a} になる 数を さがそう。`;}
  return {...q,hint,detail};
 }
 const api=Object.freeze({improve});if(typeof module!=='undefined')module.exports=api;else root.HMHints899=api;
})(globalThis);
if(typeof question==='function'){
 const question899=question;
 question=function(k){return HMHints899.improve(k,question899(k));};
}
