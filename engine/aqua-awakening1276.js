/* dev1276: Aqua's awakening integrated into existing chapter-one episode data.
   Retains episode IDs, rewards, choices, saves and adventure routing. */
(()=>{'use strict';
if(typeof HMCore==='undefined'||!Array.isArray(HMCore.episodes)){
 window.HMAquaAwakening1276={integrated:false,reason:'HMCore unavailable'};return;
}
const e3=HMCore.episodes.find(e=>e.id==='c1e3');
const e4=HMCore.episodes.find(e=>e.id==='c1e4');
if(!e3||!e4){window.HMAquaAwakening1276={integrated:false,reason:'chapter one episodes unavailable'};return;}
// In the established story Aqua already knows water magic; awakening means finding
// the courage to protect the spring, not falsely claiming she has never used magic.
e3.lines=[
 ['リボン','泉のことがわかる本はあるかな？'],
 ['アクア','その本なら、わたしも探していたの。'],
 ['リボン','こんにちは！ わたしはリボン。'],
 ['アクア','わたしはアクア。水の魔法が好きなの。'],
 ['アクア','でも、泉の影が怖くて……。魔法を使おうとすると手が震えるの。'],
 ['リボン','怖くてもいいよ。わたしも初めて変身したときは怖かった。'],
 ['ミティ','アクアの水の魔法石は、優しい心に応えるはずだよ。'],
 ['アクア','もし失敗したら、泉のお花まで枯れちゃうかもしれない。'],
 ['リボン','一人で頑張らなくていいよ。わたしも一緒に行くから。'],
 ['アクア','……うん。今度は逃げない。泉を守りたい！'],
 ['ミティ','泉へ行こう！ アクアの勇気が、きっと道を照らすよ。']
];
e4.lines=[
 ['アクア','泉の影がまた広がってる……！'],
 ['リボン','アクア、わたしがそばにいるよ！'],
 ['アクア','もう怖さに負けない。水の魔法石、わたしに力を貸して！'],
 ['ミティ','光が集まってきた！ アクア、今だよ！'],
 ['アクア','アクア・プリズムチェンジ！'],
 ['アクア','水の光よ、みんなを守って！'],
 ['リボン','きれい……！ アクアの魔法が泉を包んでる！'],
 ['アクア','泉を救えたね！ お水がきらきらしてる。'],
 ['ミティ','水の魔法石の光が戻ったんだね。'],
 ['アクア','一人ではできなかったよ。ありがとう。'],
 ['リボン','わたしもアクアがいてくれてうれしかった！'],
 ['ミティ','二人の心がつながったからだね。']
];
window.HMAquaAwakening1276=Object.freeze({integrated:true,episodes:['c1e3','c1e4'],revision:1276,assetRequired:false,saveSchemaChanged:false});
})();
