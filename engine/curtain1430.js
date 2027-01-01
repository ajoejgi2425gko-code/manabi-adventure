// Same story renderer and save path for both first read and replay.
const HMCurtain1430=(()=>{
 const cards=[["room749","ミティ","あの夜、窓をあけてくれてありがとう。ぼく、ほんとはこわかったんだ。"],
  ["friend-aqua","アクア","こんどは、あなたの好きな色を教えて。水の中に、うつしてみたいの。"],
  ["friend-flare","フレア","あの手紙、まだ持ってるよ。こんどは、遊ぼうって書くね！"],
  ["friend-flora","フローラ","小さな芽が出たの。いっしょに、どんな花が咲くか見に行こうよ。"],
  ["friend-luna","ルーナ","あなたの席、あけてあるよ。こんどは、となりにすわってね。"],
  ["friend-stella","ステラ","星をふたつ、見つけたよ。ほら、あの窓のすぐ上！"],
  ["room749","リボン","ここまでいっしょに来てくれて、ありがとう！　明日も、窓をあけて待ってるね。"]];
 const moments={
  c1e1:{2:'star',4:'heart',11:'heart',14:'star'},c1e3:{1:'water',3:'water',5:'water'},
  c1e4:{4:'water'},c2e4:{6:'fire'},c3e4:{6:'leaf'},c4e2:{5:'moon'},c5e2:{5:'star'},
  'p1-dress':{15:'letter',16:'letter',17:'letter',19:'heart'},
  'p1-quarrel':{5:'storm',6:'storm'},'p1-nest':{5:'letter',6:'letter',7:'heart',8:'fire'},
  'p1-watch':{9:'star'},c6e1:{0:'moon',1:'moon'},c7e1:{1:'moon',2:'letter',4:'star'},
  c7e3:{13:'heart'},c7e4:{0:'star',5:'sun',6:'moon',7:'heart'},
  'p1-next':{16:'letter',17:'heart',18:'heart',22:'sun'},c7e5:{1:'letter',3:'star',4:'star',5:'star',6:'heart',7:'star'}
 };
 const faces={'c1e1:3':'plead','p1-quarrel:6':'sad','p1-nest:6':'joy','p1-nest:7':'shy','p1-next:17':'smile','c7e5:4':'surprise','c7e5:6':'smile'};
 const ready=n=>HMCore.episodes.length===55&&HMCore.episodes.every(e=>n.completed.includes(e.id));
 function award(n){
  if(!ready(n))return false;
  if(s.finale1430===true)return true;
  return commitFields1399({hmDressOwned644:HMDress644.read([...HMDress644.read(s.hmDressOwned644),10]),finale1430:true});
 }
 function button(text,action){
  const b=document.createElement('button');b.type='button';b.textContent=text;b.onclick=action;return b;
 }
 function album(){
  if(!ready(hmState()))return;
  stopStoryVoice611();
  const owner=s,received=award(hmState()),box=document.createElement('section');
  box.className='post1430';
  app.replaceChildren(box);
  const valid=()=>owner===s&&box.isConnected;
  function show(i){
   if(!valid())return;
   stopStoryVoice611();
   const gift=i===cards.length;
   const [bg,who,text]=cards[i]||['room749','第一部　おしまい',''];
   box.style.backgroundImage='url("assets/cg-'+bg+'.webp")';
   box.innerHTML='<header><strong></strong></header><article><strong></strong><p></p><footer></footer></article>';
   const h=box.querySelector('header'),p=box.querySelector('p'),f=box.querySelector('footer');
   h.firstChild.textContent=gift?'✧ 55 / 55 ✧':'みんなからの おてがみ　'+(i+1)+' / '+cards.length;
   h.append(button('もくじ',()=>{if(valid()){stopStoryVoice611();hmChapters()}}));
   if(i)f.append(button('‹ もどる',()=>show(i-1)));
   if(gift){
    box.querySelector('article strong').textContent='だいいちぶ　おしまい';
    p.textContent=received?'ぜんぶ よめたね！　ふたつぼしの ドレスと、ほしの ハンカチかざりが つかえるよ。':'プレゼントを ほぞん できなかったよ。';
    const gifts=document.createElement('div');
    gifts.innerHTML='<img alt="ふたつぼしの ドレス" src="assets/exp1178/ribbon-star-smile.webp"><img alt="ほしの ハンカチかざり" src="assets/stitches1430.svg">';
    box.insertBefore(gifts,p.parentNode);
    f.append(button(received?'おへやへ ›':'もういちど',()=>{if(valid())received?playRoom():album()}));
   }else{
    box.querySelector('article strong').textContent='♡ '+who;
    storyText419(p,text);
    const listen=()=>{if(valid()&&p.isConnected&&s.voiceEnabled1107!==false)hmSpeakLines1015([[who,text]])};
    f.append(button('よみあげ',listen),button(i===cards.length-1?'プレゼント ›':'つぎへ ›',()=>show(i+1)));
    if(s.storyAutoVoice611!==false)listen();
   }
   f.lastChild.focus({preventScroll:true});
  }
  show(0);
 }
 function complete(p,n){
  if(!p||!ready(n))return;
  const actions=p.querySelector('.clearActions775');
  if(!actions)return;
  const next=button('',album);next.className='clearNext775';
  actions.prepend(next,document.createElement('small'));
  const ok=award(n);
  next.textContent='みんなの おてがみへ ›';
  next.onclick=()=>{if(p.isConnected)album()};
  const label=next.nextElementSibling;
  if(label?.tagName==='SMALL')label.textContent=ok?'ぜんぶ よめたね！':'プレゼントの ほぞんを やりなおすよ';
 }
 function shelf(side,n){
  if(side&&ready(n)&&!side.querySelector('.letters1430')){
   const b=button('✧ みんなの おてがみ',album);b.className='letters1430';side.append(b);
  }
 }
 let active=null,carry=null;
 function stop(){
  carry=null;if(!active)return;
  clearTimeout(active.timer);
  active.toggle.textContent='▶ AUTO';active.toggle.setAttribute('aria-pressed','false');active=null;
 }
 function ended(panel,who,text){
  const a=active;
  if(!a||panel!==a.panel||a.row[0]!==who||a.row[1]!==text)return;
  clearTimeout(a.timer);
  a.timer=setTimeout(()=>{
   if(a!==active)return;
   if(!a.valid()){stop();return}
   stop();carry={run:a.run,index:a.index+1,id:a.id};
   try{hmNext(1)}finally{carry=null}
  },a.pause);
 }
 // An illustration is a pause on the current line, never a new checkpoint.
 const lastArt=new WeakMap();
 function firstView(run,src){
  const before=lastArt.get(run);
  lastArt.set(run,src);
  return !!src&&src!==before;
 }
 function picture(ep,index,art){
  const special=art.querySelector('.hmAwakeningCG1286');
  if(special)return special.src;
  const file=typeof storyCG775==='function'&&storyCG775(ep,index);
  if(file&&file!=='cg-eclipse.webp'&&!art.querySelector('.success615'))return 'assets/'+file;
  return art.matches('.hmCG259,.cgScene749')?art.querySelector('img')?.getAttribute('src'):null;
 }
 function preview(panel,run,src,auto){
  const at=run.line;
  previewArt(panel,src,auto,()=>hmRun===run&&run.line===at,()=>{
   if(s.storyAutoVoice611!==false&&s.voiceEnabled1107!==false)readStory611();
  });
 }
 function previewArt(panel,src,auto,current,onResume){
  const owner=s,box=document.createElement('dialog'),image=document.createElement('img');
  const live=()=>box.isConnected&&s===owner&&panel===app.firstElementChild&&current();
  let timer;
  function finish(){
   const resume=live();
   clearTimeout(timer);
   if(box.open)box.close();
   box.remove();
   if(resume)onResume?.();
  }
  function schedule(){
   clearTimeout(timer);
   if(auto&&live()&&!document.hidden&&window.innerWidth>window.innerHeight&&image.naturalWidth)timer=setTimeout(finish,3200);
  }
  box.className='preview1432';
  box.setAttribute('aria-label','えを タップして おはなしへ');
  const tap=button('',finish);
  image.alt='おはなしを つづける';
  tap.append(image);box.append(tap);
  box.oncancel=e=>{e.preventDefault();finish()};
  const cancel=new AbortController(),options={signal:cancel.signal};
  box.onclose=()=>{clearTimeout(timer);cancel.abort()};
  document.addEventListener('visibilitychange',schedule,options);
  window.addEventListener('resize',schedule,options);
  const observer=new MutationObserver(()=>{
   if(!live()){clearTimeout(timer);cancel.abort();observer.disconnect()}
  });
  observer.observe(app,{childList:true,subtree:true});
  stopStoryVoice611();
  panel.append(box);
  image.onload=schedule;image.onerror=finish;
  image.src=src;
  if(typeof box.showModal==='function')box.showModal();else box.setAttribute('open','');
 }
 function stage(panel,run,ep){
  const i=run.line,row=ep.lines[i],id=ep.id;
  const again=carry?.run===run&&carry.index===i&&carry.id===id;
  stop();
  if(!panel||!row||ep.quiz?.at===i){lastArt.delete(run);return}
  const frame=panel.querySelector('.story285Frame'),art=frame?.querySelector('.hmScene,.hmCG259'),line=frame?.querySelector('.hmDialog>p');
  if(!line||!art)return;
  const dialog=line.parentElement;
  const tools=document.createElement('span');tools.className='storyTools1432';
  dialog.prepend(tools);
  const src=picture(ep,i,art);
  if(src)tools.viewPicture=()=>{if(panel.isConnected&&hmRun===run&&run.line===i)preview(panel,run,src,false)};
  if(firstView(run,src))preview(panel,run,src,again);
  const mood=moments[id]?.[i];
  const face=faces[id+':'+i],img=art.querySelector('img');
  if(img&&art.matches('.hmScene:not(.cgScene749)')){
   if(face&&row[0]==='リボン'&&/\/(?:ch-)?ribbon-casual/.test(img.src))img.src='assets/ribbon-casual-'+face+'.webp';
   if(id==='c6e1'&&i===1&&row[0]==='セレナイト'&&/selenite|knight/.test(img.src))img.src='assets/ch-selenite-unmasked.webp';
  }
  if(mood){
   const sparks=document.createElement('span');sparks.className='light1430 '+mood;sparks.setAttribute('aria-hidden','true');
   const mark=({heart:'♡',letter:'✉',water:'◌',moon:'☾',storm:'⋮',leaf:'❀',fire:'✦',sun:'☀'})[mood]||'✧';
   const knocks=id==='c7e4'&&(i===5||i===6);
   for(let j=0;j<(knocks?3:2);j++){
    const star=document.createElement('i');star.textContent=knocks?'✧':mark;star.style.animationDelay=(knocks?j*.42+.6:j*.24)+'s';sparks.append(star);
   }
   frame.append(sparks);
  }
  if(row[1].length>36)line.classList.add('long1430');
  if(i>=ep.lines.length-1||s.voiceEnabled1107===false||s.storyAutoVoice611===false||Number(s.voiceVolume1107)===0)return;
  const valid=()=>panel.isConnected&&app.firstElementChild===panel&&!(line.scrollHeight>line.clientHeight+2)&&hmRun===run&&s===run.owner&&run.line===i&&!document.hidden&&!frame.classList.contains('artOnly1107')&&!line.closest('[hidden]')&&window.innerWidth>window.innerHeight;
  if(line.scrollHeight>line.clientHeight+2)return;
  const toggle=button('▶ AUTO',()=>{
   if(active){stop();return}
   if(!valid())return;
   begin();readStory611();
  });
  function begin(){
   active={toggle,panel,run,index:i,id,row,valid,pause:mood?1350:row[1].includes('……')?950:580};
   toggle.textContent='Ⅱ AUTO';toggle.setAttribute('aria-pressed','true');
  }
  toggle.className='flow1430';toggle.setAttribute('aria-pressed','false');toggle.setAttribute('aria-label','おはなしを じどうで すすめる');tools.append(toggle);
  panel.addEventListener('click',e=>{if(toggle!==e.target&&!e.target.closest('.preview1432')&&active?.panel===panel)stop()},true);
  if(again)begin();
 }
 if(typeof document!=='undefined')document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
 return {firstView,picture,previewArt,stage,ended,complete,shelf,ready,award,cards,moments,stop};
})();
