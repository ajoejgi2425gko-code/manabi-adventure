const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(f,'utf8');
class Element {
 constructor(){this.children=[];this.classList={add(){},remove(){},toggle(){}};this.style={};this.events={}}
 append(...nodes){for(const node of nodes){node.parentNode=this;this.children.push(node)}}
 replaceChildren(){this.children=[]}
 replaceWith(node){const p=this.parentNode;p.children[p.children.indexOf(this)]=node;node.parentNode=p;this.parentNode=null}
 click(){this.events.click()}
 addEventListener(name,fn){this.events[name]=fn}
 setAttribute(){}
}
function scene(mode,replay=false,story=false){
 const panel=new Element();
 let image,timer,unlocks=0,now=0,delay,writes=0;
 const wide={matches:true,addEventListener(k,fn){this.change=fn},removeEventListener(k,fn){if(fn===this.change)this.change=null}};
 const rotate=value=>{wide.matches=value;wide.change?.()};
 const ctx={s:{},firstMagic373(){},replayMagic374(){},hmPage(){},cgUnlock710(){unlocks++},
  matchMedia:()=>wide,performance:{now:()=>now},hmSaveTransform1295(){writes++},
  setTimeout(fn,ms){timer=fn;delay=ms;return 1},clearTimeout(){timer=null},
  app:{contains:p=>p===panel,querySelector:()=>panel},document:{createElement:()=>new Element()},
  Image:class extends Element{constructor(){super();image=this;this.complete=mode==='ready';this.naturalWidth=this.complete?100:0}}};
 ctx.document.addEventListener=(k,fn)=>ctx.document[k]=fn;
 ctx.document.removeEventListener=(k,fn)=>{if(ctx.document[k]===fn)delete ctx.document[k]};
 ctx.window=ctx;
 if(story){
  ctx.hmRun={owner:ctx.s,id:'c1e2',line:1};
  ctx.hmNext=d=>ctx.hmRun.line+=d;
 }
 vm.runInNewContext(read('engine/first-transform1275.js'),ctx);
 if(story)ctx.hmNext(1);else if(replay)ctx.replayMagic374();else ctx.firstMagic373();
 const [head,stage,dialog]=panel.children[0].children, [tools,,line,buttons]=dialog.children;
 function click(j=0){const b=buttons.children.at(j===-1?0:j===1?-1:buttons.children[1].textContent==='よみあげ'?-1:1);assert.ok(!b.disabled);b.events.click()}
 assert.equal(head.children[1].textContent,'色をなくした庭');assert.equal(tools.children[0].textContent,'▶ AUTO');const src=()=>stage.children[0].src;
 for(let i=0;i<7;i++){assert.match(src(),/casual/);click()}
 click(replay?1:0);click();assert.match(line.textContent,/言うの/);click();
 assert.equal(line.textContent,'ピンクの魔法石よ、心に光を！');click();
 assert.equal(line.textContent,'ハート・プリズムチェンジ！');
 if(mode!=='ready'){
  assert.match(src(),/casual/);assert.ok(buttons.children.at(-1).disabled);
  if(mode.startsWith('rotate')){
   const before=writes,stale=timer;
   assert.equal(delay,3000);now=1200;rotate(false);assert.equal(timer,null);
   now+=5000;stale();buttons.children.at(-1).events.click();
   assert.equal(line.textContent,'ハート・プリズムチェンジ！');
   ctx.document.hidden=true;ctx.document.visibilitychange();
   if(mode==='rotateLoad'){image.complete=true;image.naturalWidth=100;image.events.load()}
   if(mode==='rotateError')image.events.error();
   rotate(true);assert.equal(timer,null);assert.equal(unlocks,0);assert.match(src(),/casual/);
   now+=9000;ctx.document.hidden=false;ctx.document.visibilitychange();
   if(mode==='rotateTimeout'){assert.equal(delay,1800);now+=1800;timer()}
   assert.equal(writes,before);assert.equal(wide.change,null);assert.equal(ctx.document.visibilitychange,undefined);
   assert.equal(unlocks,mode==='rotateLoad'&&!replay?1:0);
  }
  if(mode==='late'){image.complete=true;image.naturalWidth=100;image.events.load()}
  if(mode==='error')image.events.error();
  if(mode==='timeout')timer();
  if(mode==='back'){click(-1);assert.equal(timer,null);image.events.load();assert.match(src(),/casual/);return}
 }
 const cg=mode==='ready'||mode==='late'||mode==='rotateLoad';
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
for(const mode of ['rotateLoad','rotateTimeout','rotateError']){
 scene(mode,false,true);scene(mode,true);
}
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
const gardenEnd=core.episodes.find(e=>e.id==='c1e2').lines.length;
for(let i=0;i<gardenEnd;i++)assert.equal(story.gardenAt(i,gardenEnd,true),false);
assert.equal(story.gardenAt(gardenEnd,gardenEnd,false),false);
assert.equal(story.gardenAt(gardenEnd,gardenEnd,true),true);
const aqua=core.episodes.find(e=>e.id==='c1e4').lines;
const cue=aqua.findIndex(([s,t])=>s==='アクア'&&t.includes(c.HMAquaCostume1287.spell));
assert.ok(cue>0);
for(const line of [0,cue-1,cue,cue+1,0,aqua.length]){
 c.hmRun={owner:c.s,id:'c1e4',line};
 assert.equal(c.hmScene('garden','aquaMagic'),line<cue-1?'aquaCasual':'aquaMagic');
 const pond=story.pondBackground(aqua,line);
 assert.equal(pond,line<cue?'assets/bg-pond-before.webp':'assets/bg-pond-after.webp');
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

// Drive the actual checkpoint and story entry points without a browser.
{
 const panel=new Element();
 panel.isConnected=true;
 panel.querySelector=q=>q==='.introDialog740'?panel.children[0].children[2]:null;
 let failed=false,writes=0,completed=[];
 const ep={id:'c1e2',lines:[['a'],['b'],['c']]};
 const ctx={s:{},profileBlocked971:false,HMCore:{episodes:[ep],unlocked:()=>true},
  hmState:()=>({completed}),save(){writes++;return !failed},
  hmPage(){},hmTitle293(){},hmChapters(){},hmRender(){panel.replaceChildren()},
  hmNext(d){ctx.hmRun.line+=d;ctx.hmRender()},
  app:{contains:p=>p===panel,querySelector:q=>q==='.title293'?null:panel},
  document:{getElementById:()=>null,createElement:()=>Object.assign(new Element(),{isConnected:true,remove(){this.isConnected=false}})},
  Image:class extends Element{constructor(){super();this.complete=true;this.naturalWidth=100}}};
 ctx.window=ctx;
 const run=src=>vm.runInNewContext(src,ctx);
 run(read('engine/dev936.js').split('/* dev972:')[1].split('*/').slice(1).join('*/').split('/* dev973:')[0]);
 run(read('engine/first-transform1275.js'));
 const start=()=>{ctx.hmRun={id:ep.id,owner:ctx.s,line:1};ctx.hmRender();ctx.hmNext(1)};
 const dialog=()=>panel.children[0].children[2],line=()=>dialog().children[2].textContent;
 const click=(i=0)=>dialog().children[3].children.at(i===-1?0:i===1?-1:dialog().children[3].children[1].textContent==='よみあげ'?-1:1).events.click();
 const reload=()=>{
  ctx.s=JSON.parse(JSON.stringify(ctx.s));ctx.hmRun=null;
  assert.ok(ctx.hmResumeStoryCheckpoint1216(ep.id));
 };
 start();
 for(let i=0;i<7;i++)click();
 reload();click(1);
 const chosen=line();assert.match(chosen,/ミティと一緒/);reload();assert.equal(line(),chosen);
 click(-1);reload();click();click(1);assert.equal(line(),chosen);
 failed=true;click();
 assert.equal(ctx.s.hmStoryResume971.transform1295.beat,7);
 const retry=dialog().children[4].children[1];
 failed=false;retry.onclick();assert.equal(ctx.s.hmStoryResume971.transform1295.beat,8);
 click();retry.onclick();reload();assert.equal(line(),'ピンクの魔法石よ、心に光を！');
 click();reload();assert.equal(line(),'ハート・プリズムチェンジ！');
 for(let i=0;i<5;i++)click();
 reload();assert.equal(ctx.hmRun.line,2);ctx.hmNext(-1);
 assert.equal(ctx.s.hmStoryResume971.transform1295.beat,14);
 reload();assert.equal(line(),'今度はわたしが、みんなを守る番だよ！');
 click(-1);assert.equal(ctx.s.hmStoryResume971.transform1295.beat,13);
 click();click();assert.equal(ctx.hmRun.line,2);
 ctx.s.hmStoryResume971={id:ep.id,line:1,transform1295:{beat:88,choice:null}};
 reload();assert.equal(ctx.hmRun.line,1);assert.equal(ctx.s.hmStoryResume971.transform1295,undefined);
 ctx.hmNext(1);click(-1);assert.equal(ctx.s.hmStoryResume971.transform1295,undefined);
 // Old saves have no transformation fields. Reload every beat on both paths.
 for(const pick of [0,1]){
  ctx.s.hmStoryResume971={id:ep.id,line:1};
  reload();ctx.hmNext(1);
  for(let beat=0;beat<15;beat++){
   const text=line();
   reload();assert.equal(line(),text);
   assert.equal(ctx.s.hmStoryResume971.transform1295.beat,beat);
   if(beat===7){click(pick);const reply=line();reload();assert.equal(line(),reply)}
   click();
  }
  assert.equal(ctx.s.hmStoryResume971.line,2);
  assert.equal(ctx.s.hmStoryResume971.transform1295,undefined);
 }
 completed=[ep.id];ctx.s.hmStoryResume971={id:'c1e3',line:3};
 const before=writes;start();click();assert.equal(writes,before);assert.equal(ctx.s.hmStoryResume971.id,'c1e3');
 console.log('PASS transformation resume, choice, retry, rollback, replay protection');
}

// Run the album renderer with a different active story cursor and no save API.
{
 const pending={owner:c.s,id:'c1e4',line:0};
 let panel,stage,art,portrait;
 const node=(tag,cls)=>{
  const el=new Element();
  el.style.setProperty=(k,v)=>el.style[k]=v;
  el.classList.remove=()=>{};
  el.appendChild=x=>el.append(x);
  el.remove=()=>{el.parentNode=null};
  if(cls==='replayArt759'){
   stage=el;art=node('div');portrait=node('img');
   el.querySelector=()=>art;
   art.querySelector=()=>art.children[0];
   art.querySelectorAll=()=>[portrait,...art.children];
  }
  return el;
 };
 Object.assign(c,{hmRun:pending,hmRender(){},document:{head:node('head'),createElement:node},
  valid:()=>true,hmState:()=>({completed:core.episodes.map(e=>e.id)}),
  HMMusic:{storyCue1258(){}},stopStoryVoice611(){},frame:()=>panel=node('section'),
  node,btn:(label,click)=>({label,click}),gallery(){},
  hmRibbonStoryKey:()=>'ribbon',hmSpeakerKey636:n=>n,hmMityExpression271:()=>'mity'});
 run(read('engine/awakening-art1286.js'));
 const storyArt=read('engine/dev753.js');
 const start=storyArt.indexOf('const storyArt753=');
 run(storyArt.slice(start,storyArt.indexOf('if(typeof app',start)));
 run(read('engine/hm-ui.js').match(/function hmViolaArt1352[^]*?\n}/)[0]);
 run(read('engine/hm-ui.js').match(/function hmStoryName1350[^]*?\n}/)[0]);
 c.document.createTextNode=textContent=>({textContent});
 run(read('engine/ruby332.js'));
 run(read('engine/ruby419.js'));
 const src=read('engine/dev759.js');
 run(src.slice(src.indexOf('function replay(e,i)'),src.indexOf('function branchReplay')));
 for(const [id,file] of [['c1e4','cg-aqua-transform1396'],['c2e4','cg-flare-magic'],['c3e4','cg-flora-magic']]){
  const ep=core.episodes.find(e=>e.id===id);
  const cue=ep.lines.findIndex(([,t])=>/アクア・プリズムチェンジ|赤い魔法石よ|小さな命を守る力/.test(t));
  assert.ok(cue>0);
  c.replay(ep,cue);
  const controls=()=>panel.children.at(-1).children.at(-1).children;
  const img=art.children[0];
  if(id==='c1e4')assert.equal(stage.innerHTML,'aquaMagic');
  assert.equal(img.src,'assets/'+file+(id==='c1e4'?'.png':'.webp'));
  assert.equal(portrait.style.visibility,undefined);
  assert.equal(img.style.visibility,'hidden');
  img.events.error();assert.equal(portrait.style.visibility,undefined);
  controls()[0].click();assert.equal(art.children.length,0);
  controls()[2].click();art.children[0].events.load();assert.equal(art.children[0].style.visibility,'visible');assert.equal(portrait.style.visibility,'hidden');
  controls()[2].click();assert.equal(art.children.length,0);
  if(id==='c1e4'){
   assert.equal(stage.innerHTML,'aquaMagic');
   assert.match(art.style['background-image'],/pond-after/);
   c.replay(ep,0);assert.equal(stage.innerHTML,'aquaCasual');
   assert.match(art.style['background-image'],/pond-before/);
  }
 }
 c.replay(core.episodes.find(e=>e.id==='c1e3'),1);assert.equal(stage.innerHTML,'aquaCasual');
 assert.equal(c.hmRun,pending);assert.equal(pending.line,0);
 console.log('PASS album awakenings, load failure, navigation, pond and cursor isolation');
}

// Run the production page music selector and story decorator without a browser.
{
 const noop=()=>{},frame={},scene={};
 const style=target=>({setProperty(k,v){target[k]=v}});
 const stage={matches:()=>true,style:style(scene),parentElement:{style:style(frame)}};
 const panel={dataset:{},querySelector:k=>k.startsWith('.story285Frame')?stage:null};
 const ctx={HMCore:core,HMAquaCostume1287:c.HMAquaCostume1287,s:{},hmPage:noop,home:noop,hmAudioSettings:noop,
  addEventListener:noop,document:{addEventListener:noop},app:{querySelector:()=>panel},
  HMStoryMission298:{question:noop},storyCG775:noop,hmRender:noop,hmGarden:noop,hmWater:noop,hmFinish:noop};
 ctx.window=ctx;vm.createContext(ctx);
 for(const file of ['hm-music','dev1241'])vm.runInContext(read('engine/'+file+'.js'),ctx);
 const music=vm.runInContext('HMMusic',ctx),episode=core.episodes.find(e=>e.id==='c1e4');
 const change=aqua.findIndex(([who,t])=>who==='アクア'&&t.includes('アクア・プリズムチェンジ'));
 assert.equal(change+1,cue);
 for(const [line,progress] of [[0,0],[change,0],[cue,0],[change,0],[cue,0],[cue+1,0],[aqua.length,4],[aqua.length,5],[aqua.length,2]]){
  ctx.hmRun={id:'c1e4',line,owner:ctx.s,progress484:progress,mission298:progress===5};
  ctx.hmRender();
  const file=progress===5?'royal-garden':line<cue?'bg-pond-before':'bg-pond-after';
  assert.equal(scene['background-image'],'url("assets/'+file+'.webp")');
  if(line===aqua.length)for(const key of ['background-image','--end-bg1215'])assert.equal(frame[key],scene['background-image']);
  assert.equal(music.forPage(episode.title),line===change?'prism':line<change?'orchestra10':'cyber31');
 }
 console.log('PASS Aqua transformation music and fountain mission backgrounds');
}
// The garden uses the real ruby dictionary, pauses AUTO at choices and waits for the CG.
{
 const panel=new Element(),timers=[],voices=[],previews=[];
 const ctx={s:{},firstMagic373(){},replayMagic374(){},hmPage(){},
  document:{createElement:()=>new Element()},app:{contains:()=>true,querySelector:()=>panel},
  Image:class extends Element{constructor(){super();this.complete=true;this.naturalWidth=1200}},
  setTimeout(fn){timers.push(fn);return timers.length},clearTimeout(){},
  hmSpeakLines1015(rows,fail,events){voices.push(events.done);return true},
  HMCurtain1430:{previewArt(p,src,auto,current,resume){assert.ok(current());previews.push(resume)}}};
 ctx.window=ctx;
 vm.runInNewContext(read('engine/ruby332.js')+'\n'+read('engine/ruby419.js')+'\n'+
  'storyText419=(el,t)=>{el.textContent=t;for(const [word,r] of HMStoryRuby419.parts(t))if(/[一-龠]/.test(word)&&!r)throw Error(word)};\n'+read('engine/first-transform1275.js'),ctx);
 ctx.firstMagic373();
 const [, ,dialog]=panel.children[0].children,[tools,,line,controls]=dialog.children;
 const auto=tools.children[0],next=()=>controls.children.at(-1).events.click();
 auto.onclick();
 for(let n=0;n<7;n++){voices.at(-1)();timers.pop()()}
 assert.ok(auto.hidden);voices.at(-1)();assert.equal(timers.length,0);
 next();assert.match(line.textContent,/一緒/);
 next();next();const before=voices.length;next();
 assert.equal(voices.length,before);assert.equal(previews.length,1);previews.pop()();
 assert.equal(voices.length,before+1);
 for(let n=0;n<4;n++)next();
 assert.ok(auto.hidden);
}
