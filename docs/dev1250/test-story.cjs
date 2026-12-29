const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const source=fs.readFileSync('engine/dev1241.js','utf8');
class Element {
 constructor(tag='div'){this.tagName=tag;this.children=[];this.dataset={};this._cl=new Set();this.classList={add:(...a)=>a.forEach(v=>this._cl.add(v)),contains:v=>this._cl.has(v)};this.style={v:{},setProperty:(k,v)=>this.style.v[k]=v};this.map={};this.attrs={};this.textContent='';}
 querySelector(k){return this.map[k]||null;} append(...a){a.forEach(x=>{x.parentElement=this;this.children.push(x)})}
 prepend(...a){this.children.unshift(...a)} before(x){this.beforeNode=x} after(x){this.afterNode=x}
 setAttribute(k,v){this.attrs[k]=v}removeAttribute(k){delete this.attrs[k]}
 matches(s){return s==='.hmScene'&&this.tagName==='stage'}
}
function fixture(id,progress,grade='1',opts={}){
 const s={},e={id,lines:[['リボン','テスト']]},r={owner:s,id,line:opts.line??1,choice:0,progress484:progress,mission298:progress===5};
 const stage=new Element('stage'),frame=new Element(),panel=new Element(),box=new Element(),head=new Element(),mission=progress<5&&!opts.help?new Element():null,legacy=new Element(),finishBtn=new Element(),reward=new Element(),garden=new Element(),clear=new Element(),card=new Element(),clearTitle=new Element();
 frame.append(stage);panel.map={'.story285Frame > .hmScene,.story285Frame > .hmCG259':stage,'.story285Frame > .hmScene,.replayArt759 > .hmScene,.gardenHelpStage1241':stage,'.story285Frame':frame,'.story285Choices':box};box.map={':scope > strong':head,':scope > p[role="status"]':legacy,'.mission298':mission,'button[onclick="hmFinish()"]':finishBtn,'p.reward295':reward,'button[onclick="hmGarden(true)"]':opts.help?new Element():null};
 if(mission){const portrait=new Element('img');mission.map['#missionPortrait487']=portrait}
 let oldRender=0,oldWater=0,oldGarden=0,save=0,finished=0,quest=false;
 const app={querySelector:k=>({'.story285':panel,'.hmPanel':garden,'.gardenHelp1241':garden,'.storyClear775':clear}[k]||null)};
 garden.map['.story285Frame > .hmScene,.replayArt759 > .hmScene,.gardenHelpStage1241']=stage;clear.map['.clearCard775']=card;card.map.h2=clearTitle;card.map['.clearGem775']=new Element();
 const c={s,hmRun:r,HMCore:{episodes:[e]},HMStoryMission298:{question:()=>({key:'add',text:'2 ＋ 3 は？',answer:'5',options:['5','4','6'],hint:'ヒント'})},storyCG775:(e,i)=>e.id==='c1e2'?'cg-garden749.webp':'original',hmRender:()=>++oldRender,hmGarden:()=>++oldGarden,hmWater:()=>++oldWater,hmState:()=>({garden:quest,completed:finished?[id]:[]}),hmCommit865:n=>{save++;if(opts.fail)return false;quest=n.garden;return true},hmPage:()=>{},HMShell1047:()=>{},hmFinish:()=>{if(opts.fail)return false;finished++;c.hmRun=null},document:{createElement:tag=>new Element(tag)},window:{scrollTo(){}},app};
 vm.createContext(c);vm.runInContext(source,c);
 return {c,r,panel,box,head,stage,frame,mission,reward,clearTitle,save:()=>save,counts:()=>[oldRender,oldGarden,oldWater,finished],quest:()=>quest};
}
let checks=0;
for(const id of Array.from({length:35},(_,i)=>'c'+(1+Math.floor(i/5))+'e'+(1+i%5))){
 for(let n=0;n<=5;n++){const f=fixture(id,n);f.c.hmRender();assert.equal(f.panel.dataset.story1241,id);assert.equal(f.stage.dataset.magicProgress1241,String(n));const target=n===5?f.box:f.mission;const path=target.children.find(x=>x.className==='missionPath1241');assert(path);assert.equal(path.children.filter(x=>x.className==='lit1241').length,n);assert.equal(f.r.progress484,n);if(id==='c1e2')assert(f.stage.style.v['background-image'].includes(n===5?'partial':'before'));checks++}
 const q=fixture(id,0);let result=q.c.HMStoryMission298.question(0,0);assert.notEqual(result.text,'2 ＋ 3 は？');assert.equal(result.answer,'5');assert.deepEqual(result.options,['5','4','6']);checks++;
 for(const [key,text,answer,expected] of [['sub','9 − 4 は？','5',true],['sub','4 − 9 は？','-5',false],['add43','12 ＋ 26 は？','38',true],['add','2 ＋ 3 は？','7',false],['read43','文字を 読もう','あ',false],['area45','面積は？','12',false]]){
  q.c.q={key,text,answer,options:[answer],hint:'元のヒント'};q.c.id=id;const output=vm.runInContext('HMStory1241.contextualQuestion(q,id)',q.c);assert.equal(output.text!==text,expected);assert.equal(output.answer,answer);assert.equal(output.hint,'元のヒント');checks++;
 }
 for(const fail of [false,true]){const f=fixture(id,5,'1',{fail});f.c.hmFinish();assert.equal(!!f.c.hmRun,fail);assert.equal(!!f.clearTitle.textContent,!fail);checks++}
}
for(const fail of [false,true]){const f=fixture('c1e2',0,'1',{fail,help:true});f.c.hmGarden(true);assert.equal(f.counts()[1],0);f.c.hmWater(true);assert.equal(f.save(),1);assert.equal(f.quest(),!fail);assert.equal(f.counts()[0],fail?0:1);checks++}
const other=fixture('outside',0);other.c.hmRender();other.c.hmGarden(false);other.c.hmWater(false);assert.deepEqual(other.counts(),[1,1,1,0]);assert(!other.panel.dataset.story1241);assert.equal(other.c.storyCG775({id:'c1e5'},0),'cg-garden749.webp');assert.equal(other.c.storyCG775({id:'c1e2'},7),null);checks++;
console.log(checks+' conditions PASS: 35 episode progress, answer preservation, safe contextualization, failure guards, original unrelated handlers, CG timing. Mock DOM, not browser.');
const opts={fail:true,help:true},f=fixture('c1e2',0,'1',opts);
const btn=new Element(),msg=new Element(),get=f.c.app.querySelector;
btn.focus=()=>btn.focused=true;
f.c.app.querySelector=k=>k==='.gardenHelpCard1241'?{querySelector:()=>btn}:k.includes('friendSave865')?msg:get(k);
f.c.hmRender();
assert.match(f.stage.style.v['background-image'],/garden-before/);
assert.equal(f.c.hmWater(true),false);
assert(btn.focused&&btn.beforeNode===msg&&btn.textContent.includes('もういちど'));
assert(!f.quest());opts.fail=false;f.c.hmWater(true);
assert(f.quest());assert.equal(f.save(),2);
assert.match(f.stage.style.v['background-image'],/garden-partial/);
f.c.hmRender();assert.match(f.stage.style.v['background-image'],/garden-partial/);
// Exercise the real campaign writer through the garden action, including thrown storage errors.
for(const initial of [undefined,{garden:false,completed:['c1e1']}]){
 const g=fixture('c1e2',0,'1',{help:true}),ctx=g.c;
 if(initial)ctx.s.hmCampaign=initial;
 ctx.document.getElementById=()=>null;
 ctx.hmState=()=>structuredClone(ctx.s.hmCampaign||{});
 const sourceUI=fs.readFileSync('engine/hm-ui.js','utf8');
 vm.runInContext(sourceUI.split('\n').find(line=>line.startsWith('function hmCommit865(')),ctx);
 for(const failure of [()=>false,()=>{throw Error('quota')}]){
  ctx.save=failure;
  assert.equal(ctx.hmWater(true),false);
  assert.equal(Object.hasOwn(ctx.s,'hmCampaign'),!!initial);
  assert.equal(ctx.s.hmCampaign,initial);
  ctx.hmRender();assert.match(g.stage.style.v['background-image'],/garden-before/);
 }
 let stored;
 ctx.save=()=>{stored=JSON.stringify(ctx.s);return true};
 ctx.hmWater(true);assert.equal(JSON.parse(stored).hmCampaign.garden,true);
 assert.match(g.stage.style.v['background-image'],/garden-partial/);
 ctx.s.hmCampaign=JSON.parse(stored).hmCampaign;
 for(const line of [0,1,0,1]){
  g.r.line=line;ctx.hmRender();
  assert.match(g.stage.style.v['background-image'],line?/garden-partial/:/garden-before/);
 }
}
const album=fs.readFileSync('engine/dev759.js','utf8');
for(const api of ['modern','legacy','resize']){
 let callbacks=[],renders=0,active=false,visible=true;
 const mq={matches:true};if(api!=='resize')mq.addListener=fn=>callbacks.push(fn);
 if(api==='modern')mq.addEventListener=(event,fn)=>{assert.equal(event,'change');callbacks.push(fn)};
 vm.runInNewContext(album.slice(album.indexOf('const orientation860='),album.indexOf('function replay(e,i)')),{pageSize:6,matchMedia:()=>mq,window:{addEventListener:(k,fn)=>callbacks.push(fn)},valid:()=>active,app:{querySelector:()=>visible},gallery:()=>renders++});
 assert.equal(callbacks.length,1);callbacks[0]();active=true;callbacks[0]();visible=false;callbacks[0]();assert.equal(renders,1);
}
console.log('PASS garden before/rollback/retry/partial/redraw and 3 album listener variants');
// A delayed quest input must never fall through to free watering.
for(const leave of [c=>c.hmRun=null,c=>c.hmRun.line=0,c=>c.s={}]){
 const f=fixture('c1e2',0,'1',{help:true});
 f.c.hmGarden(true);leave(f.c);
 assert.equal(f.c.hmWater(true),false);
 assert.equal(f.c.hmGarden(true),false);
 assert.equal(f.save(),0);assert.deepEqual(f.counts(),[0,0,0,0]);
}
// Exercise free watering and training using the campaign's actual spell gates and growth.
{
 let mode,writes=0,stored,msg,pages=0,shown=0;
 const button={before(m){assert.equal(m,msg);shown++},focus(){}};
 const panel={prepend(m){assert(!msg);msg=m},querySelector(q){return q==='.friendSave865'?msg:null}};
 const c=vm.createContext({
  s:{},app:{querySelector:q=>q==='.hmPanel'?panel:q.startsWith('button')?button:null},
  document:{getElementById:()=>null,createElement:()=>({setAttribute(k,v){this[k]=v},remove(){msg=null}})},
  hmScene:()=>'',HMRibbonExpression:{key:()=>''},hmPage(){pages++;msg=null},
  save(){writes++;if(mode==='throw')throw Error('quota');if(!mode)return false;stored=JSON.stringify(c.s);return true}
 });
 const run=code=>vm.runInContext(code,c);
 for(const file of ['data/campaign','engine/hm-life','engine/hm-core'])run(fs.readFileSync(file+'.js','utf8'));
 run(fs.readFileSync('engine/hm-ui.js','utf8').split('\n').filter(line=>/^function hm(State|Commit865|ActivitySave1400|Practice|Water)\(/.test(line)).join('\n'));
 for(const id of ['water','flower','invalid'])c.hmPractice(id);
 assert.equal(writes,0);
 function check(action){
  const initial=c.s.hmCampaign,before=JSON.stringify(c.s),n=pages;
  for(mode of [false,'throw']){
   const count=shown;
   assert.equal(action(),false);assert.equal(shown,count+1);assert.equal(msg.role,'alert');
   assert.equal(c.s.hmCampaign,initial);assert.equal(JSON.stringify(c.s),before);assert.equal(pages,n);
  }
  mode=true;action();assert.equal(pages,n+1);c.s=JSON.parse(stored);
 }
 check(()=>c.hmWater(false));assert.equal(c.s.hmCampaign.garden,true);
 c.s.hmCampaign.completed=['c1e1','c1e2','c1e3'];
 c.s.hmStoryResume971={id:'c1e4',line:2};
 for(const [id,,trait] of run('HMData.spells')){
  const growth=()=>run('HMCore.growth(hmState())')[trait],before=growth();
  check(()=>c.hmPractice(id));assert.equal(growth(),before+1);
  c.hmPractice(id);assert.equal(growth(),before+1);
  assert.deepEqual(c.s.hmStoryResume971,{id:'c1e4',line:2});
 }
 assert.equal(c.s.hmCampaign.practice.length,3);
}
console.log('PASS stale quest guards, free garden and all spells: rollback, retry, reload, growth');
