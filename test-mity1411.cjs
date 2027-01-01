// Drive the shipped care handlers with a deterministic frame clock and lightweight DOM.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
class Element {
 children=[];dataset={};style={setProperty(k,v){this[k]=v}};events={};classList=new Set();
 constructor(){this.classList.remove=this.classList.delete}
 get isConnected(){return this===panel||!!this.parent?.isConnected}
 get firstElementChild(){return this.children[0]}
 get lastElementChild(){return this.children.at(-1)}
 append(...nodes){for(const n of nodes){n.parent=this;this.children.push(n)}}
 remove(){this.parent.children=this.parent.children.filter(x=>x!==this);this.parent=null}
 replaceChildren(...nodes){for(const n of this.children)n.parent=null;this.children=[];this.append(...nodes)}
 setAttribute(k,v){this[k]=v}
 removeAttribute(k){delete this[k]}
 addEventListener(k,f){this.events[k]=f}
 removeEventListener(k){delete this.events[k]}
 focus(){}
 click(){if(!this.disabled)this.onclick()}
 getBoundingClientRect(){return {width:300,left:0,top:0,height:200}}
}
const panel=new Element(),play=new Element(),stage=new Element(),controls=new Element();
panel.append(stage,controls);controls.append(play);
panel.querySelector=q=>q.includes("careAct512('play')")?play:q==='.mity287Stage'?stage:q==='.sceneControls715'?controls:null;
const wide=new Element(),doc=new Element();wide.matches=true;doc.createElement=()=>new Element();
let fail=false,grown=false,frame=null,now=0,saves=0;
const env=Object.assign(new Element(),{s:{},app:{querySelector:q=>['.care512','.mityScene715'].includes(q)?panel:null},document:doc,
 hmMityLife(){play.disabled=true;stage.replaceChildren();controls.inert=false},save(){saves++;return !fail},copyRecord:structuredClone,HMMity333:{level:()=>1},
 hmAdventureRender(){},answer338(){},answer(){},renderQ(){},HMMityGrowth913:{stage:()=>grown?2:0},
 matchMedia:q=>q.includes('orientation')?wide:{matches:false},
 requestAnimationFrame(fn){assert.equal(frame,null);frame=fn;return 1},cancelAnimationFrame(){frame=null}});
env.window=env;vm.createContext(env);
const read=f=>fs.readFileSync('engine/'+f+'.js','utf8');
const care=read('renew507').split(/\r?\n/).filter(x=>/^(const (care512Actions|careNeed513|careOld513)=|function (careRead512|careAct512|careState513)\(|careAct512=function\(k\))/.test(x));
const source=read('renew507');
const logic=source.match(/function mityBond1413[\s\S]*?\n};/)[0];
vm.runInContext(care.join('\n')+'\n'+logic+'\n'+source.split(/\r?\n/).find(x=>x.startsWith('function careLevel518')),env);
// Follow the shipped action wrappers so dropped round arguments fail the score test.
const wrappers=source.split(/\r?\n/).filter(x=>/^(const (careAct585|act615|careAct648)=|let careAction648=)/.test(x));
wrappers.push('function revealCare690(){}',read('dev690').match(/const actionBase=careAct512.*?(?=const talkBase)/)[0]);
wrappers.push(read('dev700').split(/\r?\n/).find(x=>x.includes('const care=careAct512')));
vm.runInContext(wrappers.join('\n'),env);
vm.runInContext(source.slice(source.indexOf('const dishes1416='),source.indexOf('const care623=')),env);
vm.runInContext(read('dev722'),env);
const tx=read('dev936').split('/* dev974:')[1].split(' const care=careAct512;')[1].split('/* dev977:')[0];
vm.runInContext('(()=>{const care=careAct512;'+tx,env);
let game,top,sky,foot,lanes,wish,actions;
function open(mode='sky'){
 env.hmMityLife();play.click();
 const menu=panel.lastElementChild,buttons=menu.children[1].children;
 assert.deepEqual(buttons.map(b=>b.dataset.game),['sky','hide','dance','snack','race']);
 for(const [i,b] of buttons.entries()){
  assert.ok(fs.existsSync(b.firstElementChild.src));
  assert.ok(b.lastElementChild.textContent.endsWith([20,10,15,15,20][i]+'かい'));
 }
 buttons.find(b=>b.dataset.game===mode).click();game=panel.lastElementChild;[top,sky,foot]=game.children;
 lanes=sky.children.slice(0,mode==='hide'?4:['sky','race'].includes(mode)?5:3);[wish,actions]=foot.children;
 assert.ok(controls.inert);assert.ok(fs.existsSync(sky.children[lanes.length].src));
}
function until(phase){
 for(let i=0;i<60&&game.dataset.phase!==phase;i++){const fn=frame;frame=null;fn(now+=100)}
 assert.equal(game.dataset.phase,phase);
}
function target(){
 const visible=lanes.filter(l=>!l.firstElementChild.hidden);
 assert.equal(visible.length,1);return lanes.indexOf(visible[0]);
}
function round(hits){
 open();assert.equal(game.dataset.phase,'fall');
 for(let n=0;n<20;n++){
  const i=target();
  if(n<hits){
   sky.events.pointerdown({isPrimary:true,pointerId:1,clientX:150});
   sky.events.pointermove({pointerId:1,clientX:30+i*60});
   sky.events.pointerup();
  }
  until('reaction');assert.equal(game.dataset.result,n<hits?'hit':'miss');
  if(n===2&&hits>=3)assert.ok(game.classList.has('aurora1411'));
  if(n===6||n===12)assert.equal(game.dataset.sky,n===6?'moon':'dawn');
  if(n===19||n===hits+2){until('finish');break}until('fall');
 }
 assert.equal(frame,null);
 assert.ok(sky.lastElementChild.firstElementChild.textContent.includes('★ '+hits+' / 20'));
 return actions.firstElementChild;
}
open();top.lastElementChild.click();panel.lastElementChild.firstElementChild.lastElementChild.click();assert.equal(saves,0);assert.ok(!controls.inert);
open();doc.hidden=true;doc.events.visibilitychange();assert.equal(frame,null);
doc.hidden=false;doc.events.visibilitychange();wide.matches=false;wide.events.change();assert.equal(frame,null);
wide.matches=true;wide.events.change();top.lastElementChild.click();assert.equal(frame,null);
const run=src=>vm.runInContext(src,env);
for(const [start,end,joy,bond] of [[0,3,5,1],[4,6,10,2],[7,10,15,3],[11,13,20,4],[14,16,30,5],[17,19,40,6],[20,20,50,10]]){
 for(let i=start;i<=end;i++){
  env.s={careNeed513:{play:20},hmEconomy:{jewels:42,xp:7}};
  const claim=round(i);
  assert.match(sky.lastElementChild.firstElementChild.textContent,new RegExp('ごきげん ＋'+joy+'　♡ なかよし ＋'+bond+'$'));
  assert.equal(env.s.mityBond1413,undefined);
  claim.click();claim.click();
  assert.equal(env.s.mityBond1413,bond);assert.equal(env.s.careNeed513.play,20+joy);
  assert.equal(env.s.care512.counts.play,1);assert.deepEqual(env.s.hmEconomy,{jewels:42,xp:7});
 }
}
assert.equal(saves,21);
env.s=JSON.parse(JSON.stringify(env.s));grown=true;
const all=round(20);assert.match(sky.children[lanes.length].src,/917qa2-play/);all.click();
assert.equal(env.s.mityBond1413,20);assert.equal(env.s.careNeed513.play,100);
assert.equal(run('careLevel518()'),2);
const before=JSON.stringify(env.s.careNeed513);
round(20).click();round(20).click();
assert.equal(env.s.mityBond1413,40);assert.equal(env.s.care512.counts.play,2);
assert.equal(JSON.stringify(env.s.careNeed513),before);assert.equal(run('careLevel518()'),3);
env.s={hmEconomy:{jewels:5,xp:7}};fail=true;round(6).click();
assert.equal(env.s.mityBond1413,undefined);assert.equal(env.s.care512,undefined);
assert.equal(panel.lastElementChild.dataset.phase,'finish');
fail=false;panel.lastElementChild.children[2].lastElementChild.firstElementChild.click();
assert.equal(env.s.mityBond1413,2);assert.equal(env.s.careNeed513.play,70);
assert.equal(env.s.care512.counts.play,1);
env.careAct512('feed');assert.equal(env.s.careNeed513.feed,92);assert.equal(env.s.mityBond1413,2);
const stale=round(7);env.s={};stale.click();assert.equal(env.s.mityBond1413,undefined);
console.log('Mity: 0–20, no currency, care, bond, pause, cap, duplicate claim, rollback, retry and profile isolation OK');

// Drive each activity through what the player sees, including the actual dance sequence.
function stepFrame(){
 const fn=frame;assert.equal(typeof fn,'function',game.dataset.game+' '+game.dataset.phase);
 frame=null;fn(now+=100);
}
function playNew(mode,hits){
 open(mode);
 const phase=()=>game.dataset.phase;
 const count={hide:10,dance:15,snack:15,race:20}[mode];
 let queue=[],previousPose,box,turn=0,seen=false;
 for(let i=0;i<1400&&phase()!=='finish';i++){
  if(phase()==='peek')box=lanes.findIndex(b=>b['aria-pressed']==='true');
  if(phase()==='demo'){
   const pose=Number(game.dataset.pose);
   if(previousPose!==pose)queue.push(pose);
   previousPose=pose;
  }
  if(phase()==='ready')previousPose=null;
  if(['find','copy','serve','fly'].includes(phase())){
   if(!seen){
    wide.matches=false;wide.events.change();assert.equal(frame,null);
    const old=phase();lanes[0].click();assert.equal(phase(),old);
    wide.matches=true;wide.events.change();seen=true;
    if(mode==='dance'){
     assert.equal(actions.firstElementChild.hidden,false);
     actions.firstElementChild.click();assert.equal(phase(),'ready');queue=[];continue;
    }
   }
   let correct;
   if(mode==='hide'){
    assert.equal(new Set(lanes.map(b=>Math.round(parseFloat(b.style.left)))).size,4);
    correct=box;
   }
   if(mode==='dance')correct=queue.shift();
   if(mode==='snack'){
    const img=actions.firstElementChild;assert.ok(fs.existsSync(img.src));
    correct=lanes.findIndex(b=>b.firstElementChild.firstElementChild.src===img.src);
   }
   if(mode==='race')correct=lanes.findIndex(b=>b.firstElementChild.hidden);
   assert.ok(correct>=0&&correct<lanes.length);
   const win=turn<hits;
   if(mode==='snack'&&!win)until('feedback');
   else if(mode==='race'){
    sky.events.pointerdown({isPrimary:true,pointerId:2,clientY:20+(win?correct:(correct+1)%5)*40});sky.events.pointerup();
   }else lanes[win?correct:(correct+1)%lanes.length].click();
   if(mode==='race')until('feedback');
   assert.equal(phase(),'feedback');assert.equal(game.dataset.result,win?'hit':'miss');
   lanes[0].click();assert.equal(phase(),'feedback');
   turn++;
  }
  stepFrame();
 }
 assert.equal(turn,Math.min(count,hits+3));assert.equal(phase(),'finish');assert.equal(frame,null);
 assert.equal(top.children[1].textContent,'★ '+hits+' / '+count);
 return actions.firstElementChild;
}
for(const [mode,count] of Object.entries({hide:10,dance:15,snack:15,race:20})){
 const fresh=()=>({careNeed513:{play:20},hmEconomy:{jewels:100}});
 env.s=fresh();open(mode);stepFrame();top.lastElementChild.click();assert.equal(frame,null);
 assert.equal(env.s.mityBond1413,undefined);
 for(const hits of [0,Math.floor(count/2),count]){
  env.s=fresh();grown=hits===count;
  const claim=playNew(mode,hits);assert.equal(env.s.mityBond1413,undefined);
  fail=hits===0;claim.click();claim.click();
  if(fail){
   assert.equal(env.s.mityBond1413,undefined);fail=false;
   const retry=panel.lastElementChild;
   assert.equal(retry.dataset.game,mode);assert.equal(retry.dataset.phase,'finish');
   retry.children[2].lastElementChild.firstElementChild.click();
  }
  assert.equal(env.s.mityBond1413,hits===0?1:hits===count?10:3);
  assert.equal(env.s.careNeed513.play,hits===0?25:hits===count?70:35);
  assert.equal(env.s.care512.counts.play,1);assert.equal(env.s.hmEconomy.jewels,100);
 }
 console.log('PASS '+mode+' play, interruption, rotation, scores and save retry');
}

env.s={};playNew('hide',10);
const again=actions.lastElementChild;again.click();again.click();
assert.equal(env.s.mityBond1413,10);
panel.lastElementChild.children[1].children[4].click();
assert.equal(panel.lastElementChild.dataset.game,'race');
panel.lastElementChild.firstElementChild.lastElementChild.click();
assert.equal(frame,null);
console.log('PASS switch games after a single settlement');
for(const hits of [17,18,19]){
 env.s={careNeed513:{play:20}};
 const claim=playNew('race',hits);
 assert.match(sky.lastElementChild.lastElementChild.textContent,hits===17?/３かい ミス/:/ぴったり/);
 fail=true;claim.click();fail=false;
 const result=panel.lastElementChild;
 assert.equal(result.children[0].children[1].textContent,'★ '+hits+' / 20');
 result.children[2].lastElementChild.firstElementChild.click();
 assert.equal(env.s.mityBond1413,6);assert.equal(env.s.careNeed513.play,60);
}

// A retry settles exactly once. The third miss ends the round even between hits.
env.s={};open('sky');
for(const win of [false,true,false,true,false]){
 if(win)lanes[target()].click();
 until('reaction');until(top.children[1].textContent.includes('♡♡♡')?'finish':'fall');
}
assert.equal(game.dataset.phase,'finish');
const retry1436=actions.children[1];retry1436.click();retry1436.click();
assert.equal(env.s.care512.counts.play,1);
game=panel.lastElementChild;[top,sky,foot]=game.children;lanes=sky.children.slice(0,5);
assert.equal(game.dataset.phase,'fall');assert.ok(top.children[1].textContent.includes('♥♥♥'));
top.lastElementChild.click();panel.lastElementChild.firstElementChild.lastElementChild.click();
for(const mode of ['sky','race']){
 open(mode);
 assert.match(top.children[1].textContent,/0\/20$/);
 const times=[];
 for(let i=0;i<20;i++){
  const j=mode==='sky'?target():lanes.findIndex(b=>b.firstElementChild.hidden);
  lanes[j].click();
  const start=now;until(mode==='sky'?'reaction':'feedback');times.push(now-start);
  until(i===19?'finish':mode==='sky'?'fall':'fly');
 }
 assert.ok(times[0]>times[10]&&times[10]>times[19],times.join());
 actions.firstElementChild.click();
}
console.log('PASS cumulative misses, direct retry, sky and race acceleration');

// Play all three daily routines using the production room bindings.
const baseSelector=panel.querySelector;
const daily={feed:new Element(),wash:new Element(),sleep:new Element()};
controls.append(...Object.values(daily));
panel.querySelector=q=>Object.entries(daily).find(([key])=>q.includes("careAct512('"+key+"')"))?.[1]||baseSelector(q);
let careLayer,tray,actor,scene;
function careOpen(k){
 env.hmMityLife();daily[k].click();careLayer=panel.lastElementChild;
 assert.equal(careLayer.dataset.care,k);assert.ok(controls.inert);
 [scene,tray]=careLayer.children[1].children;
 actor=scene.lastElementChild;
 actor.getBoundingClientRect=()=>({left:0,top:0,width:200,height:200});
 assert.ok(fs.existsSync(actor.firstElementChild.src));
}
const pointer=(x,y,t=0)=>({clientX:x,clientY:y,timeStamp:t,pointerId:7,isPrimary:true});
function settle(k){
 assert.equal(careLayer.dataset.step,'done');assert.equal(env.s.care512,undefined);
 assert.ok(fs.existsSync(actor.firstElementChild.src));
 assert.ok(careLayer.firstElementChild.lastElementChild.hidden);
 const end=tray.lastElementChild;
 fail=true;end.click();assert.equal(env.s.care512,undefined);fail=false;
 const retry=panel.lastElementChild;assert.equal(retry.dataset.step,'done');
 const saveButton=retry.children[1].lastElementChild.firstElementChild;
 saveButton.click();saveButton.click();end.click();
 assert.equal(env.s.care512.counts[k],1);
 assert.equal(env.s.careNeed513[k],100);
 assert.deepEqual(env.s.hmEconomy,{jewels:42});assert.equal(env.s.mityBond1413,8);
 assert.equal(controls.inert,false);
}
function resetCare(){env.s={hmEconomy:{jewels:42},mityBond1413:8}}
run('Math.random=()=>0.9');
for(const form of [false,true]){
 grown=form;
 for(const k of Object.keys(daily)){
  resetCare();careOpen(k);tray.firstElementChild.click();
  careLayer.firstElementChild.lastElementChild.click();assert.equal(env.s.care512,undefined);assert.equal(controls.inert,false);
  env.s.careNeed513={[k]:100};env.hmMityLife();daily[k].click();assert.equal(panel.lastElementChild,controls);
 }
 let favorites=0;
 for(let i=0;i<4;i++){
  resetCare();careOpen('feed');
  assert.equal(tray.children.length,4);tray.children[i].click();
  tray.lastElementChild.click();assert.equal(careLayer.dataset.step,'menu');
  tray.children[i].click();favorites+=Number(careLayer.dataset.favorite==='true');
  const plate=tray.firstElementChild;
  plate.events.pointerdown(pointer(350,50));plate.events.pointermove(pointer(250,250));plate.events.pointerup(pointer(250,250));
  assert.equal(tray.children.length,2);
  plate.events.pointerdown(pointer(350,50));plate.events.pointermove(pointer(100,90));plate.events.pointerup(pointer(100,90));
  plate.onclick({detail:1});
  assert.equal(plate.firstElementChild.style['--bite'],'22%');
  actor.click();plate.click();assert.equal(careLayer.dataset.step,'eat');actor.click();
  settle('feed');
 }
 assert.equal(favorites,1);
 resetCare();careOpen('wash');
 actor.events.pointerdown(pointer(50,65));actor.events.pointermove(pointer(140,65,180));actor.events.pointerup(pointer(140,65,200));
 const foam=()=>actor.children.filter(e=>e.className==='bubble1415'&&!e.hidden).length;
 assert.equal(foam(),3);
 wide.matches=false;wide.events.change();actor.click();assert.equal(foam(),3);
 wide.matches=true;wide.events.change();
 for(let i=0;i<5;i++)actor.click();assert.equal(foam(),18);
 assert.equal(careLayer.dataset.step,'rinse');
 for(let i=0;i<6;i++)tray.firstElementChild.click();assert.equal(foam(),0);
 for(const phase of ['towel','dry']){
  assert.equal(careLayer.dataset.step,phase);
  for(let i=0;i<4;i++)actor.click();
 }
 settle('wash');
 for(let i=0;i<3;i++){
  resetCare();careOpen('sleep');
  tray.children[i].click();assert.equal(careLayer.dataset.step,'quilt');
  tray.children[(i+1)%3].click();assert.equal(careLayer.dataset.step,'tuck');
  actor.click();assert.equal(careLayer.dataset.step,'stroke');
  for(let j=0;j<6;j++)actor.click();
  assert.equal(careLayer.dataset.step,'lamp');tray.firstElementChild.click();
  assert.equal(scene.lastElementChild.className,'dream1415');
  assert.match(actor.firstElementChild.src,form?/917qa2-sleep/:/mity1416-sleep/);settle('sleep');
 }
}
resetCare();careOpen('feed');tray.firstElementChild.click();for(let i=0;i<4;i++)actor.click();
env.s={};tray.lastElementChild.click();assert.equal(env.s.care512,undefined);
console.log('PASS daily care: four dishes, drag, wash, bedding, both forms, retry, cancellation and profile isolation');

resetCare();grown=false;run('Math.random=()=>0');
env.s.careNeed513={feed:15,wash:100,sleep:100,play:100};
assert.ok(run('invite1416(s).includes(dishes1416[favorite1416()][0])'));
assert.match(run('invite1416(s)'),/かくれんぼ/);
for(const form of [false,true]){
 grown=form;resetCare();env.s.mityBond1413=40;
 careOpen('feed');tray.firstElementChild.click();for(let j=0;j<4;j++)actor.click();
 assert.equal(careLayer.dataset.step,'cream');actor.onclick({detail:1});
 assert.equal(careLayer.dataset.step,'done');tray.firstElementChild.click();
 assert.equal(careLayer.dataset.close,'hug');assert.equal(env.s.care512,undefined);
 tray.lastElementChild.click();assert.equal(env.s.care512.counts.feed,1);
 resetCare();env.s.mityBond1413=20;careOpen('wash');
 for(let j=0;j<6;j++)actor.click();
 assert.equal(careLayer.dataset.crown,'yes');actor.click();assert.equal(careLayer.dataset.crown,'');
 for(let j=0;j<13;j++)actor.click();
 tray.firstElementChild.click();assert.equal(careLayer.dataset.close,'pet');tray.lastElementChild.click();
 resetCare();careOpen('sleep');tray.firstElementChild.click();tray.firstElementChild.click();actor.click();
 for(let j=0;j<6;j++)actor.click();tray.firstElementChild.click();
 assert.equal(careLayer.dataset.dream,'ribbon');tray.lastElementChild.click();
 assert.equal(env.s.care512.counts.sleep,1);
}
console.log('PASS invitations, bond reactions, cream, foam crown and Ribbon dream');

const talkBody=read('dev917').split(' const act=careAct512,talk=careTalk518;')[1].split(' careAct512=function')[0];
const message=new Element(),portrait=new Element();
env.app.querySelector=q=>q.endsWith('Dialogue p')?message:q.endsWith('hmScene img')?portrait:null;
env.careTalk518=()=>{};env.grownCheck=()=>grown;
run('(()=>{const grown=window.grownCheck,talk=careTalk518;'+talkBody+'})();');
for(const form of [true,false]){
 grown=form;
 for(const [bond,answer] of [[0,form?/とべる/:/ありがとう/],[20,/なでて/],[40,/ぎゅっ/]]){
  env.s={storyAutoVoice611:false,mityBond1413:bond};
  env.careTalk518();assert.match(message.textContent,answer);
 }
}
console.log('PASS both forms and bond dialogue tiers');
