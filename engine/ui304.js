function hmGrowth304(){const w=hmWallet295(),lv=HMEconomy.level(w),claimed=HMGrowth304.read(s.hmGrowth304);hmPage('魔法の 成長ノート',hmScene('library','ribbon')+`<section class="growth304"><h3>リボン Lv.${lv}</h3><progress max="50" value="${w.xp%50}"></progress><p>つぎの レベルまで ${50-w.xp%50} EXP</p>${HMGrowth304.gifts.map(g=>`<article><strong>Lv.${g.level}　${g.title}</strong><p>ジュエル ${g.amount} こ</p><button ${claimed.includes(g.level)||lv<g.level?'disabled':''} data-gift="${g.level}">${claimed.includes(g.level)?'うけとり ずみ':lv<g.level?'まだ ひみつ':'ごほうびを うけとる'}</button></article>`).join('')}<button onclick="hmPractice295()">魔法の 練習へ</button></section>`)}
function hmClaim304(id){
 const panel=app.querySelector('.growth304');
 if(!panel)return false;
 const r=HMGrowth304.claim(s.hmGrowth304,HMEconomy.level(hmWallet295()),id);
 if(!r)return false;
 const previous=s.hmGrowth304,wallet=s.hmEconomy;
 s.hmGrowth304=r.claimed;
 s.hmEconomy=HMEconomy.earn(wallet,r.amount,0);
 let saved=false;
 try{saved=save()!==false}catch(_){}
 if(!saved){
  if(previous===undefined)delete s.hmGrowth304;else s.hmGrowth304=previous;
  s.hmEconomy=wallet;
  let warning=panel.querySelector('.giftError1317');
  if(!warning){
   warning=document.createElement('p');warning.className='giftError1317';
   warning.setAttribute('role','alert');
  }
  warning.textContent='保存できなかったよ。もう一度 ごほうびを うけとってね。';
  const button=panel.querySelector('[data-gift="'+id+'"]');
  if(button)button.after(warning);else panel.prepend(warning);
  return false;
 }
 hmGrowth304(panel.dataset.origin);
 return true;
}
const status304=hmStatus299;hmStatus299=function(){return status304().replace(/<span>(リボン Lv\.[^<]+)<\/span>/,'<button class="growthLink304" onclick="hmGrowth304()">$1　›</button>')};
