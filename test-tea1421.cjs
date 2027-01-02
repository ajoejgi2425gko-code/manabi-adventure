// Node-only controller test with production recipes, control handlers, saving and a recording canvas.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync('engine/'+f+'.js','utf8'),line=(f,t)=>read(f).split('\n').find(s=>s.includes(t));
const files=JSON.parse(fs.readFileSync('sw.js','utf8').match(/const assetHashes = Object.freeze\((.*)\)/)[1]);
const check=p=>assert.ok(files[p]&&fs.existsSync(p),String(p));
const drawings=[],voices=[],downloads=[];
const ctx=new Proxy({drawImage(im){check(im.src);drawings.push(im.src)},createLinearGradient(){return {addColorStop(){}}},createRadialGradient(){return {addColorStop(){}}}},{get:(o,k)=>o[k]||(()=>{})});
class Node{
 constructor(tag,cls=''){this.tagName=tag;this.className=cls;this.dataset={};this.children=[];this.style={};this.classList={add:k=>this.className+=' '+k}}
 get isConnected(){return this===panel||!!this.parent?.isConnected}
 all(){return [this,...this.children.flatMap(n=>n.all())]}
 remove(){if(this.parent)this.parent.children=this.parent.children.filter(n=>n!==this);this.parent=null}
 append(...items){for(const n of items){n.remove();n.parent=this;this.children.push(n)}}
 prepend(n){n.remove();n.parent=this;this.children.unshift(n)}
 replaceChildren(...items){for(const n of [...this.children])n.remove();this.append(...items)}
 setAttribute(k,v){this[k]=v}
 getAttribute(k){return this[k]}
 querySelectorAll(sel){
  if(sel===':scope > img')return this.children.filter(n=>n.tagName==='img');
  return this.all().filter(n=>sel.split(',').some(s=>s==='[data-page]'?n.dataset.page:s.startsWith('.')?n.className.split(' ').includes(s.slice(1)):n.tagName===s));
 }
 querySelector(sel){return this.querySelectorAll(sel)[0]}
 getContext(){return ctx}
 getBoundingClientRect(){return {left:0,top:0,width:540,height:480}}
 setPointerCapture(){}
 click(){if(this.download)downloads.push(this.download);else this.onclick?.()}
 toBlob(fn){fn({})}
}
const panel=new Node('div'),friends=['mity','aqua','flare','flora','luna','stella'];
let failure=false,saved;
const env=vm.createContext({HMTea357:require('./engine/tea357'),HMTea358:require('./engine/tea358'),HMBake359:require('./engine/tea359'),HMMemory361:require('./engine/memory361'),HMRoom1417:require('./engine/room1417'),HMLife:vm.runInNewContext(read('hm-life')+';HMLife'),
 document:{createElement:t=>new Node(t)},app:panel,matchMedia:()=>({matches:true}),setTimeout(){},URL:{createObjectURL:()=>'photo',revokeObjectURL(){}},
 Image:class{constructor(){this.naturalWidth=500;this.naturalHeight=720}decode(){check(this.src);return Promise.resolve()}},
 HMMityGrowth913:{stage:()=>0},careRead512:()=>({}),teaGuests357:()=>friends,teaGuest650:()=>'assets/mity-happy.webp',teaName357:f=>f,
 roomAdapter753:()=>({read:()=>({finish:{wall:'original',floor:'original'}})}),currentCustomLook1220:()=>null,outfit240:()=>0,sprites240:['assets/ch-ribbon-casual.webp'],
 speak:t=>voices.push(t),s:{hmCampaign:{completed:['c1e3'],life:{bonds:{aqua:8}}}},hmState:()=>({life:env.HMLife.read(env.s.hmCampaign.life)}),
 save(){if(failure==='throw')throw Error('full');if(failure)return false;saved=JSON.stringify(env.s);return true}});
const run=t=>vm.runInContext(t,env);
for(const [f,k] of [['dev808','function commitFields1399('],['renew507','function mityBond1413('],['renew507','const friendLooks552='],['renew507','friendLooks552.flora.push'],['dev703','const friendOutfits703='],['dev703','friendLooks552[f].push'],['dev816','window.roomFinishArt1201='],['parts626','const HMDress644='],['ui357','function teaServe357(']])run(line(f,k).replace('window.roomFinishArt1201','var roomFinishArt1201'));
run('function friendLook552(f){return friendLooks552[f][0]}');
run(read('tea1421'));const tea=run('HMTea1421');
// Compare the drawing commands used for live recipes and their saved copies.
function traceRecipe(recipe){
 const ops=[];
 const canvas=new Proxy({},{
  get:(_,op)=>(...args)=>{
   ops.push([op,...args]);
   if(op==='createLinearGradient'||op==='createRadialGradient')return {addColorStop:(...stop)=>ops.push(['stop',...stop])};
  },
  set:(_,op,value)=>{if(typeof value==='string')ops.push([op,value]);return true}
 });
 tea.treat(canvas,recipe,270,240,1);
 assert.equal(ops.filter(x=>x[0]==='save').length,ops.filter(x=>x[0]==='restore').length);
 return ops;
}
const looks=new Set();
for(const type of [0,1])for(const kind of [0,1,2])for(const shape of type?[0,1,2]:[0]){
 const marks=[[0,-50,0],[1,0,-44],[2,46,0],[3,0,42],[4,0,0]];
 const recipe={...tea.blank(type),kind,shape,cut:true,marks};
 const saved=JSON.stringify(recipe),ops=traceRecipe(recipe);
 assert.equal(JSON.stringify(recipe),saved);
 assert.deepEqual(traceRecipe(JSON.parse(saved)),ops);
 assert.deepEqual(ops.filter(x=>x[0]==='translate').slice(-5),marks.map(([,x,y])=>['translate',x,y]));
 looks.add(JSON.stringify(ops));
}
assert.equal(looks.size,12);
const start=f=>{env.teaMemory361={owner:env.s,outfit:0,saved:false,baked:false};env.teaRun357=env.HMTea357.start(f,friends)};
for(const f of friends){
 start(f);const d=tea.fresh(),r=env.teaRun357;
 assert.equal(tea.chats[f].length,2);
 for(const row of tea.chats[f])assert.ok(row.length>=5&&row.length%2===1&&row.every(Boolean));
 tea.tastes[f].slice(3).forEach(id=>check('assets/'+id+'.webp'));
 for(let i=0;i<6;i++){
  d.theme=i;
  const p=tea.paths(d,r,['assets/tea1004-ribbon-seat.webp','assets/mity-happy.webp']);
  Object.values(p).forEach(check);
  if(i===5)assert.equal(Object.keys(p).filter(k=>k.startsWith('person')).length,7);
 }
}
const tick=()=>new Promise(res=>setImmediate(res));
function render(){
 const r=env.teaRun357,m=env.teaMemory361;
 if(r.finished)tea.finish(r,m);
 const root=new Node('div','tea622'),stage=new Node('div','teaStage622'),tools=new Node('div','sceneTeaControls714');
 for(const p of ['tea1004-ribbon-seat','tea1004-aqua-seat']){const im=new Node('img');im.src='assets/'+p+'.webp';stage.append(im)}
 const food=new Node('div','teaFood622');
 for(const k of env.HMTea357.foods){const b=new Node('button');b.textContent=k;b.onclick=()=>env.teaServe357(k);food.append(b)}
 if(!r.finished)tools.append(food);
 root.append(stage,tools);panel.replaceChildren(root);tea.mount(panel,r,m);
}
env.teaRender357=render;
const find=t=>panel.all().find(n=>n.textContent===t);
function press(t){const b=find(t);assert.ok(b&&!b.disabled,t);b.click()}
(async()=>{
 start('aqua');render();await tick();press('かざる');press('クロス・さくら ›');press('ハーブティー');await tick();
 press('おはなし');press(tea.chats.aqua[0][0]);press('イルカの おうち');assert.equal(voices.at(-1),tea.chats.aqua[0][4]);
 press('おやつ');press('♡ ケーキを つくる');for(const i of ['こむぎこ','たまご','いちご'])press(i);
 const bowl=panel.querySelector('canvas');assert.ok(find('ケーキを やく').disabled);
 for(let i=0;i<=80;i++)bowl[i?'onpointermove':'onpointerdown']({pointerId:1,clientX:270+110*Math.cos(i/6),clientY:236+110*Math.sin(i/6)});
 press('ケーキを やく');const icing=panel.querySelector('canvas');
 icing.onpointerdown({pointerId:1,clientX:170,clientY:230});icing.onpointermove({pointerId:1,clientX:360,clientY:230});assert.ok(env.teaMemory361.party.marks.length>6);
 env.teaMemory361.party.marks=[];press('いちご');panel.querySelector('canvas').onpointerdown({pointerId:2,clientX:270,clientY:236});
 press('チョコ');press('おまかせの かざり');press('ひとつ もどす');press('テーブルへ はこぶ');await tick();
 const m=env.teaMemory361;assert.equal(m.party.marks.length,10);assert.ok(m.party.made);assert.equal(m.party.cloth,1);assert.deepEqual(env.teaRun357.served,['cake']);
 press('パーティー');for(const t of tea.themes){press(t);await tick()}
 press('おへやの かべと ゆか');await tick();assert.ok(drawings.includes('assets/room819-heart-wall.webp'));
 press('しゃしん');await tick();press('しゃしんを ほぞん');assert.match(downloads[0],/\.png$/);
 press('おやつ');press('cookie');failure=true;press('fruit');assert.equal(env.s.hmCampaign.life.bonds.aqua,8);assert.equal(env.s.hmTeaMemory361,undefined);
 failure='throw';press('ほぞんを やりなおす');assert.equal(m.saved,false);assert.equal(env.s.friends1423?.aqua?.teas1473,undefined);
 failure=false;press('ほぞんを やりなおす');render();assert.equal(env.s.hmCampaign.life.bonds.aqua,10);assert.equal(env.s.friends1423.aqua.teas1473,1);assert.equal(env.s.hmTeaMemory361.length,1);assert.equal(env.s.hmTeaMemory361[0].baked,true);
 const old=env.s;env.s=JSON.parse(saved);assert.equal(env.s.hmCampaign.life.bonds.aqua,10);assert.deepEqual(env.s.hmCampaign.completed,['c1e3']);
 start('mity');render();press('fruit');press('cake');press('cookie');assert.equal(env.s.mityBond1413,2);assert.equal(old.mityBond1413,undefined);
 start('flora');render();press('cookie');press('cake');press('fruit');assert.equal(env.s.hmCampaign.life.bonds.flora,1);
 const memory=env.teaMemory361;memory.saved=false;env.s=JSON.parse(saved);const before=JSON.stringify(env.s);tea.finish(env.teaRun357,memory);assert.equal(JSON.stringify(env.s),before);
 start('aqua');env.s.hmCampaign.life.bonds.aqua=99;render();press('cookie');press('fruit');press('cake');assert.equal(env.s.hmCampaign.life.bonds.aqua,100);
 console.log('PASS tea: 6 guests, 12 conversations, 5 specials, table, mixing, decorating, serving, PNG request, save retry, reload, bond cap and idempotence');
 // Real kitchen and album handlers. Simulate two different render rates and a portrait pause.
 const frames=[],symbols=[];ctx.fillText=t=>symbols.push(t);ctx.isPointInPath=()=>true;
 let landscape=true;
 env.matchMedia=q=>({matches:q.includes('landscape')&&landscape});
 env.requestAnimationFrame=fn=>frames.push(fn);
 let now=1;
 function runFrames(n=55){
  for(let i=0;i<n&&frames.length;i++){now+=64;frames.shift()(now)}
 }
 env.s.teaVisits1422={};start('luna');render();await tick();
 const party=env.teaMemory361.party;
 assert.equal(party.wish,1);
 press('つくる');find('クッキー').parent.click();press('ほし');press('かたを ぬく');
 panel.querySelector('canvas').onpointerdown({clientX:270,clientY:224,pointerId:2});
 failure=true;press('テーブルへ はこぶ');assert.equal(env.teaRun357.served.length,0);
 failure=false;press('♡ のこす');press('テーブルへ はこぶ');await tick();
 assert.equal(party.plates.cookie.shape,1);assert.equal(party.plates.cookie.marks.length,1);
 assert.ok(party.thanked);assert.equal(tea.book().stars.length,1);
 landscape=false;runFrames(5);assert.equal(symbols.includes('もぐもぐ…'),false);
 landscape=true;runFrames();assert.ok(symbols.includes('もぐもぐ…'));assert.ok(symbols.includes('おいしい！'));
 press('つくる');find('パフェ').parent.click();press('いちご');press('チョコ');press('バニラ');press('テーブルへ はこぶ');await tick();runFrames();
 assert.equal(party.plates.fruit.type,2);assert.equal(party.plates.fruit.layers.length,3);
 press('つくる');find('アイス').parent.click();press('ぶどう');press('ミント');press('テーブルへ はこぶ');await tick();runFrames();
 assert.equal(party.plates.fruit.type,3);assert.equal(env.teaRun357.served.length,2);
 for(const title of ['こうちゃ','ジュース']){
  press('つくる');find(title).parent.click();
  for(let i=0;i<3;i++)press('くるくる まぜる');
  press('カップに そそぐ');await tick();runFrames();
 }
 assert.ok(symbols.includes('とくとく…')&&symbols.includes('ごくっ！'));
 assert.equal(tea.book().latest.length,6);
 assert.match(tea.reply(env.teaRun357,env.teaMemory361,'fruit'),/おつきさま/);
 const snapshot=JSON.stringify(party.plates.cookie);
 env.s=JSON.parse(saved);start('luna');render();press('ずかん');find('♡ クッキー').parent.click();press('これを もういちど だす');await tick();runFrames();
 assert.equal(JSON.stringify(env.teaMemory361.party.plates.cookie),snapshot);
 assert.equal(tea.book().likes.luna&2,2);
 assert.equal(tea.validArt({...tea.blank(0),marks:[[1,9000,1]]}),false);
 for(const id of friends){
  const seen=new Set();
  for(let i=0;i<3;i++){env.s.teaVisits1422[id]=i;seen.add(tea.request(id))}
  assert.equal(seen.size,3);
 }
 env.s.teaVisits1422.aqua=0;start('aqua');render();press('かざる');press('カップ・さくら ›');assert.ok(env.teaMemory361.party.thanked);
 for(let i=0;i<17;i++)assert.ok(tea.remember({...tea.blank(0),marks:[[1,i,0]]},null,true));
 assert.equal(tea.book().stars.length,18);assert.equal(tea.remember(tea.blank(0),null,true),false);
 assert.equal(tea.book().stars.length,18);
 const invite=tea.nextInvitation();let called;
 env.teaStart357=f=>called=f;panel.append(invite);invite.click();
 assert.ok(friends.includes(called));assert.notEqual(called,env.s.hmTeaMemory361[0].friend);
 called=null;env.s=JSON.parse(saved);invite.click();assert.equal(called,null);
 console.log('PASS 6 recipes, cookie cutout, layers, 18 wishes, retry, favorite cap, exact recreation, eating and pouring frames, portrait pause');

})().catch(e=>{console.error(e);process.exitCode=1});
