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
assert.doesNotMatch(ep('c2e1').lines[0][1],/招待状|黒いバラ/);
assert.match(ep('c2e1').lines[1][1],/月の盾/);
assert.match(ep('c3e1').lines[5][1],/剣を抜かず/);
assert.match(ep('c2e1').lines[7][1],/わたし、フレア/);
const album=read('dev759');
const canView=vm.runInNewContext(album.slice(album.indexOf('const bonusAfter='),album.indexOf('const valid='))+';availableArt');
for(const [file,gate] of [['cg-flare-transform1469.png','c2e4'],['cg-flora-transform1469.png','c3e4'],['cg-luna-transform1469.png','c4e2'],['cg-stella-transform1469.png','c5e2'],['cg-aqua749.webp','c1e4'],['cg-aqua-transform1396.png','c1e4'],['cg807-lantern.webp','c2e4'],['cg808-clock.webp','c3e4']]){
 assert.equal(canView(file,[],[]),false);
 assert.equal(canView(file,[],[gate.slice(0,3)+'1']),false);
 assert.ok(read('dev710').includes(file));
 assert.ok(canView(file,[],[gate]));
 assert.ok(canView(file,[file],[]));
}
const galleryFiles=vm.runInNewContext(album.slice(album.indexOf('const bonusAfter='),album.indexOf('const valid='))+';viewableArt');
const solo=['flare','flora','luna','stella'].map(id=>'cg-'+id+'-transform1469.png');
assert.deepEqual(galleryFiles(solo,[solo[0]],{completed:['c2e4','c3e4']}),solo.slice(0,2));
assert.deepEqual(galleryFiles(solo,[],{completed:['c2e4','c3e4','c4e2','c5e2']}),solo);
let bonusCount=0;
const dummy=()=>({append(){},dataset:{},setAttribute(){}});
const viewSolo=vm.runInNewContext(album.slice(album.indexOf('function view(file)'),album.indexOf('\n }',album.indexOf('function view(file)'))+3)+';view',{
 valid:()=>true,seen:()=>[solo[0]],viewableArt:galleryFiles,HMCG710:Object.fromEntries(solo.map(f=>[f,[f]])),
 hmState:()=>({completed:['c2e4','c3e4']}),frame:dummy,image:dummy,node:dummy,btn:dummy,owner:{},
 cgPresent959:()=>bonusCount++
});
viewSolo(solo[0]);viewSolo(solo[2]);assert.equal(bonusCount,0);
viewSolo(solo[1]);assert.equal(bonusCount,1);
const heart='cg-ribbon-heart1396.png';
assert.equal(canView(heart,[],['c1e3'],[]),false);
assert.equal(canView(heart,[],[],['pond']),true);
assert.equal(canView(heart,[heart],[],[]),true);
for(const file of [heart,'cg-aqua-transform1396.png']){
 assert.ok(read('dev710').includes("'"+file+"':"));
 assert.ok(fs.existsSync('assets/'+file));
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
const petals53=ep('c5e5');
assert.equal(c.storyCG775(petals53,0),'cg-nocturne-lantern.png');
assert.equal(c.storyCG775(petals53,2),'cg790-c5e5.webp');
assert.equal(petals53.lines.filter((_,i)=>c.storyCG775(petals53,i)==='cg-nocturne-lantern.png').length,1);
for(const [chapter,who,key,file,early] of [
 [4,'ルーナ','luna','cg-luna-transform1469.png','cg757-c4e1.webp'],
 [5,'ステラ','stella','cg-stella-transform1469.png','cg-chart1449.png']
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

 // Verify all seven chapters after the awakening and continuity scripts have run.
 const revised1302=JSON.parse(fs.readFileSync('docs/dev1302/voice.json','utf8'));
 const used1302=new Set();
 assert.equal(eps.length,35);
 for(const episode of eps)for(const line of episode.lines){
   const key=JSON.stringify(line.slice(0,2)), file=c.HMVoice1107[key];
   assert.ok(file && fs.existsSync(file),episode.id+' '+key);
   if(revised1302[key]){
     assert.equal(revised1302[key].file,file);
     used1302.add(key);
   }
 }
 assert.equal(used1302.size,20); // dev1430 replaced the unmasking and the sisters' reply
 const updated1430=JSON.parse(fs.readFileSync('docs/dev1430/voice.json','utf8'));
 for(const [id,i] of [['c6e1',1],['c7e4',6]]){
   const k=JSON.stringify(eps.find(e=>e.id===id).lines[i].slice(0,2));
   assert.equal(c.HMVoice1107[k],updated1430[k].file);
 } // three sister lines in dev1344 and one signal in dev1362
 const sisters44=JSON.parse(fs.readFileSync('docs/dev1344/voice.json','utf8'));
 const gate44=eps.filter(e=>['c6e5','c7e1','c7e2'].includes(e.id)).flatMap(e=>e.lines);
 assert.equal(Object.keys(sisters44).length,8);
 for(const [key,v] of Object.entries(sisters44)){
   assert.ok(gate44.some(l=>JSON.stringify(l.slice(0,2))===key),key);
   assert.equal(c.HMVoice1107[key],v.file);
 }
 assert.match(gate44.map(l=>l[1]).join(''),/招待状.*地図.*封じ.*三回.*たたき返せば.*三回.*黒い根も.*両方の門/);
 const mother43=JSON.parse(fs.readFileSync('docs/dev1343/voice.json','utf8'));
 const family=eps.filter(e=>/^c6e[234]$/.test(e.id)).flatMap(e=>e.lines);
 assert.equal(family.filter(l=>mother43[JSON.stringify(l)]).length,9);
 assert.match(family.map(l=>l[1]).join(''),/母さん.*息子の帰り道.*窓を閉めても.*そばにいて/);
 for(const [id,key,original] of [['c4e4','neigeIce','neige'],['c5e4','violaSong','viola']]){
  for(const src of [read('hm-ui'),read('dev759')])assert.ok(id==='c5e4'?src.includes('hmViolaArt1352(e.id,'):src.includes('hmNeigeArt1377(e.id,'));
  for(const suffix of ['-nocturne.png','.webp'])assert.ok(fs.existsSync('assets/ch-'+original+suffix));
 }
 const songArt=vm.runInNewContext(read('hm-ui').match(/function hmViolaArt1352[^]*?\n}/)[0]+';hmViolaArt1352');
 const singingLine=eps.find(e=>e.id==='c6e4').lines.find(l=>l[0]==='ヴィオラ');
 assert.equal(songArt('c6e4',singingLine[1]),'violaSong');
 assert.equal(songArt('c6e3','わたしは みんなと 歌いたい。'),'viola');
 const queenPose=vm.runInNewContext(read('hm-ui').match(/function hmEclipseArt1378[^]*?\n}/)[0]+';hmEclipseArt1378');
 const queenLines=eps.flatMap(e=>e.lines).filter(l=>l[0]==='エクリプス');
 for(const [cue,key] of [['その港','eclipseRegret'],['窓を閉めても','eclipseStop'],['六つ目','eclipse'],['ごめんなさい','eclipseRegret']]){
  assert.equal(queenPose(queenLines.find(l=>l[1].includes(cue))[1]),key);
 }
 assert.ok(read('dev759').includes('hmEclipseArt1378(text)'));
 const snowArt=vm.runInNewContext(read('hm-ui').match(/function hmNeigeArt1377[^]*?\n}/)[0]+';hmNeigeArt1377');
 for(const [id,name,art,normal,special] of [['c4e4','ネージュ',snowArt,'neigeIce','neigeReach'],['c5e4','ヴィオラ',songArt,'violaSong','violaRemorse']]){
  const lines=eps.find(e=>e.id===id).lines.filter(l=>l[0]===name);
  assert.ok(lines.length>1);
  assert.equal(art(id,lines.at(-1)[1]),special);
  assert.equal(art(id,lines[0][1]),normal);
 }
 const nameSource=read('hm-ui').match(/function hmStoryName1350[^]*?\n}/)[0];
 const label=vm.runInNewContext(nameSource+';hmStoryName1350');
 const portStory=eps.find(e=>e.id==='c5e4');
 const firstName=portStory.lines.findIndex(l=>l[1].includes('ノクターンのヴィオラ'));
 assert.ok(firstName>0);
 for(const i of [0,firstName,0])assert.equal(label(portStory,i,portStory.lines[i][0]),i===firstName?'ヴィオラ':'防波堤の歌い手');
 assert.equal(label(portStory,1,'ステラ'),'ステラ');
 const portraitSource=read('hm-ui').match(/function hmKnightPortrait949[^]*?\n}/)[0];
 const portrait43=vm.runInNewContext(portraitSource+';hmKnightPortrait949');
 assert.equal(portrait43('c6e1',0,'セレナイト'),'selenite');
 for(const i of [0,5]){
   const line=ep('c6e2').lines[i];
   assert.equal(line[0],'セレナイト');
   assert.equal(portrait43('c6e2',i,...line),'seleniteUnmasked949');
 }
 const port42=JSON.parse(fs.readFileSync('docs/dev1342/voice.json','utf8'));
 const portLines=eps.filter(e=>e.id.startsWith('c5')).flatMap(e=>e.lines);
 assert.equal(portLines.filter(l=>port42[JSON.stringify(l)]).length,8);
 assert.match(portLines.map(l=>l[1]).join(''),/岩場に同じ灯り.*息をつくたび.*ノクターンのヴィオラ.*幻の灯台.*最後の船.*港に戻す.*窓がひとつ.*途中でぷつり/);
 const ice=ep('c4e4').lines;
 const voices41=JSON.parse(fs.readFileSync('docs/dev1341/voice.json','utf8'));
 assert.equal(ice.filter(l=>voices41[JSON.stringify(l)]).length,6);
 assert.match(ice.map(l=>l[1]).join(''),/椅子.*夢ごと凍らせた.*声も届かなかった.*ごめんなさい.*門を開ける/);
 const incident=ep('c6e1').lines.slice(9,12).map(l=>l[1]).join('');
 assert.match(incident,/百年前.*昼の城の記録.*事故.*地図の線.*あとから消した/);
 const latest=JSON.parse(fs.readFileSync('docs/dev1339/voice.json','utf8'));
 for(const [id,i] of [['c1e1',4],['c1e1',5],['c4e1',4]])assert(latest[JSON.stringify(ep(id).lines[i])]);
 assert.match(ep('c1e1').lines[5][1],/七つ.*砕け.*六つ/);
 assert.match(ep('c4e1').lines[4][1],/騎士になったときには.*閉じてた/);
 const revised1333=JSON.parse(fs.readFileSync('docs/dev1333/voice.json','utf8'));
 const revised1360=JSON.parse(fs.readFileSync('docs/dev1360/voice.json','utf8'));
 for(const i of [9,10,11])assert(revised1360[JSON.stringify(ep('c1e4').lines[i])]);
 const active1333=eps.slice(0,5).flatMap(e=>e.lines.filter(l=>revised1333[JSON.stringify(l)]));
 assert.equal(active1333.length,33);
 assert.match(ep('c1e1').lines[14][1],/わたしはリボン.*ハンカチ/);
 const revised1314=JSON.parse(fs.readFileSync('docs/dev1314/voice.json','utf8'));
 const active=new Set(eps.flatMap(e=>e.lines.map(l=>JSON.stringify(l.slice(0,2)))));
 assert.equal(Object.keys(revised1314).length,18);
 const retired1314=Object.keys(revised1314).filter(key=>!active.has(key));
 assert.equal(retired1314.length,3);
 const garden=ep('c1e5').lines[0];
 assert.match(garden[1],/タルトのあと.*花の様子/);
 assert(JSON.parse(fs.readFileSync('docs/dev1361/voice.json','utf8'))[JSON.stringify(garden)]);
 assert.match(ep('c1e4').lines[0][1],/水門/);
 assert.match(ep('c1e5').lines[0][1],/噴水/);
 assert.match(ep('c5e5').lines[12][1],/次の朝/);
 for(const [id,index,phrase] of [
   ['c1e1',14,'ハンカチ'],['c7e5',1,'ハンカチ'],
   ['c4e4',2,'椅子'],['c4e5',2,'窓ぎわ'],['c7e2',5,'窓ぎわ'],
   ['c6e3',5,'港でステラ'],['c6e3',6,'森のつる'],
   ['c6e1',4,'返事を待つ'],['c7e1',3,'合図']
 ])assert.ok(ep(id).lines[index][1].includes(phrase),id);
 console.log('PASS',eps.flatMap(e=>e.lines).length,'story lines with recorded audio and chapter one revisions');

// Late unlocks must not leak magical costumes into an earlier adventure.
const replayFriends=['aqua','flare','flora','luna','stella'];
for(const [id,awake] of Object.entries({pond:0,lantern:1,tree:2,dream:4,star:5})){
 battle.hmAdventureRun.run.id=id;
 for(const phase of ['cast','done'])for(const [index,friend] of replayFriends.entries()){
  const key=battle.hmAdventureFriendKey(friend,phase);
  assert.equal(key===friend+'Casual',index>=awake,id+' '+phase+' '+friend);
  if(index>=awake)assert.ok(fs.existsSync('assets/ch-'+friend+'-casual.webp'));
 }
}
const shadows={s:{},HMCore:{episodes:eps},hmScene:()=>'<div class="hmScene"></div>'};
shadows.window=shadows;
vm.runInNewContext(read('aqua-costume1287'),shadows);
for(const [id,index,file] of [['c1e2',2,'tree-shadow679'],['c1e4',0,'water-shadow'],['c2e1',0,'lantern-shadow678'],['c3e2',6,'tree-shadow679']]){
 const src='assets/en-'+file+'.webp';
 assert.ok(fs.existsSync(src));
 const render=i=>shadows.hmScene(ep(id).scene,'',{episode:ep(id),index:i});
 assert.equal(render(index).split(src).length,2);
 assert.ok(!render(index+1).includes(src));
 const copy={...ep(id),lines:ep(id).lines.map(([speaker])=>[speaker,'改稿後'])};
 assert.ok(shadows.hmScene(copy.scene,'',{episode:copy,index}).includes(src));
}
console.log('PASS 50 replay costume checks and four enemy entrances');

assert.match(ep('c1e5').lines.map(l=>l[1]).join(''),/女王さまに報告.*招待状.*泉を救って.*お礼.*追伸/);
const clips1362=JSON.parse(fs.readFileSync('docs/dev1362/voice.json','utf8'));
assert.equal(eps.flatMap(e=>e.lines).filter(l=>clips1362[JSON.stringify(l)]).length,12); // five lines replaced in dev1368, one in dev1369
const clips1368=JSON.parse(fs.readFileSync('docs/dev1368/voice.json','utf8'));
for(const line of [ep('c2e1').lines[0],]){
 const clip=clips1368[JSON.stringify(line)];
 assert(clip&&fs.existsSync(clip.file),JSON.stringify(line));
}
assert(!eps.some(e=>e.lines.some(l=>/ぴかっ/i.test(l[1]))));
assert.match(ep('c2e3').lines.map(l=>l[1]).join(''),/泉で拾った.*同じ人.*女王さま/);

const clips1369=JSON.parse(fs.readFileSync('docs/dev1369/voice.json','utf8'));
for(const l of [...ep('c2e3').lines.slice(-6),ep('c2e4').lines.at(-1),ep('c3e1').lines.at(-1),...ep('c3e3').lines.slice(4,6)])assert(fs.existsSync(clips1369[JSON.stringify(l)].file));
assert.doesNotMatch(JSON.stringify(ep('c2e3').lines),/三枚目|歌|楽譜/);
