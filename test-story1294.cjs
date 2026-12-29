const fs=require('fs'),vm=require('vm'),read=f=>fs.readFileSync('engine/'+f+'.js','utf8'),c={s:{},hmStart(){},hmRender(){},hmRun:null,app:{querySelector(){}}};c.window=c;vm.createContext(c);const run=x=>vm.runInContext(x,c);
run(fs.readFileSync('data/campaign.js','utf8'));for(let n of ['hm-life','hm-core','story342','story343','story344',...Array.from({length:8},(_,i)=>'story'+(401+i)),'aqua-awakening1276','flare-awakening1277','flora-awakening1279','story-continuity1288','voice1107'])run(read(n));
const eps=run('HMCore.episodes'),intro=run(read('first-transform1275').split('function scene')[0]+'return beats})()');
const rows=[...eps,{id:'intro',lines:intro}].flatMap(e=>e.lines.map(([who,text],i)=>({id:e.id,who,text,i,file:c.HMVoice1107[JSON.stringify([who,text])]})));

const assert=require('node:assert/strict');
assert.equal(eps.length,35);
for(const row of rows)assert.ok(row.file&&fs.existsSync(row.file),JSON.stringify(row));
assert.ok(c.HMVoice1107[JSON.stringify(['リボン','ミティと一緒なら、わたしも前に進める！'])]);
const source=read('dev1215');
const routes=source.slice(source.indexOf('const episodes='),source.indexOf('// dev1216:'))+
 source.slice(source.indexOf('const routeAfter='),source.indexOf('const journey='));
let entered;
const state={adventure:{cleared:[]}};
const route=vm.runInNewContext(routes+';routeAfter',{
 HMCore:{episodes:eps,unlocked:()=>true},HMAdventure:{available:()=>true},
 HMAdventureData:[{id:'pond',unlock:'c1e3',title:'なみだの 泉'}],
 s:{},window:{},hmStart:id=>entered=id,hmAdventureStart:id=>entered=id
});
for(const cleared of [[],['pond']]){
 state.adventure.cleared=cleared;
 route('c1e3',state,true).run();assert.equal(entered,'pond');
 state.adventure.cleared=['pond'];
 route('c1e3',state).run();assert.equal(entered,'c1e4');
}
const mission=read('ui298'),owner={},button={};
const ctx={HMCore:{episodes:eps},s:owner,hmRender(){},hmState:()=>({completed:eps.map(e=>e.id)}),document:{hidden:false},
 app:{querySelector:q=>q.includes('hmFinish')?button:null},missionSave485(){},missionQuestion484:()=>({text:'1+1',options:['2'],hint:''}),
 learningPortrait292(){},outfit240(){}};
vm.runInNewContext(mission.slice(mission.indexOf('const render298='),mission.indexOf('function hmMissionAnswer298')),ctx);
for(const e of eps){
 ctx.hmRun={owner,id:e.id,choice:0};button.outerHTML='';
 ctx.hmRender();assert.match(button.outerHTML,/mission298/);
}
console.log('PASS',rows.length,'voice cues, pond routing and 35 replay missions');
