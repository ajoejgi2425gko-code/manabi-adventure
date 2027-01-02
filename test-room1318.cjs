const fs=require('node:fs'),vm=require('node:vm'),a=require('node:assert/strict');
const read=f=>fs.readFileSync('engine/'+f+'.js','utf8');
const c=vm.createContext({s:{},roomCatalog499:()=>[{id:'lamp',owned:true}],roomFit511:v=>v,
 HMRoom816:{link:x=>x,migrate:x=>x},roomPositions499:()=>c.s.roomFree499||[],
 friendRoomRead551:f=>c.s.friendRooms551?.[f]||[],friendAllowed552:()=>true,
 hmWallet295:()=>c.s.hmEconomy,friendShop556:null,roomStyle349(){},buy349(){},
 document:{getElementById:()=>null},hmPersonalRoom(){},roomFavorites385(){},
 roomSets356:()=>Array.from({length:3},(_,i)=>c.s.hmRoomSets356?.[i]??null),
 save(){if(c.fail==='throw')throw Error('quota');if(c.fail)return false;c.saved=JSON.stringify(c.s);return true}
});
const run=code=>vm.runInContext(code,c);
for(const f of ['catalog349','dev753','dev754'])run(read(f));
const file=read('dev1012');
run(file.slice(file.indexOf('const roomClamp1012'),file.indexOf('const roomLayerAllowed1012')));
const figureStart=file.indexOf('const normalizeFigures');
a(figureStart>=0);
run('(()=>{'+file.slice(figureStart,file.indexOf('})();',figureStart)+5));
run(file.slice(file.indexOf('/* dev1013:')));
c.app={querySelector:()=>null};run(read('dev843'));
for(const room of ['ribbon','aqua']){
 c.s={hmEconomy:{jewels:100,xp:20},hmGoal349:'rose',friendGoal557:room};
 c.friendShop556=room==='ribbon'?null:room;
 const adapter=c.roomAdapter753(room),history=()=>run('HMRoom753.count(roomAdapter753(friendShop556||"ribbon"))');
 const before=JSON.stringify(c.s);
 for(c.fail of [true,'throw']){
  c.buy349('rose');a.equal(JSON.stringify(c.s),before);a.equal(history(),0);
 }
 c.fail=false;c.buy349('rose');a.equal(c.s.hmEconomy.jewels,60);a.equal(history(),1);
 a.equal(adapter.read().finish.wall,'rose');
 c.buy349('rose');a.equal(c.s.hmEconomy.jewels,60);
 c.adapter=adapter;
 const move=()=>run('HMRoom753.change(adapter,v=>({...v,positions:[{id:"lamp",x:42,y:67}],figures:{ribbon:{x:35,foot:90}}}))');
 const undo=()=>run('HMRoom753.undo(adapter)');
 const bought=JSON.stringify(c.s);
 c.fail='throw';a.equal(move(),false);a.equal(JSON.stringify(c.s),bought);a.equal(history(),1);
 c.fail=false;a(move());const moved=c.saved;
 c.fail='throw';a.equal(undo(),false);a.equal(JSON.stringify(c.s),moved);a.equal(history(),2);
 if(room==='ribbon'){
  a.equal(c.roomSet356(0,'save'),false);a.equal(JSON.stringify(c.s),moved);
  c.fail=false;a(c.roomSet356(0,'save'));c.fail='throw';
  a.equal(c.roomSet356(0,'clear'),false);a.equal(JSON.stringify(c.s),c.saved);
 }
 c.fail=false;a(undo());a.equal(history(),1);a.equal(adapter.read().positions.length,0);
 if(room==='ribbon'){
  const previous=c.saved;
  c.fail='throw';a.equal(c.roomSet356(0,'wear'),false);a.equal(JSON.stringify(c.s),previous);
  c.fail=false;a(c.roomSet356(0,'wear'));
  a.equal(adapter.read().positions[0].id,'lamp');a.equal(adapter.read().figures.ribbon.x,35);
 }
 c.s=JSON.parse(c.saved);a.equal(undo(),false);a.equal(c.s.hmEconomy.jewels,60);
}
console.log('PASS room purchase, figures, furniture, presets, undo, retry and profile isolation');

{
 c.s={roomFree499:[{id:'lamp',x:32,y:50,scale:1}]};
 Object.assign(c,{roomSize526:()=>[10,10],roomDepth565:()=>1,roomMark499:()=>'*',esc:String});
 const frozen=JSON.parse(JSON.stringify(c.roomAdapter753('ribbon').read()));
 c.s.roomFree499[0].x=68;
 a.match(c.roomStage753('ribbon',false,'',c.roomAdapter753('ribbon').normalize(frozen)),/left:32%/);
 a.match(c.roomStage753('ribbon',false),/left:68%/);
 console.log('PASS photo furniture stays at capture position after editing room');
}
