const fs=require('fs'),vm=require('vm'),a=require('assert/strict'),root=process.argv[2]||'.';
const read=f=>fs.readFileSync(root+'/'+f,'utf8');
let active=[],tick,speaking=false,on=true;
class Media{
 constructor(){this.duration=100;this.currentTime=0;active.push(this)}
 play(){return Promise.resolve()} pause(){active=active.filter(x=>x!==this)}
 addEventListener(k,f){this.meta=f} load(){} removeAttribute(){}
}
class Context{
 createMediaElementSource(){return {connect(){},disconnect(){}}}
 createGain(){return {connect(){},disconnect(){},gain:{cancelScheduledValues(){},setTargetAtTime(x){this.value=x},setValueAtTime(x){this.value=x}}}}
}
const c=vm.createContext({s:{musicLevel1015:65},document:{addEventListener(){}},window:{AudioContext:Context,addEventListener(){},HMRecordedSpeaking1109:()=>speaking},Audio:Media,home(){},hmPage(){},hmAudioSettings(){},localStorage:{getItem:()=>on?'1':'0'},setInterval:f=>{tick=f;return 7},clearInterval:()=>tick=null});
const m=vm.runInContext(read('engine/hm-music.js')+'\nHMMusic',c);
let now=10000;c.Date={now:()=>now};c.HMCore={episodes:[{id:'c7e3',title:'battle',lines:Array(15)}]};
function move(i,replay){
 c.hmRun=replay?null:{id:'c7e3',line:i};
 m.replay1258=replay?m.storyCue1258('c7e3',i):null;m.replayPosition1259=replay?{id:'c7e3',line:i}:null;
 c.hmPage(replay?'':'battle','');m.replay1258=m.replayPosition1259=null;
}
async function check(){
 for(const replay of [true,false]){
  move(0,replay);move(2,replay);move(5,replay);a.equal(m.theme,'ethnic19');
  await new Promise(setImmediate);active.at(-1).currentTime=2.9;tick();a.equal(m.theme,'ethnic19');
  active.at(-1).currentTime=3;tick();a.equal(m.theme,'fantasy15');
  move(2,replay);move(6,replay);move(3,replay);now+=5000;tick();a.equal(m.theme,'ethnic19');
  move(5,replay);a.equal(m.theme,'fantasy15');
  move(2,replay);move(5,replay);now+=4001;tick();a.equal(m.theme,'fantasy15');
  move(2,replay);move(5,replay);m.start('room');now+=5000;tick();a.equal(m.theme,'acoustic32');
  move(2,replay);move(5,replay);active.at(-1).onerror();a.equal(m.theme,'fantasy15');
  move(2,replay);move(5,replay);m.stop();a.equal(active.length,0)
 }
 m.start('room');await new Promise(setImmediate);tick();
 let spoken,recorded,clip;
 const delta=JSON.parse(read('docs/dev1260/voice-delta1259.json'));
 const stories=vm.createContext({});
 vm.runInContext(read('data/campaign.js')+'\n'+read('engine/hm-life.js')+'\n'+read('engine/hm-core.js'),stories);
 for(let i=401;i<=408;i++)vm.runInContext(read('engine/story'+i+'.js'),stories);
 const eps=vm.runInContext('HMCore.episodes',stories);
 c.document.createElement=()=>({content:{querySelectorAll:()=>[]},set innerHTML(t){this.content.textContent=t}});
 c.app={firstElementChild:{},querySelector:()=>null};
 c.window.speechSynthesis=c.speechSynthesis={speak:u=>{a.equal(m.bus1015.gain.value,.1625);spoken=u.text}};
 Object.assign(c,{SpeechSynthesisUtterance:class{},hmUtterance1015:text=>({text}),storySpeech612:t=>t,stopStoryVoice611(){},Audio:class{constructor(path){recorded=path;clip=this}play(){a.equal(m.bus1015.gain.value,.1625);return Promise.resolve()}pause(){}}});
 vm.runInContext(read('engine/voice1107.js'),c);
 const v=read('engine/dev1107.js');vm.runInContext(v.slice(0,v.indexOf(' const configs='))+v.slice(v.indexOf(' const careLine1162='),v.indexOf(' next();return true};')+21)+'\n})();',c);
 const rows=read('docs/dev1259/voice/voice.csv').trim().split(/\r?\n/).slice(1);
 a.equal(rows.length,32);
 const replacements=JSON.parse(read('docs/dev1293/voice.json'));
 a.equal(Object.keys(replacements).length,3);
 for(const [k,v] of Object.entries(replacements)){
  a.equal(delta[k],v.old);
  a.equal(require('node:crypto').createHash('sha256').update(fs.readFileSync(root+'/'+v.file)).digest('hex'),v.sha256);
  delta[k]=v.file;
 }
 const updates=JSON.parse(read('docs/dev1294/voice.json'));
 for(const version of [1298,1300,1301,1302,1309,1310,1311,1312,1313,1314,1331,1333,1339,1340,1341,1342,1343,1344,1360,1361,1362,1363,1364,1366,1367,1368,1369,1370,1372,1374,1375,1376,1379,1380,1381])for(const [key,v] of Object.entries(JSON.parse(read('docs/dev'+version+'/voice.json')))){
  if(updates[key])a.equal(updates[key].file,v.old);
  updates[key]={...v,old:updates[key]?.old??v.old};
 }
 for(const [key,v] of Object.entries(updates)){
  a.equal(c.window.HMVoice1107[key],v.file);
  a.equal(require('node:crypto').createHash('sha256').update(fs.readFileSync(root+'/'+v.file)).digest('hex'),v.sha256);
  if(key in delta){a.equal(delta[key],v.old);delta[key]=v.file}
 }
 for(const row of rows){
  const [who,text,reading,mood,id,line]=row.split(',');spoken=null;recorded=null;
  if(line!==''){
   const actual=eps.find(e=>e.id===id).lines[+line];
   const revised={"c2e1:4":"わたしも、あなたが無事か知りたかった。声が届かなくても、魔法石の光なら見える？","c2e1:5":"ああ。離れたら、月の光を二回送る。きみも無事なら、光で応えてくれ。","c7e3:6":"月の光よ、みんなに届け！　今だ、力を合わせて！",'c5e5:11':'さっき、門に差し込んだ光が途中でぷつりと切れた。きみが渡ってる途中で、道が消えたら……ぼくは、きみを失うのが怖い。','c6e1:4':'会いたかった。……今度は、きみの返事を待つよ。手をふってもいい？'};
   a.equal(JSON.stringify(actual),JSON.stringify([who,revised[id+':'+line]??text]));
  }
  else if(id==='c1e1'){
   const revised={"ありがとう。ぼくは ミティ。七色の 王国から 来たんだ。": "ありがとう！　ぼくはミティ。クリスタリア王国で、女王さまに仕えてる見習いの妖精だよ。", "王国を 守る 七つの 魔法石が、黒い バラが 現れた 夜から 光を 失っているんだ。": "ぼくの国を守る七つの魔法石のうち、一つはもう砕けてる。今夜、黒いバラの影が、残る六つの光まで吸い始めたんだ！", "黒い バラ？ だれかが 魔法石を ねらっているの？": "さっきの星みたいな光、もしかして、魔法石から逃げてきたの？", "わからない。でも 最後の 光が 消えたら、王国と こちらの 世界を つなぐ 道も 閉じてしまう。": "うん。全部奪われる前に、女王さまが光を少しずつ逃がしたんだ。ぼくはピンクの光を追って、ここまで来た。", "それじゃあ、ミティは おうちに 帰れなくなるの？": "あっ、窓の外の光の道、端から消えてる！　ミティ、帰れなくなっちゃうよ！", "うん。それでも だれかに 助けを 求めたかったんだ。": "まだ渡れる。でも、最後の光が消えたら道が閉じる。……きみは来ちゃだめだ。帰れなくなる。", "わたしに 何が できるか わからない。でも、ひとりで 泣いている ミティを 放っておけないよ。": "待って。そんなに震えてるのに、ひとりで帰すなんてできないよ。ほら、手を……あれ？", "リボンの 心から 光が！ これは 王国の 魔法石と 同じ 光だ。": "きみの手の中だ！　消えかけてたピンクの光が、ぼくをかばったとき、きみの中で灯ったんだ。", "わたしにも 魔法が 使えるの？": "じゃあ、わたしがこの光を届ける。王国の石に光が戻れば、帰り道も取り戻せるんでしょう？", "魔法は 大切な ものを 守りたい 心から 生まれるんだ。いっしょに 王国へ 行こう！": "うん。でも、間に合うかどうか……。ねえ、まだきみの名前も聞いてない。", "待って、ミティ。ハンカチ、持ってて。返すのは、ふたりでここに帰ってからね。": "わたしはリボン。ミティ、そのハンカチ、持ってて。返すのは、ふたりでここに帰ってからね。"};
   a(eps[0].lines.some(l=>l[0]===who&&l[1]===(revised[text]??text)));
  }
  else a(read('engine/dev742.js').includes("text.textContent='"+text+"'"));
  c.hmSpeakLines1015([[who,text]]);a.equal(spoken,null);
  a.equal(recorded,delta[JSON.stringify([who,text])]);a(fs.existsSync(root+'/'+recorded));
  clip.onerror();a.equal(spoken?.replaceAll(' ',''),reading.replaceAll(' ',''));
  a.deepEqual(spoken.match(/[？。、！…] */g),reading.match(/[？。、！…] */g));
  now+=250;tick();a.equal(m.bus1015.gain.value,.65)
 }
 const school=JSON.parse(read('docs/dev1261/voice-delta1260.json'));
 a.equal(Object.keys(school).length,11);
 for(const row of read('docs/dev1260/学園11問照合.csv').trim().split(/\r?\n/).slice(1)){
  const [,text,,r]=row.split(',');spoken=null;recorded=null;
  c.hmSpeakLines1015([['レイディ先生',text]]);
  a.equal(spoken,null);a.equal(recorded,school[JSON.stringify(['レイディ先生',text])]);clip.onerror();recorded=null;a.equal(spoken?.replaceAll(' ',''),r.replaceAll(' ',''));a.equal(recorded,null)
 }
 const cues=JSON.parse(read('docs/dev1261/代替読み.json'));
 const additions=JSON.parse(read('docs/dev1430/voice.json'));
 a.equal(Object.keys(additions).length,16);
 const talks=JSON.parse(read('docs/dev1445/voice.json'));
 a.equal(Object.keys(talks).length,12);
 for(const [key,v] of Object.entries(talks)){
  a.equal(v.speakerId,43);recorded=null;c.hmSpeakLines1015([JSON.parse(key)]);a.equal(recorded,v.file);clip.onended();
 }
 const duets=JSON.parse(read('docs/dev1441/voice.json'));
 a.equal(Object.keys(duets).length,20);
 const sequence=Object.keys(duets).map(k=>JSON.parse(k)),seen=[];
 c.hmSpeakLines1015(sequence,null,{line:i=>seen.push(i),done:()=>seen.push('end')});
 for(const [i,pair] of sequence.entries()){
  a.equal(seen.at(-1),i);a.equal(recorded,duets[JSON.stringify(pair)].file);clip.onended();
 }
 a.equal(seen.length,21);a.equal(seen.at(-1),'end');
 const friends=JSON.parse(read('docs/dev1474/voice.json'));
 a.equal(Object.keys(friends).length,250);
 for(const [key,v] of Object.entries(friends))a.equal(c.window.HMVoice1107[key],v.file);
 a.equal(Object.keys(c.window.HMVoice1107).length,3710+Object.keys(friends).length);
 for(const [key,v] of Object.entries(duets))a.equal(c.window.HMVoice1107[key],v.file);
 const chants=JSON.parse(read('docs/dev1467/voice.json'));
 for(const [key,v] of Object.entries(chants)){
  const [name,text]=JSON.parse(key);
  a.equal(v.speakerId,{'フレア':61,'フローラ':20,'ルーナ':16,'ステラ':3}[name]);
  a.equal(text,name+'・プリズムチェンジ！');
  a.equal(c.window.HMVoice1107[key],v.file);
 }
 const mill=JSON.parse(read('docs/dev1466/voice.json'));
 for(const [key,v] of Object.entries(mill)){
  recorded=null;spoken=null;c.hmSpeakLines1015([JSON.parse(key)]);
  a.equal(recorded,v.file);clip.onerror();a.equal(spoken,v.reading);
 }
 for(const [k,file] of Object.entries(c.window.HMVoice1107)){
  let [w,t]=JSON.parse(k);recorded=null;spoken=null;
  c.hmSpeakLines1015([[w,t]]);a.equal(recorded,file,k);a.equal(spoken,null);
  if(w==='水の精霊'){a.equal(clip.playbackRate,1.30);a.equal(clip.preservesPitch,true)}
  else if(w!=='フレア'&&w!=='クリスタル女王')a.equal(clip.playbackRate??1,additions[k]?.seconds>7?1.09:1);
  if(t.startsWith('（仮面をそっと外す）')){
   clip.onerror();a.equal(spoken,t.split('）')[1]);
  }
  if(cues[k]){
   clip.onerror();a.equal(spoken.replaceAll(' ',''),cues[k].replaceAll(' ',''));
   if(t.includes('/'))a(!spoken.includes('/'));
  }
 }
 for(const key of Object.keys(JSON.parse(read('docs/dev1363/voice.json')))){
  const line=JSON.parse(key);
  c.hmSpeakLines1015([line]);
  a.equal(recorded,updates[key].file);
  a.equal(clip.playbackRate??1,line[0]==='フレア'?1.16:line[0]==='クリスタル女王'?1.18:1);
 }
 console.log('PASS 3960 selections, 11 school clips and 97 fallback cues');
 const key=Object.keys(c.window.HMVoice1107)[0];c.hmSpeakLines1015([JSON.parse(key)]);a.equal(recorded,c.window.HMVoice1107[key]);
 c.s.voiceEnabled1107=false;a.equal(c.hmSpeakLines1015([JSON.parse(key)]),false);
 console.log('PASS live/replay timing, cancel, skip, failure, timeout, 32 new recordings and 32 fallback readings, speech ducking and recorded priority')
}
check().catch(e=>{console.error(e);process.exitCode=1})
