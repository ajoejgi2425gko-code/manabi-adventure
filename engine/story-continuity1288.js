/* dev1288: continuity repair.
   c2e3 already rescues fire spirit, c3e3 already restarts flower clock.
   The following episodes now depict reflection and awakening, not repeat rescues. */
(()=>{'use strict';
const episodes=typeof HMCore==='undefined' ? undefined : HMCore.episodes;
if(!Array.isArray(episodes)){window.HMContinuity1288={integrated:false,reason:'episodes missing'};return;}
const fixes={
 c2e4:[
 ['フレア','火の精が笑ってくれて、ほっとしたよ。'],
 ['リボン','ランタンも、もう明るいね！'],
 ['フレア','でも……わたし一人だったら、きっと助けられなかった。'],
 ['アクア','わたしたちがいるよ。水の魔法も、炎の魔法も、力を合わせられるから。'],
 ['フレア','誰かを頼るのは、弱いことじゃないんだね。'],
 ['ミティ','見て、赤い魔法石が光っている！'],
 ['フレア','赤い魔法石よ、みんなを照らす、あたたかな炎になって！'],
 ['リボン','わあ！ お城の灯りが、もっとやさしい色になったよ。'],
 ['フレア','ありがとう。これからは、みんなと一緒にこの光を守るね。'],
 ['ミティ','黒いバラの花びら……。まだ王国のどこかに影があるみたい。']
 ],
 c3e4:[
 ['フローラ','花時計が動き出して、鳥たちも帰れたね。'],
 ['リボン','みんなで守れたんだよ！'],
 ['フローラ','うん。でも、また花が元気をなくしたらって、少し心配なの。'],
 ['アクア','水の魔法で根っこを支えるよ。'],
 ['フレア','わたしは冷たい影が来ないように見張るね！'],
 ['ミティ','緑の魔法石が、フローラの優しさに応えているよ。'],
 ['フローラ','緑の魔法石よ、小さな命を守る力を、これからもわたしに！'],
 ['リボン','見て！ 花時計のまわりに、新しいつぼみが咲いた！'],
 ['フローラ','ありがとう。困ったときは、一人で抱えずに相談するね。'],
 ['ミティ','緑の光が森じゅうに広がっていくよ！']
 ]
};
const changed=[];
for(const [id,lines] of Object.entries(fixes)){
 const e=episodes.find(x=>x.id===id);
 if(!e||!Array.isArray(e.lines))continue;
 e.lines=lines.map(x=>x.slice());changed.push(id);
}
window.HMContinuity1288=Object.freeze({integrated:changed.length===2,changed,saveWrites:false,revision:1288});
})();
