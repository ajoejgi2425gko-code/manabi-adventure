const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict');
const [root,base]=process.argv.slice(2);
const read=(dir,f)=>fs.readFileSync(path.join(dir,'engine',f),'utf8');
function load(dir){
 const ctx=vm.createContext({});ctx.window=ctx;
 vm.runInContext(`let seed=1;Math.random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 const restart=n=>{seed=n};const units={},grades45={1:[],2:[],3:[],4:[],5:[],6:[]};
 let question=k=>({fallback:k}),learningPortrait292=()=>null;`,ctx);
 const part=read(dir,'part-00.js'), p20=read(dir,'part-20.js');
 vm.runInContext(part.match(/const r=\(a,b\)=>.*?return a\};/)[0]+'\n'+part.split('\n').find(l=>l.startsWith('function make('))+'\n'+p20.split('\n').filter(l=>l.startsWith('function gcd46(')||l.startsWith('function fraction46(')).join('\n'),ctx);
 for(const f of ['dev980.js','dev986.js','dev990.js','dev992.js'])vm.runInContext(read(dir,f),ctx);
 const keys=JSON.parse(vm.runInContext('JSON.stringify([...Object.values(HMDev980.entries).flat(),...HMDev986.keys,...Object.values(HMDev990.rows).flat().map(x=>x[0])])',ctx));
 const get=vm.runInContext('(k,n)=>{restart(n);return JSON.stringify(question(k))}',ctx);
 return {keys,get:(k,n)=>JSON.parse(get(k,n))};
}
const before=load(base),after=load(root);assert.deepEqual(after.keys,before.keys);assert.equal(after.keys.length,37);
const num=x=>typeof x==='string'&&x.includes('/')?Number(x.split('/')[0])/Number(x.split('/')[1]):Number(x);
const near=(a,b)=>Math.abs(a-b)<1e-8;
const gcd=(a,b)=>{for(let d=Math.min(a,b);d>0;d--)if(a%d===0&&b%d===0)return d};
function solve(k,q){
 let n=(q.t.match(/\d+(?:\.\d+)?/g)||[]).map(Number),[a,b,c,d]=n;
 switch(k){
 case 'subdec980':return a-b;
 case 'mul3digit980':case 'mul223986':case 'para980':case 'order6data980':case 'prism986':case 'scale980':return a*b;
 case 'length980':return a*1000+b;
 case 'time980':return a*60+b;
 case 'table980':return a+b;
 case 'big3digit980':return a*b+c*d;
 case 'adddec980':return a+b;
 case 'frac4sub980':case 'frac5sub980':return a/b-c/d;
 case 'round980':return Math.floor((a+50)/100)*100;
 case 'areaunit980':return a*10000;
 case 'angletri980':return 90-b;
 case 'decdiv980':return a/b;
 case 'multiple980':return a*b/gcd(a,b);
 case 'divisor980':return gcd(a,b);
 case 'trap980':return (a+b)*c/2;
 case 'inverse980':return a/b;
 case 'ratio6part980':return a*b/(b+c);
 case 'mean6data980':return [...n].sort((x,y)=>x-y)[1];
 case 'mulrev986':return b/a;
 case 'circle3986':return 2*a;
 case 'areaL986':return a*b-c*d;
 case 'fracmixed986':return a*c+b;
 case 'poly986':return (a-2)*180;
 case 'rhombus986':return a*b/2;
 case 'percentback986':return a*100/b;
 case 'circlelen986':return a*3.14;
 case 'mode986':return n.find(x=>n.filter(y=>y===x).length===2);
 case 'bar990':{
  const vals=[...q.v.matchAll(/<rect x="[^"]+" y="[^"]+" width="32" height="([^"]+)"/g)].map(m=>Number(m[1])/14);
  assert.equal(vals.length,3);return vals[0]+vals[2];
 }
 case 'line990':{
  const vals=[...q.v.matchAll(/<circle cx="[^"]+" cy="([^"]+)"/g)].map(m=>(180-Number(m[1]))/14);
  assert.equal(vals.length,3);
  if(q.t.includes('差'))return Math.abs(vals[0]-vals[2]);
  if(q.t.includes('いちばん'))return Math.max(...vals);
  return vals[1];
 }
 case 'rate990':{const m=q.v.match(/<rect x="[^"]+" y="75" width="([^"]+)" height="55" fill="#9874c4"/);assert(m);return Number(m[1])/2.8}
 case 'frequency990':{let vals=[...q.v.matchAll(/<td[^>]*>(\d+)<\/td>/g)].map(m=>Number(m[1]));assert.equal(vals.length,3);return vals[1]+vals[2]}
 default:throw Error(k);
 }
}
let total=0, baseline=[],result=[];
for(const k of after.keys){
 let oldRanks=[0,0,0],ranks=[0,0,0],unique=new Set();
 for(let i=0;i<1200;i++){
  // Same seed at each call: r() draws operands before additional option randomization.
  const seed=(Math.imul(i+11,2654435761)>>>0),a=before.get(k,seed),b=after.get(k,seed);
  for(const f of ['t','c','v','hint'])assert.deepEqual(a[f],b[f],k+' '+f);
  const opts=b.opts.map(num),answer=num(b.c),expected=solve(k,b);
  assert(near(answer,expected),JSON.stringify({k,b,expected}));
  assert(opts.every(n=>Number.isFinite(n)&&n>=0),k);
  assert(opts.length===3&&new Set(opts.map(x=>x.toFixed(9))).size===3,k);
  assert.equal(opts.filter(x=>near(x,expected)).length,1,k);
  oldRanks[a.opts.map(num).filter(x=>x<num(a.c)).length]++;
  ranks[opts.filter(x=>x<answer).length]++;
  unique.add(b.t+'|'+b.v);total++;
 }
 assert(ranks.filter(x=>x>0).length===3,JSON.stringify({k,ranks}));
 baseline.push({k,rank:oldRanks});result.push({k,rank:ranks,unique:unique.size});
}
assert.deepEqual(after.get('other',9),{fallback:'other'});
console.log('37 units × 1200 seeded questions = '+total+'; independent calculation and exactly 3 nonnegative unique options: PASS');
console.log('Problem, correct answer, hint, graphic and fallback identical for all seeds: PASS');
console.log('Correct numeric rank varies in all 37 units: PASS');
for(let i=0;i<result.length;i++)console.log(result[i].k,baseline[i].rank.join('/'),'->',result[i].rank.join('/'),'unique',result[i].unique);
