// Optional exploration: independent data and deterministic state transitions.
const Explore248=Object.freeze({
 places:Object.freeze([
 {name:'ひかりの おにわ',art:'assets/royal-garden.webp',items:['はなびらの しおり','にじの しずく','ひかりの たね'],lines:['ミティ：お花の あいだに なにか あるよ！','ミティ：にじの ひかりを みつけたね！','ミティ：たいせつに もって かえろうね。']},
 {name:'ほしの としょかん',art:'assets/magic-library.webp',items:['ほしの しおり','つきの ペン','ゆめの ほん'],lines:['ミティ：本の あいだに 星が かくれていたよ。','ミティ：お月さまの ペンだ！','ミティ：どんな おはなしが あるのかな？']}
 ]),
 read(raw){return this.places.map((p,i)=>p.items.map((_,j)=>raw?.[i]?.[j]===true))},
 find(raw,i,j){if(!Number.isInteger(i)||!Number.isInteger(j)||!this.places[i]?.items[j])return null;const next=this.read(raw);next[i][j]=true;return next;}
});
// Retain Explore248 for old save compatibility; the old independent UI is retired.
function explore248(){return hmFriendClub()}
function find248(){return hmFriendClub()}
function exploreAlbum248(){return hmFriendClub()}


