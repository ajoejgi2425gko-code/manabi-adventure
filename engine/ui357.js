let teaRun357=null;
const teaFoods357={cake:['🍰','ケーキ'],cookie:['🍪','クッキー'],fruit:['🍓','フルーツ']};
function teaGuests357(){return ['mity',...Object.keys(HMKingdomData.friends).filter(f=>HMLife.available(hmState(),f))]}
function teaName357(f){return f==='mity'?'ミティ':HMKingdomData.friends[f].name}
function teaMenu357(){teaRun357=null;hmPage('おちゃかい',hmScene('room','ribbon')+`<p>だれと おちゃかいを する？</p><div class="teaGuests357">${teaGuests357().map(f=>`<button onclick="teaStart357('${f}')">${HMArt254[f]?`<img src="${HMArt254[f][0]}" alt="">`:'💗'}${teaName357(f)}</button>`).join('')}</div><button class="secondary" onclick="hmPersonalRoom()">おへやへ もどる</button>`)}
function teaStart357(f){teaRun357=HMTea357.start(f,teaGuests357());if(teaRun357)teaRender357()}
function teaServe357(f){teaRun357=HMTea357.serve(teaRun357,f);if(teaRun357)teaRender357()}
function teaRender357(){const r=teaRun357;if(!r)return teaMenu357();hmPage('おちゃかい',`<div class="tea357">${hmScene('room',['ribbon',r.friend])}<p>${teaName357(r.friend)}：${r.finished?'ごちそうさま！ また あそぼうね！':'おいしそう！ おさらを ならべてね。'}</p><div class="teaTable357" style="${roomLook349()}">${HMTea357.foods.map(f=>`<span>${r.served.includes(f)?teaFoods357[f][0]:'🍽️'}</span>`).join('')}</div>${r.finished?'<p>💗 たのしい おちゃかい だったね！</p><button onclick="teaMenu357()">もういちど あそぶ</button>':`<div class="teaGuests357">${HMTea357.foods.map(f=>`<button ${r.served.includes(f)?'disabled':''} onclick="teaServe357('${f}')">${teaFoods357[f].join(' ')}</button>`).join('')}</div>`}<button class="secondary" onclick="hmPersonalRoom()">おへやへ もどる</button></div>`)}
const personal357=hmPersonalRoom;hmPersonalRoom=function(){personal357();app.querySelector('.room348')?.insertAdjacentHTML('afterbegin','<button onclick="teaMenu357()">☕ おちゃかいを ひらく</button>')};
