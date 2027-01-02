/* Free study: independent grade selection, explicit arithmetic levels, existing rewards. */
const HMStudy507={levels:['やさしい','ふつう','むずかしい','おまかせ'],keys:['add','sub'],level(v){return Number.isInteger(v)&&v>=0&&v<=3?v:1},math(k,l,rand){let a,b;if(k==='add'){if(l===0){a=rand(1,9);b=rand(1,10-a)}else if(l===1){a=rand(6,9);b=rand(11-a,9)}else{a=rand(12,89);b=rand(10,99-a)}}else{if(l===0){a=rand(2,10);b=rand(1,a-1)}else if(l===1){a=rand(11,18);b=rand(a-9,9)}else{a=rand(21,99);b=rand(11,a-1)}}const c=k==='add'?a+b:a-b;return {a,b,c,text:`${a} ${k==='add'?'＋':'－'} ${b} = ?`}}};
if(typeof module!=='undefined')module.exports=HMStudy507;
if(typeof hmPractice295!=='undefined'){
function studyPrefs507(){const p=s.study507||{};return {grade:/^[1-6]$/.test(p.grade)?p.grade:(/^[1-6]$/.test(s.grade)?s.grade:'1'),subject:p.subject==='language'?'language':'math',level:HMStudy507.level(p.level),count:[5,10,20].includes(p.count)?p.count:5}}
function studySet507(k,v){const p=studyPrefs507();if(k==='grade'&&/^[1-6]$/.test(v))p.grade=v;if(k==='subject'&&['math','language'].includes(v))p.subject=v;if(k==='count'&&[5,10,20].includes(Number(v)))p.count=Number(v);if(k==='level')p.level=HMStudy507.level(Number(v));s.study507=p;save();hmPractice295()}
function studyKeys507(p){return [...new Set([...gradeKeys45(p.grade),...(p.subject==='math'&&p.grade==='1'?['add','sub']:[])])].filter(k=>units[k]&&schoolGroup416(`start('${k}')`)===p.subject)}
const question507=question;question=function(k){const p=studyPrefs507();if(session?.free507&&session.k===k&&HMStudy507.keys.includes(k)){const q=HMStudy507.math(k,p.level===3?(typeof HMStudy1425==="undefined"?studyAdaptive509(k).level:HMStudy1425.adaptive(k,studyAdaptive509(k).level)):p.level,r);return make(q.text,q.c,[q.c+1,Math.max(0,q.c-1),q.c+2],'','10の まとまりを つかって かんがえよう。')}return question507(k)};
function studyAdaptive509(k){const v=s.studyAdaptive509?.[k]||{};return {level:Number.isInteger(v.level)&&v.level>=0&&v.level<=2?v.level:1,run:Number.isInteger(v.run)&&v.run>=0&&v.run<3?v.run:0,miss:Number.isInteger(v.miss)&&v.miss>=0&&v.miss<2?v.miss:0}}
const answer509=answer;answer=function(i){const z=session,was=z?.locked;answer509(i);if(!z||was||!z.locked||!z.free507||z.preview||studyPrefs507().level!==3||!HMStudy507.keys.includes(z.k))return;const a=studyAdaptive509(z.k);if(z.miss){a.run=0;a.miss++;if(a.miss>=2){a.level=Math.max(0,a.level-1);a.miss=0}}else{a.miss=0;a.run++;if(a.run>=3){a.level=Math.min(2,a.level+1);a.run=0}}s.studyAdaptive509={...s.studyAdaptive509,[z.k]:a};save()};
function studyStart507(k){if(!studyKeys507(studyPrefs507()).includes(k))return;start(k);if(!session||session.k!==k)return;session.free507=true;session.count610=studyPrefs507().count;session.school394={owner:s,before:hmWallet295().jewels};if(HMStudy507.keys.includes(k)){session.q=question(k);session.seen=[practiceKey430(session.q)]}renderQ()}
hmPractice295=function(){const p=studyPrefs507();hmPage('すきな べんきょう',hmWalletCard295().replace('<button onclick="hmPractice295()">魔法の れんしゅうで あつめる</button>','')+`<p>すきな 学年と べんきょうを えらぼう。</p><label>なんもん やる？ <select id="studyCount610" onchange="studySet507('count',this.value)">${[5,10,20].map(n=>`<option value="${n}" ${n===p.count?'selected':''}>${n}もん</option>`).join('')}</select></label><p>ぜんぶ できたら 💎 ${p.count*10+20}こ！</p><label>学年 <select id="studyGrade507" onchange="studySet507('grade',this.value)">${['1','2','3','4','5','6'].map(g=>`<option value="${g}" ${g===p.grade?'selected':''}>小学${g}年</option>`).join('')}</select></label><div class="school394"><button aria-pressed="${p.subject==='math'}" onclick="studySet507('subject','math')">さんすう</button><button aria-pressed="${p.subject==='language'}" onclick="studySet507('subject','language')">こくご</button></div>${p.subject==='math'&&p.grade==='1'?`<label>たしざん・ひきざんの むずかしさ <select id="studyLevel507" onchange="studySet507('level',this.value)">${HMStudy507.levels.map((n,i)=>`<option value="${i}" ${i===p.level?'selected':''}>${n}</option>`).join('')}</select></label><p>おまかせは 3かい つづけて せいかいすると むずかしくなるよ。たしざんと ひきざんは べつべつに れんしゅうするよ。</p>`:''}<div class="school394">${studyKeys507(p).map(k=>`<button onclick="studyStart507('${k}')">${units[k][1]}</button>`).join('')}</div><button onclick="bookMenu78()">教科書から えらぶ</button><button onclick="libraryStart55(studyPrefs507().grade)">漢字の 練習</button><button class="secondary" onclick="home()">ホームへ</button>`)};
}

// dev510: character-specific sequential friendship stories; legacy rewards remain intact.
const friendship510={
 aqua:[['泉の 小さな 音','水の 音楽会で、わたしの 音が 小さすぎるかな。','そばで 聞くよ','いっしょに 歌おう','小さな 音も 大切なんだね。'],['ふたりの 音楽会','きょうは わたしから 曲を えらんでも いい？','もちろん！','どんな 曲かな？','自分の 好きな 音を 伝えられたよ。ありがとう。']],
 flare:[['消えた ランタン','練習したのに 火が 消えちゃった。くやしいな。','少し 休もう','いっしょに やり直そう','失敗しても また 試せるね！'],['あたたかい 光','きょうは 小さな 火を じっくり 育てたいんだ。','見守るね','風を ふせぐね','強い 光だけが 魔法じゃないんだね。']],
 flora:[['小さな 芽','この 芽だけ まだ 花が さいていないの。','ゆっくり 待とう','葉っぱを 見てみよう','その子の 速さで 育てば いいね。'],['花の お手紙','みんなに 元気を とどけたいな。','花を えらぼう','手紙を かこう','気持ちを とどけるって すてきね。']],
 luna:[['月夜の おしゃべり','みんなと いると 楽しいけど、何を 話そうか 迷うの。','となりに 座るね','星を 見よう','静かな 時間も うれしいな。'],['夢の ノート','わたしの 夢を 聞いてくれる？','聞きたいな','わたしの 夢も 話すね','話せて よかった。ふたりの ひみつね。']],
 stella:[['星の 地図','遠い 星まで 行きたいけど、道が わからないの。','地図を かこう','近くの 星から 見よう','小さな 一歩から 始めよう！'],['わたしの 星','みんなと ちがう 光でも いいのかな？','その 光が 好き','いっしょに 光ろう','わたしだけの 光を 大切に するね。']]
};
function friendshipRead510(raw){return Object.fromEntries(Object.keys(friendship510).map(f=>[f,Array.isArray(raw?.[f])?raw[f].slice(0,friendship510[f].length).filter(x=>x===0||x===1):[]]))}
let friendshipRun510=null;
function friendshipOpen510(f){const n=hmState();if(!Object.hasOwn(friendship510,f)||!HMLife.available(n,f))return;const i=friendshipRead510(n.friendship510)[f].length;if(i>=friendship510[f].length)return friendshipBook510(f);friendshipRun510={owner:s,f,i,choice:null};friendshipRender510()}
function friendshipRender510(){const r=friendshipRun510;if(!r||r.owner!==s)return;const d=friendship510[r.f][r.i];hmPage(d[0],hmScene('room',['ribbon',(r.i===0&&['aqua','flare'].includes(r.f)?r.f+(r.choice===null?'CasualWorried':'CasualJoy'):hmFriendReaction(r.f,'talk'))])+`<p>${HMKingdomData.friends[r.f].name}：${d[1]}</p>`+(r.choice===null?`<button onclick="friendshipPick510(0)">${d[2]}</button><button onclick="friendshipPick510(1)">${d[3]}</button>`:`<p>リボン：${d[2+r.choice]}</p><p>${HMKingdomData.friends[r.f].name}：${d[4]}</p><button onclick="friendshipFinish510()">思い出に のこす</button>`)+`<button onclick="friendshipRun510=null;hmFriendClub()">もどる</button>`)}
function friendshipPick510(i){const r=friendshipRun510;if(!r||r.owner!==s||r.choice!==null||![0,1].includes(i))return;r.choice=i;friendshipRender510()}
// Two authored friendship episodes per partner. Replays never reach this award.
const favoriteReply1472={aqua:[0,0],flare:[1,0],flora:[0,1],luna:[0,0],stella:[1,0]};
function friendshipFinish510(){const r=friendshipRun510;if(!r||r.owner!==s||r.choice===null)return;const n=hmState(),p=friendshipRead510(n.friendship510);if(!HMLife.available(n,r.f)||p[r.f].length!==r.i)return;p[r.f].push(r.choice);n.friendship510=p;n.life.bonds[r.f]=Math.min(HMLife.bondMax,n.life.bonds[r.f]+Number(favoriteReply1472[r.f][r.i]===r.choice));if(!hmCommit865(n))return false;friendshipRun510=null;friendshipBook510(r.f);return true}
function friendshipBook510(f){const n=hmState();if(!Object.hasOwn(friendship510,f)||!HMLife.available(n,f))return;const p=friendshipRead510(n.friendship510)[f];hmPage('ふたりの 思い出',p.map((c,i)=>`<h3>${friendship510[f][i][0]}</h3><p>${friendship510[f][i][2+c]}</p><p>${friendship510[f][i][4]}</p>`).join('')+(p.length<friendship510[f].length?`<button onclick="friendshipOpen510('${f}')">つぎの おはなし</button>`:'<p>ふたりの 思い出が ふえたね。</p>')+'<button onclick="hmFriendClub()">おともだちへ</button>')}
const club510=hmFriendClub;hmFriendClub=function(){club510();const n=hmState();for(const [f,d] of Object.entries(friendship510)){if(!HMLife.available(n,f))continue;const b=app.querySelector(`button[onclick="hmKingdomAction('talk','${f}')"]`);if(b){b.setAttribute('onclick',`friendshipOpen510('${f}')`);b.textContent=friendshipRead510(n.friendship510)[f].length<d.length?'ふたりの おはなし':'ふたりの 思い出'}}};

// dev512: gentle pet care, no real-time penalties or required purchases.
const care512Actions={feed:['ごはん','mityHappy','おいしい！ おなか いっぱい。','hunger'],wash:['おふろ','mityWink','さっぱり したよ！','clean'],play:['あそぶ','mityExcited','いっしょに あそぶと たのしいね！','joy'],sleep:['ねんね','mitySleep','すやすや……','energy']};
function careRead512(raw){const out={last:Object.hasOwn(care512Actions,raw?.last)?raw.last:null,total:0,counts:{}};for(const k of Object.keys(care512Actions)){const v=raw?.counts?.[k];out.counts[k]=Number.isSafeInteger(v)?Math.max(0,Math.min(9999,v)):0;out.total+=out.counts[k]}return out}
function careAct512(k){if(!Object.hasOwn(care512Actions,k)||!app.querySelector('.care512'))return;const c=careRead512(s.care512);c.counts[k]=Math.min(9999,c.counts[k]+1);c.last=k;s.care512=c;save();hmMityLife()}
const mityLegacy512=hmMityLife;
hmMityLife=function(){const c=careRead512(s.care512),a=care512Actions[c.last],level=1+Math.floor(Math.sqrt(c.total));ui287Panel('ミティの おへや',ui287Stage([a?a[1]:'mityHappy'],a?a[2]:'おかえり！ いっしょに すごそうね。')+`<section class="journey330 care512"><h3>おせわ レベル ${level}</h3><p>おせわの 思い出 ${c.total} 回</p><div class="mity287Cards">${Object.entries(care512Actions).map(([k,d])=>`<button onclick="careAct512('${k}')"><img src="assets/mity-${({feed:'happy',wash:'wink',play:'excited',sleep:'sleep'})[k]}.webp" alt="" style="width:64px;height:64px;object-fit:contain"><span><strong>${d[0]}</strong><small>${c.counts[k]} 回</small></span></button>`).join('')}</div><p>おせわは いつでも むりょう。おやすみの 日も だいじょうぶ。</p></section><button onclick="hmMityAlbum()">思い出の 本</button><button onclick="hmPersonalRoom()">おへやへ</button>`)};
// Branch-specific replies preserve the original choices and saved episode indices.
const replies512={aqua:[['そばに いてくれると、ちいさな 音も きこえるね。','うん！ きみの 歌に 水の 音を あわせたいな。'],['ありがとう。きょうは ゆっくりした 曲に するね。','泉の 音を まねした 曲だよ。']],flare:[['うん。ひとやすみしたら、もういちど やってみる！','ありがとう！ こんどは 風の 向きも 見よう。'],['見ていてね。小さな 火も きれいでしょ？','助かる！ これなら 火を 守れそう。']],flora:[['そうね。あわてずに お水を あげよう。','葉っぱは 元気ね。根っこも そだっているのかな。'],['やさしい 色の 花を えらびたいな。','ありがとうって 書いたら、よろこんでくれるかな。']],luna:[['……となりに いてくれるだけで ほっとするよ。','あの 星、ふたりで 名前を つけたいな。'],['月の 上から 王国を 見るのが わたしの 夢なの。','きみの 夢も 聞きたい。ノートに ならべて 書こう。']],stella:[['地図に 目印を つけよう！ これなら 迷わないね。','近くにも まだ 知らない 星が あるかも！'],['ありがとう！ わたしの 色を 好きに なれそう。','ふたりの 光を ならべると、もっと きれいだね。']]};
const friendRender512=friendshipRender510;
friendshipRender510=function(){friendRender512();const r=friendshipRun510;if(!r||r.owner!==s||r.choice===null)return;const b=app.querySelector('button[onclick="friendshipFinish510()"]');if(b)b.insertAdjacentHTML('beforebegin',`<p class="friendReply512">${HMKingdomData.friends[r.f].name}：${replies512[r.f][r.i][r.choice]}</p>`)};

// dev513: care needs change only through play, not absence. Balanced care earns growth.
const careNeed513={feed:'おなか',wash:'きれい',play:'ごきげん',sleep:'げんき'};
function careState513(raw){return Object.fromEntries(Object.keys(careNeed513).map(k=>[k,Number.isFinite(raw?.[k])?Math.max(0,Math.min(100,Math.round(raw[k]))):60]))}
const careOld513=careAct512;
function mityBond1413(owner){return Number.isSafeInteger(owner.mityBond1413)&&owner.mityBond1413>=0?owner.mityBond1413:0}
function skyReward1413(owner,score){
 if(!Number.isInteger(score)||score<0||score>30)return null;
 const tier=score===30?6:Math.max(0,Math.ceil(score/5)-1);
 const joy=Math.min(100-careState513(owner.careNeed513).play,[5,10,15,20,30,40,50][tier]);
 const bond=[1,2,3,4,5,6,10][tier];
 return {joy,bond,total:Math.min(Number.MAX_SAFE_INTEGER,mityBond1413(owner)+bond)};
}
careAct512=function(k,round){
 if(!Object.hasOwn(careNeed513,k)||!app.querySelector('.care512'))return;
 const v=careState513(s.careNeed513);
 const reward=k==='play'&&round?skyReward1413(s,round.caught):null;
 if(reward){
  s.mityBond1413=reward.total;
  if(v.play===100){save();hmMityLife();return}
 }
 if(v[k]>=100){
  const msg='いまは もう だいじょうぶだよ。';
  app.querySelector('.careMessage513').textContent=msg;
  const p=app.querySelector('.mity287Dialogue p');if(p)p.textContent=msg;
  return;
 }
 for(const j of Object.keys(v))v[j]=j===k?Math.min(100,v[j]+(reward?reward.joy:40)):Math.max(20,v[j]-8);
 s.careNeed513=v;careOld513(k);
};
const careView513=hmMityLife;
hmMityLife=function(){careView513();const c=careRead512(s.care512),v=careState513(s.careNeed513),panel=app.querySelector('.care512');if(!panel)return;panel.querySelector('h3').textContent=`おせわ レベル ${1+Math.floor(Math.sqrt(4*Math.min(...Object.values(c.counts))))}`;panel.querySelector('h3').insertAdjacentHTML('afterend',`<div class="careNeeds513">${Object.entries(careNeed513).map(([k,n])=>`<div><label>${n} <meter min="0" max="100" value="${v[k]}">${v[k]}</meter> ${v[k]}%</label></div>`).join('')}</div><p class="careMessage513" aria-live="polite">いろいろな おせわを してみよう。</p>`)};
// Remember the actual selected reply, including in previously saved memories.
const book513=friendshipBook510;
friendshipBook510=function(f){book513(f);if(!Object.hasOwn(friendship510,f)||!HMLife.available(hmState(),f))return;const p=friendshipRead510(hmState().friendship510)[f];const headings=app.querySelectorAll('h3');p.forEach((c,i)=>{const h=[...headings].find(e=>e.textContent.replace(/\s/g,'')===friendship510[f][i][0].replace(/\s/g,''));if(h?.nextElementSibling?.nextElementSibling)h.nextElementSibling.nextElementSibling.insertAdjacentHTML('beforebegin',`<p>${HMKingdomData.friends[f].name}：${replies512[f][i][c]}</p>`)})};

// dev514: third episode and scene progression; existing episode indices remain stable.
const extra514={
 aqua:[['泉の コンサート','みんなの 前で 曲を ひく日だよ。手が ふるえちゃう。','いっしょに 深呼吸','最初の 音を 聞かせて','わたしの 音が みんなに とどいたよ。'],['ゆっくり 息を すうと 落ち着くね。','この 音から 始めるね。']],
 flare:[['光の 道しるべ','暗い 道で 小さな 子が 迷っているよ。','足もとを 照らそう','声を かけよう','小さな 火で だれかを 助けられたね。'],['まぶしくない 光に するね！','こっちだよ！ ゆっくり おいで。']],
 flora:[['花の お返事','お手紙の お返事が 来たの。花が 元気を くれたって！','いっしょに 読もう','お返事を 書こう','気持ちが 花みたいに 広がったね。'],['この 言葉、ずっと 覚えていたいな。','今度は ありがとうの 花を 描こう。']],
 luna:[['月の 約束','夢の ノートを ひらいたら、きみの ことを 思い出したよ。','また 夢を 書こう','月を 見に 行こう','ひとりの 夢が ふたりの 思い出に なったね。'],['新しい ページを いっしょに 作ろう。','月が きれいな 場所を 知っているよ。']],
 stella:[['星の おくりもの','星の 地図が できたよ。みんなにも 見せたいな。','広場で 見せよう','星の 名前を 書こう','わたしの 好きな 星を みんなと 分け合えたよ。'],['みんなの 好きな 星も 聞きたいな。','名前が あると 覚えやすいね！']]
};
for(const [f,[episode,replies]] of Object.entries(extra514)){friendship510[f].push(episode);replies512[f].push(replies)}
const scenes514={aqua:['泉の 水面が きらきら 光っている。','水の 音に あわせて 小さな メロディーが 流れる。','広場に 仲間が 集まり、静かに 耳を すませる。'],flare:['ランタンの 光が ふっと 消えた。','風が やみ、小さな 火が ゆれている。','夕暮れの 道から 小さな 声が 聞こえる。'],flora:['花壇に 小さな 緑の 芽が 見える。','机に 花と 便せんが ならんでいる。','花壇の そばに お返事が 届いた。'],luna:['窓から 月の 光が さしこむ。','ルーナが 大切そうに ノートを ひらく。','ノートの ページに 月の 絵が 描いてある。'],stella:['星の 地図には まだ 空白が ある。','ステラの 手のひらに 小さな 光が ともる。','できあがった 地図に 星が いっぱい 並んでいる。']};
const render514=friendshipRender510;
friendshipRender510=function(){render514();const r=friendshipRun510;if(!r||r.owner!==s)return;const first=app.querySelector('button[onclick="friendshipPick510(0)"]');if(first)first.insertAdjacentHTML('beforebegin',`<p class="friendScene514">${scenes514[r.f][r.i]}</p>`)};

// dev516: map encounters use the same story progression as the friendship club.
const kingdom516=hmKingdomAction;
hmKingdomAction=function(a,b,c){if(a==='talk'&&Object.hasOwn(friendship510,b))return friendshipOpen510(b);return kingdom516(a,b,c)};
const map516=hmMapVisit;
hmMapVisit=function(id){map516(id);if(!HMMap.find(id))return;for(const b of app.querySelectorAll('button[onclick^="hmVisitMeet("]')){const m=b.getAttribute('onclick').match(/^hmVisitMeet\('([^']+)','([^']+)'\)$/);if(m&&Object.hasOwn(friendship510,m[2]))b.closest('.hmRoutine')?.remove()}for(const b of app.querySelectorAll('button[onclick^="hmRoutineTalk("]'))b.textContent='ふたりの おはなし'};
hmVisitMeet=function(id,f){if(HMRoutine.at(hmState(),id).includes(f))friendshipOpen510(f)};
// Preserve the previously earned care level while keeping balanced growth.
const careView516=hmMityLife;
hmMityLife=function(){careView516();const c=careRead512(s.care512),balanced=1+Math.floor(Math.sqrt(4*Math.min(...Object.values(c.counts)))),old=Number.isSafeInteger(s.careLevel516)?Math.max(1,Math.min(200,s.careLevel516)):1;const level=Math.max(old,balanced);if(level!==s.careLevel516){s.careLevel516=level;save()}const h=app.querySelector('.care512 h3');if(h)h.textContent=`おせわ レベル ${level}`};
// dev518: one care screen, no daily checklist or shop-gated basic care.
function careLevel518(){const c=careRead512(s.care512);return Math.max(Math.min(200,1+Math.floor(mityBond1413(s)/20)),1+Math.floor(Math.sqrt(4*Math.min(...Object.values(c.counts)))),Number.isSafeInteger(s.careLevel516)?Math.max(1,Math.min(200,s.careLevel516)):1,HMMity333.level(s.hmMityTreat330))}
const careScreen518=hmMityLife;
hmMityLife=function(){careScreen518();const panel=app.querySelector('.care512');if(!panel)return;const level=careLevel518();if(s.careLevel516!==level){s.careLevel516=level;save()}panel.querySelector('h3').textContent=`おせわ レベル ${level}`;const owned=HMCatalog349.read(s.hmCatalog349).owned;const desc={feed:'おなかが すいたら',wash:'きれいに しよう',play:owned.includes('pettoy')?'おもちゃで あそぼう':'いっしょに あそぼう',sleep:owned.includes('petbed')?'ベッドで おやすみ':'ゆっくり おやすみ'};for(const [k,t] of Object.entries(desc)){const b=panel.querySelector(`button[onclick="careAct512('${k}')"] small`);if(b)b.textContent=t}panel.insertAdjacentHTML('beforeend',`<p>${level>=3?'ぼうけんでも ミティが おてつだい！':'おせわ レベル3で ぼうけんも おてつだい！'}</p><button onclick="careTalk518()">ミティに はなしかける</button>`)};
function careTalk518(){if(!app.querySelector('.care512'))return;const n=HMMityLife.act(hmState(),'talk');if(n)hmSave(n);const p=app.querySelector('.mity287Dialogue p');if(p)p.textContent='いっしょに いてくれて ありがとう！'}
// Purchased toys and beds remain owned; purchase completion returns to care.
pet351Start=function(id){if(!['petbed','pettoy'].includes(id)||!HMCatalog349.read(s.hmCatalog349).owned.includes(id))return;hmMityLife();careAct512(id==='petbed'?'sleep':'play')};
const homeCare518=home;home=function(){homeCare518();const b=app.querySelector('.choices301 button[onclick="hmMityLife()"]');if(b){const h=b.querySelector('strong');if(h)h.textContent='ミティの おせわ';const d=b.querySelector('small');if(d)d.textContent='ごはん・おふろ・あそぶ・ねんね'}};

// dev531: connected episodes; preserve prior indices and saved choices.
const extra531={"aqua": [["雨の日の 合奏", "雨で 音楽会が できなくなったの。どうしよう？", "雨の 音を 聞こう", "屋根の 下で ひこう", "雨の日にも 音楽は あるんだね。", "ぽつぽつ、すてきな リズム！", "みんなも ここなら ぬれないね。", "泉に 雨の 輪が 広がる。"], ["はじめての 作曲", "ふたりの 曲を 作りたいな。どんな 音から 始めよう？", "静かな 水の 音", "元気な 歌の 音", "ふたりだけの 曲が できたよ。", "そっと 始まる 曲に しよう。", "楽しい 曲に なりそう！", "アクアが 白い 楽譜を ひらく。"]], "flare": [["火の おまつり", "おまつりの 火を 任されたよ。でも ちょっと 心配。", "一緒に 準備しよう", "小さな 火から 始めよう", "みんなが 安心して 楽しめたね。", "道具を 確かめよう！", "少しずつ 明るく するね。", "広場に ランタンが 並ぶ。"], ["ありがとうの 灯り", "前に 助けた 子が お礼に 来たよ！", "お話を 聞こう", "灯りを プレゼントしよう", "誰かを 笑顔に する 火が 好きだな。", "元気そうで よかった！", "小さな 灯りを 作るね。", "小さな 子が 手を 振っている。"]], "flora": [["風の 花壇", "強い 風で 花が 倒れそうなの。", "支えを 作ろう", "風の 弱い 場所へ 移そう", "花が また 元気に なったね。", "そっと 支えて あげよう。", "ここなら 安心ね。", "花びらが 風に ゆれる。"], ["みんなの 花束", "育てた 花を みんなに 贈りたいな。", "色を 組み合わせよう", "一人ずつ 好きな 花を 選ぼう", "花を 育てる 楽しさを 分けられたね。", "虹みたいな 花束に しよう。", "喜ぶ 顔が 楽しみね。", "花壇に 色とりどりの 花が 咲く。"]], "luna": [["月の ない 夜", "雲で 月が 見えないね。少し さみしいな。", "ノートを 読もう", "雲の 形を 見よう", "月が 見えなくても 楽しい 夜だね。", "前の 思い出を 読もう。", "あの 雲、うさぎみたい。", "窓の 外に 雲が 広がる。"], ["夢の 展覧会", "夢の 絵を みんなに 見せたいけど、はずかしいな。", "一緒に 飾ろう", "最初に わたしに 見せて", "夢を 話すのが 少し 楽しく なったよ。", "となりに いてね。", "きみに なら 見せられるよ。", "ルーナが 絵を 大切に 持っている。"]], "stella": [["迷子の 星", "地図に ない 光を 見つけたよ！", "近くで 見よう", "地図に 印を つけよう", "知らない 光を 見つけるのは 楽しいね。", "ゆっくり 近づこう！", "新しい 目印に なるね。", "空に 小さな 光が またたく。"], ["星空の 案内人", "みんなを 星空へ 案内したいな。", "やさしい 道を 選ぼう", "星の お話を しよう", "みんなと 見る 星空が いちばん 好き！", "迷わない 道を 探そう。", "星の 名前を 教えるね。", "仲間が 星の 地図を 囲む。"]]};
for(const [f,episodes] of Object.entries(extra531))for(const e of episodes){friendship510[f].push(e.slice(0,5));replies512[f].push(e.slice(5,7));scenes514[f].push(e[7])}

// dev537: first friendship episode uses worried casual pose, then relief.
HMArt254.aquaCasualWorried=["assets/ch-aqua-casual-worried.webp","アクア"];HMArt254.flareCasualWorried=["assets/ch-flare-casual-worried.webp","フレア"];

// dev538: CGs are tied to matching episode, not generic conversations.
const friendCG538={aqua:{i:1,alt:"リボンとアクアの水の音楽会"},flare:{i:1,alt:"リボンとフレアの星のランタン"},flora:{i:4,alt:"リボンとフローラの花かざり"},luna:{i:1,alt:'リボンとルーナの夢のノート'},stella:{i:0,alt:'リボンとステラの星の地図'}};
const render538=friendshipRender510;
friendshipRender510=function(){render538();const r=friendshipRun510;if(!r||r.owner!==s||r.choice===null)return;const c=friendCG538[r.f];if(!c||c.i!==r.i)return;const scene=app.querySelector('.hmScene,.hmScene254,.hmStage');if(scene)scene.outerHTML=`<div class="hmCG259"><img src="assets/cg-friend-${r.f}.webp" alt="${c.alt}"></div>`};

// dev540: replay completed memories without changing choices or rewards.
function friendshipReplay540(f,i){const n=hmState();if(!Object.hasOwn(friendship510,f)||!HMLife.available(n,f)||!Number.isInteger(i)||i<0||i>=friendshipRead510(n.friendship510)[f].length)return;friendshipRun510={owner:s,f,i,choice:null,replay:true};friendshipRender510()}
const finish540=friendshipFinish510;
friendshipFinish510=function(){const r=friendshipRun510;if(r?.replay&&r.owner===s&&r.choice!==null){friendshipRun510=null;return friendshipBook510(r.f)}return finish540()};
const book540=friendshipBook510;
friendshipBook510=function(f){book540(f);const n=hmState();if(!Object.hasOwn(friendship510,f)||!HMLife.available(n,f))return;const count=friendshipRead510(n.friendship510)[f].length;[...app.querySelectorAll('h3')].slice(0,count).forEach((h,i)=>h.insertAdjacentHTML('afterend',`<button onclick="friendshipReplay540('${f}',${i})">もういちど よむ</button>`))};
const render540=friendshipRender510;
friendshipRender510=function(){render540();const r=friendshipRun510;if(!r||r.owner!==s)return;if(r.replay){const b=app.querySelector('button[onclick="friendshipFinish510()"]');if(b)b.textContent='思い出の 本へ';const back=app.querySelector('button[onclick="friendshipRun510=null;hmFriendClub()"]');if(back)back.setAttribute('onclick',`friendshipRun510=null;friendshipBook510('${r.f}')`)} };

// dev545: memories are unlocked friendship episodes and their illustrations, not activity logs.
hmDiary=function(){const n=hmState(),p=friendshipRead510(n.friendship510);hmPage('おともだち アルバム',`<p>いっしょに すごした おはなしを もういちど たのしもう。</p><div class="choices301">${Object.keys(friendship510).filter(f=>HMLife.available(n,f)&&p[f].length).map(f=>hmChoice301(HMKingdomData.friends[f].name,`${p[f].length}この おはなし`,`friendshipBook510('${f}')`,p[f].length>friendCG538[f].i?`cg-friend-${f}.webp`:({aqua:'ch-aqua.webp',flare:'ch-flare-normal.webp',flora:'ch-flora-normal.webp',luna:'ch-luna.webp',stella:'ch-stella.webp'})[f])).join('')}</div>${Object.values(p).some(a=>a.length)?'':'<p>おともだちと おはなしすると、ここに のこるよ。</p>'}<button onclick="hmFriendClub()">おともだちに あう</button><button onclick="hmRoomMenu301()">もどる</button>`)};
friendshipBook510=function(f){const n=hmState();if(!Object.hasOwn(friendship510,f)||!HMLife.available(n,f))return;const p=friendshipRead510(n.friendship510)[f],cg=friendCG538[f];hmPage(HMKingdomData.friends[f].name+'との おはなし',`${p.length<friendship510[f].length?`<button onclick="friendshipOpen510('${f}')">つぎの おはなし</button>`:''}${p.map((c,i)=>`<section class="journey330"><h3>${friendship510[f][i][0]}</h3>${cg?.i===i?`<button class="cg545" onclick="friendCGView545('${f}')"><img src="assets/cg-friend-${f}.webp" alt="${cg.alt}">えを みる</button>`:''}<button onclick="friendshipReplay540('${f}',${i})">もういちど よむ</button></section>`).join('')}<button onclick="hmDiary()">アルバムへ</button><button onclick="hmFriendClub()">おともだちへ</button>`)};
function friendCGView545(f){const n=hmState(),c=friendCG538[f];if(!Object.hasOwn(friendCG538,f)||!HMLife.available(n,f)||friendshipRead510(n.friendship510)[f].length<=c.i)return;hmPage(c.alt,`<div class="hmCG259"><img src="assets/cg-friend-${f}.webp" alt="${c.alt}"></div><button onclick="friendshipBook510('${f}')">もどる</button>`)}
const roomMenu545=hmRoomMenu301;hmRoomMenu301=function(){roomMenu545();const b=app.querySelector('button[onclick="hmDiary()"]');if(b)b.remove()};
const friendClub545=hmFriendClub;hmFriendClub=function(){friendClub545();app.querySelector('.hmPanel')?.insertAdjacentHTML('beforeend','<button onclick="hmDiary()">おともだち アルバム</button>')};
const mity545=hmMityLife;hmMityLife=function(){mity545();app.querySelector('button[onclick="hmMityAlbum()"]')?.remove()};

// dev548: one album entry per friend, visible only after an event is completed.
const club548=hmFriendClub;hmFriendClub=function(){club548();const n=hmState(),p=friendshipRead510(n.friendship510);const album=app.querySelector('button[onclick="hmDiary()"]');if(album){if(!Object.keys(p).some(f=>HMLife.available(n,f)&&p[f].length))album.remove();else album.textContent='おともだち アルバム（え・おはなし）'}for(const f of Object.keys(friendship510)){const b=app.querySelector(`button[onclick="friendshipOpen510('${f}')"]`);if(b)b.textContent=p[f].length<friendship510[f].length?`つぎの おはなし（${p[f].length+1}／${friendship510[f].length}）`:'おはなしを もういちど'}};

// dev549: legacy special outings remain accessible in the same album.
function friendAlbumReady549(n,f,p){return HMLife.available(n,f)&&(p[f].length>0||n.kingdom.events.includes(f))}
const diary549=hmDiary;hmDiary=function(){diary549();const n=hmState(),p=friendshipRead510(n.friendship510),list=app.querySelector('.choices301');if(!list)return;for(const f of Object.keys(friendship510)){if(friendAlbumReady549(n,f,p)&&!p[f].length)list.insertAdjacentHTML('beforeend',hmChoice301(HMKingdomData.friends[f].name,'とくべつな おでかけ',`friendshipBook510('${f}')`, `cg-friend-${f}.webp`))}if(Object.keys(p).some(f=>friendAlbumReady549(n,f,p)))for(const e of app.querySelectorAll('.hmPanel p'))if(e.textContent.includes('ここに のこるよ'))e.remove()};
const book549=friendshipBook510;friendshipBook510=function(f){book549(f);const n=hmState();if(!Object.hasOwn(HMFriendScenes,f)||!HMLife.available(n,f)||!n.kingdom.events.includes(f))return;app.querySelector('.hmPanel')?.insertAdjacentHTML('afterbegin',`<section class="journey330"><h3>とくべつな おでかけ：${HMFriendScenes[f][0]}</h3><button class="cg545" onclick="friendOutingView549('${f}')"><img src="assets/${HMFriendCG[f][0]}" alt="${HMFriendCG[f][1]}">えを みる</button></section>`)};
function friendOutingView549(f){const n=hmState();if(!Object.hasOwn(HMFriendCG,f)||!HMLife.available(n,f)||!n.kingdom.events.includes(f))return;hmPage(HMFriendScenes[f][0],`<div class="hmCG259"><img src="assets/${HMFriendCG[f][0]}" alt="${HMFriendCG[f][1]}"></div><button onclick="friendshipBook510('${f}')">もどる</button>`)}
const club549=hmFriendClub;hmFriendClub=function(){club549();const n=hmState(),p=friendshipRead510(n.friendship510);if(Object.keys(p).some(f=>friendAlbumReady549(n,f,p))&&!app.querySelector('button[onclick="hmDiary()"]'))app.querySelector('.hmPanel')?.insertAdjacentHTML('beforeend','<button onclick="hmDiary()">おともだち アルバム（え・おはなし）</button>');for(const f of Object.keys(p)){const b=app.querySelector(`button[onclick="hmFriendStory('${f}')"]`);if(b&&n.kingdom.events.includes(f)){b.disabled=false;b.textContent='おでかけの えを みる';b.setAttribute('onclick',`friendOutingView549('${f}')`)}}};

// dev550: one illustration per friend; preserve both event records.
const book550=friendshipBook510;friendshipBook510=function(f){book550(f);const n=hmState(),p=friendshipRead510(n.friendship510);if(!Object.hasOwn(friendCG538,f)||!HMLife.available(n,f))return;if(p[f].length>friendCG538[f].i&&n.kingdom.events.includes(f)){const b=app.querySelector(`button[onclick="friendOutingView549('${f}')"]`);if(b){b.remove();const section=app.querySelector('.hmPanel section');section?.insertAdjacentHTML('beforeend','<p>おでかけの えは 下の おはなしで みられるよ。</p>')}}};

// dev551: separate friend room layouts, shared owned furniture, no changes to Ribbon's room.
function friendRoomRead551(f){if(!Object.hasOwn(friendship510,f))return [];const ids=new Set(roomCatalog499().map(d=>d.id));const a=s.friendRooms551?.[f];return Array.isArray(a)?a.filter(v=>v&&ids.has(v.id)&&Number.isFinite(v.x)&&Number.isFinite(v.y)).filter((v,i,a)=>a.findIndex(w=>w.id===v.id)===i).map(roomFit511):[]}
function friendRoomSave551(f,a){s.friendRooms551={...s.friendRooms551,[f]:a.map(roomFit511)};save()}
function friendRoom551(f,selected='',pick=''){if(!Object.hasOwn(friendship510,f)||!HMLife.available(hmState(),f))return;const a=friendRoomRead551(f),catalog=roomCatalog499(),name=HMKingdomData.friends[f].name;hmPage(name+'の おへや',`<p>家具を えらんで おへやを タッチしてね。</p>${roomStage753(f,true,selected)}<p role="status">${pick?'おく ばしょを タッチ':selected?'うごかす ばしょを タッチ':'家具を えらぼう'}</p>${selected?'<div class="roomActions499"><button id="friendSmall551">− ちいさく</button><button id="friendBig551">＋ おおきく</button><button id="friendRemove551">かたづける</button></div>':''}<div class="roomChoices499">${catalog.map(d=>`<button data-fpick="${d.id}" aria-pressed="${pick===d.id}">${roomMark499(d)}<small>${esc(d.name)}${a.some(v=>v.id===d.id)?'・配置済み':''}</small></button>`).join('')}</div><button onclick="hmFriendClub()">できた！</button>`);const stage=app.querySelector('.friendRoom551');stage.onclick=e=>{const b=e.target.closest('[data-fpiece]');if(b&&!pick){friendRoom551(f,b.dataset.fpiece);return}const id=pick||selected;if(!id)return;const r=stage.getBoundingClientRect(),v={id,x:(e.clientX-r.left)/r.width*100,y:(e.clientY-r.top)/r.height*100,scale:a.find(v=>v.id===id)?.scale||1};friendRoomSave551(f,[...a.filter(v=>v.id!==id),v]);friendRoom551(f,id)};app.querySelectorAll('[data-fpick]').forEach(b=>b.onclick=()=>friendRoom551(f,'',b.dataset.fpick));for(const [id,delta] of [['friendSmall551',-.25],['friendBig551',.25]]){const b=app.querySelector('#'+id);if(b)b.onclick=()=>{friendRoomSave551(f,a.map(v=>v.id===selected?{...v,scale:v.scale+delta}:v));friendRoom551(f,selected)}}const remove=app.querySelector('#friendRemove551');if(remove)remove.onclick=()=>{friendRoomSave551(f,a.filter(v=>v.id!==selected));friendRoom551(f)}}
const club551=hmFriendClub;hmFriendClub=function(){club551();for(const f of Object.keys(friendship510)){const b=app.querySelector(`button[onclick="friendshipOpen510('${f}')"]`);if(b)b.insertAdjacentHTML('afterend',`<button onclick="friendRoom551('${f}')">おへやを かざる</button>`)}};

// dev552: shared wardrobe and independent room finishes, direct drag and undo.
const friendLooks552={aqua:['ch-aqua-casual.webp','ch-aqua-magic.webp'],flare:['ch-flare-casual.webp','ch-flare-normal.webp'],flora:['ch-flora-casual.webp','ch-flora-normal.webp'],luna:['ch-luna-casual.webp','ch-luna.webp'],stella:['ch-stella-casual.webp','ch-stella.webp']};
function friendAllowed552(f){return Object.hasOwn(friendLooks552,f)&&HMLife.available(hmState(),f)}
friendLooks552.flora.push(...["flora663-1.webp", "flora663-2.webp", "flora663-3.webp", "flora663-4.webp", "flora663-5.webp", "flora663-6.webp"]);
function friendLookIndex681(f){const i=s.friendLooks552?.[f];return Number.isInteger(i)&&i>=0&&i<friendLooks552[f].length?i:0}
function friendLook552(f){return friendLooks552[f][friendLookIndex681(f)]}
function friendDress552(f,i){if(!friendAllowed552(f))return;if(Number.isInteger(i)&&i>=0&&i<friendLooks552[f].length){s.friendLooks552={...s.friendLooks552,[f]:i};save()}hmPage(HMKingdomData.friends[f].name+'の きせかえ',`<div class="friendDress552"><img src="assets/${friendLook552(f)}" alt="${HMKingdomData.friends[f].name}"></div><div class="roomActions499"><button onclick="friendDress552('${f}',0)" aria-pressed="${!s.friendLooks552?.[f]}">ふだんぎ</button><button onclick="friendDress552('${f}',1)" aria-pressed="${s.friendLooks552?.[f]===1}">まほうの ふく</button>${f==='flora'?["おさんぽ", "パジャマ", "おひめさま", "ふゆの ふく", "なつの ふく", "おちゃかい"].map((n,j)=>`<button onclick="friendDress552('${f}',${j+2})" aria-pressed="${s.friendLooks552?.[f]===j+2}">${n}</button>`).join(''):''}</div><button onclick="friendRoom551('${f}')">おへやへ</button><button onclick="hmFriendClub()">もどる</button>`)}
function friendFinish552(f,slot,id){if(!friendAllowed552(f)||!['wall','floor'].includes(slot))return;const n=HMCatalog349.read(s.hmCatalog349);if(id==='original'||(n.owned.includes(id)&&HMCatalog349.items[id].slot===slot)){s.friendFinish552={...s.friendFinish552,[f]:{...s.friendFinish552?.[f],[slot]:id}};save()}friendRoom551(f)}
const undo552=new WeakMap();const save551=friendRoomSave551;friendRoomSave551=function(f,a){let u=undo552.get(s)||{};u[f]=friendRoomRead551(f);undo552.set(s,u);save551(f,a)};
function friendUndo552(f){const u=undo552.get(s);if(!friendAllowed552(f)||!u?.[f])return;save551(f,u[f]);delete u[f];friendRoom551(f)}
const room551=friendRoom551;friendRoom551=function(f,selected='',pick=''){if(!friendAllowed552(f))return;room551(f,selected,pick);const stage=app.querySelector('.friendRoom551');if(!stage)return;const n=HMCatalog349.read(s.hmCatalog349),a=s.friendFinish552?.[f]||{};for(const slot of ['wall','floor']){const id=a[slot];const item=n.owned.includes(id)&&HMCatalog349.items[id]?.slot===slot?HMCatalog349.items[id]:null;stage.style.setProperty('--'+slot+'544',item?.color||'transparent');stage.style.setProperty('--'+slot+'Pattern643',item?.image?'url('+assetURL690(item.image)+')':'none')}stage.insertAdjacentHTML('beforeend',`<img class="friendPortrait552" src="assets/${friendLook552(f)}" alt="">`);stage.insertAdjacentHTML('afterend',`<div class="roomActions499"><button onclick="friendUndo552('${f}')" ${undo552.get(s)?.[f]?'':'disabled'}>ひとつ もどす</button><button onclick="friendDress552('${f}')">きせかえ</button></div>${['wall','floor'].map(slot=>`<label>${slot==='wall'?'かべ':'ゆか'} <select aria-label="${slot==='wall'?'かべ':'ゆか'}" onchange="friendFinish552('${f}','${slot}',this.value)"><option value="original">もとの 色</option>${n.owned.filter(id=>HMCatalog349.items[id].slot===slot).map(id=>`<option value="${id}" ${a[slot]===id?'selected':''}>${HMCatalog349.items[id].name}</option>`).join('')}</select></label>`).join('')}`);let drag=null;stage.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-fpiece]');if(!b||pick)return;drag={id:b.dataset.fpiece,x:e.clientX,y:e.clientY,b,original:friendRoomRead551(f).find(v=>v.id===b.dataset.fpiece)};stage.setPointerCapture(e.pointerId)});stage.addEventListener('pointermove',e=>{if(!drag||Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<5)return;drag.moved=true;const r=stage.getBoundingClientRect();const v=roomFit511({...drag.original,x:drag.original.x+(e.clientX-drag.x)/r.width*100,y:drag.original.y+(e.clientY-drag.y)/r.height*100});drag.preview=v;drag.b.style.left=v.x+'%';drag.b.style.top=v.y+'%';drag.b.style.zIndex=110});stage.addEventListener('pointercancel',()=>{if(drag?.moved)friendRoom551(f,drag.id);drag=null});stage.addEventListener('pointerup',e=>{if(!drag)return;const d=drag;drag=null;if(!d.moved){friendRoom551(f,d.id);return}const r=stage.getBoundingClientRect();friendRoomSave551(f,friendRoomRead551(f).map(v=>v.id===d.id?{...v,x:d.preview?.x??v.x,y:d.preview?.y??v.y}:v));friendRoom551(f,d.id)});};
const club552=hmFriendClub;hmFriendClub=function(){club552();for(const f of Object.keys(friendLooks552)){const b=app.querySelector(`button[onclick="friendRoom551('${f}')"]`);if(b)b.insertAdjacentHTML('afterend',`<button onclick="friendDress552('${f}')">きせかえ</button>`)}};

// dev553: shared earned accessories, independent layouts for each friend and outfit.
function friendJewels553(f,i=friendLookIndex681(f)){const owned=HMRewards310.owned(hmState()),raw=s.friendJewels553?.[f]?.[i]??s.friendJewels553?.[f]?.[String(friendLooks552[f])]??s.friendJewels553?.[f]?.[String(friendLooks552[f].slice(0,2))]??{};return Object.fromEntries(Object.keys(HMJewelry313).filter(k=>HMAccessory312.read(k,owned)&&Array.isArray(raw[k])&&raw[k].length===3&&raw[k].every(Number.isFinite)).map(k=>[k,raw[k].map((v,i)=>Math.max(i===2?.5:0,Math.min(i===2?2:100,v)))]))}
function friendJewelSave553(f,a){if(!friendAllowed552(f))return;const i=friendLookIndex681(f);s.friendJewels553={...s.friendJewels553,[f]:{...s.friendJewels553?.[f],[i]:a}};save()}
function friendJewelToggle553(f,k){if(!friendAllowed552(f)||!Object.hasOwn(HMJewelry313,k)||!HMAccessory312.read(k,HMRewards310.owned(hmState())))return;const a=friendJewels553(f);if(a[k])delete a[k];else a[k]=[50,35,1];friendJewelSave553(f,a);friendDress552(f)}
function friendJewelLayer553(f,wrap,edit){const a=friendJewels553(f);for(const [k,v] of Object.entries(a)){const j=document.createElement('span');j.className='friendJewel553';j.dataset.friendJewel=k;j.style.cssText=`left:${v[0]}%;top:${v[1]}%;width:${15*v[2]}%`;j.innerHTML=jewelry313(k);wrap.append(j);if(!edit)continue;j.tabIndex=0;j.setAttribute('role','button');j.setAttribute('aria-label',friendJewelName703(k));let active=null;const move=(x,y)=>{v[0]=Math.max(0,Math.min(100,x));v[1]=Math.max(0,Math.min(100,y));j.style.left=v[0]+'%';j.style.top=v[1]+'%'};j.onpointerdown=e=>{active=e.pointerId;j.setPointerCapture(active);e.preventDefault()};j.onpointermove=e=>{if(active!==e.pointerId)return;const r=wrap.getBoundingClientRect();move((e.clientX-r.left)/r.width*100,(e.clientY-r.top)/r.height*100)};j.onpointerup=e=>{if(active!==e.pointerId)return;active=null;friendJewelSave553(f,a)};j.onpointercancel=()=>{active=null;friendDress552(f)};j.onkeydown=e=>{const d={ArrowLeft:[-2,0],ArrowRight:[2,0],ArrowUp:[0,-2],ArrowDown:[0,2]}[e.key];if(!d)return;e.preventDefault();move(v[0]+d[0],v[1]+d[1]);friendJewelSave553(f,a)}}}
function friendPortrait553(f,img,edit){const wrap=document.createElement('div');wrap.className=edit?'friendFit553':'friendPortrait552 friendFit553';img.replaceWith(wrap);img.className='';wrap.append(img);const fit=()=>{if(!img.naturalWidth)return;const p=wrap.parentElement;if(!p)return;const h=p.clientHeight*(edit?.94:.36),w=p.clientWidth*(edit?.95:.30),k=Math.min(w/img.naturalWidth,h/img.naturalHeight);wrap.style.width=img.naturalWidth*k+'px';wrap.style.height=img.naturalHeight*k+'px'};img.addEventListener('load',fit);fit();const ro=new ResizeObserver(()=>{if(!wrap.isConnected){ro.disconnect();return}fit()});ro.observe(wrap.parentElement);friendJewelLayer553(f,wrap,edit)}
const dress553=friendDress552;friendDress552=function(f,i){if(!friendAllowed552(f))return;dress553(f,i);const stage=app.querySelector('.friendDress552');friendPortrait553(f,stage.querySelector('img'),true);const a=friendJewels553(f),owned=HMRewards310.owned(hmState());stage.insertAdjacentHTML('afterend',`<section class="friendJewels553"><h3>かざり</h3><p>かざりを えらんで、指で うごかそう。</p><div class="roomChoices499">${Object.keys(HMJewelry313).filter(k=>HMAccessory312.read(k,owned)).map(k=>`<button aria-pressed="${!!a[k]}" onclick="friendJewelToggle553('${f}','${k}')">${jewelry313(k)}<small>${HMAccessory312.items[k].name}</small></button>`).join('')}</div>${Object.keys(a).map(k=>`<div class="roomActions499"><span>${friendJewelName703(k)}</span><button onclick="friendJewelSize553('${f}','${k}',-.25)">小さく</button><button onclick="friendJewelSize553('${f}','${k}',.25)">大きく</button></div>`).join('')}${Object.keys(HMJewelry313).some(k=>HMAccessory312.read(k,owned))?'':'<p>ぼうけんで かざりを あつめよう。</p>'}</section>`)};
function friendJewelSize553(f,k,d){if(!friendAllowed552(f)||![-.25,.25].includes(d))return;const a=friendJewels553(f);if(!Object.hasOwn(a,k))return;a[k][2]=Math.max(.5,Math.min(2,a[k][2]+d));friendJewelSave553(f,a);friendDress552(f)}
const room553=friendRoom551;friendRoom551=function(f,selected='',pick=''){if(!friendAllowed552(f))return;room553(f,selected,pick);const img=app.querySelector('img.friendPortrait552');if(img){friendPortrait553(f,img,false);const node=app.querySelector('.friendRoom551 .friendPortrait552');HMRoom754.portrait(app.querySelector('.friendRoom551'),node)}};

// dev555: one study entrance; retain existing question and activity handlers.
function studyRows555(p){const lang=p.subject==='language',sub=lang?'lang':'math',pub=p.publisher||'未設定',year=Number(s.year)||2026;let rows=[];const add=(label,id)=>{if(!rows.some(r=>r[1]===id))rows.push([label,id])};if(pub!=='未設定'){if(mapped104({g:p.grade,subject:sub,publisher:pub,year})){for(const [n,ks] of tokyo2_104)for(const k of ks)if(units[k])add(n+'：'+units[k][1],k)}else for(const [n,k] of bookRows78(p.grade,sub,pub,year))if(units[k])add(n,k)}for(const k of studyKeys507(p))add(units[k][1],k);const languageGames=new Set(['libraryStart55','writingOpen59','strokeOpen113','kataOpen126','shopKanaStart130','shopHiraStart134','readMenu136','partStart138','sentStart139','feelStart140','letterStart99']);const other={geoMenu65:'social',plantStart67:'science',labStart68:'science',bugStart69:'science',englishMenu70:'english',dialogMenu73:'english'};if(!['math','language'].includes(p.subject))rows=[];for(const [,n,fn] of schoolPlay60(p.grade))if((other[fn]||(languageGames.has(fn)?'language':'math'))===p.subject)add(n,'activity:'+fn);return rows}
function studyPrefs555(){const p=studyPrefs507(),sub=p.subject==='language'?'lang':'math',v=s.study555||{};const subject=['math','language','science','social','english'].includes(v.subject)?v.subject:p.subject;const valid=['math','language'].includes(subject)||studyRows555({...p,subject,publisher:'未設定'}).length;return {...p,subject:valid?subject:'math',publisher:['science','social','english'].includes(v.subject)?'未設定':bookPubs103[subject==='language'?'lang':'math'].includes(v.publisher)?v.publisher:'未設定',unit:typeof v.unit==='string'?v.unit:''}}
function studyChange555(k,v){const p=studyPrefs555();if(k==='grade'&&/^[1-6]$/.test(v))p.grade=v;else if(k==='subject'&&['math','language','science','social','english'].includes(v)){p.subject=v;p.publisher='未設定'}else if(k==='publisher'&&(['math','language'].includes(p.subject)?bookPubs103[p.subject==='language'?'lang':'math']:['未設定']).includes(v))p.publisher=v;else if(k==='unit')p.unit=v;else if(k==='count'&&[5,10,20].includes(Number(v)))p.count=Number(v);else if(k==='level')p.level=HMStudy507.level(Number(v));else return;if(['grade','subject','publisher'].includes(k))p.unit='';if(!studyRows555(p).length){p.subject='math';p.publisher='未設定';p.unit=''};s.study507={grade:p.grade,subject:p.subject,level:p.level,count:p.count};s.study555={publisher:p.publisher,unit:p.unit,subject:p.subject};save();hmPractice295()}
function studyLaunch555(){const p=studyPrefs555(),k=document.getElementById('studyUnit555')?.value;if(!studyRows555(p).some(r=>r[1]===k))return;s.study507={grade:p.grade,subject:p.subject,level:p.level,count:p.count};s.study555={publisher:p.publisher,subject:p.subject,unit:k};save();if(k.startsWith('activity:'))return schoolLaunch60(p.grade,k.slice(9));if(studyKeys507(p).includes(k))return studyStart507(k);start(k);if(session&&session.k===k){session.count610=p.count;session.school394={owner:s,before:hmWallet295().jewels};renderQ()}}
hmPractice295=function(){const p=studyPrefs555(),rows=studyRows555(p),sub=p.subject==='language'?'lang':'math';const select=(label,id,key,opts,val)=>`<label for="${id}">${label}</label><select id="${id}" onchange="studyChange555('${key}',this.value)">${opts.map(([v,n])=>`<option value="${esc(String(v))}" ${String(v)===String(val)?'selected':''}>${esc(n)}</option>`).join('')}</select>`;hmPage('べんきょう',`<div class="study555">${select('学年（がくねん）','studyGrade555','grade',['1','2','3','4','5','6'].map(g=>[g,'小学'+g+'年']),p.grade)}${select('教科（きょうか）','studySubject555','subject',[['math','さんすう'],['language','こくご'],['science','りか'],['social','しゃかい'],['english','えいご']].filter(([k])=>['math','language'].includes(k)||studyRows555({...p,subject:k,publisher:'未設定'}).length),p.subject)}${select('教科書（きょうかしょ）','studyBook555','publisher',(['math','language'].includes(p.subject)?bookPubs103[sub]:['未設定']).map(v=>[v,v==='未設定'?'えらばない（自由学習）':v]),p.publisher)}${p.publisher==='未設定'?'': '<p>教科書の単元は一部対応。問題はオリジナルです。共通の練習も選べます。</p>'}${select('単元（たんげん）','studyUnit555','unit',rows.map(([n,k])=>[k,n]),p.unit)}${p.subject==='math'&&p.grade==='1'?select('むずかしさ（たしざん・ひきざん）','studyLevel555','level',HMStudy507.levels.map((n,i)=>[i,n]),p.level):''}${select('もんだいの かず（クイズ）','studyCount610','count',[5,10,20].map(n=>[n,n+'もん']),p.count)}<p>クイズを ぜんぶ できたら 💎 ${p.count*10+20}こ！ なぞり書きなどは べつの れんしゅうだよ。</p><button onclick="studyLaunch555()" ${rows.length?'':'disabled'}>べんきょうを はじめる</button></div>`+hmWalletCard295().replace('<button onclick="hmPractice295()">魔法の れんしゅうで あつめる</button>',''))};
bookMenu78=hmPractice295;
// dev555: show purchase entry alongside the existing owned furniture editor.
function roomShopLink555(){const p=app.querySelector('.room499,.hmPanel:has(.friendRoom551)');if(!p||p.querySelector('.roomShop555'))return;const b=document.createElement('button');b.className='roomShop555';b.textContent='ジュエルで 家具を かう';b.onclick=()=>roomStyle349('bedrose');const stage=p.querySelector('.roomFree499');if(stage)stage.after(b)}
const roomEdit555=roomOpen61;roomOpen61=function(){roomEdit555();roomShopLink555()};
const friendRoom555=friendRoom551;friendRoom551=function(...args){friendRoom555(...args);roomShopLink555()};

// dev556: friend room shop retains destination and does not change Ribbon's active finishes.
let friendShop556=null;
const friendShopStyle556=roomStyle349;roomStyle349=function(id='rose'){friendShopStyle556(id);if(!friendShop556)return;const f=friendShop556;if(!friendAllowed552(f)){friendShop556=null;return}const panel=app.querySelector('.style349');if(!panel)return;for(const b of panel.querySelectorAll('button')){if(b.getAttribute('onclick')?.startsWith('equip349(')){b.textContent='おへやで つかう';b.onclick=()=>{friendShop556=null;friendRoom551(f)}}if(b.getAttribute('onclick')==='hmPersonalRoom()'){b.textContent='おともだちの おへやへ';b.onclick=()=>{friendShop556=null;friendRoom551(f)}}}};
const friendBuy556=buy349;buy349=function(id){if(!friendShop556)return friendBuy556(id);const f=friendShop556,old=HMCatalog349.read(s.hmCatalog349),r=HMCatalog349.buy(s.hmCatalog349,hmWallet295().jewels,id);if(!r||!friendAllowed552(f))return roomStyle349(id);const fields=['hmCatalog349','hmEconomy','hmGoal349','friendGoal557'],before=fields.map(k=>[k,Object.hasOwn(s,k),s[k]]);s.hmCatalog349={...r.state,active:old.active};s.hmEconomy={...hmWallet295(),jewels:r.jewels};if(s.hmGoal349===id){s.hmGoal349=null;delete s.friendGoal557}if(save()===false){for(const [k,has,v] of before){if(has)s[k]=v;else delete s[k]}roomStyle349(id);return shopFailure808()}friendShop556=null;friendRoom551(f)};
const friendRoom556=friendRoom551;friendRoom551=function(f,...args){friendShop556=null;friendRoom556(f,...args);const b=app.querySelector('.roomShop555');if(b)b.onclick=()=>{friendShop556=f;roomStyle349('bedrose')}};
const studyHome556=hmPractice295;hmPractice295=function(){friendShop556=null;studyHome556()};
const ribbonRoom556=roomOpen61;roomOpen61=function(){friendShop556=null;ribbonRoom556()};

// dev557: preserve friend-specific finishes and goal destination across study.
function friendGoalReturn557(){const g=s.friendGoal557;if(!g||!friendAllowed552(g.friend)||!Object.hasOwn(HMCatalog349.items,g.id)||s.hmGoal349!==g.id)return;friendShop556=g.friend;roomStyle349(g.id)}
const goal557=goal349;goal349=function(id){if(friendShop556&&friendAllowed552(friendShop556)&&Object.hasOwn(HMCatalog349.items,id))s.friendGoal557={friend:friendShop556,id};else delete s.friendGoal557;goal557(id)};
const home557=home;home=function(){home557();const g=s.friendGoal557;if(g&&s.hmGoal349===g.id&&friendAllowed552(g.friend)){const b=app.querySelector(`button[onclick="roomStyle349('${g.id}')"]`);if(b)b.onclick=friendGoalReturn557}};
const practice557=hmPractice295;hmPractice295=function(){practice557();const g=s.friendGoal557;if(g&&s.hmGoal349===g.id&&friendAllowed552(g.friend)){const b=document.createElement('button');b.textContent='めざしている 家具を みる';b.onclick=friendGoalReturn557;app.querySelector('.study555')?.append(b)}};
bookMenu78=hmPractice295;
const style557=roomStyle349;roomStyle349=function(id='rose'){style557(id);const f=friendShop556,p=HMCatalog349.items[id];if(!f||!friendAllowed552(f)||!p||!['wall','floor'].includes(p.slot))return;const slot=p.slot,n=HMCatalog349.read(s.hmCatalog349),current=s.friendFinish552?.[f]?.[slot]||'original';const panel=app.querySelector('.style349');if(!panel)return;const reset=panel.querySelector(`button[onclick="roomOriginal548('${slot}')"]`);if(reset){reset.disabled=current==='original';reset.onclick=()=>friendFinish552(f,slot,'original');if(reset.previousElementSibling?.tagName==='P')reset.previousElementSibling.textContent='いまの 色：'+(HMCatalog349.items[current]?.name||'もとの 色')};const equip=panel.querySelector(`button[onclick="equip349('${id}')"]`);if(equip){equip.disabled=current===id;equip.textContent=current===id?'いま つかっている':'この 色に かえる';equip.onclick=()=>friendFinish552(f,slot,id)};const preview=panel.querySelector('.finishPreview547');if(preview){preview.querySelectorAll('.roomPiece499').forEach(b=>b.remove());for(const k of ['wall','floor']){const v=k===slot?id:s.friendFinish552?.[f]?.[k];preview.style.setProperty('--'+k+'544',HMCatalog349.items[v]?.color||'transparent')}const note=preview.nextElementSibling;if(note)note.textContent='おともだちの おへやの 色の おためし'}};
const goalCard557=goal352Card;goal352Card=function(){const html=goalCard557(),g=s.friendGoal557;return g&&s.hmGoal349===g.id&&friendAllowed552(g.friend)?html.replace(`roomStyle349('${g.id}')`,'friendGoalReturn557()'):html};

// dev560: explicit study selection and friend goal context.
const study560=hmPractice295;hmPractice295=function(){study560();const unit=app.querySelector('#studyUnit555');if(unit){if(!Array.from(unit.options).some(o=>o.value===studyPrefs555().unit))unit.selectedIndex=0;unit.addEventListener('change',()=>{s.study555={...s.study555,unit:unit.value};save()});unit.removeAttribute('onchange')}};bookMenu78=hmPractice295;

// dev567: show the next useful care action without changing growth or rewards.
const careRender567=hmMityLife;
hmMityLife=function(){careRender567();const panel=app.querySelector('.care512');if(!panel)return;const v=careState513(s.careNeed513),c=careRead512(s.care512),keys=Object.keys(v),next=keys.reduce((a,b)=>v[a]<=v[b]?a:b);const hints={feed:'ごはんを あげよう！',wash:'おふろに いれて あげよう！',play:'いっしょに あそぼう！',sleep:'ねんね しよう！'};const msg=panel.querySelector('.careMessage513');msg.textContent=v[next]>=100?'ミティは とっても げんき！':hints[next];panel.querySelector('.careNeeds513').querySelectorAll('label').forEach((el,i)=>{const k=keys[i];el.lastChild.textContent=v[k]>=100?' ばっちり！':v[k]<=60?' おせわ しよう':' げんき';});for(const k of keys){const b=panel.querySelector(`button[onclick="careAct512('${k}')"]`);if(!b)continue;b.disabled=v[k]>=100;const small=b.querySelector('small');if(k===next&&v[k]<100)small.textContent='★ おすすめ';else if(v[k]>=100)small.textContent='ばっちり！';}const d=app.querySelector('.mity287Dialogue');if(d){const b=document.createElement('button');b.textContent='🔊 ミティの こえ';b.onclick=()=>speak(d.querySelector('p').textContent,'ミティ');d.append(b);} };

// dev568: clarify the existing adventure loop and the final reward confirmation.
const render568=hmAdventureRender;hmAdventureRender=function(message=''){render568(message);const a=hmAdventureRun;if(a?.owner!==s)return;const b=app.querySelector('.battle338');if(b){const z=a.simple338;const p=b.querySelector('h3');p.insertAdjacentHTML('afterend',`<p class="battleGuide568">${hmFriendNames[a.run.friend]}と いっしょ！ あと ${z.hp} こ の 光を とどけよう。<br>せいかいで ジュエル 10こ。まちがえても だいじょうぶ。</p>`);const q=b.querySelector('#answer338');q.setAttribute('enterkeyhint','done');}if(a.run.phase==='done'){const btn=app.querySelector('button[onclick="hmAdventureFinish()"]');if(btn){const first=!hmState().adventure.cleared.includes(a.run.id);btn.textContent=first?'ごほうびを うけとる！':'ぼうけんを おえる';btn.insertAdjacentHTML('beforebegin',`<p>${first?'初クリア！ ジュエル 30こ と 星のかけら '+HMAdventure.find(a.run.id).reward+'こ を もらえるよ。':'もういちど 王国を たすけたね。'}</p>`);}}};

// dev570: show Ribbon before the question, with actual session progress and earnings.
function studyCompanion570(z,mode){const el=$('reaction27');if(!el||!z)return;const t=el.querySelector('.reactionText27');if(mode==='ready')t.textContent=z.i===0?`リボンと いっしょに ${z.count610||5}もん やってみよう！`:'つぎの もんだいも いっしょに！';if(mode==='success'||mode==='practice')t.textContent=z.i===(z.count610||5)-1?`${z.count610||5}もん できたね！ やったあ！`:z.miss?'あきらめずに できたね！':'やったね！ つぎも いっしょに！';}
const paint570=paintReaction27;paintReaction27=function(mode){paint570(mode);studyCompanion570(session,mode)};
const render570=renderQ;renderQ=function(){render570();const z=session,el=$('reaction27'),h=app.querySelector('.learningQuestion292');if(!z||!el||!h)return;h.before(el);el.classList.add('companion570');if(z.preview)return;if(z.earnStart570===undefined)z.earnStart570=hmWallet295().jewels;const status=document.createElement('p');status.id='earn570';status.className='earn570';status.setAttribute('role','status');el.after(status);studyEarn570(z)};
function studyEarn570(z){const e=$('earn570');if(e&&z.earnStart570!==undefined)e.textContent=`この れんしゅうで 💎 ${hmWallet295().jewels-z.earnStart570} こ あつめたよ！`;}
const answer570=answer;answer=function(i){const z=session;answer570(i);if(z&&session===z)studyEarn570(z)};

// dev571: reuse the existing light meter, keep wallet current and celebrate accepted answers.
const answer571=answer;answer=function(i){const z=session,was=z?.locked;answer571(i);if(!z||was||session!==z||!z.locked||z.preview)return;const wallet=app.querySelector('p.learningProgress292');if(wallet)wallet.textContent=`💎 ハートジュエル ${hmWallet295().jewels} こ`;const art=$('reaction27')?.querySelector('.reactionArt27');if(!art)return;const star=document.createElement('span');star.className='studySpark571';star.setAttribute('aria-hidden','true');star.textContent='✦';art.append(star);};
const render571=renderQ;renderQ=function(){render571();const el=$('reaction27'),meter=app.querySelector('.school400');if(el&&meter)el.before(meter);};

// dev572: one progress indicator, one reward row, retain accessible wallet information.
const render572=renderQ;renderQ=function(){render572();const meter=app.querySelector('.school400'),earn=$('earn570'),wallet=app.querySelector('p.learningProgress292');if(meter){const panel=meter.closest('.learning292');if(panel){panel.classList.add('compact572');const label=panel.querySelector('div.learningProgress292'),bar=panel.querySelector('progress');if(label)label.hidden=true;if(bar)bar.hidden=true;}}if(earn&&wallet){const row=document.createElement('div');row.className='reward572';earn.before(row);row.append(earn,wallet);wallet.removeAttribute('role');}};

// dev573: a familiar companion for handwriting, without changing stroke assessment or rewards.
function writingCompanion573(text){const panel=app.querySelector('.panel'),h=panel?.querySelector('h2');if(!h)return;const box=document.createElement('div');box.className='writingCompanion573';const img=document.createElement('img');img.src=learningPortrait292(outfit240(),'ready');img.alt='リボンちゃん';const msg=document.createElement('span');msg.textContent=text;box.append(img,msg);h.after(box);return {img,msg};}
const stroke573=strokeRender113;strokeRender113=function(){stroke573();const {ch,n}=strokeState113;writingCompanion573(`${ch} の ${n}かくめ。ピンクの まるから いっしょに みよう！`);const b=app.querySelector('button[onclick="traceOpen122(strokeState113.ch,strokeState113.n)"]');if(b)b.textContent='✏️ この かくを なぞってみよう';};
const trace573=traceOpen122;traceOpen122=function(ch,n=1){trace573(ch,n);const c=$('trace122');if(!c)return;const buddy=writingCompanion573('ゆっくり なぞってみよう！');if(!buddy)return;c.addEventListener('pointerup',()=>{buddy.img.src=learningPortrait292(outfit240(),'hint');buddy.msg.textContent=c.dataset.tracePassed==='true'?'じょうずに なぞれたね！':'だいじょうぶ。おてほんに そって もういちど！';});$('clear122')?.addEventListener('click',()=>{buddy.img.src=learningPortrait292(outfit240(),'ready');buddy.msg.textContent='もういちど いっしょに やってみよう！';});};

// dev584: show the reward earned on this answer, not only the running balance.
const answer584=answer;answer=function(i){const z=session,was=z?.locked,before=hmWallet295().jewels;answer584(i);if(!z||was||session!==z||!z.locked||z.preview)return;const delta=hmWallet295().jewels-before;const t=$('reaction27')?.querySelector('.reactionText27');if(t&&delta>0)t.textContent+=` 💎 ${delta}こ ゲット！`;const n=$('next')?.querySelector('button');if(n)n.textContent=z.i===(z.count610||5)-1?'ごほうびを みる ➜':'つぎの まほうへ ➜';};

// dev585: explain care results and the next useful action in the same screen.
const careRender585=hmMityLife;hmMityLife=function(){careRender585();const panel=app.querySelector('.care512');if(!panel)return;const v=careState513(s.careNeed513),keys=Object.keys(v),next=keys.reduce((a,b)=>v[a]<=v[b]?a:b);const labels={feed:'おなか',wash:'きれい',play:'ごきげん',sleep:'げんき'};for(const k of keys){const b=panel.querySelector(`button[onclick="careAct512('${k}')"]`);if(!b)continue;const small=b.querySelector('small');small.textContent=v[k]>=100?'ばっちり！':`${labels[k]} ${v[k]<=60?'おせわ しよう':'げんき'}${k===next?' ★':''}`;}const h=panel.querySelector('h3');h.insertAdjacentHTML('afterend','<p class="careGuide585">ミティの きもちを みて、すきな おせわを えらんでね。★は おすすめだよ。</p>');};
const careAct585=careAct512;careAct512=function(k,...args){if(!Object.hasOwn(careNeed513,k)||!app.querySelector('.care512'))return;const before=careState513(s.careNeed513)[k],level=careLevel518();careAct585(k,...args);const after=careState513(s.careNeed513)[k];if(after<=before)return;const p=app.querySelector('.mity287Dialogue p');if(p)p.textContent+=` ${careNeed513[k]}が ${after===100?'ばっちり！':'アップ！'}${careLevel518()>level?' なかよし レベルアップ！':''}`;};

// dev592: clarify that furniture is saved immediately, and identify selected item.
function roomHint592(panel, id, selected, catalog){
 const status=panel.querySelector('.roomHint499,[role="status"]');
 if(!status)return;
 const item=catalog.find(v=>v.id===(id||selected));
 status.textContent=id&&item?item.name+'を おく ばしょを タッチ！':item?item.name+'を うごかす ばしょを タッチ！':'家具を えらんで おへやを タッチ！';
 const done=panel.querySelector('.roomDone498,button[onclick="hmFriendClub()"]');
 if(done){const note=document.createElement('p');note.className='roomSaved592';note.textContent='ならべた 家具は じどうで ほぞんされるよ。';done.before(note);}
}
const room592=roomOpen61;roomOpen61=function(){room592();const panel=app.querySelector('.room499');if(panel)roomHint592(panel,roomPick499,roomPositions499()[roomSelected499]?.id,roomCatalog499())};
const friend592=friendRoom551;friendRoom551=function(f,selected='',pick=''){friend592(f,selected,pick);const stage=app.querySelector('.friendRoom551');if(stage)roomHint592(stage.closest('.hmPanel')||app,pick,selected,roomCatalog499())};

// dev593: connect completed study to the existing shopping goal without changing prices.
const next593=next;next=function(){const z=session,done=z?.school394?.owner===s&&z.locked&&z.i===(z.count610||5)-1&&!z.preview;next593();if(!done||session)return;const panel=app.querySelector('.panel')||app;const section=Array.from(panel.querySelectorAll('.journey330')).find(e=>e.querySelector('h3')?.textContent==='まほうの れんしゅう かんりょう！');if(!section)return;const w=hmWallet295().jewels,p=goal352Item(),id=hmGoal297();const note=document.createElement('p');note.textContent=`いま 💎 ${w}こ もっているよ！`;section.querySelector('p').after(note);const button=section.querySelector('button[onclick="hmShop()"]');if(!button)return;let name,price,go;if(p){name=p.name;price=p.price;go=()=>s.friendGoal557?.id===p.id&&friendAllowed552(s.friendGoal557.friend)?friendGoalReturn557():roomStyle349(p.id)}else if(dressGoal315()){name=names240[4];price=HMDress314.price;go=()=>hmDressShop314()}else if(id){name=HMKingdomData.shop[id].name;price=HMEconomy.prices[id];go=()=>hmShop()}if(!go)return;button.removeAttribute('onclick');button.onclick=go;button.textContent=w>=price?name+'を みにいく！':name+'まで あと '+(price-w)+'こ・お店へ';};

// dev607: reward presentation follows actual state changes, never awards currency.
function celebrate607(target,kind,gain){if(!target)return;target.querySelector('.celebrate607')?.remove();const el=document.createElement('div');el.className='celebrate607 '+kind;el.setAttribute('role','status');const title=document.createElement('strong');title.textContent=kind==='victory'?'やったね！ まほうの しょうり！':kind==='magic'?'まほうが とどいたよ！':'せいかい！ すてき！';el.append(title);if(gain>0){const reward=document.createElement('span');reward.textContent='💎 ジュエル +'+gain;el.append(reward)}const spark=document.createElement('div');spark.className='spark607';spark.setAttribute('aria-hidden','true');for(let i=0;i<7;i++){const star=document.createElement('i');star.textContent=i%2?'♡':'✦';star.style.setProperty('--i',i);spark.append(star)}el.append(spark);target.prepend(el);}
const answerBefore607=answer;answer=function(i){const z=session,locked=z?.locked,before=hmWallet295().jewels;answerBefore607(i);if(z&&session===z&&!locked&&z.locked&&!z.preview&&!z.q.game&&!z.q.gamePractice&&z.k!=='trace')celebrate607($('feedback'),'study',hmWallet295().jewels-before)};
const battleBefore607=answer338;answer338=function(){const a=hmAdventureRun,z=a?.simple338,hp=z?.hp,before=hmWallet295().jewels;battleBefore607();if(a&&a===hmAdventureRun&&z&&z.hp<hp){const target=app.querySelector('.battle338art')||app.querySelector('.hmPanel')||app;target.querySelector('.magic399')?.remove();celebrate607(target,z.hp?'magic':'victory',hmWallet295().jewels-before)}};

// dev608: speaker entrance and dialogue progress, without changing story or ruby markup.
const renderBefore608=hmRender;hmRender=function(){renderBefore608();const r=hmRun;if(!r||r.owner!==s)return;const frame=app.querySelector('.story285Frame'),dialog=frame?.querySelector('.hmDialog'),line=HMCore.episodes.find(e=>e.id===r.id)?.lines[r.line];if(!dialog||!line)return;const scene=frame.querySelector('.hmScene'),name=dialog.querySelector('.story285Name');const colors={'リボン':'#a53f79','ミティ':'#87518e','アクア':'#326b9b','フレア':'#a34849','フローラ':'#42774d','ルーナ':'#66509a','ステラ':'#88612b'};dialog.style.setProperty('--speaker608',colors[hmSpeakerKey636(line[0])]||'#795087');if(name)name.classList.add('speaker608');const imgs=[...(scene?.querySelectorAll('img')||[])];if(imgs.length){const active=imgs.find(i=>i.alt.includes(hmSpeakerKey636(line[0])))||(imgs.length===1?imgs[0]:null);if(active){active.classList.add('speaking608');imgs.filter(i=>i!==active).forEach(i=>i.classList.add('listening608'));}}const cue=document.createElement('span');cue.className='dialogCue608';cue.setAttribute('aria-hidden','true');cue.textContent='✧ ♡ ✧';dialog.querySelector('p')?.after(cue);};

// dev609: visual projectile follows confirmed damage, without delaying gameplay.
function projectile609(stage){if(!stage||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const hero=stage.querySelector('.hmScene img'),enemy=stage.querySelector(':scope > svg, :scope > img');if(!hero||!enemy)return;const r=stage.getBoundingClientRect(),a=hero.getBoundingClientRect(),b=enemy.getBoundingClientRect();if(!r.width||!r.height)return;const fx=document.createElement('span');fx.className='projectile609';fx.setAttribute('aria-hidden','true');fx.textContent='♡';fx.style.left=(a.left+a.width*.65-r.left)+'px';fx.style.top=(a.top+a.height*.4-r.top)+'px';fx.style.setProperty('--dx',(b.left+b.width*.5-a.left-a.width*.65)+'px');fx.style.setProperty('--dy',(b.top+b.height*.5-a.top-a.height*.4)+'px');stage.append(fx);enemy.classList.add('hit609');fx.addEventListener('animationend',()=>fx.remove(),{once:true});setTimeout(()=>fx.remove(),1000);}
const battleBefore609=answer338;answer338=function(){const a=hmAdventureRun,z=a?.simple338,hp=z?.hp;battleBefore609();if(a===hmAdventureRun&&z&&z.hp<hp&&z.hp>0)projectile609(app.querySelector('.battle338art'));};

// dev611: optional story autoplay, stop stale speech when navigating; device TTS only.
let storyVoiceToken611=0;
function stopStoryVoice611(){storyVoiceToken611++;try{window.speechSynthesis?.cancel()}catch{}app.querySelector('.story285')?.classList.remove('talking611');const status=app.querySelector('.voiceStatus611');if(status)status.textContent=''}
// dev830: device Japanese TTS; distinct delivery, not dedicated recordings.
function storyDelivery830(speaker,style){
 const table={'リボン':[.94,1.20],'ミティ':[.98,1.30],'アクア':[.86,1.13],'フレア':[1.00,1.16],'フローラ':[.90,1.17],'ルーナ':[.84,1.10],'ステラ':[.96,1.15],'エクリプス':[.82,1.02],'ネージュ':[.86,1.07],'レイディ先生':[.88,1.06],'クリスタル女王':[.99,1.04],'ヴィオラ':[.85,1.08],'月光の騎士':[.87,1.00],'セレナイト':[.87,1.00],'ノア':[.94,1.09]};
 const key=typeof hmSpeakerKey636==='function'?hmSpeakerKey636(speaker):speaker;
 const [rate,pitch]=Object.hasOwn(table,key)?table[key]:[.92,1.10];
 style=style||'cute';if(style==='natural')return {rate:1,pitch:1};const offset=style==='calm'?-.07:style==='bright'?.08:style==='cute'?-.035:0;
 return {rate:Math.max(.76,Math.min(1.05,rate+(style==='calm'?-.04:0))),pitch:Math.max(.88,Math.min(1.40,pitch+offset))};
}
function readStory611(){const r=hmRun,line=r?.owner===s?HMCore.episodes.find(e=>e.id===r.id)?.lines[r.line]:null;if(!line)return;stopStoryVoice611();const panel=app.querySelector('.story285'),status=panel?.querySelector('.voiceStatus611');if(!panel)return;const token=storyVoiceToken611;try{if(!window.speechSynthesis||typeof SpeechSynthesisUtterance==='undefined')throw Error();const u=new SpeechSynthesisUtterance(storySpeech612(line[1]));u.lang='ja-JP';const v=voice519(line[0]);if(!v)throw Error();u.voice=v;const delivery=storyDelivery830(line[0],s.voiceStyle519);u.rate=delivery.rate;u.pitch=delivery.pitch;u.onstart=()=>{if(token===storyVoiceToken611&&panel.isConnected){panel.classList.add('talking611');if(status)status.textContent='おはなし ちゅう ♡'}};const end=()=>{if(token===storyVoiceToken611&&panel.isConnected){panel.classList.remove('talking611');if(status)status.textContent=''}};u.onend=end;u.onerror=()=>{end();if(token===storyVoiceToken611&&panel.isConnected&&status)status.textContent='こえが きけないよ。もういちど ためしてね。'};speechSynthesis.speak(u)}catch{if(status)status.textContent='この たんまつでは こえが きけないよ。'}}
hmRead=readStory611;
function storyVoiceRow611(onRead){const row=document.createElement('div');row.className='voiceRow611';const toggle=document.createElement('button');toggle.type='button';toggle.textContent=s.storyAutoVoice611!==false?'🔊 じどうで よむ：オン':'🔈 じどうで よむ：オフ';toggle.setAttribute('aria-pressed',String(s.storyAutoVoice611!==false));toggle.onclick=()=>{const prior=s.storyAutoVoice611;s.storyAutoVoice611=prior===false;if(save()===false){if(prior===undefined)delete s.storyAutoVoice611;else s.storyAutoVoice611=prior;if(status)status.textContent='ほぞん できなかったよ。もういちど ためしてね。';return}toggle.textContent=s.storyAutoVoice611!==false?'🔊 じどうで よむ：オン':'🔈 じどうで よむ：オフ';toggle.setAttribute('aria-pressed',String(s.storyAutoVoice611!==false));if(s.storyAutoVoice611!==false)onRead();else stopStoryVoice611()};const status=document.createElement('span');status.className='voiceStatus611';status.setAttribute('role','status');row.append(toggle,status);return row}
const renderBefore611=hmRender;hmRender=function(){stopStoryVoice611();renderBefore611();const dialog=app.querySelector('.story285 .hmDialog');if(!dialog)return;dialog.append(storyVoiceRow611(()=>readStory611()));
 // Let the shared renderer attach a CG preview before starting this line's audio.
 if(s.storyAutoVoice611!==false)queueMicrotask(()=>{
  if(dialog.isConnected&&s.storyAutoVoice611!==false&&!app.querySelector('.preview1432'))readStory611()
 })};
const pageBefore611=hmPage;hmPage=function(...args){stopStoryVoice611();return pageBefore611(...args)};

// dev612: speak ruby readings rather than markup, and stop speech on leaving the story.
function storySpeech612(value){const t=document.createElement('template');t.innerHTML=String(value??'');for(const ruby of t.content.querySelectorAll('ruby')){const reading=[...ruby.querySelectorAll('rt')].map(x=>x.textContent).join('');ruby.querySelectorAll('rt,rp').forEach(x=>x.remove());ruby.replaceWith(document.createTextNode(reading||ruby.textContent))}return t.content.textContent.trim()}
const storyObserver612=new MutationObserver(()=>{if(!app.querySelector('.story285 .hmDialog')&&app.dataset.storySpeaking612==='1'){delete app.dataset.storySpeaking612;stopStoryVoice611()}});storyObserver612.observe(app,{childList:true,subtree:true});
const readBefore612=readStory611;readStory611=function(){app.dataset.storySpeaking612='1';return readBefore612()};hmRead=readStory611;
// dev613: show the existing purchase goal and projected quiz earnings before starting.
const practice613=hmPractice295;hmPractice295=function(){practice613();const host=app.querySelector('.study555'),count=host?.querySelector('#studyCount610'),unit=host?.querySelector('#studyUnit555');if(!host||!count||!unit)return;const panel=document.createElement('section');panel.className='journey330 goal613';const oldNote=count.nextElementSibling;if(oldNote?.tagName==='P')oldNote.replaceWith(panel);else count.after(panel);const update=()=>{const p=goal352Item(),id=hmGoal297(),price=p?.price??(dressGoal315()?HMDress314.price:id?HMEconomy.prices[id]:null),name=p?.name??(dressGoal315()?names240[4]:id?HMKingdomData.shop[id].name:'');const w=hmWallet295().jewels,activity=unit.value.startsWith('activity:'),reward=Number(count.value)*10+20;panel.replaceChildren();const line=document.createElement('strong');line.textContent=activity?'この れんしゅうは せんようの ルールだよ':`ぜんぶ できたら 💎 ${reward}こ！`;panel.append(line);if(price!==null){const note=document.createElement('p');note.textContent=`${name}：${w>=price?'もう かえるよ！':`あと ${price-w}こ`}`;panel.append(note);if(!activity&&w<price){const result=document.createElement('p');result.textContent=w+reward>=price?'この べんきょうで とどくよ！':`ぜんぶ できたら あと ${price-w-reward}こ`;panel.append(result)}}};unit.addEventListener('change',update);update()};bookMenu78=hmPractice295;

// dev615: retire independent garden routes, preserve legacy save fields and friend life.
const care615=hmMityLife;hmMityLife=function(){care615();const panel=app.querySelector('.care512'),stage=app.querySelector('.mity287Stage');if(!panel||!stage)return;const talk=panel.querySelector('[onclick="careTalk518()"]');if(talk){talk.textContent='ミティと おはなし ♡';stage.querySelector('.mity287Dialogue').append(talk)}panel.querySelectorAll(':scope > p').forEach(e=>e.remove());panel.querySelector('h3')?.remove();const values=careState513(s.careNeed513);const keys=Object.keys(values);panel.querySelectorAll('.careNeeds513 label').forEach((el,i)=>{const meter=el.querySelector('meter');if(meter){const bar=document.createElement('progress');bar.max=100;bar.value=values[keys[i]];bar.setAttribute('aria-label',careNeed513[keys[i]]);meter.replaceWith(bar)}if(el.lastChild?.nodeType===3)el.lastChild.remove()});panel.querySelectorAll('.mity287Cards small').forEach(e=>e.remove());};
const talk615=careTalk518;careTalk518=function(){talk615();app.querySelector('.mity287Dialogue p')?.scrollIntoView({block:'nearest',behavior:'instant'})};
const act615=careAct512;careAct512=function(k,...args){act615(k,...args);app.querySelector('.mity287Dialogue p')?.scrollIntoView({block:'nearest',behavior:'instant'})};
const render615=hmRender;hmRender=function(){render615();const frame=app.querySelector('.story285Frame');if(!frame)return;const scene=frame.querySelector('.hmScene');scene?.querySelectorAll('img').forEach(i=>{if(/ミティ|mity/i.test(i.alt+' '+i.getAttribute('src')))i.classList.add('mity615')});const success=frame.querySelector('#missionSuccess493');if(success&&scene){scene.replaceChildren(success);success.removeAttribute('style');success.classList.add('success615')}const msg=frame.querySelector('.story285Choices .reward295');if(msg&&msg.textContent.includes('おもいでを'))msg.textContent='魔法成功！ やったね！';};

// dev620: use the existing illustrated academy for every study entry.
hmPractice295=function(){friendShop556=null;gradeMenu45(s.grade)};
bookMenu78=function(){finishPartial();const p=bookPrefs103();book78={g:p.g,subject:p.subject,year:p.year,publisher:p.pubs[p.subject]};bookRender78()};
function count620(){return [5,10,20].includes(Number(s.study507?.count))?Number(s.study507.count):5}
function countMenu620(){const nav=app.querySelector('.academyNav291');if(!nav)return;const el=document.createElement('div');el.className='count620';el.innerHTML='<strong>なんもん がんばる？</strong><div>'+[5,10,20].map(n=>`<button aria-pressed="${n===count620()}" onclick="setCount620(${n})">${n}問</button>`).join('')+'</div>';nav.after(el)}
function setCount620(n){if(![5,10,20].includes(n))return;s.study507={...s.study507,count:n};save();app.querySelectorAll('.count620 button').forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===n+'問')))}
const grade620=gradeMenu45;gradeMenu45=function(...a){grade620(...a);countMenu620()};
const book620=bookRender78;bookRender78=function(...a){book620(...a);countMenu620()};
const start620=start;start=function(k){const academy=!!app.querySelector('.academy291');start620(k);if(academy&&session?.k===k){session.count610=count620();session.school394={owner:s,before:hmWallet295().jewels};renderQ()}};
// Prevent rewards for unvalidated legacy free tracing; dedicated stroke practice remains available.
finishTrace=function(){if(!session||session.locked||session.k!=='trace')return;const f=$('feedback');if(f)f.textContent='なぞりがきの れんしゅうだよ。書き順の れんしゅうで たしかめよう。'};
const render620=hmRender;hmRender=function(){render620();const panel=app.querySelector('.story285');if(!panel)return;panel.querySelectorAll('.hmScene img').forEach(i=>{if(/mity|ミティ/i.test(i.src+' '+i.alt))i.classList.add('mity620')});const success=panel.querySelector('#missionSuccess493'),scene=panel.querySelector('.story285Frame .hmScene');if(success&&scene){scene.replaceChildren(success);success.removeAttribute('style');success.classList.add('success615')}};

// dev621: guided whole-character tracing; each stroke must pass in order.
function tracePaths621(ch){const base=ch.normalize('NFD'),paths=strokes28[base[0]];if(!paths)return null;const mark=base[1];if(!mark)return paths.slice();if(mark==='\u3099')return [...paths,'M155 20 L165 35','M175 16 L185 31'];if(mark==='\u309a')return [...paths,'M174 19 A10 10 0 1 1 173.9 19'];return null}
const question621=question;question=function(k){if(k!=='trace')return question621(k);const chars=[...kana].filter(c=>tracePaths621(c));const ch=pick(chars);return {t:`「${ch}」を なぞろう`,c:ch,opts:[ch],v:'',hint:'ピンクの まるから じゅんばんに なぞろう'};};
let traceState621=null;
const render621=renderQ;renderQ=function(){render621();const z=session,c=$('draw');if(z?.k!=='trace'||!c)return;const paths=tracePaths621(z.q.c);if(!paths)return;const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 200 200');svg.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';const wrap=document.createElement('div');wrap.style.cssText='position:relative;width:min(240px,100%);margin:auto;aspect-ratio:1';c.before(wrap);wrap.append(svg,c);c.style.cssText='position:absolute;inset:0;width:100%;height:100%;touch-action:none;border:1px solid #d8b6d5;border-radius:16px';const ctx=c.getContext('2d');const st=traceState621={z,c,step:0,paths,passed:false};let pointer=null,points=[];const btn=$('choice0'),f=$('feedback');function paint(){svg.replaceChildren();paths.forEach((d,i)=>{const p=document.createElementNS(svg.namespaceURI,'path');p.setAttribute('d',d);p.setAttribute('fill','none');p.setAttribute('stroke',i<st.step?'#9d79bc':i===st.step?'#d9a0c5':'#eee4f0');p.setAttribute('stroke-width','9');p.setAttribute('stroke-linecap','round');svg.append(p)});const p=svg.children[st.step];if(p){const q=p.getPointAtLength(0),dot=document.createElementNS(svg.namespaceURI,'circle');dot.setAttribute('cx',q.x);dot.setAttribute('cy',q.y);dot.setAttribute('r','5');dot.setAttribute('fill','#c43b83');svg.append(dot)}ctx.clearRect(0,0,240,240);btn.disabled=!st.passed;f.textContent=st.passed?'ぜんぶ なぞれたね！':`${st.step+1} / ${paths.length} かくめ。ピンクの まるから なぞろう。`}
function pos(e){const b=c.getBoundingClientRect();return [(e.clientX-b.left)*400/b.width,(e.clientY-b.top)*400/b.height]}
c.onpointerdown=e=>{if(st.passed||pointer!==null||e.button>0)return;pointer=e.pointerId;points=[pos(e)];try{c.setPointerCapture(pointer)}catch{}ctx.clearRect(0,0,240,240)};c.onpointermove=e=>{if(pointer!==e.pointerId)return;const p=pos(e),a=points.at(-1);ctx.beginPath();ctx.moveTo(a[0]*.6,a[1]*.6);ctx.lineTo(p[0]*.6,p[1]*.6);ctx.strokeStyle='#754c9b';ctx.lineWidth=7;ctx.lineCap='round';ctx.stroke();points.push(p)};c.onpointerup=e=>{if(pointer!==e.pointerId)return;pointer=null;const p=svg.children[st.step],len=p.getTotalLength(),guide=Array.from({length:81},(_,i)=>{const q=p.getPointAtLength(len*i/80);return [q.x*2,q.y*2]});if(traceMatch600([...points,pos(e)],guide)){st.step++;st.passed=st.step===paths.length;paint()}else{paint();f.textContent='もういちど ピンクの まるから なぞろう。'}};c.onpointercancel=c.onlostpointercapture=()=>{pointer=null;points=[]};const clear=app.querySelector('[onclick="clearDraw()"]');if(clear){clear.onclick=()=>{pointer=null;st.step=0;st.passed=false;paint()}}paint();};
const answer621=answer;answer=function(i){if(session?.k==='trace'&&!(traceState621?.z===session&&traceState621.passed))return;return answer621(i)};
finishTrace=function(){if(session?.k==='trace'&&!session.locked&&traceState621?.z===session&&traceState621.passed)answer(0)};

// dev622: one tea-party scene, no unrelated card games or separate preparation screen.
function teaFood622(k){return `<img class="teaArt627" src="assets/tea-627-${k}.png" alt="">`}
function teaRibbon650(){const d=typeof HMDress644!=='undefined'&&HMDress644.items.find(p=>p.id===s.hmDressActive644&&HMDress644.read(s.hmDressOwned644).includes(p.id));return d?d.art:(typeof HMRoom638!=='undefined'&&HMRoom638.art(s.hmRoomCoord638))||sprites240[outfit240()===1?0:outfit240()]}
function teaGuest650(f,happy=false){return f==='mity'?'assets/mity-'+(happy?'happy':'normal')+'.webp':'assets/'+friendLook552(f)}
let teaSpoken622=''; const teaStart622=teaStart357;teaStart357=function(f){stopStoryVoice611();teaSpoken622='';return teaStart622(f)};
teaMenu357=function(){stopStoryVoice611();teaRun357=null;teaSpoken622='';hmPage('おちゃかい',hmScene('room','ribbon')+`<p>だれと おちゃかいを する？</p><div class="teaGuests357 teaPick622">${teaGuests357().map(f=>`<button onclick="teaStart357('${f}')"><img src="${teaGuest650(f)}" alt="">${teaName357(f)}</button>`).join('')}</div><button class="secondary" onclick="hmPersonalRoom()">おへやへ もどる</button>`)};
teaRender357=function(){const r=teaRun357;if(!r)return teaMenu357();const name=teaName357(r.friend),last=r.served.at(-1),msg=last?HMTea1421.reply(r,teaMemory361,last):'どのおやつに しようかな？';const line=r.finished?msg+' '+HMTea358.reply(r.friend,last,true):msg;const guest=r.friend==='aqua'&&r.served.length===1&&teaGuest650(r.friend,true)==='assets/ch-aqua-casual.webp'?'assets/ch-aqua-casual-surprise683.webp':teaGuest650(r.friend,true);hmPage('おちゃかい',`<section class="tea622"><div class="teaStage622" style="background-image:url('assets/bg-tea-623.webp')"><img src="${teaRibbon650()}" alt="リボン"><img class="${r.friend==='mity'?'fairy622':''}" src="${guest}" alt="${name}"><div class="teaTable622">${teaFood622('cup')}${teaFood622('pot')}${r.served.map(teaFood622).join('')}${teaFood622('cup')}</div></div><div class="teaSpeech622" role="status"><strong>${name}</strong><button class="teaReplay628" aria-label="もういちど きく" onclick="speak(this.nextElementSibling.textContent,teaName357(teaRun357.friend))">🔊</button><p>${line}</p></div>${r.finished?'<p class="teaProgress669" role="status">3 / 3 ♡ ごちそうさま！</p><button onclick="teaMenu357()">また おちゃかいを する</button>':`<p class="teaPrompt622">${name}に おやつを えらんでね</p><p class="teaProgress669" role="status">${r.served.length} / 3 おやつ ${HMTea357.foods.map(f=>r.served.includes(f)?"♥":"♡").join(" ")}</p><div class="teaFood622">${HMTea357.foods.map(k=>`<button ${r.served.includes(k)?'disabled':''} onclick="teaServe357('${k}')">${teaFood622(k)}<span>${teaFoods357[k][1]}</span></button>`).join('')}</div>`}<button class="secondary" onclick="hmPersonalRoom()">おへやへ もどる</button></section>`);const m=teaMemory361;if(r.finished)HMTea1421.finish(r,m);if(s.storyAutoVoice611!==false&&teaSpoken622!==r.served.length+":"+line){teaSpoken622=r.served.length+":"+line;speak(line,name)}};

// dev623: keep care conversation and controls together; retain care state.
// The room greeting and meal menu share the same local calendar day.
const dishes1416=[['ケーキ','tea-627-cake.png'],['パン','study723-bread.webp'],['オムライス',''],['くだもの','tea-627-fruit.png']];
function favorite1416(date=new Date()){
 return Math.floor(Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/86400000)%dishes1416.length;
}
const greetings1416=new WeakMap();
function invite1416(owner){
 const needs=careState513(owner.careNeed513),bond=mityBond1413(owner);
 const offers=[
  ['feed','リボン、きょうは '+dishes1416[favorite1416()][0]+' が たべたいな！'],
  ['wash','もこもこの あわで、いっしょに あそぼう！'],
  ['sleep','ふわぁ…… リボン、ねるまで そばに いてね。'],
  ['play','リボン、いっしょに かくれんぼ しようよ！'],
  ['play','おどりを かんがえたよ！ まねっこ できる？']
 ];
 if(bond>=20)offers.push(['play','リボンの おひざ、ちょっと かりても いい？']);
 if(bond>=40)offers.push(['play','あっ、リボンだ！ ぎゅーって しても いい？']);
 const available=offers.filter(([key])=>key==='play'||needs[key]<100);
 const previous=greetings1416.get(owner);
 const choices=available.filter(([,line])=>line!==previous);
 const urgent=choices.filter(([key])=>needs[key]<=35);
 const pool=urgent.length?urgent:choices;
 const line=pool[Math.floor(Math.random()*pool.length)][1];
 greetings1416.set(owner,line);return line;
}
const care623=hmMityLife;hmMityLife=function(){care623();const panel=app.querySelector('.care512'),dialog=app.querySelector('.mity287Dialogue');if(!panel||!dialog)return;const replay=Array.from(dialog.querySelectorAll('button')).find(b=>b.textContent.includes('こえ'));if(replay)replay.remove();const msg=document.createElement('p');msg.className='careMessage513';msg.hidden=true;panel.append(msg);panel.querySelectorAll('.careNeeds513 label').forEach((label,i)=>{const bar=label.querySelector('progress');if(bar)bar.title=String(bar.value)+'%'});if(!careAction648){
 const line=dialog.querySelector('p');
 if(line){line.textContent=invite1416(s);if(s.storyAutoVoice611!==false)speak(storySpeech612(line.innerHTML),'ミティ')}
}};
const talk623=careTalk518;careTalk518=function(){return talk623()};

// dev624: individual dialogue uses named bubbles and the existing voice preference.
function hmReadFriendBubble1015(bubble){if(!bubble)return false;const fallback=hmFriendRun?.f?hmFriendNames[hmFriendRun.f]:'';return hmSpeakLines1015([...bubble.querySelectorAll('p:not(.friendRetry974):not([data-friend-save963])')].map(p=>{const name=p.querySelector('.friendSpeaker624'),copy=p.cloneNode(true);copy.querySelector('.friendSpeaker624')?.remove();let line=storySpeech612(copy.innerHTML),who=name?.textContent||fallback;const split=line.indexOf('：');if(!name&&split>=0){who=line.slice(0,split);line=line.slice(split+1).trim()}return [who,line]}))}
const friendRender624=hmFriendStoryRender;hmFriendStoryRender=function(){friendRender624();const bubble=app.querySelector('.friendBubble620');if(!bubble)return;const lines=[...bubble.querySelectorAll('p')];for(const p of lines){const t=p.textContent,split=t.indexOf('：');if(split<0)continue;const name=document.createElement('strong');name.className='friendSpeaker624';name.textContent=t.slice(0,split);p.textContent=t.slice(split+1);p.prepend(name)}const say=()=>hmReadFriendBubble1015(bubble);const replay=document.createElement('button');replay.className='secondary friendReplay624';replay.textContent='もういちど きく';replay.onclick=say;bubble.append(replay);if(s.storyAutoVoice611!==false)say()};

// dev630: canonical learning navigation; preserve legacy activity handlers.
let studyReturn630=()=>gradeMenu45(s.grade);
const grade630=gradeMenu45;
// dev641: subject tabs are the only entry to subject activities.
gradeMenu45=function(g=s.grade,tab='math'){
 if(!Object.hasOwn(grades45,g))g='1';
 if(!['math','lang','social','science','english'].includes(tab))tab='math';
 grade630(g,['math','lang'].includes(tab)?tab:'math');studyReturn630=()=>gradeMenu45(g,tab);
 const panel=app.querySelector('.academy291'),tabs=panel?.querySelector('.gradeTabs100');if(!tabs)return;
 const names=[['math','算数'],['lang','国語'],['social','社会'],['science','理科'],['english','英語']];
 tabs.replaceChildren();for(const [key,name] of names){const b=document.createElement('button');b.textContent=name;b.className=key===tab?'good':'secondary';b.setAttribute('aria-pressed',String(key===tab));b.onclick=()=>gradeMenu45(g,key);tabs.append(b)}
 panel.querySelectorAll('button[onclick^="gradeMenu45("]').forEach(b=>{const m=b.getAttribute('onclick').match(/gradeMenu45\('([^']+)'/);if(m)b.setAttribute('onclick',`gradeMenu45('${m[1]}','${tab}')`)});
 const unitsGrid=tabs.nextElementSibling?.nextElementSibling;
 if(!['math','lang'].includes(tab)){if(unitsGrid?.classList.contains('grid'))unitsGrid.remove();panel.querySelectorAll('.subjectGames142').forEach(e=>e.remove())}
 const section=document.createElement('section');section.className='studyActivities630';section.innerHTML='<h3>あそびながら まなぼう</h3><div class="grid"></div>';
 const grid=section.lastElementChild, seen=new Set([...panel.querySelectorAll('button[onclick]')].map(b=>b.getAttribute('onclick')));
 function add(icon,name,action){if(seen.has(action))return;seen.add(action);const b=document.createElement('button');b.className='tile';b.textContent=icon+' '+name;b.setAttribute('onclick',action);grid.append(b)}
 const index=names.findIndex(x=>x[0]===tab),keys=subjects71[index][2];
 const langIds=new Set(gameGroups142.lang.flatMap(x=>x[1]));
 for(const [icon,name,fn] of schoolPlay60(g)){const isLang=langIds.has(fn)||/library|writing|kana|letter|read|stroke|partStart|sentStart|feelStart/i.test(fn);const isEnglish=/english|dialog/i.test(fn);if((tab==='lang'&&isLang)||(tab==='math'&&!isLang&&!isEnglish)||(tab==='english'&&isEnglish))add(icon,name,`schoolLaunch60('${g}','${fn}')`)}
 for(const [key,icon,name,desc,fn] of entries71().filter(x=>keys.includes(x[0]))){if(!['math','lang'].includes(tab)||g!=='prep')add(icon,name,fn)}
 if(grid.children.length)panel.append(section);
};
const book630=bookRender78;bookRender78=function(...a){book630(...a);studyReturn630=()=>bookRender78()};
adventureMenu57=function(){return studyReturn630()};subjectOpen71=function(i){return gradeMenu45(s.grade,['math','lang','social','science','english'][i]||'math')};
function leaveStudy630(toHome=false){stopStoryVoice611();finishPartial();if(toHome)home();else studyReturn630()}
const render630=renderQ;renderQ=function(){render630();const z=session,p=app.querySelector('.learning292');if(!z||!p)return;p.classList.add('study630');const nav=document.createElement('div');nav.className='studyNav630';nav.innerHTML='<button onclick="leaveStudy630()">‹ もどる</button><button onclick="leaveStudy630(true)">⌂ ホーム</button>';p.prepend(nav);const meter=p.querySelector('.school400');if(meter){const label=p.querySelector(':scope > small');if(label)label.hidden=true}const reaction=p.querySelector('#reaction27');if(reaction){const b=reaction.querySelector('button');if(b){b.textContent='🔊';b.setAttribute('aria-label','リボンの こえを きく')}}const voice=p.querySelector('button[onclick^="speak"]');if(voice){voice.textContent='🔊';voice.setAttribute('aria-label','もんだいを よみあげる');p.querySelector('.learningQuestion292')?.append(voice)}const obj=p.querySelector('.objects');if(obj&&/^🍓+\s*＋\s*🍓+$/.test(obj.textContent.trim())){const [a,b]=obj.textContent.split('＋');obj.replaceChildren();for(const t of [a,'＋',b]){const e=document.createElement('span');e.textContent=t.trim();e.className=t==='＋'?'plus630':'fruit630';obj.append(e)}obj.classList.add('objects630')}if(s.storyAutoVoice611!==false&&!z.locked&&z.voice630!==z.q){z.voice630=z.q;speak(HMStudy1425.prompt(z))}};

// dev648: speak the final care response once, and stop voice when leaving a screen.
let careAction648=false;
const careAct648=careAct512;careAct512=function(k,...args){const before=careState513(s.careNeed513)[k];careAction648=true;try{careAct648(k,...args)}finally{careAction648=false}const p=app.querySelector('.mity287Dialogue p');if(p&&careState513(s.careNeed513)[k]>before&&s.storyAutoVoice611!==false)speak(storySpeech612(p.innerHTML),'ミティ')};
const home648=home;home=function(...args){stopStoryVoice611();return home648(...args)};
const renderQ648=renderQ;renderQ=function(...args){stopStoryVoice611();return renderQ648(...args)};
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopStoryVoice611()});
window.addEventListener('pagehide',()=>stopStoryVoice611());

// dev664: replay the current care response without changing care state.
const careView664=hmMityLife;hmMityLife=function(){careView664();const d=app.querySelector('.mity287Dialogue');if(!d||!app.querySelector('.care512'))return;const b=document.createElement('button');b.type='button';b.className='secondary';b.textContent='🔊 もういちど きく';b.onclick=()=>{const p=d.querySelector('p');if(p)speak(storySpeech612(p.innerHTML),'ミティ')};d.append(b)};

/* dev977: append two episodes per friend to the current selectable short stories. Preserve all old indices and gallery unlock thresholds. */
for(const [f,episodes] of Object.entries({
 "aqua": [
  [
   "雨あがりの 虹",
   "泉に 小さな 虹が できたよ。リボンちゃん、どんな 曲が 似合うかな？",
   "しずかな 曲かな",
   "元気な 曲かな",
   "虹を 見るたびに、ふたりの 曲を 思い出しそう。",
   "水の しずくの 音から はじめよう。",
   "うん！ 虹の 色みたいに 音を かさねよう。",
   "雨あがりの 泉に 七色の 光が さす。"
  ],
  [
   "海の 本の しおり",
   "海の 本を よんでいるの。まだ 知らない 海が いっぱい！",
   "いっしょに よもう",
   "しおりを 作ろう",
   "つぎの ページを ひらくのが 楽しみね。",
   "この 絵、見て！ お魚の 色が きれいだね。",
   "波の 形の しおりに しようかな。",
   "図書館の 机に 海の 本が ひらいている。"
  ]
 ],
 "flare": [
  [
   "ふたりの ダンス",
   "新しい ダンスが なかなか うまく いかないんだ。",
   "ゆっくり おどろう",
   "手を つないで おどろう",
   "いっしょだと、まちがえても 楽しいね！",
   "うん！ ひとつずつ ステップを 覚えるよ。",
   "リボンちゃん、せーの！",
   "広場に たのしい 音楽が 流れる。"
  ],
  [
   "夕やけの 色",
   "夕やけって 金色と オレンジの ドレスみたい！ どっちの 色が 好き？",
   "金色が 好き",
   "オレンジが 好き",
   "どっちも あたたかい 色だね！",
   "光る ランタンみたいだね。",
   "ちいさな 火の 色だね。",
   "夕やけが お庭を あたたかく 照らす。"
  ]
 ],
 "flora": [
  [
   "小鳥の おきゃくさま",
   "花壇に 小鳥が 来たよ。びっくり させないように したいな。",
   "そっと 見守ろう",
   "すこし はなれて 見よう",
   "小鳥も 安心して すごせたね。",
   "しずかに うたを 聞こうね。",
   "ここなら こわくないね。",
   "花壇の そばで 小鳥が はねている。"
  ],
  [
   "四つ葉の しおり",
   "四つ葉の クローバーを 見つけたの。どうやって 大切に しよう？",
   "しおりに しよう",
   "絵に かこう",
   "この 小さな 幸せ、みんなにも わけたいな。",
   "本を ひらくたびに 思い出せるね。",
   "四つの 葉っぱ、きれいに かきたいな。",
   "フローラが クローバーを そっと 見せてくれる。"
  ]
 ],
 "luna": [
  [
   "雲の むこうの 星",
   "今夜は 星が 見えないね。雲の むこうでは 光っているのかな。",
   "明日 また 見よう",
   "星を 思いうかべよう",
   "見えなくても、星は そこに いるんだね。",
   "晴れたら また いっしょに 見よう。",
   "きみの 好きな 星も 思いうかべて みるね。",
   "窓の 外に やわらかい 雲が 流れる。"
  ],
  [
   "うれしかった こと",
   "夢の ノートに 今日の うれしかった ことを かきたいの。",
   "いっしょに あそんだ こと",
   "みんなの 笑顔",
   "明日も 小さな うれしいことを 見つけようね。",
   "わたしも 楽しかったよ。",
   "笑顔の 絵を かいて おこうかな。",
   "ルーナが 月の 絵の ノートを ひらく。"
  ]
 ],
 "stella": [
  [
   "星の 名前",
   "星を つないだら、ちょうちょ みたいな 形に なったよ！",
   "ちょうちょの 星座",
   "リボンの 星座",
   "ふたりで 見つけた 星座だね！",
   "空を とんでいる みたいだね！",
   "真ん中に ハートを かきたいな！",
   "ステラの 地図に 新しい 星が 並ぶ。"
  ],
  [
   "みんなで 星を 見よう",
   "星の 地図を みんなに 見せたいな。どこで 見るのが いいかな？",
   "お庭で 見よう",
   "お城の 窓から 見よう",
   "みんなの 好きな 星も 聞いてみたいな。",
   "花の かおりも 楽しめそう！",
   "高いところからなら よく 見えるね！",
   "夜空に 小さな 星が きらめく。"
  ]
 ]
}))for(const e of episodes){friendship510[f].push(e.slice(0,5));replies512[f].push(e.slice(5,7));scenes514[f].push(e[7]);}
