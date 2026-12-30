const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(f,'utf8');
class N{
 constructor(tag){this.tag=tag;this.children=[];this.style={setProperty(k,v){this[k]=v}};this.classList={toggle(){},add(){}};this.isConnected=true}
 append(...nodes){this.children.push(...nodes)}
 prepend(...nodes){this.children.unshift(...nodes)}
 replaceChildren(...nodes){this.children=nodes}
 querySelector(q){return this.children.find(x=>'.'+x.className===q)}
 setAttribute(){} focus(){} remove(){this.isConnected=false}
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
assert.deepEqual([0,4,5,9,10,14,15,19,20].map(api.ranksAt),[0,0,1,1,2,2,3,3,4]);
function drain(){for(let now=1;frames.length&&now<100000;now+=80)frames.shift()(now);assert.equal(frames.length,0)}
const button=(textContent,fn)=>Object.assign(new N('button'),{textContent,click(){if(!this.disabled)fn()}});
for(const [f,row] of Object.entries(api.cast)){
 for(const a of [row[1],row[2],'accessory-'+row[5],'ch-ribbon-casual'])assert.ok(fs.existsSync('assets/'+a+'.webp'),a);
 assert.equal(api.complete(f,'forever'),false);
 const stage=new N(),actions=new N(),line=new N();stage.append(Object.assign(new N(),{className:'guest1423'}));
 let wins=0;
 api.game(f,stage,actions,line,button,()=>true,()=>{wins++;assert.ok(api.complete(f,'game'))});
 const field=stage.children.at(-1),tray=actions.children.at(-1),buttons=()=>field.children.filter(b=>b.tag==='button');
 if(f==='aqua')for(let i=0;i<3;i++){buttons().filter(b=>line.textContent.includes(b.textContent)).forEach(b=>b.click());drain()}
 if(f==='flare')for(let i=3;i<=5;i++){drain();const moves=line.textContent.match(/[◀★▶]/g);assert.equal(moves.length,i);moves.forEach(m=>buttons().find(b=>b.textContent===m).click())}
 if(f==='flora')for(let i=0;i<5;i++)tray.children[0].click();
 if(f==='luna'){
  tray.children[0].click();drain();
  for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if(!buttons()[i].disabled&&!buttons()[j].disabled){buttons()[i].click();buttons()[j].click();drain()}
 }
 if(f==='stella'){for(let i=0;i<=6;i+=2){buttons()[i].click();drain()}tray.children[0].click();tray.children[0].click()}
 drain();assert.equal(wins,1,f);assert.ok(api.reply(f,'play',1));assert.ok(api.mail(f).find(x=>x.id==='play').got);
 for(const kind of ['talk','advice'])for(let i=0;i<3;i++)assert.ok(api.complete(f,kind,i));
 assert.equal(api.mail(f).filter(x=>x.id==='talk').length,1);
 for(let i=0;i<10;i++)api.complete(f,'game');
 assert.equal(s.hmCampaign.life.bonds[f],20);assert.ok(api.complete(f,'forever'));assert.equal(api.complete(f,'forever'),false);
}
ctx.app.querySelector=()=>panel;
const nav=new N();api.door(nav,()=>true);nav.children[0].onclick();
const dialog=panel.children.at(-1);dialog.children.at(-1).children.at(-1).children.find(b=>b.textContent==='また こんど').onclick();
api.door(nav,()=>true);assert.equal(nav.children.length,1);
s.hmCampaign.life.day++;api.door(nav,()=>true);assert.equal(nav.children.length,2);
for(let i=2;i<42;i++){s.hmCampaign.life.day=i;assert.ok(api.reply('aqua','day'+i,0))}
assert.equal(api.mail('aqua').length,32);assert.equal(api.reply('aqua','day41',1),false);
console.log('PASS dev1423 friendship, 5 games, visits, letters, gifts, rollback, cap and badge');
assert.ok(api.complete('flora','talk',0));assert.equal(s.friends1423.flora.topic,0);
s.hmCampaign.life.day++;assert.ok(api.complete('flora','talk',0));assert.equal(s.friends1423.flora.topic,2);
for(const data of Object.values(api.chats)){assert.equal(data.length,3);for(const q of data)assert.equal(q.length,7)}
