const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=n=>fs.readFileSync('engine/'+n+'.js','utf8');
let mode,stored,alert,reply,img,renders=0,calls=0;
const list={querySelector:q=>q==='.failure1399'?alert:button};
const button={after:n=>{assert.ok(!alert);alert=n}};
const panel={classList:{add(){}},querySelector:q=>q.startsWith('#')?reply:img};
const noop=()=>{};
const c=vm.createContext({
 HMDisplay311:require('./engine/display311'),HMRewards310:require('./engine/rewards310'),
 hmState:()=>({adventure:{cleared:Object.keys(c.HMRewards310.items)}}),
 save(){calls++;if(mode==='throw')throw Error('quota');if(!mode)return false;stored=JSON.stringify(c.s);return true},
 openTreasure(){renders++;alert=null},
 document:{getElementById:()=>reply,createElement:()=>({setAttribute(k,v){this[k]=v},remove(){alert=null}})},
 app:{querySelector:q=>q.includes('treasureList')?list:q.includes('img')?img:panel,
 set innerHTML(html){reply={};img={src:html.match(/<img src="([^"]+)/)[1]}}},
 garden242:noop,album242:noop,finishPartial:noop,mity239:'normal',nav230:noop,HMShell1047:noop
});
const run=s=>vm.runInContext(s,c);
run(read('dev808'));
const src=read('dev1004');
run(src.slice(src.indexOf(' hmDisplayToggle311=function'),src.indexOf(' const page=hmPage;')));
run(read('companion-system'));run(read('dev1096'));
function retry(key,prior,action,check){
 c.s={wallet:800,dress:{color:'pink'},...(prior?{[key]:prior}:{})};
 const before=JSON.stringify(c.s);
 for(mode of [false,'throw']){
  action();assert.equal(JSON.stringify(c.s),before);assert.equal(c.s[key],prior);check();
 }
 mode=true;action();c.s=JSON.parse(stored);
 assert.equal(c.s.wallet,800);assert.equal(c.s.dress.color,'pink');
}
for(const id of Object.keys(c.HMRewards310.items)){
 for(const prior of [undefined,[id]]){
  const n=renders;
  retry('hmDisplay311',prior,()=>c.hmDisplayToggle311(id),()=>{
   assert.equal(renders,n);assert.equal(alert.role,'alert');assert.match(alert.textContent,/もういちど/);
  });
  assert.equal(renders,n+1);assert.deepEqual(c.s.hmDisplay311,prior?[]:[id]);
 }
}
c.s.hmDisplay311=['tree','star','dream'];
const count=calls;c.hmDisplayToggle311('pond');c.hmDisplayToggle311('unknown');assert.equal(calls,count);
for(let i=0;i<3;i++)for(let j=0;j<2;j++)for(const prior of [undefined,[1-j,1-j,1-j]]){
 let initial;
 retry('companion247',prior,()=>{
  if(!initial){c.companion247(i);initial=img.src}
  c.companionChoose247(i,j);
 },()=>{assert.match(reply.textContent,/もういちど/);assert.equal(img.src,initial)});
 const expected=prior?prior.slice():[null,null,null];expected[i]=j;
 assert.deepEqual(c.s.companion247,expected);
 const answer=run('Companion247.scenes['+i+'].replies['+j+']');
 assert.equal(reply.textContent,answer);c.companion247(i);assert.equal(reply.textContent,answer);
 assert.match(img.src,i===1?/wink/:/happy/);
 const n=calls;c.companionChoose247((i+1)%3,j);c.s={};c.companionChoose247(i,j);assert.equal(calls,n);
}
console.log('PASS treasure 5 x add/remove, companion 6 x first/change, false/throw/retry/reload');
