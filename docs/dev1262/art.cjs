const fs=require('fs'),vm=require('vm'),a=require('assert/strict'),root=process.argv[2]||'.';
const read=k=>fs.readFileSync(root+'/'+k,'utf8'),rows=require('./poses.json');
const hashes=JSON.parse(read('sw.js').split('const assetHashes = Object.freeze(')[1].split(');')[0]);
const el=()=>({dataset:{},style:{},children:[],get firstChild(){return this.children[0]},isConnected:true,append(...x){this.children.push(...x)},setAttribute(){},focus(){},remove(){},closest(){return null},querySelector(){return null},querySelectorAll(){return []},addEventListener(k,f){this[k]=f},getAttribute(){return this.src},set src(x){this.url=x;this.load?.()},get src(){return this.url},clientWidth:180,clientHeight:230});
let room,club,im,blocked=false,ok=true,timer;
const ctx={app:{querySelector:k=>k==='.roomShell756'?room:k.includes('.friends734')?club:k.includes('data-friend734')?{dataset:{friend734:'aqua'}}:null},document:{head:el(),createElement:el},window:el(),s:{},save:()=>ok,MutationObserver:class{observe(){}},Image:class{set src(x){this.onload()}},HMLife:{available:()=>true},hmState(){},teaName357(){return 'アクア'},HMAudio:{play(){}},clearTimeout(){},setTimeout(f){timer=f}};
vm.createContext(ctx);vm.runInContext(read('engine/poses1242.js'),ctx);
function mount(base,id,friend=false){
 im=el();im.src=base;im.parentElement={querySelector:()=>blocked};room=club=null;
 if(friend){club=el();club.querySelector=()=>im}
 else{room=el();room.dataset.roomEditor755=id;room.querySelector=k=>k.includes('resident')?im:room}
 vm.runInContext(read('engine/reactions1253.js'),ctx)
}
a.equal(rows.length,14);
for(const {path,base,pose,sha256} of rows){
 a.equal(hashes[path],sha256);a.equal(require('crypto').createHash('sha256').update(fs.readFileSync(root+'/'+path)).digest('hex'),sha256);
 const id=path.includes('aqua')?'aqua':'ribbon',slot=id+'@'+base;
 function click(){room.children[0].onclick();room.children.at(-1).children.find(b=>b.dataset.pose1253===pose).onclick()}
 mount(base,id);ok=false;click();a.equal(im.src,base);ok=true;click();a.equal(im.src,path);a.equal(ctx.s.roomPoses1242[slot],pose);
 ctx.s=JSON.parse(JSON.stringify(ctx.s));mount(base,id);a.equal(im.src,path);a.ok(+im.style.scale>0);
 room.children[0].onclick();room.children.at(-1).children.at(-2).onclick();a.equal(im.src,base);a.equal(ctx.s.roomPoses1242[slot],undefined);a.equal(im.style.scale,undefined);
 blocked=true;mount(base,id);a.equal(room.children.length,0);blocked=false;
 let hit=false;
 if(id==='ribbon'){
 ctx.s.hmCloset866={active:true};mount(base,id);a.equal(room.children.length,0);delete ctx.s.hmCloset866;
 for(let n=0;n<6;n++){ctx.window.hmHomePose1253(im,base,n);hit ||= im.src===path}
 }else{
 mount(base,id,true);for(let n=0;n<12;n++){club.onclick();hit ||= im.src===path;timer();a.equal(im.src,base)}
 }
 a.ok(hit,path)
}
ctx.s.floral1244='blue';mount('assets/ribbon818-floral.webp','ribbon');a.equal(room.children.length,0);
console.log('14 poses OK');
