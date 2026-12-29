const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const scope='https://game.invalid/dev/',events={},old='manabi-network-first-dev1298:'+scope;
const image='assets/cg-aqua-smile1306.png',bytes=fs.readFileSync(image);
let activated=false,online=true,downloads=0,quota=false;
const data=new Map(),removed=[];
const currentPage=fs.readFileSync('index.html','utf8');
let page=currentPage,cachedPage;
const target={
 async addAll(reqs){assert.deepEqual(Array.from(reqs,r=>r.url),[scope+'index.html'])},
 async put(req,r){
  if(quota&&req.url.endsWith('.wav'))throw Object.assign(Error(),{name:'QuotaExceededError'});
  data.set(req.url,Buffer.from(await r.arrayBuffer()));
 },
 async match(req){if(req===scope+'index.html'&&cachedPage)return new Response(cachedPage);if(req.url===scope+'index.html')return new Response(page);if(data.has(req.url))return new Response(data.get(req.url))},
 async delete(req){data.delete(req.url)}
};
const prior=new Map();
const previous={
 async keys(){return Array.from(prior.keys(),url=>new Request(url))},
 async match(req){if(req.url===scope+image)throw Error('damaged');return prior.get(req.url)?.clone()}
};
const ctx=vm.createContext({Request,Response,URL,crypto:require('node:crypto').webcrypto,
 self:{registration:{scope},addEventListener:(k,v)=>events[k]=v,skipWaiting(){activated=true},clients:{async claim(){}}},
 caches:{async keys(){return [old,old+'other/']},async open(k){return k===old?previous:target},async delete(k){removed.push(k)}},
 async fetch(req){if(req.url===scope+'index.html')return new Response(page);downloads++;assert.equal(req.url,scope+image);if(!online)throw Error('offline');return new Response(bytes)}});
const sw=fs.readFileSync('sw.js','utf8');
const [a,b,c]=vm.runInContext(sw+'\nObject.keys(assetHashes).filter(p=>p.endsWith(".wav")&&!legacyVoicePaths1151.has(p)).slice(0,3)',ctx);
const wav=fs.readFileSync(a);
prior.set(scope+a,new Response(wav));
prior.set(scope+b,new Response('bad'));
prior.set(scope+c,new Response(fs.readFileSync(c),{status:206}));
prior.set(scope+'obsolete.wav',new Response(wav));
prior.set(scope+'other/'+a,new Response(wav));
// Run the actual event handlers with a small subset of the release manifest.
const minimal=sw.replace(/^const assetHashes = .*$/m,'const assetHashes = Object.freeze(subset);')
 .replace(/^const corePaths = .*$/m,'const corePaths = ["index.html"];')
 .replace(/^const legacyVoicePaths1151=.*$/m,'const legacyVoicePaths1151=new Set();');
const subset=Object.fromEntries([image,a,b,c].map(k=>[k,vm.runInContext('assetHashes['+JSON.stringify(k)+']',ctx)]));
vm.runInNewContext(minimal,{...ctx,subset});
function invoke(name,request){
 let task;events[name]({request,waitUntil:p=>task=p,respondWith:p=>task=p});assert(task);return task;
}
(async()=>{
 for(const bad of [currentPage.replace(/(dev|v)\d+(?=<\/title>)/,'v999'),'<title>Not found</title>',currentPage.slice(0,currentPage.indexOf('</title>')+8),currentPage.replace('ハートミネラル','別の作品')]){
  page=bad;await assert.rejects(invoke('install'),/document mismatch/);
  assert(!activated);assert(!removed.includes(old));assert.equal(downloads,0);
 }
 const navigation=new Request(scope+'index.html');
 cachedPage='<title>stale dev1000</title>';
 assert.equal((await invoke('fetch',navigation)).status,503);
 page=currentPage;
 assert.equal(await (await invoke('fetch',navigation)).text(),currentPage);
 cachedPage=currentPage.slice(0,-20);page='<title>wrong</title>';
 assert.equal((await invoke('fetch',navigation)).status,503);
 cachedPage=currentPage;
 assert.equal(await (await invoke('fetch',navigation)).text(),currentPage);
 cachedPage=undefined;page=currentPage;
 online=false;await assert.rejects(invoke('install'));assert(!activated);assert(!removed.includes(old));
 online=true;await invoke('install');assert(activated);assert.equal(downloads,2);
 assert.equal(data.size,2);assert.deepEqual(data.get(scope+a),wav);
 await invoke('activate');assert(removed.includes(old));assert(!removed.includes(old+'other/'));
 const req=new Request(scope+image);data.set(req.url,Buffer.from('broken'));
 online=false;assert.equal((await invoke('fetch',req)).status,503);assert(!data.has(req.url));
 const partial=await invoke('fetch',new Request(scope+a,{headers:{Range:'bytes=0-3'}}));
 assert.equal(partial.status,206);assert.equal(await partial.text(),'RIFF');
 online=true;data.set(req.url,Buffer.from('broken'));
 assert.equal((await invoke('fetch',req)).status,200);assert.deepEqual(data.get(req.url),bytes);
 online=false;assert.equal((await invoke('fetch',req)).status,200);
 online=true;quota=true;data.clear();activated=false;await invoke('install');
 assert(activated);assert.equal(data.size,1);
 // A static host can return an HTML error page with status 200 for missing JS or CSS.
 for(const [path,mime] of [['engine/dev980.js','text/javascript'],['engine/part1309.css','text/css']]){
  const url=scope+path,request=new Request(url),content=fs.readFileSync(path,'utf8');
  const response=type=>new Response(content,{headers:{'Content-Type':type+'; charset=utf-8'}});
  let hit,network;
  let repairs=0;
  const cache={...target,async addAll(){},async put(key,response){
   assert.equal(key,url);hit=response;repairs++;
  },async match(req){
   return (req.url||req)===url?hit:target.match(req)
  }};
  const local={...ctx,subset:{},caches:{...ctx.caches,open:async()=>cache,keys:async()=>[]},
   fetch:async()=>network};
  vm.runInNewContext(minimal.replace('["index.html"]',JSON.stringify(['index.html',path])),local);
  activated=false;
  for(const type of ['text/html',mime==='text/css'?'application/javascript':'text/css']){
   hit=network=new Response('<html>missing</html>',{headers:{'Content-Type':type}});
   await assert.rejects(invoke('install'),/Release code mismatch/);
   assert(!activated);assert.equal((await invoke('fetch',request)).status,503);
  }
  for(const bad of [content.slice(0,-30),content+'/* stale release */']){
   hit=network=new Response(bad,{headers:{'Content-Type':mime}});
   await assert.rejects(invoke('install'),/Release code mismatch/);
   assert(!activated);assert(!removed.includes(old+'other/'));
   assert.equal((await invoke('fetch',request)).status,503);
  }
  assert.equal(repairs,0);
  network=response(mime);
  Object.defineProperty(network,'type',{value:'basic'});
  assert.equal(await (await invoke('fetch',request)).text(),content);
  assert.equal(repairs,1);
  network=undefined;
  assert.equal(await (await invoke('fetch',request)).text(),content);
  const crlf=content.replace(/\r?\n/g,'\r\n');
  hit=new Response(crlf,{headers:{'Content-Type':mime}});
  assert.equal(await (await invoke('fetch',request)).text(),crlf);
  hit=response(mime);
  await invoke('install');assert(activated);
  assert.equal(await (await invoke('fetch',request)).text(),content);
 }
 console.log('PASS JS/CSS type, truncated and mixed versions, offline repair, LF/CRLF');
 console.log('PASS update, voice reuse, quota, offline repair and scope isolation');
})().catch(e=>{console.error(e);process.exitCode=1});
