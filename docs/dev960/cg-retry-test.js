
const assert=require('node:assert/strict');
const file='cg957-selenite-team.webp',HMCG710={[file]:['team']};
let s={},calls=0,ok=false,valid=true,queue=[];
const save=()=>{calls++;return ok};
const queueMicrotask=f=>queue.push(f);
function fixture(){
 const parent={retry:null,querySelector(sel){return sel==='.cgRetry959'?this.retry:null}};
 const scene={isConnected:true,parentElement:parent,child:null,replacements:0,contains(i){return this.child===i},replaceChildren(i){this.child=i;this.replacements++},after(b){parent.retry=b;b.isConnected=true;b.remove=()=>{parent.retry=null;b.isConnected=false}}};
 const img={complete:true,naturalWidth:1672,addEventListener(_,f){this.fire=f}};
 return {scene,img,parent};
}
const document={createElement:()=>({}),getElementById:()=>null};
function cgRead710(raw){return Array.isArray(raw)?[...new Set(raw.filter(x=>typeof x==='string'&&Object.hasOwn(HMCG710,x)))]:[]}
function cgUnlock710(file,owner=s){if(owner!==s||!Object.hasOwn(HMCG710,file))return false;const a=cgRead710(s.eventCG710);if(a.includes(file))return false;const had=Object.hasOwn(s,"eventCG710"),old=s.eventCG710;s.eventCG710=[...a,file];if(save()===false){if(had)s.eventCG710=old;else delete s.eventCG710;return false}return true}
/* dev959: confirm the image is still on the active page before recording it. */
function cgPresent959(img,scene,file,owner,valid,decorate=()=>{}){
 let shown=false;
 const current=()=>owner===s&&scene.isConnected&&valid();
 const record=()=>{
  if(!current()||!scene.contains(img))return;
  if(cgRead710(owner.eventCG710).includes(file))return;
  if(cgUnlock710(file,owner)){
   scene.parentElement?.querySelector('.cgRetry959')?.remove();
   const notice=document.getElementById('notice');
   if(notice?.textContent==='プロフィールを保存できません。保護者画面からバックアップしてください。')notice.textContent='';
   return;
  }
  if(scene.parentElement?.querySelector('.cgRetry959'))return;
  const retry=document.createElement('button');
  retry.type='button';retry.className='cgRetry959';
  retry.textContent='えを もういちど ほぞん';
  retry.onclick=()=>{if(!current()||!retry.isConnected)return;retry.remove();record()};
  const host=scene.parentElement?.querySelector('.hmDialog,.replayDialog759');
  if(host){retry.classList.add('cgRetry960');host.append(retry)}else scene.after(retry);
 };
 const ready=()=>{
  if(shown||!current()||!img.naturalWidth)return;
  shown=true;scene.replaceChildren(img);decorate();record();
 };
 img.addEventListener('load',ready,{once:true});
 if(img.complete)queueMicrotask(ready);
}


let a=fixture(),decorations=0;
cgPresent959(a.img,a.scene,file,s,()=>valid,()=>decorations++);
a.img.fire();queue.shift()();
assert.equal(a.scene.replacements,1);assert.equal(decorations,1);
assert.equal(calls,1);assert(!s.eventCG710);assert(a.parent.retry);
a.parent.retry.onclick();assert.equal(calls,2);assert(a.parent.retry);
ok=true;a.parent.retry.onclick();assert.equal(calls,3);assert.deepEqual(s.eventCG710,[file]);assert(!a.parent.retry);
a=fixture();cgPresent959(a.img,a.scene,file,s,()=>valid);queue.shift()();assert.equal(calls,3);
s={};a=fixture();cgPresent959(a.img,a.scene,file,s,()=>valid);valid=false;queue.shift()();assert.equal(a.scene.replacements,0);assert.equal(calls,3);
valid=true;a=fixture();cgPresent959(a.img,a.scene,file,s,()=>valid);s={};queue.shift()();assert.equal(a.scene.replacements,0);
a=fixture();a.img.naturalWidth=0;cgPresent959(a.img,a.scene,file,s,()=>valid);queue.shift()();assert.equal(a.scene.replacements,0);
a=fixture();cgPresent959(a.img,a.scene,file,s,()=>valid);a.scene.isConnected=false;queue.shift()();assert.equal(a.scene.replacements,0);
console.log('PASS: duplicate load, failure, repeated retry, success, already unlocked, stale page, profile switch, broken image, detached scene');
