// Navigation only: travel never consumes time or rewards.
const HMMap=Object.freeze({places:Object.freeze([
{id:'room',name:'リボンのおへや',scene:'room',icon:'🎀',hint:'ドレスと宝物',actions:[['きせかえ・かざりつけ','hmPersonalRoom'],['お部屋の家具','roomOpen61']]},
{id:'garden',name:'王国のお庭',scene:'garden',icon:'🌷',hint:'お花と宝物',actions:[['宝物をさがす','garden'],['お花のおてつだい','hmGarden']]},
{id:'library',name:'魔法図書館',scene:'library',icon:'📚',hint:'本とべんきょう',actions:[['宝物をさがす','library'],['学校のべんきょう','bookMenu78'],['魔法のれんしゅう','hmTraining']]},
{id:'square',name:'なかよし広場',scene:'ball',icon:'💗',hint:'仲間に会おう',actions:[['仲間とおはなし','hmFriendClub'],['王国のくらし','hmLifeHub']]},
{id:'shop',name:'星のお店',scene:'library',icon:'⭐',hint:'星のかけらでお買い物',actions:[['お店へ','hmShop'],['宝物ノート','hmCollection']]},
{id:'gate',name:'冒険の門',scene:'castleNight',icon:'✨',hint:'物語と魔法の冒険',actions:[['魔法のぼうけん','hmAdventureHub'],['ものがたり','hmChapters'],['思い出ノート','hmDiary']]}
]),find(id){return this.places.find(p=>p.id===id)},allowed(id,action){return !!this.find(id)?.actions.some(a=>a[1]===action)}});
function hmWorldMap(){hmPage('七色の王国 地図','<p>すきな 場所を えらんでね。移動しても 時間は へらないよ。</p><div class="hmMapBanner282"><span>七色の魔法石</span><strong>七色の王国</strong><small>きょうは どこへ いこう？</small></div><div class="hmWorldMap hmMap282">'+HMMap.places.map(p=>`<button class="hmMapTile" onclick="hmMapVisit('${p.id}')">${p.scene?`<span class="hmMapThumb" style="background-image:url('${HMAssets.scene(p.scene)}')"></span>`:`<span class="hmMapSymbol" aria-hidden="true">${p.icon}</span>`}<strong>${p.name}</strong><small>${p.hint}</small><span class="hmMapGo282">ここへ いく ›</span></button>`).join('')+'</div>')}
function hmMapVisit(id){const p=HMMap.find(id);if(!p)return;hmPage(p.name,(p.scene?hmScene(p.scene,'ribbon'):`<div class="hmMapSymbol" aria-hidden="true">${p.icon}</div>`)+`<p>${p.hint}</p>`+p.actions.map(([label,action])=>`<button onclick="hmMapAction('${id}','${action}')">${label}</button>`).join(''))}
function hmMapAction(id,action){if(!HMMap.allowed(id,action))return;const routes={hmPersonalRoom,roomOpen61,garden:()=>hmExplorePlace('garden'),library:()=>hmExplorePlace('library'),hmGarden:()=>hmGarden(),bookMenu78,hmTraining,hmFriendClub,hmLifeHub,hmShop,hmCollection,hmAdventureHub,hmChapters,hmDiary};routes[action]?.()}
const hmMapOldPage=hmPage;hmPage=function(title,body){hmMapOldPage(title,body);app.querySelector('.hmNav')?.insertAdjacentHTML('afterbegin','<button onclick="hmWorldMap()">王国の 地図</button>')};
const hmMapOldHub=hmHub;hmHub=function(){hmMapOldHub();app.querySelector('.hmGrid')?.insertAdjacentHTML('afterbegin','<button onclick="hmWorldMap()">王国の 地図を ひらく</button>')};
hmExploreMap=hmWorldMap;
