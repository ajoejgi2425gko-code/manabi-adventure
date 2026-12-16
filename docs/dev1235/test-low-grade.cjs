const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict');
const root=process.argv[2]||'game';
const read=f=>fs.readFileSync(path.join(root,'engine',f),'utf8');
const one=(s,p)=>{const l=s.split('\n').find(l=>l.startsWith(p));assert(l,p);return l};
const ctx=vm.createContext({});ctx.window=ctx;
vm.runInContext(`let seed=0; Math.random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};const restart=n=>{seed=n};const units={},grades45={1:[],2:[],3:[],4:[],5:[],6:[]};let question=k=>({fallback:k}),learningPortrait292=()=>null;`,ctx);
const p0=read('part-00.js'),p3=read('part-03.js'),p17=read('part-17.js');
vm.runInContext(p0.match(/const r=\(a,b\)=>.*?return a\};/)[0]+'\n'+one(p0,'function make(')+'\n'+one(p0,'function practiceKey430('),ctx);
vm.runInContext(one(read('part-01.js'),'function clockArt(')+'\n'+one(p3,'function clockLabel(')+'\n'+p3.slice(p3.indexOf('function curriculumQuestion'),p3.indexOf('const beforeCurriculumHome')),ctx);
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
 case 8:case 16:{const [h,m]=parseTime(q.c);assert(h>=1&&h<=12&&m>=0&&m<60);if(k===8)assert([0,30].includes(m));const xy=[...q.v.matchAll(/<path d="M100 100 L([^ ]+) ([^"]+)"/g)].map(m=>m.slice(1).map(Number));assert.equal(xy.length,2);const turn=([x,y])=>(Math.atan2(x-100,100-y)/(2*Math.PI)+1)%1;const rem=(x,y)=>Math.min(Math.abs(x-y),1-Math.abs(x-y));assert(rem(turn(xy[0]),(h%12+m/60)/12)<1e-8);assert(rem(turn(xy[1]),m/60)<1e-8);for(const o of q.opts)parseTime(o);return q.c}
 case 9:{const ops=[...q.t.matchAll(/[＋−]/g)].map(m=>m[0]);return [b,c].reduce((n,x,i)=>ops[i]==='＋'?n+x:n-x,a)}
 case 10:case 15:{const sym=k===10?'🥛':'🟪';const m=q.v.match(/^A：(.+) ／ B：(.+)$/u);assert(m);const x=count(m[1],sym),y=count(m[2],sym);assert(x&&y);assert.equal(q.opts.length,3);return relation(x,y)}
 case 12:{const t=q.v.match(/data-solid842="([^"]+)"/)[1];return {sphere:'ボールのかたち',cube:'はこのかたち',cuboid:'はこのかたち',cylinder:'つつのかたち'}[t]}
 case 17:assert.equal(count(q.v,'🍬'),a+b);return q.t.includes('もらいました')?a+b:a-b;
 case 18:assert(q.v.includes('M30 20 H130 L30 120 Z'));return 'ましかく';
 }}
const numeric=[1,2,3,4,7,9,11,13,14,17],bounds={1:10,2:5,3:10,4:10,7:40,9:22,11:18,13:9,14:120,17:15};
for(let k=1;k<=18;k++){
 const ranks=[0,0,0],answers={},keys=new Set();
 for(let i=0;i<1000;i++){
  const [q,key]=JSON.parse(get('book'+k,Math.imul(i+1,2654435761)>>>0));assert.equal(q.c,solve(k,q),JSON.stringify({k,q}));assert(q.opts.includes(q.c));assert.equal(new Set(q.opts).size,q.opts.length);assert.equal(q.opts.length,k===5?2:3);
  if(numeric.includes(k)){assert(q.opts.every(n=>Number.isInteger(n)&&n>=(k===2?1:0)&&n<=bounds[k]),JSON.stringify({k,q}));ranks[q.opts.filter(x=>x<q.c).length]++}
  answers[q.c]=(answers[q.c]||0)+1;keys.add(key);
 }
 if(numeric.includes(k))assert(ranks.every(n=>n>0),JSON.stringify({k,ranks}));
 if([10,15].includes(k)){assert(Object.keys(answers).length===3);assert(answers['おなじ']>200&&answers['おなじ']<450);assert(keys.size>30)}
 console.log('book'+k,'1000 cases OK',numeric.includes(k)?'rank '+ranks.join('/'):'answers '+Object.keys(answers).length,'distinct practice keys '+keys.size);
}
console.log('18 units / 18000 cases PASS');
