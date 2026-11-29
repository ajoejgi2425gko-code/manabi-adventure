(function(root){
function improve(k,q){if(!q||typeof q.t!=='string')return q;let m,h,d;switch(k){
case 'word44':m=q.t.match(/お皿が (\d+)まい。1まいに りんごが (\d+)こ/);if(m){h='1まいに ある りんごの 数に ちゅうもくしよう。';d=`${m[2]}こずつ ${m[1]}まい あるから、${m[2]} × ${m[1]} を 計算しよう。`;}break;
case 'time44':m=q.t.match(/(\d+)時間 (\d+)分/);if(m){h='1時間は 60分だよ。';d=`${m[1]} × 60 に ${m[2]} を たそう。`;}break;
case 'volume44':m=q.t.match(/(\d+)(dL|L) は 何(mL|dL)/);if(m){const f=m[2]==='dL'?100:10;h=`1${m[2]}は ${f}${m[3]}だよ。`;d=`${m[1]} × ${f} を 計算しよう。`;}break;
case 'angle45':m=q.t.match(/直角のうち (\d+)度/);if(m){h='直角は 90度だよ。';d=`90 − ${m[1]} を 計算しよう。`;}break;
case 'circle45':m=q.t.match(/半径 (\d+)cm/);if(m){h='円の 面積は 半径 × 半径 × 円周率 だよ。';d=`${m[1]} × ${m[1]} × 3.14 を 計算しよう。`;}break;
case 'add344':case 'sub344':m=q.t.match(/(\d+)\s*[＋−]\s*(\d+)/);if(m){h='百の位、十の位、一の位を そろえよう。';d=k==='add344'?'一の位から たして、10以上なら 次の位に くり上げよう。':'一の位から ひいて、ひけないときは 上の位から 10を かりよう。';}break;
}return h?{...q,hint:h,detail:d}:q;}
const api={improve};if(typeof module!=='undefined')module.exports=api;else root.HMHints433=api;
})(globalThis);
if(typeof question!=='undefined'){const question433=question;question=function(k){return HMHints433.improve(k,question433(k))}}
