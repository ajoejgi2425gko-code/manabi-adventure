const fs=require('node:fs'),vm=require('node:vm'),a=require('node:assert/strict');
const read=p=>fs.readFileSync(p,'utf8');
let fail=false,stored,scene,next,draws=0;
class Node {
 constructor(){this.nodes={};this.classList={add:(...keys)=>keys.forEach(k=>this.classes.add(k)),remove:k=>this.classes.delete(k)};this.classes=new Set();this.children=[];this.style={};this.isConnected=true}
 closest(){return this.host??=new Node()}
 replaceChildren(...xs){this.children=xs}
 setAttribute(k,v){this[k]=v}
 getAttribute(k){return this[k]}
 addEventListener(){}
 append(...xs){this.children.push(...xs)}
 set innerHTML(html){
  if(this.nodes)for(const n of Object.values(this.nodes))for(const child of n.children)if(typeof child==='object')child.isConnected=false;
  this.html=html;const art=html.match(/src="(assets\/[^"]+)"/)?.[1];if(art)a(fs.existsSync(art),art);
  this.nodes={};draws++;
 }
 querySelector(k){
  if(k==='.dialogName759,strong')return scene.querySelector('strong');
  if(k==='.voiceRow611 button')return this.children.at(-1).children[0];
  return this.nodes[k]??=new Node()
 }
}
const n={completed:['c1e1','c1e2']};
const c=vm.createContext({s:{storyAutoVoice611:false},hmState:()=>n,hmRun:null,hmPage(){scene=new Node()},
 home(){next='home'},hmStart:id=>next=id,hmChapters(){next='menu'},stopStoryVoice611(){},hmSpeakLines1015(){},hmMityExpression271:()=> 'mity',
 HMArt254:{mity:['mity'],aquaCasual:['aqua']},app:{querySelector:()=>scene},document:{createElement:()=>new Node()},
 save(){if(fail==='throw')throw Error();if(fail)return false;stored=JSON.stringify(c.s);return true}});
for(const [file,prefix] of [['dev707','function storyPortrait707'],['dev707','function compactStoryVoice707'],['renew507','function storyVoiceRow611'],['dev763','function dialogue(']]){
 const line=read('engine/'+file+'.js').split('\n').find(l=>l.trimStart().startsWith(prefix));
 vm.runInContext(line,c);
}
c.HMStudyLayout763={dialogue:c.dialogue};
c.document.createTextNode=text=>({textContent:text});
for(const name of ['ruby332','ruby419'])vm.runInContext(read('engine/'+name+'.js'),c);
const renderText=c.storyText419;
c.storyText419=(node,text)=>{
 renderText(node,text);
 // Compare the original text independently of ruby annotations.
 node.textContent=node.children.map(n=>n.children?.[0]?.textContent??n.textContent).join('');
 a.equal(node.textContent,text);
};
const part=vm.runInContext(read('engine/part1309.js')+'\nHMPart1309',c);
const added=JSON.parse(read('docs/dev1331/voice.json'));
const voices={...JSON.parse(read("docs/dev1381/voice.json")),...JSON.parse(read("docs/dev1380/voice.json")),...JSON.parse(read("docs/dev1379/voice.json")),...JSON.parse(read("docs/dev1376/voice.json")),...JSON.parse(read("docs/dev1375/voice.json")),...JSON.parse(read("docs/dev1374/voice.json")),...JSON.parse(read("docs/dev1372/voice.json")),...JSON.parse(read("docs/dev1370/voice.json")),...JSON.parse(read("docs/dev1369/voice.json")),...JSON.parse(read("docs/dev1367/voice.json")),...JSON.parse(read("docs/dev1366/voice.json")),...JSON.parse(read("docs/dev1364/voice.json")),...JSON.parse(read('docs/dev1363/voice.json')),...JSON.parse(read('docs/dev1360/voice.json')),...added,...JSON.parse(read('docs/dev1333/voice.json')),...JSON.parse(read('docs/dev1313/voice.json')),...JSON.parse(read('docs/dev1312/voice.json')),...JSON.parse(read('docs/dev1311/voice.json')),...JSON.parse(read('docs/dev1309/voice.json')),...JSON.parse(read('docs/dev1310/voice.json'))};
const ids=read('docs/story-part1.md').split('\n').filter(l=>/^\| \d+ /.test(l)).map(l=>l.split('|')[3].trim());
a.deepEqual(Array.from(part.rows,r=>r.id),ids);
for(const [storyId,story] of Object.entries(part.stories)){
 a.equal(story.lines.length,({'p1-dress':24,'p1-lesson':16,'p1-nest':26,'p1-watch':13,'p1-name':13,'p1-next':23}[storyId]??8));a(fs.existsSync('assets/'+story.bg+'.webp'));
 for(const line of story.lines)a(fs.existsSync(voices[JSON.stringify(line)].file));
}
a.equal(part.progress(n),'2 / 55');
a.equal(part.pending('c1e3',n).id,'p1-school');
c.s.part1309={read:[],positions:{'p1-library':0}};
a.equal(part.pending('c1e3',n).id,'p1-library');
c.s.part1309.positions['p1-library']=4;
a.equal(part.resumeExtra(n).line,4);
c.s.part1309.positions['p1-library']=0;
c.s.hmStoryResume971={id:'c1e3',line:2};a(!part.pending('c1e3',n));delete c.s.hmStoryResume971;
const buttons=()=>scene.querySelector('footer').children;
function checkStoryUI(quiz=false){
 for(const k of ['story285','story707','story719'])a(scene.host.classes.has(k),k);
 a.match(scene.html,/class="storyHead707"/);
 a.match(scene.html,/class="hmScene( portrait707)?"/);
 if(scene.html.includes('alt="リボン"'))a(scene.html.includes('class="hmScene portrait707"'));
 if(scene.html.includes('alt="ミティ"'))a(!scene.html.includes('portrait707'));
 a.match(scene.html,/class="hmDialog/);
 a.match(scene.html,/class="story285Controls dialogControls759"/);
 a(scene.querySelector('article').classes.has('dialog759'));
 a(scene.querySelector('strong').classes.has('dialogName759'));
 if(!quiz){
  a.equal(buttons()[0].textContent,'‹ もどる');
  a.equal(buttons()[1].textContent,'よみあげ');
  a.match(scene.querySelector('.storyHead707').children.at(-1).children[0].textContent,/じどう音声/);
 }
}
const click=()=>buttons().at(-1).onclick();
{
 const before=c.s,completed=n.completed;
 n.completed=part.rows.filter(row=>!row.extra).map(row=>row.id);
 a.equal(ids.length,55);
 a.equal(Object.keys(part.stories).length,20);
 for(const [id,story] of Object.entries(part.stories)){
  const ask=story.ask??5;
  c.s={part1309:{read:[],positions:{[id]:ask}}};
  const snapshot=JSON.stringify(c.s);
  part.open(id);
  if(!ask){a.equal(buttons().length,3);a.equal(scene.querySelector("article").children.length,0);continue}
  const review=scene.querySelector('article').children[0];
  review.open=true;
  a.deepEqual(review.children.slice(1).map(p=>p.textContent),
    Array.from(story.lines.slice(0,ask),line=>line.join('　')),id);
  a.equal(JSON.stringify(c.s),snapshot);
  a.equal(buttons().length,4);
  buttons()[0].onclick();
  a.equal(scene.querySelector('article').children.length,0);
  a.equal(scene.querySelector('p').textContent,story.lines[ask-1][1]);
  click();
  a.equal(c.s.part1309.positions[id],ask);
 }
 n.completed=completed;c.s=before;
}
part.open('p1-library');
for(fail of [true,'throw']){click();a.equal(c.s.part1309.positions['p1-library'],0)}
fail=false;
for(let i=0;i<5;i++)click();
a.equal(c.s.part1309.positions['p1-library'],5);
buttons()[1].onclick();a.equal(scene.querySelector('[role=status]').textContent,'右と反対の手を上げてみよう。');
c.s=JSON.parse(stored);part.open('p1-library');
a.equal(buttons().length,4);
const retryButton=()=>scene.querySelector('[role=status]').children.at(-1);
fail=true;buttons()[0].onclick();
a.match(scene.querySelector('[role=status]').textContent,/戻る位置/);
a(buttons().slice(1).every(b=>b.disabled));
fail=false;retryButton().onclick();
a.equal(c.s.part1309.positions['p1-library'],4);
click();a.equal(c.s.part1309.positions['p1-library'],5);
const beforeCorrect=stored;
fail=true;buttons()[2].onclick();
a.match(scene.querySelector('[role=status]').textContent,/正解.*保存/);
a.equal(stored,beforeCorrect);
a.equal(c.s.part1309.positions['p1-library'],5);
a(buttons().slice(1).every(b=>b.disabled));
const firstRetry=retryButton();
a.match(read('engine/part1309.css'),/img\[alt="ミティ"\].*28dvh/);
a.match(read('engine/part1309.css'),/mity620.*max-height:28dvh/);
const menu55=()=>scene.querySelector('nav').children[1].onclick();
buttons()[0].onclick();
a.equal(retryButton(),firstRetry);
scene.querySelector('nav').children[0].onclick();const discard55=retryButton();a.equal(discard55.textContent,'保存せずに トップへ');menu55();
a.equal(retryButton(),discard55);
a.equal(discard55.textContent,'保存せずに もくじへ');
a.equal(stored,beforeCorrect);
a.notEqual(next,'menu');
fail='throw';firstRetry.onclick();a.equal(stored,beforeCorrect);
a(discard55.disabled);a(firstRetry.disabled);a.equal(retryButton().textContent,'もう一度 保存する');
fail=false;firstRetry.onclick();a.equal(stored,beforeCorrect);
const correctRetry=retryButton();
const owner55=c.s;
c.s={};correctRetry.onclick();a(!c.s.part1309);c.s=owner55;
a.equal(stored,beforeCorrect);
correctRetry.onclick();correctRetry.onclick();
a.equal(c.s.part1309.positions['p1-library'],6);
click();click();
fail=true;click();a.equal(c.s.part1309.read.length,0);
menu55();const abandonedRetry=scene.querySelector('[role=status]').children[0];
const beforeExit55=stored;
retryButton().onclick();a.equal(next,'menu');
fail=false;abandonedRetry.onclick();click();a.equal(stored,beforeExit55);
c.s=JSON.parse(stored);part.open('p1-library');
a.equal(c.s.part1309.positions['p1-library'],8);
fail=true;click();
const finishRetry=retryButton();
fail=false;finishRetry.onclick();finishRetry.onclick();
a.equal(c.s.part1309.read.filter(id=>id==='p1-library').length,1);
a.equal(next,'c1e3');a(!part.pending('c1e3',n));
n.completed.push('c1e3','c1e4');
a(!part.available('p1-tart',n));
part.open('p1-lesson');
a.match(scene.querySelector('aside').textContent,/翌日.*魔法学校/);
for(let i=0;i<13;i++){
 if(i===5)a.match(scene.html,/ch-mira/);
 click();
}
a(!scene.html.includes('<aside>'));
a.match(scene.querySelector('p').textContent,/水路.*7杯/);
buttons()[1].onclick();a.equal(c.s.part1309.positions['p1-lesson'],13);
c.s=JSON.parse(stored);part.open('p1-lesson');
buttons()[3].onclick();a.equal(c.s.part1309.positions['p1-lesson'],14);
part.saveStep('p1-lesson',17,true);a.equal(part.pending('c1e5',n).id,'p1-tart');
part.saveStep('p1-lesson',17,true);a.equal(c.s.part1309.read.length,2);
n.completed.push('c1e5');a(!part.pending('c1e5',n));a(part.available('p1-tart',n));
c.s={};a.equal(part.progress(n),'5 / 55');a(!part.pending('c1e3',n));
a.equal(part.progress(n,n.completed.map(id=>({id}))),'5 / 11');
part.open('p1-tart');a.match(scene.querySelector('aside').textContent,/魔法学校の寄宿舎.*授業のお礼/);
for(let i=0;i<5;i++)click();
a.match(scene.querySelector('p').textContent,/4切れ.*包み紙が3枚/);
buttons()[1].onclick();a.equal(c.s.part1309.positions['p1-tart'],6);
const stale=buttons().at(-1);c.s={};stale.onclick();a(!c.s.part1309);
const src=read('engine/dev1215.js');
const nav=src.slice(src.indexOf('const episodes='),src.indexOf('// dev1216:'))+src.slice(src.indexOf('const routeAfter='),src.indexOf('const journey='));
const episodes=part.rows.filter(r=>!r.extra);
{
 const previous=c.s;
 const source=read('engine/dev936.js');
 const resume=source.slice(source.indexOf(' function resumeButton971('),source.indexOf(' const title=hmTitle293;',source.indexOf(' function resumeButton971(')));
 let tested=0;
 for(const row of part.rows.filter(r=>r.extra)){
  const state={completed:episodes.filter(r=>r.number<row.number).map(r=>r.id)};
  const positions={[row.id]:part.stories[row.id].ask??5};
  const prior=part.rows.filter(r=>r.extra&&r.number<row.number).map(r=>r.id);
  c.s={part1309:{positions,read:prior}};
  let action,target;
  const ctx={HMPart1309:part,s:c.s,hmState:()=>state,checkpoint971:()=>null,profileBlocked971:false,
   document:c.document,hmStart:id=>target=id};
  const mount=vm.runInNewContext(resume+';resumeButton971',ctx);
  const attach=b=>action=b;
  for(const list of [false,true]){
   target=action=null;
   mount({querySelector:k=>k==='button'?{after:attach}:null,prepend:attach},list);
   action.onclick();
   a.equal(part.pending(target,state).id,row.id);
   target=null;ctx.s={};action.onclick();a.equal(target,null);ctx.s=c.s;
  }
  positions[row.id]=0;a.equal(part.resumeExtra(state).line,0);
  positions[row.id]=99;a.equal(part.resumeExtra(state),null);
  positions[row.id]=1;c.s.hmStoryResume971={id:part.resumeExtra(state).next};
  a.equal(part.resumeExtra(state),null);
  delete c.s.hmStoryResume971;prior.push(row.id);a.equal(part.resumeExtra(state),null);
  tested++;
 }
 a.equal(tested,20);c.s=previous;
}
const route=vm.runInNewContext(nav+';routeAfter',{HMPart1309:part,HMCore:{episodes,unlocked:()=>true},HMAdventureData:[]});
a.equal(route('c1e2',{completed:['c1e1','c1e2']},true).title,'魔法学校の転校生');
a.equal(route('c1e4',{completed:n.completed.slice(0,4)},true).title,'アクア先生の大失敗');
// Pre-expansion library saves can also read the new school episode.
{
 const prior=c.s, completed=n.completed;
 n.completed=['c1e1','c1e2'];
 c.s={part1309:{read:[],positions:{'p1-library':4}}};
 a.equal(part.resumeExtra(n).id,'p1-library');
 a(part.available('p1-school',n));
 route('c1e2',n,true).run();
 a.equal(scene.querySelector('p').textContent,part.stories['p1-school'].lines[0][1]);
 click();a.equal(part.resumeExtra(n).id,'p1-school');
 a(part.available('p1-library',n));
 for(let i=1;i<5;i++)click();
 buttons()[3].onclick();
 for(let i=6;i<=8;i++)click();
 a.equal(scene.querySelector('p').textContent,part.stories['p1-library'].lines[4][1]);
 a.equal(part.resumeExtra(n).line,4);
 c.s={part1309:{read:[],positions:{'p1-library':99}}};
 a.equal(part.pending('c1e3',n).id,'p1-school');
 c.s=prior;n.completed=completed;
}
// Fresh save: no menu detour between the bakery, the gate and the garden.
{
 const prior=c.s, completed=n.completed, last=next;
 const oldWindow=c.window;c.window={};c.s={};n.completed=['c1e1'];next=null;
 route('c1e1',n,true).run();
 for(const [id,answer] of [['p1-bread',0],['p1-gate',1]]){
  a.equal(scene.querySelector('p').textContent,part.stories[id].lines[0][1]);
  for(let i=0;i<5;i++)click();
  buttons()[1+answer].onclick();
  for(let i=6;i<=8;i++)click();
  a(c.s.part1309.read.includes(id));
 }
 a.equal(next,'c1e2');
 c.s=prior;n.completed=completed;next=last;c.window=oldWindow;
}
// A completed first chapter with two unread extras (6/8), then a full reread.
{
 const previous=c.s,oldWindow=c.window;
 c.window={};
 c.s={part1309:{read:['p1-library'],positions:{}}};
 const chapter=episodes.slice(0,5);
 a.equal(part.progress(n,chapter),'6 / 11');
 const finishExtra=(id,answer,title)=>{
  const ask=part.stories[id].ask??5;
  for(let i=0;i<ask;i++)click();
  buttons()[1+answer].onclick();
  for(let i=ask+1;i<part.stories[id].lines.length;i++)click();
  a(buttons().at(-1).textContent.includes(title),title);
  click();
 };
 for(let pass=0;pass<2;pass++){
  next=null;
  const library=route('c1e2',n,true);
  a.equal(library.title,'魔法学校の転校生');library.run();
  finishExtra('p1-school',2,'図書室では、お静かに！');
  finishExtra('p1-library',1,episodes[2].title);a.equal(next,'c1e3');
  next=null;
  const lesson=route('c1e4',n,true);
  a.equal(lesson.title,'アクア先生の大失敗');lesson.run();
  finishExtra('p1-lesson',2,'消えたいちごタルト事件');
  a.equal(next,null);
  finishExtra('p1-tart',0,episodes[4].title);a.equal(next,'c1e5');
  a.equal(part.progress(n,chapter),'9 / 11');a.equal(c.s.part1309.read.length,4);
 }
 // A player returning to a 6/8 chapter can stop at the quiz or the next opening line.
 c.s={part1309:{read:['p1-library'],positions:{'p1-lesson':5}}};
 const resumeSrc=read('engine/dev936.js');
 const mountResume=resumeSrc.slice(resumeSrc.indexOf(' function resumeButton971('),resumeSrc.indexOf(' const title=hmTitle293;',resumeSrc.indexOf(' function resumeButton971(')));
 let resumeAction;
 const restore=()=>{
  c.s=JSON.parse(JSON.stringify(c.s));
  vm.runInNewContext(mountResume+';resumeButton971',{s:c.s,HMPart1309:part,document:c.document,
   hmState:()=>n,checkpoint971:()=>null,profileBlocked971:false})(
   {querySelector:()=>({after:b=>resumeAction=b})},false);
  resumeAction.onclick();
 };
 restore();a.match(scene.querySelector('p').textContent,/水路.*7杯/);
 buttons()[3].onclick();click();click();
 fail=true;click();a.equal(c.s.part1309.positions['p1-lesson'],16);
 a(!Object.hasOwn(c.s.part1309.positions,'p1-tart'));
 fail=false;retryButton().onclick();
 a.equal(part.resumeExtra(n).id,'p1-tart');a.equal(part.resumeExtra(n).line,0);
 restore();a.match(scene.querySelector('aside').textContent,/授業のお礼/);
 finishExtra('p1-tart',0,episodes[4].title);
 a.equal(part.resumeExtra(n),null);a.equal(part.progress(n,chapter),'8 / 11');
 c.s={part1309:{read:['p1-library'],positions:{'p1-lesson':8,'p1-tart':5}}};
 part.open('p1-lesson',true);click();
 a.equal(part.resumeExtra(n).line,5);a.match(scene.querySelector('p').textContent,/4切れ/);
 c.s={part1309:{read:['p1-library','p1-lesson'],positions:{}}};
 part.open('p1-lesson',true);
 finishExtra('p1-lesson',2,'消えたいちごタルト事件');
 a.equal(part.resumeExtra(n).id,'p1-tart');a.equal(part.resumeExtra(n).line,0);
 a.equal(c.s.part1309.read.length,2);
 // Reread every group, including the three consecutive ballroom stories.
 const completed=n.completed;
 n.completed=episodes.map(e=>e.id);
 const extras=part.rows.filter(r=>r.extra);
 c.s={part1309:{read:extras.map(r=>r.id),positions:{}}};
 const snapshot=JSON.stringify(c.s);
 const indexHtml=read('index.html');
 for(const file of ['dev707.js','dev763.js','renew507.js','ruby419.js','dev1107.js','ui775.css','ui1107.css']){
  const pos=indexHtml.indexOf('engine/'+file);
  a(pos>=0&&pos<indexHtml.indexOf('engine/part1309.js'),file);
 }
 a.match(read('engine/ui775.css'),/dialog-frame775\.webp/);
 a(!read('engine/part1309.css').includes('.part1309>img'));
 for(const {id} of extras){
  const story=part.stories[id],ask=story.ask??5;
  for(const i of [0,Math.floor(story.lines.length/2),ask,story.lines.length]){
   c.s={storyAutoVoice611:false,part1309:{next1380:true,nest1375:true,lesson1370:true,read:extras.map(r=>r.id).filter(k=>k!==id),positions:{[id]:i}}};
   const before=draws;
   part.open(id);
   a.equal(draws,before+1,id);
   checkStoryUI(i===ask);
   if(i!==ask)a.equal(scene.querySelector('p').textContent,story.lines[i>ask?i-1:i][1],id);
  }
 }
 c.s=JSON.parse(snapshot);
 console.log('PASS 20 openings, midpoints, quiz resumes and final lines');
 let visited=0;
 for(const base of episodes){
  const group=part.group(base.id);
  if(!group.length)continue;
  next=null;
  const path=route(base.id,n,true);
  a.equal(path.title,group[0].title);path.run();
  for(const row of group){
   a.deepEqual(scene.querySelector('nav').children.map(b=>b.textContent),['⌂ トップへ','‹ もくじ']);
   a.equal(scene.querySelector('h2').children.at(-1),'第'+row.number+'話　'+row.title);
   const ask=part.stories[row.id].ask??5;
   for(let j=0;j<ask;j++){
    checkStoryUI();a.equal(buttons()[0].disabled===true,j===0);
    click();
   }
   checkStoryUI(true);
   const quiz=buttons().slice(ask?1:0),before=draws;
   for(const answer of quiz){answer.onclick();if(draws!==before)break}
   a.notEqual(draws,before);
   for(let j=ask+1;j<=part.stories[row.id].lines.length;j++){
    checkStoryUI();
    if(row.id==='p1-next'&&j>=17){
     a.match(scene.style.backgroundImage,/ribbon-room/);
     a.equal(scene.html.includes('ch-mother-letter.png'),[17,19,21,23].includes(j));
    }
    if(row.id==='p1-letter')a.equal(scene.html.includes('ch-eclipse-regret.png'),j===5||j===7);
    click();
   }
   visited++;
  }
  a.equal(next,part.rows[group.at(-1).number].id);
 }
 console.log('PASS shared story UI and quiz controls across '+visited+' extra episodes');
 a.equal(visited,20);a.equal(JSON.stringify(c.s),snapshot);
 n.completed=completed;
 c.s=previous;c.window=oldWindow;
}
console.log('PASS plan, voices, retry, restore, profile, old saves and order');

n.completed.push('c2e1','c2e2','c2e3','c2e4');
const music=[]; c.HMMusic={start:k=>music.push(k),trial1304:()=>true};
for(const [id,answer] of [['p1-dress',1],['p1-steps',2],['p1-dance',0]]){
 a.equal(part.pending('c2e5',n).id,id);
 part.open(id);
 const ask=part.stories[id].ask;
 for(let i=0;i<ask;i++)click();
 if(id==='p1-dance'){
  a.match(scene.querySelector('p').textContent,/柱.*8歩.*5歩/);
  buttons()[1].onclick();a.match(scene.querySelector('[role=status]').textContent,/5歩/);
 }
 buttons()[ask?answer+1:answer].onclick();
 for(let i=ask+1;i<=part.stories[id].lines.length;i++){
  const speaker=part.stories[id].lines[i-1][0];
  if(id==='p1-dress'&&i===15)a.match(scene.querySelector('p').textContent,/リボンへ/);
  if(id==='p1-dress'&&i===15)a.match(scene.querySelector('p').textContent,/欠席の連絡/);
  if(id==='p1-dress'&&i===17)a.match(scene.querySelector('p').textContent,/ピンクの光.*受け継いだ/);
  if(speaker==='ミント')a.match(scene.html,/ch-ball-guest/);
  if(speaker==='クリスタル女王')a.match(scene.html,/ch-queen/);
  click();
 }
 a(c.s.part1309.read.includes(id));
}
a.equal(next,'c2e5');a(!part.pending('c2e5',n));a(music.includes('ethnic19')&&music.includes('piano21'));
console.log('PASS ballroom sequence, quizzes, music and return');

n.completed.push('c2e5','c3e1','c3e2','c3e3','c3e4');
for(const [id,answer] of [['p1-quarrel',1],['p1-nest',2]]){
 a.equal(part.pending('c3e5',n).id,id);
 part.open(id);
 const ask=part.stories[id].ask;
 for(let i=0;i<ask;i++)click();
 const prompt=scene.querySelector('p').textContent;
 if(id==='p1-nest')a.match(prompt,/ふたり.*一つずつ.*6枚/);
 buttons()[1].onclick();a(scene.querySelector('[role=status]').textContent);
 part.open(id);a.equal(scene.querySelector('p').textContent,prompt);buttons()[answer+1].onclick();
 for(let i=ask+1;i<=part.stories[id].lines.length;i++){
  if(id==='p1-nest'){
   if(i===9)a.match(scene.html,/ch-mint-bakery/);
   if(i===10){
    part.open(id);
    a.match(scene.style.backgroundImage,/bg-watermill/);
    a.match(scene.html,/casual-sleepy/);
    a.match(scene.querySelector('p').textContent,/目覚まし三つ/);
   }
   if(i===17)a.match(scene.style.backgroundImage,/classroom778/);
   if(i===14)a.match(scene.querySelector('p').textContent,/お母さんが何度も描いて/);
   if(i===16)a.match(scene.querySelector('p').textContent,/友だちができた/);
   if(i===17)a.match(scene.querySelector('p').textContent,/転入したフレア/);
  }
  click();
 }
 a(c.s.part1309.read.includes(id));
}
a.equal(next,'c3e5');
c.s={hmStoryResume971:{id:'c4e1',line:3}};
a(!part.pending('c3e5',n));
part.open('p1-quarrel');
for(let i=0;i<7;i++)click();
buttons()[2].onclick();click();
a.equal(next,'menu');a.equal(c.s.hmStoryResume971.line,3);
console.log('PASS forest quizzes, resume and later chapter protection');

n.completed.push('c3e5');c.s={};
const ch=num=>episodes.filter(e=>e.id.startsWith('c'+num+'e'));
a.equal(part.progress(n,ch(3)),'5 / 7');a.equal(part.progress(n,ch(4)),'0 / 8');
const items=[],first={getAttribute:()=>"hmStart('c4e1')",before:b=>items.push(b)};
part.decorate({querySelectorAll:()=>[first]},n);
a(first.disabled);a.equal(items.length,1);a.equal(items[0].textContent,'ひみつのお泊まり会');
for(const [id,base,answer] of [['p1-sleep','c4e1',1],['p1-chair','c4e5',2],['p1-dawn','c4e5',0]]){
 a.equal(part.pending(base,n).id,id);part.open(id);
 const ask=part.stories[id].ask;
 for(let i=0;i<ask;i++)click();
 const prompt=scene.querySelector('p').textContent;
 if(id==='p1-chair')a.match(prompt,/5人.*ネージュ.*一つ.*ひざ/);
 buttons()[1+(answer+1)%3].onclick();a(scene.querySelector('[role=status]').textContent);
 part.open(id);a.equal(scene.querySelector('p').textContent,prompt);buttons()[answer+1].onclick();
 for(let i=ask+1;i<=part.stories[id].lines.length;i++)click();
 a.equal(next,base);a(c.s.part1309.read.includes(id));
 if(id==='p1-sleep')n.completed.push('c4e1','c4e2','c4e3','c4e4');
}
a.equal(part.progress(n,ch(4)),'7 / 8');
a(!part.pending('c4e5',n));
console.log('PASS chapter four entry, portraits, quizzes, resume and order');

n.completed.push('c4e5','c5e1','c5e2','c5e3');
for(const [id,base,answer] of [['p1-echo','c5e4',2],['p1-watch','c5e5',0]]){
 a.equal(part.pending(base,n).id,id);part.open(id);
 if(id==='p1-watch')a(!scene.html.includes('<img'));
 for(let i=0;i<5;i++)click();
 buttons()[1+(answer+1)%3].onclick();a(scene.querySelector('[role=status]').textContent);
 const question=scene.querySelector('p').textContent;
 a.match(question,id==='p1-echo'?/ステラ.*一度.*2秒.*こだま.*3秒/:/船長の子.*そで/);
 part.open(id);a.equal(scene.querySelector('p').textContent,question);buttons()[answer+1].onclick();
 if(id==='p1-watch'){
  a(scene.html.includes('ch-selenite-mask'));
  click();a.match(scene.querySelector('aside').textContent,/玄関の明かり/);
  buttons()[0].onclick();
 }
 click();click();
 if(id==='p1-echo'){
  a.match(scene.html,/防波堤の歌い手.*ch-viola-nocturne/);
  buttons()[0].onclick();a(!scene.html.includes('ch-viola'));click();
 }
 if(id==='p1-watch'){
  a.match(scene.querySelector('aside').textContent,/絵.*騎士/);
  a.match(scene.querySelector('p').textContent,/水車の町/);
  click();a.match(scene.querySelector('p').textContent,/ミント.*帰って/);
  part.open(id);a.match(scene.querySelector('p').textContent,/ミント/);
  click();click();a.match(scene.querySelector('p').textContent,/隣にいて/);
  click();a.match(scene.querySelector('p').textContent,/ここにいる/);
  click();a.match(scene.querySelector('aside').textContent,/黒い花びら/);
 }
 fail=true;click();a.equal(c.s.part1309.positions[id],part.stories[id].lines.length);
 fail=false;part.open(id);click();a.equal(next,base);
 const before=JSON.stringify(c.s);part.open(id);
 for(let i=0;i<5;i++)click();
 buttons()[answer+1].onclick();for(let i=6;i<=part.stories[id].lines.length;i++)click();
 a.equal(next,'menu');a.equal(JSON.stringify(c.s),before);
 if(id==='p1-echo')n.completed.push('c5e4');
}
a.equal(part.progress(n,ch(5)),'6 / 7');
console.log('PASS port narration, quiz, failed save recovery and replay');

// The mission precedes the lighthouse investigation. Keep the singer unnamed.
const missionFile=read('engine/dev1241.js');
const missions=vm.runInNewContext(missionFile.slice(missionFile.indexOf('const specs='),missionFile.indexOf('const gardenBefore'))+';specs');
a.match(missions.c4e5.ending,/船の 場所.*途中.*ノア/);
a.match(missions.c5e1.intro,/お父さん.*岩.*海図/);
a.match(missions.c5e1.ending,/両端.*お城/);
a.match(missions.c5e2.ending,/岩.*まだ 見えない/);
a.match(missions.c5e4.ending,/最後の 船.*帆/);
a.match(missions.c5e5.steps.join(''),/星形.*ネージュ.*ロゼリア.*三つ.*二つ.*塔/);
a.match(missions.c6e3.steps[3],/今度は 三つ.*さん！.*とげを 抜いた/);
a.match(missions.c5e5.intro,/二度目.*騎士/);
const port=missions.c5e3;
a.equal(port.steps.length,5);a.equal(port.steps[4],port.finish);
a(!JSON.stringify(port).includes('ヴィオラ'));a.match(port.ending,/灯台/);
a.match(part.stories['p1-echo'].lines.at(-1)[1],/防波堤/);

a.match(missions.c5e5.ending,/騎士が ふり返った/);
const gate=missions.c6e1;
a.equal(gate.steps.length,5);a.equal(gate.steps[4],gate.finish);
a.match(gate.steps[1],/リボン.*左/);a.match(gate.steps[2],/セレナイト.*右/);
a.match(gate.ending,/同時に 門を くぐった/);

a.match(missions.c2e5.intro,/靴.*騎士/);
a.match(missions.c2e5.ending,/今夜.*朝.*巣/);
a.match(missions.c3e1.intro,/止まっている.*歌.*時計/);
a.match(missions.c3e2.ending,/根元.*水/);
a.match(missions.c3e4.ending,/別の ひな/);
a.match(missions.c3e4.ending,/枝に、深い ひび/);
a.match(missions.c3e5.intro,/ミティ.*花びら.*青い 道/);
a.match(missions.c3e5.ending,/リボンと フレア.*月の 門.*小屋/);
a.match(missions.c4e1.intro,/外では 朝.*夜.*月の かけら/);
a.match(missions.c4e1.ending,/道.*同じ 方/);
a.match(missions.c4e2.ending,/風.*花.*鈴の 音とは ちがう/);
a.match(missions.c4e3.intro,/鈴.*泣き声/);
a.match(missions.c4e4.intro,/ネージュ.*約束/);
a.match(missions.c4e4.ending,/まだ 星の 空/);
a.equal(missions.c4e4.steps[4],missions.c4e4.finish);
a.match(part.stories['p1-chair'].lines[0][1],/もうすぐ朝/);

a.match(missions.c1e1.intro,/クリスタリア王国.*見習い妖精/);
a.match(missions.c1e1.steps.join(''),/七つ.*ひび.*六つ/);
a.match(missions.c6e1.ending,/エクリプス.*母.*リボンから 手/);
a.match(missions.c7e1.intro,/妹.*封じ.*姉/);
a.match(missions.c7e1.ending,/百年前.*七つ目.*砕け/);
a.match(missions.c7e2.ending,/封じた 災い/);
a.match(missions.c7e3.ending,/影が ほどけた.*黒い 根が 抜け.*ひびを ふさいだ/);
a.match(missions.c7e4.intro,/新しい 七つ目の 石/);
a.match(missions.c7e5.ending,/姉が 三回.*三回の 返事.*妹が.*迎え.*招待状.*日付/);
a.match(missions.c7e4.intro,/砕けた.*もう一度 結晶/);
a.match(missions.c1e1.ending,/ハンカチ.*ふたり/);
a.match(missions.c1e2.intro,/池は からっぽ.*つぼみ/);
a.match(missions.c1e2.ending,/噴水.*図書室/);
a.match(missions.c1e3.intro,/アクア.*地図.*ふたり/);
a.match(missions.c1e3.steps.at(-1),/泉の 裏/);
a.match(missions.c1e3.ending,/二人で、水門/);
a.match(missions.c1e5.ending,/ランタン.*消えて/);
a.match(missions.c1e4.ending,/ノート/);
{
 const episodes=Array.from({length:10},(_,i)=>({id:'c'+(i<5?1:2)+'e'+(i%5+1),lines:[]}));
 const ctx=vm.createContext({HMCore:{episodes},window:{}});
 const html=read('index.html');
 let prev=-1;
 for(const file of ['story403','flare-awakening1277','story-continuity1288']){
  const path='engine/'+file+'.js';
  const pos=html.indexOf(path);a.ok(pos>prev,path);prev=pos;
  vm.runInContext(read(path),ctx,{filename:path});
 }
 const [square,garden,song,windowScene]=episodes.slice(5).map(e=>e.lines.map(x=>x[1]).join(''));
 a.match(square,/全員入れた.*わたし、フレア/);
 a.match(missions.c2e1.ending,/ランタン.*階段.*庭/);
 a.doesNotMatch(garden,/わたしはフレア/);
 a.match(garden,/指先.*お庭.*力を貸して/);
 a.match(missions.c2e2.intro,/庭.*指先/);
 a.match(song,/外に 出られた.*泉で拾った.*同じ人.*女王さま/);
 a.match(missions.c2e3.intro,/女王さま.*泉と ランタン/);
 a.match(part.stories['p1-dress'].lines.map(l=>l[1]).join(''),/花びらです.*夜の城.*調べましょう/);
 a.match(missions.c3e1.ending,/巣が 落ちる.*楽譜/);
 a.match(windowScene,/どの窓.*フレア・プリズムチェンジ/);
 a.match(missions.c2e4.intro,/火の 精.*窓.*舞踏会/);
}
a.match(missions.c2e4.ending,/着替えてない/);
a.match(part.stories['p1-dress'].lines[0][1],/着替えて/);
a.match(missions.c6e2.ending,/窓.*港.*消えて/);
a.match(missions.c6e3.steps.join(''),/ロゼリア.*ネージュ.*ヴィオラ.*根を 支え.*とげを 抜いた/);
a.match(missions.c6e4.steps.join(''),/港の 塔.*階段.*消した 灯り.*一段ずつ/);
a.match(missions.c6e3.ending,/アクア.*根.*花びら/);
a.match(missions.c6e4.ending,/港.*船.*女王.*返事/);
a.match(missions.c6e5.ending,/クリスタル女王.*エクリプス/);
a.match(missions.c7e1.intro,/あの夜.*六つの 石.*地図/);
a.match(missions.c7e2.intro,/黒い バラ.*泉.*ランタン/);
a.match(missions.c7e3.ending,/エクリプス.*夜の 門.*虹.*光/);
a.match(missions.c7e4.ending,/窓.*ミティ.*ハンカチ.*楽譜.*セレナイト/);
a.match(missions.c7e4.steps.slice(0,4).join(''),/門を 開けられない.*たたいたら.*返事を する.*約束/);
a.match(missions.c7e5.steps.slice(0,4).join(''),/ハンカチ.*一つ目の 星.*二つ目の 星.*窓に 留めた/);
a.match(missions.c7e5.intro,/ハンカチ.*ふたつの 星.*お城/);

{
 const prev=c.s,completed=n.completed;
 n.completed=part.rows.filter(r=>!r.extra).map(r=>r.id);
 for(const [id,line,file] of [
  ['p1-bread',2,'mint-bakery'],['p1-bread',4,'mint-bakery'],['p1-bread',7,'mint-worried'],
  ['p1-lesson',3,'mira'],['p1-lesson',5,'mira-tease'],['p1-lesson',7,'mira-joy'],
  ['p1-nest',12,'mira-joy'],['p1-name',9,'mira-tease']
 ]){
  c.s={storyAutoVoice611:false,part1309:{lesson1370:true,read:[],positions:{[id]:line}}};
  part.open(id);
  a(scene.html.includes('ch-'+file+'.png'),id+' '+line);
 }
 c.s=prev;n.completed=completed;
}
{
 const prev=c.s,completed=n.completed;
 n.completed=part.rows.filter(r=>!r.extra).map(r=>r.id);
 for(const [id,line,file] of [['p1-school',2,'teacher-guide'],['p1-lesson',0,'teacher-guide'],['p1-nest',14,'teacher']]){
  c.s={storyAutoVoice611:false,part1309:{lesson1370:true,read:[],positions:{[id]:line}}};
  part.open(id);
  a(scene.html.includes('npc737-'+file+'.webp'));
 }
 a.match(part.stories['p1-school'].lines[2][1],/担任/);
 c.s=prev;n.completed=completed;
}
{
 const prev=c.s,completed=n.completed;
 n.completed=part.rows.filter(r=>!r.extra).map(r=>r.id);
 for(const [id,line,file] of [
  ['p1-school',0,'teacher-worried'],['p1-nest',16,'teacher-smile'],['p1-nest',18,'teacher-smile'],
  ['p1-dress',15,'mother-letter'],['p1-dress',17,'mother-letter'],['p1-watch',7,'mother-letter']
 ]){
  c.s={storyAutoVoice611:false,part1309:{read:[],positions:{[id]:line}}};
  part.open(id);a(scene.html.includes('ch-'+file+'.png'),id+' '+line);
 }
 click();a(!scene.html.includes('mother-letter'));
 c.s=prev;n.completed=completed;
}
// Final four stories: run real scene handlers, including old saves beyond each insertion.
{
 const map=vm.runInNewContext(read('engine/voice1107.js'),{window:{}});
 const keys=new Set();
 const extras=['p1-name','p1-letter','p1-reply','p1-next'];
 a.equal(Object.keys(part.stories).length,20);
 for(const [id,prev,target,correct] of [
  ['p1-name','c6e1','c6e2',1],['p1-letter','c6e4','c6e5',0],
  ['p1-reply','c7e1','c7e2',2],['p1-next','c7e4','c7e5',1]
 ]){
  n.completed=part.rows.filter(r=>!r.extra&&r.number<=part.rows.find(t=>t.id===prev).number).map(r=>r.id);
  c.s={storyAutoVoice611:true};next=null;
  c.hmSpeakLines1015=([line])=>{
   const key=JSON.stringify(line),v=voices[key];a(v,key);a.equal(map[key],v.file);
   const wav=fs.readFileSync(v.file);a.equal(wav.toString('ascii',0,4),'RIFF');
   a.equal(require('node:crypto').createHash('sha256').update(wav).digest('hex'),v.sha256);keys.add(key);
  };
  a.equal(part.pending(target,n).id,id);
  part.open(id);
  if(id==='p1-next'){
   a.match(scene.style.backgroundImage,/royal-garden/);
   a.match(scene.querySelector('p').textContent,/たまごサンド/);
   const fresh=c.s;
   c.s={storyAutoVoice611:false,part1309:{read:[],positions:{[id]:3}}};
   part.open(id);a.match(scene.querySelector('p').textContent,/ミティが持っている/);
   a.match(scene.style.backgroundImage,/bg-star-after/);
   c.s=fresh;part.open(id);
  }
  const ask=part.stories[id].ask;
  for(let i=0;i<ask;i++)click();
  buttons()[1+(correct+1)%3].onclick();a(scene.querySelector('[role=status]').textContent);
  c.s=JSON.parse(stored);part.open(id);buttons()[1+correct].onclick();
  for(let i=ask+1;i<part.stories[id].lines.length;i++)click();
  fail=true;click();a.equal(c.s.part1309.positions[id],part.stories[id].lines.length);a.equal(next,null);
  fail=false;click();a.equal(next,target);a(!part.pending(target,n));
  n.completed.push(target);c.s={};a(!part.pending(target,n));a(part.available(id,n));
  part.open(id);for(let i=0;i<ask;i++)click();buttons()[1+correct].onclick();
  for(let i=ask+1;i<=part.stories[id].lines.length;i++)click();a.equal(next,'menu');
 }
 a.equal(keys.size,52);
 const home=part.stories['p1-next'];
 a.match(home.lines[15][1],/虹の橋/);
 a.match(home.lines[16][1],/玄関の明かり/);
 a.match(home.lines[21][1],/ミント.*朝日/);
 a.match(home.lines[22][1],/町の絵/);
 const nameStory=part.stories['p1-name'];
 a.match(nameStory.opening,/光.*地図/);
 a.match(nameStory.lines[4][1],/港.*あのときはまだ/);
 a.match(nameStory.notes[12],/石段.*門/);
 a.match(nameStory.lines[12][1],/二人で、お昼/);
 const old=Object.keys(part.stories).filter(id=>!extras.includes(id));
 c.s={part1309:{read:old}};a.equal(part.progress(n),'51 / 55');
 a(extras.every(id=>part.available(id,n)));
 c.s.part1309.read.push(...extras);a.equal(part.progress(n),'55 / 55');
 console.log('PASS final four, voice mapping, save retry, optional catch-up and 55/55');
}

// Fresh starts show the incident. A resumed battle uses resume684, not this entry.
const ui35=read('engine/hm-adventure-ui.js');
vm.runInContext(ui35.slice(ui35.indexOf('function hmAdventureStart('),ui35.indexOf('function hmAdventureRender(')),c);
let runs35=[];
c.HMAdventure={available:()=>true,start:(_,id)=>({id,phase:'transform'})};
c.hmAdventureRender=()=>runs35.push(c.hmAdventureRun.run.id);
c.HMArt254.aquaCasual=['assets/ch-ribbon-casual.webp'];
c.s={storyAutoVoice611:false};
c.hmAdventureStart('pond');const old35=buttons().at(-1);
c.s={storyAutoVoice611:false};old35.onclick();a.deepEqual(runs35,[]);
for(const id of ['pond','lantern','tree']){
 const story=part.shadows[id];
 a(fs.existsSync('assets/'+story.bg+'.webp'));
 a.match(story.ending,/影|光|とげ/);
 c.hmAdventureStart(id);
 a.equal(scene.querySelector('p').textContent,story.lines[0][1]);
 click();buttons()[0].onclick();a.equal(scene.querySelector('p').textContent,story.lines[0][1]);
 let revealed=false;
 for(const [who,line] of story.lines){
  a.equal(scene.querySelector('strong').textContent,revealed&&who==='謎の女'?'ロゼリア':who==='リボン'?'ハートミネラルリボンちゃん':who);
  const casting=who==='謎の女'&&/もっときつく|あなた自身の手で|隣のランタン/.test(line);
  if(casting){
   click();a(!scene.html.includes('ch-roselia-cast.png'));
   buttons()[0].onclick();a.equal(scene.querySelector('p').textContent,line);
  }
  a.equal(scene.html.includes('assets/ch-roselia-cast.png'),casting);
  a.equal(scene.html.includes('assets/ch-roselia.png'),who==='謎の女'&&!casting);
  a.equal(scene.html.includes('ch-mint-scared.png'),who==='ミント');
  const stage=scene.html.match(/data-rose="([^"]+)"/)?.[1];
  a.equal(stage,who!=='謎の女'?undefined:revealed?'known':line.includes('ノクターンのロゼリア')?'reveal':id);
  if(stage==='reveal')a.match(scene.querySelector('aside').textContent,/木漏れ日/);
  if(line.includes('ノクターンのロゼリア'))revealed=true;
  a.equal(scene.querySelector('p').textContent,line);
  const forward=buttons().at(-1);forward.onclick();forward.onclick();
 }
 a.equal(runs35.at(-1),id);
}
c.hmAdventureStart('tree');
const reveal=part.shadows.tree.lines.findIndex(l=>l[1].includes('ノクターンのロゼリア'));
const namedLine=part.shadows.tree.lines.findIndex((l,i)=>i>reveal&&l[0]==='謎の女');
a(namedLine>reveal);
for(let i=0;i<namedLine;i++)click();
a.equal(scene.querySelector('strong').textContent,'ロゼリア');
for(let i=namedLine;i>reveal;i--)buttons()[0].onclick();
a.match(scene.html,/data-rose="reveal"/);
buttons()[0].onclick();buttons()[0].onclick();
a.match(scene.html,/data-rose="tree"/);
a.match(scene.querySelector('aside').textContent,/枝の陰/);
click();click();
a.equal(scene.querySelector('strong').textContent,'謎の女');
a.match(missions.c4e3.ending,/窓ぎわ.*黒い バラ.*ノクターンの ネージュ/);
click();
const abandoned35=buttons().at(-1);
scene.querySelector('nav').children.at(-1).onclick();
a.equal(next,'menu');abandoned35.onclick();
c.hmAdventureStart('tree');a.equal(scene.querySelector('p').textContent,part.shadows.tree.lines[0][1]);
scene.querySelector('nav').children.at(-1).onclick();
c.hmAdventureStart('dream');a.deepEqual(runs35,['pond','lantern','tree','dream']);
a.match(missions.c2e2.intro,/火の精に 教わった.*種火/);
const clips39=JSON.parse(read('docs/dev1339/voice.json'));
const clips40=JSON.parse(read('docs/dev1340/voice.json'));
const lines40=Object.values(part.shadows).flatMap(story=>story.lines);
a.equal(lines40.length,34);
const clips41=JSON.parse(read('docs/dev1341/voice.json'));
a.equal(lines40.filter(l=>clips41[JSON.stringify(l)]).length,2);
a(part.shadows.tree.lines.some(l=>l[1].includes('ノクターンのロゼリア')));
const cast40={'謎の女':23,'火の精':7,'水の精霊':15,'森の精霊':28};
for(const line of lines40){
 const key=JSON.stringify(line);
 const clip=voices[key]||JSON.parse(read('docs/dev1362/voice.json'))[key]||clips41[key]||clips40[key]||clips39[key];
 a(clip&&fs.existsSync(clip.file),key);
 if(line[0] in cast40)a.equal(clip.speakerId,cast40[line[0]]);
}
a.equal(lines40.filter(l=>clips40[JSON.stringify(l)]).length,15);
const forestDialogue=part.shadows.tree.lines.map(([,line])=>line).join('');
a.match(forestDialogue,/花時計.*太陽の光を届ける.*枯れ果てる.*針を縛る.*黒いバラに集まる/);
a.match(part.shadows.tree.ending,/握り返した/);
console.log('PASS spirit scenes, back, duplicate clicks and unrelated adventures');
