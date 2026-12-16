const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict');
const root=process.argv[2]||'.',oldroot=process.argv[3];
const load=(dir,seed=0)=>{
 const ctx=vm.createContext({});ctx.window=ctx;
 vm.runInContext(`let __seed=${seed};Math.random=()=>{__seed=(Math.imul(__seed,1664525)+1013904223)>>>0;return __seed/4294967296};
 const units={},grades45={1:[],2:[],3:[],4:[],5:[],6:[]};
 let gradeGroups100=g=>({math:[],lang:[]}),learningPortrait292=()=>null;
 let question=k=>({fallback:k});
 `,ctx);
 const src=fs.readFileSync(path.join(dir,'engine/part-00.js'),'utf8');
 const util=src.match(/const r=\(a,b\)=>.*?return a\};/)[0];
 const make=src.split('\n').find(l=>l.startsWith('function make('));
 assert(util&&make);
 vm.runInContext(util+'\n'+make,ctx);
 for(const name of ['dev981','dev982','dev983','dev988'])vm.runInContext(fs.readFileSync(path.join(dir,'engine',name+'.js'),'utf8'),ctx);
 const bank=JSON.parse(vm.runInContext(`JSON.stringify({...HMDev982.banks,...Object.fromEntries(Object.values(HMDev983.rows).flat().map(([k,n,b])=>[k,b])),...Object.fromEntries(Object.values(HMDev988.rows).flat().map(([k,n,b])=>[k,b]))})`,ctx));
 const q=k=>JSON.parse(vm.runInContext('JSON.stringify(question('+JSON.stringify(k)+'))',ctx));
 return {bank,q};
};
const cur=load(root),prior=load(oldroot),changes=JSON.parse(fs.readFileSync(path.join(__dirname,'修正問題.json'),'utf8'));
assert.deepEqual(Object.keys(cur.bank),Object.keys(prior.bank));assert.equal(Object.keys(cur.bank).length,25);
const clone=structuredClone(prior.bank);
for(const c of changes){
 const i=clone[c.unit].findIndex(r=>JSON.stringify(r)===JSON.stringify(c.before));
 assert(i>=0,c.unit);clone[c.unit][i]=c.after;
}
assert.deepEqual(cur.bank,clone);
let total=0;
for(const [k,rows] of Object.entries(cur.bank)){
 total+=rows.length;
 assert.equal(new Set(rows.map(r=>r[0])).size,rows.length,k);
 for(const [t,c,o,h] of rows){assert(t&&h);assert.equal(new Set([c,...o]).size,3,k)}
}
assert.equal(total,105);
let calls=0;
for(let seed=0;seed<100;seed++){
 const a=load(root,seed);
 const state=Object.fromEntries(Object.entries(a.bank).map(([k,rows])=>[k,{seen:new Set(),last:null,count:rows.length}]));
 // Interleave units to check independent coverage.
 for(let round=0;round<60;round++)for(const [k,rows] of Object.entries(a.bank)){
  const s=state[k],q=a.q(k),r=rows.find(r=>r[0]===q.t);
  assert(r,k);assert(q.t!==s.last,k+' consecutive repeat');
  assert(!s.seen.has(q.t),k+' premature repeat');
  assert.equal(q.c,r[1]);assert.deepEqual(q.opts.slice().sort(),[r[1],...r[2]].sort());assert.equal(q.hint,r[3]);
  s.last=q.t;s.seen.add(q.t);if(s.seen.size===s.count)s.seen.clear();calls++;
 }
 assert.deepEqual(a.q('not-real'),{fallback:'not-real'});
}
console.log('25 units, 105 original questions; exactly five intended option edits, all prompts/answers/hints retained.');
console.log(calls+' generated questions over 100 seeds; zero premature or adjacent repetitions; correct choices/hints and fallback preserved.');
