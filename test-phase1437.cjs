// Compile every shipped script, including inline boot code, in index order.
// A guard prevents execution while V8 still checks shared global declarations.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(f,'utf8'),html=read('index.html'),worker=read('sw.js');
const version=html.match(/<title>[^<]*\s((?:dev|v)\d+)<\/title>/)[1];
assert.ok(worker.includes('network-first-'+version+':'),'cache and title version mismatch');
new vm.Script(worker,{filename:'sw.js'});
const globals=vm.createContext({}),files=[];
let inline=0;
for(const [,attrs,body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)){
 const src=attrs.match(/\bsrc=["']([^"']+)["']/)?.[1];
 const filename=src||'inline-'+(++inline),code=src?read(src):body;
 if(src)files.push(src);
 new vm.Script(code,{filename});
 try{vm.runInContext('throw null;\n'+code,globals,{filename})}catch(e){if(e!==null)throw e}
}
assert.equal(files.length,new Set(files).size,'duplicate script');
function ordered(...names){
 let last=-1;
 for(const name of names){
  const i=files.indexOf('engine/'+name+'.js');
  assert.ok(i>last,'missing or out of order: '+name);last=i;
 }
}
ordered('story-grade1434','ui298','dev1215','dev1241','curtain1430');
ordered('ui338','dev731','adventure-grade1435','dev978','quest1428');
ordered('hm-keepsakes','hm-display','friends1423','dev896','dev1053');
console.log(version,files.length,'scripts,',inline,'inline scripts and service worker OK');

// Run the actual combat help and lesson wrapper together, not isolated snippets.
const node=()=>({isConnected:true,children:[],append(...items){this.children.push(...items)},
 before(row){this.row=row},setAttribute(name,value){this[name]=value},classList:{add(){}}});
const heading=node(),reward=node(),goal=node(),speech=[],s={};
const panel={querySelector:k=>({'h2':heading,'.battleGuide568':goal})[k]};
const ctx=vm.createContext({s,document:{createElement:node},app:{querySelector:k=>({'.battle338':panel,'.battleReward920':reward})[k]},
 hmAdventureRender(){},question:()=>({t:'2時間 15分 は 何分？',c:135}),speak:t=>speech.push(t)});
const load=name=>vm.runInContext(read('engine/'+name+'.js'),ctx,{filename:name});
load('story-grade1434');load('adventure-grade1435');load('dev978');
assert.match(ctx.question('time44').answerDetail977,/135分/);
const G=vm.runInContext('HMAdventureGrade1435',ctx);
for(const grade of ['1','2','3'])for(const hard of [true,false]){
 const q=G.make(grade,hard,29),guide=G.guide(q),review=G.guide(G.make(grade,hard,24)).why;
 const z={q,review1435:review};
 ctx.hmAdventureRun={owner:s,run:{phase:'cast'},simple338:z};
 ctx.hmAdventureRender();
 assert.equal(goal.row.children[1],reward);
 const [hint,prev,listen,msg]=heading.row.children[1].children;
 assert.ok(msg.hidden);listen.onclick();assert.equal(speech.pop(),guide.prompt);
 hint.onclick();assert.equal(msg.textContent,guide.hint);assert.ok(!msg.hidden);
 prev.onclick();assert.equal(msg.textContent,review);
 s.voiceEnabled1107=false;listen.onclick();assert.equal(speech.length,0);
 s.voiceEnabled1107=true;listen.onclick();assert.ok(speech.pop());
 prev.onclick();assert.ok(msg.hidden);
 z.q=G.make(grade,hard,30);listen.onclick();assert.equal(speech.length,0);
}
console.log('Battle prompts, hints, previous solution, reward, mute and lesson explanation OK');
