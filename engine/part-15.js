// Free dress styles and a connected party story; no extra rewards or purchases.
const dresses21=['ふんわりドレス','おほしさまドレス','おでかけワンピース'];
const dressPaths21=['M100 90L140 90Q145 125 180 160Q120 175 60 160Q95 125 100 90Z','M100 90L140 90L150 120L175 150L150 166L120 155L90 166L65 150L90 120Z','M100 90L140 90L155 145Q120 153 85 145Z'];
function dressIndex21(n){return Number.isInteger(n)&&n>=0&&n<3?n:0}
const art21base=outfitArt;outfitArt=function(){let i=dressIndex21(s.dress21);return art21base().replace('M100 90L140 90 171 160H69Z',dressPaths21[i]).replace('</svg>',i===1?'<g fill="#fff6b7" stroke="none"><path d="M120 112l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z"/><circle cx="100" cy="145" r="3"/><circle cx="140" cy="145" r="3"/></g></svg>':'</svg>')};
// Decorative details are clipped by design to the three existing dress silhouettes.
function dressDetail38(i){return [
'<path d="M79 151Q120 163 161 151M89 137Q120 147 151 137" fill="none" stroke="#fffaf5" stroke-width="3" stroke-dasharray="3 3"/><path d="M120 105Q99 93 102 109Q106 120 120 110Q134 120 138 109Q141 93 120 105Z" fill="#fff0c7" stroke="#a77b91" stroke-width="1.5"/>',
'<path d="M90 126L120 138L150 126" fill="none" stroke="#fff5c9" stroke-width="3"/><g fill="#fff6b7"><circle cx="112" cy="151" r="2"/><circle cx="128" cy="151" r="2"/><circle cx="120" cy="130" r="2"/></g>',
'<path d="M100 116H140M94 139Q120 145 146 139" fill="none" stroke="#fffaf5" stroke-width="3"/><g fill="#fff0c7" stroke="#a77b91" stroke-width="1"><circle cx="120" cy="102" r="3"/><circle cx="120" cy="110" r="3"/></g>'
][dressIndex21(i)]}
const art38base=outfitArt;outfitArt=function(){return art38base().replace('</svg>','<g class="dressDetail38" aria-hidden="true">'+dressDetail38(s.dress21)+'</g></svg>')};
const room21base=playRoom;playRoom=function(){room21base();let p=document.createElement('section');p.className='panel';p.innerHTML='<h3>ドレスの かたち</h3><div class="grid">'+dresses21.map((n,i)=>`<button aria-pressed="${dressIndex21(s.dress21)===i}" onclick="dressChoose21(${i})">${n}</button>`).join('')+'</div><button onclick="partyStart21()">🏰 おしろの パーティーへ</button>';app.append(p)};
function dressChoose21(i){if(dressIndex21(i)!==i)return;s.dress21=i;save();playRoom()}
const party21=[{line:'おしろの パーティーへ ようこそ！ どんな おてつだいを する？',items:'🎈 🎁',choices:[['かざりつけ',1],['プレゼント',2]]},{line:'あかい ふうせんが ２こ、あおい ふうせんが ３こ。ぜんぶで いくつ？',items:'🔴 🔴 ＋ 🔵 🔵 🔵',choices:[['５こ',3],['４こ',1]],hint:'あかと あおを あわせて かぞえよう。'},{line:'プレゼントが ３こ。ひとつ わたしたよ。のこりは？',items:'🎁 🎁 🎁',choices:[['２こ',3],['３こ',2]],hint:'ひとつを とって かぞえよう。'},{line:'おともだちが きたよ。むかえる ことばは？',items:'🐻 🐱',choices:[['おやすみ',3],['ようこそ',4]],hint:'きてくれた ひとを むかえる ことばだよ。'},{line:'みんなで パーティー！ おてつだい ありがとう。',items:'🎉 🎂 🎈',choices:[]}];
let partyStep21=0;
function partyStart21(){finishPartial();partyStep21=0;partyRender21()}
function partyChoose21(i){let t=party21[partyStep21],c=t.choices[i];if(!c)return;if(c[1]===partyStep21){$('partyHint21').textContent=t.hint;return}partyStep21=c[1];if(partyStep21===4){s.partyDone21=true;save()}partyRender21()}
function partyRender21(){stopVoice();if(typeof speechSynthesis!=='undefined')speechSynthesis.cancel();let t=party21[partyStep21];app.innerHTML=`<section class="panel party21"><h2>🏰 おしろの パーティー</h2><div class="partyHall21">${outfitArt()}<div class="partyItems21">${t.items}</div></div><p class="taleLine20">${t.line}</p><button class="secondary" onclick="speak(party21[partyStep21].line,'ルル')">🔊 おはなしを きく</button><div class="grid">${t.choices.map(([a],i)=>`<button onclick="partyChoose21(${i})">${a}</button>`).join('')}</div><p id="partyHint21" aria-live="polite"></p>${t.choices.length?'':'<button onclick="partyStart21()">もういちど あそぶ</button>'}<button class="secondary" onclick="home()">おうちへ</button></section>`}
const home21base=home;home=function(){home21base();let b=document.createElement('button');b.textContent='🏰 おしろの パーティー'+(s.partyDone21?' 🌟':'');b.setAttribute('onclick','partyStart21()');app.querySelector('.hub16')?.append(b)};

