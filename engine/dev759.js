/* Album and dialogue presentation. Replay has its own read-only cursor, never a story mission. */
(()=>{
 const node=(tag,cls='',text='')=>Object.assign(document.createElement(tag),{className:cls,textContent:text});
 const btn=(label,fn,cls='')=>Object.assign(node('button',cls,label),{type:'button',onclick:fn});
 const image=(file,alt)=>Object.assign(node('img'),{src:'assets/'+file,alt,draggable:false});
 let owner=null,back=()=>hmChapters(),tab='all',page=0,pageSize=0;
 const seen=()=>cgRead710(s.eventCG710);
 const valid=()=>owner===s;
 function context(){if(valid()&&app.querySelector('.album759,.intro740,.replay759'))return;owner=s;tab='all';page=0;pageSize=0;back=app.querySelector('.sceneHome714')?()=>home():app.querySelector('.friends734,.roster734')?()=>hmFriendClub():app.querySelector('.life734')?()=>hmRoomMenu301():()=>hmChapters()}
 function exit(){stopStoryVoice611();if(valid())back();else home();owner=null}
 function frame(cls){hmPage('','');const p=app.querySelector('.hmPanel');p.className='hmPanel album759 '+cls;p.replaceChildren();return p}
 function card(title,art,action,locked=false){const b=btn('',action,'albumCard759');if(locked){b.disabled=true;b.append(node('span','secret759','♡'),node('span','cardLabel759','まだ ひみつ'));b.setAttribute('aria-label','まだ ひみつ');return b}b.setAttribute('aria-label',title);if(art)b.append(image(art,''));else b.append(node('span','secret759','📖'));b.append(node('span','cardLabel759',title));return b}
 const introFiles={arrival:'cg-arrival742.webp',school:'cg-school749.webp',shop:'cg-shop749.webp',room:'cg-room749.webp'};
 function episodeFiles(e){return [...new Set([...e.lines.map((_,i)=>storyCG775(e,i)),e.id==='c5e4'?'cg780-c5e4.webp':null].filter(Boolean))]}
 function gallery(){if(!valid())context();stopStoryVoice611();const unlocked=seen(),all=Object.keys(HMCG710),p=frame('albumList759');const head=node('header','albumHead759');head.append(btn('‹ もどる',exit),node('h2','','おもいで アルバム'),node('span','albumCount759',`${unlocked.length} / ${all.length} まい`));p.append(head);const tabs=node('nav','albumTabs759');for(const [id,label] of [['all','えを みる'],['story','おはなしを よむ']]){const b=btn(label,()=>{tab=id;page=0;gallery()});b.setAttribute('aria-pressed',String(tab===id));tabs.append(b)}p.append(tabs);
 const items=[];
 if(tab==='all'){for(const f of all)items.push(()=>card(HMCG710[f][0],unlocked.includes(f)?f:null,()=>view(f),!unlocked.includes(f)))}else{
 const completed=hmState().completed;for(const [id,e] of Object.entries(HMIntro759.events)){if(s.events740?.[id])items.push(()=>card(e.title,unlocked.includes(introFiles[id])?introFiles[id]:null,()=>HMIntro759.replay(id,gallery)))}
 if(s.hmFirstMagic373||completed.includes('c1e1'))items.push(()=>card('はじめての へんしん',unlocked.includes('cg-transform743.webp')?'cg-transform743.webp':null,()=>replayMagic374()));
 for(const e of HMCore.episodes.filter(e=>completed.includes(e.id)))items.push(()=>card(e.title,episodeFiles(e).find(f=>unlocked.includes(f)),()=>replay(e,0)));
 }
 const size=matchMedia('(orientation:landscape) and (min-width:560px)').matches?3:6,max=Math.max(0,Math.ceil(items.length/size)-1);if(pageSize&&pageSize!==size)page=Math.floor(page*pageSize/size);pageSize=size;page=Math.min(page,max);const grid=node('div','albumGrid759');grid.dataset.pageSize=String(size);for(const make of items.slice(page*size,(page+1)*size))grid.append(make());if(!items.length)grid.append(node('p','albumEmpty759','おはなしを すすむと、ここで また よめるよ。'));p.append(grid);const foot=node('footer','albumFoot759'),prev=btn('‹ まえ',()=>{page--;gallery()}),next=btn('つぎ ›',()=>{page++;gallery()});prev.disabled=page===0;next.disabled=page===max;foot.append(prev,node('span','',`${page+1} / ${max+1}`),next);p.append(foot)}
 function view(file){if(!valid())context();const list=Object.keys(HMCG710).filter(f=>seen().includes(f)),i=list.indexOf(file);if(i<0)return;const p=frame('albumView759 albumView860'),im=image(file,HMCG710[file][0]);im.className='albumFull759';im.dataset.cg=file;
 const head=node('header','albumHead759 albumViewHead860');head.append(btn('‹ もどる',gallery),node('h2','albumName860',HMCG710[file][0]),node('span','albumCount759',`${i+1} / ${list.length} まい`));p.append(head);
 const body=node('div','albumViewBody860'),picture=node('div','albumPicture860');picture.append(im);body.append(picture);
 for(const [d,txt,cls] of [[-1,'‹','albumPrev860'],[1,'›','albumNext860']]){const b=btn(txt,()=>view(list[i+d]),cls);b.disabled=!list[i+d];b.setAttribute('aria-label',d<0?'まえの え':'つぎの え');body.append(b)}p.append(body); }
 const orientation860=matchMedia('(orientation:landscape) and (min-width:560px)');orientation860.addEventListener('change',()=>{if(valid()&&app.querySelector('.albumList759'))gallery()});
 function replay(e,i){if(!valid()||!hmState().completed.includes(e.id))return;stopStoryVoice611();const p=frame('replay759'),line=e.lines[i],f=storyCG775(e,i);
 const name=line[0],text=line[1],cast=name==='アクア'?(e.id==='c1e4'?'aquaMagic':'aqua'):name==='フレア'?hmFlareStoryKey(text):name==='フローラ'?hmFloraStoryKey(text):name==='ルーナ'?hmLunaStoryKey(text):name==='ステラ'?hmStellaStoryKey(text):name==='ミティ'?hmMityExpression271(text):hmSpeakerKey636(name)==='リボン'?hmRibbonStoryKey(text,e.id,i):hmKnightSpeaker580(name)?[hmKnightListening581(text),'selenite']:name==='ノア'?'noah':name==='クリスタル女王'?'queen':name==='ネージュ'?'neige':name==='ヴィオラ'?'viola':name==='エクリプス'?'eclipse':'';const stage=node('div','replayArt759');stage.innerHTML=hmScene(e.scene,cast);p.append(stage);if(f&&Object.hasOwn(HMCG710,f)){const im=image(f,HMCG710[f][0]);const reveal=()=>{if(!valid()||!stage.isConnected||!im.naturalWidth)return;stage.replaceChildren(im);cgUnlock710(f,owner)};im.addEventListener('load',reveal,{once:true});if(im.complete)queueMicrotask(reveal)}
 p.append(btn('‹ もどる',gallery,'albumBack759'));const d=node('section','dialog759 replayDialog759'),controls=node('div','dialogControls759'),prev=btn('まえへ',()=>replay(e,i-1));prev.disabled=i===0;controls.append(prev,btn('よみあげ',()=>{if(valid())speak(line[1])}),btn(i===e.lines.length-1&&e.id!=='c5e4'?'おしまい':'つぎへ',()=>i===e.lines.length-1?(e.id==='c5e4'?branchReplay(e):gallery()):replay(e,i+1)));d.append(node('strong','dialogName759',line[0]),node('p','',line[1]),controls);p.append(d);}
 function branchReplay(e){if(!valid()||!hmState().completed.includes(e.id))return;HMBranch780.show({e,owner,mode:'replay',choice:null,back:()=>replay(e,e.lines.length-1),next:gallery});}
 hmDiary=()=>{context();gallery()};cgAlbum710=hmDiary;cgView710=f=>{context();view(f)};
 function decorate(d){d.classList.add('dialog759');d.querySelector('strong')?.classList.add('dialogName759');d.querySelector('.story285Controls')?.classList.add('dialogControls759')}
 const render=hmRender;hmRender=function(...a){render(...a);const d=app.querySelector('.story707 .hmDialog');if(d)decorate(d)};
 const decorateIntro=()=>{const p=app.querySelector('.intro740');if(!p)return;const d=p.querySelector('.introDialog740');if(d)decorate(d)};
 new MutationObserver(decorateIntro).observe(app,{childList:true,subtree:true});
})();
