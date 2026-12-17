const curData=process.argv[3];
const fs=require('fs'),vm=require('vm'),ok=require('assert/strict');
function load(dir){
 const read=n=>fs.readFileSync(dir+'/engine/'+n+'.js','utf8');
 const ctx=vm.createContext({hmStart(){},hmRender(){},hmNext(){},hmScene:(_,cast)=>cast,HMArt254:{ribbon:['','']}}),run=s=>vm.runInContext(s,ctx);
 run(fs.readFileSync(curData+'/data/campaign.js','utf8'));
 for(let n of ['hm-life','hm-core','hm-ribbon-expression',342,343,344,345,401,402,403,404,405,406,407,408])run(read(typeof n==='number'?'story'+n:n).split('const render342=')[0]);
 return {ctx,run,read,eps:run('HMCore.episodes')};
}
const [old,cur]=process.argv.slice(2).map(load),{ctx,run,eps,read}=cur;
let fixed=0,added=0,count=0;const images=new Set();
function key(c,e,i){return c.ctx.hmRibbonStoryKey(e.lines[i][1],e.id,i)}
for(const [j,e] of eps.entries()){
 let k=0;
 const before=old.eps[j];
 for(const [i,line] of e.lines.entries()){
 const orig=String(line)===String(before.lines[k]);
 if(line[0]==='リボン'){
 const mood=key(cur,e,i);
 if(orig){ok.equal(mood,key(old,before,k));fixed++}
 else{added++;ok(!mood.endsWith('normal'));const id=ctx.hmScene('',mood)[0];images.add(ctx.HMArt254[id][0])}
 }
 if(orig)k++;
 count++;
 }
 ok.equal(k,before.lines.length)
}
ok.equal(added,15);ok.equal(count,343);
const panel=()=>({children:[],style:{},isConnected:true,append(...v){this.children.push(...v)},replaceChildren(...v){this.children=v}});
let p,back,end,pick,unlock;
Object.assign(ctx,{s:{},document:{createElement:panel},app:{querySelector:()=>p},window:{scrollTo(){}},stopStoryVoice611(){},HMAssets:{scene:()=>''},HMCG710:{'cg780-c5e4.webp':['cg']},Image:class{addEventListener(){}},hmState:()=>({completed:eps.map(e=>e.id)}),valid:()=>true,node:(tag,cls,textContent)=>Object.assign(panel(),{textContent}),btn:(textContent,onclick)=>({textContent,onclick}),gallery:()=>end++,frame:()=>p=panel(),storyCG775:()=>null,hmSpeakerKey636:x=>x,hmKnightSpeaker580:n=>['月光の騎士','セレナイト'].includes(n),hmKnightListening581:()=>'',hmKnightPortrait949:()=>'',hmFlareStoryKey:()=>'',hmFloraStoryKey:()=>'',hmLunaStoryKey:()=>'',hmStellaStoryKey:()=>'',hmMityExpression271:()=>''});
ctx.hmPage=ctx.home=ctx.hmAudioSettings=ctx.window.addEventListener=ctx.document.addEventListener=()=>{};
run(read('hm-music'));let heard;
ctx.frame=()=>{heard=run("HMMusic.forPage('')");return p=panel()};
ctx.owner=ctx.s;ctx.node=(...args)=>Object.assign(panel(),{textContent:args[2],querySelector:()=>null});
run(read('dev780').split('\n(()=>{')[0]);run(read('dev759').split(' function replay(e,i)')[1].split(' hmDiary=')[0].replace(/^\{/,'function replay(e,i){'));
const buttons=()=>p.children.at(-1).children.at(-1).children;
for(const e of eps){
 end=0;ctx.replay(e,0);
 function check(i){ctx.hmRun={id:e.id,line:i};ctx.title=e.title;ok.equal(run('HMMusic.replay1258'),null);ok.equal(heard,run('HMMusic.forPage(title)'));ok.equal(p.children.at(-1).children[1].textContent,e.lines[i][1])}
 for(let i=0;i<e.lines.length;i++){check(i);if(i+1<e.lines.length)buttons()[2].onclick()}
 for(let i=e.lines.length-1;i>0;i--){buttons()[0].onclick();check(i-1)}
 ok(buttons()[0].disabled);ctx.replay(e,e.lines.length-1);
 if(e.id==='c5e4'){
 ok.equal(e.choices[0][1],'ヴィオラが 小さな 声で 歌いだした。');ok.equal(e.choices[1][1],'ふたりの 歌が 海に ひびいた。');
 for(let i of [0,1]){
 ctx.replay(e,e.lines.length-1);buttons()[2].onclick();buttons()[i].onclick();
 ok.equal(p.children.at(-1).children[1].textContent,e.choices[i][1]);buttons()[1].onclick();
 pick=null;ctx.opts={e,owner:ctx.s,mode:'story',choice:null,pick:k=>pick=k};run('HMBranch780.show(opts)');buttons()[i].onclick();ok.equal(pick,i)
 }
 ok.equal(end,2)
 }else{buttons()[2].onclick();ok.equal(end,1)}
}
ok.equal(JSON.stringify(ctx.s),'{}');console.log(JSON.stringify({count,fixed,added,images:[...images],episodes:eps.length}))
