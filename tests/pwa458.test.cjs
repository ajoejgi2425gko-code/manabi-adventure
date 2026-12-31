const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
test('service worker install, scope cleanup, offline fallback (mock)',async()=>{
 const scope='https://example.test/game/', handlers={}, entries=new Map(), removed=[];let network=true, status=200, added=[];
 const cache={addAll:async a=>{added.push(...a);for(const r of a){const p=new URL(r.url).pathname.slice(6);assert.ok(fs.existsSync(p),p);entries.set(r.url,new Response(fs.readFileSync(p),{headers:{'Content-Type':p.endsWith('.css')?'text/css':p.endsWith('.js')?'application/javascript':p.endsWith('.html')?'text/html':p.endsWith('.svg')?'image/svg+xml':'application/manifest+json'}}));}},match:async r=>entries.get(typeof r==='string'?r:r.url)?.clone(),put:async(r,v)=>entries.set(typeof r==='string'?r:r.url,v)};
 const sw=fs.readFileSync('sw.js','utf8'),html=fs.readFileSync('index.html','utf8');
 const hashes=JSON.parse(sw.match(/const assetHashes = Object.freeze\((.*)\)/)[1]);
 const image='assets/bg-castle-night.webp';
 const core=JSON.parse(sw.match(/const corePaths = (.*);/)[1]);
 // Exercise the full core and one real verified image. Check remaining artwork against the release manifest.
 const worker=sw.replace(/^const assetHashes = .*$/m,'const assetHashes = subset;');
 vm.runInNewContext(worker,{subset:{[image]:hashes[image]},crypto:require('node:crypto').webcrypto,URL,Request,Response,self:{registration:{scope},addEventListener:(k,f)=>handlers[k]=f,skipWaiting:async()=>{},clients:{claim:async()=>{}}},caches:{open:async()=>cache,keys:async()=>['manabi-network-first-v457:'+scope,'manabi-network-first-v469-dev470b:'+scope,'manabi-network-first-dev472a:'+scope,'manabi-network-first-dev760rc:'+scope,'manabi-network-first-dev760b:'+scope,'manabi-network-first-v760:'+scope,'manabi-network-first-dev770:'+scope,'manabi-network-first-v771:'+scope,'manabi-network-first-dev772:'+scope,'manabi-network-first-v457:https://example.test/other/'],delete:async k=>removed.push(k)},fetch:async req=>{if(req.url===scope+image&&network)return new Response(fs.readFileSync(image));if(!network)throw Error('offline');return new Response('online',{status})}});
 let pending;handlers.install({waitUntil:p=>pending=p});await pending;assert.deepEqual(added.map(r=>r.url),core.map(p=>new URL(p,scope).href));
 assert(entries.has(scope+image));
 const listed=f=>!!hashes[f]||added.some(r=>r.url===scope+f);
 for(const d of ['assets','engine','data'])for(const f of fs.readdirSync(d))if(fs.statSync(d+'/'+f).isFile()){
  const file=d+'/'+f;
  if(/^engine\/awakening-art128[1-4]\.js$/.test(file))assert(!html.includes(file));
  else if(['engine/dev866.js','engine/dev868.js','engine/ui866.css','engine/dev1092.js'].includes(file)){assert(!html.includes(file));assert(!listed(file))}
  else assert.ok(listed(file),file);
 }
 for(const f of ["engine/dev787.js","engine/ui787.css","engine/dev784.js","engine/ui784.css","engine/dev783.js","engine/ui783.css","engine/dev782.js","engine/ui782.css","engine/dev780.js","engine/ui780.css","assets/cg780-c5e4.webp","assets/cg760-c4e3.webp","assets/cg760-c5e1.webp","assets/cg760-c5e3.webp","engine/dev759.js","engine/ui759.css","assets/cg757-c2e5.webp","assets/cg757-c3e1.webp","assets/cg757-c3e3.webp","assets/cg757-c4e1.webp","engine/dev755.js","engine/ui755.css","engine/dev754.js","engine/ui754.css","engine/dev753.js","engine/dev752.js","engine/dev751.js","engine/dev749.js","engine/ui749.css","assets/cg-shop749.webp","assets/cg-room749.webp","assets/cg-garden749.webp","assets/cg-aqua749.webp","assets/cg-school749.webp","engine/dev746.js","engine/ui746.css","engine/dev745.js","engine/ui745.css","assets/art745-luna-cheer.webp","assets/bed744-rose.webp","engine/dev744.js","engine/ui744.css","assets/cg-transform743.webp","assets/art743-flare-reaction.webp","assets/art743-luna-reaction.webp","engine/dev742.js","engine/ui742.css","assets/cg-arrival742.webp","engine/dev741.js","engine/ui741.css","assets/art741-stella-shy.webp","assets/art741-flora-shy.webp","engine/dev740.js","engine/ui740.css","engine/dev739.js","engine/ui739.css","engine/dev737.js","engine/ui737.css","assets/npc737-teacher.webp","assets/npc737-teacher-guide.webp","assets/npc737-clerk.webp","assets/npc737-clerk-guide.webp","engine/dev736.js","engine/ui736.css","engine/dev735.js","engine/ui735.css","engine/dev734.js","engine/ui734.css","engine/dev733.js","assets/art733-flare-shy.webp","engine/dev731.js","engine/dev730.js","engine/ui730.css","assets/art730-stella-joy.webp","assets/art730-luna-shy.webp","assets/art730-flora-joy.webp","engine/dev729.js",...require("node:fs").readdirSync("assets").filter(x=>x.startsWith("art729-")).map(x=>"assets/"+x),"engine/dev728.js","engine/ui728.css","engine/dev727.js","engine/ui727.css","engine/ui726.css","assets/room-wide-wall-mask725.svg","engine/dev724.js","engine/ui724.css","assets/room-wide724.webp","engine/dev722.js","engine/ui722.css","engine/ui721.css","engine/dev720.js","engine/ui720.css","engine/dev719.js","engine/ui719.css",...Array.from({length:3},(_,i)=>[..."pbl"].map(c=>`assets/coord719-${i}-${c}.webp`)).flat(),"engine/dev718.js","engine/ui718.css","engine/dev716.js","engine/ui716.css","engine/dev715.js","engine/ui715.css","engine/dev714.js","engine/ui714.css","engine/dev712.js","engine/ui712.css","engine/dev711.js","engine/ui711.css","assets/bed711-pink.webp","engine/dev708.js","engine/ui708.css","engine/dev710.js","engine/ui710.css","assets/cg-friend-aqua.webp","assets/cg-flare-magic.webp","assets/cg-flora-magic.webp","assets/cg-eclipse.webp"])assert.ok(listed(f));for(const f of require("../engine/dev704.js").keys())assert.ok(listed(require("../engine/dev706.js").art(f)));assert.ok(listed("assets/en-star-shadow680.webp"));assert.ok(listed("assets/en-lantern-shadow678.webp"));assert.ok(listed("assets/ch-flora-casual.webp"));for(const id of ["tree","dream"])assert.ok(listed("assets/en-"+id+"-shadow679.webp"));handlers.activate({waitUntil:p=>pending=p});await pending;assert.deepEqual(removed,['manabi-network-first-v457:'+scope,'manabi-network-first-v469-dev470b:'+scope,'manabi-network-first-dev472a:'+scope,'manabi-network-first-dev760rc:'+scope,'manabi-network-first-dev760b:'+scope,'manabi-network-first-v760:'+scope,'manabi-network-first-dev770:'+scope,'manabi-network-first-v771:'+scope,'manabi-network-first-dev772:'+scope]);
 network=false;const request=(url,mode='navigate')=>({url,mode,method:'GET'});const get=async r=>{handlers.fetch({request:r,respondWith:p=>pending=p});return await pending};assert.equal(await (await get(request(scope))).text()===html,true);assert.deepEqual(Buffer.from(await (await get(request(scope+image,'no-cors'))).arrayBuffer()),fs.readFileSync(image));assert.equal((await get(request(scope+'missing.webp','no-cors'))).status,503);assert.equal((await get(request(scope+'missing-page'))).status,503);assert.equal(await (await get(request(scope+'?launch=1'))).text()===html,true);assert.equal(await (await get(request(scope+'index.html?launch=1'))).text()===html,true); network=true;status=404;assert.equal(await (await get(request(scope))).text()===html,true);assert.equal((await get(request(scope+'missing.webp','no-cors'))).status,404);
});
test('verified update reuses unchanged code and repairs only missing or damaged files',async()=>{
 const scope='https://example.test/heart/',old='manabi-network-first-dev1298:'+scope;
 const sw=fs.readFileSync('sw.js','utf8');
 const core=JSON.parse(sw.match(/const corePaths = (.*);/)[1]);
 const shell=core.filter(p=>!p.match(/\.(js|css)$/));
 const code=core.filter(p=>!shell.includes(p));
 const [missing,corrupt,unreadable,wrongType]=['engine/dev980.js','engine/part1309.css','engine/dev1107.js','engine/ui1241.css'];
 const affected=[missing,corrupt,unreadable,wrongType];
 for(const mode of ['unchanged','repair','offline','quota']){
  const downloads=[],copied=[],deleted=[],handlers={},next=new Map();
  let activated=false;
  const pathOf=r=>r.url.slice(scope.length);
  const file=(p,body,type)=>new Response(body??fs.readFileSync(p),{headers:{'Content-Type':type??(p.endsWith('.js')?'application/javascript':p.endsWith('.css')?'text/css':'text/html')}});
  const prior={async keys(){return []},async match(req){
   const p=pathOf(req);
   if(mode!=='unchanged'){
    if(p===missing)return undefined;
    if(p===corrupt)return file(p,'/* stale CSS */');
    if(p===unreadable)throw Error('read error');
    if(p===wrongType)return file(p,null,'text/html');
   }
   return file(p);
  }};
  const target={
   async put(r,response){
    const p=pathOf(r);
    if(mode==='quota')throw Object.assign(Error('quota'),{name:'QuotaExceededError'});
    copied.push(p);next.set(p,response);
   },
   async addAll(requests){
    for(const r of requests){
     const p=pathOf(r);downloads.push(p);
     if(mode==='offline'&&affected.includes(p))throw Error('offline');
     if(mode==='quota')assert.fail('unnecessary download during quota failure');
     next.set(p,file(p));
    }
   },
   async match(req){return next.get(pathOf(req))?.clone()}
  };
  vm.runInNewContext(sw.replace(/^const assetHashes = .*$/m,'const assetHashes = {};'),{
   Request,Response,URL,crypto:require('node:crypto').webcrypto,
   self:{registration:{scope},addEventListener:(k,v)=>handlers[k]=v,skipWaiting(){activated=true}},
   caches:{keys:async()=>[old],open:async k=>k===old?prior:target,delete:async k=>deleted.push(k)}
  });
  let work;handlers.install({waitUntil:p=>work=p});
  if(mode==='offline'||mode==='quota'){
   await assert.rejects(work,new RegExp(mode));assert(!activated);
   if(mode==='quota')assert.equal(downloads.length,0);
   assert.equal(deleted.length,1);assert.notEqual(deleted[0],old);continue;
  }
  await work;assert(activated);assert.equal(deleted.length,0);
  const expected=mode==='repair'?shell.concat(affected):shell;
  assert.deepEqual(downloads.sort(),expected.sort());
  assert.equal(copied.length,core.length-expected.length);
  assert.equal(next.size,core.length);
  for(const p of code)assert.deepEqual(Buffer.from(await next.get(p).arrayBuffer()),fs.readFileSync(p),p);
 }
});
