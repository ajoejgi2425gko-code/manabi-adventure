/* Shared practice scene: preserve the existing canvas/SVG nodes and event bindings. */
(()=>{
 let writingOrigin=null;
 const make=(tag,cls,text)=>Object.assign(document.createElement(tag),{className:cls,...(text?{textContent:text}:{})});
 function writing(kind){
  const p=app.querySelector(':scope > .panel:has(.traceWrap17),:scope > .panel:has(svg[aria-label])');
  if(!p||p.classList.contains('writing773'))return;
  const title=p.querySelector(':scope > h2'), visual=p.querySelector(':scope > .traceWrap17,:scope > svg');if(!title||!visual)return;
  let nav=p.querySelector(':scope > .writingNav682'); const buddy=p.querySelector(':scope > .writingCompanion573');
  const header=make('div','writingHead773'),body=make('div','writingBody773'),left=make('div','writingCast773'),stage=make('div','writingStage773'),side=make('div','writingSide773'),actions=make('div','writingActions773'),extra=make('details','writingExtra773');
  // dev835: every writing activity has the same visible top/back pair.
  if(!nav){nav=make('div','writingNav682');const back=make('button','secondary','‹ もどる');back.onclick=()=>kind==='kana'?atelier18():kind==='number'?home():gradeMenu45('1','lang');nav.append(back)}
  const back=nav.querySelector('button');if(back){back.textContent='‹ もどる';if(writingOrigin?.owner===s){back.removeAttribute('onclick');back.onclick=()=>leaveStudy630()}}
  let top=[...nav.querySelectorAll('button')].find(b=>b!==back&&/ホーム|トップ/.test(b.textContent));
  if(!top)top=make('button','secondary');top.type='button';top.textContent='⌂ トップへ';top.removeAttribute('onclick');top.onclick=()=>leaveStudy630(true);nav.prepend(top);header.append(nav);
  if(writingOrigin?.owner===s){for(const old of p.querySelectorAll('button[onclick="home()"],button[onclick="atelier18()"],button[onclick="gradeMenu45(\'1\')"]'))old.hidden=true;}
  header.append(title);
  // Teacher hint toggling must not re-render the writing canvas or clear strokes.
  const portraits=make('div','writingPortraits835'),art=make('img','writingPortrait773'),teacher=make('img','writingTeacher835');
  art.src=learningPortrait292(outfit240(),'ready');art.alt='リボン';teacher.src='assets/npc737-teacher-guide.webp';teacher.alt='レイディ先生';portraits.append(art,teacher);left.append(portraits);
  if(buddy){buddy.querySelector('img')?.setAttribute('hidden','');left.append(buddy)}else{left.append(make('p','writingBubble773','ゆっくり かいてみよう！'))}
  const guide=make('section','writingGuide835'),label=make('strong','','レイディ先生'),hint=make('p','writingHint835'),toggle=make('button','secondary','ヒントを きく');
  const hints={kanji:'おてほんの 線を よく みよう。一本ずつ 書いて、形を くらべてね。',stroke:'ピンクの まるから、見本の 線に そって ゆっくり なぞろう。',guide:'ピンクの まるから 線が どちらへ すすむか みてね。',kata:'ピンクの まるから、線の すすむ むきを みてね。',kana:'うすい もじの 線に そって、ゆっくり かいてみよう。',number:'うすい せんを みながら、ゆっくり すうじを かこう。'};
  hint.textContent=hints[kind];hint.hidden=true;hint.id='writingHint835';toggle.type='button';toggle.setAttribute('aria-controls',hint.id);toggle.setAttribute('aria-expanded','false');toggle.onclick=()=>{hint.hidden=!hint.hidden;toggle.setAttribute('aria-expanded',String(!hint.hidden));toggle.textContent=hint.hidden?'ヒントを きく':'ヒントを とじる'};guide.append(label,toggle,hint);left.append(guide);
  // The old companion updated a hidden portrait. Update the actual visible one instead.
  const trace=visual.querySelector('#trace122');if(trace){const show=mode=>{if(art.isConnected)art.src=learningPortrait292(outfit240(),mode)};trace.addEventListener('pointerdown',()=>show('ready'));trace.addEventListener('pointerup',()=>show(trace.dataset.tracePassed==='true'?'success':'retry'));p.querySelector('#clear122')?.addEventListener('click',()=>show('ready'));}
  // Whole-character practice communicates only explicit feedback; ungraded grades stay neutral.
  const whole=p.querySelector('#wholeStatus683');if(whole){const sync=()=>{if(art.isConnected)art.src=learningPortrait292(outfit240(),whole.dataset.writingMood||'ready')};const observer=new MutationObserver(sync);observer.observe(whole,{attributes:true,attributeFilter:['data-writing-mood']});}
  stage.append(visual);extra.append(make('summary','','もじ・おてほん・せつめい'));
  const notes=make('div','writingNotes773');
  for(const e of [...p.children]){
   if(e.matches('.grid,.wholeControls683,#hint123,#wholeStatus683,[aria-live],#writingExample192,.writingMode682,#writingPicker193,#writingRecall192,#writingLinks193,.tracePicker18,.kanaPick19,label,button[onclick^="hearWriting191"]'))actions.append(e);
   else if(e.matches('p')&&!e.textContent.includes('自動採点')&&!e.textContent.includes('判定は')&&!e.textContent.includes('教科書')&&!e.textContent.includes('認識AI'))notes.append(e);
   else extra.append(e);
  }
  // The drawing controls come before optional explanations and links.
  if(kind==='kanji'){
   const priority=['#writingPicker193','.wholeControls683','.grid:not(.wholeControls683)','#wholeStatus683'];
   for(const selector of priority.reverse()){const e=actions.querySelector(':scope > '+selector);if(e)actions.prepend(e)}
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
