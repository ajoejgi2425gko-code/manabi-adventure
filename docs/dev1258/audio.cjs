const fs=require('fs'),vm=require('vm'),a=require('assert/strict'),root=process.argv[2]||'.';
const read=f=>fs.readFileSync(root+'/'+f,'utf8');
let active=[],tick,speaking=false,on=true;
class Media{
 constructor(src){this.src=src;this.duration=100;this.currentTime=0;active.push(this)}
 play(){return Promise.resolve()} pause(){active=active.filter(x=>x!==this)}
 addEventListener(k,f){this.meta=f} load(){} removeAttribute(){}
}
class Context{
 createMediaElementSource(){return {connect(){},disconnect(){}}}
 createGain(){return {connect(){},disconnect(){},gain:{cancelScheduledValues(){},setTargetAtTime(x){this.value=x},setValueAtTime(x){this.value=x}}}}
}
const c=vm.createContext({s:{musicLevel1015:65},document:{addEventListener(){}},window:{AudioContext:Context,addEventListener(){},HMRecordedSpeaking1109:()=>speaking},Audio:Media,home(){},hmPage(){},hmAudioSettings(){},localStorage:{getItem:()=>on?'1':'0'},setInterval:f=>{tick=f;return 7},clearInterval:()=>tick=null});
const m=vm.runInContext(read('engine/hm-music.js')+'\nHMMusic',c);
async function test(){
 for(const key of ['acoustic32','cyber31','ethnic19','fantasy15','piano19','piano39']){
  m.start(key);await new Promise(setImmediate);const t=active.at(-1);t.meta();a(t.loop);a(t.currentTime>0);a(t.src.endsWith(key+'.mp3'));
  for(let j=0;j<16;j++)tick();a.equal(active.length,1);m.start(key);a.equal(active[0],t);
  t.currentTime=99.99;tick();a(t.currentTime<.5);
  for(const v of [35,65,100])for(speaking of [true,false]){c.s.musicLevel1015=v;tick();a.equal(m.bus1015.gain.value,v/100*(speaking?.25:1))}
 }
 for(let i=0;i<40;i++)m.start(i%2?'room':'adventure');
 await new Promise(setImmediate);for(let j=0;j<16;j++)tick();a.equal(active.length,1);on=false;tick();a.equal(active.length,0);on=true;
 m.start('room');c.document.hidden=true;tick();a.equal(active.length,0);
 a.equal(m.forPage('光を とどけよう'),'fantasy15');
 for(const [id,i,key] of [['c1e2',3,'ethnic19'],['c2e1',1,'ethnic19'],['c3e1',2,'ethnic19'],['c4e1',4,'ethnic19'],['c5e5',9,'ethnic19'],['c6e1',0,'ethnic19'],['c4e1',7,'piano39'],['c5e5',8,'piano19'],['c7e3',2,'ethnic19'],['c7e3',5,'fantasy15']])a.equal(m.storyCue1258(id,i),key);
 c.document.hidden=false;
 let effects=true;
 c.HMAudio={enabled:()=>effects};
 c.HMCore={episodes:[{id:'c1e4',lines:[['アクア','泉の影がまた広がってる……！'],null,null,null,['アクア','アクア・プリズムチェンジ！']]}]};
 a.equal(m.trial1304(),true);m.toggle1304();a.equal(m.trial1304(),false);m.toggle1304();
 for(const [id,line,key] of [['c1e2',2,'orchestra10'],['c2e1',0,'orchestra10'],['c4e4',2,'piano12'],['c5e5',11,'piano21'],['c7e3',0,'orchestra11'],['c1e4',0,'orchestra10'],['c1e4',4,'prism'],['c1e4',5,'cyber31']]){
  a.equal(m.storyCue1258(id,line),key);
  m.start(key);await new Promise(setImmediate);
  const t=active.at(-1);t.meta();a(fs.existsSync(root+'/'+t.src));
  if(key==='prism')a.equal(t.currentTime,13);
  m.stop();
 }
 for(const [id,i] of [['c1e2',3],['c2e1',1],['c3e1',2],['c4e1',4],['c5e5',9],['c6e1',0],['c7e3',2]])a.equal(m.storyCue1258(id,i),'ethnic19');
 c.HMAdventure={find:()=>({title:'泉'})};c.hmAdventureRun={run:{phase:'cast',id:'pond'}};
 a.equal(m.forPage('泉'),'orchestra12');
 m.start('cyber31');
 const end=m.team1304(6);a.equal(m.theme,'team');
 const song=active.find(t=>t.loop);song.currentTime=.2;song.meta();a.equal(song.currentTime,12);
 a(fs.existsSync(root+'/'+song.src));end(true);a.equal(m.theme,'cyber31');m.stop();
 // A detached transformation must not stop a later one with the same track.
 m.start('room');const stale=m.team1304(2);m.stop();
 m.start('cyber31');const fresh=m.team1304(3);
 stale(false);a.equal(m.theme,'team');a(active.some(t=>t.src.endsWith('magical10.mp3')));
 fresh(true);a.equal(m.theme,'cyber31');m.stop();
 on=false;
 for(const id of ['01','10','25','31']){
  m.effect1304(id);a.equal(active.length,1);a(active[0].src.endsWith('magical'+id+'.mp3'));
  a(fs.existsSync(root+'/'+active[0].src));
 }
 m.stop();effects=false;m.effect1304('10');a.equal(active.length,0);
 on=true;m.toggle1304();a.equal(m.forPage('泉'),'orchestra12');
 const scope='https://test.invalid/game/',sw=vm.createContext({self:{registration:{scope},addEventListener(){}},URL,crypto:require('crypto').webcrypto,Request,Response});
 const serve=vm.runInContext(read('sw.js')+'\nvoiceResponse1151',sw);
 for(const f of fs.readdirSync(root+'/assets/bgm')){
  const path='assets/bgm/'+f,b=fs.readFileSync(root+'/'+path),cache={match:async()=>new Response(b)};
  const get=range=>serve(new Request(scope+path,{headers:{range}}),cache,path);
  for(const [range,bytes] of [['bytes=0-9',b.subarray(0,10)],['bytes=-7',b.subarray(-7)],['bytes=500-',b.subarray(500)]]){
   const r=await get(range);a.equal(r.status,206);a.equal(r.headers.get('content-type'),'audio/mpeg');a.deepEqual(Buffer.from(await r.arrayBuffer()),bytes)
  }
  a.equal((await get('bytes=99999999-')).status,416)
 }
 console.log('PASS classic and trial tracks, switches, mute, hidden, levels, ducking, loop seeks, MP3 cache range requests')
}
test().catch(e=>{console.error(e);process.exitCode=1})
