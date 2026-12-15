function validRecord971(r){return r!==null&&typeof r==='object'&&!Array.isArray(r)&&Array.isArray(r.logs)&&Array.isArray(r.items)&&r.units!==null&&typeof r.units==='object'&&!Array.isArray(r.units)&&['prep','1','2','3','4','5','6'].includes(r.grade)}
function readFamily971(raw){try{const f=JSON.parse(raw);if(!f||!Array.isArray(f.profiles)||f.profiles.length<1||f.profiles.length>8||typeof f.active!=='string')return null;const ids=new Set();for(const p of f.profiles){if(!p||typeof p.id!=='string'||!p.id||ids.has(p.id)||typeof p.name!=='string'||p.name.length>24||!(p.record===null||validRecord971(p.record)))return null;ids.add(p.id)}return ids.has(f.active)?f:null}catch{return null}}

const assert=require('node:assert/strict');
const profileKey='main',profileBackup971='backup';
let profileBlocked971=false,profileSource971='old',failKey=null,notice={textContent:''},initCount=0;
const store=new Map();const localStorage={setItem(k,v){if(k===failKey)throw Error('quota');store.set(k,v)}};
const freshRecord=()=>({logs:[],items:[],units:{},grade:'1'});
const copyRecord=x=>JSON.parse(JSON.stringify(x));
let s=freshRecord(),family={active:'a',profiles:[{id:'a',name:'A',record:freshRecord()},{id:'b',name:'B',record:null}]};
let save=()=>{},saveToast971=()=>{},$=()=>notice,finishPartial=()=>{},stopVoice=()=>{},stopStoryVoice611=()=>{},INIT=()=>{initCount++};
function writeFamily971(snapshot,allowRecovery=false){if(profileBlocked971&&!allowRecovery)return false;try{const raw=JSON.stringify(snapshot);if(!readFamily971(raw))return false;localStorage.setItem(profileKey,raw);profileSource971=profileKey;profileBlocked971=false;try{localStorage.setItem(profileBackup971,raw)}catch{}return true}catch{return false}}
const save12=save;save=function(){let snapshot;try{snapshot=copyRecord(family);const active=snapshot.profiles.find(p=>p.id===snapshot.active);if(!active)throw Error('active profile missing');active.record=copyRecord(s);active.savedAt=Date.now()}catch{$('notice').textContent='プロフィールを保存できません。保護者画面からバックアップしてください。';return false}if(!writeFamily971(snapshot)){$('notice').textContent='プロフィールを保存できません。保護者画面からバックアップしてください。';return false}family=snapshot;save12();saveToast971();return true};
function switchProfile(id){let p=family.profiles.find(p=>p.id===id);if(!p||id===family.active)return;finishPartial();stopVoice();stopStoryVoice611();if(save()===false)return;const next=copyRecord(family);next.active=id;const target=next.profiles.find(p=>p.id===id),record=target.record||freshRecord();target.record=copyRecord(record);if(!writeFamily971(next)){$('notice').textContent='プロフィールを切り替えられません。現在の記録は保持しています。';return}family=next;s=copyRecord(record);save();INIT()}
function addProfile(name){name=String(name).trim().slice(0,24);if(!name||family.profiles.length>=8)return false;let id='p'+Date.now()+'-'+Math.random().toString(36).slice(2,8);family.profiles.push({id,name,record:freshRecord()});if(save()===false){family.profiles=family.profiles.filter(p=>p.id!==id);return false}return true}

assert.equal(save(),true);const before=store.get('main');
s.cycle=s;assert.equal(save(),false);assert.equal(store.get('main'),before);delete s.cycle;
s.big=1n;assert.equal(save(),false);assert.equal(store.get('main'),before);delete s.big;
failKey='main';switchProfile('b');assert.equal(family.active,'a');assert.equal(initCount,0);
failKey=null;switchProfile('b');assert.equal(family.active,'b');assert.equal(initCount,1);assert.ok(readFamily971(store.get('main')).profiles[1].record);
s.items.push('test');assert.equal(save(),true);switchProfile('a');assert.deepEqual(s.items,[]);switchProfile('b');assert.deepEqual(s.items,['test']);
console.log('PASS: cyclic and BigInt snapshot rejection, failed switch, null profile initialization, isolated profile records');
