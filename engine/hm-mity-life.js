const HMMityLife=Object.freeze({
 actions:{talk:['mityHappy','きょうも いっしょに いられて うれしいな！'],play:['mityExcited','星の かくれんぼ、たのしいね！'],cheer:['mityWink','リボンなら きっと できるよ！'],magic:['mityMagic','小さな 星の 光を とどけるよ。'],rest:['mitySleep','すやすや…… おやすみ。']},
 read(r){return {day:Number.isInteger(r?.day)&&r.day>0?r.day:0,done:Object.keys(this.actions).filter(k=>Array.isArray(r?.done)&&r.done.includes(k)),last:Object.hasOwn(this.actions,r?.last)?r.last:null}},
 act(n,k){if(!Object.hasOwn(this.actions,k))return null;const r=this.read(n.mityLife),day=n.life.day;return {...n,mityLife:{day,done:[...new Set([...(r.day===day?r.done:[]),k])],last:k}}}
});
function hmMityLife(){const n=hmState(),r=HMMityLife.read(n.mityLife),a=HMMityLife.actions[r.last];hmPage('ミティと いっしょ',hmScene('room',['ribbon',a?a[0]:'mity'])+`<p>${a?a[1]:'リボン、きょうは なにを しよう？'}</p><p>きょうの 思い出 ${r.day===n.life.day?r.done.length:0} / 5</p><div class="hmGrid">${Object.entries({talk:'おはなし',play:'いっしょに あそぶ',cheer:'おうえんして',magic:'星の 魔法',rest:'おひるね'}).map(([k,label])=>`<button onclick="hmMityAct('${k}')">${label}</button>`).join('')}</div><button onclick="hmPersonalRoom()">おへやへ</button>`)}
function hmMityAct(k){const n=HMMityLife.act(hmState(),k);if(n){hmSave(n);hmMityLife()}}
const hmMityRoom276=hmPersonalRoom;hmPersonalRoom=function(){hmMityRoom276();app.querySelector('.hmNav')?.insertAdjacentHTML('beforebegin','<button onclick="hmMityLife()">ミティと いっしょ</button>')};
