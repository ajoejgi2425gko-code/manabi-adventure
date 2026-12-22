const assert=require('assert'),vm=require('vm'),fs=require('fs');
const cases=[['c1e4','アクア','アクア・プリズムチェンジ！','cg-aqua-transform1298.png'],['c2e4','フレア','赤い魔法石よ','cg-flare-magic.webp'],['c3e4','フローラ','小さな命を守る力','cg-flora-magic.webp']];
const makeEl=()=>({children:[],classList:{add(){},remove(){}},appendChild(x){this.children.push(x)},querySelector(sel){return this.children.find(x=>x.className==='hmAwakeningCG1286')||null}});
for(const [id,speaker,phrase,asset] of cases){
 const panel=makeEl(),head=makeEl(),run={owner:42,id,line:0};let originalCalls=0;
 const context={window:null,HMCore:{episodes:[{id,lines:[[speaker,phrase]]}]},hmRun:run,s:42,app:{querySelector:()=>panel},document:{head,createElement:()=>({addEventListener(){},remove(){}})},hmRender(){originalCalls++}};context.window=context;vm.createContext(context);
 vm.runInContext(fs.readFileSync('engine/awakening-art1286.js','utf8'),context);
 assert(context.HMAwakeningArt1286.integrated);context.hmRender();context.hmRender();
 assert.strictEqual(originalCalls,2);assert.strictEqual(panel.children.length,1,'duplicate CG');assert(panel.children[0].src.endsWith(asset));
 context.HMCore.episodes[0].lines[0][1]='different';panel.children=[];context.hmRender();assert.strictEqual(panel.children.length,0,'unrelated dialogue CG');
 console.log(id,'pass');
}
