const a=require('node:assert/strict'),vm=require('node:vm');
const read=id=>require('node:fs').readFileSync('engine/dev'+id+'.js','utf8');
const owner={grade:2,subject100:'math'},calls=[];
const host={isConnected:true,querySelector:()=>null,querySelectorAll:()=>[],prepend(b){this.b=b}};
const panel={classList:{add(){}},querySelector:()=>host};
const ctx={s:owner,button:(label,fn)=>fn,window:{scrollTo(){}},gradeMenu45:(...args)=>calls.push(args),
 app:{querySelector:q=>q.includes('quick')?{click:()=>calls.push('quick')}:panel},next(){ctx.session=null}};
const src=read(777);
vm.runInNewContext('(()=>{'+src.slice(src.indexOf('const advance=next')),ctx);
function finish(z){ctx.session=z;ctx.next();return host.b}
finish({studyGrade691:'prep',studyTab691:'lang'})();
finish({studyGrade691:4,studyTab691:'science'})();
finish({course995:{owner,g:3,t:'lang'},studyGrade691:5})();
const back=finish({course995:{owner:{},g:6,t:'lang'},studyGrade691:9});
back();
ctx.s={};back();ctx.s=owner;ctx.session={};back();ctx.session=null;host.isConnected=false;back();
a.deepEqual(calls,[['prep','lang'],'quick',['4','science'],'quick',['3','lang'],'quick',['2','math'],'quick']);
console.log('PASS school return, course, fallback, stale result and profile');
const course=read(995);
let opened=false,starts=0;
Object.assign(ctx,{keys:()=>['add'],plan:()=>({rows:[{k:'add'}],choice:{k:'sub'}}),
 E:()=>({children:[],append(...nodes){this.children.push(...nodes)}}),stateLabel:()=>'',launch:()=>starts++,
 next(){ctx.session=null}});
ctx.app.querySelector=q=>q.includes('academyTabs')?opened:host;
host.isConnected=true;
vm.runInNewContext('(()=>{'+course.slice(course.indexOf('const nextBase=next'),course.indexOf('window.HMCourse995='))+'})();',ctx);
const recommend=finish({locked:true,i:4,k:'add'}).children.at(-1);
recommend();a.equal(starts,0);
opened=true;ctx.s={};recommend();ctx.s=owner;host.isConnected=false;recommend();a.equal(starts,0);
host.isConnected=true;recommend();a.equal(starts,1);
console.log('PASS recommended lesson requires current result, profile and academy');
