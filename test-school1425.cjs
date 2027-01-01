const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=k=>fs.readFileSync('engine/'+k+'.js','utf8'),line=(file,k)=>read(file).split('\n').find(x=>x.includes(k));
class Node1425{
 constructor(){this.children=[];this.style={setProperty(){}};this.isConnected=true}
 append(...x){this.children.push(...x)} prepend(...x){this.children.unshift(...x)}
 replaceChildren(...x){this.children.forEach(n=>n.remove());this.children=x}
 remove(){this.isConnected=false;this.children.forEach(n=>n.remove())}
 setAttribute(){} focus(){}
 querySelector(q){return this.children.find(x=>x.isConnected&&'.'+x.className===q)}
 querySelectorAll(){return []}
}
const app=new Node1425(),nodes={choice0:new Node1425(),choice1:new Node1425(),feedback:new Node1425(),next:new Node1425()};
const s={logs:[],units:{},grade:'1'},ctx=vm.createContext({s,app,document:{createElement:()=>new Node1425()},matchMedia:()=>({matches:true}),setInterval:()=>1,clearInterval(){},stopStoryVoice611(){},studyLimitReached709:()=>false,
 copyRecord:structuredClone,units:{add:[1,'たしざん']},$:id=>nodes[id],today:()=>'A',studyNow1403:()=>1000,save:()=>true,next(){},renderQ(){},
 hmState:()=>({}),decor61:[],HMKingdomData:{shop:{}},HMCatalog349:{read:()=>({owned:[]})}});
const run=src=>vm.runInContext(src,ctx);
run(read('school1425'));const A=run('HMStudy1425');
run(line('dev808','function commitFields1399('));
run(line('parts626','const HMDress644='));
run(read('dev729').split('\n').filter(x=>/const art=k=>|HMDress644.items.push|catalog1425/.test(x)).join('\n'));
run(line('room426','function roomCatalog499('));
const B=require('./engine/study693.js');
let count=0;
for(const k of Object.values(B.groups).flat())for(let level=0;level<3;level++)for(let n=0;n<32;n++){
 const q=B.problem(k,level,(a,b)=>a+(n%(b-a+1))),visual=A.worked({t:q.text,c:q.c},k);
 assert.ok(visual,k+' '+q.text);assert.equal(String(visual.ans),String(q.c));count++;
}
assert.equal(A.parse({t:'8 ＋ 5 は？',c:12}),null);
const steps=A.parse({t:'8 ＋ 5 は？',c:13}).steps;
assert.deepEqual(Array.from(steps[2].slice(1)),[10,3,0,2]);
for(let day=20000;day<20366;day++)for(let g=1;g<=6;g++)for(let stretch of [false,true]){
 const r={...A.challenge(day,g,{}),stretch};
 for(let i=0;i<3;i++){
  r.i=i;const x=i===2?A.puzzle(r):A.question(r);
  assert.equal(new Set(x.opts).size,3);assert.equal(x.opts.filter(t=>t===x.ans).length,1);
  if(x.op)assert.equal(x.ans,({'+':x.a+x.b,'-':x.a-x.b,'×':x.a*x.b,'÷':x.a/x.b})[x.op]);
  if(i<2)assert.ok(Number.isSafeInteger(x.ans)&&x.ans>=0);
 }
}
run(line('part-01','function answer(i){let z=session;'));run(line('part-01','function hint(){'));
// A second hint used to expose q.detail. Use real answers from both the
// adventure and classroom paths, with the original hint handler.
const heart=require('./engine/quest307.js');
for(const [k,q] of [
 ['read43',{t:'川に いく の「川」は どう よむ？',c:'かわ'}],
 ['readings194',{t:'火山 の「山」は どう よむ？',c:'ざん'}],
 ['kanji47_2',{t:'「【海】で遊ぶ」の【 】の読みは？',c:'うみ'}],
 ...[0,1,2].map(i=>{const x=heart.question('heart',i);return ['', {t:x.text,c:x.answer}]})
]){
 ctx.session={k,q:{...q,hint:q.t,detail:'こたえ：'+q.c,audio:q.t}};
 ctx.hint();ctx.hint();
 assert.equal(nodes.feedback.textContent,A.clue('read'));
 assert.equal(A.prompt(ctx.session),'かんじを よんで、ただしい よみかたを えらぼう。');
 assert.equal(A.prompt({...ctx.session,locked:true}),'ただしい よみは、'+q.c+'。');
}
assert.equal(A.prompt({k:'add',q:{audio:'いち たす に',t:'1＋2'}}),'いち たす に');
assert.equal(A.reading('reverse48_2','「うみ」と読む漢字は？'),'write');
assert.match(read('ui298'),/kind\?'kanjiAnswer1392'/);
for(const name of ['libraryRender55','signsRender202','reviewRender205'])assert.match(line('part-20','function '+name+'('),/kanjiAnswer1392/);
run(read('dev858'));
app.querySelector=()=>nodes.feedback;
ctx.session={i:0,begin:0,first:0,k:'add',q:{t:'8 ＋ 5 は？',opts:[13,11],c:13}};
const z=ctx.session;
ctx.save=()=>false;ctx.answer(0);assert.equal(s.school1425,undefined);assert.equal(z.locked,undefined);assert.equal(s.logs.length,0);
ctx.save=()=>true;ctx.answer(0);ctx.answer(0);assert.equal(s.school1425.stars,1);assert.equal(s.logs.length,1);
Object.assign(z,{i:1,locked:false,hints:0,miss:false});ctx.answer(1);ctx.answer(0);assert.equal(s.school1425.records['unit:add'].guided,1);assert.equal(s.school1425.stars,1);
const add=(v,date)=>A.addScore(s.school1425,'unit:add','たしざん','math',v,date);
assert.equal(add(true,'A').records['unit:add'].recovered,false);
s.school1425=add(true,'B');assert.ok(s.school1425.records['unit:add'].recovered);
for(let i=0;i<2;i++)s.school1425=add(true,'B');assert.ok(s.school1425.records['unit:add'].medal);
s.school1425.stars=35;assert.ok(A.promote());assert.ok(!ctx.roomCatalog499().some(x=>x.id==='desk1425'));
assert.ok(A.promote());assert.equal(ctx.roomCatalog499().find(x=>x.id==='desk1425').id,'desk1425');
ctx.save=()=>false;assert.equal(A.promote(),false);assert.equal(s.school1425.rank,2);assert.equal(s.hmDressOwned644,undefined);
ctx.save=()=>true;assert.ok(A.promote());assert.equal(run('HMDress644.items.at(-1).id'),8);assert.equal(run('HMDress644.buy([],9999,8)'),null);assert.equal(A.promote(),false);
delete app.querySelector;
const host=new Node1425(),dashboard=A.school(host,'1');
assert.equal(dashboard.children.length,5);
assert.equal(dashboard.children[0].className,'today1433');
assert.deepEqual(dashboard.children.slice(1).map(n=>n.textContent),['じゆうに おべんきょう','まほうせき ずかん','がくしゅうの きろく','おうちの かたへ']);
let navigated='';
dashboard.openSubjects=()=>navigated='subjects';
ctx.parentGate=()=>navigated='gate';
dashboard.children[1].onclick();assert.equal(navigated,'subjects');
s.pin='1234';dashboard.children[4].onclick();assert.equal(app.children.at(-1).children[0].children[1].textContent,'おうちの かたへ');app.children.at(-1).children[0].children[0].onclick();delete s.pin;
const menuSource=read('dev728');
const menuGate=new Node1425(),extra={open:true},summary=new Node1425();
menuGate.removeAttribute=()=>{};
Object.assign(ctx,{menuGate,extra,summary,body:new Node1425(),parent:()=>navigated='settings'});
run('(()=>{const gate=menuGate;'+menuSource.slice(menuSource.indexOf('if(gate){'),menuSource.indexOf('const gems='))+'})();');
const latest=()=>app.children.at(-1);
s.pin='1234';menuGate.onclick();assert.equal(extra.open,false);
const form=latest().children[1].children[0].children;
form[1].value='0000';form[2].onclick();assert.match(form[3].textContent,/PIN/);
form[1].value='1234';form[2].onclick();
const settings=latest().children[0].children[2];assert.equal(settings.textContent,'保護者設定');
settings.onclick();assert.equal(navigated,'settings');navigated='';
settings.onclick();assert.equal(navigated,'');delete s.pin;
menuGate.onclick();assert.equal(latest().children[0].children[1].textContent,'おうちの かたへ');
latest().children[0].children[0].onclick();
host.children[0].children[2].onclick();
const modal=()=>app.children.filter(x=>x.isConnected).at(-1),side=()=>modal().children[1].children.at(-1);
const choose=v=>side().children[1].children.find(x=>x.textContent===String(v)).onclick();
let r=s.school1425.run;const x=A.question(r);
ctx.save=()=>false;choose(x.ans);assert.equal(s.school1425.run.i,0);ctx.save=()=>true;
choose(x.opts.find(a=>a!==x.ans));assert.equal(s.school1425.run.assisted,true);
choose(x.ans);assert.equal(s.school1425.run.score,0);
modal().children[0].children[0].onclick();s.school1425=JSON.parse(JSON.stringify(s.school1425));A.quest(6,()=>{});
assert.equal(s.school1425.run.level,1);
choose(A.question(s.school1425.run).ans);side().children[1].onclick();const last=s.school1425.run;
choose(A.puzzle(last).ans);assert.equal(s.school1425.clears,1);assert.equal(A.attempt(last,A.puzzle(last).ans),null);
side().children[1].onclick();assert.equal(s.school1425.run.score,2);assert.equal(s.school1425.stars,37);
console.log('PASS',count,'real generated worked examples, 13176 quest questions, answer transaction, report, unlock and quest resume');
modal().children[0].children[0].onclick();
for(let level=1;level<=6;level++)for(const id of [0,1,2,3,5])for(let i=0;i<3;i++){
 const q=A.classProblem({level,id,i,day:A.dayKey()});
 assert.equal(new Set(q.opts).size,3);assert.ok(q.opts.includes(q.ans));
}
for(const id of [0,1,2,3,5]){
 A.quest(1,()=>{},id);
 for(let i=0;i<3;i++){
  const record=s.school1425['lesson'+id];
  assert.equal(record.i,i);choose(A.classProblem(record).ans);side().children[1].onclick();
 }
 assert.equal(s.school1425['lesson'+id].score,3);
 modal().children[0].children[0].onclick();
}
assert.equal(s.school1425.clears,1);assert.equal(s.school1425.run.score,2);
console.log('PASS five classes, independent checkpoints and 90 grade/lesson combinations');
let stopped=false,clock=0,interval,landscape=true;
ctx.setInterval=fn=>{interval=fn;return 1};ctx.day=ctx.today;run(line('part-00','function elapsed(){'));run(line('part-00','function studyLimitMode709('));run(line('part-00','function studyLimitReached709('));s.limit=1;s.studyLimitEnabled709=true;s.logs=[];
ctx.studyLimitScreen709=()=>{stopped=true};ctx.studyNow1403=()=>clock;ctx.matchMedia=()=>({matches:landscape});
delete s.school1425.run;A.quest(1,()=>{});
const first=s.school1425.run;
landscape=false;choose(A.question(first).ans);assert.equal(s.school1425.run.i,0);
landscape=true;side().children[3].onclick();assert.equal(s.school1425.run.assisted,true);
clock=60000;interval();assert.ok(stopped);assert.equal(s.logs.at(-1).seconds,60);assert.equal(s.school1425.run.i,0);
const old=s;ctx.s={logs:[],units:{}};assert.equal(run('HMDress644.items.some(x=>x.id===8)'),false);assert.equal(ctx.roomCatalog499().some(x=>x.id==='desk1425'),false);ctx.s=old;
console.log('PASS time limit during explanation, landscape guard and independent profiles');
