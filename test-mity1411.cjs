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
 hmMityLife(){play.disabled=true;stage.replaceChildren();controls.inert=false},save(){saves++;return !fail},copyRecord:structuredClone,HMEconomy:require('./engine/economy295.js'),
 hmAdventureRender(){},answer338(){},answer(){},renderQ(){},HMMityGrowth913:{stage:()=>grown?2:0},
 matchMedia:q=>q.includes('orientation')?wide:{matches:false},
 requestAnimationFrame(fn){assert.equal(frame,null);frame=fn;return 1},cancelAnimationFrame(){frame=null}});
env.window=env;vm.createContext(env);
const read=f=>fs.readFileSync('engine/'+f+'.js','utf8');
const care=read('renew507').split(/\r?\n/).filter(x=>/^(const (care512Actions|careNeed513|careOld513)=|function (careRead512|careAct512|careState513)\(|careAct512=function\(k\))/.test(x));
vm.runInContext(care.join('\n'),env);
vm.runInContext(read('dev722'),env);
const tx=read('dev936').split('/* dev974:')[1].split(' const care=careAct512;')[1].split('/* dev977:')[0];
vm.runInContext('(()=>{const care=careAct512;'+tx,env);
let game,top,sky,foot,lanes,wish,actions;
function open(){
 env.hmMityLife();play.click();game=panel.lastElementChild;[top,sky,foot]=game.children;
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
open();top.lastElementChild.click();assert.equal(saves,0);assert.ok(!controls.inert);
open();doc.hidden=true;doc.events.visibilitychange();assert.equal(frame,null);
doc.hidden=false;doc.events.visibilitychange();wide.matches=false;wide.events.change();assert.equal(frame,null);
wide.matches=true;wide.events.change();top.lastElementChild.click();assert.equal(frame,null);
round(0).click();assert.equal(saves,0);
const claim=round(12);assert.equal(saves,0);claim.click();claim.click();
assert.equal(saves,1);assert.equal(env.s.care512.counts.play,1);assert.equal(env.s.careNeed513.play,100);
assert.equal(env.s.hmEconomy.jewels,12);env.s=JSON.parse(JSON.stringify(env.s));
grown=true;const all=round(30);assert.match(sky.children[3].src,/917qa2-play/);all.click();
assert.equal(env.s.hmEconomy.jewels,42);assert.equal(env.s.care512.counts.play,1);
env.s={hmEconomy:{jewels:5,xp:7}};fail=true;round(8).click();
assert.equal(env.s.hmEconomy.jewels,5);assert.equal(env.s.care512,undefined);
assert.equal(panel.lastElementChild.dataset.phase,'finish');
fail=false;panel.lastElementChild.lastElementChild.lastElementChild.firstElementChild.click();
assert.equal(env.s.hmEconomy.jewels,13);assert.equal(env.s.hmEconomy.xp,7);
assert.equal(env.s.care512.counts.play,1);
env.s.hmEconomy.jewels=999998;const capped=round(10);
assert.match(sky.lastElementChild.firstElementChild.textContent,/＋1$/);
capped.click();assert.equal(env.s.hmEconomy.jewels,999999);
const stale=round(7);env.s={};stale.click();assert.equal(env.s.hmEconomy,undefined);
console.log('Mity: 30 stars, pause, scoring, full gauge, cap, duplicate claim, rollback, retry and profile isolation OK');
