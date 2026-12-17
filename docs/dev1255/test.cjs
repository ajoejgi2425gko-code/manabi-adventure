const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
function run(dir){
 const read=f=>fs.readFileSync(dir+'/engine/'+f+'.js','utf8');
 const episodes=Array.from({length:35},(_,i)=>({id:'c'+(1+Math.floor(i/5))+'e'+(1+i%5),title:'title'+i}));
 const ctx=vm.createContext({HMCore:{episodes},hmRun:{}});
 for(let i=401;i<=408;i++)vm.runInContext(read('story'+i),ctx);
 vm.runInContext(read('dev753').split('\n').slice(39,42).join('\n')+'\n'+read('dev1241').split('\n').slice(56,58).join('\n')+'\nconst music={'+read('hm-music').split('\n')[20]+'}',ctx);
 return episodes.map(e=>{
 ctx.e=e;assert.equal(vm.runInContext('music.forPage(e.title)',ctx),'story');
 return Array.from(e.lines).map(([s,t],i)=>[s,t,ctx.storyCG775(e,i)])})
}
const old=run(process.argv[2]),now=run(process.argv[3]);let diff=0,cg=0;
for(let i=0;i<35;i++){
 let k=0;
 for(const row of now[i]){
 if(JSON.stringify(row.slice(0,2))===JSON.stringify(old[i][k]?.slice(0,2))){assert.deepEqual(row,old[i][k++]);if(row[2])cg++}
 else{assert.equal(row[2],null);diff++}
 }
 assert.equal(k,old[i].length)
}
assert.equal(diff,28);assert.equal(now[32][2][2],'cg957-selenite-team.webp');assert.equal(now[32].at(-2)[1],old[32].at(-2)[1]);assert.deepEqual(now[25].slice(0,2),old[25].slice(0,2));
console.log(JSON.stringify({old:old.flat().length,diff,cg,now}))
