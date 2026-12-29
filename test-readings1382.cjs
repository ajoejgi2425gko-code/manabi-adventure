const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {parts}=require('./engine/ruby332.js');
const src=fs.readFileSync('engine/dev1241.js','utf8');
const story=vm.runInNewContext(src.slice(0,src.indexOf('})();')+5)+';HMStory1241');
function read(t){
 const tokens=parts(t);
 assert.equal(tokens.map(([a])=>a).join(''),t);
 const kana=tokens.map(([a,b])=>b||a).join('');
 assert.doesNotMatch(kana,/\p{Script=Han}/u,t+' → '+kana);
 return kana;
}
assert.equal(Object.keys(story.specs).length,35);
for(const [id,s] of Object.entries(story.specs)){
 for(const [key,op,answer] of [['add','+', '7'],['sub','−','1'],['add43','+', '7'],['sub43','−','1']]){
  const q=story.contextualQuestion({key,text:'4 '+op+' 3 は？',answer},id);
  assert.ok(q.text.startsWith(s.math),id);
  assert.equal(q.answer,answer);
  read(q.text);
 }
 if(['c1e2','c1e4'].includes(id))for(const line of [s.title,s.intro,...s.steps,s.finish,s.ending])read(line);
}
assert.equal(read('火の粉 灯り 光の粒 音の粒 銀の光'),'ひのこ あかり ひかりのつぶ おとのつぶ ぎんのひかり');
assert.equal(read('左の 水路が 光った。'),'ひだりの すいろが ひかった。');
const dialogue=vm.runInNewContext(['ruby332','ruby419'].map(n=>fs.readFileSync('engine/'+n+'.js','utf8')).join('\n')+';HMStoryRuby419');
assert.equal(dialogue.parts('次々に 消えて 消した 消して 消され').map(([a,b])=>b||a).join(''),'つぎつぎに きえて けした けして けされ');
console.log('PASS 140 mission prompts and garden reactions');
