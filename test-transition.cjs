const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(f,'utf8');
class Element {
 constructor(){this.children=[];this.classList={add(){},remove(){},toggle(){}};this.style={};this.events={}}
 append(...nodes){for(const node of nodes){node.parentNode=this;this.children.push(node)}}
 replaceChildren(){this.children=[]}
 replaceWith(node){const p=this.parentNode;p.children[p.children.indexOf(this)]=node;node.parentNode=p;this.parentNode=null}
 addEventListener(name,fn){this.events[name]=fn}
 setAttribute(){}
}
function scene(mode,replay=false,story=false){
 const panel=new Element();
 let image,timer,unlocks=0;
 const ctx={s:{},firstMagic373(){},replayMagic374(){},hmPage(){},cgUnlock710(){unlocks++},
  setTimeout(fn){timer=fn;return 1},clearTimeout(){timer=null},
  app:{contains:p=>p===panel,querySelector:()=>panel},document:{createElement:()=>new Element()},
  Image:class extends Element{constructor(){super();image=this;this.complete=mode==='ready';this.naturalWidth=this.complete?100:0}}};
 ctx.window=ctx;
 if(story){
  ctx.hmRun={owner:ctx.s,id:'c1e2',line:1};
  ctx.hmNext=d=>ctx.hmRun.line+=d;
 }
 vm.runInNewContext(read('engine/first-transform1275.js'),ctx);
 if(story)ctx.hmNext(1);else if(replay)ctx.replayMagic374();else ctx.firstMagic373();
 const [,dialog]=panel.children, [,line,buttons]=dialog.children;
 function click(j=0){const b=buttons.children.at(j);assert.ok(!b.disabled);b.events.click()}
 const src=()=>panel.children[0].src;
 for(let i=0;i<7;i++){assert.match(src(),/casual/);click()}
 click(replay?1:0);click();assert.match(line.textContent,/言うの/);click();
 assert.equal(line.textContent,'ピンクの魔法石よ、心に光を！');click();
 assert.equal(line.textContent,'ハート・プリズムチェンジ！');
 if(mode!=='ready'){
  assert.match(src(),/casual/);assert.ok(buttons.children[0].disabled);
  if(mode==='late'){image.complete=true;image.naturalWidth=100;image.events.load()}
  if(mode==='error')image.events.error();
  if(mode==='timeout')timer();
  if(mode==='back'){click(-1);assert.equal(timer,null);image.events.load();assert.match(src(),/casual/);return}
 }
 const cg=mode==='ready'||mode==='late';
 assert.match(src(),cg?/cg-transform743/:/ribbon-magic/);
 click();assert.match(src(),/ribbon-magic/);
 if(story){
  for(let i=0;i<4;i++)click();
  assert.equal(ctx.hmRun.line,2);
  return;
 }
 click(-1);click(-1);assert.match(src(),/casual/);
 assert.equal(unlocks,cg&&!replay?1:0);
}
for(const mode of ['late','ready','error','timeout','back'])scene(mode);
scene('ready',true);scene('ready',false,true);
console.log('PASS first transformation load, navigation, fallback, replay');
const c={};c.window=c;vm.createContext(c);
const run=code=>vm.runInContext(code,c);
for(const f of ['data/campaign.js','engine/hm-life.js','engine/hm-core.js','engine/flare-awakening1277.js','engine/flora-awakening1279.js','engine/story-continuity1288.js'])run(read(f));
for(const name of ['hmFlareStoryKey','hmFloraStoryKey'])run(read('engine/hm-ui.js').split('\n').find(l=>l.startsWith('function '+name+'(')));
run(read('engine/story-expressions1285.js'));
const core=run('HMCore');
const quote=(id,n)=>core.episodes.find(e=>e.id===id).lines[n][1];
assert.equal(c.hmFlareStoryKey(quote('c2e4',0)),'flareSurprised');
assert.equal(c.hmFlareStoryKey(quote('c2e4',2)),'flareWorried');
assert.equal(c.hmFloraStoryKey(quote('c3e4',0)),'floraSurprised');
assert.equal(c.hmFloraStoryKey(quote('c3e4',2)),'floraWorried');
const reload=n=>core.read(JSON.parse(JSON.stringify(n)));
c.hmScene=(key,cast)=>cast;
c.s={};
run(read('engine/aqua-awakening1276.js'));
run(read('engine/aqua-costume1287.js'));
const mission=read('engine/dev1241.js');
run(mission.slice(0,mission.indexOf('\n(()=>{')));
const story=run('HMStory1241');
const aqua=core.episodes.find(e=>e.id==='c1e4').lines;
const cue=aqua.findIndex(([s,t])=>s==='アクア'&&t.includes(c.HMAquaCostume1287.spell));
assert.ok(cue>0);
for(const line of [0,cue-1,cue,cue+1,0,aqua.length]){
 c.hmRun={owner:c.s,id:'c1e4',line};
 assert.equal(c.hmScene('garden','aquaMagic'),line<cue?'aquaCasual':'aquaMagic');
 const pond=story.pondBackground(aqua,line);
 assert.equal(pond,line<=cue?'assets/bg-pond-before.webp':'assets/bg-pond-after.webp');
 assert.ok(fs.existsSync(pond));
}
assert.equal(story.specs.c1e4.next,'assets/royal-garden.webp');
let state=reload({});
for(const e of core.episodes.slice(0,5)){
 if(e.quest==='garden'||e.quest==='battle'){
  assert.equal(core.complete(state,e.id,0),null);
  state=reload({...state,[e.quest]:true});
 }
 state=reload(core.complete(state,e.id,0));
 assert.ok(state.completed.includes(e.id),e.id);
 assert.equal(state.garden,e.id!=='c1e1');
 assert.deepEqual(core.complete(state,e.id,1).completed,state.completed);
}
assert.ok(core.unlocked(state,'c2e1'));
console.log('PASS revised expressions, chapter one save round trips and repeat completions');
