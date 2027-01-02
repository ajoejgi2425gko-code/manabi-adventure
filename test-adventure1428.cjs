const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm');
const file=n=>fs.readFileSync(n,'utf8'),src=n=>file('engine/'+n+'.js'),line=(n,k)=>src(n).split('\n').find(x=>x.startsWith(k));
const c={s:{grade:'2',hmCampaign:{completed:[],adventure:{cleared:[]},life:{stars:0,bonds:{},memories:[]}}},hmAdventureRun:null,hmAdventureEffect:'',HMLife:{...vm.runInNewContext(src('hm-life')+';HMLife'),available:()=>true},HMCore:{read:structuredClone}};
c.window=c;vm.createContext(c);const run=text=>vm.runInContext(text,c);
run(file('data/adventures.js'));run(file('data/campaign.js'));run(src('hm-adventure'));
const Q=run(src('quest1428')+';HMQuest1428'),data=run('HMAdventureData');
const voices=JSON.parse(file('docs/dev1441/voice.json')),used=new Set();
for(const {friend} of data)for(const awake of [false,true]){
 const lines=Q.duet(friend,awake);
 assert.equal(lines.length,3);
 for(const pair of lines){
  const key=JSON.stringify(pair),v=voices[key];assert.ok(v,key);used.add(key);
  assert.equal(v.speakerId,({リボン:8,アクア:10,フレア:61,フローラ:20,ルーナ:16,ステラ:3})[pair[0]]);
  const wav=fs.readFileSync(v.file);
  assert.equal(wav.toString('ascii',8,12),'WAVE');
  assert.equal(require('crypto').createHash('sha256').update(wav).digest('hex'),v.sha256);
 }
}
assert.equal(used.size,20);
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
for(const [f,gate] of [['aqua','c1e4'],['flare','c2e4'],['flora','c3e4']]){
 const early=Q.duoArt(f,[data.find(d=>d.friend===f).unlock]);
 assert.equal(early.portrait,'ch-'+f+'-casual');
 assert.equal(early.useCG,false);
 assert.ok(fs.existsSync('assets/'+early.portrait+'.webp'));
 const late=Q.duoArt(f,[gate]);
 assert.equal(late.useCG,true);
 assert.equal(late.portrait,f==='aqua'?'ch-aqua-magic':'ch-'+f+'-item1470.png');
 assert.ok(fs.existsSync('assets/'+late.portrait+(f==='aqua'?'.webp':'')));
}
function checkArt(id,error=false){
 const frame=app.querySelector('.art1443'),pic=app.querySelector('.picture1443');
 if(['aqua','flare','flora'].includes(id)&&!Q.duoArt(id,c.s.hmCampaign.completed).useCG){
  assert.ok(frame&&!pic);
  assert.equal(frame.querySelectorAll('.duo1428')[1].src,'assets/ch-'+id+'-casual.webp');
  assert.ok(frame.querySelector('.skill1441'));
  frame.click();frame.click();assert.ok(!app.querySelector('.art1443'));return;
 }
 assert.equal(pic.src,'assets/cg-quest'+(['flare','flora','luna','stella','dawn'].includes(id)?1470:1443)+'-'+id+'.png');
 const bytes=fs.readFileSync(pic.src);
 assert.ok(bytes.readUInt32BE(16)>bytes.readUInt32BE(20));
 if(error)pic.onerror();else frame.click();
 assert.ok(!app.querySelector('.art1443'));
 frame.click();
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
run(src('dev684').split(' const care684=')[0]+'\n}');run(src('dev731'));run(src('story-grade1434'));const G=run(src('adventure-grade1435')+';HMAdventureGrade1435');Q.install();
const play=id=>{
 while(timers.length)timers.shift()();
 const order=Q.rule(id,c.hmAdventureRun?c.hmAdventureRun.simple338.quest||Q.init():Q.init(Q.init().seed+1));
 for(const j of id==='pond'?order.flatMap((n,i)=>Array(n).fill(i)):order){
  const g=app.querySelector('.game1428 '+id+'1428');g.children.filter(n=>n.tag==='button')[j].click();
 }
 click('つぎへ');
};
const solveBoss=(id,seed,progress,checkFailure=false)=>{
 for(let count=0;count<4;count++){
  const picks=progress()?.picks||[],rule=Q.seal(id,seed,picks);
  const buttons=app.querySelectorAll('.seal1429');
  if(!buttons.length)return;
  assert.equal(buttons.length,rule.labels.length);
  const good=rule.labels.findIndex((_,i)=>rule.accept(i));
  assert.ok(good>=0,id);
  const bad=rule.labels.findIndex((_,i)=>!rule.accept(i));
  if(bad>=0){buttons[bad].click();assert.equal(progress()?.picks?.length||0,picks.length)}
  if(checkFailure&&!count){fail=true;buttons[good].click();fail=false;assert.equal(progress()?.picks?.length||0,picks.length)}
  buttons[good].click();
 }
 assert.equal(app.querySelectorAll('.seal1429').length,0);
};
for(const id of Q.ids)for(let seed=0;seed<6;seed++){
 function walk(picks){
  const b=Q.seal(id,seed,picks);if(b.open)return;
  const paths=b.labels.map((_,i)=>i).filter(i=>b.accept(i));
  assert.ok(paths.length>0,id);
  paths.forEach(i=>walk([...picks,i]));
 }
 walk([]);
}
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
 const before=c.hmAdventureRun;
 assert.equal(before.simple338.q.grade1435,c.s.grade);
 if(id==='pond'){
  const old=before.simple338.q,health=before.simple338.hp;
  c.s.grade='3';input.value=old.answer;c.answer338();
  assert.equal(before.simple338.hp,health);assert.equal(before.simple338.q.grade1435,'3');
  const resumed=before.simple338.q.text;
  c.hmAdventureHub();c.hmAdventureStart(id);
  assert.equal(c.hmAdventureRun.simple338.q.text,resumed);
  c.s.grade='2';c.hmAdventureHub();c.hmAdventureStart(id);
  assert.equal(c.hmAdventureRun.simple338.q.grade1435,'2');
  assert.equal(c.hmAdventureRun.simple338.hp,health);
  assert.equal(c.hmAdventureRun.simple338.quest.i,before.simple338.quest.i);
 }
 const a=c.hmAdventureRun;
 for(let i=0;i<7&&a.run.phase==='cast';i++){
  input.value=a.simple338.q.answer;c.answer338();
  if(app.querySelector('.trail1428')){if(id==='pond'){app.querySelectorAll('.seal1429')[0].click();assert.deepEqual(Array.from(Q.restore(stored.hmAdventure685.simple338).quest.barrier.picks),[0])}
   let queued;
   c.hmSpeakLines1015=(lines,err,events)=>{queued={lines,events};events.line?.(0);return true};
   c.s.voiceEnabled1107=friend!=='flora';
   c.s.storyAutoVoice611=friend!=='luna';
   solveBoss(id,a.simple338.quest.seed,()=>a.simple338.quest.barrier,true);
   const expected=Q.duet(friend,Q.mastery(friend).awake);
   if(friend==='flora'||friend==='luna'){
    assert.equal(queued,undefined);click('ふたりで');assert.ok(app.querySelector('.skill1441'));checkArt(friend,friend==='luna');
   }else{
    assert.deepEqual(queued.lines,expected.slice(0,2));
    const first=queued;click('もういちど');click('ふたりで');first.events.done();
    assert.equal(queued.lines.length,2);
    const intro=queued;
    if(id==='pond'){intro.events.done();checkArt(friend);intro.events.done()}
    else{
     intro.events.line(1);intro.events.done();
     assert.deepEqual(queued.lines,expected.slice(2));
     assert.ok(app.querySelector('.skill1441'));
     queued.events.done();queued.events.done();checkArt(friend);
    }
   }
   delete c.hmSpeakLines1015;delete c.s.voiceEnabled1107;delete c.s.storyAutoVoice611;
  }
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
checkArt('shadow');
for(let r=0;r<5;r++){
 const st=c.s.quest1428.secret,index=(st.day+2*r)%5,targets=app.querySelector('.call1429').children;
 assert.equal(st.round||0,r);
 const bad=targets.find((n,j)=>j!==index&&!n.disabled);
 if(bad){bad.click();assert.ok(!c.s.quest1428.secret.helper)}
 c.s.grade=String(r%3+1);
 targets[index].click();
 const q=G.make(c.s.grade,r%2===1||r===4,st.day+r);
 const options=app.querySelectorAll('.choice1435');
 assert.equal(options.length,3);
 const good=options.find(b=>b.textContent===q.answer);
 options.find(b=>b!==good).click();
 assert.ok(!c.s.quest1428.secret.barrier.solved1435);
 fail=true;good.click();fail=false;assert.ok(!c.s.quest1428.secret.barrier.solved1435);
 good.click();assert.equal(stored.quest1428.secret.barrier.solved1435,true);
 if(r===1){
  app.replaceChildren();c.s=structuredClone(stored);Q.atlas();click('ひみつの ほしぞら');
  assert.equal(app.querySelectorAll('.choice1435').length,0);
 }else click('まもりを とく');
 assert.equal(c.s.quest1428.secret.helper,data[index].friend);
 if(index===0){
  app.querySelectorAll('.seal1429')[0].click();
  assert.equal(stored.quest1428.secret.barrier.picks.length,1);
  app.replaceChildren();c.s=structuredClone(stored);Q.atlas();click('ひみつの ほしぞら');
  assert.equal(app.querySelectorAll('.seal1429')[0].style.visibility,'hidden');
 }
 solveBoss(Q.ids[index],st.day+r,()=>c.s.quest1428.secret.barrier,true);
 assert.equal(c.s.quest1428.secret.round,r+1);
}
fail=true;click('みんなで はなつ');assert.ok(!c.s.quest1428.crowned&&!app.querySelector('.art1443'));fail=false;click('みんなで はなつ');
checkArt('dawn');click('えを みる');checkArt('dawn');
assert.ok(c.s.quest1428.crowned&&stored.quest1428.secret.celebrated);
assert.equal(Q.rank(c.s.quest1428).i,4);
assert.ok(app.all.some(n=>n.textContent?.includes('ハートの ゆうしゃ')));
assert.equal(c.s.hmDressOwned644.filter(n=>n===9).length,1);
for(const {friend:f} of data){
 assert.equal(c.s.quest1428.training[f],1);
 assert.equal(Q.mastery(f,{training:{[f]:2}}).level,2);
 assert.equal(Q.mastery(f,{training:{[f]:4}}).awake,true);
}
const names=new Set();
for(const {id,friend} of data){
 const dialog=new Node(),caption=new Node(),label=new Node(),desc=new Node();
 caption.className='triumph1394';desc.textContent='たすかった！';caption.append(label,desc);dialog.append(caption);
 caption.querySelector=k=>k==='strong'?label:desc;
 Q.decorate(dialog,id,friend);
 assert.ok(label.textContent.includes(Q.mastery(friend).skill));
 assert.ok(desc.textContent.includes('たすかった！'));
 assert.ok(dialog.querySelector('magic1429 '+friend+'Fx1429')||dialog.children.at(-1).className.includes(friend+'Fx1429'));
 names.add(label.textContent);
}
assert.equal(names.size,5);
assert.equal(Q.rank({training:{aqua:10}}).i,3);
assert.equal(Q.rank({training:{aqua:5}}).i,2);
assert.equal(Q.rank({training:{aqua:1}}).i,1);
assert.equal(Q.rank({}).i,0);
click('ちずへ');click('なかまの まほう');assert.ok(app.querySelector('.master1429'));click('ちずへ');
const oldTraining=c.s.quest1428.training;
c.s.quest1428.training=Object.fromEntries(data.map(d=>[d.friend,4]));
let guarded=Q.wrong('aqua',{...Q.init(),combo:3});
assert.equal(Q.wrong('aqua',guarded).combo,3);
assert.equal(Q.bonus('flare',Q.hit('flare',Q.init())),1);
assert.equal(Q.bonus('stella',{combo:2}),1);
c.s.quest1428.training=oldTraining;
console.log('PASS boss seals, invalid inputs, partner growth, finale rollback and celebration');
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

for(const g of ['1','2','3'])for(const hard of [false,true])for(let i=0;i<90;i++){
 const q=G.make(g,hard,i),[a,op,b]=q.text.split(' ');
 assert.equal(q.damage,hard?3:1);
 assert.ok((hard?{'1':'＋−','2':'×','3':'÷'}[g]:'＋−').includes(op));
 const v=Number(q.answer);
 assert.ok(Number.isInteger(v)&&v>=0&&v<=999);
 assert.equal(v,({'＋':+a + +b,'−':a-b,'×':a*b,'÷':a/b})[op]);
 if(g==='1')assert.ok(v<=18&&+a<=18&&+b<=9);
 const answers=G.choices(q,i);
 assert.equal(new Set(answers).size,3);assert.ok(answers.includes(v));
 const help=G.guide(q);
 assert.ok(help.prompt&&help.hint&&help.why.includes(q.answer));
 assert.notEqual(G.make(g,hard,i,q.text).text,q.text);
}
for(const grade of ['1','2','3'])for(let seed=0;seed<3;seed++){
 const rule=Q.seal('star',seed,[],grade),target=Number(rule.hint.split(' ').at(-1));
 assert.equal(String(target).length,Number(grade));
 for(let i=0;i<4;i++){
  const next=Q.seal('star',seed,[i],grade);
  const valid=rule.labels.map((label,j)=>i!==j&&Number(label)+Number(rule.labels[i])===target);
  assert.equal(rule.accept(i),valid.some(Boolean));
  if(rule.accept(i))valid.forEach((ok,j)=>assert.equal(next.accept(j),ok));
 }
}
console.log('PASS 540 adventure grade cases and five final rounds');
