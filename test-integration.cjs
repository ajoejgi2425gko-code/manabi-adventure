const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const read = file => fs.readFileSync(file,'utf8');
const html = read('index.html');
const scripts = [...html.matchAll(/<script[^>]*\bsrc="([^"]+)"/g)].map(m=>m[1]);
const ctx = {hmStart(){},hmRender(){},hmRun:null,s:1,hmState:()=>({completed:[],life:{rescued:[]}})};
ctx.window = ctx;
vm.createContext(ctx);
let pos = -1;
function load(file) {
  assert.equal(scripts.filter(f=>f===file).length,1,file);
  assert.ok(scripts.indexOf(file)>pos,file);
  pos = scripts.indexOf(file);
  vm.runInContext(read(file),ctx,{filename:file});
}
for(const file of ['data/campaign.js','engine/hm-core.js','engine/story342.js','engine/story343.js','engine/story344.js',...Array.from({length:8},(_,i)=>'engine/story'+(401+i)+'.js')]) load(file);
const eps = vm.runInContext('HMCore.episodes',ctx);
assert.equal(eps.length,35);
assert.equal(ctx.HMCore,undefined);
const before = JSON.parse(JSON.stringify(eps));
for(const name of ['aqua-awakening1276','flare-awakening1277','flora-awakening1279','story-continuity1288']) load('engine/'+name+'.js');
assert.ok(ctx.HMFlora1279.integrated,'Flora encounter');
assert.ok(ctx.HMContinuity1288.integrated,'continuity');
const changed = [];
for(const [i,e] of JSON.parse(JSON.stringify(eps)).entries()){
  const {lines,...rest}=e, {lines:old,...meta}=before[i];
  assert.deepEqual(rest,meta,e.id);
  if(JSON.stringify(lines)!==JSON.stringify(old))changed.push(e.id);
}
assert.deepEqual(changed,['c1e2','c1e3','c1e4','c1e5','c2e1','c2e2','c2e4','c2e5','c3e1','c3e2','c3e4','c4e1','c4e2','c4e3','c5e1','c5e2','c5e5','c6e1']);
for(const id of ['c1e5','c2e5']){
 const speakers=episodes=>Array.from(episodes.find(e=>e.id===id).lines,l=>l[0]);
 assert.deepEqual(speakers(eps),speakers(before),id);
}
const lines=id=>eps.find(e=>e.id===id).lines;
assert.match(lines('c2e4')[0][1],/火の精が笑って/);
assert.match(lines('c3e4')[0][1],/動き出して/);
const art=read('engine/awakening-art1286.js');
const cues=[...art.matchAll(/(c\de4):\{speaker:'([^']+)',phrase:'([^']+)',asset:'([^']+)'/g)];
assert.equal(cues.length,3);
for(const [,id,speaker,phrase,asset] of cues){
  assert.equal(lines(id).filter(([s,t])=>s===speaker&&t.includes(phrase)).length,1,id);
  assert.ok(fs.existsSync(asset),asset);
}
console.log('PASS 35 episodes, eighteen episodes with dialogue changes, metadata and three CG cues');
const sw=read('sw.js');
const paths=JSON.parse(sw.split('const corePaths = ')[1].split(';')[0]);
for(const file of paths) assert.ok(fs.existsSync(file),file);
for(const file of scripts.filter(f=>/^(engine|data)\//.test(f))) assert.ok(paths.includes(file),file);
assert.ok(!html.includes('</script>\\n<script'));
const version=html.match(/<title>[^<]*?((?:dev|v)\d+)<\/title>/)[1];
assert.ok(sw.includes('manabi-network-first-'+version+':'));
console.log('PASS cache coverage',paths.length,version);
