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
const keys=JSON.parse(vm.runInContext('JSON.stringify(HMDev980.structuredKeys1234)',after.ctx));assert.equal(keys.length,8);
const gcd=(a,b)=>{for(let d=Math.min(a,b);d>0;d--)if(a%d===0&&b%d===0)return d;return 1};
function value(k,q,o){
 if(k==='clock46'){const m=o.match(/^(\d+)時(\d+)分$/);assert(m&&+m[2]<60&&+m[1]<=23,o);return +m[1]*60+ +m[2]}
 if(k==='rem46'){const m=o.match(/^(\d+) あまり (\d+)$/);const div=Number(q.t.match(/÷\s*(\d+)/)[1]);assert(m&&+m[2]<div,o);return +m[1]*div+ +m[2]}
 if(k==='ratio45'){const m=o.match(/^(\d+)：([1-9]\d*)$/);assert(m&&+m[1]>0&&gcd(+m[1],+m[2])===1,o);return +m[1]/+m[2]}
 const m=o.match(/^(\d+)(?:\/([1-9]\d*))?$/);assert(m,o);
 if(k!=='frac45'&&m[2])assert.equal(gcd(+m[1],+m[2]),1,o);
 return +m[1]/Number(m[2]||1);
}
function expected(k,q){
 const n=q.t.match(/\d+/g).map(Number),[a,b,c,d]=n;
 if(k==='clock46')return a*60+b+c;
 if(k==='rem46')return a;
 if(k==='ratio45')return a/b;
 if(k==='frac45'||k==='unlike46')return a/b+c/d;
 if(k==='fracsub46')return a/b-c/d;
 if(k==='fm46')return a/b*c/d;
 if(k==='fd46')return (a*d)/(b*c);
 throw Error(k);
}
let total=0,normal=0,free=0,invalidBefore=0;
for(const k of keys){
 const modes=[{g:null,l:0,n:1200}];
 if(k==='frac45'||k==='ratio45')for(let l=0;l<3;l++)modes.push({g:k==='frac45'?'3':'6',l,n:600});
 for(const {g,l,n} of modes){
  const rank=[0,0,0];
  for(let i=0;i<n;i++){
   const seed=(Math.imul(i+17,2654435761)>>>0),a=before.get(k,seed,g,l),b=after.get(k,seed,g,l);
   const {opts,...prev}=a,{opts:next,...actual}=b;assert.deepEqual(actual,prev,k);
   const c=value(k,b,b.c),e=expected(k,b);assert(Math.abs(c-e)<1e-10,k);
   const optsNum=next.map(o=>value(k,b,o));assert.equal(optsNum.length,3,k);assert.equal(new Set(optsNum).size,3,k);
   assert.equal(optsNum.filter(x=>Math.abs(x-e)<1e-10).length,1,k);
   rank[optsNum.filter(x=>x<c).length]++;
   if(k==='rem46'&&opts.some(x=>Number(x.split('あまり')[1])>=Number(a.t.match(/÷\s*(\d+)/)[1])))invalidBefore++;
   total++;if(g)free++;else normal++;
  }
  assert(rank.every(x=>x>0),JSON.stringify({k,g,l,rank}));
  console.log(k,g||'normal',l,rank.join('/'));
 }
}
console.log('Normal '+normal+' / free '+free+' / total '+total+' independent solutions, exactly 3 distinct valid values: PASS');
console.log('Former remainder questions with out-of-range distractor: '+invalidBefore+'; after 0.');
console.log('Non-choice fields identical, all three magnitude ranks represented: PASS');
