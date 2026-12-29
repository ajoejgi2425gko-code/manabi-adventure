const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const lines=n=>fs.readFileSync('engine/part-0'+n+'.js','utf8').split('\n');
const source=lines(2),handlers={},buttons=[],nodes={},svg={isConnected:true,style:{},getBoundingClientRect:()=>({left:0,top:0,width:200,height:200}),addEventListener:(k,f)=>handlers[k]=f,setPointerCapture(){}};
const choices={isConnected:true,set innerHTML(html){
 buttons.length=0;
 for(const key of Object.keys(nodes))delete nodes[key];
 for(const [,id] of html.matchAll(/id="([^"]+)"/g))nodes[id]={append:b=>buttons.push(b),insertAdjacentHTML(_,html){this.example=html}};
}};
let score=0,miss=0;
const c={hour:12,minute:0,session:{q:{game:'clock'}},$:id=>id==='play'?{querySelector:()=>svg}:nodes[id],
 document:{createElement:()=>({dataset:{},firstElementChild:{}}),querySelector:()=>choices,querySelectorAll:()=>buttons},
 v4Render(){},shuffle:x=>x,drag(){},answer(){score++;c.session.locked=true},hint(){miss++}};
vm.createContext(c);
vm.runInContext([lines(1).find(l=>l.startsWith('function clockArt(')),source.slice(source.findIndex(l=>l.startsWith('function clockDrag')),source.findIndex(l=>l.startsWith('gamePaint=function'))).join('\n'),...source.filter(l=>/^(let letters=|function addLetter|renderQ=function)/.test(l))].join('\n'),c);
c.clockDrag();
function pointer(kind,x,y){handlers['pointer'+kind]({isPrimary:true,pointerId:1,clientX:x,clientY:y,preventDefault(){}})}
for(const offset of [45,65]){
 c.hour=12;c.minute=0;
 pointer('down',100,100-offset);pointer('move',100,100);pointer('move',102,103);
 assert.deepEqual([c.hour,c.minute],[12,0]);
 pointer('move',100,100+offset);
 assert.deepEqual([c.hour,c.minute],[12,0]);
 pointer('move',100-offset,100);pointer('up');
 assert.deepEqual([c.hour,c.minute],offset===45?[3,0]:[12,15]);
}
c.hour=12;c.minute=0;
pointer('down',100,55);pointer('move',145,100);pointer('up');
assert.deepEqual([c.hour,c.minute],[3,0]);
c.hour=12;pointer('down',100,35);pointer('move',35,100);pointer('up');
assert.deepEqual([c.hour,c.minute],[11,45]);
pointer('down',35,100);c.session=null;pointer('move',100,35);
assert.deepEqual([c.hour,c.minute],[11,45]);
for(const word of ['とまと','▲■']){
 c.session={q:{game:'order',c:word}};c.renderQ();
 buttons[1].onclick();nodes.choice0.onclick();assert.equal(nodes.letterTarget.textContent,word[1]);
 nodes.letterUndo1386.onclick();assert(!buttons[1].disabled);assert(nodes.letterUndo1386.disabled);
 buttons.forEach(b=>b.onclick());assert.equal(nodes.letterTarget.textContent,word);
 nodes.choice0.onclick();nodes.choice0.onclick();nodes.letterReset1386.onclick();assert.equal(nodes.letterTarget.textContent,word);
}
const stale=nodes.letterUndo1386.onclick;
c.session={q:{game:'puzzle',c:'▲'}};c.renderQ();
buttons[0].onclick();stale();assert.equal(nodes.letterTarget.textContent,'●');assert.match(nodes.letterTarget.example,/▲/);
nodes.choice0.onclick();buttons[1].onclick();nodes.choice0.onclick();
assert.equal(score,3);assert.equal(miss,3);
console.log('PASS clock drag, stale events, retry, undo, duplicate letters and shape matching');
// Exercise the same numeric generators and choice filters as ordinary practice.
{
 const fs=require('node:fs'),vm=require('node:vm'),check=require('node:assert/strict');
 const read=n=>fs.readFileSync('engine/'+n+'.js','utf8');
 let values=[];
 const c=vm.createContext({window:{},units:{},grades45:{3:[],4:[],5:[],6:[]},learningPortrait292(){},
  question(){},shuffle:x=>x,r:(lo,hi)=>values.shift()??lo});
 const run=s=>vm.runInContext(s,c);
 run(read('part-00').split('\n').find(l=>l.startsWith('function make(')));
 const code=read('part-20');
 run(code.slice(code.indexOf('function spec46('),code.indexOf('// Original vocabulary')));
 run(read('dev980'));
 function verify(key,input,answer,step){
  values=input;const q=c.question(key);
  check.equal(q.c,answer);check.equal(new Set(q.opts).size,3);check(q.opts.includes(answer));
  check(q.detail.includes(step),q.t+' '+q.detail);
 }
 for(let h=1;h<=10;h++)for(let m=10;m<=50;m+=10){
  const t=h*60+m+20;
  verify('clock46',[2,2,2,2,h,m/10],Math.floor(t/60)+'時'+t%60+'分',m<40?m+' ＋ 20':(h+1)+'時まで '+(60-m)+'分');
 }
 for(let kg=2;kg<=9;kg++)for(let g=200;g<=900;g+=100)
  verify('weight46',[kg,g/100],kg*1000+g,kg+' × 1000 に '+g);
 for(let n=1;n<=9;n++){
  for(const m of [1,500,999])verify('length980',[n,m],n*1000+m,n+' × 1000 に '+m);
  verify('areaunit980',[n],n*10000,n+' × 10000');
 }
 console.log('PASS 150 practice cases: time, mass, distance and area');
}
