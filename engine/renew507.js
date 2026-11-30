/* Free study: independent grade selection, explicit arithmetic levels, existing rewards. */
const HMStudy507={levels:['やさしい','ふつう','むずかしい','おまかせ'],keys:['add','sub'],level(v){return Number.isInteger(v)&&v>=0&&v<=3?v:1},math(k,l,rand){let a,b;if(k==='add'){if(l===0){a=rand(1,9);b=rand(1,10-a)}else if(l===1){a=rand(6,9);b=rand(11-a,9)}else{a=rand(12,89);b=rand(10,99-a)}}else{if(l===0){a=rand(2,10);b=rand(1,a-1)}else if(l===1){a=rand(11,18);b=rand(a-9,9)}else{a=rand(21,99);b=rand(11,a-1)}}const c=k==='add'?a+b:a-b;return {a,b,c,text:`${a} ${k==='add'?'＋':'－'} ${b} = ?`}}};
if(typeof module!=='undefined')module.exports=HMStudy507;
if(typeof hmPractice295!=='undefined'){
function studyPrefs507(){const p=s.study507||{};return {grade:/^[1-6]$/.test(p.grade)?p.grade:(/^[1-6]$/.test(s.grade)?s.grade:'1'),subject:p.subject==='language'?'language':'math',level:HMStudy507.level(p.level)}}
function studySet507(k,v){const p=studyPrefs507();if(k==='grade'&&/^[1-6]$/.test(v))p.grade=v;if(k==='subject'&&['math','language'].includes(v))p.subject=v;if(k==='level')p.level=HMStudy507.level(Number(v));s.study507=p;save();hmPractice295()}
function studyKeys507(p){return [...new Set([...gradeKeys45(p.grade),...(p.subject==='math'&&p.grade==='1'?['add','sub']:[])])].filter(k=>units[k]&&schoolGroup416(`start('${k}')`)===p.subject)}
const question507=question;question=function(k){const p=studyPrefs507();if(session?.free507&&session.k===k&&HMStudy507.keys.includes(k)){const q=HMStudy507.math(k,p.level===3?studyAdaptive509(k).level:p.level,r);return make(q.text,q.c,[q.c+1,Math.max(0,q.c-1),q.c+2],'','10の まとまりを つかって かんがえよう。')}return question507(k)};
function studyAdaptive509(k){const v=s.studyAdaptive509?.[k]||{};return {level:Number.isInteger(v.level)&&v.level>=0&&v.level<=2?v.level:1,run:Number.isInteger(v.run)&&v.run>=0&&v.run<3?v.run:0,miss:Number.isInteger(v.miss)&&v.miss>=0&&v.miss<2?v.miss:0}}
const answer509=answer;answer=function(i){const z=session,was=z?.locked;answer509(i);if(!z||was||!z.locked||!z.free507||z.preview||studyPrefs507().level!==3||!HMStudy507.keys.includes(z.k))return;const a=studyAdaptive509(z.k);if(z.miss){a.run=0;a.miss++;if(a.miss>=2){a.level=Math.max(0,a.level-1);a.miss=0}}else{a.miss=0;a.run++;if(a.run>=3){a.level=Math.min(2,a.level+1);a.run=0}}s.studyAdaptive509={...s.studyAdaptive509,[z.k]:a};save()};
function studyStart507(k){if(!studyKeys507(studyPrefs507()).includes(k))return;start(k);if(!session||session.k!==k)return;session.free507=true;session.school394={owner:s,before:hmWallet295().jewels};if(HMStudy507.keys.includes(k)){session.q=question(k);session.seen=[practiceKey430(session.q)]}renderQ()}
hmPractice295=function(){const p=studyPrefs507();hmPage('すきな べんきょう',hmWalletCard295().replace('<button onclick="hmPractice295()">魔法の れんしゅうで あつめる</button>','')+`<p>5もんに チャレンジ！ すきな 学年と べんきょうを えらぼう。</p><label>学年 <select id="studyGrade507" onchange="studySet507('grade',this.value)">${['1','2','3','4','5','6'].map(g=>`<option value="${g}" ${g===p.grade?'selected':''}>小学${g}年</option>`).join('')}</select></label><div class="school394"><button aria-pressed="${p.subject==='math'}" onclick="studySet507('subject','math')">さんすう</button><button aria-pressed="${p.subject==='language'}" onclick="studySet507('subject','language')">こくご</button></div>${p.subject==='math'&&p.grade==='1'?`<label>たしざん・ひきざんの むずかしさ <select id="studyLevel507" onchange="studySet507('level',this.value)">${HMStudy507.levels.map((n,i)=>`<option value="${i}" ${i===p.level?'selected':''}>${n}</option>`).join('')}</select></label><p>おまかせは 3かい つづけて せいかいすると むずかしくなるよ。たしざんと ひきざんは べつべつに れんしゅうするよ。</p>`:''}<div class="school394">${studyKeys507(p).map(k=>`<button onclick="studyStart507('${k}')">${units[k][1]}</button>`).join('')}</div><button onclick="bookMenu78()">教科書から えらぶ</button><button onclick="libraryStart55(studyPrefs507().grade)">漢字の 練習</button><button class="secondary" onclick="home()">ホームへ</button>`)};
const play507=hmPlay301;hmPlay301=function(){play507();app.querySelector('.choices301 button[onclick="hmFarm300()"]')?.remove()};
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
function friendshipRender510(){const r=friendshipRun510;if(!r||r.owner!==s)return;const d=friendship510[r.f][r.i];hmPage(d[0],hmScene('room',['ribbon',hmFriendReaction(r.f,'talk')])+`<p>${HMKingdomData.friends[r.f].name}：${d[1]}</p>`+(r.choice===null?`<button onclick="friendshipPick510(0)">${d[2]}</button><button onclick="friendshipPick510(1)">${d[3]}</button>`:`<p>リボン：${d[2+r.choice]}</p><p>${HMKingdomData.friends[r.f].name}：${d[4]}</p><button onclick="friendshipFinish510()">思い出に のこす</button>`)+`<button onclick="friendshipRun510=null;hmFriendClub()">もどる</button>`)}
function friendshipPick510(i){const r=friendshipRun510;if(!r||r.owner!==s||r.choice!==null||![0,1].includes(i))return;r.choice=i;friendshipRender510()}
function friendshipFinish510(){const r=friendshipRun510;if(!r||r.owner!==s||r.choice===null)return;const n=hmState(),p=friendshipRead510(n.friendship510);if(!HMLife.available(n,r.f)||p[r.f].length!==r.i)return;p[r.f].push(r.choice);n.friendship510=p;n.life.bonds[r.f]=Math.min(20,n.life.bonds[r.f]+1);friendshipRun510=null;hmSave(n);friendshipBook510(r.f)}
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
careAct512=function(k){if(!Object.hasOwn(careNeed513,k)||!app.querySelector('.care512'))return;const v=careState513(s.careNeed513);if(v[k]>=100){app.querySelector('.careMessage513').textContent='いまは もう だいじょうぶだよ。';return}for(const j of Object.keys(v))v[j]=j===k?Math.min(100,v[j]+40):Math.max(20,v[j]-8);s.careNeed513=v;careOld513(k)};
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
function careLevel518(){const c=careRead512(s.care512);return Math.max(1+Math.floor(Math.sqrt(4*Math.min(...Object.values(c.counts)))),Number.isSafeInteger(s.careLevel516)?Math.max(1,Math.min(200,s.careLevel516)):1,HMMity333.level(s.hmMityTreat330))}
const careScreen518=hmMityLife;
hmMityLife=function(){careScreen518();const panel=app.querySelector('.care512');if(!panel)return;const level=careLevel518();if(s.careLevel516!==level){s.careLevel516=level;save()}panel.querySelector('h3').textContent=`おせわ レベル ${level}`;const owned=HMCatalog349.read(s.hmCatalog349).owned;const desc={feed:'おなかが すいたら',wash:'きれいに しよう',play:owned.includes('pettoy')?'おもちゃで あそぼう':'いっしょに あそぼう',sleep:owned.includes('petbed')?'ベッドで おやすみ':'ゆっくり おやすみ'};for(const [k,t] of Object.entries(desc)){const b=panel.querySelector(`button[onclick="careAct512('${k}')"] small`);if(b)b.textContent=t}panel.insertAdjacentHTML('beforeend',`<p>${level>=3?'ぼうけんでも ミティが おてつだい！':'おせわ レベル3で ぼうけんも おてつだい！'}</p><button onclick="careTalk518()">ミティに はなしかける</button>`)};
function careTalk518(){if(!app.querySelector('.care512'))return;const n=HMMityLife.act(hmState(),'talk');if(n)hmSave(n);const p=app.querySelector('.mity287Dialogue p');if(p)p.textContent='いっしょに いてくれて ありがとう！'}
// Purchased toys and beds remain owned; purchase completion returns to care.
pet351Start=function(id){if(!['petbed','pettoy'].includes(id)||!HMCatalog349.read(s.hmCatalog349).owned.includes(id))return;hmMityLife();careAct512(id==='petbed'?'sleep':'play')};
const homeCare518=home;home=function(){homeCare518();const b=app.querySelector('.choices301 button[onclick="hmMityLife()"]');if(b){const h=b.querySelector('strong');if(h)h.textContent='ミティの おせわ';const d=b.querySelector('small');if(d)d.textContent='ごはん・おふろ・あそぶ・ねんね'}};
