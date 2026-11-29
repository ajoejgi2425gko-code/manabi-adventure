// Optional exploration: independent data and deterministic state transitions.
const Explore248=Object.freeze({
 places:Object.freeze([
 {name:'ひかりの おにわ',art:'assets/royal-garden.webp',items:['はなびらの しおり','にじの しずく','ひかりの たね'],lines:['ミティ：お花の あいだに なにか あるよ！','ミティ：にじの ひかりを みつけたね！','ミティ：たいせつに もって かえろうね。']},
 {name:'ほしの としょかん',art:'assets/magic-library.webp',items:['ほしの しおり','つきの ペン','ゆめの ほん'],lines:['ミティ：本の あいだに 星が かくれていたよ。','ミティ：お月さまの ペンだ！','ミティ：どんな おはなしが あるのかな？']}
 ]),
 read(raw){return this.places.map((p,i)=>p.items.map((_,j)=>raw?.[i]?.[j]===true))},
 find(raw,i,j){if(!Number.isInteger(i)||!Number.isInteger(j)||!this.places[i]?.items[j])return null;const next=this.read(raw);next[i][j]=true;return next;}
});
function explore248(i=-1){finishPartial();const state=Explore248.read(s.explore248);const p=Explore248.places[i];app.innerHTML=`<section class="panel explore248"><h2>${p?p.name:'ミティと たからさがし'}</h2>${p?`<img class="exploreArt248" src="${p.art}" alt="${p.name}"><p>すきな ばしょを しらべよう！</p>${p.items.map((x,j)=>`<button onclick="find248(${i},${j})">${['ひだり','まんなか','みぎ'][j]}を しらべる ${state[i][j]?'♡':''}</button>`).join('')}<p id="exploreReply248" role="status"></p><button onclick="explore248()">ほかの ばしょへ</button>`:Explore248.places.map((x,j)=>`<button class="explorePlace248" onclick="explore248(${j})"><img src="${x.art}" alt=""><span>${x.name}　${state[j].filter(Boolean).length}/3</span></button>`).join('')}<button onclick="exploreAlbum248()">みつけた たからもの</button>${nav230('')}</section>`;}
function find248(i,j){const next=Explore248.find(s.explore248,i,j);if(!next)return;s.explore248=next;save();explore248(i);document.getElementById('exploreReply248').textContent=Explore248.places[i].lines[j]+' '+Explore248.places[i].items[j]+' を みつけたよ！';}
function exploreAlbum248(){finishPartial();const state=Explore248.read(s.explore248);app.innerHTML=`<section class="panel explore248"><h2>たからもの ノート</h2>${Explore248.places.map((p,i)=>`<h3>${p.name}</h3>${p.items.map((x,j)=>`<p>${state[i][j]?'♡ '+x:'☆ まだ ひみつ'}</p>`).join('')}`).join('')}<button onclick="explore248()">たからさがしへ</button>${nav230('')}</section>`;}
const mapBase248=journeyMap;journeyMap=function(){mapBase248();app.querySelector('.kingdom222 h2')?.insertAdjacentHTML('afterend','<button onclick="explore248()">ミティと たからさがし</button>')};
const albumBase248=album242;album242=function(){albumBase248();app.querySelector('.activity242 nav')?.insertAdjacentHTML('beforebegin','<button onclick="exploreAlbum248()">たからもの ノート</button>')};
