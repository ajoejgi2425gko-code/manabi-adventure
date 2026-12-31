// Friendship keepsake display: independent of purchased furniture.
const HMDisplay=Object.freeze({
 read(raw,owned){return HMKeepsakes.read(raw).filter(f=>HMKeepsakes.read(owned).includes(f))},
 toggle(n,f){if(!HMKeepsakes.read(n.keepsakes).includes(f))return null;const d=this.read(n.displayKeepsakes,n.keepsakes);return {...n,displayKeepsakes:d.includes(f)?d.filter(x=>x!==f):[...d,f]}}
});
const hmDisplayRoom=hmPersonalRoom;
hmPersonalRoom=function(){hmDisplayRoom();const n=hmState(),d=HMDisplay.read(n.displayKeepsakes,n.keepsakes),owned=HMKeepsakes.read(n.keepsakes);app.querySelector('.hmPersonal')?.insertAdjacentHTML('afterend',`<section class="hmDisplay"><h3>友情の 宝物だな</h3><div class="hmDisplayShelf">${d.length?d.map(f=>`<span>${HMKeepsakes.items[f][0]}</span>`).join(''):'<p>大切な 宝物を かざろう。</p>'}</div>${owned.map(f=>`<button aria-pressed="${d.includes(f)}" onclick="hmDisplayToggle('${f}')">${HMKeepsakes.items[f][0]}：${d.includes(f)?'しまう':'かざる'}</button>`).join('')}<button onclick="hmKeepsakeBox()">ゆうじょう アルバムへ</button></section>`)};
function hmDisplayToggle(f){const n=HMDisplay.toggle(hmState(),f);if(n){hmSave(n);hmPersonalRoom()}}
