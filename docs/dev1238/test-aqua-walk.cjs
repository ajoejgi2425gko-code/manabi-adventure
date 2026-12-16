const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const root=process.argv[2]||'work/game',src=fs.readFileSync(root+'/engine/dev1222.js','utf8'),code=src.slice(src.indexOf('(()=>{\n const render=hmFriendStoryRender,normal='),src.indexOf('/* dev1238: Aqua'));
let cases=0;
const normal='assets/art703-3099-01.webp', files=['joy','worried','surprise','joy'].map(x=>'assets/exp1178/aqua-walk-'+x+'.webp');
function test(step,{f='aqua',look='art703-3099-01.webp',choice=null,jewels={},count=2,owner=true,fail=false,replay=false}={}){
 const img={src:'base.webp',dataset:{},isConnected:true,listeners:{},getAttribute(){return this.src},addEventListener(k,v){this.listeners[k]=v},removeEventListener(k){delete this.listeners[k]}};
 const s={},r={owner:owner?s:{},f,choice,step913:step,replay914:replay};
 const ctx=vm.createContext({s,hmFriendRun:r,hmFriendStoryRender:()=>42,friendLook552:()=>look,friendJewels553:()=>jewels,app:{querySelectorAll:()=>Array.from({length:count},()=>img)}});
 vm.runInContext(code,ctx);assert.equal(ctx.hmFriendStoryRender(),42);
 const applies=f==='aqua'&&look==='art703-3099-01.webp'&&choice===null&&Object.keys(jewels).length===0&&count===2&&owner;
 assert.equal(img.src,applies?(files[step]||normal):'base.webp');
 if(applies&&fail&&files[step]){img.listeners.error();assert.equal(img.src,normal);img.listeners.error();assert.equal(img.src,'base.webp');assert(!img.listeners.error);}
 assert.equal(r.step913,step);cases++;
}
for(let step=0;step<5;step++){
 test(step);test(step,{replay:true});test(step,{look:'other.webp'});test(step,{jewels:{x:1}});test(step,{f:'flora'});test(step,{choice:0});test(step,{count:1});test(step,{owner:false});test(step,{fail:true});
}
for(const f of new Set(files))assert(fs.existsSync(root+'/'+f));
console.log(cases+' mock cases PASS; actual wrapper, selection/guard, image-error fallback, replay and no step mutation. Browser NOT tested.');
