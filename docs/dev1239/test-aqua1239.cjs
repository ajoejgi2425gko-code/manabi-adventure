const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const root=process.argv[2]||'game',src=fs.readFileSync(root+'/engine/dev1222.js','utf8');
const code=src.slice(src.indexOf('/* dev1239: pose-specific'));
const normal='assets/art703-3099-02.webp';let count=0;
for(const f of ['aqua','flare'])for(const i of [0,1,2])for(const choice of [null,0,1,2])for(const look of ['art703-3099-02.webp','art703-3099-01.webp'])for(const jewels of [{},{star:[1,2,1]}])for(const owner of [true,false])for(const size of [0,1,2])for(const base of [normal,'other.webp']){
 let calls=0;const s={},r={owner:owner?s:{},f,i,choice};
 const img={src:base,dataset:{},isConnected:true,h:{},getAttribute(){return this.src},addEventListener(k,v){this.h[k]=v},removeEventListener(k){delete this.h[k]}};
 const c=vm.createContext({s,friendshipRun510:r,friendshipRender510:(a)=>{calls++;assert.equal(a,42);return 9},friendLook552:()=>look,friendJewels553:()=>jewels,app:{querySelectorAll:()=>Array(size).fill(img)}});
 vm.runInContext(code,c);assert.equal(c.friendshipRender510(42),9);assert.equal(calls,1);
 const pose=i===0?(choice===null?'worried':[0,1].includes(choice)?'joy':null):i===1&&choice===null?'think':null;
 const applies=owner&&f==='aqua'&&look==='art703-3099-02.webp'&&!Object.keys(jewels).length&&size===2&&base===normal&&pose;
 assert.equal(img.src,applies?'assets/exp1178/aqua-pajama-'+pose+'.webp':base);
 if(applies){img.h.error();assert.equal(img.src,normal);assert(!img.dataset.aquaPajama1239);assert(!img.h.error)}
 assert.equal(r.i,i);assert.equal(r.choice,choice);count++;
}
console.log(count+' combinations PASS: mood, other outfit, decoration, stale profile, CG/no images, source guard, fallback, unchanged state; simulated DOM only.');
