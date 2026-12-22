/* dev1287: Aqua's approved magical portrait appears after the spell, not before it.
   No change to story data, saves, rewards, or approved image assets. */
(()=>{'use strict';
if(typeof hmScene!=='function'||typeof HMCore==='undefined'){
 window.HMAquaCostume1287=Object.freeze({integrated:false,reason:'story scene unavailable'});return;
}
const original=hmScene;
const activation='水の光よ、みんなを守って！';
function costume(ep,index,cast){
 if(ep?.id==='c1e3'&&cast==='aqua')return 'aquaCasual';
 if(ep?.id==='c1e4'&&cast==='aquaMagic'){
  const cue=ep.lines.findIndex(([who,t])=>who==='アクア'&&t.includes(activation));
  if(cue>=0&&index<cue)return 'aquaCasual';
 }
 return cast;
}
hmScene=function(key,cast,replay){
 const p=typeof hmRun==='undefined'?null:hmRun;
 const ep=replay?.episode??(p?.owner===s&&typeof cast==='string'&&cast.startsWith('aqua')?HMCore.episodes.find(e=>e.id===p.id):null);
 return original.call(this,key,costume(ep,replay?.index??p?.line,cast));
};
window.HMAquaCostume1287=Object.freeze({integrated:true,episode:'c1e4',spell:activation,saveWrites:false});
})();
