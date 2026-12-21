/* dev1283: robust, chapter-aligned awakening art overlay.
   CG stays inside scene; text and controls remain accessible.
   Never modifies chapter progress, saves, or character assets. */
(()=>{'use strict';
const scenes={
 c1e4:{speaker:'アクア',phrase:'水の光よ、みんなを守って！',asset:'assets/cg-aqua749.webp',portrait:'assets/ch-aqua-magic.webp'},
 c2e4:{speaker:'フレア',phrase:'赤い魔法石よ',asset:'assets/cg-flare-magic.webp'},
 c3e4:{speaker:'フローラ',phrase:'小さな命を守る力',asset:'assets/cg-flora-magic.webp'}
};
if(typeof hmRender!=='function'||typeof HMCore==='undefined'){
 window.HMAwakeningArt1283=Object.freeze({integrated:false,reason:'renderer unavailable'});return;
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
 const img=document.createElement('img');
 img.src=cfg.asset;img.alt=cfg.speaker+'の覚醒CG';img.className='hmAwakeningCG1283';
 img.addEventListener('error',()=>{img.remove();panel.classList.remove('hmAwakening1283')});
 panel.appendChild(img);panel.classList.add('hmAwakening1283');
 // The approved Aqua magical portrait is already chosen by the original renderer
 // for chapter 1 episode 4. Do not override it or hide other approved artwork.
};
const style=document.createElement('style');
style.textContent='.hmScene.hmAwakening1283{position:relative;overflow:hidden}.hmScene .hmAwakeningCG1283{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:rgba(10,9,32,.86);z-index:2;pointer-events:none}';
document.head.appendChild(style);
window.HMAwakeningArt1283=Object.freeze({integrated:true,scenes:Object.keys(scenes),saveWrites:false});
})();
