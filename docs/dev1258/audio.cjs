const fs=require('fs'),vm=require('vm'),a=require('assert/strict'),root=process.argv[2]||'.';
const read=f=>fs.readFileSync(root+'/'+f,'utf8');
let active=[],tick,speaking=false,on=true;
class Media{
 constructor(){this.duration=100;this.currentTime=0;active.push(this)}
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
 console.log('PASS six tracks, switches, mute, hidden, levels, ducking, loop seeks, 24 cache range requests')
}
test().catch(e=>{console.error(e);process.exitCode=1})
