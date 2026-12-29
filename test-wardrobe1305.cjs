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
// Use the real star dress, selection handler and parts wardrobe reset.
{
 let off,writes=0,mode=true,stored;
 const make=()=>({dataset:{},isConnected:true,append(){},after(b){if('off866' in b.dataset)off=b}});
 const rail={querySelector:q=>q.includes('data-tab761')?make():null};
 const panel={querySelector:q=>q==='.closetTabs761'?rail:null,querySelectorAll:()=>[]};
 const x=vm.createContext({s:{outfit240:1,hmRoomCoord638:'pbp',hmDressActive644:'old',stars:31},
  window:{},app:{querySelector:()=>panel},document:{createElement:make,getElementById:()=>null},
  MutationObserver:class{observe(){}},$:()=>null,playRoom(){},shopCommit808(){},dressOwned314:()=>false,
  save(){writes++;if(mode==='throw')throw Error('quota');if(!mode)return false;stored=JSON.stringify(x.s);return true}});
 const run=src=>vm.runInContext(src,x);
 run(read('part-20').split('\n').filter(l=>/^(const (sprites240|names240)=|function (choose240|outfit240)\()/.test(l)).join('\n'));
 run(read('ui314').split('\n').find(l=>l.startsWith('outfit240=function')));
 run(parts.slice(parts.indexOf('function wardrobeCommit815'),parts.indexOf('function roomCoordReset638')));
 run(read('dev705').split('\n').filter(l=>l.includes('const clearCustom=')||l.includes('const choose=choose240;')).join('\n'));
 run(read('dev866'));
 const defaults=run('HMCloset866.defaults');
 x.s.hmCloset866={parts:defaults,active:true};
 x.choose240(2);x.s=JSON.parse(stored);
 a.equal(x.s.hmCloset866.active,false);a(!x.s.hmDressActive644&&!x.s.hmRoomCoord638);
 const star=()=>run('sprites240[outfit240()]');
 a.equal(star(),'assets/ribbon1217-star-base.webp');a(fs.existsSync(star()));a.equal(run('names240[outfit240()]'),'星の ドレス');
 x.s.hmCloset866.active=true;x.playRoom();a(off);
 const profile=x.s,n=writes;
 x.s=structuredClone(profile);off.onclick();a.equal(writes,n);a(x.s.hmCloset866.active);
 x.s=profile;off.isConnected=false;off.onclick();a.equal(writes,n);
 off.isConnected=true;
 for(mode of [false,'throw']){off.onclick();a(x.s.hmCloset866.active);a.match(off.textContent,/もういちど/)}
 mode=true;off.onclick();off.onclick();a.equal(writes,n+3);
 x.s=JSON.parse(stored);a.equal(x.s.hmCloset866.active,false);a.equal(x.s.stars,31);
 a.equal(star(),'assets/ribbon1217-star-base.webp');
 console.log('PASS star dress selection, profile guard, detached button, retry and reload');
}
