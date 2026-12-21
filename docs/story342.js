// Runtime chapter-one script; stable episode IDs and save schema.
const HMChapter342=[
[['リボン','もう ねる じかん。あしたは どんな 一日に なるかな？'],['リボン','あれ？ まどの そとに ピンクの 星が！'],['ミティ','わわっ！ まどに ぶつかっちゃった！'],['リボン','だいじょうぶ？ ふわふわの 星さん。'],['ミティ','ぼくは ミティ。七色の 王国から きたんだ。'],['ミティ','王国を まもる 石の 光が ひとつずつ きえているの。'],['リボン','わたしに なにか できる？'],['ミティ','その やさしい 心が まほうの 力に なるんだよ。'],['リボン','よし！ ミティと いっしょに いこう！']],
[['ミティ','ここが 王国の お庭だよ。'],['リボン','きれいな お城！ でも お花が しょんぼり してる。'],['ミティ','泉の 光が きえて、お水が とどかないんだ。'],['リボン','小さな お花さん、まっててね。'],['ミティ','まずは お花に お水を あげよう。'],['リボン','元気に なったら、泉も さがしに いこうね。']],
[['リボン','泉の ことが わかる 本は あるかな？'],['アクア','その 本なら わたしも さがしていたの。'],['リボン','こんにちは！ わたしは リボン。'],['アクア','わたしは アクア。お水の まほうが すきなの。'],['アクア','でも 泉の かげが こわくて、ひとりでは 行けなくて。'],['リボン','じゃあ いっしょに 行こう！'],['ミティ','ふたりなら きっと だいじょうぶ。泉へ しゅっぱつ！']],
[['アクア','泉を すくえたね！ お水が きらきら してる。'],['リボン','あっ、あの 光は なあに？'],['ミティ','水の まほう石だ！ 光が もどったんだね。'],['アクア','ひとりでは できなかったよ。ありがとう。'],['リボン','わたしも アクアが いてくれて うれしかった！'],['ミティ','ふたりの 心が つながったからだね。']],
[['アクア','リボンちゃん、これからも おともだちで いてね。'],['リボン','もちろん！ また おへやに あそびに きてね。'],['ミティ','あれ？ お城から 赤い 手紙が とどいたよ。'],['リボン','ダンスの おさそいだ！'],['アクア','でも 手紙の はしが まっくらに なってる。'],['ミティ','つぎは お城の あかりを しらべよう。'],['リボン','うん！ あしたも いっしょに ぼうけんしようね。']]
];
HMCore.episodes.slice(0,5).forEach((e,i)=>{e.lines=HMChapter342[i];e.choices[0][1]=['王国への とびらが ひらいた。','お花を 元気に しよう。','泉へ むかおう。','水の 光が もどった。','赤い 手紙の なぞが はじまる。'][i]});
const render342=hmRender;
hmRender=function(){const p=hmRun;if(p?.owner===s&&p.id==='c1e4'&&hmState().adventure.cleared.includes('pond')&&!hmState().battle){const n=hmState();n.battle=true;hmSave(n)}render342();if(p?.id==='c1e4'&&!hmState().adventure.cleared.includes('pond')&&!hmState().battle){const b=app.querySelector('button[onclick="hmBattleStart(true)"]');if(b){b.textContent='泉へ ぼうけんに いく';b.onclick=()=>hmAdventureStart('pond')}}};
const start342=hmStart;hmStart=function(id){if(id==='c1e4'&&HMCore.unlocked(hmState(),id)&&!hmState().battle&&!hmState().adventure.cleared.includes('pond'))return hmAdventureStart('pond');return start342(id)};
