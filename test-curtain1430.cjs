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
c.document={createElement:()=>({setAttribute(){},style:{},append(b){if(b.className==='flow1430')action=b}})};
const panel={isConnected:true,querySelector:()=>frame,addEventListener(){}};
const frame={append:el=>assert.equal(el.className,'light1430 heart'),classList:{contains:()=>false},querySelector:q=>q.includes('hmScene')?{querySelector:()=>null,matches:()=>false}:{parentElement:{prepend(){}},closest:()=>null,classList:{add(){}}}};
Object.assign(c,{app:{firstElementChild:panel},innerWidth:850,innerHeight:390,hmRun:{id:es[0].id,owner:c.s,line:0},readStory611(){},setTimeout:fn=>{timer=fn},clearTimeout:()=>{},hmNext:d=>{advanced+=d}});
h.stage(panel,c.hmRun,es[0]);action.onclick();
h.ended(panel,...es[0].lines[0]);assert(timer);action.onclick();timer();assert.equal(advanced,0);
action.onclick();h.ended(panel,...es[0].lines[0]);timer();assert.equal(advanced,1);
const choices=[];
h.complete({querySelector:()=>({prepend:b=>choices.push(b)})},full);
assert.equal(choices[0].className,'clearNext775');
const run1432={};
assert.deepEqual(['one','one',null,'one','two'].map(src=>h.firstView(run1432,src)),[true,false,false,true,true]);
assert(h.firstView({},'two'));
const cgData=read('engine/dev753.js');
run(cgData.slice(cgData.indexOf('const storyArt753='),cgData.indexOf("if(typeof app",cgData.indexOf('function storyCG775'))));
const art={querySelector:()=>null,matches:()=>false};
assert.equal(h.picture(es[0],4,art),'assets/cg745-c1e1.webp');
assert.equal(h.picture(es[0],0,art),null);
assert.equal(h.picture(es[7],4,{querySelector:()=>({src:'assets/cg-aqua-transform1396.png'})}),'assets/cg-aqua-transform1396.png');
assert(!read('index.html').includes('engine/dev1092.js'));
for(const [source,old] of [['ui302','ミティと 宝物を みにいく'],['dev734','ぼうけん・魔法の 成長'],['dev1215','まほうの せいちょう'],['dev722','まほうの なまえ'],['dev1004','data-letter1010'],['friends1423','hmLetterBox(']])assert(!read('engine/'+source+'.js').includes(old),source);
console.log('PASS 609 story voices, 7 letters, completion, rewards, rollback and playback');
// Drive the actual first chapter preview through the shared renderer.
let modal,spoken=0,delay=0,clock;
Object.assign(c,{
 AbortController,MutationObserver:class{observe(){} disconnect(){}},
 addEventListener(){},stopStoryVoice611(){},readStory611(){spoken++},
 setTimeout(fn,n){clock=fn;delay=n;return 1}
});
c.document.addEventListener=()=>{};
c.document.createElement=tag=>({
 tag,style:{},children:[],setAttribute(){},append(el){this.children.push(el);if(el.className==='flow1430')action=el},
 showModal(){this.open=true},close(){this.open=false;this.onclose()},remove(){this.isConnected=false}
});
panel.append=b=>{modal=b;b.isConnected=true};
c.hmRun.line=4;
h.stage(panel,c.hmRun,es[0]);
assert(modal.open);
const tap=modal.children[0],image=tap.children[0];
assert.equal(image.src,'assets/cg745-c1e1.webp');
image.naturalWidth=1200;image.onload();assert.equal(delay,0);
tap.onclick();assert(!modal.open);assert.equal(spoken,1);assert.equal(c.hmRun.line,4);
c.hmRun.line=3;
h.stage(panel,c.hmRun,es[0]);
c.hmNext=()=>{c.hmRun.line++;h.stage(panel,c.hmRun,es[0])};
action.onclick();h.ended(panel,...es[0].lines[3]);clock();
assert(modal.open);assert.equal(spoken,2);
const autoImage=modal.children[0].children[0];autoImage.naturalWidth=1200;autoImage.onload();
assert.equal(delay,3200);clock();assert(!modal.open);assert.equal(spoken,3);
assert.equal(c.hmRun.line,4);assert.equal(action.textContent,'Ⅱ AUTO');
h.ended(panel,...es[0].lines[4]);clock();assert.equal(c.hmRun.line,5);
h.stop();
c.hmRun.line=4;h.stage(panel,c.hmRun,es[0]);modal.children[0].children[0].onerror();
assert(!modal.open);assert.equal(spoken,4);
console.log('PASS dev1432 CG tap, timed AUTO, no skipped line, missing image recovery and retired routes');
