const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const read=n=>fs.readFileSync('engine/'+n+'.js','utf8');
const html=fs.readFileSync('index.html','utf8'),sw=fs.readFileSync('sw.js','utf8');
assert.doesNotMatch(html+sw,/engine\/(dev866|ui866|dev868)\.|assets\/closet866\//);
assert.doesNotMatch(read('ui355'),/HMCloset866|パーツコーデ/);
assert.match(html,/engine\/fashion1419.js/);
const assets=JSON.parse(sw.match(/const assetHashes = Object.freeze\((.*)\)/)[1]);
const check=p=>assert.ok(assets[p]&&fs.existsSync(p),p);
const c=vm.createContext({HMCoord704:require('./engine/dev704'),HMCoord706:require('./engine/dev706'),HMLook355:require('./engine/look355'),HMRoom1417:require('./engine/room1417')});
const run=t=>vm.runInContext(t,c);
run(`var window=globalThis,s={hmCloset866:{active:true,parts:{top:1}},outfit240:0,hmJewels517:['star'],hmJewelColors1218:{ribbon:{star:'purple'}},hmEarActive774:true},fail=false;
var save=()=>{if(fail==='throw')throw Error();return !fail},app={querySelector:()=>null},document={getElementById:()=>null},playRoom=()=>{},hmAccessoryChoose312=()=>{},friendDress552=()=>{},friendJewelToggle553=()=>{},outfit240=()=>s.outfit240,hmState=()=>({}),HMRewards310={owned:()=>['star']},dressOwned314=()=>true,hmAccessoryState312=()=>s.hmJewels517[0]||null,jewels517=()=>s.hmJewels517,jewelOrder531=()=>jewels517(),jewelPosition506=()=>[35,25],jewelScale517=()=>1,sprites240=['assets/ch-ribbon-casual.webp','assets/ch-ribbon-magic.webp'];`);
const parts=read('parts626'),start=parts.indexOf('function wardrobeCommit815(');
run(parts.slice(start,parts.indexOf('\nfunction ',start+10)));
run(parts.split('\n').find(l=>l.startsWith('const HMDress644=')));
run(read('part-07').split('\n').find(l=>l.startsWith('function retireParts1419')));
run('retireParts1419(s)');
assert.equal(c.s.hmCloset866.active,false);assert.equal(c.s.hmCloset866.parts.top,1);
for(const f of ['ui355','dev774','fashion1419'])run(read(f));
const game=run('HMFashion1419');
assert.equal(run('customLook1220({kind:"parts",parts:{}})'),null);
for(const ev of game.events){check('assets/'+ev[3]+'.webp');check('assets/'+ev[4]+'.webp')}
const card=game.current(1,new Date(2026,4,7)),desc=game.describe(card);
assert.equal(card.season,1);assert.equal(desc.layers.length,3);desc.layers.forEach(l=>check(l.file));
assert.match(game.praise(desc,1),/むらさき/);
assert.equal(new Set(game.events.map((_,i)=>game.praise(desc,i))).size,4);
assert.ok(game.store([card]));assert.ok(!game.store(Array(25).fill(card)));
run('s=JSON.parse(JSON.stringify(s));s.hmJewels517=[];s.hmEarActive774=false;s.outfit240=1;s.hmJewelColors1218={}');
for(c.fail of ['throw',true]){
 const before=JSON.stringify(c.s);
 assert.equal(game.wear(game.album()[0]),false);assert.equal(game.store([]),false);assert.equal(JSON.stringify(c.s),before);
}
c.fail=false;assert.ok(game.wear(game.album()[0]));assert.equal(c.s.outfit240,0);assert.equal(c.s.hmEarActive774,true);assert.equal(c.s.hmJewelColors1218.ribbon.star,'purple');
c.s.hmDressOwned644=[1,2,3,4,5,6];
for(const id of c.s.hmDressOwned644){
 c.s.hmDressActive644=id;const d=game.current(0);check(game.describe(d).src);
 delete c.s.hmDressActive644;assert.ok(game.wear(d));assert.equal(c.s.hmDressActive644,id);delete c.s.hmDressActive644;
}
for(const code of c.HMCoord704.keys()){
 c.s.hmRoomCoord638=code;const snap=game.current(null);
 check(game.describe(snap).src);delete c.s.hmRoomCoord638;
 assert.ok(game.wear(snap));assert.equal(c.s.hmRoomCoord638,code);
}
assert.ok(game.store([]));assert.equal(game.album().length,0);
console.log('PASS fashion invitations, jewelry, 6 dresses, 27 colors, retirement, album limits, reload, rollback and retry');
// Drive the public controls with a recording DOM; artwork and wardrobe data come from the app.
class Element {
 constructor(tag){this.tagName=tag;this.children=[];this.dataset={};this.style={setProperty(){}}}
 get isConnected(){return this===panel||!!this.parent?.isConnected}
 get firstChild(){return this.children[0]}
 setAttribute(k,v){this[k]=v}
 append(...nodes){for(const n of nodes){this.children.push(n);n.parent=this}}
 prepend(n){this.children.unshift(n);n.parent=this}
 replaceChildren(...nodes){for(const n of this.children)n.parent=null;this.children=[];this.append(...nodes)}
 remove(){this.parent.children=this.parent.children.filter(v=>v!==this);this.parent=null}
 focus(){}
 all(){return [this,...this.children.flatMap(n=>n.all())]}
 querySelector(k){return this.all().find(n=>'.'+n.className===k)}
 getContext(){return new Proxy({drawImage(im){check(im.src);draws.push(im.src)}},{get:(o,k)=>o[k]||(()=>{})})}
}
const panel=new Element('section'),stage=new Element('div'),rail=new Element('div'),draws=[];
rail.className='closetTabs761';stage.className='dressStage284';panel.append(rail,stage);
c.document.createElement=t=>new Element(t);c.Image=class{constructor(){this.width=500;this.height=800}decode(){return Promise.resolve()}};
c.setTimeout=()=>{};c.playRoom=()=>{rail.replaceChildren();game.mount(panel,stage,'ribbon')};
const find=label=>panel.all().find(n=>n.textContent===label);
const press=label=>{const b=find(label);assert.ok(b,label);assert.ok(!b.disabled);b.onclick()};
const tick=()=>new Promise(resolve=>setImmediate(resolve));
(async()=>{
 c.playRoom();press('♡ おさそい');find('アクアの いずみの おちゃかい').parent.onclick();
 c.s.hmDressActive644=5;c.playRoom();assert.ok(stage.querySelector('.magic1419'));
 press('アクアと さつえい');await tick();assert.ok(draws.includes('assets/dress644-5.webp'));assert.ok(draws.includes('assets/ch-aqua-casual-joy.webp'));
 press('いずみ ›');press('ほし ›');await tick();press('アルバムに のこす');
 assert.equal(game.album()[0].frame,3);assert.equal(game.album()[0].bg,1);
 delete c.s.hmDressActive644;c.playRoom();press('アルバム');await tick();press('この ふくを きる');assert.equal(c.s.hmDressActive644,5);
 press('アルバム');press('けす');press('ほんとうに けす？');assert.equal(game.album().length,0);
 console.log('PASS invite, change, frame, background, photo, album wear and confirmed removal');
press('‹ もどる');
// Verify the same wardrobe tables, shop entries and unlock gates as the player.
c.HMDress314=require('./engine/dress314');
const pick=(file,token)=>read(file).split('\n').find(l=>l.includes(token));
run(pick('part-20','const sprites240=').replace('const sprites240','sprites240'));
run(pick('ui314','sprites240.push').split(';')[0]);
run(pick('dev729','const art=k=>')+'\n'+pick('dev729','HMDress644.items.push'));
run(['const friendLooks552=','friendLooks552.flora.push','function friendAllowed552('].map(k=>pick('renew507',k)).join('\n'));
run(pick('dev703','const friendOutfits703=')+'\n'+pick('dev703','friendLooks552[f].push')+'\n'+pick('dev1004','friendLooks552.stella.includes'));
c.HMKingdomData={friends:{aqua:{name:'アクア'},luna:{name:'ルーナ'},flora:{name:'フローラ'},flare:{name:'フレア'},stella:{name:'ステラ'}}};
c.HMLife={available:()=>true};c.dressOwned314=()=>!!c.s.hmDress314;
c.s.hmDressOwned644=[];delete c.s.hmDressActive644;delete c.s.hmRoomCoord638;
const all=game.catalog();
assert.equal(all.length,12);assert.equal(all.filter(x=>x.owned).length,4);
all.forEach(x=>{assert.ok(x.title);check(x.src)});
assert.equal(all.find(x=>x.id===7).price,0);
assert.equal(game.paired('aqua',3),null);
let route;
c.dressRoom644=id=>route=id;c.hmDressShop314=()=>route='ball';
c.playRoom();press('ずかん');find('みつあみの ふだんぎ').parent.onclick();assert.equal(route,7);
find('おはなの ドレス').parent.onclick();assert.equal(route,'ball');
press('‹ もどる');
const stageBox=new Element('div'),art=new Element('img'),controls=new Element('div');
stageBox.append(art);panel.append(stageBox,controls);
stageBox.querySelector=k=>k==='img'?art:stageBox.all().find(n=>'.'+n.className===k);
stageBox.classList={add:k=>stageBox.className=k};
let tries=0;
game.reveal(stageBox,controls,()=>tries++);game.reveal(stageBox,controls,()=>tries++);
assert.equal(controls.children.length,1);press('いますぐ きてみる');assert.equal(tries,1);
stageBox.remove();controls.remove();
c.s.hmDressOwned644=[1,2,3,4,5,6,7];c.s.hmDress314=true;
assert.ok(game.catalog().every(x=>x.owned));
for(const who of Object.keys(c.HMKingdomData.friends)){
 for(let theme=0;theme<6;theme++){
  const before=JSON.stringify(c.s);
  const pair=game.paired(who,theme);assert.ok(pair,who+' '+theme);
  const info=game.pairInfo(pair.pair);check(info.src);
  assert.equal(JSON.stringify(c.s),before);
  assert.equal(game.describe(pair).src,info.item.src);
  assert.ok(game.wear(pair));assert.equal(c.s.friendLooks552[who],info.index);
 }
}
c.HMLife.available=()=>false;assert.equal(game.paired('luna',0),null);
c.HMLife.available=()=>true;c.playRoom();press('おそろい');press('ルーナ');
const before=JSON.stringify(c.s);
find('パジャマ').parent.onclick();await tick();
assert.equal(JSON.stringify(c.s),before);
assert.ok(draws.includes('assets/art703-3102-02.webp'));
press('アルバムに のこす');
run('s=JSON.parse(JSON.stringify(s))');
c.playRoom();assert.equal(game.album()[0].pair.who,'luna');
press('アルバム');await tick();
for(c.fail of [true,'throw']){
 const backup=JSON.stringify(c.s);press('ふたりで きる');assert.equal(JSON.stringify(c.s),backup);
}
c.fail=false;press('ふたりで きる');assert.equal(c.s.hmDressActive644,4);assert.equal(c.s.friendLooks552.luna,3);
assert.equal(game.wear({...game.album()[0],pair:{who:'luna',theme:0}}),false);
console.log('PASS 12 clothes, gift and shop routes, chest, 30 pairs, photo preview, album reload, two-person rollback and retry');

// Drive the public shop's ownership checks with the production commit/rollback functions.
const shop=read('dev783');
const routeCode=shop.slice(shop.indexOf(' const magicBuy='),shop.indexOf(' buy349=function(id)'));
run(pick('dev808','function commitFields1399(')+'\n'+pick('dev808','function shopCommit808('));
run(pick('ui314','function hmDressBuy314(')+'\n'+pick('parts626','function dressBuy644('));
run(`var receipts=[],flow={owner:s},inShop=()=>true,shopFailure808=()=>false,hmWallet295=()=>s.hmEconomy,
 hmJewelBuy295=()=>{},buy349=()=>{},purchase360=()=>{},receipt=kind=>receipts.push(kind),
 current=()=>({querySelector:()=>null}),names240=['','','','','ドレス'];
 s.hmDress314=false;s.hmDressOwned644=[];s.hmEconomy={jewels:500};`+routeCode);
for(const [buy,kind,cost] of [['dressBuy644(3)','dress',150],['dressBuy644(7)','dress',0],['hmDressBuy314()','magic',120]]){
 const start=c.s.hmEconomy.jewels,len=c.receipts.length;
 c.fail='throw';run(buy);assert.equal(c.receipts.length,len);assert.equal(c.s.hmEconomy.jewels,start);
 c.fail=false;run(buy);run(buy);
 assert.equal(c.receipts.length,len+1);assert.equal(c.receipts.at(-1),kind);assert.equal(c.s.hmEconomy.jewels,start-cost);
}
console.log('PASS purchase receipt gates, free gift, failures, retries and no double spend');

})().catch(e=>{console.error(e);process.exitCode=1});
