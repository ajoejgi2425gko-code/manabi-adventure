// Exercise the current checkpointed outing using only controls present on each rendered page.
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const source=f=>fs.readFileSync('engine/'+f+'.js','utf8');
let page='',calls=0,commits=0,scenes=[],fail=false;
const c=vm.createContext({s:{},hmState:()=>({life:{bonds:{aqua:4,flare:4,flora:4,luna:4,stella:4}},kingdom:{events:[]}}),
 HMLife:{available:()=>true},hmScene:(scene,cast)=>{scenes.push([scene,...cast]);return 'fallback'},
 hmPage:(_,html)=>{page=html},hmFriendClub(){},hmKingdomAction:()=>{calls++;return true},save:()=>!fail,
 app:{querySelector(sel){const match=sel.match(/^button\[onclick="([^"]+)"\]$/);return match&&page.includes('onclick="'+match[1]+'"')?{}:null}}});
const run=t=>vm.runInContext(t,c);
run(source('hm-friend-story'));
const ids=run('Object.keys(HMFriendScenes)');assert.equal(ids.length,5);
function advance(){let limit=50;while(page.includes('onclick="hmFriendAdvance913()"')){assert.ok(limit-->0);c.hmFriendAdvance913()}}
for(const f of ids)for(const i of [0,1]){
 c.s={};scenes=[];c.hmFriendStory(f);
 assert.equal(scenes[0][2],f+'Casual');assert.equal(scenes[0][0],['luna','flare'].includes(f)?'room':'garden');
 assert.ok(!page.includes('cg-friend-'));const before=page;
 c.hmFriendCommit();c.hmFriendPick(i);assert.equal(page,before);
 fail=true;c.hmFriendAdvance913();assert.equal(page,before);fail=false;
 c.hmFriendAdvance913();const checkpoint=page;c.s=JSON.parse(JSON.stringify(c.s));c.hmFriendStory(f);assert.equal(page,checkpoint);
 advance();assert.ok(page.includes('hmFriendPick('+i+')'));
 if(f==='luna')assert.equal(scenes.at(-1)[2],'lunaCasual');
 c.hmFriendPick(i);const choice=page;c.hmFriendPick(1-i);assert.equal(page,choice);
 assert.ok(page.includes(run('HMFriendScenes.'+f+'['+(2+i)+']')));
 assert.ok(page.includes('cg-friend-'+f+'.webp'));assert.ok(fs.existsSync('assets/cg-friend-'+f+'.webp'));
 advance();assert.ok(page.includes('hmFriendCommit()'));
 c.hmFriendCommit();c.hmFriendCommit();assert.equal(calls,++commits);
}
c.s={};c.hmFriendStory('aqua');advance();c.hmFriendPick(1);advance();c.s={};c.hmFriendCommit();assert.equal(calls,commits);
c.hmState=()=>({life:{bonds:{}},kingdom:{events:[]}});const before=scenes.length;c.hmFriendStory('aqua');c.hmFriendStory('constructor');assert.equal(scenes.length,before);
c.hmLifeHub=()=>{};c.hmCommit865=()=>{commits++;return true};c.HMArt254={aqua:true};c.HMKingdom={event:()=>({state:{},message:'ok'}),talk:()=>({state:{},message:'ok'})};c.HMKingdomData={friends:{}};
run(source('hm-kingdom-ui'));const old=commits;
for(const id of ids){c.hmKingdomAction('event',id);assert.ok(page.includes('cg-friend-'+id+'.webp'))}
c.hmKingdomAction('talk','aqua');assert.ok(page.includes('fallback'));assert.equal(commits,old+6);c.HMKingdom.event=()=>null;c.hmKingdomAction('event','aqua');assert.equal(commits,old+6);
for(const id of ids){
 assert.equal(c.hmFriendReaction(id,'talk'),id+'Casual');
 assert.equal(c.hmFriendReaction(id,'gift'),id+'Casual'+(['aqua','flare'].includes(id)?'Joy':''));
}
for(const id of ['luna','stella'])assert.equal(c.hmFriendReaction(id,'event'),id+'Joy');
for(const id of ['aqua-casual','flare-casual','aqua-joy','flora-joy'])assert.ok(fs.existsSync('assets/ch-'+id+'.webp'));
console.log('PASS 5 outings, both branches, early input, resume, retry, duplicate finish, profile guards and reactions');
