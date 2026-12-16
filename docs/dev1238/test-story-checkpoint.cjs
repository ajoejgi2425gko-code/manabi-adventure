const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const root=process.argv[2]||'game',src=fs.readFileSync(root+'/engine/hm-friend-story.js','utf8');
const data=src.slice(0,src.indexOf('/* dev974:'));
const logic=src.slice(src.indexOf('function friendCheckpoint974'),src.indexOf('const HMFriendBranch1080'));
const c=vm.createContext({});vm.runInContext(data+logic,c);
vm.runInContext(`
let s={},hmFriendRun=null,n=null,stored=null,fail=false;
const HMLife={available:()=>true},hmState=()=>n,save=()=>{if(fail)return false;stored=JSON.stringify(s);return true};
const app={querySelector:()=>null};
`,c);
const run=x=>vm.runInContext(x,c);let checks=0;
for(const f of ['aqua','flare','flora','luna','stella'])for(const choice of [0,1]){
 run(`s={};n={life:{bonds:{${f}:4}},kingdom:{events:[]}};stored=null;fail=false;hmFriendRun={owner:s,f:'${f}',choice:null,step913:0,end913:0}`);
 const length=run(`HMFriendLong913.${f}.length`),end=run(`HMFriendEnd913.${f}.length`);
 const steps=[...Array.from({length},(_,i)=>({step913:i+1})),{choice},...Array.from({length:end},(_,i)=>({end913:i+1}))];
 for(const change of steps){
  const js=JSON.stringify(change),before=run('JSON.stringify(s)'),prev=run('JSON.stringify(hmFriendRun)');
  run('fail=true');assert.equal(run(`friendMove974(hmFriendRun,${js})`),false);assert.equal(run('JSON.stringify(s)'),before);assert.equal(run('JSON.stringify(hmFriendRun)'),prev);checks++;
  run('fail=false');assert.equal(run(`friendMove974(hmFriendRun,${js})`),true);
  const saved=run(`JSON.stringify(friendCheckpoint974('${f}'))`);
  run('s=JSON.parse(stored)');
  assert.equal(run(`JSON.stringify(friendCheckpoint974('${f}'))`),saved);checks++;
  assert.equal(run(`friendMove974(hmFriendRun,${js})`),false);checks++;
  run(`hmFriendRun={owner:s,f:'${f}',...friendCheckpoint974('${f}')}`);
 }
 run('hmFriendRun.replay914=true;fail=true');const saved=run('JSON.stringify(s)');
 assert.equal(run('friendMove974(hmFriendRun,{end913:0})'),true);assert.equal(run('JSON.stringify(s)'),saved);checks++;
 run(`n.kingdom.events=['${f}']`);assert.equal(run(`friendCheckpoint974('${f}')`),null);checks++;
}
console.log(checks+' conditions PASS: 5 friends x 2 choices; every checkpoint save failure, success, reload from mock serialized bytes, stale owner, replay no-write, completed-event rejection. Not real browser or end reward commit.');
