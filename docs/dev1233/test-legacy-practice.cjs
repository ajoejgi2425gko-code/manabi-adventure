const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict');
const [root,base]=process.argv.slice(2);
const read=(dir,f)=>fs.readFileSync(path.join(dir,'engine',f),'utf8');
const one=(s,prefix)=>{const l=s.split('\n').find(l=>l.startsWith(prefix));assert(l,prefix);return l};
function load(dir){
 const ctx=vm.createContext({});ctx.window=ctx;
 vm.runInContext(`let seed=1;Math.random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 const restart=n=>{seed=n};const units={},grades45={1:[],2:[],3:[],4:[],5:[],6:[]};
 let session=null,__level=0;const validLevel=()=>__level,HMStudy507={keys:[]};
 let question=k=>({fallback:k}),learningPortrait292=()=>null;`,ctx);
 const part=read(dir,'part-00.js'),p20=read(dir,'part-20.js');
 vm.runInContext(part.match(/const r=\(a,b\)=>.*?return a\};/)[0]+'\n'+one(part,'function make('),ctx);
 const parts=['function math43','const base43=question','const base44=question','const base45=question','function gcd46','function fraction46'].map(x=>one(p20,x));
 parts.push(p20.slice(p20.indexOf('function spec46('),p20.indexOf('const base46=question')));
 for(const x of ['const base46=question','const qBase79=question','const qBase93=question'])parts.push(one(p20,x));
 vm.runInContext(parts.join('\n'),ctx);
 vm.runInContext(read(dir,'study693.js'),ctx);
 vm.runInContext(one(read(dir,'dev691.js'),'const questionBase=question;'),ctx);
 for(const f of ['dev842.js','dev899.js','dev980.js'])vm.runInContext(read(dir,f),ctx);
 const get=vm.runInContext('(k,n,g,l)=>{restart(n);session=g?{free507:true,studyGrade691:g}:null;__level=l;return JSON.stringify(question(k))}',ctx);
 return {get:(...args)=>JSON.parse(get(...args)),ctx};
}
const before=load(base),after=load(root);
const keys=JSON.parse(vm.runInContext('JSON.stringify(HMDev980.legacyKeys1233)',after.ctx));assert.equal(keys.length,37);
const near=(a,b)=>Math.abs(a-b)<1e-8;
function solve(k,q){
 let n=(q.t.match(/\d+(?:\.\d+)?/g)||[]).map(Number),[a,b,c,d,e,f]=n;
 switch(k){
 case 'add43':case 'carry43':case 'add344':case 'dec46':return a+b;
 case 'sub43':case 'borrow43':case 'sub344':return a-b;
 case 'word44':return a*c;
 case 'mul44':case 'area45':case 'mul46':case 'decmul46':case 'decprod46':case 'prop46':return a*b;
 case 'div45':case 'div46':case 'decdiv46':case 'unit46':case 'speed46':return k==='unit46'?b/a:a/b;
 case 'length44':return a*10+b;
 case 'time44':return a*60+b;
 case 'volume44':return a*(q.t.includes('何mL')?100:10);
 case 'angle45':return 90-a;
 case 'avg45':return (a+b+c)/3;
 case 'volume45':return a*b*c;
 case 'circle45':return a*a*3.14;
 case 'place46':return a*100+b*10+c;
 case 'weight46':return a*1000+b;
 case 'big46':return a*10000+b;
 case 'perim46':return 2*(a+b);
 case 'percent46':return a*100/b;
 case 'tri46':return a*b/2;
 case 'cyl46':return a*a*b*3.14;
 case 'num79':return a*b+c*d+e*f;
 case 'half79':return a/b;
 case 'table79':return a+b+c;
 case 'elapsed93':return (c-a)*60+d-b;
 default:throw Error(k);
 }
}
let total=0,shortBefore=0,normal=0,free=0;
const results=[];
function check(k,g,l,count){
 const oldRank=[0,0,0],rank=[0,0,0];let shorts=0;
 for(let i=0;i<count;i++){
  const seed=(Math.imul(i+17,2654435761)>>>0);
  const a=before.get(k,seed,g,l),b=after.get(k,seed,g,l);
  const {opts,...prev}=a,{opts:next,...actual}=b;
  assert.deepEqual(actual,prev,JSON.stringify({k,g,l}));
  const expected=solve(k,b);
  assert(near(b.c,expected),JSON.stringify({k,g,l,b,expected}));
  assert.equal(next.length,3,JSON.stringify({k,b}));
  assert.equal(new Set(next.map(x=>x.toFixed(8))).size,3,k);
  assert(next.every(x=>Number.isFinite(x)&&x>=0),k);
  assert.equal(next.filter(x=>near(x,expected)).length,1,k);
  if(opts.length<3){shorts++;shortBefore++}
  oldRank[opts.filter(x=>x<a.c).length]++;rank[next.filter(x=>x<b.c).length]++;
  total++;if(g)free++;else normal++;
 }
 assert(rank.every(x=>x>0),JSON.stringify({k,g,l,rank}));
 results.push({k,g,l,count,oldRank,rank,shorts});
}
for(const k of keys)check(k,null,0,1000);
const groups=JSON.parse(vm.runInContext('JSON.stringify(HMStudy693.groups)',after.ctx));
for(const [g,ks] of Object.entries(groups))for(const k of ks)if(keys.includes(k))for(let l=0;l<3;l++)check(k,g,l,600);
for(const f of ['game','gamePractice','v']){
 const obj={t:'x',c:4,opts:[4,5]};obj[f]=f==='v'?'<div onclick="x()">special</div>':true;
 after.ctx.mock=obj;
 assert.equal(vm.runInContext('HMDev980.improveLegacy1233("area45",mock)===mock',after.ctx),true);
}
assert.deepEqual(after.get('other',1,null,0),{fallback:'other'});
const unchanged=['frac45','ratio45','clock46','rem46','fracsub46','unlike46','fm46','fd46','shape79','right93','fraction93'];
for(const k of unchanged)for(let i=0;i<30;i++)assert.deepEqual(after.get(k,i,null,0),before.get(k,i,null,0));
console.log('normal '+normal+' / free-study '+free+' / total '+total+' independent calculations: PASS');
console.log('baseline generated '+shortBefore+' questions with fewer than 3 choices; now 0');
console.log('all 37 units and 3 difficulty levels for supported numeric free-study: varied answer magnitude rank, three unique choices; all non-option fields unchanged');
console.log('special activities, fallback and 11 excluded units preserved');
for(const r of results)console.log(r.k,r.g?('grade '+r.g+' L'+r.l):'normal',r.oldRank.join('/'),'->',r.rank.join('/'),'short before',r.shorts);
