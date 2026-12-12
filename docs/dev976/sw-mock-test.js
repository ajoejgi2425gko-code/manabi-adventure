const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const D=process.argv[2],scope='https://hm.invalid/game/',old='manabi-network-first-dev975:'+scope,other='manabi-network-first-dev999:https://hm.invalid/else/';
let removed=[],skips=0,fail=true;const listeners={},prior={match:async()=>undefined},current={addAll:async()=>{if(fail)throw Error('simulated offline')},put:async()=>{}};
const ctx=vm.createContext({URL,Request,Response,Uint8Array,crypto:crypto.webcrypto,console,fetch:async()=>{throw Error('offline')},self:{registration:{scope},addEventListener:(n,f)=>listeners[n]=f,skipWaiting:async()=>{skips++},clients:{claim:async()=>{}}},caches:{keys:async()=>[old,other],open:async k=>k===old?prior:current,delete:async k=>{removed.push(k);return true}}});
vm.runInContext(fs.readFileSync(D+'/sw.js','utf8'),ctx);
(async()=>{assert.equal(vm.runInContext('priorReleaseCache(["manabi-network-first-dev975:"+scope,"manabi-network-first-dev999:https://hm.invalid/else/"])',ctx),old);
let rejected=false;try{await vm.runInContext('installRelease()',ctx)}catch(e){rejected=true}assert(rejected);assert.deepEqual(removed,['manabi-network-first-dev976:'+scope]);assert.equal(skips,0);
const b='test';const hash=crypto.createHash('sha256').update(b).digest('hex');ctx.res=new Response(b);ctx.hash=hash;assert(await vm.runInContext('matchesAsset(res,hash)',ctx));assert(!(await vm.runInContext('matchesAsset(res,"0".repeat(64))',ctx)));console.log('PASS scope / failed installation retains old release / digest valid / digest mismatch');
})().catch(e=>{console.error(e);process.exit(1)});
