/* dev1281: story awakening CG integration for Aqua, Flare and Flora.
   Uses already approved v1263 assets. Pure visual overlay; no save writes. */
(()=>{'use strict';
const scenes=Object.freeze({
 c1e4:{speaker:'アクア',phrase:'ひとりでは',asset:'assets/cg-aqua749.webp',portrait:'assets/ch-aqua-magic.webp'},
 c2e4:{speaker:'フレア',phrase:'赤い魔法石よ',asset:'assets/cg-flare-magic.webp'},
 c3e4:{speaker:'フローラ',phrase:'小さな命を守る力',asset:'assets/cg-flora-magic.webp'}
});
if(typeof hmRender!=='function'){
 window.HMAwakeningArt1281=Object.freeze({integrated:false,reason:'hmRender missing'});return;
}
const previous=hmRender;
hmRender=function(){
 previous.apply(this,arguments);
 const p=typeof hmRun==='undefined'?null:hmRun;
 if(!p||p.owner!==s)return;
 const cfg=scenes[p.id];if(!cfg)return;
 const episode=HMCore.episodes.find(e=>e.id===p.id);
 const line=episode?.lines?.[p.line];
 if(!line||line[0]!==cfg.speaker||!line[1].includes(cfg.phrase))return;
 const panel=app?.querySelector?.('.hmScene');if(!panel)return;
 const img=document.createElement('img');
 img.src=cfg.asset;img.alt=cfg.speaker+'の魔法覚醒CG';
 img.className='hmAwakeningCG1281';
 img.onerror=()=>{img.remove();panel.classList.remove('hmAwakening1281')};
 panel.appendChild(img);panel.classList.add('hmAwakening1281');
 // A magical portrait exists for Aqua only. Never substitute another character.
 if(cfg.portrait){
  const portrait=panel.querySelector('img:not(.hmAwakeningCG1281)');
  if(portrait){portrait.src=cfg.portrait;portrait.alt='魔法少女アクア'}
 }
};
const style=document.createElement('style');
style.textContent='.hmScene.hmAwakening1281{position:relative;overflow:hidden}.hmAwakeningCG1281{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:rgba(10,9,32,.86);z-index:2}';
document.head.appendChild(style);
window.HMAwakeningArt1281=Object.freeze({integrated:true,scenes:Object.keys(scenes),saveWrites:false});
})();
