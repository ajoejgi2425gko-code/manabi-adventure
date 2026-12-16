const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
class El {
 constructor(tag){this.tag=tag;this.children=[];this.dataset={};this.attrs={};this.className=''}
 append(...x){this.children.push(...x)}
 replaceChildren(){this.children=[]}
 setAttribute(k,v){this.attrs[k]=v}
}
function fixture(api){
 let panel,landscape=false,change,voice=0,loads=0;
 const c={s:{},hmPage:()=>{panel=new El('div');loads++},app:{querySelector:q=>q==='.hmPanel'?panel:q==='.albumList759'&&panel?.className.includes('albumList759')?panel:q==='.album759,.intro740,.replay759'&&panel?.className.includes('album759')?panel:null},document:{createElement:t=>new El(t)},matchMedia:()=>Object.assign({get matches(){return landscape}},api==='modern'?{addEventListener:(e,f)=>change=f}:api==='legacy'?{addListener:f=>change=f}:{}),window:{addEventListener:(e,f)=>change=f},HMCG710:Object.fromEntries(Array.from({length:17},(_,i)=>['cg'+i,['絵'+i]])),cgRead710:()=>Array.from({length:17},(_,i)=>'cg'+i),stopStoryVoice611:()=>voice++,hmChapters(){},home(){},HMIntro759:{events:{}},HMCore:{episodes:[]},hmState:()=>({completed:[]}),hmRender(){},MutationObserver:class{observe(){}},cgPresent959(){}};
 // Keep a live matches getter rather than copying its value through Object.assign.
 c.matchMedia=()=>{const m={get matches(){return landscape}};if(api==='modern')m.addEventListener=(e,f)=>change=f;if(api==='legacy')m.addListener=f=>change=f;return m};
 vm.createContext(c);vm.runInContext(fs.readFileSync('engine/dev759.js','utf8'),c);
 const grid=()=>panel.children.find(x=>x.className==='albumGrid759'),foot=()=>panel.children.find(x=>x.className==='albumFoot759'),first=()=>grid().children[0].attrs['aria-label'];
 c.hmDiary();assert.equal(first(),'絵0');
 const rotate=v=>{landscape=v;change()};rotate(true);foot().children[2].onclick();assert.equal(first(),'絵3');
 rotate(false);assert.equal(first(),'絵0');rotate(true);assert.equal(first(),'絵3');
 const old=loads,oldVoice=voice;rotate(true);assert.equal(loads,old);assert.equal(voice,oldVoice);
 foot().children[2].onclick();assert.equal(first(),'絵6');rotate(false);assert.equal(first(),'絵6');rotate(true);assert.equal(first(),'絵6');
 grid().children[1].onclick();assert(panel.className.includes('albumView759'));rotate(false);panel.children[0].children[0].onclick();assert.equal(first(),'絵6');rotate(true);assert.equal(first(),'絵6');
 while(!foot().children[2].disabled)foot().children[2].onclick();assert.equal(first(),'絵15');rotate(false);assert.equal(first(),'絵12');rotate(true);assert.equal(first(),'絵15');
 console.log('PASS '+api+': round-trip rotation, same-size event, view return, last page');
}
for(const api of ['modern','legacy','resize'])fixture(api);
