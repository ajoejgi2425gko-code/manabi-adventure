const fs=require('node:fs'),vm=require('node:vm'),a=require('node:assert/strict');
const coord={...require('./engine/dev704.js'),art:require('./engine/dev706.js').art};
const read=n=>fs.readFileSync('engine/'+n+'.js','utf8');
let notice,retry,refresh,timeout,calls=0,fail=true,saved;
const element=()=>({children:[],dataset:{},classList:{add(){}},setAttribute(){},prepend(){},
 append(...nodes){for(const node of nodes)if(node.dataset?.coordRetry1228!==undefined)retry=node},
 remove(){if(this===notice)notice=null}});
const preview={complete:true,naturalWidth:10,addEventListener(){},getAttribute(){return this.src},
 removeAttribute(){this.src=''},setAttribute(k,v){this.src=v}};
const commit={textContent:'保存',onclick:()=>c.roomCoordSave638()};
const scene={...element(),isConnected:true,closest(){return scene},
 querySelector(k){
  if(k==='.coordPreview638')return preview;
  if(k==='.coordCommit715')return commit;
  if(k==='.wardrobeFailure815')return notice;
  return element();
 },querySelectorAll:()=>[element(),element(),element()],
 append(node){notice=node}};
const c=vm.createContext({s:{},HMCoord704:coord,HMRoom638:{read:coord.decode},roomCoordRender638(){},
 document:{createElement:element,getElementById:()=>null},app:{querySelector:()=>scene},
 MutationObserver:class{constructor(fn){refresh=fn}observe(){}},
 setTimeout(fn){timeout=fn;return 1},clearTimeout(){timeout=null},
 hmPersonalRoom(){scene.isConnected=false},
 save(){calls++;if(fail==='throw')throw Error('quota');if(fail)return false;saved=JSON.stringify(c.s);return true}});
const parts=read('parts626');
vm.runInContext(parts.slice(parts.indexOf('function wardrobeCommit815'),parts.indexOf('function roomCoordReset638')),c);
vm.runInContext(read('dev806'),c);
const keys=coord.keys();
a.equal(new Set(keys).size,27);
for(const key of keys){
 const before={hmRoomCoord638:'pbp',hmDressActive644:'old',score:36};
 c.s=structuredClone(before);c.roomDraft638=key;scene.isConnected=true;
 commit.textContent='保存';commit.onclick=()=>c.roomCoordSave638();
 preview.src='wrong';preview.currentSrc='wrong';preview.complete=true;
 c.roomCoordRender638();a(commit.disabled&&!retry.hidden);
 preview.complete=false;retry.onclick();a.equal(preview.src,coord.art(key));a(fs.existsSync(preview.src));
 timeout();a(!retry.hidden);retry.onclick();preview.complete=true;refresh();
 a(commit.disabled&&!retry.hidden);preview.currentSrc=preview.src;refresh();a(!commit.disabled);
 // A completed cached image can be visible before the load event is delivered.
 preview.complete=false;refresh();a(commit.disabled);
 preview.complete=true;timeout();a(!commit.disabled&&retry.hidden);
 const count=calls,owner=c.s;c.s={};commit.onclick();a.equal(calls,count);c.s=owner;
 for(fail of [true,'throw']){
  commit.onclick();a.equal(c.roomDraft638,key);a.deepEqual(c.s,before);
  a(notice);a.match(commit.textContent,/もういちど/);
 }
 fail=false;commit.onclick();commit.onclick();a.equal(calls,count+3);a(!notice);
 const restored=JSON.parse(saved);
 a.equal(coord.encode(coord.decode(restored.hmRoomCoord638)),key);
 a.equal(coord.art(restored.hmRoomCoord638),preview.src);
 a.deepEqual(restored,{hmRoomCoord638:key,score:36});
}
console.log('PASS 27 outfits, stale image, timeout, retry, ownership, rollback, persisted selection');
