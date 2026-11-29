// Optional room visits, one souvenir memory per friend, no currency or time cost.
const HMRoomGuests=Object.freeze({
 stories:{aqua:['貝がらを 耳に あててみよう。','海の 音みたい！'],flare:['ランタンを ともそう！','おへやが あたたかいね。'],flora:['花のしおりを 見せてね。','ふたりの お花だね。'],luna:['月のリボンを かざろう。','いい夢が 見られそう。'],stella:['星のチャームを 見よう。','おへやにも 星が あるね。']},
 read(raw){return Object.keys(this.stories).filter(f=>Array.isArray(raw)&&raw.includes(f))},
 available(n,f){return Object.hasOwn(this.stories,f)&&HMLife.available(n,f)&&HMDisplay.read(n.displayKeepsakes,n.keepsakes).includes(f)},
 visit(n,f){if(!this.available(n,f))return null;return {...n,roomGuests:this.read([...this.read(n.roomGuests),f])}}
});
const hmGuestRoom=hmPersonalRoom;
hmPersonalRoom=function(){hmGuestRoom();const n=hmState();app.querySelector('.hmDisplay')?.insertAdjacentHTML('afterend',`<section class="hmRoutine"><h3>おともだちを よぼう</h3><p>宝物を かざると、その 仲間を おへやに よべるよ。</p>${Object.keys(HMRoomGuests.stories).filter(f=>HMRoomGuests.available(n,f)).map(f=>`<button onclick="hmGuestVisit('${f}')">${hmFriendNames[f]}を よぶ ${n.roomGuests.includes(f)?'♡':''}</button>`).join('')}<button onclick="hmGuestAlbum()">おへやの 思い出</button></section>`)};
function hmGuestVisit(f){const n=HMRoomGuests.visit(hmState(),f);if(!n)return;hmSave(n);hmPage('おへやで いっしょに',hmScene('room',['ribbon',f])+`<p>${hmFriendNames[f]}：${HMRoomGuests.stories[f][0]}</p><p>リボン：${HMRoomGuests.stories[f][1]}</p><button onclick="hmPersonalRoom()">おへやへ</button>`)}
function hmGuestAlbum(){const n=hmState();hmPage('おへやの 思い出',n.roomGuests.map(f=>`<section class="hmRoutine"><strong>${hmFriendNames[f]}</strong><p>${HMRoomGuests.stories[f][0]}</p></section>`).join('')+'<button onclick="hmPersonalRoom()">おへやへ</button>')}
