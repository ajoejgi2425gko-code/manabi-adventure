const a=require('node:assert/strict'),vm=require('node:vm');
const src=require('fs').readFileSync('engine/dev746.js','utf8');
for(const key of ['games','books']){
 let click,focus=0,back=0,grade;
 const entry={textContent:'どうぶつバス',focus(opts){a.ok(opts.preventScroll);focus++}};
 const peers=key==='books'?[{textContent:entry.textContent,focus(){a.fail('wrong unit')}},entry]:[entry];
 const body={querySelectorAll:()=>peers,scrollTop:360,isConnected:true,contains:b=>b===entry,addEventListener(type,fn,capture){a.equal(type,'click');a.ok(capture);click=fn}};
 const list={scrollTop:0,querySelector(q){a.equal(q,'[data-view746="'+key+'"]');return {querySelectorAll:()=>peers}}};
 const c={s:{grade:1},view:key,body,app:{querySelector:()=>list},gradeMenu45:g=>grade=g,studyReturn630(){back++}};
 vm.runInNewContext(src.slice(src.indexOf(' function rememberActivity'),src.indexOf(' const base=gradeMenu45'))+'rememberActivity(body)',c);
 const launch=()=>click({target:{closest:()=>entry}});
 launch();c.view='quick';c.studyReturn630();
 a.equal(c.view,key);a.equal(list.scrollTop,360);a.equal(focus,1);
 list.scrollTop=0;c.studyReturn630();a.equal(list.scrollTop,0);a.equal(focus,1);
 launch();c.s={grade:4};c.studyReturn630();a.equal(grade,4);a.equal(back,2);a.equal(focus,1);
}
console.log('PASS activity tab, scroll, focus, one-time return and profile switch');
// Exercise the existing back-button binding against all three language game templates.
const read=name=>require('fs').readFileSync('engine/'+name+'.js','utf8');
const code=read('dev691'),templates=read('part-20').split('\n');
const start=code.indexOf("p.querySelectorAll('button[onclick=\"subjectOpen71(0)");
const bind=code.slice(start,code.indexOf('});}',start)+3);
for(const game of ['partRender138','sentRender139','feelRender140']){
 const line=templates.find(l=>l.startsWith('function '+game+'('));
 const action=line.match(/onclick="(gradeMenu45[^"]+)"/)[1];
 const button={};let exits=0;
 vm.runInNewContext(bind,{p:{querySelectorAll(selector){
  return selector.split('],').some(part=>part.includes('onclick="'+action+'"'))?[button]:[];
 }},leaveStudy630(){exits++}});
 button.onclick();a.equal(exits,1,game);
}
console.log('PASS language game back buttons');
