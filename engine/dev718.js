/* Landscape-first presentation. Keep all previous game state and learning handlers. */
(()=>{
 const wrap=(cls)=>Object.assign(document.createElement('div'),{className:cls});
 const baseHome=home;
 home=function(...a){baseHome(...a);const p=app.querySelector('.sceneHome714'),dock=p?.querySelector('.dock231');if(!dock)return;p.classList.add('home718');const actions=wrap('homeActions718');for(const n of [...dock.querySelectorAll('.choices301 > button')])actions.append(n);const story=dock.querySelector('.journey330');if(story){const b=story.querySelector('button');if(b){b.classList.add('storyLaunch718');actions.prepend(b)}}dock.prepend(actions);};
 const grade=gradeMenu45;gradeMenu45=function(...a){grade(...a);const p=app.querySelector('.academy711');if(!p)return;const hero=p.querySelector('.academyHero291');if(!hero)return;p.classList.add('academy718');const controls=wrap('academyControls718');for(const n of [...p.children])if(n!==hero)controls.append(n);p.append(controls);};
 const battle=hmAdventureRender;hmAdventureRender=function(...a){battle(...a);const p=app.querySelector('.combat708');if(!p)return;p.classList.add('battle718');const info=p.querySelector('.combatInfo708'),art=p.querySelector('.battle338art');if(info&&art){const side=wrap('battleSide718');art.before(side);side.append(art,info)}};
})();
