const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm');
const file=n=>fs.readFileSync(n,'utf8'),src=n=>file('engine/'+n+'.js'),line=(n,k)=>src(n).split('\n').find(x=>x.startsWith(k));
const c={s:{grade:'2',hmCampaign:{completed:[],adventure:{cleared:[]},life:{stars:0,bonds:{},memories:[]}}},hmAdventureRun:null,hmAdventureEffect:'',HMLife:{available:()=>true},HMCore:{read:structuredClone}};
c.window=c;vm.createContext(c);const run=text=>vm.runInContext(text,c);
run(file('data/adventures.js'));run(file('data/campaign.js'));run(src('hm-adventure'));
const Q=run(src('quest1428')+';HMQuest1428'),data=run('HMAdventureData');
assert.equal(Q.ids.join(),data.map(x=>x.id).join());
const solve=(id,x)=>{
 const order=Q.rule(id,x);
 for(const j of id==='pond'?order.flatMap((n,i)=>Array(n).fill(i)):order){
  x=Q.step(id,x,j);x=Q.restore(JSON.parse(JSON.stringify({quest:x}))).quest;
 }
 assert.ok(Q.done(id,x));return x;
};
for(let seed=20100;seed<20466;seed++)for(const id of Q.ids){
 const x=solve(id,Q.init(seed));
 assert.equal(Q.step(id,x,0),x);
 assert.ok(Q.ids.includes(Q.daily(Q.ids,seed)));
}
assert.equal(Q.wrong('aqua',{...Q.init(),combo:2}).combo,2);
assert.equal(Q.wrong('flora',{...Q.init(),combo:2}).heal,2);
assert.equal(Q.bonus('flare',Q.init()),1);
assert.equal(Q.bonus('stella',Q.hit('stella',Q.init())),1);
class Node{
 constructor(tag){this.tag=tag;this.children=[];this.style={setProperty(){}};this.classList={add(){},remove(){},toggle(){}};this.isConnected=true}
 addEventListener(){} focus(){} setAttribute(){} after(){} prepend(...a){this.children.unshift(...a)}
 append(...a){for(const n of a)n.parent=this;this.children.push(...a)}
 remove(){this.isConnected=false;if(this.parent)this.parent.children=this.parent.children.filter(x=>x!==this)}
 replaceChildren(...a){for(const n of [...this.children])n.remove();this.append(...a)}
 get all(){return this.children.flatMap(n=>[n,...n.all])}
 querySelectorAll(q){return this.all.filter(x=>q==='button'?x.tag===q:'.'+x.className===q)}
 querySelector(q){return this.querySelectorAll(q)[0]}
 click(){this.onclick()}
}
const app=new Node(),input=new Node(),status=new Node(),root=new Node(),combat=new Node();
combat.className='battle338';root.className='combat708';
const header=new Node();header.className='combatHead708';root.append(header,combat);
const click=t=>{const b=app.all.find(x=>x.tag==='button'&&x.textContent?.includes(t));assert.ok(b,t);b.click()};
let fail=false,stored,now=0;
const timers=[];
Object.assign(c,{app,document:{createElement:t=>new Node(t),createElementNS:(_,t)=>new Node(t),createTextNode:t=>new Node(t)},matchMedia:()=>({matches:true}),setTimeout:f=>timers.push(f),
 hmState:()=>c.s.hmCampaign,hmHub(){},home(){},hmChapters(){},hmAdventureHub(){c.hmPauseAdventure1216();app.replaceChildren()},
 hmAdventureStart(id){c.hmAdventureRun={owner:c.s,run:{id,step:0,phase:'choose'}};c.hmAdventureRender()},
 hmAdventureRender(){const a=c.hmAdventureRun;app.replaceChildren();if(a.run.phase==='cast'){a.simple338??={hp:6,hard:false,used:false,q:{text:'2 ＋ 3 = ?',answer:'5',damage:1}};app.append(root);root.isConnected=true;combat.isConnected=true}},
 hmAdventureFinish(){const a=c.hmAdventureRun,x=run('HMAdventure.finish(hmState(),hmAdventureRun.run)');c.s.hmCampaign=x.state;c.hmAdventureRun=null;app.replaceChildren()},
 save(){if(fail)return false;stored=structuredClone(c.s);return true},confirm:()=>true,magicXP339:()=>0,careLevel518:()=>1,HMAudio:{play(){}},HMMagic340:{spell:()=>({name:'♥'})},HMMastery325:{earn:()=>1},hmEarn295(n){c.s.paid=(c.s.paid||0)+n},HMAssets:{scene:k=>{const f=run('HMData.scenes.'+k);assert.ok(fs.existsSync(f),k);return f}},
 $:k=>k==='answer338'?input:status,renderQ(){}});
run(line('dev808','function commitFields1399('));run(src('battle338'));run(src('dev732'));run(line('hm-adventure-ui','function hmAdventureChoose('));
for(const k of ['answer338','mode338'])run(line('ui338','function '+k+'('));
run(src('dev684').split(' const care684=')[0]+'\n}');run(src('dev731'));Q.install();
const play=id=>{
 while(timers.length)timers.shift()();
 const order=Q.rule(id,c.hmAdventureRun?c.hmAdventureRun.simple338.quest||Q.init():Q.init(Q.init().seed+1));
 for(const j of id==='pond'?order.flatMap((n,i)=>Array(n).fill(i)):order){
  const g=app.querySelector('.game1428 '+id+'1428');g.children.filter(n=>n.tag==='button')[j].click();
 }
 click('つぎへ');
};
for(const {id,friend,unlock} of data){
 c.s.hmCampaign.completed.push(unlock);c.s.hmCampaign.life.bonds[friend]=0;
 c.hmAdventureStart(id);c.hmAdventureChoose(friend);
 if(id==='pond'){
  const turn=()=>app.querySelector('.game1428 pond1428').children[1].click();
  fail=true;turn();assert.equal(stored.hmAdventure685.simple338.quest,undefined);fail=false;turn();
  click('もどる');c.hmAdventureStart(id);
  assert.equal(c.hmAdventureRun.simple338.quest.turns[0],1);
  for(let i=0;i<3;i++)turn();
 }
 play(id);assert.ok(!app.querySelector('.trail1428'));
 const a=c.hmAdventureRun;
 for(let i=0;i<7&&a.run.phase==='cast';i++){
  input.value=a.simple338.q.answer;c.answer338();
  if(app.querySelector('.trail1428'))click('ふたりで');
 }
 assert.equal(a.run.phase,'done');assert.equal(stored.hmAdventure685.run.phase,'done');
 fail=true;c.hmAdventureFinish();assert.ok(!c.s.quest1428?.ratings[id]);fail=false;
 c.hmAdventureFinish();assert.equal(c.s.quest1428.ratings[id].stars,3);
 const stars=c.s.hmCampaign.life.stars;c.hmAdventureFinish();assert.equal(c.s.hmCampaign.life.stars,stars);
}
assert.equal(stored.hmCampaign.adventure.cleared.length,5);
run(line('parts626','const HMDress644='));
Q.atlas();
for(const id of Q.ids){const i=Q.ids.indexOf(id);app.querySelectorAll('.pin1428')[i].click();app.querySelector('.secret1428').click();click('ちずへ')}
assert.equal(c.s.quest1428.chests.length,5);
click('きょうの');click('たすけに');play(Q.daily(Q.ids,Math.floor(Date.UTC(new Date().getFullYear(),new Date().getMonth(),new Date().getDate())/86400000)));click('ちずへ');
assert.equal(c.s.quest1428.stamps,1);click('きょうの');click('ちずへ');assert.equal(c.s.quest1428.stamps,1);
click('ひみつの にわ');click('ちずへ');click('ひみつの ほしぞら');
for(const id of Q.ids){
 click('たすけに');while(timers.length)timers.shift()();
 const x=c.s.quest1428.secret?.state||Q.init(Math.floor(Date.UTC(new Date().getFullYear(),new Date().getMonth(),new Date().getDate())/86400000)+3);
 const order=Q.rule(id,x);
 for(const j of id==='pond'?order.flatMap((n,i)=>Array(n).fill(i)):order)app.querySelector('.game1428 '+id+'1428').children.filter(b=>b.tag==='button')[j].click();
 click('つぎへ');
}
assert.ok(run('HMDress644.read(s.hmDressOwned644).includes(9)'));
run(src('dev729').split('\n').filter(x=>/const art=k=>|HMDress644.items.push|catalog1425/.test(x)).join('\n'));
Object.assign(c,{decor61:[],HMKingdomData:{shop:{}},HMCatalog349:{read:()=>({owned:[]})},sprites240:[],dressOwned314:()=>false});
run(line('room426','function roomCatalog499('));
run(src('fashion1419').split('})();')[0]+'})();');
const outfit=run("HMFashion1419.catalog().find(x=>x.id===9)");
assert.ok(outfit.owned&&outfit.title&&fs.existsSync(outfit.src));
assert.ok(fs.existsSync(run("roomCatalog499().find(x=>x.id==='lantern1428').art")));
c.s={hmCampaign:{}};
assert.equal(run("HMDress644.items.some(x=>x.id===9)||roomCatalog499().some(x=>x.id==='lantern1428')"),false);
console.log('PASS 1830 boards, 5 combat routes, manual finish, checkpoint and award rollback, map, chests, daily and secret');
