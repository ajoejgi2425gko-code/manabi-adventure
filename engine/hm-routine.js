// Read-only schedule: visiting never advances time or grants rewards.
const HMRoutine=Object.freeze({
 schedule:{aqua:['library','garden','square'],flare:['garden','gate','square'],flora:['garden','square','library'],luna:['library','square','garden'],stella:['square','library','gate']},
 at(n,id){return Object.keys(this.schedule).filter(f=>HMLife.available(n,f)&&this.schedule[f][n.life.slot]===id)},
 label(n){return `${n.life.day}日目・${['あさ','ひる','よる'][n.life.slot]}`}
});
// Preserve the old schedule reader, but retire its independent screens and time-advance operation.
function hmRoutineTalk(id,f){}
function hmRoutineWait(){}
