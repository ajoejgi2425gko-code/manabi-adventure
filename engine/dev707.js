function storyPortrait707(name,src){return !!src&&!/ミティ|mity/i.test(name+' '+src)}
function compactStoryVoice707(dialog){const toggle=dialog.querySelector('.voiceRow611 button');if(toggle){const compact=()=>{const on=toggle.getAttribute('aria-pressed')==='true';toggle.setAttribute('aria-label','じどうで よむ：'+(on?'オン':'オフ'));toggle.textContent=on?'じどう音声 ON':'じどう音声 OFF';};compact();toggle.addEventListener('click',compact)}}
/* dev707: subject-first study menu and visual-novel conversation layout. */
(function(){
 const grade=gradeMenu45;
 gradeMenu45=function(g=s.grade,tab='math'){
  grade(g,tab);const panel=app.querySelector('.academy291'),tabs=panel?.querySelector('.gradeTabs100');if(!tabs)return;
  const count=panel.querySelector('.count620'),difficulty=panel.querySelector('.difficulty691'),mix=panel.querySelector('.free691');
  // Move the original controls, including their handlers; never create a second launcher.
  let anchor=tabs;for(const node of [count,difficulty,mix])if(node){anchor.after(node);anchor=node;}
  const subject={math:'さんすう',lang:'こくご',social:'しゃかい',science:'りか',english:'えいご'}[tab]||'さんすう';
  if(mix&&!mix.hidden){mix.querySelector('strong').textContent=subject+'の おまかせ もんだい';mix.querySelector('button').textContent='✨ '+subject+'の おまかせで あそぶ';}
 };
 const story=hmRender;
 hmRender=function(){story();const panel=app.querySelector('.story285'),frame=panel?.querySelector('.story285Frame'),dialog=frame?.querySelector('.hmDialog'),scene=frame?.querySelector('.hmScene,.hmCG259');if(!dialog||!scene)return;
  panel.classList.add('story707');const back=panel.querySelector('button[onclick="hmChapters()"]'),header=document.createElement('div');header.className='storyHead707';
  if(back){back.textContent='‹ もくじ';header.append(back)}
  const title=panel.querySelector(':scope > h2');if(title)header.append(title);
  const meter=panel.querySelector('.story285Meter');if(meter)header.append(meter);
  frame.prepend(header);const homeButton=document.createElement('button');homeButton.type='button';homeButton.className='storyHome707';homeButton.textContent='ホーム';homeButton.onclick=()=>home();header.append(homeButton);
  const imgs=[...scene.querySelectorAll('img')];if(scene.matches('.hmScene')){frame.style.backgroundImage=scene.style.backgroundImage;scene.style.backgroundImage='none';if(imgs.length===1&&!imgs[0].matches('.mity615,.mity620,.success615')&&storyPortrait707(imgs[0].alt,imgs[0].src))scene.classList.add('portrait707')}
  const cue=dialog.querySelector('.dialogCue608');if(cue)cue.hidden=true;
  // Place the existing voice toggle inside the compact story controls; retain its accessible label and status.
  compactStoryVoice707(dialog);
 };
 // Keep the existing device voice selection, but provide a natural pitch option for voices that sound distorted.
 const settings=parent;parent=function(){settings();const style=app.querySelector('#voice519style');if(!style)return;const option=new Option('もとの 声（高さを変えない）','natural');style.add(option);style.add(new Option('かわいらしく（自然な高さ）','cute'));style.value=s.voiceStyle519||'cute';};
})();
