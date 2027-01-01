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

const art753=read('engine/dev753.js'),art1241=read('engine/dev1241.js');
run(art753.slice(art753.indexOf('const storyArt753='),art753.indexOf('if(typeof app',art753.indexOf('const storyArt753='))));
run(art1241.slice(art1241.indexOf('const storyCG=storyCG775'),art1241.indexOf('// Replay has its own scene')));
const registry=run('HMCG710');
for(const e of book)for(const [i] of e.lines.entries()){
 const f=c.storyCG775(e,i);
 if(f)assert.ok(Object.hasOwn(registry,f)&&fs.existsSync('assets/'+f),e.id+' '+f);
}
const forest=book.find(e=>e.id==='c3e1');
assert.match(forest.lines[0][1],/小鳥/);
assert.equal(c.storyCG775(forest,0),'cg-forest1449.png');
assert.equal(c.storyCG775(forest,6),null);
assert.ok(registry['cg-nocturne-lantern.png']);
for(const [old,current] of [...[["cg745-c1e4.webp","cg-spring1457.png"],["cg760-c4e3.webp","cg-bell1457.png"]],["cg757-c3e1.webp","cg-forest1449.png"],["cg760-c5e1.webp","cg-chart1449.png"],["cg-school749.webp","cg-school1449.png"],['cg745-c1e2.webp','cg-garden749.webp'],['cg745-c1e3.webp','cg-aqua749.webp'],['cg745-school.webp','cg-school1449.png']]){
 assert.ok(!Object.hasOwn(registry,old)&&Object.hasOwn(registry,current));
 assert.deepEqual([...c.cgRead710([old])],[current]);
 assert.deepEqual([...c.cgRead710([old,current])],[current]);
}
console.log('PASS 55 episodes, CG registration, forest cue and legacy album crops');

for(const module of ['dev740','dev759'])assert.ok(read('engine/'+module+'.js').includes("school:'cg-school1449.png'"));
assert.deepEqual([...c.cgRead710(['cg745-school.webp','cg-school749.webp','cg-school1449.png'])],['cg-school1449.png']);

// Run the real song branch, image registration, preview and retry paths.
{
 const ep=book.find(e=>e.id==='c5e4'),file='cg780-c5e4.webp';
 const make=tag=>({tag,children:[],isConnected:true,style:{},classList:{add:noop},
  append(...items){for(const item of items){item.parentElement=this;this.children.push(item)}},
  replaceChildren(...items){for(const x of this.children)x.isConnected=false;this.children=[];this.append(...items)},
  contains(x){return this.children.includes(x)},remove(){this.isConnected=false},
  querySelector(q){return q.includes('.branchControls780')?this.children[2].children[2]:null},
  setAttribute:noop,showModal(){this.open=true},close(){this.open=false;this.onclose()},
  addEventListener(k,fn){this[k]=fn}});
 const panel=make('main'),images=[];
 Object.assign(c,{s:{},document:{createElement:make,addEventListener:noop,getElementById:()=>null},
  app:{querySelector:()=>panel,firstElementChild:panel},hmRender:noop,hmNext:noop,scrollTo:noop,stopStoryVoice611:noop,
  Image:class{constructor(){const img=make('img');images.push(img);return img}},
  MutationObserver:class{observe(){} disconnect(){}},AbortController,clearTimeout,
  button:(_,onclick)=>Object.assign(make('button'),{onclick}),HMAssets:{scene:()=>''},hmScene:(_,keys)=>keys.join(',')});
 run(read('engine/curtain1430.js'));
 run(read('engine/dev780.js'));
 const controls=()=>panel.children[2].children[2].children;
 c.hmRun={id:ep.id,line:ep.lines.length,owner:c.s,choice:null};
 c.hmRender();assert.match(panel.children[0].innerHTML,/violaSong,stellaCasual/);
 controls()[1].onclick();const stale=images.at(-1);
 panel.children[1].children[0].onclick();assert.equal(c.hmRun.choice,null);
 stale.naturalWidth=1200;stale.load();assert.equal(c.s.eventCG710,undefined);
 controls()[0].onclick();assert.equal(images.length,1);
 panel.children[1].children[0].onclick();
 controls()[1].onclick();c.save=()=>false;
 const img=images.at(-1);img.naturalWidth=1200;img.load();
 const dialog=panel.children.at(-1);assert.equal(dialog.open,true);
 assert.equal(dialog.children[0].children[0].src,'assets/'+file);
 dialog.children[0].onclick();assert.equal(dialog.open,false);assert.equal(c.hmRun.choice,1);
 assert.equal(c.s.eventCG710,undefined);c.save=()=>true;
 controls().at(-1).onclick();assert.deepEqual([...c.s.eventCG710],[file]);
 const saved=JSON.stringify(c.s);
 run("HMBranch780").show({e:ep,owner:c.s,mode:'replay',choice:1,back:noop,next:noop});
 const replay=images.at(-1);replay.naturalWidth=1200;replay.load();
 assert(panel.children.at(-1).open);
 panel.children.at(-1).oncancel({preventDefault:noop});
 assert.equal(JSON.stringify(c.s),saved);
 console.log('PASS song choice, late load, full picture, save retry and replay');
}

for(const [id,index,who,phrase,file] of [
 ['c1e4',6,'リボン','アクアの魔法が泉','cg-spring1457.png'],
 ['c4e3',3,'フレア','鈴が あるよ','cg-bell1457.png']
]){
 const episode=book.find(e=>e.id===id);
 assert.equal(episode.lines[index][0],who);
 assert(episode.lines[index][1].includes(phrase));
 assert.deepEqual([...episode.lines].flatMap((_,i)=>c.storyCG775(episode,i)===file?[i]:[]),[index]);
 const image=fs.readFileSync('assets/'+file);
 assert(image.readUInt32BE(16)>image.readUInt32BE(20));
}
