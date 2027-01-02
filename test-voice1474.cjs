const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const read=f=>fs.readFileSync(f,'utf8'),rows=JSON.parse(read('docs/dev1474/voice.json'));
const speaker={アクア:10,フレア:61,フローラ:20,ルーナ:16,ステラ:3},counts={};
const files=[],c=vm.createContext({s:{},window:{},app:{querySelector:()=>null,firstElementChild:{}},
 document:{createElement:()=>({content:{querySelectorAll:()=>[]},set innerHTML(t){this.content.textContent=t}})},
 stopStoryVoice611(){},storySpeech612:t=>t,hmUtterance1015(){throw Error('unexpected fallback')},
 Audio:class{constructor(src){this.src=src}play(){files.push(this.src);return Promise.resolve()}pause(){}}});
vm.runInContext(read('engine/voice1107.js'),c);
const src=read('engine/dev1107.js');
vm.runInContext(src.slice(0,src.indexOf(' const configs='))+src.slice(src.indexOf(' const careLine1162='),src.indexOf(' next();return true};')+21)+'\n})();',c);
const sw=JSON.parse(read('sw.js').match(/const assetHashes = Object.freeze\((.*)\)/)[1]);
for(const [key,v] of Object.entries(rows)){
 const [who,t]=JSON.parse(key);
 assert.equal(v.speakerId,speaker[who]);counts[who]=(counts[who]||0)+1;
 assert.equal(v.file,'assets/voice1107/'+v.sha256+'.wav');
 assert.equal(sw[v.file],v.sha256);assert.equal(c.window.HMVoice1107[key],v.file);
 const bytes=fs.readFileSync(v.file);
 assert.equal(bytes.toString('ascii',0,4),'RIFF');assert.equal(bytes.toString('ascii',8,12),'WAVE');
 assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'),v.sha256);
 assert.ok(v.seconds>.5&&v.rms>100&&v.kana.length>0&&v.reading.trim());
 files.length=0;c.speak(t,who);assert.deepEqual(files,[v.file],key);
}
for(const who of Object.keys(speaker))assert.equal(counts[who],50);
c.s.voiceEnabled1107=false;files.length=0;c.speak('ふたりで ぱちり！','アクア');assert.equal(files.length,0);
console.log('PASS dev1474 actual audio routing, speaker, WAV, cache and mute',counts);
