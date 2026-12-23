const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=name=>fs.readFileSync('engine/'+name+'.js','utf8');
const grade=require('./engine/grade401'),growth=require('./engine/dev731'),battle=require('./engine/battle338');
const c=vm.createContext({HMCore:{episodes:Array.from({length:35},()=>({}))},hmAdventureRender(){},teaRender357(){}});
for(const name of ['story383','story387'])vm.runInContext(read(name),c);
let visible;
c.document={createElement:()=>({})};
c.app={querySelector:()=>({before(el){visible=el.textContent}})};
const render=vm.runInContext('hmAdventureRender',c);
const qs=[battle.question(false,2),battle.question(false,3),grade.battle('2',true,12),grade.battle('3',true,12),growth.question('5',true,13),growth.question('6',true,13)];
for(const id of ['pond','lantern','tree','dream','star']){
 for(const q of qs){
  const stages=new Set(), [a,op,b]=q.text.split(' ');
  for(const hp of [6,5,4,3,2,1]){
   const state={run:{id,step:0},simple338:{hp,q}};
   c.hmAdventureRun=structuredClone(state);
   visible=null;render();
   assert.ok(visible.includes(a)&&visible.includes(b));
   assert.ok(visible.includes({'＋':'ふえたら','−':'のこりは','×':'ずつ '+b+'組','÷':b+'組に 同じ 数ずつ'}[op]));
   stages.add(visible);
   assert.deepEqual(c.hmAdventureRun,state);
   assert.equal(c.context383(id,q,hp),visible);
   if(hp%2)assert.equal(c.context383(id,q,hp+1),visible);
  }
  assert.equal(stages.size,3);
 }
}
assert.equal(c.context383('unknown',qs[0]),'');
console.log('PASS 180 mission prompts across all stages and operations');
