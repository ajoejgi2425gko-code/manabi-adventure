/* dev1287: Aqua's approved magical portrait appears after the spell, not before it.
   No change to story data, saves, rewards, or approved image assets. */
(()=>{'use strict';
if(typeof hmScene!=='function'||typeof HMCore==='undefined'){
 window.HMAquaCostume1287=Object.freeze({integrated:false,reason:'story scene unavailable'});return;
}
const original=hmScene;
const entrances=Object.freeze({
 'c1e2:2':'en-tree-shadow679','c1e4:0':'en-water-shadow',
 'c2e1:0':'en-lantern-shadow678','c3e2:6':'en-tree-shadow679'
});
const activation='水の光よ、みんなを守って！';
// The change of clothes and the restoration of the spring are separate beats.
const change='アクア・プリズムチェンジ';
const casualScenes={
 c1e5:['aqua'],c2e5:['aqua','flare'],c4e5:['aqua','flora','luna'],c5e3:['stella','luna','flora'],c5e4:['stella']
};
function everyday(cast){
 if(cast.includes('Casual'))return cast;
 if(cast.startsWith('aqua'))return cast==='aquaJoy'?'aquaCasualJoy':'aquaCasual';
 if(cast.startsWith('flare'))return cast==='flareWorried'?'flareCasualWorried':cast==='flareSmile'?'flareCasualJoy':'flareCasual';
 if(cast.startsWith('flora'))return cast==='floraWorried'?'floraCasualThink':'floraCasual';
 if(cast.startsWith('luna'))return 'lunaCasual';
 if(cast.startsWith('stella'))return 'stellaCasual';
 return cast;
}
// Shared by the story and album. Keep attacks tied to the actual dialogue.
function costume(ep,index,cast){
 if(!ep)return cast;
 if(Array.isArray(cast))return cast.map(k=>costume(ep,index,k));
 if(typeof cast!=='string')return cast;
 if(/^c4e[12]$/.test(ep.id)&&cast.startsWith('luna')){
  const cue=ep.lines.findIndex(([who,t])=>who==='ルーナ'&&t.includes('ルーナ・プリズムチェンジ'));
  if(cue<0||index<cue)return 'lunaCasual';
 }
 if(/^c5e[12]$/.test(ep.id)&&cast.startsWith('stella')){
  const cue=ep.lines.findIndex(([who,t])=>who==='ステラ'&&t.includes('ステラ・プリズムチェンジ'));
  if(cue<0||index<cue)return 'stellaCasual';
 }
 if(casualScenes[ep.id]?.some(k=>cast.startsWith(k)))return everyday(cast);
 if(ep.id==='c3e2'&&index<=6)return everyday(cast);
 if(ep.id==='c1e3'&&cast.startsWith('aqua'))return everyday(cast);
 if(ep.id==='c1e4'&&cast.startsWith('aqua')){
  const cue=ep.lines.findIndex(([who,t])=>who==='アクア'&&(t.includes(change)||t.includes(activation)));
  if(cue<0||index<cue)return everyday(cast);
  return 'aquaMagic';
 }
 if(ep.id==='c1e3'&&index===0&&cast.startsWith('storyRibbon:'))return [cast,'aquaCasual'];
 if(/^c2e[1-4]$/.test(ep.id)&&cast.startsWith('flare')){
  const cue=ep.lines.findIndex(([who,t])=>who==='フレア'&&t.includes('フレア・プリズムチェンジ'));
  if(cue<0||index<cue)return cast==='flareWorried'?'flareCasualWorried':'flareCasual';
 }
 if(/^c3e[1-4]$/.test(ep.id)&&cast.startsWith('flora')){
  const cue=ep.lines.findIndex(([who,t])=>who==='フローラ'&&t.includes('小さな命を守る力'));
  if(cue<0||index<cue)return cast==='floraWorried'?'floraCasualThink':'floraCasual';
 }
 return cast;
}
hmScene=function(key,cast,position){
 const p=typeof hmRun==='undefined'?null:hmRun;
 const ep=position?.episode??(p?.owner===s?HMCore.episodes.find(e=>e.id===p.id):null);
 const index=position?.index??p?.line;
 const scene=original.call(this,key,costume(ep,index,cast));
 // Dialogue edits must not suppress the enemy in live scenes or replays.
 const enemy=entrances[ep?.id+':'+index];
 if(position&&enemy&&typeof scene==='string'){
  return scene.replace('</div>','<img alt="おそいかかる かげ" src="assets/'+enemy+'.webp" style="position:absolute!important;right:3%!important;left:auto!important;top:12%!important;width:31%!important;height:48%!important;object-fit:contain!important;transform:none!important"></div>');
 }
 return scene;
};
window.HMAquaCostume1287=Object.freeze({integrated:true,episode:'c1e4',spell:activation,saveWrites:false});
})();
