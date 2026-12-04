/* Shared practice scene: preserve the existing canvas/SVG nodes and event bindings. */
(()=>{
 let writingOrigin=null;
 const make=(tag,cls,text)=>Object.assign(document.createElement(tag),{className:cls,...(text?{textContent:text}:{})});
 function writing(kind){
  const p=app.querySelector(':scope > .panel:has(.traceWrap17),:scope > .panel:has(svg[aria-label])');
  if(!p||p.classList.contains('writing773'))return;
  const title=p.querySelector(':scope > h2'), visual=p.querySelector(':scope > .traceWrap17,:scope > svg');if(!title||!visual)return;
  const nav=p.querySelector(':scope > .writingNav682'), buddy=p.querySelector(':scope > .writingCompanion573');
  const header=make('div','writingHead773'),body=make('div','writingBody773'),left=make('div','writingCast773'),stage=make('div','writingStage773'),side=make('div','writingSide773'),actions=make('div','writingActions773'),extra=make('details','writingExtra773');
  if(nav)header.append(nav);else{const back=make('button','secondary','‹ もどる');back.onclick=()=>kind==='kana'?atelier18():kind==='number'?home():gradeMenu45('1','lang');header.append(back)}
  if(writingOrigin?.owner===s){
   const back=header.querySelector('button');if(back){back.removeAttribute('onclick');back.onclick=()=>leaveStudy630();back.textContent='‹ もどる'}
   for(const old of p.querySelectorAll('button[onclick="home()"],button[onclick="atelier18()"],button[onclick="gradeMenu45(\'1\')"]'))old.hidden=true;
  }
  header.append(title);const art=make('img','writingPortrait773');art.src=learningPortrait292(outfit240(),'ready');art.alt='リボン';left.append(art);
  if(buddy){buddy.querySelector('img')?.setAttribute('hidden','');left.append(buddy)}else{const msg=make('p','writingBubble773','ゆっくり かいてみよう！');left.append(msg)}
  stage.append(visual);extra.append(make('summary','','もじ・おてほん・せつめい'));
  const notes=make('div','writingNotes773');
  for(const e of [...p.children]){
   if(e.matches('.grid,.wholeControls683,#hint123,#wholeStatus683,[aria-live],#writingExample192,.writingMode682'))actions.append(e);
   else if(e.matches('p')&&!e.textContent.includes('自動採点')&&!e.textContent.includes('判定は')&&!e.textContent.includes('教科書')&&!e.textContent.includes('認識AI'))notes.append(e);
   else extra.append(e);
  }
  side.append(notes,actions,extra);body.append(left,stage,side);p.append(header,body);p.classList.add('writing773','writing-'+kind+'773');
 }
 const wrap=(f,after)=>function(...a){const r=f.apply(this,a);after();return r};
 const practice=(f,kind)=>function(...a){if(!app.querySelector('.writing773'))writingOrigin=app.querySelector('.academy291,.academy718,.academy776')?{owner:s}:null;const r=f.apply(this,a);writing(kind);return r};
 writingOpen59=practice(writingOpen59,'kanji');
 traceOpen122=practice(traceOpen122,'stroke');
 strokeRender113=practice(strokeRender113,'guide');
 kataRender126=practice(kataRender126,'kata');
 kanaTrace19=practice(kanaTrace19,'kana');
 traceOpen17=practice(traceOpen17,'number');
 // Upper-grade and language activities already decorated by dev691; connect to same existing layout.
 const apply=(kind,selector)=>HMStudyLayout763.layout(kind,selector);
 libraryRender55=wrap(libraryRender55,()=>apply('library','.libraryShelf55,h3'));
 columnRender58=wrap(columnRender58,()=>apply('column','.column58'));
 castleRender56=wrap(castleRender56,()=>apply('castle','.castleGrid56'));
 potionRender110=wrap(potionRender110,()=>apply('potion','svg'));
 shopRender53=wrap(shopRender53,()=>apply('money','.shopShelf53'));
 shopKanaRender130=wrap(shopKanaRender130,()=>apply('kana','div[role="img"],h2[style]'));
 readRender136=wrap(readRender136,()=>apply('reading','.panel'));
 seqRender137=wrap(seqRender137,()=>apply('sequence','.panel'));
 partRender138=wrap(partRender138,()=>apply('particle','.panel,h3'));
 sentRender139=wrap(sentRender139,()=>apply('sentence','.panel,h3'));
 feelRender140=wrap(feelRender140,()=>apply('feeling','.panel'));
})();
