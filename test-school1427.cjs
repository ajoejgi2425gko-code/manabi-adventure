const fs=require('fs'),vm=require('vm'),c={window:{},elapsed(){},gradeMenu45(){},next(){},s:{}};for(let id of [996,998])vm.runInNewContext(fs.readFileSync('engine/dev'+id+'.js','utf8'),c);const A=c.window.HMAssessment998,L=c.window.HMLesson996,K=A.keys(),all=K.flatMap(k=>[...A.questions(k),...A.questions(k,true)].map(x=>({...x,k})));
const assert=require('node:assert/strict'),read=f=>fs.readFileSync('engine/'+f+'.js','utf8'),p=read('part-20').split(/\r?\n/),line=s=>p.find(x=>x.startsWith(s));
Object.assign(c,{units:Object.fromEntries(K.map(k=>[k,[k,k]])),question(){},renderQ(){},learningPortrait292(){},schoolPlay60(){},start(){},gradeMenu45(){},answer(){},session:null});
const boot=[line('const grade2Units44='),line('const grades45='),line('function gradeKeys45('),...p.slice(p.indexOf(line('const extra46=')),p.indexOf(line('for(const [g,items] of Object.entries(extra46)'))+1),'const kanji47={2:[],3:[],4:[],5:[],6:[]};',...p.filter(x=>x.includes('grades45[')&&x.includes('push(')&&!x.includes('extra46')).map(x=>x.split(';groups79')[0]),line('const new79='),line('const extra93='),line('function gradeGroups100(')];
const run=src=>vm.runInNewContext(src,c);
run([boot.splice(-3,2).join('\n'),...boot].join('\n'));
Object.assign(c,c.window);c.window=c;
for(const id of [980,981,982,983,986,988,990,992,993,994,995])run(read('dev'+id));
Object.assign(c,c.window);
const X=run(read('school1425')+';HMStudy1425');
const grades=[1,2,3,4,5,6],items=grades.flatMap(g=>X.albumData(g).items);

assert.deepEqual([...new Set(items.map(x=>x.k))].sort(),Array.from(K).sort());
assert.equal(items.find(x=>x.k==='readings194').t,'lang');
const seen=new Set(),normalize=v=>String(v).normalize('NFKC').replace(/\s+/g,'').replace(/[−]/g,'-').replace(/(\d+)\.0+(?!\d)/g,'$1');
let audible=0;
for(const x of all){
 const key=x.k+':'+normalize(x.prompt);
 assert.ok(!seen.has(key),key);seen.add(key);
 const opts=x.opts.map(normalize);
 assert.equal(new Set(opts).size,opts.length,key);
 assert.equal(opts.filter(o=>o===normalize(x.c)).length,1,key);
 const math=items.find(v=>v.k===x.k).t==='math';
 assert.equal(A.mathKey(x.k),math);
 const parts=A.readings(x.k,x.prompt);
 assert.equal(parts.map(p=>p[0]).join(''),x.prompt);
 for(const [w,y] of parts)if(math&&/\p{Script=Han}/u.test(w))assert.match(y,/^[ぁ-ん]+$/,w);
 else if(!math)assert.equal(y,'');
 const oral=A.oral(x.k,x.prompt);
 if(/^(kanji$|kanji47_|read43$|readings194$)/.test(x.k))assert.equal(oral,'');
 else {assert.ok(oral&&!/[＋×÷−²³]|undefined|NaN/.test(oral),key);audible++}
 const exercise={t:x.prompt,c:x.c,opts:x.opts,audio:'この おとは つかわない'};
 if(X.reading(x.k,x.prompt)==='read'){
  const z={k:x.k,q:exercise};
  assert.equal(X.prompt(z),'かんじを よんで、ただしい よみかたを えらぼう。');
  assert.equal(X.exerciseHelp(exercise,x.k).text,'かんじの ヒント');
  assert.equal(X.prompt({...z,locked:true}),'ただしい よみは、'+x.c+'。');
 }
 const plan=X.guide({t:x.prompt,c:x.c,opts:x.opts},x.k);
 for(const opt of x.opts.filter(o=>o!==x.c))assert.ok(X.correction({t:x.prompt,c:x.c},x.k,opt));
 for(const [text] of plan.steps)assert.ok(text.trim()&&!/undefined|NaN|Infinity/.test(text),key);
 assert.ok(!/undefined|NaN|Infinity/.test(A.answerGuide(x.k,x.prompt)),key);
}
assert.equal(seen.size,1600);assert.equal(audible,1520);
assert.match(A.oral('frac45','1/3 ＋ 1/3'),/3ぶんの1.*たす/);
assert.match(A.oral('areaunit980','3cm²'),/へいほうセンチメートル/);
assert.match(X.correction({t:'8 ＋ 7 は？',c:15},'add',1),/あわせ/);
assert.match(X.correction({t:'8 ＋ 7 は？',c:15},'add',5),/10/);
class N{
 constructor(){this.dataset={};this.children=[];this.isConnected=true;this.style={setProperty(){}}}
 append(...nodes){this.children.push(...nodes)}
 replaceChildren(...nodes){this.children=nodes}
 insertBefore(b,n){this.children.splice(this.children.indexOf(n),0,b)}
 remove(){this.isConnected=false}
 querySelector(){return null}
 focus(){}
 setAttribute(){}
}
let writes=0,success=true;
Object.assign(c,{today:()=>'2026/12/30',save(){writes++;return success},document:{createElement:()=>new N(),createElementNS:(_,tag)=>Object.assign(new N(),{tag})},matchMedia:()=>({matches:true}),app:new N(),speak(){},stopStoryVoice611(){}});
run(read('dev808').split('\n').find(x=>x.startsWith('function commitFields1399(')));
const z={k:'add',q:{t:'5 + 2',c:7},miss:true,i:0};
X.record(z);assert.equal(z.return1427,false);
X.record({...z,miss:false,hints:1});assert.equal(c.s.school1425.stars,0);
z.miss=false;X.record(z);assert.equal(z.return1427,true);
assert.equal(c.s.school1425.stars,1);
const practice=new N(),quiz=all[0],snapshot=JSON.stringify(c.s);
X.retryExam(practice,quiz.k,quiz,quiz.opts.find(o=>o!==quiz.c));
const box=practice.children[0];box.children[0].onclick();
const choices=box.children[2].children;
choices.find(n=>n.textContent!==String(quiz.c)).onclick();
choices.find(n=>n.textContent===String(quiz.c)).onclick();
assert.match(box.children[0].textContent,/できたね/);
assert.equal(JSON.stringify(c.s),snapshot);
assert.equal(X.graduate(1),false);
c.s.assessment998=K.map(k=>({k,n:5,correct:4}));
const last=c.s.assessment998.find(a=>a.k==='circle45');
last.correct=3;assert.equal(X.graduate(6),false);
for(const g of grades.slice(0,5))assert.ok(X.graduate(g));
assert.equal(!!c.s.school1425.trophy1427,false);
last.correct=4;success=false;
assert.equal(X.graduate(6),false);assert.ok(!c.s.school1425.certificates[6]&&!c.s.school1425.trophy1427);
success=true;
X.album(6);
const body=c.app.children.at(-1).children[1];
body.children[0].children.find(n=>n.textContent?.includes('しゅうりょうしき')).onclick();
assert.equal(body.children[1].className,'certificate1427');
assert.ok(c.s.school1425.trophy1427);
const saved=writes;assert.ok(X.graduate(6));assert.equal(writes,saved);
c.s={};assert.equal(X.graduate(6),false);
console.log('PASS 160 units, 1600 unique prompts, 1520 oral prompts, guided retry, ceremony and atomic reward');

// Open the actual dashboard, answer all lessons and reopen the report.
N.prototype.prepend=function(...nodes){this.children.unshift(...nodes)};
Object.assign(c,{studyLimitReached709:()=>false,setInterval:()=>1,clearInterval(){},studyNow1403:()=>1000});
const modal45=()=>c.app.children.filter(n=>n.isConnected).at(-1);
const right45=()=>modal45().children[1].children.at(-1);
const exit45=()=>modal45().children[0].children[0].onclick();
for(const grade of grades)for(const count of [8,16,24]){
 c.s={grade:String(grade),logs:[],school1425:{dailySize:count}};
 const open=()=>X.school(new N(),grade).children[0].onclick();
 open();
 const state=()=>c.s.school1425.dailyByGrade[grade];
 assert.equal(state().total,count);
 if(count===16)assert.deepEqual(['math','lang','english'].map(t=>state().tasks.filter(q=>q.t===t).length),[5,5,3]);
 const first=state().tasks[0];
 for(let i=0;i<count;i++){
  const q=state().tasks[i];
  assert.ok(q.opts.includes(q.c));assert.equal(new Set(q.opts.map(String)).size,q.opts.length);
  if(!q.word)assert.ok(c.HMCourse995.keys(String(grade),q.t).includes(q.k));
  const choose=v=>right45().children.find(b=>b.textContent===String(v)).onclick();
  if(!i){
   success=false;choose(q.c);assert.equal(state().answers.length,0);success=true;
   choose(q.opts.find(v=>v!==q.c));exit45();c.s=JSON.parse(JSON.stringify(c.s));open();
   assert.equal(state().tasks[0].prompt,first.prompt);assert.ok(state().miss);
  }
  choose(q.c);assert.equal(state().answers.length,i+1);
  right45().children.at(-1).onclick();
 }
 assert.equal(state().tasks[count-state().review].prompt,first.prompt);
 assert.equal(c.s.school1425.stars,count-1);
 assert.equal(c.s.logs.filter(x=>x.n===1).length,count===16?10:count===8?4:16);
 assert.equal(c.HMCourse995.metrics(c.s,first.k).c,0);
 assert.ok(X.albumData(grade).items.find(v=>v.k===first.k).stage>=1);
 exit45();open();assert.match(modal45().children[0].children[1].textContent,/きょうの きろく/);
 right45().children.find(n=>n.textContent.includes('まちがえた')).onclick();
 right45().children.find(b=>b.textContent===String(first.c)).onclick();right45().children.at(-1).onclick();
 assert.equal(c.s.school1425.stars,count-1);exit45();
 const recordButton=X.school(new N(),grade).children[3];
 const beforeRecord=JSON.stringify(c.s);
 recordButton.onclick();
 assert.equal(modal45().children[0].children[1].textContent,'がくしゅうの きろく');
 const card=right45().children[0];
 assert.equal(card.children[0].textContent,grade+'ねん　きょうの がくしゅう');
 assert.equal(card.children[2].value,count);
 assert.ok(card.children.some(x=>x.textContent?.includes('さんすう')));
 assert.equal(JSON.stringify(c.s),beforeRecord);
 exit45();
 const gate=X.school(new N(),grade).children[4];gate.onclick();
 assert.ok(right45().children.some(node=>node.textContent?.includes('保護者向け')));exit45();
}
console.log('PASS 18 daily courses, 288 answers, rollback, grade, review, parent report, retry and reopen');

// Run the short course on successive local dates. A mistake must survive
// reloading and a correct same-day repeat, without starving untouched units.

let day46=0;
c.Date=class extends Date{constructor(...args){super(...(args.length?args:[2027,0,1+day46,12]))}};
for(const g of grades){
 c.s={logs:[],grade:String(g),school1425:{dailySize:8}};
 const seen=new Set(),vocab=new Set(),kinds=new Set(),missed=[];
 for(day46=0;day46<16;day46++){
  c.app=new N();c.s=JSON.parse(JSON.stringify(c.s));
  X.school(new N(),g).children[0].onclick();
  const current=()=>c.s.school1425.dailyByGrade[g];
  if(day46===1)for(const p of missed)assert.ok(current().tasks.some(q=>q.recall&&p===q.prompt));
  if(day46===2)assert.equal(current().tasks.filter(q=>q.recall).length,0);
  for(let i=0;i<8;i++){
   const q=current().tasks[i],pick=v=>right45().children.find(b=>b.textContent===String(v)).onclick();
   if(['protractor993','drawAngle994'].includes(q.k)){
    const board=modal45().children[1].children[0];
    const svg=board.children.find(n=>n.tag==='svg');
    assert.ok(svg?.children.filter(n=>n.tag==='line').length>=39);
   }
   if(!q.review){
    if(q.word){vocab.add(q.word);kinds.add(q.mode);assert.equal(q.c,q.mode===1?q.word:q.meaning)}
    else seen.add(q.k);
    assert.equal(new Set(q.opts.map(String)).size,q.opts.length);
    if(day46===0&&i%2===0){missed.push(q.prompt);pick(q.opts.find(v=>v!==q.c))}
   }
   pick(q.c);right45().children.at(-1).onclick();
  }
  exit45();
 }
 assert.deepEqual([...seen].sort(),Array.from(X.albumData(g).items,v=>v.k).sort());
 assert.equal(vocab.size,g<=3?24:21);
 assert.equal(kinds.size,3);
}
delete c.Date;
console.log('PASS 96 daily sessions, all 160 units, 135 English entries, 3 modes, next-day review');

// Exercise both entrances, including a failed settings write and a paused session.
N.prototype.querySelector=function(sel){
 for(const n of this.children){
  if(n.className?.split(' ').includes(sel.slice(1)))return n;
  const nested=n.querySelector?.(sel);if(nested)return nested;
 }
 return null;
};
N.prototype.setAttribute=function(k,v){this[k]=v};
let clock47=0,threshold47=Infinity,limits47=0;
Object.assign(c,{today:()=>new Date().toLocaleDateString('ja-JP'),app:new N(),s:{grade:'2',logs:[],pin:'0123'},studyNow1403:()=>clock47,
 studyLimitReached709:(extra=0)=>c.s.logs.reduce((sum,row)=>sum+row.seconds,0)+extra>=threshold47,
 studyLimitScreen709:()=>limits47++});
const dash47=X.school(new N(),2),button47=(parent,label)=>parent.children.find(x=>x.textContent===label);
function gate47(viaRecords){
 dash47.children[viaRecords?3:4].onclick();
 if(viaRecords)button47(modal45().children[0],'保護者の方へ').onclick();
 const form=right45(),pin=form.children[1];
 assert.equal(pin.type,'password');pin.value='0000';button47(form,'開く').onclick();
 assert.equal(right45(),form);assert.equal(form.querySelector('.goal1426'),null);
 pin.value='0123';button47(form,'開く').onclick();
 const settings=right45().querySelector('.goal1426');assert.ok(settings);return settings;
}
const settings47=gate47(true),save47=button47(settings47,'目標を保存');
settings47.children[1].children[0].value='50';save47.onclick();
assert.equal(c.s.school1425.goal,50);
assert.match(right45().querySelector('.weekGoal1447').textContent,/0 \/ 50/);
success=false;button47(settings47,'8問').onclick();assert.equal(c.s.school1425.dailySize,undefined);
success=true;button47(settings47,'8問').onclick();assert.equal(button47(settings47,'8問')['aria-pressed'],'true');
exit45();assert.match(dash47.children[0].children[1].textContent,/0 \/ 8/);
dash47.children[0].onclick();
const daily47=()=>c.s.school1425.dailyByGrade[2],task47=daily47().tasks[0];
clock47=2400;success=false;
button47(right45(),String(task47.opts.find(v=>v!==task47.c))).onclick();
success=true;button47(right45(),String(task47.c)).onclick();
assert.deepEqual(Array.from(daily47().answers),[false]);
assert.equal(c.s.school1425.stars,0);assert.equal(c.s.logs.length,1);
exit45();button47(gate47(false),'24問').onclick();exit45();
assert.equal(c.s.school1425.dailySize,24);
assert.match(dash47.children[0].children[1].textContent,/1 \/ 8/);
dash47.children[0].onclick();
const second47=daily47().tasks[1];
threshold47=4;clock47+=2000;button47(right45(),String(second47.c)).onclick();
assert.equal(limits47,1);assert.equal(daily47().answers.length,1);
assert.equal(X.calendar(X.dayKey(),1).time,4);
threshold47=Infinity;dash47.children[0].onclick();
assert.equal(daily47().tasks[1].prompt,second47.prompt);
button47(right45(),String(second47.c)).onclick();exit45();
assert.equal(X.calendar(X.dayKey(),1).n,2);
assert.equal(X.calendar(X.dayKey(),1).c,1);
assert.equal(X.dailyPlan(2,X.dayKey()+1).total,24);
console.log('PASS school PIN routes, settings rollback, session length, time limit, resume, daily and weekly totals');

for(const [t,who] of Object.entries({math:'アクア',lang:'フローラ',english:'ステラ',review:'ミティ',challenge:'ミラ',science:'フレア',social:'ルーナ'})){
 const room=X.classroom(t,2,8),[level,pair,caption]=room.rail.children;
 assert.ok(caption.textContent.includes(who));
 assert.ok(pair.children[0].src.includes('ribbon'));
 for(const state of [null,false,true]){
  if(state!==null)room.react(state);
  for(const img of pair.children)assert.ok(fs.existsSync(img.src),img.src);
  assert.equal(level.children[1].value,state?3:2);
 }
}
const shape52=new N();X.shape(shape52,'□ は どんな かたち？');X.shape(shape52,'□ に はいる かずは？');
assert.deepEqual(shape52.children.map(c=>c.textContent),['□']);
console.log('PASS 7 classroom casts, progress, poses and shape prompt');

// Render both assessment banks using the same production board as daily practice.
const units53=new Set(),types53=new Map(items.map(x=>[x.k,x.t]));
for(const q of all){
 const board=new N(),heading=Object.assign(new N(),{textContent:q.prompt,className:'assessmentQuestion1022'});
 A.questionBoard(board,q.k,[q],0,heading);
 assert.equal(board.children.filter(v=>v===heading).length,1,q.k);
 assert.ok(heading.textContent?.trim(),q.k);
 if(board.children.length>1)units53.add(q.k);
 const svg=board.children.find(v=>v.tag==='svg');
 if(['book8','book16'].includes(q.k)){
  const hands=svg.children.filter(n=>n['data-clock1076']);
  assert.equal(hands.length,q.k==='book8'?2:1);
  const minute=hands.find(n=>n['data-clock1076']==='minute');
  if(q.k==='book8')assert.equal(minute.y2>90,String(q.c).includes('はん'));
 }
 if(q.k==='book1'){
  const fruit=board.querySelector('.assessmentVisual1028').children;
  assert.deepEqual(fruit.map(row=>row.children.length),q.prompt.match(/[0-9]+/g).map(Number));
 }
 if(['table79','frequency990','bar990','line990','rate990'].includes(q.k))assert.ok(board.querySelector('.assessmentTable1041'));
 if(['bar990','line990','rate990'].includes(q.k))assert.ok(svg?.children.length);
 for(const pick of q.opts.filter(v=>v!==q.c)){
  const tip=X.dailyHint({...q,t:types53.get(q.k)},pick);
  assert.ok(tip&&!/undefined|NaN|こたえは「/.test(tip),q.prompt);
  if(X.reading(q.k,q.prompt)==='read')assert.equal(tip,X.clue('read'));
 }
}
assert.match(X.dailyHint({k:'add',prompt:'8＋6 は？',c:14},2),/あわせ/);
assert.match(X.dailyHint({k:'book1',prompt:'りんごは なんこ？'}),/だけ/);
assert.match(X.dailyHint({k:'book8',prompt:'なんじ？'}),/はり/);
assert.match(X.dailyHint({word:'apple',mode:2}),/おと/);
console.log('PASS',all.length,'question boards and hints,',units53.size,'units with drawings or tables');
