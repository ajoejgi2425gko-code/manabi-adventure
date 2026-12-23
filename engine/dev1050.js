/* Preserve growth and mastery controls; migrate legacy panels only. */
(()=>{
 const growth=hmGrowth304;
 hmGrowth304=function(origin){
  const ret=growth(),panel=app.querySelector('.growth304');
  if(!panel)return ret;
  const story=origin==='story',owner=s;
  panel.dataset.origin=story?'story':'home';
  panel.querySelectorAll('button[data-gift]').forEach(b=>{
   b.onclick=()=>{if(s===owner&&b.isConnected)hmClaim304(Number(b.dataset.gift))};
  });
  HMShell1047('魔法の 成長ノート','magic-library.webp',
   story?()=>hmChapters():()=>home(),story?'‹ もくじへ':'⌂ トップへ');
  return ret;
 };
 const mastery=hmMastery325;hmMastery325=function(...a){const ret=mastery.apply(this,a);if(app.querySelector('.mastery325'))HMShell1047('魔法の 図鑑','magic-library.webp',()=>hmChapters(),'‹ ものがたりへ');return ret};
})();
