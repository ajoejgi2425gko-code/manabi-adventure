// Run the shipped room module with the production shop and a recording canvas.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=name=>fs.readFileSync('engine/'+name+'.js','utf8');
const shop=require('./engine/catalog349.js'),room=require('./engine/room1417.js');
const windowCode=read('dev816').split('\n').filter(x=>x.trim().startsWith('HMCatalog349.items[')).join('\n');
vm.runInNewContext(windowCode,{HMCatalog349:shop});
const paths=JSON.parse(fs.readFileSync('sw.js','utf8').match(/const assetHashes = Object.freeze\((.*)\)/)[1]);
function verify(src){assert.ok(paths[src]&&fs.existsSync(src),src)}
assert.equal(room.themes.length,8);
assert.equal(room.themes.flatMap(t=>t[1]).length,44);
for(const [,list] of room.themes)for(const id of list)assert.ok(shop.items[id],id);
for(const id of ['tank1417','box1417','bedflare','bedstella']){
 const p=shop.items[id];verify(p.image);
 assert.equal(shop.buy({},p.price-1,id),null);
 const buy=shop.buy({},p.price,id);assert.equal(buy.jewels,0);
 assert.ok(shop.read(JSON.parse(JSON.stringify(buy.state))).owned.includes(id));
 assert.equal(shop.buy(buy.state,p.price,id),null);
}
assert.deepEqual([4,5,9,10,15,16,18,19].map(room.period),['night','morning','morning','day','day','sunset','sunset','night']);
assert.equal(room.kind('furn662-7-copy1012-3'),'piano');
assert.match(room.comment('tank1417-copy1012','すいそう','aqua'),/おきにいり/);
for(const [guest,id] of Object.entries({aqua:'bedaqua',flora:'bedflora',luna:'bedmoon',flare:'bedflare',stella:'bedstella'})){
 assert.match(room.comment(id+'-copy1012','ベッド',guest),/おきにいり/);
 assert.doesNotMatch(room.comment('teacake','ケーキ',guest),/おきにいり/);
}
const draws=[],text=[],clicks=[];
const ctx=new Proxy({drawImage(img){if(img.tagName!=='CANVAS')verify(img.src);draws.push(img.src)},fillText(t){text.push(t)},createLinearGradient(){return {addColorStop(){}}}},{get:(o,k)=>o[k]||(()=>{})});
class Node{
 constructor(tag,cls=''){this.tagName=tag.toUpperCase();this.className=cls;this.children=[];this.style={getPropertyValue:k=>k.includes('wall')?'url("assets/room819-heart-wall.webp")':'url("assets/room819-pink-floor.webp")'};this.dataset={};this.complete=true;this.naturalWidth=240;this.naturalHeight=240}
 get classList(){return {add:c=>this.className+=' '+c,contains:c=>this.className.split(' ').includes(c),remove:c=>this.className=this.className.replace(c,'')}}
 get isConnected(){return this===panel||!!this.parent?.isConnected}
 append(...xs){for(const x of xs){x.parent=this;this.children.push(x)}}
 prepend(...xs){for(const x of xs)x.parent=this;this.children.unshift(...xs)}
 replaceChildren(...xs){for(const x of this.children)x.parent=null;this.children=[];this.append(...xs)}
 get firstElementChild(){return this.children[0]}
 get lastElementChild(){return this.children.at(-1)}
 getBoundingClientRect(){return {left:0,top:0,width:800,height:450}}
 setAttribute(k,v){this[k]=v}
 remove(){this.parent.children=this.parent.children.filter(n=>n!==this);this.parent=null}
 focus(){}
 decode(){verify(this.src);return Promise.resolve()}
 matches(s){if(s.startsWith('.'))return this.classList.contains(s.slice(1));if(s.startsWith('[data-role'))return s.includes('"'+this.dataset.role755+'"');if(s==='[data-room-item]')return !!this.dataset.roomItem;return s.split(',').includes(this.tagName.toLowerCase())}
 querySelectorAll(s){return this.children.flatMap(n=>[...n.matches(s)?[n]:[],...n.querySelectorAll(s)])}
 querySelector(s){return this.querySelectorAll(s)[0]}
 addEventListener(k,fn){this['on'+k]=fn}
 click(e={}){if(this.tagName==='A')clicks.push(this.download);this.onclick?.(e)}
 getContext(){return ctx}
 toBlob(cb,mime){assert.equal(mime,'image/png');cb({})}
}
const panel=new Node('section'),stage=new Node('div'),nav=new Node('nav');
panel.append(stage,nav);
const wall=new Node('span','finishWall643'),floor=new Node('span','finishFloor643');
stage.append(wall,floor);
const ids=['bedrose','furn644-1','furn644-2','furn662-7','furn662-4','petbed','tank1417','box1417','teacake','window816-sea','curtainrose','lightmoon'];
for(const id of ids){const item=new Node('span');item.dataset.roomItem=id;stage.append(item)}
for(const role of ['resident','guest']){
 const n=new Node('div');n.dataset.role755=role;n.dataset.roomResident755=role==='guest'?'aqua':'ribbon';const im=new Node('img');im.src=role==='resident'?'assets/dress644-5.webp':'assets/ch-aqua-casual.webp';n.append(im);stage.append(n);
}
const e={module:{},document:{createElement:t=>new Node(t)},matchMedia:()=>({matches:true}),getComputedStyle:()=>({zIndex:'1',opacity:'1',objectFit:'contain'}),HMCatalog349:shop,s:{hmCatalog349:{owned:['bedrose']}},setInterval(){},setTimeout(){},URL:{createObjectURL:()=>'blob:fake'},HMMityGrowth913:{stage:()=>0},careRead512:()=>({}),roomFinishArt1201:null,friendShop556:null};
vm.runInNewContext(read('dev816').split('\n').find(l=>l.includes('window.roomFinishArt1201=')).replace('window.',''),e);
vm.runInNewContext(read('room1417'),e);
let current=true,shopId,placed;
e.roomStyle349=id=>shopId=id;
e.module.exports.mount({panel,stage,nav,f:'ribbon',live:()=>current,catalog:ids.map(id=>shop.items[id]),edit:id=>placed=id});
const press=(box,t)=>{const b=box.querySelectorAll('button').find(n=>n.textContent===t);assert.ok(b,t);b.click()};
const wait=()=>new Promise(resolve=>setImmediate(resolve));
(async()=>{
 nav.children[1].click();const series=panel.lastElementChild;
 for(const t of series.children[1].children){
  t.click();for(const b of series.children[2].children)verify(b.firstElementChild.src);
 }
 series.children[1].children[0].click();series.children[2].children[4].click();assert.equal(placed,'bedrose');
 nav.children[1].click();panel.lastElementChild.children[2].lastElementChild.click();assert.equal(shopId,'box1417');
 stage.querySelectorAll('[data-room-item]')[3].click();
 const box=panel.lastElementChild,canvas=box.querySelector('canvas');await wait();
 assert.ok(draws.includes('assets/dress644-5.webp'));assert.ok(!draws.includes('assets/room1417-piano.png'));
 press(box,'いまの ふく ✓');await wait();
 assert.ok(draws.includes('assets/room1417-piano.png'),box.lastElementChild.textContent);
 press(box,'ポーズの ふく');await wait();
 for(const id of ids){press(box,shop.items[id].name);await wait();assert.doesNotMatch(box.lastElementChild.textContent,/よみこめ/)}
 assert.ok(draws.includes('assets/room1417-nap.png'));
 for(const who of ['aqua','flora','flare','luna','stella']){
  const guest=stage.querySelector('[data-role755="guest"]');
  if(who!=='aqua'){press(panel,'とじる');guest.dataset.roomResident755=who;nav.firstElementChild.click()}
  const view=panel.lastElementChild;
  press(view,'おともだち');
  for(const name of ['おちゃかい・ケーキ','パジャマ・ばら','すきな かぐ']){
   draws.length=0;press(view,name);await wait();if(name.startsWith('おちゃかい')){assert.ok(draws.includes('assets/dress644-5.webp'));assert.ok(draws.includes('assets/ch-aqua-casual.webp'));assert.ok(!draws.includes('assets/tea1004-ribbon-seat.webp'))}assert.doesNotMatch(view.lastElementChild.textContent,/よみこめ/);
  }
 }
 const view=panel.lastElementChild;
 press(view,'しゃしん');press(view,'ふだんぎ・ウインク');await wait();press(view,'わく・ハート');await wait();
 press(view,'スタンプ ★');view.querySelector('canvas').click({clientX:300,clientY:200});await wait();
 assert.ok(text.includes('★')&&text.includes('♥'));press(view,'PNG ほぞん');assert.equal(clicks.length,1);
 current=false;press(view,'PNG ほぞん');assert.equal(clicks.length,1);
 console.log('PASS room: 8 series, 44 products, shop, 12 actions, 5 guests, frames, stamps and PNG request');
})().catch(e=>{console.error(e);process.exitCode=1});
