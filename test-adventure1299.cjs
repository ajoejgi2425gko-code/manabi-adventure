const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const read=name=>fs.readFileSync('engine/'+name+'.js','utf8');
const saved={clue398:false,run:{id:'pond',phase:'cast',step:0,friend:'aqua'},simple338:{hp:2,hard:false,used:true,q:{text:'2 ＋ 3 = ?',answer:'5',damage:1}}};
let fail=false,agree=true,stored=structuredClone(saved),calls=0;
const modes=[{},{}].map(()=>({replaceChildren(label,br,text){this.text=text}})),guide={};
const battle={after(){},querySelector:k=>k==='.battleGuide568'?guide:null,querySelectorAll:()=>modes};
const c={s:{grade:'1',hmAdventure685:structuredClone(saved)},hmAdventureRun:null,
 app:{addEventListener(){},querySelector:q=>q==='.battle338'&&c.hmAdventureRun?.run.phase==='cast'?battle:null},
 document:{createElement:()=>({}),createTextNode:t=>t},home(){},hmHub(){},hmAdventureHub(){},answer338(){},hmAdventureFinish(){},
 save(){calls++;if(fail)return false;stored=structuredClone(c.s.hmAdventure685);return true},
 hmState:()=>({}),confirm:()=>agree,HMAdventure:{find:id=>({id,title:id,steps:[1,2,3]}),available:()=>true,
 choose:(n,r,friend)=>({...r,phase:'cast',friend})},HMLife:{available:()=>true},
 hmAdventureStart(id){c.hmAdventureRun={owner:c.s,run:{phase:'choose',id,step:0}};c.hmAdventureRender()},
 hmAdventureRender(){const a=c.hmAdventureRun;if(a.run.phase==='cast')a.simple338??={hp:6,hard:false,used:false,q:{text:'2 ＋ 3 = ?',answer:'5',damage:1}}},
 magicXP339:()=>500,careLevel518:()=>3,renderQ(){}};
c.window=c;vm.createContext(c);
const run=src=>vm.runInContext(src,c);
run(read('battle338'));
for(const [file,fn] of [['hm-adventure-ui','hmAdventureChoose'],['ui338','mode338']])run(read(file).split('\n').find(l=>l.startsWith('function '+fn+'(')));
run(read('dev684').split(' const care684=')[0]+'\n}');
run(read('dev731'));
agree=false;c.hmAdventureStart('lantern');assert.equal(c.hmAdventureRun,null);
agree=true;c.hmAdventureStart('lantern');assert.equal(calls,0);
assert.equal(c.hmPauseAdventure1216(),true);assert.deepEqual(stored,saved);
c.hmAdventureStart('pond');assert.equal(c.hmAdventureRun.simple338.hp,2);
assert.equal(modes[1].text,'光を 2つ とどける');assert.match(guide.textContent,/あと 1 もん/);
c.hmPauseAdventure1216();c.hmAdventureStart('lantern');
fail=true;assert.equal(c.hmAdventureChoose('flare'),false);
assert.equal(c.hmAdventureRun.run.phase,'choose');assert.deepEqual(stored,saved);assert.equal(c.hmSavedAdventure1299(),'pond');
fail=false;c.hmAdventureChoose('flare');assert.equal(stored.run.id,'lantern');
const before=structuredClone(stored);
fail=true;assert.equal(c.mode338(true),false);assert.deepEqual(stored,before);assert.equal(c.hmAdventureRun.simple338.hard,false);
fail=false;c.mode338(true);assert.equal(stored.simple338.hard,true);
assert.equal(modes[1].text,'光を 6つ とどける');
c.hmPauseAdventure1216();c.hmAdventureStart('lantern');assert.equal(c.hmAdventureRun.simple338.q.text,stored.simple338.q.text);
const mission=read('dev1241');
const specs=run(mission.slice(0,mission.indexOf('\n(()=>{'))+'\nHMStory1241.specs');
for(const [id,goal] of [['c2e2','出口'],['c3e2','小鳥の 巣'],['c5e2','レンズ']]){
 assert.equal(specs[id].steps.length,5);
 assert.ok(specs[id].finish.includes(goal));
 assert.doesNotMatch(specs[id].ending,/時計に 合わせて|船が 合図を 返した/);
}
console.log('PASS cancel, resume, partner and difficulty save failures, retry and light previews');
