/* dev1222: unified school activity presentation; original question and reward logic retained. */
(()=>{
 const back=()=>leaveStudy630(), home=()=>leaveStudy630(true);
 const specs={readMenu136:['ものがたり たんけん','magic-library',back],geoMenu65:['日本旅行','magic-library',back],geoRegion65:['都道府県','magic-library',()=>geoMenu65()],geoRender65:['日本旅行クイズ','magic-library',()=>geoMenu65()],mapRender66:['タイル地図の旅','magic-library',()=>geoMenu65()],dialogMenu73:['英会話','english781',back],dialogRender73:['英会話','english781',()=>dialogMenu73()],englishMenu70:['英語旅行','english781',back],englishPreview70:['英単語','english781',()=>englishMenu70()],englishRender70:['英語クイズ','english781',()=>englishMenu70()],plantRender67:['アサガオ観察','royal-garden',back],labRender68:['発芽の実験','royal-garden',back],bugRender69:['昆虫観察','royal-garden',back]};
 function decorate(key){
  if(app.querySelector('.schoolScene1222'))return;
  const [label,bg,returnFn]=specs[key];let panel=app.querySelector(':scope > section.panel');
  if(!panel&&key==='readMenu136'&&app.querySelector('button[onclick^="readStart136("]')){panel=document.createElement('section');panel.className='panel';panel.append(...app.childNodes);app.append(panel)}
  if(!panel)return;
  const oldHeading=panel.querySelector(':scope > h2');if(!oldHeading)return;
  const frame=document.createElement('section');frame.className='schoolScene1222';frame.dataset.activity=key;frame.style.setProperty('--schoolBg1222',`url("assets/${bg}.webp")`);
  const head=document.createElement('header');head.className='schoolHead1222';const make=(text,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=text;b.onclick=fn;return b};const title=document.createElement('span');title.textContent=label;head.append(make('⌂ トップへ',home),make('‹ もどる',returnFn),title);
  const body=document.createElement('div');body.className='schoolBody1222';const art=document.createElement('aside');art.className='schoolArt1222';const img=document.createElement('img');img.src='assets/npc737-teacher-guide.webp';img.alt='レイディ先生';art.append(img);
  // Remove superseded navigation only; retain quiz controls, feedback, audio and progress.
  for(const b of panel.querySelectorAll('button[onclick="adventureMenu57()"],button[onclick="subjectOpen71(4)"],button[data-school787],button[onclick="leaveStudy630()"],button[onclick="leaveStudy630(true)"]'))b.remove();
  for(const n of panel.querySelectorAll('.studyNav630'))if(!n.querySelector('button'))n.remove();
  if(key==='readMenu136')for(const b of panel.querySelectorAll('button[onclick^="gradeMenu45("]'))b.remove();
  panel.classList.remove('travel781','travelQuiz781');panel.classList.add('schoolControls1222');
  const teacher=panel.querySelector('.englishTeacher787 img');if(teacher)teacher.remove();
  const map=panel.querySelector('.map66');if(map){const scroll=document.createElement('div');scroll.className='schoolMap1222';map.before(scroll);scroll.append(map)}
  panel.before(frame);body.append(art,panel);frame.append(head,body);
 }
 const wrap=(fn,key)=>function(...a){const r=fn.apply(this,a);decorate(key);return r};
 readMenu136=wrap(readMenu136,'readMenu136');geoMenu65=wrap(geoMenu65,'geoMenu65');geoRegion65=wrap(geoRegion65,'geoRegion65');geoRender65=wrap(geoRender65,'geoRender65');mapRender66=wrap(mapRender66,'mapRender66');dialogMenu73=wrap(dialogMenu73,'dialogMenu73');dialogRender73=wrap(dialogRender73,'dialogRender73');englishMenu70=wrap(englishMenu70,'englishMenu70');englishPreview70=wrap(englishPreview70,'englishPreview70');englishRender70=wrap(englishRender70,'englishRender70');plantRender67=wrap(plantRender67,'plantRender67');labRender68=wrap(labRender68,'labRender68');bugRender69=wrap(bugRender69,'bugRender69');
})();

/* dev1225: show textual evidence after a correct answer; keep reading state and rewards unchanged. */
(()=>{
 const read=readRender136, sequence=seqRender137;
 const clues=[
 ['あさ、にわで','あかい はな','くまさんに あげました'],
 ['あめが ふってきました','あおい かさ','ほんやへ いきました'],
 ['りんごを ふたつ','ふたつ もっていました','りすさんに ひとつ あげて、いっしょに たべました']
 ];
 function shortName(panel){
  for(const e of panel.querySelectorAll('.handsVisual763,.handsHeader763')){
   const walker=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);let n;
   while((n=walker.nextNode()))if(n.nodeValue.includes('ハートミネラルリボンちゃん'))n.nodeValue=n.nodeValue.replace(/ハートミネラルリボンちゃん/g,'リボンちゃん');
  }
 }
 readRender136=function(...args){
  const ret=read.apply(this,args),panel=app.querySelector('.hands-reading763');if(!panel)return ret;
  shortName(panel);
  const z=read136,clue=clues[z.story]?.[z.i],body=panel.querySelector('.handsVisual763');
  if(!z.done||!clue||!body)return ret;
  const walker=document.createTreeWalker(body,NodeFilter.SHOW_TEXT);let n;
  while((n=walker.nextNode())){const i=n.nodeValue.indexOf(clue);if(i<0)continue;const end=n.splitText(i),tail=end.splitText(clue.length),mark=document.createElement('mark');mark.className='readingEvidence1225';end.before(mark);mark.append(end);break;}
  return ret;
 };
 seqRender137=function(...args){
  const ret=sequence.apply(this,args),panel=app.querySelector('.hands-sequence763'),z=seq137;
  if(!panel)return ret;shortName(panel);
  if(z.done)return ret;
  const undo=panel.querySelector('button[onclick="seqUndo137()"]');if(!undo)return ret;
  const reset=document.createElement('button');reset.type='button';reset.className='secondary sequenceReset1225';reset.textContent='ぜんぶ もどす';reset.disabled=!z.picked.length;
  reset.onclick=()=>{if(!reset.isConnected||seq137!==z||z.done)return;z.picked=[];z.hint=false;seqRender137()};undo.after(reset);
  if(z.hint){const wrong=z.picked.findIndex((v,i)=>v!==i);if(wrong>=0){const note=document.createElement('p');note.className='sequenceRetry1225';note.setAttribute('role','status');note.textContent=`${wrong+1}ばんめの できごとから、おはなしと くらべてみよう。`;undo.parentElement.before(note)}}
  return ret;
 };
})();

/* dev1225: the walk outfit is shown throughout the standing portion of Aqua's outing.
 * The new expression is limited to the page where she discovers the blocked spring.
 * Existing casual story, other friends, CGs, rewards and checkpoints stay unchanged. */
(()=>{
 const render=hmFriendStoryRender,normal='assets/art703-3099-01.webp',surprise='assets/exp1178/aqua-walk-surprise.webp';
 hmFriendStoryRender=function(...args){
  const result=render.apply(this,args),r=hmFriendRun;
  if(!r||r.owner!==s||r.f!=='aqua'||r.choice!==null||friendLook552('aqua')!=='art703-3099-01.webp'||Object.keys(friendJewels553('aqua')).length)return result;
  const imgs=app.querySelectorAll('.outing924 .hmScene > img');if(imgs.length!==2)return result;
  const img=imgs[1],previous=img.getAttribute('src');
  const desired=r.step913===2?surprise:normal;
  const fallback=()=>{if(!img.isConnected||hmFriendRun!==r||r.owner!==s){img.removeEventListener('error',fallback);return}
   const failed=img.getAttribute('src');if(failed===surprise){delete img.dataset.aquaWalk1225;img.src=normal;return}
   img.removeEventListener('error',fallback);if(failed===normal&&previous&&previous!==normal){delete img.dataset.aquaWalk1225;img.src=previous;}
  };
  img.addEventListener('error',fallback);img.src=desired;if(desired===surprise)img.dataset.aquaWalk1225='surprise';return result;
 };
})();
