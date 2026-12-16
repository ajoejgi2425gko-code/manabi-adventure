const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const root=process.argv[2]||'game',src=fs.readFileSync(root+'/engine/dev1222.js','utf8');
const code=src.slice(src.indexOf('/* dev1238: Aqua'),src.indexOf('/* dev1239: pose-specific'));
const normal='assets/art703-3099-02.webp',wave='assets/exp1178/aqua-pajama-wave.webp';
let tested=0;
for(const f of ['aqua','flare'])for(const look of ['art703-3099-02.webp','art703-3099-01.webp'])for(const jewels of [{},{star:[1,2,1]}])for(const result of [true,false,undefined])for(const count of [1,2])for(const base of [normal,'other.webp']){
 const image={src:base,dataset:{},isConnected:true,handlers:{},getAttribute(){return this.src},addEventListener(k,v){this.handlers[k]=v},removeEventListener(k){delete this.handlers[k]}};
 let calls=0;
 const c=vm.createContext({hmGuestVisit:(...a)=>{calls++;assert.equal(a[0],f);assert.equal(a[1],'prepared');return result},friendLook552:()=>look,friendJewels553:()=>jewels,app:{querySelectorAll:()=>Array(count).fill(image)}});
 vm.runInContext(code,c);
 assert.equal(c.hmGuestVisit(f,'prepared'),result);assert.equal(calls,1);
 const apply=f==='aqua'&&look==='art703-3099-02.webp'&&Object.keys(jewels).length===0&&result===true&&count===2&&base===normal;
 assert.equal(image.src,apply?wave:base);assert.equal(image.dataset.aquaPajama1238,apply?'wave':undefined);
 if(apply){image.handlers.error();assert.equal(image.src,normal);assert(!image.dataset.aquaPajama1238);assert(!image.handlers.error)}
 tested++;
}
assert(fs.existsSync(root+'/'+wave));console.log(tested+' combinations PASS: actual wrapper, success guard, outfit, accessory, image count, previous source, fallback and return value. No real DOM/browser.');
