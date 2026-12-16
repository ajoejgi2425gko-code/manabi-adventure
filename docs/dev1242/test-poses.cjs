const vm=require('vm'),fs=require('fs'),assert=require('assert/strict');
const read=n=>fs.readFileSync('game/engine/'+n+'.js','utf8');
const tick=()=>new Promise(r=>setImmediate(r));
class E{
 constructor(tag){Object.assign(this,{tag,children:[],dataset:{},isConnected:true,style:{},classList:{contains:()=>false}})}
 append(...nodes){for(let x of nodes){this.children.push(x);x.parentElement=this}}
 addEventListener(){} focus(){} setAttribute(k,v){this[k]=v}getAttribute(k){return this[k]}
 getBoundingClientRect(){return {width:180,height:280}}
 querySelectorAll(q){return this.children.flatMap(x=>[x,...x.querySelectorAll()]).filter(x=>!q||Object.keys(x.dataset).some(k=>k.startsWith('pose')))}
 querySelector(q){return this.querySelectorAll().find(x=>q.startsWith('[data-sprite')?x.tag==='details':q.startsWith('.spriteNote')?x.tag==='p':q.startsWith('[role')?x.tag==='span':false)}
}
async function run(i,id,record={},fail=false){
 let writes=0,stored=null,im=new E('img'),nav=new E('nav'),p=new E('panel'),base='assets/ch-'+id+'-casual.webp';im.src=base;new E().append(im);p.contains=()=>true;p.querySelector=q=>q==='.roomVisitActions762'?nav:im;
 class Observer{observe(){}disconnect(){}}
 class Img{set src(v){this.naturalWidth=i==878?1024:1088;this.naturalHeight=i==878?1536:1600;queueMicrotask(()=>this.onload())}}
 const c={s:record,app:{querySelector:()=>p,addEventListener(){}},document:{hidden:false,createElement:t=>new E(t),addEventListener(){}},window:{},save(){writes++;if(fail)return false;stored=JSON.stringify(c.s);return true},addEventListener(){},MutationObserver:Observer,ResizeObserver:Observer,Image:Img,clearTimeout,setTimeout,clearInterval,requestAnimationFrame:()=>{}};
 vm.createContext(c);vm.runInContext(read('poses1242')+'\n'+read('dev'+i),c);await tick();
 const btn=k=>nav.querySelectorAll().find(x=>k?x.dataset['pose'+i]===k:x.textContent==='いつもの ポーズ');
 return {im,base,c,btn,stored:()=>JSON.parse(stored),writes:()=>writes}
}
(async()=>{for(const [i,id] of Object.entries({878:'ribbon',880:'aqua',883:'flare',884:'flora',885:'luna',886:'stella'})){
 let a=await run(i,id,{stars:51});a.btn('read').onclick();await tick();assert.equal(a.writes(),1);assert.equal(a.stored().roomPoses1242[id],'read');assert.equal(a.stored().stars,51);
 let b=await run(i,id,a.stored());assert.equal(b.im.src,'assets/sprite'+i+'/read.webp');assert.equal(b.writes(),0);
 b.btn().onclick();assert.equal(b.im.src,b.base);assert.equal(b.stored().roomPoses1242[id],undefined);
 let f=await run(i,id,{},true);f.btn('read').onclick();await tick();assert.equal(f.im.src,f.base);assert(!f.c.s.roomPoses1242);
 let bad=await run(i,id,{roomPoses1242:{[id]:'__proto__'}});assert.equal(bad.im.src,bad.base);
 let switched=await run(i,id);switched.btn('read').onclick();switched.c.s={};await tick();assert.equal(switched.writes(),0);
 let reset=await run(i,id,a.stored(),true);reset.btn().onclick();assert.equal(reset.c.s.roomPoses1242[id],'read');assert.equal(reset.im.src,a.im.src);
 console.log('PASS',id,'mock save, reload, reset, persistence failure, invalid key, profile switch, failed reset')
}})().catch(e=>{console.error(e);process.exitCode=1})
