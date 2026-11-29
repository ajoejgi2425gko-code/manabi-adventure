// Startup title only; profile switches continue through the original INIT.
function hmTitle293(){finishPartial();app.innerHTML=`<section class="title293" aria-label="ハートミネラル タイトル"><img class="titleBg293" src="assets/bg-castle-night.webp" alt=""><div class="titleBrand293"><small>七色の王国へ ようこそ</small><h2>ハートミネラル</h2><p>～ 七色の魔法石 ～</p><span aria-hidden="true">✧ ── ◆ ── ✧</span></div><div class="titleCast293"><img src="assets/ch-ribbon-magic.webp" alt="リボン"><img src="assets/mity-happy.webp" alt="ミティ"></div><div class="titleActions293"><p>きみの 心が、魔法に なる。</p><button onclick="hmTitleEnter293()">王国へ いこう <span aria-hidden="true">✦</span></button><small>ハートミネラルの ものがたり</small></div></section>`;}
function hmTitleEnter293(){home();HMAudio.play('heart');}
function hmBoot293(){INIT();hmTitle293();}
