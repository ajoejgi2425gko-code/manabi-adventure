const fs=require('fs'),vm=require('vm'),assert=require('assert');
const calls=[],p={textContent:'',get innerHTML(){return this.textContent}};
const ctx={s:{},app:{querySelector:()=>p},HMMityGrowth913:{stage:()=>ctx.grown?2:0},careRead512:()=>({}),careAct512:()=>{},careTalk518:()=>{p.textContent='いっしょに いてくれて ありがとう！'},storySpeech612:x=>x,speak:(...a)=>calls.push(a),grown:false};
vm.createContext(ctx);vm.runInContext(fs.readFileSync('engine/dev917.js','utf8'),ctx);
ctx.careTalk518();assert.deepStrictEqual(calls.pop(),['いっしょに いてくれて ありがとう！','ミティ']);
ctx.grown=true;for(let i=0;i<4;i++){ctx.careTalk518();assert.deepStrictEqual(calls.pop(),[p.textContent,'ミティ']);assert(p.textContent!=='いっしょに いてくれて ありがとう！')}
ctx.s.storyAutoVoice611=false;ctx.careTalk518();assert.equal(calls.length,0);
console.log('6 talk cases passed');
