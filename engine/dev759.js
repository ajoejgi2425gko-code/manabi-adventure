/* Album and dialogue presentation. Replay has its own read-only cursor, never a story mission. */
(()=>{
 const node=(tag,cls='',text='')=>Object.assign(document.createElement(tag),{className:cls,textContent:text});
 const btn=(label,fn,cls='')=>Object.assign(node('button',cls,label),{type:'button',onclick:fn});
 const image=(file,alt)=>Object.assign(node('img'),{src:'assets/'+file,alt,draggable:false});
 let owner=null,back=()=>hmChapters(),tab='all',page=0,pageSize=0,pageAnchor=0;
 const seen=()=>cgRead710(s.eventCG710);
 // These original illustrations depict costumes revealed later in the story.
 // Offer them after the awakening. Record a discovery only after the full image loads.
 const bonusAfter=new Map();
 for(const [chapter,files] of [
  ['c1e4',['cg-aqua749.webp','cg-aqua-transform1396.png']],
  ['c2e4',['cg-flare-transform1469.png','cg745-c2e1.webp','cg745-c2e2.webp','cg745-c2e3.webp','cg834-lantern.webp','cg807-lantern.webp']],
  ['c3e4',['cg-flora-transform1469.png','cg834-flora.webp','cg808-clock.webp','cg757-c3e3.webp']],
  ['c4e2',['cg-luna-transform1469.png','cg808-luna.webp']],
  ['c5e2',['cg-stella-transform1469.png','cg809-stella.webp']],
  ['c4e1',['cg757-c4e1.webp']],
  ['c5e1',['cg-chart1449.png']]
 ])for(const file of files)bonusAfter.set(file,chapter);
 const availableArt=(file,unlocked,completed,cleared=[])=>unlocked.includes(file)||
  (file==='cg-ribbon-heart1396.png'?cleared.includes('pond'):completed.includes(bonusAfter.get(file)));
 const viewableArt=(files,unlocked,{completed,adventure})=>files.filter(f=>availableArt(f,unlocked,completed,adventure?.cleared));
 const valid=()=>owner===s;
 function context(){if(valid()&&app.querySelector('.album759,.intro740,.replay759'))return;owner=s;tab='all';page=0;pageSize=0;pageAnchor=0;const selected=app.querySelector('[data-friend734][aria-pressed="true"]')?.dataset.friend734;const memory=app.querySelector('.memory1004')?.dataset.memoryFriend1005;const teaFriend=app.querySelector('.sceneTea714')?teaRun357?.friend:null;back=app.querySelector('.activity242.screen734')?()=>album242():teaFriend?()=>{hmFriendClub();app.querySelector(`[data-friend734="${teaFriend}"]`)?.click()}:memory?()=>friendshipBook510(memory):app.querySelector('.sceneHome714')?()=>home():app.querySelector('.friends734,.roster734')?()=>{hmFriendClub();if(selected)app.querySelector(`[data-friend734="${selected}"]`)?.click()}:app.querySelector('.life734')?()=>hmRoomMenu301():()=>hmChapters()}
 function exit(){stopStoryVoice611();if(valid())back();else home();owner=null}
 function frame(cls){hmPage('','');const p=app.querySelector('.hmPanel');p.className='hmPanel album759 '+cls;p.replaceChildren();return p}
 function card(title,art,action,locked=false){const b=btn('',action,'albumCard759');if(locked){b.disabled=true;b.append(node('span','secret759','♡'),node('span','cardLabel759','まだ ひみつ'));b.setAttribute('aria-label','まだ ひみつ');return b}b.setAttribute('aria-label',title);if(art)b.append(image(art,''));else b.append(node('span','secret759','📖'));b.append(node('span','cardLabel759',title));return b}
 const introFiles={arrival:'cg-arrival742.webp',school:'cg-school1449.png',shop:'cg-shop749.webp',room:'cg-room749.webp'};
 function episodeFiles(e){return [...new Set([...e.lines.map((_,i)=>storyCG775(e,i)),e.id==='c5e4'?'cg780-c5e4.webp':null].filter(Boolean))]}
 function gallery(){if(!valid())context();stopStoryVoice611();const unlocked=seen(),all=Object.keys(HMCG710),visible=new Set(viewableArt(all,unlocked,hmState())),p=frame('albumList759');const head=node('header','albumHead759');head.append(btn('‹ もどる',exit),node('h2','','おもいで アルバム'),node('span','albumCount759',`${visible.size} / ${all.length} まい`));p.append(head);const tabs=node('nav','albumTabs759');for(const [id,label] of [['all','えを みる'],['story','おはなしを よむ']]){const b=btn(label,()=>{tab=id;page=0;pageAnchor=0;gallery()});b.setAttribute('aria-pressed',String(tab===id));tabs.append(b)}p.append(tabs);
 const items=[];
 if(tab==='all'){
  for(const f of all){
   const available=visible.has(f);
   items.push(()=>card((available&&!unlocked.includes(f)?'おまけ · ':'')+HMCG710[f][0],available?f:null,()=>view(f),!available));
  }
 }else{
 const completed=hmState().completed;for(const [id,e] of Object.entries(HMIntro759.events)){if(s.events740?.[id])items.push(()=>card(e.title,unlocked.includes(introFiles[id])?introFiles[id]:null,()=>HMIntro759.replay(id,gallery)))}
 if(s.hmFirstMagic373||completed.includes('c1e1'))items.push(()=>card('はじめての へんしん',unlocked.includes('cg-transform743.webp')?'cg-transform743.webp':null,()=>replayMagic374()));
 for(const e of HMCore.episodes.filter(e=>completed.includes(e.id)))items.push(()=>card(e.title,episodeFiles(e).find(f=>unlocked.includes(f)),()=>replay(e,0)));
 }
 const size=matchMedia('(orientation:landscape) and (min-width:560px)').matches?3:6,max=Math.max(0,Math.ceil(items.length/size)-1);if(pageSize&&pageSize!==size)page=Math.floor(pageAnchor/size);pageSize=size;page=Math.max(0,Math.min(page,max));pageAnchor=Math.min(pageAnchor,Math.max(0,items.length-1));const grid=node('div','albumGrid759');grid.dataset.pageSize=String(size);for(const make of items.slice(page*size,(page+1)*size))grid.append(make());if(!items.length)grid.append(node('p','albumEmpty759','おはなしを すすむと、ここで また よめるよ。'));p.append(grid);const foot=node('footer','albumFoot759'),prev=btn('‹ まえ',()=>{page--;pageAnchor=page*size;gallery()}),next=btn('つぎ ›',()=>{page++;pageAnchor=page*size;gallery()});prev.disabled=page===0;next.disabled=page===max;foot.append(prev,node('span','',`${page+1} / ${max+1}`),next);p.append(foot)}
 function view(file){if(!valid())context();const unlocked=seen(),list=viewableArt(Object.keys(HMCG710),unlocked,hmState()),i=list.indexOf(file);if(i<0)return;const p=frame('albumView759 albumView860'),im=image(file,HMCG710[file][0]);im.className='albumFull759';im.dataset.cg=file;
 const head=node('header','albumHead759 albumViewHead860');head.append(btn('‹ もどる',()=>{if(tab==='all'){const size=matchMedia('(orientation:landscape) and (min-width:560px)').matches?3:6;pageAnchor=Object.keys(HMCG710).indexOf(file);page=Math.floor(pageAnchor/size);pageSize=size;}gallery()}),node('h2','albumName860',HMCG710[file][0]),node('span','albumCount759',`${i+1} / ${list.length} まい`));p.append(head);
 const body=node('div','albumViewBody860'),picture=node('div','albumPicture860');picture.append(im);body.append(picture);
 for(const [d,txt,cls] of [[-1,'‹','albumPrev860'],[1,'›','albumNext860']]){const b=btn(txt,()=>view(list[i+d]),cls);b.disabled=!list[i+d];b.setAttribute('aria-label',d<0?'まえの え':'つぎの え');body.append(b)}p.append(body);
 if(!unlocked.includes(file))cgPresent959(im,picture,file,owner,()=>valid()&&p.isConnected);
 }
 const orientation860=matchMedia('(orientation:landscape) and (min-width:560px)');const refreshAlbum1249=()=>{if(valid()&&app.querySelector('.albumList759')&&pageSize!==(orientation860.matches?3:6))gallery()};
 if(typeof orientation860.addEventListener==='function')orientation860.addEventListener('change',refreshAlbum1249);
 else if(typeof orientation860.addListener==='function')orientation860.addListener(refreshAlbum1249);
 else window.addEventListener('resize',refreshAlbum1249);
 function replay(e,i){if(!valid()||!hmState().completed.includes(e.id))return;stopStoryVoice611();let p;
 HMMusic.replayPosition1259={id:e.id,line:i};HMMusic.replay1258=HMMusic.storyCue1258(e.id,i);
 try{p=frame('replay759')}finally{HMMusic.replay1258=null;HMMusic.replayPosition1259=null}
 function advanceReplay(){
  const current=()=>valid()&&p.isConnected;
  const next=()=>replay(e,i+1);
  if(window.HMTeam1301)return window.HMTeam1301.story(e,i,current,next);
  return next();
 }
 const graded=e.quiz?.at===i&&typeof HMGrade1434!=='undefined'&&HMGrade1434.inline(e,s.grade);
 const line=graded?[e.lines[i][0],graded.text+'　こたえは「'+graded.answer+'」。'+graded.why]:e.quiz?.at===i?[e.lines[i][0],e.lines[i][1]+'　答えは「'+e.quiz.options[e.quiz.correct]+'」']:e.lines[i],f=storyCG775(e,i);
 const name=line[0],text=line[1],cast=name==='アクア'?(e.id==='c1e4'?'aquaMagic':'aqua'):name==='フレア'?hmFlareStoryKey(text):name==='フローラ'?hmFloraStoryKey(text):name==='ルーナ'?hmLunaStoryKey(text):name==='ステラ'?hmStellaStoryKey(text):name==='ミティ'?hmMityExpression271(text):hmSpeakerKey636(name)==='リボン'?hmRibbonStoryKey(text,e.id,i):hmKnightSpeaker580(name)?[hmKnightListening581(text),hmKnightPortrait949(e.id,i,name,text)]:name==='ノア'?'noah':name==='クリスタル女王'?'queen':name==='ネージュ'?hmNeigeArt1377(e.id,text):name==='ヴィオラ'?hmViolaArt1352(e.id,text):name==='エクリプス'?hmEclipseArt1378(text):'';const stage=node('div','replayArt759');const visual=e.illustration?.(i,true);
 stage.innerHTML=visual?'<div class="hmScene">'+visual.portrait+'</div>':hmScene(e.scene,cast,{episode:e,index:i});
 if(visual)stage.querySelector('.hmScene').style.backgroundImage=visual.background;
 const scene=stage.querySelector('.hmScene');
 if(e.id==='c1e4'&&typeof HMStory1241!=='undefined')scene?.style.setProperty('background-image','url("'+HMStory1241.pondBackground(e.lines,i)+'")','important');
 window.HMAwakeningArt1286?.attach?.(scene,e,i);
 if(e.id==='c1e2')scene?.style.setProperty('background-image','url(assets/bg-garden-before1241.webp)','important');p.append(stage);if(f&&Object.hasOwn(HMCG710,f)){const im=image(f,HMCG710[f][0]);cgPresent959(im,stage,f,owner,valid)}
 p.append(btn('‹ もどる',gallery,'albumBack759'));const d=node('section','dialog759 replayDialog759'),controls=node('div','dialogControls759'),prev=btn('まえへ',()=>replay(e,i-1));prev.disabled=i===0;controls.append(prev,btn('よみあげ',()=>{if(valid())speak(graded?HMGrade1434.voice(line[1]):line[1],line[0])}),btn(i===e.lines.length-1&&e.id!=='c5e4'?'おしまい':'つぎへ',()=>i===e.lines.length-1?(e.id==='c5e4'?branchReplay(e):gallery()):advanceReplay()));const speech=node('p','',line[1]);if(graded)d.gradeVoice1434=HMGrade1434.voice(line[1]);storyText419(speech,line[1],e.quiz?.at===i?HMQuizRuby1392:HMStoryRuby419.parts);d.append(node('strong','dialogName759',hmStoryName1350(e,i,line[0])),speech,controls);p.append(d);}
 function branchReplay(e){if(!valid()||!hmState().completed.includes(e.id))return;HMBranch780.show({e,owner,mode:'replay',choice:null,back:()=>replay(e,e.lines.length-1),next:gallery});}
 hmDiary=()=>{context();gallery()};cgAlbum710=hmDiary;cgView710=f=>{context();view(f)};
 function decorate(d){d.classList.add('dialog759');d.querySelector('strong')?.classList.add('dialogName759');d.querySelector('.story285Controls')?.classList.add('dialogControls759')}
 const render=hmRender;hmRender=function(...a){render(...a);const d=app.querySelector('.story707 .hmDialog');if(d)decorate(d)};
 const decorateIntro=()=>{const p=app.querySelector('.intro740');if(!p)return;const d=p.querySelector('.introDialog740');if(d)decorate(d)};
 new MutationObserver(decorateIntro).observe(app,{childList:true,subtree:true});
})();
