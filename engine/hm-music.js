// Original music-box score. Soft harmonics, melody and accompaniment; no external audio.
const HMMusic={
 themes:{
  kingdom:[76,79,84,79,81,79,76,74,72,76,79,76,77,76,74,0,76,79,84,86,84,81,79,76,74,77,81,77,76,74,72,0],
  room:[72,76,79,76,74,77,81,77,76,79,84,79,77,76,74,0,72,76,79,81,79,76,74,72,74,77,81,79,76,74,72,0],
  story:[69,72,76,72,71,74,77,74,72,76,79,76,74,72,71,0,69,72,76,79,77,76,74,72,71,74,77,76,74,71,69,0],
  adventure:[72,76,79,84,83,79,81,77,79,84,86,84,81,79,77,0,76,79,84,88,86,84,81,79,77,81,84,83,79,76,72,0]},
 harmony:{kingdom:[[60,64,67],[57,60,64],[53,57,60],[55,59,62],[60,64,67],[57,60,64],[53,57,60],[55,59,62]],room:[[60,64,67],[55,59,62],[57,60,64],[53,57,60],[60,64,67],[57,60,64],[55,59,62],[60,64,67]],story:[[57,60,64],[55,59,62],[60,64,67],[52,55,59],[57,60,64],[53,57,60],[55,59,62],[57,60,64]],adventure:[[60,64,67],[55,59,62],[57,60,64],[53,57,60],[60,64,67],[57,60,64],[53,57,60],[55,59,62]]},
 ctx:null,timer:null,nodes:[],theme:null,step:0,bus1015:null,busContext1015:null,busLevel1015:null,
 level1015(){const v=typeof s!=='undefined'?s.musicLevel1015:null;return [35,65,100].includes(v)?v:65},
 syncGain1015(){if(!this.ctx)return null;if(this.busContext1015!==this.ctx||!this.bus1015){this.busContext1015=this.ctx;this.bus1015=this.ctx.createGain();this.bus1015.connect(this.ctx.destination);this.busLevel1015=null;}const speaking=this.duck1259(),v=this.level1015()/100*(speaking?.25:1);if(v!==this.busLevel1015){const g=this.bus1015.gain,t=this.ctx.currentTime;if(this.busLevel1015===null)g.setValueAtTime(v,t);else{g.cancelScheduledValues(t);g.setTargetAtTime(v,t,speaking ? .012 : .16)}this.busLevel1015=v;}return this.bus1015},
 enabled(){try{return localStorage.getItem('hm-music-enabled')==='1'}catch(e){return false}},
 stop(){if(this.timer!==null)clearInterval(this.timer);this.timer=null;for(const o of this.nodes){try{o.stop()}catch(e){}}this.nodes=[];this.theme=null},
 tone(note,time,amp,length,box=true){if(!note)return;const c=this.ctx;if(!c)return;const base=440*2**((note-69)/12),partials=box?[[1,1,length],[2,.22,length*.42],[3,.07,length*.24]]:[[1,1,length],[2,.10,length*.46]];
  for(const [mult,weight,tail] of partials){const o=c.createOscillator(),g=c.createGain(),end=time+Math.max(.09,tail);o.type='sine';o.frequency.value=base*mult;g.gain.setValueAtTime(.0001,time);g.gain.linearRampToValueAtTime(Math.max(.0002,amp*weight),time+.012);g.gain.exponentialRampToValueAtTime(.0001,end);o.connect(g);g.connect(this.syncGain1015());this.nodes.push(o);o.onended=()=>{this.nodes=this.nodes.filter(x=>x!==o);o.disconnect();g.disconnect()};o.start(time);o.stop(end+.015)}
 },
 schedule(theme,step,time){const seq=this.themes[theme],chords=this.harmony[theme];if(!seq||!chords)return;const i=step%seq.length,ch=chords[Math.floor(i/4)];this.tone(seq[i],time,.034,i%4===0?.65:.48);if(i%4===0){this.tone(ch[0]-12,time,.018,.95,false);this.tone(ch[1],time+.025,.009,.65,false)}else if(i%4===2){this.tone(ch[2],time,.011,.58,false)}},
 tick(){try{const c=this.ctx;if(!c||c.state==='suspended'||!this.theme)return;this.syncGain1015();this.schedule(this.theme,this.step++,c.currentTime+.025)}catch(e){this.stop()}},
 start(theme){if(!this.enabled()||!Object.hasOwn(this.themes,theme)||document.hidden){this.stop();return}if(this.theme===theme&&this.timer!==null)return;this.stop();try{const A=window.AudioContext||window.webkitAudioContext;if(!A)return;this.ctx=this.ctx||new A();if(this.ctx.state==='suspended')this.ctx.resume().catch(()=>{});this.theme=theme;this.step=0;this.tick();if(this.theme)this.timer=setInterval(()=>this.tick(),430)}catch(e){this.stop()}},
 toggle(){try{localStorage.setItem('hm-music-enabled',this.enabled()?'0':'1')}catch(e){}if(this.enabled())this.start('kingdom');else this.stop()},
 forPage(title){if(typeof hmRun!=='undefined'&&hmRun&&HMCore.episodes.some(e=>e.title===title))return 'story';if(/ぼうけん|魔法の ぼうけん/.test(title))return 'adventure';if(/おへや|宝物/.test(title))return 'room';return 'kingdom'}
};
const hmMusicPage=hmPage;hmPage=function(title,body){hmMusicPage(title,body);const cue=HMMusic.forPage(title);
 const pos=HMMusic.replayPosition1259||(typeof hmRun!=='undefined'&&hmRun&&HMCore.episodes.some(e=>e.id===hmRun.id&&e.title===title&&hmRun.line<e.lines.length)?hmRun:null);
 HMMusic.start(cue,pos);
 if(HMMusic.trial1304()){
  const tag=pos&&pos.id+':'+pos.line;
  if(tag!==HMMusic.lastEffect1304){
   HMMusic.stopEffect1304();
   if(cue==='orchestra10'&&['c1e2:2','c1e4:0','c2e1:0','c3e2:6','c6e3:3'].includes(tag))HMMusic.effect1304('31');
   if(cue==='prism')HMMusic.effect1304('25');
  }
  HMMusic.lastEffect1304=tag;
 }
};
const hmMusicHome=home;home=function(){HMMusic.stop();return hmMusicHome.apply(this,arguments)};
const hmMusicSettings=hmAudioSettings;hmAudioSettings=function(){hmMusicSettings();app.querySelector('.hmNav')?.insertAdjacentHTML('beforebegin',`<p>背景の 音楽：${HMMusic.enabled()?'オン':'オフ'}</p><button aria-pressed="${HMMusic.enabled()}" onclick="HMMusic.toggle();hmAudioSettings()">音楽を ${HMMusic.enabled()?'オフ':'オン'}にする</button>`)};
document.addEventListener('visibilitychange',()=>{if(document.hidden)HMMusic.stop()});window.addEventListener('pagehide',()=>HMMusic.stop());
// Stop on legacy screens; do not restart automatically after tab visibility changes.
if(typeof MutationObserver!=='undefined')new MutationObserver(()=>{if(!app.querySelector('.hmPanel'))HMMusic.stop()}).observe(app,{childList:true});

// dev1258: native looping media, with the existing speech and user gain bus.
(()=>{
 const M=HMMusic, legacyStart=M.start.bind(M), legacyStop=M.stop.bind(M);
 const files={prism:'inst_32_tokimeki_labyrinth',team:'inst_41_honeybaby_magicalgirl'};
 let trial=true,effect=null,teamSession=null;
 try{trial=localStorage.getItem('hm-score1304')!=='classic'}catch{}
 M.trial1304=()=>trial;
 M.toggle1304=()=>{
  trial=!trial;
  try{localStorage.setItem('hm-score1304',trial?'trial':'classic')}catch{}
  M.stop();
 };
 M.stopEffect1304=()=>{effect?.pause();effect=null};
 M.effect1304=id=>{
  if(!trial||document.hidden||typeof HMAudio==='undefined'||!HMAudio.enabled?.()||typeof Audio==='undefined')return;
  M.stopEffect1304();
  try{
   const sound=effect=new Audio('assets/bgm/maou_se_magical'+id+'.mp3');
   sound.volume=.16;
   Promise.resolve(sound.play()).catch(()=>{});
  }catch{}
 };
 M.team1304=count=>{
  if(!trial)return;
  const previous=M.theme,key=count===1?'prism':'team';
  M.start(key);
  const session=teamSession={};
  M.effect1304('10');
  return proceed=>{
   if(teamSession!==session)return;
   teamSession=null;
   M.stopEffect1304();
   if(M.theme===key){
    if(proceed&&previous)M.start(previous);
    else M.stop();
   }
  };
 };
 const levels={prism:-9,team:-8,orchestra10:-13,orchestra11:-10,orchestra12:-10,piano21:-15,piano12:-14,acoustic32:-10.1,cyber31:-10.4,ethnic19:-8.8,fantasy15:-8.7,piano19:-10.7,piano39:-16.6};
 // Seconds below -60 dBFS at the edges. Retain a safety margin on each side.
 const edges={prism:[13.1,6],team:[12.1,2],orchestra10:[.6,5],orchestra11:[.55,4],orchestra12:[.1,2],piano21:[.5,4],piano12:[.5,3],acoustic32:[.53,4.16],cyber31:[.52,2.06],ethnic19:[.52,3.29],fantasy15:[.52,2.05],piano19:[.52,.65],piano39:[.47,8.73]};
 const aliases={room:'acoustic32',kingdom:'acoustic32',adventure:'orchestra12',story:'acoustic32'};
 const routes={
  c1e2:[[3,'ethnic19'],[11,'cyber31']],
  c2e1:[[1,'ethnic19'],[7,'acoustic32']],
  c3e1:[[2,'ethnic19'],[6,'cyber31']],
  c4e1:[[4,'ethnic19'],[7,'piano39'],[10,'cyber31']],
  c5e5:[[8,'piano19'],[9,'ethnic19']],
  c6e1:[[0,'ethnic19'],[2,'piano39'],[9,'cyber31']],
  c7e3:[[0,'fantasy15'],[2,'ethnic19'],[5,'fantasy15']]
 };
 M.storyCue1258=(id,i)=>{
  // The invitation and reply precede the waltz. Count dialogue, not the inserted question.
  if(id==='p1-dance'){
   const ask=HMCore.episodes.find(e=>e.id===id)?.quiz?.at;
   if(i===ask)return 'acoustic32';
   const line=i>ask?i-1:i;
   return line<2?'ethnic19':trial?'piano21':'piano39';
  }
  if(trial){
   const line=typeof HMCore==='undefined'?null:HMCore.episodes.find(e=>e.id===id)?.lines?.[i];
   if(line?.[1]?.includes('プリズムチェンジ'))return 'prism';
   if((id==='c1e2'&&i===2)||(id==='c1e4'&&i<4)||(id==='c2e1'&&i===0)||(id==='c3e2'&&i>=6)||(id==='c6e3'&&i>=3))return 'orchestra10';
   if(id==='c7e3'&&i<2)return 'orchestra11';
   if((id==='c5e5'&&i>=11)||(id==='c6e1'&&i>=2&&i<7))return 'piano21';
   if(id==='c4e4'&&i<6||id==='c7e1'&&i<4)return 'piano12';
  }
  let cue=/^c7e[12]/.test(id)?'fantasy15':/^c[3456]e|e4$/.test(id)?'cyber31':'acoustic32';
  for(const [line,key] of routes[id]||[])if(i>=line)cue=key;
  return cue;
 };
 const page=M.forPage.bind(M);
 M.forPage=function(title){
  if(this.replay1258)return this.replay1258;
  if(title==='光を とどけよう'||title==='みんなの 光')return 'fantasy15';
  if(typeof hmAdventureRun!=='undefined'&&hmAdventureRun?.run&&HMAdventure.find(hmAdventureRun.run.id)?.title===title)return hmAdventureRun.run.phase==='cast'?'orchestra12':'cyber31';
  if(typeof hmRun!=='undefined'&&hmRun&&HMCore.episodes.some(e=>e.id===hmRun.id&&e.title===title))return this.storyCue1258(hmRun.id,hmRun.line);
  return page(title);
 };
 let current=null,outgoing=null,until=0;
 M.duck1259=()=>Date.now()<until||window.HMRecordedSpeaking1109?.()||window.speechSynthesis?.speaking||window.speechSynthesis?.pending;
 M.beforeVoice1259=function(){
  until=Date.now()+220;
  if(this.ctx)this.syncGain1015();
  if(current&&!current.gain)update(current);
  if(outgoing&&!outgoing.gain)update(outgoing);
 };
 function waiting(t){
  return Date.now()-t.began<4000&&(!t.ready||t.audio.currentTime<2.95);
 }
 function dispose(t){
  if(!t)return;
  t.audio.onerror=null;t.audio.pause();t.source?.disconnect();t.gain?.disconnect();
  t.audio.removeAttribute('src');t.audio.load();
 }
 M.stop=function(){
  teamSession=null;M.lastEffect1304=null;
  M.stopEffect1304();dispose(current);dispose(outgoing);current=outgoing=null;legacyStop();
 };
 function update(t){
  if(!t)return;
  const value=t.mix*10**((-24-levels[t.key])/20);
  if(t.gain)t.gain.gain.setTargetAtTime(value,M.ctx.currentTime,.025);
  else{
   const duck=M.duck1259();
   t.audio.volume=value*M.level1015()/100*(duck?.25:1);
  }
 }
 function tick(){
  if(!current)return;
  if(document.hidden||!M.enabled()){M.stop();return}
  if(current.after&&!waiting(current)){
   const {theme,pos}=current.after;
   current.after=null;M.start(theme,pos);return;
  }
  if(M.ctx)M.syncGain1015();
  if(current.ready){
   const {audio,key}=current;
   const [head,tail]=edges[key];
   if(!audio.seeking&&Number.isFinite(audio.duration)&&audio.duration>60&&audio.currentTime>=audio.duration-tail+.14){
    try{audio.currentTime=head-.10}catch{} // native loop remains available
   }
   current.mix=Math.min(1,current.mix+.08);
   if(outgoing){
    outgoing.mix=Math.max(0,outgoing.mix-.08);
    if(!outgoing.mix){dispose(outgoing);outgoing=null}
   }
  }
  update(current);update(outgoing);
 }
 M.start=function(theme,pos){
  if(!this.enabled()||document.hidden)return this.stop();
  const key=aliases[theme]||theme;
  if(teamSession&&current?.key!==key)teamSession=null;
  const fallback=()=>legacyStart(key==='fantasy15'||key==='cyber31'?'adventure':key==='acoustic32'?'room':'story');
  if(!Object.hasOwn(levels,key)||typeof Audio==='undefined')return fallback();
  if(current)current.after=null;
  if(current?.key===key&&!(key==='ethnic19'&&pos&&current.episode!==pos.id))return;
  if(current?.key==='ethnic19'&&pos&&current.episode===pos.id&&pos.line>current.line&&waiting(current)){
   current.after={theme,pos:{id:pos.id,line:pos.line}};
   return;
  }
  if(!current)legacyStop();
  if(current?.ready){dispose(outgoing);outgoing=current}
  else dispose(current);
  const item=current={key,audio:new Audio(),mix:0,ready:false,began:Date.now(),episode:pos?.id,line:pos?.line};
  this.theme=key;
  const failed=err=>{
   if(item!==current)return;
   if(item.after){const {theme,pos}=item.after;this.stop();this.start(theme,pos);return}
   this.stop();
   if(err?.name!=='NotAllowedError')fallback();
  };
  try{
   const audio=item.audio;
   const A=window.AudioContext||window.webkitAudioContext;
   if(A&&window.location?.protocol!=='file:'){
    this.ctx=this.ctx||new A();
    if(this.ctx.state==='suspended')this.ctx.resume().catch(()=>{});
    item.source=this.ctx.createMediaElementSource(audio);
    item.gain=this.ctx.createGain();item.gain.gain.value=0;
    item.source.connect(item.gain);item.gain.connect(this.syncGain1015());
   }else audio.volume=0;
   audio.addEventListener('loadedmetadata',()=>{
    if(item===current&&(files[key]||audio.currentTime<.1))try{audio.currentTime=edges[key][0]-.10}catch{}
   },{once:true});
   audio.loop=true;audio.onerror=failed;
   audio.src='assets/bgm/maou_'+(files[key]||'bgm_'+key)+'.mp3';
   if(this.timer===null)this.timer=setInterval(tick,50);
   Promise.resolve(audio.play()).then(()=>{if(item===current)item.ready=true},failed);
  }catch(error){failed(error)}
 };
})();
