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
 constructor(){this.children=[];this.isConnected=true;this.style={setProperty(){}}}
 append(...nodes){this.children.push(...nodes)}
 replaceChildren(...nodes){this.children=nodes}
 insertBefore(b,n){this.children.splice(this.children.indexOf(n),0,b)}
 remove(){this.isConnected=false}
 querySelector(){return null}
 focus(){}
 setAttribute(){}
}
let writes=0,success=true;
Object.assign(c,{today:()=>'2026/12/30',save(){writes++;return success},document:{createElement:()=>new N()},matchMedia:()=>({matches:true}),app:new N(),speak(){},stopStoryVoice611(){}});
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
