/* dev1279: verified chapter-three Flora dialogue integration.
   Source: v1263 engine/story344.js; no modification of story IDs, rescue gates or rewards. */
(()=>{'use strict';
const ids=['c3e2','c3e4'];
const episodes=typeof HMCore==='undefined' ? undefined : HMCore.episodes;
if(!Array.isArray(episodes)){
 window.HMFlora1279={integrated:false,reason:'HMCore missing'};return;
}
const [encounter,resolve]=ids.map(id=>episodes.find(e=>e.id===id));
if(!encounter||!resolve||!Array.isArray(encounter.lines)||!Array.isArray(resolve.lines)){
 window.HMFlora1279={integrated:false,reason:'chapter 3 missing'};return;
}
encounter.lines=[
 ['フローラ','わたしはフローラ。花を育てるのが大好きなの。'],
 ['リボン','よろしくね、フローラ！ 森の花時計が止まったって聞いたよ。'],
 ['フローラ','花たちの声が、少しずつ小さくなっているの。鳥たちも帰り道が分からなくて……。'],
 ['アクア','根っこが乾いているみたい。わたしの水で支えられるかな。'],
 ['フローラ','ありがとう。でも、花時計を守れなかったのは、わたしのせいかもしれない。'],
 ['リボン','一人で背負わなくていいよ。一緒に原因を探そう。'],
 ['ミティ','花時計のそばに影がいるよ！ まずはみんなを安全な場所へ！'],
 ['フローラ','怖いけど、花も鳥も守りたい。わたしも行くわ。'],
 ['リボン','うん！ 力を合わせよう！']
];
resolve.lines=[
 ['フローラ','大きな木に緑の光が戻ってきた……！'],
 ['ミティ','緑の魔法石が、フローラの気持ちに応えているよ。'],
 ['フローラ','わたしの気持ちに……？'],
 ['アクア','水の力で根を支えたよ。フローラ、今ならきっと。'],
 ['フレア','冷たい影はわたしたちに任せて！'],
 ['フローラ','花たち、もう一度咲いて。小さな命を守る力を、わたしに！'],
 ['リボン','見て！ 花時計が動き出したよ！'],
 ['フローラ','鳥たちも帰れるね。わたし、一人じゃないから勇気を出せたの。'],
 ['ミティ','緑の魔法石の光が、森じゅうに広がっていく！'],
 ['フローラ','これからは困ったとき、みんなに相談するね。']
];
window.HMFlora1279=Object.freeze({integrated:true,episodes:ids,source:'v1263 story344',saveSchemaChanged:false,transformationCGAdded:false});
})();
