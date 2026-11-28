const HMHide=Object.freeze({
 places:['カーテン','クッション','たからばこ'],
 start(random=Math.random){return {target:Math.min(2,Math.max(0,Math.floor(random()*3))),tried:[],won:false}},
 guess(r,i){if(!r||r.won||!Number.isInteger(i)||i<0||i>2||r.tried.includes(i))return null;return {...r,tried:[...r.tried,i],won:i===r.target}}
});
let hmHideRound=null;
function hmHideStart(){hmHideRound=HMHide.start();hmHideRender()}
function hmHideRender(){const r=hmHideRound;if(!r)return hmMityLife();const message=r.won?'みつかっちゃった！ また あそぼうね！':r.tried.length?'ここには いないよ。ほかを さがそう！':'ミティは どこかな？';hmPage('星の かくれんぼ',hmScene('room',r.won?['ribbon','mityExcited']:['ribbon'])+`<p role="status">${message}</p><div class="hmHideGrid">${HMHide.places.map((p,i)=>`<button ${r.won||r.tried.includes(i)?'disabled':''} onclick="hmHideGuess(${i})"><span aria-hidden="true">${['🪟','🛋️','🎁'][i]}</span>${p}${r.tried.includes(i)?(i===r.target?'・みつけた！':'・いなかった'):''}</button>`).join('')}</div>${r.won?'<button onclick="hmHideStart()">もういちど あそぶ</button>':''}<button onclick="hmMityLife()">ミティの ところへ</button>`)}
function hmHideGuess(i){const r=HMHide.guess(hmHideRound,i);if(!r)return;hmHideRound=r;if(r.won){const n=HMMityLife.act(hmState(),'play');if(n)hmSave(n)}hmHideRender()}
const hmHideOldAct=hmMityAct;hmMityAct=function(k){if(k==='play')return hmHideStart();return hmHideOldAct(k)};
