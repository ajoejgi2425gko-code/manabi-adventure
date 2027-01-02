const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(f,'utf8');
class N{
 constructor(tag){this.tag=tag;this.children=[];this.style={setProperty(k,v){this[k]=v}};this.classList={toggle(){},add(){}};this.isConnected=true}
 append(...nodes){this.children.push(...nodes)}
 prepend(...nodes){this.children.unshift(...nodes)}
 replaceChildren(...nodes){for(const old of this.children)old.isConnected=false;this.children=nodes}
 querySelector(q){return this.children.find(x=>'.'+x.className===q)}
 setAttribute(k,v){this[k]=v} focus(){} remove(){this.isConnected=false}
 getContext(){return {beginPath(){},moveTo(){},lineTo(){},stroke(){}}}
}
const frames=[],s={},panel=new N();
let ok=true;
const ctx=vm.createContext({s,HMCore:{read:structuredClone},hmState:()=>structuredClone(s.hmCampaign),
 save(){if(ok==='throw')throw Error('full');return ok},document:{createElement:t=>new N(t),getElementById:()=>null},
 app:{querySelector:()=>null},requestAnimationFrame:fn=>frames.push(fn),matchMedia:()=>({matches:true}),
 friendLook552:f=>'ch-'+f+'-casual.webp',speak(){},stopStoryVoice611(){},HMRoomGuests:{available:()=>false}});
for(const file of ['data/kingdom.js','engine/hm-life.js','engine/hm-kingdom.js','engine/friends1423.js'])vm.runInContext(read(file),ctx);
for(const [file,fn] of [['dev808','commitFields1399'],['hm-ui','hmCommit865']])vm.runInContext(read('engine/'+file+'.js').split('\n').find(l=>l.startsWith('function '+fn+'(')),ctx);
for(const file of ['hm-letters','hm-keepsakes','hm-display']){
 const script=read('engine/'+file+'.js');
 vm.runInContext(script.slice(0,script.indexOf('});')+3),ctx);
}
const api=vm.runInContext('HMFriends1423',ctx);
s.hmCampaign=vm.runInContext("({completed:['c1e3','c2e2','c3e2','c4e2','c5e2'],life:HMLife.read({}),kingdom:HMKingdom.read({items:{shell:2}})})",ctx);
const before=JSON.stringify(s),gift=vm.runInContext("HMKingdom.gift(hmState(),'aqua','shell').state",ctx);
for(ok of [false,'throw']){
 assert.equal(api.sendGift('aqua','shell',gift),false);assert.equal(api.complete('aqua','game'),false);assert.equal(JSON.stringify(s),before);
}
ok=true;assert.ok(api.sendGift('aqua','shell',gift));assert.match(api.mail('aqua')[0].text,/かいがら/);
ok=false;assert.equal(api.reply('aqua','gift1',0),false);ok=true;
assert.ok(api.reply('aqua','gift1',0));assert.equal(api.reply('aqua','gift1',0),false);
assert.equal(s.hmCampaign.kingdom.items.ribbon,1);
assert.deepEqual([0,4,5,9,10,14,15,19,20,49,50,99,100].map(api.ranksAt),[0,0,1,1,2,2,3,3,4,4,5,5,6]);
function drain(){for(let now=1;frames.length&&now<100000;now+=80)frames.shift()(now);assert.equal(frames.length,0)}
const button=(textContent,fn)=>Object.assign(new N('button'),{textContent,click(){if(!this.disabled)fn()}});
for(const [f,row] of Object.entries(api.cast)){
 for(const a of [row[1],row[2],'accessory-'+row[5],'ch-ribbon-casual'])assert.ok(fs.existsSync('assets/'+a+'.webp'),a);
 assert.equal(api.complete(f,'forever'),false);
 const stage=new N(),actions=new N(),line=new N();stage.append(Object.assign(new N(),{className:'guest1423'}));
 let wins=0;
 api.game(f,stage,actions,line,button,()=>true,()=>{wins++;assert.ok(api.complete(f,'game'))});
 const field=stage.children.at(-1),tray=actions.children.at(-1),buttons=()=>field.children.filter(b=>b.tag==='button');
 if(f==='aqua'){assert.equal(wins,0);assert.equal(stage.children.length,1);assert.ok(api.complete(f,'game',6))}
 if(f==='flare')for(let i=3;i<=5;i++){drain();const moves=line.textContent.match(/[◀★▶]/g);assert.equal(moves.length,i);moves.forEach(m=>buttons().find(b=>b.textContent===m).click())}
 if(f==='flora')for(let i=0;i<5;i++)tray.children[0].click();
 if(f==='luna'){
  tray.children[0].click();drain();
  for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if(!buttons()[i].disabled&&!buttons()[j].disabled){buttons()[i].click();buttons()[j].click();drain()}
 }
 if(f==='stella'){for(let i=0;i<=6;i+=2){buttons()[i].click();drain()}tray.children[0].click();tray.children[0].click()}
 drain();assert.equal(wins,f==='aqua'?0:1,f);assert.ok(api.reply(f,'play',1));assert.ok(api.mail(f).find(x=>x.id==='play').got);
 for(const kind of ['talk','advice'])for(let i=0;i<3;i++)assert.ok(api.complete(f,kind,i));
 assert.equal(api.mail(f).filter(x=>x.id==='talk').length,1);
 for(let i=0;i<10;i++)api.complete(f,'game');
 assert.ok(s.hmCampaign.life.bonds[f]>20);assert.ok(api.complete(f,'forever'));assert.equal(api.complete(f,'forever'),false);
}
ctx.app.querySelector=()=>panel;
const nav=new N();api.door(nav,()=>true);nav.children[0].onclick();
const dialog=panel.children.at(-1);dialog.children.at(-1).children.at(-1).children.find(b=>b.textContent==='また こんど').onclick();
api.door(nav,()=>true);assert.equal(nav.children.length,1);
s.hmCampaign.life.day++;api.door(nav,()=>true);assert.equal(nav.children.length,2);
for(let i=2;i<42;i++){s.hmCampaign.life.day=i;assert.ok(api.reply('aqua','day'+i,0))}
assert.equal(api.mail('aqua').length,32);assert.equal(api.reply('aqua','day41',1),false);
console.log('PASS dev1423 friendship, 4 local games, visits, letters, gifts, rollback, cap and badge');
assert.ok(api.complete('flora','talk',0));const previousTopic=s.friends1423.flora.topic;
s.hmCampaign.life.day++;assert.ok(api.complete('flora','talk',0));assert.notEqual(s.friends1423.flora.topic,previousTopic);
for(const data of Object.values(api.chats)){assert.equal(data.length,30);for(const q of data)assert.equal(q.length,7)}


// Run the same profile writer as the game, with isolated in-memory storage.
Object.assign(ctx,{family:{active:'a',profiles:[{id:'a',record:structuredClone(s)},{id:'b',record:{}}]},
 copyRecord:structuredClone,writeFamily971:()=>ok,saveToast971(){},$:()=>({}),save:()=>true});
vm.runInContext(read('engine/part-07.js').split('\n').find(l=>l.startsWith('const save12=save;')),ctx);
const questions=new Set();
for(const f of Object.keys(api.cast)){
 s.friends1423[f]={};
 for(const [kind,count] of [['talk',20],['advice',10]]){
  const sequence=new Set();
  s.hmCampaign.life.bonds[f]=25;
  for(let i=0;i<count*3;i++){
   const index=api.topic(f,kind),q=api.chats[f][index];
   sequence.add(index);questions.add(q[0]);assert.ok(q.every(x=>x&&!/\p{Script=Han}/u.test(x)));
   assert.equal(new Set([q[1],q[3],q[5]]).size,3);
   const [preferred,hint]=api.wishes[f][index],before=s.hmCampaign.life.bonds[f];
   assert.ok([0,1,2].includes(preferred)&&hint.length>0);
   assert.ok(api.complete(f,kind,Math.floor(i/count)));
   assert.equal(s.hmCampaign.life.bonds[f]-before,Number(preferred===Math.floor(i/count)),f+' '+index);
   assert.equal(s.friends1423[f].topic,index);assert.equal(s.friends1423[f].last,Math.floor(i/count));
  }
  assert.equal(sequence.size,count);assert.equal(s.hmCampaign.life.bonds[f],25+count);
 }
 assert.equal(api.storyLine(f),'');
 assert.ok(fs.statSync('assets/friend1424-'+f+'.png').size>100000);
}
assert.equal(questions.size,150);
s.hmCampaign.completed.push('c7e4');assert.ok(api.storyLine('luna'));
s.hmCampaign.life.bonds.aqua=14;s.hmDressOwned644=[3];s.hmDressActive644=3;s.friendLooks552={aqua:1};assert.ok(ctx.save());
ok=false;assert.equal(api.complete('aqua','game'),false);assert.equal(s.bestDays1424,undefined);
ok=true;assert.ok(api.complete('aqua','game'));const mark=s.hmCampaign.life.day;
assert.equal(s.bestDays1424.aqua.day,mark);assert.equal(ctx.family.profiles[1].record.bestDays1424,undefined);
s.hmCampaign.life.day++;s.hmCampaign.kingdom.items.shell=1;
const give=vm.runInContext("HMKingdom.gift(hmState(),'aqua','shell').state",ctx);
ctx.app.querySelector=()=>null;assert.ok(api.sendGift('aqua','shell',give));assert.ok(api.reply('aqua','gift1',1));
assert.equal(s.bestDays1424.aqua.day,mark);assert.equal(api.memories('aqua')[0][2],mark);
assert.equal(api.memories('aqua')[1][2],s.hmCampaign.life.day);
assert.equal(api.memories('aqua')[2][2],mark);
assert.ok(api.complete('aqua','game'));assert.ok(api.complete('aqua','forever'));
assert.ok(api.memories('aqua').every(m=>m[1]&&m[2]));
assert.equal(api.complete('aqua','forever'),false);
assert.equal(s.bestDays1424.aqua.look.dress,3);assert.equal(s.friends1423.aqua.playLook.friend,1);s.hmDressActive644=0;assert.equal(s.friends1423.aqua.exchangeLook.dress,3);
const stored=JSON.parse(JSON.stringify(ctx.family.profiles[0].record));
assert.equal(stored.friends1423.aqua.firstPromise,s.hmCampaign.life.day);
assert.equal(stored.bestDays1424.aqua.day,mark);
N.prototype.querySelector=function(q){return this.children.find(x=>x.isConnected&&'.'+x.className===q)};
const root=new N();ctx.app.querySelector=()=>root;
function tap(label){
 const side=root.querySelector('.buddy1423').children[2],b=side.children[1].children.find(el=>el.tag==='button'&&el.textContent.includes(label));
 assert.ok(b&&!b.disabled,label);b.onclick();
}
api.invite(root);api.invite(root);assert.equal(root.children.length,1);
root.children[0].onclick();ok=false;tap('また こんど');assert.equal(s.inviteDay1424,undefined);
ok=true;tap('また こんど');assert.equal(s.inviteDay1424,s.hmCampaign.life.day);api.invite(root);assert.ok(!root.querySelector('.invite1424'));
s.hmCampaign.life.day++;api.invite(root);root.querySelector('.invite1424').onclick();tap('おしゃべり');
const modal=()=>root.querySelector('.buddy1423');
const close=()=>modal().children[0].children.at(-1).onclick();
close();
for(const f of Object.keys(api.cast)){
 api.open(f,'forever');tap('みせて');
 assert.equal(modal().children[1].children[0].src,'assets/friend1424-'+f+'.png');
 tap('えを おおきく');modal().children.at(-1).children[1].onclick();
 tap('つぎへ');tap('つぎへ');
 if(f!=='aqua'){ok=false;tap('ずっと しんゆうだよ');assert.ok(!s.friends1423[f].badge);ok=true;tap('ほぞんする');assert.ok(s.friends1423[f].badge)}
 tap('アルバム');tap('しゃしん');tap('ずっと しんゆうの やくそく');
 const snapshot=JSON.stringify(s);tap('やくそくを もういちど');tap('みせて');tap('つぎへ');tap('つぎへ');tap('アルバム');assert.equal(JSON.stringify(s),snapshot);close();
}
console.log('PASS dev1424: 150 questions, 450 choices, profile save and dates, invitations, five promise events and album replay');

const gifts=Object.keys(api.cast);
s.hmCampaign.letters=gifts.slice(1);
s.hmCampaign.keepsakes=['flare'];
s.hmCampaign.displayKeepsakes=['flare'];
const oldPhotos=JSON.stringify(s.bestDays1424);
const detail=new N('div');
api.entry(detail,'aqua');
const labels=detail.children[0].children.slice(1).map(x=>x.textContent);
assert.equal(labels.length,7);
assert.equal(labels[0],'おはなし');assert.match(labels[1],/あそぶ/);
assert.match(labels[5],/しゃしんを とる/);assert.match(detail.children[0].children[7].children[1].textContent,/おてがみ/);
let roomUpdates=0;api.openAlbum('aqua',()=>roomUpdates++);tap('おてがみを よむ');tap('ゆうじょうの おてがみ');
assert.ok(s.hmCampaign.letters.includes('aqua'));tap('たからものへ');
ok=false;tap('うけとる');assert.equal(s.hmCampaign.keepsakes.join(),'flare');
ok=true;tap('うけとる');tap('おへやに かざる');
assert.deepEqual([...s.hmCampaign.displayKeepsakes].sort(),['aqua','flare']);
ok=false;tap('おへやから しまう');assert.ok(s.hmCampaign.displayKeepsakes.includes('aqua'));
ok=true;tap('おへやから しまう');assert.equal(s.hmCampaign.displayKeepsakes.join(),'flare');
tap('みんなの おくりもの');tap('フレア');tap('たからもの');tap('おへやから しまう');close();
assert.equal(roomUpdates,2);
for(const f of gifts.slice(2)){api.openAlbum(f);tap('たからもの');tap('うけとる');close()}
assert.equal(new Set(s.hmCampaign.keepsakes).size,5);
assert.equal(s.hmCampaign.keepsakes.length,5);
assert.equal(s.hmCampaign.displayKeepsakes.length,0);
assert.equal(JSON.stringify(s.bestDays1424),oldPhotos);
assert.equal(ctx.family.profiles[0].record.hmCampaign.keepsakes.length,5);
console.log('PASS album entry, mail, five keepsakes, display, rollback and photos');


// Use a fixed shuffle to exercise the public buttons without exposing card faces.
ctx.document.createElementNS=(_,tag)=>new N(tag);
vm.runInContext('Math.random=()=>0.99999',ctx);
const board=()=>modal().children[1].querySelector('.cards1438');
const back1438=()=>modal().children[0].children[0].onclick();
function start1438(f,pairs){
 api.open(f,'game');tap('しんけい');tap(pairs===6?'12まい':'16まい');
 assert.equal(board().children.length,2*pairs);
 for(const b of board().children){assert.equal(b.className,'card1438 back');assert.equal(b.children[0].textContent,'✦')}
}
function pair1438(i,j){
 const cards=board().children;
 assert.ok(!cards[i].disabled&&!cards[j].disabled);
 cards[i].onclick();cards[i].onclick();
 assert.equal(cards[i].className,'card1438 face');
 cards[j].onclick();assert.ok(cards.every(x=>x.disabled));drain();
}
for(const f of Object.keys(api.cast)){
 s.friends1423[f]={};s.hmCampaign.life.bonds[f]=1;
 for(const count of [6,8]){
  start1438(f,count);
  const snapshot=JSON.stringify(s);
  for(let i=0;i<count-1;i++)pair1438(i,i+count);
  ok=false;pair1438(count-1,2*count-1);
  assert.equal(JSON.stringify(s),snapshot);
  ok=true;tap('ほぞんする');
  assert.equal(s.friends1423[f].memoryWins1438,count===6?1:2);
  assert.equal(s.hmCampaign.life.bonds[f],count===6?3:5);
  assert.equal(api.mail(f).filter(x=>x.id==='play').length,1);
  assert.match(api.mail(f).find(x=>x.id==='play').text,/しんけい/);
  assert.match(api.memories(f)[0][0],/しんけい/);
  tap('もういちど あそぶ');assert.equal(board().children.length,count*2);
  back1438();back1438();if(f==='aqua')assert.ok(!modal().children[2].children[1].children.some(b=>b.textContent.includes('かいがら')));else{tap(api.cast[f][3]);back1438()}close();drain();
 }
}
const unchanged=JSON.stringify(s);
start1438('flare',6);
const interrupted=board().children;
interrupted[0].onclick();interrupted[1].onclick();
ctx.s={};drain();ctx.s=s;close();
assert.equal(JSON.stringify(s),unchanged);
start1438('stella',6);
pair1438(0,1);
assert.ok(board().children.every(c=>c.className==='card1438 back'));
pair1438(6,7);
assert.equal(board().children.filter(c=>c.className==='card1438 friend').length,4);
pair1438(8,9);
assert.match(modal().children[0].children[1].textContent,/ステラの かち/);
tap('もういちど あそぶ');
for(let i=0;i<3;i++)pair1438(i,i+6);
pair1438(3,4);pair1438(10,11);
assert.match(modal().children[0].children[1].textContent,/ひきわけ/);
tap('あそびを えらぶ');close();
start1438('aqua',6);
const cards1438=board().children;
cards1438[0].onclick();cards1438[1].onclick();
ctx.document.hidden=true;
for(let i=0;i<30;i++)frames.shift()(i*100);
assert.equal(cards1438[0].className,'card1438 face');
ctx.document.hidden=false;close();drain();
assert.equal(JSON.stringify(s),unchanged);
assert.equal(ctx.family.profiles[1].record.friends1423,undefined);
console.log('PASS memory: five partners, two decks, remembered pairs, win/draw/loss, pause, retry, album and letters');


// Use the shipped buttons, frame clock, profile writer and hidden-hand rules.
const table=key=>modal().children[1].querySelector('.'+key+'1439');
const startTable=(f,key,hard)=>{
 api.open(f,'game');tap(key==='gem'?'ほうせき えあわせ':'ババぬき');
 tap(key==='gem'?(hard?'32こ':'20こ'):(hard?'15まい':'９まい'));
 assert.ok(table(key));
};
const resetFriend=f=>{s.friends1423[f]={};s.hmCampaign.life.bonds[f]=0};
const fixed=()=>vm.runInContext('Math.random=()=>0.99999',ctx);
function winTable(f,key,hard){
 const before=JSON.stringify(s);
 fixed();startTable(f,key,hard);
 ok=false;
 if(key==='maid'){
  const hand=()=>table(key).children[0].children;
  assert.equal(hand().length,hard?8:5);
  for(let i=0;i<(hard?4:2);i++){
   assert.ok(hand().every(b=>b.children[0].textContent==='✦'));
   const b=hand()[0];b.onclick();b.onclick();assert.ok(hand().every(x=>x.disabled));
   drain();
  }
 }else{
  const cells=table(key).children;
  assert.equal(cells.length,25);
  tap('ヒント');
  const marked=cells.filter(b=>b.classList.has('tip1439'));
  assert.equal(marked.length,2);
  marked[0].onclick();marked[1].onclick();
  assert.ok(cells.every(b=>b.disabled));drain();
 }
 assert.equal(JSON.stringify(s),before);
 ok=true;tap('ほぞんする');
 assert.equal(s.friends1423[f].tableWins1439[key],hard?2:1);
 assert.equal(s.hmCampaign.life.bonds[f],hard?4:2);
 assert.equal(api.mail(f).filter(x=>x.id==='play').length,1);
 const label=key==='gem'?'ほうせき えあわせ':'ババぬき';
 assert.ok(api.memories(f)[0][0].includes(label));
 assert.ok(api.mail(f).find(x=>x.id==='play').text.includes(label));
 tap('もういちど');assert.ok(table(key));back1438();back1438();close();
}
const mockElement=ctx.document.createElement;
ctx.document.createElement=tag=>{
 const b=mockElement(tag);b.classList=new Set();
 b.classList.remove=b.classList.delete;return b;
};
for(const f of Object.keys(api.cast))for(const key of ['maid','gem']){
 resetFriend(f);
 winTable(f,key,false);winTable(f,key,true);
}
const untouched=JSON.stringify(s);
startTable('aqua','maid',false);
const pull=i=>{table('maid').children[0].children[i].onclick();drain()};
let calls=0;
ctx.testRandom=()=>calls++===0?.99999:0;
vm.runInContext('Math.random=testRandom',ctx);
pull(4);pull(0);pull(0);
assert.match(modal().children[0].children[1].textContent,/アクアの かち/);
tap('もういちど');table('maid').children[0].children[0].onclick();close();drain();
assert.equal(JSON.stringify(s),untouched);
console.log('PASS five friends × two games × two levels, win, loss, retry, mail, album, cancellation');


// Replay generated layouts. The hint must be legal and must not mutate the grid.
const gameSource=read('engine/friends1423.js');
const rules=vm.runInContext('(()=>{'+gameSource.slice(gameSource.indexOf(' function gemLines('),gameSource.indexOf(' function gemSwap('))+';return {gemLines,gemHint,gemBoard,swap}})()',ctx);
let seed1439=123;
ctx.random1439=()=>((seed1439=(Math.imul(seed1439,1664525)+1013904223)>>>0)/4294967296);
vm.runInContext('Math.random=random1439',ctx);
for(const colors of [[0,1,2,3],[0,1,2,3,4]])for(let n=0;n<500;n++){
 const a=rules.gemBoard(colors),saved=a.join();
 assert.equal(rules.gemLines(a).size,0);
 const [i,j]=rules.gemHint(a);
 assert.equal(a.join(),saved);
 assert.equal(Math.abs(i%5-j%5)+Math.abs(Math.floor(i/5)-Math.floor(j/5)),1);
 rules.swap(a,i,j);assert.ok(rules.gemLines(a).size>=3);
}
const playField=()=>table('gem').children;
let lost=false;
for(let run=0;run<20&&!lost;run++){
 const previous=JSON.stringify(s);
 startTable('aqua','gem',true);
 for(let m=0;m<8&&table('gem');m++){
  const tiles=playField(),a=tiles.map(b=>b.gem1439);
  const moves=[];
  for(let i=0;i<25;i++)for(const j of [i+1,i+5]){
   if(j>=25||j===i+1&&i%5===4)continue;
   rules.swap(a,i,j);const size=rules.gemLines(a).size;rules.swap(a,i,j);
   moves.push({i,j,size});
  }
  const play=({i,j})=>{tiles[i].onclick();tiles[j].onclick()};
  play(moves.find(x=>!x.size));assert.equal(frames.length,0);
  assert.equal(tiles.map(b=>b.gem1439).join(),a.join());
  play(moves.find(x=>x.size===3)||moves.find(x=>x.size));drain();
 }
 lost=modal().children[0].children[1].textContent.includes('おしい');
 if(lost)assert.equal(JSON.stringify(s),previous);
 close();
}
assert.ok(lost);
console.log('PASS 1000 playable gem boards, hints, invalid moves, cascades and defeat');


// Drive the same frame queue as the production buttons. Advance all callbacks at one timestamp.
let now1440=0;
function advance1440(){now1440+=80;for(const fn of frames.splice(0))fn(now1440)}
function until1440(condition){
 for(let i=0;i<150&&!condition();i++)advance1440();
 assert.ok(condition(),'expected phase not reached');
}
const games1440={lights:'ひかりの きおく',grab:'おかし はやどり'};
function open1440(f,key,hard){
 api.open(f,'game');tap(games1440[key]);tap(hard?'チャレンジ':'やさしい');
 assert.ok(table(key));
}
function winLights(hard){
 for(let n=0;n<(hard?5:4);n++){
  const tiles=table('lights').children;
  assert.equal(tiles.length,hard?16:9);
  until1440(()=>tiles.some(b=>b.textContent==='★'));
  const lights=tiles.filter(b=>b.textContent==='★');
  assert.equal(lights.length,n+(hard?4:3));
  assert.ok(tiles.every(b=>b.disabled));
  until1440(()=>tiles.some(b=>!b.disabled));
  if(n===0){
   tap('もういちど みる');assert.ok(lights.every(b=>b.textContent==='★'));
   until1440(()=>tiles.some(b=>!b.disabled));
  }
  for(const tile of lights.reverse()){tile.onclick();tile.onclick();assert.equal(tile.textContent,'♥')}
 }
 drain();
}
function grab1440(hard,win){
 const board=table('grab'),[sample,bar,tray]=board.children;
 assert.equal(tray.children.length,hard?6:4);
 assert.ok(tray.children.every(b=>b.disabled));
 tray.children[0].onclick();assert.equal(sample.children.length,1);
 until1440(()=>!tray.children[0].disabled);
 const target=sample.children[1].textContent;
 assert.equal(tray.children.filter(b=>b['aria-label']===target).length,1);
 ctx.document.hidden=true;const before=bar.style['--left'];
 for(let i=0;i<50;i++)advance1440();
 assert.equal(bar.style['--left'],before);ctx.document.hidden=false;
 const plate=tray.children.find(b=>(b['aria-label']===target)===win);
 plate.onclick();plate.onclick();assert.ok(tray.children.every(b=>b.disabled));
 assert.equal(plate.className,win?'sweet1440 right1440':'sweet1440 miss1440');
 until1440(()=>!table('grab')||sample.children.length===1);
}
for(const f of Object.keys(api.cast))for(const key of Object.keys(games1440)){
 resetFriend(f);
 for(const hard of [false,true]){
  const snapshot=JSON.stringify(s);
  open1440(f,key,hard);ok=false;
  if(key==='lights')winLights(hard);
  else for(let j=0;j<(hard?5:3);j++)grab1440(hard,true);
  assert.equal(JSON.stringify(s),snapshot);
  ok=true;tap('ほぞんする');
  assert.equal(s.friends1423[f].tableWins1439[key],hard?2:1);
  assert.equal(s.hmCampaign.life.bonds[f],hard?4:2);
  const mail=api.mail(f).filter(x=>x.id==='play');
  assert.equal(mail.length,1);assert.ok(mail[0].text.includes(games1440[key]));
  assert.ok(api.memories(f)[0][0].includes(games1440[key]));
  tap('もういちど あそぶ');assert.ok(table(key));back1438();back1438();close();drain();
 }
}
const before1440=JSON.stringify(s);
open1440('aqua','lights',false);
const dark=table('lights').children.filter(b=>b.textContent!=='★');
ctx.document.hidden=true;for(let i=0;i<60;i++)advance1440();ctx.document.hidden=false;
assert.ok(dark.every(b=>b.disabled));drain();
for(const tile of dark.slice(0,3))tile.onclick();
drain();assert.match(modal().children[0].children[1].textContent,/おしい/);close();
open1440('flare','grab',false);grab1440(false,false);drain();
assert.match(modal().children[0].children[1].textContent,/フレアの かち/);close();
open1440('luna','grab',true);until1440(()=>!table('grab').children[2].children[0].disabled);
ctx.s={};drain();ctx.s=s;close();
assert.equal(JSON.stringify(s),before1440);
console.log('PASS lights and sweets: 20 scenarios, previews, pause, replay, failed saves, scoring, timeout and profile isolation');

const portal=new N('div'),portrait=new N('div');
portal.parentElement={querySelector:()=>portrait};
let visited='',sent='';
const oldAction=(textContent,code,album=false)=>({textContent,getAttribute:()=>code,hasAttribute:k=>album&&k==='data-replay914',click(){visited=textContent}});
portal.querySelectorAll=()=>[Object.assign(oldAction('おへやに よぶ',''),{classList:{contains:k=>k==='inviteRoom734'}}),oldAction('おへや','friendRoom551('),oldAction('きせかえ','friendDress552('),oldAction('おでかけの おはなしを もういちど','',true)];
ctx.hmGiftMenu=f=>sent=f;
api.entry(portal,'aqua');
const doors=portal.children[0].children;
assert.equal(doors.length,8);
const answers=()=>modal().children[2].children[1].children.filter(b=>b.tag==='button');
const replyFirst=()=>{assert.equal(answers().length,3);answers()[0].onclick()};
s.friends1423.aqua.turn=0;s.hmCampaign.kingdom.items.shell=0;
doors[1].onclick();const first=answers()[0];close();
assert.equal(s.friends1423.aqua.turn,0);
doors[1].onclick();assert.equal(answers()[0].textContent,first.textContent);
const beforeTalk1462=JSON.stringify(s);
ok=false;replyFirst();assert.equal(JSON.stringify(s),beforeTalk1462);
ok=true;tap('ほぞんする');assert.equal(s.friends1423.aqua.turn,1);
assert.ok(!answers().some(b=>/プレゼント|あげる|さがす/.test(b.textContent)));
tap('もっと はなす');assert.equal(answers()[0].textContent,api.chats.aqua[api.topic('aqua','advice')][1]);
replyFirst();assert.equal(s.friends1423.aqua.turn,2);tap('またね');assert.equal(sent,'');

doors[2].onclick();tap('しんけい');close();
doors[6].onclick();tap('ゆうじょう アルバム');tap('おてがみを よむ');close();
doors[6].onclick();tap('ゆうじょう アルバム');tap('しゃしんと おもいで');tap('よんだ おはなし');tap('おでかけの おはなし');assert.match(visited,/もういちど/);
assert.equal(portrait.children.length,0);
ctx.roomVisit756=f=>visited='room:'+f;ctx.friendDress552=f=>visited='dress:'+f;
ctx.teaGuests357=()=>Object.keys(api.cast);ctx.teaStart357=f=>visited='tea:'+f;
for(const f of Object.keys(api.cast)){
 const panel=new N('div');panel.querySelectorAll=portal.querySelectorAll;
 api.entry(panel,f);const row=panel.children[0].children;
 assert.deepEqual(row.slice(1,6).map(b=>b.textContent),['おはなし','あそぶ','おへや','きせかえ','おちゃかい']);
 assert.match(row[6].textContent,/しゃしんを とる/);
 row[3].onclick();tap('の おへやへ');assert.equal(visited,'room:'+f);
 row[3].onclick();tap('リボンの おへやに よぶ');assert.equal(visited,'おへやに よぶ');
 row[4].onclick();assert.equal(visited,'dress:'+f);
 row[5].onclick();assert.equal(visited,'tea:'+f);
}
console.log('PASS six companion routes, gift, play, mail, replay and portrait');

s.hmCampaign.kingdom.items.shell=2;
s.friends1423.aqua.turn=6;doors[1].onclick();replyFirst();ok=false;tap('ひとつ あげる');
assert.equal(s.hmCampaign.kingdom.items.shell,2);ok=true;tap('ひとつ あげる');
assert.equal(s.hmCampaign.kingdom.items.shell,1);tap('おへんじを よむ');
console.log('PASS direct favorite gift, rollback and letter');

const actions1454=()=>modal().children[2].children[1].children;
const gift1454=api.mail('aqua').find(x=>x.id==='gift'+s.friends1423.aqua.sent);
assert.equal(modal().children[2].children[0].textContent,gift1454.text);
const snapshot1454=JSON.stringify(s);
ok=false;tap('わたしも うれしい');assert.equal(JSON.stringify(s),snapshot1454);
ok=true;tap('わたしも うれしい');assert.equal(api.mail('aqua').find(x=>x.id===gift1454.id).answer,0);
back1438();assert.match(actions1454()[0].textContent,/ゆうじょうの おてがみ/);
for(let page=0;page<7&&!actions1454().some(b=>b.textContent.includes('#'+gift1454.id.slice(4)));page++)tap('つぎの おてがみ');
tap('#'+gift1454.id.slice(4));assert.ok(actions1454().some(x=>x.textContent.includes('リボン「')));
back1438();back1438();assert.equal(answers().length,3);close();
doors[6].onclick();tap('ゆうじょう アルバム');tap('おてがみを よむ');back1438();tap('たからもの');tap('みんなの おくりもの');back1438();close();
for(const f of Object.keys(api.cast)){
 fixed();start1438(f,6);
 for(let i=0;i<6;i++)pair1438(i,i+6);
 const saved=JSON.stringify(s);
 if(f==='aqua'){tap('アルバムを みる');tap('おてがみを よむ');back1438()}
 back1438();tap('しんけい');close();drain();assert.equal(JSON.stringify(s),saved);
}
console.log('PASS direct replies, saved answers, album and game return routes for five friends');
const query1454=ctx.app.querySelector;
let selected1454='aqua';
ctx.app.querySelector=selector=>{
 if(selector==='[data-friend734="flare"]')return {click(){selected1454='flare'}};
 if(selector==='.friendDetail734')return {querySelectorAll:()=>[oldAction(selected1454+' の おもいで','',true)]};
 return query1454(selector);
};
doors[6].onclick();tap('ゆうじょう アルバム');tap('たからもの');tap('みんなの おくりもの');tap('フレア');tap('しゃしんと おもいで');tap('よんだ おはなし');tap('flare の おもいで');
assert.equal(visited,'flare の おもいで');
ctx.app.querySelector=query1454;
console.log('PASS replay follows the selected album');

// Drive the six-turn sequence through the actual entry buttons for each friend.
const script510=read('engine/renew507.js');
vm.runInContext(script510.slice(script510.indexOf('const friendship510='),script510.indexOf('let friendshipRun510=')),ctx);
vm.runInContext(script510.split('\n').find(l=>l.startsWith('const friendCG538=')),ctx);
ctx.friendshipOpen510=f=>visited='story:'+f;
ctx.hmFriendStory=f=>visited='outing:'+f;
for(const f of Object.keys(api.cast)){
 const panel=new N('div');panel.querySelectorAll=portal.querySelectorAll;
 api.entry(panel,f);
 const enter=()=>panel.children[0].children[1].onclick();
 const gift=vm.runInContext('HMKingdomData.friends.'+f+'.gift',ctx);
 s.hmCampaign.kingdom.items[gift]=2;
 s.hmCampaign.kingdom.events=[];s.hmCampaign.friendship510={};
 s.friends1423[f]={turn:0,badge:true};
 s.hmCampaign.life.bonds[f]=20;
 for(let n=0;n<6;n++){
  enter();
  const kind=n%3===1?'advice':'talk',question=api.chats[f][api.topic(f,kind)];
  assert.deepEqual(answers().map(b=>b.textContent),[question[1],question[3],question[5]]);
  const old=answers()[0];replyFirst();old.onclick();
  assert.equal(s.friends1423[f].turn,n+1);
  assert.equal(s.hmCampaign.kingdom.items[gift],2);
  assert.ok(!answers().some(b=>/さがす|えらぶ/.test(b.textContent)));
  if(n===0||n===3){assert.ok(answers().some(b=>b.textContent.includes('ひとつ あげる')));tap('またね')}
  if(n===1){tap('きかせて');assert.equal(visited,'story:'+f);s.hmCampaign.friendship510[f]=[0,1]}
  if(n===2){tap('いっしょに いこう');assert.equal(visited,'outing:'+f)}
  if(n===4){tap('ききたいな');assert.equal(modal().children[2].children[0].textContent,api.cast[f][7]);close()}
  if(n===5){tap('いこう！');tap('また こんど');back1438()}
  assert.equal(s.hmCampaign.kingdom.items[gift],2);
 }
}
assert.equal(sent,'');
console.log('PASS five friends: automatic chat, advice, optional gift, story, outing, secret and cancellation');

// Long friendships retain the first promise. A favorite win pays once per in-game day.
const life63=vm.runInContext('HMLife',ctx);
for(const [raw,expected] of [[-2,0],[20,20],[66,66],[120,100]])assert.equal(life63.read({bonds:{aqua:raw}}).bonds.aqua,expected);
for(const [f,game] of Object.entries({aqua:'gem',flare:'grab',flora:'maid',luna:'memory',stella:'lights'})){
 const win=()=>api.complete(f,'game',game==='memory'?6:{game,mode:'Easy'});
 s.friends1423[f]={badge:true};s.hmCampaign.life.bonds[f]=20;
 api.open(f,'game');assert.equal(answers().filter(b=>b.textContent.startsWith('♥ ')).length,1);close();
 const snapshot=JSON.stringify(s);ok=false;assert.equal(win(),false);assert.equal(JSON.stringify(s),snapshot);ok=true;
 assert.ok(win());assert.equal(s.hmCampaign.life.bonds[f],23);
 assert.ok(win());assert.equal(s.hmCampaign.life.bonds[f],25);
 s.hmCampaign.life.day++;assert.ok(win());assert.equal(s.hmCampaign.life.bonds[f],28);
 assert.equal(api.complete(f,'forever'),false);
 for(const pick of [0,1]){
  s.friends1423[f]={badge:true};
  let firstChoice;
  for(const mark of [35,50,75,100]){
   s.hmCampaign.life.bonds[f]=mark;
   const view=new N('div');api.entry(view,f);assert.match(view.children[0].children[0].textContent,/✦/);
   api.open(f);assert.equal(answers().length,2);const original=answers()[pick].textContent;
   if(mark===35)firstChoice=original;
   const saved=JSON.stringify(s);back1438();assert.equal(JSON.stringify(s),saved);
   api.open(f);const selected=answers()[pick];assert.equal(selected.textContent,original);
   ok=false;selected.onclick();assert.equal(JSON.stringify(s),saved);
   ok=true;selected.onclick();selected.onclick();
   const result=modal().children[2].children[0].textContent;
   assert.ok(result.includes(original));if(mark===100)assert.ok(result.includes(firstChoice));
   assert.equal(s.friends1423[f].project1463[mark].choice,pick);
   assert.equal(ctx.family.profiles[0].record.friends1423[f].project1463[mark].choice,pick);
   const after=JSON.stringify(s);tap('アルバムへ');tap('しゃしんと おもいで');tap('よんだ おはなし');tap('♥ '+mark+'　');tap('あのときの へんじ');
   assert.equal(modal().children[2].children[0].textContent,result);back1438();assert.ok(answers().some(b=>b.textContent.includes('♥ '+mark)));back1438();assert.ok(answers().some(b=>b.textContent.includes('よんだ おはなし')));back1438();assert.ok(answers().some(b=>b.textContent.includes('おてがみを よむ')));close();assert.equal(JSON.stringify(s),after);
   api.open(f);assert.equal(answers().length,3);assert.doesNotMatch(modal().children[2].children[0].textContent,/undefined/);close();
  }
 }
 assert.ok(win());assert.equal(s.hmCampaign.life.bonds[f],100);
}
console.log('PASS seven ranks, daily favorites, 20 friendship scenes, both paths, retry, album replay and cap');

// A new friend has four clear sections. Following a hint must not grant the reward.
for(const f of Object.keys(api.cast)){
 const n=s.hmCampaign;
 n.letters=[];n.keepsakes=[];n.displayKeepsakes=[];n.kingdom.items={};
 n.life.bonds[f]=0;s.friends1423[f]={};
 const text=()=>modal().children[2].children[0].textContent;
 const before=JSON.stringify(s);
 api.openAlbum(f);
 assert.equal(answers().length,3);
 assert.match(answers()[0].textContent,/0 \/ 4/);
 assert.equal(modal().children[1].children.length,2);
 tap('しゃしん');
 tap('はじめての あそび');assert.match(text(),/クリア/);back1438();
 tap('プレゼントこうかん');assert.match(text(),/あそんだ きねん/);back1438();
 tap('しんゆうに なった');assert.match(text(),/あと 15/);back1438();
 tap('ずっと しんゆう');assert.match(text(),/あと 20/);back1438();back1438();
 tap('たからもの');assert.match(text(),/なかよし 3/);back1438();
 assert.ok(!answers().some(b=>b.textContent.includes('つづき')));
 close();assert.equal(JSON.stringify(s),before);
 n.life.bonds[f]=3;api.openAlbum(f);tap('たからもの');tap('おてがみを よむ');
 ok=false;tap('ゆうじょうの おてがみ');assert.ok(!s.hmCampaign.letters.includes(f));ok=true;
 tap('ゆうじょうの おてがみ');back1438();back1438();assert.match(text(),/あと 2/);close();
 s.hmCampaign.life.bonds[f]=5;api.openAlbum(f);assert.match(text(),/たからもの/);
 tap('たからもの');tap('うけとる');assert.ok(s.hmCampaign.keepsakes.includes(f));close();
 assert.ok(api.complete(f,'game'));api.openAlbum(f);tap('しゃしん');tap('プレゼントこうかん');
 tap('おてがみを よむ');back1438();assert.ok(answers().some(b=>b.textContent.includes('プレゼントこうかん')));close();
 s.hmCampaign.life.bonds[f]=35;api.openAlbum(f);assert.equal(answers().length,3);close();api.open(f);
 answers()[0].onclick();tap('アルバムへ');tap('しゃしんと おもいで');tap('よんだ おはなし');assert.ok(answers().some(b=>b.textContent.includes('♥ 35')));close();
}
console.log('PASS album: 5 partners, 3 sections, unlock hints, mail retry, treasure, chapter entry and back');

// Simulate local midnight without changing the game's day or the computer clock.
{
 let date=1,tea=null;
 ctx.Date=class extends Date{constructor(){super(2027,0,date,12)}};
 ctx.teaGuests357=()=>Object.keys(api.cast);ctx.teaStart357=f=>tea=f;
 const room=read('engine/hm-room-guests.js');
 ctx.HMRoomGuests=vm.runInContext(room.slice(0,room.indexOf('const hmGuestRoom'))+';HMRoomGuests',ctx);
 const visit=read('engine/dev1004.js').split('\n').find(x=>x.includes('hmGuestVisit=function(f,prepared=null)'));
 vm.runInContext(visit+'\nreturn true}',ctx);
 const n=s.hmCampaign;n.life.day=120;
 n.keepsakes=[];n.displayKeepsakes=[];n.roomGuests=[];
 delete s.social1465;delete s.inviteDay1424;delete s.roomFriend736;
 for(const f of Object.keys(api.cast)){s.friends1423[f]={};n.life.bonds[f]=10}
 const invite=()=>{api.invite(root);return root.querySelector('.invite1424')};
 const seen=new Set();
 for(let j=0;j<5;j++){
  const b=invite();assert.equal(invite(),b);const f=b.plan1465.friend;seen.add(f);
  assert.equal(b.idea1465[0],'play');
  const prior=JSON.stringify(s);
  b.onclick();close();assert.equal(invite(),b);assert.equal(JSON.stringify(s),prior);
  b.onclick();ok=false;answers()[0].onclick();assert.equal(JSON.stringify(s),prior);
  ok=true;answers()[0].onclick();assert.equal(answers().length,2);
  close();assert.ok(!invite());date++;
 }
 assert.equal(seen.size,5);
 const teaCard=invite();assert.equal(teaCard.idea1465[0],'tea');
 teaCard.onclick();tap('おちゃかいを ひらく');assert.equal(tea,teaCard.plan1465.friend);assert.ok(!invite());
 date++;const stale=invite();ctx.s={};stale.onclick();assert.ok(!modal());ctx.s=s;
 s.hmCampaign.life.day++;stale.onclick();if(modal()){tap('また こんど');assert.ok(!modal())}
 assert.notEqual(s.social1465.invite.day,s.hmCampaign.life.day);
 const knock=()=>{const nav=new N();api.door(nav,()=>true);api.door(nav,()=>true);assert.ok(nav.children.length<=1);return nav.children[0]};
 const visitors=new Set();
 for(let j=0;j<5;j++){
  const b=knock(),f=b.plan1465.friend;visitors.add(f);
  b.onclick();tap('おへやに よぶには');back1438();
  const snapshot=JSON.stringify(s);ok=false;answers()[j%2].onclick();assert.equal(JSON.stringify(s),snapshot);
  ok=true;answers()[j%2].onclick();assert.equal(s.friends1423[f].doorChoice1465,j%2);tap('またね');
  assert.ok(!knock());date++;
 }
 assert.equal(visitors.size,5);
 const again=knock();again.onclick();
 assert.match(modal().children[2].children[0].textContent,/このまえは/);
 close();
 const next=invite(),id=next.plan1465.friend;
 s.hmCampaign.life.bonds[id]=35;next.remove();
 const chapterCard=invite();assert.equal(chapterCard.idea1465[0],'chapter');
 chapterCard.onclick();tap('いっしょに よむ');assert.equal(answers().length,2);close();
 assert.equal(s.friends1423[id].project1463,undefined);
 date++;

 s.hmCampaign.keepsakes=['flora'];s.hmCampaign.displayKeepsakes=['flora'];
 const guest=knock();assert.equal(guest.plan1465.friend,'flora');guest.onclick();
 const before=JSON.stringify(s);
 ok=false;tap('おへやに どうぞ');assert.equal(JSON.stringify(s),before);
 ok=true;tap('おへやに どうぞ');assert.equal(s.roomFriend736,'flora');
 assert.ok(s.hmCampaign.roomGuests.includes('flora'));assert.ok(!modal());assert.ok(!knock());
 delete s.roomFriend736;assert.ok(!knock());
 date++;assert.ok(knock());
 console.log('PASS daily invitations, five favorite routes, tea, profile isolation, doorstep replies, room guest retry and midnight');
}

{
 let opened=0;
 const guide=read('engine/dev1067.js').match(/function hmGuide1472\(\)\{[\s\S]*?\n\}/)[0];
 vm.runInNewContext(guide+'\nhmGuide1472()',{
  hmScene:()=>'',window:{HMShell1047(){}},hmPage:(_,html)=>vm.runInNewContext(html.match(/onclick="([^"]+)">ミティと/)[1],{hmMityLife(){opened++}})
 });
 assert.equal(opened,1);
 const scene=read('engine/renew507.js').split('\n').filter(line=>/^(const favoriteReply1472=|function friendshipFinish510\()/.test(line)).join('\n');
 for(const f of Object.keys(api.cast))for(let i=0;i<2;i++){
  const points=[0,1].map(choice=>{
   const owner={},state={life:{bonds:{[f]:15}}};
   assert.equal(vm.runInNewContext(scene+'\nfriendshipFinish510()',{
    friendshipRun510:{owner,f,i,choice},s:owner,hmState:()=>state,friendshipRead510:()=>({[f]:Array(i).fill(0)}),
    HMLife:{available:()=>true,bondMax:100},hmCommit865:()=>true,friendshipBook510(){}
   }),true);
   return state.life.bonds[f]-15;
  });
  assert.deepEqual(points.sort(),[0,1]);
 }
 console.log('PASS Mity guide and 10 friendship scenes, both choices');
}

{
 let now=1;
 ctx.Date=class extends Date{constructor(){super(2027,0,now,12)}};
 ctx.roomEdit348=()=>visited='edit';
 ctx.teaStart357=f=>visited='tea:'+f;
 const ids=Object.keys(api.cast);
 for(const f of ids){
  s.friends1423[f]={};s.hmCampaign.life.bonds[f]=12;
  for(let pose=0;pose<=4;pose++){
   const card=api.printShot(f,{pose,bg:1,guest:1,frame:0,special:false});
   for(const img of card.children.slice(0,2))assert.ok(fs.existsSync(img.src),img.src);
   for(const img of api.printShot(f,{pose,bg:2,special:true,frame:3}).children.slice(0,2))assert.ok(fs.existsSync(img.src),img.src);
  }
  assert.ok(fs.existsSync('assets/cg-friend-'+f+'.webp'));
  assert.match(api.relicArt(f).src,/^data:image\/svg/);
 }
 const saveCopy=()=>JSON.stringify(s);
 api.open('aqua','quest');const before=saveCopy();ok=false;tap('もようがえ');assert.equal(saveCopy(),before);
 ok=true;tap('もようがえ');assert.equal(visited,'edit');assert.ok(!api.mission('aqua').ready);
 s.roomFree499=[{id:'test',x:12}];assert.ok(api.mission('aqua').ready);
 api.open('aqua');ok=false;tap('おれいを もらう');assert.equal(api.mission('aqua').count,0);
 ok=true;tap('おれいを もらう');assert.equal(api.mission('aqua').count,1);assert.equal(api.collect('aqua'),false);
 const beforeReply=saveCopy();ok=false;tap('わたしも');assert.equal(saveCopy(),beforeReply);
 ok=true;tap('わたしも');assert.ok(api.mail('aqua').find(t=>t.id==='thanks1').got);
 assert.equal(api.reply('aqua','thanks1',1),false);close();
 assert.ok(api.mission('aqua').wait);
 const dayLetter=api.mail('aqua').find(x=>x.id.startsWith('day'));
 assert.ok(api.reply('aqua',dayLetter.id,1));
 now++;
 assert.ok(api.mail('aqua').some(x=>x.id!==dayLetter.id&&x.invite&&x.answer===undefined));
 api.open('aqua');assert.match(modal().children[2].children[0].textContent,/おへんじ ありがとう/);
 answers()[0].onclick();close();assert.equal(s.friends1423.aqua.answer1473,null);
 assert.equal(api.mission('aqua').kind,'game');
 assert.ok(api.accept('flare'));assert.ok(!api.collect('flare'));assert.ok(api.complete('flare','game',{game:'grab',mode:'0'}));assert.ok(api.collect('flare'));
 api.open('flora','quest');tap('おちゃかい');assert.equal(visited,'tea:flora');assert.ok(!api.collect('flora'));
 s.friends1423.flora.teas1473=1;assert.ok(api.collect('flora'));
 api.open('luna','quest');tap('しゃしんを とる');tap('リボン　');tap('ルーナ　');
 ok=false;tap('この しゃしん');assert.equal(api.shots('luna').length,0);ok=true;tap('この しゃしん');assert.ok(api.mission('luna').ready);
 tap('おへやに かざる');assert.equal(s.wall1473.f,'luna');close();
 api.open('stella','quest');tap('しゃしんを とる');for(let j=0;j<3;j++)tap('わく　');
 tap('この しゃしん');assert.ok(api.mission('stella').ready);close();
 const snap=api.shots('stella')[0];s.friends1423.stella.shots1473=Array.from({length:12},()=>({...snap}));
 api.open('stella','studio');tap('この しゃしん');tap('1　');tap('この しゃしんと');assert.equal(api.shots('stella').length,12);close();
 const stage=new N('div');ctx.setTimeout=()=>0;N.prototype.addEventListener=()=>{};
 s.hmCampaign.keepsakes=ids;s.hmCampaign.displayKeepsakes=ids;s.roomFriend736='flora';
 api.roomMagic(stage,()=>true);assert.equal(stage.children[0].children.length,6);stage.children[0].children[3].onclick();
 assert.match(stage.children.at(-1).children.at(-1).textContent,/フローラ/);
 for(let month of [0,3,6,9]){
  ctx.Date=class extends Date{constructor(){super(2027,month,1)}};
  s.hmCampaign.life.bonds.aqua=100;s.friends1423.aqua={};
  api.open('aqua','quest');tap('ふたりで でかける');assert.equal(api.mission('aqua').q.season,(month+10)%12/3|0);
  answers()[1].onclick();tap('おれいへ');tap('おれいを もらう');tap('わたしも');assert.ok(s.friends1423.aqua.best1473);assert.equal(s.hmCampaign.life.bonds.aqua,100);
  tap('しんゆうの ドレス');tap('この しゃしん');assert.ok(api.shots('aqua')[0].special);close();
 }
 console.log('PASS 5 requests, letter rewards, wardrobe art, camera, room effects, 4 seasons, rollback and retry');
}

{
 const spoken=[],queue=[],voices=JSON.parse(read('docs/dev1474/voice.json'));
 ctx.speak=(text,who)=>spoken.push(JSON.stringify([who,text]));
 ctx.hmSpeakLines1015=lines=>queue.push(lines);
 s.storyAutoVoice611=true;
 for(const f of Object.keys(api.cast)){
  s.friends1423[f]={};s.hmCampaign.life.bonds[f]=12;
  api.open(f,'quest');assert.ok(voices[spoken.at(-1)],spoken.at(-1));close();
  api.open(f,'studio');const auto=spoken.at(-1);assert.ok(voices[auto],auto);
  const n=spoken.length;tap('わく　');assert.equal(spoken.length,n);
  modal().children[0].children[2].onclick();assert.equal(spoken.at(-1),auto);
  tap('この しゃしん');assert.ok(voices[spoken.at(-1)]);close();
  const daily=api.mail(f).find(x=>x.invite);assert.ok(api.reply(f,daily.id,0));
  s.hmCampaign.life.day++;api.open(f);assert.ok(voices[JSON.stringify(queue.at(-1)[0])]);close();
  s.storyAutoVoice611=false;const before=spoken.length;api.open(f,'studio');assert.equal(spoken.length,before);
  modal().children[0].children[2].onclick();assert.ok(voices[spoken.at(-1)]);assert.equal(spoken.length,before+1);close();s.storyAutoVoice611=true;
 }
 console.log('PASS automatic and manual VOICEVOX cues on five friend screens and split next-day speech');
}
