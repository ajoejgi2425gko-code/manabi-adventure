// Contextual destinations, not catch-all disclosure menus.
function section385(title,html){return `<section class="journey330 context385"><h3>${title}</h3>${html}</section>`}
const home385=home;home=function(){home385();const d=app.querySelector('.dock231');if(!d)return;d.querySelectorAll('.more301,.legacy290').forEach(e=>e.remove());};
const room385=hmRoomMenu301;hmRoomMenu301=function(){room385();app.querySelector('.more301')?.remove();app.querySelector('.choices301')?.insertAdjacentHTML('beforeend',hmChoice301('おもいで アルバム','冒険や 仲間との おもいで','hmDiary()','ribbon-room.webp'));};
const practice385=hmPractice295;hmPractice295=function(){practice385();const p=app.querySelector('.hmPanel');if(!p)return;p.querySelector('button[onclick="hmShop()"]')?.remove();};
const friend385=hmFriendClub;hmFriendClub=function(){friend385();app.querySelector('.hmPanel')?.insertAdjacentHTML('beforeend',section385('仲間と すごす','<button onclick="teaMenu357()">おちゃかい</button>'));};
const personal385=hmPersonalRoom;hmPersonalRoom=function(){personal385();const e=app.querySelector('.roomSets356');if(!e)return;const b=document.createElement('button');b.textContent='おへやの きろく';b.onclick=roomFavorites385;e.replaceWith(b);};
function roomFavorites385(){hmPage('おきにいりの おへや',section385('おへやの きろく',roomSets356().map((a,i)=>`<div><strong>おへや ${i+1}</strong>${a?`<p>${Object.values(a).map(id=>HMCatalog349.items[id].name).join('・')||'いつもの おへや'}</p><button onclick="roomSet385(${i},'wear')">この おへやに する</button><button class="secondary" onclick="roomSet385(${i},'clear')">けす</button>`:''}<button onclick="roomSet385(${i},'save')">いまの おへやを のこす</button></div>`).join(''))+'<button onclick="hmPersonalRoom()">おへやへ もどる</button>')}
function roomSet385(i,a){roomSet356(i,a);roomFavorites385()}
const album385=hmDiary;hmDiary=function(){album385();};
// Chapter two opening: connect the invitation, the blackout and Flare's motivation.
HMCore.episodes[5].lines=[['リボン','赤い 手紙の お城に ついたよ！'],['アクア','あれ？ お城の まどが くらいね。'],['ミティ','ダンスの 音も きこえないよ。'],['リボン','みんなが たのしみに していたのに。'],['フレア','ごめんなさい！ わたしが あかりを つけられなくて。'],['リボン','だいじょうぶ？ どうしたの？'],['フレア','黒い バラが あらわれて、火の 精が にげてしまったの。'],['アクア','泉にも 黒い バラが あったよ。'],['リボン','ひとりで がんばらなくて いいよ。'],['ミティ','みんなで 火の 精を さがそう！']];
