const a=require('node:assert/strict'),vm=require('node:vm');
const src=require('fs').readFileSync('engine/dev746.js','utf8');
for(const key of ['games','books']){
 let click,focus=0,back=0,grade;
 const entry={textContent:'どうぶつバス',focus(opts){a.ok(opts.preventScroll);focus++}};
 const body={scrollTop:360,isConnected:true,contains:b=>b===entry,addEventListener(type,fn,capture){a.equal(type,'click');a.ok(capture);click=fn}};
 const list={scrollTop:0,querySelector(q){a.equal(q,'[data-view746="'+key+'"]');return {querySelectorAll:()=>[entry]}}};
 const c={s:{grade:1},view:key,body,app:{querySelector:()=>list},gradeMenu45:g=>grade=g,studyReturn630(){back++}};
 vm.runInNewContext(src.slice(src.indexOf(' function rememberActivity'),src.indexOf(' const base=gradeMenu45'))+'rememberActivity(body)',c);
 const launch=()=>click({target:{closest:()=>entry}});
 launch();c.view='quick';c.studyReturn630();
 a.equal(c.view,key);a.equal(list.scrollTop,360);a.equal(focus,1);
 list.scrollTop=0;c.studyReturn630();a.equal(list.scrollTop,0);a.equal(focus,1);
 launch();c.s={grade:4};c.studyReturn630();a.equal(grade,4);a.equal(back,2);a.equal(focus,1);
}
console.log('PASS activity tab, scroll, focus, one-time return and profile switch');
