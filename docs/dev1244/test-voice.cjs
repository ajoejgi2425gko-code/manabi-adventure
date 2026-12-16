const vm=require('vm'),fs=require('fs'),assert=require('node:assert/strict'),src=n=>fs.readFileSync('game/engine/'+n+'.js','utf8');
const lines=[...src('dev742').matchAll(/title.textContent='([^']+)';.*?text.textContent='([^']+)'/g)].map(m=>m.slice(1));assert.equal(lines.length,2);
const heard=[],wav=[],c=vm.createContext({window:{},document:{createElement:()=>({set innerHTML(v){this.content={querySelectorAll:()=>[],textContent:v}}})},app:{firstElementChild:{},querySelector:()=>null},s:{},stopStoryVoice611(){},storySpeech612:t=>t,SpeechSynthesisUtterance:class{},hmUtterance1015:(text,who)=>({text,who}),speechSynthesis:{speak:u=>{heard.push(u);u.onend()}},Audio:class{constructor(f){wav.push(f)}play(){return Promise.resolve()}}});
c.window.speechSynthesis=c.speechSynthesis;
vm.runInContext(src('voice1107'),c);
const js=src('dev1107');
vm.runInContext(js.slice(0,js.indexOf(' const configs='))+js.slice(js.indexOf(' const careLine1162='),js.indexOf(" document.addEventListener('visibilitychange'"))+'})();',c);
for(const [speaker,text] of lines){
 assert(!c.window.HMVoice1107[JSON.stringify([speaker,text])]);assert(c.speak(text,speaker));assert.equal(heard.at(-1).who,speaker);assert.equal(heard.at(-1).text.replaceAll(' ',''),text.replace('心','こころ').replaceAll(' ',''));
 console.log('PASS',speaker,text,heard.at(-1).text);
}
c.s.voiceEnabled1107=false;assert.equal(c.speak(lines[0][1],lines[0][0]),false);assert.equal(heard.length,2);
c.s.voiceEnabled1107=true;c.window.HMVoice1107[JSON.stringify(lines[0])]='test.wav';c.speak(lines[0][1],lines[0][0]);assert.deepEqual(wav,['test.wav']);console.log('PASS muted and future recording priority, simulated speech only');
