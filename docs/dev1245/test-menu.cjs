const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
let css,menu,changes=0,events=[],render;
function el(){return {isConnected:true,children:[],dataset:{},append(x){this.children.push(x)},setAttribute(k,v){this[k]=v},querySelectorAll(){return this.children.filter(x=>x.dataset.tone)}}}
const host={prepend(g){menu=g}},panel={querySelector:q=>q.includes('img')?{getAttribute:()=> 'assets/ribbon818-floral.webp'}:host};
const c=vm.createContext({app:{querySelector:q=>q.startsWith('img')?panel.querySelector('img'):panel},s:{},HMDress644:{read:v=>v||[]},wardrobeCommit815:(k,fn)=>{changes++;fn();return true},document:{head:{append(x){css=x}},createElement:tag=>tag==='canvas'?{getContext:()=>({drawImage(){},getImageData:()=>({data:new Uint8ClampedArray(1024*1536*4).fill(255)}),putImageData(){}}),toBlob:f=>events.push(f)}:el()},MutationObserver:class{constructor(fn){render=fn}observe(){}},URL:{createObjectURL:()=> 'blob:test'},Image:class{set src(v){this.naturalWidth=1024;this.naturalHeight=1536;this.onload()}},dressRoom644:()=>1});
vm.runInContext(fs.readFileSync('game/engine/floral1244.js','utf8'),c);
(async()=>{c.dressRoom644(1);assert(!menu);c.s.hmDressOwned644=[1];c.dressRoom644(1);let [orig,sky,lilac,mint]=menu.querySelectorAll();assert.equal(orig['aria-pressed'],'true');
let first=sky.onclick(),second=lilac.onclick();events[1]({});await second;events[0]({});await first;assert.equal(changes,1);assert.equal(c.s.floral1244,'lilac');assert(css.textContent.includes('blob:test'));
await orig.onclick();assert(!c.s.floral1244);assert(!css.textContent);
let pending=mint.onclick();c.s={};render();events[2]({});await pending;assert(!c.s.floral1244);assert.equal(changes,2);assert(!css.textContent);
console.log('PASS mock menu: ownership, latest click, original, profile switch during render');})().catch(e=>{console.error(e);process.exitCode=1})
