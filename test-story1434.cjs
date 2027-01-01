// Verify the final campaign data, including scripts loaded after part1309.
const assert=require('node:assert/strict');
const fs=require('fs'),vm=require('vm'),read=f=>fs.readFileSync(f,'utf8'),c={};c.window=c;const run=s=>vm.runInNewContext(s,c);for(const f of ['data/campaign','engine/hm-life','engine/hm-core',...Array.from({length:8},(_,i)=>'engine/story'+(401+i)),'engine/part1309','engine/aqua-awakening1276','engine/flare-awakening1277','engine/flora-awakening1279','engine/story-continuity1288','engine/ruby332','engine/ruby419'])run(read(f+'.js'));
const [es,r]=run('[HMCore.episodes,HMStoryRuby419]');
const shadows=Object.values(run('HMPart1309.shadows'));
const ui=read('engine/ui298.js'),story=read('engine/dev1241.js'),inline=read('engine/dev1215.js');
c.s={grade:'1'};c.save=()=>true;
run(read('engine/story-grade1434.js'));
run(read('engine/school1425.js').split('})();')[0]+'})();');
run(ui.split('function missionNotice1409')[0]);
run(story.split(' // The original illustration')[0]+'})();');
run(inline.slice(inline.indexOf(' function inlineQuestion'),inline.indexOf(' const renderStory=')));
const [grades,study]=run('[HMGrade1434,HMStudy1425]');
assert.equal(es.length,55);
assert.equal(es.filter(e=>e.quiz).length,20);
assert.equal(grades.voice('1/4 ＋ 2/4'),'4ぶんの1 たす 4ぶんの2');
// Supply deterministic samples at the shared question generator boundary.
c.question=k=>{
 const [t,v]=({add:['4 ＋ 3 は？',7],sub:['6 − 2 は？',4],add43:['23 ＋ 32 は？',55],sub43:['64 − 21 は？',43],div45:['24 ÷ 6 は？',4],frac45:['1/5 ＋ 2/5 は？（分母はそのまま）','3/5']})[k]||['森 の よみは？','もり'];
 return {t,c:v,opts:[v,'0','1']};
};
const voice=read('engine/dev1107.js');
run(voice.slice(voice.indexOf('readStory611=function'),voice.indexOf('hmRead=readStory611;')));
c.stopStoryVoice611=()=>{};
const node=()=>({classList:{add(){}},setAttribute(){},append(...a){this.items.push(...a)},items:[],replaceChildren(...a){this.items=a},before(b){this.status=b},focus(){},isConnected:true});
c.make=node;c.button=(label,click)=>Object.assign(node(),{label,click});
for(const e of es){
 const texts=new Set();
 for(const grade of ['1','2','3']){
  c.s.grade=grade;
  if(e.quiz){
   const q=grades.inline(e,grade);
   assert.equal(q.at,e.quiz.at);
   assert.equal(new Set(q.options).size,3);
   assert.equal(q.options[q.correct],q.answer);
   assert.ok(q.hint&&q.why);
   texts.add(q.text);
   const controls=node(),prompt=node(),dialog=node(),moves=[],audio=[];
   dialog.querySelector=x=>x.includes('Controls')?controls:prompt;
   c.app={querySelector:()=>dialog};
   c.hmRun={id:e.id,line:q.at,owner:c.s};
   c.play=(who,t)=>audio.push(t);
   c.s.voiceEnabled1107=false;c.readStory611();assert.equal(audio.length,0);
   c.s.voiceEnabled1107=true;c.readStory611();assert.equal(audio.pop(),grades.voice(q.text));c.hmNext=x=>moves.push(x);c.speak=t=>audio.push(t);
   c.inlineQuestion(c.hmRun,e);
   assert.equal(prompt.textContent,q.text);
   controls.items.at(-1).click();assert.equal(audio.pop(),grades.voice(q.text));
   controls.items[1+(q.correct+1)%3].click();assert.equal(controls.status.textContent,q.hint);
   controls.items[1+q.correct].click();assert.ok(controls.status.textContent.endsWith(q.why));
   assert.deepEqual(moves,[]);
   const next=controls.items.at(-1);next.click();next.click();assert.deepEqual(moves,[1]);
  }else{
   const p={id:e.id};
   c.missionQuestion484(p);
   p.questions484.forEach((q,j)=>{
    assert.ok(q.options.includes(q.answer));
    if(j===2||j===4){
     assert.equal(q.key,['','read43','kanji47_2','kanji47_3'][grade]);
     assert.doesNotMatch(study.prompt({k:q.key,q:{t:q.text}}),/森|もり/);
    }else{
     assert.ok(q.why&&q.hint,e.id+' '+q.key);
     if(grade==='2'&&j===3)assert.equal(q.key,'mul44');
     if(grade==='3')assert.match(q.key,/^(div|frac)45$/);
    }
   });
   p.progress484=2;p.miss486=true;p.elapsed488=500;c.missionSave485(p);
   c.s.grade=grade==='3'?'1':'3';
   for(const resumed of [p,{id:e.id}]){
    const q=c.missionQuestion484(resumed);
    assert.equal(resumed.progress484,2);
    assert.equal(resumed.questions484[0],c.s.hmMission485[e.id].questions[0]);
    assert.equal(q.key,grade==='3'?'read43':'kanji47_3');
    assert.equal(resumed.miss486,false);assert.equal(resumed.elapsed488,0);
   }
   delete c.s.hmMission485[e.id];
  }
 }
 if(e.quiz)assert.equal(texts.size,3,e.id);
}
console.log('55 episodes × 3 grades: story questions, inline feedback, grade changes OK');

// Check the final 55-episode order, including the inserted illustrated chapters.
const artSource=read('engine/hm-ui.js');
Object.assign(c,{hmScene:(_,keys)=>keys,hmRun:null,outfit240:()=>0,
 sprites240:['assets/ch-ribbon-casual.webp'],mity239:'assets/mity-normal.webp',hmMityExpression271:()=>'mity'});
run(artSource.split('function hmCG259')[0]);
for(const f of ['hm-ribbon-expression','story-expressions1285','aqua-costume1287'])run(read('engine/'+f+'.js'));
const art=run('HMArt254'),base=read('engine/dev753.js'),chapter=read('engine/dev1241.js');
const start=base.indexOf('const storyArt753=');
run(base.slice(start,base.indexOf('if(typeof app',start)));
run(chapter.slice(chapter.indexOf('const storyCG=storyCG775'),chapter.indexOf('// Replay has its own scene')));
assert.equal(c.hmSpeakerKey636('ルル'),'ルル');
assert.equal(c.hmSpeakerKey636('ハートミネラルリボンちゃん'),'リボン');
const gates={アクア:['c1e4',4],フレア:['c2e4',6],フローラ:['c3e4',6],ルーナ:['c4e2',5],ステラ:['c5e2',5]};
const selectors={リボン:c.hmRibbonStoryKey,アクア:(_,id)=>id==='c1e4'?'aquaMagic':'aqua',
 フレア:c.hmFlareStoryKey,フローラ:c.hmFloraStoryKey,ルーナ:c.hmLunaStoryKey,ステラ:c.hmStellaStoryKey};
let lines=0,portraits=0,images=0;
const checked=new Set();
function verify(file){
 if(!checked.has(file))assert.ok(fs.existsSync(file),file);
 checked.add(file);
}
for(const e of es)for(const [i,[who,text]] of e.lines.entries()){
 lines++;
 const file=c.storyCG775(e,i);
 if(['c1e3','c2e1','c2e2','c2e3','c3e2','c3e3','c4e1','c5e1'].includes(e.id))assert.equal(file,null,e.id);
 if(file){verify('assets/'+file);images++}
 if(e.illustration){
  const view=e.illustration(i,true);
  assert.equal(view.portrait,e.illustration(i).portrait);
  for(const [,src] of view.portrait.matchAll(/src="([^"]+)"/g)){
   verify(src);
   assert.doesNotMatch(src,/-(magic|determined)\b/);
  }
  continue;
 }
 if(!Object.hasOwn(selectors,who))continue;
 const key=selectors[who](text,e.id,i);
 c.hmRun={owner:c.s,id:e.id,line:i};
 const live=c.hmScene(e.scene,key);
 c.hmRun={owner:c.s,id:'c1e4',line:i===0?5:0};
 assert.deepEqual(c.hmScene(e.scene,key,{episode:e,index:i}),live);
 for(const k of live)verify(art[k][0]);
 const src=art[live[0]][0];portraits++;
 if(gates[who]){
  const [id,at]=gates[who];
  if(e.id===id&&i===at)assert.match(text,/プリズムチェンジ/);
  if(e.id<id||e.id===id&&i<at)assert.match(src,/casual/,e.id+' '+i);
  if(e.id===id&&i>=at)assert.doesNotMatch(src,/casual/);
 }
 if(['c1e5','c4e5','c5e3','c5e4'].includes(e.id))assert.match(src,/casual/);
 if(e.id==='c2e5')assert.match(src,who==='リボン'?/-ball-/:/casual/);
}
console.log('55 episodes:',lines,'lines,',portraits,'speaker costumes,',images,'CG selections');
