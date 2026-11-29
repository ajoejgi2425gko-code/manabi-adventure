const HMFriendScenes={
aqua:['水の 音楽会','アクア：水の 音って ふしぎね。どんな 音が 好き？','しずかな 波','元気な 雨','アクア：ふたりの 音を あわせて みよう！'],
flare:['星の ランタン','フレア：ランタンを 作ろう！ どんな 光が いい？','あたたかい 光','きらきらの 光','フレア：きみと 作ると 楽しいね！'],
flora:['秘密の 花壇','フローラ：どんな 花を 育てたい？','小さな 白い 花','虹色の 花','フローラ：毎日 いっしょに 見に こようね。'],
luna:['月の 夢','ルーナ：夢の ノートに 何を かこう？','空を 飛ぶ 夢','お城の 夢','ルーナ：すてきな 夢を ありがとう。'],
stella:['星の 地図','ステラ：どこまで 星を たどろう？','遠い 海','山の てっぺん','ステラ：いつか いっしょに 行こうね！']};
let hmFriendRun=null;
function hmFriendStory(f){const n=hmState();if(!HMFriendScenes[f]||!HMLife.available(n,f)||n.life.bonds[f]<4||n.kingdom.events.includes(f))return;hmFriendRun={owner:s,f,choice:null};hmFriendStoryRender()}
function hmFriendStoryRender(){const r=hmFriendRun;if(!r||r.owner!==s)return;const d=HMFriendScenes[r.f];hmPage(d[0],hmScene('room',['aqua','flare','flora'].includes(r.f)?['ribbon',r.f]:'ribbon')+(r.choice===null?`<p>${d[1]}</p><button onclick="hmFriendPick(0)">${d[2]}</button><button onclick="hmFriendPick(1)">${d[3]}</button>`:`<p>リボン：${d[2+r.choice]}！</p><p>${d[4]}</p><button onclick="hmFriendCommit()">思い出に のこす</button>`)+ '<button onclick="hmFriendRun=null;hmFriendClub()">もどる</button>')}
function hmFriendPick(i){if(hmFriendRun?.owner!==s||![0,1].includes(i))return;hmFriendRun.choice=i;hmFriendStoryRender()}
function hmFriendCommit(){const r=hmFriendRun;if(!r||r.owner!==s||r.choice===null)return;hmFriendRun=null;hmKingdomAction('event',r.f)}
