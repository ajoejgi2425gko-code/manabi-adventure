// Main plot: strengthen the opening and foreshadow the central mystery.
const HMOpening383=[
[['リボン','あしたは どんな 一日に なるかな？'],['リボン','あれ？ まどの そとに ピンクの 星が！'],['ミティ','わわっ！ たすけて！'],['リボン','だいじょうぶ？ けがは ない？'],['ミティ','ありがとう。ぼくは ミティ。七色の 王国から きたんだ。'],['ミティ','王国の 七つの 石が、ひとつずつ 光を なくしているの。'],['リボン','どうして？'],['ミティ','黒い バラが あらわれた 夜から なんだ。'],['リボン','ミティは ひとりで ここまで きたの？'],['ミティ','うん。こわかったけど、王国を たすけたくて。'],['リボン','もう ひとりじゃないよ。わたしも いく！'],['ミティ','きみの 心に 光が うまれたよ。まほうの はじまりだ！']],
[['ミティ','ここが 王国の お庭だよ。'],['リボン','きれいな お城！ でも お花が しょんぼり してる。'],['ミティ','泉の 光が きえて、お水が とどかないんだ。'],['リボン','この 小さな お花、まだ いきてるよ。'],['ミティ','お水を あげれば 元気に なるかも。'],['リボン','でも ひとつの お花だけじゃ だめだね。'],['リボン','みんなに お水が とどくように したいな。'],['ミティ','泉の ことを しっている 子を さがそう。'],['リボン','まっててね。かならず もどるから！']],
[['リボン','泉の ことが わかる 本は あるかな？'],['アクア','その 本なら わたしも さがしていたの。'],['リボン','こんにちは！ わたしは リボン。'],['アクア','わたしは アクア。お水の まほうが すきなの。'],['アクア','泉を たすけに いったけど、かげが こわくて にげちゃった。'],['リボン','わたしも こわいときが あるよ。'],['アクア','また にげちゃったら どうしよう。'],['リボン','そのときは いっしょに もどろう。'],['ミティ','泉の 水を とどけるには、かずを かぞえる まほうが いるよ。'],['アクア','わたしも おてつだい する！'],['リボン','じゃあ ふたりで 泉を たすけよう！']]
];
HMOpening383.forEach((lines,i)=>{HMCore.episodes[i].lines=lines});
// Contextual arithmetic keeps the existing answer and reward engine unchanged.
const HMContext383={pond:['泉の 水','はい'],lantern:['ランタン','こ'],tree:['花の たね','こ'],dream:['月の 光','こ'],star:['星の 光','こ']};
function context383(id,q){const m=q.text.match(/^(\d+)\s*([＋−])\s*(\d+)\s*=\s*\?$/),c=HMContext383[id];if(!m||!c)return '';return `${c[0]}が ${m[1]}${c[1]} あるよ。${m[3]}${c[1]} ${m[2]==='＋'?'ふえたら ぜんぶで':'つかったら のこりは'} いくつ？`}
const adventure383=hmAdventureRender;hmAdventureRender=function(message=''){adventure383(message);const a=hmAdventureRun,p=app.querySelector('.battle338 h2');if(!p||!a?.simple338)return;const t=context383(a.run.id,a.simple338.q,a.simple338.hp);if(t){const el=document.createElement('p');el.className='context383';el.textContent=t;p.before(el)}};
