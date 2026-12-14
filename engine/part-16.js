// Concrete manipulation within the existing party story.
let partyCount22=0;
const guests23=['くまさん','ねこさん','りすさん'];
function partyOrder23(a,b,total,give,guest){return {a,b,total,give,guest}}
let order23=partyOrder23(2,3,3,1,0);
const start23=partyStart21;partyStart21=function(){order23=partyOrder23(r(1,3),r(1,3),r(3,6),r(1,2),r(0,2));start23()};
function partyLine23(step){return step===1?`あかい ふうせんが ${order23.a}こ、あおい ふうせんが ${order23.b}こ。あわせて かざろう！`:step===2?`${guests23[order23.guest]}に ${order23.total}この プレゼントから ${order23.give}こ わたそう！`:party21[step].line}
function partySpeak23(){speak(partyLine23(partyStep21),'ルル')}
function partyGoal22(step){return step===1?order23.a+order23.b:step===2?order23.total-order23.give:null}
function partyCountValid22(step,n){return Number.isInteger(n)&&n===partyGoal22(step)}
const partyRenderBase22=partyRender21;
partyRender21=function(){partyRenderBase22();let step=partyStep21;if(partyGoal22(step)===null)return;partyCount22=0;let panel=app.querySelector('.party21'),grid=panel.querySelector('.grid');panel.querySelector('.taleLine20').textContent=partyLine23(step);panel.querySelector('.partyItems21').textContent=step===1?'🔴 '.repeat(order23.a)+'＋ '+'🔵 '.repeat(order23.b):'🎁 '.repeat(order23.total);panel.querySelector('button.secondary').onclick=partySpeak23;grid.innerHTML=`<div class="partyTask22"><p>${partyLine23(step)}</p><div id="partyObjects22" class="partyObjects22" aria-live="polite"></div><div class="grid"><button onclick="partyChange22(1)">${step===1?'🎈 かざる':'🎁 わたす'}</button><button class="secondary" onclick="partyChange22(-1)">もどす</button></div><button onclick="partyCheck22()">できた！</button></div>`;partyPaint22()};
function partyPaint22(){let step=partyStep21,n=step===1?partyCount22:order23.total-partyCount22;$('partyObjects22').innerHTML=Array.from({length:step===1?partyGoal22(1):order23.total},(_,i)=>`<span class="${i<n?'filled22':''}">${i<n?(step===1?(i<order23.a?'🔴':'🔵'):'🎁'):'○'}</span>`).join('')+`<strong>${n}こ</strong>`}
function partyChange22(d){if(partyGoal22(partyStep21)===null)return;partyCount22=Math.max(0,Math.min(partyStep21===1?partyGoal22(1):order23.total,partyCount22+d));partyPaint22();$('partyHint21').textContent=''}
function partyCheck22(){let step=partyStep21;if(partyGoal22(step)===null)return;let n=step===1?partyCount22:order23.total-partyCount22;if(!partyCountValid22(step,n)){$('partyHint21').textContent=step===1?'ふうせんを かぞえてみよう。':`${order23.give}こ わたしたら のこりを かぞえよう。`;return}partyStep21=3;partyRender21()}
const homeBase22=home;home=function(){if(typeof speechSynthesis!=='undefined')speechSynthesis.cancel();homeBase22()};


// Independently choose each colour; do not infer colour from total.
let balloons24=[0,0];
function balloonCorrect24(o,counts){return counts[0]===o.a&&counts[1]===o.b}
function balloonChange24(counts,i,d){return counts.map((n,j)=>j===i?Math.max(0,Math.min(6,n+d)):n)}
const render24=partyRender21;
partyRender21=function(){render24();if(partyStep21!==1)return;balloons24=[0,0];let task=app.querySelector('.partyTask22');task.innerHTML=`<div id="balloonScene24" class="balloonScene24" aria-live="polite"></div><div class="grid"><button onclick="balloonTap24(0,1)">🔴 あかを かざる</button><button onclick="balloonTap24(1,1)">🔵 あおを かざる</button><button class="secondary" onclick="balloonTap24(0,-1)">あかを もどす</button><button class="secondary" onclick="balloonTap24(1,-1)">あおを もどす</button></div><button onclick="balloonCheck24()">できた！</button>`;balloonPaint24()};
function balloonPaint24(){let [a,b]=balloons24;$('balloonScene24').innerHTML=`<div class="balloonRow24">${Array.from({length:a},()=>'<span class="balloon24 red24"></span>').join('')}${Array.from({length:b},()=>'<span class="balloon24 blue24"></span>').join('')}</div><p>あか ${a}こ ＋ あお ${b}こ ＝ ${a+b}こ</p>`}
function balloonTap24(i,d){if(partyStep21!==1)return;balloons24=balloonChange24(balloons24,i,d);balloonPaint24();$('partyHint21').textContent=''}
function balloonCheck24(){if(partyStep21!==1)return;if(!balloonCorrect24(order23,balloons24)){$('partyHint21').textContent=balloons24[0]!==order23.a?'あかい ふうせんの かずを みてみよう。':'あおい ふうせんの かずを みてみよう。';return}partyStep21=3;partyRender21()}
// Show both sides of the transfer, preserving the total.
function giftSplit34(total,given){return {left:total-given,given}}
const giftRender34=partyRender21;partyRender21=function(){giftRender34();if(partyStep21!==2)return;app.querySelector('.partyItems21').textContent=['🐻','🐱','🐿️'][order23.guest];app.querySelector('.partyTask22 p').textContent='プレゼントを わたしてみよう！';partyPaint22()};
const giftPaint34=partyPaint22;partyPaint22=function(){if(partyStep21!==2){giftPaint34();return}let {left,given}=giftSplit34(order23.total,partyCount22);let gifts=n=>Array.from({length:n},()=>'<span aria-hidden="true">🎁</span>').join('');$('partyObjects22').innerHTML=`<div class="giftBoard34"><div><b>🐰 ルル</b><div class="giftPile34">${gifts(left)}</div><strong>${left}こ</strong></div><div><b>${['🐻','🐱','🐿️'][order23.guest]} ${guests23[order23.guest]}</b><div class="giftPile34">${gifts(given)}</div><strong>${given}こ</strong></div></div><p>${order23.total} − ${given} ＝ ${left}</p>`};
// Separate manipulation from recall, then reveal the equation.
let giftPhase35=0;
function giftAnswer35(total,given,answer){return Number.isInteger(answer)&&answer===total-given}
const giftRender35=partyRender21;partyRender21=function(){giftPhase35=0;giftRender35();if(partyStep21===2){app.querySelector('.partyTask22>button').textContent='わたせた！';partyPaint22()}};
const giftPaint35=partyPaint22;partyPaint22=function(){giftPaint35();if(partyStep21!==2)return;let p=$('partyObjects22').querySelector('p');if(p)p.textContent=`${order23.total} − ${partyCount22} ＝ ？`};
const giftCheck35=partyCheck22;partyCheck22=function(){if(partyStep21!==2){giftCheck35();return}if(giftPhase35)return;if(partyCount22!==order23.give){$('partyHint21').textContent=`${order23.give}こ わたしてみよう。`;return}giftPhase35=1;let task=app.querySelector('.partyTask22');task.innerHTML=`<p>ルルの プレゼントは のこり なんこ？</p><div class="giftPile34" aria-label="のこった プレゼント">${'🎁 '.repeat(order23.total-partyCount22)}</div><div class="grid">${Array.from({length:7},(_,i)=>`<button onclick="giftPick35(${i})">${i}こ</button>`).join('')}</div><button class="secondary" onclick="giftBack35()">もういちど わたす</button>`;$('partyHint21').textContent=''};
function giftBack35(){if(partyStep21===2&&giftPhase35===1)partyRender21()}
function giftPick35(n){if(partyStep21!==2||giftPhase35!==1)return;if(!giftAnswer35(order23.total,partyCount22,n)){$('partyHint21').textContent='プレゼントを ひとつずつ かぞえてみよう。';return}giftPhase35=2;app.querySelector('.partyTask22').innerHTML=`<h3>🌟 できたね！</h3><p>${order23.total} − ${partyCount22} ＝ ${n}</p><button onclick="giftNext35()">つぎへ</button>`;$('partyHint21').textContent=''}
function giftNext35(){if(partyStep21===2&&giftPhase35===2){partyStep21=3;partyRender21()}}
// Addition: decorate, count independently, then reveal the equation.
let balloonPhase36=0;
function balloonAnswer36(a,b,n){return Number.isInteger(n)&&n===a+b}
function partyPrompt36(step,phase){if(step===1&&phase===1)return 'ふうせんは ぜんぶで なんこ？';if(step===1&&phase===2)return `${order23.a} たす ${order23.b} は ${order23.a+order23.b}。できたね！`;if(step===2&&phase===1)return 'ルルの プレゼントは のこり なんこ？';if(step===2&&phase===2)return `${order23.total} ひく ${order23.give} は ${order23.total-order23.give}。できたね！`;return partyLine23(step)}
function partyVoice36(){speak(partyPrompt36(partyStep21,partyStep21===1?balloonPhase36:giftPhase35),'ルル')}
function partySync36(){let p=app.querySelector('.party21');if(!p)return;p.querySelector('.taleLine20').textContent=partyPrompt36(partyStep21,partyStep21===1?balloonPhase36:giftPhase35);p.querySelector('button.secondary').onclick=partyVoice36}
const render36=partyRender21;partyRender21=function(){balloonPhase36=0;render36();partySync36()};
const paint36=balloonPaint24;balloonPaint24=function(){paint36();let p=$('balloonScene24').querySelector('p');if(p)p.textContent=`あか ${balloons24[0]}こ ＋ あお ${balloons24[1]}こ ＝ ？`};
const tap36=balloonTap24;balloonTap24=function(i,d){if(!balloonPhase36)tap36(i,d)};
balloonCheck24=function(){if(partyStep21!==1||balloonPhase36)return;if(!balloonCorrect24(order23,balloons24)){$('partyHint21').textContent='あかと あおの かずを たしかめよう。';return}balloonPhase36=1;let task=app.querySelector('.partyTask22');task.innerHTML=`<div class="balloonRow24">${balloons24.map((n,i)=>Array.from({length:n},()=>`<span class="balloon24 ${i?'blue24':'red24'}"></span>`).join('')).join('')}</div><p>${order23.a} ＋ ${order23.b} ＝ ？</p><div class="grid">${Array.from({length:7},(_,i)=>`<button onclick="balloonPick36(${i})">${i}こ</button>`).join('')}</div><button class="secondary" onclick="partyRender21()">もういちど かざる</button>`;$('partyHint21').textContent='';partySync36()};
function balloonPick36(n){if(partyStep21!==1||balloonPhase36!==1)return;if(!balloonAnswer36(order23.a,order23.b,n)){$('partyHint21').textContent='ひとつずつ かぞえてみよう。';return}balloonPhase36=2;app.querySelector('.partyTask22').innerHTML=`<h3>🌟 できたね！</h3><p>${order23.a} ＋ ${order23.b} ＝ ${n}</p><button onclick="balloonNext36()">つぎへ</button>`;$('partyHint21').textContent='';partySync36()}
function balloonNext36(){if(partyStep21===1&&balloonPhase36===2){partyStep21=3;partyRender21()}}
const check36=partyCheck22;partyCheck22=function(){check36();partySync36()};
const giftPickBase36=giftPick35;giftPick35=function(n){giftPickBase36(n);partySync36()};

// A consistent illustrated party hall, with a clear progress cue.
function partyDecor37(step){return `<svg class="hallDecor37" viewBox="0 0 360 200" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><rect width="360" height="200" fill="#fff1df"/><path d="M0 155H360V200H0" fill="#e8c8b8"/><path d="M130 145V65a50 50 0 0 1 100 0v80z" fill="#d9effa" stroke="#bca1cb" stroke-width="5"/><path d="M180 16V145M130 75H230" stroke="#bca1cb" stroke-width="4"/><path d="M0 0H65Q48 95 0 130M360 0H295Q312 95 360 130" fill="#c49ad8"/><path d="M0 12Q180 85 360 12" fill="none" stroke="#a37cb6" stroke-width="2"/>${Array.from({length:9},(_,i)=>`<path d="M${12+i*40} ${15+Math.sin(i*Math.PI/8)*35}l18 4-12 20z" fill="${['#e9a0b9','#e9c36e','#8fc6d7'][i%3]}"/>`).join('')}<ellipse cx="180" cy="184" rx="105" ry="12" fill="#d5a8ca"/>${step===4?'<g fill="#e7b34d"><path d="M48 80l5 12 13 2-10 8 3 13-11-7-11 7 3-13-10-8 13-2z"/><path d="M310 80l5 12 13 2-10 8 3 13-11-7-11 7 3-13-10-8 13-2z"/></g>':''}</svg>`}
function partyProgress37(step){return step===0?0:step===1||step===2?1:step===3?2:3}
const render37=partyRender21;partyRender21=function(){render37();const hall=app.querySelector('.partyHall21');if(!hall)return;hall.insertAdjacentHTML('afterbegin',partyDecor37(partyStep21));const progress=document.createElement('div');progress.className='partyProgress37';progress.setAttribute('aria-label','パーティーの すすみぐあい');progress.innerHTML=['えらぶ','おてつだい','おむかえ','パーティー'].map((t,i)=>`<span ${i===partyProgress37(partyStep21)?'aria-current="step"':''}>${i<partyProgress37(partyStep21)?'✓ ':''}${t}</span>`).join('');hall.before(progress)};
