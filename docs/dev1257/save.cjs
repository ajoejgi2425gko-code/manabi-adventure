const vm=require('vm'),fs=require('fs'),a=require('assert/strict'),root=process.argv[2]||'.';
const file=n=>fs.readFileSync(root+'/engine/'+n+'.js','utf8'),lines=(n,from,to)=>file(n).split('\n').slice(from-1,to).join('\n');
const data=new Map(),initial={grade:'1',units:{},logs:[],items:[],hmEconomy:{jewels:42,xp:21}};
let fail=false,button=true,commits=0;
const storage={getItem:k=>data.get(k)||null,setItem(k,v){if(fail)throw Error('quota');data.set(k,v);if(k==='manabi-v229-profiles')commits++}};
function boot(){
 const panel={isConnected:true,prepend(){},querySelector(){return null},insertAdjacentHTML(){}};
 const c=vm.createContext({localStorage:storage,s:structuredClone(initial),initial,window:{},app:{querySelector:k=>k.startsWith('button')&&!button?null:panel},document:{getElementById:()=>null,createElement:()=>({setAttribute(){}})},$:()=>({}),hmRun:null,save(){},hmScene(){},hmPage(){},hmRender(){},hmTitle293(){},hmChapters(){}});
 const run=s=>vm.runInContext(s,c);
 run(file('part-07').split('function switchProfile(')[0]);run(fs.readFileSync(root+'/data/campaign.js','utf8'));
 for(const n of ['hm-life','hm-core','economy295',401,402,403,404,405,406,407,408])run(file(typeof n==='number'?'story'+n:n));
 run(lines('hm-ui',23,24)+'\n'+file('hm-ui').split('\n').find(l=>l.startsWith('function hmFinish(')));run(lines('ui295',1,2));
 const mission=file('ui298'),start=mission.indexOf('const HMStoryMission298='),end=mission.indexOf('function missionTick488(');
 const finish=mission.indexOf('const finish298='),after=mission.indexOf('// Direct return',finish);
 a.ok(start>=0&&end>start&&finish>end&&after>finish);
 run(mission.slice(start,end)+'\n'+mission.slice(finish,after));
 run(lines('ui341',5,5));run(file('dev856'));
 run(file('dev936').split('/* dev972:')[1].split('*/').slice(1).join('*/').split('/* dev973:')[0]);
 return Object.assign(c,{episodes:run('HMCore.episodes'),reload:id=>c.window.hmResumeStoryCheckpoint1216(id)});
}
let c=boot(),recovered=0;
const ids=c.episodes.map(e=>e.id);
c.s.hmCampaign={life:{rescued:ids},battle:true,garden:true};
const questions=Array.from({length:5},()=>({text:'1',answer:'1',options:[],hint:''}));
for(const [j,id] of ids.entries()){
 const e=c.episodes[j],choice=id==='c5e4'?1:0;
 const start=(line,pick)=>{c.hmRun={id,owner:c.s,line,choice:pick,linear341:true,branchDone780:id==='c5e4'};c.hmRender()};
 start(1,null);c.episodes[j].lines.unshift(['テスト','挿入']);c.hmRun=null;a.ok(c.reload(id));a.equal(c.hmRun.line,2);c.episodes[j].lines.shift();
 const extra={c1e2:4,c2e1:4,c3e1:4,c4e1:3,c5e5:5,c6e1:4,c7e3:4}[id];
 if(extra){const line=e.lines.length-extra;
 for(const pick of [null,0]){c.s.hmStoryResume971={id,line,choice:pick};c.hmRun=null;a.ok(c.reload(id));a.equal(c.hmRun.line,pick===null?line:e.lines.length)}
 recovered++}
 c.s.hmMission485={[id]:{grade:'1',questions,progress:5}};
 start(e.lines.length,choice);a.equal(c.s.hmStoryResume971.anchor1257,'end');c.save();
 c=boot();a.ok(c.reload(id));a.equal(c.hmRun.line,e.lines.length);a.equal(c.hmRun.choice,choice);c.hmRun.linear341=true;c.missionQuestion484(c.hmRun);a.ok(c.hmRun.mission298);
 const before=JSON.stringify(c.s);button=false;a.equal(c.hmFinish(),false);button=true;a.equal(JSON.stringify(c.s),before);
 fail=true;a.equal(c.hmFinish(),false);fail=false;a.equal(JSON.stringify(c.s),before);a.equal(c.hmRun.owner,c.s);a.equal(c.hmRun.line,e.lines.length);
 const n=commits;c.hmFinish();c.hmFinish();a.equal(commits,n+1);
 c=boot();a.equal(c.hmState().completed.length,j+1);a.equal(c.hmState().choices[id],choice);a.equal(c.s.hmStoryResume971,undefined);a.ok(!c.s.hmMission485[id]);a.ok(!c.reload(id));
 start(e.lines.length,1-choice);c.hmRun.mission298=true;c.hmFinish();a.equal(c.hmState().choices[id],choice);a.equal(c.hmWallet295().jewels,42);a.equal(c.hmWallet295().xp,21)
}
c=boot();a.equal(c.hmState().completed.length,35);a.equal(recovered,7);
console.log('PASS 35 episodes: resume, insert, terminal, failure/retry, double finish, reload, replay, wallet. Legacy boundaries:',recovered);
