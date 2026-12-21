const fs=require('node:fs'),vm=require('node:vm'),a=require('node:assert/strict');
const read=f=>fs.readFileSync(f,'utf8');
const spoken=[],media=[];
const c={s:{},app:{firstElementChild:{},querySelector:()=>null},document:{
 createElement:()=>({content:{querySelectorAll:()=>[]},set innerHTML(t){this.content.textContent=t}})},
 hmUtterance1015:(text,who)=>({text,who}),storySpeech612:t=>t,stopStoryVoice611(){},
 SpeechSynthesisUtterance:class{},speechSynthesis:{speak:u=>spoken.push(u)},
 Audio:class{constructor(path){this.path=path;media.push(this)}play(){return Promise.resolve()}pause(){this.paused=true}}
};
c.window=c;vm.createContext(c);
const run=code=>vm.runInContext(code,c);
run(read('data/kingdom.js'));run(read('engine/voice1107.js'));
const data=read('engine/renew507.js').split(/\r?\n/);
function block(start,end){
 const i=data.findIndex(x=>x.startsWith(start)),j=data.findIndex((x,k)=>k>=i&&x.startsWith(end));
 a.ok(i>=0&&j>=i,start);run(data.slice(i,j+1).join('\n'));
}
block('const friendship510=','};');
block('const replies512=','const replies512=');
block('const extra514=','const scenes514=');
block('const extra531=','for(const [f,episodes] of Object.entries(extra531)');
block('for(const [f,episodes] of Object.entries({','}))for(const e of episodes)');
const v=read('engine/dev1107.js');
run(v.slice(0,v.indexOf(" document.addEventListener('visibilitychange'"))+'\nwindow.adaptTest=adapt;})();');
const shop='すてきな 宝物を えらんでね！';
c.hmSpeakLines1015([['きらら',shop]]);
a.equal(media.at(-1).path,c.HMVoice1107[JSON.stringify(['きらら',shop])]);
media.at(-1).onerror();a.equal(spoken.at(-1).text,'すてきなたからものをえらんでね！');
for(const who of ['リボン','セレナイト']){
 const u=c.hmUtterance1015('星の\n 光を　届けて、 きみと 一緒に。',who);
 a.equal(u.text,'星の光を届けて、 きみと一緒に。');
}
a.equal(c.hmUtterance1015('12 34 ＋ 5', 'リボン').text,'12 34 ＋ 5');
const stories=run('friendship510'),replies=run('replies512'),friends=run('HMKingdomData.friends');
const panel=()=>({matches:x=>x==='.friendScene716',querySelector:()=>null});
let count=0,clips=0;
const candidates=new Map();
function expect(w,t){
 const file=c.HMVoice1107[JSON.stringify([w,t])];
 if(file){const m=media.shift();a.equal(m.path,file,t);a.ok(fs.existsSync(file));m.onended();clips++}
 else {
  const u=spoken.shift();a.equal(u.who,w);a.ok(u.text);
  a.equal(u.text.replace(/\s/g,''),t.replace(/\s/g,'').replace(/宝物/g,'たからもの'));
  const {f,i,choice}=c.friendshipRun510;
  candidates.set(JSON.stringify([w,t]),[w,t,u.text,'normal',f+'-'+(i+1),choice===null?'intro':t===stories[f][i][4]?'common':choice]);
  u.onend();
 }
 count++;
}
media.length=spoken.length=0;
for(const [f,rows] of Object.entries(stories))for(const [i,d] of rows.entries()){
 const who=friends[f].name;
 c.app.firstElementChild=panel();
 c.friendshipRun510={owner:c.s,f,i,choice:null};
 c.adaptTest();c.adaptTest();expect(who,d[1]);
 for(const k of [0,1]){
  c.friendshipRun510.choice=k;c.app.firstElementChild=panel();
  c.adaptTest();c.adaptTest();
  expect('リボン',d[2+k]);expect(who,d[4]);expect(who,replies[f][i][k]);
  a.equal(media.length+spoken.length,0);
 }
}
for(const opt of ['storyAutoVoice611','voiceEnabled1107']){
 c.s[opt]=false;c.app.firstElementChild=panel();c.adaptTest();a.equal(media.length+spoken.length,0);c.s[opt]=true;
}
a.equal(count,245);
c.friendshipRun510.choice=0;c.app.firstElementChild=panel();
c.document.hidden=true;c.adaptTest();a.equal(spoken.length,0);
c.document.hidden=false;c.adaptTest();const old=spoken.shift();
c.app.firstElementChild=panel();c.friendshipRun510=null;c.adaptTest();
old.onend();a.equal(spoken.length,0);
if(process.argv.includes('--candidates'))process.stdout.write(JSON.stringify([...candidates.values()]));
else console.log('PASS',count/7,'friend events,',count,'lines,',clips,'recorded selections, shop fallback and spacing');
