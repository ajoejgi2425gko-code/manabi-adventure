function validRecord971(r){return r!==null&&typeof r==='object'&&!Array.isArray(r)&&Array.isArray(r.logs)&&Array.isArray(r.items)&&r.units!==null&&typeof r.units==='object'&&!Array.isArray(r.units)&&['prep','1','2','3','4','5','6'].includes(r.grade)}
function readFamily971(raw){try{const f=JSON.parse(raw);if(!f||!Array.isArray(f.profiles)||f.profiles.length<1||f.profiles.length>8||typeof f.active!=='string')return null;const ids=new Set();for(const p of f.profiles){if(!p||typeof p.id!=='string'||!p.id||ids.has(p.id)||typeof p.name!=='string'||p.name.length>24||!(p.record===null||validRecord971(p.record)))return null;ids.add(p.id)}return ids.has(f.active)?f:null}catch{return null}}
function writeFamily971(snapshot,allowRecovery=false){if(profileBlocked971&&!allowRecovery)return false;try{const raw=JSON.stringify(snapshot);if(!readFamily971(raw))return false;localStorage.setItem(profileKey,raw);profileSource971=profileKey;profileBlocked971=false;try{localStorage.setItem(profileBackup971,raw)}catch{}return true}catch{return false}}

const assert=require('node:assert/strict');
const profileKey='main',profileBackup971='backup';
let profileBlocked971=false,profileSource971='old',failKey=null;
const store=new Map(),writes=[];
const localStorage={setItem(k,v){writes.push(k);if(k===failKey)throw Error('quota');store.set(k,v)}};
const record={logs:[],items:[],units:{},grade:'1'};
const good={active:'p1',profiles:[{id:'p1',name:'A',record}]};
assert.equal(writeFamily971(good),true);
const saved=JSON.stringify(good);
assert.equal(store.get('main'),saved);assert.equal(store.get('backup'),saved);
for(const bad of [
 {...good,active:'missing'},
 {...good,profiles:[good.profiles[0],good.profiles[0]]},
 {...good,profiles:[{...good.profiles[0],record:{...record,items:null}}]},
 {...good,profiles:[]},
 {...good,profiles:[{...good.profiles[0],record:{...record,grade:'7'}}]},
 {...good,profiles:[{...good.profiles[0],name:'a'.repeat(25)}]},
 null
]){
 const count=writes.length;
 assert.equal(writeFamily971(bad),false);
 assert.equal(writes.length,count);
 assert.equal(store.get('main'),saved);assert.equal(store.get('backup'),saved);
}
const changed={...good,profiles:[{...good.profiles[0],record:{...record,items:['new']}}]};
failKey='main';assert.equal(writeFamily971(changed),false);assert.equal(store.get('main'),saved);assert.equal(store.get('backup'),saved);
failKey='backup';assert.equal(writeFamily971(changed),true);assert.equal(store.get('main'),JSON.stringify(changed));assert.equal(store.get('backup'),saved);
failKey=null;profileBlocked971=true;assert.equal(writeFamily971(good),false);
assert.equal(writeFamily971({...good,active:'missing'},true),false);assert.equal(profileBlocked971,true);
assert.equal(writeFamily971(good,true),true);assert.equal(profileBlocked971,false);
const legacy={active:'p1',profiles:[{id:'p1',name:'A',record:null}]};assert.equal(writeFamily971(legacy),true);
console.log('PASS: normal, 7 invalid snapshots, primary/backup failure, recovery guard, legacy null record');
