/* dev1280 static integration QA using original v1263 chapter source.
 * No DOM, browser, device, or real save files are used. */
const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert');
const eps=Array.from({length:35},(_,i)=>({id:`c${Math.floor(i/5)+1}e${i%5+1}`,lines:[],choices:[['continue','']]}));
const original={};
const context={HMCore:{episodes:eps,unlocked:()=>true},hmStart:()=>{},hmRender:()=>{},hmState:()=>({completed:[],life:{rescued:[]},adventure:{cleared:[]},battle:false}),hmSave:()=>{},hmAdventureStart:()=>{},hmRun:null,s:1,app:{querySelector:()=>null}};
context.window=context;context.globalThis=context;vm.createContext(context);
function run(f){vm.runInContext(fs.readFileSync(path.join(__dirname,f),'utf8'),context,{filename:f});}
for(const f of ['story342.js','story343.js','story344.js'])run(f);
for(const e of eps.slice(0,15))original[e.id]=e.lines;
for(const f of ['aqua-awakening1276.js','flare-awakening1277.js','flora-awakening1279.js'])run(f);
const expected=['c1e3','c1e4','c2e2','c2e4','c3e2','c3e4'];
for(const id of expected){
 const e=eps.find(e=>e.id===id);assert(e.lines.length>=8,`${id}: insufficient dialogue`);
 assert(e.lines.every(line=>Array.isArray(line)&&line.length===2&&line.every(s=>typeof s==='string'&&s.length)),`${id}: invalid dialogue`);
 assert.notStrictEqual(e.lines,original[id],`${id}: overlay missing`);
}
for(const id of ['c1e1','c1e2','c1e5','c2e1','c2e3','c2e5','c3e1','c3e3','c3e5'])
 assert.strictEqual(eps.find(e=>e.id===id).lines,original[id],`${id}: unexpected rewrite`);
assert(context.HMAquaAwakening1276?.integrated!==false,'Aqua integration failed');
assert(context.HMFlareAwakening1277?.integrated===true,'Flare integration failed');
assert(context.HMFlora1279?.integrated===true,'Flora integration failed');
console.log(JSON.stringify({pass:true,canonical:'v1263',rewritten:expected,preserved:9,episodesChecked:15},null,2));
