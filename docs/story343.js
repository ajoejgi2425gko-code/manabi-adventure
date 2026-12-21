// Chapter two: adventure before the resolution, retaining legacy saves.
const HMChapter343=[
[['リボン','わあ！ お城の ダンスパーティーだ！'],['アクア','でも ランタンが ぜんぶ きえているね。'],['ミティ','あかりが ないと ダンスが はじめられないよ。'],['リボン','あそこに 赤い リボンの 子が いるよ。'],['アクア','なんだか こまっているみたい。'],['リボン','おはなしを きいてみよう。']],
[['フレア','わたしは フレア。あかりを つける おしごと なの。'],['フレア','でも 火の まほうを しっぱいしたら どうしよう。'],['リボン','わたしも はじめは こわかったよ。'],['ミティ','あっ！ お庭から 小さな なきごえが する！'],['フレア','火の 精だ！ あの子を たすけなくちゃ。'],['リボン','いっしょに 行こう！']],
[['フレア','火の 精が にっこり してる！'],['リボン','ランタンも ひかっているね。'],['ミティ','お城まで あかりの 道が できたよ。'],['フレア','小さな 火でも みんなを たすけられるんだね。'],['リボン','フレアの まほうは あったかいね。'],['ミティ','あれ？ 道に 黒い バラが おちているよ。']],
[['フレア','この バラから かげが 出ていたのかな？'],['ミティ','バラの 中から さびしい 歌が きこえる。'],['リボン','だれかが ひとりで ないているのかな。'],['フレア','こんど 会えたら おはなしを きこうね。'],['ミティ','見て！ 火の まほう石が 光っている！'],['リボン','やったね、フレア！']],
[['フレア','ダンスの じかんだよ！'],['リボン','いっしょに おどろう！'],['アクア','ふたりとも とっても すてき！'],['ミティ','おや？ 小鳥が 花びらの 手紙を はこんできたよ。'],['リボン','森の 花時計が とまったんだって。'],['フレア','つぎは 森へ！ また いっしょに あそぼうね。']]
];
HMCore.episodes.slice(5,10).forEach((e,i)=>{e.lines=HMChapter343[i];e.choices[0][1]=['赤い リボンの 子に 会おう。','お庭へ しゅっぱつ！','あかりが もどった。','火の 光が もどった。','森からの 手紙が とどいた。'][i]});
const start343=hmStart;hmStart=function(id){const n=hmState();if(id==='c2e3'&&HMCore.unlocked(n,id)&&!n.completed.includes(id)&&!n.life.rescued.includes('c2e4')&&!n.adventure.cleared.includes('lantern'))return hmAdventureStart('lantern');return start343(id)};
const render343=hmRender;hmRender=function(){const p=hmRun;if(p?.owner===s&&p.id==='c2e4'){const n=hmState();if(n.adventure.cleared.includes('lantern')&&!n.life.rescued.includes(p.id)){n.life.rescued.push(p.id);hmSave(n)}}render343()};
