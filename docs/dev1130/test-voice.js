const assert=require('assert');
let queuePanel=null,queueOwner=null;const SpeechSynthesisUtterance=function(){};let s={}, app={firstElementChild:{}}, audio=null, voiceEpoch=0, events=[], current;
const window={HMVoice1107:{'A:x':'x.wav','A:z':'z.wav'},speechSynthesis:{}};
const key=(w,t)=>w+':'+t,volume=()=>.8;
function stopStoryVoice611(){voiceEpoch++;audio=null;queuePanel=null;queueOwner=null}
function originalLines(){events.push('all-fallback');return true}
function hmUtterance1015(t,w){return {t,w}}
const speechSynthesis={speak(u){events.push(u.t);current=u}};
class Audio{constructor(f){this.f=f}play(){events.push(this.f);current=this;return Promise.resolve()}}
let hmSpeakLines1015;
 hmSpeakLines1015=function(lines,onerror){
 if(s.voiceEnabled1107===false){stopStoryVoice611();return false}
 const files=lines.map(([who,text])=>(window.HMVoice1107||{})[key(who,text)]);
 if(!files.some(Boolean)&&(!window.speechSynthesis||typeof SpeechSynthesisUtterance==="undefined")){stopStoryVoice611();return false}
 stopStoryVoice611();const epoch=voiceEpoch,owner=s,panel=app.firstElementChild;let i=0;queuePanel=panel;queueOwner=owner;
 const valid=()=>epoch===voiceEpoch&&owner===s&&panel===app.firstElementChild&&s.voiceEnabled1107!==false&&s.voiceEnabled1107!==false;
 function fallback(who,text){if(!valid())return;let u;try{u=hmUtterance1015(text,who)}catch{}if(!u||!window.speechSynthesis){next();return}let done=false;const finish=()=>{if(done)return;done=true;if(valid())next()};u.onend=finish;u.onerror=e=>{if(!valid())return;try{if(onerror)onerror(e)}finally{finish()}};try{speechSynthesis.speak(u)}catch{finish()}}
 function next(){if(!valid())return;if(i>=lines.length){audio=null;queuePanel=null;queueOwner=null;return}const [who,text]=lines[i],file=files[i++];if(!file){fallback(who,text);return}let a;try{a=new Audio(file)}catch{fallback(who,text);return}audio=a;a.__hmPanel1108=panel;a.volume=volume();a.onended=()=>{if(audio===a&&valid()){audio=null;next()}};const fail=()=>{if(audio!==a||!valid())return;audio=null;fallback(who,text)};a.onerror=fail;try{a.play().catch(fail)}catch{fail()}}
 next();return true};

hmSpeakLines1015([['A','x'],['B','y'],['A','z']]);assert.deepEqual(events,['x.wav']);current.onended();assert.deepEqual(events,['x.wav','y']);current.onend();assert.deepEqual(events,['x.wav','y','z.wav']);current.onended();
events=[];hmSpeakLines1015([['A','x'],['A','z']]);current.onerror();assert.deepEqual(events,['x.wav','x']);current.onend();assert.deepEqual(events,['x.wav','x','z.wav']);
events=[];hmSpeakLines1015([['A','x'],['B','y']]);let old=current;stopStoryVoice611();old.onended();assert.deepEqual(events,['x.wav']);
events=[];hmSpeakLines1015([['A','x'],['B','y']]);current.onended();old=current;app.firstElementChild={};old.onend();assert.deepEqual(events,['x.wav','y']);
events=[];s.voiceEnabled1107=false;assert.equal(hmSpeakLines1015([['A','x']]),false);assert.deepEqual(events,[]);
s.voiceEnabled1107=true;hmSpeakLines1015([['B','y']]);assert.deepEqual(events,['y']);current.onend();assert.equal(queuePanel,null);


events=[];hmSpeakLines1015([['B','y'],['B','q']]);let stale=current;app.firstElementChild={};stale.onend();assert.deepEqual(events,['y']);
events=[];hmSpeakLines1015([['B','y'],['B','q']]);stale=current;stopStoryVoice611();stale.onend();assert.deepEqual(events,['y']);
events=[];hmSpeakLines1015([['B','y'],['B','q']]);current.onend();assert.deepEqual(events,['y','q']);current.onend();assert.equal(queuePanel,null);
console.log('9 cases passed');
