let bake359=null;
const bakeLabels359={flour:'🌾 こむぎこ',egg:'🥚 たまご',berry:'🍓 いちご'};
const teaBase359=teaRender357;
teaRender357=function(){teaBase359();const r=teaRun357;if(r&&!r.finished&&!r.served.includes('cake'))app.querySelector('.teaGuests357')?.insertAdjacentHTML('beforebegin','<button onclick="bakeStart359()">🍰 ケーキを つくる</button>')};
function bakeStart359(){if(!teaRun357||teaRun357.finished||teaRun357.served.includes('cake'))return;bake359={owner:s,tea:teaRun357,recipe:HMBake359.start()};bakeRender359()}
function bakeValid359(){return bake359&&bake359.owner===s&&bake359.tea===teaRun357}
function bakeRender359(){if(!bakeValid359())return teaMenu357();const r=bake359.recipe;hmPage('ケーキを つくろう',hmScene('room','ribbon')+`<section class="journey330"><h3>${r.done?'🍰 できあがり！':'🥣 ボウルに ざいりょうを いれよう'}</h3><p role="status">${r.mixed.map(i=>bakeLabels359[i]).join(' ＋ ')||'まだ なにも はいっていないよ'}</p>${r.done?'<button onclick="bakeServe359()">おちゃかいに はこぶ</button>':`<div class="teaGuests357">${HMBake359.ingredients.map(i=>`<button ${r.mixed.includes(i)?'disabled':''} onclick="bakeAdd359('${i}')">${bakeLabels359[i]}</button>`).join('')}</div><button ${r.mixed.length!==3?'disabled':''} onclick="bakeFinish359()">ケーキを やく</button>`}<button class="secondary" onclick="bake359=null;teaRender357()">おちゃかいへ もどる</button></section>`)}
function bakeAdd359(i){if(!bakeValid359())return;bake359.recipe=HMBake359.add(bake359.recipe,i);bakeRender359()}
function bakeFinish359(){if(!bakeValid359())return;bake359.recipe=HMBake359.bake(bake359.recipe);bakeRender359()}
function bakeServe359(){if(!bakeValid359()||!bake359.recipe.done)return;bake359=null;teaServe357('cake')}
