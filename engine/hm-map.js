// Navigation only: travel never consumes time or rewards.
const HMMap=Object.freeze({places:Object.freeze([
{id:'room',name:'リボンのおへや',scene:'room',icon:'🎀',hint:'ドレスと宝物',actions:[['きせかえ・かざりつけ','hmPersonalRoom'],['お部屋の家具','roomOpen61']]},
{id:'garden',name:'王国のお庭',scene:'garden',icon:'🌷',hint:'お花と宝物',actions:[['宝物をさがす','garden'],['お花のおてつだい','hmGarden']]},
{id:'library',name:'魔法図書館',scene:'library',icon:'📚',hint:'本とべんきょう',actions:[['宝物をさがす','library'],['学校のべんきょう','bookMenu78'],['魔法のれんしゅう','hmTraining']]},
{id:'square',name:'なかよし広場',scene:'ball',icon:'💗',hint:'仲間に会おう',actions:[['仲間とおはなし','hmFriendClub'],['王国のくらし','hmLifeHub']]},
{id:'shop',name:'星のお店',scene:'shop',icon:'⭐',hint:'ジュエルでお買い物',actions:[['お店へ','hmShop'],['宝物ノート','hmCollection']]},
{id:'gate',name:'冒険の門',scene:'castleNight',icon:'✨',hint:'物語と魔法の冒険',actions:[['魔法のぼうけん','hmAdventureHub'],['ものがたり','hmChapters'],['思い出ノート','hmDiary']]}
]),find(id){return this.places.find(p=>p.id===id)},allowed(id,action){return !!this.find(id)?.actions.some(a=>a[1]===action)}});
// Legacy map data stays available to save/visit compatibility code; no map UI is generated.
function hmWorldMap(){}
function hmMapVisit(id){}
function hmMapAction(id,action){}
