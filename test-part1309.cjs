const fs=require('node:fs'),vm=require('node:vm'),a=require('node:assert/strict');
const read=p=>fs.readFileSync(p,'utf8');
let fail=false,stored,scene,next,draws=0;
class Node {
 constructor(){this.nodes={};this.classList={add:(...keys)=>keys.forEach(k=>this.classes.add(k)),remove:k=>this.classes.delete(k)};this.classes=new Set();this.children=[];this.style={setProperty(){}};this.isConnected=true}
 closest(){return this.host??=new Node()}
 prepend(...xs){this.children.unshift(...xs)}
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
  if(k==='.clearNext775')return this.children[0]?.children.at(-1)?.children.find(b=>b.className==='clearNext775');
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
for(const file of ['data/campaign','engine/hm-life','engine/hm-core'])vm.runInContext(read(file+'.js'),c);
const part=vm.runInContext(read('engine/part1309.js')+'\nHMPart1309',c);
const added=JSON.parse(read('docs/dev1331/voice.json'));
const voices={...JSON.parse(read('docs/dev1466/voice.json')),...JSON.parse(read("docs/dev1430/voice.json")),...JSON.parse(read("docs/dev1381/voice.json")),...JSON.parse(read("docs/dev1380/voice.json")),...JSON.parse(read("docs/dev1379/voice.json")),...JSON.parse(read("docs/dev1376/voice.json")),...JSON.parse(read("docs/dev1375/voice.json")),...JSON.parse(read("docs/dev1374/voice.json")),...JSON.parse(read("docs/dev1372/voice.json")),...JSON.parse(read("docs/dev1370/voice.json")),...JSON.parse(read("docs/dev1369/voice.json")),...JSON.parse(read("docs/dev1367/voice.json")),...JSON.parse(read("docs/dev1366/voice.json")),...JSON.parse(read("docs/dev1364/voice.json")),...JSON.parse(read('docs/dev1363/voice.json')),...JSON.parse(read('docs/dev1360/voice.json')),...added,...JSON.parse(read('docs/dev1333/voice.json')),...JSON.parse(read('docs/dev1313/voice.json')),...JSON.parse(read('docs/dev1312/voice.json')),...JSON.parse(read('docs/dev1311/voice.json')),...JSON.parse(read('docs/dev1309/voice.json')),...JSON.parse(read('docs/dev1310/voice.json'))};
const ids=read('docs/story-part1.md').split('\n').filter(l=>/^\| \d+ /.test(l)).map(l=>l.split('|')[3].trim());
a.deepEqual(Array.from(part.rows,r=>r.id),ids);
for(const [storyId,story] of Object.entries(part.stories)){
 a.equal(story.lines.length,({'p1-bread':16,'p1-dress':24,'p1-lesson':16,'p1-nest':26,'p1-watch':13,'p1-name':13,'p1-next':23}[storyId]??8));a(fs.existsSync('assets/'+story.bg+'.webp'));
 for(const line of story.lines)a(fs.existsSync(voices[JSON.stringify(line)].file));
}

// Load the same order-dependent content and route controllers as index.html.
const run=code=>vm.runInContext(code,c);
const core=run('HMCore'),book=core.episodes;
// Episode 2 ties the return route to the mill without changing the bread quiz.
{
 const bread=book[1],clips=JSON.parse(read('docs/dev1466/voice.json'));
 const player={window:{}};
 vm.runInNewContext(read('engine/voice1107.js'),player);
 a.equal(bread.id,'p1-bread');a.equal(bread.quiz.at,13);
 a.equal(Object.keys(clips).length,8);
 const parts=run('HMStoryRuby419.parts');
 for(const pair of bread.lines.slice(1,9)){
  const key=JSON.stringify(pair),clip=clips[key];
  a.equal(clip.speakerId,pair[0]==='ミティ'?43:8);
  a.equal(player.window.HMVoice1107[key],clip.file);
  a.equal(require('node:crypto').createHash('sha256').update(fs.readFileSync(clip.file)).digest('hex'),clip.sha256);
  a.equal(parts(pair[1]).map(([w,r])=>r||w).join('').replace(/\s/g,''),clip.reading);
 }
 a.match(bread.lines.map(l=>l[1]).join(''),/光の道.*人間界.*王国.*水車が回った.*花の精.*星の精.*魔法石/);
 a.match(bread.illustration(15).portrait,/ch-mint-worried/);
 for(const i of [1,3,5,7,11,14]){
  const img=bread.illustration(i).portrait;
  a.equal(img,bread.illustration(i,true).portrait);
  a.ok(fs.existsSync(img.match(/src="([^"]+)"/)[1]),img);
 }
}
a.equal(book.length,55);a.deepEqual(Array.from(book,e=>e.id),ids);
a.deepEqual(Array.from(run('HMData.chapters.flatMap(c=>c.episodes)'),e=>e.id),ids);
a.equal(book.filter(e=>e.quiz).length,20);
a.deepEqual(Array.from(book.filter(e=>!e.quiz),e=>e.missionIndex),Array.from({length:35},(_,i)=>i));
const main=read('engine/hm-ui.js'),quizUI=read('engine/ui298.js'),resume=read('engine/dev936.js');
function segment(src,from,to){const i=src.indexOf(from),j=src.indexOf(to,i+1);a(i>=0&&j>i,from);return src.slice(i,j)}
const ui=vm.createContext({s:{},hmRun:null,profileBlocked971:false,missionTick488(){},window:null,document:{createElement:()=>new Node(),getElementById:()=>null},
 hmWallet295:()=>({jewels:0}),hmIntroStep302(){},scrollTo(){},hmTitle293(){},hmChapters(){},hmJourney330(){},hmAdventureRender(){},hmAdventureFinish(){},hmAdventureHub(){},hmAdventureStart(id){gate=id},
 hmMityExpression271:c.hmMityExpression271,HMArt254:c.HMArt254,
 hmRibbonStoryKey(){},hmFlareStoryKey(){},hmFloraStoryKey(){},hmLunaStoryKey(){},hmStellaStoryKey(){},hmKnightSpeaker580(){},hmEclipseArt1378(){},hmNeigeArt1377(){},hmViolaArt1352(){},hmScene:()=>'<div class="hmScene"></div>',hmSpeakerKey636:x=>x,hmStoryName1350:(_,i,x)=>x,
 hmPage(title,html){if(page)page.isConnected=false;page=new Node();page.html=html;controls=new Node();status=null;
  controls.before=x=>status=x;page.nodes['.story285Controls']=controls;page.nodes['strong']=new Node()},
 save(){if(fail==='throw')throw Error('storage');if(fail)return false;stored=JSON.stringify(ui.s);return true},
 app:{querySelector(k){
  if(k==='.hmPanel')return page;
  if(k==='.storyClear775'&&page?.className==='hmPanel storyClear775')return page;
  if(!page)return null;
  if(k==='.story285 .hmDialog'&&page.html.includes('hmDialog'))return page;
  if(k.includes('hmFinish()')&&page.html.includes('hmFinish()'))return page;
  return null;
 }},copyRecord:structuredClone});
ui.window=ui;
let page,controls,status,gate;
const exec=code=>vm.runInContext(code,ui);
for(const f of ['data/campaign','data/adventures','engine/hm-life','engine/hm-adventure','engine/hm-core','engine/part1309'])exec(read(f+'.js'));
exec(segment(main,'function hmState()','function hmSave(')+main.split('\n').find(l=>l.startsWith('function hmSave(')));
exec(segment(main,'function hmStart(','function hmGarden('));
exec(segment(quizUI,'const render298=','function hmMissionKey298').split('function hmMissionAnswer298')[0]);
exec(quizUI.split('\n').find(l=>l.startsWith('const finish298=')));
exec(read('engine/ui341.js'));exec(read('engine/dev775.js'));exec(read('engine/dev856.js'));
exec(segment(resume,'/* dev972','/* dev973'));
exec(read('engine/dev1215.js'));
// Install the actual ruby renderer after the mock story renderer.
ui.document.createTextNode=text=>({textContent:text});
exec(read('engine/ruby332.js'));
exec(read('engine/ruby419.js'));
const rubyParts=exec('HMQuizRuby1392');
function verifyReading(el,text){
 const parts=rubyParts(text);
 a.equal(parts.map(x=>x[0]).join(''),text);
 a(!parts.some(([base,rt])=>!rt&&/[一-龯々]/u.test(base)),text);
 a.equal(el.children.map(n=>n.children?.[0].textContent??n.textContent).join(''),text);
 a.equal(el.children.map(n=>n.children?.[1].textContent??'').join(''),parts.map(x=>x[1]).join(''));
}
a.equal(rubyParts('3歩6歩何歩55分3杯1個6個').map(x=>x[1]).join(''),'さんぽろっぽなんぽごじゅうごふんさんばいいっころっこ');
const episodes=exec('HMCore.episodes'),adventures=exec('HMAdventureData');
ui.s={hmCampaign:{completed:[],garden:true,battle:true,life:{rescued:episodes.filter(e=>e.quest==='expedition').map(e=>e.id)},adventure:{cleared:[]}}};
for(const [i,ep] of episodes.entries()){
 const state=ui.hmState();
 a.equal(state.completed.length,i);
 if(i+1<55)a(!core.unlocked(state,ids[i+1]));
 a(core.unlocked(state,ep.id),ep.id);
 if(!ui.hmRun&&!gate)ui.hmStart(ep.id);
 if(gate){
  a.equal(gate,adventures.find(d=>d.unlock===ids[i-1]).id);
  ui.s.hmCampaign.adventure.cleared.push(gate);gate=null;ui.hmStart(ep.id);
 }
 a.equal(ui.hmRun.id,ep.id);a.equal(ui.s.hmStoryResume971.id,ep.id);
 if(ep.quiz){
  for(let k=0;k<ep.lines.length;k++){
   const art=ep.illustration(k,false),album=ep.illustration(k,true);
   a(!art.opening&&!album.opening);a.equal(art.background,album.background);a.equal(art.portrait,album.portrait);
   a(fs.existsSync(art.background.split('"')[1]),art.background);
  }
  a.equal(core.complete(state,ep.id,0),null);
  for(let j=0;j<ep.quiz.at;j++){
   ui.hmNext(1);
   if(ep.id==='p1-bread'&&j===4){
    ui.s=JSON.parse(stored);ui.hmRun=null;ui.hmStart(ep.id);a.equal(ui.hmRun.line,5);
    ui.hmNext(-1);a.equal(ui.hmRun.line,4);ui.hmNext(1);
   }
  }
  const wrong=controls.children[1+(ep.quiz.correct+1)%3],right=controls.children[1+ep.quiz.correct];
  wrong.onclick();a.equal(status.textContent,ep.quiz.hint);
  verifyReading(page.querySelector(':scope > p'),ep.lines[ep.quiz.at][1]);
  verifyReading(status,ep.quiz.hint);
  ep.quiz.options.forEach((text,index)=>{
   const b=controls.children[index+1];
   if(ep.id==='p1-gate'){a(b.classes.has('kanjiAnswer1392'));a.equal(b.children.length,0);a.equal(b.textContent,text)}
   else verifyReading(b,text);
  });
  ui.hmNext(1);a.equal(ui.hmRun.line,ep.quiz.at);
  ui.s=JSON.parse(stored);ui.hmRun=null;ui.hmStart(ep.id);a.equal(ui.hmRun.line,ep.quiz.at);
  right.onclick();a.equal(ui.hmRun.line,ep.quiz.at);
  const answer=controls.children[1+ep.quiz.correct];
  answer.onclick();answer.onclick();a.equal(ui.hmRun.line,ep.quiz.at+1);
  ui.hmNext(-1);a(!ui.hmRun.answered);controls.children[1+ep.quiz.correct].onclick();
  ui.s=JSON.parse(stored);ui.hmRun=null;ui.hmStart(ep.id);
  a.equal(ui.hmRun.line,ep.quiz.at+1);a(ui.hmRun.answered);
  while(ui.hmRun.line<ep.lines.length-1)ui.hmNext(1);
  a(!page.html.includes('<aside'));a(!page.html.includes('おもいでに'));
  ui.s.hmStoryResume971={id:ep.id,line:ep.lines.length,anchor1257:'end',answered:true,choice:0};
  ui.hmRun=null;ui.hmStart(ep.id);a.equal(ui.hmRun.line,ep.lines.length-1);
  const beforeFinish=JSON.stringify(ui.s);
  fail='throw';a.equal(ui.hmNext(1),false);a.equal(JSON.stringify(ui.s),beforeFinish);
  a.equal(ui.hmRun.id,ep.id);a(ui.hmRun.answered);
  fail=true;ui.hmNext(1);fail=false;
  a.equal(ui.hmState().completed.length,i);a.equal(ui.hmRun.id,ep.id);a.equal(ui.hmRun.line,ep.lines.length-1);
  ui.hmNext(1);a.equal(ui.hmRun,null,ep.id);
  a.equal(ui.s.hmStoryResume971,undefined);
  a.equal(page.className,'hmPanel storyClear775');
  const nextButton=page.querySelector('.clearNext775');
  a(nextButton,ep.id);nextButton.onclick();
  a(gate||ui.hmRun?.id===ids[i+1],ep.id);
  if(ep.id==='p1-bread')a.equal(ui.hmRun.id,'p1-gate');
 }else{
  // Dedicated five-question missions and transformations have their own tests.
  const finished=core.complete(ui.hmState(),ep.id,0);a(finished,ep.id);
  ui.s.hmCampaign=finished;ui.hmRun=null;delete ui.s.hmStoryResume971;
 }
 a.equal(ui.hmState().completed.length,i+1);
 a.equal(core.complete(ui.hmState(),ep.id,0,true).completed.length,i+1);
 a(!Object.hasOwn(ui.s,'part1309'));
}
a.equal(part.progress(ui.hmState()),'55 / 55');
a.equal(ui.hmState().adventure.cleared.length,5);
console.log('PASS 55-episode order, shared start, checkpoints, quiz retries, completion rollback and five adventure gates');
const buttons=()=>scene.querySelector('footer').children;
const click=()=>buttons().at(-1).onclick();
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
  a(!scene.html.includes('<aside'));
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
a(!scene.html.includes('<aside'));
click();click();
a.equal(scene.querySelector('strong').textContent,'謎の女');
const missionFile=read('engine/dev1241.js');
const missions=vm.runInNewContext(missionFile.slice(missionFile.indexOf('const specs='),missionFile.indexOf('const gardenBefore'))+';specs');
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
