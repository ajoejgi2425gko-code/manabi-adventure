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
  assert.equal(img.src,magic&&i>=2?'assets/ch-'+team[i]+'-item1470.png':'assets/ch-'+team[i]+suffix+'.webp');
  assert.ok(fs.existsSync(img.src));
 });
}
const names=['リボン','アクア','フレア','フローラ','ルーナ','ステラ'];
const art=['cg-transform743.webp','cg-aqua-transform1396.png','cg-flare-transform1469.png','cg-flora-transform1469.png','cg-luna-transform1469.png','cg-stella-transform1469.png'];
let done;
c.hmSpeakLines1015=(lines,error,events)=>{spoken.push(lines[0]);done=events.done;return true};
function fire(ms){
 assert.equal(timers.size,1);
 const task=[...timers][0];assert.equal(task.ms,ms);timers.delete(task);task.fn();
}
function reveal(n){
 check(n,false);
 const button=dialog.children[3],stage=dialog.children[1];
 fire(1300);
 for(let i=0;i<n;i++){
  const image=images.at(-1);
  assert.equal(image.src,'assets/'+art[i]);assert.ok(fs.existsSync(image.src));
  assert.equal(stage.children[0].children[0].src,'assets/ch-'+team[i]+'-casual.webp');
  image.onload();fire(300);assert.equal(stage.children[0],image);
  const row=spoken.at(-1);
  assert.equal(row[0],names[i]);assert.equal(row[1],(i?names[i]:'ハート')+'・プリズムチェンジ！');
  assert.ok(fs.existsSync(c.HMVoice1107[JSON.stringify(row)]));
  done();fire(420);
 }
 check(n,true);assert.equal(sounds.at(-1),'transform');
 if(n===6){
  const cg=images.at(-1);assert.equal(cg.src,'assets/cg-team1468.png');
  const png=fs.readFileSync(cg.src);assert.ok(png.readUInt32BE(16)>png.readUInt32BE(20));
  cg.onload();assert.equal(stage.children[0],cg);
 }
 assert.equal(timers.size,0);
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
// Hidden pages, failed art, manual stepping, stale callbacks, and early exit.
const wide={matches:true,addEventListener(k,fn){this.sync=fn},removeEventListener(){this.sync=null}};
c.matchMedia=()=>wide;
const start=()=>{c.hmRun={owner:c.s,id:'c7e3',line:1};c.hmNext(1)};
start();
const skip=dialog.children[4],manual=dialog.children[3];
manual.onclick();const old=images.at(-1);manual.onclick();old.onload();
const aqua=images.at(-1);assert.match(aqua.src,/aqua/);
aqua.onerror();assert.match(dialog.children[1].children[0].children[0].src,/aqua-magic/);
const late=done;
wide.matches=false;wide.sync();skip.onclick();manual.onclick();assert.equal(c.hmRun.line,1);
wide.matches=true;wide.sync();skip.onclick();skip.onclick();late();
assert.equal(c.hmRun.line,2);assert.equal(timers.size,0);assert.equal(wide.sync,null);
start();c.document.hidden=true;fire(1300);check(6,false);c.document.hidden=false;wide.sync();
fire(1300);fire(2000);assert.equal(spoken.at(-1)[0],'リボン');fire(6500);
assert.match(images.at(-1).src,/aqua/);dialog.children[4].onclick();
c.s.storyAutoVoice611=false;
const voices=spoken.length;
start();fire(1300);
for(let i=0;i<6;i++){
 const image=images.at(-1);
 if(i===0)fire(2000);else image.onerror();
 fire(2400);
}
check(6,true);assert.equal(voices,spoken.length);
const lateCG=images.at(-1);dialog.children[3].onclick();lateCG.onload();
assert.equal(c.hmRun.line,2);assert.equal(timers.size,0);
const stale=c.hmAdventureRun={owner:c.s,run:{id:'star',phase:'choose'}};
c.hmAdventureChoose('stella');const before=picks;stale.run.phase='cast';dialog.children[4].onclick();
assert.equal(picks,before);assert.equal(dialog.isConnected,false);
console.log('PASS individual chants, 5 adventures, 7 quests, live and replay, group CG, skip, mute, rotation, timeout and stale navigation');
