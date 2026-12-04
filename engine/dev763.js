/* Shared hands-on study layout. Moves existing DOM nodes, never replaces their handlers or learning state. */
(()=>{
 const make=(tag,cls)=>Object.assign(document.createElement(tag),{className:cls});
 function dialogue(el,name){if(!el)return;el.classList.add('dialog759','dialog763');const label=el.querySelector('.dialogName759,strong');if(label)label.classList.add('dialogName759');else if(name){const n=make('strong','dialogName759');n.textContent=name;el.prepend(n)}}
 function layout(kind,selector){
  const p=app.querySelector('.activity691');if(!p||p.classList.contains('hands763'))return;
  const nav=p.querySelector(':scope > .studyNav630'),title=p.querySelector(':scope > h2'),progress=p.querySelector(':scope > .studyProgress687'),buddy=p.querySelector(':scope > .activityBuddy691');
  const content=[...p.children],visuals=content.filter(e=>e.matches(selector));
  if(!nav||!title||!progress||!buddy||!visuals.length)return; // existing completion screen stays intact
  const header=make('div','handsHeader763'),body=make('div','handsBody763'),view=make('div','handsView763'),visual=make('div','handsVisual763'),side=make('div','handsSide763'),actions=make('div','handsActions763');
  const intro=content.filter(e=>!([nav,title,progress,buddy].includes(e))).slice(0,content.filter(e=>!([nav,title,progress,buddy].includes(e))).indexOf(visuals[0])).filter(e=>e.matches('p,h3'));
  header.append(nav,title,progress);view.append(...intro);visual.append(...visuals);view.append(visual);
  for(const e of [...p.children]){if(e===buddy)continue;if(e.matches('button.secondary')&&e.textContent.trim()==='べんきょうへ もどる')e.classList.add('redundantBack763');actions.append(e)}
  dialogue(buddy,'リボン');side.append(actions,buddy);body.append(view,side);p.append(header,body);p.classList.add('hands763','hands-'+kind+'763');
 }
 // The layout also supports interactive visual nodes (buttons keep their original listeners).
 window.HMStudyLayout763=Object.freeze({layout,dialogue});
 const shape=shapeRender149;shapeRender149=function(...a){shape(...a);layout('shape','svg')};
 const ribbon=ribbonRender150;ribbonRender150=function(...a){ribbon(...a);layout('ribbon','svg')};
 const area=areaRender151;areaRender151=function(...a){area(...a);layout('area','svg')};
 const water=waterRender152;waterRender152=function(...a){water(...a);layout('water','svg')};
 const carry=carryRender145;carryRender145=function(...a){carry(...a);layout('carry','.tenBox144')};
 const borrow=borrowRender146;borrowRender146=function(...a){borrow(...a);layout('borrow','.tenBox144')};
 // Reuse the same presentation adapter on the previously established conversation surfaces.
 const clock=clockRender96;clockRender96=function(...a){clock(...a);dialogue(app.querySelector('.clockTeacher762'),'レイディ先生')};
 const school=gradeMenu45;gradeMenu45=function(...a){school(...a);dialogue(app.querySelector('.academyHero291 .welcome735'),'レイディ先生')};
 const shop=hmShop;hmShop=function(...a){shop(...a);dialogue(app.querySelector('.shopWelcome735'),'きらら')};
 const friendship=friendshipRender510;friendshipRender510=function(...a){friendship(...a);const r=friendshipRun510;if(!r||r.owner!==s)return;const names=['リボン',HMKingdomData.friends[r.f]?.name].filter(Boolean);for(const el of app.querySelectorAll('.friendHistory716 > p,.friendReply512')){const name=names.find(n=>el.textContent.startsWith(n+'：'));if(name&&!el.children.length){el.textContent=el.textContent.slice(name.length+1);dialogue(el,name)}else if(el.matches('.friendReply512'))dialogue(el)}};
})();
