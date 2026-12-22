const fs=require('fs'),vm=require('vm'),read=f=>fs.readFileSync('engine/'+f+'.js','utf8'),c={s:{},hmStart(){},hmRender(){},hmRun:null,app:{querySelector(){}}};c.window=c;vm.createContext(c);const run=x=>vm.runInContext(x,c);
run(fs.readFileSync('data/campaign.js','utf8'));for(let n of ['hm-life','hm-core','story342','story343','story344',...Array.from({length:8},(_,i)=>'story'+(401+i)),'aqua-awakening1276','flare-awakening1277','flora-awakening1279','story-continuity1288','voice1107'])run(read(n));

const assert=require('node:assert/strict'),eps=run('HMCore.episodes'),ep=id=>eps.find(e=>e.id===id);
Object.assign(c,{hmScene:(key,cast)=>cast,HMArt254:{ribbonMagic:['assets/ch-ribbon-magic.webp'],ribbon:['assets/ch-ribbon-casual.webp']}});
run(read('hm-ribbon-expression'));
run(read('aqua-costume1287'));
const cast=(id,index,key)=>c.hmScene('garden',key,{episode:ep(id),index});
for(const [id,index,costume] of [['c1e2',1,'casual'],['c1e2',4,'magic'],['c1e3',0,'magic'],['c3e1',4,'magic']]){
 const key=c.hmRibbonStoryKey(ep(id).lines[index][1],id,index);
 assert.ok(key.startsWith('storyRibbon:'+costume+':'));
 const keys=cast(id,index,key);
 assert.ok(fs.existsSync(c.HMArt254[keys[0]][0]));
 if(id==='c1e3')assert.equal(keys[1],'aquaCasual');
}
assert.equal(cast('c1e3',11,['ribbon','aqua'])[1],'aquaCasual');
for(const id of ['c2e1','c2e2','c2e3','c2e4'])assert.equal(cast(id,2,'flareWorried')[0],'flareCasualWorried');
assert.equal(cast('c2e4',6,'flareDetermined')[0],'flareDetermined');
assert.match(ep('c2e4').lines[6][1],/フレア・プリズムチェンジ/);
assert.match(ep('c2e1').lines[7][1],/わたし、フレア/);
const album=read('dev759');
const canView=vm.runInNewContext(album.slice(album.indexOf('const bonusAfter='),album.indexOf('const valid='))+';availableArt');
for(const [file,gate] of [['cg-aqua749.webp','c1e4'],['cg807-lantern.webp','c2e4'],['cg808-clock.webp','c3e4']]){
 assert.equal(canView(file,[],[]),false);
 assert.ok(canView(file,[],[gate]));
 assert.ok(canView(file,[file],[]));
}
assert.match(ep('c4e1').lines[8][1],/二回/);
assert.match(ep('c5e5').lines[9][1],/二回目/);
assert.match(ep('c6e1').lines[2][1],/二回目/);
const records=JSON.parse(fs.readFileSync('docs/dev1298/voice.json'));
for(const k of Object.keys(c.HMVoice1107))if(k.includes('放って'))assert.match(records[k].reading,/ほうって/);
const battle={s:{},app:{},hmAdventureRun:{run:{id:'pond'}},magicXP339:()=>500,hmAdventureRender(){},renderQ(){},hmAdventureFriendKey:f=>f,answer338(){},addEventListener(){},document:{addEventListener(){}}};
vm.createContext(battle);
for(const f of ['battle338','dev731','dev888'])vm.runInContext(read(f),battle);
const hit=vm.runInContext('HMBattle338.hit',battle);
for(const xp of [0,200,500])for(const damage of [1,3])for(const pet of [0,1]){
 battle.magicXP339=()=>xp;
 const q={damage,answer:'4'};
 assert.equal(hit(6,q,'5',pet),6);
 let hp=6,n=0;
 while(hp&&n<7){hp=hit(hp,q,'4',n===0?pet:0);n++}
 assert.equal(hp,0);assert.ok(n>=3&&n<=6);
}
for(const [id,f] of [['pond','aqua'],['lantern','flare'],['tree','flora']]){
 battle.hmAdventureRun.run.id=id;
 for(const phase of ['cast','done'])assert.equal(battle.hmAdventureFriendKey(f,phase),f+'Casual');
}
const src=read('dev1215');
const nav=src.slice(src.indexOf('const episodes='),src.indexOf('// dev1216:'))+src.slice(src.indexOf('const routeAfter='),src.indexOf('const journey='));
const adventures=vm.runInNewContext(fs.readFileSync('data/adventures.js','utf8')+'\nHMAdventureData');
let target;
const route=vm.runInNewContext(nav+';routeAfter',{s:{},window:{},HMAdventureData:adventures,HMCore:{episodes:eps,unlocked:()=>true},HMAdventure:{available:()=>true},hmAdventureStart:id=>target=id,hmStart:id=>target=id});
for(const d of adventures){
 const cleared=adventures.map(x=>x.id),n={adventure:{cleared}};
 route(d.unlock,n,true).run();assert.equal(target,d.id);
 route(d.unlock,n).run();assert.equal(target,eps[eps.indexOf(ep(d.unlock))+1].id);
}
const section={prepend(box){this.letter=box.textContent}};
Object.assign(battle,{hmState:()=>({adventure:{cleared:[]}}),app:{querySelector:()=>section},document:{createElement:()=>({})}});
battle.hmAdventureRun.owner=battle.s;
vm.runInContext(read('clue398'),battle);battle.hmAdventureRender();
assert.match(section.letter,/フローラ/);assert.ok(!section.hidden);
console.log('PASS costumes, dialogue, reading, pond damage, letters and all replay routes');

// Load the same gallery and story illustration selector that runs after dev753.
const chapterArt=read('dev1241');
const sourceArt=read('dev753');
run(sourceArt.slice(sourceArt.indexOf('const storyArt753='),sourceArt.indexOf('if(typeof app',sourceArt.indexOf('const storyArt753='))));
run(chapterArt.slice(chapterArt.indexOf('const storyCG=storyCG775'),chapterArt.indexOf('// Replay has its own scene')));
for(const [chapter,who,key,file,early] of [
 [4,'ルーナ','luna','cg808-luna.webp','cg757-c4e1.webp'],
 [5,'ステラ','stella','cg809-stella.webp','cg760-c5e1.webp']
]){
 const first=ep('c'+chapter+'e1'),event=ep('c'+chapter+'e2');
 const cue=event.lines.findIndex(([speaker,text])=>speaker===who&&text.includes(who+'・プリズムチェンジ！'));
 assert.ok(cue>0);
 assert.ok(first.lines.some(([speaker,text])=>speaker===who&&text.includes(who)));
 assert.ok(canView(early,[],[first.id]));
 for(const line of first.lines.keys()){
  assert.equal(c.storyCG775(first,line),null);
  assert.equal(cast(first.id,line,key)[0],key+'Casual');
 }
 for(const line of [0,cue-1,cue,cue+1,cue-1,cue]){
  assert.equal(c.storyCG775(event,line),line===cue?file:null);
  assert.equal(cast(event.id,line,key)[0],line<cue?key+'Casual':key);
 }
 assert.ok(fs.existsSync('assets/'+file));
 assert.ok(c.HMVoice1107[JSON.stringify(event.lines[cue])]);
}
assert.match(ep('c3e4').lines[6][1],/フローラ・プリズムチェンジ/);
const dream=adventures.find(d=>d.id==='dream');
assert.doesNotMatch(JSON.stringify(dream.steps),/朝が|扉を 開こう/);
assert.match(dream.steps.at(-1)[2],/ルル/);
console.log('PASS Flora, Luna and Stella transformation cues, costumes, album art and dream rescue');
