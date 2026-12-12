
const assert=require('node:assert/strict');
let s={},events=[],screen='',spoke=[],stops=0,commits=0,origin='';
const hmState=()=>({life:{bonds:Object.fromEntries(['aqua','flare','flora','luna','stella'].map(f=>[f,4]))},kingdom:{events}});
const HMLife={available:()=>true};
const speak=t=>spoke.push(t),stopStoryVoice611=()=>stops++;
const hmScene=()=>'<div>scene</div>';
const window=global;
let controls=[],bubble;
function node(){return {isConnected:true,dataset:{},append(...v){controls.push(...v)},before(){},removeAttribute(){},querySelectorAll(){return []}}}
const document={createElement:()=>node()};
function hmPage(t,b){for(const c of controls)c.isConnected=false;controls=[];screen=b;bubble=node();bubble.after=()=>{};bubble.querySelectorAll=()=>Array.from(b.matchAll(/<p>(.*?)<\/p>/g),x=>({textContent:x[1]})).filter(p=>!p.textContent.startsWith('おはなし'))}
const app={querySelector(sel){
 if(sel==='.friendBubble620')return bubble;
 if(sel==='[data-friend-back954]')return controls.find(c=>c.dataset.friendBack954);
 if(sel.startsWith('button[onclick='))return screen.includes(sel.slice(7,-1))?node():null;
 return null;
}};
function hmFriendClub(){origin='club'}
function friendshipBook510(){origin='book'}
function friendOutingView549(){}
function hmKingdomAction(a,f){events.push(f);commits++;return true}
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
let hmFriendRun=null;
function hmFriendStory(f){const n=hmState();if(!Object.hasOwn(HMFriendScenes,f)||!HMLife.available(n,f)||!(n.life.bonds[f]>=4)||n.kingdom.events.includes(f))return;hmFriendRun={owner:s,f,choice:null,step913:0,end913:0};hmFriendStoryRender()}
function hmFriendStoryRender(){const r=hmFriendRun;if(!r||r.owner!==s)return;const d=HMFriendScenes[r.f],long=HMFriendLong913[r.f];
if(long&&r.choice===null&&r.step913<long.length){
 const cast=['ribbon',r.f+'Casual'];
 hmPage(d[0],hmScene(['flare','luna'].includes(r.f)?'room':'garden',cast)+`<div class="friendBubble620">${long[r.step913].map(x=>`<p>${x}</p>`).join('')}</div><p>おはなし ${r.step913+1} / ${long.length+4}</p><button onclick="hmFriendAdvance913()">つぎへ</button><button onclick="hmFriendRun=null;hmFriendClub()">もどる</button>`);return;
}
if(long&&r.choice!==null&&r.end913<HMFriendEnd913[r.f].length){
 const lines=r.end913===0?['リボン：'+d[2+r.choice]+'！',HMFriendReplies912[r.f][r.choice],...HMFriendEnd913[r.f][0]]:HMFriendEnd913[r.f][r.end913];
 hmPage(d[0],`<div class="hmCG259"><img src="assets/${HMFriendCG[r.f][0]}" alt="${HMFriendCG[r.f][1]}"></div><div class="friendBubble620">${lines.map(x=>`<p>${x}</p>`).join('')}</div><p>おはなし ${long.length+2+r.end913} / ${long.length+4}</p><button onclick="hmFriendAdvance913()">つぎへ</button><button onclick="hmFriendRun=null;hmFriendClub()">もどる</button>`);return;
}
if(long&&r.choice!==null){
 hmPage(d[0],`<div class="hmCG259"><img src="assets/${HMFriendCG[r.f][0]}" alt="${HMFriendCG[r.f][1]}"></div><div class="friendBubble620"><p>リボン：きょうの 思い出、ずっと わすれないよ。</p></div><p>おはなし 8 / 8</p><button onclick="hmFriendCommit()">おはなしを おえる</button><button onclick="hmFriendRun=null;hmFriendClub()">もどる</button>`);return;
}
hmPage(d[0],(Object.hasOwn(HMFriendCG,r.f)&&r.choice!==null?`<div class="hmCG259"><img src="assets/${HMFriendCG[r.f][0]}" alt="${HMFriendCG[r.f][1]}"></div>`:hmScene(({aqua:'room',flare:'room',flora:'garden',luna:'room',stella:'garden'})[r.f],[r.choice===null?'ribbon':'ribbonExpr:casual:joy',({aqua:'aquaCasual',flare:'flareCasual',flora:'floraCasual',luna:'lunaCasual',stella:'stellaCasual'})[r.f]||r.f]))+(r.choice===null?`<div class="friendBubble620"><p>${d[1]}</p></div>${long?'<p>おはなし 5 / 8</p>':''}<button onclick="hmFriendPick(0)">${d[2]}</button><button onclick="hmFriendPick(1)">${d[3]}</button>`:`<div class="friendBubble620"><p>リボン：${d[2+r.choice]}！</p><p>${HMFriendReplies912[r.f]?.[r.choice]||d[4]}</p></div><button onclick="hmFriendCommit()">おはなしを おえる</button>`)+ '<button onclick="hmFriendRun=null;hmFriendClub()">もどる</button>')}
function hmFriendAdvance913(){const r=hmFriendRun;if(!r||r.owner!==s||!HMFriendLong913[r.f]||!app.querySelector('button[onclick="hmFriendAdvance913()"]'))return;if(r.choice===null)r.step913++;else r.end913++;hmFriendStoryRender()}
function hmFriendPick(i){if(hmFriendRun?.owner!==s||hmFriendRun.choice!==null||![0,1].includes(i)||(HMFriendLong913[hmFriendRun.f]&&hmFriendRun.step913<HMFriendLong913[hmFriendRun.f].length))return;hmFriendRun.choice=i;hmFriendStoryRender()}
function hmFriendCommit(){const r=hmFriendRun;if(!r||r.owner!==s||r.choice===null||!app.querySelector('button[onclick="hmFriendCommit()"]'))return;const n=hmState();if(!HMLife.available(n,r.f)||!(n.life.bonds[r.f]>=4)||n.kingdom.events.includes(r.f))return;if(hmKingdomAction('event',r.f)!==true)return false;hmFriendRun=null;return true}

/* dev954: read current dialogue and revisit previous pages without changing rewards. */
let hmFriendSpoke954=null;
function hmFriendBack954(){
 const r=hmFriendRun;
 if(!r||r.owner!==s||!app.querySelector('[data-friend-back954]'))return;
 if(r.choice===null){
  if(r.step913<=0)return;
  r.step913--;
 }else if(r.end913>0)r.end913--;
 else{
  r.choice=null;
  r.end913=0;
  r.step913=HMFriendLong913[r.f].length;
 }
 hmFriendStoryRender();
}
function hmFriendRead954(){
 const r=hmFriendRun;
 if(!r||r.owner!==s)return;
 const bubble=app.querySelector('.friendBubble620');
 if(bubble){const text=Array.from(bubble.querySelectorAll('p'),p=>p.textContent).join('。');if(text){speak(text);hmFriendSpoke954=bubble}}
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

/* dev914: completed outings can be replayed without rewards, progress or gallery writes. */
(()=>{
 const club=hmFriendClub,book=friendshipBook510,view=friendOutingView549,commit=hmFriendCommit,render=hmFriendStoryRender;
 const ready=f=>Object.hasOwn(HMFriendScenes,f)&&HMLife.available(hmState(),f)&&hmState().kingdom.events.includes(f);
 window.friendReplay914=function(f,origin='club'){
  if(!ready(f))return;
  hmFriendRun={owner:s,f,choice:null,step913:0,end913:0,replay914:true,origin914:origin==='book'?'book':'club'};
  hmFriendStoryRender();
 };
 function leave(r){hmFriendRun=null;if(r.origin914==='book')friendshipBook510(r.f);else hmFriendClub()}
 hmFriendCommit=function(){
  const r=hmFriendRun;
  if(!r?.replay914)return commit.apply(this,arguments);
  if(r.owner!==s||!ready(r.f)||r.choice===null||!app.querySelector('button[onclick="hmFriendCommit()"]'))return;
  leave(r);return true;
 };
 hmFriendStoryRender=function(){
  const ret=render.apply(this,arguments),r=hmFriendRun;
  if(!r?.replay914||r.owner!==s)return ret;
  const back=app.querySelector('button[onclick="hmFriendRun=null;hmFriendClub()"]');
  if(back){back.removeAttribute('onclick');back.onclick=()=>{if(hmFriendRun===r&&r.owner===s)leave(r)}}
  const finish=app.querySelector('button[onclick="hmFriendCommit()"]');if(finish)finish.textContent='おもいでを とじる';
  const note=document.createElement('p');note.className='replay914';note.textContent='おもいでを もういちど';app.querySelector('.friendBubble620')?.before(note);
  return ret;
 };
 function add(target,f,origin){
  if(!target||!ready(f)||target.querySelector('[data-replay914]'))return;
  const b=document.createElement('button');b.type='button';b.dataset.replay914=f;b.textContent='おでかけの おはなしを もういちど';
  b.onclick=()=>friendReplay914(f,origin);target.append(b);
 }
 hmFriendClub=function(){
  const ret=club.apply(this,arguments),body=app.querySelector('.friends734'),detail=body?.querySelector('.friendDetail734');
  if(!detail)return ret;
  const refresh=()=>{detail.querySelector('[data-replay914]')?.remove();const f=body.querySelector('[data-friend734][aria-pressed="true"]')?.dataset.friend734;add(detail,f,'club')};
  for(const b of body.querySelectorAll('[data-friend734]'))b.addEventListener('click',refresh);
  refresh();return ret;
 };
 friendshipBook510=function(f){const ret=book.apply(this,arguments);add(app.querySelector('.hmPanel'),f,'book');return ret};
 friendOutingView549=function(f){const ret=view.apply(this,arguments);add(app.querySelector('.hmPanel'),f,'book');return ret};
})();

let paths=0,backs=0,reads=0;
for(const f of ['aqua','flare','flora','luna','stella'])for(const replay of [false,true]){
 s={};events=replay?[f]:[];const before=commits;
 if(replay)friendReplay914(f,'book');else hmFriendStory(f);
 assert(!app.querySelector('[data-friend-back954]'));
 hmFriendRead954();assert(spoke.at(-1).includes('リボン'));reads++;
 for(let i=0;i<4;i++)hmFriendAdvance913();
 assert.equal(hmFriendRun.step913,4);
 hmFriendBack954();backs++;assert.equal(hmFriendRun.step913,3);
 hmFriendAdvance913();hmFriendPick(0);
 hmFriendBack954();backs++;assert.equal(hmFriendRun.choice,null);
 hmFriendPick(1);assert.equal(hmFriendRun.end913,0);
 hmFriendRead954();assert(spoke.at(-1).includes(HMFriendReplies912[f][1]));reads++;
 hmFriendAdvance913();hmFriendAdvance913();assert.equal(hmFriendRun.end913,2);
 hmFriendBack954();backs++;assert.equal(hmFriendRun.end913,1);
 hmFriendAdvance913();assert.equal(hmFriendCommit(),true);
 assert.equal(commits,before+(replay?0:1));assert.equal(hmFriendRun,null);
 if(replay)assert.equal(origin,'book');paths++;
}
console.log(JSON.stringify({paths,backs,reads,commits,stops}));
