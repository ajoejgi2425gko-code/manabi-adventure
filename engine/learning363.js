(function(root){
function improve(k,q){
 if(!q||!['add','sub','story','read'].includes(k))return q;
 if(k==='read')return {...q,hint:'おはなしを もういちど よもう。「なにを」に ちゅうもくしてね。',detail:'おはなしを もういちど よもう。「なにを」に ちゅうもくしてね。'};
 const m=q.t.match(/(\d+)\s*[＋+−－-]\s*(\d+)/)||q.t.match(/(\d+)こ.*?(\d+)こ/);
 if(!m)return q;
 const a=+m[1],b=+m[2],sub=k==='sub',c=sub?a-b:a+b;
 const hint=sub?`${a}こ ならべて、${b}こ かくしてみよう。`:`${a}から はじめて、${b}つ かぞえたそう。`;
 if(q.game||q.gamePractice||Number(q.c)!==c)return {...q,hint,detail:hint};
 let detail=`${a} ${sub?'−':'＋'} ${b} ＝ ${c} だよ。`;
 if(!sub&&a<10&&a+b>10){const x=10-a;detail=`${b}を ${x}と ${b-x}に わけよう。${a}＋${x}＝10、10＋${b-x}＝${c} だよ。`;}
 if(sub&&a>10&&a<20&&c<10){const x=a-10;detail=`${b}を ${x}と ${b-x}に わけよう。${a}−${x}＝10、10−${b-x}＝${c} だよ。`;}
 return {...q,hint,detail};
}
const api={improve};if(typeof module!=='undefined')module.exports=api;else root.HMLearning363=api;
})(globalThis);
