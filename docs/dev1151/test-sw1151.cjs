const vm=require('vm'),fs=require('fs'),assert=require('assert'),crypto=require('crypto');
const root=process.argv[2], code=fs.readFileSync(root+'/sw.js','utf8');
const scope='https://hm.invalid/', events={}, stores=new Map(); let fail=false, skipped=0;
const cacheName='manabi-network-first-dev1151:'+scope;
const oldName='manabi-network-first-dev1150:'+scope;
const pathOf=x=>new URL(typeof x==='string'?x:x.url).pathname.slice(1);
const response=x=>new Response(fs.readFileSync(root+'/'+pathOf(x)));
const caches={keys:async()=>[...stores.keys()],delete:async k=>stores.delete(k),open:async k=>{if(!stores.has(k))stores.set(k,new Map());const m=stores.get(k);const key=x=>typeof x==='string'?x:x.url;return {addAll:async xs=>{for(const x of xs)m.set(key(x),response(x))},match:async x=>m.get(key(x))?.clone(),put:async(x,r)=>{if(fail&&pathOf(x).startsWith('assets/'))throw Error('quota');m.set(key(x),r.clone())}}}};
const ctx=vm.createContext({URL,Request,Response,crypto:crypto.webcrypto,caches,fetch:async x=>response(x),self:{registration:{scope},addEventListener:(k,f)=>events[k]=f,skipWaiting:async()=>skipped++,clients:{claim:async()=>{}}}});
vm.runInContext('Promise.allSettled=undefined;String.prototype.padStart=undefined;',ctx);vm.runInContext(code,ctx);
(async()=>{await caches.open(oldName);assert.equal(vm.runInContext('priorReleaseCache(["'+oldName+'"])',ctx),oldName);assert.equal(vm.runInContext('priorReleaseCache([])',ctx),undefined);fail=true;await assert.rejects(vm.runInContext('installRelease()',ctx));assert(stores.has(oldName));assert(!stores.has(cacheName));assert.equal(skipped,0);fail=false;await vm.runInContext('installRelease()',ctx);assert.equal(skipped,1);assert(stores.has(oldName));let wait;events.activate({waitUntil:p=>wait=p});await wait;assert(!stores.has(oldName));assert(stores.has(cacheName));const paths=vm.runInContext('Object.keys(assetHashes)',ctx);assert.equal(paths.length,3647);let result;events.fetch({request:new Request(scope+paths[0]),respondWith:p=>result=p});assert((await result).ok);const wav=paths.find(p=>p.endsWith('.wav')&&!vm.runInContext('legacyVoicePaths1151',ctx).has(p));assert.equal(stores.get(cacheName).size,vm.runInContext('corePaths.length+871',ctx));assert(!stores.get(cacheName).has(scope+wav));events.fetch({request:new Request(scope+wav),respondWith:p=>result=p});const body=Buffer.from(await (await result).arrayBuffer());assert(body.equals(fs.readFileSync(root+'/'+wav)));assert(stores.get(cacheName).has(scope+wav));
for(const [range,start,end] of [['bytes=0-99',0,99],['bytes=100-',100,body.length-1],['bytes=-20',body.length-20,body.length-1]]){
 events.fetch({request:new Request(scope+wav,{headers:{Range:range}}),respondWith:p=>result=p});const r=await result;assert.equal(r.status,206);assert.equal(r.headers.get('Content-Range'),'bytes '+start+'-'+end+'/'+body.length);assert(Buffer.from(await r.arrayBuffer()).equals(body.subarray(start,end+1)));
}
events.fetch({request:new Request(scope+wav,{headers:{Range:'bytes=999999999-'}}),respondWith:p=>result=p});assert.equal((await result).status,416);
const second=paths.find(p=>p.endsWith('.wav')&&p!==wav&&!vm.runInContext('legacyVoicePaths1151',ctx).has(p));
fail=true;events.fetch({request:new Request(scope+second),respondWith:p=>result=p});assert((await result).ok);assert(!stores.get(cacheName).has(scope+second));fail=false;
console.log('PASS: 3647 registered, 871 mandatory, new WAV lazy cache, 3 ranges, 416, quota rollback/optional cache failure');})().catch(e=>{console.error(e);process.exitCode=1});
