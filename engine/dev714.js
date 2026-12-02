/* Full-bleed scene presentation. Reuse original actions, handlers, saves and art. */
(()=>{
 const homeBase=home;
 home=function(){homeBase();const p=app.querySelector('.home425'),d=p?.querySelector('.dock231'),stage=p?.querySelector('.stage231');if(!d||!stage)return;
  p.classList.add('sceneHome714');const status=d.querySelector('.status299'),gems=p.querySelector('.journey232'),top=stage.querySelector('.top231');
  if(status&&top)top.prepend(status);if(gems)stage.append(gems);
  const intro=d.querySelector('.intro370'),story=d.querySelector('.journey330'),choices=d.querySelector('.choices301');
  for(const card of [intro,story])if(card){const group=document.createElement('div');group.className='sceneHomeActions714';for(const b of card.querySelectorAll(':scope > button'))group.append(b);card.append(group)}
  if(choices)d.prepend(choices);window.scrollTo(0,0);
 };
 // Use the whole screen as the classroom, not a picture card. Do not move the original quiz nodes.
 const question=renderQ;renderQ=function(){question();const p=app.querySelector('.practice712');if(!p)return;p.classList.add('scenePractice714');};
 const advance=next;next=function(){advance();const p=app.querySelector('.practiceResult712');if(!p)return;p.classList.add('sceneResult714');const stage=p.querySelector('.rehearsal712');if(!stage)return;const controls=document.createElement('div');controls.className='sceneResultControls714';for(const el of [...p.children])if(el!==stage)controls.append(el);p.append(controls);};
 // Tea keeps its fixed wide table geometry; background continues behind its overlay controls.
 const tea=teaRender357;teaRender357=function(){tea();const p=app.querySelector('.tea622'),stage=p?.querySelector('.teaStage622');if(!stage)return;const panel=p.closest('.hmPanel');if(!panel)return;panel.classList.add('sceneTea714');const title=panel.querySelector(':scope > h2');const status=panel.querySelector(':scope > .status299');const top=document.createElement('div');top.className='sceneTeaTop714';if(title)top.append(title);if(status)top.append(status);const back=document.createElement('button');back.textContent='‹ もどる';back.onclick=()=>hmFriendClub();top.prepend(back);panel.prepend(top);const controls=document.createElement('div');controls.className='sceneTeaControls714';for(const el of [...p.children])if(el!==stage)controls.append(el);p.append(controls);const speech=controls.querySelector('.teaSpeech622'),food=controls.querySelector('.teaFood622'),progress=controls.querySelector('.teaProgress699');if(speech&&food){speech.after(food);if(progress)speech.after(progress)}};
})();
