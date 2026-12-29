const fs=require('node:fs'),vm=require('node:vm'),a=require('node:assert/strict');
const read=f=>fs.readFileSync('engine/'+f+'.js','utf8');
const section={querySelector:()=>null};
let stored,fail=false;
const c={s:{grade:'6',units:{},logs:[]},app:{querySelector:()=>section,childNodes:[],replaceChildren(){}},
 document:{addEventListener(){}},save(){if(fail)return false;stored=JSON.stringify(c.s);return true},
 hmFinish(){},hmRender(){},next(){},today:()=>1,units:{ratio45:{},circle45:{},kanji47_6:{}},
 $:()=>null,copyRecord:structuredClone,shuffle:x=>x,r:(lo,hi)=>hi,
 question:()=>({t:'「泉」の読みは？',c:'いずみ',opts:['まど','いずみ','きぬ']})};
vm.createContext(c);
const run=code=>vm.runInContext(code,c);
run(read('part-00').split('\n').find(l=>l.startsWith('function make(')));
run(read('part-20').split('\n').find(l=>l.startsWith('const base45=')));
for(const file of ['data/campaign.js','engine/hm-core.js','engine/ui298.js'])run(fs.readFileSync(file,'utf8'));
c.hmRender=()=>{};
const tx=read('dev936').split('/* dev973: commit a story mission answer')[1];
run(tx.slice(tx.indexOf('(()=>{'),tx.indexOf('})();')+5));
const api=run('HMStoryMission298'),episodes=run('HMCore.episodes');
const story=read('dev1241');run(story.slice(0,story.indexOf('\n(()=>{')));
const specs=run('HMStory1241.specs');
for(const [i,e] of episodes.entries()){
 const spec=specs[e.id];a.equal(spec.steps.length,5);a.ok(spec.intro&&spec.finish&&spec.ending);
 if(spec.next)a.ok(fs.existsSync(spec.next));
 c.s={grade:'6',units:{},logs:[]};
 c.hmRun={owner:c.s,id:e.id,choice:0};
 c.missionQuestion484(c.hmRun);c.missionSave485(c.hmRun);
 for(let j=0;j<5;j++){
  c.s=JSON.parse(stored);c.hmRun={owner:c.s,id:e.id,choice:0};
  const q=c.missionQuestion484(c.hmRun);
  a.equal(c.hmRun.progress484,j);
  a.equal(q.options.filter(v=>api.correct(q,v)).length,1,e.id+' '+q.text);
  if(q.key==='ratio45'){
   a.ok(api.correct(q,q.answer.replace('：',':')));
   a.ok(!api.correct(q,'9：1'));
  }
  const chosen=q.options.indexOf(q.answer);a.ok(chosen>=0);
  if(j===2){
   fail=true;a.equal(c.hmMissionAnswer298(chosen),false);fail=false;
   a.equal(c.hmRun.progress484,j);a.equal(c.s.logs.length,j);
  }
  c.hmMissionAnswer298(chosen);
  a.equal(c.hmRun.progress484,j+1);a.equal(c.s.logs.length,j+1);
 }
 a.ok(c.hmRun.mission298);c.hmMissionAnswer298(0);a.equal(c.s.logs.length,5);
}
const id=episodes[0].id,checkpoint=c.s.hmMission485[episodes.at(-1).id];
checkpoint.progress=2;checkpoint.questions[2].options=['invalid'];
c.s.hmMission485[id]=checkpoint;
const snapshot=JSON.stringify(checkpoint),resume={id,owner:c.s};
const repaired=c.missionQuestion484(resume);
a.equal(resume.progress484,2);a.ok(repaired.options.includes(repaired.answer));
a.equal(JSON.stringify(checkpoint),snapshot);
for(const j of [0,1,3,4])a.equal(resume.questions484[j],checkpoint.questions[j]);
console.log('PASS 35 mission definitions, 175 answers and reloads, 35 failed saves and retries');
// Retry a contextual question after reopening the saved mission. Preserve first-attempt scoring.
{
 const status={},portrait={};
 Object.assign(c,{$:id=>({missionStatus298:status,missionPortrait487:portrait})[id],learningPortrait292:()=>'',outfit240:()=>''});
 for(const e of episodes)for(const [key,text,answer,op] of [
  ['add','2 ＋ 3 は？','5','2 ＋ 3'],['sub','8 − 3 は？','5','8 − 3'],
  ['add43','12 ＋ 26 は？','38','12 ＋ 26'],['sub43','57 − 24 は？','33','57 − 24']
 ]){
  const q=run('HMStory1241').contextualQuestion({key,text,answer,hint:'ヒント',options:['0',answer]},e.id);
  c.units[key]={};c.s={grade:key.endsWith('43')?'2':'1',units:{},logs:[]};
  c.hmRun={owner:c.s,id:e.id,choice:0,questions484:Array(5).fill(q)};
  c.missionSave485(c.hmRun);c.s=JSON.parse(stored);c.hmRun={owner:c.s,id:e.id,choice:0};
  c.hmMissionAnswer298(0);
  a.ok(status.textContent.includes(op),e.id+' '+status.textContent);
  a.ok(!status.textContent.includes('= '+answer));a.equal(c.s.logs.length,0);
  c.s=JSON.parse(stored);c.hmRun={owner:c.s,id:e.id,choice:0};
  c.hmMissionAnswer298(1);a.equal(c.hmRun.progress484,1);a.equal(c.s.logs[0].c,0);
 }
}
console.log('PASS contextual retry hints and first-attempt scoring across 35 missions');
