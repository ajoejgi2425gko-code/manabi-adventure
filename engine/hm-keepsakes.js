// Permanent friendship gifts; no spending, expiry or repeated rewards.
const HMKeepsakes=Object.freeze({
 items:{aqua:['水色の貝がら','波の音が 聞こえそう。'],flare:['小さなランタン','あたたかい 光を いつでも。'],flora:['花のしおり','いっしょに 育てた 花の色。'],luna:['月のリボン','すてきな 夢の おまもり。'],stella:['星のチャーム','遠くにいても 同じ 星を。']},
 read(raw){return Object.keys(this.items).filter(f=>Array.isArray(raw)&&raw.includes(f))},
 available(n,f){return Object.hasOwn(this.items,f)&&HMLife.available(n,f)&&n.life.bonds[f]>=5&&HMLetters.read(n.letters).includes(f)},
 collect(n,f){if(!this.available(n,f)||this.read(n.keepsakes).includes(f))return null;return {...n,keepsakes:[...this.read(n.keepsakes),f]}}
});
function hmKeepsakeBox(){const n=hmState(),owned=HMKeepsakes.read(n.keepsakes);hmPage('友情の 宝物箱','<p>仲間からの 大切な 贈り物。いつでも 見られるよ。</p><div class="hmKeepsakeGrid">'+Object.entries(HMKeepsakes.items).map(([f,[name,desc]])=>`<section class="hmRoutine"><strong>${hmFriendNames[f]}</strong>${owned.includes(f)?`<p>🎁 ${name}</p><p>${desc}</p>`:HMKeepsakes.available(n,f)?`<button onclick="hmKeepsakeCollect('${f}')">贈り物を うけとる</button>`:'<p>まだ ひみつだよ</p>'}</section>`).join('')+'</div>')}
function hmKeepsakeCollect(f){const n=HMKeepsakes.collect(hmState(),f);if(n)hmSave(n);hmKeepsakeBox()}
const hmKeepsakeMap=hmMapVisit;hmMapVisit=function(id){hmKeepsakeMap(id);if(id==='room'||id==='square')app.querySelector('.hmNav')?.insertAdjacentHTML('beforebegin','<button onclick="hmKeepsakeBox()">🎁 友情の 宝物箱</button>')};
