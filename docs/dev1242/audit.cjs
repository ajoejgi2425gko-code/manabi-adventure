const fs=require('fs'),vm=require('vm');const c=vm.createContext({});
for(const n of ['data/campaign','engine/hm-core',...Array.from({length:8},(_,i)=>'engine/story'+(401+i))])vm.runInContext(fs.readFileSync('game/'+n+'.js','utf8'),c);
const eps=vm.runInContext('HMCore.episodes',c);
console.log(JSON.stringify(eps.map((e,i)=>({id:e.id,title:e.title,quest:e.quest,scene:e.scene,lines:e.lines.length,last:e.lines.at(-1)[1],review:i<10?'固有演出対象':e.id==='c5e4'||e.id==='c7e3'?'特殊進行を維持・個別検証対象':'共通演出・個別化未実施'})),null,2))
