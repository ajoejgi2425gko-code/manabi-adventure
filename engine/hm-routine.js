// Read-only schedule: visiting never advances time or grants rewards.
const HMRoutine=Object.freeze({
 schedule:{aqua:['library','garden','square'],flare:['garden','gate','square'],flora:['garden','square','library'],luna:['library','square','garden'],stella:['square','library','gate']},
 at(n,id){return Object.keys(this.schedule).filter(f=>HMLife.available(n,f)&&this.schedule[f][n.life.slot]===id)},
 label(n){return `${n.life.day}日目・${['あさ','ひる','よる'][n.life.slot]}`}
});
const hmRoutineMap=hmWorldMap;hmWorldMap=function(){hmRoutineMap();const n=hmState();app.querySelector('.hmWorldMap')?.insertAdjacentHTML('beforebegin',`<div class="hmRoutine"><strong>${HMRoutine.label(n)}</strong><p>時間によって 仲間の いる場所が かわるよ。</p><button onclick="hmRoutineWait()">少し やすむ</button></div>`);const tiles=app.querySelectorAll('.hmMapTile');HMMap.places.forEach((p,i)=>{const names=HMRoutine.at(n,p.id).map(f=>hmFriendNames[f]);if(names.length)tiles[i]?.insertAdjacentHTML('beforeend',`<small class="hmMeet">♡ ${names.join('・')}</small>`)})};
const hmRoutineVisit=hmMapVisit;hmMapVisit=function(id){if(!HMMap.find(id))return;hmRoutineVisit(id);const n=hmState();app.querySelector('.hmNav')?.insertAdjacentHTML('beforebegin',HMRoutine.at(n,id).map(f=>`<div class="hmRoutine">${HMArt254[f]?hmScene(HMMap.find(id).scene||'room',f):''}<strong>${hmFriendNames[f]}が いるよ！</strong><button onclick="hmRoutineTalk('${id}','${f}')">おはなしする</button></div>`).join(''))};
function hmRoutineTalk(id,f){if(!HMRoutine.at(hmState(),id).includes(f))return;hmKingdomAction('talk',f)}
function hmRoutineWait(){const n=hmState();n.life=HMLife.act(n,'wait');hmSave(n);hmWorldMap()}
