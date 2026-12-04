/* dev787: scenic combat and school English navigation. Presentation only. */
(()=>{
 const render=hmAdventureRender;
 hmAdventureRender=function(...args){
  const ret=render.apply(this,args);
  const p=app.querySelector('.combat708'),scene=p?.querySelector('.battle338art>.hmScene');
  if(p&&scene){p.classList.add('battle787');p.style.setProperty('--battle787-bg',scene.style.backgroundImage);}
  const win=app.querySelector('.victory708'),frame=win?.querySelector('.quest286Frame'),controls=frame?.querySelector('.quest286Controls');
  if(win&&frame&&controls&&!win.classList.contains('victory787')){
   win.classList.add('victory787');
   const head=document.createElement('header');head.className='victoryHead787';
   for(const node of [win.querySelector(':scope > h2'),win.querySelector(':scope > .status299')])if(node)head.append(node);
   win.prepend(head);
   const celebration=win.querySelector(':scope > .celebrate607'),mission=win.querySelector(':scope > .storyMission382');
   if(mission)controls.prepend(mission);if(celebration)controls.prepend(celebration);
   const exit=controls.querySelector('button[onclick="hmAdventureHub()"]');if(exit)exit.textContent='ほかの ぼうけんへ';
  }
  return ret;
 };
 const answer=answer338;
 answer338=function(...args){
  const a=hmAdventureRun,wasCombat=!!app.querySelector('.combat708');
  const ret=answer.apply(this,args);
  if(!wasCombat||a!==hmAdventureRun||a?.run.phase!=='done')return ret;
  const win=app.querySelector('.victory787'),banner=win?.querySelector(':scope > .celebrate607'),controls=win?.querySelector('.quest286Controls');if(banner&&controls)controls.prepend(banner);
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return ret;
  const art=app.querySelector('.victory708 .lastArt708');
  const enemy=art?.querySelector('.lastEnemy708');
  if(art&&enemy){
   const stage=art.getBoundingClientRect(),e=enemy.getBoundingClientRect();
   if(stage.width&&stage.height){
    const fx=document.createElement('img');fx.src='assets/fx-team.webp';fx.alt='';fx.className='lastLight787';fx.setAttribute('aria-hidden','true');
    fx.style.left=(100*(e.x+e.width/2-stage.x)/stage.width)+'%';
    fx.style.top=(100*(e.y+e.height/2-stage.y)/stage.height)+'%';
    fx.style.width=Math.min(75,100*(e.width||stage.width*.2)*1.8/stage.width)+'%';
    art.append(fx);
   }
  }
  return ret;
 };
 const toSchool=()=>gradeMenu45(String(s.grade||'3'),'english');
 const adapt=()=>{
  const p=app.querySelector('.travel781');if(!p)return;
  for(const old of p.querySelectorAll('button[onclick="adventureMenu57()"]')){
   old.removeAttribute('onclick');old.dataset.school787='';old.onclick=toSchool;old.textContent='まほう学校へ';
  }
  if(!p.classList.contains('travelQuiz781'))return;
  const hint=p.querySelector('button[onclick="englishHint70()"]');
  if(!hint)return;
  const box=document.createElement('aside');box.className='englishTeacher787';
  const img=document.createElement('img');img.src='assets/npc737-teacher-guide.webp';img.alt='レイディ先生';
  const text=document.createElement('div');const name=document.createElement('strong');name.textContent='レイディ先生';
  const note=document.createElement('p');note.textContent='こまったら ヒントを きいてね。';
  hint.textContent='ヒントを きく';text.append(name,note,hint);box.append(img,text);p.append(box);
 };
 const m=englishMenu70;englishMenu70=function(...a){const r=m.apply(this,a);adapt();return r};
 const pr=englishPreview70;englishPreview70=function(...a){const r=pr.apply(this,a);adapt();return r};
 const q=englishRender70;englishRender70=function(...a){const r=q.apply(this,a);adapt();return r};
})();
