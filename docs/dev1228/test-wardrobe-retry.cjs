const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict');
const root=process.argv[2]||'.',read=f=>fs.readFileSync(path.join(root,'engine',f),'utf8');
const c=vm.createContext({console});
vm.runInContext(`
var window=globalThis,s={hmJewelColors1218:{ribbon:{star:'blue'}},hmEarActive774:true,hmJewels517:['star'],hmEconomy:{jewels:200},hmDressOwned644:[1],hmRoomCoord638:'shape-ppp'};
var fail=false,save=()=>{if(fail==='throw')throw Error('storage error');return !fail};
var alerts=[],node=(tag)=>({tag,children:[],dataset:{},classList:{remove(){},add(){}},setAttribute(k,v){this[k]=v},append(...v){this.children.push(...v)},after(v){alerts.push(v)},remove(){},querySelector(){return null}}),panel=node('section');
panel.firstElementChild=node('header');panel.querySelector=()=>null;
var app={querySelector:q=>q==='.wardrobe774 .dressStage284'||q==='.hmPanel'||q==='.wardrobe774'?panel:null,firstElementChild:panel},document={createElement:node},$=()=>null;
var playRoom=()=>{},hmAccessoryChoose312=()=>{},friendDress552=()=>{},friendJewelToggle553=()=>{},outfit240=()=>0,hmState=()=>({}),HMRewards310={owned:()=>['star']},HMDress644={items:[],read:()=>[]},HMRoom638={art:()=>null},friendAccessories703={'a703-3':['','イヤリング']},jewels517=()=>s.hmJewels517;
`,c);
vm.runInContext(read('accessory312.js'),c);vm.runInContext(read('dev774.js'),c);vm.runInContext(read('dev808.js'),c);
const run=x=>vm.runInContext(x,c),get=x=>JSON.parse(run('JSON.stringify('+x+')'));
// Exercise the actual public accessory selection path with both storage failure modes.
const initial=get('s');
for(const f of ['true','"throw"']){run('fail='+f+';hmAccessoryChoose312("star")');assert.deepEqual(get('s'),initial);assert.equal(run('panel.children.at(-1).className'),'wardrobeFailure821')}
run('fail=false;hmAccessoryChoose312("star")');assert.deepEqual(get('s.hmJewels517'),[]);
run('hmAccessoryChoose312("star")');assert.deepEqual(get('s.hmJewels517'),['star']);
for(const f of ['true','"throw"']){
 const before=get('s');assert.equal(run('fail='+f+';shopCommit808({hmEconomy:{jewels:90},hmDressOwned644:[1,2],hmDressActive644:2},["hmRoomCoord638"])'),false);assert.deepEqual(get('s'),before);
 assert.equal(run('alerts.at(-1).className'),'shopFailure808');
}
assert.equal(run('fail=false;shopCommit808({hmEconomy:{jewels:90},hmDressOwned644:[1,2],hmDressActive644:2},["hmRoomCoord638"])'),true);
assert.equal(run('s.hmEconomy.jewels'),90);assert.deepEqual(get('s.hmDressOwned644'),[1,2]);assert.equal(run('Object.hasOwn(s,"hmRoomCoord638")'),false);
console.log('PASS: accessory save false/throw rollback, reselect, purchase false/throw rollback, retry, absent-key restoration, warning');
