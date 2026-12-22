/* dev1287: Aqua's approved magical portrait appears after the spell, not before it.
   No change to story data, saves, rewards, or approved image assets. */
(()=>{'use strict';
if(typeof hmScene!=='function'||typeof HMCore==='undefined'){
 window.HMAquaCostume1287=Object.freeze({integrated:false,reason:'story scene unavailable'});return;
}
const original=hmScene;
const activation='水の光よ、みんなを守って！';
hmScene=function(key,cast){
 const p=typeof hmRun==='undefined'?null:hmRun;
 if(p?.owner===s&&p.id==='c1e3'&&cast==='aqua')cast='aquaCasual';
 if(p&&p.owner===s&&p.id==='c1e4'&&cast==='aquaMagic'){
  const e=HMCore.episodes.find(e=>e.id===p.id);
  const lines=e?.lines||[];
  const spell=lines.findIndex(line=>line[0]==='アクア'&&line[1].includes(activation));
  if(spell>=0&&p.line<spell)cast='aquaCasual';
 }
 return original.call(this,key,cast);
};
window.HMAquaCostume1287=Object.freeze({integrated:true,episode:'c1e4',spell:activation,saveWrites:false});
})();
