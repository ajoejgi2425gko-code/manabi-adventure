const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(p,'utf8');
const raw=read('docs/story-part1.md').split(/^## 第\d章/gm).slice(1);
const chapters=raw.map(s=>s.split('\n').filter(l=>/^\| \d+ /.test(l)).map(l=>l.split('|').slice(1,-1).map(k=>k.trim())));
assert.deepEqual(chapters.map(c=>c.length),[11,8,7,8,7,7,7]);
const rows=chapters.flat(),ids=rows.map(r=>r[2]);
assert.equal(new Set(ids).size,55);
rows.forEach(([n,title,id,scene,study],i)=>{
 assert.equal(+n,i+1);assert.ok(scene&&study);
 assert.equal(title.startsWith('★ '),id.startsWith('p1-'));
});
const c=vm.createContext({s:{},hmStart(){},hmRender(){},hmRun:null,app:{querySelector(){}}});c.window=c;
const run=s=>vm.runInContext(s,c);
run(read('data/campaign.js'));
for(const f of ['hm-life','hm-core','story342','story343','story344',...Array.from({length:8},(_,i)=>'story'+(401+i)),'aqua-awakening1276','flare-awakening1277','flora-awakening1279','story-continuity1288'])run(read('engine/'+f+'.js'));
const old=rows.filter(r=>!r[2].startsWith('p1-'));
assert.equal(old.length,35);
assert.deepEqual(old.map(r=>[r[2],r[1]]),JSON.parse(run('JSON.stringify(HMCore.episodes.map(e=>[e.id,e.title]))')));
for(const d of run(read('data/adventures.js')+'\nHMAdventureData')){
 const i=ids.indexOf(d.unlock);
 assert.ok(rows[i][4].includes(d.title));
 assert.equal(ids[i+1],old[old.findIndex(r=>r[2]===d.unlock)+1][2]);
}
console.log('PASS 55 episodes, 35 unchanged IDs and titles, 20 new, five adventure boundaries');
