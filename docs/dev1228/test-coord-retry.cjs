const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict');
const root=process.argv[2]||'.',read=f=>fs.readFileSync(path.join(root,'engine',f),'utf8'),ctx=vm.createContext({console});
vm.runInContext(read('dev704.js'),ctx);vm.runInContext(read('dev706.js'),ctx);
vm.runInContext(`
HMCoord704.art=HMCoord706.art;
var s={}, roomDraft638='shape-p', renders=0, saves=0, timers=new Map(), serial=0, observers=[];
var setTimeout=fn=>{timers.set(++serial,fn);return serial},clearTimeout=id=>timers.delete(id);
function node(tag){return {tag,children:[],dataset:{},classList:{add(){}},attrs:{},events:{},append(...v){this.children.push(...v)},prepend(...v){this.children.unshift(...v)},removeAttribute(k){delete this.attrs[k]},getAttribute(k){return this.attrs[k]},setAttribute(k,v){this.attrs[k]=v;if(k==='src'){this.complete=false;this.naturalWidth=0}},addEventListener(k,f){(this.events[k]??=[]).push(f)},emit(k){for(const f of this.events[k]||[])f()},hidden:false}}
var preview=node('img'),commit=node('button'),tabs=node('div'),controls=node('div'),tools=node('div'),rows=[node('div'),node('div'),node('div')];
tabs.children=rows.map(()=>node('button'));commit.textContent='ほぞん';
var failure=null,simulateFailure=false;
commit.onclick=()=>{saves++;if(simulateFailure)failure={remove(){failure=null}}};
var title=node('h2'),scene=node('section');scene.isConnected=true;
scene.closest=k=>k==='.hmPanel'?{querySelector:q=>q==='.wardrobeFailure815'?failure:null}:null;
scene.querySelector=k=>({'.partTabs719':tabs,'.coordControls704':controls,'.coordTools795':tools,'.sceneTop715 h2':title,'.coordPreview638':preview,'.coordCommit715':commit}[k]||null);
scene.querySelectorAll=k=>k==='.coordRow704'?rows:[];
var app={querySelector:()=>scene},document={createElement:node},MutationObserver=class{constructor(fn){this.fn=fn;observers.push(this)}observe(){}};
var roomCoordRender638=()=>{renders++};preview.setAttribute('src',HMCoord704.art(roomDraft638));
`,ctx);
vm.runInContext(read('dev806.js'),ctx);const run=x=>vm.runInContext(x,ctx);
run('roomCoordRender638(); var shelf=controls.children.at(-1),retry=shelf.children.at(-1),status=shelf.children.at(-2)');
assert.equal(run('commit.disabled'),true);assert.equal(run('retry.hidden'),true);run('commit.onclick()');assert.equal(run('saves'),0);
run('preview.complete=true;preview.naturalWidth=0;preview.emit("error")');assert.equal(run('retry.hidden'),false);assert.equal(run('commit.disabled'),true);
run('retry.onclick()');assert.equal(run('retry.hidden'),true);assert.equal(run('preview.getAttribute("src")'),run('HMCoord704.art(roomDraft638)'));assert.equal(run('commit.disabled'),true);
run('preview.complete=true;preview.naturalWidth=1024;preview.emit("load")');assert.equal(run('status.hidden'),true);assert.equal(run('commit.disabled'),false);run('simulateFailure=true;commit.onclick()');
assert.equal(run('commit.textContent'),'もういちど ほぞん');
run('simulateFailure=false;commit.onclick()');
assert.equal(run('failure'),null);assert.equal(run('commit.textContent'),'ほぞん');
assert.equal(run('saves'),2);
// A changed draft cannot be saved with the previous image, even if a load finishes.
run('roomDraft638="shape-lll";commit.onclick()');assert.equal(run('saves'),2);run('preview.setAttribute("src",HMCoord704.art(roomDraft638));observers[0].fn()');
assert.equal(run('commit.disabled'),true);run('for(const callback of [...timers.values()])callback()');assert.equal(run('retry.hidden'),false);
run('preview.complete=true;preview.naturalWidth=1024;preview.emit("load");commit.onclick()');assert.equal(run('saves'),3);
run('s={};commit.onclick();retry.onclick()');assert.equal(run('saves'),3);
const assets=JSON.parse(run('JSON.stringify(HMCoord704.keys().map(k=>HMCoord704.art(k)))'));assert.equal(assets.length,27);assert.equal(new Set(assets).size,27);for(const a of assets)assert.ok(fs.existsSync(path.join(root,a)),a);
console.log('PASS: missing-image recovery, 8-second timeout, successful retry, stale choice/profile rejection, 27 existing palette assets');
// Load actual favourite label functions and validate every colour combination.
vm.runInContext('var playRoom=()=>{};var HMCloset866={slots:[]},HMDress644={read:()=>[]};',ctx);
vm.runInContext(read('ui355.js'),ctx);
const labels=JSON.parse(run(`JSON.stringify(HMCoord704.keys().map(k=>{s.hmLookCustom1220={0:{kind:'coord',code:k}};return [k,lookDetails1227({},0)]}))`));
assert.equal(new Set(labels.map(x=>x[1])).size,27);
assert.equal(labels.find(x=>x[0]==='shape-ppp')[1],'トップス：ピンク・スカート：ピンク・くつ：ピンク');
console.log('PASS: 27 unique colour combination labels in saved favourites');
