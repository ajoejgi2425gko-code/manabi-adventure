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
let reduced=false,grown=false,frame=null,now=0,saves=0;
const env=Object.assign(new Element(),{s:{},app:{querySelector:()=>panel},document:doc,
 hmMityLife(){play.disabled=true;stage.replaceChildren();controls.inert=false},save(){saves++},
 hmAdventureRender(){},answer338(){},answer(){},renderQ(){},HMMityGrowth913:{stage:()=>grown?2:0},
 matchMedia:q=>q.includes('orientation')?wide:{matches:reduced},
 requestAnimationFrame(fn){assert.equal(frame,null);frame=fn;return 1},cancelAnimationFrame(){frame=null}});
env.window=env;vm.createContext(env);
const read=f=>fs.readFileSync('engine/'+f+'.js','utf8');
const care=read('renew507').split(/\r?\n/).filter(x=>/^(const (care512Actions|careNeed513|careOld513)=|function (careRead512|careAct512|careState513)\(|careAct512=function\(k\))/.test(x));
vm.runInContext(care.join('\n'),env);
vm.runInContext(read('dev722'),env);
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
 const shapes=lanes.map(l=>l.firstElementChild.textContent);
 assert.equal(new Set(shapes).size,3);
 const i=shapes.indexOf(wish.textContent[0]);assert.ok(i>=0);return i;
}
function collect(from,to){
 for(let n=from;n<=to;n++){
  const i=target(),prev=wish.textContent[0];
  lanes[i].click();until('reaction');assert.equal(game.dataset.result,'hit');
  lanes[(i+1)%3].click();
  until(n===5||n===30?'finish':'fall');
  if(game.dataset.phase==='fall')assert.notEqual(wish.textContent[0],prev);
  if(n===10||n===20)assert.equal(game.dataset.sky,n===10?'moon':'dawn');
 }
}
open();top.lastElementChild.click();assert.equal(saves,0);assert.ok(!controls.inert);
open();actions.firstElementChild.click();
doc.hidden=true;doc.events.visibilitychange();assert.equal(frame,null);
doc.hidden=false;doc.events.visibilitychange();wide.matches=false;wide.events.change();assert.equal(frame,null);
wide.matches=true;wide.events.change();
const first=target();until('reaction');assert.equal(game.dataset.result,'miss');until('fall');
assert.equal(target(),first);assert.equal(frame,null);lanes[first].click();until('fall');
assert.equal(game.dataset.mode,'fly');
sky.events.pointerdown({isPrimary:true,pointerId:1,clientX:150});
sky.events.pointermove({pointerId:1,clientX:50+target()*100});
until('reaction');assert.equal(game.dataset.result,'hit');until('fall');
collect(3,5);assert.ok(game.classList.has('aurora1411'));assert.equal(saves,0);
actions.firstElementChild.click();collect(6,30);assert.equal(frame,null);
assert.equal(top.children[1].firstElementChild.textContent,'★ 30 / 30');
actions.firstElementChild.click();top.lastElementChild.click();top.lastElementChild.click();
assert.equal(saves,1);assert.equal(env.s.care512.counts.play,1);assert.equal(env.s.careNeed513.play,100);
grown=reduced=true;open();assert.match(sky.children[3].src,/917qa2-play/);
actions.firstElementChild.click();assert.equal(frame,null);collect(1,5);
actions.lastElementChild.click();assert.equal(saves,1);
env.s={};open();actions.lastElementChild.click();
const [,field,,footer]=stage.lastElementChild.children;
footer.firstElementChild.click();assert.equal(saves,1);
for(const token of field.children.slice(1))token.click();
footer.firstElementChild.click();assert.equal(saves,2);
env.s={};open();actions.firstElementChild.click();collect(1,5);
actions.firstElementChild.click();top.lastElementChild.click();assert.equal(saves,3);
env.s={};open();actions.firstElementChild.click();collect(1,5);env.s={};actions.lastElementChild.click();
assert.equal(saves,3);assert.equal(env.s.care512,undefined);
console.log('Mity sky catch: 5/30, pause, retry, replay, full gauge, quick play and profile isolation OK');
