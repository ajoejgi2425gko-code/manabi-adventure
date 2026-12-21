/* dev1277: Flare's chapter-two courage arc. Preserve episode IDs, battles,
   rewards, rescue flags, and existing story routing. No browser/device QA. */
(()=>{'use strict';
const ids=['c2e2','c2e3','c2e4'];
if(typeof HMCore==='undefined'||!Array.isArray(HMCore.episodes)){
  window.HMFlareAwakening1277={integrated:false,reason:'HMCore unavailable'};return;
}
const eps=ids.map(id=>HMCore.episodes.find(e=>e.id===id));
if(eps.some(e=>!e||!Array.isArray(e.lines))){
  window.HMFlareAwakening1277={integrated:false,reason:'chapter-two episodes unavailable'};return;
}
// e3 is an adventure gate: retain its existing dialogue and completion hooks.
eps[0].lines=[
 ['フレア','わたしはフレア。お城の明かりを守る役目なの。'],
 ['リボン','すごい！ 火の魔法を使えるんだね。'],
 ['フレア','でも、火の魔法は強すぎると危ないの。失敗したら、みんなを傷つけるかもしれない。'],
 ['アクア','わたしも泉で怖くなったよ。でも、リボンがそばにいてくれたの。'],
 ['フレア','わたしは一人でできる。……できるはずなのに。'],
 ['ミティ','お庭から火の精の声がする！ 助けを呼んでいるよ！'],
 ['フレア','あの子は、わたしの小さな友達なの。放っておけない！'],
 ['リボン','一緒に行こう。力を合わせればきっと大丈夫！'],
 ['フレア','……わかった。みんな、力を貸して！'],
 ['ミティ','火の精を助けに、お庭へ向かおう！']
];
eps[2].lines=[
 ['フレア','火の精が震えている……。わたしの炎で、あたためられるかな。'],
 ['リボン','大丈夫。フレアの炎は、誰かを守るための力だよ。'],
 ['アクア','強すぎたら、わたしの水の魔法で支えるね。'],
 ['フレア','一人で全部やらなくていいんだね。'],
 ['フレア','赤い魔法石よ、あの子にあたたかな光を！'],
 ['ミティ','見て！ 炎がやさしい灯りに変わったよ！'],
 ['フレア','火の精が笑った！ ランタンにも光が戻っていく！'],
 ['リボン','フレア、やったね！'],
 ['フレア','みんなのおかげ。わたしの魔法で、誰かを笑顔にできたんだ。'],
 ['ミティ','黒いバラが落ちている……。この先にも、まだ影があるみたい。']
];
window.HMFlareAwakening1277=Object.freeze({
 integrated:true,episodes:['c2e2','c2e4'],preservedAdventure:'c2e3',
 saveSchemaChanged:false,assetRequired:false,revision:1277
});
})();
