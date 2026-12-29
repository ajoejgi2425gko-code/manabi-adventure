const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync('engine/'+f+'.js','utf8');
const events=new EventTarget(),listeners={},media={matches:true,addEventListener(_,fn){this.change=fn}};
let inert=false,focused=0,ghost=0,drops=0;
const main={hasAttribute:()=>inert,setAttribute(){inert=true},removeAttribute(){inert=false}};
const status={},button={},gate={contains:t=>t===button,addEventListener(){},querySelector:k=>k==='button'?button:status,showModal(){this.open=true},close(){this.open=false},focus(){}};
const el=()=>({isConnected:true,style:{},on:{},addEventListener(k,f){this.on[k]=f},setPointerCapture(id){this.id=id},hasPointerCapture(id){return id===this.id},releasePointerCapture(){this.id=null},getBoundingClientRect:()=>({left:0,top:0,right:200,bottom:200,width:200,height:200})});
const source=el(),svg=el(),session={q:{game:'clock'},attempts:2};
const c={session,hour:12,minute:0,Event,screen:{},navigator:{maxTouchPoints:0},home(){},roomOpen61(){},hmPersonalRoom(){},
 matchMedia:q=>q.includes('orientation')?media:{matches:false},
 document:{activeElement:{isConnected:true,focus(){focused++}},body:{append(){ghost++}},getElementById:()=>gate,querySelector:()=>main,createElement:()=>({style:{},remove(){ghost--},firstElementChild:{}})},
 $:()=>({querySelector:()=>svg}),clockArt:()=>'',addEventListener(k,f){if(k==='hmPracticeCancel1387')events.addEventListener(k,f);else listeners[k]=f},
 removeEventListener:events.removeEventListener.bind(events),dispatchEvent:events.dispatchEvent.bind(events)};
c.window=c;vm.createContext(c);
const part=read('part-02');
vm.runInContext(part.slice(part.indexOf('function drag('),part.indexOf('gamePaint=function()')),c);
vm.runInContext(read('dev724'),c);
c.drag(source,el(),()=>drops++);c.clockDrag();
const pointer=(el,k,x,y)=>el.on['pointer'+k]({pointerId:1,button:0,isPrimary:true,clientX:x,clientY:y,preventDefault(){}});
for(const el of [source,svg]){
 pointer(el,'down',100,45);assert.equal(el.id,1);
 media.matches=false;media.change();assert(inert&&gate.open);assert.equal(el.id,null);assert.equal(ghost,0);
 let blocked=0;
 for(const k of ['pointermove','pointerup','touchmove','click','keydown'])listeners[k]({target:el,preventDefault(){},stopImmediatePropagation(){blocked++}});
 assert.equal(blocked,5);media.matches=true;media.change();assert(!inert&&!gate.open);
 pointer(el,'move',145,100);pointer(el,'up',145,100);
 assert.equal(drops,0);assert.equal(c.hour,12);assert.equal(c.session,session);assert.equal(session.attempts,2);
}
assert.equal(focused,2);
pointer(source,'down',10,10);pointer(source,'up',20,20);assert.equal(drops,1);assert.equal(ghost,0);
pointer(svg,'down',100,55);pointer(svg,'move',145,100);pointer(svg,'up',145,100);assert.equal(c.hour,3);
console.log('PASS orientation gate, drag cancellation, focus and resumed input');
