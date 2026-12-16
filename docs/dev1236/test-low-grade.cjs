const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict');
const root=process.argv[2]||'game';
const read=f=>fs.readFileSync(path.join(root,'engine',f),'utf8');
const one=(s,p)=>{const l=s.split('\n').find(l=>l.startsWith(p));assert(l,p);return l};
const ctx=vm.createContext({});ctx.window=ctx;
vm.runInContext(`let seed=0; Math.random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};const restart=n=>{seed=n};const units={},grades45={1:[],2:[],3:[],4:[],5:[],6:[]};let question=k=>({fallback:k}),learningPortrait292=()=>null,session=null;const s={stars:0,xp:0},app={innerHTML:''};let saves=0,renders=0;function save(){saves++}function renderQ(){renders++}function studyLimitReached709(){return false}`,ctx);
const p0=read('part-00.js'),p3=read('part-03.js'),p17=read('part-17.js');
vm.runInContext(p0.match(/const r=\(a,b\)=>.*?return a\};/)[0]+'\n'+one(p0,'function make(')+'\n'+one(p0,'function practiceKey430(')+'\n'+one(p0,'function v2_start(')+'\n'+one(p0,'function v2_next('),ctx);
vm.runInContext(one(read('part-01.js'),'function clockArt(')+'\n'+one(p3,'function clockLabel(')+'\n'+one(p3,'const q6=question;')+'\n'+p3.slice(p3.indexOf('function curriculumQuestion'),p3.indexOf('const beforeCurriculumHome')),ctx);
vm.runInContext(p17.split('\n').slice(1,5).join('\n'),ctx);
vm.runInContext(read('part-18.js').split('\n').slice(0,6).join('\n'),ctx);
for(const f of ['curriculum369.js','dev899.js','dev980.js'])vm.runInContext(read(f),ctx);
const get=vm.runInContext('(k,n)=>{restart(n);const q=question(k);return JSON.stringify([q,practiceKey430(q)])}',ctx);
const count=(s,c)=>Array.from(s).filter(x=>x===c).length;
const parseTime=s=>{const m=s.match(/^(\d+)じ(?: はん| (\d+)(?:ふん|ぷん))?$/);assert(m,s);return [+m[1],s.includes('はん')?30:Number(m[2]||0)]};
const relation=(a,b)=>a===b?'おなじ':a>b?'A':'B';
function solve(k,q){
 const ns=(q.t.match(/\d+/g)||[]).map(Number);const [a,b,c]=ns;
 switch(k){
 case 1:return count(q.v,'🌷');
 case 2:{const cells=q.v.split(' '),i=cells.indexOf('⭐');assert.equal(cells.length,5);return q.t.startsWith('みぎ')?5-i:i+1}
 case 3:case 11:return a+b;
 case 4:case 13:return a-b;
 case 5:{const [x,y]=[...q.v.matchAll(/<rect[^>]+width="(\d+)"/g)].map(m=>+m[1]);return relation(x,y)}
 case 6:{const m=q.v.match(/aria-label="りんご (\d+)こ、みかん (\d+)こ、ぶどう (\d+)こ"/);assert(m);const v=m.slice(1).map(Number),names=['りんご','みかん','ぶどう'];if(q.t.includes('どちら'))return v[0]===v[1]?'おなじ':v[0]>v[1]?names[0]:names[1];if(q.t.includes('いちばん'))return names[v.indexOf(q.t.includes('すくない')?Math.min(...v):Math.max(...v))];return v[names.findIndex(n=>q.t.includes(n))]}
 case 7:case 14:return b*10+c;
 case 8:case 16:{const [h,m]=parseTime(q.c);assert(h>=1&&h<=12&&m>=0&&m<60);if(k===8)assert([0,30].includes(m));const xy=[...q.v.matchAll(/<path d="M100 100 L([^ ]+) ([^"]+)"/g)].map(m=>m.slice(1).map(Number));assert.equal(xy.length,2);const turn=([x,y])=>(Math.atan2(x-100,100-y)/(2*Math.PI)+1)%1;const rem=(x,y)=>Math.min(Math.abs(x-y),1-Math.abs(x-y));assert(rem(turn(xy[0]),(h%12+m/60)/12)<1e-8);assert(rem(turn(xy[1]),m/60)<1e-8);const delta=q.opts.filter(o=>o!==q.c).map(o=>{const [x,y]=parseTime(o);assert(x>=1&&x<=12&&y>=0&&y<60);if(k===8)assert([0,30].includes(y));const d=((x%12)*60+y-((h%12)*60+m)+720)%720;return Math.min(d,720-d)}).sort((x,y)=>x-y);assert.equal(delta.length,2);assert.equal(delta[1],60);assert((k===8?[30]:[5,10]).includes(delta[0]));return q.c}
 case 9:{const ops=[...q.t.matchAll(/[＋−]/g)].map(m=>m[0]);return [b,c].reduce((n,x,i)=>ops[i]==='＋'?n+x:n-x,a)}
 case 10:case 15:{const sym=k===10?'🥛':'🟪';const m=q.v.match(/^A：(.+) ／ B：(.+)$/u);assert(m);const x=count(m[1],sym),y=count(m[2],sym);assert(x&&y);assert.equal(q.opts.length,3);return relation(x,y)}
 case 12:{const t=q.v.match(/data-solid842="([^"]+)"/)[1];return {sphere:'ボールのかたち',cube:'はこのかたち',cuboid:'はこのかたち',cylinder:'つつのかたち'}[t]}
 case 17:assert.equal(count(q.v,'🍬'),a+b);return q.t.includes('もらいました')?a+b:a-b;
 case 18:return solveShape(q);
 case 19:return solve(16,q);
 }}
// Independent geometry checks from actual SVG coordinates (not generator metadata).
const d2=(a,b)=>(a[0]-b[0])**2+(a[1]-b[1])**2;
const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
const area=p=>Math.abs(p.reduce((n,a,i)=>n+a[0]*p[(i+1)%p.length][1]-a[1]*p[(i+1)%p.length][0],0))/2;
const eq=(a,b)=>Math.abs(a-b)<1e-8;
function solveShape(q){
 const ps=[...q.v.matchAll(/<polygon points="([^"]+)"/g)].map(m=>m[1].split(' ').map(p=>p.split(',').map(Number)));
 assert.equal(ps.length,3);
 const [a,b,outer]=ps;assert.equal(a.length,3);assert.equal(b.length,3);
 const sides=p=>p.map((x,i)=>d2(x,p[(i+1)%p.length]));
 assert.deepEqual(sides(a).sort((x,y)=>x-y),sides(b).sort((x,y)=>x-y));
 assert(area(a)>0&&eq(area(a)+area(b),area(outer)));
 const seam=q.v.match(/<line x1="([^"]+)" y1="([^"]+)" x2="([^"]+)" y2="([^"]+)"/).slice(1).map(Number);
 const u=seam.slice(0,2),v=seam.slice(2),same=(x,y)=>d2(x,y)===0;
 for(const p of [a,b])assert(p.some(x=>same(x,u))&&p.some(x=>same(x,v)));
 const outside=p=>p.find(x=>!same(x,u)&&!same(x,v));
 assert(cross(u,v,outside(a))*cross(u,v,outside(b))<0);
 assert(ps.flat().every(([x,y])=>x>0&&x<200&&y>0&&y<160));
 if(outer.length===3)return 'さんかく';
 assert.equal(outer.length,4);
 for(let i=0;i<4;i++){const [x,y,z]=[outer[i],outer[(i+1)%4],outer[(i+2)%4]];assert(eq((x[0]-y[0])*(z[0]-y[0])+(x[1]-y[1])*(z[1]-y[1]),0))}
 const lens=sides(outer);assert(eq(lens[0],lens[2])&&eq(lens[1],lens[3]));return eq(lens[0],lens[1])?'ましかく':'ながしかく';
}
const numeric=[1,2,3,4,7,9,11,13,14,17],bounds={1:10,2:5,3:10,4:10,7:40,9:22,11:18,13:9,14:120,17:15};
for(let k=1;k<=19;k++){
 const ranks=[0,0,0],answers={},keys=new Set();
 for(let i=0;i<1000;i++){
  const [q,key]=JSON.parse(get(k===19?'clockread':'book'+k,Math.imul(i+1,2654435761)>>>0));assert.equal(q.c,solve(k,q),JSON.stringify({k,q}));assert(q.opts.includes(q.c));assert.equal(new Set(q.opts).size,q.opts.length);assert.equal(q.opts.length,k===5?2:3);
  if(numeric.includes(k)){assert(q.opts.every(n=>Number.isInteger(n)&&n>=(k===2?1:0)&&n<=bounds[k]),JSON.stringify({k,q}));ranks[q.opts.filter(x=>x<q.c).length]++}
  answers[q.c]=(answers[q.c]||0)+1;keys.add(key);
 }
 if(numeric.includes(k))assert(ranks.every(n=>n>0),JSON.stringify({k,ranks}));
 if(k===18){assert.equal(keys.size,24);assert.equal(Object.keys(answers).length,3)}
 if([10,15].includes(k)){assert(Object.keys(answers).length===3);assert(answers['おなじ']>200&&answers['おなじ']<450);assert(keys.size>30)}
 console.log('book'+k,'1000 cases OK',numeric.includes(k)?'rank '+ranks.join('/'):'answers '+Object.keys(answers).length,'distinct practice keys '+keys.size);
}
console.log('18 units + clockread / 19000 cases PASS');

const run=vm.runInContext(`(k,n,count)=>{
 restart(n);session=null;s.stars=0;s.xp=0;saves=0;renders=0;v2_start(k);session.count610=count;
 const rows=[];for(let i=0;i<count;i++){const q=session.q;rows.push([q,practiceKey430(q)]);session.locked=true;v2_next()}
 return JSON.stringify({rows,stars:s.stars,xp:s.xp,saves,renders,ended:session===null})
}`,ctx);
let total=0;
for(const k of ['book12','book18'])for(const n of [5,10,20])for(let seed=1;seed<=100;seed++){
 const out=JSON.parse(run(k,Math.imul(seed,2654435761)>>>0,n));assert(out.ended);assert.equal(out.stars,n);assert.equal(out.xp,n);assert.equal(out.saves,1);assert.equal(out.renders,n);
 const keys=out.rows.map(r=>r[1]);for(let i=1;i<keys.length;i++)assert.notEqual(keys[i],keys[i-1]);
 if(k==='book18'){assert.equal(new Set(keys).size,n);for(const [q] of out.rows)assert.equal(q.c,solveShape(q))}
 else {for(let i=0;i<keys.length;i+=4)assert.equal(new Set(keys.slice(i,i+4)).size,Math.min(4,keys.length-i))}
 total+=n;
}
console.log('600 sessions / '+total+' questions, no immediate repetition; book12 balanced cycles, book18 unique diagrams, existing completion reward PASS');
