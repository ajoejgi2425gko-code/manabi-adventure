const assert=require('assert'),vm=require('vm'),fs=require('fs');
const cases=[['c1e4','アクア','アクア・プリズムチェンジ！','cg-aqua-transform1396.png'],['c2e4','フレア','赤い魔法石よ','cg-flare-transform1469.png'],['c3e4','フローラ','小さな命を守る力','cg-flora-transform1469.png']];
const makeEl=()=>({children:[],classes:new Set(),classList:{add(...names){names.forEach(n=>this.owner.classes.add(n))},remove(...names){names.forEach(n=>this.owner.classes.delete(n))}},appendChild(x){this.children.push(x);x.parentNode=this},querySelectorAll(){return this.children},querySelector(sel){return this.children.find(x=>x.className==='hmAwakeningCG1286')||null}});
for(const [id,speaker,phrase,asset] of cases){
 const panel=makeEl(),head=makeEl(),run={owner:42,id,line:0};let originalCalls=0;panel.classList.owner=panel;
 const context={window:null,HMCore:{episodes:[{id,lines:[[speaker,phrase]]}]},hmRun:run,s:42,app:{querySelector:()=>panel},document:{head,createElement:()=>({events:{},addEventListener(k,fn){this.events[k]=fn},style:{setProperty(k,v){this[k]=v}},remove(){this.parentNode.children=[]}})},hmRender(){originalCalls++}};context.window=context;vm.createContext(context);
 vm.runInContext(fs.readFileSync('engine/awakening-art1286.js','utf8'),context);
 assert(context.HMAwakeningArt1286.integrated);context.hmRender();context.hmRender();
 assert.strictEqual(originalCalls,2);assert.strictEqual(panel.children.length,1,'duplicate CG');assert(panel.children[0].src.endsWith(asset));
 const img=panel.children[0];
 assert(fs.existsSync(img.src));assert(!panel.classes.has('aquaLight1395'));
 img.events.error();assert(!panel.classes.has('hmAwakening1286'));assert(!panel.classes.has('aquaLight1395'));
 context.hmRender();const loaded=panel.children[0];loaded.events.load();
 assert.equal(loaded.style.height,'100%');assert.equal(loaded.style.width,'100%');
 assert.equal(loaded.style['object-fit'],'contain');assert.equal(loaded.style.transform,'none');
 context.HMCore.episodes[0].lines[0][1]='different';panel.children=[];context.hmRender();assert.strictEqual(panel.children.length,0,'unrelated dialogue CG');
 console.log(id,'pass');
}
