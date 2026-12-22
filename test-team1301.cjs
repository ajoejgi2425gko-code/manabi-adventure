const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const read=file=>fs.readFileSync(file,'utf8');
const timers=new Set(),sounds=[],spoken=[];
const images=[];
let quests=0,dialog,advances=0,picks=0;
class Element{
 constructor(tag){if(tag==='img')images.push(this);this.tag=tag;this.children=[];this.style={setProperty(){}};this.dataset={};this.classList={add(){}}}
 append(...els){this.children.push(...els)}
 replaceChildren(...els){this.children=els}
 setAttribute(){}
 addEventListener(key,fn){this[key]=fn}
 showModal(){this.open=true}
 close(){this.open=false}
 remove(){this.isConnected=false}
}
const c={s:{},hmBattleStart(){quests++},hmRescueStart(){quests++},document:{body:{append(d){dialog=d;d.isConnected=true}},createElement:t=>new Element(t)},
 hmAdventureChoose(){picks++;c.hmAdventureRun.run.phase='cast'},
 hmNext(d){advances++;c.hmRun.line+=d},hmState:()=>({}),HMLife:{available:()=>true},
 HMAdventure:{find:id=>({title:id})},HMAudio:{play:key=>sounds.push(key)},hmSpeakLines1015:lines=>spoken.push(lines[0]),
 setTimeout(fn,ms){const t={fn,ms};timers.add(t);return t},clearTimeout:t=>timers.delete(t)};
c.window=c;vm.createContext(c);
for(const f of ['voice1107','team-transform1301'])vm.runInContext(read('engine/'+f+'.js'),c);
const team=['ribbon','aqua','flare','flora','luna','stella'];
function check(count,magic){
 const units=dialog.children[1].children;
 assert.equal(units.length,count);
 units.forEach((unit,i)=>{
  const img=unit.children[0],suffix=magic?['-magic','-magic','-normal','-normal','',''][i]:'-casual';
  assert.equal(img.src,'assets/ch-'+team[i]+suffix+'.webp');
  assert.ok(fs.existsSync(img.src));
 });
}
function reveal(n){
 check(n,false);
 const button=dialog.children[3];
 button.onclick();check(n,false);
 const timeout=[...timers].find(t=>t.ms===3500);
 timeout.fn();check(n,true);assert.equal(sounds.at(-1),'transform');
 button.onclick();button.onclick();
 assert.equal(dialog.isConnected,false);assert.equal(timers.size,0);
}
for(const [id,n] of Object.entries({pond:1,lantern:2,tree:3,dream:5,star:6})){
 const a=c.hmAdventureRun={owner:c.s,run:{id,phase:'choose'}};
 const before=picks;
 c.hmAdventureChoose('aqua');const first=dialog;c.hmAdventureChoose('aqua');
 assert.equal(dialog,first);assert.equal(a.run.phase,'choose');
 reveal(n);assert.equal(picks,before+1);
 c.hmAdventureChoose('aqua');assert.equal(picks,before+1);
 assert.ok(c.HMVoice1107[JSON.stringify(spoken.at(-1))]);
}
for(const [id,line,n] of [['c2e1',0,2],['c3e2',6,3],['c6e3',4,6],['c7e3',1,6]]){
 const run=c.hmRun={id,line,owner:c.s},before=advances;
 c.hmNext(1);assert.equal(run.line,line);reveal(n);
 assert.equal(run.line,line+1);assert.equal(advances,before+1);
 c.hmNext(1);assert.equal(run.line,line+2);assert.ok(!dialog.isConnected);
 let album=0;c.HMTeam1301.story({id},line,()=>true,()=>album++);reveal(n);
 assert.equal(album,1);assert.equal(run.line,line+2);
}
for(const [chapter,count] of [2,3,4,5,6,6,6].entries()){
 c.hmRun={owner:c.s,id:'c'+(chapter+1)+'e4',line:12};
 if(chapter===0)c.hmBattleStart(true);else c.hmRescueStart();
 reveal(count);assert.equal(quests,chapter+1);
}
c.hmBattleStart(false);assert.equal(quests,8);assert.equal(dialog.isConnected,false);
c.hmRun={owner:c.s,id:'c2e1',line:0};c.hmNext(1);c.s={};
dialog.cancel({preventDefault(){}});assert.equal(c.hmRun.line,0);
assert.equal(timers.size,0);
async function normalLoad(){
 c.s.storyAutoVoice611=false;
 const start=images.length,voices=spoken.length;
 c.hmRun={owner:c.s,id:'c7e3',line:1};
 c.hmNext(1);check(6,false);
 const batch=images.slice(start);
 assert.equal(batch.length,12);
 batch[11].onerror();
 for(const img of batch.slice(0,-1))img.onload();
 await new Promise(setImmediate);
 const auto=[...timers].find(t=>t.ms===1500);assert.ok(auto);
 check(6,false);auto.fn();check(6,true);
 assert.equal(dialog.children[1].children[5].children[0].hidden,true);
 dialog.children[3].onclick();assert.equal(spoken.length,voices);
 assert.equal(c.hmRun.line,2);assert.equal(timers.size,0);
}
normalLoad().catch(e=>{console.error(e);process.exitCode=1});
console.log('PASS five adventure parties, four story and album cues, seven quests, delayed loads, double taps and profile isolation');
