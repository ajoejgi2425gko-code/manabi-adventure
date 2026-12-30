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
 getBoundingClientRect(){return {width:300,left:0}}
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
vm.runInContext(read('dev722'),env);
const tx=read('dev936').split('/* dev974:')[1].split(' const care=careAct512;')[1].split('/* dev977:')[0];
vm.runInContext('(()=>{const care=careAct512;'+tx,env);
let game,top,sky,foot,lanes,wish,actions;
function open(mode='sky'){
 env.hmMityLife();play.click();
 const menu=panel.lastElementChild,buttons=menu.children[1].children;
 assert.deepEqual(buttons.map(b=>b.dataset.game),['sky','hide','dance','snack','race']);
 for(const b of buttons)assert.ok(fs.existsSync(b.firstElementChild.src));
 buttons.find(b=>b.dataset.game===mode).click();game=panel.lastElementChild;[top,sky,foot]=game.children;
 lanes=sky.children.slice(0,3);[wish,actions]=foot.children;
 assert.ok(controls.inert);assert.ok(fs.existsSync(sky.children[3].src));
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
 for(let n=0;n<30;n++){
  const i=target();
  if(n<hits){
   sky.events.pointerdown({isPrimary:true,pointerId:1,clientX:150});
   sky.events.pointermove({pointerId:1,clientX:50+i*100});
   sky.events.pointerup();
  }
  until('reaction');assert.equal(game.dataset.result,n<hits?'hit':'miss');
  if(n===2&&hits>=3)assert.ok(game.classList.has('aurora1411'));
  if(n===9||n===19)assert.equal(game.dataset.sky,n===9?'moon':'dawn');
  until(n===29?'finish':'fall');
 }
 assert.equal(frame,null);
 assert.ok(sky.lastElementChild.firstElementChild.textContent.includes('★ '+hits+' / 30'));
 return actions.firstElementChild;
}
open();top.lastElementChild.click();panel.lastElementChild.firstElementChild.lastElementChild.click();assert.equal(saves,0);assert.ok(!controls.inert);
open();doc.hidden=true;doc.events.visibilitychange();assert.equal(frame,null);
doc.hidden=false;doc.events.visibilitychange();wide.matches=false;wide.events.change();assert.equal(frame,null);
wide.matches=true;wide.events.change();top.lastElementChild.click();assert.equal(frame,null);
const run=src=>vm.runInContext(src,env);
for(const [start,end,joy,bond] of [[0,5,5,1],[6,10,10,2],[11,15,15,3],[16,20,20,4],[21,25,30,5],[26,29,40,6],[30,30,50,10]]){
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
assert.equal(saves,31);
env.s=JSON.parse(JSON.stringify(env.s));grown=true;
const all=round(30);assert.match(sky.children[3].src,/917qa2-play/);all.click();
assert.equal(env.s.mityBond1413,20);assert.equal(env.s.careNeed513.play,100);
assert.equal(run('careLevel518()'),2);
const before=JSON.stringify(env.s.careNeed513);
round(30).click();round(30).click();
assert.equal(env.s.mityBond1413,40);assert.equal(env.s.care512.counts.play,2);
assert.equal(JSON.stringify(env.s.careNeed513),before);assert.equal(run('careLevel518()'),3);
env.s={hmEconomy:{jewels:5,xp:7}};fail=true;round(8).click();
assert.equal(env.s.mityBond1413,undefined);assert.equal(env.s.care512,undefined);
assert.equal(panel.lastElementChild.dataset.phase,'finish');
fail=false;panel.lastElementChild.children[2].lastElementChild.firstElementChild.click();
assert.equal(env.s.mityBond1413,2);assert.equal(env.s.careNeed513.play,70);
assert.equal(env.s.care512.counts.play,1);
env.careAct512('feed');assert.equal(env.s.careNeed513.feed,92);assert.equal(env.s.mityBond1413,2);
const stale=round(7);env.s={};stale.click();assert.equal(env.s.mityBond1413,undefined);
console.log('Mity: 0–30, no currency, care, bond, pause, cap, duplicate claim, rollback, retry and profile isolation OK');

// Drive each activity through what the player sees, including the actual dance sequence.
function stepFrame(){
 const fn=frame;assert.equal(typeof fn,'function',game.dataset.game+' '+game.dataset.phase);
 frame=null;fn(now+=100);
}
function playNew(mode,hits){
 open(mode);
 const phase=()=>game.dataset.phase;
 const count={hide:6,dance:15,snack:10,race:15}[mode];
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
    assert.equal(new Set(lanes.map(b=>Math.round(parseFloat(b.style.left)))).size,3);
    correct=box;
   }
   if(mode==='dance')correct=queue.shift();
   if(mode==='snack'){
    const img=actions.firstElementChild;assert.ok(fs.existsSync(img.src));
    correct=lanes.findIndex(b=>b.firstElementChild.firstElementChild.src===img.src);
   }
   if(mode==='race')correct=lanes.findIndex(b=>b.firstElementChild.hidden);
   assert.ok(correct>=0&&correct<=2);
   const win=turn<hits;
   if(mode==='snack'&&!win)until('feedback');
   else lanes[win?correct:(correct+1)%3].click();
   if(mode==='race')until('feedback');
   assert.equal(phase(),'feedback');assert.equal(game.dataset.result,win?'hit':'miss');
   lanes[0].click();assert.equal(phase(),'feedback');
   turn++;
  }
  stepFrame();
 }
 assert.equal(turn,count);assert.equal(phase(),'finish');assert.equal(frame,null);
 assert.equal(top.children[1].textContent,'★ '+(30*hits/count)+' / 30');
 return actions.firstElementChild;
}
for(const [mode,count] of Object.entries({hide:6,dance:15,snack:10,race:15})){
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

env.s={};playNew('hide',6);
const again=actions.lastElementChild;again.click();again.click();
assert.equal(env.s.mityBond1413,10);
panel.lastElementChild.children[1].children[4].click();
assert.equal(panel.lastElementChild.dataset.game,'race');
panel.lastElementChild.firstElementChild.lastElementChild.click();
assert.equal(frame,null);
console.log('PASS switch games after a single settlement');
