// One active shopping goal, including the dress; tutorial retains priority.
function dressGoal315(){return s.hmDressGoal315===true&&!dressOwned314()}
function setDressGoal315(){if(dressOwned314())return hmDressShop314();s.hmDressGoal315=true;s.hmGoal297=null;save();hmDressShop314()}
function clearDressGoal315(){s.hmDressGoal315=false;save();hmDressShop314()}
function dressCard315(){const w=hmWallet295().jewels,p=HMDress314.price;return `<section class="goal297 dressGoal315"><small>ほしい ドレス</small><strong>${names240[4]}</strong><progress max="${p}" value="${Math.min(w,p)}"></progress><p>${w>=p?'交換できるよ！':'あと '+(p-w)+' ジュエル'}</p><button onclick="${w>=p?'hmDressShop314()':'hmPractice295()'}">${w>=p?'ドレスの お店へ':'魔法の 練習へ'}</button></section>`}
const set315=hmSetGoal297;hmSetGoal297=function(id){if(Object.hasOwn(HMEconomy.prices,id)&&!hmState().kingdom.owned.includes(id)){s.hmDressGoal315=false;save()}return set315(id)};
const intro315=hmIntroPractice302;hmIntroPractice302=function(){s.hmDressGoal315=false;return intro315()};
const dressShop315=hmDressShop314;hmDressShop314=function(){dressShop315();if(!dressOwned314())app.querySelector('.dressShop314')?.insertAdjacentHTML('beforeend',dressGoal315()?'<button onclick="clearDressGoal315()">もくひょうを はずす</button>':'<button onclick="setDressGoal315()">この ドレスが ほしい！</button>')};
const home315=home;home=function(){home315();if(dressGoal315()&&!hmIntroStep302()){const f=app.querySelector('.focus301');if(f)f.innerHTML=dressCard315()}};
const practice315=hmPractice295;hmPractice295=function(){practice315();if(dressGoal315()){const p=app.querySelector('.hmPanel');p?.querySelector('.goal297')?.remove();p?.insertAdjacentHTML('afterbegin',dressCard315())}};
const next315=next;next=function(){const z=session;next315();if(z&&!session&&dressGoal315())app.querySelector('.panel')?.insertAdjacentHTML('afterbegin',dressCard315())};
const buy315=hmDressBuy314;hmDressBuy314=function(){buy315();if(dressOwned314()&&s.hmDressGoal315){s.hmDressGoal315=false;save()}};
