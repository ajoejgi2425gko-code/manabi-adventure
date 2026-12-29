// Production story data, album persistence and cue selection. No browser or playback.
const assert=require('node:assert/strict');
const fs=require('fs'),vm=require('vm'),read=f=>fs.readFileSync(f,'utf8');
const c={};c.window=c;const run=s=>vm.runInNewContext(s,c);
for(const f of ['data/campaign','engine/hm-life','engine/hm-core',...Array.from({length:8},(_,i)=>'engine/story'+(401+i)),'engine/part1309','engine/aqua-awakening1276','engine/flare-awakening1277','engine/flora-awakening1279','engine/story-continuity1288','engine/ruby332','engine/ruby419'])run(read(f+'.js'));
const noop=()=>{};
Object.assign(c,{hmPage:noop,home:noop,hmAudioSettings:noop,addEventListener:noop,document:{addEventListener:noop},s:{}});
run(read('engine/hm-music.js'));
const book=run('HMCore.episodes'),music=run('HMMusic');
assert.equal(book.length,55);
const dance=book[17];
assert.equal(dance.id,'p1-dance');
assert.equal(dance.quiz.at,0);
for(const trial of [true,false]){
 if(music.trial1304()!==trial)music.toggle1304();
 for(const line of [0,1,2,3,4,8,2,0,3]){
  const theme=line===0?'acoustic32':line<=2?'ethnic19':trial?'piano21':'piano39';
  c.hmRun={owner:c.s,id:dance.id,line};
  assert.equal(music.forPage(dance.title),theme);
  music.replay1258=music.storyCue1258(dance.id,line);
  assert.equal(music.forPage(''),theme);music.replay1258=null;
  assert(fs.existsSync('assets/bgm/maou_bgm_'+theme+'.mp3'));
 }
 for(const id of ['c1e4','c2e4','c3e4','c4e2','c5e2']){
  const ep=book.find(e=>e.id===id),at=ep.lines.findIndex(l=>l[1].includes('プリズムチェンジ'));
  assert(at>0);
  for(const line of [at-1,at,at+1,at,at-1]){
   c.hmRun={owner:c.s,id,line};
   assert.equal(music.forPage(ep.title)==='prism',trial&&line===at,id);
  }
 }
}
const source=read('engine/dev710.js');
c.HMFriendCG={};
run(source.slice(0,source.indexOf('function cgMigrate710')));
run(source.slice(source.indexOf('function cgPresent959(')));
const aqua='cg-aqua-transform1396.png',heart='cg-ribbon-heart1396.png';
c.document.getElementById=()=>null;
c.document.createElement=()=>({isConnected:true,remove(){this.isConnected=false}});
for(const initial of [undefined,[aqua]]){
 for(const failure of [()=>false,()=>{throw Error('quota')}]){
  c.s=initial?{eventCG710:initial}:{};
  let retry,load;
  const picture={isConnected:true,contains:x=>x===img,replaceChildren:noop,after:b=>retry=b};
  const img={naturalWidth:1672,addEventListener:(event,cb)=>load=cb};
  c.save=failure;
  c.cgPresent959(img,picture,heart,c.s,()=>true);
  assert(!retry);load();assert(retry);assert.equal(c.s.eventCG710,initial);
  assert.equal(Object.hasOwn(c.s,'eventCG710'),!!initial);
  c.save=()=>true;retry.onclick();retry.onclick();
  assert.deepEqual([...c.s.eventCG710],[...(initial||[]),heart]);
 }
}
console.log('PASS dance live/replay cues, five transformations, album save rollback and retry');
