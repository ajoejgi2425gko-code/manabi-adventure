/* Academy presentation: preserve the existing nodes, listeners, curriculum and profile settings. */
(()=>{
 const make=(tag,cls,text='')=>Object.assign(document.createElement(tag),{className:cls,textContent:text});
 const school=gradeMenu45;
 gradeMenu45=function(...args){const ret=school.apply(this,args);const p=app.querySelector('.academy718'),c=p?.querySelector('.academyControls718'),fixed=c?.querySelector('.academyFixed746'),hero=p?.querySelector('.academyHero291');if(!fixed||!hero||p.classList.contains('academy776'))return ret;
  p.classList.add('academy776');const grades=fixed.querySelector('.grades711'),subjects=fixed.querySelector('.gradeTabs100'),grade=grades?.querySelector('[aria-pressed=true]');
  if(grades&&subjects){const details=make('details','gradePicker776');const summary=make('summary','', 'がくねん：'+(grade?.innerText.replace(/\n/g,'')||'えらぶ'));details.append(summary,grades);fixed.replaceChildren(details,subjects);}
  const title=hero.querySelector('h2');if(title){const head=make('div','schoolTitle776');head.append(title.cloneNode(true));hero.append(head)}
  const welcome=hero.querySelector('.welcome735');if(welcome){for(const n of welcome.childNodes)if(n.nodeType===Node.TEXT_NODE)n.textContent=n.textContent.replace(/^レイディ先生：/,'');welcome.classList.add('frame776');}
  const quick=c.querySelector('[data-view746=quick]');if(quick){const settings=[...quick.children].filter(e=>e.matches('.count620,.difficulty691,.levelNote711'));if(settings.length){const detail=make('details','studySettings776');detail.append(make('summary','','もんだいの せってい'),...settings);quick.append(detail)}const free=quick.querySelector('.free691');if(free){free.classList.add('quick776');free.querySelector('button')?.classList.add('artButton776')}for(const b of quick.querySelectorAll(':scope > button'))b.classList.add('artButton776')}
  for(const b of c.querySelectorAll('.academyBody746 button.tile'))b.classList.add('lessonTile776');
  return ret;
 };
})();
