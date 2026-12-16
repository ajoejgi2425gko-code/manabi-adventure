const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),path=require('path');
const root=process.argv[2]||'.',read=n=>fs.readFileSync(path.join(root,'engine',n),'utf8');
const c=vm.createContext({console});vm.runInContext(`
var window=globalThis,s={outfit240:0,hmJewels517:['star','pond'],hmJewelColors1218:{ribbon:{star:'purple',pond:'blue'},aqua:{star:'green'}},hmEarActive774:true,hmEarPositions774:{ribbon:{0:{left:[36,25,1.25],right:[64,26,.75]},1:{left:[40,24,1]}},aqua:{0:{left:[10,20,1]}}}};
var fail=false,save=()=>{if(fail==='throw')throw Error('storage');return !fail},app={querySelector:()=>null,firstElementChild:null},document={getElementById:()=>null},$=()=>null,playRoom=()=>{},hmAccessoryChoose312=()=>{},friendDress552=()=>{},friendJewelToggle553=()=>{},outfit240=()=>s.outfit240,hmState=()=>({}),HMRewards310={owned:()=>['star','pond']},dressOwned314=()=>true,hmAccessoryState312=()=>s.hmJewels517[0]||null,jewels517=()=>s.hmJewels517.filter(k=>HMRewards310.owned().includes(k)),jewelOrder531=()=>jewels517(),jewelPosition506=()=>[50,50],jewelScale517=()=>1,HMDress644={read:()=>[],items:[]},HMCoord706={decode:()=>null},HMCloset866={slots:[],catalog:{}},friendJewelName703=k=>k==='a703-3'?'イヤリング':k,names240=['ふだんぎ','魔法服'],sprites240=['a','b'];
`,c);
for(const f of ['accessory312.js','look355.js'])vm.runInContext(read(f),c);
const p=read('parts626.js'),start=p.indexOf('function wardrobeCommit815('),end=p.indexOf('\nfunction ',start+10);vm.runInContext(p.slice(start,end),c);
vm.runInContext(read('ui355.js'),c);vm.runInContext(read('dev774.js'),c);
// Replace only display wrappers; actual save, validation and restore functions are retained.
vm.runInContext('playRoom=()=>{}',c);
const get=e=>JSON.parse(vm.runInContext('JSON.stringify('+e+')',c)),run=e=>vm.runInContext(e,c);
run('saveLook355(0)');let first=get('s.hmLookLayout520[0].ears');assert.deepEqual(first,{active:true,left:[36,25,1.25],right:[64,26,.75]});assert.match(run('lookDetails1227(looks355()[0],0)'),/むらさき.*みずいろ.*イヤリング/);
run('s.hmEarActive774=false;s.hmEarPositions774.ribbon[0].left=[12,20,1];s.hmJewelColors1218.ribbon.star="green";saveLook355(1)');
const second=get('s.hmLookLayout520[1].ears');assert.equal(second.active,false);
let before=get('s');run('fail=true;wearLook355(0)');assert.deepEqual(get('s'),before);run('fail="throw";wearLook355(0)');assert.deepEqual(get('s'),before);
run('fail=false;wearLook355(0)');assert.deepEqual(get('HMWardrobe774.earSnapshot()'),first);assert.equal(run('s.hmJewelColors1218.ribbon.star'),'purple');
run('wearLook355(1)');assert.deepEqual(get('HMWardrobe774.earSnapshot()'),second);assert.equal(run('s.hmJewelColors1218.ribbon.star'),'green');
run('delete s.hmLookLayout520[1].ears;s.hmEarActive774=true;wearLook355(1)');assert.equal(run('s.hmEarActive774'),true);
run('s.hmLookLayout520[1].ears={active:false,left:[0,0,"x"],right:[1,1,1]};wearLook355(1)');assert.equal(run('s.hmEarActive774'),true);
run('s.hmLookLayout520[1].ears={active:false,left:[-5,300,7],right:[10,20,0]};wearLook355(1)');assert.deepEqual(get('HMWardrobe774.earSnapshot()'),{active:false,left:[0,100,2],right:[10,20,.5]});
assert.deepEqual(get('s.hmEarPositions774.aqua'),{0:{left:[10,20,1]}});assert.deepEqual(get('s.hmEarPositions774.ribbon[1]'),{left:[40,24,1]});assert.equal(run('s.hmJewelColors1218.aqua.star'),'green');
run('s.hmEarActive774=true;s.hmEarPositions774.ribbon[0].right=[51,23,1];fail=true');before=get('s');run('saveLook355(0)');assert.deepEqual(get('s'),before);run('fail=false;saveLook355(0)');assert.deepEqual(get('s.hmLookLayout520[0].ears.right'),[51,23,1]);
run('fail=true');before=get('s');run('clearLook355(0)');assert.deepEqual(get('s'),before);run('fail=false;clearLook355(0)');assert.equal(run('s.hmLookLayout520[0]===undefined'),true);
console.log('PASS: saved earrings, independent positions/size, color labels, two slots, both failure modes, old slots, malformed positions, clamps, friend/outfit isolation, update/delete and rollback');
