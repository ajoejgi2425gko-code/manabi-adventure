const HMFriendCG={luna:['cg-friend-luna.webp','リボンとルーナの夢のノート'],stella:['cg-friend-stella.webp','リボンとステラの星の地図'],aqua:['cg-friend-aqua.webp','リボンとアクアの水の音楽会'],flare:['cg-friend-flare.webp','リボンとフレアの星のランタン'],flora:['cg-friend-flora.webp','リボンとフローラの花かざり']};
const storyArt753=Object.freeze({"c2e4":["cg836-friendship.webp",4,"仲間を 頼っても いいんだね"],"c3e2":["cg834-flora.webp",4,"花の種と 新しい水の道"],"c4e4":["cg813-ice.webp",7,"氷の門を 開く約束"],"c4e5":["cg813-promise.webp",0,"朝の 約束"],"c3e4":["cg810-tree.webp",3,"森の大樹と ふたりの魔法"],"c5e2":["cg809-stella.webp",5,"ステラと 星の光"],"c4e2":["cg808-luna.webp",0,"ルーナと 夢の庭"],"c3e5":["cg803-c3e5.webp",0,"フローラからの花冠"],"c7e5":["cg799-c7e5.webp",3,"お茶会への誘い"],"c7e4":["cg799-c7e4.webp",0,"七つ目の石の誕生"],"c7e2":["cg796-c7e2.webp", 7, "地図に浮かぶ新しい道"],"c7e3":["cg796-c7e3.webp", 10, "二つの城を結ぶ虹"],"c7e1":["cg795-c7e1.webp",0,"閉ざされた二つの城の道"],"c6e4":["cg794-c6e4.webp", 8, "光が帰る黒薔薇"],"c6e5":["cg794-c6e5.webp", 4, "六つの魔法石"],"c6e3":["cg792-c6e3.webp",4,"根にからまった光"],"c6e2":["cg791-c6e2.webp",1,"門のそばの黒いバラ"],"c5e5":["cg790-c5e5.webp", 2, "五枚の花びらが照らす航路"],"c6e1":["cg790-c6e1.webp", 9, "光の道と夜の城門"],"c1e1": ["cg745-c1e1.webp", 4, "窓辺の星"], "c1e2": ["cg-garden749.webp", 7, "色をなくした庭"], "c1e4": ["cg745-c1e4.webp", 1, "はじめての共闘"], "c1e5": ["cg745-c1e5.webp", 2, "ふたりの約束"], "c2e1": ["cg745-c2e1.webp", 2, "消えたランタン"], "c2e2": ["cg745-c2e2.webp", 5, "赤いリボンの少女"], "c2e3": ["cg745-c2e3.webp", 1, "小さな火の精"], "c2e5": ["cg757-c2e5.webp", 0, "星明かりのダンス"], "c3e1": ["cg757-c3e1.webp", 2, "森からの手紙"], "c3e3": ["cg757-c3e3.webp", 1, "迷子の小鳥"], "c4e1": ["cg757-c4e1.webp", 7, "眠れない夜"], "c4e3": ["cg760-c4e3.webp", 3, "ルルの鈴"], "c5e1": ["cg760-c5e1.webp", 1, "星の手紙"], "c5e3": ["cg760-c5e3.webp", 0, "騎士の灯台"], "c1e3": ["cg-aqua749.webp", 0, "水色の出会い"]});
const storyExtra803=Object.freeze({"c7e3:2":"cg957-selenite-team.webp","c2e2:0":"cg834-lantern.webp","c7e5:7":"cg815-castle.webp","c7e4:7":"cg814-rainbow.webp","c3e3:0":"cg808-clock.webp","c2e2:1":"cg807-lantern.webp","c7e5:0":"cg807-hug.webp","c3e5:1":"cg801-c3e5.webp","c7e2:2":"cg803-lantern.webp","c6e5:0":"cg803-hands.webp","c7e4:2":"cg803-heart.webp"});
function storyCG775(e,i){const extra=storyExtra803[`${e?.id}:${i}`];if(extra)return extra;const m=storyArt753[e?.id];return m?.[1]===i?m[0]:e?.lines[i]?.[0]==='エクリプス'?'cg-eclipse.webp':null;}
const HMCG710=Object.freeze({
"cg957-selenite-team.webp":["月の門を支えるふたり","ものがたり"],
"cg836-friendship.webp":["仲間を 頼っても いいんだね","ものがたり"],
"cg834-flora.webp":["花の種と 新しい水の道","ものがたり"],
"cg834-lantern.webp":["ランタンに とらわれた火の精","ものがたり"],
"cg815-castle.webp":["魔法の 毎日は つづくよ","ものがたり"],
"cg814-rainbow.webp":["みんなの 力に なりたいな","ものがたり"],
"cg813-ice.webp":["氷の門を 開く約束","ものがたり"],
"cg813-promise.webp":["朝の 約束","ものがたり"],
"cg810-tree.webp":["森の大樹と ふたりの魔法","ものがたり"],
"cg809-stella.webp":["ステラと 星の光","ものがたり"],
"cg808-luna.webp":["ルーナと 夢の庭","ものがたり"],
"cg808-clock.webp":["花時計の復活","ものがたり"],
"cg807-hug.webp":["ミティと おかえり","ものがたり"],
"cg807-lantern.webp":["フレアと ランタンの光","ものがたり"],
"cg803-c3e5.webp":["フローラからの花冠","ものがたり"],
"cg801-c3e5.webp":["森の花冠","ものがたり"],
"cg803-lantern.webp":["ランタンの光","ものがたり"],
"cg803-hands.webp":["仲直りの約束","ものがたり"],
"cg803-heart.webp":["みんなのハートミネラル","ものがたり"],
"cg799-c7e5.webp":["お茶会への誘い","ものがたり"],
"cg799-c7e4.webp":["七つ目の石の誕生","ものがたり"],
"cg796-c7e2.webp":["地図に浮かぶ新しい道", "ものがたり"],
"cg796-c7e3.webp":["二つの城を結ぶ虹", "ものがたり"],

 "cg795-c7e1.webp":["閉ざされた二つの城の道","ものがたり"],
"cg794-c6e4.webp":["光が帰る黒薔薇", "ものがたり"],
"cg794-c6e5.webp":["六つの魔法石", "ものがたり"],

 "cg792-c6e3.webp":["根にからまった光","ものがたり"],
 "cg791-c6e2.webp":["門のそばの黒いバラ","ものがたり"],
 'cg790-c5e5.webp':["五枚の花びらが照らす航路", 'ものがたり'],
 'cg790-c6e1.webp':["光の道と夜の城門", 'ものがたり'],

 'cg780-c5e4.webp':["黒薔薇の歌・いっしょに 歌おう", 'ものがたり'],

 'cg757-c2e5.webp':["星明かりのダンス", 'ものがたり'],
 'cg757-c3e1.webp':["森からの手紙", 'ものがたり'],
 'cg757-c3e3.webp':["迷子の小鳥", 'ものがたり'],
 'cg757-c4e1.webp':["眠れない夜", 'ものがたり'],

 'cg745-c1e1.webp':["窓辺の星", "ものがたり"],
 'cg745-c1e2.webp':["色をなくした庭", "ものがたり"],
 'cg745-c1e3.webp':["水色の出会い", "ものがたり"],
 'cg745-c1e4.webp':["はじめての共闘", "ものがたり"],
 'cg745-school.webp':["はじめての まほう学校", "であい"],
 'cg745-c2e3.webp':["小さな火の精", "ものがたり"],
 'cg745-c2e1.webp':["消えたランタン", "ものがたり"],
 'cg745-c1e5.webp':["ふたりの約束", "ものがたり"],
 'cg745-c2e2.webp':["赤いリボンの少女", "ものがたり"],

 'cg-shop749.webp':['星の宝物店初訪問','であい'],
 'cg-room749.webp':['自分のお部屋','であい'],
 'cg-garden749.webp':['色をなくした庭','ものがたり'],
 'cg-aqua749.webp':['水色の出会い','ものがたり'],
 'cg-school749.webp':['魔法学校初訪問','であい'],

 'cg-transform743.webp':['はじめての へんしん','であい'],
 'cg-arrival742.webp':['王国へ ようこそ','であい'],
 'cg-eclipse.webp':['エクリプス','ものがたり'],
 'cg-flare-magic.webp':['フレアの まほう','ぼうけん'],
 'cg-flora-magic.webp':['フローラの まほう','ぼうけん'],
 ...Object.fromEntries(Object.entries(HMFriendCG).map(([f,[file,title]])=>[file,[title,'なかま']])),
 "cg760-c4e3.webp":["ルルの鈴", 'ものがたり'],
 "cg760-c5e1.webp":["星の手紙", 'ものがたり'],
 "cg760-c5e3.webp":["騎士の灯台", 'ものがたり'],
});
const assert=require('node:assert/strict');
const lines=require('../../engine/story408.js')[2],e={id:'c7e3',lines};
assert.equal(lines[2][0],'セレナイト');assert.equal(storyCG775(e,2),'cg957-selenite-team.webp');
assert.equal(storyCG775(e,10),'cg796-c7e3.webp');
assert.equal(HMCG710['cg957-selenite-team.webp'][0],'月の門を支えるふたり');
assert.equal(lines.filter((_,i)=>storyCG775(e,i)==='cg957-selenite-team.webp').length,1);
assert.equal(storyCG775({id:'c6e1',lines},2),null);
console.log('PASS: co-operation CG, rainbow CG, gallery, pre-reveal exclusion');
