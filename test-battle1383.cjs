const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(f+'.js','utf8'),noop=()=>{};
const s={coins:0},input={value:'3',focus:noop},events=[];
let mode='fail',saved,shown=0;
const battle={after:noop,querySelector:noop},panel={prepend:noop,append:noop,querySelector:noop};
const c={s,document:{addEventListener:noop,createElement:()=>({setAttribute:noop,querySelector:()=>({}),showModal(){shown++}})},
 app:{addEventListener:noop,querySelector(k){
  if(k==='.hmPanel')return panel;
  if(k==='.battle338'&&c.hmAdventureRun.run.phase==='cast')return battle;
  if(k==='.victory708'&&c.hmAdventureRun.run.phase==='done')return panel;
 }},
 addEventListener:noop,setTimeout:noop,clearTimeout:noop,$:()=>input,
 HMLife:{available:()=>true},hmState:()=>({completed:['c1e3']}),HMMastery325:{earn:()=>1},
 HMMagic340:{spell:()=>({name:'test'})},magicXP339:noop,careLevel518:()=>0,
 hmEarn295:n=>s.coins+=n,HMAudio:{play:k=>events.push(k)},speak:t=>events.push(t),
 save(){events.push('save');if(mode==='throw')throw Error('storage');if(mode==='fail')return false;saved=structuredClone(s);return true},
 hmAdventureRender:noop,hmAdventureChoose:noop,hmAdventureFinish:noop,hmAdventureStart:noop,hmAdventureHub:noop,hmAdventureFriendKey:noop,
 hmMityLife:noop,teaGuest650:noop,home:noop,hmHub:noop,mode338:noop};
c.window=c;vm.createContext(c);
const run=code=>vm.runInContext(code,c);
for(const file of ['data/adventures','engine/hm-adventure','engine/battle338','engine/dev732'])run(read(file));
run(read('engine/ui338').split('\n').find(l=>l.startsWith('function answer338(')));
run(read('engine/dev684'));run(read('engine/dev888'));
c.hmAdventureRun={owner:s,run:{id:'pond',phase:'cast',step:0,friend:'aqua'},simple338:{hp:1,q:run('HMBattle338.question(false,0)'),hard:false,used:false}};
mode='ok';c.hmAdventureRender();events.length=0;
input.value='4';c.answer338();assert.deepEqual(events,[]);input.value='３';
for(mode of ['fail','throw']){
 c.answer338();assert.equal(input.value,'3');assert.equal(c.hmAdventureRun.simple338.hp,1);
 assert.equal(s.coins,0);assert.deepEqual(structuredClone(s),saved);assert.equal(shown,0);
 assert.deepEqual(events.splice(0),['save']);
}
mode='ok';c.answer338();assert.equal(saved.coins,10);assert.equal(saved.hmAdventure685.run.phase,'done');
assert.deepEqual(events,['save','water','victory','レインボー・ハート！']);assert.equal(shown,1);
c.answer338();assert.equal(s.coins,10);assert.equal(shown,1);assert.equal(events.length,4);
console.log('PASS pond victory rollback, retry and single reward');
