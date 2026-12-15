const HMFriendScenes={
aqua:['水の 音楽会','アクア：水の 音って ふしぎね。どんな 音が 好き？','しずかな 波','元気な 雨','アクア：ふたりの 音を あわせて みよう！'],
flare:['星の ランタン','フレア：ランタンを 作ろう！ どんな 光が いい？','あたたかい 光','きらきらの 光','フレア：きみと 作ると 楽しいね！'],
flora:['秘密の 花壇','フローラ：どんな 花を 育てたい？','小さな 白い 花','虹色の 花','フローラ：毎日 いっしょに 見に こようね。'],
luna:['月の 夢','ルーナ：夢の ノートに 何を かこう？','空を 飛ぶ 夢','お城の 夢','ルーナ：すてきな 夢を ありがとう。'],
stella:['星の 地図','ステラ：どこまで 星を たどろう？','遠い 海','山の てっぺん','ステラ：いつか いっしょに 行こうね！']};
const HMFriendCG={luna:['cg-friend-luna.webp','リボンとルーナの夢のノート'],stella:['cg-friend-stella.webp','リボンとステラの星の地図'],aqua:['cg-friend-aqua.webp','リボンとアクアの水の音楽会'],flare:['cg-friend-flare.webp','リボンとフレアの星のランタン'],flora:['cg-friend-flora.webp','リボンとフローラの花かざり']};
const HMFriendReplies912=Object.freeze({"aqua": ["アクア：しずかな 波の 音、やさしいね。ふたりの 音を あわせて みよう！", "アクア：雨の 音は たのしい リズムだね。ふたりの 音を あわせて みよう！"], "flare": ["フレア：あたたかい 光なら、ほっと するね。きみと 作ると 楽しいね！", "フレア：きらきらの 光、星みたい！ きみと 作ると 楽しいね！"], "flora": ["フローラ：小さな 白い 花、かわいいね。毎日 いっしょに 見に こようね。", "フローラ：虹色の 花、どんな 色が さくかな？ 毎日 いっしょに 見に こようね。"], "luna": ["ルーナ：空を 飛べたら、月にも 近づけそうね。すてきな 夢を ありがとう。", "ルーナ：お城の 夢、どんな おへやが あるのかな？ すてきな 夢を ありがとう。"], "stella": ["ステラ：遠い 海まで、星を 道しるべに しよう。いつか いっしょに 行こうね！", "ステラ：山の てっぺんからなら、星が よく 見えそう！ いつか いっしょに 行こうね！"]});
const HMFriendLong913={"aqua":[["アクア：きょうは 泉の そばで 音楽会を ひらくの。リボンも きてくれて うれしい！","リボン：わあ、どんな 音が きこえるかな？"],["アクア：あれ？ 泉の 音が きこえなくなったわ。みんなを がっかり させたくないな。","リボン：いっしょに さがそう。きっと だいじょうぶ！"],["リボン：耳を すませて みよう。葉っぱの 下から 小さな 水の 音が するよ。","アクア：ほんとうだ！ 水の 通り道に 葉っぱが たまっているね。"],["アクア：葉っぱを そっと よけたら、水が ながれたよ！","リボン：ぽろん、ぽろん。まるで 楽器みたい！"]],"flora":[["フローラ：きょうは ふたりで 秘密の 花壇を つくりたいの。","リボン：すてき！ どんな お庭に なるのかな？"],["フローラ：でも この 小さな 芽だけ、元気が ないの。","リボン：よく 見てみよう。土が かわいているみたい。"],["リボン：お水を すこしずつ あげよう。","フローラ：ありがとう。強い 日ざしからも 守って あげたいね。"],["フローラ：見て！ 小さな 葉っぱが ぴんと したよ。","リボン：これから どんな 花が さくか 楽しみだね。"]],"flare":[["フレア：きょうは みんなの ために 星の ランタンを 作るんだ！","リボン：わあ、夜の お庭が きれいに なりそう！"],["フレア：あれ？ ひとりで 作った ランタンが すぐに きえちゃう。","リボン：いっしょに 作ってみようよ。"],["リボン：わたしが 星の かざりを つけるね。","フレア：じゃあ、わたしは 火の 魔法を そっと いれるよ。"],["フレア：やった！ 小さな 光が ずっと ついているよ。","リボン：どんな 光に するか、ふたりで きめよう！"]],"luna":[["ルーナ：きょうは 月の 光を あつめて、夢の ノートを 作るの。","リボン：どんな 夢が かけるかな？"],["ルーナ：あれ？ 雲が いっぱいで、月が みえなくなっちゃった。","リボン：月が みえるまで、いっしょに おはなし しようよ。"],["リボン：わたしね、みんなと 空を とんでみたいな。","ルーナ：わたしは みんなが 安心して ねむれる 魔法を かけたいな。"],["ルーナ：みて、雲の あいだから 月が でてきたよ。","リボン：ふたりの 夢を ノートに のこそう！"]],"stella":[["ステラ：きょうは 星の 地図を つくろう！ 夜の 空を 見るのが 楽しみだね。","リボン：どんな 星が 見つかるかな？"],["ステラ：あれ？ 地図の 星が 一つ みつからないよ。","リボン：だいじょうぶ。ふたりで ゆっくり さがそう。"],["リボン：あの 明るい 星から、となりの 星を たどってみよう！","ステラ：そうか！ 星を つなぐと 道が 見えてくるね。"],["ステラ：見つけた！ 小さな 星も 大切な 道しるべなんだね。","リボン：できた 地図で、いつか どこへ 行こうかな？"]]};
const HMFriendEnd913={"aqua":[["アクア：泉の 音に あわせて、ふたりで 曲を ひこう。","リボン：水の 音と 歌が ひとつに なったね！"],["アクア：きょうの 曲は ふたりの 宝物ね。","リボン：また いっしょに 音楽会を しよう！"]],"flora":[["フローラ：お花が さくまで、ふたりで 見守ろうね。","リボン：うん！ お花の お友だちが いっぱいに なると いいな。"],["フローラ：これは ありがとうの 気持ち。お花の かざりを どうぞ。","リボン：わあ、きれい！ ずっと 大切に するね。"]],"flare":[["フレア：できたよ！ ふたりで 作った ランタンだね。","リボン：暗い 道でも こわくないね。"],["フレア：こんどは みんなにも この 光を とどけよう！","リボン：うん。みんなの 笑顔が みたいな。"]],"luna":[["ルーナ：ふたりの 夢を 月の 光で かざったよ。","リボン：きらきらしてる！ 宝物みたい。"],["ルーナ：さみしい 夜も、この ノートを ひらけば だいじょうぶね。","リボン：いつでも おともだち だよ。"]],"stella":[["ステラ：ふたりで 見つけた 星を、地図に かいておこうね。","リボン：この 地図なら、まよっても 道を 見つけられそう！"],["ステラ：遠くに 行っても、同じ 星を 見られるんだよ。","リボン：どこに いても おともだち だね！"]]};
const HMFriendExtra1042={"aqua": [["アクア：あっ、ちいさな 子が 音楽会に きてくれたよ。", "リボン：どんな リズムで おむかえ しようかな？"], ["アクア：みんなの 音が かさなると、こんなに 楽しいんだね。", "リボン：ひとりでは 作れない 曲に なったね。"]], "flare": [["フレア：あの 木の そばは まだ 暗いね。", "リボン：ランタンを もって いこう！"], ["フレア：道が 明るくなった！ これなら みんなも 安心だね。", "リボン：小さな 光でも だれかを 助けられるんだね。"]], "flora": [["フローラ：花壇に 小さな ちょうちょが きたよ。", "リボン：お花が さくのを 待っているのかな？"], ["フローラ：お水を あげる 日を ふたりで きめよう。", "リボン：うん、明日も いっしょに こようね。"]], "luna": [["ルーナ：ノートに もう一つ、空白の ページが あるよ。", "リボン：これから できる 思い出の ために とっておこう。"], ["ルーナ：次に 会ったら、どんな 夢を かこうかな。", "リボン：そのときの お楽しみだね！"]], "stella": [["ステラ：地図に 帰り道も かいておこう。", "リボン：おうちに 帰れると 思うと 安心だね。"], ["ステラ：この 小さな 星に ふたりの しるしを つけよう。", "リボン：また ここから ぼうけんを はじめようね！"]]};
for(const f of Object.keys(HMFriendExtra1042)) HMFriendEnd913[f].push(...HMFriendExtra1042[f]);
/* dev974: resume unfinished outings per profile and friend. */
function friendCheckpoint974(f){
 const c=s.hmFriendResume974?.[f],n=hmState(),long=HMFriendLong913[f];
 if(!long||!c||!HMLife.available(n,f)||n.life.bonds[f]<4||n.kingdom.events.includes(f))return null;
 if(!Number.isInteger(c.step913)||c.step913<0||c.step913>long.length||!Number.isInteger(c.end913)||c.end913<0||c.end913>HMFriendEnd913[f].length)return null;
 if(c.choice!==null&&(![0,1].includes(c.choice)||c.step913!==long.length)||c.choice===null&&c.end913!==0)return null;
 return {step913:c.step913,choice:c.choice,end913:c.end913};
}
function friendMove974(r,change){
 if(!r||r!==hmFriendRun||r.owner!==s)return false;
 const next={...r,...change},long=HMFriendLong913[r.f],ending=HMFriendEnd913[r.f];
 if(!long||!ending||!Number.isInteger(next.step913)||next.step913<0||next.step913>long.length||!Number.isInteger(next.end913)||next.end913<0||next.end913>ending.length)return false;
 if(next.choice===null?next.end913!==0:(![0,1].includes(next.choice)||next.step913!==long.length))return false;
 if(r.replay914){Object.assign(r,change);return true}
 const before=s.hmFriendResume974,had=Object.hasOwn(s,'hmFriendResume974');
 s.hmFriendResume974={...before,[r.f]:{step913:next.step913,choice:next.choice,end913:next.end913}};
 if(save()===false){if(had)s.hmFriendResume974=before;else delete s.hmFriendResume974;
  const b=app.querySelector('.friendBubble620');if(b){let msg=b.querySelector('.friendRetry974');if(!msg){msg=document.createElement('p');msg.className='friendRetry974';msg.setAttribute('role','alert');b.append(msg)}msg.textContent='ほぞん できなかったよ。もういちど おしてね。'}return false;}
 Object.assign(r,change);return true;
}
const HMFriendBranch1080={"aqua": [["アクア：波の 音に あわせて、ゆっくり 手を たたこう。", "リボン：みんなも ゆったり 歌っているね。"], ["アクア：雨の リズムに あわせて、手を たたこう！", "リボン：みんなも 楽しそうに 歌っているね！"]], "flare": [["フレア：あたたかい 光を ベンチの そばに おこう。", "リボン：みんなが ほっと できる 場所だね。"], ["フレア：きらきらの 光を 木の そばに かざろう！", "リボン：星が お庭に おりてきた みたい！"]], "flora": [["フローラ：白い 花の そばに 小さな 石を ならべよう。", "リボン：お花の 小道が できたね。"], ["フローラ：虹色の 花が ならぶ 場所を きめよう。", "リボン：どんな 色が さくか 楽しみ！"]], "luna": [["ルーナ：空を とぶ 夢に、雲の 絵を そえよう。", "リボン：雲の 上で みんなと 会いたいな。"], ["ルーナ：お城の 夢に、月の 窓を かこう。", "リボン：みんなで お茶会が できると いいな。"]], "stella": [["ステラ：海までの 道に 波の しるしを かこう。", "リボン：海の 上にも 星が うつるかな。"], ["ステラ：山までの 道に 山の しるしを かこう。", "リボン：てっぺんで 星を 見たいな！"]]};
const HMFriendMemory1114={"aqua": [["アクア：波の 音を きくと、ゆっくり 息が できるね。", "リボン：つかれた お友だちにも きいて ほしいな。"], ["アクア：雨の リズムで みんなが おどりだしたよ！", "リボン：雨の 日も 楽しく なりそう！"]], "flare": [["フレア：ベンチで ひと休み する 子が 笑っているよ。", "リボン：あたたかい 光を えらんで よかったね。"], ["フレア：木の 星を 見て、みんなが 集まってきたよ！", "リボン：小さな 星まつり みたいだね。"]], "flora": [["フローラ：白い 花の 小道を、ちょうちょが とんでいるね。", "リボン：そっと 歩いて お花を 守ろうね。"], ["フローラ：虹色の 花壇に、色の 名前の 札を つけよう。", "リボン：どの 色が さくか 毎日 見たいな！"]], "luna": [["ルーナ：雲の 絵の となりに、みんなの 名前を かこう。", "リボン：夢の 中でも いっしょに 飛べるね。"], ["ルーナ：月の 窓の そばに、お茶会の いすを かこう。", "リボン：みんなの いすも 忘れないでね。"]], "stella": [["ステラ：海の しるしの となりに、貝がらの 絵を かこう。", "リボン：海で 見つけたら 思い出に なるね。"], ["ステラ：山の しるしに、小さな 旗を かこう。", "リボン：てっぺんで ふたりの 旗を ふりたいな！"]]};
function friendEndingLines1114(f,choice,end){
 const base=HMFriendEnd913[f][end];
 if(end===3)return [...base,...(HMFriendMemory1114[f]?.[choice]||[])];
 return base;
}
let hmFriendRun=null;
function hmFriendStory(f){const n=hmState();if(!Object.hasOwn(HMFriendScenes,f)||!HMLife.available(n,f)||!(n.life.bonds[f]>=4)||n.kingdom.events.includes(f))return;hmFriendRun={owner:s,f,choice:null,step913:0,end913:0,...friendCheckpoint974(f)};hmFriendStoryRender()}
function friendPose1119(f,step){return step===1&&["aqua","flare"].includes(f)?f+"CasualWorried":null;}
function friendRibbonPose1122(step){return ['ribbon','ribbonExpr:casual:resolve','ribbonExpr:casual:think','ribbonExpr:casual:joy'][step]||'ribbon';}
function hmFriendStoryRender(){const r=hmFriendRun;if(!r||r.owner!==s)return;const d=HMFriendScenes[r.f],long=HMFriendLong913[r.f];
if(long&&r.choice===null&&r.step913<long.length){
 const joy=r.step913===3&&['aqua','flare'].includes(r.f);
 const pose=({flora:r.step913===1?'floraCasualThink':null,luna:r.step913===3?'lunaCasualCast':null,stella:r.step913===3?'stellaCasualCheer':null})[r.f];
 const cast=[friendRibbonPose1122(r.step913),friendPose1119(r.f,r.step913)||pose||r.f+'Casual'+(joy?'Joy':'')];
 hmPage(d[0],hmScene(['flare','luna'].includes(r.f)?'room':'garden',cast)+`<div class="friendBubble620">${long[r.step913].map(x=>`<p>${x}</p>`).join('')}</div><p>おはなし ${r.step913+1} / ${long.length+HMFriendEnd913[r.f].length+2}</p><button onclick="hmFriendAdvance913()">つぎへ</button><button onclick="hmFriendRun=null;hmFriendClub()">もどる</button>`);return;
}
if(long&&r.choice!==null&&r.end913<HMFriendEnd913[r.f].length){
 const lines=r.end913===0?['リボン：'+d[2+r.choice]+'！',HMFriendReplies912[r.f][r.choice],...HMFriendEnd913[r.f][0]]:r.end913===2?[...HMFriendEnd913[r.f][r.end913],...HMFriendBranch1080[r.f][r.choice]]:friendEndingLines1114(r.f,r.choice,r.end913);
 hmPage(d[0],`<div class="hmCG259"><img src="assets/${HMFriendCG[r.f][0]}" alt="${HMFriendCG[r.f][1]}"></div><div class="friendBubble620">${lines.map(x=>`<p>${x}</p>`).join('')}</div><p>おはなし ${long.length+2+r.end913} / ${long.length+HMFriendEnd913[r.f].length+2}</p><button onclick="hmFriendAdvance913()">つぎへ</button><button onclick="hmFriendRun=null;hmFriendClub()">もどる</button>`);return;
}
if(long&&r.choice!==null){
 hmPage(d[0],`<div class="hmCG259"><img src="assets/${HMFriendCG[r.f][0]}" alt="${HMFriendCG[r.f][1]}"></div><div class="friendBubble620"><p>リボン：きょうの 思い出、ずっと わすれないよ。</p></div><p>おはなし ${long.length+HMFriendEnd913[r.f].length+2} / ${long.length+HMFriendEnd913[r.f].length+2}</p><button onclick="hmFriendCommit()">おはなしを おえる</button><button onclick="hmFriendRun=null;hmFriendClub()">もどる</button>`);return;
}
hmPage(d[0],(Object.hasOwn(HMFriendCG,r.f)&&r.choice!==null?`<div class="hmCG259"><img src="assets/${HMFriendCG[r.f][0]}" alt="${HMFriendCG[r.f][1]}"></div>`:hmScene(({aqua:'room',flare:'room',flora:'garden',luna:'room',stella:'garden'})[r.f],[r.choice===null?'ribbon':'ribbonExpr:casual:joy',({aqua:'aquaCasual',flare:'flareCasual',flora:'floraCasual',luna:'lunaCasual',stella:'stellaCasual'})[r.f]||r.f]))+(r.choice===null?`<div class="friendBubble620"><p>${d[1]}</p></div>${long?`<p>おはなし ${long.length+1} / ${long.length+HMFriendEnd913[r.f].length+2}</p>`:''}<button onclick="hmFriendPick(0)">${d[2]}</button><button onclick="hmFriendPick(1)">${d[3]}</button>`:`<div class="friendBubble620"><p>リボン：${d[2+r.choice]}！</p><p>${HMFriendReplies912[r.f]?.[r.choice]||d[4]}</p></div><button onclick="hmFriendCommit()">おはなしを おえる</button>`)+ '<button onclick="hmFriendRun=null;hmFriendClub()">もどる</button>')}
function hmFriendAdvance913(){const r=hmFriendRun;if(!r||r.owner!==s||!HMFriendLong913[r.f]||!app.querySelector('button[onclick="hmFriendAdvance913()"]'))return;if(friendMove974(r,r.choice===null?{step913:r.step913+1}:{end913:r.end913+1}))hmFriendStoryRender()}
function hmFriendPick(i){if(hmFriendRun?.owner!==s||hmFriendRun.choice!==null||![0,1].includes(i)||!app.querySelector(`button[onclick="hmFriendPick(${i})"]`)||(HMFriendLong913[hmFriendRun.f]&&hmFriendRun.step913<HMFriendLong913[hmFriendRun.f].length))return;if(friendMove974(hmFriendRun,{choice:i}))hmFriendStoryRender()}
function hmFriendCommit(){const r=hmFriendRun;if(!r||r.owner!==s||r.choice===null||(HMFriendLong913[r.f]&&(r.step913!==HMFriendLong913[r.f].length||r.end913!==HMFriendEnd913[r.f].length))||!app.querySelector('button[onclick="hmFriendCommit()"]'))return;const n=hmState();if(!HMLife.available(n,r.f)||!(n.life.bonds[r.f]>=4)||n.kingdom.events.includes(r.f))return;const before=s.hmFriendResume974,had=Object.hasOwn(s,'hmFriendResume974');if(had){s.hmFriendResume974={...before};delete s.hmFriendResume974[r.f]}if(hmKingdomAction('event',r.f)!==true){if(had)s.hmFriendResume974=before;
 const finish=app.querySelector('button[onclick="hmFriendCommit()"]');
 if(finish&&r===hmFriendRun&&r.owner===s){
  app.querySelector('.friendSave865')?.remove();
  let notice=app.querySelector('[data-friend-save963]');
  if(!notice){notice=document.createElement('p');notice.dataset.friendSave963='true';notice.setAttribute('role','alert');finish.before(notice)}
  notice.textContent='まだ おもいでを ほぞん できていないよ。もういちど おしてね。';
  finish.textContent='もういちど ほぞん';
 }
 return false;
}hmFriendRun=null;return true}

/* dev954: read current dialogue and revisit previous pages without changing rewards. */
let hmFriendSpoke954=null;
function hmFriendBack954(){
 const r=hmFriendRun;
 if(!r||r.owner!==s||!app.querySelector('[data-friend-back954]'))return;
 let change;if(r.choice===null){if(r.step913<=0)return;change={step913:r.step913-1}}
 else if(r.end913>0)change={end913:r.end913-1};
 else change={choice:null,end913:0,step913:HMFriendLong913[r.f].length};
 if(friendMove974(r,change))hmFriendStoryRender();
}
function hmFriendRead954(){
 const r=hmFriendRun;
 if(!r||r.owner!==s)return;
 const bubble=app.querySelector('.friendBubble620');
 if(bubble&&hmReadFriendBubble1015(bubble))hmFriendSpoke954=bubble
}
const hmFriendRender954=hmFriendStoryRender;
hmFriendStoryRender=function(){
 if(hmFriendSpoke954){stopStoryVoice611();hmFriendSpoke954=null}
 const result=hmFriendRender954.apply(this,arguments),r=hmFriendRun;
 if(!r||r.owner!==s||!HMFriendLong913[r.f])return result;
 const bubble=app.querySelector('.friendBubble620');if(!bubble)return result;
 const actions=document.createElement('div');actions.className='friendActions716';
 const read=document.createElement('button');read.type='button';read.textContent='よみあげ';
 read.onclick=()=>{if(read.isConnected&&hmFriendRun===r)hmFriendRead954()};
 actions.append(read);
 if(typeof MutationObserver==='function'){
  const observer=new MutationObserver(()=>{
   if(bubble.isConnected)return;
   observer.disconnect();
   if(hmFriendSpoke954===bubble){stopStoryVoice611();hmFriendSpoke954=null}
  });
  observer.observe(app,{childList:true,subtree:true});
 }
 if(r.step913>0||r.choice!==null){
  const back=document.createElement('button');back.type='button';back.dataset.friendBack954='true';back.textContent='まえの ページ';
  back.onclick=()=>{if(back.isConnected&&hmFriendRun===r)hmFriendBack954()};
  actions.append(back);
 }
 bubble.after(actions);
 return result;
};
