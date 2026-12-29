const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(f+'.js','utf8'),noop=()=>{};
const s={coins:0},input={value:'3',focus:noop},events=[];
let mode='fail',saved,shown=0;
const battle={after:noop,querySelector:noop},panel={prepend:noop,append:noop,querySelector:noop};
const c={s,document:{addEventListener:noop,createElement:()=>({setAttribute:noop,querySelector:()=>({}),showModal(){shown++}})},
 app:{addEventListener:noop,querySelector(k){
  if(k==='.hmPanel')return panel;
  if(k==='.battle338'&&c.hmAdventureRun.run.phase==='cast')return battle;
  if(k==='.victory708'&&c.hmAdventureRun.run.phase==='done')return panel;
 }},
 addEventListener:noop,setTimeout:noop,clearTimeout:noop,$:()=>input,
 HMLife:{available:()=>true},hmState:()=>({completed:['c1e3']}),HMMastery325:{earn:()=>1},
 HMMagic340:{spell:()=>({name:'test'})},magicXP339:noop,careLevel518:()=>0,
 hmEarn295:n=>s.coins+=n,HMAudio:{play:k=>events.push(k)},speak:t=>events.push(t),
 save(){events.push('save');if(mode==='throw')throw Error('storage');if(mode==='fail')return false;saved=structuredClone(s);return true},
 hmAdventureRender:noop,hmAdventureChoose:noop,hmAdventureFinish:noop,hmAdventureStart:noop,hmAdventureHub:noop,hmAdventureFriendKey:noop,
 hmMityLife:noop,teaGuest650:noop,home:noop,hmHub:noop,mode338:noop};
c.window=c;vm.createContext(c);
const run=code=>vm.runInContext(code,c);
for(const file of ['data/adventures','engine/hm-adventure','engine/battle338','engine/dev732'])run(read(file));
run(read('engine/ui338').split('\n').find(l=>l.startsWith('function answer338(')));
run(read('engine/dev684'));run(read('engine/dev888'));
c.hmAdventureRun={owner:s,run:{id:'pond',phase:'cast',step:0,friend:'aqua'},simple338:{hp:1,q:run('HMBattle338.question(false,0)'),hard:false,used:false}};
mode='ok';c.hmAdventureRender();events.length=0;
input.value='4';c.answer338();assert.deepEqual(events,[]);input.value='３';
for(mode of ['fail','throw']){
 c.answer338();assert.equal(input.value,'3');assert.equal(c.hmAdventureRun.simple338.hp,1);
 assert.equal(s.coins,0);assert.deepEqual(structuredClone(s),saved);assert.equal(shown,0);
 assert.deepEqual(events.splice(0),['save']);
}
mode='ok';c.answer338();assert.equal(saved.coins,10);assert.equal(saved.hmAdventure685.run.phase,'done');
assert.deepEqual(events,['save','water','victory','ハートの ひかり']);assert.equal(shown,1);
c.answer338();assert.equal(s.coins,10);assert.equal(shown,1);assert.equal(events.length,4);
console.log('PASS pond victory rollback, retry and single reward');

const voice={window:{}};
vm.runInNewContext(read('engine/voice1107'),voice);
assert(fs.existsSync(voice.window.HMVoice1107[JSON.stringify(['リボン','ハートの ひかり'])]));
const expected={pond:'いずみ',lantern:'ランタン',tree:'はなどけい',dream:'ルル',star:'ほしの'};
for(const {id} of run('HMAdventureData')){
 const art={},button={};let removed=0,timeout,opened=0;
 const dialog={setAttribute:noop,showModal(){opened++},remove(){removed++},querySelector:k=>k==='.caster'?art:button};
 const state={},active={owner:state,run:{id,phase:'cast'},simple338:{hp:2}};
 const context={s:state,hmAdventureRun:active,hmAdventureRender:noop,hmAdventureFriendKey:noop,
  speak:noop,addEventListener:noop,
  document:{createElement:()=>dialog,addEventListener:noop},app:{querySelector:k=>k==='.victory708'?panel:null},
  answer338(){if(active.simple338.hp>0&&!--active.simple338.hp)active.run.phase='done'}};
 let now=0,delay;
 const wide={matches:true,addEventListener(k,fn){this.change=fn},removeEventListener(k,fn){if(this.change===fn)this.change=null}};
 const visibility=new Set();
 Object.assign(context,{performance:{now:()=>now},matchMedia:()=>wide,
  setTimeout(fn,ms){delay=ms;timeout=fn;return fn},clearTimeout(fn){if(timeout===fn)timeout=null}});
 Object.assign(context.document,{addEventListener(k,fn){if(k==='visibilitychange')visibility.add(fn)},removeEventListener(k,fn){visibility.delete(fn)}});
 const hide=value=>{context.document.hidden=value;for(const fn of visibility)fn()};
 vm.runInNewContext(read('engine/dev888'),context);
 context.answer338();assert.equal(opened,0);
 context.answer338();assert.equal(opened,1);
 assert(dialog.innerHTML.includes(expected[id]),id);
 assert.doesNotMatch(dialog.innerHTML,/heart1395/);assert.doesNotMatch(dialog.innerHTML,/レインボー|虹の光/);
 assert.equal(art.src,'assets/cg-ribbon-heart1396.png');assert(fs.existsSync(art.src));
 art.onerror();assert.equal(art.src,'assets/ribbon-magic-resolve.webp');
 assert.equal(delay,5400);
 const count=visibility.size;
 now=1400;wide.matches=false;wide.change();assert.equal(timeout,null);
 now+=5000;hide(true);wide.matches=true;wide.change();assert.equal(timeout,null);
 now+=6000;hide(false);assert.equal(delay,4000);assert.equal(removed,0);
 now+=500;hide(true);now+=7000;hide(false);assert.equal(delay,3500);
 const end=timeout;if(id==='pond')button.onclick();end();button.onclick();
 assert.equal(removed,1);assert.equal(wide.change,null);assert.equal(visibility.size,count-1);
 context.answer338();assert.equal(opened,1);
}
console.log('PASS five final-hit CGs, rescue captions, fallback art, skip and timeout');
