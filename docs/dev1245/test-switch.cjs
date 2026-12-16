const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
let css,menu,changes=0,events=[],render;
const {poses}=require('../../engine/floral1244.js'),[think,worried,joy]=Object.keys(poses);
let src=think,opts;
const c=vm.createContext({
 app:{querySelector:q=>q.includes(src)?{getAttribute:()=>src}:null},s:{hmDressOwned644:[1],floral1244:'sky'},HMDress644:{read:v=>v||[]},
 document:{head:{append(x){css=x}},createElement:tag=>tag!=='canvas'?{}:{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4).fill(255)}),putImageData(){}}},toBlob:f=>events.push(f)}},
 MutationObserver:class{constructor(f){render=f}observe(a,b){opts=b}},URL:{createObjectURL:k=>'blob:'+k},
 Image:class{set src(v){[this.naturalWidth,this.naturalHeight]=poses[v];this.onload()}},dressRoom644:()=>1
});
vm.runInContext(fs.readFileSync('game/engine/floral1244.js','utf8'),c);
const tick=()=>new Promise(r=>setImmediate(r));
(async()=>{
 assert(opts.attributes&&opts.attributeFilter.includes('src'));assert.equal(events.length,1);
 src=worried;render();events[1]('w');await tick();events[0]('t');await tick();
 assert(css.textContent.includes(worried)&&css.textContent.includes('blob:w')&&!css.textContent.includes(think));
 src=think;render();await tick();assert(css.textContent.includes('blob:t'));assert.equal(events.length,2);
 src=joy;render();c.s={};render();events[2]('j');await tick();assert(!css.textContent);
 console.log('PASS src mutation, stale result rejection, cached pose, switching profile while rendering joy');
})().catch(e=>{console.error(e);process.exitCode=1})
