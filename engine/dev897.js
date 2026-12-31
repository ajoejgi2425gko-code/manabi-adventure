/* dev897: academy navigation and clock learning guidance. Existing handlers remain authoritative. */
(()=>{
 'use strict';
 const el=(tag,cls,text='')=>Object.assign(document.createElement(tag),{className:cls,textContent:text});
 const school=gradeMenu45;
 gradeMenu45=function(...args){
  const ret=school.apply(this,args),p=app.querySelector('.academy776'),controls=p?.querySelector('.academyControls718'),nav=controls?.querySelector('.academyTabs746'),body=controls?.querySelector('.academyBody746');
  if(!nav||!body||p.classList.contains('academy897'))return ret;
  p.classList.add('academy897');
  const grade=controls.querySelector('.grades711 [aria-pressed="true"]')?.textContent.trim()||'';
  const subject=controls.querySelector('.gradeTabs100 [aria-pressed="true"]')?.textContent.trim()||'';
  const heading=el('div','academyContext897');heading.append(el('span','academyContextLabel897','いまの まなび'),el('strong','', [grade,subject].filter(Boolean).join(' ・ ')));
  controls.prepend(heading);
  const labels={quick:'れんしゅう',units:'たんげん',games:'あそび',books:'きょうかしょ'};
  const guide={quick:'すきな れんしゅうを えらぼう。',units:'すきな もんだいを えらぼう。',games:'あそびながら まなんでみよう！',books:'きょうかしょの たんげんを えらぼう。'};
  const notice=el('p','academyGuide897');notice.setAttribute('role','status');nav.after(notice);
  const welcome=p.querySelector('.academyHero291 .welcome735');
  function refresh(){
   if(!p.isConnected)return;
   const k=nav.querySelector('[aria-pressed=true]')?.dataset.key||'quick';
   notice.textContent=guide[k]||guide.quick;
   const start=controls.hasAttribute('data-start1433');
   if(welcome){let name=welcome.querySelector('.dialogName759');if(!name)name=el('strong','dialogName759','レイディ先生');welcome.replaceChildren(name,document.createTextNode(start?'いちばん うえの ボタンで、きょうの がくしゅうを みよう！':'リボンちゃん、'+(guide[k]||guide.quick)))}
  }
  controls.querySelector('.back1433')?.addEventListener('click',refresh);
  // Preserve original tab, grade, settings and lesson handlers.
  for(const b of nav.querySelectorAll('button[data-key]')){
   b.textContent=labels[b.dataset.key]||b.textContent;
   b.addEventListener('click',refresh);
  }
  for(const b of body.querySelectorAll('[data-view746=quick] > button'))b.addEventListener('click',refresh);
  refresh();
  return ret;
 };
 const render=clockRender96;
 clockRender96=function(...args){
  const ret=render.apply(this,args),p=app.querySelector('.clock765'),z=clock96;
  if(!p||!z||z.i>=z.tasks.length)return ret;
  const teacher=p.querySelector('.clockTeacher762 .guideText762 p'),t=z.tasks[z.i],h=Math.floor(z.t/60)===Math.floor(t/60),m=z.t%60===t%60;
  // A short hand can be between numerals. Explain the hour component rather than saying its physical position is exact.
  if(teacher){
   if(z.ok)teacher.textContent=z.t%60===0?'ぴったり！ ながい はりが 12なら、ちょうどの じかんだよ。':'ぴったり！ みじかい はりも、ふんが すすむと すこしずつ うごくよ。';
   else if(z.hint)teacher.textContent=h?'「じ」は あっているよ。ながい はりを 5ふんずつ かぞえよう。':m?'「ふん」は あっているよ。みじかい はりが すぎた すうじを みよう。':'みじかい はりで「じ」、ながい はりで「ふん」を たしかめよう。';
  }
  const progress=p.querySelector('.clockTop761 progress');
  if(progress){progress.setAttribute('aria-label','できた もんだい');progress.value=z.i+(z.ok?1:0);progress.max=z.tasks.length;}
  const ctrl=p.querySelector('.clockControls96');
  if(ctrl){for(const b of ctrl.querySelectorAll('button')){
   const a=b.getAttribute('onclick')||'';
   const n=Number(a.match(/clockMove96\((-?\d+)\)/)?.[1]);if(![60,-60,5,-5].includes(n))continue;
   b.textContent=(Math.abs(n)===60?'1じかん':'5ふん')+' '+(n<0?'もどす':'すすむ');
  }}
  return ret;
 };
})();
