// Verify the final campaign data, including scripts loaded after part1309.
const assert=require('node:assert/strict');
const fs=require('fs'),vm=require('vm'),read=f=>fs.readFileSync(f,'utf8'),c={};c.window=c;const run=s=>vm.runInNewContext(s,c);for(const f of ['data/campaign','engine/hm-life','engine/hm-core',...Array.from({length:8},(_,i)=>'engine/story'+(401+i)),'engine/part1309','engine/aqua-awakening1276','engine/flare-awakening1277','engine/flora-awakening1279','engine/story-continuity1288','engine/ruby332','engine/ruby419'])run(read(f+'.js'));
const [es,r]=run('[HMCore.episodes,HMStoryRuby419]');
const shadows=Object.values(run('HMPart1309.shadows'));
function kana(text,parse=r.parts){
 const parts=parse(text);
 assert.equal(parts.map(([word])=>word).join(''),text);
 const answer=parts.map(([word,y])=>y||word).join('');
 assert.doesNotMatch(answer,/\p{Script=Han}/u,text+' → '+answer);
 return answer;
}
assert.equal(es.length,55);
let count=0;
for(const e of [...es,...shadows]){
 kana(e.title);
 for(const [i,[speaker,text]] of e.lines.entries()){
  kana(speaker);count++;
  if(i===e.quiz?.at)kana(text+'　答えは「'+e.quiz.options[e.quiz.correct]+'」',run('HMQuizRuby1392'));
  else kana(text);
  if(e.illustration)assert(speaker!=='ナレーション'||text.startsWith('「'));
 }
}
for(const [word,reading] of Object.entries({
 '寄宿舎に空いている部屋があるわ。よかったら、私が担任をしているクラスに来てみない？':'きしゅくしゃにあいているへやがあるわ。よかったら、わたしがたんにんをしているクラスにきてみない？',
 魔法学校の転校生:'まほうがっこうのてんこうせい',水車を回してた:'すいしゃをまわしてた',数えたら:'かぞえたら',時間を計って:'じかんをはかって',ミティの分:'ミティのぶん',空っぽ:'からっぽ',空を見て:'そらをみて',思い出した:'おもいだした',聞き逃した:'ききのがした',小テスト:'しょうテスト',粉:'こな',一切れ:'ひときれ',星明かり:'ほしあかり',船長の子:'せんちょうのこ',防波堤の歌い手:'ぼうはていのうたいて'
}))assert.equal(kana(word),reading,word);
console.log('PASS story ruby:',es.length,'episodes,',shadows.length,'prologues,',count,'lines');
