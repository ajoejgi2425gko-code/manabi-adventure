/* dev1284: Stable awakening art, isolated to the current chapter scene.
 * Existing dialogue and story progress remain unchanged. */
(()=>{'use strict';
const scenes=Object.freeze({
 c1e4:{speaker:'アクア',phrase:'水の光よ、みんなを守って！',asset:'assets/cg-aqua749.webp'},
 c2e4:{speaker:'フレア',phrase:'赤い魔法石よ',asset:'assets/cg-flare-magic.webp'},
 c3e4:{speaker:'フローラ',phrase:'小さな命を守る力',asset:'assets/cg-flora-magic.webp'}
});
if(typeof hmRender!=='function'||typeof HMCore==='undefined'){
 window.HMAwakeningArt1284=Object.freeze({integrated:false,reason:'story renderer unavailable'});return;
}
const prior=hmRender;
hmRender=function(){
 prior.apply(this,arguments);
 const run=typeof hmRun==='undefined'?null:hmRun;
 if(!run||run.owner!==s)return;
 const cfg=scenes[run.id];if(!cfg)return;
 const episode=HMCore.episodes.find(e=>e.id===run.id);
 const line=episode?.lines?.[run.line];
 if(!line||line[0]!==cfg.speaker||!line[1].includes(cfg.phrase))return;
 const panel=app?.querySelector?.('.hmScene');if(!panel)return;
 const img=document.createElement('img');
 img.className='hmAwakeningCG1284';
 img.alt=cfg.speaker+'の魔法覚醒';
 img.decoding='async';
 img.addEventListener('error',()=>{img.remove();panel.classList.remove('hmAwakening1284')},{once:true});
 panel.appendChild(img);
 panel.classList.add('hmAwakening1284');
 img.src=cfg.asset;
};
const style=document.createElement('style');
style.textContent='.hmScene.hmAwakening1284{position:relative;overflow:hidden;isolation:isolate}.hmScene .hmAwakeningCG1284{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;z-index:1;pointer-events:none;background:#141326;animation:hmAwakeningIn1284 .45s ease-out both}@keyframes hmAwakeningIn1284{from{opacity:0}to{opacity:1}}@media(prefers-reduced-motion:reduce){.hmScene .hmAwakeningCG1284{animation:none}}';
document.head.appendChild(style);
window.HMAwakeningArt1284=Object.freeze({integrated:true,episodes:Object.keys(scenes),saveWrites:false,revision:1284});
})();
