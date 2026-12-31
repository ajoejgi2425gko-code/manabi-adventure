const fs=require('fs'),vm=require('vm'),c={window:{},elapsed(){},gradeMenu45(){},next(){},s:{}};for(let id of [996,998])vm.runInNewContext(fs.readFileSync('engine/dev'+id+'.js','utf8'),c);const A=c.window.HMAssessment998,L=c.window.HMLesson996,K=A.keys(),all=K.flatMap(k=>[...A.questions(k),...A.questions(k,true)].map(x=>({...x,k})));
const p=fs.readFileSync('engine/part-20.js','utf8').split(/\r?\n/),kj=vm.runInNewContext([p.slice(p.findIndex(x=>x.startsWith('const words47=')),p.findIndex(x=>x.startsWith('const kanji47='))+1).join('\n'),...p.filter(x=>/^for\(const (row|item|\[g,rows\])/.test(x)&&x.includes('kanji47[')),p.slice(p.findIndex(x=>x.startsWith('for(const [from,to,chars]')),p.findIndex(x=>x.startsWith('for(const [from,to,chars]'))+3).join('\n'),'kanji47'].join('\n'),{units:new Proxy({},{get:()=>[]})});
const assert=require('node:assert/strict');
c.HMLesson996=L;c.kanji47=kj;
const X=vm.runInNewContext(fs.readFileSync('engine/school1425.js','utf8')+';HMStudy1425',c);
assert.equal(K.length,160);assert.equal(all.length,1600);
for(const k of K){
 const lesson=L.example(k);assert.equal(lesson.length,2);
 for(const t of lesson){
  const parts=L.parts(t);assert.equal(parts.map(x=>x[0]).join(''),t);
  for(const [word,y] of parts)if(/\p{Script=Han}/u.test(word))assert.match(y,/^[ぁ-ん]+$/,word);
 }
}
for(const {prompt:t,c:answer,opts,k} of all){
 assert.equal(new Set(opts.map(v=>String(v).normalize('NFKC').trim())).size,opts.length,t);
 assert.ok(opts.includes(answer),t);
 const guide=X.guide({t,c:answer,opts},k);
 assert.ok(guide.steps.length>=2&&!/NaN|undefined/.test(JSON.stringify(guide)),t);
 if(/^(kanji47|reverse48)_/.test(k))assert.ok(kj[k.at(-1)].some(([ch])=>k.startsWith('kanji')?t.includes(ch):answer===ch),t);
}
for(const [g,rows] of Object.entries(kj))for(const [ch,y,ex] of rows){
 assert.ok(ex.includes(ch)&&y,ch);
 assert.ok(X.guide({t:'「【'+ch+'】」',c:y},'kanji47_'+g).steps.at(-1)[0].includes(y),ex);
}
assert.equal(Object.values(kj).flat().length,946);
assert.equal(X.guide({t:'ねこが いた。だれ？',c:'ねこ'},'read983_2').word,'ねこ');
assert.equal(X.guide({game:'clock',h:3,m:45},'clock').clock[1],45);
assert.equal(X.guide({game:'money',a:20,b:30,c:50},'money').coins[0],2);
assert.equal(X.guide({t:'1/5 ＋ 3/5',c:'4/5'},'fraction').cake[1],5);
let state={};
for(const solo of [false,false,true,true,true]){
 state=X.addScore(state,'unit:add','たす','math',solo,solo?'B':'A');
 c.s.school1425=state;
 if(!solo&&state.records['unit:add'].guided===2)assert.equal(X.adaptive('add',2),0);
}
assert.equal(X.adaptive('add',2),1);
const today=X.dayKey(),rec=state.records['unit:add'];
assert.equal(rec.plan.due,today+1);rec.plan.due=today;
assert.equal(X.addScore(state,'unit:add','たす','math',true,'D').records['unit:add'].plan.due,today+3);
c.question=k=>({t:k+'!'});
assert.equal(X.variant('add',{t:'same'},'same',true).t,'add!');
const d=new Date(2027,0,1),day=X.dayKey(d);
state.history={[day]:{n:5,c:3,won:1},[day-1]:{n:4,c:4,won:0}};
c.s.logs=[{date:'2027/1/1',seconds:53},{date:'2027/1/1',seconds:99,preview:true}];
assert.equal(X.periods('week',d)[3].n,9);
assert.equal(X.periods('month',d)[2].n,4);
assert.equal(X.periods('month',d)[3].time,53);
assert.equal(X.periods('month',d)[3].pct,60);
const festivals=new Set();
for(let day=20000;day<20366;day++)for(let level=1;level<=6;level++)for(const id of [0,1,2,3,5])for(let i=0;i<3;i++){
 const run={day,level,id,i,festival:true};
 festivals.add(X.theme(run)[0]);if(level===1&&id===0&&i===0)assert.ok(fs.existsSync('assets/'+X.theme(run)[2]+'.webp'),X.theme(run)[2]);
 for(const p of [X.seasonal(run),X.classProblem({...run,festival:false})]){
  assert.ok(p.opts.includes(p.ans)&&new Set(p.opts.map(String)).size===p.opts.length,JSON.stringify(p));
 }
}
assert.equal(festivals.size,12);
console.log('PASS dev1426 160 lessons, 1600 questions, 946 kanji, review intervals, periods, 12 festivals and 5 lessons');
