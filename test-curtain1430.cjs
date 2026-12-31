// Verify the final campaign data, including scripts loaded after part1309.
const assert=require('node:assert/strict');
const fs=require('fs'),vm=require('vm'),read=f=>fs.readFileSync(f,'utf8'),c={};c.window=c;const run=s=>vm.runInNewContext(s,c);for(const f of ['data/campaign','engine/hm-life','engine/hm-core',...Array.from({length:8},(_,i)=>'engine/story'+(401+i)),'engine/part1309','engine/aqua-awakening1276','engine/flare-awakening1277','engine/flora-awakening1279','engine/story-continuity1288','engine/ruby332','engine/ruby419'])run(read(f+'.js'));
const [es,r]=run('[HMCore.episodes,HMStoryRuby419]');
const shadows=Object.values(run('HMPart1309.shadows'));
run(read('engine/voice1107.js'));
run(read('engine/curtain1430.js'));
const h=run('HMCurtain1430'),v=JSON.parse(read('docs/dev1430/voice.json'));
const full={completed:es.map(e=>e.id)};
assert.equal(h.ready(full),true);
const incomplete={completed:[...full.completed.slice(1),full.completed[1]]};
assert.equal(h.ready(incomplete),false);
let count1430=0,clips=0;
for(const e of [...es,...shadows]){
 for(const [name,t] of e.lines){
  const k=JSON.stringify([name,t]);
  if(name==='ミティ')assert.doesNotMatch(t,/わたし|私|あたし/);
  if(name==='リボン')assert.doesNotMatch(t,/ぼく|僕/);
  assert.doesNotMatch(t,/（仮面を/);
  if(name==='一緒に考えよう')continue;
  assert.ok(fs.existsSync(c.HMVoice1107[k]),k);
  clips++;
  if(v[k])count1430++;
 }
}
assert.equal(clips,609);assert.equal(count1430,9);
assert.equal(h.cards.length,7);
for(const [bg,w,t] of h.cards){
 assert.ok(fs.existsSync('assets/cg-'+bg+'.webp'));
 assert.ok(v[JSON.stringify([w,t])]);
}
for(const [key,a] of Object.entries(v)){
 const [w,t]=JSON.parse(key);
 assert.equal(c.HMVoice1107[key],a.file);
 assert.doesNotMatch(r.parts(t).map(([b,y])=>y||b).join(''),/\p{Script=Han}/u);
 assert.equal(require('node:crypto').createHash('sha256').update(fs.readFileSync(a.file)).digest('hex'),a.sha256);
 assert(a.seconds>1&&a.seconds<12&&a.rms>800&&a.rms<3500);
}
for(const [id,marks] of Object.entries(h.moments)){
 const e=es.find(x=>x.id===id);
 for(const n of Object.keys(marks)){assert(e.lines[n]);assert.notEqual(e.quiz?.at,+n)}
}
run(read('engine/dev808.js').split('\n').find(x=>x.startsWith('function commitFields1399(')));
run(read('engine/parts626.js').split('\n').find(x=>x.startsWith('const HMDress644=')));
c.s={hmDressOwned644:[1,8,9]};
let writes=0;c.save=()=>{writes++;return false};
assert.equal(h.award(incomplete),false);assert.equal(writes,0);
assert.equal(h.award(full),false);assert.deepEqual(c.s,{hmDressOwned644:[1,8,9]});
c.save=()=>{writes++;return true};
assert(h.award(full));assert(h.award(full));assert.equal(writes,2);
assert.deepEqual([...c.s.hmDressOwned644],[1,8,9,10]);assert.equal(c.s.finale1430,true);
let action,timer,advanced=0;
c.document={createElement:()=>({setAttribute(){},style:{},append(){}})};
const panel={isConnected:true,querySelector:()=>frame,addEventListener(){}};
const frame={classList:{contains:()=>false},querySelector:q=>q.includes('hmScene')?{querySelector:()=>null,matches:()=>false}:{closest:()=>null,classList:{add(){}}},append:b=>{if(b.className==='flow1430')action=b}};
Object.assign(c,{app:{firstElementChild:panel},innerWidth:850,innerHeight:390,hmRun:{id:es[0].id,owner:c.s,line:0},readStory611(){},setTimeout:fn=>{timer=fn},clearTimeout:()=>{},hmNext:d=>{advanced+=d}});
h.stage(panel,c.hmRun,es[0]);action.onclick();
h.ended(panel,...es[0].lines[0]);assert(timer);action.onclick();timer();assert.equal(advanced,0);
action.onclick();h.ended(panel,...es[0].lines[0]);timer();assert.equal(advanced,1);
const choices=[];
h.complete({querySelector:()=>({prepend:b=>choices.push(b)})},full);
assert.equal(choices[0].className,'clearNext775');
console.log('PASS 609 story voices, 7 letters, completion, rewards, rollback and playback');
