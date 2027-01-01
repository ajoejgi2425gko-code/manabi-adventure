// Optional daily encounters, no penalties or real-time dependency.
const HMVisits=Object.freeze({
 lines:{aqua:'水の音を いっしょに 聞こう。',flare:'元気な 光を とどけよう！',flora:'小さな 花を 見つけたよ。',luna:'月の おはなしを しよう。',stella:'星に 願いを かけよう。'},
 variants:{aqua:["水の音を いっしょに 聞こう。","泉に うつる 空を 見よう。","水の歌を つくろう。"],flare:["元気な 光を とどけよう！","あたたかい お茶を のもう。","ランタンを みがこう！"],flora:["小さな 花を 見つけたよ。","花の 名前を 考えよう。","葉っぱの お手紙を 作ろう。"],luna:["月の おはなしを しよう。","夢の ノートを 見せてね。","月の形を さがそう。"],stella:["星に 願いを かけよう。","星の 地図を かこう。","きらきらの 石を さがそう。"]},
 line(n,f){return this.variants[f]?.[(n.life.day-1)%3]||""},
 read(r){return {day:Number.isSafeInteger(r?.day)&&r.day>0?r.day:0,done:Object.keys(this.lines).filter(f=>Array.isArray(r?.done)&&r.done.includes(f))}},
 available(n,id,f){const v=this.read(n.visits);return HMRoutine.at(n,id).includes(f)&&!(v.day===n.life.day&&v.done.includes(f))},
 meet(n,id,f){if(!this.available(n,id,f))return null;const v=this.read(n.visits);const done=v.day===n.life.day?v.done:[];return {...n,visits:{day:n.life.day,done:[...done,f]},life:{...n.life,bonds:{...n.life.bonds,[f]:Math.min(HMLife.bondMax,n.life.bonds[f]+1)}}}}
});
const hmVisitsOld=hmMapVisit;hmMapVisit=function(id){hmVisitsOld(id);if(!HMMap.find(id))return;const n=hmState();app.querySelector('.hmNav')?.insertAdjacentHTML('beforebegin',HMRoutine.at(n,id).filter(f=>HMVisits.available(n,id,f)).map(f=>`<div class="hmRoutine"><strong>${hmFriendNames[f]}からの おさそい</strong><p>${HMVisits.line(n,f)}</p><button onclick="hmVisitMeet('${id}','${f}')">いっしょに すごす</button></div>`).join(''))};
function hmVisitMeet(id,f){const n=HMVisits.meet(hmState(),id,f);if(!n)return;hmSave(n);hmPage('きょうの 思い出',hmScene(HMMap.find(id).scene||'room',f)+`<p role="status">${HMVisits.line(n,f)} なかよし度が あがったよ！</p><button onclick="hmMapVisit('${id}')">もどる</button>`)}
