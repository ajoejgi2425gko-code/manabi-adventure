/* dev1286: one-shot awakening CG attachment with DOM-safe cleanup.
   Existing hmRender, episode completion, choices, saves and approved art unchanged. */
(()=>{'use strict';
const scenes=Object.freeze({
 c1e4:{speaker:'アクア',phrase:'アクア・プリズムチェンジ！',asset:'assets/cg-aqua-transform1396.png'},
 c2e4:{speaker:'フレア',phrase:'赤い魔法石よ',asset:'assets/cg-flare-transform1469.png'},
 c3e4:{speaker:'フローラ',phrase:'小さな命を守る力',asset:'assets/cg-flora-transform1469.png'}
});
if(typeof hmRender!=='function'||typeof HMCore==='undefined'){
 window.HMAwakeningArt1286=Object.freeze({integrated:false,reason:'renderer unavailable'});return;
}
const original=hmRender;
hmRender=function(){
 const result=original.apply(this,arguments);
 const run=typeof hmRun==='undefined'?null:hmRun;
 if(!run||run.owner!==s)return result;
 const ep=HMCore.episodes.find(e=>e.id===run.id);
 attach(app?.querySelector?.('.hmScene'),ep,run.line);
 return result;
};
function attach(panel,ep,index){
 const cfg=scenes[ep?.id],line=ep?.lines?.[index];
 if(!panel||!cfg||!line||line[0]!==cfg.speaker||!line[1].includes(cfg.phrase))return;
 // Multiple render wrappers may re-enter the same scene; do not stack images.
 if(panel.querySelector('.hmAwakeningCG1286'))return;
 const img=document.createElement('img');
 img.className='hmAwakeningCG1286';img.alt=cfg.speaker+'の魔法覚醒';img.decoding='async';
 img.addEventListener('error',()=>{img.remove();panel.classList.remove('hmAwakening1286')},{once:true});
 const layout={visibility:'hidden',position:'absolute',inset:'0',width:'100%',height:'100%','max-width':'100%','max-height':'100%',margin:'0',transform:'none','object-fit':'contain','z-index':'3'};
 if(ep.id==='c1e4')Object.assign(layout,{'object-position':'center center',filter:'none',background:'url("assets/bg-pond-after.webp") center/cover no-repeat'});
 for(const [key,value] of Object.entries(layout))img.style?.setProperty(key,value,'important');
 img.addEventListener('load',()=>{
  if(img.parentNode!==panel||panel.querySelector('.hmAwakeningCG1286')!==img)return;
  img.style?.setProperty('visibility','visible','important');
  img.classList?.add('ready1406');
  for(const other of panel.querySelectorAll('img'))if(other!==img)other.style.setProperty('visibility','hidden','important');
 },{once:true});
 panel.appendChild(img);panel.classList.add('hmAwakening1286');img.src=cfg.asset;
}
const style=document.createElement('style');
style.textContent='.hmScene.hmAwakening1286{position:relative;overflow:hidden;isolation:isolate}.hmScene .hmAwakeningCG1286{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;z-index:1;pointer-events:none;background:transparent}.hmScene .hmAwakeningCG1286.ready1406{animation:hmAwakeningIn1286 .45s ease-out both}@media(orientation:portrait){.hmScene .hmAwakeningCG1286.ready1406{animation-play-state:paused}}@keyframes hmAwakeningIn1286{from{opacity:0}to{opacity:1}}@media(prefers-reduced-motion:reduce){.hmScene .hmAwakeningCG1286.ready1406{animation:none}}';
document.head.appendChild(style);
window.HMAwakeningArt1286=Object.freeze({integrated:true,attach,episodes:Object.keys(scenes),saveWrites:false,revision:1286});
})();