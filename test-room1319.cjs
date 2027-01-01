const fs=require('node:fs'),vm=require('node:vm'),a=require('node:assert/strict');
const read=f=>fs.readFileSync('engine/'+f+'.js','utf8');
const code=read('dev1012'),editor=read('dev755');
const art=require('./engine/dev901.js'),size=()=>[60,50],wall=()=>false;
const c=vm.createContext({HMRoom901:art,HMRoom753:require('./engine/dev753.js'),
 roomSize526:size,roomDepth565:v=>v.layer1012??40,roomWall534:wall,
 HMRoom816:{isWindow:()=>false},HMRoomWindow772:{isCurtain:()=>false}});
vm.runInContext(code.slice(0,code.indexOf('(()=>{'))+
 code.slice(code.indexOf('function roomFigureKey1012'),code.indexOf('/* BGM volume')),c);
const id='furn662-2',copy=id+'-copy1012-3';
for(const ratio of [9/16,1,16/9,21/9]){
 for(const scale of [0.5,1,1.5,2,3]){
  const [w,h,l,,r]=art.alpha(id),u=Math.min(60/w,50/h)*scale/ratio;
  for(const x of [0,35,100]){
   const visual=c.roomDisplayX1012({id:copy,scale,x},ratio);
   const left=visual-(w/2-l)*u,right=visual+(r-w/2)*u;
   if(right-left<=100)a(left>=-1e-8&&right<=100+1e-8);
   else a(Math.abs(left+right-100)<1e-8);
  }
 }
}
const old={id:copy,scale:1,y:55},foot=v=>v.y+art.visibleFoot932(v.id,size,v.scale);
const resized=art.anchorResize935(old,{...old,scale:1.25},size,wall,v=>v);
a(Math.abs(foot(old)-foot(resized))<1e-8);
const list=[{id,layer1012:109},{id:copy},{id:'rug565'}];
const front=c.roomLayer1012(list,copy,true);
a.equal(front[0].layer1012,108);a.equal(front[1].layer1012,109);
a.equal(c.roomLayer1012(front,copy,false)[1].layer1012,6);a.equal(front[2],list[2]);
const listeners={},rect={width:200,height:100,left:0,top:0},css={};
const stage={getBoundingClientRect:()=>rect,setPointerCapture(){},addEventListener:(k,f)=>listeners[k]=f};
const node={dataset:{roomResident755:'aqua'},closest:()=>node,style:{setProperty:(k,v)=>css[k]=v},
 getBoundingClientRect:()=>({width:40,height:60,left:0,bottom:60})};
let state={figures:{aqua:{x:0,foot:45,layer:'back'}}},writes=0,redraws=0;
const adapter={owner:{},key:'aqua',read:()=>state,normalize:v=>v,write(v){state=v;writes++;return true}};
const send=(type,x,y,pointerId=1)=>listeners[type]({target:node,button:0,pointerId,clientX:x,clientY:y,preventDefault(){},stopImmediatePropagation(){}});
c.roomBindFigures1012(stage,adapter,()=>true,()=>redraws++);
send('pointerdown',20,60);send('pointerup',20,80,2);a.equal(writes,0);
send('pointerup',20,80);a.equal(state.figures.aqua.x,0);a.equal(state.figures.aqua.foot,80);
a.equal(state.figures.aqua.layer,'back');a(c.HMRoom753.undo(adapter));
send('pointerdown',20,60);send('pointerup',80,60);a.equal(state.figures.aqua.foot,45);
a.equal(state.figures.aqua.x,40);
send('pointerdown',20,60);send('pointermove',75,80);rect.width=0;send('pointerup',75,80);
a.equal(writes,3);a.equal(redraws,3);
rect.width=25;rect.height=35;c.roomPositionFigure1012(stage,node,state.figures.aqua);
a.equal(css.left,'50%');a.equal(css.bottom,'0%');
// Exercise the real registration order: a figure consumes its own gesture, then
// furniture handles the next one without toggling the character options panel.
{
 const profile={},p={},events={},bounds={width:200,height:100,left:0,top:0};
 let data={figures:{},positions:[{id:'chair',x:20,y:60}]},captured=null,failed=false,errors=0;
 const board={dataset:{},isConnected:true,closest:()=>null,getBoundingClientRect:()=>bounds,
  addEventListener(name,fn){(events[name]??=[]).push(fn)},
  setPointerCapture(id){captured=id},hasPointerCapture(id){return captured===id}};
 const adapter={owner:profile,key:'ribbon',read:()=>data,normalize:v=>v,write(v){if(failed)return false;data=v;return true}};
 const chair={dataset:{piece:'0'},style:{},closest:q=>q.includes('data-piece')?chair:null};
 const person=id=>({dataset:id==='mity'?{}:{roomResident755:id},style:{setProperty(k,v){this[k]=v}},
  getBoundingClientRect:()=>({width:40,height:60,left:0,bottom:60}),closest(q){return q.includes('roomFigure755')?this:null}});
 const figures=['ribbon','aqua','flare','flora','luna','stella','mity'].map(person);
 const env={stage:board,a:adapter,p,app:{querySelector:()=>null},s:profile,roomOpen61(){},friendRoom551(){},
  roomFit511:v=>v,roomDisplayX1012:v=>v.x,roomDepth565:()=>1,HMRoom816:{isWindow:()=>false},
  roomBindFigures1012:c.roomBindFigures1012,roomPointer1418:c.roomPointer1418,
  live:()=>board.isConnected&&env.s===profile,redraw(){},showFailure(){errors++},
  clearMove(){p.figureTools1418=false;p.figureTap1014=false},pick:'',selected:'',small:{},big:{},remove:{},
  savePositions:positions=>c.HMRoom753.change(adapter,z=>({...z,positions}))};
 env.window=env;vm.createContext(env);vm.runInContext(read('dev752'),env);
 const start=editor.indexOf('const canDragFigure=');
 a(start>0);a(editor.includes('if(!p.view)roomPointer1418(stage)'));
 vm.runInContext('roomPointer1418(stage);'+editor.slice(start,editor.indexOf("stage.addEventListener('click'",start)),env);
 const send=(name,target,x,y,id=1)=>{
  let stopped=false;
  const e={pointerId:id,button:0,target,clientX:x,clientY:y,preventDefault(){},stopImmediatePropagation(){stopped=true}};
  for(const fn of events[name]){fn(e);if(stopped)break}
  if(name!=='pointerdown'&&name!=='pointermove'&&captured===id)captured=null;
 };
 const drop=(target,x=60)=>{send('pointerdown',target,20,60);send('pointerup',target,x,70)};
 for(const figure of figures){
  const id=figure.dataset.roomResident755||'mity';drop(figure);
  a.equal(data.figures[id].x,30);a.equal(data.figures[id].foot,70);
  a.equal(data.positions[0].x,20);a(c.HMRoom753.undo(adapter));a.equal(data.figures[id],undefined);
 }
 a.equal(figures.at(-1).style.transform,'translateX(-50%)');
 const girl=figures[0];
 send('pointerdown',girl,20,60);send('pointerup',girl,22,61);
 a.equal(p.figureTarget1014,'ribbon');a.equal(p.figureTools1418,true);a.equal(c.HMRoom753.count(adapter),0);
 send('pointerdown',chair,40,60);send('pointerdown',girl,20,60,2);send('pointerup',girl,90,80,2);send('pointerup',chair,60,60);
 a.equal(data.positions[0].x,30);a.equal(data.figures.ribbon,undefined);
 a(c.HMRoom753.undo(adapter));a.equal(data.positions[0].x,20);
 send('pointerdown',girl,20,60);send('pointermove',girl,60,70);send('pointercancel',girl,60,70);
 a.equal(girl.dataset.dragging1418,undefined);
 send('pointerdown',girl,20,60);send('pointermove',girl,60,70);bounds.left=12;send('pointerup',girl,60,70);
 send('pointerdown',girl,20,60);send('pointermove',girl,60,70);send('lostpointercapture',girl,60,70);
 a.equal(c.HMRoom753.count(adapter),0);
 failed=true;drop(girl);a.equal(errors,1);a.equal(data.figures.ribbon,undefined);failed=false;
 env.selected='chair';drop(girl);a.equal(data.positions[0].x,20);a.equal(data.figures.ribbon.x,24);
 a(c.HMRoom753.undo(adapter));env.selected='';
 p.view=true;drop(girl);p.view=false;env.pick='chair';drop(girl);env.pick='';
 send('pointerdown',girl,20,60);env.s={};send('pointerup',girl,90,80);
 a.equal(data.figures.ribbon,undefined);a.equal(c.HMRoom753.count(adapter),0);
 console.log('PASS direct resident, guest and Mity drag, furniture, tap, concurrent pointer, undo and save retry');
}
console.log('PASS room aspect ratios, scale anchor, layers, single-axis drag, cancel and undo');

const reactions=read('reactions1253');
let open=true,hits=0,late,expire;
const portrait={src:'base',getAttribute(){return this.src}};
const box={dataset:{},querySelector:()=>portrait,setAttribute(){},removeAttribute(){},append(){},click(){this.onclick()}};
const bind=vm.runInNewContext(reactions.slice(reactions.indexOf(' function club(){'),reactions.indexOf(' function room(){'))+';club',{
 s:{},app:{querySelector:q=>q.includes('portrait')?box:{dataset:{friend734:'aqua'}}},
 document:{createElement:()=>({setAttribute(){},remove(){}})},HMLife:{available:()=>open},hmState(){},
 teaName357:()=>'',poses:{base:{joy:{path:'happy'}}},bind62(){},pick:set=>set?'joy':null,safe:()=>true,
 preload:(path,fn)=>{late=fn},live:()=>true,words:{joy:'hello'},HMAudio:{play(){hits++}},clearTimeout(){},setTimeout(fn){expire=fn}
});
bind();const stale=box.onclick;
for(const repeat of [false,true,true])box.onkeydown({key:'Enter',repeat,preventDefault(){}});
a.equal(hits,1);open=false;bind();late();stale();a.equal(hits,1);a.equal(portrait.src,'base');
open=true;bind();box.click();late();a.equal(hits,2);a.equal(portrait.src,'happy');
open=false;bind();a.equal(portrait.src,'base');
open=true;bind();box.click();portrait.src='changed';late();expire();a.equal(portrait.src,'changed');
box.click();a.equal(hits,4);a.equal(portrait.src,'changed');
console.log('PASS friend unlock, stale image callback, held key and pose cleanup');

// A layout change invalidates a pending furniture drop, including tap-to-place.
{
 const env={app:{},s:{},roomOpen61(){},friendRoom551(){},roomFit511:v=>v,roomDisplayX1012:v=>v.x,roomDepth565:()=>1,HMRoom816:{isWindow:()=>false}};
 env.window=env;vm.runInNewContext(read('dev752'),env);
 const handlers={},bounds={width:300,height:150,top:10,left:0},piece={dataset:{piece:'0'},style:{}};
 const board={dataset:{},isConnected:true,closest:()=>null,getBoundingClientRect:()=>bounds,setPointerCapture(){},addEventListener:(k,f)=>handlers[k]=f};
 let saves=0,renders=0;
 env.bindRoom752(board,{buttons:[],read:()=>[{id:'chair',x:20,y:60}],pick:()=>'',selected:()=>'',render(){renders++},save(){saves++}});
 const fire=(k,x)=>handlers['pointer'+k]({button:0,pointerId:1,target:{closest:()=>piece},clientX:x,clientY:80,preventDefault(){},stopImmediatePropagation(){}});
 fire('down',60);fire('move',90);bounds.width=450;fire('up',100);
 fire('down',60);bounds.top=35;fire('move',90);fire('up',100);
 a.equal(saves,0);a.equal(renders,2);
 fire('down',60);fire('up',110);a.equal(saves,1);
}
{
 const base='assets/ch-aqua-casual.webp',im={src:base,getAttribute(){return this.src}};
 const pending=[],nav={append(b){this.toggle=b}};
 let sheet,failed=true,count=0;
 const panel={dataset:{roomEditor755:'aqua'},querySelector:k=>k.includes('resident')?im:nav,querySelectorAll:()=>[],append(n){sheet=n}};
 const make=()=>({dataset:{},children:[],append(...items){this.children.push(...items)},remove(){sheet=null},focus(){},setAttribute(k,v){this[k]=v},
  get firstChild(){return this.children[0]},querySelectorAll(){return this.children.filter(x=>'pose1253' in x.dataset)}});
 const ctx={s:{roomPoses1242:{aqua:'joy'}},app:{querySelector:()=>panel},document:{createElement:make},live:owner=>owner===ctx.s,safe:()=>true,bind62(){},positionSheet(){},preload:(path,ok)=>pending.push(ok),save(){count++;return !failed}};
 const src=reactions.slice(reactions.indexOf(' const poses='),reactions.indexOf(';',reactions.indexOf('const poses='))+1);
 vm.runInNewContext(read('poses1242')+'\n'+src+'\n'+reactions.slice(reactions.indexOf(' function room(){'),reactions.indexOf(' let queued=false'))+';room()',ctx);
 const toggle=()=>nav.toggle.onclick(),choose=k=>sheet.children.find(b=>b.dataset.pose1253===k).onclick();
 toggle();toggle();toggle();pending.shift()();
 a.equal(im.src,'assets/ch-aqua-casual-joy.webp');a.equal(count,0);
 a.equal(sheet.children.find(b=>b.dataset.pose1253==='joy')['aria-pressed'],'true');
 choose('surprise');pending.shift()();a.match(sheet.firstChild.textContent,/ほぞん/);a.equal(ctx.s.roomPoses1242.aqua,'joy');
 failed=false;choose('surprise');toggle();pending.shift()();a.equal(count,1);
 toggle();choose('surprise');pending.shift()();a.equal(ctx.s.roomPoses1242.aqua,'surprise');
 toggle();choose('');pending.shift()();a.equal(im.src,base);a.equal(ctx.s.roomPoses1242.aqua,undefined);
}
console.log('PASS furniture resize, saved pose restore, cancellation, rollback, retry and reset');

// Guest poses must never change either character's own room.
for(const id of ['aqua','flare','flora','luna','stella']){
 const actor=name=>({src:'assets/ch-'+name+'-casual.webp',getAttribute(){return this.src}});
 const resident=actor('ribbon'),visitor=actor(id),base=visitor.src;
 const guest={dataset:{roomResident755:id},querySelector:()=>visitor};
 const nav={items:[],append(b){this.items.push(b)}},pending=[];
 let sheet,failed=false;
 const panel={dataset:{roomEditor755:'ribbon'},querySelector:k=>k.includes('resident')?resident:k.includes('guest')?guest:nav,querySelectorAll:()=>[],append(n){sheet=n}};
 const make=()=>({dataset:{},children:[],append(...items){this.children.push(...items)},remove(){sheet=null},focus(){},setAttribute(k,v){this[k]=v},
  get firstChild(){return this.children[0]},querySelectorAll(){return this.children.filter(x=>'pose1253' in x.dataset)}});
 const ctx={s:{roomFriend736:id},teaName357:x=>x,app:{querySelector:()=>panel},document:{createElement:make},live:o=>o===ctx.s,safe:()=>true,bind62(){},positionSheet(){},preload:(path,ok)=>pending.push(ok),save:()=>!failed};
 const src=reactions.slice(reactions.indexOf(' const poses='),reactions.indexOf(';',reactions.indexOf('const poses='))+1);
 vm.runInNewContext(read('poses1242')+'\n'+src+'\n'+reactions.slice(reactions.indexOf(' function room(){'),reactions.indexOf(' let queued=false'))+';room();room()',ctx);
 a.equal(nav.items.length,2);
 const choose=k=>sheet.children.find(b=>b.dataset.pose1253===k).onclick();
 nav.items[0].onclick();choose('joy');pending.shift()();
 nav.items[1].onclick();const key=id==='luna'?'shy':'joy';
 failed=true;choose(key);pending.shift()();a.equal(visitor.src,base);
 failed=false;choose(key);pending.shift()();a.notEqual(visitor.src,base);
 const saved=ctx.s.roomPoses1242;a.equal(saved.ribbon,'joy');a.equal(saved[id],undefined);a.equal(saved['guest@'+id],key);
 nav.items[1].onclick();choose('');pending.shift()();a.equal(visitor.src,base);a.equal(ctx.s.roomPoses1242.ribbon,'joy');
 nav.items[1].onclick();choose(key);ctx.s.roomFriend736=null;pending.shift()();a.equal(visitor.src,base);
}
// Home reuses the same image between taps and after the speech timer expires.
{
 const star='assets/ribbon1217-star-base.webp',pending=[];
 const owner={},im={src:star,isConnected:true,addEventListener(){},getAttribute(){return this.src}};
 const ctx={s:owner,window:{},safe:()=>true,bind62(){},bounds62:{'assets/exp1178/ribbon-star-surprise.webp':true},
  live:(o,node)=>o===ctx.s&&node.isConnected,preload:(src,ok,fail)=>pending.push({src,ok,fail})};
 const poses=reactions.slice(reactions.indexOf(' const poses='),reactions.indexOf(';',reactions.indexOf(' const poses='))+1);
 vm.runInNewContext(poses+'\n'+reactions.slice(reactions.indexOf(' window.hmHomePose1253='),reactions.lastIndexOf('})();')),ctx);
 const request=n=>{ctx.window.hmHomePose1253(im,star,n);return pending.shift()};
 const first=request(0),second=request(1);
 a.equal(im.src,star);second.ok();first.ok();a.equal(im.src,'assets/exp1178/ribbon-star-surprise.webp');
 im.src=star;request(2).fail();a.equal(im.src,star);
 const late=request(0);im._homePose1253=null;late.ok();a.equal(im.src,star);
 const switched=request(1);ctx.s={};switched.ok();a.equal(im.src,star);
 ctx.s=owner;const changed=request(2);im.src='assets/ch-ribbon-casual.webp';changed.ok();a.equal(im.src,'assets/ch-ribbon-casual.webp');
 a.ok(read('dev744').includes('function reset(){r._homePose1253=null;'));
 console.log('PASS star home pose load, failure, reset, late callback and profile change');
}

// The sound menu controls music and narration without changing recorded voices.
{
 const node=()=>({children:[],isConnected:true,setAttribute(){},append(...x){this.children.push(...x)},add(x){this.append(x)}});
 let section,saved=false,sync=0;
 const env={s:{},document:{createElement:node},Option:class{},hmAudioSettings(){},stopStoryVoice611(){},
  app:{querySelector:()=>({insertBefore:x=>section=x})},roomSave1318:()=>saved,
  HMMusic:{level1015:()=>env.s.musicLevel1015??65,syncGain1015:()=>sync++}};
 vm.runInNewContext(code.slice(code.indexOf('/* BGM volume'),code.indexOf('/* dev1013: room')),env);
 env.hmAudioSettings();const [label,auto,status]=section.children,volume=label.children[0];
 a.equal(volume.children.length,3);volume.value='35';volume.onchange();a.equal(volume.value,'65');a.match(status.textContent,/ほぞん/);
 saved=true;volume.value='35';volume.onchange();a.equal(sync,1);a.equal(env.s.musicLevel1015,35);
 auto.onclick();a.equal(env.s.storyAutoVoice611,false);saved=false;auto.onclick();a.equal(env.s.storyAutoVoice611,false);
 saved=true;env.s={};auto.onclick();a.deepEqual(env.s,{});a.ok(!code.includes('ききくらべよう'));
}
