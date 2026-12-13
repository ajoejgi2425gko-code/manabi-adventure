/* Preserve growth and mastery controls; migrate legacy panels only. */
(()=>{
 const growth=hmGrowth304;hmGrowth304=function(...a){const ret=growth.apply(this,a);if(app.querySelector('.growth304'))HMShell1047('魔法の 成長ノート','magic-library.webp',()=>home(),'⌂ トップへ');return ret};
 const mastery=hmMastery325;hmMastery325=function(...a){const ret=mastery.apply(this,a);if(app.querySelector('.mastery325'))HMShell1047('魔法の 図鑑','magic-library.webp',()=>hmAdventureHub(),'‹ ぼうけんへ');return ret};
})();
