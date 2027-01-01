/* dev710: persistent event CG gallery. Unlock only real event illustrations. */
const HMCG710=Object.freeze({
"cg-nocturne-lantern.png":["夜の ランタン","ものがたり"],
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
 'cg-forest1449.png':["森からの手紙", 'ものがたり'],
 'cg757-c3e3.webp':["迷子の小鳥", 'ものがたり'],
 'cg757-c4e1.webp':["眠れない夜", 'ものがたり'],

 'cg745-c1e1.webp':["窓辺の星", "ものがたり"],
 'cg-spring1457.png':["はじめての共闘", "ものがたり"],
 'cg745-c2e3.webp':["小さな火の精", "ものがたり"],
 'cg745-c2e1.webp':["消えたランタン", "ものがたり"],
 'cg745-c1e5.webp':["ふたりの約束", "ものがたり"],
 'cg745-c2e2.webp':["赤いリボンの少女", "ものがたり"],

 'cg-shop749.webp':['星の宝物店初訪問','であい'],
 'cg-room749.webp':['自分のお部屋','であい'],
 'cg-garden749.webp':['色をなくした庭','ものがたり'],
 'cg-flare-transform1469.png':['フレアの はじめての へんしん','ものがたり'],
 'cg-flora-transform1469.png':['フローラの はじめての へんしん','ものがたり'],
 'cg-luna-transform1469.png':['ルーナの はじめての へんしん','ものがたり'],
 'cg-stella-transform1469.png':['ステラの はじめての へんしん','ものがたり'],
 'cg-aqua-transform1396.png':['アクアの はじめての へんしん','ものがたり'],
 'cg-ribbon-heart1396.png':['リボンの ハートの ひかり','ぼうけん'],
 'cg-aqua749.webp':['水色の出会い','ものがたり'],
 'cg-school1449.png':['魔法学校初訪問','であい'],

 'cg-transform743.webp':['はじめての へんしん','であい'],
 'cg-arrival742.webp':['王国へ ようこそ','であい'],
 'cg-eclipse.webp':['エクリプス','ものがたり'],
 'cg-flare-magic.webp':['フレアの まほう','ぼうけん'],
 'cg-flora-magic.webp':['フローラの まほう','ぼうけん'],
 ...Object.fromEntries(Object.entries(HMFriendCG).map(([f,[file,title]])=>[file,[title,'なかま']])),
 "cg-bell1457.png":["ルルの鈴", 'ものがたり'],
 "cg-chart1449.png":["星の手紙", 'ものがたり'],
 "cg760-c5e3.webp":["騎士の灯台", 'ものがたり'],
});
// Older crops share the same discovery with the current illustration.
const cgAliases710=new Map([
 ["cg745-c1e4.webp","cg-spring1457.png"],
 ["cg760-c4e3.webp","cg-bell1457.png"],
 ["cg757-c3e1.webp","cg-forest1449.png"],
 ["cg760-c5e1.webp","cg-chart1449.png"],
 ["cg-school749.webp","cg-school1449.png"],
 ['cg745-c1e2.webp','cg-garden749.webp'],
 ['cg745-c1e3.webp','cg-aqua749.webp'],
 ['cg745-school.webp','cg-school1449.png']
]);
function cgRead710(raw){return Array.isArray(raw)?[...new Set(raw.map(f=>cgAliases710.get(f)??f).filter(x=>typeof x==='string'&&Object.hasOwn(HMCG710,x)))]:[]}
function cgUnlock710(file,owner=s){if(owner!==s||!Object.hasOwn(HMCG710,file))return false;const a=cgRead710(s.eventCG710);if(a.includes(file))return false;const had=Object.hasOwn(s,"eventCG710"),old=s.eventCG710;s.eventCG710=[...a,file];let ok=false;try{ok=save()!==false}catch{/* Let the album offer a retry. */}if(!ok){if(had)s.eventCG710=old;else delete s.eventCG710;return false}return true}
function cgMigrate710(){return cgRead710(s.eventCG710)} // preserve all recorded unlocks; no inference from completion alone.
function cgCapture710(owner){for(const img of app.querySelectorAll('.hmCG259 img')){const file=img.getAttribute('src')?.match(/^assets\/(cg-[a-z0-9-]+\.webp)$/)?.[1];if(!file||!Object.hasOwn(HMCG710,file))continue;const ready=()=>{if(owner===s&&app.contains(img)&&img.naturalWidth>0&&img.getClientRects().length&&cgUnlock710(file,owner)){const note=document.createElement('span');note.className='cgNotice710';note.setAttribute('role','status');note.textContent='♡ アルバムに のこしたよ！';img.parentElement.append(note)}};if(img.complete)ready();else img.addEventListener('load',ready,{once:true})}}
function cgAlbum710(){const a=cgMigrate710();hmPage('おもいで アルバム',`<section class="cgAlbum710"><p>であった えを もういちど みよう！ <strong>${a.length} / ${Object.keys(HMCG710).length} まい</strong></p><div class="cgGrid710">${Object.entries(HMCG710).map(([file,[title,category]],i)=>a.includes(file)?`<button data-cg710="${file}" onclick="cgView710('${file}')" aria-label="${esc(title)}"><img src="assets/${file}" alt="${esc(title)}"><span>${esc(title)}</span></button>`:`<div class="cgLocked710" aria-label="まだ みていない え ${i+1}"><span aria-hidden="true">♡</span><small>まだ ひみつ</small></div>`).join('')}</div><button class="secondary" onclick="cgOldDiary710()">なかまとの おはなしを よむ</button><button onclick="hmChapters()">ものがたりへ もどる</button></section>`)}
function cgView710(file){const seen=cgMigrate710(),a=Object.keys(HMCG710).filter(k=>seen.includes(k));if(!a.includes(file))return;const [title,category]=HMCG710[file],i=a.indexOf(file);hmPage('おもいでの え',`<section class="cgView710"><img src="assets/${file}" alt="${esc(title)}"><h3>${esc(title)}</h3><p>${category} · ${i+1} / ${a.length}</p><div class="cgNav710"><button ${i===0?'disabled':''} onclick="cgView710('${a[i-1]||file}')">‹ まえ</button><button onclick="cgAlbum710()">アルバム</button><button ${i===a.length-1?'disabled':''} onclick="cgView710('${a[i+1]||file}')">つぎ ›</button></div></section>`)}
const cgOldDiary710=hmDiary;
hmDiary=cgAlbum710;
(function(){
 const story=hmRender;hmRender=function(){if(hmRun?.owner!==s)return;story();cgCapture710(s)};
 const adventure=hmAdventureRender;hmAdventureRender=function(message=''){if(hmAdventureRun?.owner!==s)return;adventure(message);cgCapture710(s)};
 const friend=friendshipRender510;friendshipRender510=function(){if(friendshipRun510?.owner!==s)return;friend();cgCapture710(s)};
 const outing=hmFriendStoryRender;hmFriendStoryRender=function(){if(hmFriendRun?.owner!==s)return;outing();if(!hmFriendRun?.replay914)cgCapture710(s)};
 const kingdom=hmKingdomAction;hmKingdomAction=function(a,b,c){const result=kingdom(a,b,c);if(a==='event'&&result!==false)cgCapture710(s);return result};
 const play=hmPlay301;hmPlay301=function(){play();const list=app.querySelector('.choices301');if(list&&!list.querySelector('button[onclick="hmDiary()"]')){const art=cgMigrate710()[0];list.insertAdjacentHTML('beforeend',hmChoice301('おもいで アルバム','あつめた えを みる','hmDiary()',art||'ribbon-room.webp'))}};
 const club=hmFriendClub;hmFriendClub=function(){club();const panel=app.querySelector('.hmPanel');if(!panel)return;let b=panel.querySelector('button[onclick="hmDiary()"]');if(!b){b=document.createElement('button');b.className='secondary';b.onclick=()=>hmDiary();panel.append(b)}b.textContent='おもいで アルバム'};
})();


/* dev959: confirm the image is still on the active page before recording it. */
function cgPresent959(img,scene,file,owner,valid,decorate=()=>{}){
 let shown=false;
 const current=()=>owner===s&&scene.isConnected&&valid();
 const record=()=>{
  if(!current()||!scene.contains(img))return;
  if(cgRead710(owner.eventCG710).includes(file))return;
  if(cgUnlock710(file,owner)){
   scene.parentElement?.querySelector('.cgRetry959')?.remove();
   const notice=document.getElementById('notice');
   if(notice?.textContent==='プロフィールを保存できません。保護者画面からバックアップしてください。')notice.textContent='';
   return;
  }
  if(scene.parentElement?.querySelector('.cgRetry959'))return;
  const retry=document.createElement('button');
  retry.type='button';retry.className='cgRetry959';
  retry.textContent='えを もういちど ほぞん';
  retry.onclick=()=>{if(!current()||!retry.isConnected)return;retry.remove();record()};
  const host=scene.parentElement?.querySelector('.hmDialog,.replayDialog759,.branchControls780');
  if(host){retry.classList.add('cgRetry960');host.append(retry)}else scene.after(retry);
 };
 const ready=()=>{
  if(shown||!current()||!img.naturalWidth)return;
  shown=true;scene.replaceChildren(img);decorate();record();
 };
 img.addEventListener('load',ready,{once:true});
 if(img.complete)queueMicrotask(ready);
}
