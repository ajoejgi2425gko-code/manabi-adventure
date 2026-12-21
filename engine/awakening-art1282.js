/* dev1282: fix activation timing and script errors in awakening CG overlay. */
(()=>{'use strict';
const scenes={
 c1e4:{speaker:'アクア',phrase:'水の光よ、みんなを守って！',asset:'assets/cg-aqua749.webp',portrait:'assets/ch-aqua-magic.webp'},
 c2e4:{speaker:'フレア',phrase:'赤い魔法石よ',asset:'assets/cg-flare-magic.webp'},
 c3e4:{speaker:'フローラ',phrase:'小さな命を守る力',asset:'assets/cg-flora-magic.webp'}
};
if(typeof hmRender!=='function'||typeof HMCore==='undefined'){
 window.HMAwakeningArt1282=Object.freeze({integrated:false,reason:'story renderer missing'});return;
}
const previous=hmRender;
hmRender=function(){
 previous.apply(this,arguments);
 const run=typeof hmRun==='undefined'?null:hmRun;
 if(!run||run.owner!==s)return;
 const cfg=scenes[run.id];if(!cfg)return;
 const ep=HMCore.episodes.find(e=>e.id===run.id);
 const line=ep?.lines?.[run.line];
 if(!line||line[0]!==cfg.speaker||!line[1].includes(cfg.phrase))return;
 const panel=app?.querySelector?.('.hmScene');if(!panel)return;
 const img=document.createElement('img');img.src=cfg.asset;
 img.alt=cfg.speaker+'の覚醒CG';img.className='hmAwakeningCG1282';
 img.addEventListener('error',()=>{img.remove();panel.classList.remove('hmAwakening1282')});
 panel.appendChild(img);panel.classList.add('hmAwakening1282');
 if(cfg.portrait){
  const portrait=panel.querySelector('img:not(.hmAwakeningCG1282)');
  if(portrait){portrait.src=cfg.portrait;portrait.alt='魔法少女アクア'}
 }
};
const style=document.createElement('style');
style.textContent='.hmScene.hmAwakening1282{position:relative;overflow:hidden}.hmAwakeningCG1282{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:rgba(10,9,32,.86);z-index:2}';
document.head.appendChild(style);
window.HMAwakeningArt1282=Object.freeze({integrated:true,scenes:Object.keys(scenes),saveWrites:false});
})();
