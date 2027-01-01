const fs=require('node:fs'), vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync('engine/dev998.js','utf8');
function build(){
 const c={window:{},elapsed(){},gradeMenu45(){},next(){},s:{}};
 vm.runInNewContext(source,c);
 const api=c.window.HMAssessment998;
 return Object.fromEntries(api.keys().map(k=>[k,[...api.questions(k,true),...api.questions(k,false)]]));
}
const all=build();
// Derive answers from displayed prompts, without generator indexes or answer keys.
const gcd=(a,b)=>b?gcd(b,a%b):a;
function value(x){
 const m=String(x).match(/^(\d+)\s*[/:]\s*(\d+)$/);
 return m?+m[1]/+m[2]:Number(x);
}
function solve(k,p){
 const [a,b,c,d,e,f,g,h]=p.match(/\d+(?:\.\d+)?/g)?.map(Number)||[];
 const expr=p.match(/^(\d+(?:\.\d+|\/\d+)?)\s*([＋−×÷])\s*(\d+(?:\.\d+|\/\d+)?)\s*は？/);
 if(expr){
  const x=value(expr[1]),y=value(expr[3]);
  return {'＋':x+y,'−':x-y,'×':x*y,'÷':x/y}[expr[2]];
 }
 switch(k){
 case 'compare':return p.includes('おおきい')?Math.max(a,b):Math.min(a,b);
 case 'big46':return a*1e4;
 case 'ratio45':return a/gcd(a,b)+' : '+b/gcd(a,b);
 case 'circle45':return a*a*b;
 case 'circlelen986':return a*b;
 case 'prism994':case 'prism986':case 'prop46':case 'scale980':
 case 'order6data980':case 'area45':case 'para980':case 'cyl46':return a*b;
 case 'fraction93':case 'half79':return a*c/b;
 case 'rem46':return a%b;
 case 'tri46':case 'rhombus986':return a*b/2;
 case 'speed46':return p.startsWith('時速')?a*b:a/b;
 case 'unit46':case 'inverse980':return a/b;
 case 'length44':return p.includes('mm は')?a/10:a*10;
 case 'time44':return p.includes('時間は')?a*60:a/60;
 case 'volume44':return p.includes('dL は')?a/10:a*10;
 case 'word44':return b*c/a;
 case 'place46':return a*b+c*d+e*f;
 case 'clock46':case 'elapsed93':return 60*(c-a)+d-b;
 case 'num79':return a*b+c*d;
 case 'weight46':return p.includes('kg は')?a*1000:a/1000;
 case 'perim46':return 2*(a+b);
 case 'mulrev986':return b/a;
 case 'circle3986':return 2*a;
 case 'areaL986':return a*b+c*d;
 case 'fracmixed986':return a+b/c;
 case 'poly986':return (a-2)*180;
 case 'percentback986':return b*100/a;
 case 'mode986':{
  const nums=[a,b,c,d,e];return nums.find((v,i)=>nums.indexOf(v)!==i);
 }
 case 'book1':return p.includes('。りんご')?a:b;
 case 'book2':return a-b+1;
 case 'book3':case 'table980':return a+b;
 case 'book4':case 'book7':return a-b;
 case 'book5':case 'book15':return /みじかい|せまい/.test(p)?Math.min(a,b):Math.max(a,b);
 case 'book6':return b-a;
 case 'book8':return a+(c===6?'じはん':'じ');
 case 'book9':return a+b+c;
 case 'book10':return Math.abs(a-b);
 case 'angle45':
  if(p.includes('合わせる'))return (a+b)+'度';
  if(p.includes('引く'))return (a-b)+'度';
  if(p.includes('より'))return; // verify the whole set of choices below
  if(p.startsWith('直角'))return (90*(a??1))+'度';
  if(/^(半周|一周)/.test(p))return (p.startsWith('半周')?180:360)+'度';
  break;
 case 'right93':
  if(p.includes('何cm'))return b+'cm';
  if(p.includes('いくつ'))return '4つ';
  if(p.includes('最も具体的'))return '正方形';
  if(p.includes('本の')||p.includes('いちばん近い'))return '本の かど';
  if(p.includes('4つの 角'))return 'すべて直角';
  if(p.includes('4つの へん'))return 'すべて同じ';
  if(/向かい合う|くらべて/.test(p))return '同じ';
  break;
 case 'book18':
  if(p.includes('対角線'))return '三角形';
  if(p.includes('つなぐ'))return '長方形';
  if(p.includes('合わせる'))return '正方形';
  if(/いくつ|何本/.test(p))return p.startsWith('三角形')?'3':p.startsWith('丸')?'0':'4';
  break;
 case 'shape':case 'shape79':{
  const corners={'○':0,'△':3,'□':4},names={'○':'まる','△':'さんかく','□':'しかく'};
  const icons=p.match(/[○△□]/g)||[];
  const symbol=icons[0],n=corners[symbol]??(p.startsWith('三角形')?3:4);
  if(p.includes('ひとつだけ'))return icons.find(x=>icons.indexOf(x)===icons.lastIndexOf(x));
  if(p.includes('どんな'))return names[symbol];
  if(p.includes('えらぼう'))return Object.keys(names).find(x=>p.startsWith(names[x]));
  if(p.includes('ある かたち')||p.includes('ない かたち'))return Object.keys(corners).find(x=>corners[x]===(a??0));
  if(p.includes('合わせて'))return icons.reduce((s,x)=>s+corners[x],0)+'つ';
  if(p.includes('多い'))return icons.find(x=>corners[x]===Math.max(...icons.map(y=>corners[y])));
  if(p.includes('少ない'))return Math.min(a,b)+'本の 図形';
  if(p.includes('かこまれた'))return ({3:'三角形',4:'四角形'})[a];
  if(p.includes('何本'))return n+'本';
  if(p.includes('いくつ'))return n+'つ';
  break;
 }
 case 'parallel992':
  if(p.includes('距離'))return '一定';
  if(p.includes('両方延ばす'))return '交わらない';
  if(/直角に交わる|横線と縦線|隣り合う/.test(p))return '垂直';
  if(/交わらず|異なる横線|向かい合う|同じ間隔|上辺と下辺/.test(p))return '平行';
  break;
 case 'book12':
  if(/床で|横に ねかせて/.test(p))return 'ころがる';
  if(p.includes('つみかさね'))return 'たいらな めんが ある';
  if(p.includes('つみやすい'))return '箱';
  if(p.includes('角が ない'))return 'ボール';
  if(p.includes('ボールのよう'))return 'ビー玉';
  return Object.entries({'さいころ':'立方体','みかん':'球','ティッシュ箱':'直方体','缶':'円柱'}).find(([object])=>p.startsWith(object))?.[1];
 case 'book14':return a*b+c;
 case 'book16':return 5*(a%12);
 case 'book17':return a+b-c;
 case 'big3digit980':return a*b*10000+c*1000;
 case 'multiple980':return a*b/gcd(a,b);
 case 'divisor980':return gcd(a,b);
 case 'ratio6part980':return a*d/(b+c);
 case 'mean6data980':return [a,b,c].sort((x,y)=>x-y)[1];
 case 'length980':return a*1000+b;
 case 'time980':return a*60+b;
 case 'round980':return Math.round(a/100)*100;
 case 'areaunit980':return a*10000;
 case 'angletri980':return 90-a;
 case 'trap980':return (a+b)*c/2;
 case 'count':return p.match(/●/g).length;
 case 'avg45':return (a+b+c)/3;
 case 'volume45':return a*b*c;
 case 'percent46':return a/100;
 case 'bar990':case 'table79':{
  if(p.includes('ぜんぶ'))return a+b+c;
  const max=p.includes('少ない')?Math.min(a,b,c):Math.max(a,b,c);
  assert.equal([a,b,c].filter(n=>n===max).length,1,p);
  return '赤青黄'[[a,b,c].indexOf(max)];
 }
 case 'line990':return p.includes('増えた')?b-a:b-c;
 case 'rate990':return (p.includes('赤の割合')?a:b)*100/(a+b);
 case 'frequency990':{
  const groups=[...p.matchAll(/(\d+〜\d+)点:(\d+)/g)];
  return groups.reduce((s,[,range,n])=>s+(p.includes('全部')||p.includes(range+'点は')?Number(n):0),0);
 }
 case 'hira':case 'kata':return Array.from(p.split('「')[1].split('」')[0],ch=>
  /[ァ-ヶ]/.test(ch)&&k==='hira'?String.fromCharCode(ch.charCodeAt(0)-96):
  /[ぁ-ゖ]/.test(ch)&&k==='kata'?String.fromCharCode(ch.charCodeAt(0)+96):ch).join('');
 }
}
assert.equal(Object.keys(all).length,160);
const reference=JSON.parse(fs.readFileSync('docs/dev1291/answers.json','utf8'));
let reviewed=0,solved=0,errors=[],negative=[];
for(const [k,rows] of Object.entries(all)){
 assert.equal(rows.length,10,k);
 assert.equal(new Set(rows.map(q=>q.prompt)).size,10,k);
 for(const {prompt:p,c,opts} of rows){
  assert.ok(p.trim()&&opts.length>=2&&opts.every(x=>String(x).trim()),p);
  assert.equal(opts.filter(x=>x===c).length,1,p);
  assert.equal(new Set(opts.map(x=>k!=='ratio45'&&Number.isFinite(value(x))?value(x):String(x).trim())).size,opts.length,p);
  if(opts.some(x=>value(x)<0))negative.push(p);
  if(k==='angle45'&&p.includes('より')){
   const matches=opts.filter(x=>{
    assert.match(x,/^[0-9]+度$/);
    const n=parseInt(x,10);
    return p.includes('大きく')?n>90&&n<180:n<90;
   });
   assert.deepEqual(Array.from(matches),[c],p);solved++;continue;
  }
  const answer=solve(k,p);
  if(answer===undefined){
   if(!['protractor993','drawAngle994'].includes(k)){assert.equal(c,reference[k]?.[p],p);reviewed++}
   continue;
  }
  solved++;
  if(typeof answer==='number'?!(Math.abs(value(c)-answer)<1e-8):answer!==c)errors.push({k,p,c,answer});
 }
}
console.log({solved,negative,errors:errors.slice(0,12)});
assert.equal(errors.length,0);
assert.equal(solved,1120);assert.equal(reviewed,460);console.log('PASS 460 reviewed answers');

// Run the assessment screen against an in-memory element tree, without a browser.
class El{
 constructor(tag){Object.assign(this,{tag,children:[],style:{},dataset:{},attrs:{}})}
 setAttribute(k,v){this.attrs[k]=v}
 append(...nodes){for(const n of nodes){if(n.parent)n.parent.children.splice(n.parent.children.indexOf(n),1);this.children.push(n);n.parent=this}}
 replaceChildren(...nodes){this.children=[];this.append(...nodes)}
 get nextSibling(){return this.parent.children[this.parent.children.indexOf(this)+1]}
 get isConnected(){return this.tag==='app'||this.parent?.isConnected}
 querySelectorAll(sel){return this.children.flatMap(n=>[...(sel.split(',').some(s=>s===n.tag||s==='.'+n.className)?[n]:[]),...n.querySelectorAll(sel)])}
 querySelector(sel){return this.querySelectorAll(sel)[0]}
 focus(){} scrollIntoView(){} addEventListener(){}
}
function sessionTest(k,challenge){
 const app=new El('app'),find=x=>app.querySelector('.'+x);
 let saved=null,attempts=0;
 const ctx={app,window:{},s:{},elapsed(){},gradeMenu45(){},next(){},session:null,
 document:{createElement:t=>new El(t),createElementNS:(_,t)=>new El(t)},
 HMCourse995:{keys:()=>[k],metrics:()=>({state:'ready'})},units:{[k]:[k,k]},
 studyLimitReached709:()=>false,setInterval(){},clearInterval(){},day:()=>1,
 save(){if(!attempts++)return false;saved=JSON.stringify(ctx.s);return true}};
 vm.runInNewContext(source,ctx);
 const api=ctx.window.HMAssessment998;
 let returned;
 assert.ok(api.open('4','math',k,challenge,null,true));
 for(let i=0;i<5;i++){
  const svg=app.querySelector('svg'),prompt=find('assessmentQuestion1022').textContent;
  const rays=svg.querySelectorAll('line').map(e=>e.attrs).filter(a=>a.x1===160&&a.y1===155&&a.stroke!=='#555');
  const degrees=r=>Math.round(Math.atan2(r.y1-r.y2,r.x2-r.x1)*180/Math.PI);
  let answer;
  if(k==='protractor993'){
   assert.equal(rays.length,1);answer=String(degrees(rays[0]));
  }else{
   const target=Number(prompt.match(/\d+/)[0]);
   const matches=rays.filter(r=>degrees(r)===target);
   assert.equal(matches.length,1);
   const labels=svg.querySelectorAll('text').filter(e=>['赤','青','緑'].includes(e.textContent));
   assert.equal(labels.length,3);
   answer=labels.find(e=>e.attrs.fill===matches[0].stroke).textContent;
   for(const l of labels)for(const r of labels)if(l!==r)
    assert.ok(Math.hypot(l.attrs.x-r.attrs.x,l.attrs.y-r.attrs.y)>=14,'color labels too close: '+prompt);
  }
  const button=find('lessonChoices996').children.find(b=>b.textContent===answer);
  assert.ok(button,prompt);button.onclick();button.onclick();
  if(challenge)find('assessmentNext1205').onclick();
 }
 assert.equal(ctx.s.assessment998,undefined);
 const retry=find('assessmentRetry1205');retry.onclick();retry.onclick();
 assert.equal(attempts,2);
 ctx.HMStudy1425={album:(grade,key)=>{returned=[grade,key]}};
 const back=find('assessmentReturn1205');
 assert.match(back.textContent,/ずかん/);back.onclick();assert.deepEqual(returned,['4',k]);
 ctx.s=JSON.parse(saved);
 assert.equal(ctx.s.assessment998.length,1);
 assert.equal(api.certified(k),!challenge);
 const record=ctx.s.assessment998[0];
 assert.equal(challenge?record.challengeCorrect:record.correct,5);
}
for(const k of ['protractor993','drawAngle994'])for(const challenge of [true,false])sessionTest(k,challenge);
console.log('PASS 20 SVG answers, label spacing, failed saves, retry, reload and certification');
assert.equal(negative.length,0);
for(const challenge of [true,false]){
 const app=new El('app'),find=x=>app.querySelector('.'+x);
 const ctx={app,window:{},s:{},elapsed(){},gradeMenu45(){},next(){},session:null,
 document:{createElement:t=>new El(t)},HMCourse995:{keys:()=>['ratio45'],metrics:()=>({state:'ready'})},
 units:{ratio45:['','比']},studyLimitReached709:()=>false,setInterval(){},clearInterval(){},day:()=>1,save:()=>true};
 vm.runInNewContext(source,ctx);
 assert(ctx.window.HMAssessment998.open('6','math','ratio45',challenge));
 const expected=[];
 for(let i=0;i<5;i++){
  const prompt=find('assessmentQuestion1022').textContent;
  const [a,b]=prompt.match(/\d+/g).map(Number),d=gcd(a,b);
  const rule=a+' ÷ '+d+' = '+a/d+'、'+b+' ÷ '+d+' = '+b/d+'。';
  assert(!find('ratioGuide1384'));
  const buttons=find('lessonChoices996').children;
  const answer=i===0?a/d+' : '+b/d:a+' : '+b;
  buttons.find(x=>x.textContent===answer).onclick();
  if(i)expected.push(rule);
  if(challenge){
   assert.equal(find('assessmentFeedback1205').textContent.includes(rule),i>0);
   find('assessmentNext1205').onclick();
  }
 }
 if(!challenge){
  const guides=app.querySelectorAll('.ratioGuide1384');
  assert.equal(guides.length,4);
  guides.forEach((g,i)=>assert(g.textContent.includes(expected[i])));
 }
 const row=ctx.s.assessment998[0];
 assert.equal(challenge?row.challengeCorrect:row.correct,1);
}
console.log('PASS ratio feedback, delayed review and scoring');
// Exercise all time questions through the same controls that a learner sees.
for(const k of ['clock46','elapsed93','time44','time980'])for(const challenge of [true,false]){
 const app=new El('app'),find=x=>app.querySelector('.'+x);
 const ctx={app,window:{},s:{},elapsed(){},gradeMenu45(){},next(){},session:null,
  document:{createElement:t=>new El(t)},HMCourse995:{keys:()=>[k],metrics:()=>({state:'ready'})},
  units:{[k]:['','時間']},studyLimitReached709:()=>false,setInterval(){},clearInterval(){},day:()=>1,save:()=>true};
 vm.runInNewContext(source,ctx);
 assert(ctx.window.HMAssessment998.open('2','math',k,challenge));
 const solutions=[];
 for(let i=0;i<5;i++){
  const prompt=find('assessmentQuestion1022').textContent,answer=solve(k,prompt);
  const unit=prompt.includes('何時間')?'時間':'分';
  const end='= '+answer+unit;
  assert(!find('timeGuide1398'));
  assert(!find('assessmentFeedback1205').textContent.includes(end));
  const wrong=find('lessonChoices996').children.find(b=>Number(b.textContent)!==answer);
  wrong.onclick();wrong.onclick();
  solutions.push(end);
  if(challenge){
   const feedback=find('assessmentFeedback1205').textContent;
   assert(feedback.includes(end),prompt+' → '+feedback);
   if(k==='elapsed93')assert(feedback.includes('10時まで'));
   find('assessmentNext1205').onclick();
  }else if(i<4)assert(!find('timeGuide1398'));
 }
 if(!challenge){
  const guides=app.querySelectorAll('.timeGuide1398');
  assert.equal(guides.length,5);
  guides.forEach((g,i)=>assert(g.textContent.includes(solutions[i]),g.textContent));
 }
 const row=ctx.s.assessment998[0];
 assert.equal(challenge?row.challengeCorrect:row.correct,0);
}
console.log('PASS 40 time questions: worked answers, delayed review, duplicate taps and scoring');
// Check both directions, unit labels and delayed explanations through the answer buttons.
for(const [k,g] of Object.entries({length44:'2',volume44:'2',weight46:'3',length980:'3',areaunit980:'4'}))for(const challenge of [true,false]){
 const app=new El('app'),find=x=>app.querySelector('.'+x);
 const ctx={app,window:{},s:{},elapsed(){},gradeMenu45(){},next(){},session:null,
  document:{createElement:t=>new El(t)},HMCourse995:{keys:()=>[k],metrics:()=>({state:'ready'})},
  units:{[k]:['','単位']},studyLimitReached709:()=>false,setInterval(){},clearInterval(){},day:()=>1,save:()=>true};
 vm.runInNewContext(source,ctx);
 assert(ctx.window.HMAssessment998.open(g,'math',k,challenge));
 const expected=[];
 for(let i=0;i<5;i++){
  const p=find('assessmentQuestion1022').textContent,answer=solve(k,p);
  const target=p.match(/何(.+)？/)[1],end='= '+answer+target+'。';
  const op=k==='length980'?' ＋ ':/^(cm|L|kg)$/.test(target)?' ÷ ':' × ';
  const factor=k==='areaunit980'?'100 × 100':k==='length980'||k==='weight46'?'1000':'10';
  expected.push(text=>{
   assert(text.includes(end)&&text.includes(op),p+' → '+text);
   assert(text.includes(k==='areaunit980'?'100cm × 100cm':factor),text);
  });
  assert(!find('unitGuide1401'));assert(!find('assessmentFeedback1205').textContent.includes(end));
  const wrong=find('lessonChoices996').children.find(b=>Number(b.textContent)!==answer);
  wrong.onclick();wrong.onclick();
  if(challenge){expected[i](find('assessmentFeedback1205').textContent);find('assessmentNext1205').onclick()}
  else if(i<4)assert(!find('unitGuide1401'));
 }
 if(!challenge){
  const guides=app.querySelectorAll('.unitGuide1401');assert.equal(guides.length,5);
  guides.forEach((el,i)=>expected[i](el.textContent));
 }
 const row=ctx.s.assessment998[0];assert.equal(challenge?row.challengeCorrect:row.correct,0);
}
console.log('PASS 50 unit conversions: worked answers, delayed review, duplicate taps and scoring');
// Read the angle from the two rendered SVG endpoints, independently of the key.
{
 const ctx={window:{},units:{},grades45:{4:[],6:[]},renderQ(){},question(){},
  make:(t,c,opts,v,hint)=>({t,c,opts:[c,...opts],v,hint})};
 vm.createContext(ctx);
 for(const n of [993,994])vm.runInContext(fs.readFileSync('engine/dev'+n+'.js','utf8'),ctx);
 for(let n=1;n<=17;n++)for(const left of [0,1]){
  ctx.r=min=>min===0?left:n;
  const q=ctx.question('protractor993');
  const points=q.v.match(/M([\d.]+) ([\d.]+)L160 145L([\d.]+) ([\d.]+)/).slice(1).map(Number);
  const [x,y,u,v]=points;
  const angle=Math.acos(((x-160)*(u-160)+(y-145)*(v-145))/14400)*180/Math.PI;
  assert.equal(Math.round(angle),q.c);
  assert.equal(x<160,!!left);
  assert.equal(new Set(q.opts.slice(0,3)).size,3);
  assert(q.v.indexOf('stroke="#a73c78"')<q.v.indexOf('<text'));
 }
 for(let n=2;n<=16;n++){
  ctx.r=()=>n;
  const q=ctx.question('drawAngle994');
  assert.equal(q.c,n*10);
  assert.match(q.v,/step="5"/);
  const ticks=[...q.v.matchAll(/<path d="M([\d.]+) ([\d.]+)L[^"]+" stroke="#795e8d"/g)];
  assert.equal(ticks.length,37);
  ticks.forEach(([,x,y],i)=>assert.equal(Math.round(Math.atan2(145-y,x-160)*180/Math.PI)+0,i*5));
  assert.deepEqual([...q.v.matchAll(/>(\d+)<\/text>/g)].map(m=>+m[1]),[0,30,60,90,120,150,180]);
 }
}
console.log('PASS 34 reading diagrams and 15 angle slider targets');
function temporaryTest(score,reason){
 const app=new El('app'),find=x=>app.querySelector('.'+x);
 let maps=0,limits=0,expired=false,writes=0;
 const ctx={app,window:{},s:{},elapsed:()=>0,gradeMenu45(){maps++},next(){},session:null,
 document:{createElement:t=>new El(t),createElementNS:(_,t)=>new El(t)},
 HMCourse995:{keys:()=>['compare'],metrics:()=>({state:'ready'})},units:{compare:['','数']},
 studyLimitReached709:()=>expired,studyLimitScreen709(){limits++},setInterval(){},clearInterval(){},day:()=>1,
 save(){writes++;throw Error('quota')}};
 vm.runInNewContext(source,ctx);
 const api=ctx.window.HMAssessment998;
 assert(api.open('1','math','compare'));
 if(reason==='complete'){
  for(let i=0;i<5;i++){
   const p=find('assessmentQuestion1022').textContent;
   const right=String(solve('compare',p));
   find('lessonChoices996').children.find(b=>(b.textContent===right)===(i<score)).onclick();
  }
 }else{
  expired=reason==='limit';find('assessmentAbort1205').onclick();
 }
 const temp=find('assessmentTemporary1315'),retry=find('assessmentRetry1205');
 assert.equal(temp.hidden,false);temp.onclick();assert.equal(maps+limits,0);
 retry.onclick();temp.onclick();assert.equal(maps+limits,0);assert.equal(ctx.s.assessment998,undefined);
 const owner=ctx.s;ctx.s={};temp.onclick();assert.equal(ctx.s.assessment998,undefined);ctx.s=owner;
 temp.onclick();temp.onclick();retry.onclick();
 assert.equal(writes,2);assert.equal(ctx.s.assessment998.length,1);
 assert.equal(api.certified('compare'),score>=4);
 assert.equal(ctx.elapsed(),ctx.s.assessment998[0].seconds);assert(ctx.elapsed()>0);
 assert.equal(maps+limits,1);assert.equal(limits,Number(expired));
}
for(const score of [3,4])temporaryTest(score,'complete');
for(const reason of ['abort','limit'])temporaryTest(0,reason);
console.log('PASS persistent write failure, confirmation, profile, time limit and 3/5 vs 4/5');
// Exercise the real page lifecycle listeners, answer logging and per-day limit.
{
 const read=n=>fs.readFileSync('engine/'+n+'.js','utf8');
 const p0=read('part-00'),p1=read('part-01');
 const lifecycle=p1.slice(p1.indexOf('globalThis.studyNow1403='),p1.indexOf('function home()'));
 function fixture(){
  const handlers={},timers=[],app=new El('app');
  let now=1000000,stored,limits=0;
  function on(k,fn){handlers[k]=fn}
  const media={matches:true,addEventListener:on};
  const ctx=vm.createContext({app,matchMedia:()=>media,window:{addEventListener:on},document:{hidden:false,addEventListener:on,createElement:t=>new El(t)},
   Date:{now:()=>now},s:{logs:[],units:{},stars:0,xp:0,due:{},limit:1},session:null,
   setInterval(fn){timers.push(fn)},clearInterval(){},today:()=>1,day:()=>1,
   save(){stored=JSON.stringify(ctx.s);return true},studyLimitScreen709(){limits++},
   $:()=>({}),gradeMenu45(){},next(){},missionKey:()=>'',practiceKey430:()=>'',renderQ(){},
   question:()=>({opts:[2,3],c:2}),HMCourse995:{keys:()=>['compare'],metrics:()=>({state:'ready'})},units:{compare:['','数']}});
  const run=s=>vm.runInContext(s,ctx);
  for(const name of ['elapsed','studyLimitMode709','studyLimitReached709','v2_start','v2_next'])
   run(p0.split('\n').find(l=>l.startsWith('function '+name+'(')));
  run('const baseNext=v2_next;');
  for(const name of ['answer','finishPartial','next'])run(p1.split('\n').find(l=>l.startsWith('function '+name+'(')));
  run(lifecycle);
  return {ctx,run,app,handlers,rotate(wide){media.matches=wide;handlers.change()},limits:()=>limits,read:()=>JSON.parse(stored),
   advance(ms){now+=ms;timers.forEach(fn=>fn())},
   hidden(value){ctx.document.hidden=value;handlers.visibilitychange()}};
 }
 const f=fixture(),c=f.ctx;
 c.v2_start('add');c.session.count610=1;const original=c.session;
 f.advance(4000);f.rotate(false);f.advance(120000);f.hidden(true);f.advance(120000);f.handlers.pagehide({persisted:true});
 f.advance(60000);f.handlers.pageshow();f.hidden(false);f.advance(90000);f.rotate(true);f.advance(3000);
 assert.equal(c.session,original);assert.equal(f.limits(),0);assert.equal(c.elapsed(),0);
 c.answer(0);c.answer(0);assert.equal(f.read().logs[0].seconds,7);
 f.handlers.pagehide({persisted:true});f.advance(120000);f.handlers.pageshow();f.advance(2000);
 c.next();c.next();assert.equal(c.elapsed(),9);assert.equal(f.read().stars,1);assert.equal(f.read().xp,1);
 c.v2_start('add');f.advance(3000);f.hidden(true);f.advance(60000);f.handlers.pagehide({persisted:false});
 assert.equal(c.session,null);assert.equal(f.read().logs.at(-1).seconds,3);
 const g=fixture();g.ctx.v2_start('add');g.advance(59000);g.hidden(true);g.advance(180000);g.hidden(false);
 assert.equal(g.limits(),0);g.advance(1000);assert.equal(g.limits(),1);assert.equal(g.ctx.elapsed(),60);
 for(const challenge of [true,false]){
  const h=fixture();h.run(source);
  const find=x=>h.app.querySelector('.'+x);
  assert(h.ctx.window.HMAssessment998.open('1','math','compare',challenge));
  h.advance(5000);h.hidden(true);h.rotate(false);h.advance(90000);h.hidden(false);h.advance(75000);h.rotate(true);h.advance(4000);
  for(let i=0;i<5;i++){
   const right=String(solve('compare',find('assessmentQuestion1022').textContent));
   find('lessonChoices996').children.find(b=>b.textContent===right).onclick();
   if(challenge)find('assessmentNext1205').onclick();
  }
  const row=h.read().assessment998[0];assert.equal(row.seconds,9);
  assert.equal(challenge?row.challengeCorrect:row.correct,5);
 }
 const mission=fixture(),p={};
 mission.run(read('ui298').split('\n').find(l=>l.startsWith('function missionTick488(')));
 mission.app.querySelector=()=>true;
 mission.ctx.missionTick488(p);mission.advance(2000);mission.rotate(false);
 mission.advance(180000);mission.ctx.missionTick488(p);assert.equal(p.elapsed488,2000);
 mission.rotate(true);mission.advance(3000);mission.ctx.missionTick488(p);assert.equal(p.elapsed488,5000);
 console.log('PASS rotation pauses practice, mission, test and challenge timers');
 console.log('PASS background time, history restore, single reward, exit logs, daily limit and both assessment modes');
}
