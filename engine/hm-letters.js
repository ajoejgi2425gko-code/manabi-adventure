// Profile-local keepsakes, no currency rewards or expiry.
const HMLetters=Object.freeze({
 messages:{aqua:'リボンと 聞いた 水の音、わすれないよ。',flare:'いっしょに いると 元気が 出るよ！',flora:'ふたりの 花が 咲きますように。',luna:'すてきな 夢を 見てね。',stella:'いつも 同じ 星を 見ているよ。'},
 read(raw){return Object.keys(this.messages).filter(f=>Array.isArray(raw)&&raw.includes(f))},
 available(n,f){return Object.hasOwn(this.messages,f)&&HMLife.available(n,f)&&n.life.bonds[f]>=3},
 collect(n,f){if(!this.available(n,f)||this.read(n.letters).includes(f))return null;return {...n,letters:[...this.read(n.letters),f]}}
});
function hmLetterBox(){const n=hmState();hmPage('仲間からの お手紙','<p>仲良くなると お手紙が とどくよ。いつでも 読みかえせるよ。</p>'+Object.keys(HMLetters.messages).filter(f=>HMLetters.available(n,f)||HMLetters.read(n.letters).includes(f)).map(f=>`<div class="hmRoutine"><strong>${hmFriendNames[f]}</strong>${HMLetters.read(n.letters).includes(f)?`<p>${HMLetters.messages[f]}</p>`:`<button onclick="hmLetterCollect('${f}')">お手紙を ひらく</button>`}</div>`).join('')+(!Object.keys(HMLetters.messages).some(f=>HMLetters.available(n,f)||HMLetters.read(n.letters).includes(f))?'<p>まだ お手紙は ないよ。仲間と あそぼう！</p>':''))}
function hmLetterCollect(f){const n=HMLetters.collect(hmState(),f);if(n)hmSave(n);hmLetterBox()}
const hmLetterMap=hmMapVisit;hmMapVisit=function(id){hmLetterMap(id);if(id==='room'||id==='square')app.querySelector('.hmNav')?.insertAdjacentHTML('beforebegin','<button onclick="hmLetterBox()">💌 お手紙ノート</button>')};
