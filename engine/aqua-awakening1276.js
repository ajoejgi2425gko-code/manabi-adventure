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
 ['リボン','あの……この地図、きみが見てたの？　泉のところに、涙のあとがあって。'],
 ['アクア','ごめんなさい、ぬらしちゃって。あの泉、昨日までは底の石まで見えたのに。'],
 ['リボン','わたし、リボン。庭の水が止まって、ここまで調べに来たの。泉に何があったの？'],
 ['アクア','わたしはアクア。魔法学校で水の流れを勉強してるの。毎朝、泉の水門を開けるのが、わたしの当番。'],
 ['アクア','黒いバラの根が、水の魔法石を包んでた。引き離そうとしたら、影が飛び出して……わたし、逃げたの。'],
 ['リボン','ひとりで怖かったね。……あれ、アクアの手、さっきから青く光ってる。'],
 ['ミティ','女王さまが逃がした水の光だ！　石を守ろうとしたきみの手に、宿ってたんだね。'],
 ['アクア','あのとき握った石は、もう透明で……。わたしのせいで、光が消えたんだと思ってた。'],
 ['リボン','わたしの石もそうだったよ。ほら、今はピンクに戻った。ねえ、今度は一緒に水門を開けに行こう。'],
 ['アクア','……うん。こっちの細い水路をたどれば、影に見つからずに泉の裏へ出られるよ。'],
 ['ミティ','地図を持っていこう。ぼくが前を見張るから、二人は道を教えてね。']
];
e4.lines=[
 ['アクア','泉の影がまた広がってる……！'],
 ['リボン','アクア、わたしがそばにいるよ！'],
 ['アクア','今度はこの手を離さない。わたしの中の光よ、水の魔法石に戻って！'],
 ['ミティ','透明だった石が青くなった！　アクア、今だよ！'],
 ['アクア','アクア・プリズムチェンジ！'],
 ['アクア','水の光よ、みんなを守って！'],
 ['リボン','きれい……！ アクアの魔法が泉を包んでる！'],
 ['アクア','泉を救えたね！ お水がきらきらしてる。'],
 ['ミティ','水の石が、アクアの手の中で青く輝いてる！　泉にも光が戻ったよ！'],
 ['アクア','聞こえる？　水門の下を、水が勢いよく流れてる。……リボン、一緒に泉を守ってくれて、ありがとう。'],
 ['リボン','よかった！　じゃあ、庭の噴水も……あれ？　アクア、地図だと、ここで水路が二つに分かれてるよ。'],
 ['ミティ','二人の心がつながったからだね。']
];
window.HMAquaAwakening1276=Object.freeze({integrated:true,episodes:['c1e3','c1e4'],revision:1276,assetRequired:false,saveSchemaChanged:false});
})();
